// 0x5fde40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fde40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fde40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5fde40:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5fde40: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5fde44: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fde4a: test eax, eax
        if (!R.zf) { pc = 0x5fde94; continue; } // 5fde4c: jne 0x5fde94
        pc = 0x5fde4e; continue;
      case 0x5fde4e:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 5fde4e: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fde55: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5fde58: shl eax, 8
        R.eax = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 5fde5b: mov eax, dword ptr [eax + 0xb74c26]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fde61: test eax, eax
        if (!R.zf) { pc = 0x5fde94; continue; } // 5fde63: jne 0x5fde94
        pc = 0x5fde65; continue;
      case 0x5fde65:
        R.ecx = (((R.esp) | 0)) | 0; // 5fde65: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 5fde69: lea edx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 5fde70: push ecx
        R.push((R.edx >>> 0)); // 5fde71: push edx
        R.push((R.eax >>> 0)); // 5fde72: push eax
        R.push((R.eax >>> 0)); // 5fde73: push eax
        R.push(0x9cf11c); // 5fde74: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fde79: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fde7e: add esp, 0x14
        R.eax = (((R.esp) | 0)) | 0; // 5fde81: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5fde85: lea ecx, [esp + 0x100]
        R.push(0x5cf); // 5fde8c: push 0x5cf
        R.push((R.eax >>> 0)); // 5fde91: push eax
        pc = 0x5fdf00; continue; // 5fde92: jmp 0x5fdf00
      case 0x5fde94:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5fde94: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5fde96: mov eax, dword ptr [0xae2364]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5fde9b: sub edx, eax
        R.edx = (R.add((R.edx >>> 0), 0x10, 32)) | 0; // 5fde9d: add edx, 0x10
        if (R.sf) { pc = 0x5fded1; continue; } // 5fdea0: js 0x5fded1
        pc = 0x5fdea2; continue;
      case 0x5fdea2:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5fdea2: mov eax, dword ptr [ecx + 4]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5fdea5: dec eax
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5fdea6: cmp edx, eax
        if (!R.cLE) { pc = 0x5fded1; continue; } // 5fdea8: jg 0x5fded1
        pc = 0x5fdeaa; continue;
      case 0x5fdeaa:
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 5fdeaa: lea eax, [edx + edx*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5fdead: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5fdeb0: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5fdeb2: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5fdeb4: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5fdeb7: add eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fdeb9: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5fdebc: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5fdebf: mov eax, dword ptr [ecx]
        R.eax = (((R.edx + R.eax + 0x9a6a) | 0)) | 0; // 5fdec1: lea eax, [edx + eax + 0x9a6a]
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fdec8: add esp, 0x200
        return R.ret(1); // 5fdece: ret 4
      case 0x5fded1:
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5fded1: lea ecx, [esp + 0x100]
        R.edx = (((R.esp) | 0)) | 0; // 5fded8: lea edx, [esp]
        R.push((R.ecx >>> 0)); // 5fdedc: push ecx
        R.push((R.edx >>> 0)); // 5fdedd: push edx
        R.push(0x0); // 5fdede: push 0
        R.push(0x0); // 5fdee0: push 0
        R.push(0x9cf11c); // 5fdee2: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fdee7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fdeec: add esp, 0x14
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 5fdeef: lea eax, [esp + 0x100]
        R.ecx = (((R.esp) | 0)) | 0; // 5fdef6: lea ecx, [esp]
        R.push(0x5db); // 5fdefa: push 0x5db
        R.push((R.eax >>> 0)); // 5fdeff: push eax
        pc = 0x5fdf00; continue;
      case 0x5fdf00:
        R.push((R.ecx >>> 0)); // 5fdf00: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5fdf01: call 0x90d130
        R.push((R.eax >>> 0)); // 5fdf06: push eax
        R.push(0x9870e8); // 5fdf07: push 0x9870e8
        R.push(0xae24d0); // 5fdf0c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5fdf11: call 0x944c9f
        R.push(0x0); // 5fdf16: push 0
        R.push(0xae24d0); // 5fdf18: push 0xae24d0
        R.push(0x9870e0); // 5fdf1d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5fdf22: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5fdf27: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5fdf2a: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fdf34: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fdf36: add esp, 0x200
        return R.ret(1); // 5fdf3c: ret 4
      default: throw new Error(`f_5fde40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
