// (16/12) Nøgle efter modulgraf: hvilke filer i repoet et script/en testfil faktisk importerer (esbuild-metafil, pakker eksterne).
// Bruges af scripts/ci-season-key.mjs (CI's to lange sæsonforløb) og scripts/measure.mjs (målecachen), så en ændring i fx src/ui ikke
// tvinger en motormåling eller sæsonsimulering til at køre forfra. Returnerer null, når grafen ikke kan bestemmes sikkert – så bruger
// kalderen den gamle, brede nøgle.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const sha = (b) => createHash('sha256').update(b).digest('hex');
// Kode, der starter andre processer/arbejdere eller importerer med variable stier, kan bruge filer uden for grafen
const OPAQUE = /\b(spawn|spawnSync|execFile|execFileSync|execSync|fork)\s*\(|new\s+Worker\s*\(|import\s*\(\s*[^'"`\s)]|import\.meta\.glob/;

/** repo-relative filer i modulgrafen for entries (sorteret) – null ved fejl eller uigennemskuelig kode */
export async function depFiles(root, entries) {
  let esbuild;
  try { esbuild = await import('esbuild'); } catch { return null; }
  try {
    const r = await esbuild.build({
      entryPoints: entries.map((e) => path.resolve(root, e)), absWorkingDir: root, bundle: true, write: false, metafile: true,
      platform: 'node', format: 'esm', packages: 'external', logLevel: 'silent', outdir: '/tmp/depkey-unused',
      loader: { '.json': 'json', '.css': 'empty', '.svg': 'empty', '.png': 'empty', '.jpg': 'empty', '.webp': 'empty', '.woff2': 'empty' },
      plugins: [{ name: 'suffix', setup(b) {
        // vite-suffikser (?raw, ?url, ?worker): filen hashes stadig, men følges ikke
        b.onResolve({ filter: /\?/ }, (a) => ({ path: path.resolve(a.resolveDir, a.path.replace(/\?.*$/, '')), namespace: 'suffix' }));
        b.onLoad({ filter: /.*/, namespace: 'suffix' }, () => ({ contents: '', loader: 'js' }));
      } }],
    });
    const files = new Set();
    for (const f of Object.keys(r.metafile.inputs)) {
      const p = f.replace(/^suffix:/, '');
      const rel = path.relative(root, path.resolve(root, p)).replaceAll('\\', '/');
      if (rel.startsWith('..') || rel.startsWith('node_modules/')) continue;
      // stilark og billeder indlæses tomme (påvirker ikke beregningerne)
      if (/\.(css|svg|png|jpg|webp|woff2)$/.test(rel)) continue;
      files.add(rel);
    }
    for (const f of files) {
      if (!/\.(m?[jt]sx?)$/.test(f)) continue;
      if (OPAQUE.test(fs.readFileSync(path.join(root, f), 'utf8'))) return null;
    }
    return [...files].sort();
  } catch { return null; }
}

/** sha over filernes indhold (også ikke-committede ændringer) */
export function hashFiles(root, files) {
  const h = createHash('sha256');
  for (const f of files) {
    let b; try { b = fs.readFileSync(path.join(root, f)); } catch { b = Buffer.from('∅'); }
    h.update(f + '\0' + sha(b) + '\n');
  }
  return h.digest('hex');
}
