// 0x8c1780 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 540a50=3, 5e8290=9, 68d1b0=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c1780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c1780;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c1780:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8c1780: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 8c1786: push ebx
        R.push((R.esi >>> 0)); // 8c1787: push esi
        R.push((R.edi >>> 0)); // 8c1788: push edi
        R.edi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 8c1789: mov edi, dword ptr [esp + 0x210]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c1790: xor bl, bl
        R.esi = ((R.ecx >>> 0)) | 0; // 8c1792: mov esi, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c1794: test edi, edi
        if (!R.zf) { pc = 0x8c1802; continue; } // 8c1796: jne 0x8c1802
        pc = 0x8c1798; continue;
      case 0x8c1798:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8c1798: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 8c179c: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 8c17a3: push eax
        R.push((R.ecx >>> 0)); // 8c17a4: push ecx
        R.push((R.edi >>> 0)); // 8c17a5: push edi
        R.push((R.edi >>> 0)); // 8c17a6: push edi
        R.push(0xa8d514); // 8c17a7: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c17ac: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c17b1: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 8c17b4: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 8c17b8: lea eax, [esp + 0x10c]
        R.push(0xc04); // 8c17bf: push 0xc04
        R.push((R.edx >>> 0)); // 8c17c4: push edx
        R.push((R.eax >>> 0)); // 8c17c5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8c17c6: call 0x90d130
        R.push((R.eax >>> 0)); // 8c17cb: push eax
        R.push(0x9870e8); // 8c17cc: push 0x9870e8
        R.push(0xae24d0); // 8c17d1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8c17d6: call 0x944c9f
        R.push((R.edi >>> 0)); // 8c17db: push edi
        R.push(0xae24d0); // 8c17dc: push 0xae24d0
        R.push(0x9870e0); // 8c17e1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8c17e6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8c17eb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 8c17ee: mov dword ptr [0xb67a34], edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c17f4: xor al, al
        R.edi = (R.pop()) | 0; // 8c17f6: pop edi
        R.esi = (R.pop()) | 0; // 8c17f7: pop esi
        R.ebx = (R.pop()) | 0; // 8c17f8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8c17f9: add esp, 0x200
        return R.ret(1); // 8c17ff: ret 4
      case 0x8c1802:
        R.push((R.ebp >>> 0)); // 8c1802: push ebp
        R.push(0x1); // 8c1803: push 1
        R.push(0x0); // 8c1805: push 0
        R.push((R.edi >>> 0)); // 8c1807: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 8c1808: call 0x540a50
        R.ecx = (R.m.u32(((R.esi + 0x92e) | 0) >>> 0)) | 0; // 8c180d: mov ecx, dword ptr [esi + 0x92e]
        R.esi = (R.add((R.esi >>> 0), 0x92c, 32)) | 0; // 8c1813: add esi, 0x92c
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c1819: add esp, 0xc
        R.ebp = ((R.eax >>> 0)) | 0; // 8c181c: mov ebp, eax
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c181e: mov dword ptr [esi + 0xa], ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 8c1821: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c1823: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1828: test eax, eax
        if (R.zf) { pc = 0x8c185a; continue; } // 8c182a: je 0x8c185a
        pc = 0x8c182c; continue;
      case 0x8c182c:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c182c: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c182e: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c1834: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c1837: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c183a: lea eax, [eax + eax*4]
        R.eax = (R.m.u32(((R.ecx + R.eax * 2 + 0x39) | 0) >>> 0)) | 0; // 8c183d: mov eax, dword ptr [ecx + eax*2 + 0x39]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8c1841: cmp eax, edi
        if (R.zf) { pc = 0x8c184d; continue; } // 8c1843: je 0x8c184d
        pc = 0x8c1845; continue;
      case 0x8c1845:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8c1845: cmp eax, ebp
        if (!R.zf) { pc = 0x8c184f; continue; } // 8c1847: jne 0x8c184f
        pc = 0x8c1849; continue;
      case 0x8c1849:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8c1849: test ebp, ebp
        if (R.zf) { pc = 0x8c184f; continue; } // 8c184b: je 0x8c184f
        pc = 0x8c184d; continue;
      case 0x8c184d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c184d: inc bl
        pc = 0x8c184f; continue;
      case 0x8c184f:
        R.ecx = ((R.esi >>> 0)) | 0; // 8c184f: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c1851: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1856: test eax, eax
        if (!R.zf) { pc = 0x8c182c; continue; } // 8c1858: jne 0x8c182c
        pc = 0x8c185a; continue;
      case 0x8c185a:
        R.ebp = (R.pop()) | 0; // 8c185a: pop ebp
        R.edi = (R.pop()) | 0; // 8c185b: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8c185c: mov al, bl
        R.esi = (R.pop()) | 0; // 8c185e: pop esi
        R.ebx = (R.pop()) | 0; // 8c185f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8c1860: add esp, 0x200
        return R.ret(1); // 8c1866: ret 4
      default: throw new Error(`f_8c1780: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
