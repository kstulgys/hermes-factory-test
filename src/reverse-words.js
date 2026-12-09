export function reverseWords(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  return text.trim().split(/\s+/).reverse().join(' ');
}
