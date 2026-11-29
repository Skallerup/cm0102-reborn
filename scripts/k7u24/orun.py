"""orun.py <snap.bin> <out.json> [grupper P,1]: originalens 0x83a730(slm, klub) (0x844660, 0x83cb40, 0x83b6e0 -> 0x83f3a0) i unicorn for hver
engelsk klub i grupperne (klubindeks-raekkefoelge, Arsenal = menneske springes over); tragten i 0x83f3a0: blokke foer 0x840a81 (afvist),
0x8400da (vurderet), 0x840159 (over graenserne), 0x84093f (godkendt) pr. plads; pladserne efter (+3/+7/+0xb/+0xf/+0x13/+0x24)."""
import struct, sys, json, os, collections
from unicorn import *
from unicorn.x86_const import *
EXE = '/Users/martinskallerup/cm0102-engine/cm0102.exe'
d = open(EXE, 'rb').read()
pe = struct.unpack_from('<I', d, 0x3c)[0]; ns = struct.unpack_from('<H', d, pe + 6)[0]; so = struct.unpack_from('<H', d, pe + 20)[0]
mu = Uc(UC_ARCH_X86, UC_MODE_32)
mapped = []
def mp(a, n):
    lo = a & ~0xfff; hi = (a + n + 0xfff) & ~0xfff
    for (x, y) in mapped:
        if lo < y and hi > x:
            if lo < x: mp(lo, x - lo)
            if hi > y: mp(y, hi - y)
            return
    mu.mem_map(lo, hi - lo); mapped.append((lo, hi))
for i in range(ns):
    o = pe + 24 + so + 40 * i; vs, va, rs, ro = struct.unpack_from('<IIII', d, o + 8)
    a = 0x400000 + va; size = max(vs, rs)
    mp(a, size); mu.mem_write(a, d[ro:ro + min(rs, vs if vs else rs)])
b = open(sys.argv[1], 'rb').read(); o = 0
while o + 8 <= len(b):
    a, n = struct.unpack_from('<II', b, o); o += 8
    mp(a, n); mu.mem_write(a, b[o:o + n]); o += n
STACK = 0x0e000000; mp(STACK - 0x100000, 0x100000)
HEAP = 0x60000000; mp(HEAP, 0x4000000)
SENT = 0x0d000000; mp(SENT, 0x1000); mp(0, 0x10000)
heap = [HEAP + 0x1000]
def alloc(n):
    p = heap[0]; heap[0] += (n + 15) & ~15; mu.mem_write(p, b'\0' * n); return p
NEW = {0x944e46, 0x944cf1}
FREE = {0x944c94, 0x944cff, 0x9452ca}
NOP = {0x90d130, 0x944c9f, 0x5e8290, 0x94627e, 0x802f80, 0x66f4e0}
MISS = collections.Counter()
def hook(uc, addr, size, ud):
    if addr == SENT: uc.emu_stop(); return
    esp = uc.reg_read(UC_X86_REG_ESP); ret = struct.unpack('<I', uc.mem_read(esp, 4))[0]
    if addr in NEW:
        n = struct.unpack('<I', uc.mem_read(esp + 4, 4))[0]
        uc.reg_write(UC_X86_REG_EAX, alloc(n)); uc.reg_write(UC_X86_REG_EIP, ret); uc.reg_write(UC_X86_REG_ESP, esp + 4); return
    if addr == 0x945501:
        n = struct.unpack('<I', uc.mem_read(esp + 4, 4))[0] * struct.unpack('<I', uc.mem_read(esp + 8, 4))[0]
        uc.reg_write(UC_X86_REG_EAX, alloc(n)); uc.reg_write(UC_X86_REG_EIP, ret); uc.reg_write(UC_X86_REG_ESP, esp + 4); return
    if addr in FREE or addr in NOP:
        MISS[addr] += 1
        uc.reg_write(UC_X86_REG_EAX, 0); uc.reg_write(UC_X86_REG_EIP, ret); uc.reg_write(UC_X86_REG_ESP, esp + 4); return
for a in [0x945501] + list(NEW) + list(FREE) + list(NOP) + [SENT]: mu.hook_add(UC_HOOK_CODE, hook, begin=a, end=a)
def u8(a): return mu.mem_read(a, 1)[0]
def u32(a): return struct.unpack('<I', mu.mem_read(a, 4))[0]
def s32(a): return struct.unpack('<i', mu.mem_read(a, 4))[0]
def s16(a): return struct.unpack('<h', mu.mem_read(a, 2))[0]
def call(adr, ecx, *args):
    esp = STACK - 0x8000
    data = struct.pack('<I', SENT) + b''.join(struct.pack('<I', x & 0xffffffff) for x in args)
    esp -= len(data); mu.mem_write(esp, data)
    mu.reg_write(UC_X86_REG_ESP, esp); mu.reg_write(UC_X86_REG_ECX, ecx & 0xffffffff); mu.reg_write(UC_X86_REG_FPCW, 0x27f)
    mu.emu_start(adr, SENT, count=2_000_000_000)
    return mu.reg_read(UC_X86_REG_EAX)
def cstr(a, n=50):
    if not a: return ''
    return bytes(mu.mem_read(a, n)).split(b'\0')[0].decode('latin-1').strip()
nclubs = s32(0xae235c); clubs = u32(0xae23b4)
STAFF = u32(0xae23bc)
slm = u32(u32(0xde1f54) + 0x856)
TIER = {'English Premier Division': 'P', 'English First Division': '1', 'English Second Division': '2', 'English Third Division': '3'}
def grp(club):
    if not club: return '-'
    if cstr(u32(club + 0x53) + 4) != 'England': return 'X'
    dv = u32(club + 0x57); return TIER.get(cstr(dv + 4) if dv else '', 'NL')
GR = (sys.argv[3] if len(sys.argv) > 3 else 'P,1').split(',')
ONLY = set(x for x in os.environ.get('CLUBS', '').split(',') if x)
cur = {'last': 0, 'club': ''}
F = None
WHO = []
CANDS = bool(os.environ.get('CANDS')); CA = []
PB = collections.Counter()
SC = []
K196 = []
def bh(uc, addr, size, ud):
    if F is None: return
    if addr == 0x83f3a0:
        esp = uc.reg_read(UC_X86_REG_ESP)
        F.append({'slot': u32(esp + 4), 'rej': collections.Counter(), 'cand': 0, 'ev': 0, 'pass': 0, 'acc': 0, 'blk': collections.Counter(), 'will': []})
    elif F:
        f = F[-1]
        if CANDS:
            if addr in (0x83fa1a, 0x83fa25) and u8(u32(uc.reg_read(UC_X86_REG_EBP) + 8)) == 0xb:
                e = uc.reg_read(UC_X86_REG_ESP)
                CA.append([u32(uc.reg_read(UC_X86_REG_EBP) + 8), u32(uc.reg_read(UC_X86_REG_EBP) + 0xc), s32(u32(e + 0x90) + 12 * s32(e + 0x40)), 0])
            elif CA and not CA[-1][3]:
                if addr == 0x840642: CA[-1][3] = -1
                elif addr == 0x840a81: CA[-1][3] = cur['last']
        f['blk'][hex(addr)] += 1
        if u8(u32(uc.reg_read(UC_X86_REG_EBP) + 8)) == 0xb: PB[addr] += 1
        if addr == 0x84013e and u8(u32(uc.reg_read(UC_X86_REG_EBP) + 8)) == 0xb:
            e = uc.reg_read(UC_X86_REG_ESP); sl = u32(uc.reg_read(UC_X86_REG_EBP) + 8)
            SC.append((uc.reg_read(UC_X86_REG_ESI), u32(uc.reg_read(UC_X86_REG_EBP) + 0xc), u8(sl + 0x24), struct.unpack('<i', struct.pack('<I', uc.reg_read(UC_X86_REG_ECX)))[0], s32(e + 0x68), s32(e + 0x58)))
        if addr == 0x840642 and u8(u32(uc.reg_read(UC_X86_REG_EBP) + 8)) == 0xb: WHO.append([uc.reg_read(UC_X86_REG_ESI), u32(uc.reg_read(UC_X86_REG_EBP) + 0xc), None])
        if addr == 0x8407a2 and WHO and WHO[-1][2] is None: WHO[-1][2] = struct.unpack('<d', uc.mem_read(uc.reg_read(UC_X86_REG_ESP) + 0x34, 8))[0]
        if addr == 0x8407a2: f['will'].append(struct.unpack('<d', uc.mem_read(uc.reg_read(UC_X86_REG_ESP) + 0x34, 8))[0])
        if addr in (0x840194, 0x84017c): K196.append((uc.reg_read(UC_X86_REG_ESI), u32(uc.reg_read(UC_X86_REG_EBP) + 0xc), 1 if addr == 0x84017c else 0, u8(u32(uc.reg_read(UC_X86_REG_EBP) + 8))))
        if addr == 0x840a81: f['rej'][hex(cur['last'])] += 1
        elif addr in (0x83fa25, 0x83fa1a): f['cand'] += 1
        elif addr == 0x8400da: f['ev'] += 1
        elif addr == 0x840159: f['pass'] += 1
        elif addr == 0x84093f: f['acc'] += 1
    cur['last'] = addr
SORTED = {}
def sh(uc, addr, size, ud):
    if F is None or cur['club'] in SORTED: return
    b = uc.reg_read(UC_X86_REG_ESI)
    SORTED[cur['club']] = {'budget': struct.unpack('<i', struct.pack('<I', uc.reg_read(UC_X86_REG_EBP)))[0], 's': [[u8(b + 0x25 * i), s32(b + 0x25 * i + 0xf), s32(b + 0x25 * i + 0x13), s32(b + 0x25 * i + 0x17), s32(b + 0x25 * i + 0xb), u8(b + 0x25 * i + 0x24), s32(b + 0x25 * i + 7), s32(b + 0x25 * i + 3)] for i in range(40)]}
mu.hook_add(UC_HOOK_BLOCK, sh, begin=0x83b795, end=0x83b795)
mu.hook_add(UC_HOOK_BLOCK, bh, begin=0x83f3a0, end=0x840c80)
PVL = []
PVcur = [None]
def pvh(uc, addr, size, ud):
    if F is None: return
    e = uc.reg_read(UC_X86_REG_ESP)
    if addr == 0x84119c: PVcur[0] = [u32(e), u32(e + 0xc), u32(e + 4) & 0xffff, u32(e + 8), s32(e + 0x10), u32(e + 0x14)]
    elif PVcur[0] is not None: PVcur[0].append(struct.unpack('<i', struct.pack('<I', uc.reg_read(UC_X86_REG_EAX)))[0]); PVL.append(PVcur[0]); PVcur[0] = None
JU = []
JUc = []
def juh(uc, addr, size, ud):
    if F is None: return
    e = uc.reg_read(UC_X86_REG_ESP)
    if addr == 0x6e86d0:
        ret = u32(e)
        st = u32(e + 8); rec = u32(st + 0x61)
        JUc.append([ret, st, u8(e + 0x10), struct.unpack('<h', bytes(mu.mem_read(e + 0x14, 2)))[0], s16(rec + 5), s16(rec + 7)])
    elif JUc and addr == JUc[-1][0]:
        r = JUc.pop(); JU.append(r[1:] + [struct.unpack('<h', struct.pack('<H', uc.reg_read(UC_X86_REG_EAX) & 0xffff))[0]])
mu.hook_add(UC_HOOK_CODE, juh, begin=0x6e86d0, end=0x6e86d0)
for a in (0x6e69c4, 0x6e6aa2): mu.hook_add(UC_HOOK_CODE, juh, begin=a, end=a)
mu.hook_add(UC_HOOK_CODE, pvh, begin=0x84119c, end=0x84119c)
mu.hook_add(UC_HOOK_CODE, pvh, begin=0x8411a1, end=0x8411a1)
RING = collections.deque(maxlen=40)
if os.environ.get('RING'):
    FIRST = []
    def rh(uc, addr, size, ud):
        if not (0x400000 <= addr < 0x960000) and addr != SENT and not FIRST: FIRST.append(addr); print('UDE', hex(addr), 'fra', ' '.join(hex(x) for x in list(RING)[-12:]), flush=True)
        RING.append(addr)
    mu.hook_add(UC_HOOK_BLOCK, rh)
def slots(cix):
    base = u32(u32(slm + 0xdc) + 9 * cix)
    out = []
    if not base: return out
    for i in range(40):
        s = base + 0x25 * i
        out.append({'i': i, 'role': u8(s), 'b3': s32(s + 3), 'b7': s32(s + 7), 'bb': s32(s + 0xb), 'f': s32(s + 0xf), 'h': s32(s + 0x13), 'bm': s32(s + 0x17), 'g': u8(s + 0x24), 'adr': s})
    return out

# WILL=<pairs.json> WOUT=<out.json>: 0x846920(slm, staff, klub, 1, b24&1, (b24>>1)&0xf, 0) for spillerne (navn, klub) × køberne, b24 = 4 og 8 – og stop
if os.environ.get('WILL'):
    def f80(r):
        m, e = r if isinstance(r, tuple) else (r & ((1 << 64) - 1), r >> 64)
        sg = -1 if e & 0x8000 else 1; e &= 0x7fff
        return 0.0 if e == 0 and m == 0 else sg * m * 2.0 ** (e - 16383 - 63)
    PJ = json.load(open(os.environ['WILL']))
    nst = s32(0xae2364); byname = {}
    for i in range(nst - 16):
        st = STAFF + 0x6e * i
        if s32(st) != i or not u32(st + 0x61): continue
        k = ((cstr(u32(st + 4)) + ' ' + cstr(u32(st + 8))).strip(), cstr(u32(st + 0x39) + 4) if u32(st + 0x39) else '-')
        byname.setdefault(k, st)
    cl = {cstr(clubs + 0x245 * i + 4): clubs + 0x245 * i for i in range(nclubs)}
    out = []
    F = []
    for nm, club in PJ['players']:
        st = byname.get((nm, club))
        if not st: continue
        for b in PJ['buyers']:
            for b24 in (4, 8):
                w = call(0x846920, slm, st, cl[b], 1, b24 & 1, (b24 >> 1) & 0xf, 0)
                if os.environ.get("WDBG"): print(nm, b, b24, hex(w), [mu.reg_read(r) for r in (UC_X86_REG_ST0, UC_X86_REG_FP0, UC_X86_REG_FP7, UC_X86_REG_FPSW)], flush=True)
                top = (mu.reg_read(UC_X86_REG_FPSW) >> 11) & 7
                out.append([nm, club, b, b24, f80(mu.reg_read(UC_X86_REG_FP0 + top))])
                mu.reg_write(UC_X86_REG_FPSW, 0); mu.reg_write(UC_X86_REG_FPTAG, 0xffff)
    json.dump(out, open(os.environ['WOUT'], 'w')); sys.exit(0)
res = []
for cix in range(nclubs):
    club = clubs + 0x245 * cix
    nm = cstr(club + 4)
    if nm == 'Arsenal' or grp(club) not in GR: continue
    if ONLY and nm not in ONLY: continue
    ent = u32(slm + 0xdc) + 9 * cix
    before = slots(cix)
    n8 = u8(ent + 8); st4 = u8(ent + 4)
    F = []; cur['club'] = nm
    try:
        call(0x83a730, slm, club)
        err = None
    except UcError as e:
        err = '%s @%x' % (e, mu.reg_read(UC_X86_REG_EIP)); print(' '.join(hex(x) for x in RING), 'heap', hex(heap[0]))
    after = slots(cix)
    adr2i = {s['adr']: s['i'] for s in after}
    for f in F:
        f['rej'] = dict(f['rej']); f['blk'] = dict(f['blk']); f['i'] = adr2i.get(f['slot'], -1)
    pl = [s for s in after if s['role'] == 0xb]
    r = {'club': nm, 'cix': cix, 'g': grp(club), 'rep': s16(club + 0x80), 'n8': n8, 'st': st4, 'err': err, 'fills': F,
         'targets': sum(1 for s in pl if s['f'] > -1 and s['f'] != s['h']), 'budget': sum(1 for s in pl if s['b7'] > 0),
         'slots': [{k: v for k, v in s.items() if k != 'adr'} for s in pl], 'before': sum(1 for s in before if s['role'] == 0xb and s['f'] > -1 and s['f'] != s['h'])}
    res.append(r)
    print(nm, r['g'], 'n8', n8, 'mål', r['before'], '->', r['targets'], 'budget', r['budget'], 'kald', len(F), 'kand', sum(f['cand'] for f in F), 'vurd', sum(f['ev'] for f in F), 'over', sum(f['pass'] for f in F), 'godk', sum(f['acc'] for f in F), err or '', flush=True)
who = [{'name': (cstr(u32(st + 4)) + ' ' + cstr(u32(st + 8))).strip(), 'age': u8(st + 0x18), 'id': s32(st), 'rep': s16(u32(st + 0x61) + 0xd) if u32(st + 0x61) else 0, 'club': cstr(u32(st + 0x39) + 4) if u32(st + 0x39) else '-', 'buyer': cstr(b + 4), 'w': w} for st, b, w in WHO]
sc = [{'name': (cstr(u32(st + 4)) + ' ' + cstr(u32(st + 8))).strip(), 'club': cstr(u32(st + 0x39) + 4) if u32(st + 0x39) else '-', 'age': u8(st + 0x18), 'buyer': cstr(b + 4), 'g': g, 'sc': v, 'thr': t, 'best': bst, 'v52': s32(st + 0x52)} for st, b, g, v, t, bst in SC]
def pn(st): return (cstr(u32(st + 4)) + ' ' + cstr(u32(st + 8))).strip() if st else '-'
pv = [{'name': pn(st), 'buyer': cstr(cl + 4), 'pos': pos, 'mask': mask, 'a4': a4, 'ass': pn(v18), 'assJob': u8(v18 + 0x3d) if v18 else -1, 'o': o} for st, cl, pos, mask, a4, v18, o in PVL]
ju = [{'name': pn(st), 'kind': k, 'hint': h, 'ca': ca, 'pa': pa, 'v': v} for st, k, h, ca, pa, v in JU]
k196 = [{'name': pn(st), 'club': cstr(u32(st + 0x39) + 4) if u32(st + 0x39) else '-', 'age': u8(st + 0x18), 'buyer': cstr(b + 4), 'k': k, 'role': rl} for st, b, k, rl in K196]
def slotI(a, b):
    base = u32(u32(slm + 0xdc) + 9 * s32(b)); return round((a - base) / 0x25)
cands = [{'buyer': cstr(b + 4), 'i': slotI(a, b), 'name': pn(STAFF + 0x6e * sid), 'club': (lambda st: cstr(u32(st + 0x39) + 4) if u32(st + 0x39) else '-')(STAFF + 0x6e * sid), 'r': r} for a, b, sid, r in CA]
json.dump({'cands': cands, 'sorted': SORTED, 'k196': k196, 'res': res, 'who': who, 'sc': sc, 'pv': pv, 'ju': ju, 'pb': {hex(k): v for k, v in PB.items()}, 'miss': {hex(k): v for k, v in MISS.items()}}, open(sys.argv[2], 'w'))
print('miss', {hex(k): v for k, v in MISS.items()})
