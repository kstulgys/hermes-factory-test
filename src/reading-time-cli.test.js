import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { run } from './reading-time-cli.js';

const words = (n) => Array(n).fill('word').join(' ');

function call(args, readFile) {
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
  const r = call(['a.md'], (p) => {
    seen.push(p);
    return words(201);
  });
  assert.deepEqual(seen, ['a.md']);
  assert.deepEqual(r, { code: 0, out: ['2 min read'], err: [] });
});

test('an empty file prints 0 min read and exits 0', () => {
  assert.deepEqual(call(['a.md'], () => ''), { code: 0, out: ['0 min read'], err: [] });
});

test('one word prints 1 min read', () => {
  assert.deepEqual(call(['a.md'], () => 'hi').out, ['1 min read']);
});

test('no arguments or several arguments print usage and exit 1', () => {
  const readFile = () => assert.fail('must not read');
  for (const args of [[], ['a', 'b']]) {
    assert.deepEqual(call(args, readFile), {
      code: 1,
      out: [],
      err: ['usage: reading-time <file>'],
    });
  }
});

test('an unreadable file reports the reason and exits 1', () => {
  const r = call(['missing.md'], () => {
    throw new Error('ENOENT: no such file');
  });
  assert.deepEqual(r, {
    code: 1,
    out: [],
    err: ['reading-time: cannot read missing.md: ENOENT: no such file'],
  });
});

test('end to end: node on the command module with a real file', () => {
  const dir = mkdtempSync(join(tmpdir(), 'reading-time-'));
  try {
    const file = join(dir, 'text.txt');
    writeFileSync(file, words(401));
    const script = fileURLToPath(new URL('./reading-time-cli.js', import.meta.url));
    const r = spawnSync(process.execPath, [script, file], { encoding: 'utf8' });
    assert.equal(r.stdout, '3 min read\n');
    assert.equal(r.status, 0);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
