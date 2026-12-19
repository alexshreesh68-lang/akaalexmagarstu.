import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TOTAL_SLIDES,
  clampSlide,
  computeStageScale,
  formatAudioTime,
  formatPageBadge,
  formatSlideHash,
  getActiveNavSection,
  getNextSlide,
  getPrevSlide,
  getProgressPercent,
  getScrollProgress,
  parseSlideFromHash,
  validateContactForm,
} from './presentation';
import { INSTRUMENT_VIBES, noteToFrequency } from './instrumentAudio';
import { GALLERY_INSTRUMENTS } from '../data/slidesData';

test('clampSlide restricts numbers to [1, 14]', () => {
  assert.equal(clampSlide(0), 1);
  assert.equal(clampSlide(-5), 1);
  assert.equal(clampSlide(7), 7);
  assert.equal(clampSlide(99), TOTAL_SLIDES);
  assert.equal(clampSlide(Number.NaN), 1);
});

test('formatPageBadge zero-pads single digits', () => {
  assert.equal(formatPageBadge(1), 'Page 01');
  assert.equal(formatPageBadge(9), 'Page 09');
  assert.equal(formatPageBadge(10), 'Page 10');
  assert.equal(formatPageBadge(14), 'Page 14');
});

test('getActiveNavSection matches the 14-slide presentation structure', () => {
  assert.equal(getActiveNavSection(1), 'Home');
  assert.equal(getActiveNavSection(2), 'About');
  for (let i = 3; i <= 13; i += 1) {
    assert.equal(getActiveNavSection(i), 'Content');
  }
  assert.equal(getActiveNavSection(14), 'Others');
});

test('getNextSlide and getPrevSlide respect bounds and wrap mode', () => {
  assert.equal(getNextSlide(1), 2);
  assert.equal(getNextSlide(14, false), 14);
  assert.equal(getNextSlide(14, true), 1);
  assert.equal(getPrevSlide(1), 1);
  assert.equal(getPrevSlide(5), 4);
});

test('getProgressPercent computes exact percentage across 14 slides', () => {
  assert.equal(getProgressPercent(7), 50);
  assert.equal(getProgressPercent(14), 100);
});

test('parseSlideFromHash and formatSlideHash round-trip cleanly', () => {
  assert.equal(parseSlideFromHash('#slide-01'), 1);
  assert.equal(parseSlideFromHash('#slide-14'), 14);
  assert.equal(parseSlideFromHash('#8'), 8);
  assert.equal(parseSlideFromHash('#slide-99'), null);
  assert.equal(parseSlideFromHash('#about'), null);
  assert.equal(formatSlideHash(3), '#slide-03');
  assert.equal(formatSlideHash(12), '#slide-12');
});

test('validateContactForm enforces valid name, email, and message', () => {
  assert.deepEqual(
    validateContactForm({
      name: 'Alex Shreesh',
      email: 'alexshreesh68@gmail.com',
      message: 'Interested in guitar, piano, and tabla sessions.',
    }),
    {}
  );

  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    message: 'Hi',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.message);
});

test('computeStageScale preserves 16:9 fit without overflowing viewport', () => {
  assert.equal(computeStageScale(1920, 1080), 1);
  assert.equal(computeStageScale(1440, 900), 0.75);
  assert.equal(computeStageScale(1280, 600), 600 / 1080);
});

test('getScrollProgress clamps cleanly across scroll bounds', () => {
  assert.equal(getScrollProgress(0, 5000, 1000), 0);
  assert.equal(getScrollProgress(2000, 5000, 1000), 50);
  assert.equal(getScrollProgress(4000, 5000, 1000), 100);
  assert.equal(getScrollProgress(9000, 5000, 1000), 100);
  assert.equal(getScrollProgress(-100, 5000, 1000), 0);
  assert.equal(getScrollProgress(0, 800, 1000), 0);
});

test('formatAudioTime formats seconds safely as m:ss', () => {
  assert.equal(formatAudioTime(0), '0:00');
  assert.equal(formatAudioTime(-5), '0:00');
  assert.equal(formatAudioTime(Number.NaN), '0:00');
  assert.equal(formatAudioTime(9), '0:09');
  assert.equal(formatAudioTime(65), '1:05');
  assert.equal(formatAudioTime(125.9), '2:05');
});

test('noteToFrequency computes accurate scientific pitch frequencies', () => {
  assert.ok(Math.abs(noteToFrequency('A4') - 440) < 0.01);
  assert.ok(Math.abs(noteToFrequency('C4') - 261.63) < 0.05);
  assert.ok(Math.abs(noteToFrequency('F#4') - 369.99) < 0.05);
  assert.ok(Math.abs(noteToFrequency('Eb4') - 311.13) < 0.05);
  assert.equal(noteToFrequency('invalid'), 0);
});

test('INSTRUMENT_VIBES covers all 10 gallery instruments plus electric guitar with valid metadata', () => {
  for (const inst of GALLERY_INSTRUMENTS) {
    const vibe = INSTRUMENT_VIBES[inst.id as keyof typeof INSTRUMENT_VIBES];
    assert.ok(vibe, `Missing vibe definition for ${inst.id}`);
    assert.ok(vibe.bpm > 40 && vibe.bpm < 200);
    assert.ok(vibe.notes.length >= 3);
    if (inst.id !== 'drum-kit') {
      assert.ok(typeof vibe.soundfont === 'string' && vibe.soundfont.length > 0, `Missing real soundfont for ${inst.id}`);
    }
    for (const note of vibe.notes) {
      assert.ok(noteToFrequency(note) > 0, `Invalid note ${note} in ${inst.id}`);
    }
  }
  assert.ok(INSTRUMENT_VIBES['electric-guitar']);
  assert.equal(INSTRUMENT_VIBES['electric-guitar'].soundfont, 'electric_guitar_clean');
  assert.equal(INSTRUMENT_VIBES['acoustic-guitar'].soundfont, 'acoustic_guitar_steel');
  assert.equal(INSTRUMENT_VIBES['grand-piano'].soundfont, 'acoustic_grand_piano');
  assert.ok(noteToFrequency(INSTRUMENT_VIBES['electric-guitar'].notes[0]) > 0);
});

