# Spec: reverse words

## Problem Statement

Code in this repository sometimes needs a text's **words** in reverse order. There is no shared function for it, so a caller would write `text.split(' ').reverse().join(' ')`. That keeps empty strings for repeated spaces, so `'a  b'` gives `'b  a'` and `' hi'` gives `'hi '`, and it does not treat tabs and newlines as separators at all.

## Solution

One small function, `reverseWords(text)`. It takes a string and returns its **words** in reverse order, joined by single spaces. A **word** is the glossary's term: a run of non-whitespace characters, with punctuation staying part of the word it touches. Leading and trailing whitespace is dropped and every run of whitespace between words becomes one space. An empty or blank text gives `''`. It is a library function only, exported like the other helpers. There is no command-line interface and no README change.

## User Stories

1. As a developer, I want to call `reverseWords(text)`, so that I get the text's **words** in reverse order, joined by single spaces.
2. As a developer, I want leading, trailing and repeated spaces dropped, so that `reverseWords('  hello   big world  ')` is `'world big hello'`.
3. As a developer, I want tabs, newlines (`\n`, `\r\n`, `\r`) and Unicode spaces such as the no-break space to separate words like a space does, so that `reverseWords('a\tb\nc\r\nd')` is `'d c b a'`.
4. As a developer, I want an empty or blank text to give `''`, so that empty input is safe.
5. As a developer, I want a one-word text to give that word, so that `reverseWords('  hello\n')` is `'hello'`.
6. As a developer, I want each word kept exactly as it is, with its characters, case and punctuation, so that `reverseWords("Hello, world! It's me.")` is `"me. It's world! Hello,"`.
7. As a developer, I want an emoji never to be split, so that `reverseWords('😀 hi')` is `'hi 😀'`.
8. As a developer, I want a clear `TypeError` when the argument is not a string, so that a wrong call fails loudly, as `capitalize`, `truncate` and `countVowels` do.
9. As a developer, I want to import `reverseWords` as a named export from its own module, like the other helpers, so that the library stays consistent.

## Implementation Decisions

- One new module next to the other helpers, named in kebab-case like them (reverse-words), exporting one named function `reverseWords(text)` that takes one argument and returns a string.
- Validation comes first: if `text` is not a string, throw `TypeError` with the message "text must be a string", the same text the other helpers use.
- Whitespace is what JavaScript's `\s` and `String.prototype.trim` treat as whitespace: spaces, tabs, `\n`, `\r`, the no-break space and the other Unicode spaces. The split is the one `countWords` in the word-count server uses: trim, then split on `/\s+/`.
- Leading and trailing whitespace is dropped; every run of whitespace between words, of any kind and length, becomes one space in the result.
- An empty or blank text (only whitespace) gives `''`.
- Each word is returned exactly as it is: its characters are not reversed and its case and punctuation are not changed, so no character is ever split, emoji included.
- The input is never changed.
- Worked examples:
  - `reverseWords('hello world')` → `'world hello'`
  - `reverseWords('one two three')` → `'three two one'`
  - `reverseWords('  hello   big world  ')` → `'world big hello'`
  - `reverseWords('a\tb\nc\r\nd')` → `'d c b a'`
  - `reverseWords('a\u00a0b')` → `'b a'`
  - `reverseWords("Hello, world! It's me.")` → `"me. It's world! Hello,"`
  - `reverseWords('hello')` → `'hello'`; `reverseWords('  hello\n')` → `'hello'`
  - `reverseWords('')` → `''`; `reverseWords('   \t\n ')` → `''`
  - `reverseWords('😀 hi')` → `'hi 😀'`
  - `reverseWords(42)`, `reverseWords(null)`, `reverseWords(undefined)`, `reverseWords(['a'])` → `TypeError` "text must be a string"

## Testing Decisions

- One seam: the function's public interface. Tests call `reverseWords` and check the returned string or the thrown error, nothing else.
- The module has its own test file beside it and runs with `node --test` (`npm test`), with `node:test` and `node:assert/strict`. The tests of `capitalize` are the prior art.
- The test file covers every worked example above.

## Out of Scope

- Reversing the characters inside a word.
- Keeping the original whitespace or line structure (reversing per line would be a different helper).
- Any other idea of a word, such as splitting off punctuation.
- A command-line interface, README changes, glossary changes and changes to other helpers.

## Further Notes

The glossary already has the term **Word**, so it gets no new term. No ADR: nothing here is hard to reverse.

## Decisions made without asking

Karolis asked for the recommended answer on every question, so these were taken without asking:

- A word is the glossary's **Word** and whitespace is JavaScript's `\s`: the same rule as `countWords` in the word-count server, so the two helpers agree on what a word is.
- Leading, trailing and repeated whitespace is dropped and collapsed to single spaces: the ask says "keeping single spaces between them", and keeping the original whitespace would leave nowhere sensible to put it once the words move.
- Tabs and newlines are separators like spaces and become single spaces: the result is one line of words, which is what "single spaces between them" means; keeping line structure would be a different helper (reverse per line).
- Empty or blank text gives `''`: no words, so nothing to join; it is safe and matches `capitalize('')`.
- Words are not reversed inside and keep their punctuation: "reverse the words' order", not the characters; punctuation stays part of the word, as the glossary says.
- A non-string throws `TypeError` "text must be a string": same as `capitalize`, `truncate` and `countVowels`.
- Module, named export, test file beside it and a spec in `docs/specs/`: the repository's conventions.
- No glossary term, no README change, no ADR: it adds no new domain language and nothing is hard to undo.
- One card: one function and its tests.
