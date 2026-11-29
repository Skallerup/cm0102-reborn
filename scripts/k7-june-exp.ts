// K7k top-2 (30/11): hvor sidder juni-køb-overskuddet? Læser k7-seasons-dumpene (BUYS + EXP) og deler sæsonens skifter fra udløbsklubben for spillere,
// hvis kontrakt udløber i sæsonen, op efter art (sum > 0 / forkontrakt art 4 / fritstillet) og sum-skiftets dato mod udløbsdatoen (før / på dagen / efter),
// samt juni-købene (sum > 0, England, uden 1/6) i udløbere / andre. Samme filter på begge sider (oraklets TRANSFER_MANAGER-liste, vores p.moves).
//   DIR=/private/tmp/k7j SI=2 A=2003-06-29 B=2004-06-27 npx tsx scripts/k7-june-exp.ts
import { readFileSync } from 'node:fs';

const DIR = process.env.DIR ?? '/private/tmp/k7j';
const SI = +(process.env.SI ?? 2), A = process.env.A ?? '2003-06-29', B = process.env.B ?? '2004-06-27';
const MON = process.env.MON ?? B.slice(0, 7);
interface T { date: string; from: string; to: string; fee: number; loan: boolean; free: boolean; eng: boolean; bosman?: boolean; staff?: boolean; age?: number; pkey?: string }
interface X { key: string; age: number; exp: string; club: string }
const load = (f: string) => JSON.parse(readFileSync(`${DIR}/${f}`, 'utf8'));
for (const s of [1, 2, 3]) {
  const b = load(`buys-s${s}.json`) as { o: T[]; u: T[] };
  const e = load(`exp-s${s}.json`) as { si: number; side: 'o' | 'u'; rows: X[] }[];
  for (const side of s === 1 ? (['o', 'u'] as const) : (['u'] as const)) {
    const ex = new Map((e.find((x) => x.si === SI && x.side === side)?.rows ?? []).map((r) => [r.key, r]));
    const ts = b[side].filter((t) => !t.staff && !t.loan && t.date > A && t.date <= B && t.pkey && ex.get(t.pkey)?.club === t.from);
    const art = { fee: 0, bosman: 0, release: 0 }, u24 = { fee: 0, bosman: 0, release: 0 }, when = { before: 0, onExp: 0, after: 0 };
    for (const t of ts) {
      const x = ex.get(t.pkey!)!, k = t.bosman ? 'bosman' : !t.to ? 'release' : t.fee > 0 ? 'fee' : null;
      if (!k) continue;
      art[k]++; if (x.age < 24) u24[k]++;
      if (k === 'fee') when[t.date < x.exp ? 'before' : t.date === x.exp ? 'onExp' : 'after']++;
    }
    const jun = b[side].filter((t) => !t.staff && t.eng && !t.loan && !t.free && t.fee > 0 && t.date.startsWith(MON) && t.date.slice(8) !== '01');
    const junExp = jun.filter((t) => t.pkey && ex.has(t.pkey)).length;
    console.log(`${side === 'o' ? 'oraklet' : `vores frø ${s}`}: udløbere ${ex.size}, art ${JSON.stringify(art)}, u24 ${JSON.stringify(u24)}, sum-skifte mod udløb ${JSON.stringify(when)}; juni (uden 1/6) ${jun.length} = udløbere ${junExp} + andre ${jun.length - junExp}`);
  }
}
