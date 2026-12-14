import { Fragment, type ReactNode } from 'react';
import { compName, dateFmt, genitive, getLang, has, money, moneyCm, moneyWage, natName, t } from '../../i18n';
import { useNav, type Route } from '../core';
import { ClubLink, PlayerLink } from '../components';
import type { NewsItem } from '../../game/types';
import { hasMatchView } from '../../game/miniReport';
import { matchTargetRoute, newsMatchTarget } from '../../game/newsMatch';
import { cmOfferState, offerAnswerKey } from '../../game/offerFee';
import { gs, onGameSwitch } from '../../game/state';
import { cmScoutReportBody, positionWord } from '../cmScoutNews';
import { cmBddBody, cmBddHeadParams, cmPlayerDesc, cmSaleBody, cmDayMonth, cmFullDate, cmMediaStoryBody } from '../cmMediaNews';
import { cmScoutAsgParams } from '../cmScoutAsgNews';
import { cmBanAnswerBody, cmBanBody, cmBanParams, cmLongDate } from '../cmBanText';
import { requestBodyKind, requestReasons } from '../../game/cmTransferList';
import { boardCmText } from '../../game/cmBoardText';
import { appointBody } from '../../game/cmBoardGame';
import type { GameState } from '../../game/types';
import { isRetro } from '../theme';
import { ClassicHead, clubRoute, cxLongDate, nationRoute } from '../classic';
import { cmRumBody, cmRumTitle } from '../cmRumText';
import { cmCompShort, cmFixtureName, cmFixtureNameInText, cmRoundText } from '../../game/cmRoundName';

/** spillerens grunde (cmTransferTalks.ts cmWhy, "k:argument|k") som tekst: "… og …" (0x8e4ae0) */
export function cmWhyText(why: string): string {
  return why.split('|').map((w) => {
    const i = w.indexOf(':'), k = i < 0 ? w : w.slice(0, i), a = i < 0 ? '' : w.slice(i + 1);
    return t(`cm.why.${k}`, { club: a, nation: a, comp: compName(a) ?? a, continent: k === 'continent' ? t(`cm.why.cont.${a}`) : a });
  }).join(` ${t('cm.why.and')} `);
}

/** action: kun klassisk tema – fx en Action-menu i titelbjælkens højre hjørne */
export function Head({ title, children, action, menu, club }: { title: ReactNode; children?: ReactNode; action?: ReactNode; menu?: boolean; club?: number }) {
  const { back, canBack } = useNav();
  // klassisk tema: titelbjælke + hub-faner (Tilbage ligger i den brede bundbjælke)
  if (isRetro()) return <ClassicHead title={title} action={action} menu={menu} club={club}>{children}</ClassicHead>;
  return (
    <div className="screen-head">
      {canBack && <button className="back small" onClick={back}>‹ {t('common.back')}</button>}
      <h2>{title}</h2>
      <div className="grow" />
      {children}
    </div>
  );
}

/** 0x8d5420: grundene i "They <reasons>." – 0x200 indispensible, ellers 0x400 valuable; 0x100 recently purchased; 0x800 rival, ellers 0x1000
 *  same division ({comp}); 0x2000 future (kun uden 0x200/0x400); højst to ("A and B"). Grund 10 (& 0xa i den lave byte) har ingen. */
export function cmRejWhy(why: number, comp: string): string {
  const r: string[] = [];
  if (why & 0xa) return '';
  if (why & 0x200) r.push(t('transfer.rejWhy.200'));
  else if (why & 0x400) r.push(t('transfer.rejWhy.400'));
  if (r.length < 2 && why & 0x100) r.push(t('transfer.rejWhy.100'));
  if (r.length < 2 && why & 0x800) r.push(t('transfer.rejWhy.800'));
  else if (r.length < 2 && why & 0x1000) r.push(t('transfer.rejWhy.1000', { comp }));
  if (r.length < 2 && why & 0x2000 && !(why & 0x600)) r.push(t('transfer.rejWhy.2000'));
  return r.length === 2 ? t('transfer.rejWhy.and', { a: r[0], b: r[1] }) : r[0] ?? '';
}

export function newsParams(n: NewsItem): Record<string, string | number> {
  const p: Record<string, string | number> = { ...n.params };
  // 0x8d3520 læser buddet levende ved visningen: bud på menneskets spiller viser buddets AKTUELLE beløb (et forhøjet bud efter menneskets modbud
  // ændrer samme bud – før stod det første beløb i den gamle nyhed)
  if ((n.key === 'transfer.incomingBid' || n.key === 'transfer.aiFinalOffer' || n.key === 'transfer.aiRaised') && n.link?.kind === 'offer') {
    const o = gs().offers.find((x) => x.id === Number(n.link!.id));
    if (o && o.seller === gs().userClub && !o.loan) p.fee = o.fee;
  }
  // bestyrelsens nyheder (cmBoardText.ts) og ansættelsen: teksten bygges igen på det valgte sprog (ældre nyheder uden `bd`/`full` beholder den gemte)
  if (n.key === 'board.cm' && typeof p.bd === 'string') { try { const r = boardCmText(JSON.parse(p.bd)); p.title = r.title; p.body = r.body; } catch { /* den gemte tekst bruges */ } }
  // reservekampenes nyhed (0x7e6f70, exe 31862-31870): klubnavnene står som "X Reserves" i pladserne
  if (n.key.startsWith('res.')) { p.teamR = t('res.club', { club: String(p.team ?? '') }); p.oppR = t('res.club', { club: String(p.opp ?? '') }); }
  // CM 01/02's pressehistorie 0xbd0 (cmStoriesGame.ts): overskriften 0x7325c0 – spillerens genitiv og klubbens navn
  if (n.key.startsWith('cmbh.')) Object.assign(p, cmBddHeadParams(gs(), n));
  if (n.key.startsWith('cmmh.')) { p.playerS = possessiveName(String(p.player ?? '')); const c = gs().clubs[Number(n.params?.club)]; p.clubName = c?.short || c?.name || ''; }
  if (n.key === 'news.cmAppoint' && typeof p.full === 'string') p.body = appointBody(p.full, String(p.manager), String(p.prev ?? ''));
  // CM 01/02's rygte 0xfbc (cmRumours.ts): overskriften 0x756e51
  if (n.key === 'cm.rum') p.title = cmRumTitle(n);
  // kampprogrammet 0x77bc80 type 0xd: "Vejle will start with games against B 1909 (home), … on Sunday 5th August 2001, … respectively."
  if (n.key === 'comp.fixturesOut' && typeof p.o1 === 'number') {
    const g = gs();
    for (const i of [1, 2, 3]) {
      const o = Number(p[`o${i}`]);
      p[`g${i}`] = t(p[`h${i}`] ? 'comp.fixturesOut.home' : 'comp.fixturesOut.away', { club: g.clubs[o]?.short ?? '' });
      p[`d${i}`] = cxLongDate(String(p[`fd${i}`]));
    }
  }
  // budet på menneskets stab (0x8d3520, 0xa91afc): "… a job as {job}" – jobnavnet uden artikel
  if (n.key === 'cm.stBid' && typeof p.job === 'number') p.job = t(`cm.stm.j.${p.job}`);
  // kontrakttilbuddet til menneskets spiller (0x8d3520) og aftalen (0xfb3, 0xa9bbec): originalens datoform "10th November 1998"
  if ((n.key === 'transfer.cm7' || n.key === 'transfer.cmAgreed' || n.key === 'transfer.cmLoanSeen' || n.key === 'transfer.cmLoanOffer' || n.key === 'cmTrial.accepts') && typeof p.date === 'string') p.date = cmLongDate(p.date);
  // budnyheden til de andre (0x8d3520): byttespillerne 1 → navnet, 2 "A and B", 3 "A, B and C", flere "<n> players" (0xa91c40/0xa91bc0/0xa91ba0);
  // landsholdet (plads 0x11, staff +0x24) med navnet
  if (n.key === 'transfer.cmBidSeen' || n.key === 'transfer.cmCounterPx') {
    const sw = typeof p.swn === 'string' && p.swn ? p.swn.split('|') : [];
    p.list = sw.length === 1 ? sw[0] : sw.length === 2 ? t('transfer.cmBidSeen.l2', { a: sw[0], b: sw[1] })
      : sw.length === 3 ? t('transfer.cmBidSeen.l3', { a: sw[0], b: sw[1], c: sw[2] }) : t('transfer.cmBidSeen.ln', { n: sw.length });
    if (typeof p.nation === 'string') p.nation = natName(p.nation);
  }
  // PLAYER_REGEN (cmRetire.ts): stabsjobbet i brødteksten – 0x53ac40 ("Coach") eller 0x53ad00 ("coach", jl)
  if (n.key.startsWith('cmret.') && typeof p.job === 'number') p.job = t(`cmret.${p.jl ? 'jl' : 'j'}.${p.job}`);
  if (n.key.startsWith('cm.stm.') && typeof p.job === 'number') { const jn = t(`cm.stm.j.${p.job}`); p.job = getLang() === 'en' ? `${/^[aeiou]/i.test(jn) ? 'an' : 'a'} ${jn}` : jn; }
  if (typeof p.injury === 'string') { p.injury = t(`injury.${p.injury}`); p.injuryLc = String(p.injury).toLowerCase(); }
  // originalens skadenyhed: periodens ord ("about three weeks") og skaden med lille forbogstav i brødteksten
  if (typeof p.range === 'string' && p.range.startsWith('injury.r.')) p.range = t(p.range, { n: p.rn as number | undefined });
  if (n.key.startsWith('injury.o.')) p.injury = p.injuryLc;
  if (typeof p.comp === 'string') p.comp = compName(p.comp) ?? p.comp;
  // spillerens grunde til at afvise et skifte (cmWhy): "k:argument|k" → "han vil ikke … og …"
  if (typeof p.why === 'string' && p.why) p.reasons = cmWhyText(p.why);
  // månedens priser (CM 01/02: "<spiller> wins February award"): måneden før nyhedens dato
  if (n.key.startsWith('award.month') && p.month === undefined) {
    const d = new Date(`${n.date.slice(0, 7)}-15T00:00:00Z`); d.setUTCMonth(d.getUTCMonth() - 1);
    try { p.month = d.toLocaleDateString(t('cl.locale'), { month: 'long', timeZone: 'UTC' }); } catch { p.month = d.toISOString().slice(5, 7); }
  }
  if (typeof p.tour === 'string') p.tour = t(`intl.name.${p.tour}`);
  // CM 01/02's priser (cmAwards.ts): månedens navn, positionsordet og antallet som ord
  if (n.key.startsWith('cmaw.')) {
    if (typeof p.mon === 'number') { try { p.month = new Date(Date.UTC(2001, p.mon - 1, 15)).toLocaleDateString(t('cl.locale'), { month: 'long', timeZone: 'UTC' }); } catch { p.month = String(p.mon); } }
    if (typeof p.pos === 'string') p.posw = t(`cmaw.pos.${p.pos}`);
    // månedsprisens 0x767580: positionsordet 0x5461b0 (plads 0xc), beskrivelsen 0x5465a0 ovenpå (plads 0xd F), 'player-boss' 0xa5b0f8 (plads 0xe)
    if (typeof p.pm === 'number') {
      const d = typeof p.F === 'number' ? cmPlayerDesc(Number(p.s0) | 0, p.pm, p.F, Number(p.a18) | 0, Number(p.b22) | 0) : '';
      p.posw = p.boss ? t('cmaw.boss') : d ? t(`cmbw.${d}`) : positionWord(p.pm);
    }
    // årsprisens 0xad627c/0xad5c4c: "{upper}<position>{}" – ordet med stort begyndelsesbogstav
    if (typeof p.posw === 'string') p.Posw = p.posw.charAt(0).toUpperCase() + p.posw.slice(1);
    if (typeof p.num === 'number') p.numw = has(`num.${p.num}`) ? t(`num.${p.num}`) : String(p.num);
  }
  // CM 01/02's karantæner (cmDiscipline.ts): længden i overskriften (0x7e5780), "Keane's" og forbundets nationalitetsord
  if (n.key.startsWith('cmban.')) cmBanParams(n, p);
  // egen stabs kontrakt (cmStaff.ts cmRenewNews / cmOwnStaffContractsDaily – 0x4d4fb0/0x4daa00): genitiven, beløbet og grundene
  if (n.key.startsWith('cm.staffRenew') || n.key.startsWith('cm.rnh.') || n.key === 'cm.staffExpires' || n.key.startsWith('cmfc.') || n.key.startsWith('cmlate.') || n.key.startsWith('cmlfit.')) {
    for (const k of ['club', 'clubFull', 'name', 'last', 'player'] as const) if (typeof p[k] === 'string') p[`${k}S`] = possessiveName(String(p[k]));
    if (typeof p.worth === 'number') p.worth = money(p.worth);
    const r = [p.r1, p.r2].filter((x) => typeof x === 'string' && x).map((x) => t(`cm.rn.r.${x}`, p));
    p.reasons = r.length > 1 ? t('cm.rn.r.and', { a: r[0], b: r[1] }) : r[0] ?? '';
  }
  // 0xa964d8: "{}<Selling Club>{s} <Player> has rejected …" – genitiven regnes ved visningen (ældre nyheder gemte et ensomt "s" uden klub)
  if (n.key.startsWith('cm.staffRejects')) {
    const fn = String(p.from ?? '').trim();
    p.fromEn = fn ? (/s$/i.test(fn) ? `${fn}'` : `${fn}'s`) : '';
    p.fromDa = fn ? (/[sxz]$/i.test(fn) ? `${fn}'` : `${fn}s`) : '';
  }
  // klubøkonomiens begivenheder: beløbene (€) i den viste valuta, antallet af pladser
  if (n.key.startsWith('cmfe.')) {
    if (typeof p.amt === 'number') p.amt = money(p.amt);
    if (typeof p.funds === 'number') p.funds = money(p.funds);
    if (typeof p.n === 'number') p.n = p.n.toLocaleString(t('cl.locale'));
  }
  // Discipline Player: grunden med små bogstaver som originalens 0x5a73a0(…, 1)
  if (n.key.startsWith('cmfine.') && typeof p.why === 'number') p.reason = t(`cmfine.why.${p.why}`);
  if (n.key === 'eur.request' && typeof p.phase === 'string') p.phase = t(`eur.phase.${p.phase}`);
  if (n.key === 'eur.cmReq') { p.title = t(`eur.cm.t${Number(p.stage)}`, { club: String(p.club ?? '') }); p.body = euroCmBody(p); }
  // "Four players from Man Utd …" (uden navneliste)
  if ((n.key === 'intl.selN' || n.key === 'intl.tourSel') && !n.params?.names && typeof p.n === 'number' && has(`num.${p.n}`)) p.n = t(`num.${p.n}`);
  // andre klubbers handler (CM 01/02): "The fee may be increased to £6,750,000 depending on appearances." og "… from Tottenham"
  if (n.key.startsWith('transfer.o')) {
    p.more = typeof p.fee2 === 'number' ? `\n\n${t('transfer.o.more', { fee2: moneyCm(p.fee2, 6) })}` : ''; // 0x8dc370: flag 6
    p.fromFree = p.from ? ` ${t('transfer.o.fromClub', { from: String(p.from) })}` : '';
  }
  // navnelister ("A & B & C") som i originalen: "A, B and C"
  if (typeof p.names === 'string' && p.names.includes(' & ')) { const x = p.names.split(' & '); p.names = `${x.slice(0, -1).join(', ')} ${t('common.and')} ${x.at(-1)}`; }
  // placering som ordenstal ("1st", "1.")
  if (typeof p.place === 'number') { const n = p.place; p.place = t('cl.locale').startsWith('en') ? `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}` : `${n}.`; }
  // ældre nyheder uden efternavn (fx "Irwin resumes full training"): det sidste ord i navnet
  if (p.last === undefined && typeof p.player === 'string') p.last = p.player.split(' ').at(-1) ?? p.player;
  // brødtekster (CM 01/02-stil): varighed og resultat som ord
  if (typeof p.days === 'number') p.dur = p.days <= 10 ? t('news.dur.days', { n: p.days }) : t('news.dur.weeks', { n: Math.max(2, Math.round(p.days / 7)) });
  if (typeof p.res === 'string') p.resWord = t(`news.res.${p.res}`);
  if (typeof p.ha === 'string') p.haWord = t(p.ha === 'h' ? 'news.ha.h' : 'news.ha.a');
  if (typeof p.lane === 'string') p.lane = t(`lane.${p.lane}`);
  if (p.kind === 'transfer' || p.kind === 'wage') p.kind = t(`board.kind.${p.kind}`);
  if (p.kind === 'stadium' || p.kind === 'training' || p.kind === 'youth') p.kind = t(`proj.kind.${p.kind}`);
  if (typeof p.done === 'string') p.done = dateFmt(p.done);
  if (typeof p.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(p.date)) p.date = dateFmt(p.date);
  if (typeof p.cost === 'number') p.cost = money(p.cost);
  if (n.key === 'onb.briefing') { p.weak = t(`onb.need.${p.weak}`).toLowerCase(); p.style = t(`onb.style.${p.style}`).toLowerCase(); }
  if (n.key.startsWith('camp.') && typeof p.dest === 'string') p.dest = t(`camp.dest.${p.dest}`);
  if (n.key === 'camp.report' && typeof p.mood === 'string') p.mood = t(`camp.mood.${p.mood}`);
  if ((n.key === 'staff.hired' || n.key === 'recb.news.legendStaff' || n.key === 'recb.news.roleStaff') && typeof p.role === 'string' && ['assistant', 'coach', 'physio', 'scout'].includes(p.role)) p.role = t(`role.staff.${p.role}`);
  if (typeof p.id === 'string' && n.key.startsWith('challenge.')) p.id = t(`challenge.${p.id}.title`);
  if (typeof p.round === 'string' && n.key.startsWith('comp.')) p.round = t(`stage.${p.round}`).toLowerCase();
  if (typeof p.targetKey === 'string') p.target = t(p.targetKey);
  // CM 01/02 0x8d5420: sælgerens afvisning – grundene af bittene (højst 2)
  if (n.key === 'transfer.cmBidRej' && typeof p.why === 'number') p.reasons = cmRejWhy(p.why, String(p.comp ?? ''));
  // 0x8ddc70: "<Player>{s} transfer" – genitiven efter spillerens navn
  if (n.key === 'transfer.cmDelay') p.playerS = possessiveName(String(p.player ?? ''));
  if (n.key.startsWith('staffrep.')) { p.playerS = possessiveName(String(p.player ?? '')); for (const k of ['now', 'future']) if (typeof p[k] === 'string' && p[k]) p[k] = t(String(p[k])); }
  if (n.key.startsWith('intl.')) { if (typeof p.nation === 'string') p.nation = natName(p.nation); if (typeof p.runnerUp === 'string') p.runnerUp = natName(p.runnerUp); if (typeof p.opp === 'string' && p.opp) p.opp = natName(p.opp); }
  // "Ryan Giggs and Matthew Williams" (navnene gemmes med & imellem)
  if (typeof p.names === 'string' && p.names.includes(' & ')) { const ns = p.names.split(' & '); p.names = `${ns.slice(0, -1).join(', ')} ${t('common.and')} ${ns.at(-1)}`; }
  // scoutrapporten (CM 01/02): hvor han blev set, dommen og bemærkningerne sættes sammen af nøglerne
  // CM 01/02's spejderrapport 0x138e (cmScout.ts): brødteksten 0x7f9d10
  if (n.key.startsWith('cmsr.')) p.body = cmScoutReportBody(gs(), n);
  // CM 01/02's spejderopgaver 0x1389/0x138a/0x138b (cmScoutAsg.ts): navnene og brødteksten
  if (n.key.startsWith('cmsn.')) cmScoutAsgParams(gs(), n, p);
  if (n.key === 'scout.report') {
    p.where = p.ctx === 'weeks' ? t('scout.ctx.weeks', { age: p.age, pos: t(`role.${p.pos}`).toLowerCase() }) : t(`scout.ctx.${p.ctx}`, { club: p.club, score: p.score, opp: p.opp });
    p.verdict = t(`scout.v.${p.verdict}`, { club: p.myClub });
    p.extras = [p.strength ? t('scout.x.strength', { what: t(`scout.str.${p.strength}`) }) : '', p.skill ? t('scout.x.skill', { what: t(`scout.skill.${p.skill}`) }) : '',
      p.weakness ? t('scout.x.weakness', { what: t(`scout.weak.${p.weakness}`) }) : '', p.permit ? t('scout.x.permit') : ''].filter(Boolean).join(' ');
  }
  // landsholdenes nyheder som originalen (cmIntlSquad.ts: 0x76e3b0, 0x76f370, 0x770d20)
  if (n.key.startsWith('cmint.')) cmIntParams(n, p);
  // originalens kalender (cmCalendar.ts): tv-flytningen og den flyttede kamp (0x77bc80 type 3/1)
  if (n.key.startsWith('cmcal.')) cmCalParams(n, p);
  // afgjort pokalopgør (cmCupNews.ts, type 0x10): overskriften 0x4b4420 med kampens korte navn (0x4bfa30 form 2), brødteksten 0x4b0b80 med det
  // lange (form 1), næste rundes navn (0x4b4850), turneringen og stadionet
  if (n.key.startsWith('cmcup.') || n.key.startsWith('cmlg.')) {
    const q = n.params ?? {};
    const fc = String(q.fc ?? ''), fs = Number(q.fs ?? 0), fr = Number(q.fr ?? 0);
    p.fixS = cmFixtureName(fc, fs, fr, 2, compName);
    p.fix = cmFixtureName(fc, fs, fr, 1, compName);
    p.round = cmRoundText(Number(q.nr ?? 0));
    p.comp = compName(fc);
    // gruppens status (cmEurope.ts cmEuroGroupsDaily, 0x4b4590): overskriften med det korte navn (+0x38), brødteksten etapen (0x4b4850) og det lange (+4)
    p.compS = compName(cmCompShort(fc));
    p.grp = cmRoundText(fs);
    // lodtrækningen (cmCupNews.ts cmCupDrawNews, 0x77e6f4): brødteksten med kampens korte navn (form 2, "friendly"/"reserve") og datoen 0x54ba20
    if (n.key === 'cmcup.draw') { p.fixB = cmFixtureNameInText(String(p.fixS)); if (typeof q.d1 === 'string') p.date = cmFullDate(q.d1); }
  }
  // forbundets disciplinbøde (cmBoardGame.ts, 0x58a660: beløbet 0x43f460(6, 6))
  if (n.key === 'cmfa.fine' && typeof p.amt === 'number') p.amt = moneyCm(p.amt, 6);
  // pokalpræmien (cmFinance.ts, 0x48e590)
  if (n.key.startsWith('cmprize.')) {
    if (typeof p.amt === 'number') p.amt = moneyCm(p.amt, 6); // 0x48e590: flag 6
    const fc = String(n.params?.fc ?? '');
    p.comp = fc;
    p.round = cmFixtureName(fc, 0, Number(n.params?.fr ?? 0), 1, compName);
  }
  return p;
}

function cmCalParams(n: NewsItem, p: Record<string, string | number>): void {
  const q = n.params ?? {};
  // kampens navn 0x4bfa30(turneringen, +0x32, +0x30, 2): det korte turneringsnavn + etape/runde; "Friendly"/"Reserve" med lille forbogstav
  p.fix = cmFixtureNameInText(cmFixtureName(String(q.fc ?? ''), Number(q.fs ?? 0), Number(q.fr ?? 0), 2, compName));
  if (typeof q.d1 === 'string') p.date = cmDayMonth(q.d1);
  if (typeof q.d2 === 'string') p.date2 = cmDayMonth(q.d2);
  if (typeof q.c2 === 'string') p.comp2 = compName(cmCompShort(q.c2));
  if (typeof q.tod === 'number') p.tod = t(`cmcal.tod.${q.tod}`);
}

export function newsTitle(n: NewsItem) {
  return t(n.key, newsParams(n));
}

/** Hvilken skabelon brødteksten bruger (nogle nyheder har varianter efter indholdet) */
const SCOUT_EXP: Record<number, string> = { 365: '12m', 182: '6m', 91: '3m', 61: '2m', 30: '1m', 7: '1w' };
/** "A & B & C" → "A, B and C" (navne og lande) */
const andList = (s: string, f: (x: string) => string = (x) => x) => { const x = s.split(' & ').filter(Boolean).map(f); return x.length > 1 ? `${x.slice(0, -1).join(', ')} ${t('common.and')} ${x.at(-1)}` : x[0] ?? ''; };
const numWord = (v: number) => { const w = has(`num.${v}`) ? t(`num.${v}`) : String(v); return w.charAt(0).toUpperCase() + w.slice(1); };
function cmIntParams(n: NewsItem, p: Record<string, string | number>): void {
  for (const k of ['nation', 'opp'] as const) if (typeof p[k] === 'string' && p[k]) p[k] = natName(String(p[k]));
  if (typeof p.opps === 'string') p.opps = andList(p.opps, natName);
  for (const k of ['list', 'others'] as const) if (typeof p[k] === 'string') p[k] = andList(String(p[k]));
  if (typeof n.params?.n === 'number') p.num = numWord(n.params.n);
  if (typeof n.params?.n1 === 'number') p.num1 = numWord(n.params.n1);
  if (typeof p.fix === 'string') p.fix = t(`cmint.fix.${p.fix}`);
  if (n.key.startsWith('cmint.r.') && typeof p.body === 'string') {
    p.main = t(`cmint.r.${p.body}`, p);
    p.more = typeof p.tail === 'string' && p.tail ? t(`cmint.r.${p.tail}`, p) : '';
  }
}

/** originalens genitiv efter et navn: engelsk 's (' efter s), de nordiske sprog og tysk s (' efter s/x/z), ellers navnet selv */
export function possessiveName(x: string): string {
  if (!x.trim()) return ''; // ingen klub/navn: ingen genitiv ("s" alene)
  const l = getLang();
  if (l === 'en') return /s$/i.test(x) ? `${x}'` : `${x}'s`;
  if (l === 'da' || l === 'nb' || l === 'sv' || l === 'de') return /[sxz]$/i.test(x) ? `${x}'` : `${x}s`;
  return x;
}

function bodyKey(n: NewsItem): string {
  if (n.key === 'cm.stay') return `cm.stay.b.${n.params?.body ?? 'plain'}`;
  if (n.key === 'transfer.cmBidRej') return `transfer.cmBidRej.b${n.params?.body ?? ''}`;
  if (n.key === 'transfer.cmDelay') return `transfer.cmDelay.b${n.params?.body ?? ''}`;
  if (n.key === 'transfer.cmCounterPx') return `transfer.cmCounterPx.b.${n.params?.body ?? 'p'}`;
  if ((n.key.startsWith('cmcup.') || n.key.startsWith('cmlg.')) && typeof n.params?.body === 'string') return n.params.body;
  // forholdsfasens nyheder 0xbc7/0xbca (cmRelations.ts falloutNews/settleNews): brødteksten efter plads 9 i params.body
  if (n.key.startsWith('cmrel.') && typeof n.params?.body === 'string') return n.params.body;
  // pokalvinderen (competitions.ts finalBodyParams): comp_util.cpp 0x99f324 – med resultatet, samlet resultat eller blot "championship"
  if (n.key === 'news.cupWin' || n.key === 'news.playoffWin') return n.params?.body === 'win' ? 'news.cupWin.body' : n.params?.body === 'agg' ? 'news.cupWin.bodyAgg' : 'news.cupWin.bodyPlain';
  // uden sælgerklub (tom genitiv): teksten uden "{fromEn}" – også for ældre nyheder
  if (n.key === 'cm.staffRejects' && !String(n.params?.from ?? '').trim()) return 'cm.staffRejectsFree.body';
  // spillernes svar (CONTRACT_MANAGER 0x4d49a0 → 0x4d4fb0): overskriften cm.rnh.*, brødteksten cm.rn.*
  if ((n.key === 'cm.staffRenewOk' || n.key === 'cm.staffRenewNo' || n.key.startsWith('cm.rnh.')) && typeof n.params?.body === 'string') return `cm.rn.${n.params.body}`;
  if (n.key.startsWith('cmsr.')) return 'cmsr.body';
  // uden stadion: exe'ens korte brødtekst (31865-31867)
  if (n.key.startsWith('res.') && !n.params?.venue) return `${n.key}.body0`;
  if (n.key.startsWith('cmsn.')) return 'cmsr.body';
  // landsholdenes nyheder (cmIntlSquad.ts): brødteksten er valgt i spillet
  if (n.key.startsWith('cmint.') && typeof n.params?.body === 'string') return n.key.startsWith('cmint.r.') ? 'cmint.r.body' : `cmint.b.${n.params.body}`;
  // CM 01/02 (0x5982 ff.): "Kim Rømer's contract is due to expire in twelve months time." – efter dagene til udløbet (ældre nyheder uden days: datoen)
  // spillerne (CONTRACT_MANAGER 0x4d6790 → 0x4d6a00): pladsen 7 (Bosman, pv b) eller 8 (spiller, pv t) giver sætningen efter; kode 7 = 0x9aad3c
  if (n.key === 'scout.contractReminder' && n.params?.prot) return 'scout.contractReminder.prot';
  if (n.key === 'scout.contractReminder' && typeof n.params?.days === 'number' && SCOUT_EXP[n.params.days]) return `scout.contractReminder.d${SCOUT_EXP[n.params.days]}${n.params.pv === 'b' || n.params.pv === 't' ? `.${n.params.pv}` : ''}`;
  // CM 01/02's priser (cmAwards.ts): brødteksten er valgt i spillet (0x767580 / 0x930880)
  if (n.key.startsWith('cmaw.mh.') && typeof n.params?.body === 'string') return `cmaw.mb.${n.params.body}`;
  if (n.key.startsWith('cmaw.yh.') && typeof n.params?.body === 'string') return `cmaw.yb.${n.params.body}`;
  // landsholdsudtagelse: navnene (højst tre) eller "Four players from Man Utd", med eller uden modstanderen
  if (n.key === 'intl.sel1' || n.key === 'intl.selN') {
    const many = n.key === 'intl.selN' && !n.params?.names, noOpp = !!n.params?.noOpp;
    return n.key === 'intl.sel1' ? (noOpp ? 'intl.sel1.noOpp' : 'intl.sel1.body') : many ? (noOpp ? 'intl.selN.manyNoOpp' : 'intl.selN.many') : noOpp ? 'intl.selN.noOpp' : 'intl.selN.body';
  }
  // slutrunde: "Michaël Silvestre and Fabien Barthez have been selected in the France squad for the FIFA World Cup."
  // CM 01/02 0xfa4: "However, he is willing to negotiate terms." mens han kan få et nyt tilbud
  // 0x8d84e0: "… has rejected the move to {Club} because he <grunde>." (0x8e4ae0)
  if (n.key === 'transfer.cmRejectsMove' && typeof n.params?.why === 'string' && n.params.why) return 'transfer.cmRejectsMove.because';
  if (n.key === 'transfer.cmRejects') return n.params?.again ? 'transfer.cmRejects.again' : 'transfer.cmRejects.body';
  if (n.key === 'intl.tourSel') return !n.params?.names ? 'intl.tourSel.many' : n.params?.n === 1 ? 'intl.tourSel.body1' : 'intl.tourSel.bodyN';
  // Discipline Player (cmFine.ts): originalens brødtekst er valgt i spillet (0x5a76e0/0x5a7ed0/0x5a8090)
  if (n.key.startsWith('cmfine.') && typeof n.params?.body === 'string') return `cmfine.b.${n.params.body}`;
  // PLAYER_REGEN (cmRetire.ts): originalens brødtekst er valgt i spillet (0x7a9650/0x7aa4c0)
  if (n.key.startsWith('cmret.') && typeof n.params?.body === 'string') return `cmret.b.${n.params.body}`;
  // tv-flytningen (cmCalendar.ts): dagen, tidspunktet eller "chosen" (0x77c5ab/0x77c675); pokalpræmien (cmFinance.ts, 0x48e590)
  // lodtrækningen (0x77e6f4): med/uden stadion, ét eller to ben (a67854/a678cc/a677a8/a677f8)
  if (n.key === 'cmcup.draw') return `cmcup.draw.${n.params?.stad ? 's' : 'n'}${n.params?.legs ? 2 : 1}`;
  // "draw today" (0x77f20c, type 0x27): plads 7 ≠ 0 → a674f4, ellers a67458
  if (n.key === 'cmcup.today') return `cmcup.today.${n.params?.early ? 'a' : 'b'}`;
  if (n.key === 'cmcal.tv' && typeof n.params?.body === 'string') return `cmcal.tvb.${n.params.body}`;
  // 0x77c2ac: 0x5aac70 uden sammenstød (plads 7 = −1, fra 0x5abb10) → a691c8 'due to international call-ups'
  if (n.key === 'cmcal.moved' && n.params?.nt) return 'cmcal.moved.bodyNt';
  // vejrudsættelsen (cmWeather.ts, 0x923dd0): brødteksten efter grundens bit (4 vejret, 8 vandlidende bane, 0x10 lyset)
  if (n.key === 'cmwx.pp' && typeof n.params?.body === 'string') return `cmwx.ppb.${n.params.body}`;
  if (n.key.startsWith('cmprize.') && typeof n.params?.body === 'string') return `cmprize.b.${n.params.body}`;
  // 0x58a797: trin 0 → 0x9c6ee0 ("this season"), ellers 0x9c6dac ("continuing")
  if (n.key === 'cmfa.fine') return `cmfa.fine.b.${n.params?.body === 'cont' ? 'cont' : 'season'}`;
  // klubøkonomiens begivenheder (cmFinEvents.ts): originalens brødtekst er valgt i spillet (0x59f3e0 m.fl.)
  if (n.key.startsWith('cmfe.') && typeof n.params?.body === 'string') return `cmfe.b.${n.params.body}`;
  // venskabskampens tilbud til mennesket (0x77ce44): arrangøren hjemme "have offered …", ellers "have challenged …"
  if (n.key === 'cmfr.proposal') return `cmfr.proposal.${n.params?.body === 'challenged' ? 'challenged' : 'offered'}`;
  // stabsskifter (cmStaffMove.ts, 0x8dc370): én brødtekst til de fire overskrifter
  if (n.key.startsWith('cm.stm.')) return n.params?.from ? 'cm.stm.bodyFrom' : 'cm.stm.body';
  // budet på menneskets stab: kompensationslinjen 0xa8f6ec kun med et beløb (+0x1b ≠ 0)
  if (n.key === 'cm.stBid') return n.params?.fee ? 'cm.stBid.body' : 'cm.stBid.body0';
  // build_bid's kontrakttilbud til menneskets spiller (tilstand 7, 0x8d3520): brødteksten er valgt i spillet; aftalen 0xfb3 med/uden beløb
  if (n.key === 'transfer.cm7') return `transfer.cm7.b.${String(n.params?.body ?? 'plain')}`;
  // budnyheden til de andre mennesker (0x8d3090 → 0x8d3520): brødteksten er valgt i spillet (cmBidNewsOthers)
  if (n.key === 'transfer.cmBidSeen') return `transfer.cmBidSeen.b.${String(n.params?.body ?? 'o')}`;
  // 0x8e2570: lejen annulleret – brødteksten pr. grund (med "{klub}'s" når modtageren ikke styrer spillerens klub)
  // 0x8de980 grund 0xb (cmCancelOffers.ts): overskriften i nøglen, brødteksten efter lejen/kontraktklubben
  // 0x8de980 grund 0x13 (arbejdstilladelsen, transfers.ts): samme overskrifter, brødteksten 0xa9ade8 / 0xa9ad4c
  if (n.key.startsWith('transfer.cmMgrCh.') && n.params?.body === 'permit') return 'transfer.cmPermit.body';
  if (n.key.startsWith('transfer.cmMgrCh.') && n.params?.body === 'permitFree') return 'transfer.cmPermitFree.body';
  if (n.key.startsWith('transfer.cmMgrCh.')) return `transfer.cmMgrCh.b.${String(n.params?.body ?? 'move')}`;
  if (n.key === 'transfer.cmLoanCancelled') return `transfer.cmLoanCancelled.b.${String(n.params?.body ?? 'deadline')}`;
  // 0xfb4 (0x8e1370): sat i bero ved fristen – 0xa9c2e0 med kontraktklubben, ellers 0xa9c218
  if (n.key === 'transfer.cmOnHold') return `transfer.cmOnHold.b.${n.params?.body === 'to' ? 'to' : 'from'}`;
  // 0xfb3 (0x8e08e0): uden kontraktklub (den klubløse) 0xa9be10 "The transfer of X to Y has been agreed."
  if (n.key === 'transfer.cmAgreed') return n.params?.fee ? 'transfer.cmAgreed.bodyFee' : n.params?.free ? 'transfer.cmAgreed.bodyFree' : 'transfer.cmAgreed.body';
  // "<Player> to join {Club}" (0xbbe, 0x4d6ee0): 0x9ab2ec "… has decided to leave {A} and join {B} … when his contract has expired." (ældre
  // nyheder uden den nuværende klub har ingen)
  if (n.key === 'transfer.preContract' && !n.params?.from) return '';
  // 0xfaf (0x8d8af0): "The transfer fee will be adjusted to …" kun, når beløbet steg
  if (n.key === 'transfer.cmSwapOut') return n.params?.adj ? 'transfer.cmSwapOut.bodyFee' : 'transfer.cmSwapOut.body';
  // 0xfbb (0x8e3780): byttespilleren uden arbejdstilladelse – beløbslinjen kun, når beløbet steg; 0xfb9 (0x8e2cd0): byttespillernes varianter
  if (n.key === 'transfer.cmPermitSwap') return n.params?.adj ? 'transfer.cmPermitSwap.bodyFee' : 'transfer.cmPermitSwap.body';
  if (n.key === 'transfer.cmPermitWait' && (n.params?.w === 'all' || n.params?.w === 'for')) return `transfer.cmPermitWait.${n.params.w}`;
  // fælles brødtekster: bestyrelsens forventning (board.exp.*), managerens modsvar (jab.botBack.1-3), spillerens svar på afvisningen (reject.r.*),
  // pressemødet uden overskrift (med referatet, hvis der er et)
  // AI-bøderne (cmLate.ts): 0xbc9/0x138f's brødtekst vælges for sig (params.b)
  if ((n.key.startsWith('cmlate.') || n.key.startsWith('cmlfit.')) && typeof n.params?.b === 'string') return n.params.b;
  if (n.key.startsWith('board.exp.')) return 'board.exp.title.body';
  if (n.key.startsWith('jab.botBack.')) return 'jab.botBack.body';
  if (n.key.startsWith('reject.r.')) return 'reject.r.body';
  if (n.key === 'press.reportPlain') return n.params?.body ? 'press.report.body' : 'press.reportPlain.body';
  return `${n.key}.body`;
}

/** 0x85b190 (nyheden 0x19, European Squad): brødteksten efter fase (param 2), max (4) og de tilmeldte (5); CL [0x9cf6e8] → "first group stage",
 *  ellers "first three rounds" */
function euroCmBody(p: Record<string, string | number>): string {
  const club = String(p.club ?? ''), comp = String(p.comp ?? ''), max = Number(p.n), cnt = Number(p.cnt), d = max - cnt;
  const stage = Number(p.stage);
  if (stage === 1) return t('eur.cm.b1', { club, comp, n: max });
  if (stage === 2) {
    const k = Number(p.cl) ? 'gs' : 'r';
    if (d === 1) return t(`eur.cm.b2.${k}1`, { club, comp });
    return cnt ? t(`eur.cm.b2.${k}N`, { club, comp, n: d }) : t(`eur.cm.b2.${k}`, { club, comp, n: max });
  }
  return t(d === 1 ? 'eur.cm.b3.one' : 'eur.cm.b3.two', { club, comp }); // d = 2 (0xa82f34) nås ikke: 0x85b509 jge/0x85b510 jne
}

/** 0x85b190 efter svaret (param 3): param 6 = de nye tilmeldte */
function euroCmDone(q: NewsItem['params'] | undefined): string {
  if (!q || q.done === undefined) return '';
  const n = Number(q.done), stage = Number(q.stage);
  if (stage === 3) return `\n\n${t('eur.cm.d.final')}`;
  if (n < 0) return '';
  if (stage === 1) return `\n\n${t('eur.cm.d.n', { n })}`;
  if (n === 0) return `\n\n${t('eur.cm.d.none')}`;
  if (n === 1) return `\n\n${t('eur.cm.d.one')}`;
  return `\n\n${t(Number(q.cnt) ? 'eur.cm.d.more' : 'eur.cm.d.n', { n })}`;
}

/** "Board Confidence Update": bestyrelsens udtalelse, som den stod på dagen */
const boardUpdate = (n: NewsItem) => [t(`cl.ba.conf.${n.params.lvl}`, { club: String(n.params.club ?? '') }), t(`cl.ba.fin.${n.params.fin}`), t(`cl.ba.fans.${n.params.fans}`)].join('\n\n');

/** Bud på egen spiller (CM 01/02): når man har svaret, står svaret under nyheden – "Man Utd have rejected the offer." */
function offerAnswer(n: NewsItem): string {
  // Squad Numbers: "The list has been submitted."
  if (n.key === 'sqn.request') return n.params?.done ? `\n\n${t('sqn.submitted')}` : '';
  // European Squad: "25 players were registered."
  if (n.key === 'eur.request') return n.params?.done !== undefined ? `\n\n${t('eur.registered', { n: Number(n.params.done) })}` : '';
  if (n.key === 'eur.cmReq') return euroCmDone(n.params);
  // budnyheden til de andre (0x8d3520 / leje 0x8e19c0): svaret efter buddets levende tilstand +0x2c, med sælgerens navn
  if ((n.key === 'transfer.cmBidSeen' || n.key === 'transfer.cmLoanSeen') && n.params?.oid !== undefined) {
    const st = cmOfferState(gs(), Number(n.params.oid));
    const club = String(n.params.from ?? '');
    const k = n.key === 'transfer.cmLoanSeen'
      ? (st === 2 ? 'transfer.ans.rejected' : st === 1 ? 'transfer.ans.negotiate' : st === 8 || st === 0xf ? 'transfer.ans.accepted' : '')
      : (st === 1 ? 'transfer.ans.negotiate' : st === 5 ? 'transfer.ans.accepted' : st === 2 ? 'transfer.ans.rejected' : st === 0x11 ? 'transfer.ans.delayed' : '');
    return k ? `\n\n${t(k, { club })}` : '';
  }
  if (n.link?.kind !== 'offer') return '';
  const g = gs();
  // CM 01/02 "Offer contract to X" (0x8d7fb0): tilbuddets +0x10 læst levende – 1 "have offered a contract", 4 "have decided to withdraw the transfer bid"
  if (n.key === 'transfer.cmTalks') {
    const o = g.offers.find((x) => x.id === Number(n.link!.id));
    const st = !o ? 0 : (o.cmTalks?.state === 1 || o.cmTalks?.state === 5 || o.cmTalks?.state === 6) && (o.status === 'negotiating' || o.status === 'completed') ? 1 : o.cmTalks?.state === 4 || o.status === 'collapsed' || o.status === 'withdrawn' ? 4 : 0;
    return st === 1 ? `\n\n${t('transfer.cmTalks.offered', { buyer: String(n.params.buyer ?? '') })}` : st === 4 ? `\n\n${t('transfer.cmTalks.withdrawn', { buyer: String(n.params.buyer ?? '') })}` : '';
  }
  // bytte-spilleren (flaget 0xa = 1): 1 "have offered a contract", 4 (handlen lukket uden tilbud) "have decided not to offer a contract" (0xa94b98)
  if (n.key === 'transfer.cmSwapTalks') {
    const o = g.offers.find((x) => x.id === Number(n.link!.id));
    const tk = o?.cmSwapTalks?.[Number(n.params.pid ?? -1)];
    const st = tk && tk.state !== 0 ? 1 : !o || o.status !== 'negotiating' || !tk ? (o?.status === 'completed' ? 0 : 4) : 0;
    return st === 1 ? `\n\n${t('transfer.cmSwapTalks.offered', { buyer: String(n.params.buyer ?? '') })}` : st === 4 ? `\n\n${t('transfer.cmSwapTalks.notOffered', { buyer: String(n.params.buyer ?? '') })}` : '';
  }
  const o = g.offers.find((x) => x.id === Number(n.link!.id));
  if (!o || o.seller !== g.userClub || o.status === 'pending') return '';
  const club = g.clubs[g.userClub]?.short ?? '';
  const k = offerAnswerKey(o);
  return k ? `\n\n${t(k, { club })}` : '';
}

/** CM 01/02's transferanmodning (0xbbf, 0x4d8990): brødteksten af grundene i nyhedens pladser, og svaret under den */
function cmRequestBody(n: NewsItem): string {
  const p = n.params;
  const flags = Number(p.flags) >>> 0, sid = Number(p.sid), agent = !!p.agent;
  const words = requestReasons(flags, agent, Number(p.crep ?? 0), true, !!p.old)
    .map((k) => t(`cm.req.r.${k}`, { nation: natName(String(k === 'adapt' ? p.cnat ?? '' : p.nat ?? '')) }));
  const k = requestBodyKind(words.length, sid, flags, agent);
  const reasons = k.join === 'one' ? words[0] : k.join === 'two' ? t('cm.req.j.two', { a: words[0], b: words[1] })
    : k.join === 'three' ? t('cm.req.j.three', { a: words[0], b: words[1], c: words[2] })
    : k.join === 'some' ? t('cm.req.j.some', { a: words[k.pick![0]], b: words[k.pick![1]] }) : k.join === 'nightmare' ? t('cm.req.j.nightmare') : '';
  const body = t(`cm.req.b.${k.body}`, { player: String(p.player), full: String(p.full), club: String(p.club), reasons });
  return p.ans ? `${body}\n\n${t(p.ans === 1 ? 'cm.req.granted' : 'cm.req.turnedDown')}` : body;
}

export function newsBody(n: NewsItem) {
  if (n.key === 'board.update' && n.params?.lvl) return boardUpdate(n);
  if (n.key.startsWith('cmban.h')) return cmBanBody(n);
  if (n.key.startsWith('cmban.fa.')) return cmBanAnswerBody(n);
  if (n.key === 'cm.req') return cmRequestBody(n);
  if (n.key === 'cm.rum') return cmRumBody(n);
  // CM 01/02's 0xfbe (cmRumours.ts news_587600): brødteksten 0x587800 – plads 6 og formanden/stadion vælger teksten (params.b = adressen)
  if (n.key === 'cm587.9c4d00') { const q = n.params ?? {}; return t(`cm587.${String(q.b ?? '9c4d60')}`, { club: String(q.club ?? ''), player: String(q.player ?? ''), short: String(q.short ?? ''), chair: String(q.chair ?? ''), stadium: String(q.stadium ?? '') }); }
  // CM 01/02's pressehistorie 0xbd0: brødteksten 0x72d270 del A (cmMediaNews.ts)
  if (n.key.startsWith('cmmh.')) return cmMediaStoryBody(gs(), n);
  // CM 01/02's positive historie 0xbdd (cmStoriesGame.ts deliverBdd): brødteksten 0x744f80 (cmMediaNews.ts)
  if (n.key.startsWith('cmbh.')) return cmBddBody(gs(), n);
  // CM 01/02's klubskiftehistorier 0xbe5/0xbe4 (cmStoriesGame.ts deliverSale): brødteksten 0x75b9c0/0x75d210 (cmMediaNews.ts)
  if (n.key.startsWith('cmbe.')) return cmSaleBody(gs(), n);
  // CM 01/02's 0xbde (cmStoriesGame.ts storyBde): brødteksten 0x589480 – plads 5 = 1 → "local", ellers "national"
  // CM 01/02's 0xbe3 (cmAwards.ts thanksNews_58a070): brødteksten 0x58a210 – plads 5 = 1 lokal avis 0x9c6b8c, ellers national 0x9c6b50
  if (n.key === 'cmbe3.9c6bc0') { const q = n.params ?? {}; return t('cmbe3.9c6c0c', { club: String(q.club ?? ''), player: String(q.player ?? ''), mgr: String(q.mgr ?? ''), award: String(q.award ?? ''), paper: t(Number(q.k) === 1 ? 'cmbe3.9c6b8c' : 'cmbe3.9c6b50') }); }
  if (n.key === 'cmbde.9c651c') { const q = n.params ?? {}; return t('cmbde.9c654c', { player: String(q.player ?? ''), mgr: String(q.mgr ?? ''), paper: t(Number(q.k) === 1 ? 'cmbde.9c666c' : 'cmbde.9c6640') }); }
  // CM 01/02's 0xbc1 "seeks assurances" (cmPlayerData.ts assuranceNews_4d9840): teksten 0x4d9a90 – besvaret (plads 6 ≠ 0, plads 9 ≠ −1):
  // trupstatussen (plads 7, 1–7) i en af fem tabeller (plads 8 = 9 → uændret; plads 9 & 2 lejelistet, & 1 transferlistet; plads 8 & 1 / & 2 taget af
  // listen) og med 0x8ce0e0's ud (plads 0xa) reaktionen: plads 9 & 1 forvirret, status 1 glad, 2/3 skuffet over rollen, ellers skuffet
  if (n.key === 'cm.assure') {
    const q = n.params ?? {}, ps = newsParams(n);
    const out = [t('cm.assure.body', ps)];
    const st = Number(q.st ?? 0), f8 = Number(q.f8 ?? 0), f9 = Number(q.f9 ?? 0);
    if (q.ans && f9 !== -1) {
      const tab = f8 === f9 ? 'N' : f9 & 2 ? 'L' : f9 & 1 ? 'T' : f8 & 1 ? 'R' : f8 & 2 ? 'O' : 'N';
      if (st >= 1 && st <= 7) out.push(t(`cm.assure.v.${tab}${st}`, ps));
      if (q.ud) out.push(t(`cm.assure.r.${f9 & 1 ? 'confused' : st === 1 ? 'pleased' : st === 2 || st === 3 ? 'hoping' : 'disappointed'}`, ps));
    }
    return out.join('\n\n');
  }
  // 0x1774 besvaret (felt 1 = 1/2): "{club} offer you the position of manager." + "You have accepted/declined this job offer."
  if (n.key === 'news.jobOffer' && (n.params?.st === 1 || n.params?.st === 2)) return `${t('news.jobOffer.lead', newsParams(n))} ${t(n.params.st === 1 ? 'news.jobOffer.acc' : 'news.jobOffer.dec')}`;
  const k = bodyKey(n);
  if (!has(k)) return '';
  // 0x8d4dd0: kompensationslinjen 0xa8f6ec, når +0x2f ≠ 0 og +0x1b ≠ 0
  const comp = n.key === 'transfer.cm7' && n.params?.fee ? t('transfer.cm7.comp', newsParams(n))
    // lejebuddet på egen spiller (0x8e19c0 @0x8e1c7a): lønsætningen 0xa9c484 (hele lønnen) / 0xa9c42c (en del) efter lejeklubbens andel
    : n.key === 'transfer.cmLoanOffer' && (n.params?.w === 'take' || n.params?.w === 'pay') ? t(`transfer.cmLoanOffer.${n.params.w}`, { ...newsParams(n), wage: moneyWage(Number(n.params.wage ?? 0)) }) : '';
  const body = (t(k, newsParams(n)) + comp + offerAnswer(n)).replace(/^\s+/, ''); // tom genitiv foran: ingen indledende mellemrum
  // ældre nyheder uden de felter, brødteksten bruger: ingen brødtekst frem for {pladsholdere}
  return /\{[a-zA-Z]+\}/.test(body) ? '' : body;
}

export function useOpenLink() {
  const { nav } = useNav();
  return (n: NewsItem) => {
    const l = n.link;
    if (!l) return;
    if (l.kind === 'player') nav({ name: 'player', id: l.id });
    else if (l.kind === 'staff') nav({ name: 'staff', id: l.id } as Route);
    else if (l.kind === 'club') nav({ name: gs().jobOffers.includes(Number(l.id)) ? 'jobs' : 'club', id: l.id });
    else if (l.kind === 'fixture') nav(hasMatchView(gs(), Number(l.id)) || gs().fixtures[Number(l.id)]?.result ? { name: 'report', id: l.id } : { name: 'fixtures' });
    else if (l.kind === 'offer') nav({ name: 'transfers', tab: 'offers' });
    else if (l.kind === 'comp') nav({ name: 'competitions', id: l.id });
    else if (l.kind === 'awards') nav({ name: 'awards', state: { awId: Number(l.id) } });
    else if (l.kind === 'press') nav({ name: 'press', id: l.id });
    else if (l.kind === 'chat') nav({ name: 'managers', id: l.id });
  };
}

// ---------- nyheder med links til spillere og klubber ----------

const CLUB_PARAMS = new Set(['club', 'from', 'to', 'opp', 'leader', 'buyer', 'seller']);
const PERSON_PARAMS = new Set(['manager', 'coach', 'scout', 'staff', 'name', 'runner', 'winner', 'who', 'person', 'applicant', 'candidate', 'sacked', 'successor', 'old', 'new', 'captain', 'physio', 'assistant']);
const MONEY_PARAMS = new Set(['fee', 'fee2', 'wage', 'balance', 'budget', 'bill', 'missing', 'amount', 'bid2', 'wage2']);

let nameIndex: { g: GameState; date: string; players: Map<string, number[]>; clubs: Map<string, number>; staff: Map<string, number[]>; nations: Map<string, number>; comps: Map<string, string> } | null = null;
onGameSwitch(() => { nameIndex = null; });

/** Opslag fra navn til id (nyhederne gemmer navne) – bygges én gang pr. spildag */
function names() {
  const g = gs();
  if (nameIndex && nameIndex.g === g && nameIndex.date === g.date) return nameIndex;
  const players = new Map<string, number[]>();
  for (const p of Object.values(g.players)) {
    const k = `${p.first} ${p.last}`.trim();
    const arr = players.get(k);
    if (arr) arr.push(p.id); else players.set(k, [p.id]);
  }
  const clubs = new Map<string, number>();
  for (const c of Object.values(g.clubs)) { clubs.set(c.name, c.id); if (!clubs.has(c.short)) clubs.set(c.short, c.id); }
  const staff = new Map<string, number[]>();
  for (const x of Object.values(g.staff)) { const k = `${x.first} ${x.last}`.trim(); const arr = staff.get(k); if (arr) arr.push(x.id); else staff.set(k, [x.id]); }
  const nations = new Map<string, number>();
  g.nations.forEach((nt, i) => { if (nt?.name) { nations.set(nt.name, i); const l = natName(nt.name); if (!nations.has(l)) nations.set(l, i); } });
  const comps = new Map<string, string>();
  for (const c of Object.values(g.comps)) { if (c.name) { comps.set(c.name, c.id); const l = compName(c.name); if (!comps.has(l)) comps.set(l, c.id); } }
  nameIndex = { g, date: g.date, players, clubs, staff, nations, comps };
  return nameIndex;
}

/** Find spilleren bag et navn: nyhedens eget link først, ellers et entydigt navn */
/** Stabsperson, nyheden handler om: nyhedens staff-link (eller params.sid) – aldrig et navneopslag, der kan ramme en spiller med samme navn */
function newsStaffId(n: NewsItem): number | undefined {
  const id = n.link?.kind === 'staff' ? Number(n.link.id) : typeof n.params?.sid === 'number' ? n.params.sid : undefined;
  return id !== undefined && gs().staff[id] ? id : undefined;
}
const staffNamed = (n: NewsItem, name: string): number | undefined => {
  const id = newsStaffId(n), s = id !== undefined ? gs().staff[id] : undefined;
  return s && `${s.first} ${s.last}`.trim() === name ? id : undefined;
};

function playerFor(n: NewsItem, name: string): number | undefined {
  const g = gs();
  if (staffNamed(n, name) !== undefined) return undefined; // stabsnyhed: navnet er stabspersonens, ikke en spillers
  if (n.link?.kind === 'player') {
    const p = g.players[Number(n.link.id)];
    if (p && `${p.first} ${p.last}`.trim() === name) return p.id;
  }
  const ids = names().players.get(name);
  if (!ids?.length) return undefined;
  if (ids.length === 1) return ids[0];
  // flere med samme navn: foretræk den i ens egen klub
  return ids.find((id) => g.players[id]?.club === g.userClub);
}

/** resultatet i en kampnyhed ("2-1") åbner kampen (kamprapport/landskamp/reservekamp) – ejerens ønske 4/12 */
function ResultLink({ n, text }: { n: NewsItem; text: string }) {
  const { nav } = useNav();
  const tg = newsMatchTarget(gs(), n);
  if (!tg) return <span>{text}</span>;
  return <a className="link cx-news-result" data-testid="news-result" onClick={(e) => { e.stopPropagation(); nav(matchTargetRoute(gs(), tg) as Route); }}>{text}</a>;
}
const SCORE_RE = /^\d{1,2}[-–]\d{1,2}$/;

function NewsLink({ kind, id, text }: { kind: 'player' | 'club' | 'staff' | 'nation' | 'comp'; id: number | string; text: string }) {
  const { nav } = useNav();
  const to: Route = kind === 'club' ? clubRoute(Number(id)) : kind === 'nation' ? nationRoute(Number(id)) : kind === 'comp' ? { name: 'competitions', id } as Route : { name: kind, id } as Route;
  return <a className="link" onClick={(e) => { e.stopPropagation(); nav(to); }}>{text}</a>;
}

/** Slå en tekstbid op som spiller / stabsperson / klub / nation / turnering (nyhedens eget link og entydige navne først) */
function entityFor(n: NewsItem, label: string): { kind: 'player' | 'club' | 'staff' | 'nation' | 'comp' | 'result'; id: number | string } | undefined {
  const x = names();
  if (SCORE_RE.test(label)) return newsMatchTarget(gs(), n) ? { kind: 'result', id: 0 } : undefined;
  const pid = playerFor(n, label);
  if (pid) return { kind: 'player', id: pid };
  const own = staffNamed(n, label);
  if (own !== undefined) return { kind: 'staff', id: own };
  const sid = x.staff.get(label);
  if (sid?.length === 1) return { kind: 'staff', id: sid[0] };
  const cid = x.clubs.get(label);
  if (cid !== undefined) return { kind: 'club', id: cid };
  const nid = x.nations.get(label);
  if (nid !== undefined) return { kind: 'nation', id: nid };
  const comp = x.comps.get(label);
  if (comp !== undefined) return { kind: 'comp', id: comp };
  return undefined;
}

/**
 * Gør kendte navne i en færdig tekst (overskrift/brødtekst) til links: spillere og stab (fulde navne), klubber (navn/kortnavn),
 * nationer og turneringer – længste match først (op til fem ord), også med genitiv ("Coventry City's"). Teksten ændres ikke.
 */
export function autoLink(text: string, n: NewsItem, keyBase: string | number = 'a'): ReactNode {
  if (!text || !/\p{Lu}|\d[-–]\d/u.test(text)) return text;
  const tokens = text.split(/( +|\n+)/); // ord og skilletegn skiftevis
  const out: ReactNode[] = [];
  let buf = '';
  const flush = () => { if (buf) { out.push(buf); buf = ''; } };
  for (let i = 0; i < tokens.length; ) {
    let hit: { kind: 'player' | 'club' | 'staff' | 'nation' | 'comp' | 'result'; id: number | string; span: number; label: string; rest: string } | null = null;
    if (i % 2 === 0 && /^[\p{Lu}\p{N}]/u.test(tokens[i])) {
      for (let k = 5; k >= 1 && !hit; k--) {
        const sl = tokens.slice(i, i + k * 2 - 1);
        if (sl.length < k * 2 - 1 || sl.some((x, j) => j % 2 === 1 && x !== ' ')) continue;
        const raw = sl.join('');
        const m = /^(.*?)((?:'s|’s|'|’)?[.,!?:;"”)]*)$/su.exec(raw);
        const label = m ? m[1] : raw;
        if (label.length < 4 && k === 1 && !SCORE_RE.test(label)) continue;
        if (!label) continue;
        const e = entityFor(n, label);
        if (e) hit = { ...e, span: k * 2 - 1, label, rest: raw.slice(label.length) };
      }
    }
    if (hit) {
      flush();
      out.push(hit.kind === 'result' ? <ResultLink key={`${keyBase}${i}`} n={n} text={hit.label} /> : <NewsLink key={`${keyBase}${i}`} kind={hit.kind} id={hit.id} text={hit.label} />);
      buf = hit.rest;
      i += hit.span;
    } else { buf += tokens[i]; i++; }
  }
  flush();
  // tekststykker i egne <span> (ikke løse tekstnoder): browseroversættere/udvidelser, der skifter tekstnoder ud, får ellers React til at fejle med removeChild
  return <Fragment key={keyBase}>{out.map((o, j) => (typeof o === 'string' ? <span key={j}>{o}</span> : o))}</Fragment>;
}

/** Oversæt en nyhedsskabelon, hvor spiller- og klubnavne bliver til links */
function linked(n: NewsItem, key: string): ReactNode {
  const params = newsParams(n);
  // "{scout}s kontrakt": genitiv-s efter navn på s/x/z ("Saunders'") – skabelonen deles i dele, så t() når ikke at rette det
  let tpl = t(key);
  for (const [k, v] of Object.entries(params)) if (typeof v === 'string' && tpl.includes(`{${k}}s`)) tpl = genitive(tpl, k, v);
  const parts = tpl.split(/\{(\w+)\}/);
  return parts.map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{autoLink(part, n, `t${i}`)}</Fragment>;
    const v = params[part];
    if (v === undefined) return <Fragment key={i}></Fragment>;
    // klassisk: originalens nyheder (transfers 0x8d3520…0x8e51d0, kontrakter 0x4d4fb0, bøder 0x758fe0) viser beløbet fuldt + rundet (flag 6),
    // lønninger via 0x85e750 (flag 0xA)
    // reservekampenes (a-b) og pokalkampenes (x-y) resultat
    if (typeof v === 'number' && ((n.key.startsWith('res.') && (part === 'a' || part === 'b')) || (n.key.startsWith('cmcup.') && (part === 'x' || part === 'y')))) return <ResultLink key={i} n={n} text={String(v)} />;
    if (typeof v === 'number' && MONEY_PARAMS.has(part)) return <span key={i}>{part.startsWith('wage') ? moneyWage(v) : moneyCm(v, 6)}</span>;
    const text = String(v);
    if (part === 'player') {
      const id = playerFor(n, text);
      if (id) return <NewsLink key={i} kind="player" id={id} text={text} />;
    } else if (CLUB_PARAMS.has(part)) {
      const id = names().clubs.get(text);
      if (id) return <NewsLink key={i} kind="club" id={id} text={text} />;
    } else if (part === 'last' && typeof params.player === 'string') {
      // overskrifter med efternavn ("Kim Rømer's contract expires"): linket går til spilleren i brødtekstens {player}
      const id = playerFor(n, params.player);
      if (id) return <NewsLink key={i} kind="player" id={id} text={text} />;
    } else if (PERSON_PARAMS.has(part)) {
      // øvrige personer (managere, trænere, spejdere, ansøgere …): spiller først, ellers stab/manager med entydigt navn
      const id = playerFor(n, text);
      if (id) return <NewsLink key={i} kind="player" id={id} text={text} />;
      const own = staffNamed(n, text);
      if (own !== undefined) return <NewsLink key={i} kind="staff" id={own} text={text} />;
      const sid = names().staff.get(text);
      if (sid?.length === 1) return <NewsLink key={i} kind="staff" id={sid[0]} text={text} />;
    }
    return <span key={i}>{typeof v === 'number' ? text : autoLink(text, n, `v${i}`)}</span>;
  });
}

/**
 * Fritekst (chat) hvor spiller- og klubnavne bliver til links. Fulde navne slås op i hele verden;
 * et efternavn alene kun blandt spillerne i de klubber, samtalen handler om.
 */
export function LinkedText({ text, clubs = [] }: { text: string; clubs?: number[] }) {
  const g = gs();
  const idx = names();
  const local = new Map<string, number>();
  for (const c of clubs) for (const p of Object.values(g.players)) if (p.club === c && p.last.length >= 3) local.set(p.last.toLowerCase(), local.has(p.last.toLowerCase()) ? -1 : p.id);
  const tokens = text.split(/(\s+)/);
  const out: ReactNode[] = [];
  for (let i = 0; i < tokens.length; ) {
    let hit: { kind: 'player' | 'club'; id: number; span: number; label: string } | null = null;
    // længste match først: op til fire ord
    for (let n = 4; n >= 1 && !hit; n--) {
      const parts = tokens.slice(i, i + n * 2 - 1);
      if (parts.length < n * 2 - 1 || /^\s/.test(parts[0])) continue;
      const raw = parts.join('');
      const label = raw.replace(/[.,!?:;"'”“)]+$/u, '');
      const ids = idx.players.get(label);
      const pid = ids?.length === 1 ? ids[0] : ids?.find((id) => clubs.includes(g.players[id]?.club));
      if (pid) hit = { kind: 'player', id: pid, span: n * 2 - 1, label };
      else if (n >= 2 || label.length >= 4) { const cid = idx.clubs.get(label); if (cid) hit = { kind: 'club', id: cid, span: n * 2 - 1, label }; }
      if (!hit && n === 1 && /^\p{Lu}/u.test(label)) { const l = local.get(label.toLowerCase()); if (l && l > 0) hit = { kind: 'player', id: l, span: 1, label }; }
    }
    if (hit) {
      const raw = tokens.slice(i, i + hit.span).join('');
      out.push(<NewsLink key={i} kind={hit.kind} id={hit.id} text={hit.label} />);
      if (raw.length > hit.label.length) out.push(<Fragment key={`${i}t`}>{raw.slice(hit.label.length)}</Fragment>);
      i += hit.span;
    } else { out.push(<Fragment key={i}>{tokens[i]}</Fragment>); i++; }
  }
  return <>{out}</>;
}

export function NewsTitle({ n }: { n: NewsItem }) {
  return <>{linked(n, n.key)}</>;
}

export function NewsBody({ n }: { n: NewsItem }) {
  if (n.key === 'board.update' && n.params?.lvl) return <>{autoLink(boardUpdate(n), n)}</>;
  if (n.key.startsWith('cmban.h')) return <>{autoLink(cmBanBody(n), n)}</>;
  if (n.key.startsWith('cmban.fa.')) return <>{autoLink(cmBanAnswerBody(n), n)}</>;
  if (n.key === 'cm.req') return <>{autoLink(cmRequestBody(n), n)}</>;
  if (n.key === 'cm.rum') return <>{autoLink(cmRumBody(n), n)}</>;
  // brødtekster, som newsBody() bygger af hele nyheden (pressehistorier cmmh/cmbh/cmbe…, formandens rygter mv.): før blev de ikke vist her (fejlrapport #50)
  if (/^(cmmh|cmbh|cmbe|cmbe3|cmbde)\./.test(n.key)) { const s = newsBody(n); return s ? <>{autoLink(s, n)}</> : null; }
  const k = bodyKey(n);
  if (has(k)) return <>{linked(n, k)}{autoLink(offerAnswer(n), n, 'oa')}</>;
  const s = newsBody(n);
  return s ? <>{autoLink(s, n)}</> : null;
}

/** Ugens transferoverblik: alle handlerne i en lille tabel (vises under brødteksten) */
export function NewsDeals({ n }: { n: NewsItem }) {
  if (!n.deals?.length) return null;
  const g = gs();
  return (
    <>
      <table className="grid deals" style={{ marginTop: 8 }}>
        <tbody>
          {n.deals.map((d, i) => (
            <tr key={i}>
              <td><PlayerLink p={g.players[d.player]} /></td>
              <td>{d.from ? <ClubLink id={d.from} /> : <span className="muted">{t('common.free')}</span>} → <ClubLink id={d.to} /></td>
              <td className="num">{d.loan ? t('tr.loan') : d.fee ? money(d.fee) : t('transfer.digestFree')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
