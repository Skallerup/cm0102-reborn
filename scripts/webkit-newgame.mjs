// Det klassiske nye-spil-forløb med den originale database (3.9.60, England, Arsenal) + Continue Game i WebKit (Safari "RangeError: Out of memory" 19/11).
// Brug: node scripts/webkit-newgame.mjs [klik på Continue=4] [webkit|chromium|firefox] (firefox: npx playwright install firefox – Android/Firefox-meldingerne)
// Samme trin som scripts/e2e.mjs' klassiske startforløb (dev-server, testkrogen window.__cm).
import { spawn, execSync } from 'node:child_process';
import { webkit, chromium, firefox } from 'playwright';

const conts = Number(process.argv[2] ?? 4);
const kind = process.argv[3] ?? 'webkit';
const PORT = Number(process.env.PORT) || 5194;
const URL = `http://localhost:${PORT}/cm0102-reborn/`;
// PROD=<mappe>: en produktionsbygning (npx vite build --outDir <mappe>) via vite preview – testkrogen findes ikke, så kun DOM'en
const PROD = process.env.PROD;
const server = spawn('npx', PROD ? ['vite', 'preview', '--outDir', PROD, '--port', String(PORT), '--strictPort'] : ['vite', '--port', String(PORT), '--strictPort'], { stdio: 'ignore', env: { ...process.env, BROWSER: 'none' } });
const stop = () => { try { server.kill(); } catch { /* */ } };
process.on('exit', stop);
for (let i = 0; i < 60; i++) { try { if ((await fetch(URL)).ok) break; } catch { /* */ } await new Promise((r) => setTimeout(r, 500)); }
const START_PIDS = execSync('ps -A -o pid=,command=', { encoding: 'utf8', maxBuffer: 1 << 24 }).split('\n').filter((l) => l.includes('ms-playwright')).map((l) => l.trim().split(/\s+/)[0]);
// CH=chromium: Chromium i den nye headless-tilstand (fanernes synlighed som i en rigtig browser – BG=hidden skjuler siden; den gamle headless-shell gør ikke)
// JSHEAP=<MB> (Chromium): V8's heapgrænse pr. isolat (--max-old-space-size) som en lille telefon
const jsArgs = process.env.JSHEAP ? [`--js-flags=--max-old-space-size=${process.env.JSHEAP}`] : [];
const browser = await (kind === 'chromium' ? chromium : kind === 'firefox' ? firefox : webkit).launch({ ...(process.env.CH ? { channel: process.env.CH } : {}), args: [...jsArgs, ...(process.env.HEADED ? ['--window-position=-2400,-2400'] : [])], ...(process.env.HEADED ? { headless: false } : {}) });
// CPU=<faktor> (Chromium): CPU-drosling (CDP Emulation.setCPUThrottlingRate) for siden OG hver Web Worker (som en langsom telefon)
if (process.env.CPU && kind === 'chromium') {
  const rate = Number(process.env.CPU);
  const bs = await browser.newBrowserCDPSession();
  let nThr = 0;
  bs.on('Target.attachedToTarget', (e) => {
    const { sessionId, targetInfo } = e;
    const send = (id, method, params) => bs.send('Target.sendMessageToTarget', { sessionId, message: JSON.stringify({ id, method, params }) }).catch(() => {});
    if (targetInfo.type === 'worker' || targetInfo.type === 'page') { void send(1, 'Emulation.setCPUThrottlingRate', { rate }); nThr++; }
    void send(2, 'Runtime.runIfWaitingForDebugger', {});
  });
  bs.on('Target.receivedMessageFromTarget', (e) => { if (process.env.CPUDEBUG) console.log('  cdp ' + e.message.slice(0, 200)); });
  bs.on('Target.targetCreated', (e) => { if (e.targetInfo.type === 'worker' || e.targetInfo.type === 'page') void bs.send('Target.attachToTarget', { targetId: e.targetInfo.targetId, flatten: false }).catch(() => {}); });
  await bs.send('Target.setDiscoverTargets', { discover: true });
  process.on('exit', () => console.log(`CPU-drosling ×${rate} på ${nThr} mål`));
}
// WHEAP=1 (Chromium): hver Web Workers V8-heap (CDP Runtime.getHeapUsage, uden GC) hvert sekund – arbejdernes top pr. trin (Android: V8's heapgrænse
// gælder hver arbejder for sig; fanens proces rummer dem alle)
const wHeap = new Map(); let wPeak = 0, wPeakAt = '', wHeapPoll = () => 0;
if (process.env.WHEAP && kind === 'chromium') {
  const bs = await browser.newBrowserCDPSession();
  const sess = new Set(); let mid = 100;
  bs.on('Target.attachedToTarget', (e) => { if (e.targetInfo.type !== 'worker') return; sess.add(e.sessionId); void bs.send('Target.sendMessageToTarget', { sessionId: e.sessionId, message: JSON.stringify({ id: 1, method: 'Runtime.runIfWaitingForDebugger' }) }).catch(() => {}); });
  bs.on('Target.detachedFromTarget', (e) => { sess.delete(e.sessionId); wHeap.delete(e.sessionId); });
  bs.on('Target.receivedMessageFromTarget', (e) => { try { const m = JSON.parse(e.message); if (m.result && typeof m.result.usedSize === 'number') wHeap.set(e.sessionId, m.result.usedSize / 1048576); } catch { /* */ } });
  bs.on('Target.targetCreated', (e) => { if (e.targetInfo.type === 'worker') void bs.send('Target.attachToTarget', { targetId: e.targetInfo.targetId, flatten: false }).catch(() => {}); });
  await bs.send('Target.setDiscoverTargets', { discover: true });
  wHeapPoll = (at) => {
    for (const sid of sess) void bs.send('Target.sendMessageToTarget', { sessionId: sid, message: JSON.stringify({ id: ++mid, method: 'Runtime.getHeapUsage' }) }).catch(() => {});
    let sum = 0; for (const v of wHeap.values()) sum += v;
    if (sum > wPeak) { wPeak = sum; wPeakAt = at; }
    return sum;
  };
  process.on('exit', () => console.log(`arbejdernes V8-heap, top (sum over levende arbejdere): ${wPeak.toFixed(0)} MB (${wPeakAt})`));
}
// SLOW=<faktor>: CDP kan ikke drosle Web Workers ("only supported for pages") – fanens proces (hovedtråd + arbejdere) stoppes i stedet
// (SIGSTOP/SIGCONT) i (1 − 1/faktor) af hver 40 ms-periode, så hele fanen kører med 1/faktor af en kerne-tid (en langsom telefon)
let slowT = null, stopSlow = () => {};
const startSlow = (pids) => {
  const f = Number(process.env.SLOW); if (!(f > 1)) return;
  const per = 40, run = per / f;
  const sig = (s) => { for (const p of pids()) { try { process.kill(Number(p), s); } catch { /* */ } } };
  slowT = setInterval(() => { sig('SIGCONT'); setTimeout(() => sig('SIGSTOP'), run); }, per);
  stopSlow = () => { clearInterval(slowT); slowT = null; setTimeout(() => sig('SIGCONT'), run + 5); };
  process.on('exit', () => { clearInterval(slowT); sig('SIGCONT'); });
};
// UA=<user agent>: fx Facebook-appens browser på iPhone (FBAN/FBIOS)
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...(process.env.UA ? { userAgent: process.env.UA } : {}) });
const page = await ctx.newPage();
await page.route(/\/api\//, (r) => r.fulfill({ json: { ok: true, mail: true } }));
const errs = [];
// ALLCON=1: alle konsolbeskeder
page.on('console', (m) => { const t = m.text(); if (process.env.ALLCON && !t.startsWith('ngtrace ')) console.log(`  t ${T()} console.${m.type()}: ${t.slice(0, 600)}`); if (t.startsWith('ngtrace ')) { console.log(`  t ${T()} ${t} fp ${rssNow().toFixed(0)} MB`); return; } if (/memory|fejlede|error|RangeError/i.test(t)) { console.log('  console: ' + t.slice(0, 400)); errs.push(t); } });
page.on('pageerror', (e) => { console.log('PAGEERROR ' + e.message + '\n' + (e.stack ?? '').slice(0, 1200)); errs.push(e.message); });
// TIMELINE: arbejdernes start/slut (hvilket trin toppen ligger i, også når der ikke vises en fremdriftsbjælke)
let nW = 0;
if (process.env.TIMELINE) page.on('worker', (w) => { const k = ++nW; console.log(`  t ${T()} arbejder ${k} start`); w.on('close', () => console.log(`  t ${T()} arbejder ${k} slut`)); });
page.on('crash', () => { console.log('CRASH'); errs.push('crash'); });
await page.addInitScript(() => { localStorage.setItem('cm0102.lang', 'en'); localStorage.setItem('cm0102.forceLogin', '1'); localStorage.setItem('cm-theme', 'retro'); localStorage.setItem('cm0102.mode', 'authentic'); localStorage.setItem('cm0102.db', 'original'); localStorage.setItem('cm0102.engine', 'original'); localStorage.setItem('cm0102.inapp.seen', String(Date.now())); sessionStorage.setItem('cm0102.play', '1'); });
// DBSIZE=normal|maximum: originalens databasestørrelse (ui/dbSize.ts); NGSPLIT=0: spilstarten i én arbejder (startGame.ts newGameStages)
// SLPARTS=n: ønskelisternes klubløkke i n arbejdere (startGame.ts newGameStages)
// NGGAP=ms: pausen mellem to trins arbejdere (startGame.ts PHASE_GAP_MS)
if (process.env.NGGAP) await page.addInitScript((g) => { localStorage.setItem('cm0102.ngGap', g); }, process.env.NGGAP);
if (process.env.DBSIZE || process.env.NGSPLIT || process.env.SLPARTS) await page.addInitScript(([z, sp, sl]) => { if (z) localStorage.setItem('cm0102.dbsize', z); if (sp) localStorage.setItem('cm0102.ngSplit', sp); if (sl) localStorage.setItem('cm0102.ngSlParts', sl); }, [process.env.DBSIZE ?? '', process.env.NGSPLIT ?? '', process.env.SLPARTS ?? '']);
// KEEPLOAD=1: indlæsningens arbejder beholdes til den midlertidige verdens første trin (som før 22/11 – startGame.ts openStartWorld)
if (process.env.TIMELINE) await page.addInitScript(() => { localStorage.setItem('cm0102.ngTrace', '1'); });
if (process.env.KEEPLOAD) await page.addInitScript(() => { localStorage.setItem('cm0102.ngKeepLoad', '1'); });
// MEM=<GB>: navigator.deviceMemory i siden som en telefon (Android Chrome melder 0.25–8; MEM=none fjerner den)
if (process.env.MEM) await page.addInitScript((m) => { Object.defineProperty(Navigator.prototype, 'deviceMemory', { get: () => (m === 'none' ? undefined : Number(m)), configurable: true }); }, process.env.MEM);
// LS=nøgle=værdi,…: ekstra localStorage før start (fx LS=cm0102.ngSafe=1 – den konservative vej efter en NewGameInterrupted)
if (process.env.LS) await page.addInitScript((kv) => { for (const x of kv.split(',')) { const i = x.indexOf('='); if (i > 0) localStorage.setItem(x.slice(0, i), x.slice(i + 1)); } }, process.env.LS);
// NOWORKER=1: uden Web Workers (som når dagens arbejder fejler – alt i hovedtråden)
if (process.env.NOWORKER) await page.addInitScript(() => { Object.defineProperty(window, 'Worker', { value: undefined, configurable: true }); });
// Chromium: hovedtrådens levende V8-heap efter en GC (CDP) ved hvert trin
const cdp = kind === 'chromium' ? await ctx.newCDPSession(page) : null;
// HEAPPROF=<fil-præfiks>: hovedtrådens allokeringsprofil (levende objekter) ved hvert trin (Chromium)
if (cdp && process.env.HEAPPROF) { await cdp.send('HeapProfiler.enable'); await cdp.send('HeapProfiler.startSampling', { samplingInterval: 65536 }); }
let profN = 0;
const saveProf = async () => { if (!cdp || !process.env.HEAPPROF) return; const { profile } = await cdp.send('HeapProfiler.getSamplingProfile'); (await import('node:fs')).writeFileSync(`${process.env.HEAPPROF}-${++profN}.heapprofile`, JSON.stringify(profile)); };
const mainHeap = async () => { await saveProf(); if (!cdp) return ''; await cdp.send('HeapProfiler.collectGarbage'); const u = await cdp.send('Runtime.getHeapUsage'); return ` hovedtråd ${(u.usedSize / 1048576).toFixed(0)} MB`; };
const t0 = Date.now();
// fanens proces (WebKit: WebContent, Chromium: renderer) – største RSS undervejs (hovedtråd + arbejdere i samme proces)
let peakRss = 0, peakAt = '';
// macOS: phys_footprint (med komprimeret hukommelse – RSS falder under pres) via footprint(1); `peak` = processens egen top
const allTabPids = () => execSync('ps -A -o pid=,command=', { encoding: 'utf8', maxBuffer: 1 << 24 }).split('\n').filter((l) => l.includes('ms-playwright') && /WebContent|--type=renderer|-contentproc/.test(l)).map((l) => l.trim().split(/\s+/)[0]);
// (kun denne browsers processer – ældre kørslers kan stadig være i gang med at lukke)
const oldPids = new Set(START_PIDS);
const tabPids = () => allTabPids().filter((x) => !oldPids.has(x));
const foot = (key) => { try { const ps = tabPids(); if (!ps.length) return 0; const out = execSync(`footprint --noCategories -f bytes ${ps.map((x) => `-p ${x}`).join(' ')}`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); const v = [...out.matchAll(new RegExp(`${key}: (\\d+) B`, 'g'))].map((m) => Number(m[1]) / 1048576); lastPer = `${ps.length} pid [${v.map((x) => x.toFixed(0)).join(',')}]`; return Math.max(0, ...v); } catch { return 0; } };
let lastPer = '';
const rssNow = () => foot('phys_footprint');
let phase = 'start';
// TIMELINE=1: fanens footprint hvert sekund med trinnet under fremdriftsbjælken ([data-ng-step])
let ngStep = '', lastPc = '', lastPcT = Date.now(), lastPcStep = ''; const stalls = [];
process.on('exit', () => { const big = stalls.filter((x) => x[2] && x[1] - x[0] >= 5000).map((x) => `${x[3]} ${x[2]}% ${((x[1] - x[0]) / 1000).toFixed(1)} s`); console.log('fremdrift stillestående ≥ 5 s:', big.length ? big.join(' | ') : 'ingen'); });
const stepT = process.env.TIMELINE ? setInterval(() => { page.evaluate(() => (document.querySelector('[data-ng-step]')?.getAttribute('data-ng-step') ?? '') + '|' + (document.querySelector('[role=progressbar]')?.getAttribute('aria-valuenow') ?? '')).then((s) => { const [st, pc] = s.split('|'); ngStep = st; lastPer = pc ? pc + '%' : ''; if (pc && pc !== lastPc) { stalls.push([lastPcT, Date.now(), lastPc, lastPcStep]); lastPc = pc; lastPcT = Date.now(); lastPcStep = st; } }).catch(() => {}); }, 500) : null;
const rssT = setInterval(() => { const r = rssNow(); const wh = wHeapPoll(phase + '/' + ngStep); if (process.env.TIMELINE) console.log(`  t ${T()} ${phase}/${ngStep} fp ${r.toFixed(0)} MB ${lastPer}${wh ? ` wheap ${wh.toFixed(0)} MB` : ''}`); if (r > peakRss) { peakRss = r; peakAt = phase + (ngStep ? '/' + ngStep : ''); } }, Number(process.env.TICK) || 1000);
const T = () => `${((Date.now() - t0) / 1000).toFixed(1)} s`;
let res = 'ok';
try {
  await page.goto(URL);
  if (process.env.SLOW) { let cache = tabPids(); setInterval(() => { cache = tabPids(); }, 2000).unref(); startSlow(() => cache); console.log(`SLOW ×${process.env.SLOW} på ${cache.length} fane-proces(ser)`); }
  await page.waitForSelector('.cxs [data-field=new]', { timeout: 120000 });
  await page.locator('[data-field=database]').click();
  // DB=<data-field-endelse> (standard 3.9.60; modern = 2026/27), CLUB=<klub> (standard Arsenal)
  await page.locator(`[data-field="db-${process.env.DB ?? '3.9.60'}"]`).click();
  await page.waitForSelector('[data-field=new]');
  await page.locator('[data-field=new]').click();
  await page.waitForSelector('.cxs-lrow', { timeout: 120000 });
  await page.waitForTimeout(3000);
  console.log(`Select League(s) ${T()} fp nu ${rssNow().toFixed(0)} MB top ${peakRss.toFixed(0)} MB${await mainHeap()}`); phase = 'preview';
  // ALL=1: alle ligaer (Select All) – den midlertidige verden til Select Team med alle lande (NewGameWorkerFailed 24/11)
  if (process.env.ALL) { await page.locator('.cxs-btn.small').first().click(); await page.waitForTimeout(500); }
  await page.locator('.cx-foot .cx-next').click();
  if (await page.locator('[data-season]').first().waitFor({ timeout: 3000 }).then(() => true).catch(() => false)) await page.locator('.cx-foot .cx-next').click();
  await page.waitForSelector('[data-name=first]', { timeout: 20000 });
  await page.fill('[data-name=first]', 'Mem'); await page.fill('[data-name=second]', 'Test');
  await page.locator('.cx-foot .cx-next').click();
  await page.waitForSelector('[data-nat]');
  await page.locator('.cx-foot .cx-next').click();
  await page.waitForSelector('[data-club]', { timeout: 300000 });
  await page.waitForTimeout(3000); console.log(`Select Team ${T()} fp-top ${peakRss.toFixed(0)} MB (${peakAt}) nu ${rssNow().toFixed(0)} MB${await mainHeap()}`); phase = 'take control';
  // PREVIEWONLY=1: stop ved Select Team (kun den midlertidige verden)
  if (process.env.PREVIEWONLY) throw Object.assign(new Error('previewonly'), { previewOnly: true });
  await page.locator(`[data-club="${process.env.CLUB ?? 'Arsenal'}"]`).click();
  await page.waitForSelector('[data-take]', { timeout: 60000 });
  await page.locator('[data-take]').click();
  await page.waitForSelector('[data-confirm]');
  await page.locator('.cx-foot .cx-next').click();
  const tTC = Date.now();
  // BG=hidden|frozen (Chromium): siden i baggrunden under Take Control – BGAT ms efter klikket i BGMS ms (hidden: en anden fane forrest;
  // frozen: CDP Page.setWebLifecycleState som Chrome Androids frysning af baggrundsfaner). Tiden til spillet er klar skrives til sidst.
  let bgDone = Promise.resolve();
  if (process.env.BG) {
    const at = Number(process.env.BGAT ?? 2000), ms = Number(process.env.BGMS ?? 30000);
    bgDone = (async () => {
      await page.waitForTimeout(at);
      const vis = () => page.evaluate(() => document.visibilityState).catch(() => '?');
      let other = null;
      let win = null;
      if (process.env.BG === 'frozen') await cdp.send('Page.setWebLifecycleState', { state: 'frozen' });
      else if (process.env.BG === 'hfrozen') { other = await ctx.newPage(); await other.bringToFront(); await page.waitForTimeout(500); console.log(`  BG skjult: ${await vis()}`); await cdp.send('Page.setWebLifecycleState', { state: 'frozen' }); }
      else if (process.env.BG === 'min') { win = (await cdp.send('Browser.getWindowForTarget')).windowId; await cdp.send('Browser.setWindowBounds', { windowId: win, bounds: { windowState: 'minimized' } }); }
      else { other = await ctx.newPage(); await other.bringToFront(); }
      console.log(`  BG ${process.env.BG} ved ${T()} (${/frozen/.test(process.env.BG) ? 'frosset' : await vis()})`);
      // sidens egen visibilityState undervejs (frosset: intet svar)
      const pv = setInterval(() => { vis().then((v) => console.log(`  BG ${T()} side: ${v}`)); }, 10000);
      await new Promise((r) => setTimeout(r, ms));
      clearInterval(pv);
      if (process.env.BG === 'frozen') await cdp.send('Page.setWebLifecycleState', { state: 'active' });
      else if (process.env.BG === 'hfrozen') { await cdp.send('Page.setWebLifecycleState', { state: 'active' }); await page.bringToFront(); await other.close(); }
      else if (win !== null) await cdp.send('Browser.setWindowBounds', { windowId: win, bounds: { windowState: 'normal' } });
      else { await page.bringToFront(); await other.close(); }
      console.log(`  BG slut ved ${T()} (${await vis()}) hint: ${await page.evaluate(() => document.querySelector('[data-ng-bg]')?.textContent ?? 'intet').catch(() => '?')}`);
    })();
  }
  if (!process.env.BG) await page.waitForTimeout(3000);
  // hovedtråden UNDER Take Control (Chromium): hvad der stadig holdes, mens det rigtige spil bygges i arbejderne; TCSNAP=<fil>: heap-snapshot dér
  if (cdp && !process.env.BG) {
    console.log(`Take Control (under) ${T()} fp nu ${rssNow().toFixed(0)} MB${await mainHeap()}`);
    if (process.env.TCSNAP) { const fs = await import('node:fs'); const fd = fs.openSync(process.env.TCSNAP, 'w'); const h = (e) => fs.writeSync(fd, e.chunk); cdp.on('HeapProfiler.addHeapSnapshotChunk', h); await cdp.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false }); cdp.off('HeapProfiler.addHeapSnapshotChunk', h); fs.closeSync(fd); }
  }
  await page.waitForSelector('.cx-running', { state: 'detached', timeout: 600000 }).catch(() => {});
  await page.waitForSelector('.cx-side .cx-continue', { timeout: 600000 });
  console.log(`Take Control → spillet klar: ${((Date.now() - tTC) / 1000).toFixed(1)} s`);
  await bgDone;
  await page.waitForTimeout(3000); console.log(`nyt spil ${T()} fp-top ${peakRss.toFixed(0)} MB (${peakAt}) nu ${rssNow().toFixed(0)} MB${await mainHeap()}`); phase = 'continue';
  for (let i = 0; i < conts; i++) {
    const dateNow = () => page.evaluate(() => { try { return window.__cm?.gs?.().date ?? document.querySelector('.cx-date, .cx-top-date')?.textContent ?? '?'; } catch { return '?'; } });
    const d0 = await dateNow();
    await page.waitForSelector('.cx-running', { state: 'detached', timeout: 600000 }).catch(() => {});
    const btn = page.locator('.cx-side .cx-continue').first();
    if (await btn.isDisabled().catch(() => true)) { console.log('Continue er grå – stopper'); break; }
    await btn.click({ timeout: 10000 });
    phase = 'continue ' + (i + 1);
    await page.waitForTimeout(2000);
    await page.waitForSelector('.cx-running', { state: 'detached', timeout: 600000 }).catch(() => {});
    console.log(`Continue ${i + 1}: ${d0} → ${await dateNow()} ${T()} fp-top ${peakRss.toFixed(0)} MB (${peakAt}) nu ${rssNow().toFixed(0)} MB${await mainHeap()}`);
  }
  // SNAP=<fil>: hovedtrådens heap-snapshot til sidst (Chromium) – hvem holder de gamle spil
  if (cdp && process.env.SNAP) {
    const fs = await import('node:fs'); const fd = fs.openSync(process.env.SNAP, 'w');
    cdp.on('HeapProfiler.addHeapSnapshotChunk', (e) => fs.writeSync(fd, e.chunk));
    await cdp.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false });
    fs.closeSync(fd);
  }
} catch (e) { res = 'afbrudt: ' + e.message.split('\n')[0]; console.log('  side: ' + (await page.evaluate(() => document.body.innerText.slice(0, 600)).catch(() => '?')).replace(/\s+/g, ' ')); }
clearInterval(rssT); if (stepT) clearInterval(stepT); stopSlow(); await new Promise((r) => setTimeout(r, 100));
console.log(`phys_footprint_peak (fanens proces): ${foot('phys_footprint_peak').toFixed(0)} MB`);
console.log(`${kind}: fp-top ${peakRss.toFixed(0)} MB (${peakAt}) – ${errs.length ? 'FEJL ' + errs.length : res} (${T()})`);
await browser.close();
stop();
process.exit(0);
