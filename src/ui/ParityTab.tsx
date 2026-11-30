// Admin-fanen "1:1-paritet": læser src/data/parity.json (opdateres af Claude ved hver udgivelse).
import { Panel } from './components';
import data from '../data/parity.json';

type Item = { id: string; title: string; size: string; hours: number; gain: number; status: string; link?: string };
type Area = { id: string; name: string; nameEn: string; weight: number; pct: number; limit?: boolean; status: string; updated: string; items: Item[] };
const D = data as unknown as { updated: string; areas: Area[]; plan: string[]; history: { date: string; pct: number }[] };
const ST: Record<string, string> = { open: 'åben', progress: 'i gang', parked: 'parkeret', done: 'færdig' };
const f1 = (n: number) => (Math.round(n * 10) / 10).toLocaleString('da-DK');
type Row = Item & { area: Area };

export function ParityTab() {
  const areas = D.areas;
  const wsum = areas.reduce((s, a) => s + a.weight, 0) || 1;
  const total = areas.reduce((s, a) => s + a.pct * a.weight, 0) / wsum;
  const rows: Row[] = areas.flatMap((a) => a.items.map((i) => ({ ...i, area: a }))).filter((i) => i.status !== 'done');
  // gevinst i samlede procentpoint: områdets gain * vægt / sum af vægte
  const tg = (i: Row) => (i.gain * i.area.weight) / wsum;
  const value = (i: Row) => tg(i) / Math.max(i.hours, 0.5);
  const byValue = [...rows].sort((a, b) => value(b) - value(a));
  const plan = D.plan.map((id) => rows.find((r) => r.id === id)).filter((r): r is Row => !!r);
  let acc = 0;
  let accGain = 0;
  const hist = D.history;
  const W = 360, H = 90, lo = Math.min(...hist.map((h) => h.pct), total) - 2;
  const x = (i: number) => (hist.length < 2 ? W / 2 : (i / (hist.length - 1)) * W);
  const y = (p: number) => H - ((p - lo) / (100 - lo)) * H;
  return (
    <>
      <Panel title={`1:1-paritet med CM 01/02: ${f1(total)} %`}>
        <p className="muted" style={{ margin: '4px 0 8px' }}>Vægtet skøn (vægte sum {wsum}). Data: src/data/parity.json, opdateret {D.updated}. Claude retter filen ved hver udgivelse – ingen kodeændring.</p>
        <Bar pct={total} big />
        <div style={{ marginTop: 10 }}>
          {areas.map((a) => (
            <div key={a.id} style={{ margin: '8px 0' }}>
              <div><b>{a.name}</b> <span className="muted">/ {a.nameEn}</span> {a.limit ? <span className="muted">· kendt grænse</span> : <>· <b>{a.pct} %</b> <span className="muted">· vægt {a.weight} · opd. {a.updated}</span></>}</div>
              {!a.limit && <Bar pct={a.pct} />}
              <div className="muted" style={{ fontSize: 12 }}>{a.status}</div>
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="Åbne punkter (størst værdi pr. time først)" className="flush">
        <div className="table-wrap"><table className="grid"><thead><tr><th>Punkt</th><th>Område</th><th>Str.</th><th className="num">Timer</th><th className="num">Gevinst (pp total)</th><th className="num">pp/time</th><th>Status</th></tr></thead>
          <tbody>{byValue.map((r) => (
            <tr key={r.id}><td>{r.title}{r.link ? <span className="muted"> · {r.link}</span> : null}</td><td>{r.area.name}</td><td>{r.size}</td><td className="num">{r.hours}</td><td className="num">{f1(tg(r))}</td><td className="num">{f1(value(r))}</td><td>{ST[r.status] ?? r.status}</td></tr>
          ))}</tbody></table></div>
      </Panel>
      <Panel title="Plan (rækkefølge)" className="flush">
        <div className="table-wrap"><table className="grid"><thead><tr><th className="num">#</th><th>Punkt</th><th className="num">Timer</th><th className="num">Kumuleret</th><th className="num">Samlet % efter</th></tr></thead>
          <tbody>{plan.map((r, n) => { acc += r.hours; accGain += tg(r); return (
            <tr key={r.id}><td className="num">{n + 1}</td><td>{r.title}{r.status === 'parked' ? <span className="muted"> (parkeret)</span> : null}</td><td className="num">{r.hours}</td><td className="num">{acc} t</td><td className="num">{f1(Math.min(total + accGain, 100))} %</td></tr>); })}</tbody></table></div>
      </Panel>
      <Panel title="Historik (samlet %)">
        <svg viewBox={`-4 -6 ${W + 8} ${H + 12}`} style={{ width: '100%', maxWidth: 520, height: 120 }}>
          <polyline points={hist.map((h, i) => `${x(i)},${y(h.pct)}`).join(' ')} fill="none" stroke="currentColor" strokeWidth="2" />
          {hist.map((h, i) => <circle key={h.date} cx={x(i)} cy={y(h.pct)} r="3" fill="currentColor" />)}
        </svg>
        <div className="muted" style={{ fontSize: 12 }}>{hist.map((h) => `${h.date}: ${f1(h.pct)} %`).join(' · ')}</div>
      </Panel>
    </>
  );
}

function Bar({ pct, big }: { pct: number; big?: boolean }) {
  return <div style={{ background: 'rgba(128,128,128,.25)', height: big ? 18 : 10, borderRadius: 3, overflow: 'hidden' }}><div style={{ width: `${Math.max(0, Math.min(100, pct))}%`, height: '100%', background: pct >= 90 ? '#3a9d4f' : pct >= 80 ? '#c9a227' : '#c0562b' }} /></div>;
}
