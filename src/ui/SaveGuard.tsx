// (5/12, ejerens datatab ved 2 faner) Gem-vagtens beskeder:
// – fanen er inaktiv (spillet er åbnet i en anden fane, game/tabLock.ts): alt dækkes af en besked med "Genindlæs her" – intet gem, ingen Continue;
// – et gem blev afvist, fordi der findes en nyere udgave (lokalt eller i skyen, game/save.ts staleWrite / api/_lib/saveGuard.ts): valget
//   "Indlæs den nyere" / "Gem som kopi".
// Game Options → "Gendan forrige version" (restorePrevious) åbner den rullende backup `<id>~prev`.
import { useEffect, useState } from 'react';
import { t } from '../i18n';
import { tabLock } from '../game/tabLock';
import type { SaveConflictError } from '../game/save';
import { askConfirm, askNotice } from './confirm';

const box: React.CSSProperties = { position: 'fixed', left: '50%', top: 16, transform: 'translateX(-50%)', maxWidth: 520, zIndex: 10001, textAlign: 'left' };
const fmt = (iso?: string) => { try { return iso ? new Date(iso).toLocaleString() : '—'; } catch { return iso ?? '—'; } };

export function SaveGuard() {
  const [inactive, setInactive] = useState(tabLock.isInactive());
  const [conflict, setConflict] = useState<SaveConflictError | null>(null);
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState('');
  useEffect(() => tabLock.onInactive(() => setInactive(true)), []);
  useEffect(() => {
    const f = (e: Event) => {
      setConflict((e as CustomEvent<SaveConflictError | null>).detail);
      setBusy(false); setFail('');
    };
    window.addEventListener('cm-save-conflict', f);
    return () => window.removeEventListener('cm-save-conflict', f);
  }, []);
  if (inactive) {
    return (
      <div data-testid="tab-inactive" style={{ position: 'fixed', inset: 0, zIndex: 10002, background: 'rgba(0,0,0,0.72)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
        <div className="acc-toast" role="alert" style={{ position: 'static', maxWidth: 520, textAlign: 'left' }}>
          <div>{t('guard.inactive')}</div>
          <div style={{ marginTop: 10 }}><button className="small" onClick={() => location.reload()}>{t('guard.reloadHere')}</button></div>
        </div>
      </div>
    );
  }
  if (!conflict) return null;
  const c = conflict.current;
  const loadNewer = async () => {
    setBusy(true); setFail('');
    try {
      const save = await import('../game/save');
      const current = () => save.currentConflict(conflict) && !tabLock.isInactive();
      if (conflict.where === 'cloud') {
        const acc = await import('../online/account');
        if (!current()) return;
        const s = (await acc.cloudSaves()).find((x) => x.id === c.id);
        if (!current()) return;
        if (!s) throw new Error('missing');
        await save.storeSave(s, await acc.downloadCloudSave(s), { current: () => current() && acc.currentCloudSave(s) });
      }
      if (!current()) return;
      save.rememberLast({ kind: 'local', id: c.id });
      location.reload();
    } catch (e) { setFail(String((e as Error)?.message ?? e)); setBusy(false); }
  };
  const saveCopy = async () => {
    setBusy(true); setFail('');
    try {
      const save = await import('../game/save');
      if (!save.currentConflict(conflict) || tabLock.isInactive()) return;
      await save.saveAsCopy();
      await askNotice(t('guard.copySaved'));
    } catch (e) { setFail(String((e as Error)?.message ?? e)); }
    setBusy(false);
  };
  return (
    <div className="acc-toast" role="alert" data-testid="save-conflict" style={box}>
      <div>{t(conflict.where === 'cloud' ? 'guard.conflictCloud' : 'guard.conflict', { date: c.date, saved: fmt(c.saved), device: c.device || '—' })}</div>
      {fail && <div style={{ marginTop: 6 }}>{t('guard.failed', { err: fail })}</div>}
      <div style={{ marginTop: 10, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button className="small" disabled={busy} onClick={loadNewer}>{t('guard.loadNewer')}</button>
        <button className="small" disabled={busy} onClick={saveCopy}>{t('guard.saveCopy')}</button>
      </div>
    </div>
  );
}

/** Game Options → "Gendan forrige version": den rullende backup (`<id>~prev`) – lokalt, ellers i skyen – åbnes som spillet og gemmes */
export async function restorePrevious(): Promise<void> {
  const save = await import('../game/save');
  const { gs, hasGame } = await import('../game/state');
  const acc = await import('../online/account');
  if (!hasGame()) return;
  const game = gs(), id = game.id;
  const sid = acc.getAccount()?.sid;
  const current = () => hasGame() && gs() === game && game.id === id && acc.getAccount()?.sid === sid;
  const [main, local] = await Promise.all([save.getSaveMeta(id), save.localPrev(id)]);
  let cloudPrev: import('../online/account').CloudSave | undefined;
  if (sid && current()) cloudPrev = (await acc.cloudSavesAll().catch(() => [])).find((s) => s.prev && s.id === `${id}~prev`);
  if (!current()) return;
  const pick = local && (!cloudPrev || local.date >= cloudPrev.date) ? { meta: local, cloud: undefined } : cloudPrev ? { meta: cloudPrev, cloud: cloudPrev } : null;
  if (!pick) { await askNotice(t('guard.noPrev')); return; }
  if (!(await askConfirm(t('guard.restoreAsk', { date: pick.meta.date, saved: fmt(pick.meta.saved) }), { danger: true }))) return;
  try {
    const cloud = pick.cloud;
    if (!current()) return;
    const ok = await save.restorePrev(id, cloud ? await acc.downloadCloudSave(cloud) : undefined, current, { main, backup: pick.meta });
    await askNotice(t(ok ? 'guard.restored' : 'guard.noPrev'));
  } catch (e) { await askNotice(t('guard.failed', { err: String((e as Error)?.message ?? e) })); }
}
