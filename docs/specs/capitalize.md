# Spec: capitalize

## Problem Statement

Code in this repository sometimes needs a text to start with a capital letter, for example a label or the first word of a sentence that came in lower case. There is no shared function for it, so every caller would write its own `text[0].toUpperCase() + text.slice(1)`, which breaks on an empty text and splits characters outside the Basic Multilingual Plane in half.

## Solution

One small function, `capitalize(text)`. It takes a string and returns the same string with its first character in upper case. The rest of the text is left exactly as it is: nothing is made lower case. An empty string comes back as an empty string. A text whose first character has no upper case form, such as a space, a digit or punctuation, comes back unchanged. It is a library function only, exported like the other helpers. There is no command-line interface and no README change.

## User Stories

1. As a developer, I want to call `capitalize(text)`, so that I get the text with a capital first letter.
2. As a developer, I want a lower case first letter to become upper case, so that `capitalize('hello')` is `'Hello'`.
3. As a developer, I want the rest of the text to stay exactly as it was, so that `capitalize('hello world')` is `'Hello world'` and `capitalize('hELLO wORLD')` is `'HELLO wORLD'`.
4. As a developer, I want acronyms and names inside the text kept as they are, so that `capitalize('the NASA launch')` is `'The NASA launch'` and `capitalize('iPhone')` is `'IPhone'`.
5. As a developer, I want a text that already starts with a capital to come back unchanged, so that `capitalize('Hello')` is `'Hello'` and calling it twice gives the same result as calling it once.
6. As a developer, I want a one-letter text to work, so that `capitalize('a')` is `'A'`.
7. As a developer, I want an empty text to come back as an empty text, so that empty input is safe.
8. As a developer, I want a text that starts with a space, a digit or punctuation to come back unchanged, so that `capitalize(' hello')`, `capitalize('1st place')` and `capitalize('"quoted"')` are returned as they were and the function never looks past the first character.
9. As a developer, I want letters outside ASCII to be capitalized too, so that `capitalize('élan')` is `'Élan'` and `capitalize('ßtraße')` is `'SStraße'`, as JavaScript's own upper casing does it.
10. As a developer, I want a first character outside the Basic Multilingual Plane to be treated as one character and never split in half, so that `capitalize('😀 hi')` is `'😀 hi'` and `capitalize('𐐨x')` (Deseret) is `'𐐀x'`.
11. As a developer, I want the result always to be a new string and the input never to be changed, so that the function is safe to call on any value I hold.
12. As a developer, I want a clear `TypeError` when the argument is not a string, so that a wrong call fails loudly, as `truncate`, `countVowels` and the case helpers do.
13. As a developer, I want to import `capitalize` as a named export from its own module, like `slugify`, `truncate` and `countVowels`, so that the library stays consistent.

## Implementation Decisions

- One new module next to the other helpers, named like them (capitalize), exporting one named function `capitalize(text)` that takes one argument and returns a string.
- Validation comes first: if `text` is not a string, throw `TypeError` with the message "text must be a string", the same text the other helpers use.
- The first character is the first Unicode code point (what iterating over a string yields), not the first UTF-16 code unit and not the first grapheme cluster.
- That code point is upper-cased with JavaScript's locale-independent upper casing (`String.prototype.toUpperCase`). It may become more than one character (`ß` becomes `SS`); that is accepted.
- Everything after the first code point is returned unchanged. Nothing is lower-cased: Karolis chose this when asked during the design (2026-12-07).
- An empty string is returned as an empty string.
- Worked examples:
  - `capitalize('hello')` → `'Hello'`; `capitalize('hello world')` → `'Hello world'`
  - `capitalize('hELLO wORLD')` → `'HELLO wORLD'`; `capitalize('the NASA launch')` → `'The NASA launch'`; `capitalize('iPhone')` → `'IPhone'`
  - `capitalize('Hello')` → `'Hello'`; `capitalize('a')` → `'A'`; `capitalize('')` → `''`
  - `capitalize(' hello')` → `' hello'`; `capitalize('1st place')` → `'1st place'`; `capitalize('"quoted"')` → `'"quoted"'`
  - `capitalize('élan')` → `'Élan'`; `capitalize('ßtraße')` → `'SStraße'`
  - `capitalize('😀 hi')` → `'😀 hi'`; `capitalize('𐐨x')` → `'𐐀x'`
  - `capitalize(42)`, `capitalize(null)`, `capitalize(undefined)` → `TypeError`

## Testing Decisions

- One seam: the function's public interface. Tests call `capitalize` and check the returned string or the thrown error, nothing else.
- The module has its own test file beside it and runs with `node --test` (`npm test`). The tests of `count-vowels` and `truncate` are the prior art.
- The test file covers: a lower case first letter, the rest left unchanged (mixed case and an acronym), a text that already starts with a capital, a one-letter text, empty input, a first character with no upper case form (space, digit, punctuation), a letter outside ASCII, `ß`, a first character outside the Basic Multilingual Plane (an emoji and a Deseret letter), and the `TypeError` for a few non-string values.

## Out of Scope

- Making the rest of the text lower case, and any option for it.
- Capitalizing every word (title case), or each sentence.
- Skipping leading spaces or punctuation to find the first letter.
- Locale-specific upper casing (such as Turkish dotted `i`), and Unicode title case letters (`ǅ`).
- Grapheme-cluster awareness and Unicode normalisation.
- A command-line interface, README changes, and changes to other helpers.

## Further Notes

No glossary term: "capitalize" means only the behaviour of this one function, and the spec says it exactly. No ADR: nothing here is hard to reverse.

## Decisions made without asking

- Only the first character counts, even when it is not a letter (`' hello'` and `'"quoted"'` stay unchanged): the simplest rule a caller can predict, and the usual meaning of "capitalize the first letter" in JavaScript libraries (lodash `upperFirst`).
- The first character is a Unicode code point: an emoji or other character outside the Basic Multilingual Plane is never split, as in `truncate`.
- Locale-independent `toUpperCase`, so `ß` becomes `SS` and the result can be one character longer: it is what JavaScript does, and the alternative needs a locale argument nobody asked for.
- No title-case letters (`ǆ` becomes `Ǆ`, not `ǅ`): rare, and JavaScript has no built-in for it.
- Input that is not a string throws `TypeError` "text must be a string": same as `truncate`, `countVowels` and the case helpers.
- Empty input gives `''`: safe, and the natural result.
- Module capitalize in `src`, a named export and a test file beside it: same as the other helpers.
- One test seam, the return value: same as the existing tests.
- No glossary term, no README change, no ADR: the function adds no domain language, `countVowels` added no README section either, and nothing is hard to reverse.
- One card: the whole feature is one function and its tests.
