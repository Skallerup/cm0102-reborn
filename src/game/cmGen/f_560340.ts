// 0x560340 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_560340(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x560340;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x560340:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 560340: mov eax, dword ptr [ecx + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 560343: sub esp, 0x200
        R.push((R.esi >>> 0)); // 560349: push esi
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 56034a: mov esi, dword ptr [ecx + 8]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 56034d: lea edx, [eax + 4]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 560350: cmp edx, esi
        if (R.cBE) { pc = 0x5603c1; continue; } // 560352: jbe 0x5603c1
        pc = 0x560354; continue;
      case 0x560354:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 560354: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 560358: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 56035f: push eax
        R.push((R.ecx >>> 0)); // 560360: push ecx
        R.push(0x0); // 560361: push 0
        R.push(0x0); // 560363: push 0
        R.push(0x9c3734); // 560365: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56036a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56036f: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 560372: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 560376: lea eax, [esp + 0x104]
        R.push(0x8d); // 56037d: push 0x8d
        R.push((R.edx >>> 0)); // 560382: push edx
        R.push((R.eax >>> 0)); // 560383: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 560384: call 0x90d130
        R.push((R.eax >>> 0)); // 560389: push eax
        R.push(0x9870e8); // 56038a: push 0x9870e8
        R.push(0xae24d0); // 56038f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 560394: call 0x944c9f
        R.push(0x0); // 560399: push 0
        R.push(0xae24d0); // 56039b: push 0xae24d0
        R.push(0x9870e0); // 5603a0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5603a5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5603aa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5603ad: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 5603b7: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5603b8: add esp, 0x200
        return R.ret(1); // 5603be: ret 4
      case 0x5603c1:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5603c1: mov edx, dword ptr [ecx]
        R.esi = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 5603c3: mov esi, dword ptr [esp + 0x208]
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.esi >>> 0)); // 5603ca: mov dword ptr [eax + edx], esi
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5603cd: mov eax, dword ptr [ecx + 4]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 5603d0: add eax, 4
        R.esi = (R.pop()) | 0; // 5603d3: pop esi
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5603d4: mov dword ptr [ecx + 4], eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5603d7: add esp, 0x200
        return R.ret(1); // 5603dd: ret 4
      default: throw new Error(`f_560340: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
