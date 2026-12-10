// 0x93c5e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9445d0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93c5e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93c5e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93c5e0:
        R.push((R.esi >>> 0)); // 93c5e0: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 93c5e1: mov esi, dword ptr [esp + 8]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 93c5e5: test esi, esi
        if (R.zf) { pc = 0x93c66f; continue; } // 93c5e7: je 0x93c66f
        pc = 0x93c5ed; continue;
      case 0x93c5ed:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93c5ed: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esi + 0x4c) | 0) >>> 0)) | 0; // 93c5ef: mov ecx, dword ptr [esi + 0x4c]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x54) | 0) >>> 0), 32); // 93c5f2: cmp ecx, dword ptr [eax + 0x54]
        if (!R.zf) { pc = 0x93c603; continue; } // 93c5f5: jne 0x93c603
        pc = 0x93c5f7; continue;
      case 0x93c5f7:
        R.m.w32(((R.eax + 0x84) | 0) >>> 0, 0x1); // 93c5f7: mov dword ptr [eax + 0x84], 1
        pc = 0x93c60d; continue; // 93c601: jmp 0x93c60d
      case 0x93c603:
        R.push((R.ecx >>> 0)); // 93c603: push ecx
        R.push((R.eax >>> 0)); // 93c604: push eax
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 93c605: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93c60a: add esp, 8
        pc = 0x93c60d; continue;
      case 0x93c60d:
        R.eax = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 93c60d: mov eax, dword ptr [esi + 0x38]
        R.ecx = (((R.esi + 0x12) | 0)) | 0; // 93c610: lea ecx, [esi + 0x12]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 93c613: cmp eax, ecx
        if (R.zf) { pc = 0x93c623; continue; } // 93c615: je 0x93c623
        pc = 0x93c617; continue;
      case 0x93c617:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93c617: mov edx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 93c619: push eax
        R.push((R.edx >>> 0)); // 93c61a: push edx
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 93c61b: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93c620: add esp, 8
        pc = 0x93c623; continue;
      case 0x93c623:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93c623: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esi + 0x60) | 0) >>> 0)) | 0; // 93c625: mov ecx, dword ptr [esi + 0x60]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x5c) | 0) >>> 0), 32); // 93c628: cmp ecx, dword ptr [eax + 0x5c]
        if (!R.zf) { pc = 0x93c639; continue; } // 93c62b: jne 0x93c639
        pc = 0x93c62d; continue;
      case 0x93c62d:
        R.m.w32(((R.eax + 0x8c) | 0) >>> 0, 0x1); // 93c62d: mov dword ptr [eax + 0x8c], 1
        pc = 0x93c643; continue; // 93c637: jmp 0x93c643
      case 0x93c639:
        R.push((R.ecx >>> 0)); // 93c639: push ecx
        R.push((R.eax >>> 0)); // 93c63a: push eax
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 93c63b: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93c640: add esp, 8
        pc = 0x93c643; continue;
      case 0x93c643:
        R.eax = (R.m.u32(((R.esi + 0x54) | 0) >>> 0)) | 0; // 93c643: mov eax, dword ptr [esi + 0x54]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93c646: mov ecx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 93c648: push eax
        R.push((R.ecx >>> 0)); // 93c649: push ecx
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 93c64a: call 0x9445d0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93c64f: mov eax, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93c651: add esp, 8
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0x50) | 0) >>> 0), 32); // 93c654: cmp esi, dword ptr [eax + 0x50]
        if (!R.zf) { pc = 0x93c665; continue; } // 93c657: jne 0x93c665
        pc = 0x93c659; continue;
      case 0x93c659:
        R.m.w32(((R.eax + 0x80) | 0) >>> 0, 0x1); // 93c659: mov dword ptr [eax + 0x80], 1
        R.esi = (R.pop()) | 0; // 93c663: pop esi
        return R.ret(0); // 93c664: ret 
      case 0x93c665:
        R.push((R.esi >>> 0)); // 93c665: push esi
        R.push((R.eax >>> 0)); // 93c666: push eax
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 93c667: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93c66c: add esp, 8
        pc = 0x93c66f; continue;
      case 0x93c66f:
        R.esi = (R.pop()) | 0; // 93c66f: pop esi
        return R.ret(0); // 93c670: ret 
      default: throw new Error(`f_93c5e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
