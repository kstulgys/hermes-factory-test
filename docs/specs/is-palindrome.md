# Spec: is palindrome

## Problem Statement

Code in this repository sometimes needs to know whether a piece of text is a **palindrome**: whether it reads the same forwards and backwards. There is no shared function for it. Writing one by hand looks easy, but it is easy to get the details wrong. Do capitals, spaces and punctuation count? Is an empty text a palindrome? Should the code reverse UTF-16 units or whole characters? Each caller would answer these questions differently.

## Solution

One small function, `isPalindrome(text)`. It takes a string and returns `true` when the text is a **palindrome**, and `false` otherwise. Only letters and digits are compared: capitals count the same as lowercase letters, and spaces, punctuation and every other character are ignored. So `isPalindrome('A man, a plan, a canal: Panama')` is `true`. A text with no letters or digits, such as `''`, is a palindrome. The helper is a library function only, exported like the other helpers. There is no command-line interface and no README change.

## User Stories

1. As a developer, I want to call `isPalindrome(text)` and get `true` or `false`, so that I know whether the text is a **palindrome**.
2. As a developer, I want `isPalindrome('racecar')` to be `true` and `isPalindrome('hello')` to be `false`, so that the basic case works.
3. As a developer, I want capitals to count the same as lowercase letters, so that `isPalindrome('Racecar')` is `true`.
4. As a developer, I want spaces and punctuation to be ignored, so that `isPalindrome('A man, a plan, a canal: Panama')` and `isPalindrome('No lemon, no melon')` are `true`.
5. As a developer, I want digits to be compared like letters, so that `isPalindrome('12321')` is `true` and `isPalindrome('123')` is `false`.
6. As a developer, I want letters outside ASCII to count as letters, and to follow the same case rule, so that `isPalindrome('été')` and `isPalindrome('Été')` are `true` and `isPalindrome('éte')` is `false`.
7. As a developer, I want a character outside the Basic Multilingual Plane to count as one character, not two halves, so that `isPalindrome('𝒜b𝒜')` is `true`.
8. As a developer, I want a text with no letters or digits, such as `''`, `'   '` or `'!!'`, to be a palindrome, so that empty input is safe and gives a defined answer.
9. As a developer, I want a one-character text to be a palindrome, so that `isPalindrome('a')` is `true`.
10. As a developer, I want a clear `TypeError` when the argument is not a string, so that a wrong call fails loudly, as `truncate`, `countVowels` and the case helpers do.
11. As a developer, I want to import `isPalindrome` as a named export from its own module, like the other helpers, so that the library stays consistent.
12. As a person learning JavaScript, I want the helper to be under 20 lines, so that I can read it in one go.

## Implementation Decisions

- One new module next to the other helpers, named in kebab-case like them (`src/is-palindrome.js`), exporting one named function `isPalindrome(text)` that takes one argument and returns a boolean.
- Keep the module under 20 lines. It is read mostly by people who are learning JavaScript (Karolis, 2026-12-07).
- Validation comes first: if `text` is not a string, throw `TypeError` with the message "text must be a string", the same text the other helpers use.
- Comparison:
  1. Lowercase the text with `toLowerCase()`.
  2. Keep only the characters that are Unicode letters or numbers (`\p{L}` and `\p{N}`, with the `u` flag). This removes spaces, punctuation, symbols and combining marks.
  3. Split the result into code points (for example with `Array.from`, not `split('')`), so that a character outside the Basic Multilingual Plane stays whole.
  4. Return whether that list reads the same forwards and backwards.
- No Unicode normalisation. A precomposed `é` stays `é`. A decomposed `é` (an `e` followed by a combining accent) loses its accent in step 2 and is compared as `e`.
- Worked examples:
  - `isPalindrome('racecar')` → `true`; `isPalindrome('hello')` → `false`
  - `isPalindrome('Racecar')` → `true`
  - `isPalindrome('A man, a plan, a canal: Panama')` → `true`; `isPalindrome('No lemon, no melon')` → `true`
  - `isPalindrome('12321')` → `true`; `isPalindrome('123')` → `false`
  - `isPalindrome('été')` → `true`; `isPalindrome('Été')` → `true`; `isPalindrome('éte')` → `false`
  - `isPalindrome('𝒜b𝒜')` → `true`
  - `isPalindrome('')` → `true`; `isPalindrome('!!')` → `true`; `isPalindrome('a')` → `true`
  - `isPalindrome('ab')` → `false`
  - `isPalindrome(42)`, `isPalindrome(null)`, `isPalindrome(undefined)` → `TypeError`

## Testing Decisions

- One seam: the function's public interface. Tests call `isPalindrome` and check the returned boolean or the thrown error. They check nothing else.
- The module has its own test file beside it, `src/is-palindrome.test.js`, which runs with `node --test` (`npm test`). The tests of `countVowels` and `truncate` are the prior art.
- The test file covers every worked example above: plain palindromes and non-palindromes, mixed case, spaces and punctuation, digits, letters outside ASCII, a character outside the Basic Multilingual Plane, empty text and text with only punctuation, one character, and the `TypeError` for a few non-string values.

## Out of Scope

- Unicode normalisation, and language-specific rules such as Turkish dotted and dotless i.
- Palindromes of words (`'fall leaves after leaves fall'`) rather than characters.
- Options, such as a strict mode that compares the text exactly.
- Finding palindromes inside a longer text.
- A command-line interface, README changes, and changes to other helpers.
- The other helpers that Karolis asked for in the same messages, repeat-with-separator and the sentence counter, which are separate features.

## Further Notes

The glossary gets one new term, **Palindrome**, so that later helpers mean the same thing by it. No ADR: nothing here is hard to reverse.

## Decisions made without asking

- Glossary term **Palindrome**: it names the rule that Karolis chose, and later helpers can use the same meaning.
- Letters and digits outside ASCII count, through `\p{L}` and `\p{N}`: otherwise `'été'` would be compared as `'t'`, which surprises a reader. This differs on purpose from the ASCII-only **Case word** and **Vowel**.
- Digits are compared like letters: Karolis named only case, spaces and punctuation as ignored.
- Comparison by code point, not UTF-16 unit: otherwise a character such as `𝒜` would break when reversed.
- No Unicode normalisation: this keeps the helper short and matches `countVowels`. Combining marks are dropped together with punctuation.
- Text with no letters or digits, including `''`, is a palindrome: it reads the same both ways, and this is the usual convention.
- Input that is not a string throws `TypeError` "text must be a string": the same as the other helpers.
- Module `src/is-palindrome.js`, a named export and a test file beside it: the same as the other helpers.
- One test seam, the return value: the same as the existing tests.
- No README change: `countVowels` and the case helpers did not add one either.
- No ADR: nothing is hard to reverse.
