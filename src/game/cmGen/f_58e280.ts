// 0x58e280 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 952f5b=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58e280(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58e280;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x58e280:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 58e280: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 58e284: sub esp, 0x200
        R.push((R.esi >>> 0)); // 58e28a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 58e28b: mov esi, ecx
        R.push((R.eax >>> 0)); // 58e28d: push eax
        R.call(0x952f5b, { n: 1, thisEcx: false, calleeClean: false }); // 58e28e: call 0x952f5b
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58e293: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 58e296: mov dword ptr [esi], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58e298: test eax, eax
        if (!R.zf) { pc = 0x58e30b; continue; } // 58e29a: jne 0x58e30b
        pc = 0x58e29c; continue;
      case 0x58e29c:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 58e29c: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 58e2a0: lea edx, [esp + 0x104]
        R.push((R.ecx >>> 0)); // 58e2a7: push ecx
        R.push((R.edx >>> 0)); // 58e2a8: push edx
        R.push((R.eax >>> 0)); // 58e2a9: push eax
        R.push((R.eax >>> 0)); // 58e2aa: push eax
        R.push(0x9c7540); // 58e2ab: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58e2b0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58e2b5: add esp, 0x14
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 58e2b8: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 58e2bc: lea ecx, [esp + 0x104]
        R.push(0x2c); // 58e2c3: push 0x2c
        R.push((R.eax >>> 0)); // 58e2c5: push eax
        R.push((R.ecx >>> 0)); // 58e2c6: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58e2c7: call 0x90d130
        R.push((R.eax >>> 0)); // 58e2cc: push eax
        R.push(0x9870e8); // 58e2cd: push 0x9870e8
        R.push(0xae24d0); // 58e2d2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 58e2d7: call 0x944c9f
        R.push(0x0); // 58e2dc: push 0
        R.push(0xae24d0); // 58e2de: push 0xae24d0
        R.push(0x9870e0); // 58e2e3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 58e2e8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 58e2ed: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 58e2f0: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 58e2fa: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 58e2ff: call 0x5a8f60
        R.push(0xffffffff); // 58e304: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 58e306: call 0x945934
        pc = 0x58e30b; continue;
      case 0x58e30b:
        R.edx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 58e30b: mov edx, dword ptr [esp + 0x20c]
        R.eax = ((R.esi >>> 0)) | 0; // 58e312: mov eax, esi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 58e314: mov dword ptr [esi + 4], edx
        R.esi = (R.pop()) | 0; // 58e317: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 58e318: add esp, 0x200
        return R.ret(2); // 58e31e: ret 8
      default: throw new Error(`f_58e280: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
