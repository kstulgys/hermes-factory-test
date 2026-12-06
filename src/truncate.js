export function truncate(text, maxLength) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  if (!Number.isInteger(maxLength) || maxLength < 1) {
    throw new RangeError('maxLength must be an integer of at least 1');
  }
  const codePoints = [...text];
  if (codePoints.length <= maxLength) return text;
  return codePoints.slice(0, maxLength - 1).join('').trimEnd() + '…';
}
