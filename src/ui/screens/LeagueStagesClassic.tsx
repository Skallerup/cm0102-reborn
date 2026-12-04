// Ligaens Stages-fane i klassisk tema (CM 01/02, billede 4/12): Round- og Stage-menuerne øverst til højre, "Playoff Semi Final" i gult og play-off-opgørene
// som rækker (divisionsmærke · samlet mål · hjemmehold · sidste kamps resultat med "e" · udehold · samlet mål · mærke). Stage = League (tabellen) eller Playoff.
import type { Competition } from '../../game/types';
import { defaultPlayoffRound, playoffOf, playoffRounds, playoffRows } from '../../game/cmPlayoffView';
import { hasMatchView } from '../../game/miniReport';
import { compName, t } from '../../i18n';
import { useGame, useNav, useRouteState } from '../core';
import { CxDrop, CxLink, clubRoute, compAbbr } from '../classic';
import { LeagueTables } from './Competitions';

/** Divisionsmærket som i Select Team: England PL/D1/D2/D3, ellers forkortelsen af ligaens navn */
function Div({ club }: { club: number }) {
  const g = useGame()!;
  const l = g.leagues[g.clubs[club]?.league ?? ''];
  const eng = g.nations.findIndex((n) => n.name === 'England');
  const code = !l ? '' : l.nation === eng && l.tier >= 1 && l.tier <= 4 ? ['PL', 'D1', 'D2', 'D3'][l.tier - 1] : compAbbr(compName(l.name));
  return <span className="cx-code">{code}</span>;
}

export function LeagueStages({ comp }: { comp: Competition }) {
  const g = useGame()!;
  const { nav } = useNav();
  const po = playoffOf(g, comp);
  const [stage, setStage] = useRouteState<string>(`lgStage:${comp.id}`, po ? 'playoff' : 'league');
  const [round, setRound] = useRouteState<string>(`lgRound:${comp.id}`, po ? defaultPlayoffRound(po) : 'SF');
  const [view, setView] = useRouteState(`tblView`, 'overall');
  const inPlayoff = !!po && stage === 'playoff';
  const rounds = po ? playoffRounds(po) : [];
  const rnd = rounds.includes(round) ? round : rounds[0] ?? '';
  const roundName = (r: string) => t(`cl.stg.${r}`);
  const stageDrop = (
    <CxDrop label={t('cl.cup.stage')} align="right" items={[
      { key: 'league', label: t('cl.stg.league'), checked: !inPlayoff, onClick: () => setStage('league') },
      ...(po ? [{ key: 'playoff', label: t('cl.stg.playoff'), checked: inPlayoff, onClick: () => setStage('playoff') }] : []),
    ]} />
  );
  if (!inPlayoff) {
    return (
      <>
        <div className="cx-tools cx-tools-inline">
          <CxDrop label={t('cl.sq.view')} items={(['overall', 'home', 'away'] as const).map((k) => ({ key: k, label: t(`cl.lg.v.${k}`), checked: view === k, onClick: () => setView(k) }))} />
          <span className="grow" />
          {stageDrop}
        </div>
        <div className="cx-subtitle">{t('cl.lg.table')}</div><LeagueTables comp={comp} view={view as 'overall' | 'home' | 'away'} />
      </>
    );
  }
  const rows = playoffRows(g, po!, rnd);
  return (
    <>
      <div className="cx-tools cx-tools-inline">
        <span className="grow" />
        <CxDrop label={t('cl.cup.round')} align="right" items={rounds.map((r) => ({ key: r, label: roundName(r), checked: r === rnd, onClick: () => setRound(r) }))} />
        {stageDrop}
      </div>
      <div className="cx-subtitle small" data-testid="league-playoff-title">{t(`cl.stg.po${rnd}`)}</div>
      <div className="cx-cup cx-listpanel" data-testid="league-playoff-rows">
        {rows.map((r) => {
          const open = r.fixture && hasMatchView(g, r.fixture.id) ? () => nav({ name: 'report', id: r.fixture!.id }) : undefined;
          const score = r.fixture?.result ? `${r.fixture.result.hg}:${r.fixture.result.ag}` : 'v';
          return (
            <div key={r.tie.id} className="cx-po-row">
              <Div club={r.home} />
              <span className="cx-po-agg">{r.homeAgg ?? ''}</span>
              <span className={`cx-cup-team ${r.home === g.userClub ? 'me' : ''}`}><CxLink to={clubRoute(r.home)}>{g.clubs[r.home]?.name ?? '?'}</CxLink></span>
              <span className={`cx-po-score ${open ? 'go' : ''}`} onClick={open}>{score}</span>
              <span className="cx-po-mark">{r.pens ? 'p' : r.et ? 'e' : ''}</span>
              <span className={`cx-cup-team ${r.away === g.userClub ? 'me' : ''}`}><CxLink to={clubRoute(r.away)}>{g.clubs[r.away]?.name ?? '?'}</CxLink></span>
              <span className="cx-po-agg">{r.awayAgg ?? ''}</span>
              <Div club={r.away} />
            </div>
          );
        })}
      </div>
    </>
  );
}
