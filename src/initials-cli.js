import { fileURLToPath } from 'node:url';
import { initials } from './initials.js';

export function run(args, { stdout, stderr }) {
  if (args.length !== 1) {
    stderr('usage: initials <text>');
    return 1;
  }
  stdout(initials(args[0]));
  return 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = run(process.argv.slice(2), {
    stdout: (line) => process.stdout.write(`${line}\n`),
    stderr: (line) => process.stderr.write(`${line}\n`),
  });
}
