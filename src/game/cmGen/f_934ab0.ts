// 0x934ab0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_934ab0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x934ab0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x934ab0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 934ab0: mov ecx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 934ab4: push esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 934ab5: xor eax, eax
        R.esi = (0xc) | 0; // 934ab7: mov esi, 0xc
        R.edx = (((R.ecx + 0x38a) | 0)) | 0; // 934abc: lea edx, [ecx + 0x38a]
        pc = 0x934ac2; continue;
      case 0x934ac2:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934ac2: mov cx, word ptr [edx]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 934ac5: cmp cx, ax
        if (R.cLE) { pc = 0x934acc; continue; } // 934ac8: jle 0x934acc
        pc = 0x934aca; continue;
      case 0x934aca:
        R.eax = ((R.ecx >>> 0)) | 0; // 934aca: mov eax, ecx
        pc = 0x934acc; continue;
      case 0x934acc:
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 934acc: add edx, 2
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 934acf: dec esi
        if (!R.zf) { pc = 0x934ac2; continue; } // 934ad0: jne 0x934ac2
        pc = 0x934ad2; continue;
      case 0x934ad2:
        R.esi = (R.pop()) | 0; // 934ad2: pop esi
        return R.ret(0); // 934ad3: ret 
      default: throw new Error(`f_934ab0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
