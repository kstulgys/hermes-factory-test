import { createServer as createHttpServer } from 'node:http';

const PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Word count</title>
<style>
  body {
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    margin: 0 auto;
    max-width: 40rem;
    padding: 1rem;
  }
  label { display: block; margin-bottom: 0.5rem; }
  textarea {
    display: block;
    width: 100%;
    box-sizing: border-box;
    font: inherit;
    font-size: 16px;
  }
  button {
    margin-top: 0.75rem;
    min-height: 44px;
    padding: 0 1rem;
    font: inherit;
  }
  output { display: block; margin-top: 1rem; }
</style>
</head>
<body>
<h1>Word count</h1>
<form id="count-form">
  <label for="text">Text</label>
  <textarea id="text" name="text" rows="8"></textarea>
  <button type="submit">Count words</button>
</form>
<output id="result" aria-live="polite"></output>
<script>
  const countForm = document.getElementById('count-form');
  const textBox = document.getElementById('text');
  const result = document.getElementById('result');
  countForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    try {
      const response = await fetch('/', { method: 'POST', body: textBox.value });
      if (response.status !== 200) throw new Error(\`status \${response.status}\`);
      const { words } = await response.json();
      result.textContent = \`Words: \${words}\`;
    } catch {
      result.textContent = 'Could not count words.';
    }
  });
</script>
</body>
</html>
`;

export function createServer() {
  return createHttpServer((req, res) => {
    const pathname = req.url.split('?')[0];
    if (req.method === 'GET' && pathname === '/') {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      res.end(PAGE);
      return;
    }
    if (req.method !== 'POST' || pathname !== '/') {
      res.statusCode = 404;
      res.end();
      return;
    }
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      const text = Buffer.concat(chunks).toString('utf8').trim();
      const words = text === '' ? 0 : text.split(/\s+/).length;
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ words }));
    });
  });
}
