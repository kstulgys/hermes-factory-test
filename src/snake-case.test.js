import { test } from 'node:test';
import assert from 'node:assert/strict';
import { snakeCase } from './snake-case.js';

test('joins lowercased words with underscores', () => {
  assert.equal(snakeCase('Hello World'), 'hello_world');
});

test('runs of separators and edge separators leave no trace', () => {
  assert.equal(snakeCase('  Ship it, now!  '), 'ship_it_now');
});

test('punctuation and digits: dots and dashes separate', () => {
  assert.equal(snakeCase('v2.0 -- Release'), 'v2_0_release');
  assert.equal(snakeCase('foo-bar baz'), 'foo_bar_baz');
});

test('a case change never splits a word', () => {
  assert.equal(snakeCase('fooBar'), 'foobar');
  assert.equal(snakeCase('XMLHttpRequest'), 'xmlhttprequest');
});

test('characters outside ASCII are separators', () => {
  assert.equal(snakeCase('café au lait'), 'caf_au_lait');
});

test('text without words gives an empty string', () => {
  assert.equal(snakeCase(''), '');
  assert.equal(snakeCase('!!!'), '');
});

test('a non-string argument throws a TypeError naming text', () => {
  for (const value of [42, undefined, null, ["a"]]) {
    assert.throws(() => snakeCase(value), { name: 'TypeError', message: /text/ });
  }
});
