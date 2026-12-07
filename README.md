# hermes-factory-test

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

## Slugify command

```sh
npm run slugify -- "Some Title"   # prints "some-title"
```

`npm run` prints its own banner lines before the output. To get only the one line, use `npm run -s slugify -- "Some Title"` or run `node src/slugify-cli.js "Some Title"` directly.

It takes exactly one argument and prints `slugify(argument)`, which is an empty line if the argument has nothing alphanumeric in it; the exit code is 0. With no argument or more than one it prints `usage: slugify <text>` to stderr and exits 1.

## Initials

```js
import { initials } from './src/initials.js';

initials('Ada King Lovelace');  // 'AKL'
initials('(Ada) Lovelace');     // 'AL'
```

It takes the first letter of each word (a run of non-whitespace characters) together with any combining marks that directly follow it, skipping leading punctuation or digits, and upper-cases it. A word with no letter adds nothing. A non-string throws `TypeError`.

### Command line

```sh
npm run -s initials -- "Ada King Lovelace"   # prints AKL
```

`npm run` prints its own banner lines before the output. To get only the one line, use `npm run -s initials -- "Ada King Lovelace"` or run `node src/initials-cli.js "Ada King Lovelace"` directly.

It takes exactly one argument and prints `initials(argument)`, which is an empty line if the argument has no letters; the exit code is 0. With no argument or more than one it prints `usage: initials <text>` to stderr and exits 1.
