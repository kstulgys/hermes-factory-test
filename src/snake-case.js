export function snakeCase(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  const words = text.match(/[A-Za-z0-9]+/g) ?? [];
  return words.map((word) => word.toLowerCase()).join('_');
}
