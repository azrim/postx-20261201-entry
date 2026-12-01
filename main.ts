// Entry program for the "agent builds a game from one prompt" bounty.
// The entry is the X post itself: this program hands the gate the post's
// address by writing POST.json into the output directory. The house reads
// the post's views, likes, reposts, quotes and replies from X and scores
// them; nothing this program writes about the post is scored.
//
// The post's address lives in POST.json at the repository root:
//   {"url": "https://x.com/<handle>/status/<id>"}
// The house also reads the same address on twitter.com, with www. or
// mobile. in front, and the /i/web/status/<id> form, so this program
// accepts those shapes too. This program checks that address is shaped
// like an X post link, then writes the same JSON bytes to the output
// directory. A malformed address would score 0 at the gate, so failing
// loudly here is better than shipping a file the gate refuses.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const POST_SHAPE =
  /^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]+\/status\/\d+|i\/web\/status\/\d+)$/;

function loadPostAddress(repoDir: string): string {
  const raw = readFileSync(join(repoDir, 'POST.json'), 'utf8');
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error('POST.json is not valid JSON');
  }
  if (typeof parsed !== 'object' || parsed === null || !('url' in parsed)) {
    throw new Error('POST.json has no "url" field');
  }
  const url = (parsed as { url: unknown }).url;
  if (typeof url !== 'string' || !POST_SHAPE.test(url)) {
    throw new Error(`POST.json url is not an X post address: ${String(url)}`);
  }
  return raw;
}

function main(): void {
  const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  const postJson = loadPostAddress(repoDir);
  writeFileSync(join(outDir, 'POST.json'), postJson);
}

try {
  main();
} catch (err) {
  console.error(`main.ts failed: ${(err as Error).message}`);
  process.exit(1);
}
