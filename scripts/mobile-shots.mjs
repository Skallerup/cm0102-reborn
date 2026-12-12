// Mobil-skærmbilleder af det ÆGTE klassiske tema (classicMobile.css): 20 skærme i 390×844 (stående) og 844×390 (liggende, bræt med L).
// Starter Vite, nyt spil (original database, Arsenal), navigerer og gemmer PNG'er i ~/cm0102-engine/mobile-shots/<Bræt>.png.
// Kør: node scripts/mobile-shots.mjs [Bræt,Bræt…]   (uden argument: alle)
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { createServer } from 'node:net';
import { chromium } from 'playwright';

const wanted = Number(process.env.PORT) || 5197;
const portFree = (p) => new Promise((res) => { const s = createServer(); s.once('error', () => res(false)); s.once('listening', () => s.close(() => res(true))); s.listen(p); });
let PORT = wanted;
while (!(await portFree(PORT))) PORT += 1;
const URL = `http://localhost:${PORT}/cm0102-reborn/`;
const OUT = `${homedir()}/cm0102-engine/mobile-shots`;
mkdirSync(OUT, { recursive: true });
const only = process.argv[2] ? process.argv[2].split(',') : null;

const server = spawn('npx', ['vite', '--port', String(PORT), '--strictPort'], { stdio: 'ignore', env: { ...process.env, BROWSER: 'none' } });
const stop = () => { try { server.kill(); } catch { /* ignorer */ } };
process.on('exit', stop);
for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => { stop(); process.exit(1); });
for (let i = 0; i < 60; i++) { try { if ((await fetch(URL)).ok) break; } catch { /* venter */ } await new Promise((r) => setTimeout(r, 500)); }

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
await page.route(/\/api\/account\?op=(config|prompt)/, (r) => r.fulfill({ json: r.request().url().includes('op=prompt') ? { ok: true } : { mail: true } }));
await page.addInitScript(() => { window.__e2eSeed = 4242; localStorage.setItem('cm0102.lang', 'en'); localStorage.setItem('cm0102.forceLogin', '1'); localStorage.setItem('cm-theme', 'retro'); localStorage.setItem('cm0102.mode', 'authentic'); localStorage.setItem('cm0102.db', 'original'); localStorage.setItem('cm0102.engine', 'original'); sessionStorage.setItem('cm0102.play', '1'); });
const go = (r) => page.evaluate((route) => window.__cmNav(route), r);
const wait = (ms) => page.waitForTimeout(ms);

// ---- nyt spil (som e2e.mjs: original DB, Arsenal) ----
await page.goto(URL);
await page.waitForSelector('.cxs [data-field=new]');
await page.locator('[data-field=database]').click();
await page.locator('[data-field="db-3.9.60"]').click();
await page.locator('[data-field=new]').click();
await page.waitForSelector('.cxs-lrow', { timeout: 120000 });
await page.locator('.cxs-lrow[data-nation="Denmark"] [data-sl=selected]').click();
await page.locator('.cx-foot .cx-next').click();
if (await page.locator('[data-season]').first().waitFor({ timeout: 3000 }).then(() => true).catch(() => false)) await page.locator('.cx-foot .cx-next').click();
await page.waitForSelector('[data-name=first]', { timeout: 40000 });
await page.fill('[data-name=first]', 'J.'); await page.fill('[data-name=second]', 'Smith');
await page.locator('.cx-foot .cx-next').click();
await page.waitForSelector('[data-nat]');
await page.locator('.cx-foot .cx-next').click();
await page.waitForSelector('[data-club]', { timeout: 240000 });
await page.locator('[data-club="Arsenal"]').click();
await page.waitForSelector('[data-take]');
await page.locator('[data-take]').click();
await page.waitForSelector('[data-confirm]');
await page.locator('.cx-foot .cx-next').click();
await page.waitForFunction(() => { try { return window.__cm.gs().manager.name === 'J. Smith' && !!window.__cm.gs().userClub; } catch { return false; } }, null, { timeout: 240000 });
await page.waitForFunction(() => !!window.__cmNav, null, { timeout: 60000 });
await wait(1500);

const mid = await page.evaluate(async () => { const sim = await import('/cm0102-reborn/src/game/sim.ts'); let r = sim.continueGame(); for (let i = 0; i < 8 && !r.match; i++) r = sim.continueGame(); return r.match ?? null; });
await page.evaluate(async () => { try { const T = await import('/cm0102-reborn/src/game/tactics.ts'); const g = window.__cm.gs(); const pl = Object.values(g.players).filter((p) => p.club === g.userClub && !p.reserves); const r = T.pickLineup(pl, g.tactic.slots); g.tactic.lineup = r.lineup; g.tactic.bench = r.bench; window.__cm.notify(); } catch (e) { console.log('lineup', e.message); } });
await wait(500);
const P = { width: 390, height: 844 }, L = { width: 844, height: 390 };
const star = await page.evaluate(() => { const g = window.__cm.gs(); const c = g.clubs[g.userClub]; return Object.values(g.players).filter((p) => p.club === g.userClub).sort((a, b) => b.ca - a.ca)[0]?.id; });
const other = await page.evaluate(() => { const g = window.__cm.gs(); return Object.values(g.players).filter((p) => p.club !== g.userClub && p.club > 0).sort((a, b) => b.ca - a.ca)[10]?.id; });

async function shoot(name, size, fn) {
  if (only && !only.includes(name)) return;
  await page.setViewportSize(size);
  await page.evaluate(() => { for (const el of document.querySelectorAll('[data-testid=persist-hint], .acc-toast')) el.remove(); });
  try { await fn(); } catch (e) { console.log(`${name}: FEJL ${e.message.slice(0, 700)}`); }
  // fjern 'kun gemt på denne enhed'-toast og andre flydende beskeder
  await page.evaluate(() => { for (const el of document.querySelectorAll('[data-testid=persist-hint], .acc-toast, [role=status], .toast, [data-toast]')) el.remove(); });
  await wait(500);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log(`${name}.png`);
}
const reset = async () => { await page.keyboard.press('Escape'); await go({ name: 'club' }); await wait(200); };
const clickText = async (sel, re) => { await page.locator(sel, { hasText: re }).first().click(); await wait(300); };

await shoot('Main', P, async () => { await go({ name: 'inbox' }); await wait(800); });
await shoot('Menu', P, async () => { await go({ name: 'inbox' }); await wait(300); await page.evaluate(() => { for (const el of document.querySelectorAll('[data-testid=persist-hint], .acc-toast')) el.remove(); }); await page.locator('.cx-mob-menu').click(); await wait(400); await page.locator('.cx-mobmenu .cx-drop-btn', { hasText: /Smith/ }).first().click(); await wait(500); });
await shoot('MenuCollapsed', P, async () => { await go({ name: 'club' }); await wait(300); await go({ name: 'inbox' }); await page.locator('.cx-mob-menu').click(); await wait(500); });
await shoot('Squad', P, async () => { await go({ name: 'squad' }); await wait(800); });
await shoot('SquadL', L, async () => { await go({ name: 'squad' }); await wait(800); });
await shoot('Player', P, async () => { await go({ name: 'player', id: star }); await wait(800); });
await shoot('PlayerL', L, async () => { await go({ name: 'player', id: star }); await wait(800); });
await shoot('PlayerAction', P, async () => { await go({ name: 'player', id: star }); await wait(500); await page.locator('.cx-title .cx-drop-btn').last().click(); await wait(300); });
await shoot('Tactics', P, async () => { await go({ name: 'tactics' }); await wait(800); });
await shoot('TacticsL', L, async () => { await go({ name: 'tactics' }); await wait(800); });
await shoot('PlayerInstr', P, async () => { await go({ name: 'tactics' }); await wait(500); await page.locator('.cx-tac-row.xi').nth(3).click({ button: 'right' }); await wait(400); });
await shoot('League', P, async () => { await go({ name: 'competitions' }); await wait(800); });
await shoot('Search', P, async () => { await go({ name: 'transfers' }); await wait(800); });
await shoot('NewsL', L, async () => { await go({ name: 'inbox' }); await wait(800); });
await shoot('Respond', P, async () => {
  await page.evaluate(() => { const g = window.__cm.gs(); const p = Object.values(g.players).find((x) => x.club === g.userClub && !x.injury); const buyer = Object.values(g.clubs).find((c) => c.id !== g.userClub && c.league === g.clubs[g.userClub].league); const id = g.nextId.offer++; g.offers.push({ id, player: p.id, buyer: buyer.id, seller: g.userClub, fee: p.value, loan: false, status: 'pending', created: g.date, respondBy: g.date }); g.news.unshift({ id: g.nextId.news++, date: g.date, cat: 'transfer', key: 'transfer.incomingBid', params: { club: buyer.name, player: `${p.first} ${p.last}`.trim(), fee: p.value }, read: false, link: { kind: 'offer', id } }); window.__cm.notify(); });
  await go({ name: 'inbox' }); await wait(800);
  await page.locator('.cx-nrow').first().click(); await wait(400);
  await page.locator('.cx-nbar .cx-respond').click({ timeout: 5000 });
  await page.waitForSelector('.cx-bid-answer', { timeout: 5000 }); await wait(400);
});
const tryClick = async (re) => { const b = page.locator('button, .cx-sbtn', { hasText: re }).first(); if (await b.count()) { await b.click(); await wait(500); return true; } return false; };
const action = async (re) => { await page.locator('.cx-title .cx-drop-btn').last().click(); await wait(300); const it = page.locator('.cx-drop-pop button', { hasText: re }).first(); if (await it.count()) { await it.click(); await wait(600); } };
await shoot('Bid', P, async () => { await go({ name: 'player', id: other }); await wait(500); await action(/Approach To Buy/); });
await shoot('Contract', P, async () => { await go({ name: 'player', id: star }); await wait(500); await action(/Offer New/); });
await shoot('MatchDay', P, async () => { await go({ name: 'matchday' }); await wait(800); });
console.log('match', mid);
await shoot('MatchLive', P, async () => { if (mid) await go({ name: 'match', id: mid }); await wait(1500); await tryClick(/Kick Off/); await wait(6000); });
await shoot('MatchL', L, async () => { await wait(300); });
await shoot('MatchRatings', P, async () => { await tryClick(/Rating/); });
await browser.close();
stop();
