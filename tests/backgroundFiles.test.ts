import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { BACKGROUNDS, photoFallbacks } from '../src/ui/backgrounds';

const j = (f: string) => JSON.parse(readFileSync(`public/data/${f}`, 'utf8'));
const missing = (dir: string, names: Iterable<string>) => [...new Set(names)].filter((n) => !existsSync(`public/${dir}/${n}.webp`));

describe('baggrundsbilleder findes', () => {
  it('Sunday League-billederne', () => { expect(missing('bg', BACKGROUNDS)).toEqual([]); });
  it('originalens billeder (pics.cfg)', () => {
    const o = j('original-bg.json');
    expect(missing('original-bg', Object.values(o.cfg).flatMap((s: any) => Object.values(s).flat() as string[]))).toEqual([]);
  });
  it('skærmbilleder og stadioner', () => {
    const s = j('screen-bg.json');
    const names = ['clubs', 'comps', 'nations'].flatMap((k) => Object.values(s[k]).flat() as string[]).concat(s.training, s.boardroom, s.transfer);
    expect(missing('screens', names)).toEqual([]);
    expect(missing('stadiums', Object.values(j('stadium-bg.json')).flat() as string[])).toEqual([]);
  });
  it('fallback-kæden ender i filer, der findes', () => {
    const chain = photoFallbacks('/x/mangler.webp', '/bg/play1.webp');
    expect(chain.length).toBeGreaterThan(2);
    expect(existsSync(`public${chain[chain.length - 1]}`)).toBe(true);
  });
});
