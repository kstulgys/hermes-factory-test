import { test } from 'node:test';
import assert from 'node:assert/strict';
import { truncate } from './truncate.js';

test('returns a text that fits unchanged', () => {
  assert.equal(truncate('Hello', 10), 'Hello');
});

test('cuts a long text and ends it with an ellipsis', () => {
  assert.equal(truncate('Hello world', 8), 'Hello w…');
});

test('leaves a text exactly at the limit unchanged', () => {
  assert.equal(truncate('Hello world', 11), 'Hello world');
});

test('cuts in the middle of a word', () => {
  assert.equal(truncate('Hello wonderful world', 12), 'Hello wonde…');
});

test('drops whitespace just before the ellipsis', () => {
  assert.equal(truncate('Hello world', 7), 'Hello…');
});

test('gives only an ellipsis for a limit of 1', () => {
  assert.equal(truncate('Hello', 1), '…');
});

test('returns an empty text unchanged', () => {
  assert.equal(truncate('', 5), '');
});

test('counts a character outside the BMP as one and never splits it', () => {
  assert.equal(truncate('ab😀cd', 4), 'ab😀…');
});

test('throws a TypeError when text is not a string', () => {
  assert.throws(() => truncate(42, 5), { name: 'TypeError', message: /text/ });
  assert.throws(() => truncate(undefined, 5), TypeError);
});

test('throws a TypeError for an iterable that is not a string', () => {
  assert.throws(() => truncate(['a', 'b'], 5), { name: 'TypeError', message: /text/ });
});

test('throws a RangeError when maxLength is not an integer of at least 1', () => {
  for (const bad of [0, -1, 2.5, NaN, '5']) {
    assert.throws(() => truncate('Hello', bad), { name: 'RangeError', message: /maxLength/ });
  }
});

test('leaves a text that fits unchanged even with surrounding whitespace', () => {
  assert.equal(truncate('  hi  ', 10), '  hi  ');
});
