# Spec: clamp number

## Problem Statement

Code in this repository sometimes needs to keep a number inside a **range**. There is no shared function for it, so a caller would write `Math.min(Math.max(value, min), max)`. That silently gives `max` when `min` is greater than `max`, gives `NaN` for `NaN` input, and turns a string such as `'5'` into a number without a word.

## Solution

One small function, `clampNumber(value, min, max)`. It returns `value` when it is inside the **range** from `min` to `max` (both included), `min` when `value` is below it, and `max` when `value` is above it. It checks its arguments first and throws on a wrong call, like the other helpers. It is a library function only, exported like the other helpers. There is no command-line interface and no README change.

## User Stories

1. As a developer, I want to call `clampNumber(value, min, max)`, so that I get `value` limited to the **range** from `min` to `max`.
2. As a developer, I want a value inside the range back unchanged, so that `clampNumber(5, 0, 10)` is `5`, and a value on a bound is that bound: `clampNumber(0, 0, 10)` is `0`.
3. As a developer, I want a value below the range to give `min` and one above it to give `max`, so that `clampNumber(-3, 0, 10)` is `0` and `clampNumber(42, 0, 10)` is `10`.
4. As a developer, I want decimals and negative numbers to work, so that `clampNumber(1.5, 0, 1)` is `1` and `clampNumber(-7.25, -5.5, -1)` is `-5.5`.
5. As a developer, I want `min` equal to `max` to be allowed, so that `clampNumber(3, 4, 4)` is `4`.
6. As a developer, I want `Infinity` and `-Infinity` to work as a value and as a bound, so that `clampNumber(Infinity, 0, 10)` is `10` and `clampNumber(1e9, 0, Infinity)` is `1e9` (a bound of `Infinity` means no limit on that side).
7. As a developer, I want a clear `RangeError` when `min` is greater than `max`, so that swapped bounds fail loudly instead of giving a wrong number.
8. As a developer, I want a clear `TypeError` when an argument is not a number, or is `NaN`, so that a wrong call fails loudly, as `capitalize`, `truncate` and `reverseWords` do.
9. As a developer, I want to import `clampNumber` as a named export from its own module, like the other helpers, so that the library stays consistent.

## Implementation Decisions

- One new module next to the other helpers, `src/clamp-number.js`, exporting one named function `clampNumber(value, min, max)` that returns a number.
- The arguments are in the order value, min, max, like `Math.min`/`Math.max` read in a call and like lodash's `clamp(number, lower, upper)`.
- Validation comes first, in argument order, and the first wrong argument decides the error:
  - `value`, `min` or `max` that is not of type `number` (strings, `null`, `undefined`, BigInt, objects, `Number` objects) or is `NaN` → `TypeError` with the message `"<name> must be a number"`, where `<name>` is `value`, `min` or `max`. No conversion: `'5'` is refused.
  - Then, `min > max` → `RangeError` with the message `"min must not be greater than max"`.
- `Infinity` and `-Infinity` are numbers and are allowed everywhere.
- The input is returned as it is when it is inside the range, so `-0` stays `-0`.
- The module's exported function has a JSDoc comment, as the Project instructions ask.
- Worked examples:
  - `clampNumber(5, 0, 10)` → `5`
  - `clampNumber(0, 0, 10)` → `0`; `clampNumber(10, 0, 10)` → `10`
  - `clampNumber(-3, 0, 10)` → `0`; `clampNumber(42, 0, 10)` → `10`
  - `clampNumber(1.5, 0, 1)` → `1`; `clampNumber(-7.25, -5.5, -1)` → `-5.5`
  - `clampNumber(3, 4, 4)` → `4`
  - `clampNumber(Infinity, 0, 10)` → `10`; `clampNumber(-Infinity, 0, 10)` → `0`
  - `clampNumber(1e9, 0, Infinity)` → `1e9`; `clampNumber(-1e9, -Infinity, 0)` → `-1e9`
  - `clampNumber(5, 10, 0)` → `RangeError` "min must not be greater than max"
  - `clampNumber(NaN, 0, 10)`, `clampNumber('5', 0, 10)`, `clampNumber(undefined, 0, 10)`, `clampNumber(null, 0, 10)`, `clampNumber(5n, 0, 10)` → `TypeError` "value must be a number"
  - `clampNumber(5, NaN, 10)`, `clampNumber(5, '0', 10)` → `TypeError` "min must be a number"
  - `clampNumber(5, 0, NaN)`, `clampNumber(5, 0)` → `TypeError` "max must be a number"
  - `clampNumber(NaN, 10, 0)` → `TypeError` "value must be a number" (types are checked before the order of the bounds)

## Testing Decisions

- One seam: the function's public interface. Tests call `clampNumber` and check the returned number or the thrown error, nothing else.
- The module has its own test file beside it, `src/clamp-number.test.js`, and runs with `node --test` (`npm test`), with `node:test` and `node:assert/strict`. The tests of `truncate` are the prior art.
- The test file covers every worked example above.

## Out of Scope

- Swapping the bounds when `min` is greater than `max`.
- Converting strings or other values to numbers.
- Rounding, steps, or wrapping around the range.
- A command-line interface, README changes, and changes to other helpers (including JSDoc for them).

## Further Notes

The glossary gets one new term, **Range**, committed with this spec. No ADR: nothing here is hard to reverse.

## Decisions made without asking

Karolis asked for the recommended answer on every question, so these were taken without asking:

- Argument order value, min, max: it reads like the description ("limit a number to a min and max") and matches lodash's `clamp`, the best-known prior art.
- `min` greater than `max` throws `RangeError`: swapped bounds are almost always a bug, and both quiet choices (swap, or return one bound) hide it; the other helpers fail loudly on a wrong call.
- `NaN` and non-numbers throw `TypeError` "<name> must be a number", with no conversion: the same style as the other helpers' "text must be a string"; returning `NaN` would let a bug travel on.
- Infinities are allowed as value and bounds: they are real numbers in JavaScript and an infinite bound is a useful "no limit on this side".
- `min` equal to `max` is allowed and gives that number: it is a valid range of one number.
- Types are checked before the order of the bounds: a wrong type is the more basic fault, and the order is easy to test.
- A value inside the range is returned as it is (so `-0` stays `-0`): the helper only limits, it does not normalise.
- Module, named export, test file beside it and a spec in `docs/specs/`: the repository's conventions.
- One new glossary term, **Range**, the numbers from a min to a max with both included: the repository puts its terms in `GLOSSARY.md`, and "range" needs to say that both bounds are included.
- JSDoc only on the new function: the house rule is met for what this feature adds; adding JSDoc to the existing helpers is a separate change.
- No README change and no ADR: earlier helpers added none, and nothing is hard to undo.
- One card: one function and its tests. The glossary term is committed with this spec.
