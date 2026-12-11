
import { friendlyAnswer, friendlyProposalOpen } from './FriendlyClassic';
import { isOriginal2001 } from '../../game/rules2001';
import { FirstDay } from '../FirstDay';
import { useEffect, useRef, useState } from 'react';
import { onFocusNews, peekFocus, takeFocus } from '../inboxFocus';
import { squadNumbersDue } from '../../game/squadNumbers';
import { euroDue } from '../../game/euroSquad';
import { ClassicEuroSquad } from './EuroSquad';
import { ClassicSquadNumbers } from './SquadNumbers';
import { act } from '../../game/actions';
import { ClassicFoot, useClassicDialog } from '../classic';
import { useHotkeys } from '../hotkeys';
import { dateFmt, money, t } from '../../i18n';
import { Empty, Modal, Panel } from '../components';
import { gs, notify } from '../../game/state';
import { cmUltimatumReq } from '../../game/cmBoardGame';
import { cmStaffDelayOpen, cmStaffConfirmOpen, cmStaffConfirmScreen } from '../../game/cmStaff';
import { ultimatumConfirm } from '../../game/cmBoardText';
import { askConfirm, askNotice } from '../confirm';
import { cmSquadAnswerOpen, cmSquadAsk } from '../../game/cmIntlSquad';
import { useGame, useNav, useRouteState } from '../core';
import { cmActive, cmStaffOn, cmRejectStaff } from '../../game/cmStaff';
import { authentic } from '../../game/rules';
import { ClassicNegotiation } from './NegotiationClassic';
import { Head, NewsBody, NewsDeals, NewsTitle, newsBody, newsTitle, useOpenLink } from './common';
import { AiArticle } from '../aiArticle';
import { NewsIcon } from '../icons';
import type { NewsCategory, NewsItem } from '../../game/types';
import { isRetro } from '../theme';
import { FIFA_NEWS, isFifaNews } from '../../game/cmTransferRules';
import { Tabs } from '../components';
import { ClassicSub, cxShortDate } from '../classic';
import { IncomingBidPanel, JobOfferPanel, MediaResponsePanel, TransferRequestPanel, TransferStatusPanel } from './TransferStatusClassic';
import { mediaResponseOpen } from './mediaResponse';
import { cmAssureOpen, requestOpen } from '../../game/cmTransferList';
import { cmConfirmOpen, cmConfirmScreen, cmSwapOpen, cmSwapView, cmTalksOpen, cmTalksSent } from '../../game/cmTransferTalks';
import { cmAppealAsk, cmAppealOpen } from '../../game/cmDiscipline';
import { newsMustRespond } from './newsRespond';
import { OrigNewsActions } from './OrigInbox';
import { origLogic } from '../../game/rules';

/** Klassisk tema: nyhedsfiltre som faner (øverst) og under-knapper (nederst) */
const CX_TOP = ['all', 'messages', 'competitions', 'injuries'] as const;
const CX_SUB = ['contracts', 'transfers', 'jobs', 'records'] as const;
type CxGroup = typeof CX_TOP[number] | typeof CX_SUB[number];
const CX_CATS: Record<Exclude<CxGroup, 'all'>, NewsCategory[]> = {
  messages: ['board', 'scout', 'youth', 'general'], competitions: ['match'], injuries: ['injury'],
  contracts: ['contract'], transfers: ['transfer'], jobs: ['job'], records: ['award'],
};
const cxDate = cxShortDate;

/** Kategorier, der kan dæmpes (bestyrelse, job, kontrakter og transfers kræver ofte svar – transfers styres af transferfilteret) */
const MUTABLE: NewsCategory[] = ['match', 'injury', 'scout', 'award', 'youth', 'finance', 'general'];

const CATS: (NewsCategory | 'all')[] = ['all', 'match', 'transfer', 'contract', 'injury', 'board', 'scout', 'award', 'youth', 'job', 'general'];

export function Inbox() {
  const g = useGame()!;
  const [cat, setCat] = useRouteState<NewsCategory | 'all'>('cat', 'all');
  const classic = isRetro();
  const [grp, setGrp] = useRouteState<CxGroup>('grp', 'all');
  // altid den ældste uåbnede besked først (listen er sorteret nyeste øverst)
  const oldestUnread = () => g.news.filter((n) => !n.read).pop()?.id;
  // beskeden, Fortsæt/You Have News bad om (allerede markeret læst), læses uden at forbruge den – effekten nedenfor tager den. Effekten må
  // ikke selv vælge "den ældste ulæste": den første er markeret læst under tegningen, så det blev den NÆSTE, og hvert tryk på Continue Game
  // sprang en besked over (ejerens fejl 13/11)
  const [sel, setSel] = useRouteState<number | null>('sel', () => peekFocus() ?? oldestUnread() ?? g.news[0]?.id ?? null);
  const open = useOpenLink();
  const list = g.news.filter((n) => (classic && grp !== 'all' ? CX_CATS[grp].includes(n.cat) && (cat === 'all' || n.cat === cat)
    : cat === 'all' ? !n.muted : n.cat === cat));
  const [settings, setSettings] = useState(false);
  const [respond, setRespond] = useRouteState<number | null>('respond', null);
  const [jobOpen, setJobOpen] = useState<number | null>(null);
  const [delayFor, setDelayFor] = useState<number | null>(null);
  const [sqnOpen, setSqnOpen] = useState(false);
  const [eurOpen, setEurOpen] = useState(false);
  const [reqOpen, setReqOpen] = useState(false);
  const [assureOpen, setAssureOpen] = useState(false);
  const [rumOpen, setRumOpen] = useState(false);
  const [renewOpen, setRenewOpen] = useState<number | null>(null);
  const [talkOpen, setTalkOpen] = useState<number | null>(null);
  const [swapOpen, setSwapOpen] = useState<{ offer: number; pid: number } | null>(null);
  const [confirmOpen, setConfirmOpen] = useState<number | null>(null);
  const [stConfirm, setStConfirm] = useState<number | null>(null);
  const { nav } = useNav();
  const item = g.news.find((n) => n.id === sel);
  if (item && !item.read) queueMicrotask(() => act({ t: 'read', ids: [item.id] }));
  // CM 01/02 (0x789044 → 0x75db00(4, 1)): viser skærmen en nyhed, der kræver svar, er Continue Game grå
  useClassicDialog((classic || origLogic()) && newsMustRespond(g, item));
  const listRef = useRef<HTMLDivElement>(null);
  // klassisk "Filter :" (CM 01/02): fritekst i overskrifterne
  const [q, setQ] = useState('');
  const qn = q.trim().toLowerCase();
  const shown = (qn ? list.filter((n) => newsTitle(n).toLowerCase().includes(qn)) : list).slice(0, 200);
  // Fortsæt-knappen: vis den næste ulæste besked
  useEffect(() => {
    const show = (id: number) => {
      setCat('all');
      setGrp('all');
      setSel(id);
      requestAnimationFrame(() => listRef.current?.querySelector(`[data-id="${id}"]`)?.scrollIntoView({ block: 'nearest' }));
    };
    const f = takeFocus();
    if (f !== null) show(f);
    else if (sel !== null) requestAnimationFrame(() => listRef.current?.querySelector(`[data-id="${sel}"]`)?.scrollIntoView({ block: 'nearest' }));
    return onFocusNews((id) => { takeFocus(); show(id); });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const move = (dir: number) => {
    if (!shown.length) return;
    const i = shown.findIndex((n) => n.id === sel);
    const next = shown[Math.max(0, Math.min(shown.length - 1, i < 0 ? 0 : i + dir))];
    setSel(next.id);
    requestAnimationFrame(() => listRef.current?.querySelector(`[data-id="${next.id}"]`)?.scrollIntoView({ block: 'nearest' }));
  };
  useHotkeys((e) => {
    if (e.key === 'ArrowDown' || e.key === 'j') { move(1); return true; }
    if (e.key === 'ArrowUp' || e.key === 'k') { move(-1); return true; }
    if (e.key === 'Enter' && item?.link) { open(item); return true; }
    if (e.key === 'ArrowRight') { nextUnread(); return true; }
  });
  function nextUnread() {
    const next = shown.filter((n) => !n.read && n.id !== sel).pop();
    if (next) { setSel(next.id); requestAnimationFrame(() => listRef.current?.querySelector(`[data-id="${next.id}"]`)?.scrollIntoView({ block: 'nearest' })); }
  }
  const hasUnread = shown.some((n) => !n.read && n.id !== sel);
  // et bud på egen spiller, der stadig venter på svar (CM 01/02: knappen Respond)
  const pendingBid = item?.link?.kind === 'offer' ? g.offers.find((o) => o.id === Number(item.link!.id) && o.status === 'pending' && o.seller === g.userClub) : undefined;
  const respondOffer = respond !== null ? g.offers.find((o) => o.id === respond && o.status === 'pending') : undefined;
  // et jobtilbud, der venter på svar (CM 01/02: Respond i nyheden)
  const jobOffer = item?.link?.kind === 'club' && g.jobOffers.includes(Number(item.link.id)) ? Number(item.link.id) : undefined;
  // bestyrelsens svar på en anmodning (originalens nyhed 0x1786): knappen Ultimatum
  const ultReq = item ? cmUltimatumReq(g, item) : null;
  // afviste kontrakttilbud (CM 01/02: Negotiate)
  const rejStaff0 = item && cmStaffOn(g) ? cmRejectStaff(g, item) : null;
  const rejStaff = rejStaff0 && !(g.cmStaffOffers ?? []).some((x) => x.staff === rejStaff0.id && x.club === g.userClub && x.hold === undefined) ? rejStaff0 : null;   // tilbuddet er afgivet: knappen skjules
  const delayOpen = item && cmStaffOn(g) && cmStaffDelayOpen(g, item);
  // CM 01/02 "<Staff> accepts {Club} offer": Respond → Confirm Transfer Offer (0x8f2ec0) for stab
  const stConfirmOpen = !!item && cmStaffOn(g) && cmStaffConfirmOpen(g, item);
  // CM 01/02 "Offer contract to X" (0x8f1950: Offer Contract) og "X rejects Y" efter et afvist tilbud (Negotiate) – tilbuddet er stadig åbent
  const talk = item && (item.key === 'transfer.cmTalks' || item.key === 'transfer.cmRejects') && item.link?.kind === 'offer'
    ? g.offers.find((o) => o.id === Number(item.link!.id)) : undefined;
  const talkOffer = cmTalksOpen(g, talk) && !cmTalksSent(g, talk.player) ? talk : undefined;   // tilbuddet er afgivet: knappen skjules
  // andre databaser i ægte tilstand (2026/27): "X have accepted your offer" → knappen Offer Contract åbner kontraktforhandlingen
  const acceptedBid = item && !cmActive(g) && (item.key === 'transfer.bidAccepted' || item.key === 'transfer.releaseMet') && item.link?.kind === 'offer'
    ? g.offers.find((o) => o.id === Number(item.link!.id) && o.status === 'negotiating' && o.buyer === g.userClub && !cmTalksSent(g, o.player)) : undefined;
  const talkLive = talkOpen !== null ? g.offers.find((o) => o.id === talkOpen) : undefined;
  // CM 01/02 "Offer contract to X" for en bytte-spiller i computerens accepterede bud (0x8d7cd0, flaget 0xa = 1): Offer Contract med ham
  const swapTalk = item?.key === 'transfer.cmSwapTalks' && item.link?.kind === 'offer' ? g.offers.find((o) => o.id === Number(item.link!.id)) : undefined;
  const swapPid = Number(item?.params?.pid ?? -1);
  const swapOffer = cmSwapOpen(g, swapTalk, swapPid) ? swapTalk : undefined;
  const swapLive = swapOpen ? g.offers.find((o) => o.id === swapOpen.offer) : undefined;
  // CM 01/02 "X accepts {Club} offer": Respond → Confirm Transfer Offer (0x8f2ec0)
  const agreeOffer = item?.key === 'transfer.cmAgrees' && item.link?.kind === 'offer' ? g.offers.find((o) => o.id === Number(item.link!.id)) : undefined;
  const confirmLive = confirmOpen !== null ? g.offers.find((o) => o.id === confirmOpen) : undefined;
  const rejPid = item?.key === 'contract.offerRejected' && item.link?.kind === 'player' ? Number(item.link.id) : undefined;
  const rejPlayer = rejPid !== undefined && authentic() && g.players[rejPid]?.club === g.userClub && !g.pendingRenewals?.some((r) => r.pid === rejPid) ? rejPid : undefined;

  if (classic) {
    // CM 01/02 "Delay Transfer Offer": Back · Cancel · Delay
    if (delayFor !== null) {
      const n = g.news.find((x) => x.id === delayFor);
      return <div><Head title={g.clubs[g.userClub]?.name ?? ''} /><DelayPanel text={n ? newsBody(n) : ''} onBack={() => setDelayFor(null)}
        onAnswer={(d) => { act({ t: 'staffDelay', news: delayFor, delay: d }); setDelayFor(null); }} /></div>;
    }
    if (jobOpen !== null && g.jobOffers.includes(jobOpen)) return <div><Head title={g.manager.name} /><JobOfferPanel cid={jobOpen} onClose={() => setJobOpen(null)} /></div>;
    // Squad Numbers (CM 01/02): Respond på "… squad numbers to be decided" åbner listen
    if (sqnOpen && squadNumbersDue(g.userClub)) return <div><Head title={t('sqn.titleClub', { club: g.clubs[g.userClub]?.short ?? '' })} /><ClassicSquadNumbers onClose={() => setSqnOpen(false)} /></div>;
    // European Squad (CM 01/02): Respond på "… to register players for next phase"
    if (eurOpen && euroDue(g.userClub)) return <div><Head title={t('eur.titleClub', { club: g.clubs[g.userClub]?.short ?? '' })} /><ClassicEuroSquad onClose={() => setEurOpen(false)} /></div>;
    // CM 01/02: Respond på "X requests move" (0x4dca40) åbner Transfer Request
    // CM 01/02: Respond på "X rumour" (0xfbc) åbner Select Media Response (0x7423c0)
    if (rumOpen && item && mediaResponseOpen(g, item)) return <div><Head title={g.manager.name} /><MediaResponsePanel news={item} onClose={() => setRumOpen(false)} /></div>;
    // CM 01/02: Respond på "X seeks assurances" (0xbc1, 0x8f66d0) åbner Set Staff Transfer Status for spilleren; OK skriver svaret i nyheden
    if (assureOpen && item && cmAssureOpen(g, item)) { const ap = g.players[Number(item.link!.id)]; return <div><Head menu={false} title={`${ap.first} ${ap.last}`} /><TransferStatusPanel p={ap} news={item.id} onClose={() => setAssureOpen(false)} /></div>; }
    if (reqOpen && item && requestOpen(g, item)) return <div><Head title={g.clubs[g.userClub]?.short ?? ''} /><TransferRequestPanel news={item} onClose={() => setReqOpen(false)} /></div>;
    // Confirm Transfer Offer for stab (cmStaff.ts cmStaffConfirmScreen): Back · No · Delay · Yes (ingen plads: Delay Transfer Offer – Back · Cancel · Delay)
    const stNews = stConfirm !== null ? g.news.find((x) => x.id === stConfirm) : undefined;
    const stSc = stNews && cmStaffConfirmOpen(g, stNews) ? cmStaffConfirmScreen(g, stNews.id) : null;
    if (stNews && stSc) {
      const close = () => setStConfirm(null);
      return <div><Head title={g.clubs[g.userClub]?.name ?? ''} /><TransferConfirmPanel title={stSc.code === 1 ? t('cm.staffNoRoom') : t('cm.confirm.title')} text={t(stSc.key, { ...stSc.params, fee: money(stSc.fee) })} cancelLabel={stSc.code === 1 ? t('common.cancel') : t('common.no')} yes={stSc.code === 0} onBack={close} onAnswer={(a) => { close(); act({ t: 'staffConfirm', news: stNews.id, answer: a }); }} /></div>;
    }
    if (cmConfirmOpen(g, confirmLive)) {
      const sc = cmConfirmScreen(g, confirmLive);
      const text = sc.key ? t(sc.key, { ...sc.params, fee: money(confirmLive.fee) }) : '';
      const close = () => setConfirmOpen(null);
      const ans = (a: 'yes' | 'no' | 'delay') => { close(); act({ t: 'cmConfirm', offer: confirmLive.id, answer: a }); };
      return <div><Head title={g.clubs[g.userClub]?.name ?? ''} /><TransferConfirmPanel title={sc.code === 2 ? t('cm.confirm.cancelled') : sc.code === 1 ? t('cm.staffNoRoom') : t('cm.confirm.title')} text={text} backOnly={sc.code === 2} cancelLabel={sc.code === 1 ? t('common.cancel') : t('common.no')} yes={sc.code === 0} onBack={sc.code === 2 ? () => { close(); act({ t: 'cmConfirm', offer: confirmLive.id, answer: 'cancelled' }); } : close} onAnswer={ans} /></div>;
    }
    if (talkLive && talkLive.status === 'negotiating' && !cmActive(g)) return <div><ClassicNegotiation offer={talkLive} onClose={() => setTalkOpen(null)} /></div>;
    if (cmTalksOpen(g, talkLive)) return <div><ClassicNegotiation offer={talkLive} onClose={() => setTalkOpen(null)} /></div>;
    if (swapOpen && cmSwapOpen(g, swapLive, swapOpen.pid)) return <div><ClassicNegotiation key={`sw${swapOpen.pid}`} offer={cmSwapView(swapLive, swapOpen.pid)} onClose={() => setSwapOpen(null)} /></div>;
    if (renewOpen !== null && g.players[renewOpen]?.club === g.userClub) return <div><ClassicNegotiation renewPid={renewOpen} onClose={() => setRenewOpen(null)} /></div>;
    if (respondOffer) return <div><Head title={g.clubs[g.userClub]?.short ?? ''} /><IncomingBidPanel offer={respondOffer} onClose={() => setRespond(null)} /></div>;
    const pick = (k: CxGroup) => { setGrp(k); setCat('all'); const first = g.news.find((n) => k === 'all' ? !n.muted : CX_CATS[k].includes(n.cat)); setSel(first?.id ?? null); };
    return (
      <div className="cx-inbox">
        <Head title={t('cl.news', { name: g.manager.name })}>
          <Tabs tabs={CX_TOP.map((k) => [k, t(`cl.tab.${k}`)] as [string, string])} value={(CX_TOP as readonly string[]).includes(grp) ? grp : ''} onChange={(v) => pick(v as CxGroup)} />
        </Head>
        <ClassicSub items={CX_SUB.map((k) => ({ key: k, label: t(`cl.tab.${k}`), on: grp === k, onClick: () => pick(k) }))} />
        {settings && <NewsSettings onClose={() => setSettings(false)} />}
        <div className="cx-nlist" ref={listRef}>
          {list.length === 0 && <div className="cx-nempty">{t('inbox.empty')}</div>}
          {shown.map((n) => (
            <div key={n.id} data-id={n.id} className={`cx-nrow ${sel === n.id ? 'on' : ''} ${n.read ? '' : 'unread'}`} onClick={() => setSel(n.id)}>
              <span className="cx-ndate">{cxDate(n.date)}{n.tod !== undefined ? ` ${t(`cl.tod.${n.tod}`)}` : ''}</span>
              <span className="cx-ntitle">{newsTitle(n)}</span>
            </div>
          ))}
        </div>
        <div className="cx-nbar">
          {/* CM 01/02: "Respond" på et bud, der venter på svar – ellers kun "Filter :" og Next Unread */}
          {pendingBid && <button className="cx-grey cx-respond" onClick={() => setRespond(pendingBid.id)}>{t('cl.bid.respond')}</button>}
          {item && friendlyProposalOpen(g, item) && <button className="cx-grey cx-respond cx-fr-respond" onClick={() => void friendlyAnswer(g, item)}>{t('cl.bid.respond')}</button>}
          {item?.key === 'sqn.request' && squadNumbersDue(g.userClub) && <button className="cx-grey cx-respond" onClick={() => setSqnOpen(true)}>{t('cl.bid.respond')}</button>}
          {(item?.key === 'eur.request' || item?.key === 'eur.cmReq') && euroDue(g.userClub) && <button className="cx-grey cx-respond" onClick={() => setEurOpen(true)}>{t('cl.bid.respond')}</button>}
          {mediaResponseOpen(g, item) && <button className="cx-grey cx-respond cx-rum-respond" onClick={() => setRumOpen(true)}>{t('cl.bid.respond')}</button>}
          {requestOpen(g, item) && <button className="cx-grey cx-respond cx-req-respond" onClick={() => setReqOpen(true)}>{t('cl.bid.respond')}</button>}
          {cmAssureOpen(g, item) && <button className="cx-grey cx-respond cx-assure-respond" onClick={() => setAssureOpen(true)}>{t('cl.bid.respond')}</button>}
          {jobOffer !== undefined && <button className="cx-grey cx-respond" onClick={() => setJobOpen(jobOffer)}>{t('cl.bid.respond')}</button>}
          {/* CM 01/02 (0xa6943c): "X rejects Y" har knappen Negotiate – kontrakttilbuddet igen (stab: cmStaff.ts, egne spillere: forlængelsen) */}
          {delayOpen && item && <button className="cx-grey cx-respond" onClick={() => setDelayFor(item.id)}>{t('cl.bid.respond')}</button>}
          {rejStaff && item && <button className="cx-grey cx-respond cx-negotiate" onClick={() => nav({ name: 'staff', id: rejStaff.id, state: { stoffer: String(item.params.role ?? rejStaff.role) } })}>{t('cl.negotiate')}</button>}
          {talkOffer && <button className={`cx-grey cx-respond ${item?.key === 'transfer.cmTalks' ? 'cx-offer-contract' : 'cx-negotiate'}`} onClick={() => setTalkOpen(talkOffer.id)}>{t(item?.key === 'transfer.cmTalks' ? 'cl.offerContract' : 'cl.negotiate')}</button>}
          {swapOffer && <button className="cx-grey cx-respond cx-offer-contract" onClick={() => setSwapOpen({ offer: swapOffer.id, pid: swapPid })}>{t('cl.offerContract')}</button>}
          {acceptedBid && <button className="cx-grey cx-respond cx-offer-contract" onClick={() => setTalkOpen(acceptedBid.id)}>{t('cl.offerContract')}</button>}
          {stConfirmOpen && item && <button className="cx-grey cx-respond cx-confirm-transfer cx-st-confirm" onClick={() => setStConfirm(item.id)}>{t('cl.bid.respond')}</button>}
          {agreeOffer && cmConfirmOpen(g, agreeOffer) && <button className="cx-grey cx-respond cx-confirm-transfer" onClick={() => setConfirmOpen(agreeOffer.id)}>{t('cl.bid.respond')}</button>}
          {rejPlayer !== undefined && <button className="cx-grey cx-respond cx-negotiate" onClick={() => setRenewOpen(rejPlayer)}>{t('cl.negotiate')}</button>}
          {/* CM 01/02 (0x782b70 → 0x55e620): karantænenyheden har knappen Appeal → "Appeal against the 3 game ban …" (0x55ea10) → 0x6ab800 */}
          {/* CM 01/02 (0x782fc3/0x782ff4): landsholdets trupudtagelse (0x1e) og en erstatning for et afbud (0x22) – Respond → 0x7798c0/0x77a140 */}
          {/* CM 01/02 (0x783fec): nyheden 0xfc1 (FIFA's transferregler) har knappen Details → 0x77b700 (Current/Proposed Transfer Regulations) */}
          {item && isFifaNews(item.key) && <button className="cx-grey cx-respond cx-fifa-details" onClick={() => nav({ name: 'fiforules', state: { cur: item.key === FIFA_NEWS.announce ? 1 : 0 } })}>{t('cmfifa.details')}</button>}
          {cmSquadAnswerOpen(g, item) && item && <button className="cx-grey cx-respond cx-squad-respond" onClick={() => void squadRespond(item, nav)}>{t('cl.bid.respond')}</button>}
          {cmAppealOpen(g, item) && item && <button className="cx-grey cx-respond cx-appeal" onClick={() => {
            const id = item.id, ask = cmAppealAsk(item);
            void askConfirm(t(ask.key, { n: ask.n, player: ask.player }), { head: t('cl.mt.confirm') })
              .then((ok) => { if (ok) act({ t: 'cmAppeal', news: id }); });
          }}>{t('cmban.appeal')}</button>}
          {/* CM 01/02 (0x782c6f): bestyrelsens afslag på en anmodning har knappen Ultimatum → "Please Confirm" (0x906610) → 0x6ad610 */}
          {ultReq !== null && item && <button className="cx-grey cx-respond cx-ultimatum" onClick={() => {
            const id = item.id;
            void askConfirm(ultimatumConfirm(g.clubs[g.userClub]?.short || g.clubs[g.userClub]?.name || '', ultReq), { head: t('cl.mt.confirm') })
              .then((ok) => { if (ok) act({ t: 'ultimatum', news: id }); });
          }}>{t('cl.ultimatum')}</button>}
          <span className="cx-grow" />
          <label className="cx-nfilter">{t('cl.filter')} :
            <input value={q} onChange={(e) => setQ(e.target.value)} spellCheck={false} />
          </label>
          <button className="cx-grey" disabled={!hasUnread} onClick={nextUnread}>{t('cl.nextUnread')}</button>
        </div>
        {item ? (
          <div className="cx-nmsg">
            {/* overskriften åbner det, nyheden handler om (originalen har ingen knap her) */}
            <h3 className="cx-nhead">{item.link ? <span className="cx-link" role="link" onClick={() => open(item)}><NewsTitle n={item} /></span> : <span><NewsTitle n={item} /></span>}</h3>
            {newsBody(item) && <p className="cx-nbody"><NewsBody n={item} /></p>}
            <NewsDeals n={item} />
            <WarRaise item={item} />
            <AppealBox item={item} />
            <AiArticle item={item} />
          </div>
        ) : <div className="cx-nmsg"><div className="cx-nempty">{t('inbox.select')}</div></div>}
      </div>
    );
  }

  return (
    <div>
      <Head title={t('nav.inbox')}>
        <select value={cat} onChange={(e) => setCat(e.target.value as NewsCategory | 'all')}>
          {CATS.map((c) => <option key={c} value={c}>{t(`cat.${c}`)}</option>)}
        </select>
        <span className="muted kbd-hint">{t('inbox.keys')}</span>
        <button className="small" onClick={() => act({ t: 'read', ids: 'all' })}>{t('inbox.markRead')}</button>
        <button className="small" onClick={() => setSettings(true)}>⚙ {t('inbox.settings')}</button>
      </Head>
      {settings && <NewsSettings onClose={() => setSettings(false)} />}
      <FirstDay />
      <div className="cols2">
        <Panel title={t('inbox.messages')} className="flush">
          {list.length === 0 && <Empty text={t('inbox.empty')} />}
          <div style={{ maxHeight: '70vh', overflowY: 'auto' }} ref={listRef}>
            {shown.map((n) => (
              <div key={n.id} data-id={n.id} className={`news-item ${n.read ? '' : 'unread'} ${n.key.startsWith('window.') ? 'news-window' : ''}`} onClick={() => setSel(n.id)} style={sel === n.id ? { background: 'var(--rowhover)' } : undefined}>
                <NewsIcon newsKey={n.key} cat={n.cat} />
                <span className="date">{dateFmt(n.date)}</span>
                <span className="title">{newsTitle(n)}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title={item ? dateFmt(item.date, true) : ''}>
          {item ? (
            <div className="col">
              <h3 style={{ color: 'var(--accent)', display: 'flex', gap: 10, alignItems: 'center' }} className="news-head"><NewsIcon newsKey={item.key} cat={item.cat} /><span><NewsTitle n={item} /></span></h3>
              {newsBody(item) && <p style={{ lineHeight: 1.5, whiteSpace: 'pre-line' }}><NewsBody n={item} /></p>}
              <NewsDeals n={item} />
              <WarRaise item={item} />
              <AppealBox item={item} />
              <AiArticle item={item} />
              {item.link && <div><button onClick={() => open(item)}>{t('inbox.open')}</button></div>}
              {origLogic() ? <OrigNewsActions item={item} /> : cmSquadAnswerOpen(g, item) && <div><button className="primary" onClick={() => void squadRespond(item, nav)}>{t('cl.bid.respond')}</button></div>}
            </div>
          ) : <Empty text={t('inbox.select')} />}
        </Panel>
      </div>
    </div>
  );
}

/** 0x7798c0/0x77a140 → dialogen 0x779a50/0x77a270: antallet i listen inden for 0x775520..0x7754c0 → "Confirm Squad Selection" (No/Yes – Yes
 *  0x779df0/0x77a610); ellers "Squad Invalid" med størrelserne (OK) og derefter landsholdets trup (0x7615d0/0x7643d0) */
async function squadRespond(item: NewsItem, nav: (r: { name: 'international'; id: number }) => void): Promise<void> {
  const g = gs();
  const a = cmSquadAsk(g, item);
  if (!a) return;
  if (a.ok) {
    const yes = await askConfirm(t('cmint.ask.q', { squad: a.nation }), { head: t('cmint.ask.head'), ok: t('common.yes'), cancel: t('common.no') });
    if (yes) act({ t: 'cmSquadConfirm', news: item.id });
    return;
  }
  const one = a.count === 1;
  const text = a.min === a.max ? t(one ? 'cmint.ask.eq1' : 'cmint.ask.eq', { squad: a.nation, n: a.max, c: a.count })
    : t(one ? 'cmint.ask.rng1' : 'cmint.ask.rng', { squad: a.nation, min: a.min, max: a.max, c: a.count });
  await askNotice(text, { head: t('cmint.ask.invalid') });
  const n = g.manager.national?.nation;
  if (n !== undefined) nav({ name: 'international', id: n });
}

/** Budkrig: hæv dit bud én gang – blindt – før afsløringen */
function WarRaise({ item }: { item: NewsItem }) {
  const g = useGame()!;
  const [amount, setAmount] = useState(0);
  const [res, setRes] = useState('');
  let cur = 0, raised = false, wage = false, max = 0, send: ((v: number) => string) | null = null;
  if (item.key === 'war.started' || item.key === 'war.startedWage') {
    const o = g.offers.find((x) => x.id === Number(item.params.oid));
    if (!o || o.buyer !== g.userClub || o.status !== 'pending' || !(o.auction || o.war)) return null;
    wage = !!o.signing;
    cur = wage ? o.signing!.wage : o.fee;
    raised = !!o.raised;
    max = wage ? Math.round(cur * 1.6) : Math.min(g.clubs[g.userClub].transferBudget, Math.round(cur * 1.6));
    send = (v) => act<string>({ t: 'raiseBid', offer: o.id, amount: v });
  } else if (item.key === 'war.staffStarted') {
    const b = g.staffBids?.find((x) => x.staff === Number(item.params.sid) && x.club === g.userClub);
    if (!b || !b.war) return null;
    wage = true;
    cur = b.wage ?? 0;
    raised = !!b.raised;
    max = Math.round(cur * 1.6);
    send = (v) => act<string>({ t: 'raiseStaff', staff: b.staff, wage: v });
  } else return null;
  const step = wage ? 50 : 50_000;
  const v = Math.min(max, Math.max(amount || cur, cur));
  return (
    <div className="war-box">
      <div className="war-title">⚔️ {t('war.boxTitle')}</div>
      <div>{t(wage ? 'war.boxCurWage' : 'war.boxCur', { amount: money(cur) })}</div>
      {raised ? <div className="muted">{t('war.boxRaised')}</div> : max > cur ? (
        <>
          <label>{t('war.boxNew')}: <b className="accent">{money(v)}</b>{wage ? ` / ${t('common.week')}` : ''} (+{Math.round(((v - cur) / Math.max(1, cur)) * 100)}%)
            <input type="range" min={cur} max={max} step={step} value={v} onChange={(e) => setAmount(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <div className="row">
            <button className="primary" disabled={v <= cur || !send} onClick={() => setRes(send!(v))}>{t('war.boxRaise')}</button>
            <span className="muted">{t('war.boxOnce')}</span>
          </div>
        </>
      ) : <div className="muted">{t('war.boxNoRoom')}</div>}
      {res && res !== 'ok' && <div className="bad">{t(`war.err.${res}`) !== `war.err.${res}` ? t(`war.err.${res}`) : t(res)}</div>}
    </div>
  );
}

/** Hvilke og hvor mange nyheder man får – direkte fra indbakken */
function NewsSettings({ onClose }: { onClose: () => void }) {
  const g = useGame()!;
  const muted = new Set(g.options.mutedNews ?? []);
  const toggle = (c: NewsCategory) => {
    const on = !muted.has(c);
    g.options.mutedNews = on ? [...muted, c] : [...muted].filter((x) => x !== c);
    // også de beskeder, der allerede ligger i indbakken
    for (const n of g.news) if (n.cat === c) { n.muted = on || undefined; if (on) n.read = true; }
    notify();
  };
  return (
    <Modal title={t('inbox.settings')} onClose={onClose}>
      <div className="col news-settings">
        <label className="row">{t('opt.news')}
          <select value={g.options.newsScope ?? 'league'} onChange={(e) => { g.options.newsScope = e.target.value as 'nation'; notify(); }}>
            {(['league', 'nation', 'world'] as const).map((m) => <option key={m} value={m}>{t(`opt.news.${m}`)}</option>)}
          </select>
        </label>
        <label className="row">{t('opt.transferNews')}
          <select value={g.options.transferNews ?? 'big'} onChange={(e) => { g.options.transferNews = e.target.value as 'big'; notify(); }}>
            {(['own', 'big', 'all'] as const).map((m) => <option key={m} value={m}>{t(`opt.transferNews.${m}`)}</option>)}
          </select>
        </label>
        <div>
          <b>{t('inbox.categories')}</b>
          <div className="muted" style={{ fontSize: 12.5, margin: '2px 0 8px' }}>{t('inbox.mutedHint')}</div>
          <div className="news-cats">
            {MUTABLE.map((c) => (
              <label key={c} className={`choice ${muted.has(c) ? '' : 'on'}`}>
                <input type="checkbox" checked={!muted.has(c)} onChange={() => toggle(c)} />{t(`cat.${c}`)}
              </label>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}

/** CM 01/02 (kun den originale database): anke et rødt kort fra nyheden om karantænen */
function AppealBox({ item }: { item: NewsItem }) {
  const g = useGame()!;
  const [res, setRes] = useState('');
  // ægte tilstand med den originale database: originalens Appeal-knap i nyhedens bjælke (cmDiscipline.ts) – ikke denne
  if (item.key !== 'ban.red' || !isOriginal2001() || cmActive(g)) return null;
  const p = g.players[Number(item.params.pid)];
  if (!p || p.club !== g.userClub) return null;
  if (res) return <div className="insight">{t(`ban.appeal.${res}.short`)}</div>;
  if (p.appealed || p.banned <= 0) return null;
  return <div className="row" style={{ marginTop: 8 }}><button className="small" onClick={() => setRes(act<string>({ t: 'appealBan', pid: p.id }))}>{t('ban.appeal')}</button><span className="muted">{t('ban.appealHint')}</span></div>;
}

function DelayPanel({ text, onBack, onAnswer }: { text: string; onBack: () => void; onAnswer: (delay: boolean) => void }) {
  return <TransferConfirmPanel title={t('cm.staffNoRoom')} text={text} cancelLabel={t('common.cancel')} onBack={onBack} onAnswer={(a) => onAnswer(a === 'delay')} />;
}

/** CM 01/02 0x8f2ec0: "Confirm Transfer Offer" (Back · No · Delay · Yes) og "Delay Transfer Offer" (Back · Cancel · Delay) */
function TransferConfirmPanel({ title, text, cancelLabel, yes, backOnly, onBack, onAnswer }: { title: string; text: string; cancelLabel: string; yes?: boolean; backOnly?: boolean; onBack: () => void; onAnswer: (a: 'yes' | 'no' | 'delay') => void }) {
  useClassicDialog();
  return (
    <div className="cx-tstatus cx-confirm-offer">
      <div className="cx-subtitle">{title}</div>
      <div className="cx-ts-body"><p className="cx-ts-intro">{text}</p></div>
      <ClassicFoot cols={backOnly ? '1fr' : yes ? '2fr 1fr 1fr 1fr' : '2fr 1fr 1fr'}>
        <button className={backOnly ? 'primary' : ''} onClick={onBack}>{t('common.back')}</button>
        {!backOnly && <><button className="cx-cancel" onClick={() => onAnswer('no')}>{cancelLabel}</button>
        <button className={yes ? '' : 'primary'} onClick={() => onAnswer('delay')}>{t('cl.delay')}</button>
        {yes && <button className="primary cx-yes" onClick={() => onAnswer('yes')}>{t('common.yes')}</button>}</>}
      </ClassicFoot>
    </div>
  );
}
