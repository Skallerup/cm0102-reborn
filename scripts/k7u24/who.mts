// who.mts <dato> "Fornavn Efternavn" …: oraklets kontrakt (klub, udløb, trupstatus +0x4f>>4, +0x3d, +0x4e) for de navngivne spillere på dagsbilledet
const R = new URL('../../', import.meta.url).pathname;
const { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } = await import(R + 'scripts/oracle-days');
const { G, getContract } = await import(R + 'src/game/cmMem');
const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!; const m = loadDaySnap(ix, ix.snaps.find((s: any) => s.iso === process.argv[2])!) as any;
const str = (a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const s8 = (v: number) => (v << 24) >> 24;
const S = m.u32(G.STAFF), C = m.u32(G.CLUBS), nS = m.s32(G.STAFF_COUNT) + 30000;
const want = new Set(process.argv.slice(3));
for (let id = 0; id < nS; id++) {
  const st = S + 0x6e * id; const nm = `${str(m.u32(st + 4))} ${str(m.u32(st + 8))}`.trim(); if (!want.has(nm)) continue;
  const k = getContract(m, st); const cl = m.u32(st + 0x39) ? str(m.u32(st + 0x39) + 4) : '-';
  if (!k) { console.log(nm, id, cl, 'ingen kontrakt'); continue; }
  const kc = m.s32(k + 4);
  console.log(nm, id, 'klub', cl, '| kklub', kc >= 0 ? str(m.u32(C + 0x245 * kc + 4)) : kc, '| udløb', dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)), 'st', m.u8(k + 0x4f) >> 4, 'b3d', s8(m.u8(k + 0x3d)), 'b4e', m.u8(k + 0x4e), 'ca', m.u32(st + 0x61) ? m.s16(m.u32(st + 0x61) + 5) : -1, 'dob', dayIso(m.s16(st + 0x10), m.u16(st + 0x12)));
}
