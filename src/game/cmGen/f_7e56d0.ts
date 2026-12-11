// 0x7e56d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e56d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e56d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e56d0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7e56d0: mov ecx, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7e56d4: sub esp, 0x200
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7e56da: test ecx, ecx
        if (!R.zf) { pc = 0x7e574a; continue; } // 7e56dc: jne 0x7e574a
        pc = 0x7e56de; continue;
      case 0x7e56de:
        R.eax = (((R.esp) | 0)) | 0; // 7e56de: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 7e56e2: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 7e56e9: push eax
        R.push((R.ecx >>> 0)); // 7e56ea: push ecx
        R.push(0x0); // 7e56eb: push 0
        R.push(0x0); // 7e56ed: push 0
        R.push(0xa7a088); // 7e56ef: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e56f4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e56f9: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 7e56fc: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 7e5700: lea eax, [esp + 0x100]
        R.push(0x25a); // 7e5707: push 0x25a
        R.push((R.edx >>> 0)); // 7e570c: push edx
        R.push((R.eax >>> 0)); // 7e570d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7e570e: call 0x90d130
        R.push((R.eax >>> 0)); // 7e5713: push eax
        R.push(0x9870e8); // 7e5714: push 0x9870e8
        R.push(0xae24d0); // 7e5719: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e571e: call 0x944c9f
        R.push(0x0); // 7e5723: push 0
        R.push(0xae24d0); // 7e5725: push 0xae24d0
        R.push(0x9870e0); // 7e572a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7e572f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7e5734: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7e5737: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7e5741: xor al, al
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e5743: add esp, 0x200
        return R.ret(0); // 7e5749: ret 
      case 0x7e574a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e574a: mov al, byte ptr [ecx + 0x19]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e574d: mov cl, byte ptr [ecx + 0x1a]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 7e5750: cmp al, cl
        if (R.cLE) { pc = 0x7e575d; continue; } // 7e5752: jle 0x7e575d
        pc = 0x7e5754; continue;
      case 0x7e5754:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 7e5754: mov al, 3
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e5756: add esp, 0x200
        return R.ret(0); // 7e575c: ret 
      case 0x7e575d:
        if (!R.zf) { pc = 0x7e576c; continue; } // 7e575d: jne 0x7e576c
        pc = 0x7e575f; continue;
      case 0x7e575f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7e575f: test al, al
        if (R.cLE) { pc = 0x7e576c; continue; } // 7e5761: jle 0x7e576c
        pc = 0x7e5763; continue;
      case 0x7e5763:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7e5763: mov al, 2
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e5765: add esp, 0x200
        return R.ret(0); // 7e576b: ret 
      case 0x7e576c:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 7e576c: cmp al, cl
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7e576e: setne al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7e5771: dec eax
        R.eax = (R.logic((R.eax >>> 0) & 0x4, 32)) | 0; // 7e5772: and eax, 4
        R.eax = (R.add((R.eax >>> 0), 0xfffffffd, 32)) | 0; // 7e5775: add eax, -3
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e5778: add esp, 0x200
        return R.ret(0); // 7e577e: ret 
      default: throw new Error(`f_7e56d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
