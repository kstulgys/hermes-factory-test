import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { readingTime } from './reading-time.js';

export function run(args, { readFile, stdout, stderr }) {
  if (args.length !== 1) {
    stderr('usage: reading-time <file>');
    return 1;
  }
  const [file] = args;
  let text;
  try {
    text = readFile(file);
  } catch (error) {
    stderr(`reading-time: cannot read ${file}: ${error.message}`);
    return 1;
  }
  stdout(`${readingTime(text)} min read`);
  return 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = run(process.argv.slice(2), {
    readFile: (path) => readFileSync(path, 'utf8'),
    stdout: (line) => process.stdout.write(`${line}\n`),
    stderr: (line) => process.stderr.write(`${line}\n`),
  });
}
