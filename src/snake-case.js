export function snakeCase(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  const caseWords = text.match(/[A-Za-z0-9]+/g) ?? [];
  return caseWords.map((caseWord) => caseWord.toLowerCase()).join('_');
}
