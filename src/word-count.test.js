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

async function postText(url, body) {
  const res = await fetch(url, { method: 'POST', body });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('content-type'), 'application/json');
  return res.json();
}

test('POST / counts words separated by white space', async () => {
  await withServer(async (url) => {
    assert.deepEqual(await postText(url, 'one two  three'), { words: 3, lines: 1 });
  });
});

test('POST / answers words first, then lines, for a one-line text', async () => {
  await withServer(async (url) => {
    const res = await fetch(url, { method: 'POST', body: 'one two' });
    assert.equal(res.status, 200);
    assert.equal(await res.text(), '{"words":2,"lines":1}');
  });
});

test('POST / with empty body answers 0 words and 0 lines', async () => {
  await withServer(async (url) => {
    assert.deepEqual(await postText(url, ''), { words: 0, lines: 0 });
  });
});

test('POST / counts each line that a line break ends', async () => {
  await withServer(async (url) => {
    assert.deepEqual(await postText(url, 'a\nb'), { words: 2, lines: 2 });
    assert.deepEqual(await postText(url, 'a\nb\nc'), { words: 3, lines: 3 });
  });
});

test('POST / does not count a line after a line break at the end', async () => {
  await withServer(async (url) => {
    assert.deepEqual(await postText(url, 'a\nb\n'), { words: 2, lines: 2 });
  });
});

test('POST / counts empty lines', async () => {
  await withServer(async (url) => {
    assert.deepEqual(await postText(url, 'a\n\nb'), { words: 2, lines: 3 });
    assert.deepEqual(await postText(url, '\n'), { words: 0, lines: 1 });
    assert.deepEqual(await postText(url, '\n\n'), { words: 0, lines: 2 });
  });
});

test('POST / counts lines that hold only whitespace, on the text as received', async () => {
  await withServer(async (url) => {
    assert.deepEqual(await postText(url, '   '), { words: 0, lines: 1 });
    assert.deepEqual(await postText(url, '\n  a  \n'), { words: 1, lines: 2 });
  });
});

test('POST / counts \\r\\n as one line break', async () => {
  await withServer(async (url) => {
    assert.deepEqual(await postText(url, 'a\r\nb\r\n'), { words: 2, lines: 2 });
  });
});

test('POST / counts a lone \\r as a line break', async () => {
  await withServer(async (url) => {
    assert.deepEqual(await postText(url, 'a\rb'), { words: 2, lines: 2 });
    assert.deepEqual(await postText(url, 'a\rb\r'), { words: 2, lines: 2 });
  });
});

test('POST / reads the body as UTF-8', async () => {
  await withServer(async (url) => {
    assert.deepEqual(await postText(url, 'héllo\nwörld'), { words: 2, lines: 2 });
  });
});

test('POST / does not count Unicode line separators as line breaks', async () => {
  await withServer(async (url) => {
    for (const separator of ['\u2028', '\u2029', '\u0085']) {
      assert.equal((await postText(url, `a${separator}b`)).lines, 1);
    }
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
