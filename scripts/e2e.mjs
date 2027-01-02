// Ende-til-ende-test i en rigtig browser: klassisk og moderne udseende.
// Starter selv Vite (dev-tilstand, så testkrogene __cm/__cmNav/__cmPick findes), klikker igennem alle hovedskærme,
// tester taktikskærmen (byt spillere, flyt pladser, instruktioner) og spiller en hel kamp.
// Fejler ved sidefejl, tomme skærme eller rå oversættelsesnøgler. Kør: node scripts/e2e.mjs [klassisk|moderne|editor]
// Det moderne udseende er slået fra for nu (src/ui/modernFlag.ts): 'moderne' springes over i standardkørslen og kører kun med `node scripts/e2e.mjs moderne`
// (eller E2E_MODERN=1) – testen slår det til via localStorage cm0102.modern (kun i DEV).
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { createServer } from 'node:net';
import { chromium } from 'playwright';

// PORT=<n>: ønsket port. (2/12) Er den optaget (en anden e2e/udgivelse bruger samme port – ship.sh bruger altid 5760), vælger testen en ledig i stedet
// for at dele den andens Vite: med strictPort døde vores egen server straks, og testen kørte mod den andens – lukkede den, mens vi stadig ventede,
// hang "nyt spil" til tidsgrænsen (≈8 fejlede udgivelser 1/12; arbejderen: "worker: 3/15 [plan] … no message, build ?").
const wanted = Number(process.env.PORT) || 5187;
const portFree = (p) => new Promise((res) => { const s = createServer(); s.once('error', () => res(false)); s.once('listening', () => s.close(() => res(true))); s.listen(p); });
let PORT = wanted;
while (!(await portFree(PORT))) PORT += 1;
if (PORT !== wanted) console.log(`port ${wanted} er optaget – bruger ${PORT}`);
const URL = `http://localhost:${PORT}/cm0102-reborn/`;
const OUT = 'e2e-shots';
const only = process.argv[2];
// E2E_ENGINE=original: den originale database (Arsenal) med originalens kampmotor (gittermotoren) – kun klassisk
const ENGINE_GRID = process.env.E2E_ENGINE === 'original';
// CI (28/11): GitHubs maskine bygger et nyt spil 2–3× langsommere end Mac mini'en (nyt spil klassisk 86 s mod 39 s) – de lange ventetider
// (≥ 20 s: nyt spil, verden, database) ganges med E2E_TIMEOUT_FACTOR (standard 3) i CI; de korte (tjek af, at noget IKKE findes) er urørte
const T = (ms) => ms * Number(process.env.E2E_TIMEOUT_FACTOR ?? (process.env.CI ? 3 : 2));   // (2/12) lokalt ×2: ship.sh kører e2e samtidig med op til ~150 testfiler – 'nyt spil' ramte 120 s under den belastning
mkdirSync(OUT, { recursive: true });

const server = spawn('npx', ['vite', '--config', 'scripts/e2e.vite.ts', '--port', String(PORT), '--strictPort'], { stdio: process.env.E2E_TRACE ? 'inherit' : 'ignore', env: { ...process.env, BROWSER: 'none' } });
const stop = () => { try { server.kill(); } catch { /* ignorer */ } };
process.on('exit', stop);
for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => { stop(); process.exit(1); });
for (let i = 0; i < 60; i++) {
  try { if ((await fetch(URL)).ok) break; } catch { /* venter */ }
  await new Promise((r) => setTimeout(r, 500));
}

const failures = [];
const browser = await chromium.launch();
// rå i18n-nøgler, der er sluppet igennem (fx "pi.holdUp" eller "c.own-goal.1")
const RAW_KEY = /\b(?:c|cl|pi|pih|ti|tih|tac|acc|pitch|ref|sp|match|nav|opt|wx|top)\.[a-z][\w-]*(?:\.[\w-]+)*\b/;

async function run(look) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  // E2E_THROTTLE=4: CPU-throttling som på CI-maskinen (CDP)
  if (process.env.E2E_THROTTLE) await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: Number(process.env.E2E_THROTTLE) });
  // kontoens API findes ikke lokalt: lad som om login kan bruges (spørgsmålet om konto/opdateringsmails efter første sæson)
  const prompts = [];
  await page.route(/\/api\/account\?op=(config|prompt)/, async (r) => {
    if (r.request().url().includes('op=prompt')) { prompts.push(JSON.parse(r.request().postData() ?? '{}').answer); return r.fulfill({ json: { ok: true } }); }
    return r.fulfill({ json: { mail: true } });
  });
  const errors = [];
  page.on('pageerror', (e) => { errors.push(e.message); if (process.env.E2E_STACK) console.error('PAGEERROR', e.stack); });
  await page.addInitScript((seed) => { window.__e2eSeed = seed; }, Number(process.env.E2E_SEED ?? 4242));   // fast frø til nye spil (testkrog; spillere uden krogen får tilfældigt)
  await page.addInitScript(({ theme, grid }) => { localStorage.setItem('cm0102.lang', 'en'); localStorage.setItem('cm0102.forceLogin', '1'); localStorage.setItem('cm-theme', theme); if (theme !== 'retro') localStorage.setItem('cm0102.modern', '1'); localStorage.setItem('cm0102.mode', grid ? 'authentic' : 'extended'); localStorage.setItem('cm0102.db', localStorage.getItem('cm0102.db') ?? (grid ? 'original' : 'modern')); if (grid) localStorage.setItem('cm0102.engine', 'original'); sessionStorage.setItem('cm0102.play', '1'); }, { theme: look === 'klassisk' ? 'retro' : 'club', grid: ENGINE_GRID });
  // NB: ægte CM 01/02 er standard ved nyt spil – testen kører det udvidede spil (træningskampe, pressemøder m.m.)
  const t = (k) => page.evaluate((key) => window.__cm.t(key), k);
  const go = (r) => page.evaluate((route) => window.__cmNav(route), r);
  // venter på testkrogen (window.__cm) – efter genindlæsning/nyt spil sættes den først, når spillet er hentet
  const gs = async (fn, arg) => { await page.waitForFunction(() => !!window.__cm && !!window.__cmNav, null, { timeout: T(30000) }); return page.evaluate(fn, arg); };
  // klassisk taktik (CM 01/02): ændringer er en kladde, der først gemmes med Ok i bundbjælken
  const tacOk = async () => { if (look !== 'klassisk') return; await page.locator('.cx-foot .cx-tac-ok').click(); await page.waitForTimeout(150); };
  // klassisk (CM 01/02): Continue Game venter på trøjenummerlisten (beskeden 4/8) – Respond → Submit → Yes
  let sqnMissingSeen = false;
  const answerSquadNumbers = async () => {
    // før en kamp: spillere uden nummer (Squad Numbers med kun dem) – giv hver et ledigt nummer og Submit
    if (await page.locator('.cx-sqn-list.tall').isVisible().catch(() => false)) {
      // originalens forslag: hver spiller uden nummer har fået et (GK 1/13), talrækkerne 1-25 øverst og 26-50 nederst
      const sug = await page.locator('.cx-sqn-box').first().textContent();
      if (!sug || !(await page.locator('.cx-sqn-posl').count())) throw new Error('Squad Numbers før kampen: forslag/Position(s) mangler');
      const top = (await page.locator('.cx-sqn-strip').first().boundingBox()).y, bot = (await page.locator('.cx-sqn-strip').last().boundingBox()).y;
      if (!(bot > top + 150)) throw new Error('Squad Numbers: talrækken 26-50 står ikke nederst');
      for (let k = 0; k < 5 && await page.locator('.cx-sqn-box:empty').count(); k++) {
        await page.locator('.cx-sqn-n.free:not([disabled])').first().click();
        await page.locator('.cx-sqn-box:empty').first().click();
      }
      sqnMissingSeen = true;
      if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-troejenumre-foer-kamp.png` });
      await page.locator('.cx-foot-btns button.primary').click();
      await page.waitForTimeout(300);
      return true;
    }
    // European Squad (31/8): Respond → Auto → Submit
    if (await gs(() => { const g = window.__cm.gs(); return g.clubs[g.userClub]?.euroDue === g.season; })) {
      if (await page.locator('.cx-eur').isVisible().catch(() => false)) { await page.locator('.cx-eur .cx-sqn-bar .cx-grey').first().click(); if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-european-squad.png` }); if (!(await page.locator('.cx-eur .cx-sqn-box', { hasText: /^\d+$/ }).count())) throw new Error('European Squad: valgte felter skal vise trøjenummer'); await page.locator('.cx-foot-btns button.primary').click(); }
      else if (await page.locator('.cx-respond').isVisible().catch(() => false)) await page.locator('.cx-respond').first().click();
      else return false;
      await page.waitForTimeout(300);
      return true;
    }
    // CM 01/02 (0x782b70 = 2): står nyhedsskærmen på en nyhed, der kræver svar (bud på egen spiller, jobtilbud, rygte, transferønske,
    // venskabskamp …), er Continue Game grå – testen svarer: bud/jobtilbud/rygter/ønsker afvises i tilstanden, ellers Respond (→ Please Confirm)
    if (look === 'klassisk' && await page.locator('.cx-inbox').isVisible().catch(() => false) && await page.locator('.cx-side .cx-continue').isDisabled().catch(() => false)
      && !(await gs(() => { const g = window.__cm.gs(); return g.clubs[g.userClub]?.sqnDue === g.season || g.clubs[g.userClub]?.euroDue === g.season; }))) {
      const fixed = await gs(() => {
        const g = window.__cm.gs(); let k = 0;
        for (const o of g.offers) if (o.status === 'pending' && o.seller === g.userClub) { o.status = 'rejected'; k++; }
        if (g.jobOffers.length) { g.jobOffers.length = 0; k++; }
        for (const n of g.news) if ((n.key === 'cm.rum' || n.key === 'cm.req') && !n.params.ans) { n.params = { ...n.params, ans: 3 }; k++; }
        window.__cm.notify(); return k;
      });
      if (!fixed && await page.locator('.cx-nbar .cx-respond').isVisible().catch(() => false)) await page.locator('.cx-nbar .cx-respond').first().click();
      await page.waitForTimeout(300);
      return true;
    }
    if (!(await gs(() => { const g = window.__cm.gs(); return g.clubs[g.userClub]?.sqnDue === g.season; }))) return false;
    if (await page.locator('.cx-foot-btns button.primary').isVisible().catch(() => false)) await page.locator('.cx-foot-btns button.primary').click();
    else if (await page.locator('.cx-respond').isVisible().catch(() => false)) await page.locator('.cx-respond').first().click();
    else return false;
    await page.waitForTimeout(300);
    return true;
  };
  let n = 0;
  const step = async (name, fn, stepLimitMs) => {
    if (process.env.E2E_STEP && !name.startsWith('nyt spil') && !name.includes(process.env.E2E_STEP)) return;   // E2E_STEP=delstreng: kun de trin (fejlsøgning)
    const before = errors.length;
    const t0 = Date.now();
    try {
      // (25/11) et trin, der hænger (fx page.evaluate uden tidsgrænse), må ikke låse hele udgivelsen: STEP_TIMEOUT_MS (standard 15 min) pr. trin
      let timer;
      const limit = Number(process.env.STEP_TIMEOUT_MS ?? stepLimitMs ?? 900000);
      await Promise.race([fn(), new Promise((_, rej) => { timer = setTimeout(() => rej(new Error(`trinnet hang i over ${Math.round(limit / 1000)} s`)), limit); })]).finally(() => clearTimeout(timer));
      if (errors.length > before) throw new Error(`sidefejl: ${errors.slice(before).join(' | ')}`);
      console.log(`  ✓ ${look}: ${name} (${Date.now() - t0} ms)`);
    } catch (e) {
      { const where = (e.stack ?? '').split('\n').find((l) => l.includes('e2e.mjs'))?.replace(/^.*\(?[^ ]*e2e\.mjs/, 'e2e.mjs').replace(/\)$/, ''); const cl = e.message.split('\n').find((l) => l.includes('waiting for')) ?? ''; if (where) console.log(`    (${where}) ${cl.trim()}`); }
      failures.push(`${look}: ${name}: ${e.message.split('\n')[0]}`);
      console.log(`  ✗ ${look}: ${name}: ${e.message.split("\n")[0]}`); if (process.env.E2E_STACK2) console.log(e.stack);
      await page.screenshot({ path: `${OUT}/${look}-fejl-${++n}.png` }).catch(() => {});
    }
  };
  /** Skærmen skal have indhold og må ikke vise rå nøgler */
  const checkScreen = async (name) => {
    await page.waitForTimeout(350);
    const text = await page.locator('body').innerText();
    if (text.trim().length < 150) throw new Error(`${name}: skærmen er (næsten) tom`);
    const raw = text.match(RAW_KEY);
    if (raw) throw new Error(`${name}: rå oversættelsesnøgle "${raw[0]}"`);
  };

  // klassisk: originalens startmenu og forløb (ClassicStart.tsx): menu → Select League(s) → Enter Name → Select Nationality → Select Team →
  // klubbens trup (Take Control) → Please Confirm → Initialising game data
  if (look === 'klassisk') await step('nyt spil (klassisk startforløb)', async () => {
    await page.goto(URL);
    if (process.env.E2E_TRACE) { const T00 = Date.now(); const ts = () => `+${((Date.now() - T00) / 1000).toFixed(1)}s`; page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) console.log(`    [console ${ts()}] ${m.type()}: ${m.text().slice(0, 300)}`); }); page.on('response', (r) => { if (r.status() >= 400) console.log(`    [http ${ts()}] ${r.status()} ${r.url().slice(0, 200)}`); }); page.on('requestfailed', (r) => console.log(`    [reqfail ${ts()}] ${r.url().slice(0, 200)} ${r.failure()?.errorText}`)); }
    if (process.env.E2E_TRACE) { const T0 = Date.now(); for (const m of ['waitForSelector', 'waitForFunction']) { const o = page[m].bind(page); page[m] = async (...a) => { const t = Date.now(); const r = await o(...a); console.log(`    [trace +${((Date.now() - T0) / 1000).toFixed(1)}s, ${((Date.now() - t) / 1000).toFixed(1)}s] ${m} ${typeof a[0] === 'string' ? a[0] : ''}`); return r; }; } }
    await page.waitForSelector('.cxs [data-field=new]');
    for (const f of ['database', 'editor', 'new', 'quick', 'restore', 'delete', 'network', 'settings', 'opts', 'extras']) if (!(await page.locator(`[data-field="${f}"]`).count())) throw new Error(`startmenuen mangler feltet ${f}`);
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-start-01-menu.png` });
    // databasevalget (øverste venstre felt): udgaver af den originale + 2026/27; vælg den, testen skal bruge
    await page.locator('[data-field=database]').click();
    if ((await page.locator('.cxs-grid.db .cxs-field').count()) < 4) throw new Error('databasevalget har for få valg');
    // Populære spillere pr. databaseudgave
    await page.locator('[data-field=popular]').click();
    await page.waitForSelector('[data-popular] tbody tr td:nth-child(2) .ok');
    const madeira = await page.locator('[data-popular] tbody tr', { hasText: 'Madeira' }).first().innerText();
    if (!madeira.includes('✓')) throw new Error('Populære spillere: Tó Madeira mangler flueben i 3.9.60');
    if (ENGINE_GRID && !(await page.locator('[data-popular] th.on').count())) throw new Error('Populære spillere: den valgte udgave er ikke fremhævet');
    await page.locator('[data-popular-close]').click();
    await page.locator(ENGINE_GRID ? '[data-field="db-3.9.60"]' : '[data-field="db-modern"]').click();
    // gemte spil og indstillinger åbner egne skærme og kan forlades igen
    await page.locator('[data-field=settings]').click(); await page.waitForSelector('.cxs-settings'); await page.locator('.cx-foot .cx-back').click();
    await page.locator('[data-field=restore]').click(); await page.waitForSelector('[data-saves]'); await page.locator('.cx-foot .cx-back').click();
    await page.waitForSelector('[data-field=new]');
    await page.locator('[data-field=new]').click();
    await page.waitForSelector('.cxs-lrow', { timeout: T(60000) });
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-start-02-leagues.png` });
    const own = ENGINE_GRID ? { club: 'Arsenal', nation: 'England' } : { club: 'Brøndby', nation: 'Denmark' };
    if (own.nation !== 'England') await page.locator(`.cxs-lrow[data-nation="${own.nation}"] [data-sl=selected]`).click();
    // (28/11) standardkørslen er en dansk karriere: England (forvalgt efter sproget) fravælges, så Danmark er hovedlandet (start 1/7). Med England
    // først starter spillet 11/7, og Brøndbys venskabskampe før det spilles i forkørslen – trinnene nedenfor (Last Match uden kampe …) forudsætter
    // et spil uden kampe; forkørslen med menneskets kampe dækkes af tests/authentic.test.ts
    if (!ENGINE_GRID && (await page.locator('.cxs-lrow.lg-sel[data-nation="England"]').count())) await page.locator('.cxs-lrow[data-nation="England"] [data-sl=selected]').click();
    if (ENGINE_GRID) await page.locator('.cxs-lrow[data-nation="Denmark"] [data-sl=selected]').click();
    if ((await page.locator('.cxs-lrow.lg-sel').count()) < 1) throw new Error('intet land er valgt');
    // BACKGROUND: et land kan sættes som baggrundsland (kun i baggrunden, ikke spilbart) og fjernes igen; SELECTED gør det spilbart
    const bgRow = page.locator('.cxs-lrow[data-nation="France"]');
    await bgRow.locator('[data-sl=background]').click();
    if ((await bgRow.getAttribute('data-state')) !== 'background') throw new Error('BACKGROUND kan ikke vælges');
    await bgRow.locator('[data-sl=background]').click();
    if ((await bgRow.getAttribute('data-state')) !== 'off') throw new Error('BACKGROUND kan ikke fravælges');
    await bgRow.locator('[data-sl=background]').click();
    if ((await page.locator('.cxs-lrow.lg-sel [data-sl=selected].on').count()) < 1) throw new Error('SELECTED er ikke markeret');
    // som i originalen står den laveste spilbare division kun ved et valgt land med flere end to divisioner (England)
    if (own.nation === 'England' && !(await page.locator('.cxs-lrow.lg-sel[data-nation="England"] .lw').first().innerText()).trim()) throw new Error('laveste division mangler for et valgt land');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-start-02b-leagues-bg.png` });
    await page.locator('.cx-foot .cx-next').click();
    // flere valgte lande (original DB): Select Start Season – skærmen skal fylde vinduet (klassen cxs-season ramte før knapperne)
    if (await page.locator('[data-season]').first().waitFor({ timeout: 3000 }).then(() => true).catch(() => false)) {
      const h = await page.locator('.cxs-season').first().evaluate((el) => el.getBoundingClientRect().height);
      if (h < 400) throw new Error(`Select Start Season er kun ${Math.round(h)} px høj`);
      await page.locator('.cx-foot .cx-next').click();
    }
    await page.waitForSelector('[data-name=first]', { timeout: T(20000) });
    await page.fill('[data-name=first]', 'E2E'); await page.fill('[data-name=second]', 'Tester');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-start-03-name.png` });
    await page.locator('.cx-foot .cx-next').click();
    await page.waitForSelector('[data-nat]');
    if ((await page.locator('.cxs-it.sel').count()) !== 1) throw new Error('ingen forvalgt nationalitet');
    await page.locator('.cx-foot .cx-next').click();
    // Select Team venter på den midlertidige verden (bygges, mens man skriver navn) – baggrundslandet (Frankrig) har ingen spilbare klubber
    await page.waitForSelector('[data-club]', { timeout: T(120000) });
    if (await page.locator('[data-club="Paris Saint-Germain"]').count()) throw new Error('et BACKGROUND-lands klub kan vælges');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-start-06-team.png` });
    await page.locator(`[data-club="${own.club}"]`).click();
    // klubbens ÆGTE skærme: spillets egen trup (SquadClassic), faner og nederste knapper, Take Control i titelbjælken
    await page.waitForSelector('.cx-sq-orig, .cx-sq-cols', { timeout: T(20000) });
    if ((await page.locator('.cx-sq-row, .cx-sq-name').count()) < 11) throw new Error('klubbens trup er tom');
    if ((await page.locator('.cx-tabrow button').count()) < 5) throw new Error('klubbens faner mangler');
    if (!(await page.locator('[data-take]').count())) throw new Error('Take Control mangler i titelbjælken');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-start-07-club.png` });
    await page.locator('.cx-tabrow button', { hasText: /Info/ }).last().click();
    await page.waitForTimeout(400);
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-start-08-info.png` });
    // Back i bundbjælken fører til holdlisten, når der ikke er flere trin i klubbens egen historik
    await page.locator('.cx-foot .cx-back').click();
    if (!(await page.locator('[data-club]').count())) { await page.locator('.cx-foot .cx-back').click(); }
    await page.waitForSelector('[data-teams]');
    await page.locator(`[data-club="${own.club}"]`).click();
    // Take Control → Please Confirm → No (tilbage til klubben) → igen → Yes
    await page.locator('[data-take]').click();
    await page.waitForSelector('[data-confirm]');
    if (!(await page.locator('[data-confirm]').innerText()).includes(own.club)) throw new Error('bekræftelsen nævner ikke klubben');
    if (process.env.SHOTS) { await page.waitForTimeout(700); await page.screenshot({ path: `${OUT}/klassisk-start-09-confirm.png` }); }
    await page.locator('.cx-foot .cx-back').click();
    await page.waitForSelector('[data-teams]');
    await page.locator(`[data-club="${own.club}"]`).click();
    await page.waitForSelector('[data-take]');
    await page.locator('[data-take]').click();
    await page.waitForSelector('[data-confirm]');
    await page.locator('.cx-foot .cx-next').click();
    // indlæsningen vises i skærmens bund med trin og procent; siden må ikke fryse
    const t0 = Date.now();
    await page.waitForSelector('.cx-running .cx-run-bar', { timeout: T(20000) });
    const barW = await page.locator('.cx-running .cx-run-bar').evaluate((el) => el.getBoundingClientRect().width);
    if (barW < 300) throw new Error(`indlæsningsbjælken er kun ${Math.round(barW)} px bred (skal fylde bundbjælken)`);
    await page.screenshot({ path: `${OUT}/${look}-nyt-spil-loader.png` });
    await page.waitForFunction(() => {
      if (document.querySelector('[data-ng-killed]')) throw new Error('Nyt spil afbrudt: siden blev genindlæst under oprettelsen');
      try { return window.__cm.gs().manager.name === 'E2E Tester' && !!window.__cm.gs().userClub; } catch { return false; }
    }, null, { timeout: T(90000) });
    const mgr = await page.evaluate(() => window.__cm.gs().manager.name);
    if (mgr !== 'E2E Tester') throw new Error(`managerens navn blev "${mgr}"`);
    if (ENGINE_GRID) console.log(`    nyt spil: ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  });
  else await step('nyt spil', async () => {
    await page.goto(URL);
    await page.getByRole('button', { name: await t('start.new') }).first().click();
    await page.waitForFunction(() => !!window.__cmPick, null, { timeout: T(30000) });
    await page.getByPlaceholder(await t('start.managerPlaceholder')).fill('E2E Tester');
    // valget af officiel 01/02-database: tre udgaver under den originale – og tilbage til standarddatabasen
    if (look === 'moderne') {
      await page.locator('.db-opt', { hasText: await t('db.original') }).first().click();
      await page.locator('.db-ver-opt').nth(2).click();
      if ((await page.locator('.db-ver-opt').count()) !== 3) throw new Error('versionsvalget mangler');
      if ((await page.evaluate(() => localStorage.getItem('cm0102.dbver'))) !== '3.9.68') throw new Error('3.9.68 blev ikke valgt');
      await page.locator('.db-ver-opt').first().click();
      await page.locator('.db-opt', { hasText: await t('db.modern') }).first().click();
      await page.waitForFunction(() => !!window.__cmPick, null, { timeout: T(30000) });
      await page.waitForTimeout(1500);
    }
    if (!(await page.evaluate((id) => window.__cmPick(id), ENGINE_GRID ? 676 : 1920))) throw new Error('klubben findes ikke');
    await page.getByRole('button', { name: await t('start.begin') }).click();
    // nyt spil kører i en Web Worker med en indlæsningsskærm (NewGameLoader) – siden må ikke fryse
    const t0 = Date.now();
    if (ENGINE_GRID) {
      await page.waitForSelector('.ng-loader .ng-bar span.on', { timeout: T(20000) });
      await page.screenshot({ path: `${OUT}/${look}-nyt-spil-loader.png` });
    }
    await page.waitForFunction(() => { try { return !!window.__cm.gs().userClub; } catch { return false; } }, null, { timeout: T(90000) });
    if (ENGINE_GRID) console.log(`    nyt spil: ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  });

  const star = await gs(() => { const g = window.__cm.gs(); return Object.values(g.players).filter((p) => p.club === g.userClub).sort((a, b) => b.ca - a.ca)[0]?.id; });
  const other = await gs(() => { const g = window.__cm.gs(); return Object.values(g.clubs).find((c) => c.id !== g.userClub && c.league === g.clubs[g.userClub].league)?.id; });
  // ægte CM 01/02 (klassisk): ingen er udtaget fra start (alle blå felter tomme) – Assistant ▸ Assistant Picks udtager holdet
  if (look === 'klassisk') await step('ingen udtaget fra start – Assistant Picks (klassisk)', async () => {
    await go({ name: 'squad' });
    await page.waitForTimeout(400);
    const n0 = await gs(() => { const g = window.__cm.gs(); return g.options.mode === 'authentic' ? g.tactic.lineup.filter(Boolean).length + g.tactic.bench.length : -1; });
    if (n0 > 0) throw new Error(`${n0} spillere er udtaget fra start`);
    if (n0 === 0) {
      if (await page.locator('.cx-selbtn.xi, .cx-selbtn.bench').count()) throw new Error('udtagelsesfelter er farvet fra start');
      await page.locator('.cx-drop-btn', { hasText: /^Assistant/ }).first().click();
      await page.locator('.cx-drop-pop button, .cx-drop-pop .cx-drop-item', { hasText: 'Assistant Picks' }).first().click();
      await page.waitForTimeout(300);
      if ((await gs(() => window.__cm.gs().tactic.lineup.filter(Boolean).length)) !== 11) throw new Error('assistenten udtog ikke 11 spillere');
    }
  });
  const screens = [
    { name: 'inbox' }, { name: 'squad' }, { name: 'player', id: star }, { name: 'tactics' }, { name: 'training' }, { name: 'fixtures' },
    { name: 'competitions' }, { name: 'competitions', id: 'CL' }, { name: 'international' }, { name: 'international', tab: 'fifa' }, { name: 'international', id: await gs(() => window.__cm.gs().clubs[window.__cm.gs().userClub].nation) }, { name: 'transfers' }, { name: 'scouting' }, { name: 'staff' }, { name: 'finance' }, { name: 'club', id: other },
    { name: 'club' }, { name: 'board' }, { name: 'assistant' }, { name: 'history' }, { name: 'awards' }, { name: 'jobs' }, { name: 'managers' },
    { name: 'find' }, { name: 'staff', id: Number(await gs(() => Object.keys(window.__cm.gs().staff)[0])) }, { name: 'nation', tab: 'managers' }, { name: 'nation', tab: 'jobs' }, { name: 'nation', tab: 'transfers' }, { name: 'options' }, { name: 'help' },
  ];
  for (const [i, r] of screens.entries()) await step(`skærm ${r.name}${r.id ? ` (${r.id})` : ''}`, async () => { await go(r); await checkScreen(r.name); if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/${look}-s${String(i).padStart(2, '0')}-${r.name}.png` }); });
  // sammenligning af to spillere åbner kun sammenligningssiden – ikke Assistant-skærmen med dens faner
  await step('sammenligning: kun sammenligningssiden', async () => {
    const ids = await gs(() => { const g = window.__cm.gs(); return Object.values(g.players).filter((p) => p.club === g.userClub).sort((a, b) => b.ca - a.ca).slice(0, 2).map((p) => p.id); });
    await page.evaluate((ids) => { window.__cm.setCompareSlot(0, ids[0]); window.__cm.setCompareSlot(1, ids[1]); }, ids);
    await go({ name: 'compare' });
    await page.waitForSelector('table.grid, .cx-grid, table', { timeout: 5000 });
    const txt = await page.evaluate(() => document.body.innerText);
    for (const bad of ['Opponent report', 'Team suggestion', 'Tactics benchmark']) if (txt.includes(bad)) throw new Error(`sammenligningssiden viser Assistant-fanen "${bad}"`);
    if (!/Compare/.test(txt)) throw new Error('sammenligningssiden mangler overskriften Compare');
  });
  // standardbaggrunden i klassisk = originalens billeder (/original-bg/); nulstil sættet, hvis noget har gemt et andet
  if (look === 'klassisk') await step('baggrund fra originalen', async () => {
    for (const r of [{ name: 'inbox' }, { name: 'squad' }, { name: 'club' }, { name: 'training' }, { name: 'board' }, { name: 'transfers' }, { name: 'find' }]) {
      await go(r);
      await page.waitForFunction(() => document.documentElement.style.getPropertyValue('--cx-photo').includes('/original-bg/'), null, { timeout: 8000 })
        .catch(async () => { throw new Error(`${r.name}: baggrunden er ikke fra /original-bg/ (${await page.evaluate(() => document.documentElement.style.getPropertyValue('--cx-photo'))})`); });
      const ok = await page.evaluate(async () => { const u = document.documentElement.style.getPropertyValue('--cx-photo').match(/url\("?([^")]+)/)?.[1]; return u ? (await fetch(u)).ok : false; });
      if (!ok) throw new Error(`${r.name}: baggrundsbilledet kan ikke hentes`);
    }
  });
  if (look === 'klassisk') await step('competitions-menu', async () => {
    await page.locator('.cx-side .cx-sbtn', { hasText: /^Competitions$/ }).click();
    await page.locator('.cx-drop-subbtn', { hasText: 'World Cup' }).hover();
    await page.locator('.cx-drop-sub button', { hasText: 'FIFA World Cup' }).click();
    await page.waitForSelector('.cx-tbl, .cx-empty');
    await page.screenshot({ path: `${OUT}/klassisk-vm-historie.png` });
    await page.locator('.cx-side .cx-sbtn', { hasText: /^Competitions$/ }).click();
    await page.locator('.cx-drop-subbtn').nth(3).hover();
    await page.screenshot({ path: `${OUT}/klassisk-competitions-menu.png` });
    if (ENGINE_GRID && (await page.locator('.cx-drop-sub button', { hasText: /Coefficient/ }).count())) throw new Error('European-menuen: UEFA-koefficienterne findes ikke i CM 01/02');
    await page.locator('.cx-drop-sub button').first().click();
    await checkScreen('competitions');
  });
  if (look === 'klassisk') await step('nations & clubs-menuen (klassisk)', async () => {
    await page.locator('.cx-side .cx-drop-btn', { hasText: 'Nations' }).first().click();
    await page.locator('.cx-drop-pop button', { hasText: 'Major Clubs' }).first().hover();
    await page.locator('.cx-drop-sub button', { hasText: 'Europe' }).first().click();
    await page.waitForSelector('.cx-nc .cx-nc-row', { timeout: 5000 });
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-nationsclubs.png` });
    for (const tab of ['Nations', 'Under-21s']) { await page.getByRole('button', { name: tab, exact: true }).first().click(); await page.waitForTimeout(100); }
    for (const tab of ['League', 'Non-League', 'Other']) { await page.locator('.cx-subrow button', { hasText: tab }).first().click(); await page.waitForTimeout(100); }
    await page.locator('.cx-nc .cx-nc-row .cx-link').first().click();
    await page.waitForTimeout(300);
    await checkScreen('club fra Nations & Clubs');
  });
  if (look === 'klassisk') await step('staff search (klassisk)', async () => {
    await go({ name: 'transfers' });
    await page.getByRole('button', { name: 'Staff Search', exact: true }).first().click();
    await page.waitForTimeout(300);
    await checkScreen('staff search');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-staffsearch.png` });
  });
  // runde 2 (ejerens billeder 300-309): Last Match uden kampe, målmandsegenskaber, Short List-filtre, spejdere, træning med træk og slip
  if (look === 'klassisk' && ENGINE_GRID) await step('Manager-hubben uden moderne skærme (ægte tilstand)', async () => {
    await go({ name: 'history' });
    await page.waitForTimeout(300);
    const labels = await page.locator('.cx-tabrow button, .cx-subrow button').allInnerTexts();
    for (const bad of ['Profile', 'Jobs', 'Managers', 'Community']) if (labels.some((l) => l.trim().startsWith(bad))) throw new Error(`Manager-hubben viser ${bad}, som ikke findes i CM 01/02`);
    if (!labels.some((l) => /Hall of Fame|Rankings?/i.test(l)) && !labels.some((l) => /History/i.test(l))) throw new Error('Manager-hubben mangler History/Hall of Fame: ' + labels.join('|'));
  });
  if (look === 'klassisk') await step('Club → Transfers: alle View-punkter (klassisk, #28)', async () => {
    await go({ name: 'club', state: { cview: 'transfers' } });
    const want = ['Players In', 'Players Out', 'Future Transfers', 'Loans In', 'Loans Out', 'Staff In', 'Staff Out'];
    for (const w of want) {
      await page.locator('.cx-tools .cx-drop-btn', { hasText: 'View' }).first().click();
      const items = (await page.locator('.cx-drop-pop [role=menuitemcheckbox]').allTextContents()).map((x) => x.replace('✓', '').trim());
      if (items.join('|') !== want.join('|')) throw new Error(`View-menuen på Club → Transfers: ${items.join('|')}`);
      await page.locator('.cx-drop-pop [role=menuitemcheckbox]', { hasText: new RegExp(`^\\s*✓?\\s*${w}$`) }).click();
      const sub = await page.locator('.cx-subtitle[data-ct-view]').textContent();
      if (!sub.startsWith(w)) throw new Error(`Titlen for ${w} er "${sub}"`);
    }
    await page.locator('.cx-tools .cx-drop-btn', { hasText: 'View' }).first().click();
    await page.locator('.cx-drop-pop [role=menuitemcheckbox]', { hasText: 'Future Transfers' }).click();
    if (/Season/.test(await page.locator('.cx-subtitle[data-ct-view]').textContent())) throw new Error('Future Transfers viser en sæson i titlen');
  });
  if (look === 'klassisk') await step('Last Match uden kampe (klassisk)', async () => {
    await go({ name: 'club' });
    await page.waitForTimeout(300);
    const lm = page.locator('.cx-subrow button', { hasText: 'Last Match' });
    if (await lm.isDisabled()) throw new Error('Last Match er grå før første kamp');
    await lm.click();
    await page.waitForSelector('.cx-norecent', { timeout: 3000 });
    const txt = await page.locator('.cx-norecent').innerText();
    if (!/No Recent Matches/i.test(txt) || !/No recent matches have been played/i.test(txt)) throw new Error('forkert tekst: ' + txt.slice(0, 80));
    await page.locator('.cx-onlyok button', { hasText: 'Ok' }).click();
    await page.waitForTimeout(200);
    if (await page.locator('.cx-norecent').count()) throw new Error('Ok lukkede ikke skærmen');
  });
  if (look === 'klassisk') await step('målmandsegenskab i søgningen giver kun målmænd + Short List-filtre + spejder (klassisk)', async () => {
    await go({ name: 'transfers' });
    await page.locator('.cx-greybtn', { hasText: 'Filters' }).first().click();
    await page.locator('.cx-fl-tabs button', { hasText: 'Attributes' }).click();
    for (let i = 0; i < 11; i++) await page.locator('button[aria-label="Reflexes +"]').click();
    await page.locator('.cx-filters .primary').click();
    await page.waitForTimeout(300);
    const pos = await page.locator('.cx-tbl tbody td.c-pos').allInnerTexts();
    if (!pos.length) throw new Error('ingen spillere med Reflexes 12+');
    if (pos.some((x) => x.trim() !== 'GK')) throw new Error('markspillere med høj Reflexes: ' + pos.filter((x) => x.trim() !== 'GK').join(','));
    // Short List kan filtreres som Player Search
    await gs(() => { const g = window.__cm.gs(); const ids = Object.values(g.players).filter((p) => p.club !== g.userClub && p.pos[0] < 20).slice(0, 3).map((p) => p.id); g.shortlist.push(...ids); window.__cm.notify(); });
    await go({ name: 'transfers', state: { tab: 'shortlist' } });
    await page.waitForTimeout(300);
    if (!(await page.locator('.cx-pager-line').innerText()).includes('Players currently on your shortlist')) throw new Error('teksten under Short List mangler');
    const all = await page.locator('.cx-tbl tbody tr').count();
    await page.locator('.cx-greybtn', { hasText: 'Filters' }).first().click();
    await page.locator('.cx-fl-tabs button', { hasText: 'Attributes' }).click();
    for (let i = 0; i < 12; i++) await page.locator('button[aria-label="Handling +"]').click();
    await page.locator('.cx-filters .primary').click();
    await page.waitForTimeout(300);
    if ((await page.locator('.cx-tbl tbody tr').count()) >= all) throw new Error('filteret virker ikke på Short List');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-shortlist-filter.png` });
    // spejder: Assign Scout ▸ Next Opposition → bekræftelsen → opgaven er sat
    await go({ name: 'transfers', state: { tab: 'scout1' } });
    await page.waitForTimeout(300);
    if (!(await page.locator('.cx-pager-line').innerText()).includes('not assigned')) throw new Error('"not assigned" mangler');
    await page.locator('.cx-tools .cx-drop-btn', { hasText: /^Search/ }).first().click();
    await page.locator('.cx-drop-pop >> text=Assign Scout').first().hover();
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-scout-menu.png` });
    if (ENGINE_GRID) {
      // CM 01/02 (0x808690): Assign Scout ▸ Club, Next Opposition, Youth Players, Nation ▸, Region ▸ (de 14 regioner)
      for (const it of ['Club', 'Next Opposition', 'Youth Players', 'Nation', 'Region']) if (!(await page.locator('.cx-drop-pop', { hasText: it }).count())) throw new Error(`Assign Scout ▸ ${it} mangler`);
    }
    await page.locator('.cx-drop-pop >> text=Next Opposition').first().click();
    // (28/11) originalens logik på alle CM-databaser i ægte tilstand (også 2026/27): ingen bekræftelse
    if (await gs(() => window.__cm.gs().dbKind === 'cm0102' && window.__cm.gs().options.mode === 'authentic')) {
      // originalen sætter opgaven straks (0x80ee1c) – ingen bekræftelse
      await page.waitForTimeout(300);
      if (await page.locator('.cx-confirm').count()) throw new Error('Next Opposition: originalen spørger ikke');
    } else {
      await page.waitForSelector('.cx-confirm', { timeout: 3000 });
      if (!(await page.locator('.cx-confirm').innerText()).includes('Assign scout')) throw new Error('bekræftelsen mangler');
      await page.locator('.cx-confirm button.primary').click();
      await page.waitForTimeout(300);
    }
    const asg = await gs(() => Object.values(window.__cm.gs().staff).find((x) => x.club === window.__cm.gs().userClub && x.role === 'scout')?.assignment?.kind);
    if (asg !== 'nextOpp') throw new Error('spejderen blev ikke tildelt: ' + asg);
    if (ENGINE_GRID) {
      // original DB i ægte tilstand: en tildelt spejder har Recall Scout; Assign Scout → Club åbner Nations & Clubs → "Send scout to watch all … matches ?"
      const scoutAsg = () => gs(() => Object.values(window.__cm.gs().staff).filter((x) => x.club === window.__cm.gs().userClub && x.role === 'scout').sort((a, b) => a.id - b.id)[0]?.assignment?.kind ?? null);
      await page.locator('.cx-tools .cx-drop-btn', { hasText: /^Search/ }).first().click();
      await page.locator('.cx-drop-pop >> text=Recall Scout').first().click();
      await page.waitForTimeout(300);
      if ((await scoutAsg()) !== null) throw new Error('Recall Scout kaldte ikke spejderen hjem');
      await page.locator('.cx-tools .cx-drop-btn', { hasText: /^Search/ }).first().click();
      await page.locator('.cx-drop-pop >> text=Assign Scout').first().hover();
      await page.locator('.cx-drop-pop >> text=/^Club$/').first().click();
      await page.waitForSelector('.cx-nc-row', { timeout: 3000 });
      await page.locator('.cx-nc-row .cx-link').nth(1).click();
      await page.waitForSelector('.cx-confirm', { timeout: 3000 });
      if (!(await page.locator('.cx-confirm').innerText()).includes('Send scout to watch all')) throw new Error('"Send scout to watch all … matches ?" mangler');
      await page.locator('.cx-confirm button.primary').click();
      await page.waitForTimeout(300);
      if ((await scoutAsg()) !== 'club') throw new Error('spejderen blev ikke sendt til klubben');
      if (!/Scout \w\.\S+ assigned to/.test(await page.locator('.cx-pager-line').innerText())) throw new Error('linjen "Scout L.Kershaw assigned to …" mangler');
      if (!(await page.locator('.cx-tbl thead', { hasText: 'Rec' }).count())) throw new Error('kolonnen Rec mangler');
      if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-scout-klub.png` });
      // Recall → Assign Scout ▸ Nation ▸ Frankrig (0x7ae9c0, cmScoutAsg.ts): "assigned to France", listens tabel af franske spillere, og
      // på rapportdagen nyheden "French search started" (0x1389)
      await page.locator('.cx-tools .cx-drop-btn', { hasText: /^Search/ }).first().click();
      await page.locator('.cx-drop-pop >> text=Recall Scout').first().click();
      await page.waitForTimeout(300);
      await page.locator('.cx-tools .cx-drop-btn', { hasText: /^Search/ }).first().click();
      await page.locator('.cx-drop-pop >> text=Assign Scout').first().hover();
      // (undermenuens knap har pilen › i teksten – derfor ikke text=/^Nation$/)
      await page.locator('.cx-drop-pop .cx-drop-subbtn', { hasText: /^\s*Nation\b/ }).first().hover();
      await page.locator('.cx-drop-sub button', { hasText: /^\s*France\s*$/ }).first().click();
      await page.waitForTimeout(500);
      if ((await scoutAsg()) !== 'nation') throw new Error('Assign Scout ▸ Nation: opgaven blev ikke sat');
      if (await page.locator('.cx-confirm').count()) throw new Error('Assign Scout ▸ Nation: originalen spørger ikke');
      if (!/Scout \w\.\S+ assigned to France/.test(await page.locator('.cx-pager-line').innerText())) throw new Error('linjen "Scout … assigned to France" mangler');
      const rows = await gs(() => { const g = window.__cm.gs(); const s = Object.values(g.staff).filter((x) => x.club === g.userClub && x.role === 'scout').sort((a, b) => a.id - b.id)[0]; return g.cmScoutAsg?.[s.id]?.tab.length ?? -1; });
      if (rows < 1) throw new Error('spejderlisten (0x7b0050) er tom');
      // 0x7af160: Scout #n viser kun rapporterede poster – tom ved ny opgave; spillerne kommer på listen efterhånden som 0x7b3e20 rapporterer
      if ((await page.locator('.cx-tbl tbody tr').count()) > 0) throw new Error('Scout #1 viser spillere, før spejderen har rapporteret');
      const shown = () => gs(() => { const g = window.__cm.gs(); const s = Object.values(g.staff).filter((x) => x.club === g.userClub && x.role === 'scout').sort((a, b) => a.id - b.id)[0]; return (g.cmScoutAsg?.[s.id]?.tab ?? []).filter((r) => !(r.f & 1)).length; });
      for (let i = 0; i < 20 && (await shown()) < 1; i++) await gs(() => window.__cm.advance(1));
      if ((await shown()) < 1) throw new Error('spejderen har ikke rapporteret efter 20 dage');
      await page.waitForTimeout(500);
      if ((await page.locator('.cx-tbl tbody tr').count()) < 1) throw new Error('Scout #1 viser ikke de rapporterede spillere');
      if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-scout-nation.png` });
    }
  });
  if (look === 'klassisk' && ENGINE_GRID) await step('stabsprofilen og Approach To Sign (klassisk, original DB)', async () => {
    // en træner fra databasen i en anden klub, som kan blive træner hos os – og som vil forhandle (Offer Contract 0x4e06e0, cmStaffInterestedIn)
    const sid = await gs(() => { const g = window.__cm.gs(); const xs = Object.values(g.staff).filter((s) => s.cmId !== undefined && s.club && s.club !== g.userClub && s.role === 'coach' && s.dob < '1970'); return (xs.find((s) => window.__cm.cmStaffInterestedIn?.(g, s, 'coach')) ?? xs[0])?.id; });
    if (!sid) throw new Error('ingen træner fra databasen');
    await go({ name: 'staff', id: sid });
    await page.waitForTimeout(300);
    for (const l of ['Profile', 'Injuries & Bans', 'Contract', 'Transfer', 'History']) if (!(await page.locator('.tabs button, .cx-tabrow button', { hasText: l }).count())) throw new Error(`stabsprofilen mangler fanen ${l}`);
    const prof = await page.locator('.cx-staffp').innerText();
    for (const l of ['Born', 'Coaching Style', 'Preferred Formation', 'Preferred Style', 'Judging Player Ability']) if (!prof.includes(l)) throw new Error(`Profile mangler ${l}`);
    await page.locator('.tabs button, .cx-tabrow button', { hasText: 'Contract' }).first().click(); await page.waitForTimeout(200);
    if (!(await page.locator('.cx-staffp').innerText()).includes('Bonuses')) throw new Error('Contract mangler Bonuses');
    await page.locator('.tabs button, .cx-tabrow button', { hasText: 'Transfer' }).first().click(); await page.waitForTimeout(200);
    if (!(await page.locator('.cx-staffp').innerText()).includes('Fluent Languages')) throw new Error('Transfer mangler Fluent Languages');
    await page.locator('.tabs button, .cx-tabrow button', { hasText: 'History' }).first().click(); await page.waitForTimeout(200);
    if (!(await page.locator('.cx-staffp').innerText()).includes('Achievements')) throw new Error('History mangler Achievements');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-stabsprofil.png` });
    // Action ▾ Approach To Sign → Set Role At Club → Offer Contract → "Offer contract to … ?" Yes
    await page.locator('.cx-act .cx-drop-btn').first().click();
    const acts = await page.locator('.cx-drop-pop').last().innerText();
    if (!/Approach To Sign/.test(acts) || !/Create Manager Note/.test(acts)) throw new Error(`Action-menuen: ${acts}`);
    await page.locator('.cx-drop-pop >> text=Approach To Sign').first().click();
    await page.waitForSelector('.cx-st-role', { timeout: 3000 });
    await page.locator('.cx-st-role', { hasText: 'Coach' }).first().click();
    await page.locator('.cx-dlg-foot button.primary').click();
    await page.waitForSelector('.cx-staff-neg', { timeout: 3000 });
    if (!(await page.locator('.cx-staff-neg').innerText()).includes('Your board will allow wages up to')) throw new Error('Offer Contract mangler lønloftet');
    // lønnen og Signing On Fee er rullelister som spillernes (0x4e2280 id 7/8 og 25): vælg det første beløb i lønlisten
    if ((await page.locator('.cx-staff-neg .cx-neg-val .cx-drop-btn').count()) < 2) throw new Error('Offer Contract mangler rullelisterne');
    await page.locator('.cx-staff-neg .cx-neg-val .cx-drop-btn').first().click();
    await page.locator('.cx-drop-pop').last().locator('[role=menuitemcheckbox]').first().click();
    await page.locator('.cx-staff-neg .cx-dlg-foot button.primary').click();
    if (!(await page.locator('.cx-staff-neg').innerText()).includes('Offer contract to')) throw new Error('"Offer contract to … ?" mangler');
    await page.locator('.cx-staff-neg .cx-dlg-foot button.primary').click();
    await page.waitForTimeout(300);
    const n = await gs((id) => (window.__cm.gs().cmStaffOffers ?? []).filter((o) => o.staff === id).length, sid);
    if (n !== 1) throw new Error('kontrakttilbuddet blev ikke sendt');
  });
  if (look === 'klassisk' && ENGINE_GRID) await step('egen stab: Offer New Contract og Terminate Contract (0x870650)', async () => {
    // ejerens fejl 21/11: egen spejder havde kun "Fire" – originalen har Offer New Contract (→ Set Role At Club → Offer Contract) og Terminate Contract
    const sid = await gs(() => { const g = window.__cm.gs(); return Object.values(g.staff).find((s) => s.club === g.userClub && s.role === 'scout')?.id; });
    if (!sid) throw new Error('ingen egen spejder');
    await go({ name: 'staff', id: sid });
    await page.waitForTimeout(300);
    await page.locator('.cx-act .cx-drop-btn').first().click();
    const acts = await page.locator('.cx-drop-pop').last().innerText();
    if (!/Offer New Contract/.test(acts) || !/Terminate Contract/.test(acts) || /\bFire\b/.test(acts)) throw new Error(`Action-menuen (egen stab): ${acts}`);
    await page.locator('.cx-drop-pop >> text=Offer New Contract').first().click();
    await page.waitForSelector('.cx-st-role', { timeout: 3000 });
    await page.locator('.cx-st-role', { hasText: 'Scout' }).first().click();
    await page.locator('.cx-dlg-foot button.primary').click();
    await page.waitForSelector('.cx-staff-neg', { timeout: 3000 });
    if (!(await page.locator('.cx-staff-neg').innerText()).includes('Your board will allow wages up to')) throw new Error('Offer New Contract mangler lønloftet');
    await page.locator('.cx-staff-neg .cx-dlg-foot button.primary').click();
    await page.locator('.cx-staff-neg .cx-dlg-foot button.primary').click();
    await page.waitForTimeout(300);
    const n = await gs((id) => (window.__cm.gs().cmStaffOffers ?? []).filter((o) => o.staff === id && o.club === window.__cm.gs().userClub).length, sid);
    if (n !== 1) throw new Error('fornyelsestilbuddet blev ikke sendt');
  });
  if (look === 'klassisk' && ENGINE_GRID) await step('egen stab: Terminate Contract uden kompensation (0x4e53e0 → 0x8c1af0 arg 1)', async () => {
    const sid = await gs(() => { const g = window.__cm.gs(); return Object.values(g.staff).find((s) => s.club === g.userClub && s.role === 'coach')?.id; });
    if (!sid) throw new Error('ingen egen træner');
    const bal = await gs(() => window.__cm.gs().clubs[window.__cm.gs().userClub].balance);
    await go({ name: 'staff', id: sid });
    await page.waitForTimeout(300);
    await page.locator('.cx-act .cx-drop-btn').first().click();
    await page.locator('.cx-drop-pop >> text=Terminate Contract').first().click();
    const q = page.getByText(/contract \?/).first();
    await q.waitFor({ timeout: 3000 });
    if (/compensation/i.test(await q.innerText())) throw new Error('Terminate Contract viser kompensation');
    await page.getByRole('button', { name: 'Yes' }).last().click();
    await page.waitForTimeout(300);
    const after = await gs((id) => { const g = window.__cm.gs(); return { club: g.staff[id].club, bal: g.clubs[g.userClub].balance }; }, sid);
    if (after.club !== 0) throw new Error('træneren blev ikke afskediget');
    if (after.bal !== bal) throw new Error(`saldoen ændrede sig ved Terminate Contract: ${bal} → ${after.bal}`);
  });
  // den originale database i ægte tilstand: originalens træningsskærm (TrainingCm.tsx) – skemaer, Edit, tildeling, Ok
  const cmTrain = () => gs(() => { const g = window.__cm.gs(); return g.dbKind === 'cm0102' && g.options.mode === 'authentic'; });   // (28/11) også 2026/27 (TrainingClassic.tsx cmBodyOn – 'Altid som originalen')
  if (look === 'klassisk') await step('træning som CM 01/02: opret/ændr skema, tildel spillere, Ok', async () => {
    if (!(await cmTrain())) return;
    await go({ name: 'training' });
    await page.waitForSelector('.cx-tabrow button:has-text("Overview")', { timeout: 5000 });
    const top = (txt) => page.locator('.cx-tabrow button', { hasText: txt }).first();
    const sub = (txt) => page.locator('.cx-subrow button', { hasText: txt }).first();
    for (const l of ['No Training (', 'General (', 'Fitness (', 'Shooting (']) if (!(await top(l).count())) throw new Error(`fanen ${l}…) mangler`);
    for (const l of ['Skill (', 'Tactics (', 'Gk (', 'Unused']) if (!(await sub(l).count())) throw new Error(`den nederste fane ${l} mangler`);
    if (!(await page.locator('.cx-ts-sched').isDisabled())) throw new Error('Schedule skal være grå på Overview');
    const n = async (loc) => Number((await loc.innerText()).match(/\((\d+)\)/)?.[1] ?? -1);
    const rows = page.locator('.cx-tbl tbody tr');
    // træk en spiller til Fitness
    const fit0 = await n(top('Fitness ('));
    await rows.nth(2).dragTo(top('Fitness ('));
    if ((await n(top('Fitness ('))) !== fit0 + 1) throw new Error('træk til Fitness flyttede ikke spilleren');
    // rækkens skemaknap → Tactics
    const tac0 = await n(sub('Tactics ('));
    await rows.nth(4).locator('.cx-ts-row .cx-drop-btn').click();
    await page.locator('.cx-drop-pop button', { hasText: 'Tactics' }).first().click();
    if ((await n(sub('Tactics ('))) !== tac0 + 1) throw new Error('rækkens skemamenu flyttede ikke spilleren');
    // View ▾ → Attributes, og Attributes ▾ (kun i egenskabsvisningen): kolonnerne skifter pr. gruppe, Value står til sidst
    if (await page.locator('.cx-ts-attrs').count()) throw new Error('Attributes-menuen skal kun vises i egenskabsvisningen');
    await top('General (').click();
    const heads = async () => (await page.locator('.cx-tbl thead th').allInnerTexts()).map((x) => x.trim()).filter(Boolean);
    const viewBtn = page.locator('.cx-drop-btn', { hasText: /^\s*View/ }).first();
    await viewBtn.click();
    await page.locator('.cx-drop-pop button', { hasText: 'Attributes' }).first().click();
    await page.waitForSelector('.cx-ts-attrs', { timeout: 3000 });
    const phys = await heads();
    if (phys.join(',') !== 'Inf,Name,Acc,Agi,Bal,Hea,Jum,Pac,Sta,Str,Tec,Value') throw new Error(`Physical-kolonnerne er ${phys.join(',')}`);
    if (!(await page.locator('.cx-tbl td[class*="col-acceleration"] span[class^="cx-tn-"]').count())) throw new Error('egenskabstallene har ingen træningsfarve');
    await page.locator('.cx-ts-attrs .cx-drop-btn, .cx-ts-attrs').first().click();
    if (!(await page.locator('.cx-drop-pop button', { hasText: 'Goalkeeping' }).count())) throw new Error('Attributes-menuen har ikke Goalkeeping');
    for (const l of ['Physical', 'Mental', 'Goalkeeping', 'Defensive', 'Attacking']) if (!(await page.locator('.cx-drop-pop button', { hasText: l }).count())) throw new Error(`Attributes-menuen mangler ${l}`);
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-traening-attributter.png` });
    await page.locator('.cx-drop-pop button', { hasText: 'Mental' }).click();
    const ment = await heads();
    if (ment.join(',') !== 'Inf,Name,Agg,Ant,Bra,Dec,Det,Inf,Ref,Tea,Wor,Value') throw new Error(`Mental-kolonnerne er ${ment.join(',')}`);
    await viewBtn.click();
    await page.locator('.cx-drop-pop button', { hasText: 'General' }).first().click();
    await top('Overview').click();
    // et eget skema på den første Unused-plads: Edit → navn og intensiteter
    await sub('Unused').click();
    if (await page.locator('.cx-ts-sched').isDisabled()) throw new Error('Schedule er grå på et skema');
    await page.locator('.cx-ts-edit').click();
    await page.waitForSelector('.cx-ts-dlg', { timeout: 3000 });
    await page.locator('.cx-ts-dlg .cx-ts-name').fill('E2E Plan');
    await page.locator('.cx-ts-dlg button[data-area="0"][data-lv="50"]').click();
    await page.locator('.cx-ts-dlg button[data-area="2"][data-lv="25"]').click();
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-traening-edit.png` });
    await page.locator('.cx-ts-editok').click();
    if (!(await sub('E2E Plan (0)').count())) throw new Error('det nye skema står ikke på fanen');
    // tildel en spiller til det nye skema (træk fra Overview)
    await top('Overview').click();
    await rows.nth(6).dragTo(sub('E2E Plan'));
    if (!(await sub('E2E Plan (1)').count())) throw new Error('spilleren kom ikke på det nye skema');
    // Save As (localStorage) og menuens gemte skema
    await sub('E2E Plan').click();
    await page.locator('.cx-ts-sched').click();
    await page.locator('.cx-drop-pop button', { hasText: 'Save As' }).click();
    await page.locator('.cx-dlg-input').fill('e2e-plan');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(200);
    await page.locator('.cx-ts-sched').click();
    if (!(await page.locator('.cx-drop-pop button', { hasText: 'e2e-plan' }).count())) throw new Error('det gemte skema står ikke i Schedule-menuen');
    await page.keyboard.press('Escape');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-traening-skema.png` });
    // intet er gemt i spillet før Ok
    if ((await gs(() => window.__cm.gs().clubs[window.__cm.gs().userClub].cmSched?.[8]?.t)) === 8) throw new Error('skemaet blev gemt før Ok');
    await page.locator('.cx-ts-ok').click();
    await page.waitForTimeout(300);
    const st = await gs(() => {
      const g = window.__cm.gs(), c = g.clubs[g.userClub], ps = Object.values(g.players).filter((p) => p.club === g.userClub);
      return { s: c.cmSched?.[8], plan: ps.filter((p) => p.cmTrain?.s === 8).length, fit: ps.filter((p) => p.cmTrain?.s === 3).length };
    });
    if (st.s?.t !== 8 || st.s?.n !== 'E2E Plan' || st.s?.lv?.[0] !== 50 || st.s?.lv?.[2] !== 25 || st.s?.f !== 'e2e-plan') throw new Error(`skemaet blev ikke gemt: ${JSON.stringify(st.s)}`);
    if (st.plan !== 1 || st.fit < 1) throw new Error(`tildelingen blev ikke gemt: ${JSON.stringify(st)}`);
  });
  if (look === 'klassisk') await step('træning: træk spiller til fane + klik-flyt (klassisk)', async () => {
    if (await cmTrain()) return;
    await go({ name: 'training' });
    await page.waitForTimeout(300);
    const rows = page.locator('.cx-tbl tbody tr');
    const count = (k) => gs((kk) => { const g = window.__cm.gs(); return Object.values(g.players).filter((p) => p.club === g.userClub && p.training === kk).length; }, k);
    const b = await count('fitness');
    await rows.nth(2).dragTo(page.locator('.cx-tabrow button', { hasText: 'Fitness' }));
    if ((await count('fitness')) === b) {
      // spilleren stod måske allerede på Fitness: træk en anden række
      await rows.nth(5).dragTo(page.locator('.cx-tabrow button', { hasText: 'Fitness' }));
      if ((await count('fitness')) === b) throw new Error('træk til fanen flyttede ikke');
    }
    // klik-alternativet: vælg rækken, klik på en fane i nederste række
    const sh = await count('shooting');
    await rows.nth(7).locator('td.c-yel').first().click();
    if (!(await page.locator('tr.cx-tn-sel').count())) throw new Error('den valgte spiller er ikke markeret');
    // ægte CM 01/02: ingen hjælpelinje (findes ikke i originalen)
    if ((await gs(() => window.__cm.gs().options.mode === 'authentic')) && (await page.locator('.cx-tn-hint').count())) throw new Error('hjælpelinjen for valgt spiller står der stadig (findes ikke i CM 01/02)');
    await page.locator('.cx-tabrow button', { hasText: 'Shooting' }).click();
    if ((await count('shooting')) === sh) throw new Error('klik-flyt virkede ikke');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-traening-traek.png` });
  });
  // Player & Staff Search som i CM 01/02: Search-menuen, egenskabsfilter, gemte indstillinger, fri spiller, Realism-kolonnen, Staff Search
  if (look === 'klassisk') await step('søgning: indstillinger, egenskabsfilter, stab (klassisk)', async () => {
    const ok = () => page.locator('.cx-filters .primary').click();
    const menu = async () => { await page.locator('.cx-drop-btn', { hasText: /^Search/ }).first().click(); await page.waitForTimeout(100); };
    const item = (l) => page.locator('.cx-drop-pop button', { hasText: l }).first();
    await gs(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('cm0102.searchSettings') || k.startsWith('cm0102.transferFilters')) localStorage.removeItem(k); localStorage.removeItem('cm-realism'); });
    await go({ name: 'transfers' });
    await page.waitForTimeout(300);
    await menu();
    for (const l of ['Load Settings', 'Save Settings', 'Save Settings As', 'Delete Settings', 'Reset', 'Clear']) if (!(await item(l).count())) throw new Error(`Search-menuen mangler ${l}`);
    if (ENGINE_GRID) { await item('Load Settings').hover(); if (await page.locator('.cx-drop-sub button', { hasText: /Free transfers|Young talents|Contracts running out/ }).count()) throw new Error('Load Settings: faste søgninger findes ikke i CM 01/02'); }
    if (!(await item('Save Settings').isDisabled())) throw new Error('Save Settings skal være grå, når intet er hentet');
    await page.keyboard.press('Escape');
    // Realism: findes ikke i originalen – slået fra i ægte CM 01/02 (standard i klassisk), men kan slås til (Spilindstillinger)
    const heads = () => page.locator('.cx-tbl th').allInnerTexts();
    const authenticMode = await gs(() => window.__cm.gs().options.mode === 'authentic');
    if (authenticMode && (await heads()).some((h) => h.startsWith('Realism'))) throw new Error('Realism-kolonnen skal være slået fra som standard i ægte tilstand');
    await gs(() => localStorage.setItem('cm-realism', 'on'));
    await go({ name: 'transfers' }); await page.waitForTimeout(300);
    if (!(await heads()).some((h) => h.startsWith('Realism'))) throw new Error('Realism-kolonnen skal kunne slås til');
    await gs(() => localStorage.setItem('cm-realism', 'off'));
    await go({ name: 'transfers' }); await page.waitForTimeout(300);
    if ((await heads()).some((h) => h.startsWith('Realism'))) throw new Error('Realism-kolonnen skulle være slået fra');
    if (!(await heads()).some((h) => h.startsWith('Position'))) throw new Error('kolonnen hedder Position');
    // View ▾ → Attributes: knappen Attributes ▾ (Physical · Mental · Goalkeeping · Defensive · Attacking · Filtered) vises kun i den visning
    const dropBtn = (re) => page.locator('.cx-drop-btn', { hasText: re }).first();
    const popItem = (re) => page.locator('.cx-drop-pop button', { hasText: re }).first();
    const waitColumn = (name) => page.locator('.cx-tbl th', { hasText: new RegExp(`^\\s*${name}\\s*$`) }).first().waitFor({ timeout: 5000 });
    if (await dropBtn(/^Attributes/).count()) throw new Error('Attributes ▾ må kun vises, når View = Attributes');
    await dropBtn(/^View/).click(); await popItem(/Attributes/).click(); await waitColumn('Acc');
    if ((await heads()).filter((h) => h !== 'Inf' && /^[A-Z][a-z]{2}$/.test(h)).join(',') !== 'Acc,Agi,Bal,Hea,Jum,Pac,Sta,Str,Tec') throw new Error(`Physical: Acc,Agi,Bal,Hea,Jum,Pac,Sta,Str,Tec forventet: ${(await heads()).join(',')}`);
    await dropBtn(/^Attributes/).click(); await popItem(/Goalkeeping/).click(); await waitColumn('Han');
    if (!(await heads()).includes('Han')) throw new Error('Goalkeeping skal have kolonnen Han');
    await dropBtn(/^View/).click(); await popItem(/General/).click(); await dropBtn(/^Attributes/).waitFor({ state: 'detached', timeout: 5000 });
    if (await dropBtn(/^Attributes/).count()) throw new Error('Attributes ▾ skal forsvinde igen i General');
    // (7/12, ejerens billeder 16-18) Contract = Basic Wage/Contract Expiry/Releases; Stats og More Stats som profilens to statistiksider
    for (const [v, col] of [['Contract', 'Releases'], ['More Stats', 'Tcon']]) {
      await dropBtn(/^View/).click(); await popItem(new RegExp(`^\\s*✓?\\s*${v}$`)).click(); await waitColumn(col);
      if (!(await heads()).includes(col)) throw new Error(`View ${v} mangler kolonnen ${col}`);
    }
    await dropBtn(/^View/).click(); await popItem(/General/).click(); await page.locator('.cx-tbl th', { hasText: 'Tcon' }).first().waitFor({ state: 'detached', timeout: 5000 });
    // egenskabsfilter: Passing mindst 14
    await page.getByRole('button', { name: /^Filters/ }).click();
    await page.locator('.cx-fl-tabs button', { hasText: 'Attributes' }).click();
    if ((await page.locator('.cx-fl-attr').count()) !== 31) throw new Error('Attributes skal have 31 egenskaber');
    for (let i = 0; i < 13; i++) await page.getByRole('button', { name: 'Passing +' }).click();
    await page.getByRole('button', { name: 'Passing -' }).click();
    if (!((await page.locator('.cx-fl-attr', { hasText: 'Passing' }).innerText()).includes('13'))) throw new Error('Passing skulle stå på 13');
    await ok(); await page.waitForTimeout(400);
    const found = await page.locator('.cx-found').innerText();
    if (!/filtered out/.test(found)) throw new Error(`"(N filtered out)" mangler: ${found}`);
    // gem, hent og slet søgeindstillinger
    await menu(); await item('Save Settings As').click();
    await page.locator('.cx-dlg-input, .confirm-box input').first().fill('Passers');
    await page.locator('.cx-confirm button.primary, .confirm-box button.primary').first().click();
    if (!(await gs(() => (localStorage.getItem('cm0102.searchSettings') ?? '').includes('Passers')))) throw new Error('søgeindstillingerne blev ikke gemt');
    await menu(); await item('Clear').click(); await page.waitForTimeout(300);
    if (/filtered out/.test(await page.locator('.cx-found').innerText())) throw new Error('Clear skal fjerne filtrene');
    await menu(); await item('Load Settings').hover(); await page.locator('.cx-drop-sub button', { hasText: 'Passers' }).click(); await page.waitForTimeout(300);
    if (!/filtered out/.test(await page.locator('.cx-found').innerText())) throw new Error('Load Settings genskabte ikke filtrene');
    await menu(); await item('Delete Settings').hover(); await page.locator('.cx-drop-sub button', { hasText: 'Passers' }).click();
    await page.locator('.cx-confirm button.primary, .confirm-box button.primary').first().click(); await page.waitForTimeout(200);
    if (await gs(() => (localStorage.getItem('cm0102.searchSettings') ?? '').includes('Passers'))) throw new Error('søgeindstillingerne blev ikke slettet');
    await menu(); await item('Clear').click();
    // fri spiller: Club = No Club, Value = Free, Based = hans land
    // ægte CM 01/02: Load Settings har kun gemte søgninger – gem en "Free"-søgning og hent den
    await gs(() => { const k = 'cm0102.searchSettings'; const all = JSON.parse(localStorage.getItem(k) ?? '{}'); all.player = { ...(all.player ?? {}), Free: { onlyFree: true } }; localStorage.setItem(k, JSON.stringify(all)); });
    await go({ name: 'transfers' }); await page.waitForTimeout(300);
    await menu(); await item('Load Settings').hover(); await page.locator('.cx-drop-sub button', { hasText: /^Free$/ }).click(); await page.waitForTimeout(300);
    const rows = await page.locator('.cx-tbl tbody tr').first().innerText();
    if (!/No Club/.test(rows) || !/Free/.test(rows)) throw new Error(`fri spiller skal vise No Club/Free: ${rows}`);
    if (/Sct|Fre\b/.test(rows)) throw new Error('ingen Sct/Fre-mærker i søgningen');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-spillersoegning-fri.png` });
    // Staff Search: View-menuen, filter og ledige
    await page.getByRole('button', { name: 'Staff Search', exact: true }).first().click(); await page.waitForTimeout(300);
    await page.locator('.cx-drop-btn', { hasText: /^View/ }).click();
    for (const l of ['General', 'Attributes', 'Player Notes']) if (!(await item(l).count())) throw new Error(`Staff View mangler ${l}`);
    await item('Attributes').click(); await page.waitForTimeout(200);
    if (!(await heads()).some((h) => h.startsWith('Coa'))) throw new Error('Attributes-visningen mangler trænerevnen');
    await page.locator('.cx-drop-btn', { hasText: /^View/ }).click(); await item('General').click();
    await page.getByRole('button', { name: /^Filters/ }).click();
    for (const l of ['Text', 'Nationality', 'Age', 'Language', 'Based', 'Job', 'Interested']) if (!(await page.locator('.cx-filters .cx-set-grid > span', { hasText: new RegExp(`^${l}$`) }).count())) throw new Error(`Staff-filteret mangler ${l}`);
    await page.locator('.cx-filters .cx-set-grid > span', { hasText: /^Job$/ }).locator('xpath=following-sibling::div[1]').getByRole('button', { name: 'Specified' }).click();
    await page.locator('.cx-filters .cx-set-seg button', { hasText: 'Unemployed' }).click();
    await ok(); await page.waitForTimeout(300);
    const srow = await page.locator('.cx-tbl tbody tr').first().innerText();
    if (!/No Club\/Nation/.test(srow) || !/Unemployed/.test(srow)) throw new Error(`ledig stab skal vise No Club/Nation + Unemployed: ${srow}`);
    await page.getByRole('button', { name: /^Filters/ }).click();
    await page.locator('.cx-fl-tabs button', { hasText: 'Attributes' }).click();
    if ((await page.locator('.cx-fl-attr').count()) !== 7) throw new Error('stabens Attributes skal have 7 egenskaber');
    await page.locator('.cx-filters .modal-foot button', { hasText: 'Cancel' }).click();
    await gs(() => localStorage.removeItem('cm-realism'));
  });
  if (look === 'klassisk') await step('spillerens faner (klassisk)', async () => {
    await go({ name: 'player', id: star });
    const vp = page.viewportSize();
    try {
      await page.setViewportSize({ width: 432, height: 869 });
      await page.locator('.cx-act .cx-drop-btn').click();
      await page.locator('.cx-act .cx-drop-subbtn', { hasText: 'Compare Players' }).click();
      await page.waitForFunction(() => {
        const sub = document.querySelector('.cx-act .cx-drop-sub');
        const r = sub?.getBoundingClientRect();
        return r && sub.querySelectorAll('button').length === 3 && r.left >= 0 && r.right <= innerWidth &&
          r.bottom <= Math.min(sub.parentElement.parentElement.getBoundingClientRect().bottom, document.querySelector('.cx-foot').getBoundingClientRect().top);
      }, null, { timeout: 5000 });
    } finally {
      await page.keyboard.press('Escape');
      if (vp) await page.setViewportSize(vp);
    }
    // al statistik er for den igangværende sæson: Senior Club = Season total (ikke karrieren)
    await page.waitForSelector('.cx-pl-stats tbody tr', { timeout: 10000 });
    const stat = (await page.locator('.cx-pl-stats tbody tr').allInnerTexts()).map((r) => r.replace(/\s+/g, ' ').trim());
    const seasonRow = stat.find((r) => /^season total/i.test(r)), seniorRow = stat.find((r) => /^senior club/i.test(r));
    // original database i ægte tilstand: originalens seks rækker (Non Competitive … Senior Club), ingen Season total
    if (!seasonRow) { if (!seniorRow || !stat.some((r) => /^non competitive/i.test(r)) || !stat.some((r) => /^continental/i.test(r))) throw new Error(`statistikrækkerne mangler: ${stat.join(' | ')}`); }
    else if (!seasonRow || !seniorRow || seasonRow.replace(/^season total/i, '').replace(/\s*\(\d+\)/, '').split(/\s+/)[1] !== seniorRow.replace(/^senior club/i, '').split(/\s+/)[1]) throw new Error(`Senior Club skal følge sæsonen: ${seasonRow} / ${seniorRow}`);
    if (ENGINE_GRID) {
      // CM 01/02 0x870650: originalens kolonner og formater (Pass/Sh Tar i %, Tck/Drb pr. kamp, Av R med to decimaler), pilene skifter side
      const heads = (await page.locator('.cx-pl-cmstats thead th').allInnerTexts()).map((h) => h.trim()).filter(Boolean).slice(-9);
      if (!/^(Gls|Con)$/.test(heads[1]) || heads.join(' ').replace(/^Apps (Gls|Con) /, '') !== 'Asts MoM Pass Tck Drb Sh Tar Av R') throw new Error(`statistikkens kolonner: ${heads.join(' | ')}`);
      await gs((id) => { const p = window.__cm.gs().players[id]; p.cmStats = { ...(p.cmStats ?? {}), 4: [2, 1, 1, 0, 0, 0, 1, 3, 2, 1, 0, 0, 0, 1, 15, 50, 39, 4, 1, 4, 3, 120] }; }, star);
      // Vent på at den gamle tabel er væk. To navigationer kan ellers samles
      // i samme React-opdatering, så testen læser rækken fra før indsættelsen.
      await go({ name: 'inbox' });
      await page.locator('.cx-pl-cmstats').waitFor({ state: 'detached', timeout: 10000 });
      await go({ name: 'player', id: star });
      await page.waitForSelector('.cx-pl-cmstats tbody tr', { timeout: 10000 });
      const cont = (await page.locator('.cx-pl-cmstats tbody tr').nth(3).innerText()).replace(/\s+/g, ' ').trim();
      if (cont !== 'Continental 1 (1) 1 1 1 78% 2.0 0.5 75% 7.50') throw new Error(`Continental-rækken: ${cont}`);
      if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-spiller-statistik.png` });
      await page.locator('.cx-pl-arrow').last().click();
      const h2 = (await page.locator('.cx-pl-cmstats thead th').allInnerTexts()).map((h) => h.trim()).filter(Boolean).slice(-9).join(' ');
      if (!/Pens Yel Red Won Lost Tgls Tcon Av R$/.test(h2)) throw new Error(`statistikkens side 2: ${h2}`);
      await page.locator('.cx-pl-arrow').first().click();
      await gs((id) => { delete window.__cm.gs().players[id].cmStats[4]; }, star);
    }
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-spiller-Profile.png` });
    // ▸-knappen (Non-Playing/Playing) findes kun på en spiller med stabspost: åbner den, skal begge punkter stå i menuen
    if (await page.locator('.cx-pl-mode > button').count()) {
      await page.locator('.cx-pl-mode > button').click();
      for (const l of ['Non-Playing', 'Playing']) if (!(await page.locator('.cx-drop-pop button', { hasText: l }).count())) throw new Error(`▸-menuen mangler ${l}`);
      // «Scout Report» (0xa84ef0) står som tredje punkt, når spejderne har noter om spilleren: siden har tabellen med kampene
      const sr = page.locator('.cx-drop-pop button', { hasText: 'Scout Report' });
      if (await sr.count()) { await sr.first().click(); if (!(await page.locator('.cx-sr-grid').count())) throw new Error('Scout Report-siden mangler tabellen'); await page.locator('.cx-pl-mode > button').click(); await page.locator('.cx-drop-pop button', { hasText: /^Playing$/ }).first().click(); }
      await page.keyboard.press('Escape');
    }
    for (const tab of ['Injuries & Bans', 'Contract', 'Transfer', 'History']) {
      await page.getByRole('button', { name: tab, exact: true }).first().click();
      await page.waitForTimeout(200);
      await checkScreen(`spiller ${tab}`);
      // ægte CM 01/02: ingen moderne bokse/hjælpetekster på spillerens faner (findes ikke i originalen)
      if ((await gs(() => window.__cm.gs().options.mode === 'authentic')) && (await page.locator('.cx-pl-hint, .cx-fl-hint, .main .insight').count())) throw new Error(`spillerens ${tab}-fane har en boks/hjælpetekst, der ikke findes i CM 01/02`);
      if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-spiller-${tab.replace(/[^a-z]/gi, '')}.png` });
    }
    for (const v of ['Achievements', 'Injuries', 'Bans', 'Playing Career']) {
      await page.locator('.cx-pl .cx-drop-btn', { hasText: 'View' }).first().click();
      await page.locator('.cx-drop-pop button', { hasText: v }).first().click();
      await page.waitForTimeout(150);
    }
  });
  // 25/11: sidebjælkens rullemenuer skal ligge OVER en fuldskærmsbesked (ellers ses kun en tynd kant) og kunne klikkes
  if (look === 'klassisk') await step('sidebjælkens menuer over en beskedskærm', async () => {
    await go({ name: 'inbox' });
    await page.waitForTimeout(300);
    await page.evaluate(() => { window.__cmNotice('Ronny Johnsen og Nicky Butt er skadede og kan ikke spille i denne kamp.', { head: 'Team Selection' }); });
    await page.waitForSelector('.cx-confirm', { timeout: 3000 });
    const n = await page.locator('.cx-side .cx-drop-btn').count();
    if (n < 3) throw new Error(`sidebjælken har kun ${n} menuer`);
    for (let i = 0; i < n; i++) {
      const btn = page.locator('.cx-side .cx-drop-btn').nth(i);
      const label = (await btn.innerText()).trim();
      await btn.click();
      await page.waitForSelector('.cx-side .cx-drop-pop', { timeout: 3000 });
      if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-menu-over-besked-${i}.png` });
      const item = page.locator('.cx-side .cx-drop-pop button').first();
      const box = await item.boundingBox();
      const top = await page.evaluate(({ x, y }) => { const el = document.elementFromPoint(x, y); return !!el?.closest('.cx-side .cx-drop-pop'); }, { x: box.x + box.width / 2, y: box.y + box.height / 2 });
      if (!top) throw new Error(`menuen "${label}" ligger bag beskedskærmen`);
      await page.keyboard.press('Escape'); // Escape lukker først menuen (kapløb med beskedens Esc: genåbn beskeden bagefter om nødvendigt)
      await page.waitForTimeout(100);
      if (!(await page.locator('.cx-confirm').count())) await page.evaluate(() => { window.__cmNotice('Ronny Johnsen og Nicky Butt er skadede og kan ikke spille i denne kamp.', { head: 'Team Selection' }); });
      await page.waitForSelector('.cx-confirm', { timeout: 3000 });
    }
    // en menupost kan klikkes (Game Options → første punkt åbner noget uden at beskeden skjuler det)
    await page.locator('.cx-confirm button.primary').click();
  });
  // Game Options → Game Settings → CM Reborn: sektionen findes, valgene er fra i et nyt klassisk spil, og Awards/Help er væk fra Game Options
  if (look === 'klassisk') await step('Game Settings: CM Reborn-sektion', async () => {
    await go({ name: 'inbox' });
    await page.locator('.cx-side .cx-drop-btn', { hasText: 'Game Options' }).first().click();
    if (await page.locator('.cx-drop-pop button', { hasText: /^(Awards|Help|All Options.*)$/ }).count()) throw new Error('Awards/Help/All Options skal være væk fra Game Options');
    if (!(await page.locator('.cx-drop-pop button', { hasText: 'Export save file' }).count())) throw new Error('Game Options mangler Export save file (CM Reborn-sektionen)');
    await page.locator('.cx-drop-pop button', { hasText: 'Game Settings' }).first().click();
    await page.waitForSelector('.gs .gs-row');
    const grp = page.locator('.gs-panel', { has: page.locator('h3', { hasText: 'CM Reborn features' }) });
    const on = await grp.locator('.cx-set-seg button.on', { hasText: /^On$/ }).count();
    if (on) throw new Error(`CM Reborn-valgene skal være fra som standard (${on} til)`);
    if (!(await grp.locator('.gs-row', { hasText: 'Modern substitution rules' }).count())) throw new Error('Game Settings mangler "Modern substitution rules"');
    // hver indstilling én gang: sprog og skin findes kun én gang, og ⓘ viser forklaringen
    for (const l of ['Language', 'Skin']) if ((await page.locator('.gs-label span', { hasText: new RegExp(`^${l}$`) }).count()) !== 1) throw new Error(`Game Settings: "${l}" skal findes præcis én gang`);
    await page.locator('.gs-row', { hasText: 'Language' }).first().locator('.gs-i').click();
    await page.waitForSelector('.gs-help');
    // en indstilling gælder med det samme: Pixel Look → Strong
    await page.locator('.gs-row', { hasText: 'Pixel Look' }).locator('.cx-set-seg button', { hasText: 'Strong' }).click();
    if ((await page.evaluate(() => document.documentElement.dataset.pixel)) !== 'strong') throw new Error('Pixel Look slog ikke igennem med det samme');
    await page.locator('.gs-row', { hasText: 'Pixel Look' }).locator('.cx-set-seg button', { hasText: 'Light' }).click();
    if (process.env.E2E_SHOTS) { // skærmbilleder af Game Settings (klassisk, desktop + mobil)
      await page.screenshot({ path: `${process.env.E2E_SHOTS}/gs-classic.png`, fullPage: true });
      const vp = page.viewportSize(); await page.setViewportSize({ width: 390, height: 844 }); await page.waitForTimeout(300);
      await page.screenshot({ path: `${process.env.E2E_SHOTS}/gs-classic-mobile.png`, fullPage: true });
      if (vp) await page.setViewportSize(vp);
    }
  });
  // Game Options → Game Settings → Skin: det moderne udseende kan vælges i ALLE spil (også et originalt spil i ægte tilstand) og skiftes tilbage;
  // valget ændrer kun udseendet – spillets tilstand er uændret, og udvidede funktioner vises ikke i et originalt spil
  if (look === 'klassisk') await step('Game Settings: moderne udseende i et originalt spil (moderne komponenter) og tilbage', async () => {
    await go({ name: 'inbox' });
    // altid et ORIGINALT spil (ægte tilstand): udvidede gamle spil har ikke de klassiske skærme i moderne ramme
    const mode0 = await gs(() => { const o = window.__cm.gs().options; const m = o.mode; o.mode = 'authentic'; return m; });
    await page.locator('.cx-side .cx-drop-btn', { hasText: 'Game Options' }).first().click();
    await page.locator('.cx-drop-pop button', { hasText: 'Game Settings' }).first().click();
    await page.waitForSelector('.gs .gs-row');
    await page.locator('.gs-row', { hasText: 'Skin' }).locator('.cx-set-seg button', { hasText: /^Dark$/ }).first().click();
    if (process.env.E2E_SHOTS) { // moderne udseende: samme skærm
      await page.waitForSelector('.sidenav', { timeout: 10000 }); await page.waitForSelector('.gs .gs-row');
      await page.screenshot({ path: `${process.env.E2E_SHOTS}/gs-modern.png`, fullPage: true });
      const vp = page.viewportSize(); await page.setViewportSize({ width: 390, height: 844 }); await page.waitForTimeout(300);
      await page.screenshot({ path: `${process.env.E2E_SHOTS}/gs-modern-mobile.png`, fullPage: true });
      if (vp) await page.setViewportSize(vp);
    }
    await page.waitForSelector('.sidenav', { timeout: 10000 });
    if ((await gs(() => window.__cm.gs().options.mode)) !== 'authentic') throw new Error('udseendet ændrede spillets tilstand');
    for (const n of ['Profile', 'Jobs', 'Community']) if (await page.locator('.sidenav button', { hasText: new RegExp(`^${n}$`) }).count()) throw new Error(`moderne menu viser ${n} i et originalt spil`);
    if ((await page.evaluate(() => localStorage.getItem('cm0102.modern'))) === '1') throw new Error('udseendet slog det skjulte moderne flag til');
    for (const r of [{ name: 'inbox' }, { name: 'squad' }, { name: 'tactics' }, { name: 'fixtures' }, { name: 'competitions' }, { name: 'transfers' }, { name: 'finance' }, { name: 'board' }, { name: 'club', id: await gs(() => window.__cm.gs().userClub) }, { name: 'international' }, { name: 'staff' }, { name: 'options' }]) {
      await go(r);
      await checkScreen(`moderne ${r.name}`);
      // 24/11: det moderne udseende bruger moderne komponenter også i et originalt spil – ingen klassisk indhold i moderne ramme
      if (await page.locator('[data-skin-scope]').count()) throw new Error(`moderne ${r.name}: klassisk indhold i moderne ramme (data-skin-scope)`);
      if (await page.locator('main .cx-head, main .cx-title, main .cx-tabrow, main .cx-foot').count()) throw new Error(`moderne ${r.name}: klassiske komponenter vises i det moderne udseende`);
      if (!(await page.locator('main .panel, main table.grid, main .head, main h1, main h2').count()) && !['options'].includes(r.name)) throw new Error(`moderne ${r.name}: ingen moderne komponenter`);
    }
    await go({ name: 'squad' });
    await page.locator('main button', { hasText: /Reserves \(\d+\)/ }).first().click();
    await page.locator('main button', { hasText: /^Squad \(\d+\)/ }).first().waitFor();
    await go({ name: 'player', id: star });
    await page.getByRole('button', { name: /Relegate To Reserves|Promote To Seniors/ }).waitFor();
    // originalens funktioner i det moderne design: bud (Approach To Buy → Transfer Fee-rækker), Contract/Transfer-paneler på spillerprofilen og originale statusmærker
    {
      const other = await gs(() => { const g = window.__cm.gs(); return Object.values(g.players).find((p) => p.club > 0 && p.club !== g.userClub && p.value > 500000)?.id; });
      await go({ name: 'player', id: other });
      await page.waitForSelector('main .panel');
      for (const k of ['Contract', 'Transfer']) if (!(await page.locator('main .panel header h3', { hasText: new RegExp(`^${k}$`, 'i') }).count())) throw new Error(`moderne spillerprofil (originalt spil): ${k}-panelet mangler`);
      const buy = page.getByRole('button', { name: 'Approach To Buy' });
      // (spil uden originalens transfermarked, cmMarketOn, har spillets eget 'Make offer')
      if (!(await buy.count()) && !(await page.getByRole('button', { name: 'Make offer' }).count())) throw new Error('moderne spillerprofil (originalt spil): bud-knappen mangler');
      if ((await buy.count()) && (await buy.isEnabled())) {
        await buy.click();
        await page.waitForSelector('.modal');
        for (const k of ['Transfer Fee', 'Monthly Installments', 'Percentage of Next Sale', 'Total Value']) if (!(await page.locator('.modal', { hasText: k }).count())) throw new Error(`moderne budskærm (originalt spil): ${k} mangler`);
        await page.locator('.modal .x').click();
      }
    }
    // 24/11 del 2: originalens taktik i det moderne design – Overview/With Ball/Without Ball, SB1-SB9, Team Instructions (originalens syv + dødboldsskytter), Penalty Takers, ingen kemi
    let origErr = null;
    try {
      await go({ name: 'tactics' });
      await page.waitForSelector('main .pitch');
      if (await page.locator('main .insight').count()) throw new Error('moderne taktik (originalt spil): kemipanelet (CM Reborn) vises');
      await page.getByRole('button', { name: 'Assistant picks team' }).click();
      await page.waitForTimeout(200);
      if ((await gs(() => window.__cm.gs().tactic.lineup.filter(Boolean).length)) !== 11) throw new Error('moderne taktik (originalt spil): assistenten udtog ikke 11 spillere');
      for (const k of ['With Ball', 'Without Ball', 'Overview']) {
        await page.getByRole('tab', { name: k }).click();
        if (k !== 'Overview' && !(await page.locator('main .zone-pitch-m .slot').count())) throw new Error(`moderne taktik (originalt spil): ${k} viser ingen spillere`);
      }
      for (const k of ['Mentality', 'Offside Trap', 'Men Behind Ball', 'Free Kicks (L)', 'Playmaker']) if (!(await page.locator('main', { hasText: k }).count())) throw new Error(`moderne taktik (originalt spil): Team Instructions mangler ${k}`);
      if (await page.locator('main', { hasText: 'Tempo' }).count()) throw new Error('moderne taktik (originalt spil): ikke-originale holdinstruktioner (Tempo)');
      if ((await page.locator('main .orig-sb').count()) < 9) throw new Error('moderne taktik (originalt spil): SB1-SB9 mangler');
      await page.getByRole('button', { name: 'Penalty Takers' }).click();
      if (!(await page.locator('main .orig-pen').count())) throw new Error('moderne taktik (originalt spil): Penalty Takers mangler');
      // træning: skemaer kan gemmes og hentes (.tsh)
      await go({ name: 'training' });
      await page.getByRole('button', { name: /^General \(/ }).first().click();
      for (const k of ['Load', 'Save', 'Save As', 'Delete']) if (!(await page.locator('main .head button, main button', { hasText: new RegExp(`^${k}$`) }).count())) throw new Error(`moderne træning (originalt spil): Schedule-knappen ${k} mangler`);
      // Next Match (klub og Assistant): originalens rækker
      await go({ name: 'assistant' });
      await page.waitForSelector('main .kv, main .muted', { timeout: 10000 });
      for (const k of ['Date', 'Venue', 'Match Rules', 'Last Meeting']) if (!(await page.locator('main .kv span', { hasText: new RegExp(`^${k}`) }).count())) throw new Error(`moderne Next Match (originalt spil): ${k} mangler`);
    } catch (e) { origErr = e; }
    // tilbage til klassisk via Options-skærmen
    await go({ name: 'options' });
    await page.locator('.gs-row', { hasText: 'Skin' }).locator('.cx-set-seg button', { hasText: /^Classic$/ }).first().click();
    await page.waitForSelector('.cx-side', { timeout: 10000 });
    if ((await page.evaluate(() => document.documentElement.dataset.skin)) !== 'retro') throw new Error('kom ikke tilbage til det klassiske udseende');
    await gs((m) => { window.__cm.gs().options.mode = m; }, mode0);
    if (origErr) throw origErr;
  });
  // Game Options: rød prik ved ny ændringslog (forsvinder, når loggen er åbnet) og én samlet feedback/fejl-knap med typevalg
  if (look === 'klassisk') await step('Game Options: ændringslog-prik og samlet feedback', async () => {
    await go({ name: 'inbox' });
    await page.evaluate(() => { try { localStorage.removeItem('cm0102.seenVersion'); window.dispatchEvent(new Event('cm0102:seenVersion')); } catch { /* ignorer */ } });
    if (!(await page.locator('.cx-side [data-testid="cx-opt-dot"]').count())) throw new Error('Game Options mangler den røde prik ved ny ændringslog');
    await page.locator('.cx-side .cx-drop-btn', { hasText: 'Game Options' }).first().click();
    if (!(await page.locator('.cx-drop-pop [data-testid="cx-news-dot"]').count())) throw new Error('Hvad er nyt mangler den røde prik');
    if (await page.locator('.cx-drop-pop button', { hasText: /^(Report a bug|Send feedback)$/ }).count()) throw new Error('Feedback og fejl skal være slået sammen til én knap');
    await page.locator('.cx-drop-pop button', { hasText: /What.s new/ }).first().click();
    await page.locator('.modal-head .x').first().click();
    if (await page.locator('.cx-side [data-testid="cx-opt-dot"]').count()) throw new Error('Prikken skal forsvinde, når ændringsloggen er åbnet');
  });
  // Game Options → Game Credits: popup (som Game Info), ingen link til vores GitHub-repo
  if (look === 'klassisk') await step('Game Options: Game Credits-popup', async () => {
    await go({ name: 'inbox' });
    await page.locator('.cx-side .cx-drop-btn', { hasText: 'Game Options' }).first().click();
    await page.locator('.cx-drop-pop button', { hasText: 'Game Credits' }).first().click();
    await page.waitForSelector('[data-testid="cx-credits"]', { timeout: 5000 });
    if (await page.locator('[data-testid="cx-credits"] a[href*="github.com/Skallerup"]').count()) throw new Error('Credits må ikke linke til vores GitHub');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-credits.png` });
    // "Write to us" åbner feedback-formularen (eller profil-formularen) i en ny modal – ikke et link væk fra spillet
    const urlBefore = page.url();
    await page.locator('[data-testid="cr-write"]').click();
    await page.waitForFunction(() => document.querySelectorAll('.modal').length >= 2 || document.querySelectorAll('.modal-head').length >= 2, null, { timeout: 5000 });
    if (page.url() !== urlBefore) throw new Error('Write to us må ikke navigere væk fra spillet');
    await page.locator('.modal-head .x').last().click();
    await page.locator('.modal-head .x').first().click();
    await page.waitForSelector('[data-testid="cx-credits"]', { state: 'detached', timeout: 5000 });
    // Game Options → Fællesskab: hele hubben i en popup (faner), og Manager Status/Restart Game findes ikke
    await page.locator('.cx-side .cx-drop-btn', { hasText: 'Game Options' }).first().click();
    const names = await page.locator('.cx-drop-pop button').allInnerTexts();
    if (names.some((n) => /Manager Status|Restart Game/.test(n))) throw new Error('Manager Status/Restart Game skal være fjernet fra Game Options');
    await page.keyboard.press('Escape');
    // CM Reborn-sektionen nederst i sidebaren: findes, og Populære spillere åbner listen (Støt/Installér/Fællesskab er flyttet ud af Game Options)
    if (names.some((n) => /Install as app|About the project|^Community$/.test(n))) throw new Error('Støt/Installér/Fællesskab skal være flyttet ud af Game Options til CM Reborn-sektionen');
    await page.waitForSelector('.cx-side [data-testid="cx-reborn"]', { timeout: 5000 });
    // (2/12) sektionen kan foldes sammen og ud (åben ved start)
    if (await page.locator('.cx-side [data-testid="rs-fold"]').isVisible()) {
      if (!(await page.locator('[data-testid="rs-btn-pop"]').isVisible())) throw new Error('CM Reborn-sektionen skal være åben ved start');
      await page.locator('.cx-side [data-testid="rs-fold"]').click();
      if (await page.locator('[data-testid="rs-btn-pop"]').count()) throw new Error('CM Reborn-sektionen foldes ikke sammen');
      await page.locator('.cx-side [data-testid="rs-fold"]').click();
      await page.waitForSelector('[data-testid="rs-btn-pop"]', { timeout: 3000 });
    }
    await page.locator('[data-testid="rs-btn-pop"]').click();
    await page.waitForSelector('[data-testid="rs-popular"] .rs-pl', { timeout: 5000 });
    await page.locator('.modal-head .x').first().click();
    await page.locator('[data-testid="rs-btn-notif"]').click();
    await page.waitForSelector('[data-testid="rs-notif-status"]', { timeout: 5000 });
    await page.locator('.modal-head .x').first().click();
    await page.locator('[data-testid="rs-btn-profile"]').click();
    await page.waitForSelector('.modal-head', { timeout: 5000 });
    await page.locator('.modal-head .x').first().click();
    // Fællesskab (kræver fællesskabets server – i en offline e2e er knappen deaktiveret): hubben åbner, og fanen Teams (del dit hold) findes
    if (await page.locator('[data-testid="rs-btn-community"]:not([disabled])').count()) {
      // En utilgængelig holdliste må ikke blokere karriererne eller kræve genindlæsning.
      const teamsUrl = /\/api\/community\?teams=new/;
      const hallUrl = /\/api\/hub\?op=hall&sort=new/;
      let available = false;
      await page.route(teamsUrl, r => available
        ? r.fulfill({ json: { items: [{ id: 1, name: 'E2E', card: { club: 'Test FC', colors: ['#000000', '#ffffff'], players: [{ pos: 'GK', x: 5, y: 50 }] } }], liked: [] } })
        : r.fulfill({ status: 503 }));
      await page.route(hallUrl, r => r.fulfill({ json: { rows: [{ id: 1, title: 'E2E', manager: 'Test', club: 'Test FC', seasons: 1, trophies: 0, comments: 0 }] } }));
      await page.locator('[data-testid="rs-btn-community"]').click();
      await page.waitForSelector('[data-testid="cx-community"] .hub-tabs', { timeout: 5000 });
      await page.locator('[data-testid="cx-community"] .clubhouse-lead button').waitFor({ timeout: 5000 });
      await page.locator('.clubhouse-career').waitFor({ timeout: 5000 });
      const retry = page.locator('.clubhouse [role=status] button');
      await retry.waitFor({ timeout: 5000 });
      available = true;
      await retry.click();
      await page.locator('.clubhouse-team .ct-slot').waitFor({ timeout: 5000 });
      await page.locator('.clubhouse-title button').first().click();
      await page.waitForSelector('[data-testid="ct-share"]', { timeout: 5000 });
      await page.locator('.modal-head .x').first().click();
      await page.waitForSelector('[data-testid="cx-community"]', { state: 'detached', timeout: 5000 });
      await page.unroute(teamsUrl);
      await page.unroute(hallUrl);
    }
  });
  // Game Options → Save Game (CM 01/02 "Enter File Name"): navngivet gemt spil
  if (look === 'klassisk') await step('Save Game med filnavn', async () => {
    await go({ name: 'inbox' });
    await page.locator('.cx-side .cx-drop-btn', { hasText: 'Game Options' }).first().click();
    await page.locator('.cx-drop-pop button', { hasText: 'Save Game' }).first().click();
    await page.waitForSelector('.cx-savegame .cx-sv-file input', { timeout: 5000 });
    await page.fill('.cx-savegame .cx-sv-file input', 'E2E SAVE');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-save-game.png` });
    await page.locator('.cx-savegame .cx-sv-foot button.primary').click();
    await page.waitForSelector('.cx-savegame', { state: 'detached', timeout: 10000 });
  });
  // ejerens ønske 27/11: et klik på en klub (tabel, egen klub) åbner spilleroversigten, ikke Finances & Info
  if (look === 'klassisk') await step('klik på klub i tabel åbner spillerne', async () => {
    await go({ name: 'competitions' });
    const row = page.locator('td.cx-lg-club:not(.me)').first();
    await row.waitFor({ timeout: 10000 });
    await row.click();
    await page.waitForSelector('.cx-subrow', { timeout: 10000 });
    if (await page.locator('.cx-subtitle', { hasText: /General Info|Finances/ }).count()) throw new Error('klubklik åbnede Finances & Info i stedet for spillerne');
  });
  // ejerens ønske 4/12: statusbogstavet (rød boks) mellem placeringen og klubnavnet, når holdet har sikret sig noget (C mester, P oprykning, R nedrykning, Pl playoff, Q kvalificeret)
  if (look === 'klassisk') await step('ligatabel: statusbogstav (C) mellem placering og klub', async () => {
    const club = await gs(() => { const g = window.__cm.gs(); const c = Object.values(g.clubs).find((x) => x.id !== g.userClub && x.league === g.clubs[g.userClub].league).id; window.__e2eNoBoard = !g.cmBoard; g.cmBoard ??= {}; g.cmBoard.lt ??= {}; g.cmBoard.lt[c] = [1, 20, 5, 1, 1, 1]; window.__cm.notify(); return c; });
    await go({ name: 'competitions' });
    await page.locator('.cx-league td.btn-col .cx-cup-q', { hasText: /^C$/ }).first().waitFor({ timeout: 10000 });
    await gs((c) => { const g = window.__cm.gs(); g.cmBoard.lt[c][2] = 0xff; if (window.__e2eNoBoard) delete g.cmBoard; window.__cm.notify(); }, club);
    await go({ name: 'competitions' });
    if (await page.locator('.cx-league .cx-cup-q', { hasText: /^C$/ }).count()) throw new Error('statusbogstavet C står stadig, selv om status er 0xff');
  });
  if (look === 'klassisk') await step('anden klubs trup: Sort By → Value (#69)', async () => {
    await go({ name: 'club', id: other });
    const squad = page.locator('.cx-sq');
    await squad.locator('.cx-drop-btn', { hasText: /^Sort By/ }).click();
    const count = await squad.locator('.cx-sq-name').count();
    await page.locator('.cx-drop-pop button', { hasText: /^Value$/ }).click();
    // Også når klubsiden tegnes igen, skal den vise truppen frem for General Info.
    await gs(() => window.__cm.notify());
    await squad.locator('.cx-sq-head', { hasText: /^Value$/ }).waitFor({ timeout: 5000 });
    if (!count || await squad.locator('.cx-sq-name').count() !== count) throw new Error('truppen ændrede sig ved sortering efter værdi');
  });
  if (look === 'klassisk') await step('anden klubs taktik (Tactics ▸)', async () => {
    const other = await gs(() => { const g = window.__cm.gs(); return Object.values(g.clubs).find((c) => c.id !== g.userClub && c.league === g.clubs[g.userClub].league).id; });
    await go({ name: 'club', id: other });
    await page.locator('.cx-subrow button', { hasText: 'Tactics' }).first().click();
    // CM 01/02: uden spillede kampe viser Tactics ▸ "No Recent Matches", ellers sidste kamps opstilling
    const played = await gs((cid) => Object.values(window.__cm.gs().fixtures).some((f) => f.result && (f.home === cid || f.away === cid)), other);
    await page.waitForSelector(played ? '.cx-tac-view .cx-tac-slot' : '.cx-norecent', { timeout: 10000 });
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-andenklub-taktik.png` });
  });
  if (look === 'klassisk') await step('Team Instructions før kampen (samme boks som i kampen)', async () => {
    await go({ name: 'tactics' });
    await page.locator('.cx-drop-btn', { hasText: 'Tactics' }).first().click();
    await page.locator('.cx-drop-pop button, .cx-drop-pop [role=menuitem]', { hasText: 'Team Instructions' }).first().click();
    await page.waitForSelector('.cx-tidlg', { timeout: 5000 });
    const before = await gs(() => window.__cm.gs().tactic.team.mentality);
    await page.locator('.cx-tidlg .cx-tich', { hasText: before >= 3 ? 'Defensive' : 'Attacking' }).first().click();
    await page.locator('.cx-tidlg-foot button', { hasText: 'Ok' }).click();
    if ((await gs(() => window.__cm.gs().tactic.team.mentality)) !== before) throw new Error('holdinstruktionen blev gemt før Ok');
    await tacOk();
    const after = await gs(() => window.__cm.gs().tactic.team.mentality);
    if (after === before) throw new Error('holdinstruktionen blev ikke gemt');
  });
  if (look === 'klassisk') await step('træning → Coaches', async () => {
    await go({ name: 'training' });
    await page.locator('.cx-greybtn', { hasText: 'Coaches' }).click();
    await page.waitForSelector('.cx-coaches .cx-coach-row', { timeout: 5000 });
    await page.locator('.cx-coaches .cx-coach-row .cx-tich').first().click();
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-coaches.png` });
    await page.locator('.cx-coaches .cx-tidlg-foot button', { hasText: 'Ok' }).click();
    // originalens skærm: Coaches-boksen ændrer kun kopien – skærmens Ok gemmer
    if (await page.locator('.cx-ts-ok').count()) await page.locator('.cx-ts-ok').click();
    if (!(await gs(() => Object.values(window.__cm.gs().staff).some((s) => s.coachAreas)))) throw new Error('trænerområdet blev ikke gemt');
  });
  if (look === 'klassisk') await step('Set To Default: originalens 17 opstillinger (4-4-2 Attacking, Sweeper)', async () => {
    await go({ name: 'tactics' });
    const pick = async (name) => {
      await page.locator('.cx-drop-btn', { hasText: /^Tactics/ }).first().click(); await page.waitForTimeout(100);
      await page.locator('.cx-drop-pop button', { hasText: 'Set To Default' }).first().hover();
      const subs = (await page.locator('.cx-drop-sub button').allTextContents()).map((s) => s.replace('✓', '').trim());
      const want = ['4-4-2', '4-4-2 Defensive', '4-4-2 Attacking', '4-4-2 Diamond', '3-4-3', '3-5-2', '3-5-2 Defensive', '3-5-2 Attacking', '4-1-2-1-2', '4-2-4', '4-3-3', '4-5-1', '5-3-2', '5-3-2 Defensive', '5-3-2 Attacking', 'Sweeper', '4-1-3-2'];
      if (subs.join('|') !== want.join('|')) throw new Error(`Set To Default: ${subs.join(', ')}`);
      await page.locator('.cx-drop-sub button', { hasText: new RegExp(`^\\s*✓?\\s*${name}\\s*$`) }).first().click();
      await page.waitForTimeout(150);
      const f = await page.locator('.cx-tac-form').textContent();
      if (f?.trim() !== name) throw new Error(`formationen hedder ${f}, ikke ${name}`);
    };
    await pick('4-4-2 Attacking');
    // CM 01/02: ML og MR har en løbepil frem (masks2 = AM-rækken)
    if (await page.locator('.cx-tac-pitch svg.runs line').count() !== 2) throw new Error('4-4-2 Attacking: to løbepile ventet');
    await pick('Sweeper');
    // CM 01/02: Sweeper = 5-3-2 med libero (SW C) – brikken på banen viser SW, når pladsen er tom; ellers står den i kladden
    const sw = await page.locator('.cx-tac-slot', { hasText: /^SW$/ }).count() + await page.locator('.cx-tac-slot[title^="SW"]').count();
    if (!sw) throw new Error('Sweeper: ingen SW-plads på banen');
    await page.locator('.cx-foot .cx-tac-cancel').click();
  });
  if (look === 'klassisk') await step('løb fremad med højreklik på taktikbanen', async () => {
    await go({ name: 'tactics' });
    // højreklik uden træk (touchpad): menuen med retninger → Frem
    await page.locator('.cx-tac-slot:not(.empty)').nth(9).click({ button: 'right' });
    await page.locator('.cx-ctx button').first().click();
    await tacOk(); await go({ name: 'tactics' });
    const run = await gs(() => window.__cm.gs().tactic.individual[9]?.run);
    if (!run) throw new Error('løbet blev ikke sat fra menuen');
    // CM 01/02: højreklik og træk skråt (venstre-frem) → pil til nærmeste punkt i gitteret
    const slot = page.locator('.cx-tac-slot:not(.empty)').nth(6);
    const b = await slot.boundingBox();
    const pitch = await page.locator('.cx-tac-pitch').boundingBox();
    const s0 = await gs(() => window.__cm.gs().tactic.slots[6]);
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await page.mouse.down({ button: 'right' });
    await page.mouse.move(b.x + b.width / 2 - pitch.width * 0.2, b.y + b.height / 2 - pitch.height * 0.15, { steps: 8 });
    await page.mouse.up({ button: 'right' });
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-loeb.png` });
    await tacOk(); await go({ name: 'tactics' });
    const r6 = await gs(() => window.__cm.gs().tactic.individual[6]?.run);
    if (!r6 || !(r6.x > s0.x) || !(r6.y !== s0.y)) throw new Error(`skråt løb blev ikke sat (${JSON.stringify(r6)} fra ${JSON.stringify(s0)})`);
    // et meget kort træk fjerner pilen
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await page.mouse.down({ button: 'right' });
    await page.mouse.move(b.x + b.width / 2 + 6, b.y + b.height / 2, { steps: 3 });
    await page.mouse.up({ button: 'right' });
    await tacOk();
    if (await gs(() => window.__cm.gs().tactic.individual[6]?.run)) throw new Error('kort træk fjernede ikke løbet');
  });
  if (look === 'klassisk') await step('byt bænk ↔ startopstilling i listen', async () => {
    await go({ name: 'tactics' });
    const before = await gs(() => { const t = window.__cm.gs().tactic; return { a: t.lineup[9], b: t.bench[0] }; });
    await page.locator('.cx-tac-row.bench .cx-tac-name').first().click();
    await page.locator('.cx-tac-row.xi .cx-tac-name').nth(9).click();
    await tacOk();
    const after = await gs(() => { const t = window.__cm.gs().tactic; return { a: t.lineup[9], b: t.bench[0] }; });
    if (after.a !== before.b || after.b !== before.a) throw new Error(`byttet mislykkedes ${JSON.stringify(before)} → ${JSON.stringify(after)}`);
  });
  if (look === 'klassisk') await step('taktik som CM 01/02: trøjenumre, positioner, SB-pladser, Cancel/Ok', async () => {
    await go({ name: 'tactics' });
    const want = await gs(() => { const g = window.__cm.gs(); const tc = g.tactic; return { xi: tc.lineup.filter(Boolean).map((id) => String(g.players[id].number ?? '')), bench: tc.bench.length, pitch: tc.lineup.map((id) => (id ? String(g.players[id].number ?? '') : '')) }; });
    const nums = await page.locator('.cx-tac-row.xi .cx-tac-num').allTextContents();
    if (JSON.stringify(nums) !== JSON.stringify(want.xi)) throw new Error(`nummerfeltet er ikke trøjenumrene: ${nums} (ventet ${want.xi})`);
    const dots = await page.locator('.cx-tac-pitch .cx-tac-dot').allTextContents();
    if (JSON.stringify(dots) !== JSON.stringify(want.pitch)) throw new Error(`banens cirkler er ikke trøjenumrene: ${dots} (ventet ${want.pitch})`);
    const pos = await page.locator('.cx-tac-row.xi .cx-tac-pos').allTextContents();
    if (pos.length !== 11 || pos.some((x) => !x.trim())) throw new Error(`positionskolonnen: ${pos}`);
    const rows = await page.locator('.cx-tac-list > .cx-tac-row').count();
    const sb = await page.locator('.cx-tac-row.cx-tac-sbfree .cx-tac-num').allTextContents();
    if (rows !== 11 + Math.max(9, want.bench) || (sb.length && sb.at(-1) !== 'SB9')) throw new Error(`listen: ${rows} rækker, tomme pladser ${sb}`);
    if (await page.locator('.cx-tac-hint').count()) throw new Error('hjælpeteksten står der stadig');
    if (await page.locator('.cx-tac-row .cx-tac-tag', { hasText: /^(fk|cor|pen)$/ }).count()) throw new Error('fk/cor/pen vises i listen');
    // Cancel fortryder: byt to spillere, Continue Game er grå, Cancel → taktikken er som før
    const before = await gs(() => JSON.stringify(window.__cm.gs().tactic));
    await page.locator('.cx-tac-row.xi .cx-tac-name').nth(1).click();
    await page.locator('.cx-tac-row.xi .cx-tac-name').nth(2).click();
    if (!(await page.locator('.cx-side .cx-continue').isDisabled().catch(() => true))) throw new Error('Continue Game er ikke grå med ugemte ændringer');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-taktik-kladde.png` });
    await page.locator('.cx-foot .cx-tac-cancel').click();
    await page.waitForTimeout(150);
    if ((await gs(() => JSON.stringify(window.__cm.gs().tactic))) !== before) throw new Error('Cancel fortrød ikke ændringen');
    // View: originalens 19 punkter + adskiller (Position(s) … Average Rating · — · Passing … Marking); Edit: kun Undo, Copy, Copy All, Paste, Reflect, Show Runs
    await go({ name: 'tactics' });
    await page.locator('.cx-drop-btn', { hasText: 'View' }).first().click();
    const vItems = await page.locator('.cx-drop-pop button').allInnerTexts();
    const vWant = ['Position(s)', 'Condition', 'Goals', 'Form', 'Average Rating', 'Passing', 'Tackling', 'Pressing', 'Pass To', 'Set Pieces (A)', 'Set Pieces (D)', 'Free Role', 'Forward Runs', 'Run With Ball', 'Hold Up Ball', 'Long Shots', 'Try Through Balls', 'Cross Ball', 'Marking'];
    if (vItems.map((x) => x.replace(/^\W+/, '').trim()).join('|') !== vWant.join('|')) throw new Error(`View-menuen: ${vItems.join(' | ')}`);
    await page.locator('.cx-drop-pop button', { hasText: 'Goals' }).first().click();
    await page.locator('.cx-drop-btn', { hasText: 'Edit' }).first().click();
    const eItems = (await page.locator('.cx-drop-pop button').allInnerTexts()).map((x) => x.replace(/^\W+/, '').trim());
    if (eItems.join('|') !== 'Undo|Copy|Copy All|Paste|Reflect|Show Runs') throw new Error(`Edit-menuen: ${eItems.join(' | ')}`);
    await page.keyboard.press('Escape');
    // spillerinstruktionerne (0x8a5330): højreklik på en af de 11 i listen → dialogen med 14 rækker, ▸-listen med de 10 andre, Ok gemmer ordet
    await page.locator('.cx-tac-row.xi').nth(3).click({ button: 'right' });
    await page.waitForSelector('.cx-pidlg', { timeout: 5000 });
    if ((await page.locator('.cx-pidlg .cx-pidlg-row').count()) !== 14) throw new Error('spillerinstruktionerne: ikke 14 rækker');
    await page.locator('.cx-pidlg-head .cx-pidlg-pick').click();
    if ((await page.locator('.cx-pidlg-menu button').count()) !== 10) throw new Error('▸-listen viser ikke de 10 andre af de 11');
    await page.locator('.cx-pidlg-menu button').first().click();
    await page.locator('.cx-pidlg .cx-pidlg-row', { hasText: 'Long Shots' }).locator('.cx-tich', { hasText: 'Yes' }).click();
    // Marking Man → Opposition-cellen (0x8a6c1c): "Opposition" og ▸-menuen (uden kamp kun "Opposition")
    await page.locator('.cx-pidlg .cx-pidlg-row', { hasText: 'Marking' }).locator('.cx-tich', { hasText: 'Man' }).click();
    if (!(await page.locator('.cx-pidlg-opp', { hasText: 'Opposition' }).count())) throw new Error('Marking Man viser ikke Opposition-cellen');
    await page.locator('.cx-pidlg-opp .cx-pidlg-pick').click();
    // før kampen (0x8abe30): med en kamp inden for 8 dage næste modstanders forudsagte 11 + bænk (0x8ab480(i, 1)) + "Opposition", ellers kun "Opposition"
    const nOpp = await page.locator('.cx-pidlg-oppmenu button').count();
    // forudsigelsen (0x8abe30) tager kun modstanderens raske, ikke-udelukkede spillere (højst 50): har modstanderen under 11 af dem, er menuen kortere
    // (det rigtige antal afhænger af spillets tilfældige frø – CI 11/12: 10 punkter) – så kræves 11 + bænk kun, når han har mindst 11 raske
    const oppInfo = await page.evaluate(() => { const g = window.__cm.gs(); let best; for (const f of Object.values(g.fixtures)) { if (f.result || f.date < g.date || (f.home !== g.userClub && f.away !== g.userClub)) continue; if (!best || f.date < best.date) best = f; } if (!best) return null; const o = best.home === g.userClub ? best.away : best.home; const sq = Object.values(g.players).filter((p) => p.club === o); return { opp: o, total: sq.length, healthy: sq.filter((p) => !p.injury).length }; });
    if (nOpp !== 1 && nOpp < 12 && !(oppInfo && oppInfo.healthy < 11 && nOpp - 1 >= 1 && nOpp - 1 <= oppInfo.healthy)) throw new Error(`Opposition-menuen før kampen: ${nOpp} punkter (1 eller 11 + bænk + Opposition; modstander ${JSON.stringify(oppInfo)}): ${(await page.locator('.cx-pidlg-oppmenu button').allInnerTexts()).join(' | ')}`);
    if (!/Opposition/.test(await page.locator('.cx-pidlg-oppmenu button').last().innerText())) throw new Error('Opposition-menuens sidste punkt er ikke Opposition');
    await page.locator('.cx-pidlg-oppmenu button').last().click();
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-spillerinstruktioner.png` });
    await page.locator('.cx-pidlg .cx-tidlg-foot button.primary').click();
    await page.waitForSelector('.cx-pidlg', { state: 'detached', timeout: 5000 });
    await page.locator('.cx-foot .cx-tac-ok').click();
    await page.waitForTimeout(150);
    if (!(await gs(() => (window.__cm.gs().tactic.individual ?? []).some((x) => x?.cm && (x.cm.lo & 0x20000000) && (x.cm.tb & 0x14) === 0x14)))) throw new Error('spillerinstruktionen (Long Shots Yes, Marking Man/Opposition) blev ikke gemt');
  });
  await step('konto og opdateringsmails efter første sæson', async () => {
    const title = await t('news.title');
    await page.evaluate(() => { const g = window.__cm.gs(); g.manager.history = [...(g.manager.history ?? []), { season: 2025, club: g.userClub, league: '', pos: 5 }]; window.__cm.notify?.(); });
    await go({ name: 'inbox' });
    await page.waitForSelector(`.modal-head:has-text("${title}")`, { timeout: 10000 });
    await page.waitForTimeout(500); if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/${look}-konto-spoergsmaal.png` });
    await page.locator('.modal .link-btn', { hasText: await t('news.later') }).click();
    await page.waitForSelector('.modal-head', { state: 'detached', timeout: 5000 });
    if (!prompts.includes('asked') || !prompts.includes('later')) throw new Error(`svarene blev ikke talt: ${prompts}`);
    const st = await page.evaluate(() => localStorage.getItem('cm0102.newsPrompt'));
    if (!st?.startsWith('later:')) throw new Error(`"Ikke nu" blev ikke husket: ${st}`);
    await page.evaluate(() => { const g = window.__cm.gs(); g.manager.history = g.manager.history.slice(0, -1); });
  });
  if (look === 'klassisk') await step('Penalty Takers', async () => {
    await go({ name: 'tactics' });
    await page.locator('.cx-drop-btn', { hasText: 'Tactics' }).first().click();
    await page.locator('.cx-drop-pop button, .cx-drop-pop [role=menuitem]', { hasText: 'Penalty Takers' }).first().click();
    await page.waitForSelector('.cx-pens .cx-pen-num', { timeout: 5000 });
    await page.locator('.cx-pens .cx-greybtn', { hasText: 'Clear Squad' }).click();
    const nums = page.locator('.cx-pens .cx-pen-num');
    await nums.nth(3).click(); await page.locator('.cx-pens .cx-pen-num:not(.on)').first().click();
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-straffeskytter.png` });
    await page.locator('.cx-pens .cx-pen-done').click();
    await page.waitForSelector('.cx-tac-pitch', { timeout: 5000 });
    await tacOk();
    const order = await gs(() => window.__cm.gs().tactic.penOrder);
    if (order?.length !== 2) throw new Error(`rækkefølgen blev ikke sat: ${JSON.stringify(order)}`);
    await go({ name: 'tactics' });
    // Save As: spillets egen navneboks (ikke browserens prompt)
    await page.locator('.cx-drop-btn', { hasText: 'Tactics' }).first().click();
    await page.locator('.cx-drop-pop button, .cx-drop-pop [role=menuitem]', { hasText: 'Save As' }).first().click();
    await page.locator('.cx-dlg-input').fill('E2E taktik');
    await page.locator('.cx-confirm button.primary').click();
    const saved = await gs(() => window.__cm.gs().savedTactics.map((x) => x.name));
    if (!saved.includes('E2E taktik')) throw new Error(`taktikken blev ikke gemt: ${saved}`);
    // Edit → Copy All, Reflect, Paste: formationen er som før
    const before = await gs(() => JSON.stringify(window.__cm.gs().tactic.slots));
    const edit = async (label) => { await page.locator('.cx-drop-btn', { hasText: 'Edit' }).first().click(); await page.locator('.cx-drop-pop button, .cx-drop-pop [role=menuitem]', { hasText: label }).first().click(); };
    await edit('Copy All'); await edit('Reflect'); await edit('Paste');
    await tacOk();
    if (before !== await gs(() => JSON.stringify(window.__cm.gs().tactic.slots))) throw new Error('Paste gav ikke den kopierede formation tilbage');
  });
  if (look === 'klassisk') await step('Referee Stats', async () => {
    const lg = await gs(() => { const g = window.__cm.gs(); return g.clubs[g.userClub].league; });
    await go({ name: 'competitions', id: lg });
    await page.locator('.cx-subrow button, .cx-sub button', { hasText: 'Referee Stats' }).first().click();
    await page.waitForSelector('.cx-refs', { timeout: 5000 });
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-dommere.png` });
  });
  if (look === 'klassisk') await step('liga med play-off: første fane hedder Stages, Stage-menuen har League/Playoff (billede 4/12)', async () => {
    const lg = await gs(() => { const g = window.__cm.gs(); return g.comps.CM8 && g.dbKind === 'cm0102' ? 'CM8' : ''; });
    if (!lg) return; // kun med originalens engelske ligaer (First Division har play-off)
    await go({ name: 'competitions', id: lg });
    await page.locator('.cx-tabrow button, .tabs button', { hasText: 'Stages' }).first().waitFor({ timeout: 5000 });
    await page.locator('.cx-drop-btn', { hasText: 'Stage' }).first().click();
    await page.locator('.cx-drop-pop button', { hasText: 'League' }).first().waitFor({ timeout: 3000 });
    await page.keyboard.press('Escape');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-liga-stages.png` });
  });
  if (look === 'klassisk') await step('trup: Sort By Condition viser konditionen i kolonnen (brugerønske #8)', async () => {
    await go({ name: 'squad' });
    await page.locator('.cx-drop-btn', { hasText: 'Sort By' }).first().click();
    await page.locator('.cx-drop-pop button', { hasText: 'Condition' }).first().click();
    // originalens visninger: Condition står i Selection-visningen (Selection Info: Position, Form, Morale, Cond.)
    await page.waitForFunction(() => /%$/.test(document.querySelector('.cx-sq-info[data-col="cond"]')?.textContent ?? ''), null, { timeout: 5000 });
    // brugerønske #10: udtagelsesmenuen (sidste spiller) ligger helt inden for skærmen og kan rulles
    const sel = page.locator('.cx-sel .cx-selbtn'); await sel.nth(await sel.count() - 1).click();
    const box = await page.evaluate(() => { const r = document.querySelector('.cx-sel .cx-drop-pop').getBoundingClientRect(); return { top: r.top, bottom: r.bottom, h: innerHeight }; });
    if (box.top < 0 || box.bottom > box.h) throw new Error(`udtagelsesmenuen går uden for skærmen: ${JSON.stringify(box)}`);
    await page.keyboard.press('Escape');
  });
  // ægte CM 01/02 (originalens trupskærm): View-menuen, blå udtagelsesfelter, grøn strimmel, ingen omklædningsrum, ligaens navn på knappen
  if (look === 'klassisk') await step('trup som i CM 01/02 (ægte tilstand): View-menu og farver', async () => {
    await gs(() => { window.__e2eSqMode = window.__cm.gs().options.mode; window.__cm.gs().options.mode = 'authentic'; });
    try {
      await go({ name: 'squad', state: { cview: 'trad' } });
      await page.waitForSelector('.cx-sq-orig .cx-sq-row', { timeout: 5000 });
      await page.locator('.cx-drop-btn', { hasText: 'View' }).first().click();
      const items = (await page.locator('.cx-drop-pop button').allInnerTexts()).map((s) => s.replace(/[✓▸]/g, '').trim()).filter(Boolean);
      const want = ['Traditional', 'Contract', 'Selection', 'Stats', 'More Stats', 'Attributes', 'Other', 'Penalty Takers'];
      if (JSON.stringify(items) !== JSON.stringify(want)) throw new Error(`View-menuen: ${JSON.stringify(items)}`);
      if (!(await page.locator('.cx-drop-pop .cx-drop-sep').count())) throw new Error('View-menuen mangler skillelinjen før Penalty Takers');
      await page.locator('.cx-drop-pop button', { hasText: 'Contract' }).first().click();
      await page.waitForFunction(() => document.querySelector('.cx-sq-head')?.textContent?.includes('Contract Info') && !!document.querySelector('.cx-sq-info[data-col="wage"]'), null, { timeout: 5000 });
      // Kolonneoverskrifter skal følge data også når rullebjælken optager plads.
      const aligned = await page.locator('.cx-sq-cols.one').evaluate(panel => {
        const head = panel.querySelector('.cx-sq-colhead');
        const row = panel.querySelector('.cx-sq-row:not(.cx-sq-colhead)');
        return head && row && head.children.length === row.children.length && [...head.children].every((cell, i) =>
          Math.abs(cell.getBoundingClientRect().left - row.children[i].getBoundingClientRect().left) <= 1);
      });
      if (!aligned) throw new Error('Trup: kolonneoverskrifter står forskudt for spillerne');
      // #51: klik på en synlig egenskab sorterer spillerne, ikke opstillingen.
      await page.locator('.cx-drop-btn', { hasText: 'View' }).first().click();
      await page.locator('.cx-drop-pop button', { hasText: 'Attributes' }).first().click();
      await page.locator('.cx-sq-attr-head [data-attr="acceleration"]').waitFor({ timeout: 5000 });
      const headers = await page.locator('.cx-sq-attr-head button').allInnerTexts();
      if (headers.join(',') !== 'Pkd,Inf,Name,Acc,Agi,Bal,Hea,Jum,Pac,Sta,Str,Tec,Value') throw new Error(`Physical Attributes: ${headers}`);
      await page.locator('.cx-tools .cx-sq-agroup .cx-drop-btn').click();
      await page.locator('.cx-drop-pop button', { hasText: 'Attacking' }).first().click();
      const lineup = () => page.evaluate(() => JSON.stringify(window.__cm.gs().tactic.lineup));
      const initial = await lineup();
      for (const [attr, direction] of [['finishing', -1], ['finishing', 1], ['crossing', -1]]) {
        await page.locator(`.cx-sq-attr-head button[data-attr="${attr}"]`).click();
        const values = await page.locator(`.cx-sq-cols.one [data-col="${attr}"]`).evaluateAll(cells => cells.map(c => Number(c.textContent)));
        if (new Set(values).size < 2 || !values.every((v, i) => !i || direction * (v - values[i - 1]) >= 0)) throw new Error(`Forkert sortering af ${attr}: ${values}`);
      }
      if (initial !== await lineup()) throw new Error('Sortering af egenskaber ændrede opstillingen');
      await go({ name: 'squad', state: { cview: 'trad' } });
      await page.waitForSelector('.cx-sq-orig .cx-sq-row', { timeout: 5000 });
      const look2 = await page.evaluate(() => {
        const bg = (el) => (el ? getComputedStyle(el).backgroundColor : '');
        const sel = document.querySelector('.cx-sq-orig .cx-selbtn.xi') ?? document.querySelector('.cx-sq-orig .cx-selbtn');
        const slot = document.querySelector('.cx-sq-orig .cx-slot:not(.filled):not(.off)') ?? document.querySelector('.cx-sq-orig .cx-slot');
        const full = document.querySelector('.cx-sq-orig .cx-slot.filled');
        return { sel: bg(sel), selFg: sel ? getComputedStyle(sel).color : '', slot: bg(slot), slotFg: slot ? getComputedStyle(slot).color : '', fullFg: full ? getComputedStyle(full).color : '',
          slots: [...document.querySelectorAll('.cx-sq-orig .cx-slot')].map((x) => x.textContent), off: document.querySelectorAll('.cx-sq-orig .cx-slot.off').length,
          tags: [...document.querySelectorAll('.cx-sq-orig .cx-sq-tag')].map((x) => x.textContent).filter(Boolean),
          stars: [...document.querySelectorAll('.cx-sq-orig .cx-sq-name')].some((x) => x.textContent.endsWith('*')),
          dressing: !!document.querySelector('.cx-sq-orig .panel'), count: /Team \d+\/11/.test(document.querySelector('.cx-sq-orig')?.textContent ?? ''),
          division: [...document.querySelectorAll('.cx-subrow button')].map((b) => b.textContent).find((x) => /\d+(st|nd|rd|th) in /.test(x ?? '')) ?? '' };
      });
      if (look2.sel !== 'rgb(0, 0, 125)' || look2.selFg !== 'rgb(255, 255, 255)') throw new Error(`udtagelsesfeltet skal være blåt med hvid tekst: ${look2.sel} / ${look2.selFg}`);
      if (look2.slot !== 'rgb(24, 63, 12)' || !['rgb(255, 255, 255)', 'rgb(255, 242, 31)'].includes(look2.slotFg)) throw new Error(`strimlen skal være mørkegrøn (#183f0c, målt i originalen) med hvid tekst: ${look2.slot} / ${look2.slotFg}`);
      if (look2.fullFg !== 'rgb(255, 242, 31)') throw new Error(`en optaget plads i strimlen skal have gul tekst (originalen): ${look2.fullFg}`);
      if (look2.slots[0] !== 'GK' || !look2.slots.includes('SB9')) throw new Error(`strimlen: ${look2.slots.join(' ')}`);
      if (look2.tags.some((x) => ['Fgn'].includes(x))) throw new Error(`ikke-originale mærker (Int er originalt – ejerens Man Utd-billede 18/11): ${look2.tags.join(' ')}`);
      if (look2.stars || look2.dressing || look2.count || look2.division) throw new Error(`ikke-originale elementer: ${JSON.stringify(look2)}`);
      // hover på et udtagelsesfelt må ikke ændre farven
      const b = page.locator('.cx-sq-orig .cx-selbtn').first(); await b.hover();
      if ((await b.evaluate((el) => getComputedStyle(el).backgroundColor)) !== 'rgb(0, 0, 125)') throw new Error('hover ændrer udtagelsesfeltets farve');
      // træk en plads fra strimlen ned på en spiller uden plads: spilleren sættes på pladsen (originalen)
      // en spiller uden plads, der står i listen (ikke skadet – forsæsonen giver startskader)
      // kun rækker, der allerede er synlige sammen med strimlen (ellers ruller dragTo den ene ud af billedet – det gjorde testen ustabil)
      const shown = await page.locator('.cx-sq-orig .cx-sq-row [data-pid]').evaluateAll((els) => els.filter((e) => { const r = e.getBoundingClientRect(); return r.top > 0 && r.bottom < window.innerHeight; }).map((e) => Number(e.getAttribute('data-pid'))));
      const free = await gs((ids) => { const g = window.__cm.gs(); const t = g.tactic; return ids.find((id) => { const p = g.players[id]; return p && p.club === g.userClub && !p.loan && !p.virtual && !p.reserves && !p.injury && !(p.banned > 0) && !t.lineup.includes(id) && !t.bench.includes(id); }) ?? 0; }, shown);
      if (free) {
        const target = page.locator(`.cx-sq-orig .cx-sq-row:has([data-pid="${free}"])`).first();
        // HTML5-træk med syntetiske hændelser (Playwrights dragTo var ustabil her): dragstart på pladsen, dragover + drop på spillerens række
        const src = await page.locator('.cx-sq-orig .cx-slot.xi').nth(1).elementHandle();
        const dst = await target.elementHandle();
        await page.evaluate(([a, b]) => {
          const dt = new DataTransfer();
          a.dispatchEvent(new DragEvent('dragstart', { bubbles: true, cancelable: true, dataTransfer: dt }));
          b.dispatchEvent(new DragEvent('dragenter', { bubbles: true, cancelable: true, dataTransfer: dt }));
          b.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dt }));
          b.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt }));
          a.dispatchEvent(new DragEvent('dragend', { bubbles: true, cancelable: true, dataTransfer: dt }));
        }, [src, dst]);
        // strimlens rækkefølge følger pladserne, ikke lineup-indekset – det afgørende er, at han nu står i de 11
        await page.waitForFunction((id) => window.__cm.gs().tactic.lineup.includes(id), free, { timeout: 5000 }).catch(async () => {
          const d = await gs((id) => { const g = window.__cm.gs(); const p = g.players[id]; return { id, club: p?.club === g.userClub, res: p?.reserves, inj: !!p?.injury, ban: p?.banned, virt: p?.virtual, l1: g.tactic.lineup[1], inLineup: g.tactic.lineup.includes(id), inBench: g.tactic.bench.includes(id), slot1: document.querySelectorAll('.cx-sq-orig .cx-slot.xi')[1]?.className }; }, free);
          throw new Error(`trækket fra strimlen ned på en spiller satte ham ikke på pladsen ${JSON.stringify(d)}`);
        });
      }
      // klik på en besat plads i strimlen tømmer den
      const before = await gs(() => window.__cm.gs().tactic.lineup.filter(Boolean).length);
      await page.locator('.cx-sq-orig .cx-slot.filled').first().click();
      await page.waitForFunction((n) => window.__cm.gs().tactic.lineup.filter(Boolean).length === n - 1, before, { timeout: 5000 });
      if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-trup-original.png` });
      await page.locator('.cx-drop-btn', { hasText: 'Assistant' }).first().click();
      await page.locator('.cx-drop-pop button').first().click();
      // de andre klubfaner som originalen: Next Match med hub og Print, Fixtures med Cancel/Arrange, Stats med originalens 16 rækker
      await go({ name: 'assistant' });
      await page.waitForSelector('.cx-tabrow .cx-tabs button, .cx-tabrow button', { timeout: 5000 });
      if (await page.locator('.cx-print').count()) throw new Error('Print-knappen skal være fjernet');
      await go({ name: 'fixtures' });
      await page.locator('.cx-drop-btn', { hasText: 'Arrange' }).first().waitFor({ timeout: 5000 });
      // den originale database: computerens venskabskampe/turnéer i forsæsonen (cmFriendly.ts) står i Fixtures som "Friendly" før første ligakamp
      // (en computerklubs kamp – menneskets klub har også venskabskampe fra forkørslen, men ruten til egen klub viser andre skærme)
      if (ENGINE_GRID) {
        const fc = await gs(() => {
          const g = window.__cm.gs();
          const firstLeague = (c) => Object.values(g.fixtures).filter((f) => g.comps[f.comp]?.type === 'league' && (f.home === c || f.away === c)).map((f) => f.date).sort()[0] ?? '9999';
          const f = Object.values(g.fixtures).find((x) => x.comp === 'FRIENDLY' && x.away !== g.userClub && x.home !== g.userClub && g.clubs[x.away]?.nation === g.clubs[g.userClub]?.nation && x.date < firstLeague(x.away));
          return f ? f.away : 0;
        });
        if (!fc) throw new Error('ingen venskabskamp før første ligakamp i den originale database');
        await go({ name: 'club', id: fc, state: { cview: 'fixtures' } });
        await page.locator('.cx-fx-comp.friendly', { hasText: 'Friendly' }).first().waitFor({ timeout: 5000 }).catch(() => { throw new Error('Fixtures viser ikke venskabskampen som "Friendly"'); });
        if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-venskabskampe-original.png` });
        const previous = page.viewportSize();
        try {
          await page.setViewportSize({ width: 390, height: 844 });
          const friendly = page.locator('.cx-fx-comp.friendly', { hasText: 'Friendly' }).first();
          await friendly.waitFor({ timeout: 5000 });
          const layout = await friendly.evaluate(el => {
            const row = el.parentElement;
            const opp = row.querySelector('.cx-fx-opp');
            return { club: opp.textContent, width: row.clientWidth, content: row.scrollWidth,
              gap: el.getBoundingClientRect().top - opp.getBoundingClientRect().bottom,
              clip: opp.scrollHeight - opp.clientHeight };
          });
          if (layout.content > layout.width + 1 || layout.gap < -1 || layout.clip > 1)
            throw new Error(`Mobil: overløb, overlap eller klip i kampprogrammet: ${JSON.stringify(layout)}`);
        } finally { if (previous) await page.setViewportSize(previous); }
      }
      await go({ name: 'club', state: { cview: 'stats' } });
      await page.waitForSelector('.cx-finv-orig .cx-fin-stats', { timeout: 5000 });
      const n = await page.locator('.cx-finv-orig .cx-fin-stats > div').count();
      if (n !== 16) throw new Error(`Stats har ${n} rækker (originalen 16)`);
      // et resultat uden kamprapport (computerklubbernes kampe) kan åbnes: Match Overview med målscorerne
      const other = await gs(() => { const g = window.__cm.gs(); return Object.values(g.fixtures).find((f) => f.result && !g.reports[f.id] && f.home !== g.userClub && f.away !== g.userClub)?.id ?? 0; });
      if (other) {
        await go({ name: 'report', id: other });
        await page.waitForSelector('.match-screen .cx-tabrow, .match-screen .tabs', { timeout: 5000 }).catch(() => { throw new Error('et andet holds resultat åbner ikke kampskærmen'); });
      }
      // Funds (Player & Staff Search) åbner originalens Finances & Info – ikke den moderne økonomiskærm
      await go({ name: 'transfers' });
      await page.locator('.cx-funds').first().click();
      await page.waitForSelector('.cx-finv-orig', { timeout: 5000 }).catch(() => { throw new Error('Funds åbner ikke originalens økonomioversigt'); });
      if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-klubstats-original.png` });
    } finally {
      // tilbage til spillets tilstand (med E2E_ENGINE=original er den ægte – før blev den altid sat til 'extended')
      await gs(() => { window.__cm.gs().options.mode = window.__e2eSqMode ?? 'extended'; });
    }
  });
  if (look === 'klassisk') await step('klubbens History (Man Utd History)', async () => {
    await go({ name: 'squad' });
    await page.locator('.cx-subrow button', { hasText: 'History' }).last().click();
    await page.waitForSelector('.cx-chist .cx-chist-row', { timeout: 5000 });
    for (const tab of ['Competitions', 'Landmarks', 'Positions', 'Attendances']) { await page.getByRole('button', { name: tab, exact: true }).first().click(); await page.waitForTimeout(100); }
    for (const tab of ['Results', 'Sequences', 'Players', 'Transfers']) { await page.locator('.cx-subrow button', { hasText: tab }).first().click(); await page.waitForTimeout(100); }
    await page.getByRole('button', { name: 'Records', exact: true }).first().click();
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-klubhistorie.png` });
    await checkScreen('klubhistorie');
  });
  if (look === 'klassisk') await step('turneringens History (FA Premier League History)', async () => {
    const lg = await gs(() => { const g = window.__cm.gs(); return g.clubs[g.userClub].league; });
    await go({ name: 'competitions', id: lg });
    await page.waitForSelector('.cx-subrow button', { timeout: 5000 });
    await page.locator('.cx-subrow button', { hasText: 'History' }).last().click();
    await page.waitForSelector('.cx-chist-comp .cx-chist-wh', { timeout: 5000 });
    for (const tab of ['Records', 'Attendances', 'Results']) {
      await page.getByRole('button', { name: tab, exact: true }).first().click(); await page.waitForSelector('.cx-chist-comp .cx-chist-row, .cx-chist-comp .cx-empty', { timeout: 5000 });
    }
    for (const tab of ['Sequences', 'Teams', 'Players']) {
      await page.locator('.cx-subrow button', { hasText: tab }).first().click(); await page.waitForSelector('.cx-chist-comp .cx-chist-row, .cx-chist-comp .cx-empty', { timeout: 5000 });
    }
    await page.getByRole('button', { name: 'Records', exact: true }).first().click();
    const rows = await page.locator('.cx-chist-comp .cx-chist-row').count();
    if (rows < 15) throw new Error(`Records har ${rows} rækker`);
    await page.locator('.cx-tools button', { hasText: 'View' }).first().click(); await page.locator('.cx-drop-pop >> text=Current').click();
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-turneringshistorik.png` });
    await checkScreen('turneringens historik');
  });
  if (look === 'klassisk') await step('Selected League(s)', async () => {
    await go({ name: 'leagues' }); await page.waitForSelector('.cx-sl .cx-sl-row.lg-sel', { timeout: 5000 });
    if (ENGINE_GRID && await page.locator('.cx-sl .cx-tac-hint').count()) throw new Error('Selected League(s): forklaringsteksten findes ikke i CM 01/02');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-ligaer.png` });
    await go({ name: 'ranking' }); await page.waitForSelector('.cx-subtitle', { timeout: 5000 }); await page.waitForTimeout(800);
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-halloffame.png` });
    // originalens Hall of Fame-tabeller er tomme ved spilstart – intet tjek for tom skærm
    if (ENGINE_GRID) {
      // ægte tilstand: originalens Hall of Fame (28 tabeller) – ikke CM Rebornes pointmodel
      if (await page.locator('.cx-hof-orig').count() !== 1) throw new Error('Hall of Fame: originalens skærm mangler');
      if (/Projection|How points work/i.test(await page.locator('.cx-hof-orig').innerText())) throw new Error('Hall of Fame: CM Rebornes pointmodel i ægte tilstand');
      await page.click('.cx-tools .cx-drop-btn'); await page.locator('.cx-drop-pop button', { hasText: 'English League' }).first().click();
      await page.waitForFunction(() => document.querySelector('.cx-subtitle')?.textContent === 'English League', null, { timeout: 3000 });
      await go({ name: 'scouting' }); await page.waitForTimeout(500);
      if (await page.locator('.insight, .cols').count()) throw new Error('scouting: den moderne skærm vises i ægte tilstand');
      await checkScreen('scouting → Scout #1');
    }
  });
  if (look === 'klassisk') await step('Game Options → Om dette spil (database, tilstand, kampmotor)', async () => {
    await page.click('.cx-gopt');
    // ægte CM 01/02: Game Options har hverken Help eller Awards, og ingen emoji i menuen
    if (ENGINE_GRID) {
      const items = await page.locator('.cx-drop-pop button').allInnerTexts();
      for (const bad of ['Help', 'Awards']) if (items.some((x) => x.trim() === bad)) throw new Error(`Game Options: ${bad} findes ikke i CM 01/02`);
      if (items.some((x) => /[\u{1F300}-\u{1FAFF}\u2605]/u.test(x))) throw new Error('Game Options: emoji/stjerner i menuen');
    }
    await page.locator('.cx-drop-pop >> text=About this game').click();
    await page.waitForSelector('.game-info table', { timeout: 5000 });
    const txt = await page.locator('.game-info').innerText();
    for (const k of ['Database', 'Mode', 'Match engine', 'Club', 'Version']) if (!txt.includes(k)) throw new Error(`Om dette spil mangler ${k}`);
    await page.waitForTimeout(500); await page.screenshot({ path: `${OUT}/klassisk-om-spillet.png` });
    await page.keyboard.press('Escape'); await page.mouse.click(5, 5);
    if (await page.locator('.modal-bg').count()) await page.locator('.modal-bg').first().click({ position: { x: 3, y: 3 } });
  });
  // Go on holiday ?: originalens syv valg i rækkefølge, alle slået fra
  if (look === 'klassisk') await step('Go on holiday ? har de 7 valg, alle fra', async () => {
    await page.click('.cx-mgr');
    await page.locator('.cx-drop-pop button', { hasText: 'Go on Holiday' }).first().click();
    await page.waitForSelector('.cx-confirm [data-hol]', { timeout: 5000 });
    const opts = await page.locator('.cx-confirm [data-hol]').evaluateAll((els) => els.map((e) => ({ t: e.textContent.trim(), on: e.classList.contains('on') })));
    const want = ['Reject all offers for players', 'Reject all offers below asking price', 'Do not buy any players', 'Only buy players from shortlist', 'Apply for manager position at higher reputation clubs', 'Use current match tactics', 'Use current team selection when possible'];
    if (JSON.stringify(opts.map((o) => o.t)) !== JSON.stringify(want)) throw new Error('ferie-valgene: ' + JSON.stringify(opts.map((o) => o.t)));
    if (opts.some((o) => o.on)) throw new Error('ferie-valg slået til som standard');
    await page.screenshot({ path: `${OUT}/klassisk-ferie.png` });
    await page.locator('.cx-confirm .cx-dlg-foot button', { hasText: 'No' }).click();
    await page.waitForTimeout(300);
  });
  // fællesspil i klassisk: lobby som klassisk skærm, Ready-knappen (før/efter), Invite/Host/Install/Cloud i Game Options – ingen moderne elementer
  if (look === 'klassisk') await step('fællesspil: klassisk lobby, Ready før/efter, Invite/Host/Install/Cloud i Game Options', async () => {
    const mkRoom = (ready) => ({ code: 'ABCDE', host: 'p1', status: 'playing', version: 1, snapshot: '', date: '2001-07-14', lastApplied: 0, actionCount: 0, settings: {}, processing: null, lastTurn: '',
      players: [{ pid: 'p1', name: 'Host M', club: 1, ready, joined: '' }, { pid: 'p2', name: 'Other M', club: 2, ready: false, joined: '' }] });
    let me = false;
    await page.route(/\/api\/mp\?op=ready/, async (r) => { me = JSON.parse(r.request().postData() ?? '{}').ready; await r.fulfill({ contentType: 'application/json', body: JSON.stringify(mkRoom(me)) }); });
    const wsel = (sel, ms = 8000) => page.waitForSelector(sel, { timeout: ms }).catch(async () => { const h = await page.evaluate((q) => { const e = document.querySelector(q); const r = e?.getBoundingClientRect(); const cs = e && getComputedStyle(e); return `${r ? [r.x, r.y, r.width, r.height].join(',') : 'ingen'} ${cs?.visibility} ${cs?.display} ${cs?.opacity}`; }, sel); throw new Error(`mangler ${sel}: ${h.replace(/\n/g, ' ')}`); });
    const noModern = async (what) => {
      if (await page.locator('.sidenav:visible, .topbar:visible, .fullscreen-btn:visible, .app-btn:visible').count()) throw new Error(`${what}: moderne elementer synlige`);
    };
    // lobby (jeg er ikke med i spillet endnu, pid p3)
    await page.evaluate((room) => { window.__cm.devFakeSession(room, 'p2', false); }, mkRoom(false));
    await wsel('[data-testid=online-lobby]');
    await noModern('lobby');
    if (!(await page.locator('.cx-dlg .cx-title').count()) || !(await page.locator('.cx-online-tbl').count())) throw new Error('lobbyen er ikke klassisk (titelbjælke + tabel)');
    const lobbyTxt = await page.locator('.cx-dlg').innerText();
    if (!/Waiting for other players\.\.\./.test(lobbyTxt) || /[\u{1F300}-\u{1FAFF}\u2713\u23F3]/u.test(lobbyTxt)) throw new Error(`lobby-tekst: ${lobbyTxt.slice(0, 120)}`);
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-fællesspil-lobby.png` });
    // i spillet: Continue Game før, Ready efter, kun de originale knapper i sidebjælken
    await page.evaluate((room) => { window.__cm.devFakeSession(room, 'p1', true); }, mkRoom(false));
    await page.waitForFunction(() => !!document.querySelector('.cx-side [data-testid=online-continue]'), null, { timeout: 10000 });
    await page.waitForTimeout(500);
    await noModern('i spillet');
    // CM Reborn-sektionen (Install app m.m.) er en egen sektion nederst i sidebaren – ikke fællesspillets ekstra; den må ikke skubbe Invite/Players ud
    const side = await page.evaluate(() => [...document.querySelectorAll('.cx-side > :not(.cx-reborn)')].map((e) => e.innerText).join('\n'));
    if (!(await page.locator('.cx-side .cx-reborn').isVisible())) throw new Error('CM Reborn-sektionen mangler i fællesspillets sidebjælke');
    if (/Host|Install|full screen|Lobby/i.test(side) || !/Invite/.test(side) || !/Players/.test(side)) throw new Error(`sidebjælken har fællesspil-ekstra: ${side.replace(/\n/g, ' | ')}`);
    const before = (await page.locator('.cx-side [data-testid=online-continue]').innerText()).trim();
    if (/Ready/i.test(before)) throw new Error(`knappen siger Ready, før man har trykket: ${before}`);
    // læs eventuelle ulæste beskeder, så klikket melder klar
    await page.evaluate(() => { const g = window.__cm.gs(); g.news.forEach((n) => { n.read = true; }); g.pendingFixture = undefined; window.__cm.notify(); });
    await page.locator('.cx-side [data-testid=online-continue]').click();
    await page.waitForFunction(() => /^Ready$/i.test(document.querySelector('.cx-side [data-testid=online-continue]')?.textContent?.trim() ?? ''), null, { timeout: 10000 });
    const note = await page.locator('.cx-side [data-testid=online-note]').innerText();
    if (!/Waiting for other players\.\.\./.test(note)) throw new Error(`statuslinje efter klar: ${note}`);
    // Invite og Players er egne punkter i sidebjælken i fællesspil (ejerens ønske 18/11) – ikke i Game Options
    await page.evaluate((room) => { window.__cm.devFakeSession(room, 'p1', true); }, mkRoom(true));
    await page.click('.cx-gopt');
    const items = (await page.locator('.cx-drop-pop button').allInnerTexts()).map((x) => x.trim());
    if (items.some((x) => /^Invite|^Host controls$|^Online multiplayer$/.test(x))) throw new Error(`Invite/Host/Multiplayer ligger stadig i Game Options: ${items.join(' | ')}`);
    if (items.some((x) => /Save game to cloud/.test(x))) throw new Error('Save game to cloud findes i fællesspil');
    await page.keyboard.press('Escape'); await page.mouse.click(5, 5);
    await page.click('[data-testid=mp-invite-btn]');
    await wsel('[data-testid=mp-section]');
    if ((await page.locator('[data-testid=mp-code]').innerText()).trim() !== 'ABCDE') throw new Error('invitationskoden mangler i Invitér-vinduet');
    await page.locator('.modal-head .x').first().click();
    await page.click('[data-testid=mp-players-btn]');
    await wsel('[data-testid=mp-players]');
    if (!/Host controls/.test(await page.locator('[data-testid=mp-section]').innerText())) throw new Error('værtens kontrolpanel mangler i Spillere-vinduet');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-fællesspil-vært.png` });
    await page.locator('.modal-head .x').first().click();
    await page.evaluate(() => { window.__cm.closeSession(); window.__cm.notify(); });
    await page.unroute(/\/api\/mp\?op=ready/);
    // enkeltspil: Save game to cloud findes i Game Options
    await page.waitForTimeout(300);
    await page.click('.cx-gopt');
    const items2 = (await page.locator('.cx-drop-pop button').allInnerTexts()).map((x) => x.trim());
    if (!items2.includes('Save game to cloud')) throw new Error(`Save game to cloud mangler: ${items2.join(' | ')}`);
    await page.keyboard.press('Escape'); await page.mouse.click(5, 5);
  });
  if (look === 'klassisk') await step('turneringsskærm: farver følger den valgte turnering', async () => {
    const lg = await gs(() => { const g = window.__cm.gs(); return g.clubs[g.userClub].league; });
    await go({ name: 'competitions', id: 'CL', state: { cid: lg } });
    await page.waitForTimeout(200);
    const bg = await page.locator('.cx-title').first().evaluate((el) => getComputedStyle(el).backgroundColor);
    if (bg === 'rgb(0, 0, 0)') throw new Error('ligaen fik Champions Leagues sorte titelbjælke');
  });
  if (look === 'klassisk') await step('turneringsskærm: Stages – Stage-menu og gruppelink fra kampdagen', async () => {
    await go({ name: 'competitions', id: 'CL', state: { 'cup:CL': 'rounds', 'stg:CL': 'G', 'grp:CL': 'A' } });
    await page.waitForTimeout(200);
    const title = async () => (await page.locator('[data-testid=cup-stage-title]').first().innerText()).trim();
    if (!/^Phase 1 Group/.test(await title())) throw new Error(`CL Stages: forkert overskrift "${await title()}"`);
    await page.locator('.cx-tools-inline .cx-drop-btn', { hasText: /^Stage/ }).first().click();
    const stages = (await page.locator('.cx-drop-pop button').allInnerTexts()).map((x) => x.replace(/^✓\s*/, '').trim());
    for (const s of ['First Qualifying Phase', 'Second Qualifying Phase', 'Third Qualifying Phase', 'Phase 1 Group Stage', 'Phase 2 Group Stage', 'Quarter Final', 'Semi Final', 'Final']) if (!stages.includes(s)) throw new Error(`Stage-menuen mangler "${s}": ${stages.join(' | ')}`);
    await page.locator('.cx-drop-pop button', { hasText: /^Quarter Final$/ }).click();
    await page.waitForTimeout(100);
    if ((await title()) !== 'Quarter Final') throw new Error(`Stage-skift virkede ikke: "${await title()}"`);
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-cl-stages.png` });
    // kampdagens "Group X"-overskrift er et link til gruppen
    const link = await gs(() => { const g = window.__cm.gs(); return Object.values(g.fixtures).find((f) => f.comp === 'CL' && f.stage?.startsWith('G') && f.stage.length === 2)?.stage ?? null; });
    if (link) {
      const day = await gs(() => { const g = window.__cm.gs(); return Object.values(g.fixtures).find((f) => f.comp === 'CL' && f.stage?.startsWith('G') && f.stage.length === 2).id; });
      await go({ name: 'matchday', id: day });
      await page.waitForSelector('[data-testid=md-group-link]', { timeout: 5000 });
      await page.locator('[data-testid=md-group-link]').first().click();
      await page.waitForTimeout(200);
      if (!new RegExp(`Phase 1 Group ${link.slice(1)}$`).test(await title())) throw new Error(`gruppelinket åbnede ikke ${link}: "${await title()}"`);
    }
  });
  if (look === 'klassisk') await step('UEFA Coefficients', async () => {
    await go({ name: 'coefficients' });
    await page.waitForSelector('.cx-coef tbody tr', { timeout: 5000 });
    if ((await page.locator('.cx-coef tbody tr').count()) < 10) throw new Error('for få lande i UEFA Coefficients');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-koefficienter.png` });
  });
  if (look === 'klassisk') await step('Find husker siden efter en spiller (C1)', async () => {
    await go({ name: 'find' });
    await page.waitForSelector('.cx-find-row', { timeout: 5000 });
    await page.locator('.cx-pager-line button[aria-label=next]').click();
    const label = await page.locator('.cx-pager-line .pg').innerText();
    if (!/\b2\b/.test(label.split(/ of | af /)[0])) throw new Error(`kom ikke til side 2: ${label}`);
    await page.locator('.cx-find-row.go').first().click();
    await page.waitForTimeout(300);
    await page.locator('.cx-arrows button').first().click();
    await page.waitForSelector('.cx-find-row', { timeout: 5000 });
    const after = await page.locator('.cx-pager-line .pg').innerText();
    if (after !== label) throw new Error(`Find husker ikke siden: ${label} → ${after}`);
  });
  if (look === 'klassisk') await step('Manager Stats: klikbare managere i tæt liste med rulning (C3)', async () => {
    await go({ name: 'nation', tab: 'managers', id: await gs(() => window.__cm.gs().clubs[window.__cm.gs().userClub].nation) });
    await page.waitForSelector('[data-testid=mgr-stats] .cx-nrow', { timeout: 5000 });
    const info = await page.evaluate(() => { const el = document.querySelector('[data-testid=mgr-stats]'); const r = el.querySelector('.cx-nrow').getBoundingClientRect(); return { rowH: r.height, links: el.querySelectorAll('.cx-nname .cx-link, .cx-nname [role=link]').length, pager: !!document.querySelector('.cx-pager-line') }; });
    if (info.pager) throw new Error('Manager Stats har sider i stedet for rulning');
    if (info.rowH > 30) throw new Error(`rækkerne er for høje: ${info.rowH}px`);
    if (!info.links) throw new Error('managernavnene kan ikke klikkes');
  });
  if (look === 'klassisk') await step('personnavn i nyhed kan klikkes (C7)', async () => {
    const pid = await gs(() => {
      const g = window.__cm.gs();
      const p = Object.values(g.players).find((x) => x.club === g.userClub);
      g.news.unshift({ id: g.nextId.news++, date: g.date, cat: 'info', key: 'contract.expiring', params: { player: `${p.first} ${p.last}`.trim(), last: p.last }, read: false, link: { kind: 'player', id: p.id } });
      window.__cm.notify(); return p.id;
    });
    await go({ name: 'inbox' });
    await page.locator('.cx-nrow').first().click();
    await page.waitForSelector('.cx-nhead a.link', { timeout: 5000 });
    await page.locator('.cx-nhead a.link').first().click();
    await page.waitForFunction((id) => window.__cm.gs() && document.querySelector('.cx-title')?.textContent?.includes(window.__cm.gs().players[id].last), pid, { timeout: 5000 });
  });
  // kampnyhed: resultatet kan klikkes → kamprapporten, og sidebaren viser den normale menu (ikke live-kampens knapper) + You Have News
  if (look === 'klassisk') await step('resultat i kampnyhed → kamp → sidebar med normal menu', async () => {
    const fid = await gs(() => {
      const g = window.__cm.gs();
      const f = Object.values(g.fixtures).find((x) => x.result && (x.home === g.userClub || x.away === g.userClub) && (g.reports[x.id] || g.miniReports?.[x.id]));
      if (!f) return null;
      const opp = g.clubs[f.home === g.userClub ? f.away : f.home].name;
      g.news.unshift({ id: g.nextId.news++, date: g.date, cat: 'match', key: 'match.won', params: { opp, score: `${f.result.hg}-${f.result.ag}`, comp: '', club: g.clubs[g.userClub].short, ha: 'h' }, read: false, link: { kind: 'fixture', id: f.id } });
      window.__cm.notify(); return f.id;
    });
    if (fid === null) return; // ingen spillet kamp med rapport endnu
    try {
    await go({ name: 'inbox' });
    await page.locator('.cx-nrow').first().click();
    await page.waitForSelector('[data-testid="news-result"]', { timeout: 5000 });
    await page.locator('[data-testid="news-result"]').first().click();
    await page.waitForSelector('.match-screen', { timeout: 5000 });
    if (await page.locator('.cx-side .cx-minute').count()) throw new Error('sidebaren viser live-kampens knapper på en spillet kamp');
    for (const label of [/Competitions/, /Nations/, /Find/, /Game Options/]) if (!(await page.locator('.cx-side .cx-drop-btn', { hasText: label }).count())) throw new Error(`sidebaren mangler ${label} på en spillet kamp`);
    if (!(await page.locator('.cx-side .cx-continue', { hasText: /Continue/ }).count())) throw new Error('sidebaren mangler Continue Game på en spillet kamp');
    if ((await gs(() => window.__cm.gs().news.some((n) => !n.read))) && !(await page.locator('.cx-side .cx-news').count())) throw new Error('sidebaren mangler You Have News på en spillet kamp');
    } finally {
      // den indsprøjtede testnyhed (match.won findes ikke i ægte CM 01/02) må ikke blive liggende til "kun originalens nyheder"-trinnet
      await gs(() => { const g = window.__cm.gs(); g.news = g.news.filter((n) => !(n.key === 'match.won' && n.link?.kind === 'fixture' && n.params?.comp === '')); window.__cm.notify(); });
    }
  });
  if (look === 'klassisk') await step('holdmenuen uden All screens i ægte tilstand (C2)', async () => {
    if (!(await gs(() => window.__cm.gs().options.mode === 'authentic'))) return;
    await go({ name: 'club', id: await gs(() => { const g = window.__cm.gs(); return Object.values(g.clubs).find((c) => c.id !== g.userClub && c.league === g.clubs[g.userClub].league).id; }) });
    await page.locator('.cx-menu-btn').first().click();
    if (await page.locator('.cx-menu-pop button', { hasText: /All screens/ }).count()) throw new Error('"All screens …" findes ikke i CM 01/02');
  });
  if (look === 'klassisk') await step('slutrundens kampdag (VM)', async () => {
    // dagens ægte slutrundekampe (fx Copa América 18/7-01 i en fuld kørsel) lægges til side, så trinnet kun ser sin egen landskamp og "ingen kampe"-dagen til sidst er tom; de lægges tilbage til sidst
    await gs(() => { const g = window.__cm.gs(); g.intl ??= { results: [], history: [] }; window.__e2eIntlSaved = g.intl.results.filter((r) => r.date === g.date); g.intl.results = g.intl.results.filter((r) => r.date !== g.date); });
    await gs(() => { const g = window.__cm.gs(); g.intl.results.unshift({ date: g.date, home: g.clubs[g.userClub].nation, away: (g.clubs[g.userClub].nation + 1) % g.nations.length, hg: 1, ag: 0, kind: 'wc', stage: 'F' }); });
    await go({ name: 'intlday' });
    await page.waitForSelector('.cx-md-panel .cx-md-res', { timeout: 20000 });
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-vm-kampdag.png` });
    // resultatet kan klikkes (C6): Match Overview for landskampen, og tilbage igen
    await page.locator('[data-testid=intl-result]').first().click();
    await page.waitForSelector('[data-testid=intl-match]', { timeout: 20000 });
    if (await page.locator('[data-testid=intl-match] .cx-greybtn').count()) throw new Error('den løse Back-knap på landskampen er tilbage (bundbjælkens Back findes)');
    // samme kampskærm som en ligakamp (scoreboard + faner), ikke en egen tegning
    await page.waitForSelector('[data-testid=intl-match] .match-screen .cx-board', { timeout: 20000 });
    // og resultaterne på turneringssiden/nationens skærm åbner den samme skærm
    await go({ name: 'international', state: { itab: 'results' } });
    await page.locator('[data-testid=intl-score]').first().click();
    await page.waitForSelector('[data-testid=intl-match] .match-screen .cx-board', { timeout: 20000 });
    await gs(() => { window.__cm.gs().intl.results.shift(); });
    // en dag uden slutrundekampe viser ikke en tom skærm uden turneringsnavn – tilbage til indbakken
    await go({ name: 'intlday' });
    await page.waitForSelector('.cx-inbox', { timeout: 20000 });
    await gs(() => { const g = window.__cm.gs(); g.intl.results.push(...(window.__e2eIntlSaved ?? [])); window.__e2eIntlSaved = []; });
  });
  if (look === 'klassisk') await step('jobtilbud (Respond i nyhederne)', async () => {
    const cid = await gs(() => {
      const g = window.__cm.gs();
      const c = Object.values(g.clubs).find((x) => x.id !== g.userClub && x.league === g.clubs[g.userClub].league);
      g.jobOffers.push(c.id);
      g.news.unshift({ id: g.nextId.news++, date: g.date, cat: 'job', key: 'news.jobOffer', params: { club: c.name }, read: false, link: { kind: 'club', id: c.id } });
      window.__cm.notify(); return c.id;
    });
    await go({ name: 'inbox' });
    await page.locator('.cx-nrow').first().click();
    await page.locator('.cx-nbar .cx-respond').click({ timeout: 5000 });
    await page.waitForSelector('.cx-job-answer, .cx-job-confirm', { timeout: 5000 });
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-jobtilbud.png` });
    // ægte CM 01/02 (ejerens fund A11): kun "Accept the position as manager of … ?" No/Yes – ingen Transfer budget/Wage budget
    if (await page.locator('.cx-job-confirm').count()) {
      const txt = await page.locator('.cx-job-confirm').innerText();
      if (!/Accept the position as manager of .+ \?/.test(txt) || /Wage budget|Transfer budget/i.test(txt)) throw new Error(`jobtilbuddets bekræftelse: ${txt}`);
      await page.locator('.cx-foot-btns button', { hasText: 'No' }).click();
      await gs((id) => { const g = window.__cm.gs(); g.jobOffers = g.jobOffers.filter((x) => x !== id); window.__cm.notify(); }, cid);
      return;
    }
    await page.locator('.cx-job-answer button', { hasText: 'Reject' }).click();
    if (await gs((id) => window.__cm.gs().jobOffers.includes(id), cid)) throw new Error('jobtilbuddet blev ikke afvist');
  });
  if (look === 'klassisk') await step('svar på et bud (Respond)', async () => {
    await gs(() => {
      const g = window.__cm.gs();
      const p = Object.values(g.players).find((x) => x.club === g.userClub && !x.injury);
      const buyer = Object.values(g.clubs).find((c) => c.id !== g.userClub && c.league === g.clubs[g.userClub].league);
      const id = g.nextId.offer++;
      g.offers.push({ id, player: p.id, buyer: buyer.id, seller: g.userClub, fee: p.value, loan: false, status: 'pending', created: g.date, respondBy: g.date });
      g.news.unshift({ id: g.nextId.news++, date: g.date, cat: 'transfer', key: 'transfer.incomingBid', params: { club: buyer.name, player: `${p.first} ${p.last}`.trim(), fee: p.value }, read: false, link: { kind: 'offer', id } });
      window.__cm.notify();
    });
    await go({ name: 'inbox' });
    await page.locator('.cx-nrow').first().click();
    await page.locator('.cx-nbar .cx-respond').click({ timeout: 5000 });
    await page.waitForSelector('.cx-bid-answer', { timeout: 5000 });
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-svar-bud.png` });
    await page.locator('.cx-bid-answer button', { hasText: 'Reject' }).click();
    await page.locator('.cx-ts-opt', { hasText: 'important first team player' }).click();
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-afvis-bud.png` });
    await page.locator('.cx-ts-buttons button.primary, .cx-foot-btns button.primary', { hasText: 'Yes' }).click();
    await page.waitForSelector('.cx-inbox', { timeout: 5000 });
    const st = await gs(() => window.__cm.gs().offers.at(-1).status);
    if (st !== 'rejected') throw new Error(`buddet blev ikke afvist (${st})`);
    await page.locator('.cx-nrow', { hasText: 'transfer bid' }).first().click();
    if (!(await page.locator('.cx-nbody').textContent({ timeout: 5000 })).includes('rejected the offer')) throw new Error('svaret står ikke under nyheden');
  });
  if (look === 'klassisk') await step('bud på en spiller (Approach To Buy)', async () => {
    const pid = await gs(() => { const g = window.__cm.gs(); return Object.values(g.players).find((p) => p.club && p.club !== g.userClub && g.clubs[p.club]?.league === g.clubs[g.userClub].league).id; });
    await go({ name: 'player', id: pid });
    await page.locator('.cx-act .cx-drop-btn').click();
    // Sammenlagte tekstnoder i spillertitlen må ikke udløse removeChild, når buddet åbnes.
    await page.locator('.cx-head .cx-title h2').filter({ has: page.locator('.cx-link') }).evaluate((title) => title.normalize());
    await page.locator('.cx-drop-pop button, .cx-drop-pop [role=menuitem]', { hasText: 'Approach To Buy' }).first().click();
    await page.waitForSelector('.cx-bid .cx-bid-row', { timeout: 10000 });
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-bud.png` });
    // CM 01/02: pilen ved beløbet giver faste beløb (£0 … £20M), Exchange åbner "Add Player To … Transfer Bid"
    await page.locator('.cx-bid-amt .cx-drop-btn').first().click();
    // (28/11) listens beløb følger ligaens pengeniveau (cmMoney – 2026/27 i Danmark: £0, £425K, £1.1M …): vælg det tredje, ikke et fast £1M
    const amt = page.locator('.cx-drop-pop button').nth(2);
    // beløbet som tal: listen viser £1.1M, knappen evt. £1,100,000
    const norm = (x) => { const m = x.replace(/,/g, '').match(/£([\d.]+)([KM]?)/); return m ? Math.round(Number(m[1]) * (m[2] === 'M' ? 1e6 : m[2] === 'K' ? 1e3 : 1)) : x.trim(); };
    const want = norm(await amt.innerText());
    await amt.click();
    // (listens etiket er afrundet – feltet viser det præcise beløb, fx £1.08M for £1.1M)
    const got = norm(await page.locator('.cx-bid-amt .cx-drop-btn').first().innerText());
    if (typeof got !== 'number' || typeof want !== 'number' || Math.abs(got - want) > want * 0.1) throw new Error(`beløbslisten satte ikke ${want} (${got})`);
    await page.locator('.cx-bid .cx-bid-tools button', { hasText: 'Exchange' }).click();
    await page.waitForSelector('.cx-exch', { timeout: 5000 });
    if (!(await page.locator('.cx-exch .cx-sq-row').count()) && !(await page.locator('.cx-exch-none').innerText()).includes('not interested in a part-exchange deal')) throw new Error('Exchange-skærmen er tom');
    await page.locator('.cx-foot-btns button', { hasText: 'Back' }).click();
    await page.waitForSelector('.cx-bid .cx-bid-row', { timeout: 5000 });
    await page.locator('.cx-foot-btns button', { hasText: 'Back' }).click();
    await page.waitForSelector('.cx-bid', { state: 'detached', timeout: 5000 });
  });
  // CM 01/02 Offer Trial (cmTrial.ts – kun i ægte tilstand): Action ▾ Offer Trial på en klubløs → Trial Period (− 2 weeks +) → Back
  if (look === 'klassisk' && ENGINE_GRID) await step('Offer Trial på en klubløs (klassisk, ægte tilstand)', async () => {
    const pid = await gs(() => { const g = window.__cm.gs(); window.__e2eTrialMode = g.options.mode; g.options.mode = 'authentic'; window.__cm.notify(); return Object.values(g.players).find((p) => !p.club && !p.loan && !p.virtual && !g.offers.some((o) => o.player === p.id))?.id; });
    try {
      if (pid === undefined) throw new Error('ingen klubløs spiller');
      await go({ name: 'player', id: pid });
      await page.locator('.cx-act .cx-drop-btn').click();
      const acts = await page.locator('.cx-drop-pop').innerText();
      if (!/Offer Trial/.test(acts)) throw new Error(`Offer Trial mangler i Action-menuen: ${acts}`);
      await page.locator('.cx-drop-pop button, .cx-drop-pop [role=menuitem]', { hasText: 'Offer Trial' }).first().click();
      // 0x8ce990 kan sige nej ("Cannot trial …" – Ok); ellers Trial Period med 2 uger
      const dlg = page.locator('[data-trial]');
      if (await dlg.count() || await dlg.waitFor({ timeout: 3000 }).then(() => true, () => false)) {
        if (!(await dlg.innerText()).includes('2 weeks')) throw new Error('Trial Period starter ikke på 2 weeks');
        await dlg.locator('button[aria-label="+"]').click();
        if (!(await dlg.innerText()).includes('3 weeks')) throw new Error('+ gav ikke 3 weeks');
        if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-trial.png` });
        await dlg.locator('button', { hasText: 'Back' }).click();
        await page.waitForSelector('[data-trial]', { state: 'detached', timeout: 5000 });
      } else {
        await page.locator('.cx-confirm button').last().click();
      }
    } finally {
      await gs(() => { const g = window.__cm.gs(); g.options.mode = window.__e2eTrialMode; window.__cm.notify(); });
    }
  });
  // CM 01/02's budskærm med den originale database (cmTransferBid.ts): alle rækker kan ændres, bytte via trupskærmen, buddet gemmer klausulerne
  if (look === 'klassisk' && ENGINE_GRID) await step('budskærmen: rater, videresalg, klausuler, offentligt og bytte (original)', async () => {
    // originalens budskærm gælder kun i ægte tilstand (cmActive) – e2e-spillet er udvidet
    const pid = await gs(() => { const g = window.__cm.gs(); window.__e2eBidMode = g.options.mode; g.options.mode = 'authentic'; window.__cm.notify(); return Object.values(g.players).find((p) => p.club && p.club !== g.userClub && g.clubs[p.club]?.league === g.clubs[g.userClub].league && p.value > 500000).id; });
    await go({ name: 'player', id: pid });
    await page.locator('.cx-act .cx-drop-btn').click();
    await page.locator('.cx-drop-pop button, .cx-drop-pop [role=menuitem]', { hasText: 'Approach To Buy' }).first().click();
    await page.waitForSelector('.cx-bid .cx-bid-row', { timeout: 10000 });
    const row = (txt) => page.locator('.cx-bid-row', { hasText: txt }).first();
    await row('Monthly Installments').locator('.cx-bid-tog').click();
    if (!(await row('Monthly Installments').innerText()).includes('6 months')) throw new Error('raterne blev ikke slået til (6 months)');
    await row('Monthly Installments').locator('button[aria-label="+"]').click();
    if (!(await row('Monthly Installments').innerText()).includes('12 months')) throw new Error('+ gav ikke 12 months');
    await row('Percentage of Next Sale').locator('button[aria-label="+"]').click();
    if (!(await row('Percentage of Next Sale').innerText()).includes('10%')) throw new Error('videresalget blev ikke 10%');
    await row('League Apps').locator('.cx-bid-tog').click();
    await row('League Apps').locator('.cx-bid-n').click();
    if (!(await row('League Apps').innerText()).includes('Fee after 20 League Apps.')) throw new Error('N gik ikke fra 10 til 20');
    await row('International Apps').locator('.cx-bid-amt .cx-drop-btn').click();
    await page.locator('.cx-drop-pop button', { hasText: /^£250K$/ }).first().click();
    await row('Make transfer bid public').locator('.cx-bid-yn').click();
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-budskaerm-original.png` });
    // Exchange: trupskærmen; knappen trykkes ned, og et klik på en tilladt spiller tager ham med (ellers åbnes profilen – så vi går tilbage)
    // (0x47c180: kun de spillere, sælgeren vil tage – ellers "{klub} are not interested in a part-exchange deal.")
    await page.locator('.cx-bid .cx-bid-tools button', { hasText: 'Exchange' }).click();
    await page.waitForSelector('.cx-exch .cx-sq-row, .cx-exch .cx-exch-none', { timeout: 15000 });
    if (!(await page.locator('.cx-exch .cx-sq-row').count()) && !/not interested in a part-exchange deal|players are interested in moving to/.test(await page.locator('.cx-exch .cx-exch-none').innerText())) throw new Error('den tomme bytteliste mangler originalens tekst');
    // (listen kan være tom: sælgeren vil ikke have nogen af køberens spillere – så er der ingen knap at trykke)
    if (await page.locator('.cx-exch .cx-sq-row').count()) await page.locator('.cx-exch-btn').click();
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-bytte-original.png` });
    await page.locator('.cx-foot-btns button', { hasText: 'Back' }).click();
    await page.waitForSelector('.cx-bid .cx-bid-row', { timeout: 5000 });
    // ejerens fund 16/11 (A1/A2): køberens egen titelbjælke, bestyrelseslinjen, og Offer → "Submit transfer bid for X to Y ?" No/Yes
    const myShort = await gs(() => { const g = window.__cm.gs(); return g.clubs[g.userClub].short; });
    const head = (await page.locator('.cx-head .cx-title h2').first().innerText()).trim();
    if (head !== myShort) throw new Error(`budskærmens titelbjælke er "${head}" (ikke køberens "${myShort}")`);
    if (!/Your board will (only )?allow/.test(await page.locator('.cx-bid .cx-ts-intro').first().innerText())) throw new Error('bestyrelseslinjen mangler');
    // ejerens billeder 142/146: beløbene i de to linjer kan klikkes (0x26 værdien, 0x25 loftet); over loftet står beløbet i rødt, men Offer virker
    await page.locator('.cx-bid .cx-bid-setmax').click();
    const atMax = (await page.locator('.cx-bid-amt .cx-drop-btn').first().innerText()).trim();
    if (await page.locator('.cx-bid-amt.over').count()) throw new Error(`beløbet er rødt ved loftet (${atMax})`);
    await page.locator('.cx-bid .cx-bid-setval').click();
    // over loftet: + indtil rødt (højst 60 tryk)
    if (!(await page.locator('.cx-bid-amt.over').count())) {
      await page.locator('.cx-bid-amt .cx-drop-btn').first().click();
      await page.locator('.cx-drop-pop button').last().click(); // listens højeste beløb
    }
    for (let i = 0; i < 90 && !(await page.locator('.cx-bid-amt.over').count()); i++) await page.locator('.cx-bid-row').first().locator('button[aria-label="+"]').click();
    if (!(await page.locator('.cx-bid-amt.over').count())) throw new Error('beløbet over loftet blev ikke rødt');
    if (await page.locator('.cx-foot-btns button.primary', { hasText: 'Offer' }).isDisabled()) throw new Error('Offer er grå over loftet');
    await page.locator('.cx-foot-btns button.primary', { hasText: 'Offer' }).click();
    await page.waitForSelector('.cx-bid-confirm', { timeout: 3000 });
    if ((await page.locator('.cx-bid-confirm .cx-subtitle').innerText()).trim().indexOf('Transfer offer for') !== 0) throw new Error('bekræftelsen mangler "Transfer offer for …"');
    if (!/^Submit transfer bid for .+ to .+ \?$/.test((await page.locator('.cx-bid-confirm .cx-ts-intro').innerText()).trim())) throw new Error('spørgsmålet er ikke "Submit transfer bid for … to … ?"');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-bud-bekraeft.png` });
    await page.locator('.cx-foot-btns button.primary', { hasText: 'Yes' }).click();
    await page.waitForTimeout(300);
    const o = await gs((id) => window.__cm.gs().offers.filter((x) => x.player === id).at(-1), pid);
    if (!o || o.status !== 'pending') throw new Error(`buddet over loftet blev ikke afgivet (${JSON.stringify(o)})`);
    if (o.months !== 12 || o.sellOn !== 10 || o.lgApps !== 20 || !o.intFee || !o.pub) throw new Error(`buddets vilkår blev ikke gemt (${JSON.stringify(o)})`);
    // 0x8be300: spilleren kommer på shortlisten; Action-menuen: Withdraw Transfer Bid / Change Transfer Bid (ejerens billede 145)
    if (!(await gs((id) => window.__cm.gs().shortlist.includes(id), pid))) throw new Error('spilleren kom ikke på shortlisten');
    await page.waitForSelector('.cx-bid', { state: 'detached', timeout: 5000 });
    await page.locator('.cx-act .cx-drop-btn').click();
    const menu = await page.locator('.cx-drop-pop').first().innerText();
    if (!menu.includes('Remove From Shortlist') || !menu.includes('Withdraw Transfer Bid') || !menu.includes('Change Transfer Bid') || menu.includes('Approach To Buy')) throw new Error(`Action-menuen mens buddet venter: ${menu}`);
    // ejerens billede 1/12: den grønne Action-menu har skiftevis #28741a / #2c801c rækker (20,7 px) og sort tekst
    const popBg = await page.locator('.cx-drop-pop').first().evaluate((el) => getComputedStyle(el).backgroundImage + getComputedStyle(el).backgroundColor);
    if (!/rgb\(40, 116, 26\)/.test(popBg) || !/rgb\(44, 128, 28\)/.test(popBg)) throw new Error(`Action-menuens striber mangler: ${popBg}`);
    await page.locator('.cx-drop-pop button, .cx-drop-pop [role=menuitem]', { hasText: 'Withdraw Transfer Bid' }).first().click();
    await page.waitForSelector('.cx-confirm', { timeout: 3000 });
    if (!/Are you sure you want to withdraw your transfer bid for/.test(await page.locator('.cx-confirm').innerText())) throw new Error('"Are you sure you want to withdraw …" mangler');
    await page.locator('.cx-confirm button.primary').click();
    await page.waitForTimeout(200);
    if ((await gs((id) => window.__cm.gs().offers.filter((x) => x.player === id).at(-1)?.status, pid)) !== 'withdrawn') throw new Error('buddet blev ikke trukket tilbage');
    // CM 01/02 Action → Scout Player (0x889880, cmScout.ts): "Have … assessed by your scouts ?" Yes → anmodningen 0x7f9290 (ellers originalens besked)
    if (await gs(() => { const g = window.__cm.gs(); return g.dbKind === 'cm0102' && g.options.mode === 'authentic' && (g.dbYear ?? g.season) < 2020; })) {
      await page.locator('.cx-act .cx-drop-btn').click();
      await page.locator('.cx-drop-pop button, .cx-drop-pop [role=menuitem]', { hasText: 'Scout Player' }).first().click();
      await page.waitForSelector('.cx-confirm', { timeout: 3000 });
      const q = await page.locator('.cx-confirm').innerText();
      await page.locator('.cx-confirm button.primary').click();
      await page.waitForTimeout(200);
      if (/assessed by your scouts|watched when your scouts become available/.test(q) && !(await gs((id) => (window.__cm.gs().cmScoutReq ?? []).some((r) => r.pid === id), pid))) throw new Error('Scout Player: anmodningen blev ikke oprettet');
      if (!/assessed by your scouts|watched when your scouts become available|no scouts available|resources available|already scouting/.test(q)) throw new Error(`Scout Player: uventet dialog ${q}`);
    }
    await gs(() => { const g = window.__cm.gs(); g.options.mode = window.__e2eBidMode; window.__cm.notify(); });
  });
  // CM 01/02 efter et accepteret bud (cmTransferTalks.ts, 0x8c0080): "<X> transfer offer accepted" og "Offer contract to <X>" samme dag;
  // knappen Offer Contract i nyheden åbner Offer Contract-skærmen, Offer → Yes sender tilbuddet (svaret kommer som nyhed om 1–5 dage)
  if (look === 'klassisk' && ENGINE_GRID) await step('accepteret bud → to nyheder → Offer Contract (original)', async () => {
    const r = await gs(() => {
      const g = window.__cm.gs();
      window.__e2eTalkMode = g.options.mode; g.options.mode = 'authentic'; g.clubs[g.userClub].wageBudget += 10_000_000;
      const cands = Object.values(g.players).filter((p) => p.club && p.club !== g.userClub && g.clubs[p.club]?.league === g.clubs[g.userClub].league && !p.loan && +p.dob.slice(0, 4) <= 1975).sort((a, b) => a.ca - b.ca).slice(0, 40);
      for (const p of cands) {
        const o = { id: g.nextId.offer++, player: p.id, buyer: g.userClub, seller: p.club, fee: p.value, loan: false, status: 'pending', created: g.date, respondBy: g.date };
        g.offers.push(o);
        window.__cm.cmAcceptBid(o, p);
        if (o.status === 'negotiating') { window.__cm.notify(); return { oid: o.id, last: p.last, date: g.date }; }
      }
      return null;
    });
    if (!r) throw new Error('ingen spiller ville forhandle');
    const heads = await gs((oid) => {
      const g = window.__cm.gs(), o = g.offers.find((x) => x.id === oid), p = g.players[o.player];
      return g.news.filter((n) => n.date === g.date && n.params?.last === p.last && (n.key === 'transfer.cmAccepted' || n.key === 'transfer.cmTalks')).map((n) => n.key);
    }, r.oid);
    if (heads.length !== 2) throw new Error(`ikke to nyheder samme dag (${heads.join(', ')})`);
    await go({ name: 'inbox' });
    await page.locator('.cx-nrow', { hasText: `${r.last} transfer offer accepted` }).first().waitFor({ timeout: 5000 });
    await page.locator('.cx-nrow', { hasText: `Offer contract to ${r.last}` }).first().click();
    await page.waitForSelector('.cx-offer-contract', { timeout: 5000 });
    if (!(await page.locator('.cx-nbody').innerText()).includes('permission to discuss a contract with')) throw new Error('brødteksten er ikke originalens');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-offer-contract-nyhed.png` });
    await page.locator('.cx-offer-contract').click();
    // Set Role At Club først (0x4dd0f0), derefter Offer Contract med kravet efter den valgte rolle
    await page.waitForSelector('.cx-offer-role', { timeout: 5000 });
    if (await page.locator('.cx-neg-tabs').count()) throw new Error('Offer Contract vist før Set Role At Club');
    // (7/12, 0x4dd6c0) intet er valgt på forhånd – vælg den forventede rolle (*) eller første mulige, før Set
    const exp = page.locator('.cx-offer-role .cx-opt:not([disabled])', { hasText: '* ' });
    await ((await exp.count()) ? exp.first() : page.locator('.cx-offer-role .cx-opt:not([disabled])').first()).click();
    await page.locator('.cx-offer-role .cx-dlg-foot button.primary').click();
    await page.waitForSelector('.cx-neg-tabs', { timeout: 5000 });
    const role = await gs((oid) => window.__cm.gs().offers.find((x) => x.id === oid)?.cmRole, r.oid);
    if (!role) throw new Error('rollen blev ikke gemt på tilbuddet');
    // ægte tilstand: lønstigning/-fald-klausulerne findes ikke i originalen
    await page.locator('.cx-neg-tabs button', { hasText: 'Clauses' }).click();
    if (await page.locator('.cx-dlg-body button', { hasText: /Yearly Wage Rise|Wage Drop After|Wage Rise After/ }).count()) throw new Error('Offer Contract har klausuler uden modstykke i CM 01/02');
    await page.locator('.cx-neg-tabs button', { hasText: 'Basic' }).click();
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-offer-contract.png` });
    // 0x4deac0: Back | Cancel | Offer; Cancel → "Cancel transfer bid for X ?" (0x8ef1e0) – No går tilbage til skærmen (Yes trækker buddet tilbage, vitest)
    const obtn = (await page.locator('.cx-dlg-foot button').allInnerTexts()).map((x) => x.trim());
    if (obtn.join(',') !== 'Back,Cancel,Offer') throw new Error(`Offer Contract-knapperne er ${obtn.join(',')}`);
    await page.locator('.cx-dlg-foot button', { hasText: 'Cancel' }).click();
    if (!(await page.locator('.cx-dlg-body').innerText()).includes('Cancel transfer bid for')) throw new Error('Cancel viser ikke "Cancel transfer bid for … ?"');
    await page.locator('.cx-dlg-foot button', { hasText: 'No' }).click();
    await page.waitForSelector('.cx-neg-tabs', { timeout: 5000 });
    await page.locator('.cx-dlg-foot button.primary', { hasText: 'Offer' }).click();
    await page.locator('.cx-dlg-foot button.primary', { hasText: 'Yes' }).click();
    await page.waitForSelector('.cx-neg-tabs', { state: 'detached', timeout: 5000 });
    const st = await gs((oid) => window.__cm.gs().offers.find((x) => x.id === oid)?.cmTalks?.state, r.oid);
    if (st !== 1) throw new Error(`tilbuddet blev ikke sendt (${st})`);
    if (!(await page.locator('.cx-nbody').innerText()).includes('have offered a contract.')) throw new Error('nyheden viser ikke "have offered a contract."');
    // spilleren siger ja → "accepts … offer" med Respond → Confirm Transfer Offer (0x8f2ec0): Back · No · Delay · Yes; Yes gennemfører handlen
    await gs((oid) => {
      const g = window.__cm.gs(), o = g.offers.find((x) => x.id === oid);
      g.clubs[g.userClub].transferBudget += o.fee + 1;
      window.__cm.cmAgreed(o, g.players[o.player], { wage: o.cmTalks.terms.wage, years: o.cmTalks.terms.years }, () => { throw new Error('skal bekræftes først'); });
      window.__cm.notify();
    }, r.oid);
    await page.locator('.cx-nrow', { hasText: `${r.last} accepts` }).first().click();
    await page.locator('.cx-confirm-transfer').click();
    await page.waitForSelector('.cx-confirm-offer', { timeout: 5000 });
    const ctitle = await page.locator('.cx-confirm-offer .cx-subtitle').innerText();
    if (ctitle !== 'Confirm Transfer Offer') throw new Error(`bekræftelsens titel er "${ctitle}"`);
    if (!(await page.locator('.cx-confirm-offer .cx-ts-intro').innerText()).startsWith(`Sign `)) throw new Error('spørgsmålet er ikke "Sign … ?"');
    const btns = (await page.locator('.cx-foot-btns button').allInnerTexts()).map((x) => x.trim()).filter(Boolean);
    if (btns.join(',') !== 'Back,No,Delay,Yes') throw new Error(`knapperne er ${btns.join(',')}`);
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-confirm-transfer-offer.png` });
    await page.locator('.cx-foot-btns .cx-yes').click();
    await page.waitForSelector('.cx-confirm-offer', { state: 'detached', timeout: 5000 });
    // Yes bekræfter kun – skiftet sker først i næste dagsbehandling (Continue Game), og Offer Contract står ikke i menuen imens (ejerens fund 29/11)
    const before = await gs((oid) => { const g = window.__cm.gs(), o = g.offers.find((x) => x.id === oid); return [o.status, g.players[o.player].club === g.userClub, !!window.__cm.cmTalksSent(g, o.player)]; }, r.oid);
    if (before[0] !== 'negotiating' || before[1] || !before[2]) throw new Error(`Yes skal kun bekræfte, ikke gennemføre (${before.join(',')})`);
    await gs((oid) => window.__cm.advance(1), r.oid);
    const done = await gs((oid) => { const g = window.__cm.gs(), o = g.offers.find((x) => x.id === oid); return [o.status, g.players[o.player].club === g.userClub]; }, r.oid);
    if (done[0] !== 'completed' || !done[1]) throw new Error(`handlen blev ikke gennemført efter Continue (${done.join(',')})`);
    await gs(() => { const g = window.__cm.gs(); g.options.mode = window.__e2eTalkMode; window.__cm.notify(); });
  });
  // CM 01/02's transferliste med den originale database (cmTransferList.ts): Set Staff Transfer Status (billig udbudspris = værdien +0x52,
  // Not Needed, transferlistet) → Transfer-fanens Availability/Value/Future; transferanmodningen "X requests move" med Respond → Yes
  if (look === 'klassisk' && ENGINE_GRID) await step('transferliste og transferanmodning (original)', async () => {
    const pid = await gs(() => {
      const g = window.__cm.gs();
      // e2e sætter cm0102.mode = 'extended' (linje 41) – originalens transferliste gælder kun i ægte tilstand (cmActive)
      window.__e2eMode = g.options.mode; g.options.mode = 'authentic';
      const p = Object.values(g.players).filter((x) => x.club === g.userClub && !x.loan && !x.listed).sort((a, b) => b.ca - a.ca)[4];
      if (p.cmContract) { p.cmContract.b45 = 0; p.cmContract.b4e = 0; }
      window.__cm.notify(); return p.id;
    });
    await go({ name: 'player', id: pid });
    await page.locator('.cx-act .cx-drop-btn').click();
    await page.locator('.cx-drop-pop button, .cx-drop-pop [role=menuitem]', { hasText: 'Set Transfer Status' }).first().click();
    await page.waitForSelector('.cx-tstatus .cx-ts-price', { timeout: 5000 });
    // "=" sætter originalens formelværdi (0x8f77ac); under den gælder udbudsprisen som værdien (0x8ce1e5)
    await page.locator('.cx-ts-price button', { hasText: 'Auto' }).click();
    // hold-to-repeat: musen holdt nede på "-" gentager (efter ~400 ms) – som i originalen; flere trin end ét klik
    {
      const v0 = await page.locator('.cx-ts-price .cx-ts-val').innerText();
      const bb = await page.locator('.cx-ts-price button[aria-label="-"]').boundingBox();
      await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await page.mouse.down(); await page.waitForTimeout(1400); await page.mouse.up();
      const v1 = await page.locator('.cx-ts-price .cx-ts-val').innerText();
      await page.locator('.cx-ts-price button', { hasText: 'Auto' }).click();
      await page.locator('.cx-ts-price button[aria-label="-"]').click();
      const one = await page.locator('.cx-ts-price .cx-ts-val').innerText();
      await page.locator('.cx-ts-price button', { hasText: 'Auto' }).click();
      if (v1 === v0 || v1 === one) throw new Error(`hold-to-repeat på "-" virker ikke: start ${v0}, holdt ${v1}, ét klik ${one}`);
      // "listed by request" kan kun vælges, hvis spilleren selv har bedt om det (0x8f7640): her grå
      if (!(await page.locator('.cx-ts-opt', { hasText: 'by request' }).isDisabled())) throw new Error('"transfer listed by request" skal være grå, når spilleren ikke har bedt om det');
    }
    for (let i = 0; i < 4; i++) await page.locator('.cx-ts-price button[aria-label="-"]').click();
    const asking = (await page.locator('.cx-ts-price .cx-ts-val').innerText()).replace(/[^£$€\d.,MK kr]/g, '').trim();
    await page.locator('.cx-ts-opt', { hasText: 'not needed by the club' }).click();
    await page.locator('.cx-ts-opt', { hasText: 'This player is transfer listed' }).first().click();
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-transferstatus-original.png` });
    await page.locator('.cx-foot-btns button.primary', { hasText: 'Set' }).click();
    await page.waitForSelector('.cx-tstatus', { state: 'detached', timeout: 5000 });
    await page.getByRole('button', { name: 'Transfer', exact: true }).first().click();
    await page.waitForTimeout(200);
    const kv = (await page.locator('.cx-kv.cx-ruled').first().innerText()).replace(/\s+/g, ' ');
    if (!kv.includes('Transfer listed by club')) throw new Error(`Availability er ikke "Transfer listed by club": ${kv}`);
    // originalen: Asking Price forkortet (0x8f6a10, flag 5 – "£1M"), profilens Value fuldt (0x87dd80 @0x87e0c3, flag 6 – "£1,000,000");
    // samme Cash-afrunding 0x4426e0 → sammenlign tallet
    const amt = (s) => { const m = /([\d.,]+)\s*(K|M|B)?/.exec(s); if (!m) return NaN; const n = m[2] ? parseFloat(m[1].replace(',', '.')) : Number(m[1].replace(/[.,]/g, '')); return Math.round(n * ({ K: 1e3, M: 1e6, B: 1e9 }[m[2]] ?? 1)); };
    const valTxt = /Value (\S+)/.exec(kv)?.[1] ?? '';
    if (amt(valTxt) !== amt(asking) || /[KMB]$/.test(valTxt)) throw new Error(`Value er ikke udbudsprisen ${asking} (fuldt): ${kv}`);
    if (!/Future (Disappointed|Shocked|Angry|Surprised|Thinks he is too good|Believes he can force|Doesn't want|Feels|Wants|Unsettled|Is |Pleased|Looking)/.test(kv) || kv.includes('Happy to stay')) throw new Error(`Future er ikke originalens: ${kv}`);
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-transfer-future-original.png` });
    // transferanmodningen (nyheden 0xbbf) med to grunde → Respond → Transfer Request → Yes
    const p2 = await gs(() => {
      const g = window.__cm.gs();
      const p = Object.values(g.players).filter((x) => x.club === g.userClub && !x.loan && !x.listed).sort((a, b) => b.ca - a.ca)[6];
      g.news.unshift({ id: g.nextId.news++, date: g.date, cat: 'contract', key: 'cm.req', read: false, link: { kind: 'player', id: p.id },
        params: { player: p.last, full: `${p.first} ${p.last}`.trim(), club: g.clubs[g.userClub].name, flags: 0x210, sid: 4, agent: 0, nat: '', cnat: '', crep: 8000, old: 0, ans: 0 } });
      window.__cm.notify(); return p.id;
    });
    await go({ name: 'inbox' });
    await page.locator('.cx-nrow', { hasText: 'requests move' }).first().click();
    const body = await page.locator('.cx-nbody').textContent({ timeout: 5000 });
    if (!body.includes('has requested to leave') || !body.includes('wants regular first team football and feels he has been treated unfairly')) throw new Error(`anmodningens tekst: ${body}`);
    await page.locator('.cx-nbar .cx-req-respond').click({ timeout: 5000 });
    await page.waitForSelector('.cx-treq-answer', { timeout: 5000 });
    if (!(await page.locator('.cx-treq').innerText()).includes('on the transfer list at his own request ?')) throw new Error('Transfer Request-skærmen mangler spørgsmålet');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-transferanmodning-original.png` });
    await page.locator('.cx-treq-answer button.primary', { hasText: 'Yes' }).click();
    await page.waitForSelector('.cx-inbox', { timeout: 5000 });
    if (!(await page.locator('.cx-nbody').textContent({ timeout: 5000 })).includes('The request has been granted.')) throw new Error('svaret står ikke under anmodningen');
    const req = await gs((id) => window.__cm.gs().players[id].cmContract?.b4e ?? 0, p2);
    if (!(req & 8)) throw new Error('spilleren er ikke listet efter eget ønske');
    await gs((ids) => { const g = window.__cm.gs(); for (const id of ids) { const p = g.players[id]; p.listed = false; p.wantsAway = undefined; p.squadStatus = undefined; p.cmAsk = undefined; if (p.cmContract) { p.cmContract.b4e = 0; p.cmContract.b45 = 0; } } g.options.mode = window.__e2eMode ?? g.options.mode; window.__cm.notify(); }, [pid, p2]);
  });
  // nyhedstekster: spillere, klubber og managere i brødteksten er links (rygtenyhed, "Gary Breen rumours") – et klik åbner spillerskærmen
  if (look === 'klassisk') await step('nyhedslinks i brødteksten', async () => {
    const r = await gs(() => {
      const g = window.__cm.gs();
      const p = Object.values(g.players).filter((x) => x.club && x.club !== g.userClub && !x.loan).sort((a, b) => b.ca - a.ca)[3];
      const cl = Object.values(g.clubs).filter((c) => c.id !== p.club && c.id !== g.userClub).slice(0, 2).map((c) => c.id);
      g.news.unshift({ id: g.nextId.news++, date: g.date, cat: 'transfer', key: 'cm.rum', read: false, link: { kind: 'player', id: p.id },
        params: { player: `${p.first} ${p.last}`.trim(), pid: p.id, cur: p.club, clubs: [cl[0], ...cl.slice(1), p.club].join('|'), n: 3, v: 0, amt: 2100000, ai: 0, listed: 0, mn: -1, h: 'rumour', ptype: 'CM', own: 0, local: 1 } });
      window.__cm.notify(); return { id: p.id, name: `${p.first} ${p.last}`.trim() };
    });
    await go({ name: 'inbox' });
    await page.locator('.cx-nrow', { hasText: r.name }).first().click();
    const links = await page.locator('.cx-nbody a.link').allTextContents();
    if (!links.includes(r.name)) throw new Error(`spillerens navn er ikke et link i brødteksten (${links.join(' | ')})`);
    if (links.length < 3) throw new Error(`for få links i rygtenyhedens brødtekst (${links.join(' | ')})`);
    await page.locator('.cx-nbody a.link', { hasText: r.name }).first().click();
    await page.waitForFunction(() => !document.querySelector('.cx-inbox'), null, { timeout: 5000 });
  });
  // CM 01/02's rygte om egen spiller (cmRumours.ts, nyheden 0xfbc – ejerens billeder 138–139): Respond → Select Media Response → Deny rumour → Ok,
  // svaret står under nyheden; og kampprogrammets brødtekst (0x77bc80 type 0xd, billede 137)
  if (look === 'klassisk' && ENGINE_GRID) await step('rygte: Select Media Response (original)', async () => {
    await gs(() => {
      const g = window.__cm.gs();
      window.__e2eMode = g.options.mode; g.options.mode = 'authentic';
      const p = Object.values(g.players).filter((x) => x.club === g.userClub && !x.loan && !x.listed).sort((a, b) => b.ca - a.ca)[5];
      const buyer = Object.values(g.clubs).find((c) => c.id !== g.userClub && c.nation !== g.clubs[g.userClub].nation && !g.leagues[c.league]?.hidden);
      g.news.unshift({ id: g.nextId.news++, date: g.date, cat: 'transfer', key: 'cm.rum', read: false, link: { kind: 'player', id: p.id },
        params: { player: `${p.first} ${p.last}`.trim(), pid: p.id, cur: g.userClub, clubs: String(buyer.id), n: 1, v: 1, amt: 1_400_000, ai: 0, listed: 0, mn: -1, h: 'rumour', ptype: 'CM', own: 1, local: 1 } });
      window.__cm.notify();
    });
    await go({ name: 'inbox' });
    await page.locator('.cx-nrow', { hasText: ' rumour' }).first().click();
    const body = await page.locator('.cx-nbody').textContent({ timeout: 5000 });
    if (!body.includes('Newspaper reports are suggesting that') || !body.includes('may be on the verge of signing')) throw new Error(`rygtets tekst: ${body}`);
    await page.locator('.cx-nbar .cx-rum-respond').click({ timeout: 5000 });
    await page.waitForSelector('.cx-media-answer', { timeout: 5000 });
    const scr = await page.locator('.cx-media').innerText();
    if (!scr.includes('Select Media Response') || !scr.includes('may be leaving the club in the near future') || !scr.includes('Deny rumour') || !scr.includes('No Comment')) throw new Error(`Select Media Response: ${scr}`);
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-mediesvar-original.png` });
    await page.locator('.cx-media-opt', { hasText: 'Deny rumour' }).click();
    await page.locator('.cx-media-answer button.primary').click();
    await page.waitForSelector('.cx-inbox', { timeout: 5000 });
    if (!(await page.locator('.cx-nbody').textContent({ timeout: 5000 })).includes('You have circulated a press release')) throw new Error('svaret står ikke under rygtet');
    if (await page.locator('.cx-nbar .cx-rum-respond').count()) throw new Error('Respond står der stadig efter svaret');
    const fx = await gs(() => { const n = window.__cm.gs().news.find((x) => x.key === 'comp.fixturesOut'); return n ? n.params.o1 !== undefined : null; });
    if (fx === false) throw new Error('kampprogrammet har ikke de tre første kampe');
    await gs(() => { const g = window.__cm.gs(); g.options.mode = window.__e2eMode ?? g.options.mode; window.__cm.notify(); });
  });
  // CM 01/02's Discipline Player med den originale database (cmFine.ts, Fine.cpp 0x5a5980): bøde uden grund → ingen besked på spillersiden,
  // nyheden "X feels fine was unfair" og Future "Feels he has been treated unfairly" (ejerens billeder r4/98–99 af originalen)
  if (look === 'klassisk' && ENGINE_GRID) await step('Discipline Player: bøde uden grund (original)', async () => {
    const pid = await gs(() => {
      const g = window.__cm.gs();
      window.__e2eMode = g.options.mode; g.options.mode = 'authentic';
      const p = Object.values(g.players).filter((x) => x.club === g.userClub && !x.loan && !x.listed && !x.injury).sort((a, b) => b.ca - a.ca)[8];
      window.__e2eFine = { joined: p.joined, cmJoined: p.cmJoined, attrs: [...p.attrs], c: p.cmContract ? { ...p.cmContract } : null };
      // længe i klubben, Pressure 12: Future-linjen er "treated unfairly" (0x883004) og ikke "false pretences"/"victimised"
      p.joined = '1995-07-01'; p.cmJoined = '1995-07-01';
      p.attrs[43] = 15; p.attrs[44] = 12; p.attrs[45] = 15;                         // ATTRS 43–45: Loyalty, Pressure, Professionalism
      if (p.cmContract) { p.cmContract.b45 = 0; p.cmContract.b44 = 0; }
      window.__cm.notify(); return p.id;
    });
    await go({ name: 'player', id: pid });
    await page.locator('.cx-act .cx-drop-btn').click();
    await page.locator('.cx-drop-pop button, .cx-drop-pop [role=menuitem]', { hasText: 'Discipline Player' }).first().click();
    await page.waitForSelector('.cx-tstatus .cx-ts-price', { timeout: 5000 });
    await page.locator('.cx-ts-price button[aria-label="+"]').click();              // Official Warning → 1 Week Fine
    if (!(await page.locator('.cx-ts-price .cx-ts-val').innerText()).includes('1 Week Fine')) throw new Error('straffen er ikke 1 Week Fine');
    await page.locator('.cx-ts-opt', { hasText: 'No Reason' }).click();
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-discipline-original.png` });
    await page.locator('.cx-foot-btns button.primary', { hasText: 'Confirm' }).click();
    await page.waitForSelector('.cx-tstatus', { state: 'detached', timeout: 5000 });
    if (await page.locator('.main .insight').count()) throw new Error(`beskedboks på spillersiden: ${await page.locator('.main .insight').first().innerText()}`);
    await page.getByRole('button', { name: 'Transfer', exact: true }).first().click();
    await page.waitForTimeout(200);
    const kv = (await page.locator('.cx-kv.cx-ruled').first().innerText()).replace(/\s+/g, ' ');
    if (!kv.includes('Feels he has been treated unfairly')) throw new Error(`Future er ikke "Feels he has been treated unfairly": ${kv}`);
    await go({ name: 'inbox' });
    await page.locator('.cx-nrow', { hasText: 'feels fine was unfair' }).first().click({ timeout: 5000 });
    const body = await page.locator('.cx-nbody').textContent({ timeout: 5000 });
    if (!/(fine for no reason was unfair|fined him for no reason)/.test(body)) throw new Error(`nyhedens tekst: ${body}`);
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-discipline-nyhed-original.png` });
    await gs((id) => {
      const g = window.__cm.gs(); const p = g.players[id]; const s = window.__e2eFine;
      p.joined = s.joined; p.cmJoined = s.cmJoined; p.attrs = s.attrs; if (s.c) p.cmContract = s.c;
      if (g.cmFine) g.cmFine = { recs: [], coach: [], count: {} };
      g.options.mode = window.__e2eMode ?? g.options.mode; window.__cm.notify();
    }, pid);
  });
  // CM 01/02's venskabskampe (FriendlyClassic.tsx / cmFriendlyOffers.ts): Arrange ▾ Home Friendly → datoskærmen → Choose Friendly Teams →
  // klubskærmens Invite Club → Please Confirm → "{klub} ?" i Fixtures → Cancel
  if (look === 'klassisk' && ENGINE_GRID) await step('venskabskamp: Home Friendly → Choose Friendly Teams → Invite Club → Cancel (original)', async () => {
    await gs(() => { const g = window.__cm.gs(); window.__e2eFrMode = g.options.mode; g.options.mode = 'authentic'; window.__cm.notify(); });
    try {
      await go({ name: 'fixtures' });
      await page.locator('.cx-fx-arrange .cx-drop-btn').click();
      const items = await page.locator('.cx-drop-pop button').allInnerTexts();
      for (const x of ['Home Friendly', 'Away Friendly', 'Tour', 'Tournament']) if (!items.some((s) => s.includes(x))) throw new Error(`Arrange-menuen mangler ${x}: ${items.join(' | ')}`);
      await page.locator('.cx-drop-pop button', { hasText: 'Home Friendly' }).click();
      await page.waitForSelector('.cx-frd', { timeout: 5000 });
      if (!(await page.locator('.cx-title h2').first().innerText()).includes('Arrange Friendly At Home')) throw new Error('datoskærmens titel');
      for (let i = 0; i < 6 && !(await page.locator('.cx-frd-row[data-frd="1"]').count()); i++) await page.locator('.cx-frd-pages button', { hasText: /^>$/ }).click();
      await page.locator('.cx-frd-row[data-frd="1"]').first().click();
      await page.locator('.cx-frd-row[data-frd="4"]').first().waitFor({ timeout: 3000 });
      if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-venskab-datoer.png` });
      await page.locator('.cx-frd-next').click();
      await page.waitForFunction(() => document.querySelector('.cx-title h2')?.textContent?.includes('Choose Friendly Teams'), null, { timeout: 5000 });
      // en klub i eget land uden kamp omkring datoen
      const opp = await gs(() => {
        const g = window.__cm.gs();
        const m = g.cmFrH.m.find((x) => x.open && x.org === g.userClub);
        const d = Date.parse(`${m.d}T00:00:00Z`) / 864e5;
        const busy = (c) => Object.values(g.fixtures).some((f) => (f.home === c || f.away === c) && Math.abs(Date.parse(`${f.date}T00:00:00Z`) / 864e5 - d) <= 1);
        const c = Object.values(g.clubs).filter((x) => x.id !== g.userClub && x.nation === g.clubs[g.userClub].nation && !g.leagues[x.league]?.hidden && g.comps[x.league]).sort((a, b) => a.rep - b.rep).find((x) => !busy(x.id));
        return { id: c.id, short: c.short };
      });
      await page.locator('.cx-nc-list .cx-link', { hasText: new RegExp(`^${opp.short.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`) }).first().click();
      await page.locator('.cx-invite-club').click({ timeout: 5000 });
      await page.waitForSelector('.cx-confirm', { timeout: 3000 });
      const q = await page.locator('.cx-confirm').innerText();
      if (!/Invite .* for a friendly match on .* \?/.test(q)) throw new Error(`bekræftelsen: ${q}`);
      await page.locator('.cx-confirm button.primary').click();
      await page.waitForFunction((id) => window.__cm.gs().cmFrH.m.some((x) => x.pend && x.away === id), opp.id, { timeout: 5000 });
      await go({ name: 'fixtures' });
      const row = page.locator('.cx-fx-row', { hasText: `${opp.short} ?` }).first();
      await row.waitFor({ timeout: 5000 });
      if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-venskab-fixtures.png` });
      await row.click();
      await page.locator('.cx-fx-cancel').click();
      await page.waitForSelector('.cx-confirm', { timeout: 3000 });
      if (!(await page.locator('.cx-confirm').innerText()).includes('Cancel the proposed friendly match')) throw new Error('aflysningens tekst');
      await page.locator('.cx-confirm button.primary').click();
      await page.waitForFunction((id) => !window.__cm.gs().cmFrH.m.some((x) => x.away === id), opp.id, { timeout: 5000 });
    } finally {
      await gs(() => { const g = window.__cm.gs(); g.options.mode = window.__e2eFrMode ?? g.options.mode; window.__cm.notify(); });
    }
  });
  await step('landshold', async () => { await go({ name: 'international', id: await gs(() => window.__cm.gs().clubs[window.__cm.gs().userClub].nation) }); await page.screenshot({ path: `${OUT}/${look}-landshold.png` }); });
  // Squad Numbers: skift en spillers nummer – en holdkammerat med samme nummer bytter
  await step('trøjenumre: skift nummer', async () => {
    await go({ name: 'squad', state: look === 'klassisk' ? { cview: 'tbl:numbers' } : { view: 'numbers' } });
    await page.waitForTimeout(400);
    const [a, b] = await gs(() => { const g = window.__cm.gs(); const sq = Object.values(g.players).filter((p) => p.club === g.userClub && !p.reserves).sort((x, y) => x.number - y.number); return [sq[1].id, sq[2].number]; });
    if (look === 'klassisk') {
      // CM 01/02: klik nummeret i talrækken (det bliver ledigt), klik spillerens blå felt, Submit → Yes
      await page.locator('.cx-sqn-n', { hasText: new RegExp(`^${b}$`) }).first().click();
      await page.locator(`.cx-sqn-box[data-pid="${a}"]`).click();
      if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-troejenumre.png` });
      await page.locator('.cx-foot-btns button.primary').click();
      await page.locator('.cx-confirm button.primary').click({ timeout: 5000 });
    } else {
      await page.locator('select[aria-label]').nth(1).selectOption(String(b));
    }
    await page.waitForTimeout(300);
    const ok = await gs(([id, n]) => { const g = window.__cm.gs(); const nums = Object.values(g.players).filter((p) => p.club === g.userClub && p.number).map((p) => p.number); return g.players[id].number === n && new Set(nums).size === nums.length; }, [a, b]);
    if (!ok) throw new Error('nummeret blev ikke flyttet');
  });
  // turneringsvælgeren skal skifte turnering, også når skærmen er åbnet på en bestemt (fx Champions League)
  // klassisk (CM 01/02) har ingen turneringsliste på skærmen – kun Competitions-menuen i sidebjælken
  if (look === 'moderne') await step('turneringsvælger skifter turnering', async () => {
    await go({ name: 'competitions', id: 'CL' });
    await page.waitForTimeout(300);
    const want = await gs(() => { const g = window.__cm.gs(); return g.comps[g.clubs[g.userClub].league].id; });
    await page.locator('.sel').first().click();
    await page.locator('.sel-opt').filter({ hasNotText: 'Champions' }).first().click();
    await page.waitForTimeout(300);
    const label = await page.locator('.sel .sel-label').first().innerText();
    if (/Champions/.test(label)) throw new Error(`valget blev ikke til en anden turnering (${label}, ${want})`);
  });

  // ---------- taktik ----------
  await go({ name: 'tactics' });
  await page.waitForTimeout(500);
  const tac = () => gs(() => JSON.stringify(window.__cm.gs().tactic));
  const slotSel = look === 'klassisk' ? '.cx-tac-slot' : '.pitch .slot';
  const pitchSel = look === 'klassisk' ? '.cx-tac-pitch' : '.pitch';

  await step('taktik: sæt en bænkspiller ind (klik spiller, klik plads)', async () => {
    const before = await gs(() => window.__cm.gs().tactic.lineup.slice());
    // en spiller uden for de 11 (bænken kan være tom ved spillets start)
    const sub = await gs(() => { const g = window.__cm.gs(); const tc = g.tactic; return tc.bench[0] ?? Object.values(g.players).find((p) => p.club === g.userClub && !tc.lineup.includes(p.id) && !p.injury && p.pos[0] < 15)?.id; });
    if (look === 'klassisk') {
      const name = await gs((id) => window.__cm.gs().players[id].last, sub);
      // spillere uden for bænken står kun i View → Whole Squad
      if (!(await page.locator('.cx-tac-row', { hasText: name }).count())) { await page.locator('.cx-drop-btn', { hasText: 'View' }).first().click(); await page.locator('.cx-drop-pop button', { hasText: 'Whole Squad' }).first().click(); }
      await page.locator('.cx-tac-row', { hasText: name }).first().click();
      await page.locator(slotSel).nth(9).click();
      await tacOk(); await go({ name: 'tactics' });
    } else {
      // moderne: klik pladsen og derefter spilleren i listen
      const name = await gs((id) => window.__cm.gs().players[id].last, sub);
      await page.locator(slotSel).nth(9).click();
      await page.locator('table.tac-players tr', { hasText: name }).first().click();
    }
    await page.waitForTimeout(300);
    const after = await gs(() => window.__cm.gs().tactic.lineup.slice());
    if (after[9] !== sub || JSON.stringify(after) === JSON.stringify(before)) throw new Error('opstillingen ændrede sig ikke');
  });

  await step('taktik: flyt en spillers plads (træk til tom plet)', async () => {
    const before = await gs(() => JSON.stringify(window.__cm.gs().tactic.slots));
    // moderne: slå "flyt pladser" til først – hjælpeteksten skifter, og banen flytter sig en smule
    if (look !== 'klassisk') { await page.getByRole('button', { name: new RegExp(await t('tac.movePos')) }).click(); await page.waitForTimeout(300); }
    const pitch = await page.locator(pitchSel).boundingBox();
    const s = page.locator(slotSel).nth(8);
    const b = await s.boundingBox();
    if (look === 'klassisk') {
      // klik på spilleren viser pladsgitteret (30 faste pladser) med den plads, han lander på, fremhævet
      await s.click(); await page.mouse.move(b.x + b.width / 2 - 40, b.y + b.height / 2 + 110, { steps: 4 });
      const spots = await page.locator('.cx-guides i').count(), hot = await page.locator('.cx-guides i.hot b').textContent().catch(() => '');
      if (spots !== 30 || !hot) throw new Error(`pladsgitteret: ${spots} pladser, fremhævet "${hot}"`);
      await s.click(); await page.waitForTimeout(100);
      await s.dragTo(page.locator(pitchSel), { targetPosition: { x: b.x - pitch.x - 40, y: b.y - pitch.y + 110 } });
      await page.waitForTimeout(200); await tacOk(); await go({ name: 'tactics' });
    } else {
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down();
      await page.mouse.move(b.x + b.width / 2 - 40, b.y + b.height / 2 + 110, { steps: 8 }); await page.mouse.up();
      await page.getByRole('button', { name: new RegExp(await t('tac.movePosDone')) }).click().catch(() => {});
    }
    await page.waitForTimeout(300);
    if ((await gs(() => JSON.stringify(window.__cm.gs().tactic.slots))) === before) throw new Error('pladsen blev ikke flyttet');
    if (!(await gs(() => window.__cm.gs().tactic.formation.endsWith('*')))) throw new Error('formationen blev ikke en egen formation');
  });

  await step('taktik: holdinstruktion og spillerinstruktion', async () => {
    const before = await tac();
    if (look === 'klassisk') {
      // CM 01/02: holdets instruktioner står i Tactics-menuen (Team Instructions), ikke på With/Without Ball
      await page.locator('.cx-drop-btn', { hasText: 'Tactics' }).first().click();
      await page.locator('.cx-drop-pop button, .cx-drop-pop [role=menuitem]', { hasText: 'Team Instructions' }).first().click();
      await page.locator('.cx-tidlg-row', { hasText: await t('cl.mt.ti.tackling') }).locator('.cx-tich:not(.on)').first().click();
      await page.locator('.cx-tidlg-foot .primary').click();
      await tacOk(); await go({ name: 'tactics' });
    } else {
      await page.locator('.ti-row', { hasText: await t('ti.tempo') }).getByRole('radio', { name: await t('ti.fast') }).click();
      await page.locator(slotSel).nth(10).click();
      await page.locator('.ti-row', { hasText: await t('pi.holdUp') }).getByRole('radio', { name: await t('common.yes') }).click();
    }
    await page.waitForTimeout(200);
    const after = await gs(() => { const tc = window.__cm.gs().tactic; return { tempo: tc.team.tempo, hold: tc.individual[10]?.holdUp }; });
    if (look !== 'klassisk') {
      if (after.tempo !== 2) throw new Error(`tempo blev ${after.tempo}`);
      if (after.hold !== true) throw new Error('"hold bolden" blev ikke sat');
    }
    if ((await tac()) === before) throw new Error('taktikken ændrede sig ikke');
  });

  if (look === 'klassisk') await step('taktik: With Ball – træk en spillers position i boldzonen', async () => {
    // CM 01/02: banen delt i 3 × 4 boldzoner (gul stiplet = valgt), positionsnavne i cirklerne og i listen; træk = nyt punkt i den zone
    await page.getByRole('button', { name: await t('cl.tac.with') }).click();
    await page.locator('.cx-zone-pitch').waitFor();
    // listen er den samme som på Overview (trøjenumre, navne, capt) – og ingen instruktionsboks
    const nums = await page.locator('.cx-tac-list .cx-tac-num').allTextContents();
    if (!/^\d+$/.test(nums[0]) || nums.length < 16 || await page.locator('.cx-zone-left, .cx-ti').count()) throw new Error(`listen: ${nums.join(' ')}`);
    const dots = await page.locator('.cx-zone-dot').allTextContents();
    if (dots.length !== 11 || !dots.every((x) => /^\d*$/.test(x))) throw new Error(`prikkerne skal have trøjenumre: ${dots.join(' ')}`);
    if (!(await page.locator('.cx-zone-pitch .cx-zone-sel').count())) throw new Error('den valgte boldzone vises ikke');
    const s = page.locator('.cx-zone-slot').nth(9);
    const b = await s.boundingBox();
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down();
    await page.mouse.move(b.x + b.width / 2 + 25, b.y + b.height / 2 - 70, { steps: 8 }); await page.mouse.up();
    await page.waitForTimeout(200);
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-taktik-with-ball.png` });
    await tacOk(); await go({ name: 'tactics' });
    await page.waitForTimeout(200);
    const r = await gs(() => { const tc = window.__cm.gs().tactic; return { ok: !!tc.positions && tc.positions.posts.length === 11 && tc.positions.posts[9].length === 24, f: tc.formation }; });
    if (!r.ok) throw new Error('Tactic.positions blev ikke gemt efter Ok');
    if (!r.f.endsWith('*')) throw new Error(`formationen er ikke markeret ændret: ${r.f}`);
    await page.getByRole('button', { name: await t('cl.tac.overview') }).click().catch(() => {});
  });

  if (look === 'klassisk') await step('taktik: træk "capt" til en anden spiller', async () => {
    const before = await gs(() => window.__cm.gs().tactic.captain);
    const rows = page.locator('.cx-tac-list .cx-tac-row.xi');
    const src = page.locator('.cx-tac-list .cx-tac-tag.capt');
    await src.waitFor();
    const idx = await rows.evaluateAll((els) => els.findIndex((e) => e.querySelector('.cx-tac-tag.capt')));
    await src.dragTo(rows.nth(idx === 0 ? 1 : 0));
    await page.waitForTimeout(200);
    await tacOk(); await go({ name: 'tactics' });
    const after = await gs(() => window.__cm.gs().tactic.captain);
    if (!after || after === before) throw new Error(`anføreren blev ikke ændret (${before} -> ${after})`);
  });

  await step('taktik: samme taktik efter skift af udseende', async () => {
    const before = await tac();
    await page.evaluate(async (th) => { const m = await import('/cm0102-reborn/src/ui/theme.ts'); m.setTheme(th); }, look === 'klassisk' ? 'club' : 'retro');
    await page.waitForTimeout(800);
    await checkScreen('taktik i det andet udseende');
    if ((await tac()) !== before) throw new Error('taktikken ændrede sig ved skift af udseende');
    await page.evaluate(async (th) => { const m = await import('/cm0102-reborn/src/ui/theme.ts'); m.setTheme(th); }, look === 'klassisk' ? 'retro' : 'club');
    await page.waitForTimeout(500);
  });

  // (30/11) Continue Game over flere dage: et klik hvor som helst afbryder kørslen efter den dag, der er i gang, og klikket udføres bagefter
  if (look === 'klassisk') await step('Continue Game afbrydes af et klik: stopper efter en hel dag og udfører klikket', async () => {
    // ulæste beskeder gør Continue grå (som i originalen): læs dem først
    await page.evaluate(() => { const c = window.__cm; for (const n of c.gs().news) n.read = true; c.notify(); });
    await page.waitForTimeout(300);
    const key0 = await gs(() => { const g = window.__cm.gs(); return g.date + '/' + g.dayDone; });
    const d0 = await gs(() => window.__cm.gs().date);
    // (1/12) en ny besked (fx en spillerklage fra dagens simulering) kan nå at blive ulæst mellem rydningen og klikket: Continue viser da beskeden i stedet for at køre (som i originalen) – ryd og prøv igen (op til 4 gange); logger hvorfor, hvis kørslen ikke starter
    for (let attempt = 0; attempt < 4; attempt++) {
      // (1/12) nyheder, der SKAL besvares (spillerklage/medienyhed …), gør Continue til 'vis beskeden' (som i originalen, hvor knappen er grå) – fjern dem, så klikket altid starter kørslen
      await page.evaluate(async () => { const c = window.__cm; const g = c.gs(); let nr = null; for (let i = 0; i < 5 && !nr; i++) nr = await import('/cm0102-reborn/src/ui/screens/newsRespond.ts').catch(() => null); /* (1/12) importen kan fejle under belastning (Vite): uden den fjernes alle bud-/tilbuds-/forhandlingsnyheder i stedet – ellers viser Continue dem (korrekt, som originalen) */ (window.__cmContinueLog ??= []).push('e2e: newsRespond-import ' + (nr ? 'ok' : 'FEJLEDE')); g.news = g.news.filter((n) => nr ? !nr.newsMustRespond(g, n) : !(n.link?.kind === 'offer' || /^(transfer\.|cmfr\.|sqn\.|eur\.|news\.jobOffer)/.test(n.key))); for (const n of g.news) n.read = true; c.notify(); });
      await page.waitForTimeout(200);
      await page.evaluate(() => (window.__cmContinueLog ??= []).push('e2e: før klik news=' + window.__cm.gs().news.length + ' inc=' + window.__cm.gs().news.filter((n) => n.key === 'transfer.incomingBid').length));
      await page.locator('.cx-side .cx-continue').click();
      // Continue kan først vise en boks (trøjenumre, Respond …): svar Yes/OK, til kørslen er i gang
      for (let i = 0; i < 12 && !(await page.locator('.cx-running').isVisible().catch(() => false)); i++) {
        const b = page.locator('.cx-confirm button.primary, .cx-confirm button').first();
        if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); await page.waitForTimeout(300); } else await page.waitForTimeout(300);
        if ((await gs(() => { const g = window.__cm.gs(); return g.date + '/' + g.dayDone; })) !== key0) break;
      }
      if (await page.locator('.cx-running').isVisible().catch(() => false)) break;
      if ((await gs(() => { const g = window.__cm.gs(); return g.date + '/' + g.dayDone; })) !== key0) break;
      console.log(`    afbryd-trinnet: kørslen startede ikke (forsøg ${attempt + 1}): ${await page.evaluate(async () => { const g = window.__cm.gs(); const nr = await import('/cm0102-reborn/src/ui/screens/newsRespond.ts').catch(() => null); return `ulæste=${g.news.filter((n) => !n.read).map((n) => n.key).join(',')} svar=${g.news.slice(0, 100).filter((n) => nr?.newsMustRespond(g, n)).map((n) => n.key).join(',')} route=${location.hash} confirm=${!!document.querySelector('.cx-confirm')} pending=${!!g.pendingFixture} disabled=${document.querySelector('.cx-side .cx-continue')?.hasAttribute('disabled')}`; })}`);
      await page.keyboard.press('Escape');
      await go({ name: 'inbox' }).catch(() => {}); await page.waitForTimeout(300);
    }
    // en enkelt let dag kan være færdig, før .cx-running nås at blive set (eller dagen stopper straks på kamp/nyhed): kørslen er da gået, og der er intet at afbryde
    if (!(await page.locator('.cx-running').isVisible().catch(() => false)) && (await gs(() => { const g = window.__cm.gs(); return g.date + '/' + g.dayDone; })) !== key0) return;
    if (!(await page.locator('.cx-running').isVisible().catch(() => false))) throw new Error('kørslen kom ikke i gang: log=[' + (await page.evaluate(() => (window.__cmContinueLog ?? []).join(' ; '))) + '] ' + await page.evaluate(async () => { const g = window.__cm.gs(); const nr = await import('/cm0102-reborn/src/ui/screens/newsRespond.ts').catch(() => null); return `ulæste=${g.news.filter((n) => !n.read).map((n) => n.key).join(',')} svar=${g.news.slice(0, 100).filter((n) => nr?.newsMustRespond(g, n)).map((n) => n.key).join(',')} confirm=${!!document.querySelector('.cx-confirm')} pending=${!!g.pendingFixture} ` + document.body.innerText.slice(0, 200).replace(/\n/g, ' | '); }));
    const logN = await page.evaluate(() => (window.__cmContinueLog ??= []).length);
    await page.click('.cx-gopt', { force: true });
    // kørslen slutter (klikket udføres først bagefter) – derefter åbner det afspillede klik menuen, medmindre dagen selv stoppede på en ny besked/kamp
    await page.waitForSelector('.cx-running', { state: 'detached', timeout: 120000 });
    // dagen stopper selv ved nye beskeder, en kamp eller en fulgt dag/slutrundedag (Evening Fixtures/intlday: handle(dayEnd) åbner resultaterne – klikket droppes bevidst)
    // (4/12) kørslen kan selv være stoppet på en vigtig nyhed/kamp (r.stop/r.match i Shell: klikket droppes bevidst), og nyheden kan da allerede være læst, når vi kigger (indbakken åbner den) – læs derfor Continue-loggen i stedet for kun at kigge på ulæste
    const ranStop = await page.evaluate((n) => (window.__cmContinueLog ?? []).slice(n).some((l) => /done stop=(?!-)|done stop=- match=(?!-)/.test(l)), logN);
    const stoppedBySelf = ranStop || await page.evaluate(async () => {
      const g = window.__cm.gs();
      if (g.news.some((n) => !n.read) || g.pendingFixture) return true;
      // (30/11) den dynamiske import kan fejle under belastning ('Failed to fetch dynamically imported module') – kan det ikke afgøres, regnes dagen som selvstoppet
      try {
        const [i, s] = await Promise.all([import('/cm0102-reborn/src/game/international.ts'), import('/cm0102-reborn/src/game/sim.ts')]);
        return i.intlDayResults(g.date).length > 0 || s.watchedDay(g.date) !== undefined;
      } catch { return true; }
    });
    const pop = await page.waitForSelector('.cx-drop-pop', { timeout: stoppedBySelf ? 3000 : 20000 }).catch(() => null);
    if (!pop && !stoppedBySelf) throw new Error('klikket blev ikke udført efter afbrydelsen: log=[' + (await page.evaluate(() => (window.__cmContinueLog ?? []).slice(-6).join(' ; '))) + ']');
    const d1 = await gs(() => window.__cm.gs().date);
    const days = Math.round((Date.parse(d1) - Date.parse(d0)) / 86400000);
    const key1 = await gs(() => { const g = window.__cm.gs(); return g.date + '/' + g.dayDone; });
    if (key1 === key0 || days > 10) throw new Error(`afbrydelsen: ${days} dage fra ${d0} til ${d1}`);
    await page.keyboard.press('Escape'); await page.waitForTimeout(200);
    // (30/11) stoppede dagen selv (Evening Fixtures/slutrundedag/kamp), står siden på den skærm – tilbage til indbakken, så næste trin (kampen) starter fra en neutral skærm
    await page.evaluate(() => { for (const n of window.__cm.gs().news) n.read = true; });
    await go({ name: 'inbox' }); await page.waitForTimeout(300);
  });
  // ---------- kamp ----------
  await step('spil en hel kamp', async () => {
    // sæsonen starter i juli, første kamp i midten af august – spol frem til dagen før
    // (begge databaser: ellers bruger løkken op mod 120 klik på dag-for-dag-Continue før kampdagen)
    // (11/12) kun kommende, uspillede kampe: spillets tilfældige frø giver nogle gange menneskets klub venskabskampe i juli (fixtures beholder de spillede), og så pegede "første kamp" på en spillet kamp – ingen spoling, og dag-for-dag-løkken nåede ikke ligakampen i CI (v0.48.105: "Kick Off kom aldrig" 7/8)
    await page.evaluate(async () => { const c = window.__cm; const g = c.gs(); const f = Object.values(g.fixtures).filter((x) => (x.home === g.userClub || x.away === g.userClub) && !x.result && x.date >= g.date).sort((a, b) => a.date.localeCompare(b.date))[0]; if (!f) return; const days = Math.round((Date.parse(f.date) - Date.parse(g.date)) / 864e5) - 1; if (days > 0) await c.advance(days); { const g2 = c.gs(); const me = g2.clubs[g2.userClub]; me.sqnDue = undefined; me.euroDue = undefined; for (const n of g2.news) n.read = true; } });   // (2/12) gs() efter advance: dagskørslen i Workeren udskifter spilobjektet – det gamle g blev 'læst', ikke det nye
    // originalens baggrundskampe (fixture −2, cmReserves.ts): fra 1/8 spiller klubberne uden for de valgte ligaer – ingen "Reserves win"-nyheder
    if (ENGINE_GRID) {
      const res = await gs(() => { const g = window.__cm.gs(); return { played: g.cmRes?.played ?? 0, groups: g.cmRes?.groups.length ?? 0, news: g.cmRsv ? 0 : g.news.filter((n) => n.key.startsWith('res.')).length, date: g.date }; });
      if (res.date >= '2001-08-02' && (!res.groups || res.played < 100 || res.news)) throw new Error(`baggrundskampene: ${JSON.stringify(res)}`);
    }
    await page.evaluate(async () => { const c = window.__cm; const g = c.gs(); const f = Object.values(g.fixtures).filter((x) => (x.home === g.userClub || x.away === g.userClub) && !x.result && x.date >= g.date).sort((a, b) => a.date.localeCompare(b.date))[0]; if (!f) return; const days = Math.round((Date.parse(f.date) - Date.parse(g.date)) / 864e5) - 1; if (days > 0) await c.advance(days); const g2 = c.gs(); const me = g2.clubs[g2.userClub]; me.sqnDue = undefined; me.euroDue = undefined; for (const n of g2.news) n.read = true; });
    // klassisk (CM 01/02): Continue Game → "Proceed to the match ?" (Yes) → Kick Off Match i sidebjælken
    const kick = await t(look === 'klassisk' ? 'cl.mt.kickoff' : 'match.kickoff');
    const labels = [await t('top.toTheMatch'), await t('top.toMatch'), await t('cl.continue'), await t('top.continue')].filter(Boolean);
    // klassisk: en skadet spiller på holdet stopper kampen (Team Selection), indtil holdet er rettet
    // (først heles truppen, så en tilfældig rigtig skade ikke giver en anden Team Selection end testens)
    // (1/12) originalen stopper kampen, hvis under 11 er udtaget (0x7273a7) – ægte spil starter uden udtagelse, så testen udtager de 11 bedste + 5 på bænken
    if (look === 'klassisk') await page.evaluate(() => { const g = window.__cm.gs(); const tac = g.tactic; if (!tac || tac.lineup.every(Boolean)) return; const ps = Object.values(g.players).filter((p) => p.club === g.userClub && !p.injury).sort((x, y) => y.ca - x.ca); tac.lineup = ps.slice(0, 11).map((p) => p.id); tac.bench = ps.slice(11, 16).map((p) => p.id); });
    let injured = look === 'klassisk' ? await page.evaluate(() => { const g = window.__cm.gs(); for (const p of Object.values(g.players)) if (p.club === g.userClub) p.injury = null; const id = g.tactic?.lineup[3]; if (!id) return 0; g.players[id].injury = { key: 'hamstring', days: 60 }; return id; }) : 0;
    let selSeen = false;
    // (1/12) CM 01/02 0x727450: ingen anfører → "You have not selected a captain. <X> will be selected as captain." i Proceed-boksen; Yes sætter ham
    const capWarn = look === 'klassisk' ? await page.evaluate(() => { const g = window.__cm.gs(); if (!g.tactic) return false; g.tactic.captain = 0; return true; }) : false;
    const capHead = (await t('cl.mt.w.cap')).split('.')[0];
    let capSeen = false, sawPending = false; const newsDropped = [];
    for (let i = 0; i < 300; i++) {
      // (2/12) spol videre til dagen før første kamp, hvis dagskørslen stoppede tidligt (ulæste nyheder/bud åbnes én ad gangen med Continue: 4 klik pr. dag brugte de 120 runder op, før kampdagen – flaget fejl i CI)
      // (2/12 b) står kampen klar (pendingFixture), men Continue åbner stadig nyheder (en ny nyhed, der kræver svar – bud, medie, venskabskamp – kan komme på kampdagen; originalen åbner dem også, 0x787350): log hvilken nyhed og ryd dem, så testen når Proceed-boksen
      if (i % 5 === 0 && i > 0 && !(await page.locator('.cx-confirm').isVisible().catch(() => false))) { const dropped = await page.evaluate(async () => { const c = window.__cm; const g = c.gs(); if (!g.pendingFixture) return ''; let nr = null; for (let k = 0; k < 5 && !nr; k++) nr = await import('/cm0102-reborn/src/ui/screens/newsRespond.ts').catch(() => null); const due = nr?.newsDue(g); if (!due) return ''; const d = `${due.key}#${due.id} read=${due.read}`; if (nr.newsMustRespond(g, due)) g.news = g.news.filter((n) => n !== due); for (const n of g.news) n.read = true; c.notify(); return d; }).catch(() => ''); if (dropped) { newsDropped.push(dropped); await page.waitForTimeout(300); } }
      if (i % 5 === 0 && !(await page.locator('.cx-confirm').isVisible().catch(() => false))) await page.evaluate(async () => { const c = window.__cm; let g = c.gs(); if (g.pendingFixture) return; const f = Object.values(g.fixtures).filter((x) => (x.home === g.userClub || x.away === g.userClub) && !x.result && x.date >= g.date).sort((a, b) => a.date.localeCompare(b.date))[0]; if (!f) return; const days = Math.round((Date.parse(f.date) - Date.parse(g.date)) / 864e5) - 1; if (days > 0) await c.advance(days); g = c.gs(); for (const n of g.news) n.read = true; }).catch(() => {});
      // (Squad-/Team Selection-trinnene kan have sat en anfører igen: ingen anfører, hver gang Continue trykkes)
      if (capWarn && !capSeen && !(await page.locator('.cx-confirm').isVisible().catch(() => false))) { const pend = await page.evaluate(() => { const g = window.__cm.gs(); if (g.tactic) g.tactic.captain = 0; return !!g.pendingFixture; }); if (pend) sawPending = true; }
      if (await page.getByRole('button', { name: kick }).first().isVisible().catch(() => false)) break;
      let clicked = false;
      const selHead = await t('cl.mt.teamSel');
      // (boksen kan være på vej frem: vent kort på den, så Yes-grenen nedenfor ikke trykker OK på Team Selection)
      await page.locator('.cx-confirm').waitFor({ timeout: 600 }).catch(() => {});
      if (injured && await page.locator('.cx-confirm .cx-subtitle', { hasText: selHead }).isVisible().catch(() => false)) {
        if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-teamselection.png` });
        // sidebjælken må ikke dækkes af boksen
        { const sb = await page.locator('.cx-side').boundingBox(); const db = await page.locator('.cx-confirm').boundingBox(); if (sb && db && db.x < sb.x + sb.width - 1) throw new Error(`Team Selection dækker sidebjælken (${db.x} < ${sb.x + sb.width})`); }
        await page.locator('.cx-confirm button.primary').click();
        // OK fører til truppen, hvor holdet kan rettes (CM 01/02)
        await page.waitForSelector('.cx-sq-row', { timeout: 10000 });
        await page.evaluate(() => { const g = window.__cm.gs(); for (const p of Object.values(g.players)) if (p.club === g.userClub) p.injury = null; });
        injured = 0; selSeen = true; await page.waitForTimeout(400); continue;
      }
      const yes = page.locator('.cx-confirm button.primary, .confirm-box button.primary').first();   // moderne: samme advarsler som originalen (Shell.tsx)
      if (await yes.isVisible().catch(() => false)) {
        // Team Selection uden testens skade (en rigtig skade): OK → truppen, hel holdet
        if (await page.locator('.cx-confirm .cx-subtitle', { hasText: selHead }).isVisible().catch(() => false)) {
          await yes.click().catch(() => {}); await page.evaluate(() => { const g = window.__cm.gs(); for (const p of Object.values(g.players)) if (p.club === g.userClub) p.injury = null; });
          if (injured) { injured = 0; selSeen = true; }
          await page.waitForTimeout(400); continue;
        }
        if (false) console.log('    dlg', JSON.stringify(await page.locator('.cx-confirm').innerText().catch(() => '')), capHead);
        if (capWarn && await page.locator('.cx-confirm .cx-ts-intro', { hasText: capHead }).isVisible().catch(() => false)) capSeen = true;
        await yes.click().catch(() => {}); await page.waitForTimeout(400); continue;
      }
      if (await answerSquadNumbers()) continue;
      for (const l of labels) {
        const b = page.getByRole('button', { name: l, exact: false }).first();
        if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); clicked = true; break; }
      }
      if (!clicked) await go({ name: 'match' });
      if (ENGINE_GRID && process.env.E2E_TRACE) console.log('    trace', i, clicked, await page.evaluate(() => { const g = window.__cm.gs(); return `${g.date} pending=${!!g.pendingFixture} conf=${!!document.querySelector('.cx-confirm')} sub=${document.querySelector('.cx-confirm .cx-subtitle')?.textContent ?? ''} title=${document.querySelector('.cx-head h1, .cx-title')?.textContent ?? ''}`; }));
      await page.waitForTimeout(400);
    }
    if (process.env.E2E_TRACE && newsDropped.length) console.log("    nyheder ryddet på kampdagen:", newsDropped.join(" ; "));
    // (28/11) som ENGINE_GRID: originalens logik gælder alle CM-databaser i ægte tilstand (også 2026/27) – samme undtagelse
    if (look === 'klassisk' && !selSeen && !ENGINE_GRID && !(await gs(() => window.__cm.gs().dbKind === 'cm0102' && window.__cm.gs().options.mode === 'authentic'))) throw new Error('Team Selection blev ikke vist for en skadet spiller');
    // (Proceed-boksen vises kun, når Continue-knappen selv tager kampen; testen går ellers via go(match) – se enhedstesten tests/preMatchCheck.test.ts for reglerne)
    if (capSeen && !(await page.evaluate(() => window.__cm.gs().tactic?.captain))) throw new Error('Yes satte ikke en anfører');
    // trøjenummer-trinnet tog nummeret fra en holdkammerat – originalen kræver et nummer før kampen
    if (look === 'klassisk' && !sqnMissingSeen && !ENGINE_GRID) throw new Error('Squad Numbers blev ikke vist før kampen for en spiller uden nummer');
    if (!(await page.getByRole('button', { name: kick }).first().isVisible().catch(() => false))) {
      // (2/12) diagnose i stedet for en blind timeout: hvilken skærm/dialog står der, når Kick Off aldrig kommer
      const st = await page.evaluate(() => { const g = window.__cm.gs(); return `${g.date} pending=${!!g.pendingFixture} conf=${document.querySelector('.cx-confirm')?.textContent?.slice(0, 160) ?? ''} title=${document.querySelector('.cx-head h1, .cx-title')?.textContent ?? ''} btns=${[...document.querySelectorAll('button')].filter((b) => b.offsetParent).map((b) => b.textContent.trim()).slice(0, 14).join('|')}`; }).catch(() => '?');
      await page.screenshot({ path: `${OUT}/klassisk-kickoff-mangler.png` }).catch(() => {});
      const clg = await page.evaluate(() => (window.__cmContinueLog ?? []).slice(-6).join(' ; ')).catch(() => ''); throw new Error(`Kick Off kom aldrig: ${st} nyhederRyddet=[${newsDropped.join(', ')}] log=[${clg}]`);
    }
    await page.getByRole('button', { name: kick }).first().click({ timeout: 30000 });
    await page.waitForTimeout(800);
    // moderne kampskærm: periodens navn, fanen Action Zones (tom tilstand eller zoner + "Ball in play"); kampen må ikke pause i fællesspil (h2h) – her enkeltspil
    if (look === 'moderne') {
      const per = await page.locator('[data-testid=cm-period]').first().innerText({ timeout: 5000 }).catch(() => '');
      if (!per.trim() || /^(match|cl)\./.test(per.trim())) throw new Error(`moderne kamp: periodeetiketten mangler/er en rå nøgle (${per})`);
      await page.locator('.tabs button', { hasText: new RegExp(`^${await t('cl.mt.zones')}$`) }).first().click({ timeout: 5000 }).catch(() => { throw new Error('moderne kamp: fanen Action Zones mangler'); });
      if (!(await page.locator('[data-testid=cm-zones], [data-testid=cm-zones-empty]').count())) throw new Error('moderne kamp: Action Zones viser hverken zoner eller tom tilstand');
      await page.locator('.tabs button', { hasText: new RegExp(`^${await t('match.stats')}$`) }).first().click().catch(() => {});
    }
    const toEnd = page.getByRole('button', { name: await t('match.toEnd') });
    const doneSel = look === 'klassisk' ? page.locator('.cx-side .cx-continue.continue') : page.getByRole('button', { name: await t('match.continue') }).first();
    for (let i = 0; i < 240 && !(await doneSel.isVisible().catch(() => false)); i++) {   // (30/11) CI er langsom: kampen kan tage over 30 s
      if (look === 'klassisk') { if (i === 0) await page.screenshot({ path: `${OUT}/klassisk-kamp.png` }); if (i === 0) { for (const k of [1, 2]) { await page.locator('.cx-side > button.cx-sbtn', { hasText: 'Tactics' }).nth(k - 1).click(); await page.waitForSelector('.cx-mt-tools', { timeout: T(60000) }); await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}/klassisk-kamptaktik-${k}.png` }); if (k === 2) { { const op = await page.evaluate(() => { const sl = document.querySelector('.cx-mt .cx-tac-slot'); if (!sl) return 1; sl.classList.add('inj'); const o = Number(getComputedStyle(sl.querySelector('.cx-tac-dot')).opacity); sl.classList.remove('inj'); return o; }); if (op > 0.5) throw new Error(`skadet spiller på banen er ikke nedtonet: ${op}`); } await page.locator('.cx-mt .c-name .link').first().click(); await page.waitForSelector('.cx-pl', { timeout: 10000 }); await page.locator('.cx-foot .cx-back').click(); await page.waitForSelector('.cx-side .cx-minute', { timeout: 10000 }); { const m0 = await page.locator('.cx-side .cx-minute').textContent(); await page.waitForTimeout(1500); const m1 = await page.locator('.cx-side .cx-minute').textContent(); if (m0 !== m1) throw new Error(`kampen startede selv efter en tur til spillersiden: ${m0} → ${m1}`); } } if (await page.locator('.cx-foot .cx-mt-cancel').isVisible().catch(() => false)) { await page.locator('.cx-mt-tools .cx-drop-btn', { hasText: 'Tactics' }).click(); await page.locator('.cx-drop-pop [role=menuitem], .cx-drop-pop button', { hasText: 'Team Instructions' }).first().click(); await page.waitForSelector('.cx-tidlg', { timeout: 5000 }); await page.locator('.cx-tidlg .cx-tich', { hasText: 'Attacking' }).click(); { const on = await page.locator('.cx-tidlg .cx-tich.on').allTextContents(); if (!on.includes('Attacking')) throw new Error(`Attacking ikke valgt: ${on}`); } await page.waitForTimeout(400); await page.screenshot({ path: `${OUT}/klassisk-teaminstr-0.png` }); await page.locator('.cx-tidlg-arrow').first().click(); await page.waitForSelector('.cx-tidlg-menu'); await page.screenshot({ path: `${OUT}/klassisk-teaminstr.png` }); await page.locator('.cx-tidlg-menu button').first().click(); await page.locator('.cx-tidlg-foot button', { hasText: 'Ok' }).click(); await page.waitForSelector('.cx-tidlg', { state: 'detached', timeout: 5000 }); { const sl = page.locator('.cx-mt .cx-tac-slot').nth(6); const bb = await sl.boundingBox(); const n0 = await page.locator('.cx-mt svg.runs line').count(); await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await page.mouse.down({ button: 'right' }); await page.mouse.move(bb.x + bb.width / 2 + 60, bb.y + bb.height / 2 - 70, { steps: 8 }); await page.mouse.up({ button: 'right' }); await page.waitForTimeout(200); const n1 = await page.locator('.cx-mt svg.runs line').count(); if (n1 !== n0 + 1) throw new Error(`løbepil i kampen: ${n0} → ${n1}`); if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-kamp-loeb.png` }); } await page.locator('.cx-mt-tools .cx-drop-btn', { hasText: 'Edit' }).click(); { const bb = await page.locator('.cx-drop-pop').first().boundingBox(); const vw = page.viewportSize().width; if (!bb || bb.x < 0 || bb.x + bb.width > vw + 1) throw new Error(`Edit-menuen ligger uden for skærmen: ${JSON.stringify(bb)}`); } if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-edit.png` }); await page.keyboard.press('Escape'); } const cancel = page.locator('.cx-foot .cx-mt-cancel'); if (await cancel.isVisible().catch(() => false)) { await cancel.click(); await page.waitForTimeout(200); const yes2 = page.locator('.cx-confirm button.primary'); if (await yes2.isVisible().catch(() => false)) { if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-changesmade.png` }); await yes2.click(); } } } } if (i === 0) { for (const n of ['Match Stats', 'Action Zones', 'Match Report', 'Player Ratings', 'Latest Scores', 'League Table']) { const b = page.getByRole('button', { name: n, exact: true }).first(); if (await b.isVisible().catch(() => false)) { await b.click(); await page.waitForTimeout(200); await checkScreen(n); await page.screenshot({ path: `${OUT}/klassisk-kamp-${n.replace(/ /g, '')}.png` }); } } } await page.keyboard.press('e'); }
      if (await toEnd.isVisible().catch(() => false)) await toEnd.click().catch(() => {});
      // pause med holdsnak/udskiftning: fortsæt
      const resume = page.getByRole('button', { name: await t('match.resume') }).first();
      if (await resume.isVisible().catch(() => false)) await resume.click().catch(() => {});
      await page.waitForTimeout(500);
    }
    if (look === 'klassisk') {
      // som i CM 01/02: ved slutfløjt bliver Next-knappen nederst til Continue
      await page.screenshot({ path: `${OUT}/klassisk-slutfloejt.png` });
      // 2D-banen er skjult for nu (HIGHLIGHTS_2D i Match.tsx)
      if (await page.getByText(await t('match.pitch2d'), { exact: true }).count()) throw new Error('2D-fanen skal være skjult');
      await page.locator('.cx-side .cx-continue').click({ timeout: 30000 });
    } else await page.getByRole('button', { name: await t('match.continue') }).first().click({ timeout: 30000 });
    await page.waitForTimeout(800);
    const played = await gs(() => { const g = window.__cm.gs(); return Object.values(g.fixtures).some((f) => f.result && (f.home === g.userClub || f.away === g.userClub)); });
    if (!played) throw new Error('kampen blev ikke spillet færdig');
    await checkScreen('efter kampen');
  });

  await step('kamprapport', async () => {
    const id = await gs(() => { const g = window.__cm.gs(); return Object.values(g.fixtures).filter((f) => f.result && (f.home === g.userClub || f.away === g.userClub)).sort((a, b) => b.date.localeCompare(a.date))[0]?.id; });
    await go({ name: 'report', id });
    await checkScreen('rapport');
    if (look === 'klassisk') await page.screenshot({ path: `${OUT}/klassisk-rapport.png` });
  });
  // ægte CM 01/02 med den originale database: kun originalens nyheder (ingen egne kampresultater, rygter, "Column:", træningsråd, trofæhyldest fra anfører/avis)
  if (look === 'klassisk' && ENGINE_GRID) await step('kun originalens nyheder (ægte tilstand, original DB)', async () => {
    const bad = await gs(() => window.__cm.gs().news.filter((n) => /^(match\.(won|drew|lost)|rumour\.interest|column\.month|news\.trainingAdvice|trophy\.(press|captain)\.)/.test(n.key ?? '')).map((n) => n.key));
    if (bad.length) throw new Error(`nyheder, der ikke findes i CM 01/02: ${[...new Set(bad)].join(', ')}`);
    // kampdagen: ingen "Press Continue Game to go to your match."
    if (await page.locator('.cx-md-hint').count()) throw new Error('kampdagens hjælpetekst står der stadig');
  });
  // reservekampene (cmReserveMatches.ts, 0x45ccf0/0x4671e0/0x723dd2/0x7e6f70): reservevisningens Fixtures (kampprogram med resultat), Last Match (resultat, målscorere,
  // "Reserves Latest") (nyheden "X Reserves win/draw/lose" kun for B-hold) – ét resultat lægges ind, så skærmene har noget at vise
  if (look === 'klassisk' && ENGINE_GRID) await step('reservevisningen: Fixtures og Last Match med reservekampe (klassisk)', async () => {
    const ok = await page.evaluate(async () => {
      const g = window.__cm.gs();
      if (!g.cmRsv) return false;
      // ægte reservekampe kan allerede have givet nyheden "Reserves win" (afhænger af forløbet) – kun den indlagte kamp tælles
      g.news = g.news.filter((n) => !n.key.startsWith('res.'));
      const m = await import('/cm0102-reborn/src/game/cmReserveMatches.ts');
      const opp = Object.values(g.clubs).find((c) => c.league === g.clubs[g.userClub].league && c.id !== g.userClub);
      m.cmRsvRecord(g, { id: -1999999999, date: g.date, home: g.userClub, away: opp.id }, 2, 1);
      return true;
    });
    if (!ok) return;
    const news = await gs(() => window.__cm.gs().news.filter((n) => n.key === 'res.win'));
    // 0x7e6f70: nyheden kun for et B-hold (0x540a50) – brugerens klub er ikke et B-hold, så ingen nyhed som i originalen
    if (news.length !== 0) throw new Error('reservenyhed for en klub, der ikke er et B-hold (originalen 0x7e6f70 giver ingen)');
    await go({ name: 'squad', tab: 'reserves' });
    await page.waitForTimeout(300);
    await page.locator('.cx-tabrow button', { hasText: 'Fixtures' }).first().click();
    await page.waitForSelector('[data-testid="rsv-fixtures"]', { timeout: 3000 });
    if (!/2:1/.test(await page.locator('[data-testid="rsv-fixtures"]').innerText())) throw new Error('reservekampens resultat mangler i kampprogrammet');
    await page.locator('.cx-subrow button', { hasText: 'Last Match' }).click();
    await page.waitForSelector('.cx-rsv-match', { timeout: 3000 });
    await page.locator('.cx-rsv-match').getByText(await t('cl.res.latest')).first().click().catch(() => {});
    await gs(() => { const g = window.__cm.gs(); g.news = g.news.filter((n) => !n.key.startsWith('res.')); });
    await go({ name: 'club' });
  });
  // ejerens fejl 4/12: reserveholdet → åbn spiller → Back skal blive på reserveholdet, ikke 1. holdet
  if (look === 'klassisk') await step('reserveholdet: åbn spiller → Back bliver på reserver (klassisk)', async () => {
    const pid = await gs(() => { const g = window.__cm.gs(); const p = Object.values(g.players).find((x) => x.club === g.userClub && !x.reserves && !x.loan); if (!p) return 0; p.reserves = true; window.__cm.notify(); return p.id; });
    if (!pid) return;
    await go({ name: 'squad', tab: 'reserves' });
    await page.waitForTimeout(300);
    const btn = page.locator('.cx-sq-name').first();
    if (!(await btn.count())) return;
    await btn.click();
    await page.waitForSelector('.cx-player, [data-screen=player], .cx-foot', { timeout: 3000 });
    await page.locator('.cx-foot .cx-back').click();
    await page.waitForTimeout(300);
    if (!/Reserves/.test(await page.locator('body').innerText())) throw new Error('Back fra en reservespiller skal blive på reserveholdet');
    await gs((id) => { window.__cm.gs().players[id].reserves = false; window.__cm.notify(); }, pid);
  });
  // managermenuen "Control Reserve Team" / "Control Senior Team Only" (0x75ebd5 → Please Confirm → 0x5fd590, HUMAN_MANAGER +0x9a05): reservekampene
  // bruger så menneskets egen reserveudtagelse (sim.ts rsvOwn, 0x6dbb80) – kun klubber med reservehold (0x542740)
  if (look === 'klassisk' && ENGINE_GRID) await step('managermenuen: Control Reserve Team (klassisk)', async () => {
    if (!(await gs(() => !!window.__cm.gs().cmRsv))) return;
    for (const [label, want] of [['Control Reserve Team', true], ['Control Senior Team Only', false]]) {
      await page.click('.cx-mgr');
      const item = page.locator('.cx-drop-pop button', { hasText: label }).first();
      if (!(await item.count())) throw new Error(`menuvalget "${label}" mangler`);
      await item.click();
      await page.waitForSelector('.cx-confirm', { timeout: 3000 });
      await page.locator('.cx-confirm button.primary').click();
      await page.waitForTimeout(200);
      if ((await gs(() => !!window.__cm.gs().manager.ctrlRes)) !== want) throw new Error(`"${label}" satte ikke manager.ctrlRes = ${want}`);
    }
  });
  // MATCH_DAY 0x6b4553: med "Control Reserve Team" er en reservekamp menneskets egen – dagsløkken stopper (pendingFixture, turneringen Reserve), og
  // kampskærmen åbner med reservesiden (0x4542f0 reserve = 1); kampen gøres færdig hurtigt, og kontrollen slås fra igen
  if (look === 'klassisk' && ENGINE_GRID) await step('styret reservekamp stopper dagsløkken (klassisk)', async () => {
    const id = await page.evaluate(async () => {
      const g = window.__cm.gs();
      if (!g.cmRsv || g.pendingFixture) return 0;
      const sim = await import('/cm0102-reborn/src/game/sim.ts');
      const dates = await import('/cm0102-reborn/src/game/dates.ts');
      const opp = Object.values(g.clubs).find((c) => c.league === g.clubs[g.userClub].league && c.id !== g.userClub);
      const date = dates.addDays(g.date, 1);
      if (Object.values(g.fixtures).some((f) => f.date === date && (f.home === g.userClub || f.away === g.userClub))) return 0;
      g.manager.ctrlRes = true;
      g.cmRsv.fx.push({ id: -1999999998, date, home: g.userClub, away: opp.id });
      let r = sim.continueGame();
      for (let i = 0; i < 3 && !r.match; i++) r = sim.continueGame();
      return r.match ?? -1;
    });
    if (!id) return;
    if (id !== -1999999998) throw new Error(`dagsløkken stoppede ikke ved den styrede reservekamp (${id})`);
    await go({ name: 'match', id });
    await page.waitForSelector('.match-screen', { timeout: 5000 });
    if (!(await page.locator('.match-screen').innerText()).includes('Reserve')) throw new Error('kampskærmen viser ikke reservekampen');
    const done = await page.evaluate(async () => {
      const sim = await import('/cm0102-reborn/src/game/sim.ts');
      sim.quickPlayUserMatch();
      const g = window.__cm.gs();
      g.manager.ctrlRes = false;
      return !g.pendingFixture && g.cmRsv.last?.[g.userClub]?.id === -1999999998;
    });
    if (!done) throw new Error('den styrede reservekamp blev ikke efterbehandlet');
    await go({ name: 'club' });
  });
  // CM 01/02's priser (cmAwards.ts / AwardsClassic.tsx): "English Awards" med databasens tidligere vindere og spillets egne vindere
  if (look === 'klassisk' && ENGINE_GRID) await step('Awards: English Awards (original)', async () => {
    await go({ name: 'awards', state: { awScope: 'nation' } });
    await page.waitForSelector('.cx-awards', { timeout: 5000 });
    // titlen står i den klassiske titelbjælke (uden for skærmen)
    if (!/English Awards/i.test(await page.locator('body').innerText())) throw new Error('titlen er ikke "English Awards"');
    if (!(await page.locator('.cx-awards .cx-chist-row', { hasText: 'Teddy Sheringham' }).count())) throw new Error('PFA-prisens tidligere vindere mangler');
    // en vundet månedspris (lagt ind som cmAwards.ts gemmer den) står øverst med måned, spiller og klub
    const id = await gs(() => {
      const g = window.__cm.gs();
      const p = Object.values(g.players).find((x) => x.club === g.userClub);
      const aw = (g.cmAw ??= { mr: { y: 2001, m: 8, r: {} }, cs: {}, mg: {}, mgM: '2001-08', won: [] });
      aw.won.push({ a: 11, y: 2001, m: 8, d: '2001-08-31', w: [{ id: p.id, club: p.club, name: `${p.first} ${p.last}`, v: 8 }] });
      return p.id;
    });
    await go({ name: 'awards', state: { awScope: 'nation', awId: 11 } });
    await page.waitForSelector('.cx-awards .cx-aw-tbl .cx-chist-row', { timeout: 5000 });
    const row = await page.locator('.cx-awards .cx-aw-tbl .cx-chist-row').first().innerText();
    if (!/August 2001/.test(row)) throw new Error(`månedsrækken: ${row}`);
    await page.locator('.cx-awards .cx-aw-tbl .cx-chist-row .cx-link').first().click();
    await page.waitForTimeout(200);
    if (await page.locator('.cx-awards').count()) throw new Error(`spillerlinket (${id}) åbnede ikke spilleren`);
    await go({ name: 'awards', state: { awScope: 'intl' } });
    await page.waitForTimeout(200);
    if (!/International Awards/i.test(await page.locator('body').innerText())) throw new Error('titlen er ikke "International Awards"');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-awards.png` });
    await gs(() => { const g = window.__cm.gs(); g.cmAw.won = g.cmAw.won.filter((w) => !(w.a === 11 && w.d === '2001-08-31' && w.w[0]?.club === g.userClub)); return 0; });
    await checkScreen('awards');
  });
  // CM 01/02: Awards → Team of the Week – View med turneringens seks priser (korte navne), gul titel, liste med nummer/klub og den grønne bane
  // med de elleve som cirkler i klubfarver (efternavn under), reserverne nedtonede
  if (look === 'klassisk' && ENGINE_GRID) await step('Awards: Team of the Week (liste + bane)', async () => {
    await gs(() => {
      const g = window.__cm.gs();
      const ps = Object.values(g.players).filter((x) => x.club === g.userClub).slice(0, 14);
      const masks = [1, 0x804, 0x84, 0x204, 0x204, 0x210, 0x810, 0x210, 0x240, 0x240, 0x90, 1, 0x40, 4];
      const aw = (g.cmAw ??= { mr: { y: 2001, m: 8, r: {} }, cs: {}, mg: {}, mgM: '2001-08', won: [] });
      aw.won.push({ a: 19, y: 2001, d: '2002-05-12', w: [], team: ps.map((p, i) => [p.id, p.club, masks[i]]) });
      return 0;
    });
    await go({ name: 'awards', state: { awId: 19 } });
    await page.waitForSelector('.cx-aw-pitch', { timeout: 5000 }).catch(async (e) => { console.log('DEBUG', (await page.locator('body').innerText()).slice(0, 600)); throw e; });
    if (!/English Premier Division Team of the Week/.test(await page.locator('.cx-aw-band').innerText())) throw new Error('den gule titel er ikke prisens fulde navn');
    if ((await page.locator('.cx-aw-pitch .cx-aw-dot').count()) !== 11) throw new Error('banen skal have 11 spillere');
    if ((await page.locator('.cx-aw-row').count()) !== 14 || (await page.locator('.cx-aw-row.sub').count()) !== 3) throw new Error('listen skal have 11 + 3 reserver');
    if (!(await page.locator('.cx-aw-pitch .cx-aw-pn').first().innerText()).trim()) throw new Error('efternavnet under cirklen mangler');
    await page.locator('.cx-awards .cx-drop-btn', { hasText: 'View' }).first().click();
    const views = (await page.locator('.cx-drop-pop [role=menuitemcheckbox]').allTextContents()).map((x) => x.replace('✓', '').trim());
    if (views.join('|') !== 'Team of the Week|Manager of the Month|Player of the Month|Young Player of the Month|Manager of the Year|Players Team of the Year') throw new Error(`View-menuen: ${views.join('|')}`);
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-awards-team-of-the-week.png` });
    await page.keyboard.press('Escape');
    await gs(() => { const g = window.__cm.gs(); g.cmAw.won = g.cmAw.won.filter((w) => !(w.a === 19 && w.d === '2002-05-12')); return 0; });
  });
  // CM 01/02: liga → Player Stats – View med de 17 arter (Average Rating valgt), Filter, Print, liste med lilla værdikasser
  if (look === 'klassisk') await step('Liga: Player Stats (View/Filter/Print)', async () => {
    const lg = await gs(() => { const g = window.__cm.gs(); return g.clubs[g.userClub].league; });
    await go({ name: 'competitions', id: lg, tab: 'scorers', state: { tab: 'scorers' } });
    await page.waitForSelector('.cx-ps', { timeout: 5000 }).catch(async (e) => { console.log('DEBUG', (await page.locator('body').innerText()).slice(0, 600)); throw e; });
    if (!(await page.locator('.cx-print').count())) throw new Error('Print mangler på Player Stats');
    if (!(await page.locator('.cx-ps-filter').count())) throw new Error('Filter mangler på Player Stats');
    await page.locator('.cx-tools .cx-drop-btn', { hasText: 'View' }).first().click();
    const views = (await page.locator('.cx-drop-pop [role=menuitemcheckbox]').allTextContents()).map((x) => x.replace('✓', '').trim());
    const want = 'Appearances|Goals|Conceded|Penalties|Assists|Team Goals|Team Conceded|Games Won|Games Lost|Yellow Cards|Red Cards|Man of Match|Pass Completion|Tackles / Game|Dribbles / Game|Shots On Target|Average Rating';
    if (views.join('|') !== want) throw new Error(`View-menuen: ${views.join('|')}`);
    await page.locator('.cx-drop-pop [role=menuitemcheckbox]', { hasText: 'Goals' }).first().click();
    if (!/^Goals$/.test((await page.locator('.cx-ps-head').innerText()).trim())) throw new Error('overskriften følger ikke View-valget');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-liga-player-stats.png` });
    await checkScreen('competitions');
  });
  // CM 01/02: også computerklubbernes kampe kan ses som kampskærmen efter slutfløjt (kompakt rapport, g.miniReports)
  if (look === 'klassisk') await step('computerkamp som kampskærm (Player Ratings)', async () => {
    const id = await gs(() => { const g = window.__cm.gs(); return Object.keys(g.miniReports ?? {}).map(Number).find((i) => g.fixtures[i]?.result && g.fixtures[i].comp !== 'FRIENDLY'); });
    if (id === undefined) throw new Error('ingen kompakt rapport for en computerkamp');
    await go({ name: 'report', id });
    await page.getByRole('button', { name: 'Match Stats', exact: true }).first().click({ timeout: 5000 });
    if ((await page.locator('.cx-ms .cx-ms-row').count()) < 8) throw new Error('Match Stats er tom');
    await page.getByRole('button', { name: 'Action Zones', exact: true }).first().click({ timeout: 5000 });
    await page.waitForSelector('.cx-az', { timeout: 5000 });
    await page.getByRole('button', { name: 'Player Ratings', exact: true }).first().click({ timeout: 5000 });
    await page.waitForSelector('.cx-rt tr', { timeout: 5000 });
    const rows = await page.locator('.cx-rt tr').count();
    if (rows < 22) throw new Error(`Player Ratings har kun ${rows} rækker`);
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-computerkamp-karakterer.png` });
    await page.locator('.cx-subrow button').first().click({ timeout: 5000 });   // "<hjemmehold> Stats"
    if ((await page.locator('.cx-ts-tbl tbody tr').count()) < 11) throw new Error('Team Stats har under 11 rækker');
  });

  // CM 01/02: ulæste nyheder – Continue Game åbner den næste (ældste først) i stedet for at gå videre, og ingen springes over (ejerens fejl 13/11)
  if (look === 'klassisk') await step('Continue Game åbner de ulæste nyheder én ad gangen', async () => {
    // trøjenumre/European Squad venter ikke under testen (de stopper Continue Game før nyhederne)
    const due = await gs(() => { const c = window.__cm.gs().clubs[window.__cm.gs().userClub]; const d = [c.sqnDue, c.euroDue]; c.sqnDue = undefined; c.euroDue = undefined; return d; });
    // … og heller ikke nyheder, der kræver svar (0x782b70 = 2: bud på egen spiller, jobtilbud) – de vælges ellers før de nye ulæste
    await gs(() => { const g = window.__cm.gs(); for (const o of g.offers) if (o.status === 'pending' && o.seller === g.userClub) o.status = 'rejected'; g.jobOffers.length = 0; for (const n of g.news) if ((n.key === 'cm.rum' || n.key === 'cm.req') && !n.params.ans) n.params = { ...n.params, ans: 3 }; });
    const ids = await gs(() => {
      const g = window.__cm.gs();
      for (const n of g.news) n.read = true;
      const out = [];
      for (let i = 0; i < 3; i++) { const id = g.nextId.news++; out.push(id); g.news.unshift({ id, date: g.date, read: false, cat: 'board', key: 'board.cm', params: { club: 'E2E', title: `E2E news ${i}`, body: 'e2e' } }); }
      window.__cm.notify();
      return out;
    });
    const d0 = await gs(() => window.__cm.gs().date);
    await go({ name: 'competitions' });
    for (const [k, id] of ids.entries()) {
      // (ønskelisterne: en kørsel kan tage et minut i dagens Web Worker – vent, til bjælken er væk, før næste klik)
      await page.waitForSelector('.cx-running', { state: 'detached', timeout: T(300000) }).catch(() => {}); await page.locator('.cx-side .cx-continue').first().click({ timeout: 10000 });
      await page.waitForSelector(`.cx-nrow.on[data-id="${id}"]`, { timeout: 5000 });
      await page.waitForTimeout(150);
      const unread = await gs((x) => x.filter((i) => !window.__cm.gs().news.find((n) => n.id === i)?.read), ids);
      if (unread.join() !== ids.slice(k + 1).join()) throw new Error(`efter tryk ${k + 1}: ulæste ${unread.join()} (ventede ${ids.slice(k + 1).join()})`);
      if (k === 0) await go({ name: 'squad' });
    }
    if ((await gs(() => window.__cm.gs().date)) !== d0) throw new Error('Continue Game gik videre, mens der var ulæste nyheder');
    await gs((d) => { const c = window.__cm.gs().clubs[window.__cm.gs().userClub]; c.sqnDue = d[0] ?? undefined; c.euroDue = d[1] ?? undefined; }, due);
  });

  // (25/11) Continue Game: fremdriftsbjælken bevæger sig undervejs (ikke fast på 2 %) og fortæller, hvad der sker (fase, dag X af Y)
  if (look === 'klassisk') await step('Continue Game viser fremdrift > 2 % og hvad der sker', async () => {
    await gs(() => { const g = window.__cm.gs(); for (const n of g.news) n.read = true; for (const o of g.offers) if (o.status === 'pending' && o.seller === g.userClub) o.status = 'rejected'; g.jobOffers.length = 0; const c = g.clubs[g.userClub]; c.sqnDue = undefined; c.euroDue = undefined; window.__cm.notify(); });
    await go({ name: 'competitions' });
    await page.waitForSelector('.cx-running', { state: 'detached', timeout: T(300000) }).catch(() => {});
    await page.locator('.cx-side .cx-continue').first().click({ timeout: 10000 });
    let maxPct = 0, seen = 0, shot = false;
    const steps = new Set();
    const t1 = Date.now();
    while (Date.now() - t1 < 300000) {
      const r = await page.evaluate(() => {
        const b = document.querySelector('.cx-running [data-testid="run-bar"]');
        return b ? { pct: Number(b.getAttribute('aria-valuenow')), step: document.querySelector('.cx-running [data-testid="run-step"]')?.textContent ?? '' } : null;
      });
      if (!r) { if (seen) break; await page.waitForTimeout(20); continue; }
      seen++; maxPct = Math.max(maxPct, r.pct); if (r.step) steps.add(r.step);
      if (process.env.SHOTS && !shot && (r.pct >= 8 && r.pct < 100)) { shot = true; await page.screenshot({ path: `${OUT}/${look}-continue-fremdrift.png` }); }
      await page.waitForTimeout(40);
    }
    console.log(`    Continue: ${seen} målinger, højeste ${maxPct} %, trin: ${[...steps].slice(0, 6).join(' | ')}`);
    if (seen > 3 && maxPct <= 10) throw new Error(`fremdriftsbjælken blev stående på ${maxPct} % (${seen} målinger)`);
  });

  // CM 01/02 (0x782b70 = 2, ejerens billede 19/11 "Valencia transfer bid for Scholes"): et bud på egen spiller skal besvares – Continue Game
  // åbner buddet, er grå på nyheden, og Respond åbner svaret; først når buddet er besvaret, kan spillet gå videre
  if (look === 'klassisk') await step('Continue Game er grå, til et bud er besvaret', async () => {
    // (11/12) andre nyheder, der kræver svar (fx computerens venskabskampforslag 6/9, tilfældigt UI-frø – CI v0.48.108 13/7), åbner Continue Game
    // først (den ældste, som originalen 0x788010) – de fjernes, så trinnet kun ser sit eget bud
    const id = await gs(async () => {
      const g = window.__cm.gs();
      const nr = await import('/cm0102-reborn/src/ui/screens/newsRespond.ts').catch(() => null);
      g.news = g.news.filter((n) => nr ? !nr.newsMustRespond(g, n) : !(n.key === 'cmfr.proposal' || n.key === 'news.jobOffer' || /^(sqn\.|eur\.)/.test(n.key)));
      for (const n of g.news) n.read = true;
      // (28/11) markedets egne ubesvarede bud på menneskets spillere (computerens købere – flere på 2026/27 med databasens løn) ville Continue Game
      // åbne først: de afvises, så trinnet kun ser sit eget bud
      for (const x of g.offers) if (x.seller === g.userClub && x.buyer !== g.userClub && ['pending', 'countered', 'negotiating'].includes(x.status)) x.status = 'rejected';
      const p = Object.values(g.players).find((x) => x.club === g.userClub);
      const buyer = Number(Object.keys(g.clubs).find((c) => Number(c) !== g.userClub && g.clubs[c].nation === g.clubs[g.userClub].nation));
      const o = { id: g.nextId.offer++, player: p.id, buyer, seller: g.userClub, fee: 1000000, loan: false, status: 'pending', created: g.date, respondBy: g.date };
      g.offers.push(o);
      const nid = g.nextId.news++;
      g.news.unshift({ id: nid, date: g.date, read: true, cat: 'transfer', key: 'transfer.incomingBid', params: { club: g.clubs[buyer].name, player: p.last ?? '', fee: o.fee }, link: { kind: 'offer', id: o.id } });
      window.__cm.notify();
      return { nid, oid: o.id };
    });
    const d0 = await gs(() => window.__cm.gs().date);
    await go({ name: 'competitions' });
    await page.waitForSelector('.cx-running', { state: 'detached', timeout: T(300000) }).catch(() => {});
    // (1/12) Shell.onContinue læser den sidst tegnede tilstand: under belastning (tests samtidig, som i udgivelseskøen) kan klikket komme før
    // React har tegnet den indsatte nyhed – så kørte Continue dage frem i stedet for at åbne buddet. Vent på tegningen, og vis loggen ved fejl.
    await page.waitForTimeout(1500);
    await page.locator('.cx-side .cx-continue').first().click({ timeout: 10000 });
    await page.waitForSelector(`.cx-nrow.on[data-id="${id.nid}"]`, { timeout: T(20000) }).catch(async (e) => { throw new Error(e.message.split('\n')[0] + ' log=[' + (await page.evaluate(() => (window.__cmContinueLog ?? []).join(' ; ')).catch(() => '?')) + ']'); });
    if (!(await page.locator('.cx-side .cx-continue').isDisabled())) throw new Error('Continue Game er ikke grå på et ubesvaret bud');
    if (!(await page.locator('.cx-nbar .cx-respond').isVisible())) throw new Error('Respond mangler på buddet');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-bud-respond.png` });
    await page.locator('.cx-nbar .cx-respond').first().click();
    await page.waitForTimeout(300);
    if ((await page.locator('body').innerText()).trim().length < 100) throw new Error('Respond åbnede ikke svaret på buddet');
    await gs((oid) => { const g = window.__cm.gs(); const o = g.offers.find((x) => x.id === oid); if (o) o.status = 'rejected'; window.__cm.notify(); }, id.oid);
    await go({ name: 'inbox' });
    await page.waitForTimeout(300);
    if (await page.locator('.cx-side .cx-continue').isDisabled()) throw new Error('Continue Game er stadig grå efter svaret');
    if ((await gs(() => window.__cm.gs().date)) !== d0) throw new Error('Continue Game gik videre med et ubesvaret bud');
  });

  // klassisk: indlæsningsbjælken (grå bjælke med datoen + blå fremdrift) vises med det samme, når Continue Game simulerer, og står til
  // simuleringen er færdig (ejeren 13/11: 3 s uden bjælke). Nyhederne dæmpes under målingen, så kørslen går til næste kamp.
  if (look === 'klassisk') await step('Continue Game viser indlæsningsbjælken med det samme', async () => {
    const saved = await gs(() => {
      const g = window.__cm.gs(); const c = g.clubs[g.userClub];
      const s = { m: g.options.mutedNews ?? null, d: [c.sqnDue ?? null, c.euroDue ?? null], pf: g.pendingFixture, done: g.dayDone, date: g.date };
      for (const n of g.news) n.read = true;
      g.options.mutedNews = ['match', 'transfer', 'contract', 'injury', 'board', 'scout', 'award', 'youth', 'job', 'general', 'finance'];
      c.sqnDue = undefined; c.euroDue = undefined; window.__cm.notify();
      return s;
    });
    if (saved.pf || !saved.done) { console.log(`    (springes over: kampdag ${saved.pf ?? ''} / dagen ikke spillet)`); }
    else {
      await go({ name: 'competitions' });
      // målt i siden (MutationObserver – også når simuleringen holder hovedtråden): hvornår bjælken kom i DOM'en og forsvandt, og hvornår
      // den første ramme med den blev tegnet (rAF); kørslen er færdig, når bjælken er væk
      await gs(() => {
        const m = { t0: performance.now(), on: -1, off: -1, paint: -1 };
        window.__bar = m;
        const ob = new MutationObserver(() => {
          const el = document.querySelector('.cx-running');
          if (el && m.on < 0) { m.on = performance.now() - m.t0; m.w = el.querySelector('.cx-run-bar')?.getBoundingClientRect().width ?? 0; requestAnimationFrame(() => { if (m.paint < 0) m.paint = performance.now() - m.t0; }); }
          if (!el && m.on >= 0 && m.off < 0) { m.off = performance.now() - m.t0; ob.disconnect(); }
        });
        ob.observe(document.body, { childList: true, subtree: true });
      });
      // (ønskelisterne: en kørsel kan tage et minut i dagens Web Worker – vent, til bjælken er væk, før næste klik)
      await page.waitForSelector('.cx-running', { state: 'detached', timeout: T(300000) }).catch(() => {}); await page.locator('.cx-side .cx-continue').first().click({ timeout: 10000 });
      await page.waitForFunction(() => window.__bar.off >= 0 || performance.now() - window.__bar.t0 > 120000, null, { timeout: T(130000), polling: 50 });
      const m = await gs(() => window.__bar);
      const days = await gs((d0) => Math.round((Date.parse(window.__cm.gs().date) - Date.parse(d0)) / 86400000), saved.date);
      console.log(`    bjælken: i DOM'en efter ${Math.round(m.on)} ms, tegnet efter ${Math.round(m.paint)} ms, væk efter ${Math.round(m.off)} ms (${days} dage simuleret)`);
      if (m.on < 0) throw new Error('indlæsningsbjælken blev ikke vist');
      if (m.on > 300) throw new Error(`indlæsningsbjælken kom først efter ${Math.round(m.on)} ms`);
      if (m.paint < 0 || m.paint > m.off) throw new Error('bjælken blev ikke tegnet før simuleringen');
      if (!(m.w >= 300)) throw new Error(`fremdriftsbjælken er kun ${Math.round(m.w ?? 0)} px bred (en tynd streg – skal fylde bundbjælken)`);
      // bjælken står hele kørslen: fra senest 300 ms efter klikket til simuleringen er færdig (fjernes først af run() efter runUntil)
      if (await page.locator('.cx-running').isVisible().catch(() => false)) throw new Error('bjælken står stadig');
    }
    await gs((s) => { const g = window.__cm.gs(); const c = g.clubs[g.userClub]; g.options.mutedNews = s.m ?? undefined; c.sqnDue = s.d[0] ?? undefined; c.euroDue = s.d[1] ?? undefined; window.__cm.notify(); }, saved);
  });

  // CM 01/02: Continue Game går gennem kampdagene (Evening Fixtures → resultater) frem til næste egne kamp uden at sætte sig fast
  if (look === 'klassisk') await step('Continue Game til næste kamp', async () => {
    let watched = 0;
    for (let i = 0; i < 200; i++) {
      // først når forrige Continue Game er færdig (Web Worker): ellers ser svarhjælperen gårsdagens tilstand (fx før Squad Numbers 4/8),
      // og klikket rammer bagefter en grå Continue Game (den sporadiske fejl 20/11)
      await page.waitForSelector('.cx-running', { state: 'detached', timeout: T(300000) }).catch(() => {});
      const st = await gs(() => { const g = window.__cm.gs(); return { pf: g.pendingFixture, done: g.dayDone, date: g.date }; });
      if (st.pf) break;
      const yes = page.locator('.cx-confirm button.primary');
      if (await yes.isVisible().catch(() => false)) { await yes.click().catch(() => {}); await page.waitForTimeout(200); continue; }
      if (await answerSquadNumbers()) continue;
      if (await page.locator('.cx-md-panel').isVisible().catch(() => false) && !st.done) { watched++; if (process.env.SHOTS && watched === 1) await page.screenshot({ path: `${OUT}/klassisk-kampdag-uden-egen.png` }); }
      // (ønskelisterne: en kørsel kan tage et minut i dagens Web Worker – vent, til bjælken er væk, før næste klik)
      await page.waitForSelector('.cx-running', { state: 'detached', timeout: T(300000) }).catch(() => {});
      // grå (en nyhed kræver svar, der først kom med den netop færdige kørsel): svar i næste runde
      if (await page.locator('.cx-side .cx-continue').first().isDisabled().catch(() => false) && await answerSquadNumbers()) continue;
      try { await page.locator('.cx-side .cx-continue').first().click({ timeout: 10000 }); } catch (e) {
        // hvorfor Continue Game ikke kan trykkes: nyheden på skærmen og menneskets åbne bud
        const why = await gs(() => { const g = window.__cm.gs(); return JSON.stringify({ date: g.date, news: g.news.slice(0, 6).map((n) => [n.key, n.read, n.link, n.params?.done ?? n.params?.ans ?? null]), sqnDue: g.clubs[g.userClub]?.sqnDue, euroDue: g.clubs[g.userClub]?.euroDue, jobOffers: g.jobOffers, offers: g.offers.filter((o) => o.buyer === g.userClub || o.seller === g.userClub).map((o) => [o.id, o.status, o.buyer, o.seller, o.player, o.cmTalks?.state]) }); }).catch(() => '?');
        const btn = await page.locator('.cx-side .cx-continue').first().evaluate((b) => b.outerHTML.slice(0, 200)).catch(() => '?');
        const dlg = await page.evaluate(() => [...document.querySelectorAll('[role=dialog], .cx-dlg')].map((d) => d.innerText.replace(/\s+/g, ' ').slice(0, 300)).join(' | ')).catch(() => '?');
        if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-continue-laast.png` });
        throw new Error(`${e.message.split('\n')[0]} – ${btn} – dialog: ${dlg || "ingen"} – ${why}`);
      }
      await page.waitForTimeout(250);
      if (i === 199) throw new Error(`Continue Game nåede ikke næste kamp (dato ${st.date})`);
    }
    await checkScreen('næste kamp');
  });
  if (look === 'klassisk') await step('Next Match → Progress', async () => {
    await go({ name: 'assistant' });
    const b = page.locator('.cx-greybtn', { hasText: 'Progress' });
    await page.waitForSelector('.cx-tabrow', { timeout: 15000 });
    // Progress er grå, når næste kamp ikke har spillede kampe at vise (fx en pokalkamp mod en klub uden kampe endnu)
    if (await b.isDisabled().catch(() => true)) return;
    await b.click({ timeout: 15000 });
    await page.waitForSelector('.cx-prog', { timeout: 5000 });
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-progress.png` });
  });
  await page.screenshot({ path: `${OUT}/${look}-slut.png` });
  // gamle gemte spil (game/cmConvert.ts): en kopi af spillet uden originalens lag gemmes som "gammelt" spil → Restore Saved Game viser
  // "Old version" og "Convert to original (copy)" → bekræftelsen → fremdriften → rapporten → Continue åbner det konverterede spil (en ny kopi)
  if (look === 'klassisk' && ENGINE_GRID) await step('gammelt gemt spil → Convert to original (copy)', async () => {
    // (28/11, trinnet hang >900 s tre gange 26/11 + 27/11 22:11, ikke genskabt i 26 isolerede kørsler med og uden CPU-belastning) Alle faser har nu en
    // egen tidsgrænse og et navn, og hver ventende side-evaluering har tidsgrænse – et hængende trin fejler hurtigt med fasen, den sidste fremdrift,
    // om hovedtråden svarer og konverteringens konsollinjer; konverteringen forsøges én gang til (det gamle gem ligger allerede i IndexedDB).
    const logs = [];
    const onConsole = (m) => { const s = m.text(); if (/ngtrace|Konvert|conversion|worker|handoff|SilenceGuard|timeout/i.test(s)) logs.push(`${((Date.now() - T0) / 1000).toFixed(0)}s ${s.slice(0, 160)}`); };
    page.on('console', onConsole);
    const T0 = Date.now();
    let phase = 'start';
    const within = (p, ms, what) => new Promise((res, rej) => { const id = setTimeout(() => rej(new Error(`${what}: ingen svar i ${Math.round(ms / 1000)} s`)), ms); p.then((v) => { clearTimeout(id); res(v); }, (e) => { clearTimeout(id); rej(e); }); });
    /** siden svarer (hovedtråden fri) og viser: fremdriftsteksten, evt. fejl/rapport */
    const probe = () => within(page.evaluate(() => ({ run: document.querySelector('.cx-running, .cxs-prog, .cx-prog')?.textContent?.slice(0, 90) ?? '', err: document.querySelector('.cxs-err')?.textContent?.slice(0, 200) ?? '', done: !!document.querySelector('[data-convdone]') })), 10000, 'hovedtråden').catch(() => null);
    const diag = async () => { const pr = await probe(); return `fase "${phase}" efter ${Math.round((Date.now() - T0) / 1000)} s; side: ${pr ? JSON.stringify(pr) : 'hovedtråden svarer ikke'}; konsol: ${logs.slice(-6).join(' | ') || '(ingen)'}`; };
    try {
      phase = 'gem det gamle spil';
      await within(page.evaluate(async () => {
        const base = '/cm0102-reborn/src/game/';
        const { storeSave, forgetLast } = await import(/* @vite-ignore */ `${base}save.ts`);
        const { serializeState } = await import(/* @vite-ignore */ `${base}snapshot.ts`);
        const g = JSON.parse(JSON.stringify(window.__cm.gs()));
        g.options.mode = 'extended';
        for (const k of ['cmSaveVer', 'cmBoard', 'cmFin', 'cmPlan']) delete g[k];
        g.id = 'save-e2eold';
        await storeSave({ id: g.id, manager: g.manager.name, club: 'E2E Old Save', date: g.date, saved: new Date().toISOString() }, await serializeState(g));
        forgetLast();
      }), 240000, 'gemmer det gamle spil (storeSave)');
      // det løbende spils autogem (2,5 s) husker det igen som "seneste" – vent det ud, glem det og gå straks til startmenuen
      await page.waitForTimeout(3500);
      for (let attempt = 1; ; attempt++) {
        try {
          phase = `forsøg ${attempt}: startmenu`;
          await within(page.evaluate(() => localStorage.removeItem('cm0102.last')), 15000, 'localStorage');
          await page.goto(URL);
          await page.waitForSelector('.cxs [data-field=restore]', { timeout: T(60000) });
          await page.locator('[data-field=restore]').click();
          const row = page.locator('[data-saves] .cxs-it', { hasText: 'E2E Old Save' });
          await row.locator('.cxs-oldver').waitFor({ timeout: T(60000) });
          if (!(await row.locator('.cxs-oldver[data-ext]').count())) throw new Error('det gamle udvidede spil mangler mærket "Udvidet (gammel)"');
          if (await page.locator('[data-saves] .cxs-it[data-kind=current] .cxs-conv').count()) throw new Error('et nyt spil har konverteringsknappen');
          phase = `forsøg ${attempt}: bekræftelsen`;
          await row.locator('[data-convert=oldOriginal]').click();
          await page.waitForSelector('.cx-confirm, .confirm-box', { timeout: T(120000) });
          if (!/copy/i.test(await page.locator('.cx-confirm, .confirm-box').first().innerText())) throw new Error('bekræftelsen nævner ikke kopien');
          await page.locator('.cx-confirm button.primary, .confirm-box button.primary').first().click();
          // konverteringen (normalt ~1 min): rapporten eller en fejl (.cxs-err); står fremdriften stille i 5 min, eller tager den over 8 min, fejler forsøget med diagnosen
          phase = `forsøg ${attempt}: konvertering`;
          const t1 = Date.now();
          let last = '', lastChange = Date.now();
          for (;;) {
            const pr = await probe();
            if (pr && (pr.done || pr.err)) break;
            const sig = pr ? pr.run : 'frossen';
            if (sig !== last) { last = sig; lastChange = Date.now(); }
            if (Date.now() - lastChange > 300000) throw new Error(`konverteringens fremdrift står stille i 5 min (${await diag()})`);
            if (Date.now() - t1 > 480000) throw new Error(`konverteringen tog over 8 min (${await diag()})`);
            await page.waitForTimeout(5000);
          }
          if (await page.locator('.cxs-err').count()) throw new Error(`konverteringen fejlede: ${(await page.locator('.cxs-err').first().innerText()).slice(0, 300)}`);
          if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-konvertering-rapport.png` });
          const rep = await page.locator('[data-convdone]').innerText();
          if (!/next season/i.test(rep) && !/new season/i.test(rep)) throw new Error(`rapporten nævner ikke kalenderen: ${rep}`);
          phase = `forsøg ${attempt}: åbn det konverterede spil`;
          await page.locator('.cx-foot .cx-next').click();
          await page.waitForFunction(() => { try { return !!window.__cm.gs(); } catch { return false; } }, null, { timeout: T(180000) });
          await page.waitForSelector('.cx-side', { timeout: T(120000) });
          const st = await within(page.evaluate(() => { const g = window.__cm.gs(); return { id: g.id, mode: g.options.mode, ver: g.cmSaveVer, news: g.news.some((n) => n.key === 'conv.done') }; }), 30000, 'læser spillet');
          if (st.id === 'save-e2eold' || st.mode !== 'authentic' || !st.ver || !st.news) throw new Error(`det konverterede spil: ${JSON.stringify(st)}`);
          await checkScreen('konverteret spil');
          break;
        } catch (e) {
          if (attempt >= 2 || /konverteringen fejlede|mærket|konverteringsknappen|kopien|kalenderen|det konverterede spil:|rå oversættelsesnøgle|tom/.test(e.message)) throw new Error(`${e.message} [${await diag()}]`);
          console.log(`    (forsøg ${attempt} mislykkedes: ${e.message.split('\n')[0].slice(0, 300)} – prøver igen)`);
          await page.screenshot({ path: `${OUT}/${look}-konvertering-forsoeg${attempt}.png` }).catch(() => {});
        }
      }
    } finally { page.off('console', onConsole); }
  }, 1500000);
  await ctx.close();
}

/** Database-editoren: opret en database, ret Tsigalko, start et nyt spil med den og se ændringen i spillet */
async function editor() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  // editoren åbnes fra den klassiske startmenu (CM Reborn Options → Editor) og har det klassiske udseende
  await page.addInitScript(() => { localStorage.setItem('cm0102.lang', 'en'); localStorage.setItem('cm-theme', 'retro'); sessionStorage.setItem('cm0102.play', '1'); });
  const t = (k) => page.evaluate((key) => window.__cm.t(key), k);
  const step = async (name, fn) => {
    const before = errors.length;
    try {
      await fn();
      if (errors.length > before) throw new Error(`sidefejl: ${errors.slice(before).join(' | ')}`);
      console.log(`  ✓ editor: ${name}`);
    } catch (e) {
      failures.push(`editor: ${name}: ${e.message.split('\n')[0]}`);
      console.log(`  ✗ editor: ${name}: ${e.message.split('\n')[0]}`);
      await page.screenshot({ path: `${OUT}/editor-fejl.png` }).catch(() => {});
    }
  };
  await step('opret database og ret en spiller', async () => {
    await page.goto(URL);
    await page.waitForFunction(() => !!window.__cm, null, { timeout: T(30000) });
    await page.waitForSelector('.cxs [data-field=editor]', { timeout: T(30000) });
    await page.locator('[data-field=editor]').click();
    await page.waitForSelector('.cxl', { timeout: 10000 });
    await page.getByPlaceholder(await t('ed.newName')).fill('E2E Legends');
    await page.getByRole('button', { name: await t('ed.create'), exact: true }).click();
    // udgaven: Skalidis findes kun i 3.9.68 – i 3.9.60 foreslår editoren udgaven, i 3.9.68 findes han
    const verSel = page.getByLabel(await t('ed.version'));
    await page.getByPlaceholder(await t('ed.searchPlayer')).fill('Skalidis', { timeout: T(60000) });
    await page.getByTestId('ed-otherver').waitFor({ timeout: T(20000) });
    await verSel.selectOption('3.9.68');
    await page.getByRole('row', { name: /Skalidis/ }).first().click({ timeout: T(60000) });
    await page.getByRole('button', { name: await t('ed.save'), exact: true }).first().click();
    await page.getByTestId('ed-banner').waitFor({ timeout: T(5000) });
    await page.getByRole('button', { name: await t('common.close'), exact: true }).first().click();
    await verSel.selectOption('3.9.60');
    await page.getByPlaceholder(await t('ed.searchPlayer')).fill('Tsigalko', { timeout: T(60000) });
    await page.getByRole('row', { name: /Maxim Tsigalko/ }).click();
    await page.getByRole('textbox', { name: await t('ed.first') }).fill('Maksim');
    await page.locator('label', { hasText: await t('ed.pa') }).locator('select').selectOption('-2');
    await page.getByRole('button', { name: await t('ed.save'), exact: true }).first().click();
    await page.getByText(await t('ed.saved'), { exact: true }).waitFor({ timeout: T(30000) });
  });
  await step('nyt spil med databasen', async () => {
    await page.getByRole('button', { name: await t('ed.play'), exact: true }).first().click();
    await page.waitForFunction(() => !!window.__cmPick, null, { timeout: T(60000) });
    await page.getByText('E2E Legends').first().waitFor();
    await page.getByPlaceholder(await t('start.managerPlaceholder')).fill('E2E Editor');
    if (!(await page.evaluate(() => window.__cmPick(window.__cmClubId('Millwall'))))) throw new Error('Millwall findes ikke');
    await page.getByRole('button', { name: await t('start.begin') }).click();
    await page.waitForFunction(() => { try { return !!window.__cm.gs().userClub; } catch { return false; } }, null, { timeout: T(60000) });
    const p = await page.evaluate(() => Object.values(window.__cm.gs().players).find((x) => x.last === 'Tsigalko' && x.pos[0] < 15));
    if (p?.first !== 'Maksim') throw new Error(`navnet slog ikke igennem: ${p?.first}`);
    // PA -2 som i originalen (playerInit.ts): oftest 120-200, 1 ud af 20 op til 49 lavere – men aldrig under CA.
    // Alle spillere kan desuden få et tilfældigt omslag (1/100 → PA 0, 1/750 → −1), der ender på CA (70) – det er ikke en fejl i editoren
    if (!(p.pa >= p.ca && (p.pa >= 71 || p.pa === p.ca))) throw new Error(`PA -2 slog ikke igennem: ${p.pa} (CA ${p.ca})`);
  });
  // fejl 16/11: et tryk på det allerede valgte databasekort nulstillede verdenen uden at hente den igen ("Loading player database…" for evigt)
  await step('Editor → nyt spil: tryk på det valgte databasekort hænger ikke', async () => {
    // Behold editordatabasen, men start i menuen. Første spil kan nå at
    // autogemme helt frem til navigationen, så fjern først genoptagelsespegeren i det nye dokument.
    await page.addInitScript(() => localStorage.removeItem('cm0102.last'));
    await page.goto(URL);
    await page.waitForFunction(() => !!window.__cm, null, { timeout: T(30000) });
    await page.waitForSelector('.cxs [data-field=editor]', { timeout: T(30000) });
    await page.locator('[data-field=editor]').click();
    await page.waitForSelector('.cxl', { timeout: 10000 });
    await page.getByRole('button', { name: await t('ed.play'), exact: true }).first().click();
    await page.waitForFunction(() => !!window.__cmPick, null, { timeout: T(60000) });
    if (await page.locator('.db-opt.on').count() !== 1) throw new Error('intet (eller flere) valgt databasekort');
    await page.locator('.db-opt.on').first().click();
    await page.waitForFunction(() => !!window.__cmPick && !document.body.innerText.includes('Loading player database'), null, { timeout: T(20000) });
    await page.getByPlaceholder(await t('start.managerPlaceholder')).fill('E2E Valgt');
    if (!(await page.evaluate(() => window.__cmPick(window.__cmClubId('Millwall'))))) throw new Error('Millwall findes ikke');
    await page.getByRole('button', { name: await t('start.begin') }).click();
    await page.waitForFunction(() => { try { return !!window.__cm.gs().userClub; } catch { return false; } }, null, { timeout: T(60000) });
  });
  await ctx.close();
}

/** Network Play (multiplayer) fra den klassiske startmenu: skærmen skal have det klassiske CM 01/02-look (.cxl, skin retro, originalens baggrund) */
async function multiplayer() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => { localStorage.setItem('cm0102.lang', 'en'); localStorage.setItem('cm-theme', 'retro'); sessionStorage.setItem('cm0102.play', '1'); });
  const step = async (name, fn) => {
    const before = errors.length;
    try {
      await fn();
      if (errors.length > before) throw new Error(`sidefejl: ${errors.slice(before).join(' | ')}`);
      console.log(`  ✓ multiplayer: ${name}`);
    } catch (e) {
      failures.push(`multiplayer: ${name}: ${e.message.split('\n')[0]}`);
      console.log(`  ✗ multiplayer: ${name}: ${e.message.split('\n')[0]}`);
      await page.screenshot({ path: `${OUT}/multiplayer-fejl.png` }).catch(() => {});
    }
  };
  await step('Network Play har det klassiske look', async () => {
    await page.goto(URL);
    await page.waitForFunction(() => !!window.__cm, null, { timeout: T(30000) });
    await page.waitForSelector('.cxs [data-field=network]', { timeout: T(30000) });
    await page.locator('[data-field=network]').click();
    await page.waitForSelector('.cxl', { timeout: 10000 });
    const look = await page.evaluate(() => {
      const el = document.querySelector('.cxl');
      const cs = getComputedStyle(el);
      return { skin: document.documentElement.dataset.skin, bg: cs.backgroundImage, font: cs.fontFamily, mp: !!el.querySelector('.invite-code, input, .choice, .panel') };
    });
    if (look.skin !== 'retro') throw new Error(`skin er ${look.skin}`);
    if (!/original-bg/.test(look.bg)) throw new Error('mangler originalens baggrund');
    if (!/Tahoma|Verdana/.test(look.font)) throw new Error(`skrift ${look.font}`);
    if (!look.mp) throw new Error('ingen multiplayer-indhold');
    if (await page.locator('.start-aurora:visible, .start-card:visible').count()) throw new Error('moderne startelementer synlige');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-multiplayer.png` });
  });
  await step('Create online game bruger det klassiske nyt-spil-forløb (D1)', async () => {
    await page.locator('.cxl button.primary', { hasText: /Create online game/ }).click();
    await page.waitForSelector('[data-cxs=leagues]', { timeout: T(30000) });
    if (await page.locator('.cxl:visible, .start-card:visible').count()) throw new Error('den gamle nyt-spil-formular vises');
    await page.waitForSelector('[data-nation]', { timeout: T(60000) });
    await page.locator('.cx-next').click();
    await page.waitForSelector('[data-cxs=name]', { timeout: 10000 });
    await page.locator('[data-name=first]').fill('Test');
    await page.locator('[data-name=second]').fill('Manager');
    await page.locator('.cx-next').click();
    await page.waitForSelector('[data-cxs=deadline] [data-deadline]', { timeout: 10000 });
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-multiplayer-frist.png` });
    await page.locator('.cx-back').click(); // deadline → name
    await page.locator('.cx-back').click(); // Cancel → Network Play
    await page.waitForSelector('.cxl', { timeout: 10000 });
  });
  // Join (?room=KODE): samme trin som nyt spil (Enter Name → Select Nationality → Select Team → Please Confirm), optagne klubber = Taken, "Join the game"
  await step('Join via ?room= bruger nyt-spil-trinnene, optagne klubber er Taken (D2)', async () => {
    // et ægte snapshot fra et hurtigt nyt spil i en separat side
    const p2 = await ctx.newPage();
    // (28/11) samme init som siden: sessionStorage (cm0102.play) gælder kun fanen – uden den viste p2 forsiden, og [data-field=quick] kom aldrig
    await p2.addInitScript(() => { localStorage.setItem('cm0102.lang', 'en'); localStorage.setItem('cm-theme', 'retro'); sessionStorage.setItem('cm0102.play', '1'); });
    await p2.goto(URL);
    await p2.waitForFunction(() => !!window.__cm, null, { timeout: T(30000) });
    await p2.waitForSelector('[data-field=quick]', { timeout: T(30000) });
    await p2.locator('[data-field=quick]').click();
    await p2.waitForFunction(() => { try { return !!window.__cm.gs()?.userClub; } catch { return false; } }, null, { timeout: T(180000) });
    const snap = await p2.evaluate(async () => {
      const blob = await window.__cm.serializeState(window.__cm.gs());
      const bytes = new Uint8Array(await blob.arrayBuffer());
      let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
      return { b64: btoa(s), club: window.__cm.gs().userClub };
    });
    await p2.close();
    await page.route('https://snap.test/**', (r) => r.fulfill({ contentType: 'application/gzip', body: Buffer.from(snap.b64, 'base64') }));
    await page.route(/\/api\/mp\?code=ZKH84/, (r) => r.fulfill({ contentType: 'application/json', body: JSON.stringify({ code: 'ZKH84', host: 'h1', status: 'playing', version: 1, snapshot: 'https://snap.test/s.gz', date: '2001-07-14', lastApplied: 0, actionCount: 0, settings: {}, processing: null, lastTurn: '', players: [{ pid: 'h1', name: 'Host M', club: snap.club, ready: false, joined: '' }] }) }));
    await page.goto(`${URL}?room=ZKH84`);
    await page.waitForSelector('[data-cxs=name]', { timeout: T(30000) });
    if (await page.locator('.cxl:visible, .start-card:visible').count()) throw new Error('den gamle join-formular vises');
    await page.locator('[data-name=first]').fill('Test');
    await page.locator('[data-name=second]').fill('Joiner');
    await page.locator('.cx-next').click();
    await page.waitForSelector('[data-cxs=nation] [data-nat]', { timeout: T(60000) });
    await page.locator('[data-nat]').first().click();
    await page.locator('.cx-next').click();
    await page.waitForSelector('[data-cxs=team] [data-club]', { timeout: 10000 });
    if ((await page.locator('.cxs-it.taken').count()) !== 1) throw new Error('værtens klub er ikke markeret Taken (præcis én)');
    if (!/Taken/.test(await page.locator('.cxs-it.taken').innerText())) throw new Error('Taken-mærket mangler');
    await page.locator('.cxs-it.taken').click({ force: true }).catch(() => {});
    if ((await page.locator('[data-cxs=confirm]').count()) !== 0) throw new Error('en optaget klub kunne vælges');
    if (process.env.SHOTS) await page.screenshot({ path: `${OUT}/klassisk-join-hold.png` });
    await page.locator('.cxs-it:not(.taken)').first().click();
    await page.waitForSelector('[data-cxs=confirm]', { timeout: 10000 });
    if (!/Join the game/.test(await page.locator('.cx-next').innerText())) throw new Error('afslutningsknappen hedder ikke Join the game');
    await page.unroute(/\/api\/mp\?code=ZKH84/);
    await page.goto(URL);
  });
  // forsiden: nyheden (gratis + online), nostalgi-designet, ingen Draft/moderne omtalt, ingen vandret rulning på mobil
  for (const [name, vp] of [['desktop', { width: 1280, height: 900 }], ['mobil', { width: 390, height: 844 }]]) {
    await step(`forsiden (${name})`, async () => {
      const c2 = await browser.newContext({ viewport: vp });
      const p2 = await c2.newPage();
      await p2.addInitScript(() => { localStorage.setItem('cm0102.lang', 'en'); });
      await p2.goto(URL);
      await p2.waitForSelector('.lp-newsband', { timeout: T(30000) });
      const info = await p2.evaluate(() => ({ text: document.body.innerText, retro: !!document.querySelector('.lp.lp-retro'), over: document.documentElement.scrollWidth - window.innerWidth, nost: document.querySelectorAll('.lp-nost q').length }));
      if (!info.retro) throw new Error('forsiden mangler det nostalgiske design');
      if (!/free/i.test(info.text) || !/online/i.test(info.text)) throw new Error('forsiden nævner ikke gratis/online');
      if (/\bdraft\b|\bmodern\b/i.test(info.text)) throw new Error('forsiden nævner Draft eller moderne');
      if (info.nost !== 3) throw new Error('nostalgi-linjerne mangler');
      if (info.over > 1) throw new Error(`vandret rulning på forsiden: ${info.over}px`);
      if (process.env.SHOTS) { await p2.evaluate(() => document.querySelectorAll('.lp .reveal').forEach((e) => e.classList.add('in'))); await p2.waitForTimeout(1200); }
      if (process.env.SHOTS) await p2.screenshot({ path: `${OUT}/forside-${name}.png`, fullPage: name === 'mobil' });
      await c2.close();
    });
  }
  // separate indgange: draft-ligaen (/?draft=1) og det moderne udseende (/?modern=1)
  await step('draft via ?draft=1', async () => {
    const c2 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const p2 = await c2.newPage();
    await p2.addInitScript(() => { localStorage.setItem('cm0102.lang', 'en'); });
    await p2.goto(`${URL}?draft=1`);
    await p2.waitForSelector('.lp:not(.lp-retro)', { timeout: T(30000) });
    if (!/draft/i.test(await p2.evaluate(() => document.body.innerText))) throw new Error('draft-siden vises ikke');
    await c2.close();
  });
  await step('moderne via ?modern=1', async () => {
    const c2 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const p2 = await c2.newPage();
    await p2.addInitScript(() => { localStorage.setItem('cm0102.lang', 'en'); localStorage.setItem('cm-theme', 'retro'); });
    await p2.goto(`${URL}?modern=1`);
    await p2.waitForSelector('.cxs [data-field=opts]', { timeout: T(30000) });
    if (await p2.locator('.lp-retro').count()) throw new Error('forsiden vistes');
    if ((await p2.evaluate(() => localStorage.getItem('cm0102.modern'))) !== '1') throw new Error('det moderne blev ikke husket');
    await p2.locator('[data-field=settings]').click();
    await p2.locator('select[data-look]').waitFor({ timeout: 10000 });
    await c2.close();
  });
  await ctx.close();
}

/** Dansk i ægte tilstand (original DB): nyheder, bestyrelsen og skærmene må ikke stå på engelsk (cmBoardText.ts m.fl. blev før bygget på engelsk). Kun E2E_ENGINE=original. */
async function danish() {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    localStorage.setItem('cm0102.lang', 'da'); localStorage.setItem('cm-theme', 'retro'); localStorage.setItem('cm0102.mode', 'authentic'); localStorage.setItem('cm0102.db', 'original');
    localStorage.setItem('cm0102.engine', 'original'); sessionStorage.setItem('cm0102.play', '1');
  });
  const t = (k) => page.evaluate((key) => window.__cm.t(key), k);
  const go = (r) => page.evaluate((route) => window.__cmNav(route), r);
  // typiske engelske ord i en dansk tekst (unicode-afgrænset, så "især" ikke giver "is")
  const EN = /(?<!\p{L})(directors|board announce|appoint|appointed|fixture list|are (very|extremely|pleased|delighted)|performance as manager|your|with you|has|have been|the club)(?!\p{L})/iu;
  const step = async (name, fn) => {
    const before = errors.length;
    try {
      await fn();
      if (errors.length > before) throw new Error(`sidefejl: ${errors.slice(before).join(' | ')}`);
      console.log(`  ✓ dansk: ${name}`);
    } catch (e) {
      failures.push(`dansk: ${name}: ${e.message.split('\n')[0]}`);
      console.log(`  ✗ dansk: ${name}: ${e.message.split('\n')[0]}`);
      await page.screenshot({ path: `${OUT}/dansk-fejl.png` }).catch(() => {});
    }
  };
  await step('nyt spil på dansk', async () => {
    await page.goto(URL);
    await page.waitForFunction(() => !!window.__cm, null, { timeout: T(30000) });
    await page.waitForSelector('.cxs [data-field=new]');
    await page.locator('[data-field=new]').click();
    await page.waitForSelector('.cxs-lrow', { timeout: T(60000) });
    // Danmark er forvalgt på dansk (sprogets land)
    if (!(await page.locator('.cxs-lrow.lg-sel', { hasText: 'Danmark' }).count())) await page.locator('.cxs-lrow', { hasText: 'Danmark' }).locator('[data-sl=selected]').click();
    await page.locator('.cx-foot .cx-next').click();
    if (await page.locator('[data-season]').first().waitFor({ timeout: 3000 }).then(() => true).catch(() => false)) await page.locator('.cx-foot .cx-next').click();
    await page.waitForSelector('[data-name=first]', { timeout: T(20000) });
    await page.fill('[data-name=first]', 'E2E'); await page.fill('[data-name=second]', 'Dansker');
    await page.locator('.cx-foot .cx-next').click();
    await page.waitForSelector('[data-nat]');
    await page.locator('.cx-foot .cx-next').click();
    await page.waitForSelector('[data-club]', { timeout: T(120000) });
    await page.locator('[data-club="Vejle"]').click();
    await page.waitForSelector('[data-take]');
    await page.locator('[data-take]').click();
    await page.waitForSelector('[data-confirm]');
    await page.locator('.cx-foot .cx-next').click();
    await page.waitForFunction(() => { try { return window.__cm.gs().manager.name === 'E2E Dansker' && !!window.__cm.gs().userClub; } catch { return false; } }, null, { timeout: T(120000) });
  });
  await step('nyhederne ved spilstart (overskrift og brødtekst)', async () => {
    await go({ name: 'inbox' });
    await page.waitForSelector('.cx-inbox .cx-nrow', { timeout: 15000 });
    const rows = page.locator('.cx-inbox .cx-nrow');
    const n = await rows.count();
    if (n < 3) throw new Error(`kun ${n} nyheder`);
    for (let i = 0; i < n; i++) {
      await rows.nth(i).click();
      await page.waitForTimeout(150);
      const txt = await page.locator('.cx-inbox').innerText();
      if (EN.test(txt)) throw new Error(`engelsk i nyhed ${i}: ${txt.match(EN)[0]}`);
    }
    const all = await page.locator('.cx-inbox').innerText();
    if (!/ansætter|ansat/i.test(all)) throw new Error('ansættelsen står ikke på dansk');
  });
  await step('Board-skærmen på dansk', async () => {
    await go({ name: 'board' });
    await page.waitForTimeout(500);
    const txt = await page.locator('.cx-main, main, .main').first().innerText();
    if (EN.test(txt)) throw new Error(`engelsk på Board: ${txt.match(EN)[0]}`);
    if (!/Bestyrelsen i /.test(txt)) throw new Error('bestyrelsens tillidstekst mangler på dansk');
  });
  await ctx.close();
}

// Liggende telefon (OnePlus 13, 915×412, Android-Chrome): startmenuen skal kunne bruges – alle felter kan nås ved rulning, bundknapperne ligger
// inden for skærmen, titelbjælken er lav, og siden bliver ikke bredere end skærmen (spillerfejlmelding 24/11: "kan ikke bruges i liggende")
async function landscapePhone() {
  const ctx = await browser.newContext({ viewport: { width: 915, height: 412 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 15; CPH2655) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36' });
  const page = await ctx.newPage();
  await page.addInitScript(() => { localStorage.setItem('cm0102.lang', 'en'); localStorage.setItem('cm-theme', 'retro'); sessionStorage.setItem('cm0102.play', '1'); });
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  try {
    await page.goto(URL);
    await page.waitForSelector('.cxs [data-field=new]');
    await page.waitForTimeout(400);
    const m = await page.evaluate(() => {
      const r = (q) => document.querySelector(q)?.getBoundingClientRect();
      const foot = r('.cx-foot .cx-backnext'), title = r('.cxs-main .cx-title, .cxs-main .cx-head');
      return { footBottom: foot?.bottom, titleH: title?.height, sw: document.documentElement.scrollWidth, iw: innerWidth, ih: innerHeight };
    });
    if (!(m.footBottom <= m.ih + 1)) throw new Error(`Back/Next ligger uden for skærmen (bund ${m.footBottom} > ${m.ih})`);
    if (m.titleH > 60) throw new Error(`titelbjælken er ${m.titleH} px høj i liggende format`);
    if (m.sw > m.iw + 1) throw new Error(`siden er bredere end skærmen (${m.sw} > ${m.iw})`);
    // alle startmenuens felter kan nås ved rulning og ligger over bundknapperne
    for (const f of ['new', 'quick', 'restore', 'delete', 'network', 'settings', 'opts', 'extras']) {
      const loc = page.locator(`[data-field="${f}"]`);
      await loc.scrollIntoViewIfNeeded();
      const b = await loc.boundingBox(); const foot = await page.locator('.cx-foot .cx-backnext').boundingBox();
      if (!b || b.y + b.height > foot.y + 2) throw new Error(`startmenuens felt "${f}" ligger bag bundknapperne i liggende format`);
    }
    await page.locator('[data-field=new]').click();
    await page.waitForSelector('.cxs-lrow', { timeout: T(60000) });
    const lh = await page.locator('.cxs-list').first().evaluate((el) => el.getBoundingClientRect().height);
    if (lh < 120) throw new Error(`Select League(s): listen er kun ${Math.round(lh)} px høj i liggende format`);
    if (errors.length) throw new Error(`sidefejl: ${errors.join(' | ')}`);
    console.log('  ✓ liggende telefon (915×412): startmenu og Select League(s) kan bruges');
  } catch (e) {
    failures.push(`liggende telefon: ${e.message.split('\n')[0]}`);
    console.log(`  ✗ liggende telefon: ${e.message.split('\n')[0]}`);
    await page.screenshot({ path: `${OUT}/liggende-telefon-fejl.png` }).catch(() => {});
  }
  await ctx.close();
}

// Brug en separat browserprofil: intet personligt gem må blive åbnet eller erstattet af et sæsonlink.
async function seasonLinks() {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  try {
    await page.goto(URL);
    await page.locator('.lp-kickoff select').selectOption('Arsenal');
    await page.locator('.lp-hero-ctas button', { hasText: '2026/27' }).click();
    await page.locator('[data-name=first]').waitFor({ timeout: T(60000) });
    if (!(await page.locator('.cxs-form').innerText()).includes('Arsenal')) throw new Error('Klubvalget blev glemt');
    await page.evaluate(() => localStorage.setItem('cm0102.last', JSON.stringify({kind:'local',id:'synthetic-last'})));
    await page.goto(`${URL}?play=original`);
    await page.locator('[data-cxs=leagues] [data-nation]').first().waitFor({ timeout: T(60000) });
    if (await page.evaluate(() => JSON.parse(localStorage.getItem('cm0102.last'))?.id !== 'synthetic-last' || location.search.includes('play='))) throw new Error('Sæsonlink eller tidligere gem blev ikke håndteret korrekt');
    console.log('  ✓ sæsonlinks: klubvalg og bevaret gem');
  } catch (e) {
    failures.push(`sæsonlinks: ${e.message.split('\n')[0]}`);
    await page.screenshot({path:`${OUT}/season-links.png`}).catch(() => {});
  } finally { await ctx.close(); }
}
for (const look of ['klassisk', 'moderne']) if (only === look || (!only && (look === 'klassisk' || process.env.E2E_MODERN))) await run(look);
if (!only || only === 'season-links') await seasonLinks();
if (!only || only === 'landscape') await landscapePhone();
if (!only || only === 'editor') await editor();
if (!only || only === 'multiplayer') await multiplayer();
if (ENGINE_GRID && (!only || only === 'danish')) await danish();
await browser.close();
stop();
if (failures.length) {
  console.log(`\n${failures.length} fejl:\n${failures.map((f) => `  - ${f}`).join('\n')}`);
  process.exit(1);
}
console.log('\nAlle ende-til-ende-tests bestået');
process.exit(0);
