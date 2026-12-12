// Skrivebordsbilleder (1300×812) af ~10 hovedskærme med fast frø – til før/efter-sammenligning af classicMobile.css (skal være pixel-ens).
// Kør: node scripts/desktop-shots.mjs <mappe>
import { mkdirSync } from 'node:fs';
import { boot } from './lib/mobileBoot.mjs';

const OUT = process.argv[2];
if (!OUT) throw new Error('angiv en mappe');
mkdirSync(OUT, { recursive: true });
const { page, go, wait, star, other, mid, close } = await boot({ dsf: 1, size: { width: 1300, height: 812 } });
const screens = [{ name: 'inbox' }, { name: 'squad' }, { name: 'player', id: star }, { name: 'tactics' }, { name: 'competitions' }, { name: 'fixtures' }, { name: 'finance' }, { name: 'transfers' }, { name: 'club', id: other }, { name: 'match', id: mid }];
for (const [i, r] of screens.entries()) {
  try { await go(r); await wait(1200); await page.evaluate(() => { for (const el of document.querySelectorAll('[data-testid=persist-hint], .acc-toast')) el.remove(); }); await page.screenshot({ path: `${OUT}/${String(i).padStart(2, '0')}-${r.name}.png` }); } catch (e) { console.log('FEJL', r.name, e.message.split('\n')[0]); }
}
// menuer og en rullemenu
try { await go({ name: 'squad' }); await wait(600); await page.locator('.cx-tools .cx-drop-btn').first().click(); await wait(400); await page.screenshot({ path: `${OUT}/10-squad-drop.png` }); } catch (e) { console.log('FEJL drop', e.message.split('\n')[0]); }
await close();
