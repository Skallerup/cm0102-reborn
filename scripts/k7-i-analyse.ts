// K7i: kontrol af at k7-seasons.ts tæller det samme på oraklets og vores side. Læser dumpene fra k7-seasons.ts (BUYS, EXP, SNAPCLUB; frø 1–3) og tæller
// klubskift på samme måde på begge sider (billede for billede, kun klubnavnet – ingen af de to siders egne handelslister).
//   DIR=<mappe med buys-s1.json, exp-s1.json, snap-s1.json …> SEEDS=1,2,3 npx tsx scripts/k7-i-analyse.ts
import { readFileSync } from 'node:fs';

const DIR = process.env.DIR ?? '/private/tmp/k7i';
const SEEDS = (process.env.SEEDS ?? '1,2,3').split(',').map(Number);
type Snap = Record<string, Record<string, string>>;
interface T { key: string; date: string; from: string; to: string; fee: number; loan: boolean; free: boolean; eng: boolean; bosman?: boolean; staff?: boolean; age?: number; ca?: number; pkey?: string }
const load = (f: string) => JSON.parse(readFileSync(`${DIR}/${f}`, 'utf8'));
const pct = (u: number, o: number) => (o ? `${u >= o ? '+' : ''}${Math.round(((u - o) / o) * 100)} %` : '–');
const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN);

const seasonOf = (iso: string) => (+iso.slice(5, 7) >= 7 ? +iso.slice(0, 4) : +iso.slice(0, 4) - 1);
const snapData = SEEDS.map((s) => load(`snap-s${s}.json`) as { o: Snap; u: Snap });
const buysData = SEEDS.map((s) => load(`buys-s${s}.json`) as { keyDates: Record<string, { a: string; b: string }>; o: T[]; u: T[] });
const kd = buysData[0].keyDates;
const SK = Object.keys(kd).map(Number).sort();
const isoList = (sn: Snap) => Object.keys(sn).sort();
// Dagsforskydning (fundet 29/11): oraklets billede D tages midt på dag D (før CONTRACT_MANAGER::daily_update 0x4c7ac0, EFTER dagens
// handler – fee-/forkontraktskifter dateret D ses i billede D), mens k7-seasons tager vores billede efter dag D−1 (g.date = D−1, dayDone).
// Vores skifter dateret D lægges derfor ind i vores billede D (NOFIX=1 slår det fra). Uden: S1 'før udløb' 150/149/167 mod 246 (målefejl).
const DAYFIX = !process.env.NOFIX;
if (DAYFIX) snapData.forEach((sd, i) => { for (const t of buysData[i].u) { const b = sd.u[t.date]; if (b && b[t.pkey ?? ''] !== undefined) b[t.pkey!] = t.loan ? `${t.to}~L${t.from}` : t.to; } });

// de engelske klubbers navne (fra handelslisterne – alle 92 optræder som køber/sælger)
const engClubs = new Set<string>();
for (const b of buysData) for (const t of [...b.o, ...b.u]) { /* eng = en af siderne er engelsk; navnene kommer fra division-felterne, hvis de findes */ void t; }

// ------------------------------------------------------------------ 1. klubskift pr. måned (billedforskel, begge sider ens)
const moveStats = (sn: Snap) => {
  const isos = isoList(sn);
  const byMonth = new Map<string, { move: number; sign: number; rel: number; loanOn: number; loanOff: number }>();
  const rows: { iso: string; key: string; from: string; to: string }[] = [];
  for (let i = 1; i < isos.length; i++) {
    const a = sn[isos[i - 1]], b = sn[isos[i]];
    const mk = new Date(Date.parse(isos[i]) - 86400000).toISOString().slice(0, 7);
    const cur = byMonth.get(mk) ?? { move: 0, sign: 0, rel: 0, loanOn: 0, loanOff: 0 };
    for (const [k, cb] of Object.entries(b)) {
      const ca = a[k]; if (ca === undefined || ca === cb) continue;
      const la = ca.includes('~L'), lb = cb.includes('~L');
      const na = ca.split('~L')[0], nb = cb.split('~L')[0];
      if (lb && !la) cur.loanOn++;
      else if (la && !lb) cur.loanOff++;
      else if (!na && nb) cur.sign++;
      else if (na && !nb) cur.rel++;
      else if (na !== nb) cur.move++;
      rows.push({ iso: isos[i], key: k, from: ca, to: cb });
    }
    byMonth.set(mk, cur);
  }
  return { byMonth, rows };
};
const OUT: string[] = [];
const out = (s = '') => { console.log(s); OUT.push(s); };

out('## 1. Klubskift pr. måned, talt ens på begge sider (billede→billede; hele hukommelsen, alle klubber)');
out('| måned | oraklet køb/skifte | vores køb/skifte (3 frø) | oraklet klubløs→klub | vores | oraklet fri | vores |');
out('|---|---|---|---|---|---|---|');
const oMS = moveStats(snapData[0].o), uMS = snapData.map((s) => moveStats(s.u));
const months = [...new Set([...oMS.byMonth.keys(), ...uMS.flatMap((m) => [...m.byMonth.keys()])])].sort();
for (const mk of months) {
  const o = oMS.byMonth.get(mk), us = uMS.map((m) => m.byMonth.get(mk));
  const f = (k: 'move' | 'sign' | 'rel') => us.map((u) => u?.[k] ?? 0).join('/');
  out(`| ${mk} | ${o?.move ?? 0} | ${f('move')} | ${o?.sign ?? 0} | ${f('sign')} | ${o?.rel ?? 0} | ${f('rel')} |`);
}

// ------------------------------------------------------------------ 2. handelslisten (TRow) mod billedforskellen, pr. måned og side
out('\n## 2. Handelslisternes køb (fee>0, ikke leje/fri, England involveret) pr. måned – de to siders egne lister (som k7-seasons tæller dem)');
out('| måned | oraklet | vores (3 frø) |');
out('|---|---|---|');
const buyMonth = (ts: T[]) => { const m = new Map<string, number>(); for (const t of ts) if (!t.staff && t.eng && !t.loan && !t.free && t.fee > 0) { const k = t.date.slice(0, 7); m.set(k, (m.get(k) ?? 0) + 1); } return m; };
const oBM = buyMonth(buysData[0].o), uBM = buysData.map((b) => buyMonth(b.u));
for (const mk of months) out(`| ${mk} | ${oBM.get(mk) ?? 0} | ${uBM.map((m) => m.get(mk) ?? 0).join('/')} |`);

// ------------------------------------------------------------------ 3. køb pr. sæson: sumfordeling, juni (alder/CA/sum), ens definition
out('\n## 3. Juni-køb (fee>0, England involveret): antal og sumfordeling pr. sæson');
out('| sæson | side | antal | median £ | p25 | p75 | gns. alder | gns. CA | andel med sum < £50k |');
out('|---|---|---|---|---|---|---|---|---|');
const q = (xs: number[], p: number) => { if (!xs.length) return NaN; const s = [...xs].sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.floor(s.length * p))]; };
for (const sk of SK) {
  const { a, b } = kd[sk];
  const pick = (ts: T[], si: number) => ts.filter((t) => !t.staff && t.eng && !t.loan && !t.free && t.fee > 0 && (si === 0 ? t.date >= a : t.date > a) && t.date <= b && t.date.slice(5, 7) === '06');
  const si = SK.indexOf(sk);
  const row = (side: string, ts: T[]) => out(`| ${sk} | ${side} | ${ts.length} | ${Math.round(q(ts.map((t) => t.fee), 0.5))} | ${Math.round(q(ts.map((t) => t.fee), 0.25))} | ${Math.round(q(ts.map((t) => t.fee), 0.75))} | ${mean(ts.filter((t) => t.age != null).map((t) => t.age!)).toFixed(1)} | ${mean(ts.filter((t) => t.ca != null).map((t) => t.ca!)).toFixed(0)} | ${(ts.filter((t) => t.fee < 5e4).length / Math.max(1, ts.length)).toFixed(2)} |`);
  row('oraklet', pick(buysData[0].o, si));
  SEEDS.forEach((s, i) => row(`vores frø ${s}`, pick(buysData[i].u, si)));
}

// ------------------------------------------------------------------ 4. udløber → anden klub: opdelt efter hvad der skete (EXP-dumpen) og lejeretur (billedet ved start)
out('\n## 4. "Udløber i sæsonen → anden klub" opdelt (EXP + billede ved start): samme opdeling på begge sider');
out('| sæson | side | udløber | anden klub | heraf lejeretur (udlånt ved start) | heraf skiftet før udløbsdatoen | heraf først efter udløbsdatoen | klubløs | væk | bliver |');
out('|---|---|---|---|---|---|---|---|---|---|');
const expAll = SEEDS.map((s) => load(`exp-s${s}.json`) as { si: number; side: 'o' | 'u'; rows: { key: string; exp: string; club: string; to: string | null; toExp: string }[] }[]);
SK.forEach((sk, si) => {
  const { a } = kd[sk];
  const startSnapIso = (sn: Snap) => isoList(sn).filter((i) => i <= a).pop()!;
  const row = (side: 'o' | 'u', label: string, e: (typeof expAll)[number], sn: Snap) => {
    const r = e.find((x) => x.si === si && x.side === side)?.rows ?? [];
    const isos = isoList(sn), a0 = startSnapIso(sn);
    let other = 0, loanRet = 0, before = 0, after = 0, free = 0, gone = 0, stay = 0;
    const bIso = isoList(sn).filter((i) => i <= kd[sk].b).pop()!;
    for (const x0 of r) {
      // vores startbillede er før startdagens skifter: den, der allerede skiftede den dag, er ikke i oraklets kohorte
      if (DAYFIX && side === 'u' && si > 0) { const v = sn[a0]?.[x0.key]; if (v !== undefined && v.split('~L')[0] !== x0.club) continue; }
      const tb = sn[bIso]?.[x0.key];
      const x = DAYFIX && side === 'u' ? { ...x0, to: tb === undefined ? null : tb.split('~L')[0] } : x0;
      if (x.to === null) { gone++; continue; }
      if (!x.to) { free++; continue; }
      if (x.to === x.club) { stay++; continue; }
      other++;
      const atA = sn[a0]?.[x.key] ?? '';
      if (atA.includes('~L')) loanRet++;
      // første billede, hvor klubben ikke længere er startklubben
      let first = ''; for (const i of isos) if (i > a0 && sn[i][x.key] !== undefined && sn[i][x.key].split('~L')[0] !== x.club) { first = i; break; }
      if (first && first <= x.exp) before++; else after++;
    }
    out(`| ${seasonOf(a0) === sk ? sk : sk} | ${label} | ${other + free + gone + stay} | ${other} | ${loanRet} | ${before} | ${after} | ${free} | ${gone} | ${stay} |`);
  };
  row('o', 'oraklet', expAll[0], snapData[0].o);
  SEEDS.forEach((s, i) => row('u', `vores frø ${s}`, expAll[i], snapData[i].u));
});
void pct;

import { writeFileSync } from 'node:fs';
if (process.env.OUTFILE) writeFileSync(process.env.OUTFILE, OUT.join('\n') + '\n');
