// 0x48d200 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48d200(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48d200;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x48d200:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 48d200: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 48d204: sub esp, 0x200
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 48d20a: cmp eax, -1
        if (R.cL) { pc = 0x48d233; continue; } // 48d20d: jl 0x48d233
        pc = 0x48d20f; continue;
      case 0x48d20f:
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x30) | 0) >>> 0), 32); // 48d20f: cmp eax, dword ptr [ecx + 0x30]
        if (!R.cLE) { pc = 0x48d233; continue; } // 48d212: jg 0x48d233
        pc = 0x48d214; continue;
      case 0x48d214:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 48d214: cmp eax, -1
        if (!R.zf) { pc = 0x48d224; continue; } // 48d217: jne 0x48d224
        pc = 0x48d219; continue;
      case 0x48d219:
        R.eax = ((R.ecx >>> 0)) | 0; // 48d219: mov eax, ecx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 48d21b: add esp, 0x200
        return R.ret(1); // 48d221: ret 4
      case 0x48d224:
        R.ecx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 48d224: mov ecx, dword ptr [ecx + 0xc]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 48d227: mov eax, dword ptr [ecx + eax*4]
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 48d22a: add esp, 0x200
        return R.ret(1); // 48d230: ret 4
      case 0x48d233:
        R.edx = (((R.esp) | 0)) | 0; // 48d233: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 48d237: lea eax, [esp + 0x100]
        R.push((R.edx >>> 0)); // 48d23e: push edx
        R.push((R.eax >>> 0)); // 48d23f: push eax
        R.push(0x0); // 48d240: push 0
        R.push(0x0); // 48d242: push 0
        R.push(0x99b80c); // 48d244: push 0x99b80c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 48d249: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 48d24e: add esp, 0x14
        R.ecx = (((R.esp) | 0)) | 0; // 48d251: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 48d255: lea edx, [esp + 0x100]
        R.push(0x36e); // 48d25c: push 0x36e
        R.push((R.ecx >>> 0)); // 48d261: push ecx
        R.push((R.edx >>> 0)); // 48d262: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 48d263: call 0x90d130
        R.push((R.eax >>> 0)); // 48d268: push eax
        R.push(0x9870e8); // 48d269: push 0x9870e8
        R.push(0xae24d0); // 48d26e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 48d273: call 0x944c9f
        R.push(0x0); // 48d278: push 0
        R.push(0xae24d0); // 48d27a: push 0xae24d0
        R.push(0x9870e0); // 48d27f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 48d284: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 48d289: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 48d28c: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 48d296: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 48d298: add esp, 0x200
        return R.ret(1); // 48d29e: ret 4
      default: throw new Error(`f_48d200: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
