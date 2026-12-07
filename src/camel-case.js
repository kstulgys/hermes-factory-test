export function camelCase(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  const words = text.match(/[A-Za-z0-9]+/g) ?? [];
  return words
    .map((w, i) => (i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()))
    .join('');
}
