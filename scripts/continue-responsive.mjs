// (5/12) Reagerer siden under Continue Game i hovedtråden (telefonerne – ui/dayRunner.ts runMain, sim.ts sliceDay)? Et spil (den originale
// database, Arsenal, frø 1) laves direkte i browseren (Vite-udvikling), og dagene køres med og uden bidder, mens en timer måler den længste tid,
// siden ikke kunne reagere (gap), og hvor mange fremdriftsmeldinger dagen gav.
//   node scripts/continue-responsive.mjs [chromium|webkit] [dage=3] [cpu-throttle=4 (kun chromium)]
import { spawn } from 'node:child_process';
import { chromium, webkit, devices } from 'playwright';

const kind = process.argv[2] ?? 'chromium';
const days = Number(process.argv[3] ?? 3);
const throttle = Number(process.argv[4] ?? 4);
const PORT = Number(process.env.PORT) || 5793;
const URL = `http://localhost:${PORT}/cm0102-reborn/`;
const server = spawn('npx', ['vite', '--port', String(PORT), '--strictPort'], { stdio: 'ignore', env: { ...process.env, BROWSER: 'none' } });
const stop = () => { try { server.kill(); } catch { /* ignorer */ } };
process.on('exit', stop);
for (let i = 0; i < 60; i++) { try { if ((await fetch(URL)).ok) break; } catch { /* venter */ } await new Promise((r) => setTimeout(r, 500)); }

const browser = await (kind === 'webkit' ? webkit : chromium).launch();
const ctx = await browser.newContext({ ...devices[kind === 'webkit' ? 'iPhone 13' : 'Pixel 5'] });
const page = await ctx.newPage();
page.on('pageerror', (e) => console.log('pageerror', e.message));
await page.goto(URL);
await page.waitForTimeout(1500);
const t0 = Date.now();
await page.evaluate(async () => {
  const base = '/cm0102-reborn/src/game/';
  const { createGame } = await import(/* @vite-ignore */ `${base}newgame.ts`);
  const world = await (await fetch('/cm0102-reborn/data/world-original.json')).json();
  const eng = world.nations.findIndex((x) => x.name === 'England');
  const user = world.clubs.find((c) => c[1] === 'Arsenal')[0];
  createGame(world, { managerName: 'Ct', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
}, undefined, { timeout: 0 });
console.log(`${kind}: spillet lavet på ${Math.round((Date.now() - t0) / 1000)} s`);
if (kind === 'chromium' && throttle > 1) {
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle });
  console.log(`CPU ×${throttle} langsommere`);
}
page.setDefaultTimeout(0);
for (const slice of [0, 40]) {
  const r = await page.evaluate(async ([slice, days]) => {
    const { runUntil } = await import(/* @vite-ignore */ '/cm0102-reborn/src/game/sim.ts');
    const { DAY_PROGRESS } = await import(/* @vite-ignore */ '/cm0102-reborn/src/game/dayProgress.ts');
    const { gs } = await import(/* @vite-ignore */ '/cm0102-reborn/src/game/state.ts');
    const out = [];
    for (let d = 0; d < days; d++) {
      let gap = 0, tick = performance.now(), prog = 0;
      DAY_PROGRESS.cb = () => { prog++; };
      const iv = setInterval(() => { const n = performance.now(); gap = Math.max(gap, n - tick); tick = n; }, 10);
      const t = performance.now();
      await runUntil({ maxDays: 1, autoPlay: true, sliceMs: slice || undefined });
      clearInterval(iv); gap = Math.max(gap, performance.now() - tick);
      DAY_PROGRESS.cb = undefined;
      const heap = performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null;
      out.push(`${gs().date} ${Math.round(performance.now() - t)} ms, gap ${Math.round(gap)} ms, faser ${prog}${heap ? `, heap ${heap} MB` : ''}`);
    }
    return out;
  }, [slice, days]);
  console.log(`slice ${slice || 'ingen'}:\n  ${r.join('\n  ')}`);
}
await browser.close();
stop();
process.exit(0);
