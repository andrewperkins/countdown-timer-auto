import { LitElement, html, css, nothing } from 'lit';
import {
  parseDuration,
  formatSeconds,
  timerEntityRemaining,
  timerListRemaining,
  timerListVisible,
  sortTimerListTimers,
  applyTimerListMessage,
} from './timer-utils.mjs';

// ─────────────────────────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────────────────────────
const PRESET_COLORS = [
  '#C62828', '#EF6C00', '#F9A825', '#2E7D32', '#1565C0', '#6A1B9A',
  '#00838F', '#4E342E',
];

const PRESET_DURATIONS = [
  { label: '30s',  seconds: 30 },
  { label: '1m',   seconds: 60 },
  { label: '2m',   seconds: 120 },
  { label: '5m',   seconds: 300 },
  { label: '10m',  seconds: 600 },
  { label: '15m',  seconds: 900 },
  { label: '30m',  seconds: 1800 },
  { label: '45m',  seconds: 2700 },
  { label: '1h',   seconds: 3600 },
  { label: '2h',   seconds: 7200 },
];

const FEATURE = {
  CREATE: 1,
  PAUSE: 2,
  CANCEL: 4,
  ADD_TIME: 8,
  REMOVE: 16,
  FINISH: 32,
};

const UNAVAILABLE = ['unavailable', 'unknown'];
const CARD_VERSION = '2.0.1';

// ═════════════════════════════════════════════════════════════════
//  TIMER CARD
// ═════════════════════════════════════════════════════════════════
class CountdownTimerCard extends LitElement {

  static get properties() {
    return {
      config: {},
      _listTimers: { state: true },
      _listErrors: { state: true },
      _tick: { state: true },
      _showForm: { state: true },
      _formName: { state: true },
      _formH: { state: true },
      _formM: { state: true },
      _formS: { state: true },
      _formList: { state: true },
    };
  }

  constructor() {
    super();
    this._listTimers = {};
    this._listErrors = {};
    this._subscriptions = [];
    this._subscribedLists = null;
    this._retryHandle = null;
    this._showForm = false;
    this._resetForm();
  }

  static getConfigElement() {
    return document.createElement('countdown-timer-card-editor');
  }

  static getStubConfig() {
    return { title: 'Timers' };
  }

  setConfig(config) {
    this.config = { ...config };
  }

  set hass(h) {
    this._hass = h;
    this._syncListSubscriptions();
  }

  // ── Timer list subscriptions ──────────────────────────────────
  // timer_list timers are not entity attributes, so each list is subscribed
  // to over the websocket. The subscription set is refreshed as entities come
  // and go.
  _syncListSubscriptions() {
    if (!this._hass?.connection) return;
    const states = this._hass.states || {};
    const ids = Object.keys(states)
      .filter((id) => id.startsWith('timer_list.') && !UNAVAILABLE.includes(states[id].state))
      .sort();
    const key = ids.join('|');
    if (key === this._subscribedLists) return;
    this._subscribedLists = key;

    this._unsubscribeLists();
    this._listTimers = {};
    this._listErrors = {};
    ids.forEach((entityId) => {
      const sub = this._hass.connection
        .subscribeMessage(
          (message) => {
            this._listTimers = {
              ...this._listTimers,
              [entityId]: applyTimerListMessage(this._listTimers[entityId] || [], message),
            };
          },
          { type: 'timer_list/item/subscribe', entity_id: entityId }
        )
        .then((unsub) => {
          this._clearListError(entityId);
          return unsub;
        })
        .catch((err) => {
          this._listSubscribeFailed(entityId, err);
          return undefined;
        });
      this._subscriptions.push(sub);
    });
  }

  _listSubscribeFailed(entityId, err) {
    console.warn(`timer card: could not load timers from ${entityId}`, err);
    this._listErrors = { ...this._listErrors, [entityId]: true };
    // The entity can exist in states before the integration is ready to
    // serve its timer list. Retry instead of staying empty forever.
    if (!this._retryHandle) {
      this._retryHandle = setTimeout(() => {
        this._retryHandle = null;
        this._subscribedLists = null;
        this._syncListSubscriptions();
      }, 5000);
    }
  }

  _clearListError(entityId) {
    if (!this._listErrors[entityId]) return;
    const errors = { ...this._listErrors };
    delete errors[entityId];
    this._listErrors = errors;
  }

  _unsubscribeLists() {
    this._subscriptions.forEach((sub) =>
      sub.then((unsub) => { if (typeof unsub === 'function') unsub(); }).catch(() => {})
    );
    this._subscriptions = [];
  }

  // ── Lifecycle ─────────────────────────────────────────────────
  connectedCallback() {
    super.connectedCallback();
    this._tick = Date.now();
    this._interval = setInterval(() => { this._tick = Date.now(); }, 1000);
    this._syncListSubscriptions();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._interval);
    clearTimeout(this._retryHandle);
    this._retryHandle = null;
    this._unsubscribeLists();
    this._subscribedLists = null;
  }

  // ── Helpers ───────────────────────────────────────────────────
  _now() { return this._tick || Date.now(); }

  _colorFor(id) {
    let hash = 0;
    for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) | 0;
    return PRESET_COLORS[Math.abs(hash) % PRESET_COLORS.length];
  }

  _supports(state, feature) {
    return ((state.attributes?.supported_features || 0) & feature) === feature;
  }

  _stateName(state) {
    return state.attributes?.friendly_name || state.entity_id;
  }

  _timerEntities() {
    const states = this._hass?.states || {};
    return Object.keys(states)
      .filter((id) => id.startsWith('timer.') && !UNAVAILABLE.includes(states[id].state))
      .sort((a, b) => this._stateName(states[a]).localeCompare(this._stateName(states[b])))
      .map((id) => states[id]);
  }

  _creatableLists() {
    const states = this._hass?.states || {};
    return Object.keys(states)
      .filter((id) => id.startsWith('timer_list.') && !UNAVAILABLE.includes(states[id].state)
        && this._supports(states[id], FEATURE.CREATE))
      .sort((a, b) => this._stateName(states[a]).localeCompare(this._stateName(states[b])))
      .map((id) => states[id]);
  }

  _listGroups() {
    const states = this._hass?.states || {};
    const now = this._now();
    return Object.keys(states)
      .filter((id) => id.startsWith('timer_list.') && !UNAVAILABLE.includes(states[id].state))
      .sort((a, b) => this._stateName(states[a]).localeCompare(this._stateName(states[b])))
      .map((id) => ({
        state: states[id],
        error: this._listErrors[id] === true,
        timers: sortTimerListTimers(
          (this._listTimers[id] || []).filter((t) => timerListVisible(t, now)),
          now
        ),
      }));
  }

  _callTimer(service, entityId) {
    this._hass
      .callService('timer', service, {}, { entity_id: entityId })
      .catch((err) => console.error('timer card:', err));
  }

  _callList(service, entityId, timerId) {
    this._hass
      .callService('timer_list', service, { timer_id: timerId }, { entity_id: entityId })
      .catch((err) => console.error('timer card:', err));
  }

  // ── Form ──────────────────────────────────────────────────────
  _resetForm() {
    this._formName = '';
    this._formH = 0;
    this._formM = 5;
    this._formS = 0;
    this._formList = '';
  }

  _totalFormSeconds() {
    return (parseInt(this._formH) || 0) * 3600
         + (parseInt(this._formM) || 0) * 60
         + (parseInt(this._formS) || 0);
  }

  _applyPreset(sec) {
    this._formH = Math.floor(sec / 3600);
    this._formM = Math.floor((sec % 3600) / 60);
    this._formS = sec % 60;
  }

  _openNew() {
    this._resetForm();
    this._formList = this._creatableLists()[0]?.entity_id || '';
    this._showForm = true;
  }

  _handleSave() {
    const seconds = this._totalFormSeconds();
    if (seconds <= 0 || !this._formList) return;
    const duration = {
      hours: Math.floor(seconds / 3600),
      minutes: Math.floor((seconds % 3600) / 60),
      seconds: seconds % 60,
    };
    this._hass
      .callService(
        'timer_list',
        'create_timer',
        { duration, name: this._formName.trim() || undefined },
        { entity_id: this._formList }
      )
      .catch((err) => console.error('timer card:', err));
    this._showForm = false;
  }

  _closeForm() { this._showForm = false; }

  // ── Render ────────────────────────────────────────────────────
  render() {
    if (!this.config) return html``;

    const timers = this._timerEntities();
    const groups = this._listGroups();
    const lists = this._creatableLists();
    const hasAnything = timers.length > 0 || groups.length > 0;

    return html`
      <ha-card>
        ${this.config.title !== false
          ? html`<div class="hdr">${this.config.title || 'Timers'}</div>` : ''}

        <div class="list">
          ${timers.map((state) => this._renderTimerEntity(state))}

          ${groups.map((group) => html`
            <div class="group">
              <ha-icon icon="mdi:timer-multiple-outline"></ha-icon>
              <span>${this._stateName(group.state)}</span>
            </div>
            ${group.timers.length
              ? group.timers.map((timer) => this._renderListTimer(group.state, timer))
              : group.error
                ? html`<div class="list-empty error">Could not load timers — retrying…</div>`
                : html`<div class="list-empty">No active timers</div>`}
          `)}

          ${!hasAnything
            ? html`<div class="empty">No timers or timer lists found in Home Assistant.</div>`
            : nothing}
        </div>

        ${lists.length && this.config.hide_create !== true ? html`
          <div class="add-wrap">
            <button class="add-btn" @click=${this._openNew}>
              <span class="add-plus">＋</span> New Timer
            </button>
          </div>
        ` : nothing}

        ${this._showForm ? html`
          <div class="overlay" @click=${this._closeForm}></div>
          <div class="dialog">
            ${this._renderForm()}
          </div>
        ` : nothing}
      </ha-card>
    `;
  }

  _renderTimerEntity(state) {
    const rem = timerEntityRemaining(state, this._now());
    const duration = parseDuration(state.attributes?.duration);
    const pct = duration > 0 ? Math.max(0, Math.min(100, (rem / duration) * 100)) : 0;
    const color = this._colorFor(state.entity_id);
    const paused = state.state === 'paused';
    const active = state.state === 'active';
    const canStart = active || paused || duration > 0;

    return this._renderRow({
      name: this._stateName(state),
      paused,
      finished: false,
      rem,
      pct,
      color,
      actions: html`
        ${active ? html`
          <button class="tbtn pause" @click=${() => this._callTimer('pause', state.entity_id)} title="Pause">
            <ha-icon icon="mdi:pause"></ha-icon>
          </button>
        ` : html`
          <button class="tbtn play" ?disabled=${!canStart}
                  @click=${() => this._callTimer('start', state.entity_id)}
                  title=${paused ? 'Resume' : 'Start'} style="color:${color}">
            <ha-icon icon="mdi:play"></ha-icon>
          </button>
        `}
        <button class="tbtn reset" @click=${() => this._callTimer('cancel', state.entity_id)} title="Reset">
          <ha-icon icon="mdi:restart"></ha-icon>
        </button>
      `,
    });
  }

  _renderListTimer(listState, timer) {
    const now = this._now();
    const rem = timerListRemaining(timer, now);
    const total = timer.total_duration || timer.created_duration || 0;
    const pct = total > 0 ? Math.max(0, Math.min(100, (rem / total) * 100)) : 0;
    const finished = timer.status === 'finished';
    const paused = timer.status === 'paused';
    const active = timer.status === 'active';
    const canPause = this._supports(listState, FEATURE.PAUSE);
    const canCancel = this._supports(listState, FEATURE.CANCEL);
    const canRemove = this._supports(listState, FEATURE.REMOVE);

    return this._renderRow({
      name: timer.name || formatSeconds(timer.created_duration),
      paused,
      finished,
      rem,
      pct,
      color: this._colorFor(listState.entity_id),
      actions: html`
        ${finished
          ? (canRemove ? html`
              <button class="tbtn remove" title="Remove"
                      @click=${() => this._callList('remove_timer', listState.entity_id, timer.timer_id)}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            ` : nothing)
          : html`
              ${canPause ? html`
                <button class="tbtn ${paused ? 'play' : 'pause'}" title=${paused ? 'Resume' : 'Pause'}
                        style=${paused ? `color:${this._colorFor(listState.entity_id)}` : ''}
                        @click=${() => this._callList(paused ? 'unpause_timer' : 'pause_timer', listState.entity_id, timer.timer_id)}>
                  <ha-icon icon=${paused ? 'mdi:play' : 'mdi:pause'}></ha-icon>
                </button>
              ` : nothing}
              ${canCancel ? html`
                <button class="tbtn reset" title="Cancel"
                        @click=${() => this._callList('cancel_timer', listState.entity_id, timer.timer_id)}>
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
              ` : nothing}
            `}
      `,
    });
  }

  _renderRow({ name, paused, finished, rem, pct, color, actions }) {
    return html`
      <div class="timer-row ${finished ? 'finished' : ''}" style="--tc:${color}">
        <div class="timer-progress" style="width:${pct}%; background:${color}${finished ? '' : '33'}"></div>
        <div class="timer-content">
          <div class="timer-info">
            <div class="timer-name">
              ${name}
              ${paused ? html`<span class="tag">paused</span>` : nothing}
            </div>
            <div class="timer-display ${finished ? 'blink' : ''}" style="color:${finished ? color : ''}">${
              finished ? 'Done!' : formatSeconds(rem)
            }</div>
          </div>
          <div class="timer-actions">${actions}</div>
        </div>
      </div>
    `;
  }

  _renderForm() {
    const totalSec = this._totalFormSeconds();
    const lists = this._creatableLists();

    return html`
      <div class="fh">
        <button class="ib" @click=${this._closeForm}>✕</button>
        <span class="ftit">New Timer</span>
        <button class="savlnk" @click=${this._handleSave} ?disabled=${totalSec <= 0}>Start</button>
      </div>

      <div class="fl">Name <span style="font-weight:400;opacity:.6">(optional)</span></div>
      <div class="inp-row">
        <input type="text" class="ni" placeholder="e.g. Laundry, Pizza, Workout"
               .value=${this._formName}
               @input=${(e) => { this._formName = e.target.value; }}>
      </div>

      ${lists.length > 1 ? html`
        <div class="fl">Timer list</div>
        <div class="inp-row">
          <select class="ni" .value=${this._formList}
                  @change=${(e) => { this._formList = e.target.value; }}>
            ${lists.map((state) => html`
              <option value=${state.entity_id} ?selected=${state.entity_id === this._formList}>
                ${this._stateName(state)}
              </option>
            `)}
          </select>
        </div>
      ` : nothing}

      <div class="fl">Duration</div>
      <div class="dur-row">
        <div class="dur-field">
          <input type="number" class="dur-inp" min="0" max="99" placeholder="0"
                 .value=${String(this._formH)}
                 @input=${(e) => { this._formH = parseInt(e.target.value) || 0; }}>
          <span class="dur-label">h</span>
        </div>
        <span class="dur-sep">:</span>
        <div class="dur-field">
          <input type="number" class="dur-inp" min="0" max="59" placeholder="0"
                 .value=${String(this._formM)}
                 @input=${(e) => { this._formM = parseInt(e.target.value) || 0; }}>
          <span class="dur-label">m</span>
        </div>
        <span class="dur-sep">:</span>
        <div class="dur-field">
          <input type="number" class="dur-inp" min="0" max="59" placeholder="0"
                 .value=${String(this._formS)}
                 @input=${(e) => { this._formS = parseInt(e.target.value) || 0; }}>
          <span class="dur-label">s</span>
        </div>
      </div>

      <div class="fl">Quick presets</div>
      <div class="presets">
        ${PRESET_DURATIONS.map(p => html`
          <button class="preset-btn ${totalSec === p.seconds ? 'sel' : ''}"
                  @click=${() => this._applyPreset(p.seconds)}>${p.label}</button>
        `)}
      </div>

      <button class="savbtn" @click=${this._handleSave} ?disabled=${totalSec <= 0}>
        Start Timer
      </button>
    `;
  }

  static get styles() {
    return css`
      :host {
        display: block;
        --a: var(--primary-color, #1976D2);
        --bg: var(--card-background-color, #fff);
        --t1: var(--primary-text-color, #333);
        --t2: var(--secondary-text-color, #888);
        --sf: var(--secondary-background-color, #f5f5f5);
      }
      ha-card { overflow: visible; position: relative; min-height: 100%; }
      .hdr { padding: 16px 16px 8px; font-size: 1.2em; font-weight: 500; color: var(--t1); }
      .list { padding: 0 16px 8px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
      .empty { padding: 32px; text-align: center; color: var(--t2); font-style: italic; }
      .list-empty { padding: 8px 4px 12px; color: var(--t2); font-style: italic; font-size: .9em; }
      .list-empty.error { color: var(--error-color, #C62828); }

      /* Timer list group heading */
      .group {
        display: flex; align-items: center; gap: 6px;
        margin-top: 8px; font-size: .82em; font-weight: 600;
        color: var(--t2); text-transform: uppercase; letter-spacing: .04em;
      }
      .group ha-icon { --mdc-icon-size: 16px; }

      /* Timer rows */
      .timer-row {
        position: relative; overflow: hidden;
        border-radius: 12px; background: var(--sf);
        transition: box-shadow .15s;
      }
      .timer-row:hover { box-shadow: 0 2px 8px rgba(0,0,0,.08); }
      .timer-row.finished { animation: pulse 1.5s ease-in-out 3; }
      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: .7; }
      }
      .timer-progress {
        position: absolute; left: 0; top: 0; bottom: 0;
        border-radius: 12px;
        transition: width .25s linear;
        pointer-events: none;
      }
      .timer-content {
        position: relative; z-index: 1;
        display: flex; align-items: center; padding: 12px 14px; gap: 12px;
      }
      .timer-info { flex: 1; min-width: 0; }
      .timer-name {
        font-weight: 500; font-size: .95em; color: var(--t1);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .tag {
        margin-left: 6px; font-size: .72em; font-weight: 500;
        color: var(--t2); text-transform: lowercase;
      }
      .timer-display {
        font-size: 1.6em; font-weight: 700; font-variant-numeric: tabular-nums;
        line-height: 1.2; color: var(--t1);
      }
      .timer-display.blink { animation: blink-text 1s ease-in-out infinite; }
      @keyframes blink-text {
        0%, 100% { opacity: 1; }
        50% { opacity: .3; }
      }
      .timer-actions { display: flex; gap: 6px; flex-shrink: 0; }
      .tbtn {
        display: flex; align-items: center; justify-content: center;
        width: 40px; height: 40px; border-radius: 50%;
        border: none; background: rgba(0,0,0,.06); cursor: pointer;
        color: var(--t2); transition: .15s;
        --mdc-icon-size: 20px;
      }
      .tbtn:hover { background: rgba(0,0,0,.12); }
      .tbtn:disabled { opacity: .35; cursor: default; }
      .tbtn.play { background: rgba(0,0,0,.08); }
      .tbtn.play:hover { background: rgba(0,0,0,.15); }
      .tbtn.remove:hover { background: #FFEBEE; color: #C62828; }

      /* Add button */
      .add-wrap { display: flex; justify-content: center; padding: 8px 16px 16px; }
      .add-btn {
        display: flex; align-items: center; gap: 6px; width: 100%;
        justify-content: center;
        background: transparent; color: var(--a);
        border: 1px dashed var(--a); border-radius: 12px;
        padding: 10px 24px; font-size: .9em; font-weight: 500;
        cursor: pointer; font-family: inherit; transition: background .15s;
      }
      .add-btn:hover { background: rgba(25,118,210,.06); }
      .add-plus { font-size: 1.1em; }

      /* Overlay + Dialog */
      .overlay { position: fixed; inset: 0; background: rgba(0,0,0,.5); z-index: 1000; }
      .dialog {
        position: fixed; top: 50%; left: 50%;
        transform: translate(-50%, -50%);
        width: 92%; max-width: 420px; max-height: 85vh;
        overflow-y: auto; background: var(--bg);
        border-radius: 20px; z-index: 1001;
        padding: 16px 20px 24px;
        box-shadow: 0 24px 48px rgba(0,0,0,.3);
        color: var(--t1);
      }

      /* Form */
      .fh {
        display: flex; align-items: center; justify-content: space-between;
        padding: 0 0 12px; position: sticky; top: 0;
        background: var(--bg); z-index: 1;
      }
      .ftit { font-weight: 600; font-size: 1.05em; }
      .ib {
        background: none; border: none; cursor: pointer; font-size: 1em;
        padding: 4px 8px; border-radius: 6px; font-family: inherit;
        color: var(--t2);
      }
      .ib:hover { background: rgba(0,0,0,.06); }
      .savlnk {
        background: none; border: none; font-size: .95em; font-weight: 600;
        cursor: pointer; padding: 4px 8px; font-family: inherit;
        color: var(--a);
      }
      .savlnk:disabled { opacity: .3; cursor: default; }
      .fl {
        font-size: .8em; font-weight: 600;
        color: var(--t2); margin: 16px 0 8px; text-transform: capitalize;
      }
      .inp-row {
        display: flex; align-items: center; gap: 8px;
        background: var(--sf); border-radius: 12px; padding: 8px 12px;
      }
      .ni {
        flex: 1; border: none; background: transparent; font-size: 1em;
        color: var(--t1); outline: none; font-family: inherit;
      }
      select.ni { appearance: auto; }
      .ni::placeholder { color: var(--t2); }

      /* Duration inputs */
      .dur-row {
        display: flex; align-items: center; gap: 6px;
        background: var(--sf); border-radius: 12px; padding: 10px 12px;
        justify-content: center;
      }
      .dur-field { display: flex; align-items: baseline; gap: 2px; }
      .dur-inp {
        width: 52px; border: none; background: transparent; font-size: 1.4em;
        font-weight: 600; text-align: center;
        color: var(--t1); outline: none; font-family: inherit;
        -moz-appearance: textfield;
      }
      .dur-inp::-webkit-outer-spin-button, .dur-inp::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
      .dur-inp::placeholder { color: var(--t2); }
      .dur-label { font-size: .8em; font-weight: 600; color: var(--t2); }
      .dur-sep { font-size: 1.4em; font-weight: 600; color: var(--t2); }

      /* Presets */
      .presets { display: flex; flex-wrap: wrap; gap: 6px; }
      .preset-btn {
        padding: 6px 14px; border-radius: 20px;
        border: 1px solid var(--sf); background: var(--sf);
        font-size: .85em; font-weight: 500; cursor: pointer;
        color: var(--t1); font-family: inherit; transition: .15s;
      }
      .preset-btn:hover { border-color: var(--a); color: var(--a); }
      .preset-btn.sel {
        background: var(--a); color: #fff; border-color: var(--a);
      }

      /* Save */
      .savbtn {
        display: block; width: 100%; margin-top: 20px; padding: 12px;
        border: none; background: var(--a); color: #fff;
        border-radius: 12px; font-size: .9em; font-weight: 600;
        cursor: pointer; font-family: inherit;
      }
      .savbtn:hover { opacity: .88; }
      .savbtn:disabled { opacity: .3; cursor: default; }
    `;
  }

  getCardSize() {
    const states = this._hass?.states || {};
    const count = (prefix) => Object.keys(states)
      .filter((id) => id.startsWith(prefix) && !UNAVAILABLE.includes(states[id].state)).length;
    return 2 + count('timer.') + count('timer_list.');
  }
}


// ═════════════════════════════════════════════════════════════════
//  TIMER CARD EDITOR
// ═════════════════════════════════════════════════════════════════
class CountdownTimerCardEditor extends LitElement {

  static get properties() {
    return { _config: { state: true } };
  }

  setConfig(config) { this._config = { ...config }; }
  set hass(h) { this._hass = h; }

  _fire() {
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: this._config }, bubbles: true, composed: true,
    }));
  }

  render() {
    if (!this._config) return html``;
    return html`
      <div class="editor">
        <div class="fld">
          <label>Card Title</label>
          <input type="text" .value=${this._config.title || 'Timers'}
                 @input=${(e) => { this._config = { ...this._config, title: e.target.value || 'Timers' }; this._fire(); }}>
        </div>
        <label class="chk">
          <input type="checkbox" .checked=${this._config.hide_create === true}
                 @change=${(e) => { this._config = { ...this._config, hide_create: e.target.checked }; this._fire(); }}>
          Hide the "New Timer" button
        </label>
        <p class="note">The card automatically shows every timer and timer list entity in Home Assistant. Add timers from the card when a timer list is available.</p>
      </div>
    `;
  }

  static get styles() {
    return css`
      :host {
        display: block;
        --a: var(--primary-color, #1976D2);
        --t1: var(--primary-text-color, #333);
        --t2: var(--secondary-text-color, #888);
        --sf: var(--secondary-background-color, #f5f5f5);
        --brd: var(--divider-color, #ddd);
      }
      .editor { padding: 0; }
      .fld { margin-bottom: 12px; }
      .fld label { display: block; font-size: .82em; font-weight: 600; color: var(--t2); margin-bottom: 4px; }
      .fld input[type="text"] {
        width: 100%; padding: 8px 12px; border: 1px solid var(--brd);
        border-radius: 8px; font-size: .95em; background: var(--sf);
        color: var(--t1); font-family: inherit; box-sizing: border-box;
      }
      .chk {
        display: flex; align-items: center; gap: 8px;
        font-size: .9em; color: var(--t1); margin: 4px 0 12px;
      }
      .note { font-size: .85em; color: var(--t2); margin-top: 12px; font-style: italic; }
    `;
  }
}


// ═════════════════════════════════════════════════════════════════
//  Register
// ═════════════════════════════════════════════════════════════════
if (!customElements.get('countdown-timer-card')) {
  customElements.define('countdown-timer-card', CountdownTimerCard);
  customElements.define('countdown-timer-card-editor', CountdownTimerCardEditor);
} else {
  console.warn(
    'Countdown Timer Card: another copy of countdown-timer-card is already registered. ' +
    'Remove the duplicate Lovelace resource (for example the old ha-countdown-card repository) ' +
    'so this version can load.'
  );
}

window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === 'countdown-timer-card')) {
  window.customCards.push({
    type: 'countdown-timer-card',
    name: 'Countdown Timer Card',
    description: 'Automatically shows every timer and timer list in Home Assistant',
    preview: true,
  });
}

console.info(`Countdown Timer Card ${CARD_VERSION} loaded`);
