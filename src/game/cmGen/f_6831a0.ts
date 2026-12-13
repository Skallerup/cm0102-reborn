// 0x6831a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cd030=2tc, 600a50=5, 69b790=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6831a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6831a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6831a0:
        R.push((R.esi >>> 0)); // 6831a0: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6831a1: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 6831a5: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6831a6: mov edi, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6831aa: mov eax, dword ptr [esi + 0x57]
        R.m.w32(((R.esi + 0x57) | 0) >>> 0, (R.edi >>> 0)); // 6831ad: mov dword ptr [esi + 0x57], edi
        R.ecx = ((R.eax >>> 0)) | 0; // 6831b0: mov ecx, eax
        R.m.w32(((R.esi + 0x5b) | 0) >>> 0, (R.eax >>> 0)); // 6831b2: mov dword ptr [esi + 0x5b], eax
        R.push((R.ecx >>> 0)); // 6831b5: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6831b6: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 6831bc: push esi
        R.call(0x4cd030, { n: 2, thisEcx: true, calleeClean: true }); // 6831bd: call 0x4cd030
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6831c2: mov eax, dword ptr [0xadadfc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6831c7: test eax, eax
        if (R.zf) { pc = 0x6831d7; continue; } // 6831c9: je 0x6831d7
        pc = 0x6831cb; continue;
      case 0x6831cb:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6831cb: test edi, edi
        if (R.zf) { pc = 0x6831d7; continue; } // 6831cd: je 0x6831d7
        pc = 0x6831cf; continue;
      case 0x6831cf:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6831cf: mov edx, dword ptr [edi]
        R.sub(R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0), 0x0, 32); // 6831d1: cmp dword ptr [eax + edx*4], 0
        if (!R.zf) { pc = 0x6831fe; continue; } // 6831d5: jne 0x6831fe
        pc = 0x6831d7; continue;
      case 0x6831d7:
        R.push(0x0); // 6831d7: push 0
        R.push(0x0); // 6831d9: push 0
        R.push(0x1); // 6831db: push 1
        R.push(0x1); // 6831dd: push 1
        R.push((R.esi >>> 0)); // 6831df: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6831e0: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6831e5: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6831e8: test eax, eax
        if (R.zf) { pc = 0x6831fe; continue; } // 6831ea: je 0x6831fe
        pc = 0x6831ec; continue;
      case 0x6831ec:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 6831ec: mov ecx, dword ptr [0xb67a44]
        R.push(0x0); // 6831f2: push 0
        R.push(0x7); // 6831f4: push 7
        R.push(0x1); // 6831f6: push 1
        R.push((R.esi >>> 0)); // 6831f8: push esi
        R.call(0x69b790, { n: 4, thisEcx: true, calleeClean: true }); // 6831f9: call 0x69b790
        pc = 0x6831fe; continue;
      case 0x6831fe:
        R.edi = (R.pop()) | 0; // 6831fe: pop edi
        R.esi = (R.pop()) | 0; // 6831ff: pop esi
        return R.ret(3); // 683200: ret 0xc
      default: throw new Error(`f_6831a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
