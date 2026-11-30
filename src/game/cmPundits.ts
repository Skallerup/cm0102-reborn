// Originalens medieliste PunditList [0xb74430] (indlæst ved spilstart af 0x7da190 fra Data/pundit.cfg) på spillets data – 0x7dab90
// (pick_random_pundit) trækker rand(antal kandidater) i den (mediekæden 0x72c1f0 @0x72cdba, 0x733a60, 0x74b060).
//   objektet: +0 → listen over landsdækkende medier, +4 → de lokale (LOCAL_DAILY 2 / LOCAL_RADIO 4), +8 word = næste id.
//   listen (0x68d020/0x68d0d0/0x68d1b0): +0 word antal, +2 første knude, +6 sidste, +0xa markøren; knude +0 → posten, +6 næste, +0xa forrige.
//   posten (0xd4 B, 0x7da6e0): +0 word id, +2 navnet (≤ 100), +0xca type (0x7daa70), +0xcb by-id (lokale; ellers −1), +0xcf nationen
//   (5./4. felt; ellers [0x9cf2e4] = England), +0xd3 1. felt (%hd, lav byte).
// 0x7da6e0 pr. linje: felterne er de citerede strenge (0x7dab30); 1. felt ikke et tal → indlæsningen stopper; lokal type: 4. felt søges blandt
// byerne (navn +4, 26 tegn) og ellers klubberne (navn +4/+0x38) → klubbens stadion +0x69 → by +0x38 → id; findes intet, springes linjen over
// (uden at tælle id op). Nationen søges blandt landene (navn +4/+0x38); tom/ukendt → [0x9cf2e4].
import type { CmMem } from './cmMem';
import type { GameState } from './types';
import { PUNDIT_CFG } from './data/punditCfg';

const TYPES: Record<string, number> = { NATIONAL_DAILY: 1, NATIONAL_SUNDAY: 7, WEBSITE: 0, RADIO: 3, MAGAZINE: 5, LOCAL_RADIO: 4, LOCAL_DAILY: 2 };

/** 0x7dab30: næste citerede streng fra pos (højst 0x62 tegn); [streng, ny pos] */
function token(s: string, pos: number): [string, number] {
  let out = '', inq = false, i = pos;
  for (;;) {
    const ch = i < s.length ? s[i] : '\0';
    i++;
    if (ch === '"') { if (inq) break; inq = true; continue; }
    if (ch === '\0') break;
    if (out.length > 0x61) break;
    if (inq) out += ch;
  }
  return [out, i];
}

const eq26 = (a: string, b: string) => !!a && a.slice(0, 26) === b.slice(0, 26);

export interface PunditRec { id: number; name: string; type: number; city: number; nation: number; f1: number; local: boolean }

/** 0x7da190/0x7da6e0 på spillets data: posterne i indlæsningsrækkefølge. order = klubtabellen i originalens nummerering (clubTable). */
export function punditList(g: GameState, order: readonly number[], defNation: number): PunditRec[] {
  const out: PunditRec[] = [];
  const cities = Object.entries(g.cmCityNames ?? {}).map(([id, n]) => [+id, n] as const).sort((a, b) => a[0] - b[0]);
  let id = 0;
  for (const line of PUNDIT_CFG) {
    let p = 0, t: string;
    [t, p] = token(line, p);
    if (!/^\s*[+-]?\d/.test(t)) break; // sscanf("%hd") mislykkes → indlæsningen stopper
    const f1 = parseInt(t, 10) & 0xff;
    let name: string; [name, p] = token(line, p);
    let ts: string; [ts, p] = token(line, p);
    const type = TYPES[ts] ?? -1;
    const local = type === 2 || type === 4;
    let city = -1;
    if (local) {
      let f4: string; [f4, p] = token(line, p);
      if (!f4) continue;
      const c = cities.find(([, n]) => eq26(n, f4));
      if (c) city = c[0];
      else {
        const cid = order.find((k) => { const cl = g.clubs[k]; return !!cl && (eq26(cl.name, f4) || eq26(cl.short, f4)); });
        const cr = cid !== undefined ? g.cmCrowd?.[cid] : undefined;
        if (!cr || cr[3] < 0 || cr[4] < 0) continue; // ingen klub/stadion/by → linjen springes over
        city = cr[4];
      }
    }
    let nt: string; [nt, p] = token(line, p);
    let nation = defNation;
    if (nt) { const k = g.nations.findIndex((n) => eq26(n.name, nt)); if (k >= 0) nation = k; }
    out.push({ id: id++, name, type, city, nation, f1, local });
  }
  return out;
}

/** skriver PunditList-objektet og dets to lister i m (fra adressen base, ~0x40000 B) og sætter [0xb74430] */
export function writePunditMem(m: CmMem, recs: readonly PunditRec[], base: number): void {
  const obj = base, lists = [base + 0x10, base + 0x20];
  let a = base + 0x40;
  m.w32(obj, lists[0]); m.w32(obj + 4, lists[1]); m.w16(obj + 8, recs.length);
  const last = [0, 0], n = [0, 0];
  for (const r of recs) {
    const rec = a, node = a + 0xd4; a += 0xd4 + 0x10;
    m.w16(rec, r.id);
    for (let i = 0; i < Math.min(r.name.length, 100); i++) m.w8(rec + 2 + i, r.name.charCodeAt(i) & 0xff);
    m.w8(rec + 0xca, r.type & 0xff); m.w32(rec + 0xcb, r.city); m.w32(rec + 0xcf, r.nation); m.w8(rec + 0xd3, r.f1);
    const k = r.local ? 1 : 0, L = lists[k];
    m.w32(node, rec); m.w32(node + 6, 0); m.w32(node + 0xa, last[k]);
    if (last[k]) m.w32(last[k] + 6, node); else m.w32(L + 2, node);
    last[k] = node; n[k]++;
    m.w32(L + 6, node);
  }
  for (const k of [0, 1]) m.w16(lists[k], n[k]);
  m.w32(0xb74430, obj);
}
