#!/usr/bin/env python3
"""Unicorn-siden af scripts/cm-media-check.ts: hele cm0102.exe på oraklets hukommelse (øjebliksbillede, ~/cm0102-engine/tools/ct/snapemu.py).
stdin: JSON-liste af {adr, ecx, args, seed, stopAt, pre?}; stdout: [{stop, ret, rands, writes}] – rand(n) 0x90cfc0 krogen giver kontrollens
talrække (tests/helpers/mediaLcg.ts), stopAt = portens første ikke-porterede kald (0 = løb til ende). Skrivningerne rulles tilbage efter hvert kald."""
import json, os, struct, sys
from unicorn import Uc, UC_ARCH_X86, UC_MODE_32, UC_HOOK_CODE, UC_HOOK_MEM_WRITE, UC_HOOK_MEM_INVALID
from unicorn.x86_const import UC_X86_REG_FPCW, UC_X86_REG_ESP, UC_X86_REG_EAX, UC_X86_REG_ECX, UC_X86_REG_EIP, UC_X86_REG_ESI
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
    a = 0x400000 + va; mp(a, max(vs, rs)); mu.mem_write(a, d[ro:ro + min(rs, vs if vs else rs)])
b = open(sys.argv[1], 'rb').read(); o = 0
while o + 8 <= len(b):
    a, n = struct.unpack_from('<II', b, o); o += 8; mp(a, n); mu.mem_write(a, b[o:o + n]); o += n
STACK = 0x0e000000; mp(STACK - 0x100000, 0x100000)
HEAP = 0x60000000; mp(HEAP, 0x1000000)
SENT = 0x0d000000; mp(SENT, 0x1000)
# fs:[0] (SEH-kæden i funktionernes prolog/epilog): unicorn har ingen FS-base i 32 bit – `mov r, fs:[0]` / `mov fs:[0], r` efterlignes
import capstone
from unicorn import x86_const as UX
CS = capstone.Cs(capstone.CS_ARCH_X86, capstone.CS_MODE_32)
FS = [0xffffffff]
def fs_insn(uc, addr):
    i = next(CS.disasm(bytes(uc.mem_read(addr, 16)), addr))
    dst, src = [x.strip() for x in i.op_str.split(',')]
    if i.mnemonic != 'mov': raise RuntimeError('fs: ' + i.mnemonic + ' ' + i.op_str)
    if src.startswith('dword ptr fs:['): uc.reg_write(getattr(UX, 'UC_X86_REG_' + dst.upper()), FS[0])
    elif dst.startswith('dword ptr fs:['): FS[0] = uc.reg_read(getattr(UX, 'UC_X86_REG_' + src.upper()))
    else: raise RuntimeError('fs: ' + i.op_str)
    uc.reg_write(UC_X86_REG_EIP, addr + i.size)
NEW = {0x944e46, 0x944cf1}
STUB = {0x7861e0: 2}
NOP = {0x944cff, 0x90d130, 0x944c9f, 0x5e8290, 0x94627e, 0x944c94}  # 0x944c94 operator delete (bunken er kontrollens egen – frigivelse styrtede unicorn, trin 5a)
def scratch(a): return (STACK - 0x100000 <= a < STACK) or (HEAP <= a < HEAP + 0x1000000) or (SENT <= a < SENT + 0x1000)
st = {}
def u32(a): return struct.unpack('<I', mu.mem_read(a, 4))[0]
def ret_to(uc, eax):
    esp = uc.reg_read(UC_X86_REG_ESP); r = u32(esp)
    uc.reg_write(UC_X86_REG_EAX, eax & 0xffffffff); uc.reg_write(UC_X86_REG_ESP, esp + 4); uc.reg_write(UC_X86_REG_EIP, r)
# PCL=lo-hi (hex): adresser i området logges ([adr, esi, [esp+PCLOFF]]) – fejlsøgning
PCLOFF = int(os.environ.get('PCLOFF', '18'), 16)
PCL = [int(x, 16) for x in os.environ['PCL'].split('-')] if os.environ.get('PCL') else None
# FNS=1: funktionsindgangene, kaldet rammer (fra functions.txt) – til portionsplanen (hvilke af lukningen køres faktisk)
TAIL = int(os.environ.get('TAIL', '0'))  # TAIL=n: de sidste n blokke/instruktioner til stderr (fejlsøgning af tidlig afslutning)
FNSET = set(int(l.split()[0], 16) for l in open('/Users/martinskallerup/cm0102-engine/.bosman-repo/tools/recomp/functions.txt') if l.strip() and not l.startswith('#')) if os.environ.get('FNS') else None
def hook(uc, addr, size, ud):
    if TAIL: st['tail'].append(addr); del st['tail'][:-TAIL]
    if FNSET is not None and addr in FNSET: st['fns'][addr] = st['fns'].get(addr, 0) + 1
    if PCL and PCL[0] <= addr < PCL[1]: st['pcl'].append([addr, uc.reg_read(UC_X86_REG_ESI), u32(uc.reg_read(UC_X86_REG_ESP) + PCLOFF)])
    if addr == SENT: uc.emu_stop(); return
    if mu.mem_read(addr, 1)[0] == 0x64: fs_insn(uc, addr); return
    if addr == st['stopAt']: st['stop'] = addr; uc.emu_stop(); return
    if addr == 0x90cfc0:
        n = struct.unpack('<i', mu.mem_read(uc.reg_read(UC_X86_REG_ESP) + 4, 4))[0]
        st['rands'].append(n)
        st['ra'].append(u32(uc.reg_read(UC_X86_REG_ESP)))
        st['s'] = (st['s'] * 1103515245 + 12345) & 0x7fffffff
        r = 0 if n == 0 else (st['s'] >> 16) % abs(n)
        ret_to(uc, -r if n < 0 else r); return
    if addr in NEW:
        n = u32(uc.reg_read(UC_X86_REG_ESP) + 4); p = st['heap']; st['heap'] += (n + 15) & ~15; mu.mem_write(p, b'\0' * n); ret_to(uc, p); return
    if addr in NOP: ret_to(uc, 0)
    if addr in STUB:
        # grænsen til spillet (0x7861e0 levering → addNews): ikke kørt; modtageren (2. argument) noteres, stakken ryddes som i originalen (ret 8)
        esp = uc.reg_read(UC_X86_REG_ESP); st['deliv'].append(u32(esp + 8)); ret_to(uc, 0); uc.reg_write(UC_X86_REG_ESP, esp + 4 + 4 * STUB[addr])
def wr(uc, acc, addr, size, val, ud):
    st['undo'].append((addr, bytes(mu.mem_read(addr, size))))
    for i in range(size): st['w'].add(addr + i)
mu.hook_add(UC_HOOK_CODE, hook)
mu.hook_add(UC_HOOK_MEM_WRITE, wr)
def bad(uc, acc, addr, size, val, ud): sys.stderr.write('BAD %x eip %x\n' % (addr, uc.reg_read(UC_X86_REG_EIP))); return False
mu.hook_add(UC_HOOK_MEM_INVALID, bad)
out = []
for k in json.load(sys.stdin):
    st.update(tail=[], fns={}, pcl=[], stopAt=k.get('stopAt') or -1, stop=0, rands=[], ra=[], s=k['seed'] & 0x7fffffff, heap=HEAP + 0x1000, undo=[], w=set(), deliv=[])
    pre = [(a, bytes(mu.mem_read(a, 1))) for a, v in k.get('pre', [])]
    for a, v in k.get('pre', []): mu.mem_write(a, bytes([v]))
    esp = STACK - 0x4000
    data = struct.pack('<I', SENT) + b''.join(struct.pack('<I', x & 0xffffffff) for x in k['args'])
    esp -= len(data); mu.mem_write(esp, data)
    mu.reg_write(UC_X86_REG_ESP, esp); mu.reg_write(UC_X86_REG_ECX, k['ecx'] & 0xffffffff)
    # x87-kontrolordet: unicorn starter med 0 (24-bit præcision – 1.45 blev 0x3ff7333340000000, trin 5a); Windows' standard er 0x27f (53 bit)
    mu.reg_write(UC_X86_REG_FPCW, 0x27f)
    try: mu.emu_start(k['adr'], SENT, count=50_000_000)
    except Exception as e: sys.stderr.write('FEJL %x: %s\n' % (k['adr'], e))
    if TAIL: sys.stderr.write('TAIL ' + ' '.join('%x' % a for a in st['tail']) + '\n')
    eax = struct.unpack('<i', struct.pack('<I', mu.reg_read(UC_X86_REG_EAX)))[0]
    writes = sorted([a, mu.mem_read(a, 1)[0]] for a in st['w'] if not scratch(a))
    out.append({'stop': st['stop'], 'ret': None if st['stop'] else eax, 'rands': st['rands'], **({'ra': st['ra']} if os.environ.get('RA') else {}), **({'pcl': st['pcl']} if PCL else {}), **({'fns': {'%x' % a: n for a, n in st['fns'].items()}} if FNSET is not None else {}), 'writes': writes, 'deliv': st['deliv']})
    for a, old in reversed(st['undo']): mu.mem_write(a, old)
    for a, old in pre: mu.mem_write(a, old)
print(json.dumps(out))
