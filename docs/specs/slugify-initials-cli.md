# Spec: slugify and initials commands

Status: `ready-for-agent`. Integration branch: `spec/slugify-initials-cli`.

## Problem Statement

Karolis can get a text's **reading time** from the command line with `npm run reading-time`, but the repository's other text utilities have no command. Turning a title into a slug means writing a script that imports `slugify`. There is also no way at all, in code or on the command line, to get the initials of a name such as "Ada King Lovelace".

## Solution

Three new pieces, next to `npm run reading-time`:

- `npm run slugify -- "Some Title"` prints the slug of its one argument, made by the existing `slugify` function: `some-title`.
- A new pure function, `initials(text)`. It returns the first letter of each **word** of the text, upper-cased and joined: `initials('Ada King Lovelace')` is `AKL`.
- `npm run initials -- "Ada King Lovelace"` prints `AKL`.

Both commands take exactly one argument. Without one, they print a usage line to stderr and exit 1. The two commands have nothing in common and are built independently.

**Word** keeps its meaning from `GLOSSARY.md`: a run of non-whitespace characters. **Initials** are defined under Implementation Decisions. They are not added to the glossary in this spec, because the open PR #10 also edits the glossary.

## User Stories

### slugify command

1. As a command-line user, I want to run `npm run slugify -- "Some Title"` and see `some-title` on stdout, so that I can make a slug without writing code.
2. As a command-line user, I want the slug to come from the existing `slugify` function, so that the command and the code always agree.
3. As a command-line user, I want the command to exit 0 on success, so that I can use it in scripts.
4. As a command-line user, I want `usage: slugify <text>` on stderr and exit code 1 when I give no argument, so that I can see how to call it.
5. As a command-line user, I want the same usage line and exit 1 when I give more than one argument (for example an unquoted title), so that the command never guesses how to join them.
6. As a command-line user, I want an argument with nothing alphanumeric in it, such as `"!!!"` or `""`, to print an empty line and exit 0, so that an empty slug is reported as a result, not an error.
7. As a command-line user, I want the command to work when run directly with `node` as well as through `npm run`, so that I can skip npm's banner lines.

### initials function

8. As a developer, I want to call `initials('Ada King Lovelace')` and get `'AKL'`, so that I can show a person's initials.
9. As a developer, I want lower-case words to give upper-case initials (`'ada lovelace'` → `'AL'`), so that the result looks the same however the name was typed.
10. As a developer, I want any whitespace (spaces, tabs, newlines, several in a row, leading and trailing) to separate words in the same way, so that formatting doesn't change the result.
11. As a developer, I want a hyphenated or apostrophised word to count as one word (`'Jean-Luc Picard'` → `'JP'`, `"Ada O'Brien"` → `'AO'`), so that the rule matches the glossary's **word**.
12. As a developer, I want leading punctuation or digits in a word to be skipped to its first letter (`'(Ada) Lovelace'` → `'AL'`), so that brackets and quotes don't become initials.
13. As a developer, I want a word with no letter at all, such as `'42'` or `'&'`, to add nothing, so that the result holds only letters.
14. As a developer, I want non-ASCII letters to work (`'Émile Žola'` → `'ÉŽ'`), so that names outside English are handled.
15. As a developer, I want an empty or whitespace-only text to give `''`, so that "no words" is reported honestly.
16. As a developer, I want a `TypeError` when the text is not a string, so that mistakes are loud.

### initials command

17. As a command-line user, I want to run `npm run initials -- "Ada King Lovelace"` and see `AKL` on stdout, so that I can get initials without writing code.
18. As a command-line user, I want the command to exit 0 on success, so that I can use it in scripts.
19. As a command-line user, I want `usage: initials <text>` on stderr and exit code 1 when I give no argument or more than one, so that I can see how to call it.
20. As a command-line user, I want an argument with no letters, such as `""`, to print an empty line and exit 0, so that an empty result is not an error.
21. As a command-line user, I want the command to work when run directly with `node` as well as through `npm run`.

## Implementation Decisions

- **Initials**: for each **word** of the text, take the first character that is a Unicode letter (`\p{L}`), together with any combining marks (`\p{M}`) that directly follow it, skipping anything before it in that word, and upper-case it with the standard, locale-independent upper-casing. A word with no letter adds nothing. Join the results with no separator, in the order of the words.
- **Initials module**: a new ES module next to `slugify`, exporting `initials(text)`. It is pure, with no I/O and no dependencies. A non-string text throws `TypeError`.
- **`slugify` is not changed.**
- **Command modules**: one new ES module per command, each built like the reading-time command module. Each exports `run(args, { stdout, stderr })` and returns the exit code. `args` are the command-line arguments after the script path. `stdout` and `stderr` take whole lines. `run` must not touch `process` itself. When the module runs as the main script, it calls `run` with `process.argv.slice(2)` and the real streams, and sets `process.exitCode` to the result. Importing the module for tests must not run it.
- **Output contract, slugify command**: with exactly one argument, one stdout line holding `slugify(argument)`, which may be empty, and exit 0. With any other number of arguments, `usage: slugify <text>` on stderr, nothing on stdout, and exit 1.
- **Output contract, initials command**: the same, with `initials(argument)` and `usage: initials <text>`.
- **No shared command helper.** The two commands are built in parallel, so neither one factors out code from the reading-time command or shares code with the other.
- **npm scripts**: add `"slugify"` and `"initials"` to the `package.json` scripts, each running its command module with `node`. Each card adds its script **after `"reading-time"`**, so the scripts stay in the order they were added. When both are in, the order is `"test"`, `"reading-time"`, `"slugify"`, `"initials"`.
- **README**: each card adds one short section for its piece at the **end** of the README. When both are in, the slugify command's section comes before the initials section (function and command).
- **Merge conflicts**: both cards edit the same spot of `package.json` and the README, so the card merged second may conflict. That is expected. It is solved at merge time, keeping both changes in the order above.

## Testing Decisions

- Good tests check external behaviour through the seams below: inputs in; outputs, exit codes and thrown error types out. They don't check internals.
- **Seam 1: `initials`.** Covers every rule in stories 8–16.
- **Seam 2: each command's `run` with fakes.** A collecting `stdout`/`stderr`. Covers the success line, an empty result, no argument and two arguments, plus the exit codes.
- **End-to-end, once per command.** Spawn `node` on the command module with one argument. Assert the stdout line and exit code 0. This proves the `process` wiring.
- Prior art: `src/reading-time-cli.test.js` for the command tests and `src/slugify.test.js` for the function tests (`node:test`, `node:assert/strict`, a test file next to its module). Everything runs under the existing `npm test` (`node --test`) in CI on Node 24. Add no test dependencies.

## Out of Scope

- Changing `slugify`, or the reading-time command.
- Reading the text from stdin, or joining several arguments into one text.
- Options such as a separator between initials, or a maximum number of initials.
- Name rules such as skipping "van", "de" or "of", or keeping the case of particles.
- A shared helper for command modules.
- A `bin` entry, or publishing the package.
- Glossary entries for **Slug** and **Initials**. Add them after PR #10 merges, so the two don't conflict.

## Further Notes

- The two command cards run in parallel with no shared first card, at Karolis's request.
- Karolis chose to keep the npm scripts and README sections in the order they were added (slugify, then initials, both after reading-time), and to solve any merge conflict when it happens. This was chosen over fixed, conflict-free positions.

## Decisions made without asking

- **Exactly one argument; two or more also print the usage line.** This matches the reading-time command and never guesses how to join an unquoted title.
- **An empty result (`""`, `"!!!"`) prints an empty line and exits 0.** The argument was given, so this is a result, not a usage error.
- **Usage lines are `usage: slugify <text>` and `usage: initials <text>`.** They follow the reading-time command's form.
- **An initial is the first letter of a word, skipping leading punctuation and digits; a word with no letter adds nothing.** Without this, `(Ada)` would give `(` and `42` would give `4`.
- **Hyphens and apostrophes stay inside a word (`Jean-Luc` → `J`).** This follows the glossary's **word**.
- **Upper-casing is standard and locale-independent.** This keeps the function pure and predictable. A letter such as `ß` therefore becomes `SS`, which is accepted.
- **An initial keeps the combining marks that follow its letter (`E` + U+0301 gives `E` + U+0301, not a bare `E`).** The text is not normalized. Without this, an accent typed as a separate mark would be lost. This was found in the code review.
- **`initials` throws `TypeError` for a non-string.** This matches `readingTime`.
- **The command modules use the same `run(args, { stdout, stderr })` shape as the reading-time command.** It is the existing seam, and it is tested the same way.
- **There is no shared helper.** A shared helper would need a shared first card, and Karolis asked for none.
- **No glossary change in this spec.** The open PR #10 edits `GLOSSARY.md`, and adding terms here would make the two PRs conflict.
