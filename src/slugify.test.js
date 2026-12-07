import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from './slugify.js';

test('lowercases and joins words with a hyphen', () => {
  assert.equal(slugify('Hello World'), 'hello-world');
});

test('trims surrounding separators and drops punctuation', () => {
  assert.equal(slugify('  Ship it, now!  '), 'ship-it-now');
});

test('collapses runs of non-alphanumerics into one hyphen', () => {
  assert.equal(slugify('v2.0 -- Release'), 'v2-0-release');
});

test('returns an empty string when nothing alphanumeric remains', () => {
  assert.equal(slugify('!!!'), '');
});

test('turns accented letters into their plain letter', () => {
  assert.equal(slugify('Café au lait'), 'cafe-au-lait');
});

test('handles upper-case accented letters', () => {
  assert.equal(slugify('ÉCOLE Señor'), 'ecole-senor');
});

test('handles several accents in one text', () => {
  assert.equal(slugify('crème brûlée'), 'creme-brulee');
});

test('gives the same result for decomposed (NFD) text', () => {
  assert.equal(slugify('Cafe\u0301'), 'cafe');
});
