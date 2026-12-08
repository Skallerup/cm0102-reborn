#!/usr/bin/env python3
"""Bygger funktionsoptagerens sporbinær ~/cm0102-engine/.bosman-fn/build/cm0102_recomp (docs/FNREPLAY.md).

    python3 -I scripts/fntrace/build.py [adr …]      (adresser i hex; altid med: alle oversatte funktioner i src/game/cmGen/index.ts)

1. .bosman-fn = kopi af kilderne i ~/cm0102-engine/.bosman-ct (dagsbilledernes sporbinær, samme trin/frø som oraklet), uden build/.
2. fn_trace.c (scripts/fntrace) + én RT_WRAP pr. adresse, der ikke allerede er omsluttet. Er den omsluttet i sporkopiens sn_trace.c
   (sn_wrapped/sn_ext), kobles fn_enter/fn_leave dér på; andre omsluttede/erstattede kan ikke optages (meldes).
3. run_fn.py = tools/ct/run_season_ct.py, som også sender RECOMP_FN_TRACE videre.
4. cmake (LTO fra, mbedtls fra .bosman-ct) – første gang en fuld rekompilering (~10–20 min).
<binær>.fns = de optagelige adresser. .bosman-ct og .bosman-repo røres ikke."""
import os, re, shutil, subprocess, sys

E = os.path.expanduser('~/cm0102-engine')
SRC, DST = os.path.join(E, '.bosman-ct'), os.path.join(E, '.bosman-fn')
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
WIN = os.path.join(DST, 'src/recomp_rt/win')

subprocess.run(['rsync', '-a', '--exclude', '/build/', '--exclude', '/build*.log', '--exclude', 'src/recomp_rt/win/fn_trace.c',
                SRC + '/', DST + '/'], check=True)

# sporkopiens sn_trace.c: sn_wrapped/sn_ext → fn_enter/fn_leave
p = os.path.join(WIN, 'sn_trace.c')
s = open(p).read()
if 'fn_enter(' not in s:
    a = '    sn_call(adr, ret, ecx, a, 1); fn(); sn_call(adr, ret, ecx, a, 0);'
    assert a in s, 'sn_wrapped ændret'
    s = s.replace(a, '    sn_call(adr, ret, ecx, a, 1); fn_enter(adr); fn(); fn_leave(adr); sn_call(adr, ret, ecx, a, 0);')
    b = 'void sn_ext(uint32_t adr, int pre)\n{\n    sn_setup();\n'
    assert b in s, 'sn_ext ændret'
    s = s.replace(b, 'void fn_enter(uint32_t adr); void fn_leave(uint32_t adr);\n' + b +
                  '    if (pre) fn_enter(adr); else fn_leave(adr);\n')
    s = s.replace('static void sn_wrapped(', 'void fn_enter(uint32_t adr); void fn_leave(uint32_t adr);\nstatic void sn_wrapped(', 1)
    open(p, 'w').write(s)

wrapped, hooked = set(), set()
for n in os.listdir(WIN):
    if not n.endswith('.c') or n == 'fn_trace.c': continue
    t = open(os.path.join(WIN, n)).read()
    for m in re.finditer(r'^RT_(?:WRAP|REPLACE)\(00([0-9a-f]{6})', t, re.M): wrapped.add(int(m.group(1), 16))
    for m in re.finditer(r'sn_wrapped\(0x([0-9a-f]+)u', t): hooked.add(int(m.group(1), 16))
    for m in re.finditer(r'sn_ext\(0x([0-9a-f]+)u', t): hooked.add(int(m.group(1), 16))
for t in (open(os.path.join(SRC, 'src/recomp_rt', n)).read() for n in os.listdir(os.path.join(SRC, 'src/recomp_rt')) if n.endswith('.c')):
    for m in re.finditer(r'^RT_(?:WRAP|REPLACE)\(00([0-9a-f]{6})', t, re.M): wrapped.add(int(m.group(1), 16))

idx = open(os.path.join(REPO, 'src/game/cmGen/index.ts')).read()
gen = idx[idx.index('export const GEN:'):]
gen = gen[:gen.index('};')]
want = sorted({int(x, 16) for x in re.findall(r'0x([0-9a-f]+):', gen)} | {int(x, 16) for x in sys.argv[1:]})
# omsluttet af en runtime-krog (RT_WRAP i en anden fil), der kalder originalen præcis én gang som `o_00xxxxxx();` på sin egen linje
# (fx 0x524d70 i season_clubs.c): fn_enter/fn_leave lægges om det kald i kopien (rsync ovenfor gendanner filen ved næste byg)
for a in want:
    if a in hooked or a not in wrapped: continue
    for n in os.listdir(WIN):
        if not n.endswith('.c') or n in ('fn_trace.c', 'sn_trace.c'): continue
        fp = os.path.join(WIN, n); t = open(fp).read()
        if not re.search(rf'^RT_WRAP\(00{a:06x},', t, re.M): continue
        # også `if (!skip(2, 0)) o_00xxxxxx();` (tier_a.c 0x69aba0): kaldet bliver en blok
        pat = rf'^(\s*)o_00{a:06x}\(\);$'
        if len(re.findall(pat, t, re.M)) != 1: pat = rf'^(.*?)o_00{a:06x}\(\);$'
        if len(re.findall(pat, t, re.M)) != 1: break
        t = re.sub(pat, rf'\1{{ fn_enter(0x{a:06x}u); o_00{a:06x}(); fn_leave(0x{a:06x}u); }}', t, flags=re.M)
        t = t.replace(f'void o_00{a:06x}(void);', f'void o_00{a:06x}(void); void fn_enter(uint32_t adr); void fn_leave(uint32_t adr);', 1)
        open(fp, 'w').write(t); hooked.add(a); break
new, ok, lost = [], [], []
for a in want:
    if a in hooked: ok.append(a)
    elif a in wrapped: lost.append(a)
    else: new.append(a); ok.append(a)
c = open(os.path.join(HERE, 'fn_trace.c')).read() + '\n/* ---- omsluttede (build.py) */\n'
for a in new:
    c += f'void o_00{a:06x}(void);\nRT_WRAP(00{a:06x}, fn_w_{a:06x}) {{ fn_wrapped(0x{a:06x}u, o_00{a:06x}); }}\n'
out = os.path.join(WIN, 'fn_trace.c')
if not os.path.exists(out) or open(out).read() != c: open(out, 'w').write(c)

r = open(os.path.join(E, 'tools/ct/run_season_ct.py')).read()
assert '"RECOMP_BID_DAYS")' in r
r = r.replace('"RECOMP_BID_DAYS")', '"RECOMP_BID_DAYS", "RECOMP_FN_TRACE")', 1)
open(os.path.join(DST, 'run_fn.py'), 'w').write(r)

B = os.path.join(DST, 'build')
if not os.path.exists(os.path.join(B, 'Makefile')):
    subprocess.run(['cmake', '-S', DST, '-B', B, f'-DCM0102_EXE={E}/cm0102.exe', f'-DRECOMP_PYTHON={E}/.venv/bin/python', '-DCM0102_LTO=OFF',
                    f'-DFETCHCONTENT_SOURCE_DIR_MBEDTLS={SRC}/build/_deps/mbedtls-src'], check=True,
                   stdout=open(os.path.join(DST, 'cfg.log'), 'w'), stderr=subprocess.STDOUT)
jobs = os.environ.get('JOBS', '4')
res = subprocess.run(['nice', '-n', '10', 'cmake', '--build', B, '-j', jobs, '--target', 'cm0102_recomp'],
                     stdout=open(os.path.join(DST, 'build.log'), 'w'), stderr=subprocess.STDOUT)
open(os.path.join(B, 'cm0102_recomp.fns'), 'w').write(''.join(f'{a:x}\n' for a in ok))
print(f'byg {res.returncode}; optagelige {len(ok)} (nye omslag {len(new)}, via sn_trace {len(ok) - len(new)}); ikke optagelige {len(lost)}:',
      ' '.join(f'{a:x}' for a in lost))
sys.exit(res.returncode)
