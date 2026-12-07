import { useRef, useState } from 'react';
import { useGame } from '../core';
import { t } from '../../i18n';
import type { Tactic } from '../../game/types';
import { PI_ROWS, applyPlayerInstr, piIsSet, piSet, piSetMark, slotCmInstr, type CmInstr } from '../../game/engine/grid/tacticTable';
export { applyPlayerInstr };
import { useClassicDialog } from '../classic';

/** rækkernes tekster (engelsk = exe-strengene " Passing" … " Marking" ved 0xa8be78–0xa8bf4c) */
export const PI_ROW_LABEL: Record<string, string> = {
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
export function PlayerInstrDialog({ tac, slot: slot0, editable = true, onClose, onOk, opp = [], opposite }: {
  tac: Tactic; slot: number; editable?: boolean; onClose: () => void; onOk: (cm: Map<number, CmInstr>) => void;
  /** Opposition-menuens modstandere (0x8ab480(i, 1): under kampen kun dem på banen) – nummer og navn */
  opp?: { id: number; num?: number | string; name: string; initials: string }[];
  /** modstanderen over for pladsen under kampen (0x8aba70 → 0x6d4330) – "Opp (<nr> <initialer>)" */
  opposite?: (slot: number) => number | undefined;
}) {
  const g = useGame()!;
  const [slot, setSlot] = useState(slot0);
  const [vals, setVals] = useState<Map<number, CmInstr>>(() => new Map());
  const [menu, setMenu] = useState(false);
  const [oppMenu, setOppMenu] = useState(false);
  useClassicDialog(true);
  const v = vals.get(slot) ?? slotCmInstr(tac, slot);
  const name = (s: number) => { const p = g.players[tac.lineup[s]]; return p ? `${p.number ?? ''} ${p.first ? `${p.first} ` : ''}${p.last}`.trim() : ''; };
  const others = tac.lineup.slice(0, 11).map((id, s) => ({ id, s })).filter((x) => x.id > 0 && x.s !== slot);
  return (
    <div className="cx-tidlg cx-pidlg" role="dialog" onClick={() => { setMenu(false); setOppMenu(false); }}>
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
          <div key={row.k} className="cx-tidlg-row cx-pidlg-row"><span className="cx-tidlg-lbl">{t(PI_ROW_LABEL[row.k])}</span>
            {row.opts.map(([l, bit]) => (
              <button key={l} className={`cx-tich ${piIsSet(v, row, bit) ? 'on' : ''}`} disabled={!editable}
                onClick={() => setVals((m) => new Map(m).set(slot, piSet(v, row, bit)))}>{t(PI_OPT_LABEL[l])}</button>
            ))}
            {row.tb && v.tb & 4 ? <OppCell v={v} slot={slot} opp={opp} opposite={opposite} open={oppMenu} editable={editable}
              onOpen={() => { setMenu(false); setOppMenu(!oppMenu); }} onPick={(id) => { setVals((m) => new Map(m).set(slot, piSetMark(v, id))); setOppMenu(false); }} /> : null}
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

/** Marking Man (0x8a6c1c–0x8a6f69): kolonne 4 viser den valgte modstander ("  %s", taktikbyte bit 8 og +0x5bf) eller ved bit 0x10
 *  "Opposition" / under kampen "Opp (<nr> <initialer>)" for modstanderen over for; kolonne 5 er menuen med modstanderne og "Opposition" */
function OppCell({ v, slot, opp, opposite, open, editable, onOpen, onPick }: {
  v: CmInstr; slot: number; opp: NonNullable<Parameters<typeof PlayerInstrDialog>[0]['opp']>; opposite?: (slot: number) => number | undefined;
  open: boolean; editable: boolean; onOpen: () => void; onPick: (id: number | undefined) => void;
}) {
  const chosen = v.tb & 8 ? opp.find((o) => o.id === v.mark) : undefined;
  const oi = opposite?.(slot), o2 = oi !== undefined ? opp.find((o) => o.id === oi) : undefined;
  const oppText = o2 ? t('cl.pi.opp', { p: `${o2.num ?? ''} ${o2.initials}`.trim() }) : t('cl.pi.opposition');
  const text = chosen ? chosen.name : v.tb & 0x10 ? oppText : '';
  return (
    <span className="cx-pidlg-opp">
      <span className="cx-pidlg-oppname">{text}</span>
      <button className="cx-pidlg-pick" aria-label="opposition" disabled={!editable} onClick={(e) => { e.stopPropagation(); onOpen(); }}>▸</button>
      {open && (
        <div className="cx-tidlg-menu cx-pidlg-menu cx-pidlg-oppmenu" onClick={(e) => e.stopPropagation()}>
          {opp.map((o) => <button key={o.id} className={chosen?.id === o.id ? 'on' : ''} onClick={() => onPick(o.id)}>{`${o.num ?? ''} ${o.name}`.trim()}</button>)}
          <button className={!chosen && v.tb & 0x10 ? 'on' : ''} onClick={() => onPick(undefined)}>{oppText}</button>
        </div>
      )}
    </span>
  );
}


/** Mobil (iOS/Android uden højreklik): langt tryk på en række = højreklikket (contextmenu). iOS Safari sender ingen contextmenu ved langt tryk,
 *  så det måles her; et træk (> 10 px) afbryder, og klikket efter et langt tryk opsluges (ellers vælges spilleren). */
export function useLongPress(open: (key: number) => void, ms = 500) {
  const st = useRef<{ t: ReturnType<typeof setTimeout>; x: number; y: number; fired: boolean } | null>(null);
  const clear = () => { if (st.current) clearTimeout(st.current.t); };
  return (key: number) => ({
    onTouchStart: (e: React.TouchEvent) => {
      clear();
      const t0 = e.touches[0]; if (!t0 || e.touches.length > 1) { st.current = null; return; }
      const s0 = { x: t0.clientX, y: t0.clientY, fired: false, t: setTimeout(() => { s0.fired = true; open(key); }, ms) };
      st.current = s0;
    },
    onTouchMove: (e: React.TouchEvent) => { const c = st.current, t0 = e.touches[0]; if (c && t0 && Math.hypot(t0.clientX - c.x, t0.clientY - c.y) > 10) { clear(); st.current = null; } },
    onTouchEnd: (e: React.TouchEvent) => { const c = st.current; clear(); st.current = null; if (c?.fired) e.preventDefault(); },
    onTouchCancel: () => { clear(); st.current = null; },
  });
}
