import { createServer as createHttpServer } from 'node:http';

function countWords(text) {
  const trimmed = text.trim();
  return trimmed === '' ? 0 : trimmed.split(/\s+/).length;
}

function countLines(text) {
  const parts = text.split(/\r\n|\r|\n/);
  // An empty last part means the text is empty or ends with a line break.
  return parts.at(-1) === '' ? parts.length - 1 : parts.length;
}

export function createServer() {
  return createHttpServer((req, res) => {
    const pathname = req.url.split('?')[0];
    if (req.method !== 'POST' || pathname !== '/') {
      res.statusCode = 404;
      res.end();
      return;
    }
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      const text = Buffer.concat(chunks).toString('utf8');
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ words: countWords(text), lines: countLines(text) }));
    });
  });
}
