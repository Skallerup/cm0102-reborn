// Personprofilens «Scout Report» (cm0102.exe 3.9.68, mode 2 = 0x87bd49–0x87ccf2): én række pr. kamp, ældste først, og fire kolonnegrupper,
// som en vælger (UI-variabel 0x13) skifter mellem. Kampene kommer fra spejderens noter (cmScoutNotes.ts: 0x7bd830).
import { useState } from 'react';
import type { Player } from '../../game/types';
import { cmScoutNoteAt, cmScoutReportOf } from '../../game/cmScoutNotes';
import { hasScoutReport } from '../../game/cmScoutReportMenu';
import { scoutLists } from '../../game/cmScout';
import { t } from '../../i18n';
import { CxDrop, classicDate } from '../classic';
import { useGame } from '../core';

/** [overskrift, indeks i notens tællere (+0x10…), −1 = minutterne] */
type Col = [key: string, idx: number];
const MIN: Col = ['min', -1];
/** kolonnegrupperne (0x87bd49…); Pens (+0x26/+0x27) står for sig */
const GROUPS: Col[][] = [
  [['gls', 0], ['asts', 1], ['con', 2], ['yel', 3], ['red', 4], ['avr', 5], MIN],
  [['pas', 6], ['cmp', 7], ['key', 8], ['sho', 17], ['on', 18], ['gls', 0], MIN],
  [['tck', 9], ['won', 10], ['key', 11], ['hea', 12], ['won', 13], ['key', 14], MIN],
  [['pens', 22], ['run', 16], ['fou', 19], ['fld', 20], ['off', 21], ['int', 15], MIN],
];

export { hasScoutReport };
export function ScoutReport({ p }: { p: Player }) {
  const g = useGame()!;
  const [grp, setGrp] = useState(0);
  const e = cmScoutReportOf(g, p.id, g.userClub, scoutLists(g, g.userClub));
  if (!e) return null;
  const cols = GROUPS[grp];
  const head = (gr: Col[]) => gr.map(([k]) => t(`cl.sr.${k}`)).join(' ');
  const notes = Array.from({ length: Math.min(10, e.c) }, (_, k) => cmScoutNoteAt(e, k));
  return (
    <div className="cx-sr">
      <div className="cx-sr-bar">
        <CxDrop className="cx-green" label={head(cols)} fixed
          items={GROUPS.map((gr, i) => ({ key: String(i), label: head(gr), checked: i === grp, onClick: () => setGrp(i) }))} />
      </div>
      <table className="cx-pl-grid cx-sr-grid">
        <thead><tr><th>{t('cl.sr.title')}</th>{cols.map(([k], i) => <th key={i} className="num">{t(`cl.sr.${k}`)}</th>)}</tr></thead>
        <tbody>{notes.map((n, i) => {
          if (!n) return null;
          const [, d] = classicDate(n.d);
          const opp = g.clubs[Math.abs(n.opp)]?.name ?? '';
          const line = t('cl.sr.vs', { score: `${n.gf}:${n.ga}`, opp, venue: t(`cl.sr.venue.${n.v}`) });
          return (
            <tr key={i}>
              <td>{d}  {line}</td>
              {cols.map(([k, ix], j) => <td key={j} className="v">{ix < 0 ? n.min : k === 'pens' ? (n.s[22] ? `${n.s[22]} (${n.s[23]})` : '0') : n.s[ix]}</td>)}
            </tr>
          );
        })}</tbody>
      </table>
    </div>
  );
}
