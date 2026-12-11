// 0x48dcd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48dcd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48dcd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x48dcd0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48dcd0: mov dl, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 48dcd4: sub esp, 0x200
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 48dcda: xor cl, cl
        pc = 0x48dcdc; continue;
      case 0x48dcdc:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 48dcdc: movsx eax, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 48dcdf: lea eax, [eax + eax*8]
        R.sub(R.m.u8(((R.eax * 8 + 0xb63d74) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 48dce2: cmp byte ptr [eax*8 + 0xb63d74], dl
        if (R.zf) { pc = 0x48dd61; continue; } // 48dce9: je 0x48dd61
        pc = 0x48dceb; continue;
      case 0x48dceb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 48dceb: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x23, 8); // 48dced: cmp cl, 0x23
        if (R.cL) { pc = 0x48dcdc; continue; } // 48dcf0: jl 0x48dcdc
        pc = 0x48dcf2; continue;
      case 0x48dcf2:
        R.ecx = (((R.esp) | 0)) | 0; // 48dcf2: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 48dcf6: lea edx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 48dcfd: push ecx
        R.push((R.edx >>> 0)); // 48dcfe: push edx
        R.push(0x0); // 48dcff: push 0
        R.push(0x0); // 48dd01: push 0
        R.push(0x99b80c); // 48dd03: push 0x99b80c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 48dd08: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 48dd0d: add esp, 0x14
        R.eax = (((R.esp) | 0)) | 0; // 48dd10: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 48dd14: lea ecx, [esp + 0x100]
        R.push(0x543); // 48dd1b: push 0x543
        R.push((R.eax >>> 0)); // 48dd20: push eax
        R.push((R.ecx >>> 0)); // 48dd21: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 48dd22: call 0x90d130
        R.push((R.eax >>> 0)); // 48dd27: push eax
        R.push(0x9870e8); // 48dd28: push 0x9870e8
        R.push(0xae24d0); // 48dd2d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 48dd32: call 0x944c9f
        R.push(0x0); // 48dd37: push 0
        R.push(0xae24d0); // 48dd39: push 0xae24d0
        R.push(0x9870e0); // 48dd3e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 48dd43: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 48dd48: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 48dd4b: mov dword ptr [0xb67a34], 0
        R.eax = (0x3) | 0; // 48dd55: mov eax, 3
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 48dd5a: add esp, 0x200
        return R.ret(0); // 48dd60: ret 
      case 0x48dd61:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 48dd61: movsx eax, cl
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 48dd64: add esp, 0x200
        return R.ret(0); // 48dd6a: ret 
      default: throw new Error(`f_48dcd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
