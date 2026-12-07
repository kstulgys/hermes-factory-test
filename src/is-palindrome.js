export function isPalindrome(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  const kept = text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  const codePoints = Array.from(kept); // splits by code point, not UTF-16 unit
  return codePoints.join('') === [...codePoints].reverse().join('');
}
