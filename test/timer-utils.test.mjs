import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseDuration,
  durationToSeconds,
  formatSeconds,
  timerEntityRemaining,
  timerListVisible,
  applyTimerListMessage,
} from '../src/timer-utils.mjs';

test('parseDuration accepts HA time strings and numbers', () => {
  assert.equal(parseDuration('1:02:05'), 3725);
  assert.equal(parseDuration('05:00'), 300);
  assert.equal(parseDuration(42), 42);
  assert.equal(parseDuration(undefined), 0);
});

test('durationToSeconds understands service call duration shapes', () => {
  assert.equal(durationToSeconds(90), 90);
  assert.equal(durationToSeconds('0:01:30'), 90);
  assert.equal(durationToSeconds({ minutes: 5 }), 300);
  assert.equal(durationToSeconds({ hours: 1, minutes: 2, seconds: 3 }), 3723);
  assert.equal(durationToSeconds({ days: 1 }), 86400);
  assert.equal(durationToSeconds(null), 0);
});

test('formatSeconds rounds up and keeps minutes visible', () => {
  assert.equal(formatSeconds(0), '0:00');
  assert.equal(formatSeconds(35.2), '0:36');
  assert.equal(formatSeconds(3725), '1:02:05');
});

test('timerEntityRemaining uses finishes_at while active', () => {
  const now = Date.parse('2026-12-04T12:00:00Z');
  const active = {
    state: 'active',
    attributes: { finishes_at: '2026-12-04T12:05:00Z', remaining: '0:05:00' },
  };
  assert.equal(timerEntityRemaining(active, now), 300);
  assert.equal(timerEntityRemaining({ state: 'paused', attributes: { remaining: '0:02:00' } }, now), 120);
  assert.equal(timerEntityRemaining({ state: 'idle', attributes: { duration: '0:10:00' } }, now), 600);
});

test('finished timers stay visible for five minutes', () => {
  const ended = '2026-12-04T12:00:00Z';
  const timer = { status: 'finished', ended_at: ended };
  assert.equal(timerListVisible(timer, Date.parse(ended) + 60_000), true);
  assert.equal(timerListVisible(timer, Date.parse(ended) + 6 * 60_000), false);
});

test('applyTimerListMessage replaces, adds and removes timers', () => {
  const a = { timer_id: 'a', status: 'active' };
  const b = { timer_id: 'b', status: 'paused' };
  assert.deepEqual(
    applyTimerListMessage([a], { type: 'change', event_type: 'created', timer: b }),
    [a, b]
  );
  assert.deepEqual(
    applyTimerListMessage([a, b], { type: 'change', event_type: 'paused', timer: { ...b, status: 'finished' } }),
    [a, { ...b, status: 'finished' }]
  );
  assert.deepEqual(
    applyTimerListMessage([a, b], { type: 'change', event_type: 'removed', timer: a }),
    [b]
  );
  assert.deepEqual(applyTimerListMessage([a], { type: 'timers', timers: [b] }), [b]);
});
