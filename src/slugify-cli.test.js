import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { run } from './slugify-cli.js';

function runWithFakes(args) {
  const out = [];
  const err = [];
  const code = run(args, {
    stdout: (line) => out.push(line),
    stderr: (line) => err.push(line),
  });
  return { code, out, err };
}

test('prints the slug of one argument and exits 0', () => {
  assert.deepEqual(runWithFakes(['Some Title']), { code: 0, out: ['some-title'], err: [] });
});

test('an argument with nothing alphanumeric prints an empty line and exits 0', () => {
  for (const arg of ['!!!', '']) {
    assert.deepEqual(runWithFakes([arg]), { code: 0, out: [''], err: [] });
  }
});

test('no argument or two arguments print usage and exit 1', () => {
  for (const args of [[], ['a', 'b']]) {
    assert.deepEqual(runWithFakes(args), { code: 1, out: [], err: ['usage: slugify <text>'] });
  }
});

test('end to end: node on the command module with one argument', () => {
  const script = fileURLToPath(new URL('./slugify-cli.js', import.meta.url));
  const result = spawnSync(process.execPath, [script, 'Some Title'], { encoding: 'utf8' });
  assert.equal(result.stdout, 'some-title\n');
  assert.equal(result.status, 0);
});

test('importing the module does not run it', () => {
  const url = new URL('./slugify-cli.js', import.meta.url).href;
  const result = spawnSync(
    process.execPath,
    ['--input-type=module', '-e', `await import(${JSON.stringify(url)})`],
    { encoding: 'utf8' },
  );
  assert.equal(result.stdout, '');
  assert.equal(result.stderr, '');
  assert.equal(result.status, 0);
});
