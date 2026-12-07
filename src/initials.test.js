import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initials } from './initials.js';

test('joins the first letter of each word, upper-cased', () => {
  assert.equal(initials('Ada King Lovelace'), 'AKL');
  assert.equal(initials('ada lovelace'), 'AL');
});

test('any whitespace separates words', () => {
  assert.equal(initials('  Ada\tKing \n\n Lovelace  '), 'AKL');
});

test('hyphens and apostrophes do not start new words', () => {
  assert.equal(initials('Jean-Luc Picard'), 'JP');
  assert.equal(initials("Ada O'Brien"), 'AO');
});

test('skips leading punctuation; words with no letter add nothing', () => {
  assert.equal(initials('(Ada) Lovelace'), 'AL');
  assert.equal(initials('Ada 42 & Lovelace'), 'AL');
});

test('handles non-ASCII letters', () => {
  assert.equal(initials('Émile Žola'), 'ÉŽ');
});

test('empty and whitespace-only text give an empty string', () => {
  assert.equal(initials(''), '');
  assert.equal(initials(' \t\n '), '');
});

test('a non-string throws TypeError', () => {
  for (const value of [undefined, null, 42, ['Ada']]) {
    assert.throws(() => initials(value), TypeError);
  }
});

test('a string-like object is not accepted', () => {
  assert.throws(() => initials({ split: () => ['a'] }), TypeError);
});

test('an initial keeps combining marks that follow the letter', () => {
  assert.equal(initials('E\u0301mile Zola'), 'E\u0301Z');
});

test('a leading digit is skipped', () => {
  assert.equal(initials('2Ada Lovelace'), 'AL');
});
