// 0x58e240 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58e240(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58e240;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58e240:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 58e240: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 58e244: mov edx, dword ptr [esp + 8]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58e248: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 58e24a: mov edx, dword ptr [edx]
        R.fpush(R.f32(((R.ecx + 0xc) | 0))); // 58e24c: fld dword ptr [ecx + 0xc]
        R.fcom(R.st[0], R.f32(((R.edx + 0xc) | 0))); R.fpop(); // 58e24f: fcomp dword ptr [edx + 0xc]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 58e252: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 58e254: test ah, 1
        if (R.zf) { pc = 0x58e25f; continue; } // 58e257: je 0x58e25f
        pc = 0x58e259; continue;
      case 0x58e259:
        R.eax = (0x1) | 0; // 58e259: mov eax, 1
        return R.ret(0); // 58e25e: ret 
      case 0x58e25f:
        R.fpush(R.f32(((R.ecx + 0xc) | 0))); // 58e25f: fld dword ptr [ecx + 0xc]
        R.fcom(R.st[0], R.f32(((R.edx + 0xc) | 0))); R.fpop(); // 58e262: fcomp dword ptr [edx + 0xc]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 58e265: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 58e267: test ah, 0x41
        if (!R.zf) { pc = 0x58e270; continue; } // 58e26a: jne 0x58e270
        pc = 0x58e26c; continue;
      case 0x58e26c:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 58e26c: or eax, 0xffffffff
        return R.ret(0); // 58e26f: ret 
      case 0x58e270:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58e270: xor eax, eax
        return R.ret(0); // 58e272: ret 
      default: throw new Error(`f_58e240: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
