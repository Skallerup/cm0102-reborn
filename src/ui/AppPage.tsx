import { useEffect, useState } from 'react';
import { DraftLanding } from './DraftLanding';
import { DraftRoom, draftSeen } from './Draft';
import type { GameState, Lang } from '../game/types';
import { getLang, t } from '../i18n';
import { NavProvider, useGame, type Route } from './core';
import { applyTheme, getTheme, modernOn, setTheme } from './theme';
import { hasGame, inSetup, notify, previewInfo } from '../game/state';
import { forgetLast, loadGame } from '../game/save';
import { getLast } from '../game/last';
import { getAccount } from '../online/account';
import { fetchRoom, forgetRoom, openSession, savedRooms, session } from '../online/client';
import { Shell } from './Shell';
import { Start } from './Start';
import { StartBackdrop } from './StartBackdrop';
import { bgSet, loadOriginalBgs, loadScreenBgs } from './backgrounds';
import { Landing } from './Landing';
import { kickoff } from './kickoff';
import { PublicProfilePage } from './Achievements';
import { PublicCommunityPage } from './Community';
import { AdminPage } from './Admin';
import type { HubTab } from './CommunityHub';
import { loadLogos } from './logos';
import { ConsentBanner } from './ConsentBanner';
import { InAppBanner } from './InAppBanner';
import { InstallTip } from './InstallTipBar';
import { clearPlay, markPlay, playMarked } from './playFlag';
import { reportError } from '../online/errors';
import { UpdateToast } from './UpdateToast';
import { ResumeFallback } from './ResumeFallback';
import { SaveGuard } from './SaveGuard';
import { PersistHint } from './PersistHint';
import { ConfirmHost } from './confirm'; // bekræftelsesdialogerne bruges kun i spillet (og confirm.tsx trækker det klassiske tema med)
import '../online/cloudSync'; // gemte spil i skyen, når man er logget ind
import { useLoginLink } from './Login';
import { trackPage } from '../analytics';

void loadLogos().then(() => notify());

/** Spillet og alle de tunge sider – hentes af ui/App.tsx, når forsiden ikke er nok (lazy) */
export default function AppPage() {
  // login via linket i mailen (?login=…)
  const [toast, setToast] = useState('');
  const [missing, setMissing] = useState(false);
  useEffect(() => { const on = () => setMissing(true); window.addEventListener('cm-resume-missing', on); return () => window.removeEventListener('cm-resume-missing', on); }, []);
  const [readFail, setReadFail] = useState(false);
  useEffect(() => { const on = () => setReadFail(true); window.addEventListener('cm-resume-readfail', on); return () => window.removeEventListener('cm-resume-readfail', on); }, []);
  useLoginLink((m) => { setToast(m); setTimeout(() => setToast(''), 6000); });
  return <><AppInner /><ResumeFallback /><SaveGuard /><ConsentBanner /><InAppBanner /><InstallTip /><UpdateToast /><PersistHint /><ConfirmHost />{toast && <div className="acc-toast" role="status" onClick={() => setToast('')}>{toast}</div>}{readFail && <div className="acc-toast" role="status" onClick={() => setReadFail(false)}>{t('start.readFailed')} <button className="small">OK</button></div>}{missing && <div className="acc-toast" role="status" onClick={() => setMissing(false)}>{t(getAccount() ? 'start.lastMissingCloud' : 'start.lastMissing')} <button className="small">OK</button></div>}</>;
}

function AppInner() {
  // nyt-spil-forløbet bygger en midlertidig verden til Select Team (ClassicStart.tsx) – for resten af siden er der stadig intet spil
  const g0 = useGame();
  const g = inSetup() ? null : g0;
  // temaet skifter, når et spil indlæses eller lukkes
  const inGame = !!g;
  useEffect(() => { applyTheme(); }, [inGame]);
  const [lang, setLangState] = useState<Lang>(getLang());
  // et sprog, der hentes efter et sprogskift: tegn alt igen, når teksterne er kommet
  const [, setLangTick] = useState(0);
  useEffect(() => {
    const on = () => { setLangTick((x) => x + 1); setLangState(getLang()); if (hasGame()) notify(); };
    window.addEventListener('cm-lang', on);
    return () => window.removeEventListener('cm-lang', on);
  }, []);
  // offentlig managerprofil (delt link: ?manager=<id>)
  const [managerParam, setManagerParam] = useState(() => new URLSearchParams(location.search).get('manager') ?? '');
  // draft-ligaens egen landingsside (?draft=1)
  const [draftPage, setDraftPage] = useState(() => new URLSearchParams(location.search).get('draft') === '1');
  const [adminParam, setAdminParam] = useState(() => new URLSearchParams(location.search).get('admin') === '1');
  // offentlig fællesskabsside (?community=1 eller ?suggestion=ID)
  const [communityParam, setCommunityParam] = useState(() => { const q = new URLSearchParams(location.search); return q.get('suggestion') ? Number(q.get('suggestion')) : q.get('community') || q.get('hall') ? 0 : -1; });
  // delt karriere i Hall of Fame (?hall=ID) og en bestemt fane (?community=1&tab=skins)
  const hallParam = Number(new URLSearchParams(location.search).get('hall')) || undefined;
  const tabParam = (new URLSearchParams(location.search).get('tab') ?? undefined) as HubTab | undefined;
  // ?room=KODE: er man allerede med i rummet (gemt i denne browser), genoptages det i stedet for at vise tilmeldingen igen
  // (før blev en genindlæsning til en ny, ekstra manager, som de andre så ventede på)
  const roomQ = new URLSearchParams(location.search).get('room')?.toUpperCase();
  const [resuming, setResuming] = useState(() => (roomQ ? savedRooms().some((r) => r.code === roomQ) : !kickoff() && !!getLast()));
  const [resumeProgress, setResumeProgress] = useState<number>();
  // forsiden vises for nye besøgende (ikke ved invitationslinks eller når man har trykket "Spil" i denne fane)
  // (sessionStorage kan kaste i indbyggede browsere – playFlag.ts har en hukommelseskopi, så Spil ikke fører tilbage til forsiden)
  const [landing, setLanding] = useState(() => {
    const q = new URLSearchParams(location.search); return !q.get('room') && !q.get('modern') && !q.get('play') && !playMarked();
  });
  const play = () => {
    markPlay();
    setLanding(false);
    window.scrollTo(0, 0);
  };
  const home = () => {
    clearPlay();
    setLanding(true);
  };

  // Genoptag det seneste spil efter en genindlæsning
  useEffect(() => {
    if (resuming || !landing) void (bgSet() === 'original' ? loadOriginalBgs() : loadScreenBgs());
  }, [resuming, landing]);
  useEffect(() => {
    if (!resuming) return;
    const last = getLast();
    (async () => {
      try {
        const mine = roomQ ? savedRooms().find((r) => r.code === roomQ) : undefined;
        if (mine) {
          // stadig med i rummet? (fjernet af værten → vis tilmeldingen)
          const room = await fetchRoom(mine.code).catch(() => null);
          if (room?.players.some((p) => p.pid === mine.pid)) await openSession(mine);
          else if (room) forgetRoom(mine.code);
        } else if (last?.kind === 'local') {
          if (!(await loadGame(last.id, setResumeProgress))) {
            // det gemte spil er væk (fx ryddet af en indbygget browser) – spilleren lander i menuen uden spil: meld det til admin
            const { storageDiag } = await import('../game/storageGuard');
            const { listSaves, resumeDiag } = await import('../game/save');
            const n = await listSaves().then((l) => l.length).catch(() => -1);
            // (23/11) lageret pr. nøgle: kunne IndexedDB slet ikke læses (fx et midlertidigt låst/ødelagt lager), er spillet måske ikke væk – så
            // huskes det seneste spil, og næste genindlæsning prøver igen (før: saves=0 og "glemt", som om det var slettet)
            const rd = await resumeDiag(last.id);
            // (25/11) et ryddet lager er ikke en kodefejl (browseren sletter, persisted=false): ingen fejlmelding – pegeren ryddes stille og spilleren får en
            // venlig besked. Kun et lager, der slet ikke kunne læses (idbError), meldes og huskes.
            if (rd.idbError) {
              // (5/12) lageret kan ikke åbnes (Chrome "Internal error opening backing store"): fejlen meldes med kategori (cat=idb-open) og om skykopien er
              // en udvej (fallback=cloud-offered/login-needed); spilleren får en besked + knap til skykopien (ui/ResumeFallback.tsx) – aldrig en tom skærm
              reportError(new Error(`ResumeMissing: the last local game could not be read from storage | cat=idb-open fallback=${getAccount() ? 'cloud-offered' : 'login-needed'} ${await storageDiag({ saves: n })} ${rd.text} id=${last.id.slice(0, 40)}`));
              window.dispatchEvent(new CustomEvent('cm-resume-idbfail', { detail: { id: last.id } }));
            }
            else { forgetLast(); window.dispatchEvent(new Event('cm-resume-missing')); }
            // var det en lokal kopi af et online-spil, så åbn det seneste online-spil i stedet
            const room = savedRooms()[0];
            if (room) await openSession(room);
          }
        } else if (last?.kind === 'online') {
          const creds = savedRooms().find((r) => r.code === last.code);
          if (creds) await openSession(creds);
          else forgetLast();
        }
      } catch (e) {
        // (5/12) en læsefejl i enhedens lager (iOS: "The I/O read operation failed", efter 3 forsøg i loadGame): spillet er ikke væk – pegeren beholdes,
        // så næste genindlæsning prøver igen, og spilleren får en forståelig besked (ikke en nedbrudsmelding)
        if (e instanceof Error && /I\/O|read operation|NotReadable|NotFoundError|UnknownError/i.test(`${e.name} ${e.message}`)) {
          console.warn('Genoptag: læsefejl i lageret', e);
          window.dispatchEvent(new Event('cm-resume-readfail'));
        } else if (e instanceof Error && (e.message === 'save-game-changed' || /Intet spil indlæst/.test(e.message))) {
          // (16/12) spillet blev aflæsset/erstattet, mens genoptagelsen kørte (spilleren gik til menuen eller åbnede et andet gem): et løb, ingen fejl
          console.warn('Genoptag: spillet var væk undervejs', e);
        } else {
          reportError(e instanceof Error ? new Error(`ResumeFailed: ${e.message}`) : e);
          forgetLast();
        }
      }
      setResuming(false);
    })();
  }, [resuming]);

  // sidevisninger til statistik og canonical-link til søgemaskiner
  const ds = session();
  const page = adminParam ? '' : communityParam >= 0 ? 'community' : managerParam ? 'manager' : resuming && !g ? '' : ds?.room?.draft ? 'draft-room'
    : !g && draftPage ? 'draft' : !g && landing ? 'landing' : !g ? 'start' : 'game';
  const canonical = page === 'draft' ? '?draft=1' : page === 'community' ? '?community=1' : '';
  useEffect(() => { if (page) trackPage(page, canonical); }, [page, canonical]);

  if (adminParam) return <AdminPage onClose={() => { history.replaceState(null, '', location.pathname); setAdminParam(false); }} />;
  if (communityParam >= 0) return <PublicCommunityPage id={communityParam || undefined} hallId={hallParam} tab={tabParam} onClose={() => { history.replaceState(null, '', location.pathname); setCommunityParam(-1); }} />;
  if (managerParam) return <PublicProfilePage pid={managerParam} onClose={() => { history.replaceState(null, '', location.pathname); setManagerParam(''); }} />;
  if (resuming && !g) return <StartBackdrop progress={resumeProgress} />;
  // draft-liga: lobby, keepers og draft vises, indtil sæsonen er bygget
  if (ds?.room?.draft && (ds.room.draft.phase !== 'playing' || !g || !draftSeen(ds.creds.code, ds.room.draft.season))) return <DraftRoom />;
  if (!g && draftPage) return <DraftLanding key={lang} onLang={setLangState} onBack={() => { history.replaceState(null, '', location.pathname); setDraftPage(false); window.scrollTo(0, 0); }} onCreate={() => { history.replaceState(null, '', `${location.pathname}?newdraft=1`); setDraftPage(false); play(); }} />;
  if (!g && landing) return <Landing key={lang} onPlay={play} onLang={setLangState} />;
  if (!g) return <Start key={lang} onLang={setLangState} onHome={home} />;
  return (<>
    {previewInfo() && <PreviewBar />}
    <NavProvider key={`${g.id}-${g.lang}`} initial={{ name: g.pendingFixture ? 'match' : 'inbox', id: g.pendingFixture ?? undefined }}
      storageKey={`cm-nav:${g.id}`} valid={(r) => validRoute(g, r)}>
      <Shell />
    </NavProvider>
  </>);
}

/** Admin-preview af en spillers spil: altid synlig bjælke – intet gemmes; Exit genindlæser admin (preview-spillet forsvinder) */
function PreviewBar() {
  const p = previewInfo()!;
  const [, tick] = useState(0);
  const retro = getTheme() === 'retro';
  return (
    <div className="preview-bar" role="status">
      <b>👁 PREVIEW</b><span className="pv-label">{p.label}</span><span className="pv-note">not saved</span>
      {modernOn() && <button onClick={() => { setTheme(retro ? 'club' : 'retro'); tick((x) => x + 1); notify(); }}>{retro ? 'Modern' : 'Classic'}</button>}
      <button onClick={() => { location.href = `${location.pathname}?admin=1`; }}>✕ Exit</button>
    </div>
  );
}

/** Findes det, en gemt side peger på, stadig (fx efter at have indlæst et ældre gemt spil)? */
function validRoute(g: GameState, r: Route): boolean {
  const id = Number(r.id);
  if (r.name === 'player') return !!g.players[id];
  if (r.name === 'club') return !!g.clubs[id];
  if (r.name === 'report') return !!g.reports[id] || !!g.miniReports?.[id] || !!r.state?.none;
  if (r.name === 'match') return !!g.fixtures[id];
  return true;
}
