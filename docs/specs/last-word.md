# Spec: last word

## Problem Statement

Code in this repository sometimes needs the last **word** of a text, for example to show how a sentence ends or to check what a line ends with. There is no shared function for it, so every caller would split the text its own way, each with a slightly different idea of what a word is and of what happens with trailing spaces or an empty text.

## Solution

One small function, `lastWord(text)`. It takes a string and returns its last **word**, exactly as it appears in the text. A **word** is what the glossary says: a run of non-whitespace characters, with punctuation, hyphens and apostrophes staying part of it. So `lastWord('Hello world.')` is `'world.'`. Whitespace at the end of the text is ignored. When the text has no **word** (it is empty or only whitespace), the result is the empty string. It is a library function only, exported like the other helpers. There is no command-line interface and no README change.

## User Stories

1. As a developer, I want to call `lastWord(text)`, so that I get the last **word** of the text as a string.
2. As a developer, I want the last **word** of a text with several words, so that `lastWord('the quick brown fox')` is `'fox'`.
3. As a developer, I want a text with one **word** to give that word, so that `lastWord('hello')` is `'hello'`.
4. As a developer, I want the same idea of a **word** as `readingTime`, so that the helpers of this library agree on what a word is.
5. As a developer, I want punctuation that touches the last word to stay part of it, so that `lastWord('Hello world.')` is `'world.'` and `lastWord('Really?!')` is `'Really?!'`.
6. As a developer, I want hyphens and apostrophes to stay inside the word, so that `lastWord("it's well-known")` is `'well-known'` and `lastWord("that's John's")` is `"John's"`.
7. As a developer, I want whitespace at the end of the text to be ignored, so that `lastWord('hello world  ')` and `lastWord('hello world\n')` are `'world'`.
8. As a developer, I want whitespace at the start of the text to make no difference, so that `lastWord('   hello')` is `'hello'`.
9. As a developer, I want every kind of whitespace to separate words, including tabs, newlines and several spaces in a row, so that `lastWord('one\ttwo\nthree')` is `'three'`.
10. As a developer, I want an empty string to give `''`, so that empty input is safe.
11. As a developer, I want a text of only whitespace to give `''`, so that `lastWord('   ')` and `lastWord('\n\t')` are safe too.
12. As a developer, I want the word back exactly as written, with its case and any letters outside ASCII unchanged, so that `lastWord('Hello WORLD')` is `'WORLD'` and `lastWord('un café')` is `'café'`.
13. As a developer, I want characters that are not letters, such as digits or an emoji, to form a **word** like any other non-whitespace run, so that `lastWord('total 42')` is `'42'` and `lastWord('done 🎉')` is `'🎉'`.
14. As a developer, I want the result to always be a string, never `undefined` or `null`, so that I can use it without a check.
15. As a developer, I want a clear `TypeError` when the argument is not a string, so that a wrong call fails loudly, as `truncate`, `countVowels` and the case helpers do.
16. As a developer, I want to import `lastWord` as a named export from its own module, like `truncate` and `countVowels`, so that the library stays consistent.

## Implementation Decisions

- One new module next to the other helpers, named in kebab-case like them (last-word), exporting one named function `lastWord(text)` that takes one argument and returns a string.
- Validation comes first: if `text` is not a string, throw `TypeError` with the message "text must be a string", the same text the other helpers use.
- Splitting: a **word** is a run of characters that are not whitespace, where whitespace is what a JavaScript regular expression's `\s` matches. This is the rule `readingTime` uses. The result is the last such run, unchanged. If there is none, the result is `''`.
- Worked examples:
  - `lastWord('the quick brown fox')` → `'fox'`; `lastWord('hello')` → `'hello'`
  - `lastWord('Hello world.')` → `'world.'`; `lastWord('Really?!')` → `'Really?!'`
  - `lastWord("it's well-known")` → `'well-known'`
  - `lastWord('hello world  ')` → `'world'`; `lastWord('   hello')` → `'hello'`
  - `lastWord('one\ttwo\nthree')` → `'three'`
  - `lastWord('Hello WORLD')` → `'WORLD'`; `lastWord('un café')` → `'café'`; `lastWord('done 🎉')` → `'🎉'`
  - `lastWord('')` → `''`; `lastWord('   ')` → `''`; `lastWord('\n\t')` → `''`
  - `lastWord(42)`, `lastWord(null)`, `lastWord(undefined)` → `TypeError`

## Testing Decisions

- One seam: the function's public interface. Tests call `lastWord` and check the returned string or the thrown error, nothing else.
- The module has its own test file beside it and runs with `node --test` (`npm test`). The tests of `countVowels` and `truncate` are the prior art.
- The test file covers: several words, one word, trailing punctuation kept, hyphen and apostrophe kept, trailing whitespace ignored, leading whitespace, tabs and newlines as separators, case and non-ASCII letters unchanged, an emoji as a word, empty input, whitespace-only input, and the `TypeError` for a few non-string values.

## Out of Scope

- Stripping punctuation from the word, or any other idea of a word (letters only, **case words**).
- Getting the first word, the n-th word, or all words.
- Unicode normalisation, and language-aware word breaking.
- Options of any kind.
- A command-line interface, README changes, and changes to other helpers.

## Further Notes

No glossary change: the glossary already defines **Word**, and this helper uses that term as it stands. No ADR: nothing here is hard to reverse.

## Decisions made without asking

- A word is the glossary's **Word** (a run of non-whitespace characters), so punctuation at the end stays: `'Hello world.'` gives `'world.'`. The glossary already settles the term, and `readingTime` uses the same rule; a letters-only word would need a new term.
- Whitespace is what JavaScript's `\s` matches, which includes tabs, newlines and Unicode spaces: same as `readingTime`.
- Whitespace at the start or end of the text is ignored: it is not part of any word.
- The word comes back unchanged (case, accents, emoji): the helper returns a part of the text, not a cleaned form.
- Empty and whitespace-only input give `''`: as Karolis asked for "no word".
- Input that is not a string throws `TypeError` "text must be a string": same as `truncate`, `countVowels` and the case helpers.
- Module last-word in `src`, a named export and a test file beside it: same as the other helpers.
- One test seam, the return value: same as the existing tests.
- No glossary change, no README change, no ADR: the term exists, the last helpers added no README section, and nothing is hard to reverse.
- One card: the whole feature is one small function and its tests.
