# hermes-factory-test

A small collection of text utilities, used to test pull requests from a Hermes software factory.

## Language

**Reading time**:
An estimate of how many whole minutes a person needs to read a text silently, from its **word** count and a **reading speed**.
_Avoid_: Read time, reading duration, time to read

**Word**:
A run of non-whitespace characters in a text. Punctuation, hyphens and apostrophes stay part of the word they touch.
_Avoid_: Token, term

**Line**:
A part of a text that a line break ends, or the part after the last line break when it is not empty. A line break is `\n`, `\r\n` or a lone `\r`. A line may be empty or hold only whitespace; an empty text has no **lines**.
_Avoid_: Row, line break count

**Case word**:
A maximal run of ASCII letters and ASCII digits in a text. Every other character separates **case words**, and a change of letter case never does. Not the same as a **word**.
_Avoid_: Token, segment, part

**Case style**:
A way of writing a text's **case words** as one identifier: camelCase, snake_case or kebab-case.
_Avoid_: Naming convention, casing

**Vowel**:
One of the ten ASCII characters `a`, `e`, `i`, `o`, `u`, `A`, `E`, `I`, `O`, `U`. `y` and letters with accents are not **vowels**.
_Avoid_: Vowel letter, vocal

**Range**:
All numbers from a min to a max, with both bounds included. The min is never greater than the max; when they are equal, the **range** holds one number.
_Avoid_: Interval, limits (a bound is the min or the max on its own, not the **range**)

**Reading speed**:
How many **words** a reader gets through per minute. It is 200 unless the caller says otherwise.
_Avoid_: WPM rate, reading rate
