// CM Reborns egne genveje i det klassiske tema: en fast, tydeligt adskilt sektion nederst i venstre sidebar (ejerens beslutning 30/11).
// Ikke en del af originalens skærme. Populære spillere · Støt · Installér som app · Notifikationer · Profil · Fællesskab.
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { LEGENDS, CHEAP_CULT_KEYS, MORE_CULT } from '../game/legends';
import { bargainLists, type Bargain } from '../game/bargains';
import { askingPrice } from '../game/transfers';
import { ageOn } from '../game/dates';
import { cmDatabase } from '../game/newgame';
import { gs } from '../game/state';
import type { Player } from '../game/types';
import { getLang, money, t } from '../i18n';
import { communityAvailable, listSuggestions } from '../online/community';
import { getProfile } from '../online/rank';
import { Modal } from './components';
import { CommunityHub } from './CommunityHub';
import { useNav } from './core';
import { isStandalone, installPossible, runInstall, probeInstalled, installedInBrowser, openInstalledApp } from './installTip';
import { ProfileModal } from './ProfileModal';
import { NOTIFY_TYPES, notifyStatus, notifyTypeOn, notifyUser, onInstallChange, setNotify, setNotifyType, type NotifyType } from './notify';
import { replyNotices } from '../online/hub';
import { SupportBox } from './SupportBox';

const P: Record<string, string> = {
  pop: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  support: 'M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z',
  open: 'M14 4h6v6M20 4l-9 9M18 14v5H5V6h5',
  install: 'M12 4v10m0 0l-4-4m4 4l4-4M5 19h14',
  bell: 'M6 16V11a6 6 0 0112 0v5l1.5 2h-15zM10 20a2 2 0 004 0',
  bellOff: 'M6 16V11a6 6 0 0112 0v5l1.5 2h-15zM10 20a2 2 0 004 0M4 4l16 16',
  profile: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 20c0-4 3.6-6 8-6s8 2 8 6',
  community: 'M4 6h16M4 12h16M4 18h10',
};
const Ico = ({ n }: { n: string }) => <svg className="rs-ico" viewBox="0 0 24 24" aria-hidden="true"><path d={P[n]} /></svg>;

/** kultspiller i det aktuelle spil: id'erne er fra 3.9.68 – i 3.9.60 (og andre databaser) findes spilleren på navnet */
export function findLegend(id: number, name: string): Player | undefined {
  const g2 = gs(), key = name.toLowerCase();
  return g2.players[id]?.last && `${g2.players[id].first} ${g2.players[id].last}`.trim().toLowerCase() === key ? g2.players[id]
    : Object.values(g2.players).find((x) => `${x.first} ${x.last}`.trim().toLowerCase() === key || x.last.toLowerCase() === key);
}

function PopularModal({ onClose }: { onClose: () => void }) {
  const { nav } = useNav();
  const g = gs();
  const orig = cmDatabase(g) === 'original';
  const lang = getLang();
  const open = (p: Player) => { onClose(); nav({ name: 'player', id: p.id }); };
  const row = (b: Bargain) => {
    const p = b.p;
    const price = b.free ? (p.club === 0 ? t('rs.pop.freeAgent') : `${money(b.price)} · ${t('rs.pop.expiring')}`) : money(b.price);
    return (
      <button key={p.id} className="rs-pl" onClick={() => open(p)}>
        <b>{p.first} {p.last}</b><span>{g.clubs[p.club]?.name ?? ''}{p.club ? ' · ' : ''}{ageOn(p.dob, g.date)} · {price}</span>
      </button>
    );
  };
  const cult = orig ? LEGENDS.filter((l) => CHEAP_CULT_KEYS.includes(l.key)) : [];
  const cultPl = cult.map((l) => findLegend(l.id, l.name));
  const more = orig ? MORE_CULT.map((n) => findLegend(0, n)).filter((p): p is Player => !!p) : [];
  const skip = new Set<number>([...cultPl, ...more].filter((p): p is Player => !!p).map((p) => p.id));
  const { cheap, free } = bargainLists(skip);
  const mk = (p: Player): Bargain => ({ p, age: ageOn(p.dob, g.date), price: askingPrice(p) || p.value, free: false });
  const body = (
    <>
      <p className="muted" style={{ marginTop: 0 }}>{t(orig ? 'rs.pop.introOrig' : 'rs.pop.introNew')}</p>
      {orig && <>
        <h4 className="rs-h">{t('rs.pop.cult')}</h4>
        <div className="rs-list">
          {cult.map((l, i) => {
            const p = cultPl[i];
            return (
              <div key={l.key} className={`rs-leg ${p ? '' : 'rs-off'}`}>
                {p ? <button className="rs-pl" onClick={() => open(p)}><b>{l.name}</b><span>{lang === 'da' ? l.da : (l as unknown as Record<string, string>)[lang] ?? l.en}</span></button>
                  : <><b>{l.name}</b><span>{t('rs.pop.notHere')}</span></>}
              </div>
            );
          })}
        </div>
        {more.length > 0 && <><h4 className="rs-h">{t('rs.pop.cultMore')}</h4><div className="rs-list">{more.map((p) => row(mk(p)))}</div></>}
      </>}
      <h4 className="rs-h">{t('rs.pop.cheap')}</h4><div className="rs-list">{cheap.map(row)}</div>
      <h4 className="rs-h">{t('rs.pop.free')}</h4><div className="rs-list">{free.map(row)}</div>
    </>
  );
  return <Modal title={t('rs.pop')} onClose={onClose}><div data-testid="rs-popular" className="rs-scroll">{body}</div></Modal>;
}

function InstallGuide({ onClose }: { onClose: () => void }) {
  return (
    <Modal title={t('rs.install')} onClose={onClose}>
      <div data-testid="rs-install-guide" className="rs-guide">
        {isStandalone() ? <p>{t('rs.install.done')}</p> : <>
          <p>{t('rs.install.ios')}</p><p>{t('rs.install.android')}</p><p>{t('rs.install.desktop')}</p><p>{t('rs.install.inapp')}</p>
        </>}
      </div>
    </Modal>
  );
}

function NotifyModal({ onClose }: { onClose: () => void }) {
  const [, force] = useState(0);
  const st = notifyStatus();
  return (
    <Modal title={t('rs.notif')} onClose={onClose}>
      <div data-testid="rs-notif" className="rs-guide">
        <p><b>{t('rs.notif.status')}: </b><span data-testid="rs-notif-status">{t(`rs.notif.st.${st}`)}</span></p>
        {st !== 'unsupported' && st !== 'blocked' && (
          <p><button className={`small ${st === 'on' ? '' : 'primary'}`} onClick={async () => { await setNotify(st !== 'on'); force((x) => x + 1); }}>{t(st === 'on' ? 'rs.notif.turnOff' : 'rs.notif.turnOn')}</button></p>
        )}
        <div className="rs-types">
          {NOTIFY_TYPES.map((ty: NotifyType) => (
            <label key={ty} className="rs-type"><input type="checkbox" checked={notifyTypeOn(ty)} onChange={(e) => { setNotifyType(ty, e.target.checked); force((x) => x + 1); }} /> {t(`rs.notif.t.${ty}`)}</label>
          ))}
        </div>
      </div>
    </Modal>
  );
}

/** svar på ens egne forslag/fejlrapporter: kontrolleres én gang pr. start (første gang gemmes blot de eksisterende svar) */
const RKEY = 'cm-notify-replies';
let checkedReplies = false;
function checkReplies() {
  if (checkedReplies || !communityAvailable() || notifyStatus() !== 'on' || !notifyTypeOn('replies')) return;
  const prof = getProfile();
  if (!prof) return;
  checkedReplies = true;
  void replyNotices().then(r => {
    if (!('rows' in r) || !r.rows[0]) return;
    const key = `${RKEY}.club.${prof.pid}`;
    try {
      const last = [localStorage.getItem(key) ?? '', localStorage.getItem(`cm0102.replies.read.${prof.pid}`) ?? ''].sort()[1];
      if (r.rows[0].at > last) notifyUser('CM Reborn', `${t('hub.replies')} · ${r.rows[0].name}`, 'replies');
      localStorage.setItem(key, r.rows[0].at);
    } catch { /* privat vindue */ }
  });
  void listSuggestions('new').then((r) => {
    if (!r) return;
    const mine = r.items.filter((s) => s.pid === prof.pid && s.reply);
    let seen: number[] | null = null;
    try { seen = JSON.parse(localStorage.getItem(RKEY) ?? 'null'); } catch { /* ignorer */ }
    const fresh = seen ? mine.filter((s) => !seen!.includes(s.id)) : [];
    try { localStorage.setItem(RKEY, JSON.stringify(mine.map((s) => s.id))); } catch { /* privat vindue */ }
    if (fresh.length) notifyUser('CM Reborn', t('rs.notif.reply', { title: fresh[0].title }), 'replies');
  });
}

// sammenfoldet/åben: kun i denne session – åben ved hver start og indlæsning (ejeren 2/12)
let rebornOpen = true;

// Dialogen ejes af Shell, så en roteret telefon ikke afmonterer en påbegyndt kommentar sammen med mobilmenuen.
export function CommunityDialog({ close }: { close: () => void }) {
  const { nav } = useNav();
  const g = gs(), orig = cmDatabase(g) === 'original';
  return createPortal(<Modal wide title={t('nav.community')} onClose={close}><div className="cx-community" data-testid="cx-community"><CommunityHub defaultName={g.manager.name}
    legendHere={orig ? (id, name) => !!findLegend(id, name) : undefined}
    onLegend={orig ? (id, name) => { const p = findLegend(id, name); if (p) { close(); nav({ name: 'player', id: p.id }); } } : undefined} /></div></Modal>, document.body);
}

export function RebornSide({ onCommunity }: { onCommunity: () => void }) {
  const [show, setShow] = useState<'pop' | 'support' | 'guide' | 'notif' | null>(null);
  const [login, setLogin] = useState(false);
  const [open, setOpenState] = useState(rebornOpen);
  const setOpen = (v: boolean) => { rebornOpen = v; setOpenState(v); };
  const [, setInst] = useState(0);
  useEffect(() => onInstallChange(() => setInst((x) => x + 1)), []);
  useEffect(() => { probeInstalled(() => setInst((x) => x + 1)); }, []);
  useEffect(() => { checkReplies(); }, []);
  const close = () => setShow(null);
  const installed = isStandalone();
  const openable = installedInBrowser();
  const st = notifyStatus();
  return (
    <section className={`cx-reborn ${open ? '' : 'cx-reborn-closed'}`} data-testid="cx-reborn" aria-label="CM Reborn">
      <button type="button" className="cx-reborn-h" data-testid="rs-fold" aria-expanded={open} onClick={() => setOpen(!open)}>CM Reborn<span className="cx-reborn-fold" aria-hidden="true">{open ? '▾' : '▴'}</span></button>
      {open && <div className="cx-reborn-grid">
        <button data-testid="rs-btn-pop" onClick={() => setShow('pop')} title={t('rs.pop')}><Ico n="pop" />{t('rs.pop.short')}</button>
        <button data-testid="rs-btn-community" disabled={!communityAvailable()} onClick={onCommunity} title={t('nav.community')}><Ico n="community" />{t('nav.community')}</button>
        <button data-testid="rs-btn-install" disabled={installed} onClick={() => { if (openable) openInstalledApp(); else if (installPossible()) runInstall(); else setShow('guide'); }} title={t('cl.go.installWhy')}><Ico n={openable ? 'open' : 'install'} />{installed ? t('rs.install.installed') : openable ? t('rs.install.open') : t('rs.install.short')}</button>
        <button data-testid="rs-btn-profile" onClick={() => setLogin(true)} title={t('rs.profile')}><Ico n="profile" />{t('rs.profile')}</button>
        <button data-testid="rs-btn-notif" onClick={() => setShow('notif')} title={`${t('rs.notif')}: ${t(`rs.notif.st.${st}`)}`}><Ico n={st === 'on' ? 'bell' : 'bellOff'} />{t('rs.notif')}<i className={`rs-dot rs-${st}`} aria-label={t(`rs.notif.st.${st}`)} /></button>
        <button data-testid="rs-btn-support" onClick={() => setShow('support')} title={t('sb.menu')}><Ico n="support" />{t('rs.support')}</button>
      </div>}
      {show === 'pop' && createPortal(<PopularModal onClose={close} />, document.body)}
      {show === 'support' && createPortal(<Modal title={t('sb.menu')} onClose={close}><SupportBox full /></Modal>, document.body)}
      {show === 'guide' && createPortal(<InstallGuide onClose={close} />, document.body)}
      {show === 'notif' && createPortal(<NotifyModal onClose={close} />, document.body)}
      {login && createPortal(<ProfileModal onClose={() => setLogin(false)} />, document.body)}
    </section>
  );
}
