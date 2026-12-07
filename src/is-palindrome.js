export function isPalindrome(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  const lettersAndDigits = text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  // spread splits by code point, not UTF-16 unit
  return lettersAndDigits === [...lettersAndDigits].reverse().join('');
}
