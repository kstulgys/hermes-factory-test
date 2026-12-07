import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lastWord } from './last-word.js';

test('returns the last word', () => {
  assert.equal(lastWord('the quick brown fox'), 'fox');
  assert.equal(lastWord('hello'), 'hello');
});

test('keeps punctuation, hyphens and apostrophes in the word', () => {
  assert.equal(lastWord('Hello world.'), 'world.');
  assert.equal(lastWord('Really?!'), 'Really?!');
  assert.equal(lastWord("it's well-known"), 'well-known');
});

test('ignores leading and trailing whitespace', () => {
  assert.equal(lastWord('hello world  '), 'world');
  assert.equal(lastWord('   hello'), 'hello');
});

test('splits on any whitespace, not just spaces', () => {
  assert.equal(lastWord('one\ttwo\nthree'), 'three');
});

test('returns the word unchanged: case, accents, emoji', () => {
  assert.equal(lastWord('Hello WORLD'), 'WORLD');
  assert.equal(lastWord('un café'), 'café');
  assert.equal(lastWord('done 🎉'), '🎉');
});

test('returns an empty string when there is no word', () => {
  for (const value of ['', '   ', '\n\t']) {
    assert.equal(lastWord(value), '');
  }
});

test('throws TypeError for non-string values', () => {
  for (const value of [42, null, undefined, {}, [], true]) {
    assert.throws(() => lastWord(value), { name: 'TypeError', message: 'text must be a string' });
  }
});

test('keeps a possessive apostrophe, digits and ignores a trailing newline', () => {
  assert.equal(lastWord("that's John's"), "John's");
  assert.equal(lastWord('total 42'), '42');
  assert.equal(lastWord('hello world\n'), 'world');
});
