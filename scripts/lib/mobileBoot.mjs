// Fælles opstart til mobile-shots-all.mjs / desktop-shots.mjs: Vite, nyt spil (original database, Arsenal, fast frø), kamp-forløb og udtagelse.
// boot({ size, startShots }) → { page, go, wait, star, other, mid, nation, staffId, clubId, snapStart, close }
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { chromium } from 'playwright';

export async function boot({ dsf = 2, size = { width: 1440, height: 900 }, onStart = null, club = 'Arsenal' } = {}) {
  const wanted = Number(process.env.PORT) || 5197;
  const portFree = (p) => new Promise((res) => { const s = createServer(); s.once('error', () => res(false)); s.once('listening', () => s.close(() => res(true))); s.listen(p); });
  let PORT = wanted;
  while (!(await portFree(PORT))) PORT += 1;
  const URL = `http://localhost:${PORT}/cm0102-reborn/`;
  const server = spawn('npx', ['vite', '--port', String(PORT), '--strictPort'], { stdio: 'ignore', env: { ...process.env, BROWSER: 'none' } });
  const stop = () => { try { server.kill(); } catch { /* ignorer */ } };
  process.on('exit', stop);
  for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => { stop(); process.exit(1); });
  for (let i = 0; i < 60; i++) { try { if ((await fetch(URL)).ok) break; } catch { /* venter */ } await new Promise((r) => setTimeout(r, 500)); }
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: dsf });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
  await page.route(/\/api\/account\?op=(config|prompt)/, (r) => r.fulfill({ json: r.request().url().includes('op=prompt') ? { ok: true } : { mail: true } }));
  await page.addInitScript(() => { window.__e2eSeed = 4242; localStorage.setItem('cm0102.lang', 'en'); localStorage.setItem('cm0102.forceLogin', '1'); localStorage.setItem('cm-theme', 'retro'); localStorage.setItem('cm0102.mode', 'authentic'); localStorage.setItem('cm0102.db', 'original'); localStorage.setItem('cm0102.engine', 'original'); sessionStorage.setItem('cm0102.play', '1'); });
  const go = (r) => page.evaluate((route) => window.__cmNav(route), r);
  const wait = (ms) => page.waitForTimeout(ms);
  const st = async (name) => { if (onStart) await onStart(page, name); };

  await page.goto(URL);
  await page.waitForSelector('.cxs [data-field=new]');
  await st('start-01-menu');
  await page.locator('[data-field=database]').click();
  await page.locator(process.env.DB === 'modern' ? '[data-field="db-modern"]' : '[data-field="db-3.9.60"]').click();
  await page.locator('[data-field=settings]').click(); await page.waitForSelector('.cxs-settings'); await st('start-settings'); await page.locator('.cx-foot .cx-back').click();
  await page.locator('[data-field=restore]').click(); await page.waitForSelector('[data-saves]'); await st('start-restore'); await page.locator('.cx-foot .cx-back').click();
  await page.waitForSelector('[data-field=new]');
  await page.locator('[data-field=new]').click();
  await page.waitForSelector('.cxs-lrow', { timeout: 120000 });
  await page.locator('.cxs-lrow[data-nation="Denmark"] [data-sl=selected]').click();
  await st('start-02-leagues');
  await page.locator('.cx-foot .cx-next').click();
  if (await page.locator('[data-season]').first().waitFor({ timeout: 3000 }).then(() => true).catch(() => false)) await page.locator('.cx-foot .cx-next').click();
  await page.waitForSelector('[data-name=first]', { timeout: 40000 });
  await page.fill('[data-name=first]', 'J.'); await page.fill('[data-name=second]', 'Smith');
  await st('start-03-name');
  await page.locator('.cx-foot .cx-next').click();
  await page.waitForSelector('[data-nat]'); await st('start-04-nationality');
  await page.locator('.cx-foot .cx-next').click();
  await page.waitForSelector('[data-club]', { timeout: 240000 }); await st('start-05-team');
  await page.locator(`[data-club=${JSON.stringify(club)}]`).click();
  await page.waitForSelector('[data-take]'); await st('start-06-club');
  await page.locator('[data-take]').click();
  await page.waitForSelector('[data-confirm]'); await wait(700); await st('start-07-confirm');
  await page.locator('.cx-foot .cx-next').click();
  await page.waitForFunction(() => { try { return window.__cm.gs().manager.name === 'J. Smith' && !!window.__cm.gs().userClub; } catch { return false; } }, null, { timeout: 240000 });
  await page.waitForFunction(() => !!window.__cmNav, null, { timeout: 60000 });
  await wait(1500);
  const mid = await page.evaluate(async () => { const sim = await import('/cm0102-reborn/src/game/sim.ts'); let r = sim.continueGame(); for (let i = 0; i < 8 && !r.match; i++) r = sim.continueGame(); return r.match ?? null; });
  await page.evaluate(async () => { try { const T = await import('/cm0102-reborn/src/game/tactics.ts'); const g = window.__cm.gs(); const pl = Object.values(g.players).filter((p) => p.club === g.userClub && !p.reserves); const r = T.pickLineup(pl, g.tactic.slots); g.tactic.lineup = r.lineup; g.tactic.bench = r.bench; window.__cm.notify(); } catch (e) { console.log('lineup', e.message); } });
  await wait(500);
  const star = await page.evaluate(() => { const g = window.__cm.gs(); return Object.values(g.players).filter((p) => p.club === g.userClub).sort((a, b) => b.ca - a.ca)[0]?.id; });
  const other = await page.evaluate(() => { const g = window.__cm.gs(); return Object.values(g.players).filter((p) => p.club !== g.userClub && p.club > 0).sort((a, b) => b.ca - a.ca)[10]?.id; });
  const nation = await page.evaluate(() => window.__cm.gs().clubs[window.__cm.gs().userClub].nation);
  const staffId = await page.evaluate(() => Number(Object.keys(window.__cm.gs().staff)[0]));
  const clubId = await page.evaluate(() => window.__cm.gs().userClub);
  return { page, go, wait, star, other, mid, nation, staffId, clubId, close: async () => { await browser.close(); stop(); } };
}
