import './classic.css';
import './classicMobile.css';
// Klassisk tema: skærmopbygning som i de klassiske manager-spil fra omkring 2001.
// Hver skærm hører til en "hub" med titelbjælke (i klubbens farver), en række faner øverst og
// en række under-knapper nederst over den brede Tilbage/Frem-bjælke. Venstre-kolonnen er fast.
//
// Shell'en ejer pladserne (slots) til faner og under-knapper; Head og Tabs fylder dem via portaler,
// så de enkelte skærme ikke skal kende til layoutet.
import { createContext, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { gs, inSetup, onGameSwitch } from '../game/state';
import { hasMatchView } from '../game/miniReport';
import { useSetup } from './setupCtx';
import type { GameState, Staff } from '../game/types';
import { compName, natName, t } from '../i18n';
import { useNav, type Route, type ScreenName } from './core';
import { Crest, NationCrest } from './components';
import { KitBrand } from './kitBrand';
import { compLogoUrl } from './logos';
import { realCompName } from '../i18n/comps';
import { titleLogo } from './classicOptions';
import { matchDayComps } from './screens/MatchDayClassic';
import { friendlyInvite, friendlyInviteFor } from './screens/FriendlyClassic';
import { applyJobAsk, canApplyForJob } from './screens/applyJob';
import { authentic } from '../game/rules';
import { cmScoutLogic } from '../game/cmPlayerData';
import { rebornOn } from './reborn';
import { cmAwOn } from '../game/cmAwards';
import { cmResOn } from '../game/cmReserves';
import { cmRsvOn } from '../game/cmReserveMatches';

// ---------- pladser (slots) som Shell stiller til rådighed ----------

export interface ClassicSlots { tabs: HTMLElement | null; sub: HTMLElement | null; setTabs: (el: HTMLElement | null) => void }
export const ClassicSlotCtx = createContext<ClassicSlots | null>(null);
/** null = ikke klassisk tema */
export function useClassicSlots() { return useContext(ClassicSlotCtx); }

// ---------- Next-knappen nederst kan overtages af skærmen (fx "Continue" ved slutfløjt, som i CM 01/02) ----------

let nextAction: { label: string; run: () => void } | null = null;
const nextSubs = new Set<() => void>();
const emitNext = () => nextSubs.forEach((f) => f());
/** Skærmen lægger sin egen handling på Next-knappen, så længe `label` er sat */
/** En skærm kan tage Continue Game først (fx kampdagen, der bladrer til næste turnering som i CM 01/02) – fn svarer true, når den har gjort noget */
let continueHook: (() => boolean) | null = null;
export function useClassicContinue(fn: () => boolean) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    const h = () => ref.current();
    continueHook = h;
    return () => { if (continueHook === h) continueHook = null; };
  }, []);
}
export const classicContinue = () => !!continueHook?.();

// Skærmens egne knapper (Back/Offer …) står i den brede bundbjælke i stedet for Back/Next (som i CM 01/02) – Shell har pladsen (setFootSlot)
let footEl: HTMLElement | null = null;
let footUsers = 0;
const footSubs = new Set<() => void>();
const emitFoot = () => footSubs.forEach((f) => f());
const subFoot = (f: () => void) => { footSubs.add(f); return () => { footSubs.delete(f); }; };
export const setFootSlot = (el: HTMLElement | null) => { if (footEl !== el) { footEl = el; emitFoot(); } };
export function useClassicFootActive() { return useSyncExternalStore(subFoot, () => footUsers > 0); }
/** Knapperne (children) lægges i bundbjælken; `cols` = kolonnebredder, fx "3fr 1fr" */
export function ClassicFoot({ cols, className = '', children }: { cols?: string; className?: string; children: ReactNode }) {
  const el = useSyncExternalStore(subFoot, () => footEl);
  useEffect(() => { footUsers++; emitFoot(); return () => { footUsers--; emitFoot(); }; }, []);
  // uden klassisk bundbjælke (originalt spil i moderne udseende): knapperne står nederst på skærmen i stedet
  const bar = <div className={`cx-backnext cx-foot-btns ${className}`} style={cols ? { gridTemplateColumns: cols } : undefined}>{children}</div>;
  return el ? createPortal(bar, el) : <div className="cx-foot cx-foot-inline">{bar}</div>;
}

export function useClassicNext(label: string | null, run: () => void) {
  const ref = useRef(run);
  ref.current = run;
  useEffect(() => {
    if (!label) return;
    const a = { label, run: () => ref.current() };
    nextAction = a;
    emitNext();
    return () => { if (nextAction === a) { nextAction = null; emitNext(); } };
  }, [label]);
}
/** Klassisk kampskærm: sidebjælken viser minuttet og kampknapperne (Kick Off Match, holdenes taktik, Commentary Speed) */
export interface MatchSide { minute: string; half?: boolean; editing?: boolean; lastView?: boolean; venue?: string; comp?: string; line?: { text: string; background: string; color: string; flash?: boolean }; kicked: boolean; paused: boolean; finished: boolean; home: string; away: string; me: 0 | 1; speed: number }
export interface MatchSideActions { kick: () => void; pause: () => void; tactics: (side: 0 | 1) => void; speed: (n: number) => void; cont: () => void; ok: () => void; cancel: () => void; back?: () => void }
export { showLiveMatchSide } from './matchSideMode';
let matchSide: { s: MatchSide; a: MatchSideActions } | null = null;
let matchSideKey = '';
const matchSubs = new Set<() => void>();
export function useClassicMatchSide(s: MatchSide | null, a: MatchSideActions) {
  const ref = useRef(a);
  ref.current = a;
  const key = s ? JSON.stringify(s) : '';
  useEffect(() => {
    if (!s) return;
    const acts: MatchSideActions = { kick: () => ref.current.kick(), pause: () => ref.current.pause(), tactics: (x) => ref.current.tactics(x), speed: (n) => ref.current.speed(n), cont: () => ref.current.cont(), ok: () => ref.current.ok(), cancel: () => ref.current.cancel(), back: () => ref.current.back?.() };
    matchSide = { s, a: acts };
    if (key !== matchSideKey) { matchSideKey = key; matchSubs.forEach((f) => f()); }
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { matchSide = null; matchSideKey = ''; matchSubs.forEach((f) => f()); }, []);
}
export function useClassicMatchSideState() {
  return useSyncExternalStore((f) => { matchSubs.add(f); return () => { matchSubs.delete(f); }; }, () => matchSide);
}

/** Åbne bokse (Set Transfer Status, Offer Contract, Meet with Board …): Continue Game er grå imens, som i originalen */
let dialogs = 0;
const dialogSubs = new Set<() => void>();
export function useClassicDialog(open = true) {
  useEffect(() => {
    if (!open) return;
    dialogs++; dialogSubs.forEach((f) => f());
    return () => { dialogs--; dialogSubs.forEach((f) => f()); };
  }, [open]);
}
export function useClassicDialogOpen(): boolean {
  return useSyncExternalStore((f) => { dialogSubs.add(f); return () => { dialogSubs.delete(f); }; }, () => dialogs > 0);
}
/** Shell: den aktuelle overtagelse af Next-knappen (null = almindelig Frem) */
export function useClassicNextAction() {
  return useSyncExternalStore((f) => { nextSubs.add(f); return () => { nextSubs.delete(f); }; }, () => nextAction);
}

/** Hvem der har taget hovedfanerækken (den første Tabs på skærmen) – pr. slot-element */
const tabOwner = new WeakMap<HTMLElement, string>();
/**
 * Klassisk tema: skal denne Tabs fylde hovedfanerækken? Den første Tabs på skærmen tager pladsen,
 * når skærmens hub ikke selv har faner. Returnerer slot-elementet eller null.
 */
export function useClaimTabSlot(id: string): HTMLElement | null {
  const slots = useClassicSlots();
  const el = slots?.tabs ?? null;
  if (el && !tabOwner.has(el)) tabOwner.set(el, id);
  useEffect(() => () => { if (el && tabOwner.get(el) === id) tabOwner.delete(el); }, [el, id]);
  return el && tabOwner.get(el) === id ? el : null;
}

// ---------- hubs ----------

export type Item = { key: string; label: string; route?: Route; on?: boolean; disabled?: boolean; onClick?: () => void; arrow?: boolean;
  /** en spiller er sluppet på knappen (træk og slip; tekst = id) */ onDrop?: (data: string) => void };
interface Hub {
  /** Titeltekst; undefined = skærmens egen titel */
  title?: (g: GameState, route: Route, screenTitle: ReactNode) => ReactNode;
  /** Hvilken klubs farver titelbjælken har (uden: ens egen klub; undefined fra funktionen = neutral, hvid bjælke) */
  club?: (g: GameState, route: Route) => number | undefined;
  tabs?: ScreenName[];
  sub?: (ScreenName | 'lastMatch' | 'division' | 'clubHistory')[];
  /** ingen hub-faner på denne rute (fx én stabspersons profil) */
  plain?: (route: Route) => boolean;
  /** landsholdets logo i titelbjælken */
  nation?: (g: GameState, route: Route) => number | undefined;
  /** egne farver i titelbjælken (fx et landshold) – går forud for klubbens */
  colors?: (g: GameState, route: Route) => { bg: string; fg: string } | undefined;
}

/** Landsholdenes farver (trøje, tekst) til titelbjælken – som klubberne; øvrige lande får en neutral bjælke */
const NATION_COLORS: Record<string, [string, string]> = {
  England: ['#ffffff', '#c8102e'], Scotland: ['#0b2a6f', '#ffffff'], Wales: ['#c8102e', '#ffffff'], 'Northern Ireland': ['#007a3d', '#ffffff'],
  'Republic of Ireland': ['#169b62', '#ffffff'], Denmark: ['#c8102e', '#ffffff'], Sweden: ['#fecc00', '#005293'], Norway: ['#ba0c2f', '#ffffff'],
  Finland: ['#ffffff', '#002f6c'], Iceland: ['#02529c', '#ffffff'], Germany: ['#ffffff', '#000000'], France: ['#0055a4', '#ffffff'],
  Italy: ['#0066b3', '#ffffff'], Spain: ['#c60b1e', '#ffc400'], Portugal: ['#a6192e', '#ffffff'], Holland: ['#ff6600', '#ffffff'],
  Netherlands: ['#ff6600', '#ffffff'], Belgium: ['#e30613', '#ffffff'], Switzerland: ['#d52b1e', '#ffffff'], Austria: ['#ed2939', '#ffffff'],
  Poland: ['#ffffff', '#dc143c'], 'Czech Republic': ['#d7141a', '#ffffff'], Croatia: ['#ff0000', '#ffffff'], Serbia: ['#c6363c', '#ffffff'],
  Yugoslavia: ['#0c4076', '#ffffff'], Russia: ['#ffffff', '#0039a6'], Ukraine: ['#ffd700', '#0057b7'], Turkey: ['#e30a17', '#ffffff'],
  Greece: ['#0d5eaf', '#ffffff'], Romania: ['#fcd116', '#002b7f'], Bulgaria: ['#ffffff', '#00966e'], Hungary: ['#ce2939', '#ffffff'],
  Brazil: ['#ffdf00', '#009c3b'], Argentina: ['#75aadb', '#ffffff'], Uruguay: ['#5cbfeb', '#000000'], Colombia: ['#fcd116', '#003893'],
  Chile: ['#d52b1e', '#ffffff'], Paraguay: ['#d52b1e', '#ffffff'], Peru: ['#ffffff', '#d91023'], Mexico: ['#006847', '#ffffff'],
  USA: ['#ffffff', '#002868'], 'United States': ['#ffffff', '#002868'], Canada: ['#d80621', '#ffffff'], Japan: ['#000555', '#ffffff'],
  'South Korea': ['#c60c30', '#ffffff'], 'Korea Republic': ['#c60c30', '#ffffff'], China: ['#de2910', '#ffde00'], Australia: ['#ffcd00', '#00843d'],
  Nigeria: ['#008751', '#ffffff'], Cameroon: ['#007a5e', '#fcd116'], Senegal: ['#ffffff', '#00853f'], Ghana: ['#ffffff', '#000000'],
  'Ivory Coast': ['#f77f00', '#ffffff'], "Côte d'Ivoire": ['#f77f00', '#ffffff'], Morocco: ['#c1272d', '#ffffff'], Tunisia: ['#e70013', '#ffffff'],
  Egypt: ['#ce1126', '#ffffff'], 'South Africa': ['#ffb612', '#007a4d'], 'Saudi Arabia': ['#ffffff', '#006c35'], Iran: ['#ffffff', '#da0000'],
};
export function nationColors(name: string | undefined): { bg: string; fg: string } | undefined {
  const c = name ? NATION_COLORS[name] : undefined;
  return c ? { bg: c[0], fg: c[1] } : undefined;
}

const clubName = (g: GameState) => g.clubs[g.userClub]?.name ?? '';

// ---------- klikbare navne (klubber, nationer, turneringer, stab) ----------

/** Ruten til en klub: ens egen klub åbner truppen, andre klubber deres side */
export const clubRoute = (id: number): Route => (id === gs().userClub ? { name: 'squad' } : { name: 'club', id });
/** Ruten til en nation: landsholdets side (truppen, resultater og landets liga – som i CM 01/02) */
export function nationRoute(nation: number): Route {
  return { name: 'international', id: nation };
}
/** Ruten til en stabsperson: ens eget staff eller ansættelsen (ledig eller i en anden klub) */
export function staffRoute(s: Staff): Route {
  return { name: 'staff', id: s.id };
}

/** Et navn man kan klikke på i klassisk stil (beholder tekstens farve, lyser op ved hover) */
export function CxLink({ to, children, title }: { to: Route; children: ReactNode; title?: string }) {
  const { nav } = useNav();
  return (
    <span className="cx-link" role="link" tabIndex={0} title={title}
      onClick={(e) => { e.stopPropagation(); nav(to); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); nav(to); } }}>{children}</span>
  );
}

/** Klubnavne adskilt af komma – hver af dem klikbar */
export function ClubList({ ids, empty, suffix, modern }: { ids: number[]; empty: ReactNode; suffix?: (id: number, i: number) => ReactNode; modern?: boolean }) {
  const g = gs();
  const list = ids.filter((id) => g.clubs[id]);
  if (!list.length) return <>{empty}</>;
  return <>{list.map((id, i) => <span key={`${id}-${i}`}>{i > 0 && ', '}{modern ? <ModernClubName id={id} /> : <CxLink to={clubRoute(id)}>{g.clubs[id].name}</CxLink>}{suffix?.(id, i)}</span>)}</>;
}
function ModernClubName({ id }: { id: number }) {
  const { nav } = useNav();
  return <a className="link" onClick={(e) => { e.stopPropagation(); nav(clubRoute(id)); }}>{gs().clubs[id]?.name}</a>;
}
const mgrName = (g: GameState) => g.manager?.name ?? '';
const own = (g: GameState) => g.userClub || undefined;
/** Ligaens forkortelse ("Premier League" → PL, "English Premier Division" → EPD, "LaLiga" → LL, "Superligaen" → SUP) */
export function compAbbr(name: string): string {
  const words = name.split(/\s+/).filter((w) => /^[A-ZÆØÅ0-9]/.test(w));
  if (words.length >= 2) return words.map((w) => (/^\d/.test(w) ? w : w[0])).join('').slice(0, 4);
  const w = words[0] ?? name;
  const caps = w.replace(/[^A-ZÆØÅ0-9]/g, '');
  return caps.length >= 2 ? caps.slice(0, 4) : w.slice(0, 3).toUpperCase();
}
/** Turneringen, som turneringsskærmen viser lige nu */
export const shownComp = (r: Route): string | undefined => (r.state?.cid as string | undefined) ?? (r.id !== undefined ? String(r.id) : undefined);
/** Turneringernes titelbjælke i CM 01/02 – Database.cpp 0x53b7c0 (turnering, &tekst, &flade): har turneringen et land (+0x5d), er teksten landets
 *  +0x90 og fladen +0x94 (= nationens `pcol`, samme par som klubløse personers bjælke – før +0xa0 som tekst: Kroatien/Sverige/Østrig fik tekst i
 *  fladens farve); ellers turneringens egne club_comp.dat +0x61 tekst / +0x65 flade (−2 = standardfarverne [0xae3184]/[0xaebe04]).
 *  CL/UEFA er endnu konstanter (2001-databasens +0x61/+0x65: CL rød #e00000 på sort, UEFA #60c0ff på #0050d0; 2026/27 har andre – kræver
 *  turneringsfarverne i world, se parity cal-title) */
const compColors = (id?: string) => {
  if (id === 'CL') return { bg: '#000000', fg: '#e3262a' };
  if (id === 'UEFA') return { bg: '#2f5bd6', fg: '#ffffff' };
  const g = gs();
  const comp = id ? g.comps[id] : undefined;
  const nat = comp && comp.nation >= 0 ? g.nations[comp.nation] : undefined;
  const col = nat?.pcol ?? nat?.col;
  return col ? { bg: col[0], fg: col[1] || '#1a2a8c' } : { bg: '#ffffff', fg: '#1a2a8c' };
};

/** titelbjælken pr. turnering (originalens skærme: VM guld, EM blå med gul tekst, OL rød) */
function tourColors(k?: string): { bg: string; fg: string } {
  if (k === 'euro') return { bg: '#1747d6', fg: '#ffe23a' };
  if (k === 'olympic') return { bg: '#e00000', fg: '#ffffff' };
  return { bg: '#d6b24c', fg: '#ffffff' };
}

const CLUB_TABS: ScreenName[] = ['squad', 'transfers', 'assistant', 'fixtures', 'club'];
// CM 01/02: Tactics ▸ · Training ▸ · Last Match ▸ · "FA Premier League" ▸ (ligaens navn) · History ▸
const CLUB_SUB: Hub['sub'] = ['tactics', 'training', 'lastMatch', 'division', 'clubHistory'];
const OFFICE_TABS: ScreenName[] = ['finance', 'board', 'staff', 'scouting'];
const OFFICE_SUB: Hub['sub'] = ['squad', 'tactics', 'training', 'division'];
const MGR_TABS: ScreenName[] = ['profile', 'history', 'awards', 'jobs', 'ranking'];
const MGR_SUB: Hub['sub'] = ['community', 'managers'];

const HUBS: Partial<Record<ScreenName, Hub>> = {
  // turneringer (CM 01/02): hvid titelbjælke med mørkeblå tekst
  // den turnering, der vises (rullemenuen gemmer valget i route.state.cid – route.id er den, man kom fra)
  competitions: { colors: (_g, r) => compColors(shownComp(r)) },
  // "Championship Manager" (Nations & Clubs, CM 01/02): rød titel
  nations: { title: (_g, r) => (r.state?.ncfr ? t('cl.fr.choose') : t('cl.nc.title')), colors: () => ({ bg: '#e8322a', fg: '#ffffff' }) },
  ranking: { title: () => t('cl.go.hall'), colors: () => ({ bg: '#e8322a', fg: '#ffffff' }) },
  leagues: { title: () => t('cl.nc.title'), colors: () => ({ bg: '#e8322a', fg: '#ffffff' }) },
  // "Man Utd History" (CM 01/02): klubbens farver, skærmens egen titel og faner
  clubhistory: { title: (_g, _r, st) => st, club: (g, r) => (r.id !== undefined ? Number(r.id) : own(g)) },
  // UEFA Coefficients (CM 01/02): sort med røde bogstaver som Champions League
  coefficients: { colors: () => compColors('CL') },
  // slutrundens kampdag (CM 01/02: guldfarvet titel for FIFA World Cup)
  intlday: { colors: () => ({ bg: '#d2aa4a', fg: '#ffffff' }) },
  // kampdagen: turneringens farver (CM 01/02 – Champions League sort/rød, UEFA Cup blå, resten hvid)
  matchday: { colors: (g, r) => { const { comps } = matchDayComps(g, Number(r.id)); return compColors(comps[Math.min(Number(r.state?.mdi ?? 0), comps.length - 1)]); } },
  // Manager Stats / Job Information / Transfers (CM 01/02): mørkeblå titelbjælke
  nation: { colors: () => ({ bg: '#0a0a8e', fg: '#ffffff' }) },
  // reserveholdet (CM 01/02 "Manchester United Reserves"): samme trupskærm med "Reserves" i titlen
  squad: { title: (g, r) => (r.tab === 'reserves' ? t('cl.res.full', { club: g.clubs[g.userClub]?.name ?? '' }) : clubName(g)), club: own, tabs: CLUB_TABS, sub: CLUB_SUB },
  transfers: { title: () => t('cl.tr.title'), club: own },
  // ægte CM 01/02: kun klubbens navn (ejerens skærmbillede 268)
  assistant: { title: (g) => (authentic() ? clubName(g) : `${clubName(g)} – ${t('cl.nextMatch')}`), club: own, tabs: CLUB_TABS, sub: CLUB_SUB },
  fixtures: { title: (g, r) => (r.state?.res ? t('cl.res.full', { club: g.clubs[g.userClub]?.name ?? '' }) : clubName(g)), club: own, tabs: CLUB_TABS, sub: CLUB_SUB },
  club: {
    title: (g, r) => g.clubs[Number(r.id ?? g.userClub)]?.name ?? '',
    club: (g, r) => Number(r.id ?? g.userClub) || undefined,
    tabs: CLUB_TABS, sub: CLUB_SUB,
  },
  // CM 01/02: taktikskærmen har hverken klubfaner eller under-knapper
  tactics: { title: (g, r) => `${r.id !== undefined ? g.clubs[Number(r.id)]?.name ?? clubName(g) : clubName(g)} ${t('nav.tactics')}`, club: (g, r) => (r.id !== undefined ? Number(r.id) : own(g)) },
  // træning og transfersøgning har deres egne faner og under-knapper (som i originalen)
  training: { title: (g) => `${g.clubs[g.userClub]?.short ?? clubName(g)} ${t('nav.training')}`, club: own },
  report: { club: own, tabs: CLUB_TABS, sub: CLUB_SUB, plain: (r) => !!r.state?.none },
  finance: { title: (g) => `${clubName(g)} ${t('nav.finance')}`, club: own, tabs: OFFICE_TABS, sub: OFFICE_SUB },
  board: { title: clubName, club: own },
  // en enkelt stabsperson (route.id): hans navn i hans klubs farver, uden kontorets faner
  staff: { title: (g, r, st) => (r.id !== undefined ? st : `${clubName(g)} ${t('nav.staff')}`), club: (g, r) => (r.id !== undefined ? g.staff[Number(r.id)]?.club || undefined : own(g)), tabs: OFFICE_TABS, sub: OFFICE_SUB, plain: (r) => r.id !== undefined,
    colors: (g, r) => { const s = r.id !== undefined ? g.staff[Number(r.id)] : undefined; return s && !s.club ? freeColors(s.nation) : undefined; } },
  scouting: { title: (g) => `${clubName(g)} ${t('nav.scouting')}`, club: own, tabs: OFFICE_TABS, sub: OFFICE_SUB },
  profile: { title: mgrName, tabs: MGR_TABS, sub: MGR_SUB },
  // et landshold (route.id = nationen): landets navn i landsholdets farver – fanerne er skærmens egne
  international: {
    title: (g, r, st) => (r.id !== undefined ? natName(g.nations[Number(r.id)]?.name) : st),
    club: () => undefined,
    nation: (_g, r) => (r.id !== undefined ? Number(r.id) : undefined),
    // uden land: turneringernes gyldne bjælke (som "FIFA World Cup History" i originalen)
    colors: (g, r) => (r.id !== undefined ? nationColors(g.nations[Number(r.id)]?.name) : tourColors(r.state?.itour as string | undefined)),
  },
  history: { title: mgrName, tabs: MGR_TABS, sub: MGR_SUB },
  // ægte tilstand med den originale database: originalens Awards-skærm med sin egen titel ("English Awards", AwardsClassic.tsx)
  awards: { title: (g, _r, st) => (cmAwOn(g) ? st : mgrName(g)), tabs: MGR_TABS, sub: MGR_SUB },
  jobs: { title: mgrName, tabs: MGR_TABS, sub: MGR_SUB },
  community: { tabs: MGR_TABS, sub: MGR_SUB },
  managers: { tabs: MGR_TABS, sub: MGR_SUB },
  player: {
    title: (g, r, st) => {
      const p = g.players[Number(r.id)];
      if (!p) return st;
      const number = p.club && p.number && !g.draft ? `${p.number}. ` : '';
      // Ved skift til bud fjernes hele elementer, selv hvis browseren har samlet eller flyttet tekstnoderne.
      return <>
        <span>{`${number}${p.first ?? ''} ${p.last ?? ''}`}</span>
        {p.club && g.clubs[p.club] ? <span> (<CxLink to={r.state?.res && p.club === g.userClub ? { name: 'squad', tab: 'reserves' } : clubRoute(p.club)}>{g.clubs[p.club].name}</CxLink>)</span> : null}
      </>;
    },
    club: (g, r) => g.players[Number(r.id)]?.club || undefined,
    // fri spiller: landets farver
    colors: (g, r) => { const p = g.players[Number(r.id)]; return p && !p.club ? freeColors(p.nation) : undefined; },
  },
  // konkurrencer, kampe, indstillinger, hjælp: skærmens egen titel og egne faner
};

/** Kort fanetekst i klassisk stil */
const LABEL: Partial<Record<string, string>> = {
  assistant: 'cl.nextMatch', club: 'cl.finInfo', lastMatch: 'cl.lastMatch', division: 'cl.division',
};
const label = (k: string) => t(LABEL[k] ?? `nav.${k}`);

/** Fanerne på en anden klubs side → klubsidens visninger */
const VIEWED: Record<string, string> = { squad: 'squad', transfers: 'transfers', assistant: 'next', fixtures: 'fixtures', club: 'info', finance: 'finances' };

/** CM 01/02: "Sun 31st Mar" (engelsk med ordenstal, øvrige sprog som landets korte dato) */
export function cxShortDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  const loc = t('cl.locale');
  if (!loc.startsWith('en')) return d.toLocaleDateString(loc, { weekday: 'short', day: 'numeric', month: 'short' });
  return `${d.toLocaleDateString(loc, { weekday: 'short' })} ${ordinal(d.getDate())} ${d.toLocaleDateString(loc, { month: 'short' })}`;
}
/** "Saturday 11th May 2002" (CM 01/02's lange dato) */
export function cxLongDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  const loc = t('cl.locale');
  if (!loc.startsWith('en')) return d.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return `${d.toLocaleDateString(loc, { weekday: 'long' })} ${ordinal(d.getDate())} ${d.toLocaleDateString(loc, { month: 'long' })} ${d.getFullYear()}`;
}
/** "Wednesday 4th July" (Set Role At Club: * Offered to the player on …) */
export function cxDayMonth(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  const loc = t('cl.locale');
  if (!loc.startsWith('en')) return d.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long' });
  return `${d.toLocaleDateString(loc, { weekday: 'long' })} ${ordinal(d.getDate())} ${d.toLocaleDateString(loc, { month: 'long' })}`;
}
const ordinal = (n: number) => (t('cl.locale').startsWith('da') ? `${n}.` : `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`);

/** Den seneste spillede kamp for en klub (til "Sidste kamp") */
function lastMatchId(g: GameState, club: number): number | undefined {
  let best: { id: number; date: string } | undefined;
  for (const f of Object.values(g.fixtures)) {
    if (!f.result || (f.home !== club && f.away !== club) || !hasMatchView(g, f.id)) continue;
    if (!best || f.date > best.date) best = { id: f.id, date: f.date };
  }
  return best?.id;
}

/** Moderne skærme uden modstykke i CM 01/02 (Manager-hubbens Profile/Jobs/Managers, Community, Press) – skjult i ægte tilstand */
const AUTH_HIDDEN = new Set<ScreenName>(['profile', 'jobs', 'community', 'managers', 'press']);

/** CM 01/02: Division er grå, når klubbens land ikke er valgt som aktivt land (ligaen spilles ikke) */
export function leaguePlayed(g: GameState, cid: number): boolean {
  const n = g.clubs[cid]?.nation;
  return !g.activeNations?.length || n === undefined || g.activeNations.includes(n);
}

function itemsFor(keys: Hub['sub'] | ScreenName[] | undefined, g: GameState, route: Route, allowed: (k: ScreenName) => boolean): Item[] {
  if (!keys) return [];
  // en anden klubs side: fanerne (trup, transfers, næste kamp, kampprogram, økonomi & info) og under-knapperne
  // (sidste kamp, division, økonomi) viser den klub – ikke ens egen. Taktik og træning findes kun for ens egen klub.
  const viewed = route.name === 'club' && route.id && Number(route.id) !== g.userClub ? Number(route.id) : 0;
  const out: Item[] = [];
  // ægte CM 01/02: reserveholdets skærme (managermenuens "{klub} Reserves") – Squad/Fixtures/Last Match bliver i reservevisningen, og
  // originalen har ingen reservekampe for klubberne i de spilbare ligaer (0x45cdff / 0x4671e0 – cmReserves.ts)
  const resCtx = !viewed && (cmResOn(g) || cmRsvOn(g)) && ((route.name === 'squad' && route.tab === 'reserves') || !!route.state?.res);
  for (const k of keys) {
    if (authentic() && AUTH_HIDDEN.has(k as ScreenName)) continue;
    if (resCtx && (k === 'squad' || k === 'fixtures' || k === 'lastMatch')) {
      const r: Route = k === 'squad' ? { name: 'squad', tab: 'reserves' } : k === 'fixtures' ? { name: 'fixtures', state: { res: 1 } } : { name: 'report', state: { none: 1, res: 1 } };
      const on = k === 'squad' ? route.name === 'squad' : k === 'fixtures' ? route.name === 'fixtures' : route.name === 'report';
      out.push({ key: k, label: label(k), route: r, on, arrow: k === 'lastMatch' }); continue;
    }
    // en anden klub (CM 01/02): Tactics ▸ viser deres opstilling (skrivebeskyttet), Training er grå
    // før klubben er overtaget (nyt spil) og for en klub uden spillede kampe: "No Recent Matches" (CM 01/02 – Tactics viser sidste kamps opstilling)
    if ((viewed || inSetup()) && k === 'tactics') {
      const cid = viewed || g.userClub;
      const played = !inSetup() && Object.values(g.fixtures).some((f) => f.result && (f.home === cid || f.away === cid));
      out.push({ key: k, label: label(k), route: played ? { name: 'tactics', id: cid } : { name: 'report', id: cid, state: { none: 1 } }, arrow: true }); continue;
    }
    if ((viewed || inSetup()) && k === 'training') { out.push({ key: k, label: label(k), disabled: true }); continue; }
    if (viewed && k in VIEWED) {
      const cview = VIEWED[k];
      const cur = (route.state?.cview as string | undefined) ?? 'squad';
      const group = (x: string) => (x === 'finances' || x === 'income' || x === 'expenditure' ? 'finances' : x === 'stats' ? 'info' : x);
      // økonomien kan kun ses for andre klubber uden attribut-maskering (som på selve skærmen)
      const hidden = k === 'finance' && g.options.masking;
      out.push({ key: k, label: label(k), route: hidden ? undefined : { name: 'club', id: viewed, state: { cview } }, disabled: hidden, on: group(cur) === cview });
      continue;
    }
    if (k === 'lastMatch') {
      const id = lastMatchId(g, viewed || g.userClub);
      // CM 01/02: knappen er aldrig grå – uden spillede kampe åbner den "No Recent Matches"
      out.push({ key: k, label: label(k), route: id ? { name: 'report', id } : { name: 'report', state: { none: 1 } }, on: route.name === 'report', arrow: true });
    } else if (k === 'division') {
      const cid = viewed || g.userClub;
      const lg = g.clubs[cid]?.league;
      // CM 01/02 (ejerens skærmbilleder): knappen viser ligaens navn ("FA Premier League") – ikke placeringen
      const name = compName(g.leagues[lg ?? '']?.name) ?? '';
      out.push({ key: k, label: name || label(k), route: { name: 'competitions', id: lg }, disabled: !lg || !leaguePlayed(g, cid), arrow: true });
    } else if (k === 'clubHistory') {
      const cid = viewed || g.userClub;
      out.push({ key: k, label: t('cl.history'), route: { name: 'clubhistory', id: cid }, on: route.name === 'clubhistory', arrow: true });
    } else if (k === 'scouting' && cmScoutLogic(g)) {
      // ægte CM 01/02 (originalens SCOUT_MANAGER – cmScoutLogic, alle CM-databaser): spejderne styres fra Player & Staff Search → Scout #1 (Assign Scout) – originalen har ingen
      // særskilt spejderskærm med intervaller, kriterier og "Send out"
      out.push({ key: k, label: label(k), route: { name: 'transfers', tab: 'scout1' } });
    } else if (k === 'transfers' && keys === CLUB_TABS) {
      // CM 01/02: klubbens Transfers-fane viser køb og salg (søgningen ligger i managermenuen)
      out.push({ key: k, label: label(k), route: { name: 'club', id: g.userClub, state: { cview: 'transfers' } }, on: route.name === 'club' && route.state?.cview === 'transfers' });
    } else {
      if (!allowed(k)) continue;
      // "Generel info" er kun aktiv for ens egen klub (andre klubber har ingen hub-fane)
      const on = route.name === k && (k !== 'club' || !route.id || Number(route.id) === g.userClub);
      out.push({ key: k, label: label(k), route: { name: k }, on });
    }
  }
  return out;
}

// ---------- tilgængelige skærme (sættes af Shell) ----------

let allowedFn: (k: ScreenName) => boolean = () => true;
export function setClassicAllowed(f: (k: ScreenName) => boolean) { allowedFn = f; }
// (hukommelse, iPhone 22/11) Shells lukning holder spillet, den blev tegnet med – nyt-spil-forløbets midlertidige verden levede ellers videre i
// hovedtråden under Take Control (heap-snapshot). Den næste Shell sætter den igen ved første tegning.
onGameSwitch(() => { allowedFn = () => true; });

// ---------- knapperækker ----------

/** mobil: antyd med en fade, at en række kan rulles vandret (data-more = l/r/lr; CSS ≤ 760 px i classic.css) */
export function useScrollMore(ref: { current: HTMLElement | null }, dep: unknown) {
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const upd = () => {
      const l = el.scrollLeft > 4, r = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
      const v = l && r ? 'lr' : l ? 'l' : r ? 'r' : '';
      if (v) el.dataset.more = v; else delete el.dataset.more;
    };
    upd();
    el.addEventListener('scroll', upd, { passive: true });
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(upd) : null; ro?.observe(el);
    return () => { el.removeEventListener('scroll', upd); ro?.disconnect(); };
  }, [ref, dep]);
}

export function ButtonRow({ items, className }: { items: Item[]; className: string }) {
  const { nav } = useNav();
  const ref = useRef<HTMLDivElement>(null);
  useScrollMore(ref, items.length);
  return (
    <div className={className} ref={ref}>
      {items.map((it) => (
        <button key={it.key} className={it.on ? 'on' : ''} disabled={it.disabled}
          {...(it.onDrop ? { onDragOver: (e: React.DragEvent) => e.preventDefault(), onDrop: (e: React.DragEvent) => { e.preventDefault(); it.onDrop!(e.dataTransfer.getData('text/plain')); } } : {})}
          onClick={() => { if (it.onClick) it.onClick(); else if (it.route) nav(it.route); }}>{it.label}{it.arrow && <span className="cx-sub-arrow">▸</span>}</button>
      ))}
    </div>
  );
}

/** Udfyld under-knap-rækken (portal til Shell'ens slot) */
export function ClassicSub({ items }: { items: Item[] }) {
  const slots = useClassicSlots();
  if (!slots?.sub || !items.length) return null;
  return createPortal(<ButtonRow items={items} className="cx-subrow" />, slots.sub);
}

// ---------- titelbjælken ----------

function hexRgb(h: string): [number, number, number] {
  const m = /^#?([0-9a-f]{6})$/i.exec(h ?? '');
  if (!m) return [255, 255, 255];
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const luma = ([r, g, b]: [number, number, number]) => (0.299 * r + 0.587 * g + 0.114 * b) / 255;
const dist = (a: [number, number, number], b: [number, number, number]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/** Titelbjælkens farver: klubbens 1. farve som flade, 2. farve som tekst (som i originalen) */
/** "Print ▾" i klubskærmenes titelbjælke (CM 01/02; menuen i cm0102.exe: Stats/All – her udskrives siden) */
export function PrintMenu({ clubId }: { clubId?: number }) {
  const col = titleColors(clubId);
  return <CxDrop className="cx-act cx-print" label={t('cl.print')} align="right" items={[{ key: 'all', label: t('cl.printAll'), onClick: () => window.print() }]}
    btn={col.neutral ? undefined : { style: { background: col.bg, color: col.fg } }} />;
}

/** farverne til en klubløs persons skærme (kun når nationen har farver i databasen) */
function freeColors(nation: number): { bg: string; fg: string; free: true } | undefined {
  const c = titleColors(undefined, nation);
  return c.neutral ? undefined : { bg: c.bg, fg: c.fg, free: true };
}

export function titleColors(clubId: number | undefined, nation?: number): { bg: string; fg: string; neutral: boolean; free?: boolean } {
  const c = clubId ? gs().clubs[clubId] : undefined;
  // klubløs person (fri spiller/ledig stab): hans (første) nationalitets farver fra databasen – flade nation.dat +0x94, tekst +0x90 (pcol; ejerens
  // billeder 1/12: Slovakiet mørkeblå/blå, Sverige gul/blå). Ældre spil har kun col (tekst +0xa0 ?? +0x90)
  const nn = !c && nation !== undefined && nation >= 0 ? gs().nations[nation] : undefined;
  const nc = nn?.pcol ?? nn?.col;
  if (nc?.[0]) return { bg: nc[0], fg: nc[1] || '#1a2a8c', neutral: false, free: true };
  if (!c) return { bg: '#f4f6fb', fg: '#0b1a5c', neutral: true };
  const a = hexRgb(c.colors[0]), b = hexRgb(c.colors[1] ?? '#ffffff');
  // som i CM 01/02: klubbens 2. farve er altid teksten (Barcelona: rød på blå) – kun næsten ens farver giver hvid/mørk
  const readable = dist(a, b) > 60;
  const fg = readable ? c.colors[1] : luma(a) > 0.6 ? '#0b1a5c' : '#ffffff';
  return { bg: c.colors[0], fg, neutral: false };
}

/** Pop op-menuen bag ▸-knappen i titelbjælken: alle skærme, grupperet */
const MENU: [string, ScreenName[]][] = [
  ['nav.inbox', ['inbox']],
  ['navg.team', ['squad', 'tactics', 'training', 'assistant']],
  ['navg.matches', ['fixtures', 'competitions', 'international']],
  ['navg.market', ['transfers', 'scouting']],
  ['navg.club', ['club', 'board', 'finance', 'staff']],
  ['navg.manager', ['profile', 'ranking', 'awards', 'history', 'jobs']],
  ['navg.community', ['community', 'help']],
];

/** ▸-menuen: på klubskærme klubberne i klubbens liga (som i CM 01/02) og landet; ellers – eller via "Alle skærme" – alle skærme */
function TitleMenu({ clubId, playerId }: { clubId?: number; playerId?: number }) {
  const [open, setOpen] = useState(false);
  const [all, setAll] = useState(false);
  const { nav } = useNav();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);
  const g = gs();
  const club = clubId ? g.clubs[clubId] : undefined;
  const rivals = club?.league ? Object.values(g.clubs).filter((c) => c.league === club.league).sort((a, b) => a.short.localeCompare(b.short, t('cl.locale'))) : [];
  const go = (r: Route) => { setOpen(false); nav(r); };
  return (
    <div className="cx-menu" ref={ref}>
      <button className="cx-menu-btn" aria-label={t('cl.menu')} title={t('cl.menu')} onClick={() => { setAll(false); setOpen(!open); }}>▸</button>
      {open && (playerId !== undefined && club && !all ? (
        // på en spillerside (CM 01/02): holdkammeraterne i nummerrækkefølge
        <div className="cx-menu-pop cx-menu-clubs" role="menu">
          {Object.values(g.players).filter((p) => p.club === club.id).sort((a, b) => (a.number ?? 99) - (b.number ?? 99) || a.last.localeCompare(b.last)).map((p) => (
            <button key={p.id} role="menuitem" className={p.id === playerId ? 'on' : ''} onClick={() => go({ name: 'player', id: p.id })}>{p.number ? `${p.number}. ` : ''}{`${p.first} ${p.last}`.trim()}</button>
          ))}
          <div className="cx-drop-sep" />
          <button role="menuitem" onClick={() => go(club.id === g.userClub ? { name: 'squad' } : { name: 'club', id: club.id })}>{club.name}</button>
          {rebornOn('menus') && <button role="menuitem" onClick={() => setAll(true)}>{t('cl.menu.all')}</button>}
        </div>
      ) : rivals.length && !all ? (
        <div className="cx-menu-pop cx-menu-clubs" role="menu">
          {rivals.map((c) => (
            <button key={c.id} role="menuitem" className={c.id === clubId ? 'on' : ''} onClick={() => go(c.id === g.userClub ? { name: 'squad' } : { name: 'club', id: c.id })}>{c.short}</button>
          ))}
          <div className="cx-drop-sep" />
          <button role="menuitem" disabled={!leaguePlayed(g, club!.id)} onClick={() => go({ name: 'competitions', id: club!.league })}>{compName(g.leagues[club!.league]?.name)}</button>
          <button role="menuitem" onClick={() => go({ name: 'nation', id: club!.nation })}>{natName(g.nations[club!.nation]?.name)}</button>
          {rebornOn('menus') && <div className="cx-drop-sep" />}
          {rebornOn('menus') && <button role="menuitem" onClick={() => setAll(true)}>{t('cl.menu.all')}</button>}
        </div>
      ) : (
        <div className="cx-menu-pop" role="menu">
          {MENU.map(([gr, ks]) => {
            const shown = ks.filter((k) => allowedFn(k) && !(authentic() && AUTH_HIDDEN.has(k)));
            if (!shown.length) return null;
            return (
              <div key={gr} className="cx-menu-group">
                <div className="cx-menu-head">{t(gr)}</div>
                {shown.map((k) => <button key={k} role="menuitem" onClick={() => go({ name: k })}>{t(`nav.${k}`)}</button>)}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/**
 * Skærmhovedet i klassisk stil: titelbjælke, hub-faner og en værktøjslinje med skærmens egne kontroller.
 * Har hubben ingen faner, fylder skærmens egne faner (Tabs i Head) hovedfanerækken.
 */
export function ClassicHead({ title, children, action, menu, club }: { title: ReactNode; children?: ReactNode; action?: ReactNode; menu?: boolean;
  /** skærmen hører til denne klub (farver og logo) – fx budskærmen, der har køberens egen titelbjælke (CM 01/02 0x8e9760) */
  club?: number }) {
  const { route } = useNav();
  const setup = useSetup();
  const slots = useClassicSlots();
  const g = gs();
  const hub = HUBS[route.name];
  const text = club === undefined && hub?.title ? hub.title(g, route, title) : title;
  // klubbens farvetema: skærme uden egen klub (nyheder, manager, hjælp …) bruger ens egen klubs farver
  const own2 = hub?.colors?.(g, route);
  const col = club !== undefined ? titleColors(club || undefined) : own2 ? { ...own2, neutral: false } : titleColors(hub?.club ? hub.club(g, route) : g.userClub || undefined);
  // klubbens logo i titelbjælken (kun på klubbens egne skærme)
  const logoClub = club !== undefined ? club || undefined : hub?.club ? hub.club(g, route) : undefined;
  const logoNation = club !== undefined ? undefined : hub?.nation?.(g, route);
  // turneringens logo (spillerønske – ikke i originalen): ligaskærmen og kampdagen
  const compId = route.name === 'competitions' ? shownComp(route) ?? g.clubs[g.userClub]?.league
    : route.name === 'matchday' ? (() => { const { comps } = matchDayComps(g, Number(route.id)); return comps[Math.min(Number(route.state?.mdi ?? 0), comps.length - 1)]; })()
    : undefined;
  const comp = compId ? g.comps[compId] : undefined;
  const compUrl = comp && titleLogo() ? compLogoUrl(compId, realCompName(comp.name)) ?? (comp.nation === -1 && /europa|uefa cup/i.test(comp.name) ? compLogoUrl('UEFA', undefined) : null) : null;
  const plain = hub?.plain?.(route);
  const tabs = plain ? [] : itemsFor(hub?.tabs, g, route, allowedFn);
  // klubbens nederste knapper har ▸ som i CM 01/02
  const sub = plain ? [] : itemsFor(hub?.sub, g, route, allowedFn).map((it) => (hub?.sub === CLUB_SUB ? { ...it, arrow: true } : it));
  const promote = !tabs.length;
  // stil hovedfanerækken til rådighed for skærmens egne faner (kun når hubben ikke har sine egne)
  const setTabs = slots?.setTabs;
  // stabil ref-callback: ellers kaldes den ved hver render (null → element) og giver en render-løkke
  const slotRef = useCallback((el: HTMLDivElement | null) => { setTabs?.(promote ? el : null); }, [setTabs, promote]);
  return (
    <div className="cx-head">
      <div className={`cx-title ${col.neutral ? 'neutral' : ''} ${(col as { free?: boolean }).free ? 'cx-title-free' : ''}`} style={{ background: col.bg, color: col.fg, ['--tb' as string]: col.bg }}>
        {/* CM 01/02: ▸-menuen findes kun på klubbens skærme og spillerprofilen – ikke på nyheder, Board Confidence, Find, søgning, transfers,
            historik eller spillerens handlingssider (menu={false}) */}
        {menu !== false && (hub?.tabs === CLUB_TABS || route.name === 'player') && <TitleMenu clubId={hub?.club ? hub.club(g, route) : undefined} playerId={route.name === 'player' && route.id !== undefined ? Number(route.id) : undefined} />}
        {logoClub ? <span className="cx-title-logo"><Crest id={logoClub} size={44} />{titleLogo() && <KitBrand club={logoClub} />}</span> : logoNation !== undefined ? <span className="cx-title-logo"><NationCrest nation={logoNation} size={44} /></span> : compUrl ? <span className="cx-title-logo"><img src={compUrl} alt="" width={44} height={44} style={{ objectFit: 'contain' }} /></span> : null}
        <h2>{text}</h2>
        {action ? <div className="cx-action">{action}</div> : setup && hub?.sub === CLUB_SUB ? <div className="cx-action"><button className="cx-take" onClick={setup.takeControl} data-take>{t('cxs.takeControl')}</button></div>
          // CM 01/02 0x482a40: "Invite Club" på en anden klubs skærm, mens en venskabskamp/turné venter på en modstander
          : !setup && hub?.sub === CLUB_SUB && logoClub && friendlyInviteFor(g, logoClub) ? <div className="cx-action"><button className="cx-take cx-invite-club" onClick={() => void friendlyInvite(g, logoClub)}>{t('cl.fr.inviteClub')}</button></div>
          // 0x482c9e: "Apply for Job" (0x65), når klubben ingen manager har og kan styres (0x53ca90 = 0, 0x544820)
          : !setup && hub?.sub === CLUB_SUB && logoClub && canApplyForJob(g, logoClub) ? <div className="cx-action"><button className="cx-take cx-apply-job" onClick={() => void applyJobAsk(g, logoClub)}>{t('cl.cl.applyJob')}</button></div>
          : null /* Print er fjernet overalt (ejerens ønske 13/11) */}
      </div>
      {tabs.length ? <ButtonRow items={tabs} className="cx-tabrow" /> : <div className="cx-tabslot" ref={slotRef} />}
      {children && <div className="cx-tools">{children}</div>}
      <ClassicSub items={sub} />
    </div>
  );
}


// ---------- datofeltet i venstre-kolonnen ----------

/** "Lørdag" / "15.8.01" */
export function classicDate(iso: string): [string, string] {
  const d = new Date(`${iso}T12:00:00`);
  const day = d.toLocaleDateString(t('cl.locale'), { weekday: 'long' });
  return [day.charAt(0).toUpperCase() + day.slice(1), `${d.getDate()}.${d.getMonth() + 1}.${String(d.getFullYear()).slice(2)}`];
}

// ---------- rullemenu i klassisk stil (View, Sort By, Filter, Action …) ----------

export type DropItem =
  | { key: string; label: ReactNode; onClick: () => void; checked?: boolean; disabled?: boolean; title?: string; danger?: boolean }
  | { key: string; head: string }
  | { key: string; sep: true }
  /** undermenu (▸) – åbnes ved siden af, når man peger på den (som Competitions-menuen i CM 01/02) */
  | { key: string; label: ReactNode; sub: DropItem[] };

/** +/-knap som originalens: holdes musen (eller fingeren) nede, gentages handlingen efter ~400 ms og derefter hurtigere (hold-to-repeat) */
export function CxPm({ onClick, disabled, className = 'cx-pm', children, ...rest }: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> & { onClick?: () => void }) {
  const fn = useRef(onClick);
  fn.current = onClick;
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stop.current?.(), []);
  useEffect(() => { if (disabled) stop.current?.(); }, [disabled]);
  const down = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled || (e.pointerType === 'mouse' && e.button !== 0)) return;
    stop.current?.();
    fn.current?.();
    let ticks = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tick = () => { fn.current?.(); ticks++; timer = setTimeout(tick, ticks > 12 ? 40 : ticks > 5 ? 80 : 150); };
    timer = setTimeout(tick, 400);
    const end = () => { if (timer) clearTimeout(timer); timer = undefined; window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end); stop.current = null; };
    window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
    stop.current = end;
  };
  // tastaturet (Enter/mellemrum) giver et klik uden pegepind – musen/fingeren er allerede håndteret af pointerdown
  const key = (e: React.MouseEvent<HTMLButtonElement>) => { if (e.detail === 0 && !disabled) fn.current?.(); };
  return <button {...rest} className={className} disabled={disabled} onPointerDown={down} onClick={key} onContextMenu={(e) => e.preventDefault()}>{children}</button>;
}


/** Knap med ▾ og en pop op-liste; lukker ved klik udenfor eller Escape */
export function CxDrop({ label, items, align = 'left', className = '', btn, caret = true, fixed = false }: {
  label: ReactNode; items: DropItem[]; align?: 'left' | 'right'; className?: string;
  /** ekstra egenskaber til knappen (fx draggable og drop-hændelser) */
  btn?: ButtonHTMLAttributes<HTMLButtonElement> & { 'data-pid'?: number };
  caret?: boolean;
  /** listen placeres fast på skærmen ud for knappen (når knappen sidder i en kolonne, der kan rulle) */
  fixed?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  // CM 01/02: undermenuens pil står på den side, undermenuen åbner til – ▸ yderst til højre, ◂ til venstre, når der ikke er plads til højre
  const [subLeft, setSubLeft] = useState(false);
  const [pos, setPos] = useState<CSSProperties | undefined>();
  // åbne undermenuer: nøgle og placering pr. niveau
  const [path, setPath] = useState<{ key: string; style: CSSProperties }[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  const toggle = () => {
    // åbn opad, når knappen sidder langt nede på skærmen
    const r = ref.current?.getBoundingClientRect();
    setUp(!!r && r.bottom > window.innerHeight * 0.58);
    if (r && ref.current?.matches('.cx-action .cx-act')) {
      const bottom = document.querySelector('.shell.cx .cx-foot')?.getBoundingClientRect().top ?? window.innerHeight;
      ref.current.style.setProperty('--action-room', `${bottom - r.bottom - 8}px`);
    }
    if (fixed && r) {
      const narrow = window.innerWidth < 760;
      // ingen plads til højre (fx Edit yderst til højre): listen åbner under knappen, højrestillet
      // maxHeight: listen skal kunne rulles helt inden for skærmen (brugerønske #10 – lange udtagelseslister)
      const H = window.innerHeight;
      // mobil: bundbjælken/fodlinjen dækker nederste del – listen skal ende over den
      const Hm = window.matchMedia('(max-width: 860px) and (min-height: 501px), (max-height: 500px) and (orientation: landscape)').matches ? Math.min(H, (document.querySelector('.shell.cx .cx-foot')?.getBoundingClientRect().top ?? H) - 4) : H;
      setPos(narrow || r.right + 230 > window.innerWidth
        ? { position: 'fixed', top: r.bottom + 2, left: Math.max(4, Math.min(narrow ? r.left : r.right - 220, window.innerWidth - 220)), maxHeight: Hm - r.bottom - 10 }
        : r.bottom > H * 0.58 ? { position: 'fixed', left: r.right + 4, bottom: H - r.bottom, top: 'auto', maxHeight: r.bottom - 8 } : { position: 'fixed', left: r.right + 4, top: r.top, maxHeight: Hm - r.top - 8 });
    }
    if (r) {
      const narrow = window.innerWidth < 760;
      const popL = fixed ? (narrow || r.right + 230 > window.innerWidth ? Math.max(4, Math.min(narrow ? r.left : r.right - 220, window.innerWidth - 220)) : r.right + 4) : align === 'right' ? r.right - 180 : r.left;
      setSubLeft(popL + 180 + 220 > window.innerWidth);
    }
    setPath([]);
    setOpen(!open);
  };
  const openSub = (depth: number, key: string, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    const low = r.top > window.innerHeight * 0.55;
    // undermenuen åbner til venstre, når der ikke er plads til højre
    const style: CSSProperties = { position: 'fixed', left: r.right + 220 > window.innerWidth ? Math.max(4, r.left - 220) : r.right, ...(low ? { bottom: window.innerHeight - r.bottom, top: 'auto' } : { top: r.top }) };
    setPath((p) => [...p.slice(0, depth), { key, style }]);
    // På telefonen ligger spillerens undermenu i den rullende Action-liste.
    // Compare Players ligger sidst og kan ellers folde ud under den synlige del.
    if (el.closest('.cx-action .cx-act')) requestAnimationFrame(() => {
      const sub = el.nextElementSibling, pop = el.closest('.cx-drop-pop');
      if (!sub || !pop || getComputedStyle(sub).position !== 'static') return;
      const box = pop.getBoundingClientRect();
      const dy = Math.min(el.getBoundingClientRect().top - box.top, sub.getBoundingClientRect().bottom - box.bottom + 4);
      if (dy > 0) pop.scrollTop += dy;
    });
  };
  const list = (its: DropItem[], depth: number): ReactNode => its.map((it) => 'head' in it ? <div key={it.key} className="cx-menu-head">{it.head}</div>
    : 'sep' in it ? <div key={it.key} className="cx-drop-sep" />
    : 'sub' in it ? (
      <div key={it.key} className="cx-drop-subwrap">
        <button role="menuitem" aria-haspopup="menu" aria-expanded={path[depth]?.key === it.key} className={`cx-drop-subbtn ${path[depth]?.key === it.key ? 'on' : ''}`}
          onMouseEnter={(e) => openSub(depth, it.key, e.currentTarget)} onClick={(e) => openSub(depth, it.key, e.currentTarget)}>
          <span className="cx-drop-check" />{it.label}<span className="cx-drop-arrow">▸</span>
        </button>
        {path[depth]?.key === it.key && <div className="cx-drop-pop cx-drop-sub" role="menu" style={path[depth].style}>{list(it.sub, depth + 1)}</div>}
      </div>
    )
    : <button key={it.key} role="menuitemcheckbox" aria-checked={!!it.checked} className={`${it.checked ? 'on' : ''} ${it.danger ? 'danger' : ''}`} disabled={it.disabled} title={it.title}
        onMouseEnter={() => setPath((p) => p.slice(0, depth))}
        onClick={() => { setOpen(false); it.onClick(); }}><span className="cx-drop-check">{it.checked ? '✓' : ''}</span>{it.label}</button>);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    // en fast liste hører til knappen: ruller siden/kolonnen bag den, lukker den (ellers svæver den løsrevet)
    const scrolled = (e: Event) => {
      if (!fixed || ref.current?.contains(e.target as Node)) return;
      // I mobilens åbne menuark er listen statisk og ruller med knappen.
      if (e.target === ref.current?.closest('.cx-mob-open > .cx-mobmenu')) return;
      setOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    // en besked/dialog (Team Selection, Please Confirm …) eller optaget-tilstand, der dukker op, mens listen er åben, lukker den
    // (ellers ligger listen i sidebjælkens filter-stakkontekst BAG dialogen, så kun dens kant ses)
    const cover = () => document.querySelectorAll('.cx-dlg, .cx-winbox-bg, .cxs-pop, .shell.cx.cx-busy').length;
    const base = cover();
    const covered = () => {
      if (ref.current?.closest('.cx-dlg, .cx-winbox-bg, .cxs-pop')) return;
      if (cover() > base) setOpen(false);
    };
    const mo = new MutationObserver(covered);
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    window.addEventListener('scroll', scrolled, true);
    return () => { mo.disconnect(); document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc); window.removeEventListener('scroll', scrolled, true); };
  }, [open, fixed]);
  return (
    <div className={`cx-drop ${className}`} ref={ref}>
      <button {...btn} className={`cx-drop-btn ${btn?.className ?? ''}`} aria-haspopup="menu" aria-expanded={open} onClick={toggle}>
        <span>{label}</span>{caret && <span className="cx-drop-caret">▾</span>}
      </button>
      {open && (
        <div className={`cx-drop-pop ${align} ${up && !fixed ? 'up' : ''} ${subLeft ? 'sub-left' : ''}`} role="menu" style={fixed ? pos : undefined}>
          {list(items, 0)}
        </div>
      )}
    </div>
  );
}
