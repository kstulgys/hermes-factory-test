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
