// Originalens træning (CM 01/02 training_screens.cpp, cmTraining.ts) i det moderne udseende: ti skemapladser (Overview, No Training, General, Fitness …), en spiller
// står på ét skema ad gangen, Edit (fem områder × None/Light/Medium/Intensive), Coaches (træner × område) og Ok/Cancel – ændringerne gælder først ved Ok.
import { useState } from 'react';
import { act } from '../../game/actions';
import { useViewTraining } from '../viewTraining';
import { ageOn } from '../../game/dates';
import { squad } from '../../game/state';
import { CM_AREAS, CM_INTENSITIES, CM_SCHED_SLOTS, clubCoaches, newHumanSchedules, playerSlot } from '../../game/cmTraining';
import type { CmSchedule, CoachArea, Player } from '../../game/types';
import { money, t } from '../../i18n';
import { Modal, Panel, PlayerLink, Tabs, posStr } from '../components';
import { askConfirm, askNotice, askText } from '../confirm';
import { useGame, useNav, useRouteState } from '../core';
import { Head } from './common';
import { posGroup } from './Training';
import { ATTR_GROUPS, attrLabel, attrVal, groupAttrs, groupLabel, schedName, trainTone, tshFiles, tshWrite } from './TrainingCm';
import { originalTag } from './SquadClassic';

const copy = (x: CmSchedule[]) => x.map((s) => ({ ...s, lv: [...s.lv] }));

function EditSchedule({ s, onClose, onOk }: { s: CmSchedule; onClose: () => void; onOk: (s: CmSchedule) => void }) {
  const [lv, setLv] = useState([...s.lv]);
  const [nm, setNm] = useState(s.t === 7 ? '' : schedName(s));
  const ok = () => {
    const renamed = nm.trim() !== schedName(s);
    onOk({ ...s, lv, t: s.t === 7 || renamed ? 8 : s.t, n: s.t === 7 || renamed ? nm.trim().slice(0, 11) : s.n });
  };
  return (
    <Modal title={s.t === 7 ? t('cl.ts.t7') : schedName(s)} onClose={onClose}>
      <div className="col">
        <label className="row" style={{ gap: 8 }}><span style={{ minWidth: 110 }}>{t('cl.ts.name')}</span><input maxLength={11} value={nm} onChange={(e) => setNm(e.target.value)} /></label>
        {CM_AREAS.map((a, k) => (
          <div key={a} className="row" style={{ gap: 6, alignItems: 'center' }}>
            <span style={{ minWidth: 110 }}>{t(`cl.coach.${a}`)}</span>
            {CM_INTENSITIES.map((v) => <button key={v} className={`small ${lv[k] === v ? 'primary' : ''}`} onClick={() => setLv((x) => x.map((y, i) => (i === k ? v : y)))}>{t(`cl.ts.i${v}`)}</button>)}
          </div>
        ))}
        <div className="row" style={{ justifyContent: 'flex-end' }}><button onClick={onClose}>{t('common.cancel')}</button><button className="primary" onClick={ok}>{t('common.ok')}</button></div>
      </div>
    </Modal>
  );
}

function CoachesDialog({ ids, areas, onClose, onOk }: { ids: number[]; areas: Record<number, CoachArea[] | undefined>; onClose: () => void; onOk: (a: Record<number, CoachArea[] | undefined>) => void }) {
  const g = useGame()!;
  const [sel, setSel] = useState(() => Object.fromEntries(ids.map((id) => [id, areas[id] ?? [...CM_AREAS]])) as Record<number, CoachArea[]>);
  const toggle = (id: number, a: CoachArea) => setSel((x) => ({ ...x, [id]: x[id].includes(a) ? x[id].filter((y) => y !== a) : [...x[id], a] }));
  const staff = ids.map((id) => g.staff[id]).filter(Boolean);
  return (
    <Modal title={t('cl.tn.coaches')} onClose={onClose} wide>
      <div className="col">
        {staff.map((c) => (
          <div key={c.id} className="row" style={{ gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ minWidth: 170 }}>{c.first} {c.last}</span>
            {CM_AREAS.map((a) => <button key={a} className={`small ${sel[c.id].includes(a) ? 'primary' : ''}`} onClick={() => toggle(c.id, a)}>{t(`cl.coach.${a}`)}</button>)}
          </div>
        ))}
        {!staff.length && <div className="muted">{t('common.none')}</div>}
        <div className="row" style={{ justifyContent: 'flex-end' }}><button onClick={onClose}>{t('common.cancel')}</button>
          <button className="primary" onClick={() => onOk(Object.fromEntries(ids.map((id) => [id, sel[id]?.length === CM_AREAS.length ? undefined : sel[id]])))}>{t('common.ok')}</button></div>
      </div>
    </Modal>
  );
}

export function OrigTraining() {
  const g = useGame()!;
  const { back } = useNav();
  const cid = g.userClub;
  const players = squad(cid).filter((p) => !p.virtual);
  const coaches = clubCoaches(g, cid);
  const init = () => ({
    sched: copy(g.clubs[cid].cmSched ?? newHumanSchedules()),
    slot: Object.fromEntries(players.map((p) => [p.id, playerSlot(g, p)])) as Record<number, number>,
    areas: Object.fromEntries(coaches.map((c) => [c.id, c.coachAreas ? [...c.coachAreas] : undefined])) as Record<number, CoachArea[] | undefined>,
  });
  const [d, setD] = useState(init);
  const [changed, setChanged] = useState(false);
  const [tabS, setTab] = useRouteState('ctab', '0');
  const tab = Math.max(0, Math.min(CM_SCHED_SLOTS - 1, Number(tabS) || 0));
  const [pos, setPos] = useRouteState('cpos', '');
  const [view, setView] = useRouteState('cview', 'gen');
  const [dlg, setDlg] = useState<null | 'edit' | 'coaches' | 'load' | 'delete'>(null);
  const [, bump] = useState(0);
  const cur = d.sched[tab];
  const upd = (f: (x: typeof d) => typeof d) => { setD((x) => f(x)); setChanged(true); };
  const count = (k: number) => players.filter((p) => d.slot[p.id] === k).length;
  const label = (k: number) => { const s = d.sched[k]; return s.t < 0 || s.t === 7 ? schedName(s) : `${schedName(s)} (${count(k)})`; };
  const rows = players.filter((p) => (tab === 0 || d.slot[p.id] === tab) && (!pos || posGroup(p) === pos)).sort((a, b) => b.ca - a.ca);
  // træningsskærmen 0x8b5930 (0x8b79f1): træningen 0x8b1750 for hver spiller i den viste liste
  useViewTraining(rows.map((p) => p.id), 0x8b79f1);
  // Schedule ▾ (originalen skriver skemaerne som .tsh-filer; i browseren ligger de i localStorage): Load · Save · Save As · Delete
  const files = tshFiles();
  const names = Object.keys(files).sort((a, b) => a.localeCompare(b));
  const loadFile = (file: string) => {
    const f = files[file];
    if (!f) { void askNotice(t('cl.ts.notLoaded', { file }), { head: t('cl.ts.unableLoad') }); return; }
    upd((x) => {
      const sched = copy(x.sched);
      sched[tab] = { t: f.t >= 0 && f.t <= 8 ? f.t : 8, n: String(f.n ?? '').slice(0, 11), lv: [0, 1, 2, 3, 4].map((i) => ((CM_INTENSITIES as readonly number[]).includes(f.lv?.[i]) ? f.lv[i] : 0)), f: file };
      return { ...x, sched };
    });
  };
  const saveTo = (file: string) => {
    const all = tshFiles();
    all[file] = { t: cur.t, n: cur.n, lv: [...cur.lv] };
    if (!tshWrite(all)) { void askNotice(t('cl.ts.saveHead')); return; }
    upd((x) => { const sched = copy(x.sched); sched[tab] = { ...sched[tab], f: file }; return { ...x, sched }; });
    bump((n) => n + 1);
  };
  const saveAs = async () => {
    const v = await askText(t('cl.ts.enterFile'), cur.f ?? schedName(cur), { head: t('cl.ts.saveHead') });
    if (v) saveTo(v.replace(/\.tsh$/i, '').slice(0, 40));
  };
  const cancel = async () => {
    if (changed && !(await askConfirm(t('cl.ts.changes'), { title: t('cl.ts.changesHead') }))) return;
    setD(init()); setChanged(false); back();
  };
  const ok = () => {
    act({ t: 'cmTraining', sched: d.sched, assign: Object.entries(d.slot).map(([id, s]) => [Number(id), s]),
      coaches: coaches.map((c): [number, CoachArea[] | null] => { const a = d.areas[c.id]; return [c.id, a && a.length < CM_AREAS.length ? a : null]; }) });
    setChanged(false);
    back();
  };
  const attrs = view === 'gen' ? [] : groupAttrs(view);
  const slots = d.sched.map((s, k) => ({ k, s })).filter(({ k, s }) => k > 0 && s.t !== 7);
  return (
    <div>
      <Head title={t('nav.training')}>
        {tab === 0 ? <button onClick={() => setDlg('coaches')}>{t('cl.tn.coaches')}</button> : <button disabled={cur.t === 0} onClick={() => setDlg('edit')}>{t('cl.ts.edit')}</button>}
        {tab > 0 && (
          <>
            <button onClick={() => setDlg('load')} disabled={!names.length}>{t('cl.ts.load')}</button>
            <button disabled={!cur.f} onClick={() => cur.f && saveTo(cur.f)}>{t('cl.ts.save')}</button>
            <button disabled={cur.t === 7} onClick={() => void saveAs()}>{t('cl.ts.saveAs')}</button>
            <button disabled={!names.length} onClick={() => setDlg('delete')}>{t('cl.ts.delete')}</button>
          </>
        )}
        <select value={view} onChange={(e) => setView(e.target.value)} aria-label={t('cl.ts.view')}>
          <option value="gen">{t('cl.ts.vGeneral')}</option>
          {ATTR_GROUPS.map((k) => <option key={k} value={k}>{t('cl.ts.vAttr')}: {groupLabel(k)}</option>)}
        </select>
        <select value={pos} onChange={(e) => setPos(e.target.value)} aria-label={t('cl.ts.filter')}>
          {([['', 'fAll'], ['gk', 'fGk'], ['def', 'fDef'], ['mid', 'fMid'], ['att', 'fAtt']] as const).map(([k, l]) => <option key={k} value={k}>{t(`cl.ts.${l}`)}</option>)}
        </select>
      </Head>
      <Tabs tabs={Array.from({ length: CM_SCHED_SLOTS }, (_, k) => [String(k), label(k)] as [string, string])} value={String(tab)} onChange={(k) => setTab(k)} />
      <Panel className="flush">
        <table className="grid">
          <thead><tr><th>{t('cl.tn.inf')}</th><th>{t('cl.ts.name')}</th>
            {view === 'gen' ? <><th>{t('cl.ts.position')}</th><th className="num">{t('col.age')}</th><th className="num">{t('col.cond')}</th></>
              : attrs.map((k) => <th key={k} className="num" title={attrLabel(k)}>{attrLabel(k).slice(0, 3)}</th>)}
            <th className="num">{t('col.value')}</th><th>{t('nav.training')}</th></tr></thead>
          <tbody>
            {rows.map((p: Player) => {
              const o = originalTag(p);
              const tone = view === 'gen' ? null : trainTone(g, p);
              return (
                <tr key={p.id}>
                  <td>{o && <span className="tag" title={o.title}>{t(`cl.tag.${o.k}`)}</span>}</td>
                  <td><PlayerLink p={p} /></td>
                  {tone ? attrs.map((k) => <td key={k} className={`num ${tone(k) === 'up' ? 'good' : tone(k) === 'dn' ? 'bad' : 'tn-eq'}`}>{attrVal(p, k)}</td>)
                    : <><td>{posStr(p)}</td><td className="num">{ageOn(p.dob, g.date)}</td><td className="num">{p.injury ? t('tag.inj') : `${Math.round(p.condition)}%`}</td></>}
                  <td className="num">{money(p.value)}</td>
                  <td><select value={d.slot[p.id] ?? 1} onChange={(e) => upd((x) => ({ ...x, slot: { ...x.slot, [p.id]: Number(e.target.value) } }))}>
                    {slots.map(({ k, s }) => <option key={k} value={k}>{schedName(s)}</option>)}
                  </select></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Panel>
      <div className="row" style={{ justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
        <button onClick={() => void cancel()}>{t('common.cancel')}</button>
        <button className="primary" onClick={ok}>{t('common.ok')}</button>
      </div>
      {dlg === 'edit' && <EditSchedule s={cur} onClose={() => setDlg(null)}
        onOk={(s) => { upd((x) => { const sched = copy(x.sched); sched[tab] = s; return { ...x, sched }; }); setDlg(null); }} />}
      {(dlg === 'load' || dlg === 'delete') && (
        <Modal title={t(dlg === 'load' ? 'cl.ts.loadHead' : 'cl.ts.deleteHead')} onClose={() => setDlg(null)}>
          <div className="col">
            {names.map((n, i) => (
              <button key={n} className="small" style={{ textAlign: 'left' }} onClick={async () => {
                const mode = dlg; setDlg(null);
                if (mode === 'load') { loadFile(n); return; }
                if (!(await askConfirm(t('cl.ts.deleteQ', { file: n }), { title: t('cl.ts.deleteHead'), danger: true }))) return;
                const all = tshFiles(); delete all[n]; tshWrite(all); bump((x) => x + 1);
              }}>{i + 1}. {n}</button>
            ))}
            {!names.length && <div className="muted">{t('common.none')}</div>}
          </div>
        </Modal>
      )}
      {dlg === 'coaches' && <CoachesDialog ids={coaches.map((c) => c.id)} areas={d.areas} onClose={() => setDlg(null)} onOk={(areas) => { upd((x) => ({ ...x, areas })); setDlg(null); }} />}
    </div>
  );
}
