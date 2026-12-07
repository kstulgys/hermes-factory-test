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

test('GET / answers an HTML page', async () => {
  await withServer(async (url) => {
    const res = await fetch(url);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('content-type'), 'text/html; charset=utf-8');
  });
});

test('GET / page has a labelled text box, a Count words button and a result', async () => {
  await withServer(async (url) => {
    const html = await (await fetch(url)).text();
    assert.match(html, /^<!doctype html>/i);
    assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
    assert.match(html, /<label for="text">/);
    assert.match(html, /<textarea id="text"/);
    assert.match(html, /<button[^>]*>\s*Count words\s*<\/button>/);
    assert.match(html, /id="result"/);
  });
});

test('GET / page is self-contained', async () => {
  await withServer(async (url) => {
    const html = await (await fetch(url)).text();
    assert.doesNotMatch(html, /<script[^>]*\ssrc=/i);
    assert.doesNotMatch(html, /<link[^>]*rel="?stylesheet/i);
    assert.doesNotMatch(html, /https?:\/\//i);
  });
});

test('GET / with a query answers the same page', async () => {
  await withServer(async (url) => {
    const page = await (await fetch(url)).text();
    const res = await fetch(url + '?x=1');
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('content-type'), 'text/html; charset=utf-8');
    assert.equal(await res.text(), page);
  });
});

test('GET on another path answers 404 with an empty body', async () => {
  await withServer(async (url) => {
    for (const path of ['x', 'index.html']) {
      const res = await fetch(url + path);
      assert.equal(res.status, 404, path);
      assert.equal(await res.text(), '', path);
    }
  });
});

test('HEAD / and PUT / answer 404 with an empty body', async () => {
  await withServer(async (url) => {
    assert.equal((await fetch(url, { method: 'HEAD' })).status, 404);
    const res = await fetch(url, { method: 'PUT' });
    assert.equal(res.status, 404);
    assert.equal(await res.text(), '');
  });
});

test('POST on another path answers 404', async () => {
  await withServer(async (url) => {
    assert.equal((await fetch(url + 'x', { method: 'POST', body: 'a' })).status, 404);
  });
});
