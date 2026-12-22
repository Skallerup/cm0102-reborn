import { useEffect, useState } from 'react';
import { t } from '../i18n';
import { copyText, shareLink } from './shareText';

export function InviteActions({ code, link }: { code: string; link: string }) {
  const [copied, setCopied] = useState('');
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(''), 1500);
    return () => clearTimeout(timer);
  }, [copied]);
  return <>
    {typeof navigator.share === 'function' && <button onClick={() => void shareLink({ title: 'CM Reborn', text: t('mp.shareText', { code }), url: link }, t('mp.inviteLink'))}>{t('mp.share')}</button>}
    <button className="primary" onClick={async () => {
      setCopied('');
      if (await copyText(link, t('mp.inviteLink'))) setCopied(link);
    }}>{copied === link ? t('mp.copied') : t('mp.copyLink')}</button>
  </>;
}
