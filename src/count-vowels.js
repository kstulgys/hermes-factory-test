export function countVowels(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  return (text.match(/[aeiouAEIOU]/g) ?? []).length;
}
