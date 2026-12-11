// 0x7003b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7003b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7003b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7003b0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7003b0: mov dl, byte ptr [esp + 4]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 7003b4: cmp dl, 0xff
        R.m.w8(((R.ecx + 0x8eab) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7003b7: mov byte ptr [ecx + 0x8eab], dl
        if (R.zf) { pc = 0x7003ee; continue; } // 7003bd: je 0x7003ee
        pc = 0x7003bf; continue;
      case 0x7003bf:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7003bf: movsx eax, dl
        R.push((R.ebx >>> 0)); // 7003c2: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x8d46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7003c3: mov bl, byte ptr [eax + ecx + 0x8d46]
        R.eax = (((R.eax + R.ecx + 0x8d46) | 0)) | 0; // 7003ca: lea eax, [eax + ecx + 0x8d46]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7003d1: inc bl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7003d3: mov byte ptr [eax], bl
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7003d5: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7003d7: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7003d9: sete al
        R.ebx = (R.pop()) | 0; // 7003dc: pop ebx
        R.ecx = (((R.eax + R.ecx + 0x8d46) | 0)) | 0; // 7003dd: lea ecx, [eax + ecx + 0x8d46]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7003e4: mov al, byte ptr [ecx]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7003e6: test al, al
        if (R.cLE) { pc = 0x7003ee; continue; } // 7003e8: jle 0x7003ee
        pc = 0x7003ea; continue;
      case 0x7003ea:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 7003ea: sub al, 0xa
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7003ec: mov byte ptr [ecx], al
        pc = 0x7003ee; continue;
      case 0x7003ee:
        return R.ret(1); // 7003ee: ret 4
      default: throw new Error(`f_7003b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
