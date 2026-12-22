// (5/12) Genoptag, når browserens lager (IndexedDB) ikke kan åbnes ("UnknownError: Internal error opening backing store"): tydelig besked på
// startskærmen + fortsæt fra skykopien (konto) i stedet for en tom skærm. Lageret er ofte kun midlertidigt låst – genstart af browseren hjælper.
import { useEffect, useState } from 'react';
import { t } from '../i18n';
import { cloudSaves, currentCloudSave, downloadCloudSave, type CloudSave } from '../online/account';
import { useAccount } from './Login';
import { loadGameFromBlob } from '../game/save';
import { getVersion, hasGame, subscribe } from '../game/state';
import { reportError } from '../online/errors';

export interface ResumeIdbDetail { id: string }

/** den bedste skykopi: samme spil-id, ellers den nyeste */
export function pickCloudSave(list: CloudSave[], id: string): CloudSave | undefined {
  const sorted = [...list].sort((a, b) => b.saved.localeCompare(a.saved));
  return sorted.find((s) => s.id === id) ?? sorted[0];
}

export function ResumeFallback() {
  const acct = useAccount();
  const [d, setD] = useState<ResumeIdbDetail | null>(null);
  const [cloud, setCloud] = useState<CloudSave | null>(null);
  const [err, setErr] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const on = (e: Event) => setD((e as CustomEvent<ResumeIdbDetail>).detail ?? { id: '' });
    window.addEventListener('cm-resume-idbfail', on);
    return () => window.removeEventListener('cm-resume-idbfail', on);
  }, []);
  useEffect(() => {
    if (!d) return;
    const closeIfPlaying = () => { if (hasGame()) setD(null); };
    closeIfPlaying();
    const off = subscribe(closeIfPlaying);
    return () => { off(); };
  }, [d]);
  useEffect(() => {
    setCloud(null);
    if (!d || !acct) return;
    let ok = true;
    void cloudSaves().then((l) => { if (ok) setCloud(pickCloudSave(l, d.id) ?? null); }).catch(() => {});
    return () => { ok = false; };
  }, [d, acct?.sid]);
  if (!d) return null;
  const go = async () => {
    if (!cloud || busy || hasGame()) return;
    const version = getVersion();
    const current = () => currentCloudSave(cloud) && !hasGame() && version === getVersion();
    setBusy(true); setErr(false);
    try {
      const blob = await downloadCloudSave(cloud);
      if (!current()) return;
      if (!(await loadGameFromBlob(blob, cloud.id, { source: cloud, current }))) throw new Error('empty');
      reportError(new Error('ResumeFallbackOk: continued from the cloud copy after an unreadable local store'));
      setD(null);
    } catch (e) {
      if (!current()) return;
      setErr(true);
      reportError(new Error(`ResumeFallbackFailed: cloud copy could not be opened (${(e as Error)?.message ?? e})`));
    } finally { setBusy(false); }
  };
  return (
    <div className="acc-toast" role="alert" style={{ position: 'fixed', left: '50%', top: 16, transform: 'translateX(-50%)', maxWidth: 520, zIndex: 9999, textAlign: 'left' }}>
      <div>{t('start.idbFail')}</div>
      {err && <div style={{ marginTop: 6 }}>{t('start.idbCloudFail')}</div>}
      {cloud && currentCloudSave(cloud)
        ? <div style={{ marginTop: 8 }}><button className="small" disabled={busy} onClick={go}>{t('start.idbCloud', { date: new Date(cloud.saved).toLocaleString() })}</button></div>
        : !acct && <div style={{ marginTop: 6 }}>{t('start.idbLogin')}</div>}
      <div style={{ marginTop: 8 }}><button className="small" onClick={() => location.reload()}>{t('start.idbRetry')}</button></div>
    </div>
  );
}
