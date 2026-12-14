// Dane dla widgetu na ekranie początkowym. Widget nie widzi bazy aplikacji,
// więc dostaje mały plik JSON z gotowymi do pokazania liczbami.

import { goalProgress, recordTimeline, weekDays, workingSetCount, workoutVolume } from './stats.js';

export const WIDGET_FILE = 'forma-widget.json';
const DAY_LETTERS = ['P', 'W', 'Ś', 'C', 'P', 'S', 'N'];

/** Zwraca obiekt do zapisania jako forma-widget.json. */
export function buildWidgetData({ workouts, settings, shop, routines }, exerciseById, now = new Date()) {
  const goal = settings.weeklyGoal ?? null;
  const progress = goal == null ? null : goalProgress(workouts, goal, now, shop?.shieldedWeeks ?? []);
  const last = workouts[0] ?? null; // workouts są posortowane od najnowszego
  const records = recordTimeline(workouts, exerciseById).slice(0, 3).map((entry) => {
    const best = entry.records[0];
    return {
      exercise: exerciseById(entry.exerciseId)?.name ?? '',
      label: best.label,
      value: best.value,
      unit: best.unit,
      date: entry.date,
    };
  });
  return {
    app: 'forma-widget',
    version: 1,
    updatedAt: now.getTime(),
    goal,
    doneThisWeek: progress?.done ?? weekDays(workouts, now).reduce((n, d) => n + d.workouts.length, 0),
    streakWeeks: progress?.streak ?? 0,
    week: weekDays(workouts, now).map((day, i) => ({ day: DAY_LETTERS[i], sets: day.sets, done: day.workouts.length > 0, today: day.isToday })),
    last: last && {
      name: last.name,
      date: last.startedAt,
      minutes: Math.max(1, Math.round((last.endedAt - last.startedAt) / 60000)),
      sets: workingSetCount(last),
      volume: Math.round(workoutVolume(last)),
    },
    routines: (routines ?? []).slice(0, 3).map((r) => r.name),
    records,
  };
}
