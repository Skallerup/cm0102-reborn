// 0x70a8c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_70a8c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x70a8c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x70a8c0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70a8c0: mov ax, word ptr [esp + 4]
        R.sub(((R.eax >>> 0) & 0xffff), 0xd, 16); // 70a8c5: cmp ax, 0xd
        if (!R.zf) { pc = 0x70a8d0; continue; } // 70a8c9: jne 0x70a8d0
        pc = 0x70a8cb; continue;
      case 0x70a8cb:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70a8cb: mov al, 1
        return R.ret(1); // 70a8cd: ret 4
      case 0x70a8d0:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc, 16); // 70a8d0: cmp ax, 0xc
        if (!R.zf) { pc = 0x70a8db; continue; } // 70a8d4: jne 0x70a8db
        pc = 0x70a8d6; continue;
      case 0x70a8d6:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70a8d6: mov al, 1
        return R.ret(1); // 70a8d8: ret 4
      case 0x70a8db:
        R.sub(((R.eax >>> 0) & 0xffff), 0x15, 16); // 70a8db: cmp ax, 0x15
        if (!R.zf) { pc = 0x70a8e6; continue; } // 70a8df: jne 0x70a8e6
        pc = 0x70a8e1; continue;
      case 0x70a8e1:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70a8e1: mov al, 1
        return R.ret(1); // 70a8e3: ret 4
      case 0x70a8e6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2e, 16); // 70a8e6: cmp ax, 0x2e
        if (!R.zf) { pc = 0x70a8f1; continue; } // 70a8ea: jne 0x70a8f1
        pc = 0x70a8ec; continue;
      case 0x70a8ec:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70a8ec: mov al, 1
        return R.ret(1); // 70a8ee: ret 4
      case 0x70a8f1:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3b, 16); // 70a8f1: cmp ax, 0x3b
        if (!R.zf) { pc = 0x70a8fc; continue; } // 70a8f5: jne 0x70a8fc
        pc = 0x70a8f7; continue;
      case 0x70a8f7:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70a8f7: mov al, 1
        return R.ret(1); // 70a8f9: ret 4
      case 0x70a8fc:
        R.sub(((R.eax >>> 0) & 0xffff), 0x25, 16); // 70a8fc: cmp ax, 0x25
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a900: sete al
        return R.ret(1); // 70a903: ret 4
      default: throw new Error(`f_70a8c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
