import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { run } from './initials-cli.js';

function runWithFakes(args) {
  const out = [];
  const err = [];
  const code = run(args, {
    stdout: (line) => out.push(line),
    stderr: (line) => err.push(line),
  });
  return { code, out, err };
}

test('prints the initials of one argument', () => {
  assert.deepEqual(runWithFakes(['Ada King Lovelace']), {
    code: 0,
    out: ['AKL'],
    err: [],
  });
});

test('an argument with no letters prints an empty line', () => {
  assert.deepEqual(runWithFakes(['']), { code: 0, out: [''], err: [] });
});

test('with no argument or two, prints usage to stderr and returns 1', () => {
  const usage = { code: 1, out: [], err: ['usage: initials <text>'] };
  assert.deepEqual(runWithFakes([]), usage);
  assert.deepEqual(runWithFakes(['Ada', 'King']), usage);
});

test('end to end: node prints the initials and exits 0', () => {
  const script = fileURLToPath(new URL('./initials-cli.js', import.meta.url));
  const result = spawnSync(process.execPath, [script, 'Ada King Lovelace'], {
    encoding: 'utf8',
  });
  assert.equal(result.stdout, 'AKL\n');
  assert.equal(result.status, 0);
});

test('importing the module does not run it', () => {
  const url = new URL('./initials-cli.js', import.meta.url).href;
  const result = spawnSync(
    process.execPath,
    ['--input-type=module', '-e', `await import(${JSON.stringify(url)})`],
    { encoding: 'utf8' },
  );
  assert.equal(result.stdout, '');
  assert.equal(result.stderr, '');
  assert.equal(result.status, 0);
});
