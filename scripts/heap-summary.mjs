// Kort opsummering af et .heapsnapshot: egen størrelse pr. type/konstruktør (top N) og de største enkeltobjekter med deres første ejer-kæde.
//   node scripts/heap-summary.mjs <fil.heapsnapshot> [top=25]
import { readFileSync } from 'node:fs';
const [file, topS = '25'] = process.argv.slice(2);
const TOP = Number(topS);
// (stort snapshot > 512 MB: tallene læses direkte fra bufferen, kun meta og strengene som JSON)
const buf = readFileSync(file);
const at = (key, from = 0) => { const i = buf.indexOf(key, from); if (i < 0) throw new Error(key); return i + key.length; };
function nums(key) {
  let i = at(key); const out = []; let v = 0, inN = false;
  for (;; i++) { const c = buf[i]; if (c >= 48 && c <= 57) { v = v * 10 + c - 48; inN = true; } else { if (inN) { out.push(v); v = 0; inN = false; } if (c === 93) break; } }
  return Uint32Array.from(out);
}
const metaEnd = at('"nodes":[');
const snap = { snapshot: JSON.parse(buf.subarray(at('"snapshot":'), buf.lastIndexOf(',', metaEnd)).toString().replace(/,\s*$/, '')) };
snap.nodes = nums('"nodes":['); snap.edges = nums('"edges":[');
{ const s0 = at('"strings":') ; let e = buf.length - 1; while (buf[e] !== 93) e--; snap.strings = JSON.parse(buf.subarray(s0, e + 1).toString()); }
const m = snap.snapshot.meta, nf = m.node_fields, ef = m.edge_fields;
const NF = nf.length, EF = ef.length;
const types = m.node_types[0], etypes = m.edge_types[0];
const iT = nf.indexOf('type'), iN = nf.indexOf('name'), iS = nf.indexOf('self_size'), iE = nf.indexOf('edge_count');
const eT = ef.indexOf('type'), eN = ef.indexOf('name_or_index'), eTo = ef.indexOf('to_node');
const { nodes, edges, strings } = snap;
const n = nodes.length / NF;
const agg = new Map();
let total = 0;
for (let i = 0; i < n; i++) {
  const t = types[nodes[i * NF + iT]]; const s = nodes[i * NF + iS]; total += s;
  const k = t === 'object' || t === 'closure' || t === 'native' || t === 'array' ? `${t}:${strings[nodes[i * NF + iN]].slice(0, 50)}` : t;
  const a = agg.get(k) ?? [0, 0]; a[0] += s; a[1]++; agg.set(k, a);
}
console.log(`i alt ${(total / 1048576).toFixed(1)} MB, ${n} knuder`);
for (const [k, [s, c]] of [...agg].sort((a, b) => b[1][0] - a[1][0]).slice(0, TOP)) console.log(`${(s / 1048576).toFixed(1).padStart(7)} MB ${String(c).padStart(9)}  ${k.slice(0, 80)}`);
// første ejer for de største enkeltobjekter
const first = new Uint32Array(n + 1); for (let i = 0, e = 0; i < n; i++) { first[i] = e; e += nodes[i * NF + iE]; } first[n] = edges.length / EF;
const owner = new Int32Array(n).fill(-1), oedge = new Int32Array(n).fill(-1);
for (let i = 0; i < n; i++) for (let e = first[i]; e < first[i + 1]; e++) {
  const to = edges[e * EF + eTo] / NF; const et = etypes[edges[e * EF + eT]];
  if (et === 'weak' || et === 'shortcut') continue;
  if (owner[to] === -1) { owner[to] = i; oedge[to] = e; }
}
// ejer = forælderen på korteste vej fra roden (bredde først, som DevTools' afstand), ikke den første kant i filen
{
  owner.fill(-1); oedge.fill(-1); owner[0] = -2;
  const q = new Int32Array(n); let h = 0, tl = 0; q[tl++] = 0;
  while (h < tl) {
    const i = q[h++];
    for (let e = first[i]; e < first[i + 1]; e++) {
      const et = etypes[edges[e * EF + eT]]; if (et === 'weak' || et === 'shortcut') continue;
      const to = edges[e * EF + eTo] / NF; if (owner[to] !== -1) continue;
      owner[to] = i; oedge[to] = e; q[tl++] = to;
    }
  }
  owner[0] = -1;
}
const ename = (e) => { const et = etypes[edges[e * EF + eT]]; const v = edges[e * EF + eN]; return et === 'element' || et === 'hidden' ? `[${v}]` : strings[v]; };
const big = [...Array(n).keys()].sort((a, b) => nodes[b * NF + iS] - nodes[a * NF + iS]).slice(0, Number(process.env.BIG ?? 12));
for (const i of big) {
  const path = []; let c = i;
  for (let d = 0; d < 8 && owner[c] >= 0; d++) { path.push(`${ename(oedge[c])}<${strings[nodes[owner[c] * NF + iN]].slice(0, 30)}>`); c = owner[c]; }
  console.log(`${(nodes[i * NF + iS] / 1048576).toFixed(1)} MB ${types[nodes[i * NF + iT]]}:${strings[nodes[i * NF + iN]].slice(0, 30)} ← ${path.join(' ← ')}`);
}
// PATHS=n: egen størrelse samlet pr. ejer-sti (de sidste n egenskabsnavne op ad ejer-kæden)
if (process.env.PATHS) {
  const depth = Number(process.env.PATHS); const by = new Map();
  for (let i = 0; i < n; i++) {
    const s = nodes[i * NF + iS]; if (!s) continue;
    if (process.env.NONATIVE && types[nodes[i * NF + iT]] === 'native') continue;
    const names = []; let c = i;
    for (let d = 0; d < 60 && owner[c] >= 0 && names.length < depth; d++) {
      const e = oedge[c]; const et = etypes[edges[e * EF + eT]];
      if (et === 'property' || et === 'context') names.push(strings[edges[e * EF + eN]].slice(0, 24));
      c = owner[c];
    }
    const k = names.reverse().join('.');
    if (process.env.CHAIN && k.endsWith(process.env.CHAIN) && !by.has(k)) {
      const path = []; let c2 = i;
      for (let d = 0; d < 30 && owner[c2] >= 0; d++) { path.push(`${ename(oedge[c2])}<${strings[nodes[owner[c2] * NF + iN]].slice(0, 40)}>`); c2 = owner[c2]; }
      console.log('CHAIN', k, '\n  ' + path.join('\n  '));
    }
    by.set(k, (by.get(k) ?? 0) + s);
  }
  for (const [k, s] of [...by].sort((a, b) => b[1] - a[1]).slice(0, TOP)) console.log(`${(s / 1048576).toFixed(1).padStart(7)} MB  ${k}`);
}
// ROOTP=n: egen størrelse samlet pr. de n egenskabsnavne nærmest roden (hvilken modulvariabel/hvilket felt holder det hele?)
if (process.env.ROOTP) {
  const depth = Number(process.env.ROOTP); const by = new Map();
  for (let i = 0; i < n; i++) {
    const s = nodes[i * NF + iS]; if (!s) continue;
    const names = []; let c = i;
    for (let d = 0; d < 400 && owner[c] >= 0; d++) {
      const e = oedge[c]; const et = etypes[edges[e * EF + eT]];
      if (et === 'property' || et === 'context') names.push(strings[edges[e * EF + eN]].slice(0, 24));
      c = owner[c];
    }
    const k = names.slice(-depth).reverse().join('.');
    // ROOTCHAIN=nøgle: hele kæden fra roden for det første objekt med den nøgle
    if (process.env.ROOTCHAIN === k && !by.has(k)) {
      const path = []; let c2 = i;
      for (let d = 0; d < 400 && owner[c2] >= 0; d++) { path.push(`${ename(oedge[c2])}<${strings[nodes[owner[c2] * NF + iN]].slice(0, 40)}>`); c2 = owner[c2]; }
      console.log('ROOTCHAIN', k, '\n  ' + path.reverse().slice(0, 14).join('\n  '));
      // felterne på knuderne nær roden (hvilken slags objekt er det?)
      const chain = []; let c3 = i; while (owner[c3] >= 0) { chain.push(c3); c3 = owner[c3]; }
      if (process.env.MODNAME) for (const x of chain.slice().reverse()) { if (!/SourceTextModule/.test(strings[nodes[x * NF + iN]])) continue; const seen = new Set(); const q = [[x, 0]]; const urls = []; while (q.length && urls.length < 3) { const [y, d] = q.shift(); if (seen.has(y) || d > 3) continue; seen.add(y); const nm = strings[nodes[y * NF + iN]]; if (/\/src\/|file:/.test(nm)) urls.push(nm.slice(-60)); for (let e = first[y]; e < first[y + 1]; e++) q.push([edges[e * EF + eTo] / NF, d + 1]); } console.log('   modul', urls.join(' | ')); }
      for (const x of chain.reverse().slice(+(process.env.CF ?? 9), +(process.env.CT ?? 13))) { const fs = []; for (let e = first[x]; e < first[x + 1] && fs.length < 25; e++) fs.push(ename(e)); console.log('   felter', strings[nodes[x * NF + iN]].slice(0, 30), ':', fs.join(',')); }
    }
    by.set(k, (by.get(k) ?? 0) + s);
  }
  for (const [k, s] of [...by].sort((a, b) => b[1] - a[1]).slice(0, TOP)) console.log(`${(s / 1048576).toFixed(1).padStart(7)} MB  ${k}`);
}
