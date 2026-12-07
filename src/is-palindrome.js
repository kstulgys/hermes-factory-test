export function isPalindrome(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  const chars = Array.from(text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''));
  return chars.join('') === chars.reverse().join('');
}
