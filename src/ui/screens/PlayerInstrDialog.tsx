import { useState } from 'react';
import { useGame } from '../core';
import { t } from '../../i18n';
import type { Tactic } from '../../game/types';
import { PI_ROWS, piIsSet, piSet, slotCmInstr, type CmInstr } from '../../game/engine/grid/tacticTable';
import { useClassicDialog } from '../classic';

/** rækkernes tekster (engelsk = exe-strengene " Passing" … " Marking" ved 0xa8be78–0xa8bf4c) */
const ROW_LABEL: Record<string, string> = {
  passing: 'cl.mt.ti.passing', tackling: 'cl.mt.ti.tackling', pressing: 'cl.mt.ti.pressing', passTo: 'cl.tac.vm.passTo', spA: 'cl.tac.vm.spA', spD: 'cl.tac.vm.spD',
  free: 'cl.tac.vm.free', runs: 'cl.tac.vm.runs', runBall: 'cl.tac.vm.runBall', holdUp: 'cl.tac.vm.holdUp', long: 'attr.longShots', through: 'cl.tac.vm.through',
  cross: 'cl.tac.vm.cross', marking: 'attr.marking',
};
/** valgenes tekster ("Team<%s - COMMENT - passing instruction>" osv. i 0x8a5330) */
export const PI_OPT_LABEL: Record<string, string> = {
  team: 'cl.pi.o.team', mixed: 'cl.mt.ti.p1', short: 'cl.mt.ti.p0', direct: 'cl.pi.o.direct', long: 'cl.mt.ti.p2', normal: 'cl.mt.ti.t1', easy: 'cl.mt.ti.t0',
  hard: 'cl.mt.ti.t2', no: 'common.no', yes: 'common.yes', rlc: 'cl.pi.o.rlc', left: 'cl.pi.o.left', centre: 'cl.pi.o.centre', right: 'cl.pi.o.right',
  back: 'cl.pi.o.back', forward: 'cl.pi.o.forward', zonal: 'cl.pi.o.zonal', none: 'common.none', man: 'cl.pi.o.man',
};
/** valget i en række (taktikskærmens View-kolonne): teksten til den bit, der er sat */
export function piRowLabel(v: CmInstr, k: string): string {
  const row = PI_ROWS.find((r) => r.k === k);
  const o = row?.opts.find(([, bit]) => piIsSet(v, row, bit));
  return o ? t(PI_OPT_LABEL[o[0]]) : '';
}

/** CM 01/02's spillerinstruktioner (0x8a5330): højreklik på en af de 11 i listen på taktikskærmen. Titlen "<nr> <navn>" med ▸-knappen
 *  (de andre af de 11 – skift spiller uden at lukke), rækkerne med det valgte i en gul ramme, Cancel/Ok. Dialogen arbejder på en kopi
 *  (0x8a5010) – ændringerne for alle de viste spillere gælder først ved Ok. */
export function PlayerInstrDialog({ tac, slot: slot0, editable = true, onClose, onOk }: {
  tac: Tactic; slot: number; editable?: boolean; onClose: () => void; onOk: (cm: Map<number, CmInstr>) => void;
}) {
  const g = useGame()!;
  const [slot, setSlot] = useState(slot0);
  const [vals, setVals] = useState<Map<number, CmInstr>>(() => new Map());
  const [menu, setMenu] = useState(false);
  useClassicDialog(true);
  const v = vals.get(slot) ?? slotCmInstr(tac, slot);
  const name = (s: number) => { const p = g.players[tac.lineup[s]]; return p ? `${p.number ?? ''} ${p.first ? `${p.first} ` : ''}${p.last}`.trim() : ''; };
  const others = tac.lineup.slice(0, 11).map((id, s) => ({ id, s })).filter((x) => x.id > 0 && x.s !== slot);
  return (
    <div className="cx-tidlg cx-pidlg" role="dialog" onClick={() => setMenu(false)}>
      <div className="cx-tidlg-head cx-pidlg-head">
        <button className="cx-pidlg-pick" aria-label="players" onClick={(e) => { e.stopPropagation(); setMenu(!menu); }}>▸</button>
        {menu && (
          <div className="cx-tidlg-menu cx-pidlg-menu" onClick={(e) => e.stopPropagation()}>
            {others.map((x) => <button key={x.id} onClick={() => { setSlot(x.s); setMenu(false); }}>{name(x.s)}</button>)}
          </div>
        )}
        {name(slot)}
      </div>
      <div className="cx-tidlg-grid">
        {PI_ROWS.map((row) => (
          <div key={row.k} className="cx-tidlg-row cx-pidlg-row"><span className="cx-tidlg-lbl">{t(ROW_LABEL[row.k])}</span>
            {row.opts.map(([l, bit]) => (
              <button key={l} className={`cx-tich ${piIsSet(v, row, bit) ? 'on' : ''}`} disabled={!editable}
                onClick={() => setVals((m) => new Map(m).set(slot, piSet(v, row, bit)))}>{t(PI_OPT_LABEL[l])}</button>
            ))}
          </div>
        ))}
      </div>
      <div className="cx-ts-buttons cx-tidlg-foot">
        <button onClick={onClose}>{t('common.cancel')}</button>
        <button className="primary" disabled={!editable} onClick={() => onOk(vals)}>{t('common.ok')}</button>
      </div>
    </div>
  );
}

/** Ok: dialogens ord lagt på taktikkens pladser (PlayerInstructions.cm – motoren bruger dem som de er) */
export function applyPlayerInstr(tac: Tactic, cm: Map<number, CmInstr>): Tactic {
  if (!cm.size) return tac;
  const individual = tac.individual.slice();
  for (const [s, v] of cm) individual[s] = { ...individual[s], cm: { lo: v.lo >>> 0, hi: v.hi >>> 0, tb: v.tb & 0xff } };
  return { ...tac, individual };
}
