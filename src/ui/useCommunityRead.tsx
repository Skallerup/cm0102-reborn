import { useEffect, useState } from 'react';
import { t } from '../i18n';

// Kun Klubhuset genbruger offentlige opslag. Holdfanens personlige likes
// og ejerskab må ikke følge med til en anden profil.
export function useCommunityRead<K extends 'new' | 'top' | number, T>(
  load: (key: K, signal: AbortSignal) => Promise<T | null>,
  key: K, cacheKey?: string,
) {
  const [data, setData] = useState<T | null>(() => {
    if (cacheKey) try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey) ?? 'null');
      if (cached?.at > Date.now() - 15 * 60_000 && Array.isArray(cached.data)) return cached.data;
    } catch { /* privat fane */ }
    return null;
  });
  const [failed, setFailed] = useState(false);
  const [tick, setTick] = useState(0);
  const refresh = () => setTick(x => x + 1);
  useEffect(() => {
    const ctl = new AbortController();
    setFailed(false);
    // Behold åbne samtaler under opdateringen, så kladder overlever netudfald.
    if (!cacheKey && typeof key !== 'number') setData(null);
    // Undgå et ekstra netkald ved øjeblikkelig afmontering (bl.a. StrictMode).
    void Promise.resolve().then(() => ctl.signal.aborted ? null : load(key, ctl.signal)).then(result => {
      if (ctl.signal.aborted) return;
      if (!result) { setFailed(true); return; }
      setData(result);
      if (cacheKey) try {
        sessionStorage.setItem(cacheKey, JSON.stringify({ at: Date.now(), data: result }));
      } catch { /* vis stadig de hentede opslag */ }
    }).catch(() => { if (!ctl.signal.aborted) setFailed(true); });
    window.addEventListener('online', refresh);
    return () => { ctl.abort(); window.removeEventListener('online', refresh); };
  }, [key, tick, load, cacheKey]);
  const status = failed ? (
    <div role="status" className="row" style={{ flexWrap: 'wrap', margin: '10px 0' }}>
      <span>{t(data ? 'hub.previous' : navigator.onLine === false ? 'hub.err.network' : 'hub.loadFailed')}</span>
      <button className="primary small" onClick={refresh}>{t('start.idbRetry')}</button>
    </div>
  ) : !data && <p className="muted" role="status">{t('common.loading')}</p>;
  return { data, setData, status, refresh };
}
