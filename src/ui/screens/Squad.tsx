
import { A } from '../../game/attributes';
import { gs, squad } from '../../game/state';
import { interestedClubs } from '../../game/transfers';
import { EyeIcon } from '../icons';
import type { Player } from '../../game/types';
import { avgRating } from '../../game/season';
import { money, t, dateFmt, natName } from '../../i18n';
import { Bar, FormList, Rating, Nat, Panel, PlayerLink, Table, Tabs, age, posStr, type Col } from '../components';
import { cliques } from '../../game/will';
import { useGame, useNav, useRouteState } from '../core';
import { Head } from './common';
import { isRetro } from '../theme';
import { ClassicSquad } from './SquadClassic';
import { SquadNumbers } from './SquadNumbers';
import { origLogic } from '../../game/rules';
import { hasReserveTeam } from '../../game/cmBTeam';
import { originalTag } from './SquadClassic';

/** Originalens statusmærker (get_player_status_code 0x4849f0) som moderne badges: farven følger alvoren */
const TAG_TONE: Record<string, string> = { Inj: 'bad', Sus: 'bad', Abs: 'bad', Unh: 'bad', Wpm: 'bad', Ine: 'bad', Cup: 'bad', Tir: 'warn', Yel: 'warn', Fut: 'warn', Trn: 'warn', Lst: 'warn', Req: 'warn', Ret: 'warn', Lon: '', Int: '', Wnt: 'good', Sct: 'good', Bid: 'good', Ctr: '', Bos: '' };

export function statusTags(p: Player, userClub: number) {
  if (origLogic()) {
    const o = originalTag(p, p.club);
    return (<>{o && <span className={`tag ${TAG_TONE[o.k] ?? ''}`} title={o.title}>{t(`cl.tag.${o.k}`)}</span>}{p.club === userClub && !!userClub && p.loan && p.loan.from === userClub && <span className="tag">{t('tag.loanOut')}</span>}</>);
  }
  return (
    <>
      {p.injury && <span className="tag bad" title={t(`injury.${p.injury.key}`)}>{t('tag.inj')} {p.injury.days}d</span>}
      {p.banned > 0 && <span className="tag bad">{t('tag.ban')} {p.banned}</span>}
      {p.listed && <span className="tag warn">{t('tag.listed')}{p.listPrice ? ` ${money(p.listPrice)}` : ''}</span>}
      {p.loan && <span className="tag">{p.loan.from === userClub ? t('tag.loanOut') : t('tag.loan')}</span>}
      {p.contract?.futureClub && <span className="tag warn">{t('tag.leaving')}</span>}
      {(p.unhappy ?? 0) > 60 && <span className="tag bad">{t('tag.unhappy')}</span>}
      {p.wantsAway && <span className="tag bad">{t('tag.wantsAway')}</span>}
      {p.demand && <span className="tag warn" title={t('tag.demandHint', { wage: money(p.demand.wage) })}>{t('tag.demand')}</span>}
      {p.club === userClub && !!userClub && <InterestTag p={p} />}
    </>
  );
}

/** Øje-ikon med antal klubber, der holder øje med en af ens egne spillere */
function InterestTag({ p }: { p: Player }) {
  const g = gs();
  const list = interestedClubs(p);
  if (!list.length) return null;
  const names = list.map((i) => g.clubs[i.club]?.name).filter(Boolean).join(', ');
  return <span className="tag interest" title={t('tag.interestHint', { clubs: names })}><EyeIcon /> {list.length}</span>;
}

export function SquadTable({ players, view, userClub }: { players: Player[]; view: string; userClub: number }) {
  const { nav } = useNav();
  // de tre bedste spillere i truppen markeres med en stjerne (som i CM 01/02)
  const stars = new Set([...players].filter((p) => p.club === userClub).sort((a, b) => b.ca - a.ca).slice(0, 3).map((p) => p.id));
  const base: Col<Player>[] = [
    { key: 'no', label: '#', render: (p) => (p.club === userClub || p.number ? p.number ?? '' : ''), sort: (p) => p.number ?? 100, className: 'num' },
    { key: 'pos', label: t('col.pos'), render: (p) => <span className="posk">{posStr(p)}</span>, sort: (p) => -p.pos.indexOf(Math.max(...p.pos)) },
    { key: 'name', label: t('col.name'), render: (p) => <>{stars.has(p.id) && <span className="star-player" title={t('tag.star')}>★</span>}<PlayerLink p={p} />{statusTags(p, userClub)}</>, sort: (p) => p.last },
    { key: 'age', label: t('col.age'), render: (p) => age(p), sort: (p) => age(p), className: 'num' },
    { key: 'nat', label: t('col.nat'), render: (p) => <Nat n={p.nation} />, sort: (p) => p.nation },
  ];
  let cols: Col<Player>[];
  if (view === 'attrs') {
    const keys: [string, number][] = [['cro', A.crossing], ['dri', A.dribbling], ['fin', A.finishing], ['hea', A.heading], ['mar', A.marking], ['otb', A.offTheBall], ['pas', A.passing], ['tck', A.tackling], ['tec', A.technique], ['cre', A.creativity], ['dec', A.decisions], ['pos', A.positioning], ['pac', A.pace], ['sta', A.stamina], ['str', A.strength], ['han', A.handling], ['ref', A.reflexes]];
    cols = [...base, ...keys.map(([k, i]) => ({
      key: `a${i}`, label: t(`short.${k}`), className: 'num', title: t(`attr.${['crossing','dribbling','finishing','heading','marking','offTheBall','passing','tackling','technique','creativity','decisions','positioning','pace','stamina','strength','handling','reflexes'][keys.findIndex((x) => x[1] === i)]}`),
      render: (p: Player) => { const v = Math.round(p.attrs[i]); return <span className={`attr ${v >= 16 ? 'a-top' : v >= 13 ? 'a-good' : v >= 9 ? 'a-mid' : v >= 5 ? 'a-low' : 'a-bad'}`}>{v}</span>; },
      sort: (p: Player) => p.attrs[i],
    }))];
  } else if (view === 'contracts') {
    cols = [...base,
      { key: 'value', label: t('col.value'), render: (p) => money(p.value), sort: (p) => p.value, className: 'num' },
      { key: 'wage', label: t('col.wage'), render: (p) => money(p.contract?.wage ?? 0), sort: (p) => p.contract?.wage ?? 0, className: 'num' },
      { key: 'exp', label: t('col.expires'), render: (p) => (p.contract ? dateFmt(p.contract.expires) : '-'), sort: (p) => p.contract?.expires ?? '' },
      { key: 'joined', label: t('col.joined'), render: (p) => (p.joined ? dateFmt(p.joined) : '-'), sort: (p) => p.joined ?? '' },
    ];
  } else {
    cols = [...base,
      { key: 'cond', label: t('col.cond'), render: (p) => <><Bar value={p.condition} /> <span className="muted">{Math.round(p.condition)}%</span></>, sort: (p) => p.condition },
      { key: 'mor', label: t('col.morale'), render: (p) => t(`morale.${p.morale >= 16 ? 'superb' : p.morale >= 13 ? 'good' : p.morale >= 9 ? 'okay' : 'poor'}`), sort: (p) => p.morale },
      { key: 'apps', label: t('col.apps'), render: (p) => `${p.stats.apps}${p.stats.subs ? ` (${p.stats.subs})` : ''}`, sort: (p) => p.stats.apps + p.stats.subs, className: 'num' },
      { key: 'gls', label: t('col.goals'), render: (p) => p.stats.goals, sort: (p) => p.stats.goals, className: 'num' },
      { key: 'ast', label: t('col.assists'), render: (p) => p.stats.assists, sort: (p) => p.stats.assists, className: 'num' },
      { key: 'av', label: t('col.avr'), render: (p) => (p.stats.ratingCount ? <Rating r={avgRating(p)} digits={2} /> : '-'), sort: (p) => avgRating(p), className: 'num' },
      { key: 'form', label: t('col.form'), render: (p) => <span className="nowrap"><FormList form={p.form} sep=" " /></span>, sort: (p) => (p.form.length ? p.form.reduce((s, x) => s + x, 0) / p.form.length : 0) },
      { key: 'value', label: t('col.value'), render: (p) => money(p.value), sort: (p) => p.value, className: 'num' },
    ];
  }
  return <Table rows={players} cols={cols} rowKey={(p) => p.id} onRow={(p) => nav({ name: 'player', id: p.id })} initialSort="pos" initialDir={1} rowClass={(p) => (p.injury ? 'injured' : '')} />;
}

export function Squad() {
  const g = useGame()!;
  // klassisk tema: to kolonner med udtagelsesknapper (træk og slip)
  return isRetro() && !g.draft ? <ClassicSquad /> : <ModernSquad />;
}

function ModernSquad() {
  const g = useGame()!;
  const { route, nav } = useNav();
  const [view, setView] = useRouteState('view', 'general');
  const all = squad(g.userClub);
  const separate = !g.draft && !!g.userClub && (hasReserveTeam(g, g.userClub) || all.some((p) => p.reserves));
  const reserves = separate && route.tab === 'reserves';
  const players = separate ? all.filter((p) => !!p.reserves === reserves) : all;
  const resTitle = t('cl.res.title', { club: g.clubs[g.userClub]?.short ?? '' });
  const loanedOut = Object.values(g.players).filter((p) => p.loan?.from === g.userClub);
  return (
    <div>
      <Head title={`${reserves ? resTitle : t('nav.squad')} (${players.length})`}>
        {separate && <button onClick={() => nav(reserves ? { name: 'squad' } : { name: 'squad', tab: 'reserves' })}>
          {reserves ? t('nav.squad') : resTitle} ({all.length - players.length})
        </button>}
        <Tabs tabs={[['general', t('squad.general')], ['attrs', t('squad.attrs')], ...(g.draft ? [] : [['contracts', t('squad.contracts')], ['numbers', t('sqn.title')]] as [string, string][])]} value={view} onChange={setView} />
      </Head>
      {view === 'numbers' && !g.draft ? <SquadNumbers players={all} /> : reserves && !players.length ? <div className="insight">{t('cl.res.none')}</div> : <SquadTable players={players} view={view} userClub={g.userClub} />}
      {!g.draft && !reserves && <Cliques />}
      {!reserves && loanedOut.length > 0 && (
        <>
          <h3 style={{ margin: '12px 0 6px' }} className="accent">{t('squad.loanedOut')}</h3>
          <SquadTable players={loanedOut} view="general" userClub={g.userClub} />
        </>
      )}
    </div>
  );
}

/** Omklædningsrummet: grupperinger og deres ledere */
export function Cliques() {
  const g = useGame()!;
  const list = cliques(g.userClub);
  if (!list.length) return null;
  return (
    <Panel title={t('clique.title')} className="flush" style={{ marginTop: 12 }}>
      <table className="grid">
        <tbody>
          {list.map((c, i) => {
            const leader = g.players[c.leader];
            return (
              <tr key={i}>
                <td>{t(`clique.${c.key}`, { nation: c.nation !== undefined ? natName(g.nations[c.nation]?.name) : '' })}</td>
                <td className="num">{c.members.length}</td>
                <td>{t('clique.leader')}: <PlayerLink p={leader} /></td>
                <td style={{ minWidth: 140 }}><Bar value={c.mood} max={20} /></td>
                <td className={leader && (leader.wantsAway || leader.morale < 8) ? 'bad' : 'muted'}>{leader && (leader.wantsAway || leader.morale < 8) ? t('clique.unrest') : leader && leader.morale >= 15 ? t('clique.lifts') : t('clique.calm')}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Panel>
  );
}

