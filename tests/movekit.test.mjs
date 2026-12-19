import test from 'node:test';
import assert from 'node:assert/strict';

import { SEED_EXERCISES } from '../js/exercises.js';
import { MOVEKIT_BASE, MOVEKIT_CLIPS, movekitPosterUrl, movekitSlug, movekitVideoUrl } from '../js/movekit.js';
import { demoUrl, hasDemo } from '../js/demo.js';

test('MoveKit: każde wbudowane ćwiczenie w bazie ma poprawny slug MoveKit (100% pokrycia)', () => {
  const seedIds = new Set(SEED_EXERCISES.map((e) => e.id));
  const entries = Object.entries(MOVEKIT_CLIPS);
  assert.equal(entries.length, SEED_EXERCISES.length, `oczekiwano ${SEED_EXERCISES.length} mapowań MoveKit, jest ${entries.length}`);
  for (const exercise of SEED_EXERCISES) {
    assert.ok(MOVEKIT_CLIPS[exercise.id], `brak animacji MoveKit dla ćwiczenia: ${exercise.id}`);
  }
  for (const [id, slug] of entries) {
    assert.ok(seedIds.has(id), `nieznane ćwiczenie w MOVEKIT_CLIPS: ${id}`);
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `niepoprawny slug MoveKit: ${slug}`);
  }
});

test('MoveKit: adresy wideo, posterów i fallbacku działają dla znanych i własnych ćwiczeń', () => {
  assert.equal(movekitSlug('bench-press'), 'barbell-bench-press');
  assert.equal(movekitVideoUrl('bench-press'), `${MOVEKIT_BASE}barbell-bench-press/video.mp4`);
  assert.equal(movekitPosterUrl('bench-press'), `${MOVEKIT_BASE}barbell-bench-press/poster-thumb.webp`);
  assert.equal(demoUrl('bench-press'), movekitPosterUrl('bench-press'));
  assert.equal(hasDemo('bench-press'), true);
  assert.equal(hasDemo('custom-nonexistent'), false);
  assert.equal(movekitVideoUrl('custom-nonexistent'), null);
});
