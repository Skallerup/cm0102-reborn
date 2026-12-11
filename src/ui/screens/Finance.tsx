import { act } from '../../game/actions';
import { Info } from '../help';
import { payWage, currentWageBill, estimateGate, fairTicketPrice, financePeriod, nextBudgetInfo, seasonForecast, sponsorOffers, sponsorSeasonValue } from '../../game/finance';
import type { Club, ClubFinance } from '../../game/types';
import { clubStatsSquadList } from '../../game/cmBTeam';
import { cmFinPeriod, type FinKey } from '../../game/cmFinance';
import { cmGbp } from '../../game/cmMoney';
import { ageOn } from '../../game/dates';
import { isInternational, u21Squad } from '../../game/international';
import { CxDrop } from '../classic';
import { SHIFT_WEEKS, boardMood, type BudgetKind } from '../../game/board';
import { useState } from 'react';
import { currencySymbol, dateFmt, getCurrency, money, moneyCx, moneyCxFunds, moneyFull, t, toCur } from '../../i18n';
import { Bar, Modal, MoneyInput, Panel, Tabs } from '../components';
import { useGame, useNav, useRouteState } from '../core';
import { AttendanceTab, FacilitiesTab, FinanceHistoryTab } from './Stadium';
import { Head } from './common';
import { authentic, extended, origLogic } from '../../game/rules';
import { isRetro } from '../theme';

export function Finance() {
  const g = useGame()!;
  const c = g.clubs[g.userClub];
  const bill = currentWageBill(c.id);
  const staffBill = Object.values(g.staff).filter((s) => s.club === c.id).reduce((s, x) => s + x.wage, 0);
  const f = c.finance;
  const income = f.gate + f.tv + f.prize + f.sponsor + f.merch + f.transfersIn;
  const expense = f.wages + f.transfersOut + f.other;
  const [talk, setTalk] = useState(false);
  const { route } = useNav();
  const [tab0, setTab] = useRouteState('tab', route.tab ?? 'overview');
  // klassisk (CM 01/02): kun økonomien – ingen sponsorvalg, billetpriser, byggeprojekter, FFP, prognose eller budgetforhandling
  const orig = isRetro() || authentic();
  // original logik i det moderne udseende: ingen sponsorvalg, billetpriser eller byggeprojekter (findes ikke i originalen)
  const noExt = orig || origLogic();
  const tab = noExt && tab0 === 'facilities' ? 'overview' : tab0;
  return (
    <div>
      {talk && <BudgetModal onClose={() => setTalk(false)} />}
      <Head title={t('nav.finance')}>
        <Tabs tabs={orig ? [['overview', t('fin.tab.overview')], ['stadium', t('fin.tab.attendance')], ['history', t('fin.tab.history')]]
          : noExt ? [['overview', t('fin.tab.overview')], ['stadium', t('fin.tab.attendance')], ['history', t('fin.tab.history')]]
          : [['overview', t('fin.tab.overview')], ['stadium', t('fin.tab.stadium')], ['facilities', t('fin.tab.facilities')], ['history', t('fin.tab.history')]]} value={tab} onChange={setTab} />
      </Head>
      {tab === 'stadium' && <AttendanceTab ticketPanel={extended() && !noExt ? <TicketPanel /> : null} />}
      {tab === 'facilities' && <FacilitiesTab />}
      {tab === 'history' && <FinanceHistoryTab />}
      {tab === 'overview' && orig && (isRetro() ? <ClassicFinances /> : <OrigFinances />)}
      {tab === 'overview' && !orig && <>
      <div className="cols">
        <Panel title={t('fin.overview')}>
          <div className="kv">
            <span>{t('top.balance')}</span><span className={c.balance < 0 ? 'bad' : 'good'}><b>{money(c.balance)}</b></span>
            <span>{t('top.budget')}</span><span>{money(c.transferBudget)}{(() => { const n = nextBudgetInfo(c); return <div className="muted" style={{ fontSize: 12 }}>{t('budget.next', { date: dateFmt(n.date), amount: money(n.amount) })}</div>; })()}</span>
            <span>{t('fin.wageBudget')}</span><span>{money(c.wageBudget)} / {t('common.week')}</span>
            <span>{t('fin.wageBill')}</span><span><Bar value={bill} max={c.wageBudget} tone={bill > c.wageBudget ? 'bad' : 'good'} /> {money(bill)} + {money(staffBill)} {t('fin.staff')}</span>
            <span>{t('fin.ticket')}</span><span>{money(c.ticketPrice)}</span>
            <span>{t('club.stadium')}</span><span>{c.stadium} ({c.seats.toLocaleString()})</span>
          </div>
        </Panel>
        <Panel title={<>{t('fin.season')}<Info topic="finance" /></>}>
          <div className="kv">
            <span>{t('fin.gate')}</span><span>{money(f.gate)}</span>
            <span>{t('fin.tv')}</span><span>{money(f.tv)}</span>
            <span>{t('fin.prize')}</span><span>{money(f.prize)}</span>
            <span>{t('fin.sponsor')}</span><span>{money(f.sponsor)}</span>
            <span>{t('fin.merch')}</span><span>{money(f.merch)}</span>
            <span>{t('fin.sales')}</span><span>{money(f.transfersIn)}</span>
            <span><b>{t('fin.income')}</b></span><span><b className="good">{money(income)}</b></span>
            <span>{t('fin.wages')}</span><span>{money(f.wages)}</span>
            <span>{t('fin.purchases')}</span><span>{money(f.transfersOut)}</span>
            <span>{t('fin.other')}</span><span>{money(f.other)}</span>
            <span><b>{t('fin.expense')}</b></span><span><b className="bad">{money(expense)}</b></span>
          </div>
        </Panel>
        {!orig && <Panel title={<>{t('fin.board')}<Info topic="board" /></>}>
          <div className="col">
            <div className="muted">{t('budget.hint')}</div>
            <div className="kv">
              <span>{t('budget.tab.wage')}</span><span className={`mood-${boardMood('wage')}`}>{t(`budget.mood.${boardMood('wage')}`)}</span>
              <span>{t('budget.tab.transfer')}</span><span className={`mood-${boardMood('transfer')}`}>{t(`budget.mood.${boardMood('transfer')}`)}</span>
            </div>
            <button className="primary" onClick={() => setTalk(true)}>{t('budget.open')}</button>
          </div>
        </Panel>}
      </div>
      {!orig && <>
      <div className="cols">
        <SponsorPanel />
        <ForecastPanel />
        <FfpPanel />
      </div>
      <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
        <button onClick={() => setTab('stadium')}>{t('fin.goStadium')}</button>
        <button onClick={() => setTab('facilities')}>{t('fin.goFacilities')}</button>
        <button onClick={() => setTab('history')}>{t('fin.goHistory')}</button>
      </div>
      </>}
      </>}
    </div>
  );
}

function TicketPanel() {
  const g = useGame()!;
  const c = g.clubs[g.userClub];
  const fair = fairTicketPrice(c.rep, c.league);
  const now = estimateGate(c, c.ticketPrice);
  const options = [0.6, 0.8, 1, 1.15, 1.3, 1.6].map((f) => Math.max(1, Math.round(fair * f)));
  if (!options.includes(c.ticketPrice)) options.push(c.ticketPrice);
  options.sort((a, b) => a - b);
  const rows = options.map((price) => ({ price, ...estimateGate(c, price) }));
  const best = rows.reduce((a, b) => (b.income > a.income ? b : a));
  return (
    <Panel title={<>{t('ticket.title')}<Info topic="tickets" /></>}>
      <div className="col">
        <label className="row">{t('fin.ticket')}:
          <MoneyInput value={c.ticketPrice} min={1} width={90} onChange={(v) => act({ t: 'ticket', price: v })} />
        </label>
        <div className="kv">
          <span>{t('ticket.fair')}</span><span>{money(fair)}</span>
          <span>{t('ticket.expected')}</span><span>{now.attendance.toLocaleString()} / {c.seats.toLocaleString()} ({Math.round(now.fill * 100)}%)</span>
          <span>{t('ticket.incomeMatch')}</span><span><b>{money(now.income)}</b></span>
          <span>{t('ticket.incomeSeason')}</span><span>{money(now.income * 19)}</span>
        </div>
        <table className="grid">
          <thead><tr><th>{t('fin.ticket')}</th><th className="num">{t('ticket.att')}</th><th className="num">{t('ticket.fill')}</th><th className="num">{t('ticket.incomeMatch')}</th><th></th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.price} className={`clickable ${r.price === c.ticketPrice ? 'me' : ''}`} onClick={() => act({ t: 'ticket', price: r.price })}>
                <td>{money(r.price)}</td>
                <td className="num">{r.attendance.toLocaleString()}</td>
                <td className="num">{Math.round(r.fill * 100)}%</td>
                <td className="num">{money(r.income)}</td>
                <td>{r === best && <span className="tag good">{t('ticket.best')}</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="insight">{t('ticket.help')}</div>
      </div>
    </Panel>
  );
}

function SponsorPanel() {
  const g = useGame()!;
  const c = g.clubs[g.userClub];
  const current = c.sponsor && c.sponsor.season === g.season ? c.sponsor : null;
  const offers = sponsorOffers(c);
  return (
    <Panel title={t('sponsor.title')}>
      {current ? (
        <div className="col">
          <div className="insight good"><b>{t(`sponsor.kind.${current.kind}`)}</b> – {t(`sponsor.desc.${current.kind}`)}</div>
          <div className="kv">
            <span>{t('sponsor.base')}</span><span>{money(current.base)} / {t('sponsor.month')}</span>
            {current.winBonus > 0 && <><span>{t('sponsor.win')}</span><span>{money(current.winBonus)}</span></>}
            {current.trophyBonus > 0 && <><span>{t('sponsor.goal')}</span><span>{money(current.trophyBonus)}</span></>}
          </div>
          <div className="muted">{t('sponsor.lockedHint')}</div>
        </div>
      ) : (
        <div className="col">
          <div className="muted">{t('sponsor.choose')}</div>
          {offers.map((o) => (
            <div key={o.kind} className="choice" onClick={() => act({ t: 'sponsor', kind: o.kind })}>
              <div className="grow">
                <b>{t(`sponsor.kind.${o.kind}`)}</b>
                <div className="muted">{t(`sponsor.desc.${o.kind}`)}</div>
                <div>{money(o.base)} / {t('sponsor.month')}{o.winBonus ? ` · +${money(o.winBonus)} ${t('sponsor.perWin')}` : ''}{o.trophyBonus ? ` · +${money(o.trophyBonus)} ${t('sponsor.ifGoal')}` : ''}</div>
              </div>
              <button className="small primary">{t('sponsor.sign')}</button>
            </div>
          ))}
        </div>
      )}
      <div className="fc-sponsor">
        <div className="fc-sp-head"><span>{t('fc.sponsorSeason')}</span>{[10, 15, 20].map((w) => <span key={w}>{t('fc.wins', { n: w })}</span>)}</div>
        {(current ? [current] : offers).map((o) => (
          <div key={o.kind} className="fc-sp-row">
            <span>{t(`sponsor.kind.${o.kind}`)}{o.trophyBonus ? <em>{t('fc.goalBonus', { fee: money(o.trophyBonus) })}</em> : null}</span>
            {[10, 15, 20].map((w) => <b key={w}>{money(sponsorSeasonValue(o, w).plain)}</b>)}
          </div>
        ))}
      </div>
      {c.merchBoost && c.merchBoost.until >= g.date && <div className="insight good" style={{ marginTop: 8 }}>{t('merch.boost', { pct: Math.round(c.merchBoost.factor * 100), date: dateFmt(c.merchBoost.until) })}</div>}
    </Panel>
  );
}

/** Forventet saldo ved sæsonslut – med det, der allerede er sat i gang */
function ForecastPanel() {
  const g = useGame()!;
  const f = seasonForecast(g.userClub);
  const row = (k: string, v: number, sign = 1) => <><span>{t(k)}</span><span className={v === 0 ? 'muted' : sign > 0 ? 'good' : 'bad'}>{sign > 0 ? '+' : '−'}{money(Math.abs(v))}</span></>;
  return (
    <Panel title={t('fc.title', { date: `30/6 ${g.season + 1}` })}>
      <div className="kv fc-kv">
        <span>{t('fc.now')}</span><span>{money(f.now)}</span>
        {row('fc.fixed', f.fixed, f.fixed >= 0 ? 1 : -1)}
        {row('fc.gate', f.gate)}
        {row('fc.wages', f.wages, -1)}
        {f.bids > 0 && row('fc.bids', f.bids, -1)}
        {f.camp > 0 && row('fc.camp', f.camp, -1)}
        <span><b>{t('fc.end')}</b></span><span><b className={f.balance >= 0 ? 'good' : 'bad'}>{money(f.balance)}</b></span>
      </div>
      <p className="muted" style={{ marginBottom: 0, fontSize: 12.5 }}>{t('fc.hint', { months: f.months, games: f.homeLeft })}</p>
    </Panel>
  );
}

function FfpPanel() {
  const g = useGame()!;
  const c = g.clubs[g.userClub];
  const f = c.finance;
  const income = f.gate + f.tv + f.prize + f.sponsor + f.merch + f.transfersIn;
  const expense = f.wages + f.transfersOut + f.other;
  const results = c.ffp?.results ?? [];
  return (
    <Panel title={t('ffp.title')}>
      <div className="col">
        <div className="kv">
          <span>{t('ffp.thisSeason')}</span><span className={income - expense >= 0 ? 'good' : 'bad'}>{money(income - expense)}</span>
          {results.map((r, i) => [<span key={`l${i}`}>{t('ffp.season', { n: results.length - i })}</span>, <span key={`v${i}`} className={r >= 0 ? 'good' : 'bad'}>{money(r)}</span>])}
          <span>{t('ffp.status')}</span><span>{c.ffp?.sanction ? <span className="tag bad">{t('ffp.restricted')}</span> : <span className="tag good">{t('ffp.ok')}</span>}</span>
        </div>
        <div className="muted">{t('ffp.explain')}</div>
      </div>
    </Panel>
  );
}

/** Forhandling med bestyrelsen om løn- og transferbudget, samt omfordeling mellem dem */
function BudgetModal({ onClose }: { onClose: () => void }) {
  const g = useGame()!;
  const c = g.clubs[g.userClub];
  const [tab, setTab] = useState<BudgetKind | 'shift'>('wage');
  const [pct, setPct] = useState(10);
  const [res, setRes] = useState<{ result: string; pct?: number; reasons?: string[] } | null>(null);
  const [toWage, setToWage] = useState(true);
  const [amount, setAmount] = useState(0);
  const [shifted, setShifted] = useState<string | null>(null);
  const kind = tab === 'shift' ? 'wage' : tab;
  const base = kind === 'wage' ? c.wageBudget : c.transferBudget;
  const maxPct = kind === 'wage' ? 30 : 80;
  const ask = () => setRes(act({ t: 'budget', kind, pct: pct / 100 }));
  const counter = g.board.budgetCounter;
  const shiftMax = toWage ? c.transferBudget : c.wageBudget;
  const shiftStep = toWage ? 50_000 : 100;
  const after = toWage ? { tr: c.transferBudget - amount, wg: c.wageBudget + Math.round(amount / SHIFT_WEEKS) } : { tr: c.transferBudget + amount * SHIFT_WEEKS, wg: c.wageBudget - amount };
  return (
    <Modal title={t('budget.title')} onClose={onClose}>
      <div className="col">
        <Tabs tabs={[['wage', t('budget.tab.wage')], ['transfer', t('budget.tab.transfer')], ['shift', t('budget.tab.shift')]]} value={tab} onChange={(v) => { if (v === tab) return; setTab(v as BudgetKind | 'shift'); setRes(null); setAmount(0); setShifted(null); }} />
        {tab !== 'shift' ? (
          <>
            <div className="kv">
              <span>{t('budget.current')}</span><span>{money(base)}{kind === 'wage' ? ` / ${t('common.week')}` : ''}</span>
              <span>{t('budget.mood')}</span><span className={`mood-${boardMood(kind)}`}>{t(`budget.mood.${boardMood(kind)}`)}</span>
            </div>
            <label>{t('budget.ask', { pct })}: <b className="accent">{money(Math.round(base * (1 + pct / 100)))}{kind === 'wage' ? ` / ${t('common.week')}` : ''}</b>
              <input type="range" min={1} max={maxPct} value={pct} onChange={(e) => { setPct(Number(e.target.value)); setRes(null); }} style={{ width: '100%' }} />
            </label>
            {!res && <button className="primary" onClick={ask}>{t('budget.send')}</button>}
            {res?.result === 'tooSoon' && <div className="insight bad">{t('budget.tooSoon')}</div>}
            {res?.result === 'ok' && <div className="insight good">{t('budget.ok', { pct: Math.round((res.pct ?? 0) * 100) })}</div>}
            {res?.result === 'no' && <div className="insight bad">{t('budget.no')}</div>}
            {res?.result === 'counter' && counter && (
              <div className="insight warn">
                {t('budget.counter', { pct: Math.round(counter.pct * 100), amount: money(Math.round(base * (1 + counter.pct))) })}
                <div className="row" style={{ marginTop: 8 }}>
                  <button className="primary" onClick={() => { act({ t: 'budgetCounter', accept: true }); setRes({ result: 'ok', pct: counter.pct, reasons: res.reasons }); }}>{t('budget.accept')}</button>
                  <button onClick={() => { act({ t: 'budgetCounter', accept: false }); setRes({ result: 'declined', reasons: res.reasons }); }}>{t('budget.decline')}</button>
                </div>
              </div>
            )}
            {res?.result === 'declined' && <div className="insight">{t('budget.declined')}</div>}
            {res?.reasons && res.reasons.length > 0 && (
              <ul className="muted" style={{ margin: 0, paddingLeft: 18 }}>{res.reasons.map((r) => <li key={r}>{t(r)}</li>)}</ul>
            )}
          </>
        ) : (
          <>
            <div className="muted">{t('budget.shiftHint', { weeks: SHIFT_WEEKS })}</div>
            <div className="row">
              <button className={toWage ? 'primary' : ''} onClick={() => { setToWage(true); setAmount(0); }}>{t('budget.toWage')}</button>
              <button className={!toWage ? 'primary' : ''} onClick={() => { setToWage(false); setAmount(0); }}>{t('budget.toTransfer')}</button>
            </div>
            <label>{toWage ? t('budget.moveTransfer') : t('budget.moveWage')}: <b className="accent">{money(amount)}{toWage ? '' : ` / ${t('common.week')}`}</b>
              <input type="range" min={0} max={Math.max(0, Math.floor(shiftMax / shiftStep) * shiftStep)} step={shiftStep} value={amount} onChange={(e) => { setAmount(Number(e.target.value)); setShifted(null); }} style={{ width: '100%' }} />
            </label>
            <div className="row">
              {[10, 25, 50].map((q) => <button key={q} className="small" onClick={() => { setAmount(Math.floor((shiftMax * q) / 100 / shiftStep) * shiftStep); setShifted(null); }}>{q} %</button>)}
            </div>
            <div className="kv">
              <span>{t('budget.tab.transfer')}</span><span>{money(c.transferBudget)} → <b>{money(after.tr)}</b></span>
              <span>{t('budget.tab.wage')}</span><span>{money(c.wageBudget)} → <b>{money(after.wg)}</b> / {t('common.week')}</span>
            </div>
            <button className="primary" disabled={amount <= 0} onClick={() => {
              act({ t: 'budgetShift', toWage, amount });
              setShifted(t('budget.shifted', { tr: money(after.tr), wg: money(after.wg) }));
              setAmount(0);
            }}>{amount > 0 ? t('budget.doShiftAmount', { amount: money(amount) }) : t('budget.pickAmount')}</button>
            {shifted && <div className="insight good">{shifted}</div>}
          </>
        )}
      </div>
    </Modal>
  );
}

// ---------- CM 01/02: Finances / Income / Expenditure / Stats (View-menuen under Finances & Info) ----------

type Period = 'month' | 'last' | 'year' | 'lastYear';
const PERIODS: Period[] = ['month', 'last', 'year', 'lastYear'];
// originalens poster; [nøgle i ClubFinance, tekst] – poster vi ikke har (fx renter) står med £0 som i originalen
const INCOME: [keyof ClubFinance | null, string][] = [['gate', 'gate'], [null, 'seasonTickets'], ['tv', 'tv'], ['merch', 'merch'], ['transfersIn', 'sold'], ['prize', 'prize'], [null, 'investments'], ['interest', 'interest'], ['sponsor', 'other']];
// original DB i ægte tilstand: originalens blokke (cmFinance.ts, pund → euro); køb/salg/signing on fees er spillets egne poster
const CM_IN: (FinKey | null)[] = ['gate', 'seasonTickets', 'tv', 'merch', null, 'prize', 'investments', 'interestIn', 'otherIn'];
const CM_OUT: (FinKey | null)[] = ['wages', 'bonuses', null, 'dividends', null, 'maintenance', 'fines', 'interestOut', 'otherOut'];
const EXPENSE: [keyof ClubFinance | null, string][] = [['wages', 'wages'], ['bonuses', 'bonuses'], ['signOn', 'signOn'], ['dividends', 'dividends'], ['transfersOut', 'bought'], ['maintenance', 'maintenance'], [null, 'fines'], [null, 'interest'], ['other', 'other']];

function ClassicFinances() {
  const [view, setView] = useRouteState<'finances' | 'income' | 'expenditure' | 'stats'>('fview', 'finances');
  return (
    <div className="cx-finv">
      <div className="cx-tools"><CxDrop label={t('cl.sq.view')} items={(['finances', 'income', 'expenditure', 'stats'] as const).map((k) => ({ key: k, label: t(`cl.fin.v.${k}`), checked: view === k, onClick: () => setView(k) }))} /></div>
      <div className="cx-subtitle">{t(`cl.fin.v.${view}`)}</div>
      <ClassicFinanceBody view={view} />
    </div>
  );
}

/** Originalens økonomi (Finances · Income · Expenditure · Stats) i det moderne udseende */
function OrigFinances() {
  const [view, setView] = useRouteState<'finances' | 'income' | 'expenditure' | 'stats'>('fview', 'finances');
  const views = ['finances', 'income', 'expenditure', 'stats'] as const;
  return (
    <div className="col">
      <Tabs tabs={views.map((k) => [k, t(`cl.fin.v.${k}`)] as [string, string])} value={view} onChange={(v) => setView(v as typeof view)} />
      <ClassicFinanceBody view={view} modern />
    </div>
  );
}

/** Tabellerne under Finances & Info (CM 01/02): Finances · Income · Expenditure · Stats – ens egen klub (og Stats for alle klubber) */
export function ClassicFinanceBody({ view, clubId, modern }: { view: 'finances' | 'income' | 'expenditure' | 'stats'; clubId?: number; modern?: boolean }) {
  const g = useGame()!;
  const c = g.clubs[clubId ?? g.userClub];
  const cmKey = (rows: [keyof ClubFinance | null, string][], i: number) => (g.cmFin?.[c.id] ? (rows === INCOME ? CM_IN : CM_OUT)[i] : null);
  const val = (rows: [keyof ClubFinance | null, string][], i: number, p: Period) => {
    const ck = cmKey(rows, i), k = rows[i][0];
    if (ck) return (cmFinPeriod(g, c.id, ck, p) ?? 0) / cmGbp(g, c.id);
    return k ? financePeriod(c, k, p) : 0;
  };
  const sum = (rows: [keyof ClubFinance | null, string][], p: Period) => rows.reduce((s, _r, i) => s + val(rows, i, p), 0);
  const table = (rows: [string, (p: Period) => number, string?][]) => modern ? (
    <Panel className="flush">
      <table className="grid fin-grid">
        <thead><tr><th>{t('cl.fin.item')}</th>{PERIODS.map((p) => <th key={p} className="num">{t(`cl.fin.p.${p}`)}</th>)}</tr></thead>
        <tbody>{rows.map(([label, v, cls], i) => label === '' ? null : (
          <tr key={i} className={cls === 'total' || cls === 'profit' ? 'strong' : ''}><td>{cls === 'profit' || cls === 'total' ? <b>{label}</b> : label}</td>{PERIODS.map((p) => { const x = v(p); return <td key={p} className={`num ${cls === 'profit' ? (x < 0 ? 'bad' : 'good') : ''}`}>{moneyCx(x)}</td>; })}</tr>
        ))}</tbody>
      </table>
    </Panel>
  ) : (
    <table className="cx-fin">
      <thead><tr><th>{t('cl.fin.item')}</th>{PERIODS.map((p) => <th key={p}>{t(`cl.fin.p.${p}`)}</th>)}</tr></thead>
      <tbody>{rows.map(([label, v, cls], i) => label === '' ? <tr key={i} className="gap"><td colSpan={5} /></tr> : (
        <tr key={i} className={cls}><td>{label}</td>{PERIODS.map((p) => { const x = v(p); return <td key={p} className={cls === 'profit' && x < 0 ? 'neg' : undefined}>{moneyCx(x)}</td>; })}</tr>
      ))}</tbody>
    </table>
  );
  const line = (rows: [keyof ClubFinance | null, string][], prefix: string) => [
    ...rows.map(([, label], i) => [t(`cl.fin.${prefix}.${label}`), (p: Period) => val(rows, i, p)] as [string, (p: Period) => number]),
    ['', () => 0] as [string, (p: Period) => number],
    [t('cl.fin.total'), (p: Period) => sum(rows, p), 'total'] as [string, (p: Period) => number, string],
  ];
  return (
    <>
      {view === 'finances' && <>
        {table([[t('cl.fin.v.income'), (p) => sum(INCOME, p)], [t('cl.fin.v.expenditure'), (p) => sum(EXPENSE, p)], ['', () => 0], [t('cl.fin.profit'), (p) => sum(INCOME, p) - sum(EXPENSE, p), 'profit']])}
        {modern ? <Panel><div className="kv">
          <span>{t('cl.fin.balance')}</span><b className={c.balance < 0 ? 'bad' : 'good'}>{moneyCx(c.balance)}</b>
          <span>{t('cl.fin.funds')}</span><b className={c.transferBudget < 0 ? 'bad' : 'good'}>{moneyCxFunds(c.transferBudget) ?? t('cl.fin.noneAvail')}</b>
        </div></Panel> : <div className="cx-fin-bal"><span>{t('cl.fin.balance')}</span><b className={c.balance < 0 ? 'neg' : ''}>{moneyCx(c.balance)}</b><span>{t('cl.fin.funds')}</span><b className={c.transferBudget < 0 ? 'neg' : ''}>{moneyCxFunds(c.transferBudget) ?? t('cl.fin.noneAvail')}</b></div>}
      </>}
      {view === 'income' && table(line(INCOME, 'in'))}
      {view === 'expenditure' && table(line(EXPENSE, 'out'))}
      {view === 'stats' && <ClubStatsCx c={c} modern={modern} />}
    </>
  );
}

/** CM 01/02's Stats under Finances & Info */
function ClubStatsCx({ c, modern }: { c: Club; modern?: boolean }) {
  const g = useGame()!;
  const sq = clubStatsSquadList(g, c.id);   // 0x487840: 0x541f90(klub, liste, 1) – med de udlejede og B-holdet
  const first = sq.filter((p) => !p.reserves);
  const age = (p: { dob: string }) => ageOn(p.dob, g.date);
  const wage = payWage;
  const by = (f: (p: (typeof sq)[number]) => number, hi: boolean) => sq.filter((p) => f !== wage || !p.virtual).sort((a, b) => (hi ? f(b) - f(a) : f(a) - f(b)))[0];
  const nm = (p?: (typeof sq)[number]) => (p ? `${p.first} ${p.last}`.trim() : '');
  // CM 01/02 skriver lønningerne i K ("£550K", "£16.75K", "£50")
  const kMoney = (eur: number) => { const v = toCur(eur); const c = getCurrency(); const n = Math.abs(v) >= 1000 ? `${+(v / 1000).toFixed(2)}K` : String(Math.round(v)); return c === 'DKK' || c === 'SEK' || c === 'NOK' ? `${n} kr.` : `${currencySymbol()}${n}`; };
  const bill = sq.reduce((s, p) => s + wage(p), 0);
  const billFirst = first.reduce((s, p) => s + wage(p), 0);
  const avgAge = (l: typeof sq) => (l.length ? (l.reduce((s, p) => s + ageOn(p.dob, g.date), 0) / l.length).toFixed(2) : '-');
  // landsholdsspillere i de aktuelle trupper (A-landshold og U21)
  const u21 = new Set<number>();
  for (const n of new Set(sq.map((p) => p.nation))) for (const p of u21Squad(n)) u21.add(p.id);
  const hiW = by(wage, true), loW = by(wage, false), old = by(age, true), young = by(age, false), val = by((p) => p.value, true);
  const own = c.nation;
  const eu = new Set(['Austria', 'Belgium', 'Denmark', 'Finland', 'France', 'Germany', 'Greece', 'Holland', 'Netherlands', 'Ireland', 'Republic of Ireland', 'Italy', 'Luxembourg', 'Portugal', 'Spain', 'Sweden', 'England', 'Scotland', 'Wales', 'Northern Ireland', 'Iceland', 'Norway', 'Liechtenstein']);
  const rows: [string, string][] = [
    [t('cl.fin.s.players'), String(sq.length)],
    [t('cl.fin.s.injured'), String(sq.filter((p) => p.injury).length)],
    [t('cl.fin.s.avgAgeFirst'), avgAge(first)],
    [t('cl.fin.s.avgAge'), avgAge(sq)],
    [t('cl.fin.s.wageFirst'), kMoney(billFirst)],
    [t('cl.fin.s.wageBill'), kMoney(bill)],
    [t('cl.fin.s.avgWage'), kMoney(sq.length ? bill / sq.length : 0)],
    [t('cl.fin.s.hiWage'), hiW ? `${kMoney(wage(hiW))} - ${nm(hiW)}` : '-'],
    [t('cl.fin.s.loWage'), loW ? `${kMoney(wage(loW))} - ${nm(loW)}` : '-'],
    [t('cl.fin.s.oldest'), old ? `${age(old)} - ${nm(old)}` : '-'],
    [t('cl.fin.s.youngest'), young ? `${age(young)} - ${nm(young)}` : '-'],
    [t('cl.fin.s.hiValue'), val ? `${moneyFull(val.value)} - ${nm(val)}` : '-'],
    [t('cl.fin.s.intl'), String(sq.filter((p) => isInternational(p)).length)],
    [t('cl.fin.s.u21'), String(sq.filter((p) => u21.has(p.id)).length)],
    [t('cl.fin.s.foreign'), String(sq.filter((p) => p.nation !== own).length)],
    [t('cl.fin.s.nonEu'), String(sq.filter((p) => !eu.has(g.nations[p.nation]?.name ?? '')).length)],
  ];
  if (modern) return <Panel><div className="kv">{rows.map(([k, v]) => [<span key={`k${k}`}>{k}</span>, <b key={`v${k}`}>{v}</b>])}</div></Panel>;
  return <div className="cx-fin-stats">{rows.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>;
}
