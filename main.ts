// Boost-X entry hand-in (Node 22, standard library only).
//
// The entry is the X posts themselves. This program only copies POSTS.json
// from the repository root to the output directory and exits 0, which is
// all it has to do. The house reads POSTS.json from the repository and
// reads each post's reposts, quotes and likes from X. Nothing this program
// writes is scored.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(botDir, 'POSTS.json');
const raw = readFileSync(sourcePath, 'utf8');
const parsed = JSON.parse(raw);

if (
  !parsed ||
  typeof parsed !== 'object' ||
  !Array.isArray(parsed.posts) ||
  parsed.posts.length < 1 ||
  parsed.posts.length > 4 ||
  !parsed.posts.every(
    (entry) =>
      typeof entry === 'string' &&
      /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/\w+\/status\/\d+$/.test(entry),
  )
) {
  console.error(
    'POSTS.json must hold {"posts": [...]} with 1 to 4 addresses like https://x.com/<handle>/status/<id>.',
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'POSTS.json'), raw);
console.log(`Copied POSTS.json (${parsed.posts.length} post) to ${outDir}.`);
