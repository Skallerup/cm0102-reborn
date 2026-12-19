import { getLast } from '../game/last';
import { t } from '../i18n';

// Også i den lille forsidebundle: ingen afhængighed af motor eller billedlister.
const base = import.meta.env.BASE_URL;
const menu = `${base}original-bg/324855.webp`;
const key = 'cm0102.backdrop';
const local = (url: string) => url.startsWith(base) && /^(original-bg|screens|stadiums|bg)\/[\w-]+\.webp$/.test(url.slice(base.length));

export function rememberBackdrop(id: string, url: string) {
  try {
    if (local(url)) sessionStorage.setItem(key, JSON.stringify({ id, url }));
    else sessionStorage.removeItem(key);
  } catch { /* privat fane */ }
}

export function firstPhoto() {
  const last = getLast();
  if (last?.kind === 'local') {
    try {
      const saved = JSON.parse(sessionStorage.getItem(key) ?? 'null');
      if (saved?.id === last.id && typeof saved.url === 'string' && local(saved.url)) return saved.url as string;
    } catch { /* ingen tidligere baggrund */ }
  }
  return menu;
}

export function warmBackdrop() {
  const im = new Image();
  im.fetchPriority = 'high';
  im.src = firstPhoto();
}

export function StartBackdrop({ progress }: { progress?: number }) {
  return <div className="progress start-backdrop" role="status" style={{ backgroundImage: `linear-gradient(#06092299, #060922cc), url("${firstPhoto()}")` }}>
    <div>{t('start.resuming')}</div>
    <progress max={1} value={progress} aria-label={t('start.resuming')} />
  </div>;
}
