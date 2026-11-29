// K7: oraklets knocks pr. kamptype (fuld/hurtig) 1/8–31/10 (dag 213–303) fra RECOMP_FIT_TRACE (oracle/runs/fit1.txt, frø 1, 3.9.60).
// "fk <id> …" = 0x62be00 (en knock), "fm …" = 0x62c080 (efter kampen; result +0x4c = 1 for hurtigkamp, spillerne side,k,id,…,+0x36,+0x1f,alder).
// MÅLEFEJL rettet 30/11: oraklet spiller ALLE dagens kampe, før 0x62c080 kører for dem, så en dags fk-linjer står samlet før dagens fm-linjer.
// Den gamle optælling (fk → næste fm) gav dermed hele dagens knocks til dagens FØRSTE kamp (5,61/0,49). Her tildeles hver knock den kamp i
// blokken, hvor spilleren faktisk spillede (k < 11 eller +0x36 < 10000). Spillede han både en fuld og en hurtig kamp samme dag, gives knocken
// til den fulde (knock-raten pr. spiller er ~50× højere dér); grænserne vises også.
// Brug: npx tsx scripts/k7-knocks-oracle.ts [fit1.txt]
import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';
import { homedir } from 'node:os';

const file = process.argv[2] ?? `${homedir()}/cm0102-engine/oracle/runs/fit1.txt`;
type FM = { day: number; q: 0 | 1; played: Set<number> };
const n = [0, 0], k = [0, 0];
let amb = 0, none = 0, ambQ = 0;
let fks: number[] = [], fms: FM[] = [];
const inWin = (d: number) => d >= 213 && d <= 303;
const flush = () => {
  for (const f of fms) if (inWin(f.day)) n[f.q]++;
  for (const id of fks) {
    const hit = fms.filter((f) => f.played.has(id));
    if (!hit.length) { none++; continue; }
    const full = hit.find((f) => f.q === 0), quick = hit.find((f) => f.q === 1);
    const f = full ?? quick!;
    if (!inWin(f.day)) continue;
    if (full && quick) { amb++; if (inWin(quick.day)) ambQ++; }
    k[f.q]++;
  }
  fks = []; fms = [];
};
for await (const line of createInterface({ input: createReadStream(file) })) {
  if (line.startsWith('fk ')) { if (fms.length) flush(); fks.push(Number(line.split(' ')[1])); }
  else if (line.startsWith('fm ')) {
    const [h, body] = line.split('|'); const hp = h.trim().split(/\s+/);
    const played = new Set<number>();
    for (const x of body.trim().split(/\s+/)) { const f = x.split(',').map(Number); if (f[1] < 11 || f[6] < 10000) played.add(f[2]); }
    fms.push({ day: Number(hp[6].split(':')[0]), q: Number(hp[4]) === 1 ? 1 : 0, played });
  }
}
flush();
const r = (a: number, b: number) => (a / Math.max(1, b)).toFixed(2);
console.log(`oraklet 1/8–31/10: fuld ${k[0]}/${n[0]} = ${r(k[0], n[0])}, hurtig ${k[1]}/${n[1]} = ${r(k[1], n[1])}`);
console.log(`  heraf ${amb} knocks til spillere i både en fuld og en hurtig kamp samme dag (fuld uden dem: ${r(k[0] - amb, n[0])}; hurtig med dem: ${r(k[1] + ambQ, n[1])}); uden kamp: ${none}`);
