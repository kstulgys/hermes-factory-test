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

## Slugify

`slugify(text)` in `src/slugify.js` turns a text into a URL slug. It drops accents, lower-cases the text, replaces every run of characters other than `a-z` and `0-9` with one `-`, and trims `-` from both ends.

```js
import { slugify } from './src/slugify.js';

slugify('Café au lait');   // 'cafe-au-lait'
```

## Word count server

`createServer()` in `src/word-count.js` returns a Node `http.Server` that answers `POST /` with the JSON `{ "words": <n> }`, where `n` is the number of words (runs of non-whitespace) in the request body. Any other method or path gets a 404.

```js
import { createServer } from './src/word-count.js';

createServer().listen(3000);
```

```sh
curl -X POST --data-binary 'one two  three' http://localhost:3000/   # {"words":3}
```

## camelCase

`camelCase(text)` in `src/camel-case.js` writes a text's case words in camelCase: the first one lower-case, each next one with an upper-case first character and the rest lower-case. A case word is a maximal run of ASCII letters and ASCII digits; every other character separates them, and a change of letter case never does.

```js
import { camelCase } from './src/camel-case.js';

camelCase('Hello World');   // 'helloWorld'
```

A non-string text throws `TypeError`.

## snakeCase

`snakeCase(text)` in `src/snake-case.js` lower-cases a text's case words and joins them with `_`. A case word is a maximal run of ASCII letters and ASCII digits; every other character separates them, and a change of letter case never does.

```js
import { snakeCase } from './src/snake-case.js';

snakeCase('Hello World');   // 'hello_world'
```

A non-string text throws `TypeError`.

## kebabCase

`kebabCase(text)` in `src/kebab-case.js` lower-cases a text's case words and joins them with `-`. A case word is a maximal run of ASCII letters and ASCII digits; every other character separates them, and a change of letter case never does.

```js
import { kebabCase } from './src/kebab-case.js';

kebabCase('Hello World');   // 'hello-world'
```

A non-string text throws `TypeError`.

## countVowels

`countVowels(text)` in `src/count-vowels.js` returns how many vowels a text has. Only `a e i o u` and their capitals count; `y` and accented letters such as a precomposed `é` do not, and there is no Unicode normalisation, so an `e` followed by a combining accent still counts.

```js
import { countVowels } from './src/count-vowels.js';

countVowels('hello');   // 2
```

A non-string text throws `TypeError`.

## capitalize

`capitalize(text)` in `src/capitalize.js` upper-cases the first character of a text and leaves the rest exactly as it was: it does not lower-case the rest.

```js
import { capitalize } from './src/capitalize.js';

capitalize('hELLO wORLD');   // 'HELLO wORLD'
```

A non-string text throws `TypeError`.
