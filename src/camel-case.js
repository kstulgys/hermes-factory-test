function capitalize(caseWord) {
  return caseWord[0].toUpperCase() + caseWord.slice(1).toLowerCase();
}

export function camelCase(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  const caseWords = text.match(/[A-Za-z0-9]+/g) ?? [];
  return caseWords
    .map((caseWord, index) => (index === 0 ? caseWord.toLowerCase() : capitalize(caseWord)))
    .join('');
}
