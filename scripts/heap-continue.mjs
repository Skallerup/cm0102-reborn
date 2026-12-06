// Heap-top i hovedtråden under Continue (2 GB Android: Samsung-UA, deviceMemory 2 → dayRunner runMain + telefon-autogem)
//   node heap-continue.mjs <gem> [dage=7] [snap=fil.heapsnapshot ved dag N (SNAPDAY)]
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, createWriteStream } from 'node:fs';
import { chromium } from 'playwright';
const [file, daysS = '7', snapOut] = process.argv.slice(2);
const DAYS = Number(daysS), SNAPDAY = Number(process.env.SNAPDAY ?? 3);
const PORT = Number(process.env.PORT) || 5197;
const URL = `http://localhost:${PORT}/cm0102-reborn/`;
const W = '/Users/martinskallerup/cm0102/.claude/worktrees/agent-ad0f8bdcb8c518f6f';
const server = spawn('npx', ['vite', '--port', String(PORT), '--strictPort'], { cwd: W, stdio: 'ignore', env: { ...process.env, BROWSER: 'none' } });
process.on('exit', () => { try { server.kill(); } catch { /* */ } });
for (let i = 0; i < 80; i++) { try { if ((await fetch(URL)).ok) break; } catch { /* */ } await new Promise((r) => setTimeout(r, 500)); }
const browser = await chromium.launch({ args: ['--js-flags=--expose-gc'] });
const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2.6,
  userAgent: 'Mozilla/5.0 (Linux; Android 13; SM-A135F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36' });
const page = await ctx.newPage();
page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
await page.addInitScript((NODAYMEM) => {
  if (NODAYMEM) globalThis.__noDayMem = true; Object.defineProperty(Navigator.prototype, 'deviceMemory', { get: () => 2, configurable: true });
  localStorage.setItem('cm0102.lang', 'en'); localStorage.setItem('cm0102.forceLogin', '1'); localStorage.setItem('cm-theme', 'retro'); localStorage.setItem('cm0102.mode', 'authentic'); localStorage.setItem('cm0102.db', 'original'); localStorage.setItem('cm0102.engine', 'original'); sessionStorage.setItem('cm0102.play', '1');
}, process.env.NODAYMEM === '1');
await page.route(/\/api\//, (r) => r.fulfill({ json: { mail: true } }));
await page.goto(URL);
await page.waitForSelector('.cxs [data-field=new]', { timeout: 120000 });
const b64 = readFileSync(file).toString('base64');
console.log(await page.evaluate(async (b64) => {
  const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const base = '/cm0102-reborn/src/game/';
  const st = await import(base + 'state.ts'); const sn = await import(base + 'snapshot.ts'); const sv = await import(base + 'save.ts');
  const g = await sn.deserializeState(new Blob([bin]));
  st.setGame(g); sv.upgradeLoaded(); sv.ensureAllNumbers(); sv.repairOldMarket(); sv.repairStaleOffers(); sv.repairFakePlayers();
  return `indlæst ${g.date} dm=${navigator.deviceMemory}`;
}, b64));
await page.waitForSelector('.cx-side', { timeout: 60000 }).catch(() => console.log('ingen .cx-side'));
await page.waitForFunction(() => !!(window.__cm && window.__cm.advance), null, { timeout: 60000 });
await page.waitForTimeout(3000);
const cdp = await ctx.newCDPSession(page);
await cdp.send('HeapProfiler.enable');
await cdp.send('HeapProfiler.collectGarbage');
const bu = await cdp.send('Runtime.getHeapUsage');
console.log(`efter indlæsning (GC): heap ${(bu.usedSize / 1048576).toFixed(0)} MB · ekst ${((bu.backingStorageSize ?? 0) / 1048576).toFixed(0)} MB`);
// heap = V8's JS-heap (som performance.memory.usedJSHeapSize i fejlloggen); ekst = ArrayBuffer-lagre (ønskelisternes 4 KB-sider m.fl.)
const SNAPAT = Number(process.env.SNAPAT ?? 0); let snapped = false;
async function takeSnap(f) {
  const out = createWriteStream(f);
  const h = (m) => out.write(m.chunk); cdp.on('HeapProfiler.addHeapSnapshotChunk', h);
  await cdp.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false });
  cdp.off('HeapProfiler.addHeapSnapshotChunk', h); await new Promise((r) => out.end(r));
  console.log('snapshot →', f);
}
let peak = 0, peakX = 0, peakT = 0, sampling = true;
(async () => { while (sampling) { try { const u = await cdp.send('Runtime.getHeapUsage'); peak = Math.max(peak, u.usedSize); if (SNAPAT && !snapped && u.usedSize > SNAPAT * 1048576 && snapOut) { snapped = true; await takeSnap(snapOut); const a = await cdp.send('Runtime.getHeapUsage'); console.log(`  midt i dagen ved ${MB(u.usedSize)} MB → efter GC ${MB(a.usedSize)} MB`); } peakX = Math.max(peakX, u.backingStorageSize ?? 0); peakT = Math.max(peakT, u.usedSize + (u.backingStorageSize ?? 0)); } catch { /* */ } await new Promise((r) => setTimeout(r, 25)); } })();
const MB = (x) => (x / 1048576).toFixed(0);
for (let d = 1; d <= DAYS; d++) {
  peak = 0; peakX = 0; peakT = 0;
  const r = await page.evaluate(async () => { const date = window.__cm.gs().date; const t = performance.now(); await window.__cm.advance(1); return `${date} ${Math.round(performance.now() - t)} ms`; });
  await new Promise((res) => setTimeout(res, 300));
  await cdp.send('HeapProfiler.collectGarbage');
  const au = await cdp.send('Runtime.getHeapUsage');
  console.log(`dag ${d}: ${r} · top heap ${MB(peak)} / ekst ${MB(peakX)} / sum ${MB(peakT)} MB · efter GC heap ${MB(au.usedSize)} ekst ${MB(au.backingStorageSize ?? 0)} MB`);
  if (snapOut && !SNAPAT && d === SNAPDAY) {
    const out = createWriteStream(snapOut);
    const h = (m) => out.write(m.chunk); cdp.on('HeapProfiler.addHeapSnapshotChunk', h);
    await cdp.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false });
    cdp.off('HeapProfiler.addHeapSnapshotChunk', h); await new Promise((r) => out.end(r));
    console.log('snapshot →', snapOut);
  }
}
sampling = false;
await browser.close(); server.kill(); process.exit(0);
