// 0x6d1770 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 717410=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d1770(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d1770;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d1770:
        R.esp = (R.sub((R.esp >>> 0), 0x434, 32)) | 0; // 6d1770: sub esp, 0x434
        R.push((R.ebx >>> 0)); // 6d1776: push ebx
        R.push((R.ebp >>> 0)); // 6d1777: push ebp
        R.push((R.esi >>> 0)); // 6d1778: push esi
        R.esi = (R.m.u32(((R.esp + 0x444) | 0) >>> 0)) | 0; // 6d1779: mov esi, dword ptr [esp + 0x444]
        R.push((R.edi >>> 0)); // 6d1780: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6d1781: xor ebx, ebx
        R.edi = ((R.ecx >>> 0)) | 0; // 6d1783: mov edi, ecx
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 6d1785: cmp esi, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6d1787: mov dword ptr [esp + 0x18], edi
        if (!R.zf) { pc = 0x6d17e9; continue; } // 6d178b: jne 0x6d17e9
        pc = 0x6d178d; continue;
      case 0x6d178d:
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 6d178d: lea eax, [esp + 0x44]
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 6d1791: lea ecx, [esp + 0x144]
        R.push((R.eax >>> 0)); // 6d1798: push eax
        R.push((R.ecx >>> 0)); // 6d1799: push ecx
        R.push((R.ebx >>> 0)); // 6d179a: push ebx
        R.push((R.ebx >>> 0)); // 6d179b: push ebx
        R.push(0xa15884); // 6d179c: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6d17a1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6d17a6: add esp, 0x14
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 6d17a9: lea edx, [esp + 0x44]
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 6d17ad: lea eax, [esp + 0x144]
        R.push(0x4383); // 6d17b4: push 0x4383
        R.push((R.edx >>> 0)); // 6d17b9: push edx
        R.push((R.eax >>> 0)); // 6d17ba: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6d17bb: call 0x90d130
        R.push((R.eax >>> 0)); // 6d17c0: push eax
        R.push(0x9870e8); // 6d17c1: push 0x9870e8
        R.push(0xae24d0); // 6d17c6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6d17cb: call 0x944c9f
        R.push((R.ebx >>> 0)); // 6d17d0: push ebx
        R.push(0xae24d0); // 6d17d1: push 0xae24d0
        R.push(0x9870e0); // 6d17d6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6d17db: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6d17e0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 6d17e3: mov dword ptr [0xb67a34], ebx
        pc = 0x6d17e9; continue;
      case 0x6d17e9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d17e9: mov cl, byte ptr [edi + 0x8ea7]
        R.eax = (((R.esi + 0x7) | 0)) | 0; // 6d17ef: lea eax, [esi + 7]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d17f2: mov byte ptr [esi], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d17f4: mov dl, byte ptr [edi + 0x8ea8]
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d17fa: mov byte ptr [esi + 1], dl
        R.edx = (0x2) | 0; // 6d17fd: mov edx, 2
        pc = 0x6d1802; continue;
      case 0x6d1802:
        R.ecx = (0xb) | 0; // 6d1802: mov ecx, 0xb
        pc = 0x6d1807; continue;
      case 0x6d1807:
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 6d1807: mov byte ptr [eax], 0
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 6d180a: add eax, 6
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6d180d: dec ecx
        if (!R.zf) { pc = 0x6d1807; continue; } // 6d180e: jne 0x6d1807
        pc = 0x6d1810; continue;
      case 0x6d1810:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6d1810: dec edx
        if (!R.zf) { pc = 0x6d1802; continue; } // 6d1811: jne 0x6d1802
        pc = 0x6d1813; continue;
      case 0x6d1813:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 6d1813: mov byte ptr [esp + 0x11], 0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebx >>> 0)); // 6d1818: mov dword ptr [esp + 0x40], ebx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 6d181c: mov dword ptr [esp + 0x34], ebx
        pc = 0x6d1824; continue; // 6d1820: jmp 0x6d1824
      case 0x6d1822:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6d1822: xor ebx, ebx
        pc = 0x6d1824; continue;
      case 0x6d1824:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6d1824: mov byte ptr [esp + 0x14], 0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 6d1829: mov dword ptr [esp + 0x20], ebx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 6d182d: mov dword ptr [esp + 0x38], ebx
        pc = 0x6d1831; continue;
      case 0x6d1831:
        R.eax = (0x38e38e39) | 0; // 6d1831: mov eax, 0x38e38e39
        R.push(0x2); // 6d1836: push 2
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d1838: imul dword ptr [esp + 0x38]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d183c: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6d183e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d1840: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d1843: add edx, eax
        R.eax = (0x2aaaaaab) | 0; // 6d1845: mov eax, 0x2aaaaaab
        R.ebx = ((R.edx >>> 0)) | 0; // 6d184a: mov ebx, edx
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d184c: imul dword ptr [esp + 0x3c]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d1850: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 6d1852: mov ecx, edx
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6d1854: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6d1858: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d185b: add edx, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d185d: inc bl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d185f: inc dl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d1861: mov byte ptr [esp + 0x17], bl
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d1865: mov byte ptr [esp + 0x16], dl
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6d1869: mov edx, dword ptr [esp + 0x44]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d186d: add eax, edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6d186f: mov edx, dword ptr [esp + 0x1c]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d1873: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6d1876: lea ecx, [eax + eax*8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d1879: xor eax, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6d187b: mov dword ptr [esp + 0x2c], eax
        R.esi = (((R.edx + R.ecx * 2 + 0x215e) | 0)) | 0; // 6d187f: lea esi, [edx + ecx*2 + 0x215e]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6d1886: mov dword ptr [esp + 0x30], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 6d188a: mov dword ptr [esp + 0x20], esi
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d188e: mov byte ptr [esp + 0x34], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d1892: call 0x90cfc0
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d1897: movsx ebp, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d189a: add esp, 4
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d189d: mov byte ptr [esp + 0x15], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d18a1: mov cl, byte ptr [esi + ebp + 0x58]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6d18a5: mov byte ptr [esp + 0x10], 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d18aa: test cl, cl
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 6d18ac: mov dword ptr [esp + 0x24], ebp
        if (R.cLE) { pc = 0x6d1a78; continue; } // 6d18b0: jle 0x6d1a78
        pc = 0x6d18b6; continue;
      case 0x6d18b6:
        R.edx = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d18b6: movsx edx, byte ptr [esp + 0x10]
        R.ecx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 6d18bb: lea ecx, [ebp + ebp*4]
        R.ecx = (((R.ebp + R.ecx * 2) | 0)) | 0; // 6d18bf: lea ecx, [ebp + ecx*2]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d18c3: add edx, ecx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6d18c5: mov dword ptr [esp + 0x3c], ecx
        R.edi = (R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0)) | 0; // 6d18c9: mov edi, dword ptr [esi + edx*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d18cc: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d18cf: test al, al
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d18d1: mov byte ptr [esp + 0x17], al
        if (!R.cL) { pc = 0x6d193f; continue; } // 6d18d5: jge 0x6d193f
        pc = 0x6d18d7; continue;
      case 0x6d18d7:
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 6d18d7: lea eax, [esp + 0x144]
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 6d18de: lea ecx, [esp + 0x44]
        R.push((R.eax >>> 0)); // 6d18e2: push eax
        R.push((R.ecx >>> 0)); // 6d18e3: push ecx
        R.push(0x0); // 6d18e4: push 0
        R.push(0x0); // 6d18e6: push 0
        R.push(0xa15884); // 6d18e8: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6d18ed: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6d18f2: add esp, 0x14
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 6d18f5: lea edx, [esp + 0x144]
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 6d18fc: lea eax, [esp + 0x44]
        R.push(0x43a7); // 6d1900: push 0x43a7
        R.push((R.edx >>> 0)); // 6d1905: push edx
        R.push((R.eax >>> 0)); // 6d1906: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6d1907: call 0x90d130
        R.push((R.eax >>> 0)); // 6d190c: push eax
        R.push(0x9870e8); // 6d190d: push 0x9870e8
        R.push(0xae24d0); // 6d1912: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6d1917: call 0x944c9f
        R.push(0x0); // 6d191c: push 0
        R.push(0xae24d0); // 6d191e: push 0xae24d0
        R.push(0x9870e0); // 6d1923: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6d1928: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6d192d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6d1930: mov dword ptr [0xb67a34], 0
        pc = 0x6d1a5e; continue; // 6d193a: jmp 0x6d1a5e
      case 0x6d193f:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d193f: mov edx, dword ptr [esp + 0x18]
        R.sub((R.edi >>> 0), R.m.u32(((R.edx + 0xf582) | 0) >>> 0), 32); // 6d1943: cmp edi, dword ptr [edx + 0xf582]
        if (!R.zf) { pc = 0x6d1985; continue; } // 6d1949: jne 0x6d1985
        pc = 0x6d194b; continue;
      case 0x6d194b:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d194b: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d194e: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 6d1950: mov ecx, dword ptr [esp + 0x448]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1957: mov dl, byte ptr [esp + 0x12]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6d195b: lea eax, [eax + eax*2]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 6d195e: lea esi, [ecx + eax*2]
        R.ecx = ((R.edi >>> 0)) | 0; // 6d1961: mov ecx, edi
        R.m.w8(((R.esi + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d1963: mov byte ptr [esi + 2], bl
        R.m.w8(((R.esi + 0x3) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d1966: mov byte ptr [esi + 3], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1969: mov al, byte ptr [edi]
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d196b: mov byte ptr [esi + 4], al
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d196e: call 0x717410
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d1973: mov word ptr [esi + 5], ax
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, 0x1); // 6d1977: mov byte ptr [esi + 7], 1
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x1); // 6d197b: mov byte ptr [esp + 0x2c], 1
        pc = 0x6d1a5a; continue; // 6d1980: jmp 0x6d1a5a
      case 0x6d1985:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6d1985: xor ebp, ebp
        pc = 0x6d1987; continue;
      case 0x6d1987:
        R.push(0x3); // 6d1987: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d1989: call 0x90cfc0
        R.push(0x3); // 6d198e: push 3
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6d1990: mov bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d1992: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6d1997: mov edx, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d199b: add esp, 8
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6d199e: mov cl, al
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6d19a0: inc ebp
        R.esi = (R.m.u32(((R.edx + 0xf582) | 0) >>> 0)) | 0; // 6d19a1: mov esi, dword ptr [edx + 0xf582]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d19a7: mov byte ptr [esp + 0x16], cl
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6d19ab: test esi, esi
        if (R.zf) { pc = 0x6d19d4; continue; } // 6d19ad: je 0x6d19d4
        pc = 0x6d19af; continue;
      case 0x6d19af:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d19af: mov al, byte ptr [esp + 0x11]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d19b3: mov dl, byte ptr [esi + 0x102]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6d19b9: cmp dl, al
        if (!R.zf) { pc = 0x6d19d4; continue; } // 6d19bb: jne 0x6d19d4
        pc = 0x6d19bd; continue;
      case 0x6d19bd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d19bd: mov dl, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d19c1: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6d19c7: cmp al, dl
        if (!R.zf) { pc = 0x6d19d4; continue; } // 6d19c9: jne 0x6d19d4
        pc = 0x6d19cb; continue;
      case 0x6d19cb:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6d19cb: cmp bl, 1
        if (!R.zf) { pc = 0x6d19d4; continue; } // 6d19ce: jne 0x6d19d4
        pc = 0x6d19d0; continue;
      case 0x6d19d0:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6d19d0: cmp cl, bl
        if (R.zf) { pc = 0x6d1987; continue; } // 6d19d2: je 0x6d1987
        pc = 0x6d19d4; continue;
      case 0x6d19d4:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d19d4: movsx eax, bl
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d19d7: movsx edx, cl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6d19da: lea eax, [eax + eax*2]
        R.edx = (((R.esp + R.edx + 0x28) | 0)) | 0; // 6d19dd: lea edx, [esp + edx + 0x28]
        R.esi = (((R.m.u8(((R.edx + R.eax) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d19e1: movsx esi, byte ptr [edx + eax]
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d19e5: movsx edx, bp
        R.eax = (0x51eb851f) | 0; // 6d19e8: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d19ed: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 6d19ef: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 6d19f2: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d19f4: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d19f7: add edx, eax
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 6d19f9: cmp esi, edx
        if (!R.cLE) { pc = 0x6d1987; continue; } // 6d19fb: jg 0x6d1987
        pc = 0x6d19fd; continue;
      case 0x6d19fd:
        R.eax = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d19fd: movsx eax, byte ptr [esp + 0x17]
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.esp + 0x3c) | 0) >>> 0), 32)) | 0; // 6d1a02: add eax, dword ptr [esp + 0x3c]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6d1a06: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 6d1a09: mov eax, dword ptr [esp + 0x448]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 6d1a10: lea esi, [eax + edx*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1a13: mov al, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6d1a17: mov dl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d1a19: add dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6d1a1b: dec dl
        R.m.w8(((R.esi + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d1a1d: mov byte ptr [esi + 2], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1a20: mov dl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d1a24: add cl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6d1a26: dec cl
        R.m.w8(((R.esi + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d1a28: mov byte ptr [esi + 3], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1a2b: mov al, byte ptr [edi]
        R.ecx = ((R.edi >>> 0)) | 0; // 6d1a2d: mov ecx, edi
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d1a2f: mov byte ptr [esi + 4], al
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d1a32: call 0x717410
        R.edx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d1a37: movsx edx, byte ptr [esp + 0x16]
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d1a3c: mov word ptr [esi + 5], ax
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6d1a40: mov ebp, dword ptr [esp + 0x24]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d1a44: movsx eax, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1a47: mov bl, byte ptr [esp + 0x13]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, 0x1); // 6d1a4b: mov byte ptr [esi + 7], 1
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6d1a4f: lea ecx, [eax + eax*2]
        R.eax = (((R.esp + R.edx + 0x28) | 0)) | 0; // 6d1a52: lea eax, [esp + edx + 0x28]
        R.m.w8(((R.eax + R.ecx) | 0) >>> 0, 0x1); // 6d1a56: mov byte ptr [eax + ecx], 1
        pc = 0x6d1a5a; continue;
      case 0x6d1a5a:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6d1a5a: mov esi, dword ptr [esp + 0x1c]
        pc = 0x6d1a5e; continue;
      case 0x6d1a5e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1a5e: mov al, byte ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1a62: mov cl, byte ptr [esi + ebp + 0x58]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d1a66: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d1a68: cmp al, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d1a6a: mov byte ptr [esp + 0x10], al
        if (R.cL) { pc = 0x6d18b6; continue; } // 6d1a6e: jl 0x6d18b6
        pc = 0x6d1a74; continue;
      case 0x6d1a74:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1a74: mov al, byte ptr [esp + 0x15]
        pc = 0x6d1a78; continue;
      case 0x6d1a78:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6d1a78: xor ecx, ecx
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6d1a7a: mov byte ptr [esp + 0x10], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d1a7f: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d1a81: sete cl
        R.ebp = ((R.ecx >>> 0)) | 0; // 6d1a84: mov ebp, ecx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebp >>> 0)); // 6d1a86: mov dword ptr [esp + 0x3c], ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1a8a: mov al, byte ptr [esi + ebp + 0x58]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d1a8e: test al, al
        if (R.cLE) { pc = 0x6d1c5a; continue; } // 6d1a90: jle 0x6d1c5a
        pc = 0x6d1a96; continue;
      case 0x6d1a96:
        R.eax = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d1a96: movsx eax, byte ptr [esp + 0x10]
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 6d1a9b: lea edx, [ebp + ebp*4]
        R.ecx = (((R.ebp + R.edx * 2) | 0)) | 0; // 6d1a9f: lea ecx, [ebp + edx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d1aa3: add eax, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6d1aa5: mov dword ptr [esp + 0x24], ecx
        R.edi = (R.m.u32(((R.esi + R.eax * 4) | 0) >>> 0)) | 0; // 6d1aa9: mov edi, dword ptr [esi + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1aac: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d1aaf: test al, al
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d1ab1: mov byte ptr [esp + 0x15], al
        if (!R.cL) { pc = 0x6d1b25; continue; } // 6d1ab5: jge 0x6d1b25
        pc = 0x6d1ab7; continue;
      case 0x6d1ab7:
        R.ecx = (((R.esp + 0x244) | 0)) | 0; // 6d1ab7: lea ecx, [esp + 0x244]
        R.edx = (((R.esp + 0x344) | 0)) | 0; // 6d1abe: lea edx, [esp + 0x344]
        R.push((R.ecx >>> 0)); // 6d1ac5: push ecx
        R.push((R.edx >>> 0)); // 6d1ac6: push edx
        R.push(0x0); // 6d1ac7: push 0
        R.push(0x0); // 6d1ac9: push 0
        R.push(0xa15884); // 6d1acb: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6d1ad0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6d1ad5: add esp, 0x14
        R.eax = (((R.esp + 0x244) | 0)) | 0; // 6d1ad8: lea eax, [esp + 0x244]
        R.ecx = (((R.esp + 0x344) | 0)) | 0; // 6d1adf: lea ecx, [esp + 0x344]
        R.push(0x43d0); // 6d1ae6: push 0x43d0
        R.push((R.eax >>> 0)); // 6d1aeb: push eax
        R.push((R.ecx >>> 0)); // 6d1aec: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6d1aed: call 0x90d130
        R.push((R.eax >>> 0)); // 6d1af2: push eax
        R.push(0x9870e8); // 6d1af3: push 0x9870e8
        R.push(0xae24d0); // 6d1af8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6d1afd: call 0x944c9f
        R.push(0x0); // 6d1b02: push 0
        R.push(0xae24d0); // 6d1b04: push 0xae24d0
        R.push(0x9870e0); // 6d1b09: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6d1b0e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6d1b13: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6d1b16: mov dword ptr [0xb67a34], 0
        pc = 0x6d1c44; continue; // 6d1b20: jmp 0x6d1c44
      case 0x6d1b25:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d1b25: mov edx, dword ptr [esp + 0x18]
        R.sub((R.edi >>> 0), R.m.u32(((R.edx + 0xf582) | 0) >>> 0), 32); // 6d1b29: cmp edi, dword ptr [edx + 0xf582]
        if (!R.zf) { pc = 0x6d1b6b; continue; } // 6d1b2f: jne 0x6d1b6b
        pc = 0x6d1b31; continue;
      case 0x6d1b31:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d1b31: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d1b34: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 6d1b36: mov ecx, dword ptr [esp + 0x448]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1b3d: mov dl, byte ptr [esp + 0x12]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6d1b41: lea eax, [eax + eax*2]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 6d1b44: lea esi, [ecx + eax*2]
        R.ecx = ((R.edi >>> 0)) | 0; // 6d1b47: mov ecx, edi
        R.m.w8(((R.esi + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d1b49: mov byte ptr [esi + 2], bl
        R.m.w8(((R.esi + 0x3) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d1b4c: mov byte ptr [esi + 3], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1b4f: mov al, byte ptr [edi]
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d1b51: mov byte ptr [esi + 4], al
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d1b54: call 0x717410
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d1b59: mov word ptr [esi + 5], ax
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, 0x1); // 6d1b5d: mov byte ptr [esi + 7], 1
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x1); // 6d1b61: mov byte ptr [esp + 0x2c], 1
        pc = 0x6d1c40; continue; // 6d1b66: jmp 0x6d1c40
      case 0x6d1b6b:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6d1b6b: xor ebp, ebp
        pc = 0x6d1b6d; continue;
      case 0x6d1b6d:
        R.push(0x3); // 6d1b6d: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d1b6f: call 0x90cfc0
        R.push(0x3); // 6d1b74: push 3
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6d1b76: mov bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d1b78: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6d1b7d: mov edx, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d1b81: add esp, 8
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6d1b84: mov cl, al
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6d1b86: inc ebp
        R.esi = (R.m.u32(((R.edx + 0xf582) | 0) >>> 0)) | 0; // 6d1b87: mov esi, dword ptr [edx + 0xf582]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d1b8d: mov byte ptr [esp + 0x16], cl
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6d1b91: test esi, esi
        if (R.zf) { pc = 0x6d1bba; continue; } // 6d1b93: je 0x6d1bba
        pc = 0x6d1b95; continue;
      case 0x6d1b95:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1b95: mov al, byte ptr [esp + 0x11]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1b99: mov dl, byte ptr [esi + 0x102]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6d1b9f: cmp dl, al
        if (!R.zf) { pc = 0x6d1bba; continue; } // 6d1ba1: jne 0x6d1bba
        pc = 0x6d1ba3; continue;
      case 0x6d1ba3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1ba3: mov dl, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1ba7: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6d1bad: cmp al, dl
        if (!R.zf) { pc = 0x6d1bba; continue; } // 6d1baf: jne 0x6d1bba
        pc = 0x6d1bb1; continue;
      case 0x6d1bb1:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6d1bb1: cmp bl, 1
        if (!R.zf) { pc = 0x6d1bba; continue; } // 6d1bb4: jne 0x6d1bba
        pc = 0x6d1bb6; continue;
      case 0x6d1bb6:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6d1bb6: cmp cl, bl
        if (R.zf) { pc = 0x6d1b6d; continue; } // 6d1bb8: je 0x6d1b6d
        pc = 0x6d1bba; continue;
      case 0x6d1bba:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d1bba: movsx eax, bl
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d1bbd: movsx edx, cl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6d1bc0: lea eax, [eax + eax*2]
        R.edx = (((R.esp + R.edx + 0x28) | 0)) | 0; // 6d1bc3: lea edx, [esp + edx + 0x28]
        R.esi = (((R.m.u8(((R.edx + R.eax) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d1bc7: movsx esi, byte ptr [edx + eax]
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d1bcb: movsx edx, bp
        R.eax = (0x51eb851f) | 0; // 6d1bce: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d1bd3: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 6d1bd5: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 6d1bd8: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d1bda: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d1bdd: add edx, eax
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 6d1bdf: cmp esi, edx
        if (!R.cLE) { pc = 0x6d1b6d; continue; } // 6d1be1: jg 0x6d1b6d
        pc = 0x6d1be3; continue;
      case 0x6d1be3:
        R.eax = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d1be3: movsx eax, byte ptr [esp + 0x15]
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32)) | 0; // 6d1be8: add eax, dword ptr [esp + 0x24]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6d1bec: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 6d1bef: mov eax, dword ptr [esp + 0x448]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 6d1bf6: lea esi, [eax + edx*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1bf9: mov al, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6d1bfd: mov dl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d1bff: add dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6d1c01: dec dl
        R.m.w8(((R.esi + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d1c03: mov byte ptr [esi + 2], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1c06: mov dl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d1c0a: add cl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6d1c0c: dec cl
        R.m.w8(((R.esi + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d1c0e: mov byte ptr [esi + 3], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1c11: mov al, byte ptr [edi]
        R.ecx = ((R.edi >>> 0)) | 0; // 6d1c13: mov ecx, edi
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d1c15: mov byte ptr [esi + 4], al
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d1c18: call 0x717410
        R.edx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d1c1d: movsx edx, byte ptr [esp + 0x16]
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d1c22: mov word ptr [esi + 5], ax
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6d1c26: mov ebp, dword ptr [esp + 0x3c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d1c2a: movsx eax, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1c2d: mov bl, byte ptr [esp + 0x13]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, 0x1); // 6d1c31: mov byte ptr [esi + 7], 1
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6d1c35: lea ecx, [eax + eax*2]
        R.eax = (((R.esp + R.edx + 0x28) | 0)) | 0; // 6d1c38: lea eax, [esp + edx + 0x28]
        R.m.w8(((R.eax + R.ecx) | 0) >>> 0, 0x1); // 6d1c3c: mov byte ptr [eax + ecx], 1
        pc = 0x6d1c40; continue;
      case 0x6d1c40:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6d1c40: mov esi, dword ptr [esp + 0x1c]
        pc = 0x6d1c44; continue;
      case 0x6d1c44:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1c44: mov al, byte ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1c48: mov cl, byte ptr [esi + ebp + 0x58]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d1c4c: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d1c4e: cmp al, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d1c50: mov byte ptr [esp + 0x10], al
        if (R.cL) { pc = 0x6d1a96; continue; } // 6d1c54: jl 0x6d1a96
        pc = 0x6d1c5a; continue;
      case 0x6d1c5a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1c5a: mov al, byte ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6d1c5e: mov esi, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6d1c62: mov edx, dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d1c66: inc al
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6d1c68: inc esi
        R.edx = (R.add((R.edx >>> 0), 0x24, 32)) | 0; // 6d1c69: add edx, 0x24
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6d1c6c: cmp al, 0xc
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d1c6e: mov byte ptr [esp + 0x14], al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 6d1c72: mov dword ptr [esp + 0x20], esi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 6d1c76: mov dword ptr [esp + 0x38], edx
        if (R.cL) { pc = 0x6d1831; continue; } // 6d1c7a: jl 0x6d1831
        pc = 0x6d1c80; continue;
      case 0x6d1c80:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1c80: mov al, byte ptr [esp + 0x11]
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6d1c84: mov esi, dword ptr [esp + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6d1c88: mov edx, dword ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d1c8c: inc al
        R.esi = (R.add((R.esi >>> 0), 0x1b, 32)) | 0; // 6d1c8e: add esi, 0x1b
        R.edx = (R.add((R.edx >>> 0), 0xc, 32)) | 0; // 6d1c91: add edx, 0xc
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6d1c94: cmp al, 9
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d1c96: mov byte ptr [esp + 0x11], al
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.esi >>> 0)); // 6d1c9a: mov dword ptr [esp + 0x34], esi
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 6d1c9e: mov dword ptr [esp + 0x40], edx
        if (R.cL) { pc = 0x6d1822; continue; } // 6d1ca2: jl 0x6d1822
        pc = 0x6d1ca8; continue;
      case 0x6d1ca8:
        R.edi = (R.pop()) | 0; // 6d1ca8: pop edi
        R.esi = (R.pop()) | 0; // 6d1ca9: pop esi
        R.ebp = (R.pop()) | 0; // 6d1caa: pop ebp
        R.ebx = (R.pop()) | 0; // 6d1cab: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x434, 32)) | 0; // 6d1cac: add esp, 0x434
        return R.ret(1); // 6d1cb2: ret 4
      default: throw new Error(`f_6d1770: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
