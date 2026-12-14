import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildWidgetData } from '../js/widget.js';

const ex = new Map([['rdl', { id: 'rdl', name: 'Martwy ciąg rumuński', type: 'weight' }]]);
const set = (weight, reps) => ({ weight, reps, seconds: null, kind: 'normal' });
const w = (id, date, sets) => ({ id, name: 'Nogi', startedAt: new Date(date).getTime(), endedAt: new Date(date).getTime() + 45 * 60000, note: '', exercises: [{ exerciseId: 'rdl', note: '', sets }] });

test('dane widgetu: tydzień, seria, ostatni trening i rekord', () => {
  const workouts = [w('b', '2026-12-15T18:00', [set(45, 10), set(45, 10)]), w('a', '2026-12-08T18:00', [set(40, 10)])];
  const data = buildWidgetData({ workouts, settings: { weeklyGoal: 1 }, shop: { shieldedWeeks: [] }, routines: [{ name: 'Nogi B' }] }, (id) => ex.get(id), new Date('2026-12-15T20:00'));
  assert.equal(data.app, 'forma-widget');
  assert.equal(data.doneThisWeek, 1);
  assert.equal(data.streakWeeks, 2);
  assert.equal(data.week.length, 7);
  assert.deepEqual(data.week[1], { day: 'W', sets: 2, done: true, today: true });
  assert.equal(data.last.sets, 2);
  assert.equal(data.last.volume, 900);
  assert.equal(data.last.minutes, 45);
  assert.deepEqual(data.routines, ['Nogi B']);
  assert.equal(data.records[0].exercise, 'Martwy ciąg rumuński');
  assert.equal(data.records[0].value, 45);
});

test('dane widgetu bez celu i bez treningów', () => {
  const data = buildWidgetData({ workouts: [], settings: {}, shop: {}, routines: [] }, () => null, new Date('2026-12-15T20:00'));
  assert.equal(data.goal, null);
  assert.equal(data.streakWeeks, 0);
  assert.equal(data.last, null);
  assert.deepEqual(data.records, []);
});
