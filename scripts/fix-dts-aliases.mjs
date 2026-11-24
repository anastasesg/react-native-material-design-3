// Rewrites `@/` specifiers in the generated declarations to relative paths.
// Babel resolves `@/` in lib/module, but tsc keeps it in lib/typescript, where a consumer's
// TypeScript cannot resolve it and the types silently degrade. Runs after `bob build`.
// Prints one summary line; exits 1 if any `@/` specifier is left.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const declarations = path.join(root, 'lib/typescript');
const sourceRoot = path.join(declarations, 'src');

// `from '@/x'` and `import('@/x')`, single or double quotes.
const specifier = /(\bfrom\s+|\bimport\(\s*)(['"])@\/([^'"]+)\2/g;

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (entry.name.endsWith('.d.ts')) yield full;
  }
}

if (!fs.existsSync(sourceRoot)) {
  console.log(`fix-dts-aliases: FAILED, ${sourceRoot} does not exist (run bob build first)`);
  process.exit(1);
}

let files = 0;
let rewritten = 0;
let remaining = 0;

for (const file of walk(declarations)) {
  const before = fs.readFileSync(file, 'utf8');
  const after = before.replace(specifier, (_match, lead, quote, target) => {
    let relative = path.relative(path.dirname(file), path.join(sourceRoot, target)).split(path.sep).join('/');
    if (!relative.startsWith('.')) relative = `./${relative}`;
    rewritten += 1;
    return `${lead}${quote}${relative}${quote}`;
  });
  if (after !== before) {
    fs.writeFileSync(file, after);
    files += 1;
  }
  remaining += (after.match(/['"]@\//g) ?? []).length;
}

console.log(`fix-dts-aliases: rewrote ${rewritten} specifiers in ${files} files, ${remaining} left`);
process.exit(remaining === 0 ? 0 : 1);
