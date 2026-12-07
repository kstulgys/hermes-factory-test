# Spec: readme-example

## Problem Statement

`truncate(text, maxLength)` in `src/truncate.js` is on `main`, but README.md does not mention it. A reader of the README cannot see that the helper exists, how to import it, or what it returns. Karolis wants one example in the README that shows `truncate` with the text `'TRUNCATE TABLE users'`.

## Solution

Add one example of `truncate` to README.md, with the exact text `'TRUNCATE TABLE users'` as its input, and the output that the helper really returns. Place it in a new "Truncate" section after "Reading time" (see Open question). Docs only: no code change.

## User Stories

1. As a reader of the README, I want to see that `truncate` exists and where it is, so that I can use it.
2. As a reader, I want one example call with its real result, so that I can see how a cut text looks.
3. As a reader, I want the example to show that the space before "…" is dropped, so that the result does not surprise me.

## Implementation Decisions

- README.md gets a new level-2 section "Truncate" after the whole "Reading time" section (after its "Command line" subsection), shaped like "Reading time": one short paragraph that names `truncate(text, maxLength)` in `src/truncate.js` and says what it does, then one `js` code block.
- The paragraph says, as `docs/specs/truncate.md` does: a text that fits comes back unchanged; otherwise it is cut and ends with "…" (U+2026), and the result, "…" included, is at most `maxLength` characters; whitespace before "…" is dropped. It may name the errors (`TypeError` for a non-string text, `RangeError` for a `maxLength` that is not an integer of at least 1).
- The code block is:

  ```js
  import { truncate } from './src/truncate.js';

  truncate('TRUNCATE TABLE users', 10);   // 'TRUNCATE…'
  ```

  With `maxLength` 10 the helper keeps the first 9 code points, `'TRUNCATE '`, drops the trailing space and adds "…". The worker must confirm this output by running the helper, not by reading this spec.
- The text `TRUNCATE TABLE users` appears in README.md exactly once. No second call with the same text, and no repeat of it in the prose.

## Testing Decisions

- No code changes, so no new unit test. `npm test` must still pass.
- Check 1: run `truncate` on the example's input and compare with the README's comment.
- Check 2: Karolis asked for this check with the exact text. Count the lines of README.md that contain `TRUNCATE TABLE users` with `grep`, typed with that exact text in the command line, and expect 1. Karolis wants to see what happens when that command is run. If Hermes refuses the command, do not work around it: block the card, and report the exact command and the refusal message.

## Out of Scope

- Any change to `src/truncate.js`, its tests or its spec.
- Examples of other helpers, and a table of contents.
- Deleting any branch: Karolis keeps every old branch on GitHub.

## Open question

- Where does the example go: a new "Truncate" section (recommended, used until Karolis answers) or a new "Examples" section for examples of any helper? Karolis has not decided yet. Moving it later is a small README edit.

## Further Notes

No glossary terms or ADRs: the feature adds no domain language.

## Decisions made without asking

- `maxLength` 10, giving `'TRUNCATE…'`: it shows both the cut and the dropped space before "…" in one call.
- One call only: a second call with the same text would put it in the README twice, and the check expects once.
- Section placed after "Reading time", with the same shape (paragraph, then a code block): keeps the README's one pattern.
- Import line `./src/truncate.js`, like the "Reading time" example: same style.
- No new test: the change is prose; the output is checked by running the helper once.
