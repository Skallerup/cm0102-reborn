// Opdatér CI-vægtene fra gennemførte GitHub-kørsler (kun lokalt, ikke et CI-trin):
// node scripts/ci-times.mjs <run-id> <run-id> <run-id>
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const ids = process.argv.slice(2);
if (!ids.length || ids.some(id => !/^\d+$/.test(id))) throw Error('Angiv GitHub-run-id’er');
const samples = new Map();
for (const id of ids) {
  const log = execFileSync('gh', ['run', 'view', id, '--log'], { encoding: 'utf8', maxBuffer: 64 * 1024 ** 2 })
    .replace(/(?:\x1b|\^\[)\[[0-9;]*m/g, '');
  const files = new Map();
  for (const [, file, ms] of log.matchAll(/^test \(\d+\).*? (tests\/\S+\.test\.tsx?) \([^\n]*?\) +(\d+)ms/gm)) {
    files.set(file, Number(ms) / 1000);
  }
  if (files.size < 100) throw Error(`For få testtider i ${id}: ${files.size}`);
  for (const [file, seconds] of files) {
    if (!samples.has(file)) samples.set(file, []);
    samples.get(file).push(seconds);
  }
}
const seconds = {};
for (const file of [...samples.keys()].sort()) {
  const times = samples.get(file).sort((a, b) => a - b);
  seconds[file] = Math.max(1, Math.round(times[Math.floor(times.length / 2)]));
}
writeFileSync(new URL('./data/ci-times.json', import.meta.url), JSON.stringify({ runs: ids, seconds }, null, 2) + '\n');
console.log(`${samples.size} filer fra ${ids.length} kørsler`);
