import json, struct, sys, datetime, collections
# Ligaprogrammet kamp for kamp mod oraklet (dato + hjemme + ude) – supplement til cm-fixture-compare.ts (kun antal pr. dato).
#   WORLD=<world-dbs2.json> SEED=1 npx tsx scripts/cm-fixture-dump.ts ud.json
#   python3 scripts/cm-fixture-pairs.py ud.json ~/cm0102-engine/oracle/daysnap/s1-3.9.60-e1/files 7 [til-dato [x [y]]]
# Oraklets klubber (rt-id) afbildes på club.dat-navne: ligaens rt-id'er sorteret = databasens id'er sorteret (original-stats.ts).
# Med "x": hver af vores datoer → oraklets datoer for de samme kampe; med "y": pr. Berger-runde (oprettelsesrækkefølgen) vores/oraklets dato.
# Kun frø 1 kan sammenlignes (0x686a70's ombytning følger frøet).
ours = json.load(open(sys.argv[1]))
fd = sys.argv[2]
comp = int(sys.argv[3])
CL = open('/Users/martinskallerup/cm0102-engine/oracle/game/Data-3.9.60/club.dat', 'rb').read()
dbc = []
for o in range(0, len(CL) - 580, 581):
    i = struct.unpack_from('<i', CL, o)[0]
    name = CL[o + 4:o + 55].split(b'\0')[0].decode('latin1')
    div = struct.unpack_from('<i', CL, o + 87)[0]
    dbc.append((i, name, div))
O = []
for yr in (2001, 2002):
    b = open(f'{fd}/fixtures_{yr}.tmp', 'rb').read(); n = struct.unpack_from('<i', b, 0)[0]
    for k in range(n):
        o = 4 + k * 79
        c, _, fid, h, a = struct.unpack_from('<iiiii', b, o)
        if c != comp: continue
        y, d = struct.unpack_from('<HH', b, o + 40)
        dt = str(datetime.date(y, 1, 1) + datetime.timedelta(d))
        if dt < '2001-07-01' or dt > '2002-06-30': continue
        O.append((dt, h, a))
rts = sorted({x[1] for x in O} | {x[2] for x in O})
ids = sorted([(i, nm) for i, nm, dv in dbc if dv == comp])
assert len(rts) == len(ids), (len(rts), len(ids))
m = {r: nm for r, (i, nm) in zip(rts, ids)}
O = [(d, m[h], m[a]) for d, h, a in O]
U = [(f['date'], f['home'], f['away']) for f in ours if f['comp'] == f'CM{comp}' and f['date'] <= '2002-06-30']
so, su = set(O), set(U)
po = {(h, a) for _, h, a in O}; pu = {(h, a) for _, h, a in U}
do = collections.defaultdict(list); du = collections.defaultdict(list)
for x in O: do[x[0]].append(x[1:])
for x in U: du[x[0]].append(x[1:])
dd = sum(min(len(do[d]), len(du[d])) for d in set(do) & set(du))
print(f'comp {comp}: oracle {len(O)} ours {len(U)}; same date+pair {len(so & su)} ({100*len(so&su)/max(1,len(O)):.1f}%); pair any date {len(po & pu)}; kampe på samme dato (antal) {dd} ({100*dd/len(O):.1f}%); dates O {len(do)} U {len(du)}')
if len(sys.argv) > 4:
    for d in sorted(set(do) | set(du)):
        if d > sys.argv[4]: break
        print(d, 'O', sorted(do.get(d, [])))
        print(d, 'U', sorted(du.get(d, [])))
if len(sys.argv) > 5:
    od = {(h, a): d for d, h, a in O}
    for d in sorted(du):
        c = collections.Counter(od.get(p) for p in du[d])
        print('U', d, len(du[d]), '->', ' '.join(f'{k}:{v}' for k, v in sorted(c.items(), key=lambda x: str(x[0]))))
if len(sys.argv) > 6:
    od = {(h, a): d for d, h, a in O}
    pl = sorted([f for f in ours if f['comp'] == f'CM{comp}'], key=lambda f: f['id'])
    nper = len({f['home'] for f in pl}) // 2
    for k in range(0, len(pl), nper):
        ch = pl[k:k + nper]
        cu = collections.Counter(f['date'] for f in ch).most_common(1)[0][0]
        co = collections.Counter(od.get((f['home'], f['away'])) for f in ch).most_common(1)[0][0]
        print(k // nper + 1, cu, co, ch[0]['id'])
