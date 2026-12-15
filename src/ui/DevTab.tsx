// Admin-fanen "Development": udviklingsønsker, som GPT (Codex CLI på ejerens ChatGPT-abonnement) bygger på Mac minien.
// Opret → godkend → GPT bygger grenen codex/udvikling-<id> og laver en PR → test på grenens preview → "Set live" (squash-merge
// med ændringslog og ny version). Server: api/_lib/udvikling.ts (via api/admin.ts). English on purpose, like the rest of admin.
import { useEffect, useState } from 'react';
import { Panel } from './components';

type Status = 'udkast' | 'godkendt' | 'i_gang' | 'spoergsmaal' | 'klar' | 'live' | 'afvist';
type Size = 'stor' | 'mellem' | 'lille';
interface ChangelogItem { da: string; en: string; log?: string; newGame?: boolean }
interface Wish {
  id: number; type: 'udvikling' | 'opgave'; titel: string; beskrivelse: string; status: Status; size: Size; gpt_model?: string | null; gpt_effort?: string | null;
  oprettet: string; opdateret: string; koert_med?: string | null; forsoeg: number; konflikt?: boolean; branch?: string | null; pr?: number | null; resume?: string | null;
  merge_sha?: string | null; version?: string | null; aendringslog?: ChangelogItem | null; samtale: { af: string; tekst: string; tid: string }[]; trin: { tid: string; tekst: string }[];
}
interface Win { brugt_pct: number; nulstilles: string | null }
interface Overview {
  wishes: Wish[]; online: boolean; preview: string | null; config: { agent: boolean; github: boolean; repo: string };
  settings: { pause: boolean; noedstop: boolean; grund: string | null; timeout_min: number; kvote_graense: number; modeller: Record<Size, { model: string; effort: string }> };
  status: {
    puls: string | null; host: string | null; version: string | null; codex_version: string | null; konto: { type: string; plan: string | null } | null;
    kvote: { primaer: Win | null; sekundaer: Win | null } | null; kvote_pause_til: string | null; modeller_tilgaengelige: { id: string; navn: string; efforts: string[] }[];
    aktuel: { id: number; titel: string; model: string; effort: string; start: string; fase: string } | null; gennemfoert: number; fejlet: number;
  };
}
type Get = <T>(q: string) => Promise<T | null>;
type Post = (op: string, data: Record<string, unknown>) => Promise<{ ok?: boolean; error?: unknown }>;

const STATUS: Record<Status, string> = { udkast: 'Draft', godkendt: 'In queue', i_gang: 'Building', spoergsmaal: 'Question', klar: 'Ready to test', live: 'Live', afvist: 'Rejected' };
const SIZES: [Size, string][] = [['lille', 'Small'], ['mellem', 'Medium'], ['stor', 'Large']];
const EFFORTS = ['low', 'medium', 'high', 'xhigh'];
const when = (iso?: string | null) => (iso ? new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '–');
const previewFor = (base: string | null, branch?: string | null) => (base && branch ? `https://${base.replace('-git-main-', `-git-${branch.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-`)}` : null);

export function DevTab({ get, post, setMsg }: { get: Get; post: Post; setMsg: (s: string) => void }) {
  const [o, setO] = useState<Overview | null>(null);
  const [selId, setSelId] = useState<number | null>(null);
  const [form, setForm] = useState({ titel: '', beskrivelse: '', type: 'udvikling', size: 'mellem' as Size });
  const [reply, setReply] = useState('');
  const [log, setLog] = useState<ChangelogItem>({ da: '', en: '' });
  const [busy, setBusy] = useState(false);
  const load = async () => setO(await get<Overview>('op=dev'));
  useEffect(() => { void load(); const t = setInterval(() => void load(), 30_000); return () => clearInterval(t); }, []);
  const sel = o?.wishes.find((w) => w.id === selId) ?? null;
  useEffect(() => { setLog(sel?.aendringslog ?? { da: '', en: '' }); setReply(''); }, [selId, sel?.aendringslog?.da, sel?.aendringslog?.en]);

  const run = async (op: string, data: Record<string, unknown>, ok = 'Saved ✓') => {
    setBusy(true);
    const r = await post(op, data);
    setBusy(false);
    setMsg(r.error ? `Error: ${String(r.error)}` : ok);
    await load();
    return !r.error;
  };
  const act = (action: string, extra: Record<string, unknown> = {}, ok?: string) => sel && run('dev-action', { id: sel.id, action, ...extra }, ok);

  if (!o) return <div className="muted">Loading…</div>;
  const st = o.status, set = o.settings;
  const quota = (w: Win | null, label: string) => (w ? <span>{label} {Math.round(w.brugt_pct)} %{w.nulstilles ? ` (resets ${when(w.nulstilles)})` : ''}</span> : null);
  const preview = previewFor(o.preview, sel?.branch);
  const models = st.modeller_tilgaengelige;
  return (
    <>
      <Panel title="GPT worker (Mac mini)" right={<span className={o.online ? '' : 'bad'}>{o.online ? '● Online' : '○ Offline'}</span>}>
        <div className="col" style={{ gap: 6 }}>
          {!o.config.agent && <div className="bad">UDVIKLING_AGENT_TOKEN is not set in Vercel – the worker cannot connect.</div>}
          {!o.config.github && <div className="bad">UDVIKLING_GITHUB_TOKEN is not set in Vercel – "Set live" will not work.</div>}
          <div className="muted" style={{ fontSize: 12 }}>
            {st.host ?? 'no worker yet'} · worker {st.version ?? '–'} · Codex {st.codex_version ?? '–'} · {st.konto ? `${st.konto.type} ${st.konto.plan ?? ''}` : 'not signed in'} · last pulse {when(st.puls)} · {st.gennemfoert} done, {st.fejlet} failed
          </div>
          <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>{quota(st.kvote?.primaer ?? null, 'Quota 5 h:')}{quota(st.kvote?.sekundaer ?? null, 'week:')}{st.kvote_pause_til && <span className="bad">Waiting for quota until {when(st.kvote_pause_til)}</span>}</div>
          {st.aktuel && <div>Building #{st.aktuel.id} {st.aktuel.titel} – {st.aktuel.fase} ({st.aktuel.model} · {st.aktuel.effort}, since {when(st.aktuel.start)})</div>}
          {set.grund && <div className="bad">{set.grund}</div>}
          <div className="row" style={{ flexWrap: 'wrap' }}>
            {set.pause || set.noedstop ? <button className="small primary" disabled={busy} onClick={() => void run('dev-settings', { genoptag: true })}>Resume</button>
              : <button className="small" disabled={busy} onClick={() => void run('dev-settings', { pause: true })}>Pause</button>}
            <button className="small" disabled={busy || set.noedstop} onClick={() => confirm('Stop the running task now?') && void run('dev-settings', { noedstop: true })}>Emergency stop</button>
            <label className="row">Timeout <input type="number" style={{ width: 64 }} defaultValue={set.timeout_min} onBlur={(e) => void run('dev-settings', { timeout_min: Number(e.target.value) })} /> min</label>
          </div>
          <div className="row" style={{ flexWrap: 'wrap', gap: 12 }}>
            {SIZES.map(([k, label]) => (
              <label key={k} className="row" style={{ gap: 4 }}>{label}
                <select value={set.modeller[k].model} onChange={(e) => void run('dev-settings', { modeller: { [k]: { ...set.modeller[k], model: e.target.value } } })}>
                  {[...new Set([set.modeller[k].model, ...models.map((m) => m.id)])].map((m) => <option key={m} value={m}>{models.find((x) => x.id === m)?.navn ?? m}</option>)}
                </select>
                <select value={set.modeller[k].effort} onChange={(e) => void run('dev-settings', { modeller: { [k]: { ...set.modeller[k], effort: e.target.value } } })}>
                  {EFFORTS.map((x) => <option key={x}>{x}</option>)}
                </select>
              </label>
            ))}
          </div>
        </div>
      </Panel>

      <div className="cols">
        <Panel title={`Wishes (${o.wishes.length})`} className="flush">
          <form className="col" style={{ padding: 8, gap: 6 }} onSubmit={async (e) => {
            e.preventDefault();
            if (await run('dev-create', { ...form, godkend: (e.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'approve' }, 'Created ✓')) setForm({ ...form, titel: '', beskrivelse: '' });
          }}>
            <input placeholder="Title" value={form.titel} onChange={(e) => setForm({ ...form, titel: e.target.value })} />
            <textarea rows={4} placeholder="What should GPT build? Describe the screen, the behaviour and how to test it (Danish is fine)." value={form.beskrivelse} onChange={(e) => setForm({ ...form, beskrivelse: e.target.value })} />
            <div className="row" style={{ flexWrap: 'wrap' }}>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option value="udvikling">Build (code)</option><option value="opgave">Question (read only)</option></select>
              <select value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value as Size })}>{SIZES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
              <button className="small" type="submit" value="draft" disabled={busy}>Save draft</button>
              <button className="small primary" type="submit" value="approve" disabled={busy}>Approve and build</button>
            </div>
          </form>
          <div className="table-wrap" style={{ maxHeight: 520, overflowY: 'auto' }}>
            <table className="grid"><tbody>
              {o.wishes.map((w) => (
                <tr key={w.id} className={`clickable ${selId === w.id ? 'me' : ''}`} onClick={() => setSelId(w.id)}>
                  <td>#{w.id}</td><td>{w.titel}</td><td>{STATUS[w.status]}{w.konflikt ? ' (conflict)' : ''}</td><td className="muted">{when(w.opdateret)}</td>
                </tr>
              ))}
              {!o.wishes.length && <tr><td className="muted">No wishes yet. Write the first one above – GPT builds it on the Mac mini, and you test it on the branch preview before it goes live.</td></tr>}
            </tbody></table>
          </div>
        </Panel>

        <Panel title={sel ? `#${sel.id} ${sel.titel}` : 'Select a wish'}>
          {sel && (
            <div className="col">
              <div className="muted" style={{ fontSize: 12 }}>
                {STATUS[sel.status]} · {sel.type === 'opgave' ? 'question' : 'build'} · {SIZES.find(([k]) => k === sel.size)?.[1]}{sel.koert_med ? ` · ${sel.koert_med}` : ''}
                {sel.pr ? <> · <a href={`https://github.com/${o.config.repo}/pull/${sel.pr}`} target="_blank" rel="noreferrer">PR #{sel.pr}</a></> : null}
                {preview && sel.status === 'klar' ? <> · <a href={preview} target="_blank" rel="noreferrer">Preview</a></> : null}
                {sel.version ? ` · v${sel.version}` : ''}
              </div>
              <p style={{ whiteSpace: 'pre-line', margin: 0 }}>{sel.beskrivelse}</p>
              {sel.resume && <div className="panel" style={{ padding: 8, whiteSpace: 'pre-line' }}><b>GPT:</b> {sel.resume}</div>}
              {sel.samtale.map((k, i) => <div key={i} style={{ whiteSpace: 'pre-line' }}><b>{k.af}:</b> {k.tekst} <span className="muted" style={{ fontSize: 11 }}>{when(k.tid)}</span></div>)}

              {sel.status === 'klar' && sel.type === 'udvikling' && (
                <div className="col" style={{ gap: 4 }}>
                  <b>Changelog line (written when you set it live)</b>
                  <input placeholder="Dansk" value={log.da} onChange={(e) => setLog({ ...log, da: e.target.value })} />
                  <input placeholder="English" value={log.en} onChange={(e) => setLog({ ...log, en: e.target.value })} />
                  <input placeholder="RELEASE_LOG (optional, Danish)" value={log.log ?? ''} onChange={(e) => setLog({ ...log, log: e.target.value })} />
                  <label className="row"><input type="checkbox" checked={!!log.newGame} onChange={(e) => setLog({ ...log, newGame: e.target.checked })} /> Requires a new game</label>
                  <div className="row">
                    <button className="small" disabled={busy} onClick={() => void act('edit', { aendringslog: log })}>Save line</button>
                    <button className="small primary" disabled={busy || !log.da || !log.en} onClick={async () => {
                      if (!confirm(`Set #${sel.id} live on cm0102reborn.com? (squash-merge to main with a new version)`)) return;
                      if (await act('edit', { aendringslog: log })) await act('live', {}, 'Set live ✓ – Vercel is deploying');
                    }}>Set live</button>
                  </div>
                </div>
              )}

              {sel.status !== 'live' && (
                <>
                  <textarea rows={3} value={reply} onChange={(e) => setReply(e.target.value)} placeholder={sel.status === 'spoergsmaal' ? 'Answer GPT’s question' : sel.status === 'klar' ? 'Ask for changes (GPT continues on the branch)' : 'Comment'} />
                  <div className="row" style={{ flexWrap: 'wrap' }}>
                    <button className="small" disabled={busy || reply.trim().length < 2} onClick={async () => { if (await act('reply', { tekst: reply })) setReply(''); }}>{['spoergsmaal', 'klar', 'afvist'].includes(sel.status) ? 'Send to GPT' : 'Comment'}</button>
                    {['udkast', 'afvist'].includes(sel.status) && <button className="small primary" disabled={busy} onClick={() => void act('approve', {}, 'Approved – in the queue ✓')}>Approve</button>}
                    {sel.status !== 'afvist' && <button className="small" disabled={busy} onClick={() => confirm(`Reject #${sel.id}?`) && void act('reject')}>Reject</button>}
                  </div>
                </>
              )}
              <details><summary className="muted">Steps ({sel.trin.length})</summary>
                {sel.trin.map((t, i) => <div key={i} style={{ fontSize: 12 }}><span className="muted">{when(t.tid)}</span> {t.tekst}</div>)}
              </details>
            </div>
          )}
        </Panel>
      </div>
    </>
  );
}
