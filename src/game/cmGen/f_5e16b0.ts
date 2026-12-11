// 0x5e16b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=262t, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e16b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e16b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5e16b0:
        R.eax = (0) | 0; // 5e16b0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5e16b6: push -1
        R.push(0x95a88e); // 5e16b8: push 0x95a88e
        R.push((R.eax >>> 0)); // 5e16bd: push eax
        /* fs */ // 5e16be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 5e16c5: sub esp, 0x40c
        R.push((R.ebp >>> 0)); // 5e16cb: push ebp
        R.push((R.esi >>> 0)); // 5e16cc: push esi
        R.push((R.edi >>> 0)); // 5e16cd: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 5e16ce: mov esi, ecx
        R.push(0x10); // 5e16d0: push 0x10
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5e16d2: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 5e16d7: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e16d9: add esp, 4
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5e16dc: test ebp, ebp
        if (!R.zf) { pc = 0x5e1712; continue; } // 5e16de: jne 0x5e1712
        pc = 0x5e16e0; continue;
      case 0x5e16e0:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 5e16e0: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x218) | 0)) | 0; // 5e16e4: lea ecx, [esp + 0x218]
        R.push((R.eax >>> 0)); // 5e16eb: push eax
        R.push((R.ecx >>> 0)); // 5e16ec: push ecx
        R.push((R.ebp >>> 0)); // 5e16ed: push ebp
        R.push((R.ebp >>> 0)); // 5e16ee: push ebp
        R.push(0x9cd640); // 5e16ef: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e16f4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e16f9: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5e16fc: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 5e1700: lea eax, [esp + 0x218]
        R.push(0x2bf); // 5e1707: push 0x2bf
        R.push((R.edx >>> 0)); // 5e170c: push edx
        pc = 0x5e1836; continue; // 5e170d: jmp 0x5e1836
      case 0x5e1712:
        R.edi = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 5e1712: mov edi, dword ptr [esp + 0x428]
        R.push((R.ebx >>> 0)); // 5e1719: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5e171a: mov ecx, ebp
        R.edx = (0x4) | 0; // 5e171c: mov edx, 4
        R.eax = (((R.edi * 4 + 0x4) | 0)) | 0; // 5e1721: lea eax, [edi*4 + 4]
        pc = 0x5e1728; continue;
      case 0x5e1728:
        R.ebx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e1728: mov ebx, dword ptr [esi + 0xee]
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 5e172e: add eax, 0xc
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5e1731: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e1734: dec edx
        R.ebx = (R.m.u32(((R.eax + R.ebx + -0xc) | 0) >>> 0)) | 0; // 5e1735: mov ebx, dword ptr [eax + ebx - 0xc]
        R.m.w32(((R.ecx + -0x4) | 0) >>> 0, (R.ebx >>> 0)); // 5e1739: mov dword ptr [ecx - 4], ebx
        if (!R.zf) { pc = 0x5e1728; continue; } // 5e173c: jne 0x5e1728
        pc = 0x5e173e; continue;
      case 0x5e173e:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e173e: mov edx, dword ptr [esi]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5e1740: lea eax, [esp + 0x14]
        R.push(0x0); // 5e1744: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5e1746: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 5e174a: push eax
        R.push((R.ecx >>> 0)); // 5e174b: push ecx
        R.push((R.edi >>> 0)); // 5e174c: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 5e174d: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 5e174f: call dword ptr [edx + 0x3c]
        R.push(0xee); // 5e1752: push 0xee
        R.ebx = ((R.eax >>> 0)) | 0; // 5e1757: mov ebx, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5e1759: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e175e: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5e1761: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e1765: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x0); // 5e1767: mov dword ptr [esp + 0x424], 0
        if (R.zf) { pc = 0x5e17d1; continue; } // 5e1772: je 0x5e17d1
        pc = 0x5e1774; continue;
      case 0x5e1774:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e1774: mov dx, word ptr [esi + 0xd9]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e177b: mov cl, byte ptr [esi + 0x51]
        R.push(0x2); // 5e177e: push 2
        R.push(0x0); // 5e1780: push 0
        R.push(0xffffffff); // 5e1782: push -1
        R.push((R.edx >>> 0)); // 5e1784: push edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e1785: mov edx, dword ptr [esp + 0x24]
        R.push(0x0); // 5e1789: push 0
        R.push(0x4); // 5e178b: push 4
        R.push((R.ecx >>> 0)); // 5e178d: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e178e: mov cx, word ptr [esi + 0x40]
        R.push((R.edx >>> 0)); // 5e1792: push edx
        R.push((R.edi >>> 0)); // 5e1793: push edi
        R.push((R.ecx >>> 0)); // 5e1794: push ecx
        R.edx = (((R.esi + 0xbe) | 0)) | 0; // 5e1795: lea edx, [esi + 0xbe]
        R.ecx = (((R.esi + 0xc5) | 0)) | 0; // 5e179b: lea ecx, [esi + 0xc5]
        R.push((R.edx >>> 0)); // 5e17a1: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e17a2: mov dl, byte ptr [esi + 0xc4]
        R.push((R.ecx >>> 0)); // 5e17a8: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e17a9: mov cl, byte ptr [esi + 0xc3]
        R.push((R.edx >>> 0)); // 5e17af: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e17b0: mov dl, byte ptr [esi + 0xc2]
        R.push((R.ecx >>> 0)); // 5e17b6: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5e17b7: mov ecx, dword ptr [esp + 0x48]
        R.push((R.edx >>> 0)); // 5e17bb: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5e17bc: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 5e17bf: push ecx
        R.push((R.ebx >>> 0)); // 5e17c0: push ebx
        R.push((R.edx >>> 0)); // 5e17c1: push edx
        R.push(0x1); // 5e17c2: push 1
        R.push((R.ebp >>> 0)); // 5e17c4: push ebp
        R.push(0x4); // 5e17c5: push 4
        R.push((R.esi >>> 0)); // 5e17c7: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 5e17c8: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 5e17ca: call 0x68b100
        pc = 0x5e17d3; continue; // 5e17cf: jmp 0x5e17d3
      case 0x5e17d1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e17d1: xor eax, eax
        pc = 0x5e17d3; continue;
      case 0x5e17d3:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5e17d3: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ebp >>> 0)); // 5e17d6: push ebp
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 5e17d7: mov dword ptr [esp + 0x428], 0xffffffff
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 5e17e2: mov dword ptr [ecx + edi*4], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 5e17e5: call 0x9452ca
        R.push((R.ebx >>> 0)); // 5e17ea: push ebx
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 5e17eb: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5e17f0: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e17f3: add esp, 8
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 5e17f6: mov ecx, dword ptr [edx + edi*4]
        R.eax = (((R.edx + R.edi * 4) | 0)) | 0; // 5e17f9: lea eax, [edx + edi*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e17fc: test ecx, ecx
        R.ebx = (R.pop()) | 0; // 5e17fe: pop ebx
        if (!R.zf) { pc = 0x5e186e; continue; } // 5e17ff: jne 0x5e186e
        pc = 0x5e1801; continue;
      case 0x5e1801:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 5e1801: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x318) | 0)) | 0; // 5e1808: lea ecx, [esp + 0x318]
        R.push((R.eax >>> 0)); // 5e180f: push eax
        R.push((R.ecx >>> 0)); // 5e1810: push ecx
        R.push(0x0); // 5e1811: push 0
        R.push(0x0); // 5e1813: push 0
        R.push(0x9cd640); // 5e1815: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e181a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e181f: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 5e1822: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x318) | 0)) | 0; // 5e1829: lea eax, [esp + 0x318]
        R.push(0x2d6); // 5e1830: push 0x2d6
        R.push((R.edx >>> 0)); // 5e1835: push edx
        pc = 0x5e1836; continue;
      case 0x5e1836:
        R.push((R.eax >>> 0)); // 5e1836: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5e1837: call 0x90d130
        R.push((R.eax >>> 0)); // 5e183c: push eax
        R.push(0x9870e8); // 5e183d: push 0x9870e8
        R.push(0xae24d0); // 5e1842: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5e1847: call 0x944c9f
        R.push(0x0); // 5e184c: push 0
        R.push(0xae24d0); // 5e184e: push 0xae24d0
        R.push(0x9870e0); // 5e1853: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5e1858: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e185d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5e1860: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e186a: xor eax, eax
        pc = 0x5e187d; continue; // 5e186c: jmp 0x5e187d
      case 0x5e186e:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 5e186e: mov dword ptr [esi + 0x30], edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e1871: mov ecx, dword ptr [eax]
        R.call(0x684230, { n: 262, thisEcx: true, calleeClean: false }); // 5e1873: call 0x684230
        R.eax = (0x1) | 0; // 5e1878: mov eax, 1
        pc = 0x5e187d; continue;
      case 0x5e187d:
        R.ecx = (R.m.u32(((R.esp + 0x418) | 0) >>> 0)) | 0; // 5e187d: mov ecx, dword ptr [esp + 0x418]
        R.edi = (R.pop()) | 0; // 5e1884: pop edi
        R.esi = (R.pop()) | 0; // 5e1885: pop esi
        R.ebp = (R.pop()) | 0; // 5e1886: pop ebp
        /* fs */ // 5e1887: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 5e188e: add esp, 0x418
        return R.ret(1); // 5e1894: ret 4
      default: throw new Error(`f_5e16b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
