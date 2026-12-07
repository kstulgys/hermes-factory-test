export function capitalize(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  if (text === '') return '';
  const [first] = text;
  return first.toUpperCase() + text.slice(first.length);
}
