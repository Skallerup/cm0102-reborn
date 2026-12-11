// Klassisk: originalens "<klub> European Squad" (målt 9/11-2026). Spillerne i to kolonner; klik det blå felt for at tilmelde ("In")
// eller fjerne en spiller, højst 25 (som Squad Numbers: det valgte felt viser spillerens trøjenummer). Nederst "25 Players Selected". Auto = de 25 bedste (3 målmænd + 22), Clear, Back, Submit.
import { ClassicFoot } from '../classic';
import { useState } from 'react';
import { act } from '../../game/actions';
import { useViewTraining } from '../viewTraining';
import { EURO_MAX, autoEuroSquad, euroClickable, euroRegistered, euroReqNow, euroScreenList, euroSubmitCheck, euroToggle } from '../../game/euroSquad';
import { cmEuroRegAuto } from '../../game/cmEuroReg';
import { cmLogic } from '../../game/cmPlayerData';
import { POSITIONS, type Player } from '../../game/types';
import { squad } from '../../game/state';
import { t } from '../../i18n';
import { PlayerLink, posStr } from '../components';
import { askConfirm, askNotice } from '../confirm';
import { useGame } from '../core';

const POS_ORDER = (p: Player) => {
  const order = ['GK', 'SW', 'D', 'WB', 'DM', 'M', 'AM', 'ST'];
  const best = Math.max(...p.pos);
  return Math.min(...POSITIONS.map((k, i) => (p.pos[i] >= Math.min(15, best) ? order.indexOf(k) : 99)));
};

export function ClassicEuroSquad({ onClose }: { onClose: () => void }) {
  const g = useGame()!;
  return cmLogic(g) ? <CmEuroSquad onClose={onClose} /> : <OldEuroSquad onClose={onClose} />;
}

/** Originalens logik: 0x475520 (tilstand 2) + 0x47a9e0 på staff +0x6d (Player.cmEuroReg – samme som motorens tilmelding, cmEuroReg.ts).
 *  Skærmen ændrer +0x6d i hukommelsen (1 "In"/4 "Out"); Back og Clear sætter 1 → 0 og 4 → 2, Submit (Ja) 1 → 2 og 4 → 0 – hos os holdes de
 *  ventende værdier i skærmens tilstand, til Submit sender dem (euroSquadCm). */
function CmEuroSquad({ onClose }: { onClose: () => void }) {
  const g = useGame()!;
  const req = euroReqNow(g.userClub);
  const stage = req?.stage ?? 2, max = req?.max ?? EURO_MAX, cnt = req?.cnt ?? 0;
  const players = euroScreenList(g, g.userClub).sort((a, b) => POS_ORDER(a) - POS_ORDER(b) || b.ca - a.ca);
  const [vals, setVals] = useState<Map<number, number>>(() => new Map(players.map((p) => [p.id, p.cmEuroReg ?? 0])));
  useViewTraining(players.map((p) => p.id), 0x478d87);
  const v = (id: number) => vals.get(id) ?? 0;
  let adds = 0, outs = 0;
  for (const p of players) { if (v(p.id) === 1) adds++; else if (v(p.id) === 4) outs++; }
  const n = cnt + adds - outs; // 0x477871: slot 13 + slot 14 − slot 15
  const toggle = (id: number) => setVals(new Map(vals).set(id, euroToggle(v(id))));
  const clear = () => setVals(new Map([...vals].map(([id, x]) => [id, x === 1 ? 0 : x === 4 ? 2 : x]))); // 0x47b2d4
  const submit = async () => {
    const err = euroSubmitCheck(n, players.length, stage, cnt);
    if (err) { await askNotice(t(`eur.${err}`), { head: t('eur.incomplete') }); return; }
    if (!(await askConfirm(t('eur.confirm'), { head: t('eur.confirmHead') }))) return;
    act({ t: 'euroSquadCm', adds: players.filter((p) => v(p.id) === 1).map((p) => p.id), removes: players.filter((p) => v(p.id) === 4).map((p) => p.id) });
    onClose();
  };
  return (
    <div className="cx-sqn cx-eur">
      <div className="cx-subtitle">{t('sqn.please')}</div>
      <div className="cx-sqn-bar">
        <span className="cx-grow" />
        <button className="cx-grey" onClick={() => setVals(cmEuroRegAuto(g, g.userClub, stage, vals))}>{t('sqn.auto')}</button>
        <button className="cx-grey" onClick={clear}>{t('sqn.clear')}</button>
      </div>
      <div className="cx-sqn-list">
        {players.map((p) => {
          const x = v(p.id), on = euroClickable(x, n, max, stage, outs);
          const label = x === 1 || x === 2 ? t('eur.in') : x === 4 ? t('eur.out') : x === 8 || x === 0x10 ? t('eur.ine') : '';
          return (
            <div key={p.id} className="cx-sqn-row">
              <span className={`cx-sqn-box eur${x}${on ? '' : ' off'}`} data-pid={p.id} role="button" tabIndex={0} onClick={on ? () => toggle(p.id) : undefined}>{label}</span>
              <span className="cx-sqn-tag">{p.injury ? <i className="inj">{t('cl.tag.Inj')}</i> : null}</span>
              <PlayerLink p={p} />
              <span className="cx-sqn-pos">{posStr(p)}</span>
            </div>
          );
        })}
      </div>
      <div className="cx-eur-count">{n === 0 ? t('eur.sel0') : n === 1 ? t('eur.sel1') : t('eur.selN', { n })}</div>
      <ClassicFoot cols="3fr 1fr">
        <button onClick={onClose}>{t('common.back')}</button>
        <button className="primary" onClick={() => void submit()}>{t('sqn.submit')}</button>
      </ClassicFoot>
    </div>
  );
}

function OldEuroSquad({ onClose }: { onClose: () => void }) {
  const g = useGame()!;
  const players = squad(g.userClub) /* CM 01/02: hele truppen, også reserveholdet */.sort((a, b) => POS_ORDER(a) - POS_ORDER(b) || b.ca - a.ca);
  const [sel, setSel] = useState<Set<number>>(() => euroRegistered(g.userClub) ?? new Set());
  // 0x475520 i European Squad-tilstand (0x478d87): træningen 0x8b1750 for hver spiller i listen
  useViewTraining(players.map((p) => p.id), 0x478d87);
  const toggle = (id: number) => {
    const next = new Set(sel);
    if (next.has(id)) next.delete(id);
    else if (next.size >= EURO_MAX) { void askNotice(t('eur.max', { n: EURO_MAX })); return; }
    else next.add(id);
    setSel(next);
  };
  const submit = async () => {
    if (!(await askConfirm(t('eur.confirm'), { head: t('eur.confirmHead') }))) return;
    act({ t: 'euroSquad', ids: [...sel] });
    onClose();
  };
  const n = sel.size;
  return (
    <div className="cx-sqn cx-eur">
      <div className="cx-subtitle">{t('sqn.please')}</div>
      <div className="cx-sqn-bar">
        <span className="cx-grow" />
        <button className="cx-grey" onClick={() => setSel(new Set(autoEuroSquad(g.userClub)))}>{t('sqn.auto')}</button>
        <button className="cx-grey" onClick={() => setSel(new Set())}>{t('sqn.clear')}</button>
      </div>
      <div className="cx-sqn-list">
        {players.map((p) => (
          <div key={p.id} className="cx-sqn-row">
            <span className="cx-sqn-box" data-pid={p.id} role="button" tabIndex={0} onClick={() => toggle(p.id)}>{sel.has(p.id) ? (p.number ?? t('eur.in')) : ''}</span>
            <span className="cx-sqn-tag">{p.injury ? <i className="inj">{t('cl.tag.Inj')}</i> : null}</span>
            <PlayerLink p={p} />
            <span className="cx-sqn-pos">{posStr(p)}</span>
          </div>
        ))}
      </div>
      <div className="cx-eur-count">{n === 0 ? t('eur.sel0') : n === 1 ? t('eur.sel1') : t('eur.selN', { n })}</div>
      <ClassicFoot cols="3fr 1fr">
        <button onClick={onClose}>{t('common.back')}</button>
        <button className="primary" onClick={() => void submit()}>{t('sqn.submit')}</button>
      </ClassicFoot>
    </div>
  );
}
