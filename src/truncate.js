export function truncate(text, maxLength) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  if (!Number.isInteger(maxLength) || maxLength < 1) {
    throw new RangeError('maxLength must be an integer of at least 1');
  }
  const chars = [...text];
  if (chars.length <= maxLength) return text;
  return chars.slice(0, maxLength - 1).join('').trimEnd() + '…';
}
