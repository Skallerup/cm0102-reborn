// 0x785830 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_785830(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x785830;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x785830:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 785830: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 785834: sub esp, 0x200
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 78583a: test al, al
        if (R.cL) { pc = 0x785852; continue; } // 78583c: jl 0x785852
        pc = 0x78583e; continue;
      case 0x78583e:
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 78583e: cmp al, 0x32
        if (!R.cL) { pc = 0x785852; continue; } // 785840: jge 0x785852
        pc = 0x785842; continue;
      case 0x785842:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 785842: movsx eax, al
        R.eax = (R.m.u32(((R.ecx + R.eax * 4 + 0x5) | 0) >>> 0)) | 0; // 785845: mov eax, dword ptr [ecx + eax*4 + 5]
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 785849: add esp, 0x200
        return R.ret(1); // 78584f: ret 4
      case 0x785852:
        R.ecx = (((R.esp) | 0)) | 0; // 785852: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 785856: lea edx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 78585d: push ecx
        R.push((R.edx >>> 0)); // 78585e: push edx
        R.push(0x0); // 78585f: push 0
        R.push(0x0); // 785861: push 0
        R.push(0xa693ec); // 785863: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 785868: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 78586d: add esp, 0x14
        R.eax = (((R.esp) | 0)) | 0; // 785870: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 785874: lea ecx, [esp + 0x100]
        R.push(0x1e75); // 78587b: push 0x1e75
        R.push((R.eax >>> 0)); // 785880: push eax
        R.push((R.ecx >>> 0)); // 785881: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 785882: call 0x90d130
        R.push((R.eax >>> 0)); // 785887: push eax
        R.push(0x9870e8); // 785888: push 0x9870e8
        R.push(0xae24d0); // 78588d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 785892: call 0x944c9f
        R.push(0x0); // 785897: push 0
        R.push(0xae24d0); // 785899: push 0xae24d0
        R.push(0x9870e0); // 78589e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7858a3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7858a8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7858ab: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7858b5: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7858b7: add esp, 0x200
        return R.ret(1); // 7858bd: ret 4
      default: throw new Error(`f_785830: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
