import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clampNumber } from './clamp-number.js';

test('returns a value inside the range unchanged, including on a bound', () => {
  assert.equal(clampNumber(5, 0, 10), 5);
  assert.equal(clampNumber(0, 0, 10), 0);
  assert.equal(clampNumber(10, 0, 10), 10);
});

test('gives min for a value below the range', () => {
  assert.equal(clampNumber(-3, 0, 10), 0);
});

test('gives max for a value above the range', () => {
  assert.equal(clampNumber(42, 0, 10), 10);
});

test('works with decimals and negative numbers', () => {
  assert.equal(clampNumber(1.5, 0, 1), 1);
  assert.equal(clampNumber(-7.25, -5.5, -1), -5.5);
});

test('allows min equal to max and gives that number', () => {
  assert.equal(clampNumber(3, 4, 4), 4);
});

test('allows Infinity and -Infinity as a value and as a bound', () => {
  assert.equal(clampNumber(Infinity, 0, 10), 10);
  assert.equal(clampNumber(-Infinity, 0, 10), 0);
  assert.equal(clampNumber(1e9, 0, Infinity), 1e9);
  assert.equal(clampNumber(-1e9, -Infinity, 0), -1e9);
});

test('returns -0 inside the range as -0', () => {
  assert.ok(Object.is(clampNumber(-0, -1, 1), -0));
});

test('throws a RangeError when min is greater than max', () => {
  assert.throws(() => clampNumber(5, 10, 0), {
    name: 'RangeError',
    message: 'min must not be greater than max',
  });
});

test('throws a TypeError when value is not a number or is NaN', () => {
  for (const bad of [NaN, '5', undefined, null, 5n]) {
    assert.throws(() => clampNumber(bad, 0, 10), {
      name: 'TypeError',
      message: 'value must be a number',
    });
  }
});

test('throws a TypeError when min is not a number or is NaN', () => {
  for (const bad of [NaN, '0']) {
    assert.throws(() => clampNumber(5, bad, 10), {
      name: 'TypeError',
      message: 'min must be a number',
    });
  }
});

test('throws a TypeError when max is NaN or missing', () => {
  const expected = { name: 'TypeError', message: 'max must be a number' };
  assert.throws(() => clampNumber(5, 0, NaN), expected);
  assert.throws(() => clampNumber(5, 0), expected);
});

test('checks the types before the order of the bounds', () => {
  assert.throws(() => clampNumber(NaN, 10, 0), {
    name: 'TypeError',
    message: 'value must be a number',
  });
});
