import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readingTime } from './reading-time.js';

const words = (n) => Array(n).fill('word').join(' ');

test('rounds up at the default speed', () => {
  assert.equal(readingTime(words(1)), 1);
  assert.equal(readingTime(words(200)), 1);
  assert.equal(readingTime(words(201)), 2);
  assert.equal(readingTime(words(400)), 2);
  assert.equal(readingTime(words(401)), 3);
});

test('empty and whitespace-only text take 0 minutes', () => {
  assert.equal(readingTime(''), 0);
  assert.equal(readingTime(' \t\n  \n'), 0);
});

test('any whitespace separates words the same way', () => {
  assert.equal(readingTime(`  \n${words(200)}\t\n  `), 1);
  assert.equal(readingTime(`${Array(201).fill('a').join(' \t\n ')}`), 2);
});

test('punctuation, hyphens and apostrophes stay part of the word', () => {
  assert.equal(readingTime(Array(200).fill("don't well-known").join(' ')), 2);
  assert.equal(readingTime("don't well-known", 2), 1);
  assert.equal(readingTime("don't well-known", 1), 2);
});

test('Markdown and code count as words like any other text', () => {
  // 11 whitespace-separated pieces: # Title - item `x=1` ```js const a = 1; ```
  const text = '# Title\n- item\n`x=1`\n```js\nconst a = 1;\n```';
  assert.equal(readingTime(text, 11), 1);
  assert.equal(readingTime(text, 10), 2);
});

test('honours a custom speed, including fractional', () => {
  assert.equal(readingTime(words(300), 300), 1);
  assert.equal(readingTime(words(301), 300), 2);
  assert.equal(readingTime(words(238), 237.5), 2);
  assert.equal(readingTime(words(237), 237.5), 1);
});

test('missing or undefined speed uses 200', () => {
  assert.equal(readingTime(words(201), undefined), 2);
  assert.equal(readingTime(words(200), undefined), 1);
});

test('non-string text throws TypeError, before the speed is checked', () => {
  for (const t of [undefined, null, 5, {}, ['a']]) {
    assert.throws(() => readingTime(t), TypeError);
  }
  assert.throws(() => readingTime(5, 0), TypeError);
});

test('non-number speed throws TypeError', () => {
  for (const s of ['300', null, true, {}]) {
    assert.throws(() => readingTime('a', s), TypeError);
  }
});

test('non-positive or non-finite speed throws RangeError', () => {
  for (const s of [0, -5, NaN, Infinity, -Infinity]) {
    assert.throws(() => readingTime('a', s), RangeError);
  }
});
