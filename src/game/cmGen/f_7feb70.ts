// 0x7feb70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7feb70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7feb70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7feb70:
        R.edx = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7feb70: movsx edx, word ptr [ecx + 0x382a]
        R.push((R.esi >>> 0)); // 7feb77: push esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7feb78: xor eax, eax
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx * 2 + 0x380a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7feb7a: mov si, word ptr [ecx + edx*2 + 0x380a]
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 7feb82: test si, si
        if (R.cLE) { pc = 0x7febaa; continue; } // 7feb85: jle 0x7febaa
        pc = 0x7feb87; continue;
      case 0x7feb87:
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 7feb87: lea edx, [edx + edx*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7feb8a: shl edx, 8
        R.ecx = (((R.edx + R.ecx + 0x7f2) | 0)) | 0; // 7feb8d: lea ecx, [edx + ecx + 0x7f2]
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7feb94: movsx edx, si
        pc = 0x7feb97; continue;
      case 0x7feb97:
        R.esi = (R.m.u32(((R.ecx + -0x4) | 0) >>> 0)) | 0; // 7feb97: mov esi, dword ptr [ecx - 4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7feb9a: test esi, esi
        if (!R.zf) { pc = 0x7feba4; continue; } // 7feb9c: jne 0x7feba4
        pc = 0x7feb9e; continue;
      case 0x7feb9e:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 7feb9e: cmp dword ptr [ecx], 0
        if (!R.zf) { pc = 0x7feba4; continue; } // 7feba1: jne 0x7feba4
        pc = 0x7feba3; continue;
      case 0x7feba3:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7feba3: inc eax
        pc = 0x7feba4; continue;
      case 0x7feba4:
        R.ecx = (R.add((R.ecx >>> 0), 0x30, 32)) | 0; // 7feba4: add ecx, 0x30
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7feba7: dec edx
        if (!R.zf) { pc = 0x7feb97; continue; } // 7feba8: jne 0x7feb97
        pc = 0x7febaa; continue;
      case 0x7febaa:
        R.esi = (R.pop()) | 0; // 7febaa: pop esi
        return R.ret(0); // 7febab: ret 
      default: throw new Error(`f_7feb70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
