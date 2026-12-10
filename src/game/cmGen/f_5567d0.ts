// 0x5567d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t, 68d1f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5567d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5567d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5567d0:
        R.push((R.ebx >>> 0)); // 5567d0: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5567d1: mov ebx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 5567d5: push esi
        R.esi = (((R.ecx + 0x1c) | 0)) | 0; // 5567d6: lea esi, [ecx + 0x1c]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5567d9: mov eax, dword ptr [ebx]
        R.push((R.edi >>> 0)); // 5567db: push edi
        R.edx = (((R.eax * 8) | 0)) | 0; // 5567dc: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5567e3: sub edx, eax
        R.edi = (((R.eax + R.edx * 4) | 0)) | 0; // 5567e5: lea edi, [eax + edx*4]
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 5567e8: mov edx, dword ptr [ecx + 0x14]
        R.eax = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 5567eb: mov eax, dword ptr [esi + 2]
        R.ecx = ((R.esi >>> 0)) | 0; // 5567ee: mov ecx, esi
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 5567f0: add edi, edx
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5567f2: mov dword ptr [esi + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5567f5: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5567fa: test eax, eax
        if (R.zf) { pc = 0x556823; continue; } // 5567fc: je 0x556823
        pc = 0x5567fe; continue;
      case 0x5567fe:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5567fe: mov cl, byte ptr [edi + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 556801: test cl, cl
        if (R.cLE) { pc = 0x556823; continue; } // 556803: jle 0x556823
        pc = 0x556805; continue;
      case 0x556805:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 556805: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 556807: mov edx, dword ptr [ebx]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 556809: cmp ecx, edx
        if (!R.zf) { pc = 0x556818; continue; } // 55680b: jne 0x556818
        pc = 0x55680d; continue;
      case 0x55680d:
        R.push((R.eax >>> 0)); // 55680d: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 55680e: mov ecx, esi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 556810: call 0x68d1f0
        R.m.w8(((R.edi + 0x1c) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x1c) | 0) >>> 0), -1, 8)); // 556815: dec byte ptr [edi + 0x1c]
        pc = 0x556818; continue;
      case 0x556818:
        R.ecx = ((R.esi >>> 0)) | 0; // 556818: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 55681a: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55681f: test eax, eax
        if (!R.zf) { pc = 0x5567fe; continue; } // 556821: jne 0x5567fe
        pc = 0x556823; continue;
      case 0x556823:
        R.edi = (R.pop()) | 0; // 556823: pop edi
        R.esi = (R.pop()) | 0; // 556824: pop esi
        R.ebx = (R.pop()) | 0; // 556825: pop ebx
        return R.ret(1); // 556826: ret 4
      default: throw new Error(`f_5567d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
