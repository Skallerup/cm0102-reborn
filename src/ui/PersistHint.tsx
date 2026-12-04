// CM Reborns egen hjælp (ikke originalens skærme): bed browseren om varigt lager, så snart et lokalt spil findes, og giv spillere uden konto
// en lukbar opfordring til at gemme i skyen/eksportere (rapport #40: et lokalt spil blev ryddet af browseren).
import { useEffect, useState } from 'react';
import { t } from '../i18n';
import { getAccount } from '../online/account';
import { useGame } from './core';
import { requestPersist } from './notify';
import { previewInfo } from '../game/state';

const KEY = 'cm0102.persistHint';
const DAY = 86400000;
const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* privat vindue */ } };

export function PersistHint() {
  const g = useGame();
  const [show, setShow] = useState(false);
  const gid = g && !g.humans?.length && !previewInfo() ? g.id : '';
  const date = g?.date ?? '';
  useEffect(() => {
    if (!gid) return;
    requestPersist(); // første gang et spil findes (nyt eller genoptaget) – ingen dialog, hvis browseren ikke spørger
    if (read(KEY) === '1' || getAccount()) return;
    const k = `${KEY}.${gid}`;
    const first = read(k);
    if (!first) { write(k, date); return; }
    const days = (Date.parse(date) - Date.parse(first)) / DAY;
    let alive = true;
    void (async () => {
      let persisted = true;
      try { persisted = (await navigator.storage?.persisted?.()) !== false; } catch { /* */ }
      if (alive && (days >= 30 || !persisted)) setShow(true);
    })();
    return () => { alive = false; };
  }, [gid, date]);
  if (!show || !g) return null;
  const close = () => { write(KEY, '1'); setShow(false); };
  return <div className="acc-toast" role="status" data-testid="persist-hint">{t('persist.hint')} <button className="small" onClick={close}>OK</button></div>;
}
