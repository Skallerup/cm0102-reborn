import { useEffect, useState } from 'react';
import { dateFmt, t } from '../i18n';
import { getProfile } from '../online/rank';
import { monthlyAwards, replyNotices, type ReplyNotice } from '../online/hub';
import { AchievementsGrid } from './Achievements';
import { ShareCareerPanel } from './communityActions';
import { useCommunityRead } from './useCommunityRead';
import { useGame } from './core';

function Awards({ open }: { open: (id: number) => void }) {
  const [previous, setPrevious] = useState(0);
  const { data, status } = useCommunityRead(monthlyAwards, previous);
  return <section className="club-awards">
    <div className="row">
      <button className="small" onClick={() => setPrevious(previous ? 0 : 1)}>{t(previous ? 'hub.thisMonth' : 'hub.lastMonth')}</button>
      <strong>{data?.month}</strong>
    </div>
    <p>{t('hub.voteHint')}</p>
    {status}
    {data && (['manager', 'signing'] as const).map(category => <div key={category}>
      <b>{t(`hub.${category}`)}</b>
      {data[category].length === 0 && <p className="muted">{t('hub.noVotes')}</p>}
      {data[category].map(r => <button key={r.id} onClick={() => open(r.id)}>
        {category === 'manager' ? r.manager : r.signing} · {r.club} · ★ {r.votes}
      </button>)}
    </div>)}
  </section>;
}

export function ClubhouseExtras({ open, covered }: { open: (target: { hall: number } | { team: number }) => void; covered: boolean }) {
  const g = useGame();
  const pid = getProfile()?.pid;
  const [tab, setTab] = useState('');
  const [notices, setNotices] = useState<ReplyNotice[]>([]);
  const [failed, setFailed] = useState(false);
  const reading = tab === 'replies';
  const key = `cm0102.replies.read.${pid}`;
  const [seen, setSeen] = useState(() => { try { return localStorage.getItem(key) ?? ''; } catch { return ''; } });
  useEffect(() => {
    let active = true;
    if (pid) void replyNotices().then(r => {
      if (!active) return;
      setFailed('error' in r);
      if ('rows' in r) setNotices(r.rows);
    });
    return () => { active = false; };
  }, [pid, reading]);
  useEffect(() => {
    if (tab !== 'replies' || !notices[0]) return;
    setSeen(notices[0].at);
    try { localStorage.setItem(key, notices[0].at); } catch { /* privat fane */ }
  }, [tab, notices, key]);
  const n = notices.filter(r => r.at > seen).length;
  const best = g?.manager.history.filter(h => h.pos > 0).sort((a,b) => a.pos - b.pos)[0];
  return <div className="club-extras">
    <div className="club-tools">
      {['awards', ...(g && !g.draft ? ['records','share.btn'] : []), ...(pid ? ['replies'] : [])].map(k =>
        <button key={k} aria-expanded={tab === k} onClick={() => setTab(tab === k ? '' : k)}>
          {t(`hub.${k}`)}{k === 'replies' && n > 0 && ` (${n})`}
        </button>)}
    </div>
    {tab === 'awards' && !covered && <Awards open={hall => open({ hall })} />}
    {g && tab === 'records' && <div>
      <p><b>{g.manager.achStats?.wins ?? 0}</b> {t('pub.wins')} · <b>{g.manager.trophies.filter(x => !/month/i.test(x.comp)).length}</b> {t('pub.trophies')}</p>
      {best && <p>{t('hub.bestFinish')}: #{best.pos} · {g.clubs[best.club]?.name ?? best.clubName} · {best.season}/{String(best.season + 1).slice(-2)}</p>}
      <h3>{t('ach.panel')}</h3><AchievementsGrid unlocked={g.manager.ach ?? {}} />
    </div>}
    {g && tab === 'share.btn' && <ShareCareerPanel />}
    {tab === 'replies' && <div className="club-replies">
      {!notices.length && <p>{t(failed ? 'hub.loadFailed' : 'hub.noReplies')}</p>}
      {notices.map((r,i) => <button key={i} onClick={() => open(r.kind === 'hall' ? { hall: r.id } : { team: r.id })}>
        {r.name} · {t(r.kind === 'hall' ? 'hub.tab.hall' : 'hub.tab.teams')} · {dateFmt(r.at.slice(0,10))} →
      </button>)}
    </div>}
  </div>;
}
