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
      const body = Buffer.concat(chunks).toString('utf8');
      const text = body.trim();
      const words = text === '' ? 0 : text.split(/\s+/).length;
      const lines =
        body === ''
          ? 0
          : body.split(/\r\n|\r|\n/).length - (/[\r\n]$/.test(body) ? 1 : 0);
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ words, lines }));
    });
  });
}
