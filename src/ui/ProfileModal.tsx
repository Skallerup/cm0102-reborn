import { useEffect, useState } from 'react';
import { t } from '../i18n';
import { cloudSaves, downloadCloudSave, loginEnabled, logout, syncProfileName, type CloudSave } from '../online/account';
import { createProfile, fetchProfile, getProfile, renameProfile, type PublicProfile } from '../online/rank';
import { loadGame, storeSave } from '../game/save';
import { askConfirm } from './confirm';
import { LoginModal, useAccount } from './Login';
import { Modal } from './components';

/** a***@b***.com – e-mailen vises aldrig i klartekst */
function maskEmail(e: string): string {
  const [u, d = ''] = e.split('@');
  const [host, ...tld] = d.split('.');
  return `${u.slice(0, 1)}${'•'.repeat(Math.max(2, Math.min(6, u.length - 1)))}@${host.slice(0, 1)}${'•'.repeat(Math.max(2, Math.min(6, host.length - 1)))}${tld.length ? `.${tld.join('.')}` : ''}`;
}

const nameErr = (e: string) => t(['name', 'taken', 'network', 'limit'].includes(e) ? `rank.err.${e}` : 'rank.err.error');

/**
 * Opret bruger / profil (CM Reborn-zone: åbnes fra Reborn-sektionen i sidebaren).
 * Ikke logget ind: forklaring + login. Logget ind: konto, gemte spil i skyen, ranglisteplacering, log ud.
 */
export function ProfileModal({ onClose }: { onClose: () => void }) {
  const acct = useAccount();
  const [on, setOn] = useState<boolean | null>(null);
  const [login, setLogin] = useState(false);
  useEffect(() => { void loginEnabled().then(setOn); }, []);
  return (
    <>
      <Modal title={t(acct ? 'pm.title' : 'pm.createTitle')} onClose={onClose} wide>
        <div className="pf">
          {acct ? <Signed email={acct.email} onClose={onClose} /> : <Anon on={on} onLogin={() => setLogin(true)} />}
        </div>
      </Modal>
      {login && <LoginModal onClose={() => setLogin(false)} />}
    </>
  );
}

function Anon({ on, onLogin }: { on: boolean | null; onLogin: () => void }) {
  return (
    <section className="pf-sec">
      <h3>{t('pm.whyTitle')}</h3>
      <ul className="pf-why"><li>{t('pm.why1')}</li><li>{t('pm.why2')}</li><li>{t('pm.why3')}</li></ul>
      {on === false ? <p className="muted">{t('pm.unavailable')}</p>
        : <button className="pf-btn pf-primary" disabled={on === null} onClick={onLogin}>{t('pm.create')}</button>}
    </section>
  );
}

function Signed({ email, onClose }: { email: string; onClose: () => void }) {
  const [saves, setSaves] = useState<CloudSave[] | null>(null);
  const [pub, setPub] = useState<PublicProfile | null>(null);
  const [fail, setFail] = useState(false);
  const [prof, setProf] = useState(getProfile);
  const [name, setName] = useState(prof?.name ?? '');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState('');
  useEffect(() => { cloudSaves().then(setSaves, () => { setSaves([]); setFail(true); }); }, []);
  useEffect(() => { if (prof) void fetchProfile(prof.pid).then(setPub); }, [prof?.pid]); // eslint-disable-line react-hooks/exhaustive-deps

  const saveName = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setBusy('name'); setMsg(null);
    if (prof) {
      const r = await renameProfile(name.trim());
      if (r === 'ok') { await syncProfileName(); setProf(getProfile()); setMsg({ ok: true, text: t('pm.nameSaved') }); } else setMsg({ ok: false, text: nameErr(r) });
    } else {
      const r = await createProfile(name.trim());
      if (typeof r === 'string') setMsg({ ok: false, text: nameErr(r) }); else { setProf(r); setMsg({ ok: true, text: t('pm.nameSaved') }); }
    }
    setBusy('');
  };
  const load = async (s: CloudSave) => {
    if (!(await askConfirm(t('pm.loadQ', { club: s.club })))) return;
    setBusy(s.id);
    try {
      await storeSave({ id: s.id, club: s.club, manager: s.manager, date: s.date, saved: s.saved, seq: s.seq }, await downloadCloudSave(s));
      if (await loadGame(s.id)) onClose();
    } catch { setMsg({ ok: false, text: t('acc.err.other') }); }
    setBusy('');
  };
  const fmt = (iso: string) => { const d = new Date(iso); return isNaN(+d) ? iso : d.toLocaleDateString(); };

  return (
    <>
      <section className="pf-sec">
        <h3>{t('pm.title')}</h3>
        <dl className="pf-kv">
          <dt>{t('pm.email')}</dt><dd>{maskEmail(email)}</dd>
          <dt>{t('pm.name')}</dt>
          <dd>
            <form className="pf-row" onSubmit={saveName}>
              <input value={name} maxLength={24} placeholder={t('rank.namePlaceholder')} onChange={(e) => setName(e.target.value)} />
              <button className="pf-btn" type="submit" disabled={busy === 'name' || name.trim().length < 3 || name.trim() === prof?.name}>{t(prof ? 'pm.rename' : 'pm.set')}</button>
            </form>
            {!prof && <small className="muted">{t('pm.noName')}</small>}
            {msg && <small className={msg.ok ? 'pf-ok' : 'pf-bad'}>{msg.text}</small>}
          </dd>
        </dl>
      </section>

      <section className="pf-sec">
        <h3>{t('pm.saves')}</h3>
        {saves === null ? <p className="muted">…</p>
          : fail ? <p className="pf-bad">{t('pm.offline')}</p>
          : !saves.length ? <p className="muted">{t('pm.noSaves')}</p>
          : <ul className="pf-list">{saves.map((s) => (
            <li key={s.id}>
              <span className="pf-main"><b>{s.club}</b><small>{s.manager} · {fmt(s.saved)} · {s.date}</small></span>
              <button className="pf-btn" disabled={!!busy} onClick={() => void load(s)}>{t('pm.load')}</button>
            </li>))}</ul>}
      </section>

      <section className="pf-sec">
        <h3>{t('pm.careers')}</h3>
        {!pub?.careers.length ? <p className="muted">{t('pm.noCareers')}</p>
          : <ul className="pf-list">{pub.careers.map((c) => (
            <li key={c.id}><span className="pf-main"><b>{t(c.rank ? 'pm.career' : 'pm.careerNoRank', { club: c.club, seasons: c.seasons, points: Math.round(c.total), rank: c.rank ?? 0 })}</b><small>{c.league}</small></span></li>))}</ul>}
      </section>

      <div className="pf-foot"><button className="pf-btn pf-danger" onClick={() => void logout().then(onClose)}>{t('pm.logout')}</button></div>
    </>
  );
}
