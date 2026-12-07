// Stabsprofilen som i CM 01/02 (klassisk udseende, en CM-database i ægte tilstand med stabens modul – cmStaffOn): fanerne Profile · Injuries & Bans (grå) ·
// Contract · Transfer · History, fødselslinjen "Born 12.3.67 (Age 34). Finnish (7 caps/1 goal).", egenskaberne i to kolonner med
// Coaching Style, Preferred Formation/Style/Other, jobbet i bunden – og Action ▾ Approach To Sign · Set Nickname · — · Create Manager Note.
// Approach To Sign → Set Role At Club (job efter 0x4cb990) → Offer Contract (ClassicStaffNegotiation). Reglerne: game/cmStaff.ts.
import { useState, type ReactNode } from 'react';
import { act } from '../../game/actions';
import { ageOn } from '../../game/dates';
import { nationLanguage } from '../../game/languages';
import { fireStaff } from '../../game/staff';
import { cmCapsLine, cmDualNation, cmCoachingStyle, cmExpectedRole, cmJobKey, cmStaffClub, cmOtherStyles, cmPrefFormation, cmPrefStyle, cmRolesFor, cmStaffAttrList, cmStaffInterested, cmStaffOfferWithdrawable, cmStaffOpenOffers } from '../../game/cmStaff';
import type { GameState, Player, Staff, StaffRole } from '../../game/types';
import { useViewTraining } from '../viewTraining';
import { dateFmt, getLang, moneyWage, natName, t } from '../../i18n';
import { CxDrop, classicDate, titleColors, useClassicDialog, type DropItem } from '../classic';
import { DEMONYM } from '../demonyms';
import { askConfirm } from '../confirm';
import { ClubLink, Tabs } from '../components';
import { useGame, useNav, useRouteState } from '../core';
import { Head, possessiveName } from './common';
import { ActionMenu, ModeBtn, ProfileTab as PlayerProfileTab, type PMode } from './PlayerClassic';
import { hasScoutReport } from './ScoutReport';
import { npStaffMap } from '../../game/cmRetire';
import { ClassicStaffNegotiation } from './NegotiationClassic';

type Tab = 'profile' | 'injuries' | 'contract' | 'transfer' | 'history';
const ROWS = 12;

export const staffName = (s: Staff) => (s.nick || `${s.first} ${s.last}`).trim();

/** "Born 12.3.67 (Age 34). Finnish (7 caps/1 goal)." (0x874e6a) */
function BornLine({ s, lead }: { s: Staff; lead?: ReactNode }) {
  const g = useGame()!;
  const adj = (i: number) => { const nat = g.nations[i]?.name ?? ''; return getLang() === 'en' ? DEMONYM[nat] ?? nat : natName(nat) ?? nat; };
  const caps = s.cmHid?.[8] ?? 0;
  // anden nationalitet (cmDualNation 0x874d10): "Brazilian/Italian" (0x9b7630 "/", første bogstav stort)
  const n2 = cmDualNation(s, g.nations);
  const nation = n2 !== null ? `${adj(s.nation)}/${adj(n2)}`.replace(/^./, (ch) => ch.toUpperCase()) : adj(s.nation);
  const c = cmCapsLine(caps, undefined);
  return <div className="cx-pl-born">{lead}{t('cm.born', { date: classicDate(s.dob)[1], age: ageOn(s.dob, g.date), nation, caps: c ? ` ${t(c.key, { caps: c.caps, goals: c.goals })}` : '' })}</div>;
}

/** Non-Playing-visningen: stabsegenskaberne og jobbet nederst – også på spillerens profil (Non-Playing i ▸-menuen) */
export function StaffProfileBody({ s }: { s: Staff }) {
  return <><ProfileTab s={s} /><div className="cx-st-job">{t(cmJobKey(s))}</div></>;
}

/** en liniet tabel med etiket/værdi i to kolonner (Profile) eller én (de øvrige faner), fyldt op til 12 linjer */
function Ruled({ rows, cols = 1 }: { rows: [ReactNode, ReactNode, string?][]; cols?: 1 | 2 }) {
  const per = cols === 2 ? Math.ceil(rows.length / 2) : rows.length;
  const lines = Math.max(ROWS, per);
  const cell = (r: [ReactNode, ReactNode, string?] | undefined, k: string) => [<span key={`l${k}`}>{r?.[0]}</span>, <span key={`v${k}`} className={r?.[2] ?? ''}>{r?.[1]}</span>];
  return (
    <div className={`cx-kv cx-ruled ${cols === 2 ? 'cx-st-two' : ''}`}>
      {Array.from({ length: lines }, (_, i) => cols === 2 ? [...cell(rows[i < per ? i : -1], `a${i}`), ...cell(i < per ? rows[per + i] : undefined, `b${i}`)] : cell(rows[i], `a${i}`))}
    </div>
  );
}

function ProfileTab({ s }: { s: Staff }) {
  const top: [ReactNode, ReactNode, string?][] = [
    ...cmStaffAttrList(s).map(({ k, v }): [ReactNode, ReactNode, string?] => [t(`cm.sa.${k}`), v, 'c-center']),
    [t('cm.sa.coachingStyle'), t(`cm.cstyle.${cmCoachingStyle(s)}`), 'c-center c-orange'],
  ];
  const other = cmOtherStyles(s);
  const rest: [ReactNode, ReactNode][] = [
    [t('cm.prefFormation'), cmPrefFormation(s) ?? '-'],
    [t('cm.prefStyle'), t(`cm.style.${cmPrefStyle(s)}`)],
    ...(other.length ? other.map((k, i): [ReactNode, ReactNode] => [i === 0 ? t('cm.otherStyle') : '', t(`cm.other.${k}`)]) : [[t('cm.otherStyle'), '-'] as [ReactNode, ReactNode]]),
  ];
  const per = Math.ceil(top.length / 2);
  return (
    <>
      <div className="cx-kv cx-ruled cx-st-two">
        {Array.from({ length: per }, (_, i) => [top[i], top[per + i]].flatMap((r, j) => [<span key={`l${i}${j}`}>{r?.[0]}</span>, <span key={`v${i}${j}`} className={r?.[2] ?? ''}>{r?.[1]}</span>]))}
      </div>
      <div className="cx-kv cx-ruled cx-st-rest">
        {[...rest, ...Array.from({ length: Math.max(0, ROWS - per - rest.length) }, (): [ReactNode, ReactNode] => ['', ''])].flatMap(([l, v], i) => [<span key={`l${i}`}>{l}</span>, <span key={`v${i}`}>{v}</span>])}
      </div>
    </>
  );
}

function ContractTab({ s }: { s: Staff }) {
  const on = s.club > 0;
  return <Ruled rows={[
    [t('cm.ct.type'), on ? t('cm.ct.fullTime') : t('cm.ct.na')],
    [t('cm.ct.wages'), on ? `${moneyWage(s.wage)} ${t('cl.sf.pw')}` : '-'], // 0x87cd90 → 0x85e750 fuldt
    [t('cm.ct.expires'), on && s.expires ? dateFmt(s.expires) : '-'],
    [t('cm.ct.bonuses'), t('cm.ct.none')],
    [t('cm.ct.clauses'), t('cm.ct.none')],
    [t('cm.ct.notes'), s.notes || '-'],
  ]} />;
}

function TransferTab({ s }: { s: Staff }) {
  const g = useGame()!;
  const lang = (code: string | undefined) => { if (!code) return ''; try { const n = new Intl.DisplayNames([t('cl.locale')], { type: 'language' }).of(code) ?? code; return n.charAt(0).toUpperCase() + n.slice(1); } catch { return code; } };
  // *estimeret*: modersmålet og klubbens lands sprog (originalens sprogliste pr. person er ikke i world-filerne)
  const fluent = [...new Set([nationLanguage(g, s.nation), s.club ? nationLanguage(g, g.clubs[s.club]?.nation ?? s.nation) : undefined].filter(Boolean))].map((c) => lang(c as string));
  // 0x87e599–0x87ec43: én linje pr. åbent bud – "{Club} - free transfer" (0xa8abb4), ellers "None" (0xa8ad44); se cmStaffOpenOffers
  const offers = cmStaffOpenOffers(g, s);
  const interested = cmStaffInterested(g, s).map((c) => g.clubs[c]?.short || g.clubs[c]?.name || '');
  const and = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} ${t('common.and')} ${xs[xs.length - 1]}` : xs[0] ?? '');
  return <Ruled rows={[
    [t('cl.pl.availability'), t('cm.tr.unknown')],
    [t('cl.pl.languages'), fluent.length ? and(fluent) : '-'],
    [t('cm.tr.basicLang'), '-'],
    ...(offers.length ? offers.map((c, i): [ReactNode, ReactNode] => [i ? '' : t('cl.pl.offers'), <><ClubLink id={c} />{t('cl.st.offerFree')}</>]) : [[t('cl.pl.offers'), t('cm.ct.none')] as [ReactNode, ReactNode]]),
    [t('cl.pl.interested'), interested.length ? interested.join(', ') : t('cm.ct.none')],
    [t('cl.pl.future'), '-'],
  ]} />;
}

function HistoryTab() {
  const [filter, setFilter] = useRouteState<'all' | 'comps' | 'awards'>('sthf', 'all');
  return (
    <>
      <div className="cx-tools cx-tools-inline">
        <CxDrop className="cx-green" label={t('cl.sq.view')} items={[{ key: 'ach', label: t('cl.pl.hv.achievements'), checked: true, onClick: () => {} }]} />
        <CxDrop className="cx-green" label={t('cm.hist.filter')} items={(['all', 'comps', 'awards'] as const).map((k) => ({ key: k, label: t(`cm.hist.${k}`), checked: filter === k, onClick: () => setFilter(k) }))} />
      </div>
      <div className="cx-subtitle small">{t('cl.pl.hv.achievements')}</div>
      <Ruled rows={[]} />
    </>
  );
}

/** Set Role At Club (0x4dd0f0): "Job Description" og de job, personen kan få (0x4cb990) – Back / Set */
export function SetRolePanel({ s, onBack, onSet }: { s: Staff; onBack: () => void; onSet: (r: StaffRole) => void }) {
  useClassicDialog();
  const g = useGame()!;
  const roles = cmRolesFor(s, g.date);
  // 0x4dd0f0: forvalget = 0x4d44e0 (personens nuværende job, fx Physio for en fysioterapeut)
  const [sel, setSel] = useState<StaffRole | undefined>(() => cmExpectedRole(s, g.date) ?? undefined);
  const col = titleColors(s.club || undefined, s.nation);
  return (
    <div className="cx-dlg">
      <div className="cx-title" style={{ background: col.bg, color: col.fg }}><h2>{staffName(s)}</h2></div>
      <div className="cx-subtitle">{t('cl.role.title')}</div>
      <div className="cx-dlg-body">
        <p className="cx-ts-intro">{t('cl.role.job')}</p>
        {roles.map((r) => <button key={r} className={`cx-opt cx-st-role ${sel === r ? 'sel' : 'on'}`} onClick={() => setSel(r)}>{t(`cm.role.${r}`)}</button>)}
      </div>
      <div className="cx-ts-buttons cx-dlg-foot"><button onClick={onBack}>{t('common.back')}</button>
        <button className="primary" disabled={!sel} onClick={() => sel && onSet(sel)}>{t('cl.ts.set')}</button></div>
    </div>
  );
}

/** Set Nickname / Create Manager Note (som spillernes) */
function TextPanel({ title, value, area, onSave, onRemove, onClose }: { title: string; value: string; area?: boolean; onSave: (v: string) => void; onRemove?: () => void; onClose: () => void }) {
  useClassicDialog();
  const [v, setV] = useState(value);
  return (
    <div className="cx-tstatus">
      <div className="cx-subtitle">{title}</div>
      <div className="cx-ts-body center">{area
        ? <textarea className="cx-nick cx-note" autoFocus value={v} maxLength={500} onChange={(e) => setV(e.target.value)} />
        : <input className="cx-nick" autoFocus value={v} maxLength={30} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && v.trim()) onSave(v); }} />}</div>
      <div className="cx-ts-buttons cx-dlg-foot">
        <button onClick={onClose}>{t('common.cancel')}</button>
        {onRemove && <button disabled={!value} onClick={onRemove}>{t('cl.pl.nickRemove')}</button>}
        <button className="primary" disabled={!area && !v.trim()} onClick={() => onSave(v)}>{t('common.ok')}</button>
      </div>
    </div>
  );
}

/** personens spillerpost (+0x61), når han også er spiller */
function staffPlayer(g: GameState, s: Staff): Player | undefined {
  return s.cmId !== undefined && !s.exPlayer && g.players[s.cmId]?.last === s.last && npStaffMap(g).get(s.cmId) === s ? g.players[s.cmId] : undefined;
}

export function ClassicStaffProfile({ id }: { id: number }) {
  const g = useGame()!;
  const { nav } = useNav();
  const s = g.staff[id];
  const [tab, setTab] = useRouteState<Tab>('sttab', 'profile');
  // Negotiate i indbakken åbner kontrakttilbuddet direkte (route-state stoffer = jobbet)
  const [offerRole, setOfferRole] = useRouteState<StaffRole | ''>('stoffer', '');
  const [panel, setPanel] = useState<'role' | 'nick' | 'note' | null>(null);
  const [smode, setSmode] = useRouteState<PMode>('smode', 'np');   // standard Non-Playing (stabens egen skærm)
  // 0x87a510 (0x87a720): Playing-tilstanden for en person med spillerpost (+0x61) opdaterer hans træning 0x8b1750(staff, 0)
  const plrId = s && tab === 'profile' && smode === 'pl' ? staffPlayer(g, s)?.id : undefined;
  useViewTraining(plrId !== undefined ? [plrId] : [], 0x87a720);
  if (!s) return <div><Head menu={false} title={t('player.gone')} /></div>;
  const mine = !!g.userClub && s.club === g.userClub;
  const name = staffName(s);
  const club = cmStaffClub(g, s);
  // personen har også en spillerpost (+0x61): ▸-menuen Non-Playing/Playing
  const plr = staffPlayer(g, s);
  const title = `${name}${club ? ` (${club.name})` : ''}`;
  // CM 01/02: efter "Offer contract to X ?" Yes er man tilbage på profilen uden besked – svaret kommer som nyhed (før "Your contract offer has been sent …")
  if (offerRole) return <div><ClassicStaffNegotiation staffId={s.id} role={offerRole} onClose={() => setOfferRole('')} /></div>;
  if (panel === 'role') return <div><SetRolePanel s={s} onBack={() => setPanel(null)} onSet={(r) => { setPanel(null); setOfferRole(r); }} /></div>;
  if (panel === 'nick') return <div><Head menu={false} title={title} /><TextPanel title={t('cl.pl.nickTitle')} value={s.nick ?? ''} onClose={() => setPanel(null)}
    onSave={(v) => { act({ t: 'staffNote', id: s.id, nick: v }); setPanel(null); }} onRemove={() => { act({ t: 'staffNote', id: s.id, nick: null }); setPanel(null); }} /></div>;
  if (panel === 'note') return <div><Head menu={false} title={title} /><TextPanel area title={t('cl.pl.note')} value={s.notes ?? ''} onClose={() => setPanel(null)}
    onSave={(v) => { act({ t: 'staffNote', id: s.id, notes: v }); setPanel(null); }} /></div>;
  // Action (CM 01/02, ejerens billede 52): Approach To Sign · Set Nickname · — · Create Manager Note
  const items: DropItem[] = [];
  // tilbuddet er afgivet (svaret kommer som nyhed): ingen Approach To Sign / Offer New Contract igen (ejerens fund 29/11)
  const offered = (g.cmStaffOffers ?? []).some((o) => o.staff === s.id && o.club === g.userClub);
  if (!mine && g.userClub && !offered) items.push({ key: 'approach', label: t('cm.st.approach'), disabled: !cmRolesFor(s, g.date).length, onClick: () => setPanel('role') });
  // egen stab (0x870650): Offer New Contract (kommando 6 → Set Role At Club 0x4dd0f0 → Offer Contract) og Terminate Contract (kommando 0x1f →
  // 0x4e53e0: "Terminate X's contract ?" No/Yes) – før stod kun "Fire"
  if (mine) items.push(...(offered ? [] : [{ key: 'renew', label: t('cl.pl.offerNew'), disabled: !cmRolesFor(s, g.date).length, onClick: () => setPanel('role') }]),
    { key: 'fire', label: t('cm.st.terminate'), danger: true, onClick: async () => {
      const full = `${s.first} ${s.last}`.trim();
      if (!(await askConfirm(t('cm.st.terminateQ', { nameS: possessiveName(full) }), { head: t('cm.st.terminate'), ok: t('common.yes'), cancel: t('common.no') }))) return;
      fireStaff(s.id); nav({ name: 'club', id: g.userClub, state: { cview: 'info' } }); // CM 01/02: tilbage til klubbens General Info (Non-Playing Staff)
    } });
  // Withdraw Transfer Bid (som spillernes, PlayerClassic.tsx): indtil Yes på Confirm Transfer Offer (derefter gennemføres handlen ved næste dagsskift)
  if (!mine && cmStaffOfferWithdrawable(g, s.id)) items.unshift({ key: 'withdraw', label: t('cl.pl.withdrawBid'), onClick: async () => { const nm = name; if (await askConfirm(t('cl.pl.withdrawBody', { player: nm }), { head: t('cl.pl.withdrawQ', { player: nm }) })) act({ t: 'cmStaffWithdraw', id: s.id }); } });
  items.push({ key: 'nick', label: t('cl.pl.setNick'), onClick: () => setPanel('nick') }, { key: 'sep', sep: true });
  if (g.userClub) items.push({ key: 'note', label: t('cl.pl.note'), onClick: () => setPanel('note') });
  const tabs: [Tab, string][] = [['profile', t('cl.pl.profile')], ['injuries', t('cl.pl.injuries')], ['contract', t('cl.pl.contract')], ['transfer', t('cl.pl.transfer')], ['history', t('cl.pl.history')]];
  return (
    <div className="cx-staffp">
      <Head title={title} action={<ActionMenu items={items} clubId={s.club || undefined} nation={s.nation} />} />
      {/* Injuries & Bans er grå for stab uden spillerpost (som i originalen) */}
      <Tabs tabs={tabs} value={tab} onChange={(v) => setTab(v as Tab)} disabled={['injuries']} />
      <div className="cx-pl">
        {tab !== 'history' && !(plr && tab === 'profile' && smode !== 'np') && <BornLine s={s} lead={plr && tab === 'profile' ? <ModeBtn mode={smode} setMode={setSmode} sr={hasScoutReport(g, plr)} /> : undefined} />}
        {tab === 'profile' && (plr && smode !== 'np' ? <PlayerProfileTab p={plr} mode={smode} setMode={setSmode} /> : <ProfileTab s={s} />)}
        {tab === 'contract' && <ContractTab s={s} />}
        {tab === 'transfer' && <TransferTab s={s} />}
        {tab === 'history' && <HistoryTab />}
        {!(plr && tab === 'profile' && smode !== 'np') && <div className="cx-st-job">{t(cmJobKey(s))}</div>}
      </div>
    </div>
  );
}
