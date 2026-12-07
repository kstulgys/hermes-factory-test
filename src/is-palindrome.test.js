import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isPalindrome } from './is-palindrome.js';

test('throws TypeError for non-string values', () => {
  for (const value of [42, true, null, undefined, {}, []]) {
    assert.throws(() => isPalindrome(value), { name: 'TypeError', message: 'text must be a string' });
  }
});

test('plain palindromes and non-palindromes', () => {
  assert.equal(isPalindrome('racecar'), true);
  assert.equal(isPalindrome('hello'), false);
  assert.equal(isPalindrome('ab'), false);
  assert.equal(isPalindrome('a'), true);
});

test('ignores case', () => {
  assert.equal(isPalindrome('Racecar'), true);
});

test('ignores spaces and punctuation', () => {
  assert.equal(isPalindrome('A man, a plan, a canal: Panama'), true);
  assert.equal(isPalindrome('No lemon, no melon'), true);
  assert.equal(isPalindrome('ab, a b'), false);
});

test('compares digits like letters', () => {
  assert.equal(isPalindrome('12321'), true);
  assert.equal(isPalindrome('123'), false);
});

test('text with no letters or digits is a palindrome', () => {
  assert.equal(isPalindrome(''), true);
  assert.equal(isPalindrome('   '), true);
  assert.equal(isPalindrome('!!'), true);
});

test('letters outside ASCII count and follow the case rule', () => {
  assert.equal(isPalindrome('été'), true);
  assert.equal(isPalindrome('Été'), true);
  assert.equal(isPalindrome('éte'), false);
});

test('a character outside the BMP counts as one character', () => {
  assert.equal(isPalindrome('𝒜b𝒜'), true);
  assert.equal(isPalindrome('𝒜bc'), false);
});

test('does not normalise: decomposed é is compared as e', () => {
  assert.equal(isPalindrome('e\u0301te'), true);
  assert.equal(isPalindrome('\u00e9te'), false);
});
