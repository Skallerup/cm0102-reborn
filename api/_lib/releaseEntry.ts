// Ændringslog + version + udgivelseslog for ét punkt – samme regler som scripts/ship.sh trin 2 (ny patch-version pr. udgivelse,
// "⚠ Kræver et nyt spil"-præfiks, én linje øverst i docs/RELEASE_LOG.md). Bruges af "Set live" i admin → Development
// (api/_lib/udvikling.ts), der skriver filerne på grenen via GitHub, lige før den squash-merges. Ren funktion (tests/releaseEntry.test.ts).

export interface ReleaseItem { da: string; en: string; log?: string; newGame?: boolean }
export interface ReleaseFiles { changelog: string; packageJson: string; packageLock: string; releaseLog: string }

const TOP = /export const CHANGELOG: ChangelogEntry\[\] = \[\n  \{\n    version: '([\d.]+)',\n    date: '([\d-]+)',[\s\S]*?items: \[\n/;

/** Dagens dato i København (YYYY-MM-DD) – som ship.sh */
export const todayCph = (d = new Date()) => d.toLocaleDateString('sv-SE', { timeZone: 'Europe/Copenhagen' });

export function applyRelease(f: ReleaseFiles, item: ReleaseItem, today = todayCph()): ReleaseFiles & { version: string } {
  const m = f.changelog.match(TOP);
  if (!m) throw new Error('ændringsloggens top ikke fundet');
  const [a, b, c] = m[1].split('.').map(Number);
  const version = `${a}.${b}.${(c || 0) + 1}`;
  const flat = (s: string) => s.replace(/[\t\n]/g, ' ').trim();
  let da = flat(item.da), en = flat(item.en);
  if (!da || !en) throw new Error('ændringslogslinjen mangler (da og en)');
  if (item.newGame) { da = `⚠ Kræver et nyt spil: ${da}`; en = `⚠ Requires a new game: ${en}`; }
  const j = JSON.stringify;
  const entry = `  {\n    version: '${version}',\n    date: '${today}',\n    title: { da: 'Mere af det originale CM 01/02', en: 'More of the original CM 01/02' },\n    items: [\n      { da: ${j(da)}, en: ${j(en)} },\n    ],\n  },\n`;
  const head = 'export const CHANGELOG: ChangelogEntry[] = [\n';
  const changelog = f.changelog.replace(head, head + entry);
  const bump = (t: string) => { const old = JSON.parse(t).version as string; return t.split(`"version": "${old}"`).join(`"version": "${version}"`); };
  const i = f.releaseLog.indexOf('\n- ');
  if (i < 0) throw new Error('udgivelsesloggen har ingen punkter');
  const line = `\n- ${today} – Skudt live (v${version}): ${flat(item.log || '') || flat(item.da)}`;
  return { version, changelog, packageJson: bump(f.packageJson), packageLock: bump(f.packageLock), releaseLog: f.releaseLog.slice(0, i) + line + f.releaseLog.slice(i) };
}
