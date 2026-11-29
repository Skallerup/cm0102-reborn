"""sorted.py <o.json> <u.json> [klub]: pladserne efter qsort(0x83b690) i 0x83b6e0 (ved 0x83b795): top-8 [rolle, +0xf, +0x13, +0x17, +0xb, +0x24, +7, +3] og N."""
import json, sys, collections
def N(s):
    n, dl = 8, 0
    for i in range(40):
        if i >= n: break
        if s[i][1] == -1 and s[i][0] == 0xb:
            dl += 1
            if dl == 4: n = i + 1
    return n
for side, fn in zip('ou', sys.argv[1:3]):
    d = json.load(open(fn))['sorted']; agg = collections.Counter()
    for club, v in sorted(d.items()):
        s = v['s']; n = N(s); top = s[:n]
        open_np = sum(1 for x in top if x[0] != 0xb and x[1] == -1 and x[3] == -1 and x[2] <= -1)
        open_p = sum(1 for x in top if x[0] == 0xb and x[1] == -1 and x[3] == -1)
        agg['np'] += open_np; agg['p'] += open_p
        allnp = [x for x in s if x[0] != 0xb]
        agg['np-pladser'] += len(allnp); agg['np uden indehaver'] += sum(1 for x in allnp if x[2] == -1)
        if len(sys.argv) > 3 and club.startswith(sys.argv[3]) or len(sys.argv) <= 3 and len(d) < 30:
            print(side, club[:16], 'budget', v['budget'], 'N', n, 'np', open_np, 'p', open_p, [(x[0], x[1] if x[1] < 0 else 'f', x[2] if x[2] < 0 else 'h', x[4], x[5]) for x in s[:9]])
    print(side, dict(agg))
