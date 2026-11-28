// K7 managerskifter: ledige stabspersoner med ikke-spillerpost i vores spil ved spilstart (som scripts/k7-unemp-oracle.ts for oraklet).
//   WORLD=<world-dbs2.json> [NAMES=Paul Bracewell,Bryan Robson] npx tsx scripts/k7-unemp-ours.ts
import { readFileSync } from 'node:fs';

const { createGame } = await import('../src/game/newgame');
const { gs } = await import('../src/game/state');
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8'));
const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
const user = w.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0];
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
const g = gs();
const names = new Set((process.env.NAMES ?? '').split(',').filter(Boolean));
const all = Object.values(g.staff);
let n = 0; const rows: string[] = [];
for (const s of all) {
  const nm = `${s.first} ${s.last}`.trim();
  if (names.has(nm)) console.log('NAVN', s.id, nm, 'klub', g.clubs[s.club]?.name ?? '-', 'rolle', s.role, 'cmJob', s.cmJob, 'db', s.cmDbJob, 'mem', s.cmMem, 'extra', s.cmExtra, 'ca', s.ca, 'rep', s.rep, 'np', !!s.cmNp);
  if (!s.club && !s.cmExtra && (s.cmNp || s.ca !== undefined)) { n++; rows.push(`${nm} rolle ${s.role} ca ${s.ca} rep ${s.rep} nat ${g.nations[s.nation]?.name}`); }
}
console.log(g.date, 'staff', all.length, 'ledige (ikke cmExtra) med ikke-spillerpost', n);
if (process.env.LIST) console.log(rows.slice(0, 80).join('\n'));
{
  const out = all.filter((s) => s.cmNp && !s.cmExtra && s.cmMem === false);
  const mgrs = out.filter((s) => s.club && g.clubs[s.club]?.manager === s.id);
  const byNat = new Map<string, number>();
  for (const s of mgrs) { const k = g.nations[g.clubs[s.club].nation]?.name ?? '?'; byNat.set(k, (byNat.get(k) ?? 0) + 1); }
  console.log('cmStaffMem', g.cmStaffMem, 'uden for hukommelsen med ikke-spillerpost', out.length, 'ledige', out.filter((s) => !s.club).length, 'klubmanagere', mgrs.length, [...byNat].sort((a, b) => b[1] - a[1]).slice(0, 12));
  const un = out.filter((s) => !s.club);
  console.log('ledige uden for hukommelsen, England:', un.filter((s) => g.nations[s.nation]?.name === 'England').map((s) => `${s.first} ${s.last}`).slice(0, 40).join(', '));
}
