# Spec: word-count-lines

## Problem Statement

The word-count server answers `POST /` with the number of **words** in the body, as `{"words": N}`. A caller who also wants to know how many **lines** the text has must count them on its own side, and every caller would pick its own rule for a newline at the end or for an empty text.

## Solution

The same answer gets a second number: `POST /` answers `{"words": N, "lines": M}`, where `M` is the number of **lines** in the body (see `GLOSSARY.md`). The **words** count does not change, and nothing else about the server changes: any other method or path still answers 404.

Lines are counted as a text editor shows them: a line break ends a line, and text after the last line break is one more line. A line break at the very end of the body does not start another line, and an empty body has 0 lines.

## User Stories

1. As a caller of the word-count server, I want `POST /` to answer the number of lines, so that I get words and lines in one request.
2. As a caller, I want the answer to keep `words` exactly as it is now, so that my code that reads `words` goes on working.
3. As a caller, I want a one-line text without a line break to count as 1 line, so that `'one two'` gives `{"words": 2, "lines": 1}`.
4. As a caller, I want each line break to end a line, so that `'a\nb\nc'` gives 3 lines.
5. As a caller, I want a line break at the end of the text not to add an empty line, so that `'a\nb\n'` and `'a\nb'` both give 2 lines.
6. As a caller, I want an empty body to give 0 lines and 0 words, so that empty input is consistent.
7. As a caller, I want empty lines to count, so that `'a\n\nb'` gives 3 lines and `'\n\n'` gives 2 lines with 0 words.
8. As a caller, I want a body of only spaces to be one line, so that `'   '` gives `{"words": 0, "lines": 1}`.
9. As a caller sending Windows text, I want `\r\n` to count as one line break, so that `'a\r\nb\r\n'` gives 2 lines, the same as `'a\nb\n'`.
10. As a caller sending old Mac text, I want a lone `\r` to count as a line break, so that `'a\rb'` gives 2 lines.
11. As a caller, I want leading and trailing white space of the body not to change the line count other than by its line breaks, so that `'\n  a  \n'` gives 2 lines (an empty one and `  a  `).
12. As a caller sending text outside ASCII, I want it read as UTF-8 as before, so that `'héllo\nwörld'` gives 2 words and 2 lines.
13. As a caller, I want `GET /` and `POST` to any other path still to answer 404, so that the server's routes do not change.

## Implementation Decisions

- The word-count server module changes; no new module. Its exported `createServer()` keeps its signature.
- `POST /` answers status 200, `content-type: application/json`, and the body `{"words": <number>, "lines": <number>}`, with `words` first.
- **Words** are counted as now: the trimmed body split on white space, 0 for an empty or whitespace-only body.
- **Lines** are counted on the body as received, not trimmed. Rule: an empty body has 0 lines. Otherwise, split the body on line breaks (`\r\n`, `\n`, or a lone `\r`, with `\r\n` counted once); the count is the number of parts, minus 1 when the body ends with a line break.
- Worked examples (body → answer):
  - `''` → `{"words": 0, "lines": 0}`
  - `'one two'` → `{"words": 2, "lines": 1}`
  - `'a\nb'` → `{"words": 2, "lines": 2}`; `'a\nb\n'` → `{"words": 2, "lines": 2}`
  - `'a\n\nb'` → `{"words": 2, "lines": 3}`
  - `'\n'` → `{"words": 0, "lines": 1}`; `'\n\n'` → `{"words": 0, "lines": 2}`
  - `'   '` → `{"words": 0, "lines": 1}`
  - `'a\r\nb\r\n'` → `{"words": 2, "lines": 2}`; `'a\rb'` → `{"words": 2, "lines": 2}`
  - `'\n  a  \n'` → `{"words": 1, "lines": 2}`
- The line-counting rule is decision 16 to Karolis, taken on its recommended option ("like a text editor") until they answer.
- 404 for any other method or path stays as it is.

## Testing Decisions

- One seam, the one that exists: the HTTP server. Tests start it with `createServer()` on a free port and send real requests with `fetch`, as the current word-count tests do, and check the status and the JSON answer. No test reaches inside the module.
- The existing tests that compare the whole answer change to expect `lines` too; the 404 tests stay as they are.
- New tests cover the worked examples above: one line, line breaks, a line break at the end, empty body, empty lines, only spaces, `\r\n`, lone `\r`, and text outside ASCII.
- Prior art: the word-count server's own test file.

## Out of Scope

- A separate `countLines` helper module, or exporting the counting rule.
- A query option or another route to ask for lines only, or to switch lines off.
- Counting characters, bytes or paragraphs.
- Unicode line separators (U+2028, U+2029, U+0085) as line breaks.
- README changes: the server is not in the README today.

## Further Notes

`GLOSSARY.md` gets the term **Line**. No ADR: nothing here is hard to reverse.

## Decisions made without asking

- The answer adds `lines` beside `words` and keeps `words` unchanged: existing callers keep working.
- Lines are counted on the body as received, not on the trimmed text: trimming would hide empty lines at the start and end, which an editor shows.
- `\r\n` is one line break, and a lone `\r` is one too: text from Windows and old Mac then counts like text from Unix.
- Empty lines and whitespace-only lines count: they are lines in an editor, though they hold no **words**.
- U+2028, U+2029 and U+0085 are not line breaks: rare in request bodies, and editors disagree on them.
- No new helper module: only the server needs the count, and the earlier plan for a `countLines` helper was never built.
- One test seam, the HTTP server: the existing tests use it.
- No README change: the server is not documented there now.
- One card: the change is one function of one module and its tests.
