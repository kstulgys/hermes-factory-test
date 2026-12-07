# Spec: Reading time

Status: `ready-for-agent`. Integration branch: `spec/reading-time`.

## Problem Statement

Karolis has texts (notes, drafts, Markdown files) and wants to know how long they take to read. The repository has no way to estimate this, either from code or from the command line.

## Solution

Two new pieces:

- A pure function, `readingTime(text, readingSpeed)`. It returns the **reading time** of a text in whole minutes. The **reading speed** is 200 **words** per minute unless the caller passes another.
- A small command that takes one file path and prints that file's reading time as one line, e.g. `3 min read`. It always uses the default reading speed.

See `GLOSSARY.md` for **Reading time**, **Word** and **Reading speed**.

## User Stories

1. As a developer, I want to call `readingTime(text)` and get a whole number of minutes, so that I can show "N min read" next to a text.
2. As a developer, I want the default reading speed to be 200 words per minute, so that I get a sensible estimate without configuring anything.
3. As a developer, I want to pass a different reading speed as an optional second argument, so that I can tune the estimate for my audience.
4. As a developer, I want to pass a fractional reading speed such as 237.5, so that I can use a figure from published research.
5. As a developer, I want leaving out the reading speed, or passing `undefined`, to use 200, so that optional-argument forwarding just works.
6. As a developer, I want words to be counted as runs of non-whitespace characters, so that "don't" and "well-known" each count as one word.
7. As a developer, I want any kind of whitespace (spaces, tabs, newlines, several in a row, leading and trailing) to separate words in the same way, so that formatting doesn't change the estimate.
8. As a developer, I want the minutes rounded up, so that the estimate never promises less time than the reading takes.
9. As a developer, I want any text with at least one word to take at least 1 minute, so that a short paragraph never shows "0 min read".
10. As a developer, I want an empty or whitespace-only text to take 0 minutes, so that "no words" is reported honestly.
11. As a developer, I want a `TypeError` when the text is not a string, so that mistakes are loud rather than silently estimated.
12. As a developer, I want a `TypeError` when the reading speed is given and is not a number, such as `"300"`, so that I don't get a surprising coercion.
13. As a developer, I want a `RangeError` when the reading speed is a number that is not positive and finite (`0`, `-5`, `NaN`, `Infinity`), so that I can't divide by zero or get nonsense.
14. As a developer, I want Markdown and code to count like any other words, so that the rule stays simple and predictable.
15. As a command-line user, I want to run the command with one file path and see `N min read` on stdout, so that I can check a file's reading time quickly.
16. As a command-line user, I want to run it as `npm run reading-time -- <file>`, so that I don't need to remember the script's path.
17. As a command-line user, I want the file read as UTF-8, so that non-ASCII text is counted correctly.
18. As a command-line user, I want the command to exit 0 on success, so that I can use it in scripts.
19. As a command-line user, I want `usage: reading-time <file>` on stderr and exit code 1 when I give no path or more than one, so that I can see how to call it.
20. As a command-line user, I want `reading-time: cannot read <file>: <reason>` on stderr and exit code 1 when the file can't be read, so that I know what went wrong.
21. As a command-line user, I want an empty file to print `0 min read` and exit 0, so that an empty file is not treated as an error.

## Implementation Decisions

- **Reading time module**: a new ES module next to `slugify`, exporting `readingTime(text, readingSpeed)`. It is pure, with no I/O and no dependencies. The default reading speed of 200 is a named module constant.
- **Word counting**: split the text on runs of whitespace, and ignore leading and trailing whitespace. Each remaining non-empty piece is one word. No Markdown or code stripping.
- **Rounding**: minutes = words ÷ reading speed, rounded up. If there are no words, the result is 0. Otherwise it is at least 1 (rounding up already guarantees this for any positive speed).
- **Validation order**: check the text first. A non-string throws `TypeError`. Then the reading speed: `undefined` means 200. A non-number throws `TypeError`. A number that is not positive and finite throws `RangeError`. Fractional speeds are valid.
- **Command module**: a new ES module that exports `run(args, { readFile, stdout, stderr })` and returns the exit code. `args` are the command-line arguments after the script path. `readFile(path)` returns the file's UTF-8 text (it may be sync or async, and the implementer picks one consistently). `stdout` and `stderr` take whole lines. `run` must not touch `process` itself.
- **Command entry**: when the command module runs as the main script, it calls `run` with `process.argv.slice(2)`, the real file reader and the real streams, and sets `process.exitCode` to the result. Importing the module for tests must not run it.
- **Output contract**: on success, exactly one stdout line, `<minutes> min read` (always "min", even for 1 or 0), and exit 0. If the number of arguments is not exactly one: `usage: reading-time <file>` on stderr, exit 1. If the read fails: `reading-time: cannot read <file>: <reason>` on stderr, where `<reason>` is the error's message, and exit 1. The command has no reading-speed option and does not read stdin.
- **npm script**: add `"reading-time"` to `package.json` scripts, running the command module with `node`. No `bin` entry: the package is private.
- **README**: add a short usage section for the function and the command.

## Testing Decisions

- Good tests check external behaviour through the seams below, not internals: inputs in, outputs, exit codes and thrown error types out.
- **Seam 1: `readingTime`.** Covers every counting, rounding, default, custom-speed and validation rule in the user stories, including the boundaries (200 words → 1, 201 → 2 at the default speed; 1 word → 1; empty and whitespace-only → 0).
- **Seam 2: `run` with fakes.** A fake `readFile` (returns text, or throws an error with a known message) and collecting `stdout`/`stderr`. Covers the success line, the empty file, no arguments, two arguments and the unreadable file, plus the exit codes.
- **End-to-end, once.** Spawn `node` on the command module with a real temporary file containing a known number of words. Assert the stdout line and exit code 0. This proves the `process` wiring.
- Prior art: `src/slugify.test.js` (`node:test`, `node:assert/strict`, a test file next to its module). Everything runs under the existing `npm test` (`node --test`) in CI on Node 24. Add no test dependencies.

## Out of Scope

- Stripping Markdown, code blocks or HTML before counting.
- A reading-speed option on the command, or reading from stdin.
- Several files at once, globs, or JSON output.
- Non-whitespace-delimited scripts (e.g. Chinese or Japanese) counted by character.
- Seconds, fractional minutes or "less than a minute" wording.
- Publishing a `bin` or the package itself.

## Further Notes

- 200 wpm is a deliberate, round, slightly generous figure, chosen by Karolis over 230/238/265.
