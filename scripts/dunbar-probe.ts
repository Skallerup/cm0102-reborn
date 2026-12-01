// Probe (ejerens fejl 1/12): forlængelse for spillere i en lille klub – kravet og svaret på forskellige tilbud
//   npx tsx scripts/dunbar-probe.ts [klub] [dato]
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { cmGbp } from '../src/game/cmMoney';
import { humanRenewDemand, renewalExpiry, renewContract } from '../src/game/transfers';
import { cmTalkDemand } from '../src/game/cmContractGame';
import { cmContractAnswer } from '../src/game/cmContractGame';
import { offerTerms } from '../src/game/cmTransferTalks';
import { cmBonusStart, cmOfferStart } from '../src/game/cmBonusTab';
const w = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
const den = w.nations.findIndex((x) => x.name === 'Denmark');
const cid = w.clubs.find((c) => c[1] === (process.argv[2] ?? 'FC Nordjylland'))![0] as number;
createGame(w, { managerName: 'Test Smoke', managerNation: den, clubId: cid, activeNations: [den], lang: 'da', masking: true, seed: 1, mode: 'authentic' });
const g = gs();
if (process.argv[3]) g.date = process.argv[3];
const club = g.clubs[cid]; club.wageBudget = 1e9;
const k = cmGbp(g, cid);
const r50 = (v: number) => Math.max(0, Math.round(v / 50) * 50);
for (const p of squad(cid).filter((x) => !process.argv[4] || x.last === process.argv[4])) {
  const d = humanRenewDemand(p, club);
  const ans = (wage: number, so: number) => {
    const t = { ...offerTerms(g, wage, d.years, { ...cmBonusStart(g, cid, d.bonusGbp), ...(so ? { signOn: so } : {}) }, cid), expires: renewalExpiry(p.contract?.expires, d.years, g.date) };
    const a = cmContractAnswer(g, p, cid, t, p.squadStatus)!; return `${a.accept ? 'JA' : 'nej'}(${a.score.toFixed(3)},x${a.x.toFixed(2)})`;
  };
  const raw = cmTalkDemand(g, p, cid, p.squadStatus)!;
  const real = (withCl: boolean) => { const snap = JSON.stringify(p.contract), mor = p.morale;
    const cl = withCl ? cmOfferStart(g, cid, d) : { ...cmBonusStart(g, cid, d.bonusGbp), ...(d.signOn ? { signOn: d.signOn } : {}) };
    const r = renewContract(p.id, d.wage, d.years, cl); p.contract = JSON.parse(snap); p.morale = mor; return r; };
  console.log('   klausuler', JSON.stringify(raw.clauses), raw.clauseFee, '| renewContract uden/med klausul', real(false), real(true));
  console.log(`${p.first} ${p.last}`.padEnd(24), 'krav £', Math.round(d.wage * k), 'eur', d.wage, 'år', d.years, 'so', d.signOn, 'bon', JSON.stringify(d.bonusGbp),
    '| præcis', ans(d.wage, d.signOn), '| UI r50', ans(r50(d.wage), Math.round(d.signOn / 500) * 500), '| -2%', ans(d.wage * 0.98, d.signOn));
}
