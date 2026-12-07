# Spec: case helpers

## Problem Statement

Code in this repository sometimes needs to turn a piece of text, such as a title, a label or a phrase, into an identifier in a given **case style**: camelCase for a JavaScript name, snake_case for a key, kebab-case for a CSS class or a file name. There is no shared way to do this, so every caller would split and join the text by hand, each in a slightly different way.

## Solution

Three small functions, `camelCase`, `snakeCase` and `kebabCase`. Each takes a string and returns it in its **case style**. All three split the text into **case words** with the same rule: a **case word** is a maximal run of ASCII letters and ASCII digits, and every other character separates **case words**. A change of letter case does not split words. An empty string stays empty. They are library functions only. There is no command-line interface and no README change.

## User Stories

1. As a developer, I want to call `camelCase(text)`, so that I get the text as a camelCase identifier.
2. As a developer, I want to call `snakeCase(text)`, so that I get the text as a snake_case identifier.
3. As a developer, I want to call `kebabCase(text)`, so that I get the text as a kebab-case identifier.
4. As a developer, I want every character that is not an ASCII letter or ASCII digit to separate **case words**, so that spaces, punctuation, hyphens and underscores all work the same.
5. As a developer, I want a run of several separators to count as one break, so that `'a  --  b'` gives two **case words** and no empty ones.
6. As a developer, I want separators at the start and end to be dropped, so that the result never starts or ends with `_` or `-`.
7. As a developer, I want a change of letter case to leave a **case word** whole, so that the rule is exactly "not a letter or digit separates" and nothing else. For example, `snakeCase('fooBar')` is `'foobar'`.
8. As a developer, I want digits to belong to the **case word** they touch, so that `'version 2'` gives two **case words** and `'v2'` gives one.
9. As a developer, I want characters outside ASCII to act as separators, so that the output is always plain ASCII. For example, `snakeCase('café au lait')` is `'caf_au_lait'`.
10. As a developer, I want `snakeCase` to lowercase every **case word** and join them with `_`, so that `snakeCase('Hello World')` is `'hello_world'`.
11. As a developer, I want `kebabCase` to lowercase every **case word** and join them with `-`, so that `kebabCase('Hello World')` is `'hello-world'`.
12. As a developer, I want `camelCase` to lowercase the first **case word** and, for every later one, uppercase its first character and lowercase the rest, with no separator, so that `camelCase('Hello WORLD')` is `'helloWorld'`.
13. As a developer, I want a later **case word** that starts with a digit to stay as it is in camelCase, apart from lowercasing, so that `camelCase('hello 2ND place')` is `'hello2ndPlace'`.
14. As a developer, I want an empty string to come back as an empty string, so that empty input is safe.
15. As a developer, I want a string with no ASCII letters or digits to give an empty string, so that `'!!!'` and `'   '` are safe too.
16. As a developer, I want a clear `TypeError` when the argument is not a string, so that a wrong call fails loudly, as `truncate` does.
17. As a developer, I want to import each function as a named export from its own module, like `slugify` and `truncate`, so that the library stays consistent.

## Implementation Decisions

- Three new modules next to `slugify`, each exporting one named function that takes one argument and returns a string: `camelCase(text)`, `snakeCase(text)`, `kebabCase(text)`. The modules are named in kebab-case like the existing ones: camel-case, snake-case and kebab-case.
- The three modules share no code: each holds its own splitting logic. Karolis chose this so that the three can be built at the same time.
- Validation comes first: if `text` is not a string, throw `TypeError` with a message that names the argument, e.g. "text must be a string".
- Splitting: the **case words** are the maximal runs matching ASCII `[A-Za-z0-9]`, in order. Everything else, including characters outside ASCII, is a separator. No **case words** means the result is `''`.
- `snakeCase`: lowercase each **case word**, join with `_`.
- `kebabCase`: lowercase each **case word**, join with `-`.
- `camelCase`: the first **case word** in lowercase, then every later one with its first character uppercased and the rest lowercased, joined with nothing.
- Worked examples:
  - `snakeCase('Hello World')` → `'hello_world'`; `kebabCase('Hello World')` → `'hello-world'`; `camelCase('Hello World')` → `'helloWorld'`
  - `snakeCase('  Ship it, now!  ')` → `'ship_it_now'`
  - `kebabCase('v2.0 -- Release')` → `'v2-0-release'`
  - `camelCase('foo_bar-baz qux')` → `'fooBarBazQux'`
  - `camelCase('Hello WORLD')` → `'helloWorld'`
  - `camelCase('hello 2ND place')` → `'hello2ndPlace'`
  - `snakeCase('fooBar')` → `'foobar'`; `camelCase('XMLHttpRequest')` → `'xmlhttprequest'`
  - `snakeCase('café au lait')` → `'caf_au_lait'`
  - `kebabCase('')` → `''`; `camelCase('!!!')` → `''`

## Testing Decisions

- One seam per function: its public interface. Tests call the function and check the returned string or the thrown error, nothing else.
- Each module has its own test file beside it and runs with `node --test` (`npm test`). The tests of `slugify` and `truncate` are the prior art.
- Each test file covers: a plain two-word text, punctuation and runs of separators, separators at the start and end, digits, mixed input case, a case change that does not split, a character outside ASCII, empty input, input with no **case words**, and the `TypeError`. The camelCase file also covers a later **case word** that starts with a digit.

## Out of Scope

- Splitting at a change of letter case, or at a boundary between letters and digits.
- Letters outside ASCII (transliteration, Unicode letters).
- Other case styles (PascalCase, CONSTANT_CASE, Title Case) and any options.
- A command-line interface, README changes, and changes to `slugify`.
- Shared code between the three modules.

## Further Notes

The glossary gets two new terms, **Case word** and **Case style**. The glossary's **Word** means a run of non-whitespace characters, which is a different thing, so the helpers' unit needed its own name. No ADR: nothing here is hard to reverse.

## Decisions made without asking

- Glossary terms **Case word** and **Case style**: the existing **Word** (a run of non-whitespace) would be wrong here.
- Output is lowercase, and camelCase capitalises only the first character of each later **case word**: this is the usual meaning of these styles, and `'Hello WORLD'` → `'helloWorld'`.
- A later **case word** that starts with a digit stays lowercase in camelCase (`'hello2ndPlace'`): a digit has no capital form.
- Characters outside ASCII are separators: this follows from Karolis's rule "letters or digits, ASCII only" and keeps the output plain ASCII.
- Input with no **case words** gives `''`: same as empty input, and same as `slugify('!!!')`.
- Input that is not a string throws `TypeError` naming `text`: same as `truncate`, so a wrong call fails loudly.
- Modules are camel-case, snake-case and kebab-case in `src`, each with a named export and a test file beside it: same as `slugify` and `truncate`.
- One test seam per function, its return value: same as the existing tests.
- No ADR: nothing is hard to reverse.
