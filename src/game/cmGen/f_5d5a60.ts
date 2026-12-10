// 0x5d5a60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5d5a60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5d5a60;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5d5a60:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5a60: mov al, byte ptr [esp + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d5a64: test al, al
        if (R.zf) { pc = 0x5d5a81; continue; } // 5d5a66: je 0x5d5a81
        pc = 0x5d5a68; continue;
      case 0x5d5a68:
        R.fpush(R.f64(((R.ecx + 0x28) | 0))); // 5d5a68: fld qword ptr [ecx + 0x28]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5d5a6b: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d5a71: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5d5a73: test ah, 0x40
        if (!R.zf) { pc = 0x5d5a9a; continue; } // 5d5a76: jne 0x5d5a9a
        pc = 0x5d5a78; continue;
      case 0x5d5a78:
        R.fpush(R.f64(((R.ecx + 0x20) | 0))); // 5d5a78: fld qword ptr [ecx + 0x20]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x28) | 0)); // 5d5a7b: fdiv qword ptr [ecx + 0x28]
        return R.ret(1); // 5d5a7e: ret 4
      case 0x5d5a81:
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 5d5a81: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5d5a84: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d5a8a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5d5a8c: test ah, 0x40
        if (!R.zf) { pc = 0x5d5a9a; continue; } // 5d5a8f: jne 0x5d5a9a
        pc = 0x5d5a91; continue;
      case 0x5d5a91:
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 5d5a91: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 5d5a94: fdiv qword ptr [ecx + 0x18]
        return R.ret(1); // 5d5a97: ret 4
      case 0x5d5a9a:
        R.fpush(6.8); // 5d5a9a: fld qword ptr [0x968998]
        return R.ret(1); // 5d5aa0: ret 4
      default: throw new Error(`f_5d5a60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
