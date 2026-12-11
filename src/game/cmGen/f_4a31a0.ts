// 0x4a31a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a3250=2tc, 4a4a30=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a31a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a31a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4a31a0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4a31a0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4a31a4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a31aa: test eax, eax
        R.push((R.esi >>> 0)); // 4a31ac: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4a31ad: mov esi, ecx
        if (!R.zf) { pc = 0x4a3224; continue; } // 4a31af: jne 0x4a3224
        pc = 0x4a31b1; continue;
      case 0x4a31b1:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 4a31b1: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 4a31b5: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 4a31bc: push eax
        R.push((R.ecx >>> 0)); // 4a31bd: push ecx
        R.push(0x0); // 4a31be: push 0
        R.push(0x0); // 4a31c0: push 0
        R.push(0x99ca94); // 4a31c2: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a31c7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a31cc: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 4a31cf: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 4a31d3: lea eax, [esp + 0x104]
        R.push(0x9b5); // 4a31da: push 0x9b5
        R.push((R.edx >>> 0)); // 4a31df: push edx
        R.push((R.eax >>> 0)); // 4a31e0: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a31e1: call 0x90d130
        R.push((R.eax >>> 0)); // 4a31e6: push eax
        R.push(0x9870e8); // 4a31e7: push 0x9870e8
        R.push(0xae24d0); // 4a31ec: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a31f1: call 0x944c9f
        R.push(0x0); // 4a31f6: push 0
        R.push(0xae24d0); // 4a31f8: push 0xae24d0
        R.push(0x9870e0); // 4a31fd: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a3202: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a3207: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4a320a: mov dword ptr [0xb67a34], 0
        pc = 0x4a3214; continue;
      case 0x4a3214:
        R.fpush(0.0); // 4a3214: fld dword ptr [0x968970]
        R.esi = (R.pop()) | 0; // 4a321a: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4a321b: add esp, 0x200
        return R.ret(2); // 4a3221: ret 8
      case 0x4a3224:
        R.push((R.eax >>> 0)); // 4a3224: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4a3225: mov ecx, esi
        R.call(0x4a4a30, { n: 1, thisEcx: true, calleeClean: true }); // 4a3227: call 0x4a4a30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a322c: test eax, eax
        if (R.zf) { pc = 0x4a3214; continue; } // 4a322e: je 0x4a3214
        pc = 0x4a3230; continue;
      case 0x4a3230:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 4a3230: mov ecx, dword ptr [esp + 0x20c]
        R.push((R.ecx >>> 0)); // 4a3237: push ecx
        R.push((R.eax >>> 0)); // 4a3238: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4a3239: mov ecx, esi
        R.call(0x4a3250, { n: 2, thisEcx: true, calleeClean: true }); // 4a323b: call 0x4a3250
        R.esi = (R.pop()) | 0; // 4a3240: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4a3241: add esp, 0x200
        return R.ret(2); // 4a3247: ret 8
      default: throw new Error(`f_4a31a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
