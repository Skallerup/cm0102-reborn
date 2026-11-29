"""candcmp.py <o.json> <u.json> <f.s>: kandidaterne (CANDS=1) pr. side – r = -1 (nåede 0x840642) / afvisende jump (første j* 0x840a81 ≥ blokken) / 0;
tæller pr. afvisning og for par (køber, navn, klub) der når 0x840642 hos os men ikke i oraklet: oraklets afvisning."""
import json, sys, collections, bisect
o, u = (json.load(open(p))['cands'] for p in sys.argv[1:3])
J = sorted(int(l.split(':')[0], 16) for l in open(sys.argv[3]) if '0x840a81' in l or '0x84094e' in l)
def rj(r):
    if r in (-1, 0): return r
    i = bisect.bisect_left(J, r); return hex(J[i]) if i < len(J) else hex(r)
for nm, c in (('O', o), ('U', u)):
    print(nm, len(c), 'når', sum(1 for x in c if x['r'] == -1), collections.Counter(rj(x['r']) for x in c).most_common(14))
def first(c):
    d = {}
    for x in c:
        k = (x['buyer'], x['name'], x['club']); v = rj(x['r'])
        if k not in d or v == -1: d[k] = v
    return d
do, du = first(o), first(u)
both = set(do) & set(du)
print('par O', len(do), 'U', len(du), 'fælles', len(both))
x = collections.Counter(do[k] for k in both if du[k] == -1 and do[k] != -1); print('U når, O afviser ved:', x.most_common(10))
y = collections.Counter(du[k] for k in both if do[k] == -1 and du[k] != -1); print('O når, U afviser ved:', y.most_common(10))
ex = [k for k in both if du[k] == -1 and do[k] != -1][:int(sys.argv[4]) if len(sys.argv) > 4 else 0]
for k in ex: print(k, do[k])
