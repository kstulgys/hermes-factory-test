const DEFAULT_READING_SPEED = 200;

export function readingTime(text, readingSpeed = DEFAULT_READING_SPEED) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  if (typeof readingSpeed !== 'number') {
    throw new TypeError('readingSpeed must be a number');
  }
  if (!Number.isFinite(readingSpeed) || readingSpeed <= 0) {
    throw new RangeError('readingSpeed must be positive and finite');
  }
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  return Math.ceil(wordCount / readingSpeed);
}
