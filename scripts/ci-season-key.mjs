// Kun CI's testspil. Udgivelsesnoter, appens versionsnummer og de fire rene
// stilark indgår ikke i simulationen. Nye filer (også CSS-moduler) tæller som standard.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const hash = createHash('sha256');
hash.update(JSON.stringify([process.versions, process.platform, process.arch]));
hash.update(execFileSync('git', ['ls-files', '-s', '-z', '--',
  'src', ':(exclude)src/ui/changelogData.ts', 'public/data', 'scripts/lib/snapshot.ts',
  ':(exclude)src/styles.css', ':(exclude)src/ui/classic.css', ':(exclude)src/ui/classicMobile.css', ':(exclude)src/ui/landing.css',
  'tests/cmEurope.test.ts', 'tests/euroSquad.test.ts', 'tests/helpers', 'vite.config.ts',
  'vitest.ci.config.mts', 'tsconfig*.json', '.github/workflows/ci.yml', 'scripts/ci-season-key.mjs',
], { maxBuffer: 16 * 1024 ** 2 }));
for (const file of ['package.json', 'package-lock.json']) {
  const pkg = JSON.parse(readFileSync(file, 'utf8'));
  delete pkg.version;
  if (pkg.packages?.['']) delete pkg.packages[''].version;
  hash.update(JSON.stringify(pkg));
}
console.log(hash.digest('hex'));
