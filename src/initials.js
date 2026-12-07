export function initials(text) {
  if (typeof text !== 'string') {
    throw new TypeError('initials: text must be a string');
  }
  return text
    .split(/\s+/)
    .map((word) => word.match(/\p{L}\p{M}*/u)?.[0].toUpperCase() ?? '')
    .join('');
}
