// "Set Staff Transfer Status" (som i CM 01/02): udbudspris (− / + / Auto), status i truppen og transferstatus.
import { useMemo, useState, type ReactNode } from 'react';
import { act } from '../../game/actions';
import type { DisciplineReason } from '../../game/personality';
import { SQUAD_STATUSES, statusAllowed, type SquadStatus } from '../../game/squadStatus';
import { askingPrice, knownEnquiry, swapCandidates, swapWorth } from '../../game/transfers';
import { ADDON_APPS } from '../../game/clauses';
import type { CoachArea, NewsItem, Player, TransferOffer } from '../../game/types';
import { cmStatusRows, statusNum } from '../../game/cmTransferList';
import { valueTarget } from '../../game/training';
import type { RejectReason } from '../../game/will';
import { ageOn } from '../../game/dates';
import { cmLoanPeriod, loanDate } from '../../game/cmLoan';
import { askConfirm } from '../confirm';
import { compName, currencySymbol, fromCurExact, getCurrency, money, moneyFull, moneyWage, t } from '../../i18n';
import { posStr } from '../components';
import { jobTerms } from '../../game/board';
import { useGame, useNav, useRouteState, useRouteStateClear } from '../core';
import { cmNonEuForeign } from '../../game/cmPermit';
import { CxDrop, CxPm, useClassicDialog, ClassicFoot, staffRoute } from '../classic';
import { cmMarketOn, statusCode } from '../../game/cmPlayerData';
import { cmGbp } from '../../game/cmMoney';
import { isHumanClub } from '../../game/humans';
import { cmMustAcceptMsg, exchangeList, myPendingBid } from '../../game/transfers';
import { BID_AMOUNTS_GBP, lastBidTerms, MAX_SWAP, addSwap, bidAct, clauseAtMin as clauseAtMin0, feeAtMax as feeAtMax0, feeEquals, newTerms, stepDown, stepUp, reasonForStatus, rejectReasonValid, removeSwap, sameTerms, termsOf,
  type BidAct, type BidTerms, type RejectKey } from '../../game/cmTransferBid';
import { ClassicFirstSquad } from './SquadClassic';
import { authentic } from '../../game/rules';
import { cmBoardWageAllow, cmBidBudget, cmBoardLine } from '../../game/cmBudget';
import { rebornOn } from '../reborn';
import { mediaResponse } from './mediaResponse';

/** "£0", "£100K", "£2.5M" (originalens beløbsliste, i spillerens valuta) */
const amountLabel = (a: number) => {
  const n = a >= 1_000_000 ? `${a / 1_000_000}M` : a >= 1000 ? `${a / 1000}K` : String(a);
  const c = getCurrency();
  return c === 'DKK' || c === 'SEK' || c === 'NOK' ? `${n} kr.` : `${currencySymbol()}${n}`;
};
/** originalens beløbsliste ved transferbeløb og udbudspris */
const PRICE_LIST = [0, 100_000, 250_000, 500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000, 15_000_000, 20_000_000];
const round = (v: number) => Math.max(10_000, Math.round(v / 10_000) * 10_000);

export function TransferStatusPanel({ p, onClose, news }: { p: Player; onClose: () => void; news?: number }) {
  const g = useGame()!;
  if (cmMarketOn(g)) return <CmTransferStatusPanel p={p} onClose={onClose} news={news} />;
  return <OwnTransferStatusPanel p={p} onClose={onClose} />;
}

/** Den originale database i ægte tilstand: Set Staff Transfer Status som originalen (0x8f6a10/0x8f7640) – udbudsprisen er værdien +0x52 (sat
 *  uafhængigt af listen; "=" → formlen 0x4d0c60), trupstatus, transfer-/lejeliste og "listed by request"; OK → 0x8f7f08 (cmTransferList.ts) */
function CmTransferStatusPanel({ p, onClose, news }: { p: Player; onClose: () => void; news?: number }) {
  const g = useGame()!;
  useClassicDialog();
  const [status, setStatus] = useState<SquadStatus | undefined>(p.squadStatus);
  const b4e = p.cmContract?.b4e ?? (p.listed ? 1 : 0) | (p.loanListed ? 2 : 0);
  const [listed, setListed] = useState(!!(b4e & 1));
  const [loan, setLoan] = useState(!!(b4e & 2));
  const [request, setRequest] = useState(!!(b4e & 8));
  const rows = cmStatusRows(p);
  const [price, setPrice] = useState<number>(p.value);
  // skærmparameter 0xa: ved åbningen +0x4e & 4 (0x8f6923); Auto (område 5, 0x8f7735) slår den til/fra og sætter prisen til formlen 0x4d0c60, når den
  // slås til; − / + og et valgt beløb slår den fra (0x8f7ae2 / 0x8f7c90 / 0x8f7813)
  const [auto, setAuto] = useState(!!(b4e & 4));
  // Cash::step_up 0x43f4e0 / step_down 0x43f580 (0x8f7c78 / 0x8f7aca)
  // udbudsprisen er klubbens penge: € → £ med klubbens faktor (cmMoney.ts; den originale database 0,86)
  const k = cmGbp(g, p.club);
  const step = (dir: 1 | -1) => { setPrice(dir > 0 ? stepUp(price, k) : stepDown(price, k)); setAuto(false); };
  const toggleAuto = () => { if (!auto) setPrice(valueTarget(p)); setAuto(!auto); };
  const name = `${p.first} ${p.last}`.trim();
  const save = () => {
    // news: åbnet med Respond fra nyheden 0xbc1 (0x8f66d0, skærmparameter 7/8) – OK skriver svaret i nyheden (0x8f7f42)
    act({ t: 'cmTransferStatus', pid: p.id, status: statusNum(status), price: price !== p.value ? price : null, listed, loan, request, auto, news });
    onClose();
  };
  return (
    <div className="cx-tstatus">
      <div className="cx-subtitle">{t('cl.ts.title')}</div>
      <div className="cx-ts-body">
        <p className="cx-ts-intro">{t('cl.ts.valued', { player: name, value: moneyFull(p.value) })}</p>
        <div className="cx-ts-price">
          <span className="cx-ts-label">{t('cl.ts.asking')}</span>
          <CxPm disabled={price <= 0} onClick={() => step(-1)} aria-label="-">−</CxPm>
          <CxDrop className="cx-bid-amt cx-ts-val" label={money(price)} fixed items={PRICE_LIST.map((a) => ({ key: String(a), label: amountLabel(a), checked: false, onClick: () => { setPrice(Math.round(fromCurExact(a))); setAuto(false); } }))} />
          <CxPm onClick={() => step(1)} aria-label="+">+</CxPm>
          {/* originalens knap hedder Auto (ejerens billede 13/11): formelværdien 0x4d0c60 */}
          <button className={`cx-pm auto ${auto ? 'on' : ''}`} onClick={toggleAuto}>{t('cl.ts.auto')}</button>
        </div>
        <div className="cx-ts-head">{t('cl.ts.squad')}</div>
        {SQUAD_STATUSES.map((s) => {
          const ok = statusAllowed(p, s, g.date);
          return <button key={s} className={`cx-ts-opt ${status === s ? 'on' : ''}`} disabled={!ok} onClick={() => setStatus(status === s ? undefined : s)}>{t(`cl.ts.s.${s}`)}</button>;
        })}
        <div className="cx-ts-head">{t('cl.ts.transfer')}</div>
        {/* 0x8f7640: de tre rækker er et valg ad gangen; "efter eget ønske" kun hvis spilleren allerede har bedt om det (cmStatusRows) */}
        <button className={`cx-ts-opt ${listed ? 'on' : ''}`} disabled={rows.listOff} onClick={() => { setListed(!listed); setLoan(false); setRequest(false); }}>{t('cl.ts.listed')}</button>
        <button className={`cx-ts-opt ${loan ? 'on' : ''}`} disabled={rows.listOff} onClick={() => { setLoan(!loan); setListed(false); setRequest(false); }}>{t('cl.ts.loan')}</button>
        <button className={`cx-ts-opt ${request ? 'on' : ''}`} disabled={rows.reqOff(request)} onClick={() => { setRequest(!request); setListed(false); setLoan(false); }}>{t('cl.ts.request')}</button>
      </div>
      <ClassicFoot cols="3fr 1fr">
        <button onClick={onClose}>{t('common.back')}</button>
        <button className="primary" onClick={save}>{t('cl.ts.set')}</button>
      </ClassicFoot>
    </div>
  );
}

/** "Transfer Request" (0x4dcb30/0x4dcd70): "Put X on the transfer list at his own request ?" – Back, No, Yes */
export function TransferRequestPanel({ news, onClose }: { news: NewsItem; onClose: () => void }) {
  const g = useGame()!;
  useClassicDialog();
  const p = news.link ? g.players[Number(news.link.id)] : undefined;
  if (!p) return null;
  const answer = (grant: boolean) => { act({ t: 'cmRequest', news: news.id, grant }); onClose(); };
  return (
    <div className="cx-tstatus cx-treq">
      <div className="cx-subtitle">{t('cm.req.title')}</div>
      <div className="cx-ts-body">
        <p className="cx-ts-intro">{t('cm.req.ask', { player: `${p.first} ${p.last}`.trim() })}</p>
      </div>
      <ClassicFoot cols="2fr 1fr 1fr" className="cx-bid-answer cx-treq-answer">
        <button onClick={onClose}>{t('common.back')}</button>
        <button onClick={() => answer(false)}>{t('common.no')}</button>
        <button className="primary" onClick={() => answer(true)}>{t('common.yes')}</button>
      </ClassicFoot>
    </div>
  );
}

/** CM 01/02 "Select Media Response" (0x7423c0, Ok 0x742de0): Respond på et rygte om egen spiller (cmRumours.ts) – Deny rumour / Confirm rumour /
 *  No Comment (0x735160 type 0x1f), No Comment valgt fra start; Cancel/Ok */
export function MediaResponsePanel({ news, onClose }: { news: NewsItem; onClose: () => void }) {
  const g = useGame()!;
  useClassicDialog();
  const [ans, setAns] = useState(3);
  const r = mediaResponse(g, news);
  if (!r) return null;
  return (
    <div className="cx-tstatus cx-media">
      <div className="cx-subtitle">{t('cm.rum.sel.title')}</div>
      <div className="cx-ts-body">
        <p className="cx-ts-intro">{r.text}</p>
        <p className="cx-ts-intro">{r.ask}</p>
        {r.options.map((o, i) => <button key={i} className={`cx-opt cx-media-opt ${ans === i + 1 ? 'sel' : ''}`} style={{ display: 'block' }} onClick={() => setAns(i + 1)}>{o}</button>)}
      </div>
      <ClassicFoot cols="1fr 1fr" className="cx-bid-answer cx-media-answer">
        <button onClick={onClose}>{t('common.cancel')}</button>
        <button className="primary" onClick={() => { act(r.action(ans)); onClose(); }}>{t('common.ok')}</button>
      </ClassicFoot>
    </div>
  );
}

function OwnTransferStatusPanel({ p, onClose }: { p: Player; onClose: () => void }) {
  const g = useGame()!;
  useClassicDialog();
  const [status, setStatus] = useState<SquadStatus | undefined>(p.squadStatus);
  const [listed, setListed] = useState(p.listed);
  const [loan, setLoan] = useState(!!p.loanListed);
  const [price, setPrice] = useState<number | undefined>(p.listPrice);
  const shown = price ?? askingPrice(p);
  const step = round(Math.max(p.value, 50_000) * 0.1);
  const name = `${p.first} ${p.last}`.trim();
  const save = () => {
    act({ t: 'squadStatus', pid: p.id, status: status ?? null, loanListed: loan });
    if (!listed) { if (p.listed) act({ t: 'listed', pid: p.id, price: null }); }
    else if (price !== undefined) act({ t: 'listed', pid: p.id, price });
    else {
      // Auto: på listen uden egen pris (slå til – og nulstil en tidligere pris)
      if (p.listed && p.listPrice) act({ t: 'listed', pid: p.id });
      if (!g.players[p.id].listed) act({ t: 'listed', pid: p.id });
    }
    onClose();
  };
  return (
    <div className="cx-tstatus">
      <div className="cx-subtitle">{t('cl.ts.title')}</div>
      <div className="cx-ts-body">
        <p className="cx-ts-intro">{t('cl.ts.valued', { player: name, value: moneyFull(p.value) })}</p>
        <div className="cx-ts-price">
          <span className="cx-ts-label">{t('cl.ts.asking')}</span>
          <CxPm onClick={() => setPrice(round(shown - step))} aria-label="-">−</CxPm>
          {/* CM 01/02: pilen ved prisen åbner originalens beløbsliste (£0 … £20M) */}
          <CxDrop className="cx-bid-amt cx-ts-val" label={money(shown)} fixed items={PRICE_LIST.map((a) => ({ key: String(a), label: amountLabel(a), checked: false, onClick: () => setPrice(Math.round(fromCurExact(a))) }))} />
          <CxPm onClick={() => setPrice(round(shown + step))} aria-label="+">+</CxPm>
          <button className={`cx-pm auto ${price === undefined ? 'on' : ''}`} onClick={() => setPrice(undefined)}>{t('cl.ts.auto')}</button>
        </div>
        <div className="cx-ts-head">{t('cl.ts.squad')}</div>
        {SQUAD_STATUSES.map((s) => {
          const ok = statusAllowed(p, s, g.date);
          return <button key={s} className={`cx-ts-opt ${status === s ? 'on' : ''}`} disabled={!ok} onClick={() => setStatus(status === s ? undefined : s)}>{t(`cl.ts.s.${s}`)}</button>;
        })}
        <div className="cx-ts-head">{t('cl.ts.transfer')}</div>
        <button className={`cx-ts-opt ${listed ? 'on' : ''}`} onClick={() => setListed(!listed)}>{t('cl.ts.listed')}</button>
        <button className={`cx-ts-opt ${loan ? 'on' : ''}`} onClick={() => setLoan(!loan)}>{t('cl.ts.loan')}</button>
        <button className={`cx-ts-opt ${p.wantsAway ? 'on' : ''}`} disabled>{t('cl.ts.request')}</button>
      </div>
      <ClassicFoot cols="3fr 1fr">
        <button onClick={onClose}>{t('common.back')}</button>
        <button className="primary" onClick={save}>{t('cl.ts.set')}</button>
      </ClassicFoot>
    </div>
  );
}

const DISCIPLINE = ['warning', 'fine', 'fineHeavy'] as const;
const REASONS: DisciplineReason[] = ['none', 'unprofessional', 'dismissal', 'violent', 'poor'];

/** "Discipline Player" (som i CM 01/02): straf med − / + og en begrundelse */
export function DisciplinePanel({ p, onClose, onDone }: { p: Player; onClose: () => void; onDone: (msg: string) => void }) {
  useClassicDialog();
  const [i, setI] = useState(0);
  const [reason, setReason] = useState<DisciplineReason>('none');
  const kind = DISCIPLINE[i];
  const wage = p.contract?.wage ?? 0;
  const name = `${p.first} ${p.last}`.trim();
  const confirm = () => {
    const r = act<{ key: string }>({ t: 'interact', pid: p.id, kind, reason });
    // den originale database i ægte tilstand (cmFine.ts): ingen besked – spillerens reaktion kommer som en nyhed
    onDone(r?.key ? t(r.key, { player: name }) : '');
  };
  return (
    <div className="cx-tstatus">
      <div className="cx-subtitle">{t('cl.dp.title')}</div>
      <div className="cx-ts-body">
        <p className="cx-ts-intro">{t('cl.dp.intro', { player: name })}</p>
        <div className="cx-ts-price">
          <span className="cx-ts-label">{t('cl.dp.action')}</span>
          <button className="cx-pm" onClick={() => setI((i + DISCIPLINE.length - 1) % DISCIPLINE.length)} aria-label="-">−</button>
          <span className="cx-ts-val wide">{t(`cl.dp.k.${kind}`, { fee: money(kind === 'fine' ? wage : wage * 2) })}</span>
          <button className="cx-pm" onClick={() => setI((i + 1) % DISCIPLINE.length)} aria-label="+">+</button>
        </div>
        <div className="cx-ts-head">{t('cl.dp.reason')}</div>
        {REASONS.map((r) => <button key={r} className={`cx-ts-opt ${reason === r ? 'on' : ''}`} onClick={() => setReason(r)}>{t(`cl.dp.r.${r}`)}</button>)}
      </div>
      <ClassicFoot cols="3fr 1fr">
        <button onClick={onClose}>{t('common.cancel')}</button>
        <button className="primary" onClick={confirm}>{t('cl.dp.confirm')}</button>
      </ClassicFoot>
    </div>
  );
}

/** "Approach To Buy/Loan" (CM 01/02 "Man Utd transfer bid for Inamoto"): beløb med − / + / =, klausuler, bytte og samlet værdi */
export function BidPanel(props: { p: Player; loan: boolean; onClose: () => void; onSent: (o: TransferOffer) => void; onAsk?: (asking: boolean) => void; change?: boolean }) {
  const g = useGame()!;
  // den originale database i ægte tilstand: originalens budskærm (cmTransferBid.ts); ellers spillets egen
  if (cmMarketOn(g) && props.loan) return <LoanBidPanel {...props} />;
  return cmMarketOn(g) && !props.loan ? <CmBidPanel {...props} /> : <OldBidPanel {...props} />;
}

/** CM 01/02 "Loan bid for Olesen" (0x8f9690 → 0x8f9a20/0x8fac30, ejerens billede 18/11): lønnen og bestyrelsens loft 0x5968d0, Loan Expiry Date
 *  (standard = lejeperiodens start 0x8d0590, − / + én måned inden for perioden, dagen = min(i dag, 28)) og Wage Contribution (0..100 %, trin 10:
 *  lejeklubbens andel af lønnen) – cmLoan.ts. "Player can play in cup matches / against <klub>": afkrydsningerne (0x8fa617/0x8fa6b9, handling 8/9,
 *  som standard til) følger buddet til lejekontrakten +0x1c/+0x1d – reglerne i holdudtagelsen er cmLoan.ts cmLoanBar. */
function LoanBidPanel({ p, onClose, onSent }: { p: Player; loan: boolean; onClose: () => void; onSent: (o: TransferOffer) => void }) {
  const g = useGame()!;
  useClassicDialog();
  const [per] = useState(() => cmLoanPeriod(g, g.userClub, p));
  const [cur, setCur] = useRouteState(`mybid${p.id}.loan.cur`, () => ({ m: per.sm, y: per.sy }));
  const [share, setShare] = useRouteState(`mybid${p.id}.loan.share`, 0);
  const [cup, setCup] = useRouteState(`mybid${p.id}.loan.cup`, true);
  const [against, setAgainst] = useRouteState(`mybid${p.id}.loan.against`, true);
  const [err, setErr] = useState('');
  const club = g.clubs[g.userClub];
  const allow = useMemo(() => cmBoardWageAllow(g, p, g.userClub) ?? Math.max(0, (club?.wageBudget ?? 0) - Object.values(g.players).filter((x) => x.club === g.userClub).reduce((s, x) => s + (x.contract?.wage ?? 0), 0)), []); // eslint-disable-line react-hooks/exhaustive-deps
  const wage = p.contract?.wage ?? 0;
  const seller = g.clubs[p.club]?.short ?? '';
  const name = `${p.first} ${p.last}`.trim();
  const until = loanDate(g.date, cur.m, cur.y);
  const d = new Date(`${until}T00:00:00Z`);
  const dn = d.getUTCDate();
  const dateLbl = `${t('cl.locale').startsWith('da') ? `${dn}.` : `${dn}${dn % 100 >= 11 && dn % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][dn % 10] ?? 'th'}`} ${d.toLocaleDateString(t('cl.locale'), { month: 'short', timeZone: 'UTC' })} ${d.getUTCFullYear()}`;
  // 0x8fa230 / 0x8fa3a5: − grå i startåret ved måneder ≤ startmåneden, + grå i slutåret ved måneder ≥ slutmåneden
  const minus = !(cur.y === per.sy && cur.m <= per.sm), plus = !(cur.y === per.ey && cur.m >= per.em);
  const step = (k: number) => setCur(({ m, y }) => { m += k; if (m < 0) { m = 11; y--; } else if (m > 11) { m = 0; y++; } return { m, y }; });
  const amount = Math.trunc(share * wage / 100);
  const submit = () => {
    setErr('');
    const r = act<TransferOffer | string>({ t: 'bid', pid: p.id, fee: 0, loan: true, loanUntil: until, loanShare: share / 100, loanNoCup: !cup, loanNoAgainst: !against });
    if (typeof r === 'string') setErr(t(r)); else onSent(r);
  };
  return (
    <div className="cx-tstatus cx-bid">
      <div className="cx-subtitle">{t('cl.bid.loanFor', { player: p.last })}</div>
      <div className="cx-ts-body">
        <p className="cx-ts-intro">{t('cl.bid.loanWage', { player: name, wage: moneyWage(wage), club: seller })} {t('cl.neg.allow', { allow: moneyWage(allow) })}</p>
        <div className="cx-bid-row"><span className="cx-bid-label">{t('cl.bid.loanExpiry')}</span>
          <CxPm disabled={!minus} onClick={() => step(-1)} aria-label="-">−</CxPm>
          <span className="cx-bid-val">{dateLbl}</span>
          <CxPm disabled={!plus} onClick={() => step(1)} aria-label="+">+</CxPm></div>
        <div className="cx-bid-row"><span className="cx-bid-label">{t('cl.bid.loanShare')}</span>
          <CxPm disabled={share <= 0} onClick={() => setShare(share - 10)} aria-label="-">−</CxPm>
          <span className="cx-bid-val">{share}%</span>
          <CxPm disabled={share >= 100} onClick={() => setShare(share + 10)} aria-label="+">+</CxPm></div>
        <div className="cx-bid-row"><span /><span /><span className={`cx-bid-val cx-loan-amt ${amount > allow ? 'over' : ''}`}>({moneyWage(amount)})</span></div>
        <div className="cx-bid-info">
          <button className="cx-loan-cb" role="checkbox" aria-checked={cup} onClick={() => setCup(!cup)}>{t('cl.bid.loanCup')}</button>
          <button className="cx-loan-cb" role="checkbox" aria-checked={against} onClick={() => setAgainst(!against)}>{t('cl.bid.loanAgainst', { club: seller })}</button>
        </div>
        {err && <div className="cx-bid-err">{err}</div>}
      </div>
      <ClassicFoot cols="3fr 1fr">
        <button onClick={onClose}>{t('common.back')}</button>
        <button className="primary" onClick={async () => { if (await askConfirm(t('cl.bid.submitQ', { player: name, club: seller }), { head: t('cl.bid.loanFor', { player: p.last }), ok: t('common.yes'), cancel: t('common.no') })) submit(); }}>{t('cl.bid.offer')}</button>
      </ClassicFoot>
    </div>
  );
}

function OldBidPanel({ p, loan, onClose, onSent }: { p: Player; loan: boolean; onClose: () => void; onSent: (o: TransferOffer) => void }) {
  const g = useGame()!;
  useClassicDialog();
  const me = g.clubs[g.userClub];
  const budget = me?.transferBudget ?? 0;
  const known = knownEnquiry(p.id);
  const step = round(Math.max(p.value, 100_000) * 0.05);
  const [fee, setFee] = useState(round(Math.min(budget, known?.fee ?? p.value)));
  const [sellOn, setSellOn] = useState(0);
  const [addOn, setAddOn] = useState(0);
  const [swap, setSwap] = useState<number[]>([]);
  const [exch, setExch] = useState(false);
  const [err, setErr] = useState('');
  const cands = p.club ? swapCandidates(p.club, p.id).filter((x) => !swap.includes(x.id)) : [];
  const total = fee + swap.reduce((s, id) => s + swapWorth(id, p.club), 0);
  const seller = g.clubs[p.club]?.name ?? '';
  const name = `${p.first} ${p.last}`.trim();
  const submit = () => {
    setErr('');
    const r = act<TransferOffer | string>({ t: 'bid', pid: p.id, fee: loan ? 0 : fee, loan, sellOn: loan ? 0 : sellOn, addOn: loan ? 0 : addOn, swap: loan ? [] : swap });
    if (typeof r === 'string') setErr(t(r)); else onSent(r);
  };
  const row = (label: string, value: string, minus?: () => void, plus?: () => void, extra?: ReactNode) => (
    <div className={`cx-bid-row ${minus || plus ? '' : 'off'}`}>
      <span className="cx-bid-label">{label}</span>
      <CxPm disabled={!minus} onClick={minus} aria-label="-">−</CxPm>
      <span className="cx-bid-val">{value}</span>
      <CxPm disabled={!plus} onClick={plus} aria-label="+">+</CxPm>
      {extra}
    </div>
  );
  // "Add Player To <spiller> Transfer Bid" (CM 01/02, Exchange): egne spillere, sælgeren vil tage i bytte (swapCandidates – spillets regel);
  // vil de ingen, står originalens tekst midt i listen
  if (exch) return (
    <div className="cx-tstatus cx-bid cx-exch">
      <div className="cx-subtitle cx-orig-band">{t('cl.bid.addTitle', { player: p.last })}</div>
      <div className="cx-sq-head cx-exch-head"><span>{t('cl.sq.positions')}</span></div>
      <div className="cx-exch-list">
        {cands.length ? (
          <div className="cx-sq-cols">
            {[0, 1].map((k) => <div key={k} className="cx-sq-col">{cands.filter((_, i) => i % 2 === k).map((x) => (
              <div key={x.id} className="cx-sq-row">
                <button className="cx-selbtn cx-orig" onClick={() => { setSwap([...swap, x.id]); setExch(false); }}> </button>
                <span className="cx-sq-tag" />
                <button className={`cx-sq-name ${cmNonEuForeign(g, x) ? 'noneu' : ''}`} onClick={() => { setSwap([...swap, x.id]); setExch(false); }}>{x.last}{x.first ? `, ${x.first[0]}` : ''}</button>
                <span className="cx-sq-info">{posStr(x)}</span>
              </div>
            ))}</div>)}
          </div>
        ) : <div className="cx-exch-none">{t('cl.bid.notInterested', { club: g.clubs[p.club]?.short ?? seller })}</div>}
      </div>
      <ClassicFoot cols="3fr 1fr">
        <button onClick={() => setExch(false)}>{t('common.back')}</button>
        <button className="primary" disabled>{t('top.next')}</button>
      </ClassicFoot>
    </div>
  );
  // CM 01/02: pilen ved beløbet åbner en liste med faste beløb (i spillerens valuta)
  const AMOUNTS = [0, 100_000, 250_000, 500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000, 15_000_000, 20_000_000];
  return (
    <div className="cx-tstatus cx-bid">
      <div className="cx-subtitle">{t(loan ? 'cl.bid.loanTitle' : 'cl.bid.title', { club: me?.short ?? '', player: p.last })}</div>
      <div className="cx-ts-body">
        <p className="cx-ts-intro">{t('cl.bid.valued', { club: seller, player: name, value: moneyFull(p.value) })}<br />{!loan && t('cl.bid.board', { fee: money(budget) })}</p>
        {!loan && <>
          <div className="cx-bid-row">
            <span className="cx-bid-label">{t('cl.bid.fee')}</span>
            <CxPm onClick={() => setFee(round(Math.max(0, fee - step)))} aria-label="-">−</CxPm>
            <CxDrop className="cx-bid-amt" label={money(fee)} fixed items={AMOUNTS.map((a) => { const v = Math.round(fromCurExact(a)); return { key: String(a), label: amountLabel(a), checked: false, onClick: () => setFee(v) }; })} />
            <CxPm onClick={() => setFee(round(fee + step))} aria-label="+">+</CxPm>
            <button className="cx-pm" onClick={() => setFee(round(known?.fee ?? p.value))} title={!rebornOn('helpTexts') ? undefined : t('cl.bid.feeEq')}>=</button>
          </div>
          {row(t('cl.bid.install'), '-')}
          {row(t('cl.bid.sellOn'), sellOn ? `${sellOn}%` : '-', sellOn > 0 ? () => setSellOn(sellOn - 5) : undefined, sellOn < 50 ? () => setSellOn(sellOn + 5) : undefined)}
          {row(t('cl.bid.addOn', { n: ADDON_APPS }), addOn ? money(addOn) : '-', addOn > 0 ? () => setAddOn(round(Math.max(0, addOn - step))) : undefined, () => setAddOn(round(addOn + step)))}
          {row(t('cl.bid.intl'), '-')}
          <div className="cx-bid-row off"><span className="cx-bid-label">{t('cl.bid.public')}</span><span className="cx-bid-val wide">{t('common.no')}</span></div>
          <div className="cx-bid-tools">
            <button className="cx-greybtn" onClick={() => setExch(true)}>{t('cl.bid.exchange')}</button>
            <button className="cx-greybtn" disabled={!swap.length} onClick={() => setSwap(swap.slice(0, -1))}>{t('cl.bid.remove')}</button>
          </div>
          {swap.map((id) => <div key={id} className="cx-bid-swap">{g.players[id]?.first} {g.players[id]?.last}<span>{money(swapWorth(id, p.club))}</span></div>)}
          <div className="cx-bid-total"><span>{t('cl.bid.total')}</span><b>{moneyFull(total)}</b></div>
        </>}
        {err && <div className="cx-bid-err">{err}</div>}
      </div>
      <ClassicFoot cols="3fr 1fr">
        <button onClick={onClose}>{t('common.back')}</button>
        <button className="primary" onClick={submit}>{t('cl.bid.offer')}</button>
      </ClassicFoot>
    </div>
  );
}

/** Svar på et bud på egen spiller (CM 01/02 "Negotiate Arsenal bid for Butt"): Back · Reject · Delay · Accept – et ændret beløb er et modbud */
export function IncomingBidPanel(props: { offer: TransferOffer; onClose: (msg?: string) => void }) {
  const g = useGame()!;
  return cmMarketOn(g) && !props.offer.loan ? <CmIncomingBidPanel {...props} /> : <OldIncomingBidPanel {...props} />;
}

function OldIncomingBidPanel({ offer, onClose }: { offer: TransferOffer; onClose: (msg?: string) => void }) {
  const g = useGame()!;
  useClassicDialog();
  const p = g.players[offer.player];
  const buyer = g.clubs[offer.buyer];
  const me = g.clubs[g.userClub];
  const step = round(Math.max(p?.value ?? 0, 100_000) * 0.05);
  const [fee, setFee] = useState(offer.fee);
  const [rejecting, setRejecting] = useState(false);
  // CM 01/02's begrundelser → vores (klubbens egne grunde – samme division, rival – siger intet til spilleren)
  const REASONS: [string, RejectReason][] = [['none', 'none'], ['indispensable', 'key'], ['important', 'key'], ['prospect', 'future'], ['division', 'none'], ['unacceptable', 'low'], ['rival', 'none']];
  const young = p ? ageOn(p.dob, g.date) <= 23 : false;
  const [why, setWhy] = useState(young ? 'prospect' : 'important');
  if (!p || !buyer) return null;
  const changed = fee !== offer.fee;
  const reply = (action: 'accept' | 'reject' | 'counter') => {
    const reason = REASONS.find(([k]) => k === why)?.[1] ?? 'none';
    const r = act<string | null>({ t: 'respond', pid: p.id, offer: offer.id, buyer: buyer.id, action, ...(action === 'counter' ? { counter: fee } : {}), ...(action === 'reject' ? { reason } : {}) });
    onClose(typeof r === 'string' && r !== 'ok' ? t(r) : undefined);
  };
  const name = `${p.first} ${p.last}`.trim();
  if (rejecting) return (
    <div className="cx-tstatus">
      <div className="cx-subtitle">{t('cl.bid.offerFor', { player: name })}</div>
      <div className="cx-ts-body">
        <p className="cx-ts-intro">{t('cl.bid.rejectQ', { player: name })}</p>
        <div className="cx-ts-head">{t('cl.bid.reason')}</div>
        {REASONS.map(([k]) => <button key={k} className={`cx-ts-opt ${why === k ? 'on' : ''}`} disabled={k === 'prospect' && !young} onClick={() => setWhy(k)}>{t(`cl.bid.why.${k}`)}</button>)}
      </div>
      <ClassicFoot cols="3fr 1fr">
        <button onClick={() => setRejecting(false)}>{t('common.no')}</button>
        <button className="primary" onClick={() => reply('reject')}>{t('common.yes')}</button>
      </ClassicFoot>
    </div>
  );
  const row = (label: string, value: string, minus?: () => void, plus?: () => void, extra?: ReactNode) => (
    <div className={`cx-bid-row ${minus || plus ? '' : 'off'}`}>
      <span className="cx-bid-label">{label}</span>
      <CxPm disabled={!minus} onClick={minus} aria-label="-">−</CxPm>
      <span className="cx-bid-val">{value}</span>
      <CxPm disabled={!plus} onClick={plus} aria-label="+">+</CxPm>
      {extra}
    </div>
  );
  return (
    <div className="cx-tstatus cx-bid">
      <div className="cx-subtitle">{t('cl.bid.negotiate', { club: buyer.short, player: p.last })}</div>
      <div className="cx-ts-body">
        <p className="cx-ts-intro">{t('cl.bid.valued', { club: me?.short ?? '', player: `${p.first} ${p.last}`.trim(), value: moneyFull(p.value) })}</p>
        {offer.loan ? <p className="cx-ts-intro">{t('cl.bid.loanAsk')}</p> : <>
          {row(t('cl.bid.fee'), money(fee), () => setFee(round(Math.max(0, fee - step))), () => setFee(round(fee + step)),
            <button className="cx-pm" onClick={() => setFee(round(p.value))} title={!rebornOn('helpTexts') ? undefined : t('cl.bid.feeEq')}>=</button>)}
          {row(t('cl.bid.install'), '-')}
          {row(t('cl.bid.sellOn'), offer.sellOn ? `${offer.sellOn}%` : '-')}
          {row(t('cl.bid.addOn', { n: ADDON_APPS }), offer.addOn ? money(offer.addOn) : '-')}
          {row(t('cl.bid.intl'), '-')}
          <div className="cx-bid-row off"><span className="cx-bid-label">{t('cl.bid.public')}</span><span className="cx-bid-val wide">{t('common.no')}</span></div>
          <div className="cx-bid-tools">
            <button className="cx-greybtn" disabled>{t('cl.bid.exchange')}</button>
            <button className="cx-greybtn" disabled>{t('cl.bid.remove')}</button>
            <span className="cx-grow" />
            <button className="cx-greybtn" disabled={!changed} onClick={() => setFee(offer.fee)}>{t('cl.bid.reset')}</button>
          </div>
          <div className="cx-bid-total"><span>{t('cl.bid.total')}</span><b>{moneyFull(fee)}</b></div>
        </>}
      </div>
      <ClassicFoot cols="3fr 1fr 1fr 1fr" className="cx-bid-answer">
        <button onClick={() => onClose()}>{t('common.back')}</button>
        <button onClick={() => setRejecting(true)}>{t('cl.bid.reject')}</button>
        <button onClick={() => onClose()}>{t('cl.bid.delay')}</button>
        <button className="primary" onClick={() => reply(changed ? 'counter' : 'accept')}>{t(changed ? 'cl.bid.negotiateBtn' : 'cl.bid.accept')}</button>
      </ClassicFoot>
    </div>
  );
}

/** Jobtilbud (CM 01/02: nyheden har Respond → "Accept job at Leeds ?" med vilkårene og No/Yes) */
export function JobOfferPanel({ cid, onClose }: { cid: number; onClose: () => void }) {
  const g = useGame()!;
  useClassicDialog();
  const c = g.clubs[cid];
  if (!c) return null;
  const terms = jobTerms(cid);
  const accept = () => { act({ t: 'acceptJob', club: cid }); onClose(); };
  const decline = () => { act({ t: 'declineJob', club: cid }); onClose(); };
  // ægte CM 01/02: Respond giver kun bekræftelsen "Accept the position as manager of {club} ?" (No/Yes) – vilkårene står i nyheden
  // ("{club} offer you the position of manager." + forventningen og transferpengene); ingen boks med Transfer budget/Wage budget.
  // 0x6b25e0: No = handling 1, Yes = 2 → 0x6b2790: 1 = afslag (felt 1 = 2 + add_job_vacancy 0x69ba50), 2 = accept (0x69ebc0).
  // No er altså et afslag (ikke blot luk) – ellers står tilbuddet ubesvaret, og Continue Game forbliver grå
  if (authentic()) return (
    <div className="cx-tstatus cx-job-confirm">
      <div className="cx-ts-body center"><p className="cx-ts-intro">{t('cm.job.acceptQ', { club: c.name })}</p></div>
      <ClassicFoot cols="3fr 1fr">
        <button className="cx-job-no" onClick={decline}>{t('common.no')}</button>
        <button className="primary" onClick={accept}>{t('common.yes')}</button>
      </ClassicFoot>
    </div>
  );
  return (
    <div className="cx-tstatus">
      <div className="cx-subtitle">{t('cl.job.title', { club: c.name })}</div>
      <div className="cx-ts-body">
        <p className="cx-ts-intro">{t('cl.job.intro', { club: c.name, league: compName(g.leagues[c.league]?.name) ?? '' })}</p>
        <div className="cx-kv big">
          <span>{t('club.expectation')}</span><span>{t(`exp.${terms.exp}`)}</span>
          <span>{t('top.budget')}</span><span>{moneyFull(terms.budget)}</span>
          <span>{t('jobs.wageBudget')}</span><span>{moneyFull(terms.wageBudget)} / {t('common.week')}</span>
        </div>
        <p className="cx-ts-intro">{t(g.userClub ? 'cl.job.qLeave' : 'cl.job.q', { club: c.short, own: g.clubs[g.userClub]?.short ?? '' })}</p>
      </div>
      <ClassicFoot cols="2fr 1fr 1fr" className="cx-bid-answer cx-job-answer">
        <button onClick={onClose}>{t('common.back')}</button>
        <button onClick={decline}>{t('cl.bid.reject')}</button>
        <button className="primary" onClick={accept}>{t('cl.bid.accept')}</button>
      </ClassicFoot>
    </div>
  );
}

const AREAS: CoachArea[] = ['fitness', 'tactics', 'shooting', 'skills', 'goalkeeping'];
/** "Coaches" (CM 01/02 træning): grøn boks med trænerne og deres områder – et gult felt = træneren står for området */
export function CoachesPanel({ onClose }: { onClose: () => void }) {
  const g = useGame()!;
  const { nav } = useNav();
  useClassicDialog();
  const coaches = Object.values(g.staff).filter((s) => s.club === g.userClub && (s.role === 'coach' || s.role === 'assistant')).sort((a, b) => b.attrs.coaching - a.attrs.coaching);
  const [sel, setSel] = useState<Record<number, CoachArea[]>>(() => Object.fromEntries(coaches.map((c) => [c.id, c.coachAreas ?? AREAS])));
  const toggle = (id: number, a: CoachArea) => setSel((x) => ({ ...x, [id]: x[id].includes(a) ? x[id].filter((y) => y !== a) : [...x[id], a] }));
  const ok = () => { for (const c of coaches) act({ t: 'coachAreas', id: c.id, areas: sel[c.id].length === AREAS.length ? null : sel[c.id] }); onClose(); };
  return (
    <div className="cx-tidlg cx-coaches" role="dialog">
      <div className="cx-tidlg-head">{t('cl.tn.coaches')}</div>
      <div className="cx-coach-grid">
        {coaches.map((c) => (
          <div key={c.id} className="cx-coach-row">
            <span className="cx-coach-name"><span className="link" role="link" onClick={() => { onClose(); nav(staffRoute(c)); }}>{c.first} {c.last}</span> <em>{c.attrs.coaching}</em></span>
            {AREAS.map((a) => <button key={a} className={`cx-tich ${sel[c.id].includes(a) ? 'on' : ''}`} onClick={() => toggle(c.id, a)}>{t(`cl.coach.${a}`)}</button>)}
          </div>
        ))}
        {!coaches.length && <div className="cx-empty">{t('common.none')}</div>}
      </div>
      <div className="cx-ts-buttons cx-tidlg-foot"><button onClick={onClose}>{t('common.cancel')}</button><button className="primary" onClick={ok}>{t('common.ok')}</button></div>
    </div>
  );
}

// ================================================================ CM 01/02's budskærm (cm0102.exe 0x8e9760/0x8ec420 – cmTransferBid.ts)

/** Rækkerne på originalens budskærm: Transfer Fee (− ▾ + =), Monthly Installments, Percentage of Next Sale, Fee after N League/International
 *  Apps. (− ▾ +), Make transfer bid public, Exchange/Remove(/Reset), bytte-linjerne og Total Value. Grå etiket = slået fra (klik slår til). */
function CmBidRows({ terms, set, value, budget, swapValue, onExchange, reset, intro, after, k, kv }: {
  terms: BidTerms; set: (t: BidTerms) => void; value: number; budget?: number; swapValue: (id: number) => number;
  onExchange: () => void; reset?: () => void; intro?: ReactNode; after?: ReactNode;
  /** € → £ for buddets penge (køberens) og spillerens værdi (hans klubs) – cmMoney.ts; den originale database 0,86 */
  k: number; kv: number;
}) {
  const g = useGame()!;
  const [removing, setRemoving] = useState(false);
  const act2 = (a: BidAct) => set(bidAct(terms, a, value, k, kv));
  const fromGbp = (gbp: number) => Math.round(gbp / k);
  const feeAtMax = (eur: number) => feeAtMax0(eur, k), clauseAtMin = (eur: number) => clauseAtMin0(eur, k);
  const amounts = (put: (eur: number) => void) => BID_AMOUNTS_GBP.map((a) => ({ key: String(a), label: money(fromGbp(a)), checked: false, onClick: () => put(fromGbp(a)) }));
  // "Fee after <N> …": N er et link for sig (0xe/0x13: 1 → 10 → … → 50 → 1); resten af etiketten slår klausulen til/fra (0xd/0x12)
  const clauseLabel = (n: number, one: string, many: string, toggle: BidAct, cycle: BidAct) => {
    const [a, b] = (n === 1 ? t(one) : t(many, { n: '\u0000' })).split('\u0000');
    return <button className="cx-bid-label cx-bid-tog" onClick={() => act2(toggle)}>{a}{b !== undefined && <span className="cx-bid-n" role="link" onClick={(e) => { e.stopPropagation(); act2(cycle); }}>{n}</span>}{b ?? ''}</button>;
  };
  const row = (on: boolean, label: ReactNode, minus: BidAct, mid: ReactNode, plus: BidAct, minusOff: boolean, plusOff: boolean, extra?: ReactNode) => (
    <div className={`cx-bid-row ${on ? '' : 'off'}`}>
      {label}
      <CxPm disabled={minusOff} onClick={() => act2(minus)} aria-label="-">−</CxPm>
      {mid}
      <CxPm disabled={plusOff} onClick={() => act2(plus)} aria-label="+">+</CxPm>
      {extra ?? <span />}
    </div>
  );
  const total = terms.fee + Math.max(0, terms.lgFee) + Math.max(0, terms.intFee) + terms.swap.reduce((x, id) => x + swapValue(id), 0);
  const over = budget !== undefined && terms.fee > budget;
  // originalens tre flader (ejerens billeder 143/144): tekst og rækker øverst, Exchange/Remove på et lyst bånd, Total Value i en flade for sig
  return <>
    <div className="cx-ts-body cx-bid-top">
    {intro}
    {row(true, <span className="cx-bid-label">{t('cl.bid.fee')}</span>, 'feeDown',
      <CxDrop className={`cx-bid-amt ${over ? 'over' : ''}`} label={money(terms.fee)} fixed items={amounts((v) => set({ ...terms, fee: v }))} />,
      'feeUp', terms.fee <= 0, feeAtMax(terms.fee),
      <button className="cx-pm" onClick={() => set({ ...terms, fee: feeEquals(value, terms.swap.map(swapValue), budget) })} title={!rebornOn('helpTexts') ? undefined : t('cl.bid.feeEq')}>=</button>)}
    {row(terms.months > 0, <button className="cx-bid-label cx-bid-tog" onClick={() => act2('inst')}>{t('cl.bid.install')}</button>, 'instDown',
      <span className="cx-bid-val">{terms.months > 0 ? t('cl.bid.months', { n: terms.months }) : '-'}</span>, 'instUp', terms.months === 6, terms.months >= 24)}
    {row(terms.sellOn > 0, <button className="cx-bid-label cx-bid-tog" onClick={() => act2('sell')}>{t('cl.bid.sellOn')}</button>, 'sellDown',
      <span className="cx-bid-val">{terms.sellOn > 0 ? `${terms.sellOn}%` : '-'}</span>, 'sellUp', terms.sellOn === 5, terms.sellOn >= 25)}
    {row(terms.lgFee > 0, clauseLabel(terms.lgApps, 'cl.bid.lg1', 'cl.bid.lgN', 'lg', 'lgN'), 'lgDown',
      <CxDrop className="cx-bid-amt" label={terms.lgFee > 0 ? money(terms.lgFee) : '-'} fixed items={amounts((v) => set({ ...terms, lgFee: v }))} />,
      'lgUp', terms.lgFee > 0 && clauseAtMin(terms.lgFee), terms.lgFee > 0 && feeAtMax(terms.lgFee))}
    {row(terms.intFee > 0, clauseLabel(terms.intApps, 'cl.bid.int1', 'cl.bid.intN', 'int', 'intN'), 'intDown',
      <CxDrop className="cx-bid-amt" label={terms.intFee > 0 ? money(terms.intFee) : '-'} fixed items={amounts((v) => set({ ...terms, intFee: v }))} />,
      'intUp', terms.intFee > 0 && clauseAtMin(terms.intFee), terms.intFee > 0 && feeAtMax(terms.intFee))}
    <div className={`cx-bid-row ${terms.pub === 1 ? 'off' : ''}`}>
      <button className="cx-bid-label cx-bid-tog" disabled={terms.pub === 1} onClick={() => act2('pub')}>{t('cl.bid.public')}</button>
      <button className="cx-bid-val wide cx-bid-yn" disabled={terms.pub === 1} onClick={() => act2('pub')}>{t(terms.pub ? 'common.yes' : 'common.no')}</button>
    </div>
    {after}
    </div>
    <div className="cx-bid-tools">
      <button className="cx-greybtn" disabled={terms.swap.length >= MAX_SWAP} onClick={onExchange}>{t('cl.bid.exchange')}</button>
      <button className={`cx-greybtn ${removing ? 'on' : ''}`} disabled={!terms.swap.length} onClick={() => setRemoving(!removing)}>{t('cl.bid.remove')}</button>
      <span className="cx-grow" />
      {reset && <button className="cx-greybtn" onClick={reset}>{t('cl.bid.reset')}</button>}
    </div>
    <div className="cx-ts-body cx-bid-bot">
    {terms.swap.map((id) => (
      <button key={id} className={`cx-bid-swap ${removing ? 'removing' : ''}`} disabled={!removing}
        onClick={() => { set(removeSwap(terms, id, swapValue(id))); setRemoving(false); }}>
        <span>+ {g.players[id]?.first ? `${g.players[id].first} ${g.players[id].last}` : g.players[id]?.last}</span><span>{moneyFull(swapValue(id))}</span>
      </button>
    ))}
    <div className="cx-bid-total"><span>{t('cl.bid.total')}</span><b>{moneyFull(total)}</b></div>
    </div>
  </>;
}

/** "Add Player To {spiller} Transfer Bid" (0x47c180): giverens trupskærm; Exchange-knappen trykkes ned, og et klik på en tilladt spiller tager ham med */
function CmExchange({ giver, receiver, p, onPick, onBack, taken }: { giver: number; receiver: number; p: Player; onPick: (pid: number) => void; onBack: () => void; taken: number[] }) {
  const g = useGame()!;
  const [armed, setArmed] = useState(false);
  // listen (0x47c180): kun de spillere, modtageren vil tage (0x843800 og lønkravet); tom → originalens tekst
  const [ex] = useState(() => exchangeList(giver, receiver, p.id));
  const ids = new Set(ex.ids.filter((id) => !taken.includes(id)));
  const rc = g.clubs[receiver], gc = g.clubs[giver];
  const empty = ex.note === 'refused' ? t('cl.bid.notInterested', { club: rc?.short ?? '' }) : ex.note === 'noPlayers' ? t('cl.bid.exNoPlayers', { giver: gc?.short ?? '', club: rc?.short ?? '' }) : undefined;
  return (
    <div className="cx-tstatus cx-bid cx-exch">
      <div className="cx-exch-top">
        <div className="cx-subtitle cx-orig-band">{t('cl.bid.addTitle', { player: p.last })}</div>
        <button className={`cx-exch-btn ${armed ? 'on' : ''}`} onClick={() => setArmed(!armed)} title={!rebornOn('helpTexts') ? undefined : t('cl.bid.exPick')}>{t('cl.bid.exchange')}</button>
      </div>
      <ClassicFirstSquad key={`ex${giver}`} cid={giver} pick={{ armed, ok: (x) => ids.has(x.id), onPick, only: true, empty }} />
      <ClassicFoot cols="3fr 1fr">
        <button onClick={onBack}>{t('common.back')}</button>
        <button className="primary" disabled>{t('top.next')}</button>
      </ClassicFoot>
    </div>
  );
}

/** en tekstlinje, hvor beløbet (pladsholderen \u0000) kan klikkes */
function CxAmountText({ text, amount, cls, onClick }: { text: string; amount: string; cls: string; onClick: () => void }) {
  const i = text.indexOf('\u0000');
  if (i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<span className={`cx-link ${cls}`} role="button" onClick={onClick}>{amount}</span>{text.slice(i + 1)}</>;
}

/** Eget bud (CM 01/02 "{klub} transfer bid for {spiller}") */
function CmBidPanel({ p, onClose, onSent, onAsk, change }: { p: Player; loan: boolean; onClose: () => void; onSent: (o: TransferOffer) => void; onAsk?: (asking: boolean) => void; change?: boolean }) {
  const g = useGame()!;
  useClassicDialog();
  const me = g.clubs[g.userClub];
  // bestyrelsens loft (0x598800 med spillerens kendskab – cmBudget.ts cmBidBudget) og linjen 0x8ea2da–0x8ea3c8
  const [bb] = useState(() => cmBidBudget(g, p, g.userClub));
  const budget = bb?.budget ?? me?.transferBudget ?? 0;
  const boardKey = bb ? cmBoardLine(bb) : 'cl.bid.board';
  // "Submit transfer bid for X to Y ?" (No/Yes, 0x8ec420 → strengen "Submit transfer bid for …"): Offer spørger først
  const [ask, setAsk] = useRouteState(`mybid${p.id}.ask`, false);
  const asking = (v: boolean) => { setAsk(v); onAsk?.(v); };
  const known = knownEnquiry(p.id);
  // et modbud fra sælgeren står i skærmen, når man byder igen (0x8f1830 "Respond" på modbuddet)
  const live = g.offers.slice().reverse().find((o) => o.player === p.id && o.buyer === g.userClub && o.status === 'countered' && o.cmCounter);
  // Change Transfer Bid: skærmen åbnes med det ventende bud (0x8e9350 med buddet). Et nyt bud: build_bid 0x8e5d60 for menneskets køber
  // (0x8e630c–0x8e633e) = spillerens værdi +0x52, højst bestyrelsens loft 0x598800(spiller, 0, 0, 1, 0) – samme loft som linjen
  const pend = change ? myPendingBid(p.id) : undefined;
  const [terms, setTerms] = useRouteState<BidTerms>(`mybid${p.id}.terms`, () => pend ? termsOf(pend) : live?.cmCounter ? { ...live.cmCounter, swap: [...live.cmCounter.swap] } : lastBidTerms(g, p, g.userClub) ?? newTerms(g, p, g.userClub, Math.min(budget, known?.fee ?? p.value)));
  const [exch, setExch] = useRouteState(`mybid${p.id}.exch`, false);
  const [err, setErr] = useState('');
  // 0x8e9760: sælgerens korte navn ("Kaiserslautern's Georg Koch", ejerens billede 144)
  const seller = g.clubs[p.club]?.short || g.clubs[p.club]?.name || '';
  const name = `${p.first} ${p.last}`.trim();
  const swapValue = (id: number) => g.players[id]?.value ?? 0;
  if (exch) return <CmExchange giver={g.userClub} receiver={p.club} p={p} taken={terms.swap} onBack={() => setExch(false)}
    onPick={(id) => { setTerms(addSwap(terms, id, swapValue(id))); setExch(false); }} />;
  const submit = () => {
    setErr('');
    asking(false);
    const r = act<TransferOffer | string>({ t: 'bid', pid: p.id, fee: terms.fee, loan: false, swap: terms.swap, terms, change: !!pend });
    if (typeof r === 'string') setErr(t(r)); else onSent(r);
  };
  if (ask) return (
    <div className="cx-tstatus cx-bid cx-bid-confirm">
      <div className="cx-subtitle">{t('cl.bid.offerFor', { player: name })}</div>
      <div className="cx-ts-body center"><p className="cx-ts-intro">{t('cl.bid.submitQ', { player: name, club: g.clubs[p.club]?.short ?? seller })}</p></div>
      <ClassicFoot cols="3fr 1fr">
        <button onClick={() => asking(false)}>{t('common.no')}</button>
        <button className="primary" onClick={submit}>{t('common.yes')}</button>
      </ClassicFoot>
    </div>
  );
  return (
    <div className="cx-tstatus cx-bid">
      <div className="cx-subtitle">{t('cl.bid.title', { club: me?.short ?? '', player: p.last })}</div>
      {/* 0x8e9760: beløbene i de to linjer er knapper – 0x26 sætter Transfer Fee til værdien +0x52, 0x25 til bestyrelsens loft (0x8ed4c0/0x8ed552) */}
      <CmBidRows terms={terms} set={setTerms} value={p.value} budget={budget} swapValue={swapValue} onExchange={() => setExch(true)} k={cmGbp(g, g.userClub)} kv={cmGbp(g, p.club)}
        intro={<p className="cx-ts-intro">
          <CxAmountText text={t('cl.bid.valued', { club: seller, player: name, value: '\u0000' })} amount={moneyFull(p.value)} cls="cx-bid-setval" onClick={() => setTerms({ ...terms, fee: p.value })} /><br />
          <CxAmountText text={t(boardKey, { fee: '\u0000' })} amount={money(budget)} cls="cx-bid-setmax" onClick={() => setTerms({ ...terms, fee: budget })} />
        </p>}
        after={err ? <div className="cx-bid-err">{err}</div> : undefined} />
      <ClassicFoot cols="3fr 1fr">
        <button onClick={onClose}>{t('common.back')}</button>
        <button className="primary" onClick={() => asking(true)}>{t('cl.bid.offer')}</button>
      </ClassicFoot>
    </div>
  );
}

const CM_REASONS: RejectKey[] = ['none', 'indispensable', 'important', 'prospect', 'division', 'rival'];

/** Rutetilstandens præfiks for ét bud i én runde (beløb + endeligt-flag skifter, når computerens køber svarer på et modbud) */
export const bidRouteKey = (o: TransferOffer): string => `bid${o.id}.${o.fee}.${o.final ? 1 : 0}.`;

/** Bud på egen spiller (CM 01/02 "Negotiate {klub} bid for {spiller}"): alle rækker kan ændres; Back · Reject · Delay · Accept/Negotiate */
function CmIncomingBidPanel({ offer, onClose: close }: { offer: TransferOffer; onClose: (msg?: string) => void }) {
  const g = useGame()!;
  useClassicDialog();
  // Rutetilstanden pr. budrunde: samme bud (id) kommer igen som forhøjet/endeligt bud (0x8c0810). Før stod modbuddets vilkår og "Negotiate?"-
  // spørgsmålet fra forrige runde tilbage – det sidste bud åbnede i "Negotiate?", og Ja sendte et modbud, som et endeligt bud ignorerer
  // (ejerens fund 6/12: "har trykket ja, men der sker ikke noget"; væk efter genindlæsning). Ryddes også, når panelet lukkes.
  const rk = bidRouteKey(offer);
  const clearRt = useRouteStateClear();
  const onClose = (msg?: string) => { clearRt(`bid${offer.id}.`); close(msg); };
  const p = g.players[offer.player];
  const buyer = g.clubs[offer.buyer];
  const me = g.clubs[g.userClub];
  // 0x8e9550: et eksisterende bud åbnes med "Make transfer bid public" = Yes
  const orig = (): BidTerms => { const x = termsOf(offer); return { ...x, pub: x.pub || 2 }; };
  const [terms, setTerms] = useRouteState<BidTerms>(`${rk}terms`, orig);
  const [exch, setExch] = useRouteState(`${rk}exch`, false);
  const [rejecting, setRejecting] = useRouteState(`${rk}rejecting`, false);
  // 0x8ef240: Negotiate (0x1c), Accept (0x1d) og Delay (0x23) spørger først – "Transfer offer for X" med No/Yes
  const [ask, setAsk] = useRouteState<'counter' | 'accept' | 'delay' | null>(`${rk}ask`, null);
  // 0x8ec420: Reject (0x1b)/Delay (0x23)/Negotiate (0x1c) spørger først selling_club_must_accept 0x8cd240 – ja → beskedskærmen 0x8f0bc0 med "Back"
  const [must, setMust] = useState<string | null>(null);
  const age = p ? ageOn(p.dob, g.date) : 30;
  const sameLeague = !!buyer && !!me && buyer.league === me.league;
  // rival (0x8c5560): køberen styres af et menneske, eller klubberne står som rivaler (klub +0xb3/+0xb7/+0xbb = club.dat 179–187, cmCrowd[6..8]);
  // ligasammenstødet comp_util_get_league_clash_type 0x4b02e0 er ikke porteret
  const rv = (a: number, b: number) => !!g.cmCrowd?.[a]?.slice(6, 9).includes(b);
  const rivals = !!buyer && !!me && (isHumanClub(buyer.id) || rv(me.id, buyer.id) || rv(buyer.id, me.id));
  const valid = (k: RejectKey) => rejectReasonValid(k, age, sameLeague, rivals);
  const [why, setWhy] = useRouteState<RejectKey>(`${rk}why`, 'none');
  if (!p || !buyer) return null;
  const swapValue = (id: number) => g.players[id]?.value ?? 0;
  const changed = !sameTerms(terms, orig(), cmGbp(g, buyer.id));
  const others = g.offers.filter((o) => o.player === p.id && o.seller === g.userClub && o.status === 'pending').length;
  const send = (action: 'accept' | 'reject' | 'counter', all = false) => {
    const r = act<string | null>({ t: 'respond', pid: p.id, offer: offer.id, buyer: buyer.id, action, terms, rejectKey: why, changed, all });
    onClose(typeof r === 'string' && r !== 'ok' ? t(r) : undefined);
  };
  const name = `${p.first} ${p.last}`.trim();
  if (exch) return <CmExchange giver={buyer.id} receiver={g.userClub} p={p} taken={terms.swap} onBack={() => setExch(false)}
    onPick={(id) => { setTerms(addSwap(terms, id, swapValue(id))); setExch(false); }} />;
  if (rejecting) return (
    <div className="cx-tstatus">
      <div className="cx-subtitle">{t('cl.bid.offerFor', { player: name })}</div>
      <div className="cx-ts-body">
        <p className="cx-ts-intro">{t('cl.bid.rejectQ', { player: name })}</p>
        <div className="cx-ts-head">{t('cl.bid.reason')}</div>
        {CM_REASONS.map((k) => <button key={k} className={`cx-ts-opt ${why === k ? 'on' : ''}`} disabled={!valid(k)} onClick={() => setWhy(k)}>{t(`cl.bid.why.${k}`)}</button>)}
      </div>
      <ClassicFoot cols={others > 1 ? '2fr 1fr 1fr' : '3fr 1fr'}>
        <button onClick={() => setRejecting(false)}>{t('common.no')}</button>
        {others > 1 && <button onClick={() => send('reject', true)}>{t('cl.bid.rejectAll')}</button>}
        <button className="primary" onClick={() => send('reject')}>{t('common.yes')}</button>
      </ClassicFoot>
    </div>
  );
  const guard = (kind: 'reject' | 'counter' | 'delay', go: () => void) => { const m = cmMustAcceptMsg(g, offer, kind, kind === 'counter' ? terms : undefined); if (m) setMust(t(m.key, m.params)); else go(); };
  if (must) return (
    <div className="cx-tstatus cx-bid cx-bid-confirm">
      <div className="cx-subtitle">{t('cl.bid.mustTitle', { club: buyer.short || buyer.name, player: name })}</div>
      <div className="cx-ts-body center"><p className="cx-ts-intro">{must}</p></div>
      <ClassicFoot cols="1fr"><button onClick={() => setMust(null)}>{t('common.back')}</button></ClassicFoot>
    </div>
  );
  if (ask) return (
    <div className="cx-tstatus cx-bid cx-bid-confirm">
      <div className="cx-subtitle">{t('cl.bid.offerFor', { player: name })}</div>
      <div className="cx-ts-body center"><p className="cx-ts-intro">{ask === 'counter' ? t('cl.bid.negotiateQ', { player: name })
        : ask === 'accept' ? t('cl.bid.acceptQ', { player: name }) : t('cl.bid.delayQ', { player: name, club: buyer.short || buyer.name })}</p></div>
      <ClassicFoot cols="3fr 1fr">
        <button onClick={() => setAsk(null)}>{t('common.no')}</button>
        <button className="primary" onClick={() => (ask === 'delay' ? onClose() : send(ask))}>{t('common.yes')}</button>
      </ClassicFoot>
    </div>
  );
  return (
    <div className="cx-tstatus cx-bid">
      <div className="cx-subtitle">{t('cl.bid.negotiate', { club: buyer.short, player: p.last })}</div>
      <CmBidRows terms={terms} set={setTerms} value={p.value} swapValue={swapValue} onExchange={() => setExch(true)} reset={changed ? () => setTerms(orig()) : undefined} k={cmGbp(g, buyer.id)} kv={cmGbp(g, p.club)}
        intro={<p className="cx-ts-intro">{t('cl.bid.valued', { club: me?.short ?? '', player: name, value: moneyFull(p.value) })}</p>} />
      <ClassicFoot cols="3fr 1fr 1fr 1fr" className="cx-bid-answer">
        <button onClick={() => onClose()}>{t('common.back')}</button>
        <button onClick={() => guard('reject', () => { setWhy(reasonForStatus(statusCode(p))); setRejecting(true); })}>{t('cl.bid.reject')}</button>
        <button onClick={() => guard('delay', () => setAsk('delay'))}>{t('cl.bid.delay')}</button>
        {/* 0x8eef60 @0x8ef0b2: et ændret bud med endeligt/ikke-til-forhandling-flag (+0x31 & 0xf) får en grå "Accept" uden handling – et
            sidste bud kan ikke forhandles videre (ejerens fund 4/12: modbuddet på det sidste bud gav "… have asked for 0") */}
        <button className="primary" disabled={changed && !!offer.final} onClick={() => (changed ? guard('counter', () => setAsk('counter')) : setAsk('accept'))}>{t(changed && !offer.final ? 'cl.bid.negotiateBtn' : 'cl.bid.accept')}</button>
      </ClassicFoot>
    </div>
  );
}
