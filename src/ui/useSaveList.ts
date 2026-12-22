import { useCallback, useEffect, useRef, useState } from 'react';
import { deleteSave, listSaves, type SaveMeta } from '../game/save';
import { cloudSaves, deleteCloudSave, getAccount, type CloudSave } from '../online/account';
import { t } from '../i18n';
import { askConfirm } from './confirm';
import { useAccount } from './Login';
import { cloudConflict } from '../../api/_lib/saveGuard';

export type SaveRow = Pick<SaveMeta, 'id' | 'club' | 'manager' | 'date' | 'saved'> & { local?: SaveMeta; cloud?: CloudSave };

// Urene på to enheder kan gå forskelligt. Et senere klokkeslæt må ikke
// vælge en tidligere spildag eller en lavere generation på samme dag.
export function preferredCloud({ local, cloud }: SaveRow) {
  return cloud && (!local || (cloud.saved > local.saved && !cloudConflict(local, cloud))) ? cloud : null;
}

// Samme liste i begge startskærme. Der kan være flere samtidige opslag,
// fx hvis konto B logger ind, mens A's skyliste stadig venter på nettet.
export function useSaveList(view: 'restore' | 'delete' | null, setErr: (text: string) => void) {
  const acct = useAccount();
  const sid = acct?.sid;
  const [list, setList] = useState<{ sid?: string; rows: SaveRow[] } | null>(null);
  const request = useRef(0);
  const refresh = useCallback(async () => {
    if (!view || sid !== getAccount()?.sid) return;
    const n = ++request.current;
    const [local, cloud] = await Promise.all([listSaves(), cloudSaves().catch(() => [] as CloudSave[])]);
    if (n !== request.current || sid !== getAccount()?.sid) return;
    const m = new Map<string, SaveRow>();
    for (const s of local) m.set(s.id, { ...s, local: s });
    for (const c of cloud) {
      const r = m.get(c.id);
      if (!r) m.set(c.id, { id: c.id, club: c.club, manager: c.manager, date: c.date, saved: c.saved, cloud: c });
      else { r.cloud = c; if (preferredCloud(r)) Object.assign(r, { club: c.club, manager: c.manager, date: c.date, saved: c.saved }); }
    }
    setList({ sid, rows: [...m.values()].sort((a, b) => b.saved.localeCompare(a.saved)) });
  }, [sid, view]);
  useEffect(() => {
    setList(null);
    void refresh();
    return () => { request.current++; };
  }, [refresh]);

  const remove = async (row: SaveRow) => {
    if (!(await askConfirm(t('start.confirmDelete'), { danger: true }))) return;
    const current = () => sid === getAccount()?.sid;
    if (!current()) return;
    setErr('');
    try {
      const { cloud, local } = row;
      if (local) await deleteSave(row.id, local, current, cloud ? () => deleteCloudSave(cloud) : undefined);
      else if (cloud) await deleteCloudSave(cloud);
    } catch { setErr(t('acc.err.other')); }
    await refresh();
  };
  return { acct, rows: list && list.sid === sid ? list.rows : null, refresh, remove };
}
