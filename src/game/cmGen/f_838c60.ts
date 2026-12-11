// 0x838c60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_838c60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x838c60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x838c60:
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 838c60: mov edx, dword ptr [0xae23bc]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 838c66: sub esp, 0x200
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 838c6c: test edx, edx
        if (!R.zf) { pc = 0x838cda; continue; } // 838c6e: jne 0x838cda
        pc = 0x838c70; continue;
      case 0x838c70:
        R.eax = (((R.esp) | 0)) | 0; // 838c70: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 838c74: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 838c7b: push eax
        R.push((R.ecx >>> 0)); // 838c7c: push ecx
        R.push((R.edx >>> 0)); // 838c7d: push edx
        R.push((R.edx >>> 0)); // 838c7e: push edx
        R.push(0xa801dc); // 838c7f: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 838c84: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 838c89: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 838c8c: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 838c90: lea eax, [esp + 0x100]
        R.push(0x39b3); // 838c97: push 0x39b3
        R.push((R.edx >>> 0)); // 838c9c: push edx
        R.push((R.eax >>> 0)); // 838c9d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 838c9e: call 0x90d130
        R.push((R.eax >>> 0)); // 838ca3: push eax
        R.push(0x9870e8); // 838ca4: push 0x9870e8
        R.push(0xae24d0); // 838ca9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 838cae: call 0x944c9f
        R.push(0x0); // 838cb3: push 0
        R.push(0xae24d0); // 838cb5: push 0xae24d0
        R.push(0x9870e0); // 838cba: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 838cbf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 838cc4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 838cc7: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 838cd1: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 838cd3: add esp, 0x200
        return R.ret(0); // 838cd9: ret 
      case 0x838cda:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 838cda: mov eax, dword ptr [0xae2364]
        R.push((R.esi >>> 0)); // 838cdf: push esi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 838ce0: xor ecx, ecx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 838ce2: lea esi, [eax + eax*4]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 838ce5: lea eax, [eax + esi*2]
        R.esi = (R.pop()) | 0; // 838ce8: pop esi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 838ce9: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 2 + -0x6e) | 0)) | 0; // 838cec: lea eax, [edx + eax*2 - 0x6e]
        pc = 0x838cf0; continue;
      case 0x838cf0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 838cf0: mov dl, byte ptr [eax + 0x5f]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 838cf3: test dl, dl
        if (R.zf) { pc = 0x838d02; continue; } // 838cf5: je 0x838d02
        pc = 0x838cf7; continue;
      case 0x838cf7:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 838cf7: inc ecx
        R.eax = (R.sub((R.eax >>> 0), 0x6e, 32)) | 0; // 838cf8: sub eax, 0x6e
        R.sub((R.ecx >>> 0), 0x10, 32); // 838cfb: cmp ecx, 0x10
        if (R.cL) { pc = 0x838cf0; continue; } // 838cfe: jl 0x838cf0
        pc = 0x838d00; continue;
      case 0x838d00:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 838d00: xor eax, eax
        pc = 0x838d02; continue;
      case 0x838d02:
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 838d02: add esp, 0x200
        return R.ret(0); // 838d08: ret 
      default: throw new Error(`f_838c60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
