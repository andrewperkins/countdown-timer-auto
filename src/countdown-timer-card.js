import { LitElement, html, css, nothing } from 'lit';
import {
  parseDuration,
  durationToSeconds,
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

const QUICK_DURATIONS = [
  { label: '+30 sec', seconds: 30 },
  { label: '+1 min',  seconds: 60 },
  { label: '+5 min',  seconds: 300 },
  { label: '+10 min', seconds: 600 },
  { label: '+15 min', seconds: 900 },
  { label: '+30 min', seconds: 1800 },
  { label: '+1 hr',   seconds: 3600 },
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
const CARD_VERSION = '2.0.8';

// ═════════════════════════════════════════════════════════════════
//  TIMER CARD
// ═════════════════════════════════════════════════════════════════
class CountdownTimerCard extends LitElement {

  static get properties() {
    return {
      config: {},
      _localTimers: { state: true },
      _dismissedTimers: { state: true },
      _listTimers: { state: true },
      _listErrors: { state: true },
      _tick: { state: true },
      _showForm: { state: true },
      _formName: { state: true },
      _addTarget: { state: true },
    };
  }

  constructor() {
    super();
    this._localSeq = 0;
    this._localTimers = this._loadLocalTimers();
    this._dismissedTimers = new Map();
    this._listTimers = {};
    this._listErrors = {};
    this._subscriptions = [];
    this._subscribedLists = null;
    this._retryHandle = null;
    this._pendingCreates = [];
    this._pendingSeq = 0;
    this._serviceSub = null;
    this._listStateSigs = {};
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
    this._undismissActiveTimers();
    this._syncServiceEvents();
    this._syncListSubscriptions();
  }

  _undismissActiveTimers() {
    if (!this._dismissedTimers.size) return;
    let changed = false;
    this._dismissedTimers.forEach((dismissedState, id) => {
      const state = this._hass?.states?.[id];
      if (!state) return;
      const active = state.state === 'active' || state.state === 'paused';
      const dismissedActive = dismissedState === 'active' || dismissedState === 'paused';
      if (active && !dismissedActive) {
        this._dismissedTimers.delete(id);
        changed = true;
      } else if (!active && dismissedActive) {
        this._dismissedTimers.set(id, 'idle');
        changed = true;
      }
    });
    if (changed) this._dismissedTimers = new Map(this._dismissedTimers);
  }

  // ── Timer list subscriptions ──────────────────────────────────
  // timer_list timers are not entity attributes, so each list is subscribed
  // to over the websocket. The subscription set is refreshed as entities come
  // and go, and a state-count change triggers a fresh list so providers that
  // only write entity state still update the card.
  _syncListSubscriptions() {
    if (!this._hass?.connection) return;
    const states = this._hass.states || {};
    const ids = Object.keys(states)
      .filter((id) => id.startsWith('timer_list.') && !UNAVAILABLE.includes(states[id].state))
      .sort();

    const changed = [];
    ids.forEach((id) => {
      const sig = states[id].state;
      const previous = this._listStateSigs[id];
      this._listStateSigs[id] = sig;
      if (previous !== undefined && previous !== sig) changed.push(id);
    });

    const key = ids.join('|');
    if (key === this._subscribedLists) {
      this._fetchChangedLists(changed);
      return;
    }
    this._subscribedLists = key;

    this._unsubscribeLists();
    this._listTimers = {};
    this._listErrors = {};
    ids.forEach((entityId) => {
      const sub = this._hass.connection
        .subscribeMessage(
          (message) => this._handleListMessage(entityId, message),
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
    this._fetchChangedLists(changed);
  }

  _handleListMessage(entityId, message) {
    if (message.type === 'change' && message.event_type === 'created' && message.timer) {
      this._settlePendingCreate(entityId, message.timer);
    }
    this._listTimers = {
      ...this._listTimers,
      [entityId]: applyTimerListMessage(this._listTimers[entityId] || [], message),
    };
  }

  _fetchChangedLists(ids) {
    if (typeof this._hass?.callWS !== 'function') return;
    ids.forEach((entityId) => {
      // A pending optimistic timer already covers the change; let the
      // CREATED event settle it instead of overwriting the row.
      if (this._pendingCreates.some((pending) => pending.entityId === entityId)) return;
      this._hass
        .callWS({ type: 'timer_list/item/list', entity_id: entityId })
        .then((result) => {
          if (Array.isArray(result?.timers)) {
            this._listTimers = { ...this._listTimers, [entityId]: result.timers };
          }
        })
        .catch(() => {});
    });
  }

  // ── Optimistic creates ────────────────────────────────────────
  // The backend can take a while to create a timer (for example a remote
  // timer-list integration). Show the row as soon as the service is called.
  _syncServiceEvents() {
    if (!this._hass?.connection?.subscribeEvents || this._serviceSub) return;
    this._serviceSub = this._hass.connection
      .subscribeEvents((event) => this._handleServiceCall(event.data), 'call_service')
      .catch(() => { this._serviceSub = null; });
  }

  _handleServiceCall(data) {
    if (data?.domain !== 'timer_list' || data?.service !== 'create_timer') return;
    const serviceData = data.service_data || {};
    const rawIds = serviceData.entity_id ?? serviceData.target?.entity_id;
    const entityIds = Array.isArray(rawIds) ? rawIds : rawIds ? [rawIds] : [];
    const seconds = durationToSeconds(serviceData.duration);
    if (!seconds || !entityIds.length) return;

    new Set(entityIds).forEach((entityId) => {
      if (!this._hass?.states?.[entityId]?.entity_id) return;
      this._addPendingCreate(entityId, serviceData.name, seconds);
    });
  }

  _addPendingCreate(entityId, name, seconds) {
    const now = Date.now();
    const timer = {
      timer_id: `pending-${now}-${++this._pendingSeq}`,
      name: typeof name === 'string' && name.trim() ? name.trim() : null,
      status: 'active',
      created_duration: seconds,
      total_duration: seconds,
      created_at: new Date(now).toISOString(),
      finishes_at: new Date(now + seconds * 1000).toISOString(),
      paused_remaining: null,
      ended_at: null,
      remaining: seconds,
      pending: true,
    };
    this._pendingCreates.push({
      entityId,
      seconds,
      name: timer.name,
      timer,
      at: now,
    });
    this._listTimers = {
      ...this._listTimers,
      [entityId]: [...(this._listTimers[entityId] || []), timer],
    };
  }

  _settlePendingCreate(entityId, timer) {
    const pending = this._pendingCreates.filter((p) => p.entityId === entityId);
    const index = pending.findIndex((p) => {
      const sameName = (p.name || null) === (timer.name || null);
      const closeDuration = Math.abs(p.seconds - (timer.created_duration || 0)) <= 2;
      return (sameName && closeDuration) || (closeDuration && pending.length === 1);
    });
    if (index < 0) return;
    const [entry] = pending.splice(index, 1);
    this._pendingCreates = this._pendingCreates.filter((p) => p !== entry);
    this._listTimers = {
      ...this._listTimers,
      [entityId]: (this._listTimers[entityId] || [])
        .filter((t) => t.timer_id !== entry.timer.timer_id),
    };
  }

  _prunePendingCreates() {
    if (!this._pendingCreates.length) return;
    const cutoff = Date.now() - 15000;
    const expired = this._pendingCreates.filter((p) => p.at < cutoff);
    if (!expired.length) return;
    this._pendingCreates = this._pendingCreates.filter((p) => p.at >= cutoff);
    const listTimers = { ...this._listTimers };
    expired.forEach((p) => {
      listTimers[p.entityId] = (listTimers[p.entityId] || [])
        .filter((t) => t.timer_id !== p.timer.timer_id);
    });
    this._listTimers = listTimers;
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
    this._interval = setInterval(() => {
      this._checkLocalFinished();
      this._tick = Date.now();
      this._prunePendingCreates();
    }, 1000);
    this._syncServiceEvents();
    this._syncListSubscriptions();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._interval);
    clearTimeout(this._retryHandle);
    this._retryHandle = null;
    this._unsubscribeLists();
    if (this._serviceSub) {
      this._serviceSub
        .then((unsub) => { if (typeof unsub === 'function') unsub(); })
        .catch(() => {});
      this._serviceSub = null;
    }
    this._subscribedLists = null;
    this._listStateSigs = {};
    this._pendingCreates = [];
  }

  // ── Helpers ───────────────────────────────────────────────────
  _now() { return this._tick || Date.now(); }

  _colorFor(text) {
    let hash = 0;
    for (const ch of text || '') hash = (hash * 31 + ch.charCodeAt(0)) | 0;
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
      .filter((id) => id.startsWith('timer.') && !UNAVAILABLE.includes(states[id].state)
        && !this._dismissedTimers.has(id))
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
        timers: sortTimerListTimers(
          (this._listTimers[id] || []).filter((t) => timerListVisible(t, now)),
          now
        ),
      }))
      .filter((group) => group.timers.length > 0);
  }

  // ── Local timers ──────────────────────────────────────────────
  // Quick timers created from the + button. They live in this browser and
  // are not added to any Home Assistant timer list.
  _loadLocalTimers() {
    try {
      const raw = JSON.parse(localStorage.getItem('countdown-timer-card-timers') || '[]');
      if (!Array.isArray(raw)) return [];
      return raw
        .filter((timer) => timer && typeof timer.duration === 'number' && timer.duration > 0)
        .map((timer) => ({
          ...timer,
          id: timer.id || this._newLocalId(),
          name: typeof timer.name === 'string' ? timer.name : '',
          remaining: typeof timer.remaining === 'number' ? timer.remaining : timer.duration,
          status: ['stopped', 'running', 'paused', 'finished'].includes(timer.status)
            ? timer.status : 'stopped',
          startedAt: typeof timer.startedAt === 'number' ? timer.startedAt : null,
          pausedRemaining: typeof timer.pausedRemaining === 'number' ? timer.pausedRemaining : null,
        }));
    } catch {
      return [];
    }
  }

  _saveLocalTimers() {
    try {
      localStorage.setItem('countdown-timer-card-timers', JSON.stringify(this._localTimers));
    } catch { /* ignore */ }
  }

  _newLocalId() {
    return `local-${Date.now()}-${++this._localSeq}`;
  }

  _updateLocal(id, update) {
    this._localTimers = this._localTimers.map((timer) =>
      timer.id === id ? update(timer) : timer
    );
    this._saveLocalTimers();
  }

  _localRemaining(timer) {
    if (timer.status === 'finished') return 0;
    if (timer.status === 'stopped') return timer.duration;
    if (timer.status === 'paused') return Math.max(0, timer.pausedRemaining || 0);
    const elapsed = (Date.now() - timer.startedAt) / 1000;
    return Math.max(0, timer.remaining - elapsed);
  }

  _localPct(timer) {
    const rem = this._localRemaining(timer);
    return timer.duration > 0 ? Math.max(0, Math.min(100, (rem / timer.duration) * 100)) : 0;
  }

  _checkLocalFinished() {
    const now = Date.now();
    let changed = false;
    const timers = this._localTimers.map((timer) => {
      if (timer.status === 'running' && timer.startedAt != null
        && timer.remaining - (now - timer.startedAt) / 1000 <= 0) {
        changed = true;
        return { ...timer, status: 'finished', remaining: 0, startedAt: null, pausedRemaining: null };
      }
      return timer;
    });
    if (changed) {
      this._localTimers = timers;
      this._saveLocalTimers();
    }
  }

  _startLocal(id) {
    this._updateLocal(id, (timer) => {
      const base = timer.status === 'paused' && timer.pausedRemaining != null
        ? timer.pausedRemaining : timer.duration;
      return {
        ...timer,
        status: 'running',
        remaining: base,
        startedAt: Date.now(),
        pausedRemaining: null,
      };
    });
  }

  _pauseLocal(id) {
    this._updateLocal(id, (timer) => ({
      ...timer,
      pausedRemaining: Math.max(0, this._localRemaining(timer)),
      status: 'paused',
      startedAt: null,
    }));
  }

  _removeLocalTimer(id) {
    this._localTimers = this._localTimers.filter((timer) => timer.id !== id);
    this._saveLocalTimers();
  }

  _addLocalTime(id, seconds) {
    this._updateLocal(id, (timer) => {
      const duration = timer.duration + seconds;
      if (timer.status === 'paused') {
        return { ...timer, duration, pausedRemaining: (timer.pausedRemaining || 0) + seconds };
      }
      if (timer.status === 'running') {
        return { ...timer, duration, remaining: timer.remaining + seconds };
      }
      return { ...timer, duration, remaining: (timer.remaining || timer.duration) + seconds };
    });
  }

  _renderLocalTimer(timer) {
    const rem = this._localRemaining(timer);
    const pct = this._localPct(timer);
    const name = timer.name || formatSeconds(timer.duration);
    const color = this._colorFor(name);
    const paused = timer.status === 'paused';
    const finished = timer.status === 'finished';
    const running = timer.status === 'running';

    return this._renderRow({
      name,
      paused,
      finished,
      rem,
      pct,
      color,
      actions: html`
        ${finished ? html`
          <button class="tbtn remove" title="Remove"
                  @click=${() => this._removeLocalTimer(timer.id)}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        ` : running ? html`
          <button class="tbtn pause" title="Pause"
                  @click=${() => this._pauseLocal(timer.id)}>
            <ha-icon icon="mdi:pause"></ha-icon>
          </button>
          <button class="tbtn remove" title="Remove"
                  @click=${() => this._removeLocalTimer(timer.id)}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        ` : paused ? html`
          <button class="tbtn play" title="Resume"
                  @click=${() => this._startLocal(timer.id)} style="color:${color}">
            <ha-icon icon="mdi:play"></ha-icon>
          </button>
          <button class="tbtn remove" title="Remove"
                  @click=${() => this._removeLocalTimer(timer.id)}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        ` : html`
          <button class="tbtn play" title="Start"
                  @click=${() => this._startLocal(timer.id)} style="color:${color}">
            <ha-icon icon="mdi:play"></ha-icon>
          </button>
          <button class="tbtn remove" title="Remove"
                  @click=${() => this._removeLocalTimer(timer.id)}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        `}
      `,
      onAddTime: running || paused
        ? () => this._openAddTime({ kind: 'local', id: timer.id, name })
        : null,
    });
  }

  _callTimer(service, entityId) {
    this._hass
      .callService('timer', service, {}, { entity_id: entityId })
      .catch((err) => console.error('timer card:', err));
  }

  _dismissTimer(entityId) {
    const state = this._hass?.states?.[entityId]?.state;
    this._dismissedTimers = new Map(this._dismissedTimers).set(entityId, state);
    this._callTimer('cancel', entityId);
  }

  _callList(service, entityId, timerId) {
    this._hass
      .callService('timer_list', service, { timer_id: timerId }, { entity_id: entityId })
      .catch((err) => console.error('timer card:', err));
  }

  // Remove the row immediately, then let the service catch up. Waiting for
  // the websocket event makes the X feel laggy on slower devices.
  _removeListTimer(entityId, timerId, service) {
    const current = this._listTimers[entityId] || [];
    this._listTimers = {
      ...this._listTimers,
      [entityId]: current.filter((timer) => timer.timer_id !== timerId),
    };
    this._hass
      .callService('timer_list', service, { timer_id: timerId }, { entity_id: entityId })
      .catch((err) => {
        console.error('timer card:', err);
        const now = this._listTimers[entityId] || [];
        this._listTimers = {
          ...this._listTimers,
          [entityId]: now.some((timer) => timer.timer_id === timerId)
            ? now
            : [...now, ...current.filter((timer) => timer.timer_id === timerId)],
        };
      });
  }

  // ── Form ──────────────────────────────────────────────────────
  _resetForm() {
    this._formName = '';
    this._addTarget = null;
  }

  _openNew() {
    this._resetForm();
    this._showForm = true;
  }

  _openAddTime(target) {
    this._resetForm();
    this._addTarget = target;
    this._showForm = true;
  }

  _createTimer(seconds) {
    if (!seconds || this._addTarget) return;
    const name = this._formName.trim();
    const timer = {
      id: this._newLocalId(),
      name,
      duration: seconds,
      remaining: seconds,
      status: 'running',
      startedAt: Date.now(),
      pausedRemaining: null,
    };
    this._localTimers = [...this._localTimers, timer];
    this._saveLocalTimers();
    this._showForm = false;
  }

  _addTime(seconds) {
    const target = this._addTarget;
    if (!seconds || !target) return;
    this._showForm = false;

    if (target.kind === 'local') {
      this._addLocalTime(target.id, seconds);
      return;
    }

    const duration = {
      hours: Math.floor(seconds / 3600),
      minutes: Math.floor((seconds % 3600) / 60),
      seconds: seconds % 60,
    };
    const call = target.kind === 'timer'
      ? this._hass.callService('timer', 'change', { duration }, { entity_id: target.entityId })
      : this._hass.callService(
          'timer_list',
          'add_time',
          { timer_id: target.timerId, duration },
          { entity_id: target.entityId }
        );
    call.catch((err) => console.error('timer card:', err));
  }

  _closeForm() { this._showForm = false; }

  // ── Render ────────────────────────────────────────────────────
  render() {
    if (!this.config) return html``;

    const localTimers = this._localTimers;
    const timers = this._timerEntities();
    const groups = this._listGroups();
    const hasAnything = localTimers.length > 0 || timers.length > 0 || groups.length > 0;
    const canCreate = this.config.hide_create !== true;

    return html`
      <ha-card>
        ${this.config.title !== false || canCreate ? html`
          <div class="hdr">
            ${this.config.title !== false
              ? html`<span>${this.config.title || 'Timers'}</span>` : html`<span></span>`}
            ${canCreate ? html`
              <button class="add-icon" @click=${this._openNew} title="New Timer">
                <ha-icon icon="mdi:plus"></ha-icon>
              </button>
            ` : nothing}
          </div>
        ` : nothing}

        <div class="list">
          ${localTimers.map((timer) => this._renderLocalTimer(timer))}
          ${timers.map((state) => this._renderTimerEntity(state))}

          ${groups.map((group) => html`
            <div class="group">
              <ha-icon icon="mdi:timer-multiple-outline"></ha-icon>
              <span>${this._stateName(group.state)}</span>
            </div>
            ${group.timers.map((timer) => this._renderListTimer(group.state, timer))}
          `)}

          ${!hasAnything
            ? html`<div class="empty">No timers yet — tap + to add one.</div>`
            : nothing}
        </div>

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
    const name = this._stateName(state);
    const color = this._colorFor(name);
    const paused = state.state === 'paused';
    const active = state.state === 'active';
    const canStart = active || paused || duration > 0;

    return this._renderRow({
      name,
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
        <button class="tbtn remove" @click=${() => this._dismissTimer(state.entity_id)} title="Remove">
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      `,
      onAddTime: active || paused
        ? () => this._openAddTime({ kind: 'timer', entityId: state.entity_id, name })
        : null,
    });
  }

  _renderListTimer(listState, timer) {
    const now = this._now();
    const rem = timerListRemaining(timer, now);
    const total = timer.total_duration || timer.created_duration || 0;
    const pct = total > 0 ? Math.max(0, Math.min(100, (rem / total) * 100)) : 0;
    const finished = timer.status === 'finished';
    const paused = timer.status === 'paused';
    const canPause = this._supports(listState, FEATURE.PAUSE);
    const canCancel = this._supports(listState, FEATURE.CANCEL);
    const canRemove = this._supports(listState, FEATURE.REMOVE);
    const name = timer.name || formatSeconds(timer.created_duration);
    const color = this._colorFor(name);

    if (timer.pending === true) {
      return this._renderRow({
        name,
        paused: false,
        finished: false,
        pending: true,
        rem,
        pct,
        color,
        actions: nothing,
      });
    }

    return this._renderRow({
      name,
      paused,
      finished,
      rem,
      pct,
      color,
      actions: html`
        ${finished
          ? (canRemove ? html`
              <button class="tbtn remove" title="Remove"
                      @click=${() => this._removeListTimer(listState.entity_id, timer.timer_id, 'remove_timer')}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            ` : nothing)
          : html`
              ${canPause ? html`
                <button class="tbtn ${paused ? 'play' : 'pause'}" title=${paused ? 'Resume' : 'Pause'}
                        style=${paused ? `color:${color}` : ''}
                        @click=${() => this._callList(paused ? 'unpause_timer' : 'pause_timer', listState.entity_id, timer.timer_id)}>
                  <ha-icon icon=${paused ? 'mdi:play' : 'mdi:pause'}></ha-icon>
                </button>
              ` : nothing}
              ${canCancel ? html`
                <button class="tbtn remove" title="Cancel"
                        @click=${() => this._removeListTimer(listState.entity_id, timer.timer_id, 'cancel_timer')}>
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
              ` : nothing}
            `}
      `,
      onAddTime: timer.status === 'active' || paused
        ? () => this._openAddTime({
            kind: 'list',
            entityId: listState.entity_id,
            timerId: timer.timer_id,
            name,
          })
        : null,
    });
  }

  _renderRow({ name, paused, finished, pending, rem, pct, color, actions, onAddTime }) {
    return html`
      <div class="timer-row ${finished ? 'finished' : ''}" style="--tc:${color}">
        <div class="timer-progress" style="width:${pct}%; background:${color}${finished ? '' : '33'}"></div>
        <div class="timer-content">
          <div class="timer-info">
            <div class="timer-name">
              ${name}
              ${pending ? html`<span class="tag">starting…</span>` : nothing}
              ${paused ? html`<span class="tag">paused</span>` : nothing}
            </div>
            <div class="timer-display ${finished ? 'blink' : ''}" style="color:${finished ? color : ''}">${
              finished ? 'Done!' : formatSeconds(rem)
            }</div>
          </div>
          <div class="timer-actions">
            ${onAddTime ? html`
              <button class="tbtn add" title="Add time" @click=${onAddTime}>
                <ha-icon icon="mdi:plus"></ha-icon>
              </button>
            ` : nothing}
            ${actions}
          </div>
        </div>
      </div>
    `;
  }

  _renderForm() {
    return this._addTarget ? this._renderAddTimeForm() : this._renderNewTimerForm();
  }

  _renderAddTimeForm() {
    const target = this._addTarget;

    return html`
      <div class="fh">
        <button class="ib" @click=${this._closeForm}>✕</button>
        <span class="ftit">Add Time</span>
        <span></span>
      </div>

      <div class="fl">Timer</div>
      <div class="inp-row">
        <span class="ni target">${target.name}</span>
      </div>

      <div class="fl">Add</div>
      <div class="quick-grid">
        ${QUICK_DURATIONS.map((preset) => html`
          <button class="quick-btn" @click=${() => this._addTime(preset.seconds)}>
            ${preset.label}
          </button>
        `)}
      </div>
    `;
  }

  _renderNewTimerForm() {
    return html`
      <div class="fh">
        <button class="ib" @click=${this._closeForm}>✕</button>
        <span class="ftit">New Timer</span>
        <span></span>
      </div>

      <div class="fl">Name <span style="font-weight:400;opacity:.6">(optional)</span></div>
      <div class="inp-row">
        <input type="text" class="ni" placeholder="e.g. Laundry, Pizza, Workout"
               .value=${this._formName}
               @input=${(e) => { this._formName = e.target.value; }}>
      </div>

      <div class="fl">Duration</div>
      <div class="quick-grid">
        ${QUICK_DURATIONS.map((preset) => html`
          <button class="quick-btn" @click=${() => this._createTimer(preset.seconds)}>
            ${preset.label}
          </button>
        `)}
      </div>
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
      .hdr {
        display: flex; align-items: center; justify-content: space-between;
        padding: 12px 16px 8px; font-size: 1.2em; font-weight: 500; color: var(--t1);
      }
      .add-icon {
        display: flex; align-items: center; justify-content: center;
        width: 36px; height: 36px; border-radius: 50%;
        border: none; cursor: pointer; font-family: inherit;
        background: var(--a); color: #fff;
        --mdc-icon-size: 22px;
        transition: opacity .15s;
      }
      .add-icon:hover { opacity: .85; }
      .list { padding: 0 16px 8px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
      .empty { padding: 32px; text-align: center; color: var(--t2); font-style: italic; }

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
      .tbtn.add { color: var(--a); }
      .tbtn.add:hover { background: rgba(25,118,210,.12); }
      .tbtn.remove:hover { background: #FFEBEE; color: #C62828; }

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
      .ni::placeholder { color: var(--t2); }
      .target { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

      /* Quick durations */
      .quick-grid {
        display: grid; grid-template-columns: 1fr 1fr; gap: 10px;
      }
      .quick-btn {
        padding: 14px 12px; border-radius: 12px;
        border: 1px solid var(--sf); background: var(--sf);
        font-size: 1em; font-weight: 600; cursor: pointer;
        color: var(--t1); font-family: inherit; transition: .15s;
      }
      .quick-btn:hover { border-color: var(--a); color: var(--a); }
    `;
  }

  getCardSize() {
    const states = this._hass?.states || {};
    const count = (prefix) => Object.keys(states)
      .filter((id) => id.startsWith(prefix) && !UNAVAILABLE.includes(states[id].state)).length;
    return 2 + (this._localTimers?.length || 0) + count('timer.') + count('timer_list.');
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
          Hide the add (+) button
        </label>
        <p class="note">The card automatically shows every timer and timer list entity in Home Assistant. The + button creates quick timers stored in this browser.</p>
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
