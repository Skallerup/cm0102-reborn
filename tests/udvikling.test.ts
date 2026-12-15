// Development (api/_lib/udvikling.ts + releaseEntry.ts): GPT-workerens kø på Mac minien og "Set live"-udgivelseslinjen.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Redis } from '@upstash/redis';
import { applyRelease } from '../api/_lib/releaseEntry';
import { agentCall, createWish, previewFor, store, wishAction } from '../api/_lib/udvikling';

/** Lille Redis i hukommelsen med de kommandoer, køen bruger (TTL ignoreres – "udløb" sker ved at slette nøglen). */
function fakeRedis() {
  const kv = new Map<string, unknown>();
  const lists = new Map<string, unknown[]>();
  const r = {
    kv,
    get: async (k: string) => kv.get(k) ?? null,
    set: async (k: string, v: unknown, o?: { nx?: boolean }) => { if (o?.nx && kv.has(k)) return null; kv.set(k, v); return 'OK'; },
    del: async (...ks: string[]) => { ks.forEach((k) => kv.delete(k)); return ks.length; },
    incr: async (k: string) => { const n = Number(kv.get(k) ?? 0) + 1; kv.set(k, n); return n; },
    mget: async (...ks: string[]) => ks.map((k) => kv.get(k) ?? null),
    lpush: async (k: string, v: unknown) => { const l = lists.get(k) ?? []; l.unshift(v); lists.set(k, l); return l.length; },
    lrange: async (k: string, a: number, b: number) => (lists.get(k) ?? []).slice(a, b + 1),
  };
  return r;
}

describe('Set live: ændringslog, version og udgivelseslog', () => {
  const files = {
    changelog: "// x\nexport const CHANGELOG: ChangelogEntry[] = [\n  {\n    version: '0.48.186',\n    date: '2026-01-01',\n    title: { da: 'a', en: 'b' },\n    items: [\n      { da: \"x\", en: \"y\" },\n    ],\n  },\n];\n",
    packageJson: '{\n  "name": "cm0102-reborn",\n  "version": "0.48.186",\n  "type": "module"\n}\n',
    packageLock: '{\n  "name": "cm0102-reborn",\n  "version": "0.48.186",\n  "packages": {\n    "": {\n      "name": "cm0102-reborn",\n      "version": "0.48.186"\n    }\n  }\n}\n',
    releaseLog: '# CM Reborn – udgivelseslog\n- 2026-12-15 – Skudt live (v0.48.186): før\n',
  };

  it('giver samme filer som scripts/ship.sh trin 2', () => {
    const item = { da: 'Ny ting "citeret"', en: 'New thing', log: 'Teknisk linje', newGame: true };
    const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Copenhagen' });
    const r = applyRelease(files, item, today);
    // ship.sh's egen kode på de samme filer (trin 2 klippet ud af scriptet og kørt i en tom mappe)
    const dir = mkdtempSync(join(tmpdir(), 'ship-'));
    mkdirSync(join(dir, 'src/ui'), { recursive: true }); mkdirSync(join(dir, 'docs'));
    writeFileSync(join(dir, 'src/ui/changelogData.ts'), files.changelog);
    writeFileSync(join(dir, 'package.json'), files.packageJson);
    writeFileSync(join(dir, 'package-lock.json'), files.packageLock);
    writeFileSync(join(dir, 'docs/RELEASE_LOG.md'), files.releaseLog);
    const ship = readFileSync('scripts/ship.sh', 'utf8');
    const step = ship.slice(ship.indexOf('# 2) ændringslog'), ship.indexOf('# 3) typetjek'));
    writeFileSync(join(dir, 'step.sh'), `set -euo pipefail\nREFS=(x); NGS=(1); DAS=('${item.da}'); ENS=('${item.en}'); LOGS=('${item.log}'); N=1\n${step}`);
    execFileSync('bash', ['step.sh'], { cwd: dir, env: { ...process.env, TZ: 'Europe/Copenhagen' }, stdio: 'pipe' });
    expect(r.version).toBe('0.48.187');
    expect(r.changelog).toBe(readFileSync(join(dir, 'src/ui/changelogData.ts'), 'utf8'));
    expect(r.packageJson).toBe(readFileSync(join(dir, 'package.json'), 'utf8'));
    expect(r.packageLock).toBe(readFileSync(join(dir, 'package-lock.json'), 'utf8'));
    expect(r.releaseLog).toBe(readFileSync(join(dir, 'docs/RELEASE_LOG.md'), 'utf8'));
  });

  it('kræver både dansk og engelsk linje', () => {
    expect(() => applyRelease(files, { da: 'x', en: ' ' })).toThrow();
  });
});

describe('GPT-workerens kø', () => {
  const setup = () => { const r = fakeRedis(); return { r, s: store(r as unknown as Redis) }; };

  it('godkendt ønske → næste → klar, og en gammel kørsel får 409', async () => {
    const { r, s } = setup();
    const w = await createWish(s, { titel: 'Ny knap', beskrivelse: 'Læg en knap i Game Options', size: 'lille' }, 'ejeren');
    expect((await agentCall(s, { handling: 'naeste' })).body).toMatchObject({ intet: true }); // udkast tages ikke
    await wishAction(s, w.id, 'approve', {}, 'ejeren');
    const n = (await agentCall(s, { handling: 'naeste', host: 'mini' })).body as { opgave: { id: number; koersel: string; gren: string; effort: string; regler: string[] } };
    expect(n.opgave).toMatchObject({ id: w.id, gren: `codex/udvikling-${w.id}`, effort: 'low' });
    expect(n.opgave.regler.join(' ')).toMatch(/aendringslog\.json/);
    expect((await agentCall(s, { handling: 'naeste' })).body).toMatchObject({ intet: true }); // ingen dobbeltkørsel
    expect((await agentCall(s, { handling: 'klar', id: w.id, koersel: 'gammel', tekst: 'x x x' })).status).toBe(409);
    const k = await agentCall(s, { handling: 'klar', id: w.id, koersel: n.opgave.koersel, tekst: 'Knappen er lavet', branch: n.opgave.gren, pr: 7, aendringslog: { da: 'Ny knap', en: 'New button', nyt_spil: false } });
    expect(k.status ?? 200).toBe(200);
    const o = await s.get(w.id);
    expect(o).toMatchObject({ status: 'klar', pr: 7, resume: 'Knappen er lavet', aendringslog: { da: 'Ny knap', en: 'New button', newGame: false } });
    expect(r.kv.has(`udv:lease:${w.id}`)).toBe(false);
  });

  it('fejl → tilbage i køen med ventetid; spørgsmål → svar sender den videre', async () => {
    const { r, s } = setup();
    const w = await createWish(s, { titel: 'Rettelse', beskrivelse: 'Ret en fejl i trupvisningen', godkend: true }, 'ejeren');
    let n = (await agentCall(s, { handling: 'naeste' })).body as { opgave: { koersel: string } };
    await agentCall(s, { handling: 'fejl', id: w.id, koersel: n.opgave.koersel, tekst: 'npm ci fejlede' });
    expect((await s.get(w.id))?.status).toBe('godkendt');
    expect((await agentCall(s, { handling: 'naeste' })).body).toMatchObject({ intet: true }); // venter (udv:vent)
    r.kv.delete(`udv:vent:${w.id}`);
    n = (await agentCall(s, { handling: 'naeste' })).body as { opgave: { koersel: string } };
    await agentCall(s, { handling: 'spoergsmaal', id: w.id, koersel: n.opgave.koersel, tekst: 'Hvilken skærm?' });
    expect((await s.get(w.id))?.status).toBe('spoergsmaal');
    await wishAction(s, w.id, 'reply', { tekst: 'Squad-skærmen' }, 'ejeren');
    const t = (await agentCall(s, { handling: 'naeste' })).body as { opgave: { kommentarer: { af: string; tekst: string }[] } };
    expect(t.opgave.kommentarer.map((k) => k.tekst)).toEqual(['Hvilken skærm?', 'Squad-skærmen']);
  });

  it('nødstop afbryder den kørende opgave', async () => {
    const { s } = setup();
    const w = await createWish(s, { titel: 'Noget', beskrivelse: 'En lille ændring her', godkend: true }, 'ejeren');
    const n = (await agentCall(s, { handling: 'naeste' })).body as { opgave: { koersel: string } };
    await s.redis.set('udv:indst', JSON.stringify({ noedstop: true, pause: true }));
    expect((await agentCall(s, { handling: 'puls', id: w.id, koersel: n.opgave.koersel })).body).toMatchObject({ afbryd: true });
    expect((await agentCall(s, { handling: 'naeste' })).body).toMatchObject({ intet: true });
  });

  it('preview-adressen følger Vercels grenadresse', () => {
    expect(previewFor('cm0102-reborn-git-main-skallerup.vercel.app', 'codex/udvikling-12')).toBe('https://cm0102-reborn-git-codex-udvikling-12-skallerup.vercel.app');
    expect(previewFor(null, 'codex/udvikling-12')).toBeNull();
  });
});
