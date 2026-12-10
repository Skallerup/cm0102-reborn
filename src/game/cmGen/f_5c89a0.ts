// 0x5c89a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a7f20=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c89a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c89a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c89a0:
        R.eax = (((R.ecx + 0xb1) | 0)) | 0; // 5c89a0: lea eax, [ecx + 0xb1]
        R.push((R.esi >>> 0)); // 5c89a6: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c89a7: test eax, eax
        if (R.zf) { pc = 0x5c89ec; continue; } // 5c89a9: je 0x5c89ec
        pc = 0x5c89ab; continue;
      case 0x5c89ab:
        R.edx = (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c89ab: movsx edx, byte ptr [esp + 8]
        R.eax = (((R.edx * 8) | 0)) | 0; // 5c89b0: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5c89b7: sub eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5c89b9: lea eax, [eax + eax*2]
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 5c89bc: lea ecx, [ecx + eax*4]
        R.esi = (((R.eax + R.ecx + 0xb1) | 0)) | 0; // 5c89bf: lea esi, [eax + ecx + 0xb1]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5c89c6: mov eax, dword ptr [esp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c89ca: test eax, eax
        if (R.zf) { pc = 0x5c89e1; continue; } // 5c89cc: je 0x5c89e1
        pc = 0x5c89ce; continue;
      case 0x5c89ce:
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5c89ce: mov edx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c89d1: mov eax, dword ptr [eax]
        R.push((R.edx >>> 0)); // 5c89d3: push edx
        R.push((R.eax >>> 0)); // 5c89d4: push eax
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 5c89d5: lea ecx, [esi + 4]
        R.call(0x4a7f20, { n: 2, thisEcx: true, calleeClean: true }); // 5c89d8: call 0x4a7f20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c89dd: test eax, eax
        if (R.zf) { pc = 0x5c89ec; continue; } // 5c89df: je 0x5c89ec
        pc = 0x5c89e1; continue;
      case 0x5c89e1:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x0, 32); // 5c89e1: cmp dword ptr [esi], 0
        if (R.zf) { pc = 0x5c89ec; continue; } // 5c89e4: je 0x5c89ec
        pc = 0x5c89e6; continue;
      case 0x5c89e6:
        R.eax = ((R.esi >>> 0)) | 0; // 5c89e6: mov eax, esi
        R.esi = (R.pop()) | 0; // 5c89e8: pop esi
        return R.ret(2); // 5c89e9: ret 8
      case 0x5c89ec:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c89ec: xor eax, eax
        R.esi = (R.pop()) | 0; // 5c89ee: pop esi
        return R.ret(2); // 5c89ef: ret 8
      default: throw new Error(`f_5c89a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
