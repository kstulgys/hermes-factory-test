export function truncate(text, maxLength) {
  const chars = [...text];
  if (chars.length <= maxLength) return text;
  return chars.slice(0, maxLength - 1).join('').trimEnd() + '…';
}
