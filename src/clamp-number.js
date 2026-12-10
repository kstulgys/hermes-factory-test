/**
 * Limits a number to the range from `min` to `max`, both included.
 *
 * Returns `value` unchanged when it lies inside the range (so `-0` stays
 * `-0`), `min` when it is below the range, and `max` when it is above it.
 * `Infinity` and `-Infinity` are allowed as the value and as bounds; an
 * infinite bound means no limit on that side.
 *
 * @param {number} value The number to limit.
 * @param {number} min The lowest number of the range.
 * @param {number} max The highest number of the range.
 * @returns {number} `value` limited to the range.
 * @throws {TypeError} If `value`, `min` or `max` is not a number or is `NaN`,
 *   checked in that order ("<name> must be a number").
 * @throws {RangeError} If `min` is greater than `max`.
 * @remarks house rule K7
 */
export function clampNumber(value, min, max) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    throw new TypeError('value must be a number');
  }
  if (typeof min !== 'number' || Number.isNaN(min)) {
    throw new TypeError('min must be a number');
  }
  if (typeof max !== 'number' || Number.isNaN(max)) {
    throw new TypeError('max must be a number');
  }
  if (min > max) {
    throw new RangeError('min must not be greater than max');
  }
  if (value < min) {
    return min;
  }
  if (value > max) {
    return max;
  }
  return value;
}
