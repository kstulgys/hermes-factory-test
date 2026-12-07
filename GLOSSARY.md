# hermes-factory-test

A small collection of text utilities, used to test pull requests from a Hermes software factory.

## Language

**Reading time**:
An estimate of how many whole minutes a person needs to read a text silently, from its **word** count and a **reading speed**.
_Avoid_: Read time, reading duration, time to read

**Word**:
A run of non-whitespace characters in a text. Punctuation, hyphens and apostrophes stay part of the word they touch.
_Avoid_: Token, term

**Case word**:
A maximal run of ASCII letters and ASCII digits in a text. Every other character separates **case words**, and a change of letter case never does. Not the same as a **word**.
_Avoid_: Token, segment, part

**Case style**:
A way of writing a text's **case words** as one identifier: camelCase, snake_case or kebab-case.
_Avoid_: Naming convention, casing

**Vowel**:
One of the ten ASCII characters `a`, `e`, `i`, `o`, `u`, `A`, `E`, `I`, `O`, `U`. `y` and letters with accents are not **vowels**.
_Avoid_: Vowel letter, vocal

**Palindrome**:
A text whose letters and digits read the same forwards and backwards, when case is ignored. Letters and digits outside ASCII count. Spaces, punctuation and every other character are ignored. A text with no letters or digits is a **palindrome**.
_Avoid_: Mirror text, reversible string

**Reading speed**:
How many **words** a reader gets through per minute. It is 200 unless the caller says otherwise.
_Avoid_: WPM rate, reading rate
