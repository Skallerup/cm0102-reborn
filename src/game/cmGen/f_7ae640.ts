// 0x7ae640 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ae640(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ae640;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7ae640:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ae640: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7ae644: sub esp, 0x200
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7ae64a: test al, al
        if (R.cL) { pc = 0x7ae663; continue; } // 7ae64c: jl 0x7ae663
        pc = 0x7ae64e; continue;
      case 0x7ae64e:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 7ae64e: cmp al, 9
        if (!R.cLE) { pc = 0x7ae663; continue; } // 7ae650: jg 0x7ae663
        pc = 0x7ae652; continue;
      case 0x7ae652:
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ae652: mov byte ptr [ecx + 4], al
        R.eax = (0x1) | 0; // 7ae655: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7ae65a: add esp, 0x200
        return R.ret(1); // 7ae660: ret 4
      case 0x7ae663:
        R.eax = (((R.esp) | 0)) | 0; // 7ae663: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 7ae667: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 7ae66e: push eax
        R.push((R.ecx >>> 0)); // 7ae66f: push ecx
        R.push(0x0); // 7ae670: push 0
        R.push(0x0); // 7ae672: push 0
        R.push(0xa701b0); // 7ae674: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7ae679: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7ae67e: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 7ae681: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 7ae685: lea eax, [esp + 0x100]
        R.push(0xd3); // 7ae68c: push 0xd3
        R.push((R.edx >>> 0)); // 7ae691: push edx
        R.push((R.eax >>> 0)); // 7ae692: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7ae693: call 0x90d130
        R.push((R.eax >>> 0)); // 7ae698: push eax
        R.push(0x9870e8); // 7ae699: push 0x9870e8
        R.push(0xae24d0); // 7ae69e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7ae6a3: call 0x944c9f
        R.push(0x0); // 7ae6a8: push 0
        R.push(0xae24d0); // 7ae6aa: push 0xae24d0
        R.push(0x9870e0); // 7ae6af: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7ae6b4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7ae6b9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7ae6bc: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7ae6c6: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7ae6c8: add esp, 0x200
        return R.ret(1); // 7ae6ce: ret 4
      default: throw new Error(`f_7ae640: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
