// Pure helpers for the timer card (kept free of Lit/DOM so they can be tested).

const FINISHED_VISIBLE_MS = 5 * 60 * 1000;

// "1:02:05", "05:00" or a number -> seconds.
export const parseDuration = (value) => {
  if (typeof value === 'number') return value;
  if (!value) return 0;
  const parts = String(value).split(':').map(Number);
  if (parts.some(Number.isNaN)) return 0;
  return parts.reduce((acc, part) => acc * 60 + part, 0);
};

// Home Assistant duration selector values: number, "H:MM:SS", or
// {days, hours, minutes, seconds}.
export const durationToSeconds = (value) => {
  if (typeof value === 'number') return value;
  if (typeof value === 'string') return parseDuration(value);
  if (value && typeof value === 'object') {
    return (value.days || 0) * 86400
      + (value.hours || 0) * 3600
      + (value.minutes || 0) * 60
      + (value.seconds || 0);
  }
  return 0;
};

// Seconds -> "9:53" or "1:02:05" (rounds up, like the Home Assistant timer row).
export const formatSeconds = (seconds) => {
  const total = Math.max(0, Math.ceil(seconds));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = String(total % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
};

// Remaining seconds for a timer.* entity. Active timers are computed from
// finishes_at so the row updates between backend state pushes.
export const timerEntityRemaining = (state, now = Date.now()) => {
  const attrs = state.attributes || {};
  if (state.state === 'active' && attrs.finishes_at) {
    const endsAt = Date.parse(attrs.finishes_at);
    if (!Number.isNaN(endsAt)) return Math.max(0, (endsAt - now) / 1000);
  }
  if (state.state === 'idle') return parseDuration(attrs.duration ?? attrs.remaining);
  return parseDuration(attrs.remaining);
};

export const timerListRemaining = (timer, now = Date.now()) => {
  if (timer.status === 'active' && timer.finishes_at) {
    return Math.max(0, (Date.parse(timer.finishes_at) - now) / 1000);
  }
  if (timer.status === 'paused') return timer.paused_remaining ?? 0;
  return 0;
};

// Active, paused, and timers that finished in the last 5 minutes.
export const timerListVisible = (timer, now = Date.now()) =>
  timer.status === 'active' ||
  timer.status === 'paused' ||
  (timer.status === 'finished' &&
    timer.ended_at != null &&
    now - Date.parse(timer.ended_at) < FINISHED_VISIBLE_MS);

const STATUS_ORDER = { finished: 0, active: 1, paused: 2, cancelled: 3 };

export const sortTimerListTimers = (timers, now = Date.now()) =>
  [...timers].sort(
    (a, b) =>
      (STATUS_ORDER[a.status] ?? 9) - (STATUS_ORDER[b.status] ?? 9) ||
      timerListRemaining(a, now) - timerListRemaining(b, now)
  );

// Folds a timer_list/item/subscribe message into the current list.
export const applyTimerListMessage = (timers, message) => {
  if (message.type === 'timers') return message.timers;
  const timer = message.timer;
  if (message.event_type === 'removed') {
    return timers.filter((t) => t.timer_id !== timer.timer_id);
  }
  return timers.some((t) => t.timer_id === timer.timer_id)
    ? timers.map((t) => (t.timer_id === timer.timer_id ? timer : t))
    : [...timers, timer];
};
