# hermes-factory-test

> This repository is a test project for the factory.

A throwaway repository for testing pull requests from a Hermes software factory. It has one workflow, and its `check` job must pass before a change can merge into `main`.

## Reading time

`readingTime(text, readingSpeed)` in `src/reading-time.js` returns the reading time of a text in whole minutes, rounded up. Words are runs of non-whitespace characters. The reading speed defaults to 200 words per minute.

```js
import { readingTime } from './src/reading-time.js';

readingTime('Hello there');        // 1
readingTime('');                   // 0
readingTime(longText, 300);        // at 300 words per minute
```

A non-string text or a non-number speed throws `TypeError`; a speed that is not positive and finite throws `RangeError`.

### Command line

```sh
npm run reading-time -- notes.md   # prints e.g. "3 min read"
```

`npm run` prints its own banner lines before the output. To get only the one line, use `npm run -s reading-time -- notes.md` or run `node src/reading-time-cli.js notes.md` directly.

It takes exactly one file path, reads it as UTF-8 and uses the default reading speed of 200 words per minute. With no path or more than one it prints `usage: reading-time <file>` to stderr and exits 1; if the file can't be read it prints `reading-time: cannot read <file>: <reason>` to stderr and exits 1.

## Truncate

`truncate(text, maxLength)` in `src/truncate.js` shortens a text to at most `maxLength` characters (Unicode code points, so an emoji counts as one). A text that fits comes back unchanged; otherwise it is cut and ends with "…" (U+2026), which counts toward the limit. Whitespace before the "…" is dropped.

```js
import { truncate } from './src/truncate.js';

truncate('TRUNCATE TABLE users', 10);   // 'TRUNCATE…'
```

A non-string text throws `TypeError`; a `maxLength` that is not an integer of at least 1 throws `RangeError`.
