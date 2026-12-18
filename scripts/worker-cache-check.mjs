// Lokal browserprøve: udgivelse mellem to trin af Nyt spil. Ingen adgang til spil eller live-data.
// node scripts/measure.mjs --light -- node scripts/worker-cache-check.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { chromium } from 'playwright';

const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
const rule = config.headers.find(h => h.source.startsWith('/assets/'));
const matches = new RegExp(`^${rule.source}$`);
const policy = rule.headers.find(h => h.key === 'Cache-Control').value;
const worker = '/assets/newGameWorker-Ax_2-pQ9.js';
const state = '/assets/state-Cf34aE72.js';
for (const path of [worker, state, '/assets/AppPage-Ny0vjCJQ.css']) assert.match(path, matches);
for (const path of ['/', '/index.html', '/build.json', '/sw.js', '/data/world.json', '/assets/index.js']) assert.doesNotMatch(path, matches);

const browser = await chromium.launch();
async function check(header, precache) {
  let published = false;
  const missed = [];
  const server = createServer((req, res) => {
    const path = req.url;
    if (path === '/') { res.writeHead(200, { 'Content-Type': 'text/html' }); return res.end('<!doctype html>'); }
    if (path === '/sw.js') {
      res.writeHead(200, { 'Content-Type': 'text/javascript' });
      return res.end(`
        self.oninstall = ev => ev.waitUntil(caches.open('old').then(c => c.addAll(${JSON.stringify([worker, state])})));
        self.onactivate = ev => ev.waitUntil(clients.claim());
        self.onfetch = ev => ev.respondWith(caches.match(ev.request).then(hit => hit || fetch(ev.request)));
      `);
    }
    if (path === worker || path === state) {
      if (!published) {
        res.writeHead(200, { 'Content-Type': 'text/javascript', 'Cache-Control': header });
        return res.end(path === worker ? `import {v} from '${state}'; postMessage(v)` : 'export const v = 1');
      }
      missed.push(path);
    }
    res.writeHead(404); res.end();
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const page = await browser.newPage();
  try {
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    if (precache) {
      await page.evaluate(async () => { await navigator.serviceWorker.register('/sw.js'); await navigator.serviceWorker.ready; });
      await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    }
    const launch = () => page.evaluate(path => new Promise((resolve, reject) => {
      const w = new Worker(path, { type: 'module' });
      const timer = setTimeout(() => { w.terminate(); reject(Error('Intet svar fra arbejder')); }, 5000);
      const done = result => { clearTimeout(timer); w.terminate(); resolve(result); };
      w.onmessage = e => done(e.data);
      w.onerror = () => done('error');
    }), worker);
    assert.equal(await launch(), 1);
    published = true;
    if (precache) assert.ok(await page.evaluate(() => caches.delete('old')));
    const second = await launch();
    console.log({ header, precache, second, missed });
    if (header === policy) { assert.equal(second, 1); assert.deepEqual(missed, []); }
    else { assert.equal(second, 'error'); assert.ok(missed.length); }
  } finally { await page.close(); server.close(); }
}
try {
  for (const precache of [false, true]) {
    await check('public, max-age=0, must-revalidate', precache);
    await check(policy, precache);
  }
} finally { await browser.close(); }
