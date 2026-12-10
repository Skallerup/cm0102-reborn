// 0x8c6db0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cc9e0=2tc, 4cf5a0=1tc, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c6db0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c6db0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c6db0:
        R.push((R.esi >>> 0)); // 8c6db0: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8c6db1: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 8c6db5: push edi
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c6db6: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6db9: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c6dbc: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6dbf: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c6dc2: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c6dc7: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c6dca: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c6dcb: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c6dd1: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6dd6: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c6dd8: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c6df7; continue; } // 8c6ddd: je 0x8c6df7
        pc = 0x8c6ddf; continue;
      case 0x8c6ddf:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c6ddf: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c6de2: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c6de8: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c6deb: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c6dee: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c6df0: add ecx, eax
        R.edi = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c6df2: lea edi, [ecx + edx*4]
        pc = 0x8c6df9; continue; // 8c6df5: jmp 0x8c6df9
      case 0x8c6df7:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8c6df7: xor edi, edi
        pc = 0x8c6df9; continue;
      case 0x8c6df9:
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c6df9: mov edx, dword ptr [esi + 8]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c6dfc: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c6dff: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8c6e05: push edx
        R.push((R.eax >>> 0)); // 8c6e06: push eax
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 8c6e07: call 0x4cc9e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6e0c: test eax, eax
        if (R.zf) { pc = 0x8c6e14; continue; } // 8c6e0e: je 0x8c6e14
        pc = 0x8c6e10; continue;
      case 0x8c6e10:
        R.m.w8(((R.eax + 0x50) | 0) >>> 0, 0x4); // 8c6e10: mov byte ptr [eax + 0x50], 4
        pc = 0x8c6e14; continue;
      case 0x8c6e14:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c6e14: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6e17: test eax, eax
        if (R.zf) { pc = 0x8c6e52; continue; } // 8c6e19: je 0x8c6e52
        pc = 0x8c6e1b; continue;
      case 0x8c6e1b:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c6e1b: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c6e1e: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c6e21: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c6e24: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6e29: test eax, eax
        if (R.zf) { pc = 0x8c6e52; continue; } // 8c6e2b: je 0x8c6e52
        pc = 0x8c6e2d; continue;
      case 0x8c6e2d:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c6e2d: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c6e2f: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c6e31: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8c6e37: push edx
        R.push((R.eax >>> 0)); // 8c6e38: push eax
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 8c6e39: call 0x4cc9e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6e3e: test eax, eax
        if (R.zf) { pc = 0x8c6e46; continue; } // 8c6e40: je 0x8c6e46
        pc = 0x8c6e42; continue;
      case 0x8c6e42:
        R.m.w8(((R.eax + 0x50) | 0) >>> 0, 0x4); // 8c6e42: mov byte ptr [eax + 0x50], 4
        pc = 0x8c6e46; continue;
      case 0x8c6e46:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c6e46: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c6e49: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6e4e: test eax, eax
        if (!R.zf) { pc = 0x8c6e2d; continue; } // 8c6e50: jne 0x8c6e2d
        pc = 0x8c6e52; continue;
      case 0x8c6e52:
        R.edi = (R.pop()) | 0; // 8c6e52: pop edi
        R.esi = (R.pop()) | 0; // 8c6e53: pop esi
        return R.ret(1); // 8c6e54: ret 4
      default: throw new Error(`f_8c6db0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
