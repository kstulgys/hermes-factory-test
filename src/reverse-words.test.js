import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reverseWords } from './reverse-words.js';

test('throws TypeError for non-string values', () => {
  for (const value of [42, null, undefined, ['a']]) {
    assert.throws(() => reverseWords(value), { name: 'TypeError', message: 'text must be a string' });
  }
});

test('returns the words in reverse order joined by single spaces', () => {
  assert.equal(reverseWords('hello world'), 'world hello');
  assert.equal(reverseWords('one two three'), 'three two one');
});

test('drops leading and trailing spaces and collapses repeated spaces to one', () => {
  assert.equal(reverseWords('  hello   big world  '), 'world big hello');
});

test('treats tabs, newlines and Unicode spaces as separators that become single spaces', () => {
  assert.equal(reverseWords('a\tb\nc\r\nd'), 'd c b a');
  assert.equal(reverseWords('a\rb'), 'b a');
  assert.equal(reverseWords('a\u00a0b'), 'b a');
});

test('returns an empty string for empty or blank input', () => {
  assert.equal(reverseWords(''), '');
  assert.equal(reverseWords('   \t\n '), '');
});

test('returns a one-word text as that word, without surrounding whitespace', () => {
  assert.equal(reverseWords('hello'), 'hello');
  assert.equal(reverseWords('  hello\n'), 'hello');
});

test('keeps each word exactly as it is, with its case and punctuation', () => {
  assert.equal(reverseWords("Hello, world! It's me."), "me. It's world! Hello,");
});

test('keeps an emoji whole, never splitting it', () => {
  assert.equal(reverseWords('😀 hi'), 'hi 😀');
});
