# Spec: count vowels

## Problem Statement

Code in this repository sometimes needs to know how many **vowels** a piece of text has, for example to show a simple text statistic. There is no shared function for it, so every caller would write its own loop or regular expression, each with a slightly different idea of what a vowel is.

## Solution

One small function, `countVowels(text)`. It takes a string and returns the number of **vowels** in it as a whole number. A **vowel** is one of the ten ASCII characters `a e i o u A E I O U`; nothing else counts. An empty string, or a string with no **vowels**, gives `0`. It is a library function only, exported like the other helpers. There is no command-line interface and no README change.

## User Stories

1. As a developer, I want to call `countVowels(text)`, so that I get the number of **vowels** in the text.
2. As a developer, I want lowercase `a`, `e`, `i`, `o` and `u` to count, so that `countVowels('hello')` is `2`.
3. As a developer, I want uppercase `A`, `E`, `I`, `O` and `U` to count the same as lowercase, so that `countVowels('HELLO')` is `2` and `countVowels('AeIoU')` is `5`.
4. As a developer, I want every occurrence to count, including repeats next to each other, so that `countVowels('book')` is `2` and `countVowels('aaa')` is `3`.
5. As a developer, I want `y` and `Y` not to count, so that the rule is exactly the five letters and `countVowels('rhythm')` is `0`.
6. As a developer, I want letters with accents or other marks, such as `é` or `ü`, not to count, so that the rule is plain ASCII and `countVowels('café')` is `1`.
7. As a developer, I want digits, spaces, punctuation and every other character to be ignored, so that `countVowels('Hi, you! 123')` is `3`.
8. As a developer, I want an empty string to give `0`, so that empty input is safe.
9. As a developer, I want a string with no **vowels** to give `0`, so that `countVowels('xyz')` and `countVowels('!!!')` are safe too.
10. As a developer, I want the result to be a number, not a string or an array, so that I can do arithmetic with it.
11. As a developer, I want a clear `TypeError` when the argument is not a string, so that a wrong call fails loudly, as `truncate` and the case helpers do.
12. As a developer, I want to import `countVowels` as a named export from its own module, like `slugify`, `truncate` and the case helpers, so that the library stays consistent.

## Implementation Decisions

- One new module next to the other helpers, named in kebab-case like them (count-vowels), exporting one named function `countVowels(text)` that takes one argument and returns a number.
- Validation comes first: if `text` is not a string, throw `TypeError` with the message "text must be a string", the same text the other helpers use.
- Counting: the result is the number of characters in `text` that are one of `a e i o u A E I O U`. Every other character, including `y`, accented letters and anything outside ASCII, is ignored.
- Worked examples:
  - `countVowels('hello')` → `2`; `countVowels('HELLO')` → `2`; `countVowels('AeIoU')` → `5`
  - `countVowels('book')` → `2`; `countVowels('aaa')` → `3`
  - `countVowels('rhythm')` → `0`; `countVowels('café')` → `1`
  - `countVowels('Hi, you! 123')` → `3`
  - `countVowels('')` → `0`; `countVowels('xyz')` → `0`
  - `countVowels(42)`, `countVowels(null)`, `countVowels(undefined)` → `TypeError`

## Testing Decisions

- One seam: the function's public interface. Tests call `countVowels` and check the returned number or the thrown error, nothing else.
- The module has its own test file beside it and runs with `node --test` (`npm test`). The tests of `truncate` and the case helpers are the prior art.
- The test file covers: lowercase vowels, uppercase vowels, mixed case, repeated vowels, `y` not counting, an accented vowel not counting, digits and punctuation ignored, empty input, input with no **vowels**, and the `TypeError` for a few non-string values.

## Out of Scope

- `y` as a vowel, and any language-specific idea of a vowel.
- Letters outside ASCII (accented vowels, other scripts), and any Unicode normalisation.
- Counting each vowel separately, or counting consonants.
- Options or a configurable vowel set.
- A command-line interface, README changes, and changes to other helpers.

## Further Notes

The glossary gets one new term, **Vowel**, so that later helpers mean the same thing by it. No ADR: nothing here is hard to reverse.

## Decisions made without asking

- Glossary term **Vowel** (the ten ASCII characters): the request named the set exactly, and a term keeps later helpers consistent.
- `y` does not count: it is not in the set Karolis named.
- Accented vowels such as `é` do not count: the set Karolis named is plain ASCII, like the case helpers' rule.
- No Unicode normalisation: a decomposed `é` (e plus a combining accent) therefore counts its `e`; normalising is out of scope and the case is rare.
- Input that is not a string throws `TypeError` "text must be a string": same as `truncate` and the case helpers.
- Empty input and input with no vowels give `0`: the natural count, and safe.
- Module count-vowels in `src`, a named export and a test file beside it: same as the other helpers.
- One test seam, the return value: same as the existing tests.
- No README change: the case helpers did not add one either.
- No ADR: nothing is hard to reverse.
