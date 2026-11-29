// tr5.mts <datoA> <datoB>: oraklets u24-udløbere (engelske klubber) med status 5 på datoA – hvad de er på datoB (klub, udløb, status, +0x3d)
const R = new URL('../../', import.meta.url).pathname;
const { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } = await import(R + 'scripts/oracle-days');
const { G, getContract } = await import(R + 'src/game/cmMem');
const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
const s8 = (v: number) => (v << 24) >> 24;
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
function info(D: string) {
  const m = loadDaySnap(ix, ix.snaps.find((s: any) => s.iso === D)!) as any;
  const str = (a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
  const S = m.u32(G.STAFF), C = m.u32(G.CLUBS), nS = m.s32(G.STAFF_COUNT) + 30000;
  const out = new Map<number, any>();
  for (let id = 0; id < nS; id++) {
    const st = S + 0x6e * id; if (!m.u32(st + 0x61)) continue; const k = getContract(m, st); if (!k) continue;
    const kc = m.s32(k + 4); if (kc < 0) continue; const eng = str(m.u32(C + 0x245 * kc + 0x53) + 4) === 'England';
    const dob = dayIso(m.s16(st + 0x10), m.u16(st + 0x12));
    const age = 2001 - m.u16(st + 0x12) - (D.slice(5) < dob.slice(5) ? 1 : 0);
    out.set(id, { nm: `${str(m.u32(st + 4))} ${str(m.u32(st + 8))}`.trim(), club: str(m.u32(C + 0x245 * kc + 4)), eng, age, exp: dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)),
      st: m.u8(k + 0x4f) >> 4, b3d: s8(m.u8(k + 0x3d)), b4e: m.u8(k + 0x4e), ca: m.s16(m.u32(st + 0x61) + 5) });
  }
  return out;
}
const A = info(process.argv[2]), B = info(process.argv[3]);
const T: Record<string, number> = {};
for (const [id, a] of A) {
  if (!a.eng || a.age >= 24 || a.exp > '2002-06-30' || (process.env.ST ? a.st !== +process.env.ST : false)) continue;
  const b = B.get(id);
  const k = process.env.REV ? `fra st${b?.st} ${b?.club === a.club ? 'samme' : 'anden'}` : `st${a.st} ${!b ? 'væk' : b.club !== a.club ? 'ny klub' : b.exp > '2002-06-30' ? 'forlænget' : 'udløber'}`;
  T[k] = (T[k] ?? 0) + 1;
  if (process.env.LIST) console.log(a.nm, a.club, a.exp, a.b3d, a.ca, '->', b ? `${b.club} ${b.exp} st${b.st} ${b.b3d} b4e${b.b4e}` : '-');
}
console.log(JSON.stringify(T));
