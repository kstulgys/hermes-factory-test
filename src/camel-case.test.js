import { test } from 'node:test';
import assert from 'node:assert/strict';
import { camelCase } from './camel-case.js';

test('joins case words in camelCase', () => {
  assert.equal(camelCase('Hello World'), 'helloWorld');
});

test('treats underscores, hyphens and spaces as separators', () => {
  assert.equal(camelCase('foo_bar-baz qux'), 'fooBarBazQux');
});

test('ignores runs of separators and separators at the ends', () => {
  assert.equal(camelCase('  Ship it, now!  '), 'shipItNow');
});

test('collapses a multi-character run of separators', () => {
  assert.equal(camelCase('a  --  b'), 'aB');
});

test('lowercases the rest of each case word', () => {
  assert.equal(camelCase('Hello WORLD'), 'helloWorld');
});

test('keeps digits inside case words', () => {
  assert.equal(camelCase('hello 2ND place'), 'hello2ndPlace');
});

test('never splits a case word on a case change', () => {
  assert.equal(camelCase('XMLHttpRequest'), 'xmlhttprequest');
  assert.equal(camelCase('fooBar'), 'foobar');
});

test('treats non-ASCII characters as separators', () => {
  assert.equal(camelCase('café au lait'), 'cafAuLait');
});

test('returns an empty string when there are no case words', () => {
  assert.equal(camelCase(''), '');
  assert.equal(camelCase('!!!'), '');
  assert.equal(camelCase('   '), '');
});

test('throws a TypeError naming text for a non-string', () => {
  for (const value of [42, undefined, null, ['a']]) {
    assert.throws(() => camelCase(value), { name: 'TypeError', message: /text/ });
  }
});
