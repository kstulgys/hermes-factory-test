# Spec: truncate

## Problem Statement

Code in this repository sometimes needs to show a text in a limited space: a title in a list, a preview line, a label. Today there is no shared way to shorten a text to a maximum length, so every caller would cut it by hand, and a reader cannot tell whether a text was cut.

## Solution

A small function, `truncate`, that takes a text and a maximum length. If the text fits, it comes back unchanged. If it does not fit, the function cuts it and ends it with "…", and the result, "…" included, is never longer than the maximum. It is a library function only; there is no command-line interface.

## User Stories

1. As a developer, I want to call `truncate(text, maxLength)`, so that I get a text that fits the space I have.
2. As a developer, I want a text that already fits to come back exactly as it was, so that short texts are never changed.
3. As a developer, I want a text that is exactly `maxLength` long to come back unchanged, so that a text that fits is not cut.
4. As a developer, I want a cut text to end with "…", so that a reader can see that something was left out.
5. As a developer, I want the result, "…" included, to be no longer than `maxLength`, so that I can trust the limit.
6. As a developer, I want the text to be cut at any character, not only between words, so that the result is predictable and uses all the space.
7. As a developer, I want spaces just before the "…" to be dropped, so that a cut never looks like `"Hello …"`.
8. As a developer, I want emoji and other characters outside the Basic Multilingual Plane to count as one character and never be split in half, so that the result is never broken text.
9. As a developer, I want `maxLength` of 1 to give `"…"` for any text that does not fit, so that the smallest limit still works.
10. As a developer, I want an empty text to come back as an empty text, so that empty input is safe.
11. As a developer, I want a clear `RangeError` when `maxLength` is not a whole number of at least 1, so that a wrong call fails loudly instead of giving odd output.
12. As a developer, I want a clear `TypeError` when `text` is not a string, so that a wrong call fails loudly.
13. As a developer, I want to import `truncate` as a named export, like `slugify`, so that the library stays consistent.

## Implementation Decisions

- A new module next to `slugify`, exporting one named function: `truncate(text, maxLength)`, returning a string.
- Length is counted in Unicode code points (what iterating over a string yields), not UTF-16 code units and not grapheme clusters.
- If `text` has at most `maxLength` code points, it is returned unchanged, with no trimming.
- Otherwise the result is the first `maxLength - 1` code points, with trailing whitespace removed, followed by the single character "…" (U+2026, counted as one).
- Validation happens before anything else: `text` must be a string (otherwise `TypeError`); `maxLength` must be an integer ≥ 1 (otherwise `RangeError`). Messages name the argument, e.g. "maxLength must be an integer of at least 1".
- Worked examples:
  - `truncate("Hello world", 8)` → `"Hello w…"`
  - `truncate("Hello wonderful world", 12)` → `"Hello wonde…"`
  - `truncate("Hello world", 11)` → `"Hello world"`
  - `truncate("Hello world", 7)` → `"Hello…"` (the space before "…" is dropped)
  - `truncate("Hello", 1)` → `"…"`
  - `truncate("", 5)` → `""`
  - `truncate("ab😀cd", 4)` → `"ab😀…"`

## Testing Decisions

- One seam: the public interface of `truncate`. Tests call it and assert on the returned string or the thrown error, nothing else.
- Tests live in their own test file next to the module and run with `node --test` (`npm test`), the same as `slugify`'s tests, which are the prior art.
- Cover: text that fits, text exactly at the limit, a cut, whitespace before the cut, `maxLength` 1, empty text, a character outside the BMP at the cut, and both errors.

## Out of Scope

- A command-line interface or any other caller.
- Cutting only between words, or any options (custom ellipsis, word boundaries).
- Grapheme-cluster awareness (e.g. combining accents or emoji joined with zero-width joiners may be split).
- Changes to `slugify`.

## Further Notes

No glossary terms or ADRs came out of the grilling: the feature adds no domain language and no hard-to-reverse decision.

## Decisions made without asking

- Name and shape `truncate(text, maxLength)` as a named export in its own module: matches `slugify`'s style.
- "…" is the single character U+2026 and counts as one: it is the real ellipsis and keeps the limit exact.
- Count code points, not UTF-16 units: never splits an emoji into broken halves; graphemes would need `Intl.Segmenter` for little gain here.
- Drop trailing whitespace before "…": `"Hello …"` looks broken; the result only gets shorter, so the limit still holds.
- A text that fits is returned untouched, even with surrounding whitespace: the function only shortens, it does not clean.
- `maxLength` must be an integer ≥ 1, else `RangeError`; non-string `text` gives `TypeError`: fail loudly on wrong calls rather than guess.
- `maxLength` 1 gives `"…"` for any text that does not fit: the ellipsis alone still tells the reader something was cut.
- One test seam, the function's return value, in a test file beside it: same as `slugify`.
- No glossary or ADR entries: nothing domain-specific or hard to reverse.
