import { useRef, useState } from 'react';
import { t } from '../i18n';
import { getProfile } from '../online/rank';
import { ProfileGate } from './Community';

/** Et spørgsmål er en redigerbar kladde, aldrig en automatisk kommentar. */
export function Discussion({ kind, send, onSent }: {
  kind: 'team' | 'hall';
  send: (text: string) => Promise<{ ok: true } | { error: string }>;
  onSent: () => void;
}) {
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const input = useRef<HTMLTextAreaElement>(null);
  const submit = async () => {
    if (busy || text.trim().length < 2) return;
    setBusy(true);
    setError('');
    try {
      const r = await send(text.trim());
      if ('error' in r) {
        const key = `hub.err.${r.error}`;
        setError(t(key) === key ? t('hub.err.error') : t(key));
      } else {
        setText('');
        onSent();
      }
    } finally { setBusy(false); }
  };
  return (
    <div className="hub-discussion">
      {!text && <div className="hub-prompts">
        {[kind === 'team' ? 'hub.askTactics' : 'hub.askCareer', 'hub.askSigning'].map(key =>
          <button key={key} className="small" onClick={() => { setText(t(key)); input.current?.focus(); }}>{t(key)}</button>)}
      </div>}
      <textarea ref={input} rows={3} disabled={busy} maxLength={kind === 'team' ? 500 : 800} value={text}
        aria-label={t('hub.commentPh')} placeholder={t('hub.commentPh')} onChange={e => setText(e.target.value)} />
      {getProfile() ? <button className="primary" disabled={busy || text.trim().length < 2} onClick={submit}>{t('hub.send')}</button>
        : <ProfileGate onDone={onSent} />}
      {error && <div role="alert" className="insight bad">{error}</div>}
    </div>
  );
}
