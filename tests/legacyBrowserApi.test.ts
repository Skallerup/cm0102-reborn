import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Ældre Safari (<15.4) og Chrome (<97) mangler Array.prototype.findLast m.fl. –
// nyt spil fejlede med "e.history?.findLast is not a function" (8/12, v0.48.51).
const BANNED = /\.(findLast|findLastIndex|toSorted|toReversed|toSpliced)\(|Object\.groupBy\(/;

function walk(dir: string, out: string[] = []): string[] {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(ts|tsx)$/.test(f)) out.push(p);
  }
  return out;
}

describe('ingen nye array-API\'er, ældre browsere mangler', () => {
  it('src bruger ikke findLast/toSorted/groupBy m.fl.', () => {
    const hits = walk('src').flatMap((f) =>
      readFileSync(f, 'utf8').split('\n').map((l, i) => (BANNED.test(l) && !l.trim().startsWith('//') ? `${f}:${i + 1}` : '')).filter(Boolean));
    expect(hits).toEqual([]);
  });
});
