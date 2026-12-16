// Kun CI's testspil. (16/12) Nøglen dækker kun de filer, de to lange sæsonforløb faktisk importerer (modulgrafen via esbuild,
// scripts/lib/depKey.mjs) – ændringer i skærme, stilark, oversættelser og udgivelsesnoter, som forløbene ikke bruger, genbruger
// fremspolingen. Kan grafen ikke bestemmes, bruges den gamle brede nøgle (hele src/). Datafiler, testhjælpere og afhængigheder tæller altid.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { depFiles, hashFiles } from './lib/depKey.mjs';

const TESTS = ['tests/cmEurope.test.ts', 'tests/euroSquad.test.ts'];
const hash = createHash('sha256');
hash.update(JSON.stringify([process.versions, process.platform, process.arch]));
const graph = await depFiles(process.cwd(), TESTS);
// spillene startes med lang: 'en' – de øvrige sprogfiler og udgivelsesnoterne påvirker ikke forløbet
const used = graph?.filter((f) => f !== 'src/ui/changelogData.ts' && !/^src\/i18n\/(da|de|es|fr|it|nb|pt|sv|tr)\.ts$/.test(f));
if (used) hash.update('graf-v1\n' + hashFiles(process.cwd(), used));
hash.update(execFileSync('git', ['ls-files', '-s', '-z', '--',
  ...(used ? [] : ['src', ':(exclude)src/ui/changelogData.ts',
    ':(exclude)src/styles.css', ':(exclude)src/ui/classic.css', ':(exclude)src/ui/classicMobile.css', ':(exclude)src/ui/landing.css']),
  'public/data', 'scripts/lib/snapshot.ts', 'scripts/lib/depKey.mjs',
  ...TESTS, 'tests/helpers', 'vite.config.ts',
  'vitest.ci.config.mts', 'tsconfig*.json', '.github/workflows/ci.yml', 'scripts/ci-season-key.mjs',
], { maxBuffer: 16 * 1024 ** 2 }));
for (const file of ['package.json', 'package-lock.json']) {
  const pkg = JSON.parse(readFileSync(file, 'utf8'));
  delete pkg.version;
  if (pkg.packages?.['']) delete pkg.packages[''].version;
  hash.update(JSON.stringify(pkg));
}
console.log(hash.digest('hex'));
