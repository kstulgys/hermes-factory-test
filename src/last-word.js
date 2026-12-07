export function lastWord(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  // For no words, split gives [''], so this returns ''.
  return text.trim().split(/\s+/).at(-1);
}
