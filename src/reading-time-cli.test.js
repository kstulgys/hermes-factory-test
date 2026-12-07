import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { run } from './reading-time-cli.js';

const words = (n) => Array(n).fill('word').join(' ');

function runWithFakes(args, readFile) {
  const out = [];
  const err = [];
  const code = run(args, {
    readFile,
    stdout: (line) => out.push(line),
    stderr: (line) => err.push(line),
  });
  return { code, out, err };
}

test('prints the reading time of one readable file', () => {
  const seen = [];
  const result = runWithFakes(['a.md'], (p) => {
    seen.push(p);
    return words(201);
  });
  assert.deepEqual(seen, ['a.md']);
  assert.deepEqual(result, { code: 0, out: ['2 min read'], err: [] });
});

test('an empty file prints 0 min read and exits 0', () => {
  assert.deepEqual(runWithFakes(['a.md'], () => ''), { code: 0, out: ['0 min read'], err: [] });
});

test('one word prints 1 min read', () => {
  assert.deepEqual(runWithFakes(['a.md'], () => 'hi').out, ['1 min read']);
});

test('no arguments or several arguments print usage and exit 1', () => {
  const readFile = () => assert.fail('must not read');
  for (const args of [[], ['a', 'b']]) {
    assert.deepEqual(runWithFakes(args, readFile), {
      code: 1,
      out: [],
      err: ['usage: reading-time <file>'],
    });
  }
});

test('an unreadable file reports the reason and exits 1', () => {
  const result = runWithFakes(['missing.md'], () => {
    throw new Error('ENOENT: no such file');
  });
  assert.deepEqual(result, {
    code: 1,
    out: [],
    err: ['reading-time: cannot read missing.md: ENOENT: no such file'],
  });
});

test('end to end: node on the command module with a real file', () => {
  const dir = mkdtempSync(join(tmpdir(), 'reading-time-'));
  try {
    const file = join(dir, 'text.txt');
    // 5 words with non-ASCII + 195 ASCII = 200 words, so 1 min. Misread as latin1,
    // the UTF-8 bytes of "à" (C3 A0) hold a no-break space that would split
    // the "!" off "voilà" and tip the count to 201 (2 min).
    writeFileSync(file, `café naïve – Žalgiris voilà! ${words(195)}`, 'utf8');
    const script = fileURLToPath(new URL('./reading-time-cli.js', import.meta.url));
    const result = spawnSync(process.execPath, [script, file], { encoding: 'utf8' });
    assert.equal(result.stdout, '1 min read\n');
    assert.equal(result.status, 0);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
