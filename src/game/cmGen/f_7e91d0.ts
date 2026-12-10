// 0x7e91d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t, 68d1f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e91d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e91d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e91d0:
        R.push((R.esi >>> 0)); // 7e91d0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7e91d1: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x7) | 0) >>> 0)) | 0; // 7e91d3: mov eax, dword ptr [esi + 7]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e91d6: test eax, eax
        if (R.zf) { pc = 0x7e920c; continue; } // 7e91d8: je 0x7e920c
        pc = 0x7e91da; continue;
      case 0x7e91da:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 7e91da: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 7e91dd: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x7) | 0) >>> 0)) | 0; // 7e91e0: mov ecx, dword ptr [esi + 7]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7e91e3: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e91e8: test eax, eax
        if (R.zf) { pc = 0x7e920c; continue; } // 7e91ea: je 0x7e920c
        pc = 0x7e91ec; continue;
      case 0x7e91ec:
        R.push((R.edi >>> 0)); // 7e91ec: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7e91ed: mov edi, dword ptr [esp + 0xc]
        pc = 0x7e91f1; continue;
      case 0x7e91f1:
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 7e91f1: cmp dword ptr [eax + 0x1c], edi
        if (!R.zf) { pc = 0x7e91ff; continue; } // 7e91f4: jne 0x7e91ff
        pc = 0x7e91f6; continue;
      case 0x7e91f6:
        R.ecx = (R.m.u32(((R.esi + 0x7) | 0) >>> 0)) | 0; // 7e91f6: mov ecx, dword ptr [esi + 7]
        R.push((R.eax >>> 0)); // 7e91f9: push eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 7e91fa: call 0x68d1f0
        pc = 0x7e91ff; continue;
      case 0x7e91ff:
        R.ecx = (R.m.u32(((R.esi + 0x7) | 0) >>> 0)) | 0; // 7e91ff: mov ecx, dword ptr [esi + 7]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7e9202: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e9207: test eax, eax
        if (!R.zf) { pc = 0x7e91f1; continue; } // 7e9209: jne 0x7e91f1
        pc = 0x7e920b; continue;
      case 0x7e920b:
        R.edi = (R.pop()) | 0; // 7e920b: pop edi
        pc = 0x7e920c; continue;
      case 0x7e920c:
        R.esi = (R.pop()) | 0; // 7e920c: pop esi
        return R.ret(1); // 7e920d: ret 4
      default: throw new Error(`f_7e91d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
