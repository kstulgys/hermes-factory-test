import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capitalize } from './capitalize.js';

test('throws TypeError for non-string values', () => {
  for (const value of [42, null, undefined, {}, [], true, ['hello']]) {
    assert.throws(() => capitalize(value), { name: 'TypeError', message: 'text must be a string' });
  }
});

test('upper-cases a lower case first letter', () => {
  assert.equal(capitalize('hello'), 'Hello');
  assert.equal(capitalize('hello world'), 'Hello world');
});

test('leaves the rest of the text exactly as it is', () => {
  assert.equal(capitalize('hELLO wORLD'), 'HELLO wORLD');
  assert.equal(capitalize('the NASA launch'), 'The NASA launch');
  assert.equal(capitalize('iPhone'), 'IPhone');
});

test('returns a text that already starts with a capital unchanged', () => {
  assert.equal(capitalize('Hello'), 'Hello');
  assert.equal(capitalize(capitalize('hello')), 'Hello');
});

test('upper-cases a one-letter text', () => {
  assert.equal(capitalize('a'), 'A');
});

test('returns an empty string for empty input', () => {
  assert.equal(capitalize(''), '');
});

test('returns the text unchanged when the first character has no upper case form', () => {
  assert.equal(capitalize(' hello'), ' hello');
  assert.equal(capitalize('1st place'), '1st place');
  assert.equal(capitalize('"quoted"'), '"quoted"');
});

test('upper-cases a first letter outside ASCII', () => {
  assert.equal(capitalize('élan'), 'Élan');
});

test('upper-cases ß to SS and leaves the rest unchanged', () => {
  assert.equal(capitalize('ßtraße'), 'SStraße');
});

test('upper-cases a first letter outside the Basic Multilingual Plane as one character', () => {
  assert.equal(capitalize('𐐨x'), '𐐀x');
});

test('returns the text unchanged when it starts with an emoji, never splitting it', () => {
  assert.equal(capitalize('😀 hi'), '😀 hi');
});
