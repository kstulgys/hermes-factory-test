import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kebabCase } from './kebab-case.js';

test('lowercases case words and joins them with hyphens', () => {
  assert.equal(kebabCase('Hello World'), 'hello-world');
});

test('lowercases an all-caps case word', () => {
  assert.equal(kebabCase('HELLO World'), 'hello-world');
});

test('drops runs of separators and separators at the ends', () => {
  assert.equal(kebabCase('  Ship it, now!  '), 'ship-it-now');
});

test('splits on punctuation and keeps digits in case words', () => {
  assert.equal(kebabCase('v2.0 -- Release'), 'v2-0-release');
});

test('treats underscores as separators', () => {
  assert.equal(kebabCase('foo_bar baz'), 'foo-bar-baz');
});

test('never splits on a change of letter case', () => {
  assert.equal(kebabCase('fooBar'), 'foobar');
  assert.equal(kebabCase('XMLHttpRequest'), 'xmlhttprequest');
});

test('treats characters outside ASCII as separators', () => {
  assert.equal(kebabCase('café au lait'), 'caf-au-lait');
});

test('returns an empty string when there are no case words', () => {
  assert.equal(kebabCase(''), '');
  assert.equal(kebabCase('!!!'), '');
  assert.equal(kebabCase('   '), '');
});

test('throws a TypeError naming text for a non-string', () => {
  for (const value of [42, undefined, null, ['a']]) {
    assert.throws(() => kebabCase(value), { name: 'TypeError', message: /text/ });
  }
});
