import { createServer as createHttpServer } from 'node:http';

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
      const trimmed = text.trim();
      const words = trimmed === '' ? 0 : trimmed.split(/\s+/).length;
      // An empty last part means the text is empty or ends with a line break.
      const parts = text.split(/\r\n|\r|\n/);
      const lines = parts.at(-1) === '' ? parts.length - 1 : parts.length;
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ words, lines }));
    });
  });
}
