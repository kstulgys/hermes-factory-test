import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from './word-count.js';

async function withServer(fn) {
  const server = createServer();
  await new Promise((r) => server.listen(Number(process.env.PORT ?? 0), r));
  const { port } = server.address();
  if (process.env.PORT) assert.equal(port, Number(process.env.PORT));
  try {
    await fn(`http://localhost:${port}/`);
  } finally {
    await new Promise((r) => server.close(r));
  }
}

test('POST / counts words separated by white space', async () => {
  await withServer(async (url) => {
    const res = await fetch(url, { method: 'POST', body: 'one two  three' });
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { words: 3 });
  });
});

test('POST / with empty body answers 0', async () => {
  await withServer(async (url) => {
    const res = await fetch(url, { method: 'POST', body: '' });
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { words: 0 });
  });
});

test('GET / answers 404', async () => {
  await withServer(async (url) => {
    assert.equal((await fetch(url)).status, 404);
  });
});

test('POST on another path answers 404', async () => {
  await withServer(async (url) => {
    assert.equal((await fetch(url + 'x', { method: 'POST', body: 'a' })).status, 404);
  });
});
