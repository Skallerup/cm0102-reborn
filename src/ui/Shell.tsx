import { BoardScreen } from './screens/Board';
import { NewsPrompt, useNewsPrompt } from './Login';
import { SaveGameClassic } from './SaveGameClassic';
import type { GameState, HolidaySettings } from '../game/types';
import type { Route } from './core';
import { addDays, daysBetween } from '../game/dates';
import { hasMatchWithin60, holidaySelection, holidayToggle } from '../game/cmHoliday';
import { International } from './screens/International';
import { stopVoice } from '../online/voice';
import { RoomChat } from './RoomChat';
import { draftRoundLabel } from './Draft';
import { DraftLeagueScreen } from './Draft';
import { Head } from './screens/common';
import { ProfileScreen } from './screens/Profile';
import { BugReportButton } from './Community';
import { CommunityHub, type HubTab } from './CommunityHub';
import { firstPhoto, rememberBackdrop } from './StartBackdrop';
import { cmDatabase } from '../game/newgame';
import { CommunityDialog, RebornSide, findLegend } from './RebornSide';
import { APP_VERSION } from './changelogData';
import { askConfirm, askNotice } from './confirm';
import { RSV_COMP } from '../game/cmReserveMatches';
import { ClassicManagerHistory } from './screens/ManagerHistoryClassic';
import { Fragment, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { flushAutosave, forgetLast, getLast, saveGame, scheduleAutosave } from '../game/save';
import { runUntil, watchedDay } from '../game/sim';
import { DaySavePending, DayUpdateRequired, GameRunError, runDays, dayWorkerWhy } from './dayRunner';
import { staleBuildNotice } from './UpdateToast';
import { markContinue, endContinue, noteContinueDay } from '../online/continueTrace';
import { sealWorkerSave } from '../game/workerSave';
import { reportError } from '../online/errors';
import { realCompName, setCompEra } from '../i18n/comps';
import { authentic, origLogic } from '../game/rules';
import { cmTimeOfDay } from '../game/cmCalendar';
import { compLogoUrl } from './logos';
import { isOriginal2001 } from '../game/rules2001';
import { intlDayResults } from '../game/international';
import { gs, hasGame, notify, previewInfo, setGame, subscribe } from '../game/state';
import { cmActive, cmScoutLogic } from '../game/cmPlayerData';
import { cmFinOn } from '../game/cmFinance';
import { compName, dateFmt, money, setCashStyle, setMoneyRounding, t } from '../i18n';
import { Crest } from './components';
import { Icon } from './icons';
import { ClassicLobby, Lobby, OnlineControls, onlineSimLabel } from './Online';
import { closeSession, session } from '../online/client';
import { submitPending } from '../online/rank';
import { focusNews } from './inboxFocus';
import { newsDue } from './screens/newsRespond';
import { teamSelectionProblem } from '../game/teamSelection';
import { matchSquadIds, preMatchWarnings } from '../game/preMatchCheck';
import { act } from '../game/actions';
import { setScrollElement, useGame, useNav, type ScreenName } from './core';
import { Inbox } from './screens/Inbox';
import { Squad } from './screens/Squad';
import { PlayerScreen } from './screens/PlayerScreen';
import { Tactics } from './screens/Tactics';
import { ClubTacticsView } from './screens/TacticsClassic';
import { Training } from './screens/Training';
import { Fixtures } from './screens/Fixtures';
import { Competitions, UefaCoefficients } from './screens/Competitions';
import { TransferRules } from './screens/TransferRules';
import { Transfers } from './screens/Transfers';
import { Scouting } from './screens/Scouting';
import { StaffScreen } from './screens/Staff';
import { Finance } from './screens/Finance';
import { ClubScreen } from './screens/Club';
import { Assistant, ComparePage } from './screens/Assistant';
import { MatchScreen } from './screens/Match';
import { ReportScreen } from './screens/Report';
import { showLiveMatchSide } from './matchSideMode';
import { PlayedMatchClassic } from './screens/PlayedMatchClassic';
import { NoRecentMatchesClassic } from './screens/NoRecentMatchesClassic';
import { ReserveMatchClassic } from './screens/ReserveMatchClassic';
import { History } from './screens/History';
import { Awards } from './screens/Awards';
import { AwardsClassic } from './screens/AwardsClassic';
import { cmAwOn } from '../game/cmAwards';
import { Jobs } from './screens/Jobs';
import { Options } from './screens/Options';
import { PressScreen } from './screens/Press';
import { RankingScreen } from './screens/Ranking';
import { ManagersScreen } from './screens/Managers';
import { unreadChat } from '../game/chat';
import { HelpScreen } from './help';
import { VersionButton } from './Changelog';
import { prefetchArticles } from './aiArticle';
import { applyTheme, isRetro, chromeRetro, setThemeClub } from './theme';
import { backgroundUrl, bgPack, clubBgUrl, clubPackUrl, loadClubPacks, compBgUrl, eveningFixture, genericMatchdayUrl, loadScreenBgs, loadStadiumBgs, matchdayBgUrl, miscBgUrl, nationBgUrl, sundayLeague, bgSet, loadOriginalBgs, originalBgUrl, originalBgsReady, photoFallbacks } from './backgrounds';
import { MultiplayerSideButtons } from './MultiplayerPanel';
import { CompetitionsMenu, NationsClubsMenu, FindMenu, GameOptionsMenu, ManagerMenu, bgChanges, modernBackgrounds, stadiumBackgrounds } from './classicOptions';
import { ClassicFind } from './screens/FindClassic';
import { ClassicNation } from './screens/NationClassic';
import { IntlDay, MatchDay } from './screens/MatchDayClassic';
import { ClassicClubHistory } from './screens/ClubHistoryClassic';
import { ClassicNations } from './screens/NationsClassic';
import { ClassicHallOfFame, ClassicSelectedLeagues } from './screens/GameOptionsClassic';
import { useSetup, SetupSide } from './setupCtx';
import { ClassicSlotCtx, CxDrop, setFootSlot, useClassicFootActive, classicDate, setClassicAllowed, useClassicDialogOpen, useClassicMatchSideState, useClassicNextAction, titleColors, useClassicDialog, classicContinue, cxLongDate, shownComp } from './classic';
import { canInstall, installApp, notifyAskable, notifyEnabled, notifyUser, onInstallChange, setNotify } from './notify';
import { newsTitle } from './screens/common';

/** Nyheder der giver en browser-notifikation */
const NOTIFY_KEYS = ['window.opened', 'window.deadlineDay', 'window.closingTomorrow', 'transfer.incomingBid', 'transfer.bidAccepted', 'transfer.bidCountered', 'auction.', 'signing.', 'staff.bid', 'job.invite', 'news.jobOffer', 'board.sacked', 'board.warning', 'jab.received', 'bet.proposed', 'chat.news', 'trophy.board', 'will.complain'];

const MENU: [ScreenName, string][] = [
  ['inbox', 'nav.inbox'], ['squad', 'nav.squad'], ['tactics', 'nav.tactics'], ['training', 'nav.training'],
  ['fixtures', 'nav.fixtures'], ['competitions', 'nav.competitions'], ['international', 'nav.international'], ['transfers', 'nav.transfers'], ['scouting', 'nav.scouting'],
  ['assistant', 'nav.assistant'], ['staff', 'nav.staff'], ['finance', 'nav.finance'], ['club', 'nav.club'], ['board', 'nav.board'],
];
const MENU2: [ScreenName, string][] = [['community', 'nav.community'], ['profile', 'nav.profile'], ['ranking', 'nav.ranking'], ['awards', 'nav.awards'], ['history', 'nav.history'], ['jobs', 'nav.jobs'], ['help', 'nav.help'], ['options', 'nav.options']];
/** Menuen i grupper (indbakken står altid øverst, hjælp og indstillinger nederst) */
const GROUPS: { key: string; items: ScreenName[] }[] = [
  { key: 'team', items: ['squad', 'tactics', 'training', 'assistant'] },
  { key: 'matches', items: ['draft', 'fixtures', 'competitions', 'international'] },
  { key: 'market', items: ['transfers', 'scouting'] },
  { key: 'club', items: ['club', 'board', 'finance', 'staff'] },
  { key: 'manager', items: ['profile', 'ranking', 'awards', 'history', 'jobs'] },
  { key: 'community', items: ['community'] },
];
const ALL_ITEMS = { ...Object.fromEntries([...MENU, ...MENU2]), draft: 'nav.draft' } as Record<ScreenName, string>;
const DRAFT_SCREENS: ScreenName[] = ['inbox', 'squad', 'tactics', 'assistant', 'draft', 'fixtures', 'competitions', 'community', 'help', 'options', 'managers'];
/** (24/11) Save and quit: kunne spillet ikke gemmes (fuld disk, "Failed to write blobs"), lukkes det ikke uden spørgsmål – ellers er fremdriften
 *  siden sidste gem tabt (beskeden med Eksport er allerede vist af storageGuard) */
async function saveBeforeQuit(): Promise<boolean> {
  try { await saveGame({ cloud: true }); return true; }
  catch { return askConfirm(t('storage.quitUnsaved'), { danger: true }); }
}

export const GROUP_KEY = 'cm-nav-closed';
// Standard: kun "Holdet" er foldet ud ved spilstart (resten huskes derefter)
export const NAV_CLOSED_DEFAULT = ['matches', 'market', 'club', 'manager', 'community'];
const UNEMPLOYED: ScreenName[] = ['find', 'community', 'profile', 'inbox', 'competitions', 'jobs', 'history', 'options', 'transfers', 'awards', 'ranking', 'help', 'managers', 'nation', 'international', 'coefficients', 'clubhistory', 'nations', 'leagues', 'fiforules'];

/** Spillere på holdet eller bænken, der ikke kan spille (CM 01/02 Team Selection) – teksten, eller null */
function selectionProblems(): string | null {
  const g = gs();
  const tac = g.tactic;
  if (!tac) return null;
  const ids = [...tac.lineup, ...tac.bench].filter(Boolean);
  // 0x7260f0: den første grund (landshold, ikke til rådighed, 0x8cf5e0's kode, karantæne, skade, arbejdstilladelse – game/teamSelection.ts)
  const pf = g.pendingFixture ? g.fixtures[g.pendingFixture] : undefined;
  const sel = teamSelectionProblem(g, g.userClub, pf, ids);
  if (!sel) return null;
  // 0x7272cd: holdarkets grænse – 0x8cf880's tekst (kan være tom: kampen stopper alligevel, 0x8cfac5)
  if (sel.quota) return sel.quota.keys.map((k) => t(k, { n: sel.quota!.n, limit: sel.quota!.limit, age: sel.quota!.age })).join('').trim() || ' ';
  const n = sel.ids.map((id) => g.players[id]).filter(Boolean).map((p) => `${p.first} ${p.last}`.trim());
  // 0xa17b40 "<1> and <2>", 0xa17af4 "<liste>, <spiller>", 0xa17b18 "<liste>, and <spiller>"
  const names = n.length === 1 ? n[0] : n.length === 2 ? t('cl.mt.sel.list2', { a: n[0], b: n[1] })
    : t('cl.mt.sel.listN', { list: n.slice(0, -1).join(', '), p: n.at(-1)! });
  return t(`cl.mt.sel.${sel.key}${n.length > 1 ? 'N' : '1'}`, { names });
}


/** Tal som ord (0x90c520, flag 1: zero … twenty) */
const numWord = (n: number) => { const w = t('cl.mt.w.num').split('|'); return w[n] ?? String(n); };
/** "<1> and <2>" / "<liste>, and <spiller>" (0xa17b40/0xa17b18) */
function nameList(ids: number[]): string {
  const g = gs();
  const n = ids.map((id) => g.players[id]).filter(Boolean).map((p) => `${p.first} ${p.last}`.trim());
  return n.length === 1 ? n[0] : n.length === 2 ? t('cl.mt.sel.list2', { a: n[0], b: n[1] }) : t('cl.mt.sel.listN', { list: n.slice(0, -1).join(', '), p: n.at(-1)! });
}
/** CM 01/02 0x727450: advarslerne før "Proceed to the match ?" (anfører, dødboldsskytter, udskiftere), hver adskilt af en tom linje */
function preMatchLines(w: NonNullable<ReturnType<typeof preMatchWarnings>>): string[] {
  const out: string[] = [];
  if (w.captain) out.push(t('cl.mt.w.cap', { p: nameList([w.captain]) }));
  if (w.takers.length) out.push(t(w.takers.length > 1 ? 'cl.mt.w.takeN' : 'cl.mt.w.take1', { p: nameList(w.takers) }));
  if (w.subsFew !== null) out.push(t(w.subsFew === 0 ? 'cl.mt.w.subs0' : w.subsFew === 1 ? 'cl.mt.w.subs1' : 'cl.mt.w.subsN', { n: numWord(w.subsFew), max: numWord(w.named) }));
  if (w.subsOut) out.push(t(w.subsOut === 1 ? 'cl.mt.w.so1' : 'cl.mt.w.soN', { n: numWord(w.subsOut) }));
  return out;
}

/** venter, til browseren har tegnet en ramme (rAF → næste opgave); i en skjult fane kommer rAF ikke – så højst 100 ms */
const painted = () => new Promise<void>((res) => {
  let done = false;
  const fin = () => { if (!done) { done = true; res(); } };
  requestAnimationFrame(() => setTimeout(fin, 0));
  setTimeout(fin, 100);
});

// mobil (classicMobile.css): Menu-/News-knapperne og menuarket findes kun i DOM'en, når mobil-layoutet er aktivt (skrivebordets DOM er uændret)
const MOBILE_Q = '(max-width: 860px) and (min-height: 501px), (max-height: 500px) and (orientation: landscape)';
const subMobile = (cb: () => void) => { const m = window.matchMedia(MOBILE_Q); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb); };
const getMobile = () => window.matchMedia(MOBILE_Q).matches;

export function Shell() {
  const g = useGame()!;
  // nyt-spil-forløbet (ClassicStart.tsx): klubbens ægte skærme i Select Team – startforløbets sidebjælke og Back/Next
  const setup = useSetup();
  // 2001-databasen: CM's egne turneringsnavne på engelsk, ellers de rigtige ("Premier League")
  // ægte tilstand: originalens navne for sæsonen (FA Premier League 2001/02)
  setCompEra(isOriginal2001(), authentic() ? g.season : 0);
  const { route, nav, back, canBack, forward, canForward } = useNav();
  const cxNext = useClassicNextAction();
  const footActive = useClassicFootActive();
  // kampdage (optakt, kamp, rapport): hjemmeholdets stadion som baggrund, som i CM 01/02 – ikke ved finaler på neutral bane
  const [, setStadiumsReady] = useState(0);
  const venueFix = (route.name === 'match' || route.name === 'matchday' || route.name === 'report') ? g.fixtures?.[Number((route as { id?: number }).id)] : undefined;
  // standardsættet (originalens billeder) bruger ikke stadionbilleder på kampdage – det gør de andre sæt
  const origBg = chromeRetro() && bgSet() === 'original' && !bgPack();
  const venue = venueFix && venueFix.stage !== 'F' && stadiumBackgrounds() && !origBg ? g.clubs[venueFix.home]?.stadium : undefined;
  const matchDay = !!venueFix && stadiumBackgrounds() && !origBg;
  // aftenkamp: midtuge og europæiske kampe spilles i projektørlys (billedet mørkes og køles i CSS – .cx-night/.mbg-night)
  const night = matchDay && !!venueFix && eveningFixture(venueFix.date ?? g.date, g.comps[venueFix.comp]?.type === 'continental');
  // på selve kampskærmen styres kampen derinde – "Til kampen"/"Næste kamp" giver ingen mening dér
  const inMatch = route.name === 'match' && !!g.pendingFixture && (route as { id?: number }).id === g.pendingFixture;
  const [menuOpen, setMenuOpen] = useState(false);
  // mobil (classicMobile.css): Menu-knappen i bundbaren åbner sidebjælkens menuer som et fuldt ark; lukkes ved skærmskift
  const mobile = useSyncExternalStore(subMobile, getMobile, () => false);
  const [mobMenu, setMobMenu] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);
  useEffect(() => { setMobMenu(false); }, [route.name]);
  // bundbjælkens højde (stående mobil): menuarket slutter lige over den, uanset om nyhedsrækken vises
  useEffect(() => {
    const el = document.querySelector<HTMLElement>('.shell.cx .cx-side'); if (!el) return;
    const set = () => document.documentElement.style.setProperty('--cx-bar', `${el.offsetHeight}px`);
    set();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(set); ro.observe(el);
    return () => ro.disconnect();
  });
  const [running, setRunning] = useState<string | null>(null);
  // brøkdelen af den dag, der regnes (dagens Web Worker – ui/dayRunner.ts): bjælken bevæger sig også inden for en lang dag
  const [runFrac, setRunFrac] = useState(0);
  // hvad dagen laver lige nu (fase + kampe i/n) – vises i bjælken, så den aldrig ser frosset ud
  const [runPhase, setRunPhase] = useState<{ phase: string; i?: number; n?: number } | null>(null);
  // sæsonskiftet (1/7) er én tung dag uden delfremdrift: bjælken fortæller, hvad der sker, mens den kører
  const [runNote, setRunNote] = useState<string | null>(null);
  const spanRef = useRef({ start: '', end: '' });
  const [toast, setToast] = useState('');
  const [winNote, setWinNote] = useState<{ head: string; text: string } | null>(null);
  const stopRef = useRef(false);
  // (30/11) som i originalen: et klik/tastetryk HVOR SOM HELST under Continue Game afbryder kørslen efter den dag, der er i gang; klikket udføres bagefter
  const pendingClickRef = useRef<{ el: Element | null; x: number; y: number } | null>(null);
  // kun en kørsel, brugeren selv startede (Continue Game/ferie), kan afbrydes af et klik – korte interne kørsler (Til kampen, gem, svar) er stadig låst
  const userRunRef = useRef(false);
  const [userRun, setUserRun] = useState(false);
  const onHolidayRef = useRef(false);
  const holidaySetRef = useRef<HolidaySettings>({});
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => { setScrollElement(mainRef.current); return () => setScrollElement(null); }, []);
  // mobil (moderne tema): topbjælken foldes sammen, når der rulles ned, og kommer tilbage ved rul op/øverst (hysterese + pause efter skift mod flimmer)
  useEffect(() => {
    const el = mainRef.current, shell = el?.parentElement;
    if (!el || !shell) return;
    const mq = window.matchMedia('(max-width: 860px)');
    let last = el.scrollTop, anchor = last, down = true, folded = false, lock = 0;
    const set = (v: boolean) => { folded = v; if (v) shell.setAttribute('data-fold', ''); else shell.removeAttribute('data-fold'); lock = Date.now() + 400; };
    const onScroll = () => {
      const y = el.scrollTop;
      if (!mq.matches) { if (folded) set(false); last = anchor = y; return; }
      if (Date.now() < lock) { last = anchor = y; return; }
      if (y !== last && (y > last) !== down) { down = y > last; anchor = last; }
      if (!folded && down && y > 140 && y - anchor > 40) set(true);
      else if (folded && (y < 24 || (!down && anchor - y > 40))) set(false);
      last = y;
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => { el.removeEventListener('scroll', onScroll); shell.removeAttribute('data-fold'); };
  }, []);
  useLayoutEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = route.scroll ?? 0;
  }, [route]);
  const club = session() && !session()!.inGame ? undefined : g.clubs[g.userClub];
  const unread = g.news.filter((n) => !n.read).length;
  const chatUnread = (g.humans ? unreadChat() : 0) + (session()?.unreadChat() ?? 0);
  const unreadImportant = g.news.filter((n) => !n.read).length;
  // hvilke skærme er tilgængelige, og hvilke har et mærke (bruges af både sidemenuen og CM-navigationen)
  const allowed = (k: ScreenName) => (g.draft ? DRAFT_SCREENS.includes(k) : k !== 'draft' && (!!g.userClub || UNEMPLOYED.includes(k)));
  const badge = (k: ScreenName) => (k === 'inbox' && unread > 0 ? <span className="badge">{unread}</span>
    : k === 'transfers' && g.offers.some((o) => o.status === 'pending' && o.seller === g.userClub) ? <span className="badge">!</span>
    : k === 'jobs' && g.jobOffers.length > 0 ? <span className="badge">{g.jobOffers.length}</span> : null);
  // klassisk tema: fast venstre-kolonne, titelbjælke + faner pr. skærm og en bred Tilbage/Frem-bjælke
  // klassisk tema også som arbejdsløs (men ikke i online-lobbyen, hvor der endnu ikke er en verden)
  const cmNav = chromeRetro() && !g.draft && !(session() && !session()!.inGame);
  // originalens økonomi (2001-verdenen og nye CM-spil i ægte tilstand, cmFinOn): beløbene vises rundet som i originalen (Cash 0x4426e0)
  setMoneyRounding(cmActive(g) || cmFinOn(g));
  // klassisk udseende: alle beløb som originalens cash_format_money 0x441c10 (flag pr. skærm – se moneyCm i i18n)
  setCashStyle(chromeRetro());
  const dialogOpen = useClassicDialogOpen();
  const [holiday, setHoliday] = useState<boolean | null>(null);
  const [saveOpen, setSaveOpen] = useState(false);
  // CM 01/02: på ferie spørger et klik HVOR SOM HELST "Return from holiday ?" (ikke kun den grå bjælke). Kørslen stopper, og svarer man
  // No, fortsætter ferien. Klik i selve spørgsmålet (.cx-confirm) går igennem.
  const askingHolidayRef = useRef(false);
  const finishHoliday = (r: Awaited<ReturnType<typeof runDays>>) => {
    onHolidayRef.current = false;
    if (r.stop === 'gameChanged' || !hasGame() || gs().id !== g.id) return;
    gs().manager.holiday = undefined;
    notify();
  };
  const askReturnFromHoliday = () => {
    if (askingHolidayRef.current) return;
    askingHolidayRef.current = true;
    stopRef.current = true;
    void askConfirm(t('cl.hol.return'), { head: t('cl.mt.confirm') }).then((ok) => {
      askingHolidayRef.current = false;
      if (!ok && hasGame() && gs().id === g.id) { gs().manager.holiday = holidaySetRef.current; onHolidayRef.current = true; void runUser({ maxDays: 365, autoPlay: true }).then(finishHoliday); }
    });
  };
  useEffect(() => {
    if (!running || !onHolidayRef.current) return;
    const onClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      if (!onHolidayRef.current || el?.closest('.cx-confirm, .confirm, .modal')) return;
      e.preventDefault(); e.stopPropagation();
      askReturnFromHoliday();
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  });
  useEffect(() => {
    if (!running || !userRun) return;
    const stopNow = () => { stopRef.current = true; };
    const onClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      if (onHolidayRef.current || el?.closest('.cx-confirm, .confirm, .modal')) return;
      e.preventDefault(); e.stopPropagation();
      if (!stopRef.current && !el?.closest('.cx-running, .progress')) pendingClickRef.current = { el, x: e.clientX, y: e.clientY };
      stopNow();
    };
    const onKey = (e: KeyboardEvent) => {
      if (onHolidayRef.current || e.metaKey || e.ctrlKey || e.altKey || ['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Tab'].includes(e.key)) return;
      if ((e.target as HTMLElement | null)?.closest('.cx-confirm, .confirm, .modal')) return;
      e.preventDefault(); e.stopPropagation();
      stopNow();
    };
    document.addEventListener('click', onClick, true);
    document.addEventListener('keydown', onKey, true);
    return () => { document.removeEventListener('click', onClick, true); document.removeEventListener('keydown', onKey, true); };
  });
  // efter første afsluttede sæson: tilbyd en konto (skygemte spil) og opdateringsmails – én gang, aldrig i fællesspil
  const [newsAsk, closeNewsAsk] = useNewsPrompt(g.manager.history?.length ?? 0, !!g.humans?.length);
  // bokse (bekræftelser, kontrakt …) ligger uden for main – de får samme baggrundsbillede via :root
  useEffect(() => {
    let active = true;
    const ready = () => { if (active) setStadiumsReady((x) => x + 1); };
    // Originalens lille billedliste må ikke vente på stadioner eller Community.
    if (origBg) void loadOriginalBgs().then(ready);
    else {
      void loadScreenBgs().then(ready);
      void loadStadiumBgs().then(ready);
      void loadClubPacks().then(ready);
    }
    return () => { active = false; };
  }, [origBg]);
  const bgDay = bgChanges() ? g.date : '2001-07-01';
  // kampdage: stadion indefra først – klubpakken (kan være træningsanlæg o.l.) kun når vi ikke har stadionet
  const homePack = venue && venueFix ? clubPackUrl(g.clubs[venueFix.home], venueFix.date ?? g.date) : null;
  // kampdag: hjemmeholdets stadion indefra, ellers klubpakken, ellers et kampbillede med fulde tribuner fra pakken (også finaler på neutral bane)
  const matchPhoto = matchDay && venueFix ? (venue ? matchdayBgUrl(venue, venueFix.date ?? g.date) : null) ?? homePack ?? genericMatchdayUrl(venueFix.date ?? g.date, venueFix.home) : null;
  const cxPhoto = cmNav ? matchPhoto ?? (origBg ? originalBackground(g, route, bgDay) : null) ?? screenBackground(g, route, bgDay) ?? backgroundUrl(bgDay, g.userClub) : null;
  // billedet kan mangle (netfejl/langsom cache/ukendt fil): prøv det valgte, derefter fallbacks – siden står aldrig uden baggrund (som originalen)
  const [okPhoto, setOkPhoto] = useState(firstPhoto);
  useEffect(() => {
    if (!cxPhoto) return;
    let dead = false;
    const chain = photoFallbacks(cxPhoto, backgroundUrl(bgDay, g.userClub));
    // Lad det forrige billede stå, indtil det nye er hentet.
    const tryAt = (i: number, retry: boolean) => {
      if (dead || i >= chain.length) return;
      const im = new Image();
      im.onload = () => {
        if (dead) return;
        document.documentElement.style.setProperty('--cx-photo', `url("${chain[i]}")`);
        setOkPhoto(chain[i]);
        rememberBackdrop(g.id, chain[i]);
      };
      im.onerror = () => { if (retry) setTimeout(() => tryAt(i, false), 1500); else tryAt(i + 1, true); };
      im.src = chain[i];
    };
    tryAt(0, true);
    return () => { dead = true; };
  }, [cxPhoto, bgDay, g.userClub, g.id]);
  const matchSide = useClassicMatchSideState();
  // moderne udseende: dagens baggrundsfoto bag indholdet – på kampdage hjemmeholdets stadion
  const modernPhoto = !cmNav && !g.draft && g.userClub
    ? matchPhoto ?? (modernBackgrounds() ? screenBackground(g, route, bgDay) ?? backgroundUrl(bgDay, g.userClub) : null)
    : null;
  setClassicAllowed(allowed);
  const [subSlot, setSubSlot] = useState<HTMLDivElement | null>(null);
  const [tabSlot, setTabSlot] = useState<HTMLElement | null>(null);
  // klubtema følger den klub, man styrer
  useEffect(() => { applyTheme(); }, [g.userClub]);
  // online-lobbyen: ens egen valgte klub, indtil man er med i spillet
  const lobbySess = session();
  const lobbyClub = lobbySess && !lobbySess.inGame ? lobbySess.me?.club : undefined;
  useEffect(() => { setThemeClub(lobbyClub); }, [lobbyClub]);
  // AI-artikler (kamprapporter m.m.) skrives i baggrunden, så de er klar når beskeden åbnes
  const newestNews = g.news[0]?.id;
  useEffect(() => { if (newestNews !== undefined) prefetchArticles(); }, [newestNews, g.userClub]);
  // browser-notifikationer om vigtige nyheder, når fanen ikke er i fokus
  const notifiedUpTo = useRef(g.news[0]?.id ?? 0);
  useEffect(() => {
    const fresh = g.news.filter((n) => n.id > notifiedUpTo.current && !n.read);
    notifiedUpTo.current = Math.max(notifiedUpTo.current, g.news[0]?.id ?? 0);
    const imp = fresh.filter((n) => NOTIFY_KEYS.some((k) => n.key.startsWith(k)));
    if (imp.length) notifyUser(g.clubs[g.userClub]?.name ?? 'CM Reborn', imp.slice(0, 3).map((n) => newsTitle(n)).join('\n'), 'news');
    else if (fresh.length && session()) notifyUser(g.clubs[g.userClub]?.name ?? 'CM Reborn', t('mp.newTurn', { date: dateFmt(g.date) }), 'news');
  }, [newestNews]); // eslint-disable-line react-hooks/exhaustive-deps

  // kampdag: besked når ens kamp er klar, mens fanen ligger i baggrunden (især online, hvor dagene kører uden én)
  const pending = g.pendingFixture;
  useEffect(() => {
    if (!pending) return;
    const f = g.fixtures[pending];
    if (!f) return;
    const opp = g.clubs[f.home === g.userClub ? f.away : f.home]?.name ?? '';
    notifyUser(g.clubs[g.userClub]?.name ?? 'CM Reborn', t('notify.matchReady', { opp }), 'match');
  }, [pending]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(''), 2500);
    return () => clearTimeout(id);
  }, [toast]);

  // Mellemrum = Fortsæt, uanset hvor fokus er (undtagen når man skriver tekst).
  // Fanges før alt andet, så en fokuseret knap eller skærmens egne genveje ikke reagerer.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== ' ' || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      const typing = el?.isContentEditable || el?.tagName === 'TEXTAREA' || (el?.tagName === 'INPUT' && !['checkbox', 'radio', 'range', 'button', 'submit'].includes((el as HTMLInputElement).type));
      if (typing) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.repeat) return;
      // skærmens egen Fortsæt (fx Kick-off eller Fortsæt efter kampen) går forud for topbjælkens
      // under en kamp: mellemrum starter og pauser kampen
      const btn = document.querySelector<HTMLButtonElement>('.main [data-space]:not(:disabled)') ?? document.querySelector<HTMLButtonElement>('.main .continue:not(:disabled)') ?? document.querySelector<HTMLButtonElement>('.topbar .continue:not(:disabled)');
      btn?.click();
    };
    // en fokuseret knap aktiveres af mellemrum ved keyup – det skal også stoppes
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key !== ' ' || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      const typing = el?.isContentEditable || el?.tagName === 'TEXTAREA' || (el?.tagName === 'INPUT' && !['checkbox', 'radio', 'range', 'button', 'submit'].includes((el as HTMLInputElement).type));
      if (typing) return;
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('keyup', onKeyUp, true);
    return () => { window.removeEventListener('keydown', onKey, true); window.removeEventListener('keyup', onKeyUp, true); };
  }, []);

  const online = session();
  // Autogem: kort efter enhver ændring (kun singleplayer – online gemmes på serveren)
  useEffect(() => {
    if (online) return;
    let lastSavedDate = hasGame() ? gs().date : '';
    // et nyt spil gemmes straks (ikke først ved næste ændring), så en dræbt fane ikke mister det
    if (hasGame() && !previewInfo()) { const l = getLast(); if (!(l?.kind === 'local' && l.id === gs().id)) scheduleAutosave(300); }
    const unsub = subscribe(() => {
      if (!hasGame()) return;
      const g2 = gs();
      const mode = g2.options.autosaveMode ?? (g2.options.autosave === false ? 'off' : 'changes');
      if (mode === 'off') return;
      if (mode === 'changes') { scheduleAutosave(); return; }
      const days = mode === 'daily' ? 1 : mode === 'weekly' ? 7 : 30;
      const since = lastSavedDate ? (Date.parse(g2.date) - Date.parse(lastSavedDate)) / 86400000 : days;
      if (since >= days) { lastSavedDate = g2.date; scheduleAutosave(800); }
    });
    const onHide = () => { if (document.visibilityState === 'hidden') void flushAutosave(); };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', onHide);
    return () => { unsub(); document.removeEventListener('visibilitychange', onHide); window.removeEventListener('pagehide', onHide); };
  }, [online]);
  // Ranglister: send nye sæsonscorer, når sæsonen skifter (og ved start)
  useEffect(() => {
    if (online) return;
    let season = hasGame() ? gs().season : 0;
    void submitPending();
    const unsub = subscribe(() => {
      if (!hasGame() || gs().season === season) return;
      season = gs().season;
      void submitPending();
    });
    return () => { unsub(); };
  }, [online]);
  const handle = (r: { match?: number; stop?: string }) => {
    notify();
    // klassisk tema: først dagens kampe (som i originalen) – Continue Game fører derefter til kampen
    // styret reservekamp (MATCH_DAY 0x6b458c → 0x4542f0(mgr, reserve = 1)): ingen turnering og ingen kampdagsskærm – direkte til reservesiden
    if (r.match !== undefined && cmNav && gs().fixtures[r.match]?.comp === RSV_COMP) nav({ name: 'squad', tab: 'reserves' });
    else if (r.match !== undefined) nav(cmNav ? { name: 'matchday', id: r.match } : { name: 'match', id: r.match });
    else if (r.stop === 'dayStart' || r.stop === 'dayEnd') { const id = watchedDay(gs().date); if (id !== undefined) nav({ name: 'matchday', id }); else if (intlDayResults(gs().date).length) nav({ name: 'intlday' }); }
    else if (r.stop) {
      nav({ name: 'inbox' });
      // vis den ældste uåbnede besked
      const next = gs().news.filter((n) => !n.read).pop();
      if (next) focusNews(next.id);
    }
  };

  // Fortsæt: læs først de ulæste beskeder én ad gangen (ældste først), derefter næste dag
  const showOldestUnread = (news: typeof g.news) => {
    const next = news.filter((n) => !n.read).pop();
    if (!next) return false;
    act({ t: 'read', ids: [next.id] });
    focusNews(next.id);
    if (route.name !== 'inbox') nav({ name: 'inbox' });
    return true;
  };
  // (1/12) hver Continue-beslutning registreres i window.__cmContinueLog (e2e læser den i fejlbeskeden)
  const clog = (branch: string) => { try { const w = window as unknown as { __cmContinueLog?: string[] }; (w.__cmContinueLog ??= []).push(`${new Date().toISOString().slice(11, 23)} ${gs().date}/${gs().dayDone ? 'D' : '-'} ${branch} user=${userRunRef.current} run=${running ?? '-'} dlg=${dialogOpen}`); if (w.__cmContinueLog.length > 40) w.__cmContinueLog.shift(); } catch { /* ignorer */ } };
  const onContinue = () => {
    clog('click');
    if (cmNav && classicContinue()) { clog('hook'); return; }
    // CM 01/02 (0x787350(m, 1) → 0x788010): er der ulæste nyheder eller en nyhed, der kræver svar (bud på egen spiller, jobtilbud, Squad
    // Numbers …), åbner Continue Game den ældste af dem i stedet for at gå videre – også på kampdagen og før en fulgt dag spilles; først når alt
    // er læst og besvaret, går spillet videre (ejerens ønske 13/11 + 19/11). På nyheden er Continue Game grå (Inbox: newsMustRespond).
    if (cmNav) {
      const due = newsDue(g);
      if (due) {
        clog(`news:${due.key}#${due.id} read=${due.read} same=${g === gs()} n=${g.news.length} offers=${g.offers.filter((o) => o.status === 'pending' && o.seller === g.userClub).map((o) => o.id).join('+')}`);
        if (!due.read) act({ t: 'read', ids: [due.id] });
        focusNews(due.id);
        if (route.name !== 'inbox') nav({ name: 'inbox' });
        return;
      }
    }
    if (g.pendingFixture) {
      const pf = g.fixtures[g.pendingFixture];
      clog('pendingFixture');
      // gammel kamp fra en klub, man ikke længere styrer (efter jobskifte): spil den automatisk
      if (!pf || pf.result || (pf.home !== g.userClub && pf.away !== g.userClub)) act({ t: 'fixPending' });
      else {
        const go = g.pendingFixture;
        // klassisk (CM 01/02): "Please Confirm – Proceed to the match ?"
        // klassisk: en skadet/udelukket spiller på holdet stopper kampen (Team Selection, som i CM 01/02)
        // styret reservekamp (MATCH_DAY 0x6b455f–0x6b458c: 0x4542f0(mgr, reserve = 1)): skærmen åbner med klubben og reservesiden –
        // reserveholdets udtagelse ("{klub} Reserves"), derfra "Proceed to the match ?"; førsteholdets kontroller gælder ikke reservesiden
        if (cmNav && pf.comp === RSV_COMP) {
          if (route.name !== 'squad' || (route as { tab?: string }).tab !== 'reserves') { nav({ name: 'squad', tab: 'reserves' }); return; }
          void askConfirm(t('cl.mt.proceed'), { head: t('cl.mt.confirm') }).then((ok) => { if (ok) nav({ name: 'match', id: go }); });
          return;
        }
        if (cmNav) {
          // CM 01/02: "Til kampen" fra kampdagen (og alle andre skærme) går først til truppen – derfra går man til kampen (ejerens ønske 2026-11-10)
          if (route.name !== 'squad') { nav({ name: 'squad' }); return; }
          const sel = selectionProblems();
          if (sel) { void askNotice(sel, { head: t('cl.mt.teamSel') }).then(() => nav({ name: 'squad' })); return; }
          // CM 01/02 (0x474e00): spillere i kampens trup (0x8968f0-pladserne < 11 + udskifterne) uden trøjenummer skal have et før kampen
          if (matchSquadIds(g, pf).some((id) => !g.players[id].number)) { nav({ name: 'squad', state: { cview: 'tbl:numbers', sqnMissing: 1 } }); return; }
        }
        if (cmNav) {
          // 0x7273a7: under 11 i startopstillingen stopper kampen med Team Selection; ellers advarsler (anfører, dødbolde, udskiftere) før "Proceed to the match ?"
          const w = preMatchWarnings(g, pf);
          if (w?.tooFew !== null && w) { void askNotice(t(w.tooFew === 0 ? 'cl.mt.w.out0' : w.tooFew === 1 ? 'cl.mt.w.out1' : 'cl.mt.w.outN', { n: numWord(w.tooFew), max: numWord(11 + w.named) }), { head: t('cl.mt.teamSel') }).then(() => nav({ name: 'squad' })); return; }
          const text = [...(w ? preMatchLines(w) : []), t('cl.mt.proceed')].join('\n\n');
          void askConfirm(text, { head: t('cl.mt.confirm') }).then((ok) => {
            if (!ok) return;
            // Yes (0x727d76–0x727dbb): anføreren sættes
            if (w?.captain && gs().tactic) act({ t: 'tactic', tactic: { ...gs().tactic!, captain: w.captain } });
            nav({ name: 'match', id: go });
          });
          return;
        }
        // moderne tema: samme advarsler som originalen (anfører, dødbolde, udskiftere) – kun hvis der er noget at advare om; under 11 udtaget stopper kampen
        {
          const w = preMatchWarnings(g, pf);
          if (w && w.tooFew !== null) { void askNotice(t(w.tooFew === 0 ? 'cl.mt.w.out0' : w.tooFew === 1 ? 'cl.mt.w.out1' : 'cl.mt.w.outN', { n: numWord(w.tooFew), max: numWord(11 + w.named) }), { head: t('cl.mt.teamSel') }).then(() => nav({ name: 'tactics' })); return; }
          const lines = w ? preMatchLines(w) : [];
          if (lines.length) {
            void askConfirm([...lines, t('cl.mt.proceed')].join('\n\n'), { head: t('cl.mt.confirm') }).then((ok) => {
              if (!ok) return;
              if (w?.captain && gs().tactic) act({ t: 'tactic', tactic: { ...gs().tactic!, captain: w.captain } });
              nav({ name: 'match', id: go });
            });
            return;
          }
        }
        nav({ name: 'match', id: go }); return;
      }
    }
    // klassisk: en fulgt kampdag står på "Evening Fixtures" – Continue spiller dagen og viser resultaterne
    if (cmNav && !g.dayDone && !g.pendingFixture) { clog('run:evening'); void runUser({ untilMatch: true, untilNews: true, maxDays: 60, watchDays: true }); return; }
    if (showOldestUnread(g.news)) { clog('oldestUnread'); return; }
    clog('run:days');
    // ingen ulæste: kør dage frem, indtil der sker noget (kamp, bud, ny besked …) – højst 60 dage
    void runUser({ untilMatch: true, untilNews: true, maxDays: 60, watchDays: cmNav }).then((r) => {
      if (r.stop !== 'gameChanged' && hasGame() && r.match === undefined && r.stop !== 'dayStart' && r.stop !== 'dayEnd') showOldestUnread(gs().news);
    });
  };

  /** "Day 3 of 12 · Playing matches 12/46" (dagtælleren kun ved flere dage; fasen kun fra arbejderen) */
  const runStepText = (ph: { phase: string; i?: number; n?: number } | null, day: number, tot: number) => {
    const parts: string[] = [];
    if (tot > 1 && day > 0) parts.push(t('cl.run.day', { d: Math.min(day, tot), n: tot }));
    if (ph) parts.push(ph.n ? `${t(`cl.run.ph.${ph.phase}`)} ${ph.i}/${ph.n}` : t(`cl.run.ph.${ph.phase}`));
    return parts.join(' · ');
  };
  const runUser = (opts: Parameters<typeof runUntil>[0]) => {
    userRunRef.current = true; setUserRun(true);
    return run({ ...opts, minOneDay: true }).finally(() => { userRunRef.current = false; setUserRun(false); });
  };
  const run = async (opts: Parameters<typeof runUntil>[0]): ReturnType<typeof runDays> => {
    stopRef.current = false; pendingClickRef.current = null;
    clog('run()');
    // fremdriften vises først, hvis kørslen tager mere end et øjeblik (ingen blink ved 1-2 dage)
    const t0 = Date.now();
    // fremdriftsbjælken: dage fra start mod målet (angivet slutdato, næste egen kamp eller maxDays)
    const g0 = gs();
    const nextFx = Object.values(g0.fixtures).filter((f) => !f.result && f.date >= g0.date && (f.home === g0.userClub || f.away === g0.userClub)).map((f) => f.date).sort()[0];
    const endBy = opts.untilDate ?? (opts.maxDays ? addDays(g0.date, opts.maxDays) : undefined);
    const end = [nextFx && opts.untilMatch !== false ? nextFx : undefined, endBy].filter(Boolean).sort()[0] ?? addDays(g0.date, 30);
    spanRef.current = { start: g0.date, end: end as string };
    // klassisk: bjælken vises MED DET SAMME og tegnes, før første dag simuleres (en tung første dag gav før 3 s uden noget på skærmen – ejeren
    // 13/11); derefter opdateres den efter hver dag (runUntil giver plads med setTimeout(0) mellem dagene)
    if (cmNav) { setRunning(g0.date); await painted(); }
    if (!hasGame() || gs() !== g0) { setRunning(null); return { stop: 'gameChanged' }; }
    setRunFrac(0);
    let r: Awaited<ReturnType<typeof runDays>>;
    // (5/12) markøren til ContinueInterrupted (online/continueTrace.ts): dræbes siden midt i kørslen, meldes det ved næste start
    { const why = dayWorkerWhy(); markContinue(g0.date, why === '', why, APP_VERSION); }
    try {
      r = await runDays({ ...opts, shouldStop: () => stopRef.current,
        onProgress: (d) => {
          noteContinueDay(d);
          if (cmNav || Date.now() - t0 > 60) {
            // 100 % hører til dagen, der lige blev beregnet, ikke starten på den næste.
            setRunning(d === spanRef.current.start ? d : addDays(d, -1));
            setRunFrac(1);
          }
          setRunNote(d.slice(5, 10) === '06-30' && !authentic() ? t('cl.run.season') : null);
        },
        // (arbejderen) dagen d regnes: datoen før og brøkdelen
        onFrac: (d, f, phase, i, n) => {
          const date = d === spanRef.current.start ? d : addDays(d, -1);
          noteContinueDay(date, f, phase, i, n);
          if (cmNav || Date.now() - t0 > 60) { setRunning(date); setRunFrac(f); setRunPhase(phase ? { phase, i, n } : null); }
        } });
    } catch (e) {
      // (20/11) en fejl i kørslen: før blev fremdriftsbjælken stående (siden låst), og spilleren genindlæste til sidste gem uden at vide hvorfor –
      // og fejlen fra arbejderen nåede aldrig fejlloggen. Nu: rapportér den, slip bjælken og sig det
      setRunning(null); setRunNote(null); setRunFrac(0); setRunPhase(null); pendingClickRef.current = null;
      endContinue();
      if (e instanceof DayUpdateRequired) { staleBuildNotice(true); return {}; }
      if (e instanceof DaySavePending) { notify(); await askNotice(t('storage.stillSaving')); return {}; }
      reportError(e, `\n--- Continue Game (${g0.date}${e instanceof GameRunError ? ` → ${e.date}, Worker` : ''}) ---`);
      notify();
      await askNotice(e instanceof GameRunError ? t('crash.run', { date: dateFmt(e.date) }) : t('crash.text'), { head: t('crash.title') });
      return {};
    }
    endContinue();
    setRunning(null); setRunNote(null); setRunFrac(0); setRunPhase(null);
    if (r.stop === 'gameChanged' || !hasGame()) { pendingClickRef.current = null; return { stop: 'gameChanged' }; }
    clog(`done stop=${r.stop ?? '-'} match=${r.match ?? '-'}`);
    // (27/11) skærmens notify'er er sendt – arbejderens gem gælder spillet, til næste ændring (game/workerSave.ts)
    if (r.stop === 'news') { notify(); sealWorkerSave(); return r; }
    handle(r);
    sealWorkerSave();
    // klikket, der afbrød kørslen, udføres nu (kun hvis dagen ikke selv sendte os videre: kamp, nyhed)
    const pc = pendingClickRef.current as { el: Element | null; x: number; y: number } | null; pendingClickRef.current = null;
    if (pc && r.match === undefined && !r.stop) setTimeout(() => { const el = pc.el?.isConnected ? pc.el : null; if (el && !el.closest('.cx-running, .progress')) { if (typeof (el as HTMLElement).click === 'function') (el as HTMLElement).click(); else el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: pc.x, clientY: pc.y })); } }, 60);
    return r;
  };

  const [closed, setClosed] = useState<string[]>(() => { try { return JSON.parse(localStorage.getItem(GROUP_KEY) ?? JSON.stringify(NAV_CLOSED_DEFAULT)); } catch { return NAV_CLOSED_DEFAULT; } });
  const toggleGroup = (k: string) => { const n = closed.includes(k) ? closed.filter((x) => x !== k) : [...closed, k]; setClosed(n); try { localStorage.setItem(GROUP_KEY, JSON.stringify(n)); } catch { /* ignorer */ } };
  const nextMatch = club ? Object.values(g.fixtures).filter((f) => !f.result && (f.home === g.userClub || f.away === g.userClub)).sort((a, b) => a.date.localeCompare(b.date))[0] : undefined;


  // fællesspil i klassisk: lobbyen er en hel klassisk skærm (ingen moderne venstremenu/topbjælke)
  if (chromeRetro() && online && !online.inGame) return <ClassicLobby />;
  return (
    <div className={`shell ${cmNav ? 'cx' : ''} ${cmNav && running ? 'cx-busy' : ''} ${cmNav && running && userRun ? 'cx-userrun' : ''} ${cmNav && matchPhoto && night ? 'cx-night' : ''}`}>
      <div className="topbar">
        <button className="menu-toggle small" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <div className="club">
          {club ? <><Crest id={club.id} size={34} /><span className="club-name">{club.name}</span></> : <span className="muted">{online && !online.inGame ? t('mp.lobby') : t('top.unemployed')}</span>}
        </div>
        {g.draft ? <div className="date">{draftRoundLabel()}</div> : <div className="date"><span className="date-long">{dateFmt(g.date, true)}</span><span className="date-short">{dateFmt(g.date)}</span></div>}
        {club && !g.draft && (
          <div className="money top-stats">
            <span className="top-stat"><small>{t('top.balance')}</small><b className={club.balance < 0 ? 'neg' : ''}>{money(club.balance)}</b></span>
            <span className="top-stat"><small>{t('top.budget')}</small><b>{money(club.transferBudget)}</b></span>
          </div>
        )}
        <div className="spacer" />
        <AppButtons onMsg={setToast} />
        <FullscreenButton />
        {nextMatch && !inMatch && (
          <span className="nowrap top-next top-stat">
            <small>{t('top.next')} · {g.draft ? t('dr.roundN', { n: nextMatch.round }) : dateFmt(nextMatch.date)}</small>
            <b><Crest id={nextMatch.home === g.userClub ? nextMatch.away : nextMatch.home} size={16} /> {g.clubs[nextMatch.home === g.userClub ? nextMatch.away : nextMatch.home]?.short}{nextMatch.home === g.userClub ? '' : ` (${t('week.away')})`}</b>
          </span>
        )}
        {online ? <OnlineControls /> : inMatch ? null : (
          <>
            <button onClick={() => run({ untilMatch: true })} title={t('top.toMatchHint')}>{t('top.toMatch')}</button>
            <button className="primary continue" disabled={dialogOpen && origLogic()} onClick={onContinue} title={unreadImportant ? t('top.continueUnread', { n: unreadImportant }) : t('top.continueHint')}>{g.pendingFixture ? t('top.toTheMatch') : t('top.continue')}{!g.pendingFixture && unreadImportant > 0 && <span className="cont-badge">{unreadImportant}</span>}</button>
          </>
        )}
      </div>
      {cmNav && (() => {
        if (setup) return <SetupSide version={setup.version} canBack canFwd={canForward} onBack={canBack ? back : setup.leave} onFwd={forward} onRestart={setup.restart} atMenu={false} busy={false} />;
        const [day, date0] = classicDate(g.date);
        // originalens kalender: "14.7.01 AM" (tidspunktet på dagen)
        const tod = cmTimeOfDay(g);
        const date = tod === null ? date0 : `${date0} ${t(`cl.tod.${tod}`)}`;
        const quit = async () => {
          if (online) { if (await askConfirm(t('mp.leaveConfirm'))) { void stopVoice(); closeSession(); forgetLast(); setGame(null); } return; }
          if (await askConfirm(t('top.quitConfirm')) && await saveBeforeQuit()) { forgetLast(); setGame(null); }
        };
        // kampskærmen (CM 01/02): minuttet øverst og kampens knapper i stedet for de almindelige
        if (matchSide && showLiveMatchSide(route.name, matchSide.s)) {
          const ms = matchSide.s, ma = matchSide.a;
          return (
            <aside className="cx-side cx-side-match">
              <div className="cx-date cx-minute"><b>{ms.minute}</b></div>
              <div className="cx-arrows">
                <button disabled={!canBack || (ms.kicked && !ms.finished)} onClick={back} aria-label={t('cm.back')}>←</button>
                <button disabled={!canForward || (ms.kicked && !ms.finished)} onClick={forward} aria-label={t('cm.next')}>→</button>
              </div>
              {/* CM 01/02: under taktikken står Paused hvid og resten gråt; Cancel/Ok står nederst */}
              {ms.finished ? <button className="cx-sbtn cx-continue continue" onClick={ma.cont}>{t('cl.continue')}</button>
                : <button className={`cx-sbtn cx-continue ${ms.editing ? 'cx-keep' : ''}`} disabled={ms.editing} title={ms.kicked && ms.paused ? t('cl.mt.resume') : undefined} onClick={ms.kicked ? ma.pause : ma.kick}>{!ms.kicked ? t('cl.mt.kickoff') : ms.half ? t('cl.mt.restart') : ms.paused ? t('cl.mt.paused') : t('cl.mt.pause')}</button>}
              <button className="cx-sbtn cx-mt-tac" disabled={ms.editing} onClick={() => ma.tactics(0)}>{t('cl.mt.tactics', { club: ms.home })}</button>
              <button className="cx-sbtn cx-mt-tac" disabled={ms.editing} onClick={() => ma.tactics(1)}>{t('cl.mt.tactics', { club: ms.away })}</button>
              {<CxDrop className="cx-gameopt" fixed caret={false} label={t('cl.mt.speed')} btn={{ className: 'cx-sbtn', disabled: ms.editing }}
                items={[8, 4, 2, 1, 0.6, 0.35].map((n) => ({ key: String(n), label: t(`cl.mt.sp.${String(n).replace('.', '')}`), checked: ms.speed === n, onClick: () => ma.speed(n) }))} />}
              {/* turneringens logo og navn i den tomme del af sidebjælken (spillerønske – ikke i originalen) */}
              {ms.comp && g.comps[ms.comp] && <CompBadge id={ms.comp} />}
              <div className="cx-side-grow" />
            </aside>
          );
        }
        // på kampdagen står kampens to hold i datoboksen (som i originalen)
        const pf = g.pendingFixture ? g.fixtures[g.pendingFixture] : undefined;
        return (
          <aside className={`cx-side${mobMenu && mobile ? ' cx-mob-open' : ''}`}>
            {pf && !pf.result ? <div className="cx-date cx-matchday" title={dateFmt(g.date, true)}><span>{g.clubs[pf.home]?.short} v {g.clubs[pf.away]?.short}</span></div>
              : <div className="cx-date" title={dateFmt(g.date, true)}><b>{day}</b><span>{date}</span></div>}
            <div className="cx-arrows">
              <button disabled={!canBack} onClick={back} aria-label={t('cm.back')}>←</button>
              <button disabled={!canForward} onClick={forward} aria-label={t('cm.next')}>→</button>
            </div>
            {/* mobil: Menu-knappen i bundbaren (skjult på skrivebordet); resten af bjælkens knapper er de eksisterende */}
            {mobile && <button className="cx-sbtn cx-mob-btn cx-mob-menu" onClick={() => setMobMenu((v) => !v)}>{t('cl.menu')}</button>}
            {online ? <div className="cx-online"><OnlineControls cx /></div> : !inMatch && (
              <button className="cx-sbtn cx-continue continue" disabled={dialogOpen} onClick={onContinue}>{t('cl.continue')}</button>
            )}
            {mobile && unread > 0 && <button className="cx-news cx-mob-btn cx-mob-news" onClick={() => { if (!showOldestUnread(g.news)) nav({ name: 'inbox' }); }}>{t('cl.youHaveNews')}</button>}
            {(() => { const menus = (<>
            {/* managerens navn → menu med klubbens og managerens skærme (som i originalen) */}
            <ManagerMenu allowed={(k) => allowed(k as ScreenName)} onRetire={quit} onHoliday={(untilMatch) => {
              // CM 01/02: "Your club has no match in the next 60 days." (lille vindue med Ok)
              const g2 = gs();
              if (untilMatch && !hasMatchWithin60(g2)) { setWinNote({ head: t('cl.hol.untilNext'), text: t('cl.hol.noMatch') }); return; }
              setHoliday(untilMatch);
            }} />
            <CompetitionsMenu />
            <NationsClubsMenu />
            <FindMenu />
            {/* fællesspil: invitation/del link og spillerstyring som egne punkter (ikke under Game Options) */}
            {online && <MultiplayerSideButtons cx />}
            <GameOptionsMenu online={!!online} allowed={(k) => allowed(k as ScreenName)} onQuit={quit}
              onSave={() => setSaveOpen(true)} />
            <div className="cx-side-grow" />
            {/* You Have News: åbner den ældste ulæste besked – hvert klik går videre til den næste (som Continue Game) */}
            {unread > 0 && <button className={mobile ? 'cx-news cx-news-d' : 'cx-news'} onClick={() => { if (!showOldestUnread(g.news)) nav({ name: 'inbox' }); }}>{t('cl.youHaveNews')}</button>}
            {/* CM Reborns egne genveje (ejerens ønske 30/11): fast sektion nederst, adskilt fra originalens knapper */}
            <RebornSide onCommunity={() => { setMobMenu(false); setCommunityOpen(true); }} />
            </>); return mobile ? <div className="cx-mobmenu">{menus}</div> : menus; })()}
          </aside>
        );
      })()}
      <nav className={`sidenav ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)}>
        {(() => {
          // draft-liga: kun holdet, kampene og ligaen (ingen økonomi, transfers, staff, bestyrelse eller jobs)
          const item = (k: ScreenName) => (
            <button key={k} className={route.name === k ? 'on' : ''} onClick={() => nav({ name: k })}>
              <Icon name={k} />{t(ALL_ITEMS[k])}{badge(k)}
            </button>
          );
          return (
            <>
              {item('inbox')}
              {online && <MultiplayerSideButtons />}
              {g.humans && g.humans.length > 1 && (
                <button className={route.name === 'managers' ? 'on' : ''} onClick={() => nav({ name: 'managers' })}>
                  <Icon name="managers" />{t('nav.managers')}
                  {chatUnread > 0 && <span className="badge">{chatUnread}</span>}
                </button>
              )}
              {GROUPS.map((gr) => {
                // et originalt spil: Profile, Jobs og Community findes ikke i originalen (Community ligger i Game Options)
                const ks = gr.items.filter(allowed).filter((k) => !(origLogic() && (k === 'profile' || k === 'community')));
                if (!ks.length) return null;
                // menuen viser præcis det, manageren har foldet ud (huskes) – står man på en side i en lukket gruppe, fremhæves overskriften
                const active = ks.includes(route.name);
                const open = !closed.includes(gr.key);
                const hasBadge = !open && ks.some((k) => badge(k));
                return (
                  <div key={gr.key} className="nav-group">
                    <button className={`nav-head ${active && !open ? 'here' : ''}`} onClick={(e) => { e.stopPropagation(); toggleGroup(gr.key); }} aria-expanded={open}>
                      <span>{t(`navg.${gr.key}`)}</span>{hasBadge && <i className="nav-dot" />}<span className="nav-chev">{open ? '▾' : '▸'}</span>
                    </button>
                    {open && ks.map(item)}
                  </div>
                );
              })}
              <div className="sep" />
              {item('help')}
              {item('options')}
            </>
          );
        })()}
        <div className="sep" />
        {!online && <button onClick={async () => { try { await saveGame({ cloud: true }); setToast(t('top.saved')); } catch { /* fuld disk: beskeden er vist (storageGuard) */ } }}><Icon name="save" />{t('nav.save')}</button>}
        {online && <div className="muted nav-note" title={t('mp.autosaveHint')}><Icon name="save" />{t('mp.autosave')}</div>}
        <button onClick={async () => {
          if (online) { if (await askConfirm(t('mp.leaveConfirm'))) { void stopVoice(); closeSession(); forgetLast(); setGame(null); } return; }
          if (await askConfirm(t('top.quitConfirm')) && await saveBeforeQuit()) { forgetLast(); setGame(null); }
        }}><Icon name="quit" />{t('nav.quit')}</button>
        <BugReportButton screen={route.name} version={APP_VERSION} date={g.date} />
        <VersionButton />
      </nav>
      {club && !cmNav && (
        <nav className="mobile-tabs">
          {(['inbox', 'squad', 'tactics', 'transfers'] as ScreenName[]).map((k) => (
            <button key={k} className={route.name === k ? 'on' : ''} onClick={() => nav({ name: k })}>
              <Icon name={k} /><span>{t(MENU.find(([x]) => x === k)?.[1] ?? k)}</span>
              {k === 'inbox' && unread > 0 && <i className="dot">{unread > 99 ? '99+' : unread}</i>}
            </button>
          ))}
          <button onClick={() => setMenuOpen(true)}><span className="burger">☰</span><span>{t('top.more')}</span></button>
        </nav>
      )}
      {menuOpen && <div className="menu-backdrop" onClick={() => setMenuOpen(false)} />}
      <ClassicSlotCtx.Provider value={cmNav ? { tabs: tabSlot, sub: subSlot, setTabs: setTabSlot } : null}>
        <main className={`main ${cmNav ? `cx-main cx-bg-${route.name}${matchPhoto ? ' cx-stadium' : ''}${origBg && originalBgsReady() ? ' cx-orig' : ''}${matchPhoto && night ? ' cx-night' : ''}` : modernPhoto ? `mbg${matchPhoto ? ' mbg-stadium' : ''}${matchPhoto && night ? ' mbg-night' : ''}` : ''}`} ref={mainRef}
          style={!cmNav && modernPhoto ? ({ '--m-photo': `url("${modernPhoto}")` } as CSSProperties) : cmNav && cxPhoto ? ({ '--cx-photo': `url("${okPhoto}")` } as CSSProperties) : undefined}>
          {online && !online.inGame ? <Lobby /> : <Screen allowed={allowed} />}
          {online?.status === 'error' && <div className="toast">{online.error}</div>}
        </main>
      </ClassicSlotCtx.Provider>
      {cmNav && (
        <footer className={`cx-foot ${footActive ? 'cx-foot-custom' : ''}`}>
          <div className="cx-sub" ref={setSubSlot} />
          <div className="cx-foot-slot" ref={setFootSlot} />
          {running ? (
            // simulering: én grå bjælke med datoen, der behandles (klik = stop)
            <button className="cx-running" onClick={() => {
              if (!onHolidayRef.current) { stopRef.current = true; return; }
              askReturnFromHoliday();
            }}>
              {/* CM 01/02: "Wednesday 29th May 2002" i den grå bjælke – på ferie står der også, at et klik afbryder ferien (brugere ledte efter en stop-knap) */}
              {(() => {
                const sp = spanRef.current;
                const tot = Math.max(1, daysBetween(sp.start, sp.end));
                const pct = runPhase ? Math.max(0, Math.min(100, Math.round(runFrac * 100))) : Math.max(0, Math.min(100, Math.round(((daysBetween(sp.start, running) + runFrac) / tot) * 100)));
                if (runNote) return <><span className="cx-run-l">{cxLongDate(running)}</span><span className="cx-run-bar busy" role="progressbar" data-testid="run-note"><i style={{ width: '100%' }}><b>{runNote}</b></i></span></>;
                const step = runStepText(runPhase, daysBetween(sp.start, running) + 1, tot);
                return <><span className="cx-run-l">{cxLongDate(running)}{step && <span className="cx-run-step" data-testid="run-step">{step}</span>}</span><span className="cx-run-bar live" role="progressbar" aria-valuenow={pct} data-testid="run-bar"><i style={{ width: `${pct}%` }} /><b className="cx-run-pct">{pct}%</b></span></>;
              })()}{onHolidayRef.current ? <small className="cx-running-hint">{t('cl.hol.bar')}</small> : null}
            </button>
          ) : cmNav && online && (online.status === 'loading' || (online.status === 'processing' && (online.room?.players.length ?? 1) <= 1)) ? (
            <div className="cx-running" role="progressbar"><span className="cx-run-l">{cxLongDate(g.date)}</span><span className="cx-run-bar busy"><i style={{ width: '100%' }}><b>{online.status === 'processing' ? t('mp.processing') : t('mp.loading')}</b></i></span></div>
          ) : onlineSimLabel() ? (
            // fællesspil: "Simulating next turn …" som originalens fremdriftsbjælke (samme som Continue Game)
            <div className="cx-running" role="progressbar" data-testid="online-sim"><span className="cx-run-l">{cxLongDate(g.date)}</span><span className="cx-run-bar busy"><i style={{ width: '100%' }}><b>{t('mp.simTitle')} – {onlineSimLabel()}</b></i></span></div>
          ) : (
            route.name === 'report' && route.state?.none && isRetro() ? (
              // "No Recent Matches": én bred Ok-knap (som i CM 01/02)
              <div className="cx-backnext cx-onlyok"><button className="cx-back" onClick={back}>{t('common.ok')}</button></div>
            ) : matchSide?.s.editing && (route.name === 'match' || route.name === 'report') && matchSide.s.lastView ? (
              // Last Match: kun Back (tilbage til taktikken), Next er grå
              <div className="cx-backnext">
                <button className="cx-back cx-mt-lastback" onClick={() => matchSide.a.back?.()}>{t('cm.back')}</button>
                <button className="cx-next" disabled>{t('cm.next')}</button>
              </div>
            ) : matchSide?.s.editing && (route.name === 'match' || route.name === 'report') ? (
              <div className="cx-backnext">
                <button className="cx-back cx-mt-cancel" disabled={dialogOpen} onClick={matchSide.a.cancel}>{t('common.cancel')}</button>
                <button className="cx-next cx-next-go cx-mt-ok" disabled={dialogOpen} onClick={matchSide.a.ok}>{t('common.ok')}</button>
              </div>
            ) : matchSide && (route.name === 'match' || route.name === 'report') && matchSide.s.venue ? (
              // kampskærmen (CM 01/02): stadion og by nederst i stedet for Back/Next
              // … og under kampen den seneste kommentar, når man står på en anden fane end Match Overview
              matchSide.s.line ? <div className={`cx-venue cx-foot-venue cx-foot-line ${matchSide.s.line.flash ? 'cx-goal-flash' : ''}`} style={matchSide.s.line.flash ? ({ '--g1': matchSide.s.line.background, '--g2': matchSide.s.line.color } as CSSProperties) : { background: matchSide.s.line.background, color: matchSide.s.line.color }}>{matchSide.s.line.text}</div>
                : <div className="cx-venue cx-foot-venue">{matchSide.s.venue}</div>
            ) : <div className="cx-backnext">
              {/* under en igangværende kamp kan man ikke gå væk fra kampen (som pilene i sidebjælken) */}
              <button className="cx-back" disabled={!setup && !canBack || ((route.name === 'match' || route.name === 'report') && !!matchSide?.s.kicked && !matchSide.s.finished)} onClick={setup && !canBack ? setup.leave : back}>{t('cm.back')}</button>
              {cxNext ? <button className="cx-next cx-next-go" onClick={cxNext.run}>{cxNext.label}</button>
                : <button className="cx-next" disabled={!canForward} onClick={forward}>{t('cm.next')}</button>}
            </div>
          )}
        </footer>
      )}
      {/* med flere spillere viser simuleringsvisningen (Online.tsx) trækket – her kun ved indlæsning og alene-spil */}
      {online && !cmNav && (online.status === 'loading' || (online.status === 'processing' && (online.room?.players.length ?? 1) <= 1)) && (
        <div className="progress"><div>{online.status === 'processing' ? t('mp.processing') : t('mp.loading')}</div></div>
      )}
      {running && !cmNav && (
        <div className="progress">
          <div>{t('top.running')} {dateFmt(running)}</div>
          {runPhase && <small className="run-step">{runStepText(runPhase, 0, 0)}</small>}
          {runPhase && <progress aria-label={t('top.running')} value={runFrac} max={1} />}
          <button onClick={() => { stopRef.current = true; }}>{t('common.stop')}</button>
        </div>
      )}
      {newsAsk && !['match', 'matchday', 'report'].includes(route.name) && <NewsPrompt seasons={g.manager.history?.length ?? 0} onClose={closeNewsAsk} />}
      {communityOpen && <CommunityDialog close={() => setCommunityOpen(false)} />}
      {saveOpen && <SaveGameClassic onClose={() => setSaveOpen(false)} onSaved={() => { setSaveOpen(false); setToast(t('top.saved')); }} />}
      {holiday !== null && <HolidayPanel untilMatch={holiday} onClose={() => setHoliday(null)} onGo={(set) => {
        setHoliday(null);
        const g2 = gs();
        // 0x6b353b: bekræftelsen kopierer managerens udtagelse (0x5feb60(3, …)) – "Use current team selection when possible"
        if (set.useSelection) set.sel = holidaySelection(g2);
        g2.manager.holiday = set;
        g2.manager.holidayPrefs = { ...set, sel: undefined };
        // CM 01/02: ferien varer, til man klikker på bjælken ("Return from holiday ?") – kampene spilles automatisk (højst et år)
        onHolidayRef.current = !holiday;
        holidaySetRef.current = set;
        void runUser(holiday ? { untilMatch: true, maxDays: 120 } : { maxDays: 365, autoPlay: true }).then(finishHoliday);
      }} />}
      {toast && <div className="toast">{toast}</div>}
      {winNote && <div className="cx-winbox-bg"><div className="cx-winbox" role="dialog"><div className="cx-winbox-head">{winNote.head}</div><p>{winNote.text}</p><button onClick={() => setWinNote(null)}>{t('common.ok')}</button></div></div>}
      {g.draft && online && <RoomChat />}
    </div>
  );
}

function Screen({ allowed }: { allowed: (k: ScreenName) => boolean }) {
  const { route, nav } = useNav();
  // en skærm man ikke længere har adgang til (fx bestyrelsen lige efter en opsigelse): videre til jobcentret/indbakken
  const g = useGame()!;
  const blocked = !g.draft && !g.userClub && !allowed(route.name) && route.name !== 'compare' && route.name !== 'player' && route.name !== 'club' && route.name !== 'match' && route.name !== 'report' && route.name !== 'matchday' && route.name !== 'intlday';
  useEffect(() => { if (blocked) nav({ name: allowed('jobs') ? 'jobs' : 'inbox' }); }, [blocked]); // eslint-disable-line react-hooks/exhaustive-deps
  if (blocked) return null;
  switch (route.name) {
    case 'inbox': return <Inbox />;
    case 'squad': return <Squad />;
    case 'player': return <PlayerScreen id={Number(route.id)} />;
    case 'tactics': return route.id !== undefined && Number(route.id) !== g.userClub && isRetro() ? <ClubTacticsView club={Number(route.id)} /> : <Tactics />;
    case 'training': return <Training />;
    case 'fixtures': return <Fixtures />;
    case 'competitions': return <Competitions id={route.id as string | undefined} />;
    case 'transfers': return <Transfers tab={route.tab} />;
    case 'find': return <ClassicFind tab={route.tab} />;
    case 'nation': return <ClassicNation id={route.id as number | undefined} tab={route.tab} />;
    case 'scouting': return isRetro() && cmScoutLogic(g) ? <Transfers tab="scout1" /> : <Scouting />;
    case 'staff': return <StaffScreen />;
    case 'finance': return <Finance />;
    case 'club': return <ClubScreen id={route.id as number | undefined} />;
    case 'board': return <BoardScreen />;
    case 'profile': return <ProfileScreen />;
    case 'draft': return <DraftLeagueScreen />;
    case 'community': return <div><Head title={t('cm.title')} />
      <CommunityHub defaultName={gs().manager.name} initialTab={route.tab as HubTab | undefined}
        legendHere={cmDatabase(gs()) === 'original' ? (id, name) => !!findLegend(id, name) : undefined}
        onLegend={cmDatabase(gs()) === 'original' ? (id, name) => {
          const p = findLegend(id, name);
          if (p) nav({ name: 'player', id: p.id });
        } : undefined} /></div>;
    case 'assistant': return <Assistant tab={route.tab} />;
    case 'compare': return <ComparePage />;
    case 'benchmark': return <Assistant tab="bench" />;
    case 'match': return <MatchScreen id={Number(route.id)} />;
    case 'matchday': return <MatchDay id={Number(route.id)} />;
    case 'intlday': return <IntlDay match={typeof route.id === 'string' ? route.id : undefined} />;
    case 'coefficients': return <UefaCoefficients />;
    case 'fiforules': return <TransferRules />;
    case 'nations': return <ClassicNations />;
    case 'leagues': return <ClassicSelectedLeagues />;
    case 'clubhistory': return <ClassicClubHistory cid={Number(route.id ?? g.userClub)} />;
    // klassisk: en spillet kamp vises som kampskærmen efter slutfløjt (samme faner og sidebjælke)
    case 'report': if (isRetro() && route.state?.none && route.state?.res && g.cmRsv) return <ReserveMatchClassic />; if (isRetro() && route.state?.none) return <NoRecentMatchesClassic club={route.id !== undefined ? Number(route.id) : undefined} res={!!route.state?.res} />; return isRetro() && !g.draft && (g.reports[Number(route.id)] || g.fixtures[Number(route.id)]?.result) ? <PlayedMatchClassic id={Number(route.id)} /> : <ReportScreen id={Number(route.id)} />;
    case 'history': return isRetro() ? <ClassicManagerHistory /> : <History />;
    case 'awards': return isRetro() && cmAwOn(g) ? <AwardsClassic /> : <Awards />;
    case 'international': return <International nation={route.id !== undefined ? Number(route.id) : undefined} />;
    case 'jobs': return <Jobs />;
    case 'options': return <Options />;
    case 'press': return <PressScreen />;
    case 'ranking': return isRetro() ? <ClassicHallOfFame fallback={<RankingScreen />} /> : <RankingScreen />;
    case 'managers': return <ManagersScreen />;
    case 'help': return <HelpScreen id={route.id as string | undefined} />;
  }
}

/** Klokken (slå notifikationer til) og "Installér app", kun når de er relevante */
function AppButtons({ onMsg }: { onMsg: (m: string) => void }) {
  const [notif, setNotif] = useState(notifyEnabled());
  const [inst, setInst] = useState(canInstall());
  useEffect(() => onInstallChange(() => setInst(canInstall())), []);
  return (
    <>
      {!notif && notifyAskable() && (
        <button className="small app-btn" title={t('top.notifyHint')} onClick={async () => {
          const ok = await setNotify(true);
          setNotif(ok);
          onMsg(t(ok ? 'top.notifyOn' : 'top.notifyDenied'));
        }}>🔔 <span className="app-btn-label">{t('top.notify')}</span></button>
      )}
      {inst && <button className="small app-btn" title={t('cl.go.installWhy')} onClick={async () => { if (await installApp()) onMsg(t('top.installed')); }}>⬇ <span className="app-btn-label">{t('top.install')}</span></button>}
    </>
  );
}

function FullscreenButton() {
  const [on, setOn] = useState(!!document.fullscreenElement);
  useEffect(() => {
    const h = () => setOn(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', h);
    return () => document.removeEventListener('fullscreenchange', h);
  }, []);
  if (!document.fullscreenEnabled) return null;
  return (
    <button className="small fullscreen-btn" title={on ? t('top.exitFullscreen') : t('top.fullscreen')} aria-label={on ? t('top.exitFullscreen') : t('top.fullscreen')}
      onClick={async () => {
        try {
          if (document.fullscreenElement) await document.exitFullscreen();
          else await document.documentElement.requestFullscreen();
        } catch { /* Browseren afviste skiftet. fullscreenchange styrer knappens tilstand. */ }
      }}>
      {on ? '⤡' : '⛶'}
    </button>
  );
}

/** CM 01/02 "Go on holiday ?": indstillingerne slås til med et klik (hvid), No/Yes */
function HolidayPanel({ untilMatch, onClose, onGo }: { untilMatch: boolean; onClose: () => void; onGo: (s: HolidaySettings) => void }) {
  useClassicDialog();
  const g = gs();
  const col = titleColors(g.userClub || undefined);
  // HUMAN_MANAGER +0x9b23: valgene bliver stående til næste ferie (skærmen 0x6b2d80 viser posten)
  const [set, setSet] = useState<HolidaySettings>(() => ({ ...(g.manager.holidayPrefs ?? {}) }));
  // originalens rækkefølge; afstanden efter 'onlyShortlist' (blank linje i skærmen)
  const keys: (keyof HolidaySettings)[] = ['rejectAll', 'rejectBelow', 'noBuy', 'onlyShortlist', 'applyJobs', 'useTactics', 'useSelection'];
  // 0x6b35c1: bud- og købsrækkerne udelukker hinanden (tre-tilstandsbytes)
  const toggle = (k: keyof HolidaySettings) => setSet((s) => holidayToggle(s, k));
  return (
    <div className="cx-dlg cx-confirm" role="dialog">
      <div className="cx-title" style={{ background: col.bg, color: col.fg }}><h2>{g.manager.name}</h2></div>
      <div className="cx-subtitle">{t('cl.mt.confirm')}</div>
      <div className="cx-dlg-body">
        <p className="cx-ts-intro" style={{ alignSelf: 'center' }}>{t(untilMatch ? 'cl.hol.qMatch' : 'cl.hol.q')}</p>
        <p className="cx-ts-intro">{t('cl.hol.settings')}</p>
        {keys.map((k) => <Fragment key={k}>{k === 'applyJobs' && <div className="cx-hol-gap" />}<button className={`cx-opt ${set[k] ? 'on' : ''}`} data-hol={k} onClick={() => toggle(k)}>{t(`cl.hol.${k}`)}</button></Fragment>)}
      </div>
      <div className="cx-ts-buttons cx-dlg-foot"><button onClick={onClose}>{t('common.no')}</button><button className="primary" onClick={() => onGo(set)}>{t('common.yes')}</button></div>
    </div>
  );
}

/**
 * Baggrunden til en skærm (som CM 01/02's pics.cfg): klubbens skærme = stadion udefra eller klubbens billede, turneringer =
 * turneringens billede, landshold = landets, træning/bestyrelse/transfer = deres egne og resten af ugen ens egen klub og
 * hverdagen (træningsbanen, bestyrelseslokalet). null = intet billede (så bruges den gamle Sunday League-pakke).
 */
/**
 * Originalens billeder (pics.cfg, Pictures/*.RGN). Reglen fra koden (background.cpp i Bosman-projektet): en klub/spiller/turnering
 * slår op i sin egen pics.cfg-post og falder tilbage til landets liste og så til et tilfældigt billede fra de første seks sektioner
 * (kun [NATIONS] England har billeder). Fra ejerens skærmbilleder: Finances & Info = [SI] (holdbilledet), træning = [TRAINING],
 * bestyrelsen = [BOARDROOM], transfers = [TRANSFER]; trofæer vises på hall of fame/klubhistorik (valgt, ikke fra koden).
 * Billedet er fast pr. skærm og dag (originalen trækker et nyt hver gang skærmen bygges).
 */
function originalBackground(g: GameState, route: Route, iso: string): string | null {
  const id = (route as { id?: string | number }).id;
  const salt = `${route.name}|${id ?? ''}`;
  switch (route.name) {
    case 'club': return originalBgUrl('si', iso, salt);
    case 'training': return originalBgUrl('training', iso, salt);
    case 'board': case 'finance': return originalBgUrl('boardroom', iso, salt);
    case 'transfers': return originalBgUrl('transfer', iso, salt);
    case 'ranking': case 'clubhistory': return originalBgUrl('trophy', iso, salt);
    default: return originalBgUrl('nation', iso, salt, g.nations[g.clubs[g.userClub]?.nation ?? -1]?.name);
  }
}

function screenBackground(g: GameState, route: Route, iso: string): string | null {
  // Sunday League eller en valgt baggrundspakke fra fællesskabet (Community → Backgrounds): pakkens billeder overalt
  if (sundayLeague() || bgPack()) return null;
  const own = g.clubs[g.userClub];
  // ugens øvrige skærme (nyheder m.m.): skiftevis klubben, træningsbanen, transfermarkedet og bestyrelseslokalet
  const k = Math.floor(Date.parse(`${iso}T12:00:00Z`) / 86400000) % 4;
  const week = () => (k === 0 ? clubBgUrl(own, iso) : k === 1 ? miscBgUrl('training', iso, 3) : k === 2 ? miscBgUrl('transfer', iso, 1) : miscBgUrl('boardroom', iso)) ?? clubBgUrl(own, iso) ?? miscBgUrl('training', iso);
  return specificBackground(g, route, iso) ?? week();
}

function specificBackground(g: GameState, route: Route, iso: string): string | null {
  const id = (route as { id?: string | number }).id;
  const own = g.clubs[g.userClub];
  const clubOf = (n: number) => g.clubs[n];
  switch (route.name) {
    case 'club': case 'clubhistory': return clubBgUrl(clubOf(Number(id ?? g.userClub)), iso);
    case 'player': { const p = g.players[Number(id)]; return clubBgUrl(p?.club ? clubOf(p.club) : undefined, iso) ?? nationBgUrl(g.nations[p?.nation ?? -1]?.name, iso); }
    case 'competitions': case 'fixtures': {
      const sc = route.name === 'competitions' ? shownComp(route) : id !== undefined ? String(id) : undefined;
      const c = sc !== undefined ? g.comps[sc] : own ? g.comps[own.league] : undefined;
      return compBgUrl(c?.name, iso) ?? (c?.nation === -1 ? compBgUrl(c.id === 'CL' ? 'UEFA Champions League' : c.name.includes('Europa') ? 'UEFA Europa League' : c.name, iso) : null);
    }
    case 'international': case 'intlday': return typeof id === 'number' ? nationBgUrl(g.nations[Number(id)]?.name, iso) : compBgUrl('FIFA World Cup', iso);
    case 'coefficients': return compBgUrl('UEFA Champions League', iso);
    case 'training': return miscBgUrl('training', iso);
    case 'board': case 'finance': return miscBgUrl('boardroom', iso) ?? clubBgUrl(own, iso);
    case 'transfers': case 'scouting': case 'find': return miscBgUrl('transfer', iso);
    case 'squad': case 'tactics': case 'assistant': return clubBgUrl(own, iso) ?? miscBgUrl('training', iso);
    default: return null;
  }
}

/** Turneringens logo og navn (kampens sidebjælke) */
function CompBadge({ id }: { id: string }) {
  const g = gs();
  const c = g.comps[id];
  const [failed, setFailed] = useState(false);
  const url = compLogoUrl(id, realCompName(c.name)) ?? (c.nation === -1 && /europa|uefa cup/i.test(c.name) ? compLogoUrl('UEFA', undefined) : null);
  return (
    <div className="cx-side-comp">
      {url && !failed && <img src={url} alt="" onError={() => setFailed(true)} />}
      <span>{compName(c.name)}</span>
    </div>
  );
}
