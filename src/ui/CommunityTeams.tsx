// Fællesskab → Hold: del dit holdkort (startelleven på banen) og se andres. Klassisk stil: klubfarver i toppen, bane som i taktikskærmen.
import { useState } from 'react';
import { act as gameAction } from '../game/actions';
import { sharedTactic } from '../../api/_lib/sharedTactic';
import { ageOn } from '../game/dates';
import { cmDatabase } from '../game/newgame';
import { scoutStars } from '../game/scouting';
import { squad } from '../game/state';
import { autoSelect, newTactic } from '../game/tactics';
import type { GameState } from '../game/types';
import { compName, dateFmt, t } from '../i18n';
import { commentTeam, deleteTeam, getTeamCard, likeTeam, listTeams, reportTeam, shareTeam, type TeamCard, type TeamRow } from '../online/community';
import { getProfile } from '../online/rank';
import { ProfileGate } from './Community';
import { Discussion } from './Discussion';
import { useCommunityRead } from './useCommunityRead';
import { Modal, Stars, posStr } from './components';
import { useGame } from './core';

const errText = (e: string) => (t(`hub.err.${e}`) === `hub.err.${e}` ? t('hub.err.error') : t(`hub.err.${e}`));
const seasonStr = (y: number) => `${y}/${String((y + 1) % 100).padStart(2, '0')}`;
const lum = (hex: string) => { const n = parseInt(hex.slice(1), 16) || 0; return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255); };
/** Klubfarverne som overskrift: 2. farve er teksten, hvis den kan læses – ellers hvid/mørk */
const head = (c: string[]) => { const bg = c[0] || '#888888', fg = c[1] || '#ffffff'; return { background: bg, color: Math.abs(lum(bg) - lum(fg)) > 70 ? fg : lum(bg) > 140 ? '#101010' : '#ffffff' }; };

/** Holdkortet bygges af brugerens taktik: de 11 på banen med pladsernes koordinater (som taktikskærmen) */
export function buildTeamCard(g: GameState, note: string): TeamCard | null {
  const tac = g.tactic?.lineup.some(Boolean) ? g.tactic : autoSelect(g.tactic ?? newTactic('4-4-2'), squad(g.userClub)), club = g.clubs[g.userClub];
  if (!tac || !club) return null;
  const players = tac.slots.map((s, i) => {
    const p = g.players[tac.lineup[i]];
    if (!p) return null;
    const [lo, hi] = scoutStars(p).ability;
    return { name: `${p.first[0] ? p.first[0] + '. ' : ''}${p.last}`.trim(), pos: posStr(p), age: ageOn(p.dob, g.date), stars: Math.round(((lo + hi) / 2) * 2) / 2, x: s.x, y: s.y };
  }).filter((x): x is NonNullable<typeof x> => !!x);
  const lg = g.comps[club.league];
  const rows = lg?.table ? [...lg.table].sort((a, b) => b.pts - a.pts || b.gf - b.ga - (a.gf - a.ga) || b.gf - a.gf) : [];
  const idx = rows.findIndex((r) => r.club === g.userClub);
  return {
    club: club.name, league: compName(lg?.name ?? ''), season: seasonStr(g.season), date: g.date, db: cmDatabase(g) === 'original' ? 'original' : 'modern',
    formation: tac.formation, pos: idx >= 0 ? idx + 1 : 0, pts: idx >= 0 ? rows[idx].pts : 0, note, colors: [club.colors[0], club.colors[1] ?? '#ffffff'], players,
  };
}

export function Pitch({ card, compact }: { card: TeamCard; compact?: boolean }) {
  const dot = card.colors[0] || '#b3141b';
  return (
    <div className={`ct-pitch${compact ? ' compact' : ''}`} aria-hidden={compact}>
      <svg viewBox="0 0 68 100" preserveAspectRatio="none">
        <g stroke="#ffffff88" strokeWidth="0.35" fill="none">
          <rect x="1" y="1" width="66" height="98" /><line x1="1" y1="50" x2="67" y2="50" /><circle cx="34" cy="50" r="9" />
          <rect x="14" y="1" width="40" height="16" /><rect x="14" y="83" width="40" height="16" /><rect x="25" y="1" width="18" height="6" /><rect x="25" y="93" width="18" height="6" />
        </g>
      </svg>
      {card.players.map((p, i) => (
        <div key={i} className="ct-slot" style={{ left: `${p.y}%`, top: `${97 - p.x * 0.92}%` }}>
          <i style={p.pos === 'GK' ? { background: '#2f8f2a', color: '#fff' } : { background: dot, color: card.colors[1] || '#fff' }}>{p.pos.replace(/\s/g, '')}</i>
          {!compact && <span>{p.name.split(' ').slice(-1)[0]}</span>}
        </div>
      ))}
    </div>
  );
}

/** Selve kortet: klubfarvet overskrift, placering/point, bane med startelleven og spillerliste */
export function TeamCardView({ card, by }: { card: TeamCard; by?: string }) {
  return (
    <div className="ct-card">
      <div className="ct-head" style={head(card.colors)}>
        <b>{card.club}</b>
        <span>{[card.league, card.season, card.date && dateFmt(card.date)].filter(Boolean).join(' · ')}</span>
      </div>
      <div className="ct-stats">
        <div><small>{t('ct.pos')}</small><b>{card.pos ? `${card.pos}.` : '–'}</b></div>
        <div><small>{t('ct.pts')}</small><b>{card.pts}</b></div>
        <div><small>{t('ct.form')}</small><b>{card.formation}</b></div>
        <div><small>{t('ct.db')}</small><b>{card.db === 'original' ? '01/02' : '26/27'}</b></div>
      </div>
      <div className="ct-body">
        <Pitch card={card} />
        <table className="ct-xi"><tbody>{card.players.map((p, i) => <tr key={i}><td>{p.pos}</td><td>{p.name}</td><td>{p.age}</td><td><Stars range={[p.stars, p.stars]} /></td></tr>)}</tbody></table>
      </div>
      {card.note && <p className="ct-note">“{card.note}”</p>}
      {by && <small className="ct-by">{t('ct.by', { name: by })}</small>}
    </div>
  );
}

export function TeamsTab({ openId }: { openId?: number }) {
  const g = useGame();
  const [sort, setSort] = useState<'new' | 'top'>('new');
  const { data, setData, status, refresh } = useCommunityRead(listTeams, sort);
  const rows = data?.items, liked = data?.liked ?? [];
  const [open, setOpen] = useState<number | null>(openId ?? null);
  const [sharing, setSharing] = useState(false);
  const toggle = async (r: TeamRow) => {
    const on = !liked.includes(r.id);
    if ('error' in (await likeTeam(r.id, on))) return;
    setData(cur => cur && ({
      liked: on ? [...cur.liked, r.id] : cur.liked.filter(x => x !== r.id),
      items: cur.items.map(x => x.id === r.id ? { ...x, likes: x.likes + (on ? 1 : -1) } : x),
    }));
  };
  return (
    <div className="ct-tab">
      <p className="muted" style={{ marginTop: 0 }}>{t('ct.intro')}</p>
      <div className="ct-bar">
        <div className="ct-sort">
          <button className={sort === 'new' ? 'on' : ''} onClick={() => setSort('new')}>{t('hub.hall.new')}</button>
          <button className={sort === 'top' ? 'on' : ''} onClick={() => setSort('top')}>{t('ct.top')}</button>
        </div>
        {g && <button className="primary" onClick={() => setSharing(true)} data-testid="ct-share">{t('ct.share')}</button>}
      </div>
      {!g && <div className="muted" style={{ marginBottom: 8 }}>{t('ct.inGame')}</div>}
      {status}
      {!rows ? null : rows.length === 0 ? <div className="empty">{t('ct.empty')}</div> : (
        <div className="ct-list">
          {rows.map((r) => (
            <div key={r.id} className="ct-item">
              <button className="ct-open" onClick={() => setOpen(r.id)}>
                <div className="ct-head" style={head(r.card.colors)}><b>{r.card.club}</b><span>{[r.card.league, r.card.season].filter(Boolean).join(' · ')}</span></div>
                <div className="ct-mini"><span><b>{r.card.pos ? `${r.card.pos}.` : '–'}</b> {t('ct.pos')}</span><span><b>{r.card.pts}</b> {t('ct.pts')}</span><span><b>{r.card.formation}</b></span></div>
                {r.card.note && <p className="ct-note">“{r.card.note}”</p>}
              </button>
              <div className="ct-foot">
                <small>{r.name}{r.created ? ` · ${dateFmt(r.created.slice(0, 10))}` : ''}</small>
                <span>
                  <button className={`ct-like ${liked.includes(r.id) ? 'on' : ''}`} onClick={() => toggle(r)} title={t('ct.like')} data-testid="ct-like">♥ {r.likes}</button>
                  <button className="small" onClick={() => setOpen(r.id)}>{t('hub.comments')} ({r.comments})</button>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
      {open !== null && <TeamModal id={open} onClose={() => setOpen(null)} onChanged={refresh} />}
      {sharing && g && <ShareTeamModal g={g} onClose={() => setSharing(false)} onDone={(id) => { setSharing(false); refresh(); setOpen(id); }} />}
    </div>
  );
}

export function ShareTeamModal({ g, onClose, onDone }: { g: GameState; onClose: () => void; onDone: (id: number) => void }) {
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [, setTick] = useState(0);
  const card = buildTeamCard(g, note);
  const [include, setInclude] = useState(false);
  const send = async () => {
    if (!card || busy) return;
    setBusy(true);
    const r = await shareTeam(include ? { ...card, tactic: sharedTactic(g.tactic) } : card);
    setBusy(false);
    if ('error' in r) setMsg(errText(r.error)); else onDone(r.id);
  };
  return (
    <Modal title={t('ct.shareTitle')} onClose={onClose} wide>
      {!getProfile() ? <ProfileGate defaultName={g.manager.name} onDone={() => setTick((x) => x + 1)} /> : !card || card.players.length === 0 ? <div className="muted">{t('ct.noXI')}</div> : (
        <div className="ct-share">
          <TeamCardView card={card} by={getProfile()!.name} />
          {g.tactic && <label><input type="checkbox" checked={include} onChange={e => setInclude(e.target.checked)} /> {t('hub.includeTac')}</label>}
          <div className="hub-discussion">
            <label>{t('hub.sharePrompt')}
              <textarea rows={3} maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t('ct.notePh')} data-testid="ct-note" />
            </label>
            <button className="primary" disabled={busy} onClick={send} data-testid="ct-send">{t('ct.send')}</button>
          </div>
          <small className="muted">{t('ct.privacy')}</small>
          {msg && <div className="insight warn" style={{ marginTop: 8 }}>{msg}</div>}
        </div>
      )}
    </Modal>
  );
}

export function TeamModal({ id, onClose, onChanged }: { id: number; onClose: () => void; onChanged: () => void }) {
  const g = useGame();
  const { data: d, status, refresh: load } = useCommunityRead(getTeamCard, id);
  const plan = d && d !== 'missing' && sharedTactic(d.team.card.tactic);
  const label = d && d !== 'missing' ? `${d.team.card.formation} · ${d.team.card.club} #${id}` : '';
  const imported = g?.savedTactics.some(x => x.name === label);
  const [msg, setMsg] = useState('');
  const act = async (p: Promise<{ ok: true } | { error: string }>, done?: string) => { const r = await p; setMsg('error' in r ? errText(r.error) : done ?? ''); if (!('error' in r)) load(); return r; };
  return (
    <Modal title={d && d !== 'missing' ? d.team.card.club : t('ct.title')} onClose={onClose} wide>
      {status}
      {!d ? null : d === 'missing' ? <div className="empty">{t('ct.missing')}</div> : (
        <div className="ct-share ct-conversation">
          <TeamCardView card={d.team.card} by={d.team.name} />
          <div>
            <div className="ct-actions">
              {g && !g.draft && plan && <button disabled={imported || g.savedTactics.length >= 10} onClick={() => {
                if (g.savedTactics.length >= 10 || g.savedTactics.some(x => x.name === label)) return;
                const next = { ...newTactic('4-4-2'), ...plan, formation: d.team.card.formation, name: label };
                gameAction({ t: 'savedTactics', list: [...g.savedTactics, next] });
              }}>{t(imported ? 'hub.tacSaved' : g.savedTactics.length >= 10 ? 'hub.tacFull' : 'hub.importTac')}</button>}
              <button className={`ct-like ${d.liked ? 'on' : ''}`} onClick={() => act(likeTeam(id, !d.liked)).then(onChanged)}>♥ {d.team.likes}</button>
              {d.mine ? <button onClick={() => act(deleteTeam(id)).then(r => { if (!('error' in r)) { onChanged(); onClose(); } })}>{t('ct.delete')}</button> : getProfile() && <button onClick={() => act(reportTeam(id), t('ct.reported'))}>{t('ct.report')}</button>}
            </div>
            <h4>{t('hub.comments')} ({d.comments.length})</h4>
            {d.comments.map((c) => <div key={c.i} className="ct-cm"><b>#{c.i + 1} {c.name}</b>{c.replyName && ` → ${c.replyName}`} <small>{dateFmt(c.at.slice(0, 10))}</small><div>{c.text}</div></div>)}
            <Discussion kind="team" comments={d.comments} send={(text, i) => commentTeam(id, text, i)} onSent={() => { load(); onChanged(); }} />
            {msg && <div className="insight" style={{ marginTop: 8 }}>{msg}</div>}
          </div>
        </div>
      )}
    </Modal>
  );
}
