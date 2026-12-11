// 0x6f4650 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6f9f90=6tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f4650(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f4650;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f4650:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4650: mov al, byte ptr [ecx + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4653: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4655: mov al, byte ptr [ecx + 0x103]
        if (!R.zf) { pc = 0x6f4684; continue; } // 6f465b: jne 0x6f4684
        pc = 0x6f465d; continue;
      case 0x6f465d:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f465d: cmp al, 0xb
        if (!R.zf) { pc = 0x6f4672; continue; } // 6f465f: jne 0x6f4672
        pc = 0x6f4661; continue;
      case 0x6f4661:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4661: mov al, byte ptr [ecx + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f4667: cmp al, 3
        if (R.cL) { pc = 0x6f4672; continue; } // 6f4669: jl 0x6f4672
        pc = 0x6f466b; continue;
      case 0x6f466b:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f466b: cmp al, 5
        if (!R.cLE) { pc = 0x6f4672; continue; } // 6f466d: jg 0x6f4672
        pc = 0x6f466f; continue;
      case 0x6f466f:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f466f: mov al, 1
        return R.ret(0); // 6f4671: ret 
      case 0x6f4672:
        R.push(0x0); // 6f4672: push 0
        R.push(0x0); // 6f4674: push 0
        R.push(0x0); // 6f4676: push 0
        R.push(0x0); // 6f4678: push 0
        R.push(0xb); // 6f467a: push 0xb
        R.push(0x4); // 6f467c: push 4
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 6f467e: call 0x6f9f90
        return R.ret(0); // 6f4683: ret 
      case 0x6f4684:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4684: test al, al
        if (!R.zf) { pc = 0x6f4699; continue; } // 6f4686: jne 0x6f4699
        pc = 0x6f4688; continue;
      case 0x6f4688:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4688: mov al, byte ptr [ecx + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f468e: cmp al, 3
        if (R.cL) { pc = 0x6f4699; continue; } // 6f4690: jl 0x6f4699
        pc = 0x6f4692; continue;
      case 0x6f4692:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f4692: cmp al, 5
        if (!R.cLE) { pc = 0x6f4699; continue; } // 6f4694: jg 0x6f4699
        pc = 0x6f4696; continue;
      case 0x6f4696:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f4696: mov al, 1
        return R.ret(0); // 6f4698: ret 
      case 0x6f4699:
        R.push(0x0); // 6f4699: push 0
        R.push(0x0); // 6f469b: push 0
        R.push(0x0); // 6f469d: push 0
        R.push(0x0); // 6f469f: push 0
        R.push(0x0); // 6f46a1: push 0
        R.push(0x4); // 6f46a3: push 4
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 6f46a5: call 0x6f9f90
        return R.ret(0); // 6f46aa: ret 
      default: throw new Error(`f_6f4650: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
