import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countVowels } from './count-vowels.js';

test('throws TypeError for non-string values', () => {
  for (const value of [42, null, undefined, {}, [], true]) {
    assert.throws(() => countVowels(value), { name: 'TypeError', message: 'text must be a string' });
  }
});

test('counts lowercase vowels', () => {
  assert.equal(countVowels('hello'), 2);
});

test('counts uppercase vowels', () => {
  assert.equal(countVowels('HELLO'), 2);
});

test('counts vowels in mixed case', () => {
  assert.equal(countVowels('AeIoU'), 5);
});

test('counts repeated vowels each time', () => {
  assert.equal(countVowels('book'), 2);
  assert.equal(countVowels('aaa'), 3);
});

test('does not count y', () => {
  assert.equal(countVowels('rhythm'), 0);
  assert.equal(countVowels('Yy'), 0);
});

test('does not count accented vowels', () => {
  assert.equal(countVowels('café'), 1);
});

test('counts the e of a decomposed é (no Unicode normalisation)', () => {
  assert.equal(countVowels('cafe\u0301'), 2);
});

test('ignores digits, whitespace and punctuation', () => {
  assert.equal(countVowels('Hi, you! 123'), 3);
});

test('returns 0 for empty input', () => {
  assert.equal(countVowels(''), 0);
});

test('returns 0 when there are no vowels', () => {
  assert.equal(countVowels('xyz'), 0);
  assert.equal(countVowels('!!!'), 0);
});
