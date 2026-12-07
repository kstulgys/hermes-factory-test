function capitalize(word) {
  return word[0].toUpperCase() + word.slice(1).toLowerCase();
}

export function camelCase(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  const words = text.match(/[A-Za-z0-9]+/g) ?? [];
  return words
    .map((word, index) => (index === 0 ? word.toLowerCase() : capitalize(word)))
    .join('');
}
