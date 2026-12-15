// Mobilbilleder af ALLE ruter, faner, rullemenuer og dialoger i det klassiske tema (classicMobile.css):
// stående 390×844 (+ liggende 844×390 -L for hovedskærmene) i ~/cm0102-engine/mobile-shots/all/<rute>-<fane>.png.
// Kør: node scripts/mobile-shots-all.mjs [ruter,…]  (uden argument: alle)
import { mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { boot } from './lib/mobileBoot.mjs';

// DB=modern: 2026/27-databasen → mobile-shots/all-2627
const OUT = `${homedir()}/cm0102-engine/mobile-shots/${process.env.DB === 'modern' ? 'all-2627' : 'all'}`;
mkdirSync(OUT, { recursive: true });
const only = process.argv[2] ? process.argv[2].split(',') : null;
const PV = { width: 390, height: 844 }, LV = { width: 844, height: 390 }, DV = { width: 1440, height: 900 };
const clean = (page) => page.evaluate(() => { for (const el of document.querySelectorAll('[data-testid=persist-hint], .acc-toast, [role=status], .toast, [data-toast]')) el.remove(); });
let count = 0;
const overflow = (page) => page.evaluate(() => {
  const W = window.innerWidth, bad = [];
  const clipped = (el) => { for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { const o = getComputedStyle(a).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') return true; } return false; };
  for (const el of document.querySelectorAll('.shell *, .modal *, body > div *')) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && (r.right > W + 1 || r.left < -1) && !clipped(el)) { bad.push((el.className && el.className.baseVal === undefined ? '.' + String(el.className).split(' ')[0] : el.tagName.toLowerCase()) + ':' + Math.round(r.right)); if (bad.length >= 3) break; }
  }
  return bad;
});
const audit = (page) => page.evaluate(() => {
  const out = [], vis = (el) => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
  const sw = document.documentElement.scrollWidth; if (sw > window.innerWidth + 1) out.push('hscroll:' + sw);
  let small = 0, clip = 0; const ex = [];
  for (const el of document.querySelectorAll('.shell button, .shell [role=button], .modal button, .shell select, .shell input:not([type=hidden])')) {
    if (!vis(el)) continue; const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) continue;
    // Menuens usynlige ramme tæller kun, hvis trykkene reelt rammer knappen.
    if (el.matches('.cx-menu-btn') && r.height < 32) {
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      const hits = [-15.5, 0, 15.5].every(dx => [-15.5, 0, 15.5].every(dy => document.elementFromPoint(x + dx, y + dy) === el));
      if (!hits) out.push('cx-menu-btn: trykfelt under 32 px eller dækket');
      continue;
    }
    if (r.height < 30 && r.width > 0) { small++; if (ex.length < 3) ex.push((el.textContent || '').toString().trim().slice(0, 14) + '[' + el.tagName.toLowerCase() + '.' + String(el.className).split(' ').join('.') + ']@' + Math.round(r.height)); }
  }
  for (const el of document.querySelectorAll('.shell *, .modal *')) {
    if (!vis(el) || el.children.length) continue; const cs = getComputedStyle(el);
    if (el.matches('.cx-menu-btn') && cs.overflowX === 'visible') {
      const range = document.createRange(); range.selectNodeContents(el);
      if (range.getBoundingClientRect().width <= el.clientWidth) continue;
    }
    if (el.scrollWidth > el.clientWidth + 2 && (cs.overflowX === 'hidden' || cs.textOverflow === 'ellipsis') && el.textContent.trim().length > 0) { clip++; if (ex.length < 6) ex.push('clip:' + el.textContent.trim().slice(0, 16) + '[' + el.tagName.toLowerCase() + '.' + String(el.className).split(' ').join('.') + '<' + String(el.parentElement.className).split(' ')[0] + ']'); }
  }
  if (small) out.push('small=' + small); if (clip) out.push('clip=' + clip); return out.concat(ex);
});
const shot = async (page, name) => { await clean(page); const ov = await overflow(page); if (ov.length) console.log('OVERFLOW', name, ov.join(' ')); if (process.env.AUDIT) { const a = await audit(page); if (a.length) console.log('AUDIT', name, a.join(' | ')); } await page.waitForTimeout(350); await page.screenshot({ path: `${OUT}/${name}.png` }); count++; console.log(name); };

const { page, go, wait, star, other, mid, nation, staffId, close } = await boot({
  dsf: 2, size: DV,
  onStart: async (pg, name) => { await pg.setViewportSize(PV); await pg.waitForTimeout(500); await shot(pg, name); await pg.setViewportSize(DV); await pg.waitForTimeout(300); },
});

const slug = (x) => String(x).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'x';
const MAIN = new Set(['inbox', 'squad', 'player', 'tactics', 'competitions', 'finance', 'transfers', 'match', 'fixtures', 'club']);
const routes = [
  { name: 'inbox' }, { name: 'squad' }, { name: 'player', id: star }, { name: 'tactics' }, { name: 'training' }, { name: 'fixtures' },
  { name: 'competitions' }, { name: 'competitions', id: 'CL' }, { name: 'international' }, { name: 'intlday' }, { name: 'transfers' }, { name: 'scouting' },
  { name: 'staff' }, { name: 'staff', id: staffId }, { name: 'finance' }, { name: 'club' }, { name: 'club', id: other }, { name: 'board' }, { name: 'assistant' },
  { name: 'history' }, { name: 'clubhistory' }, { name: 'awards' }, { name: 'jobs' }, { name: 'managers' }, { name: 'find' }, { name: 'nations' }, { name: 'leagues' },
  { name: 'nation', id: nation }, { name: 'options' }, { name: 'help' }, { name: 'coefficients' }, { name: 'compare' }, { name: 'fiforules' }, { name: 'press' },
  { name: 'profile' }, { name: 'ranking' }, { name: 'community' }, { name: 'benchmark' }, { name: 'report', id: mid }, { name: 'match', id: mid }, { name: 'matchday' },
];
const tabSel = '.cx-tabrow button, .cx-subrow button, .shell.cx .main .tabs button, .cx-tools .tabs button';
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const baseName = (r, tag) => `${r.name}${r.id !== undefined ? '-' + slug(r.id) : ''}${tag ? '-' + slug(tag) : ''}`;

async function visit(r) {
  if (only && !only.includes(r.name)) return;
  try { await go(r); await page.setViewportSize(PV); await wait(800); } catch (e) { console.log('FEJL rute', r.name, e.message.split('\n')[0]); return; }
  await shot(page, baseName(r, ''));
  if (MAIN.has(r.name)) { await page.setViewportSize(LV); await wait(600); await shot(page, baseName(r, '') + '-L'); await page.setViewportSize(PV); }
  const labels = await page.locator(tabSel).evaluateAll((els) => els.map((e) => (e.textContent || '').trim()).filter(Boolean));
  const seen = new Set();
  for (const lb of labels.slice(0, 14)) {
    if (seen.has(lb)) continue; seen.add(lb);
    try {
      await go(r); await wait(600);
      const b = page.locator(tabSel, { hasText: new RegExp('^' + esc(lb) + '$') }).first();
      if (!(await b.count()) || (await b.isDisabled())) continue;
      await b.click({ timeout: 3000 }); await wait(700);
      await shot(page, baseName(r, lb));
    } catch (e) { console.log('FEJL fane', r.name, lb, e.message.split('\n')[0].slice(0, 80)); }
  }
}
for (const r of routes) await visit(r);

// rullemenuer i værktøjslinjen og titelbjælken
async function drops(r, name) {
  if (only && !only.includes('drops')) return;
  try {
    await go(r); await page.setViewportSize(PV); await wait(800);
    const n = await page.locator('.cx-tools .cx-drop-btn, .cx-title .cx-drop-btn').count();
    for (let i = 0; i < Math.min(n, 6); i++) {
      if (i > 0) { await go({ name: 'inbox' }); await wait(300); } // en åben rullemenu fra forrige runde ligger ellers over nabo-knapperne
      await go(r); await wait(600); await clean(page);
      const b = page.locator('.cx-tools .cx-drop-btn, .cx-title .cx-drop-btn').nth(i);
      const lb = ((await b.textContent()) || '').trim();
      await b.click({ timeout: 3000 }); await wait(450);
      await shot(page, `drop-${name}-${slug(lb)}`);
    }
  } catch (e) { console.log('FEJL drops', name, e.message.split('\n')[0].slice(0, 80)); }
}
for (const [r, nm] of [[{ name: 'squad' }, 'squad'], [{ name: 'tactics' }, 'tactics'], [{ name: 'player', id: star }, 'player'], [{ name: 'competitions' }, 'competitions'], [{ name: 'transfers' }, 'transfers'], [{ name: 'inbox' }, 'inbox'], [{ name: 'fixtures' }, 'fixtures']]) await drops(r, nm);

// dialoger og popups
const dlg = async (name, fn) => {
  if (only && !only.includes('dlg')) return;
  try { await go({ name: 'club' }); await page.keyboard.press('Escape'); { const c = page.locator('.cx-dlg button', { hasText: /^(Cancel|Close|Ok)$/ }); if (await c.count()) await c.first().click(); } await page.setViewportSize(PV); await wait(400); await fn(); await wait(600); await shot(page, `dlg-${name}`); } catch (e) { console.log('FEJL dlg', name, e.message.slice(0, 900)); }
};
const act = async (re) => { await clean(page); await page.locator('.cx-title .cx-drop-btn').last().click(); await wait(300); await page.locator('.cx-drop-pop button', { hasText: re }).first().click(); await wait(700); };
const menu = async (re) => { await go({ name: 'inbox' }); await wait(600); await clean(page);await page.locator('.cx-mob-menu').click(); await wait(300); await page.locator('.cx-mobmenu .cx-drop-btn', { hasText: re }).first().click(); await wait(400); };
await dlg('player-instructions', async () => { await go({ name: 'tactics' }); await wait(700); await page.locator('.cx-tac-row.xi').nth(3).click({ button: 'right' }); });
await dlg('team-instructions', async () => { await go({ name: 'tactics' }); await wait(700); await page.locator('.cx-tools .cx-drop-btn', { hasText: /Tactics/ }).first().click(); await wait(300); await page.locator('.cx-drop-pop button', { hasText: /Team Instr/ }).first().click(); });
await dlg('transfer-bid', async () => { await go({ name: 'player', id: other }); await wait(700); await act(/Approach To Buy/); });
await dlg('offer-contract-role', async () => { await go({ name: 'player', id: star }); await wait(700); await act(/Offer New/); });
await dlg('offer-contract', async () => { await go({ name: 'player', id: star }); await wait(700); await act(/Offer New/); await page.locator('.cx-dlg-foot button.primary').click(); await wait(700); });
await dlg('release-confirm', async () => { await go({ name: 'player', id: star }); await wait(700); await act(/Release/); });
await dlg('transfer-status', async () => { await go({ name: 'player', id: star }); await wait(700); await act(/Transfer Status/); });
await dlg('discipline', async () => { await go({ name: 'player', id: star }); await wait(700); await act(/Disciplin/); });
await dlg('nickname', async () => { await go({ name: 'player', id: star }); await wait(700); await act(/Nickname/); });
await dlg('menu-manager', async () => { await menu(/J\. Smith/); });
await dlg('menu-competitions', async () => { await menu(/Competitions/); });
await dlg('menu-nations', async () => { await menu(/Nations/); });
await dlg('menu-find', async () => { await menu(/Find/); });
await dlg('menu-game-options', async () => { await menu(/Game Options/); });
await dlg('save-game', async () => { await menu(/Game Options/); await page.locator('.cx-drop-pop button', { hasText: /Save/ }).first().click(); });
await dlg('holiday', async () => { await menu(/J\. Smith/); await page.locator('.cx-mobmenu .cx-drop-pop button', { hasText: /Go on Holiday/ }).first().click(); });
await dlg('continue-game', async () => { await go({ name: 'inbox' }); await wait(800); await page.locator('.cx-side .cx-continue').click({ force: true }); });
console.log('ANTAL', count);
await close();
