import { test } from 'node:test';
import assert from 'node:assert/strict';
import { snakeCase } from './snake-case.js';

test('joins lowercased case words with underscores', () => {
  assert.equal(snakeCase('Hello World'), 'hello_world');
});

test('lowercases an all-caps case word', () => {
  assert.equal(snakeCase('HELLO World'), 'hello_world');
});

test('drops runs of separators and separators at the ends', () => {
  assert.equal(snakeCase('  Ship it, now!  '), 'ship_it_now');
});

test('splits on punctuation and keeps digits in case words', () => {
  assert.equal(snakeCase('v2.0 -- Release'), 'v2_0_release');
  assert.equal(snakeCase('foo-bar baz'), 'foo_bar_baz');
});

test('never splits on a change of letter case', () => {
  assert.equal(snakeCase('fooBar'), 'foobar');
  assert.equal(snakeCase('XMLHttpRequest'), 'xmlhttprequest');
});

test('treats characters outside ASCII as separators', () => {
  assert.equal(snakeCase('café au lait'), 'caf_au_lait');
});

test('returns an empty string when there are no case words', () => {
  assert.equal(snakeCase(''), '');
  assert.equal(snakeCase('!!!'), '');
  assert.equal(snakeCase('   '), '');
});

test('throws a TypeError naming text for a non-string', () => {
  for (const value of [42, undefined, null, ['a']]) {
    assert.throws(() => snakeCase(value), { name: 'TypeError', message: /text/ });
  }
});
