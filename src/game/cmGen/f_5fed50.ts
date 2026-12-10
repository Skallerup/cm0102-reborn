// 0x5fed50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fed50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fed50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5fed50:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5fed50: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5fed54: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fed5a: test eax, eax
        if (!R.zf) { pc = 0x5feda4; continue; } // 5fed5c: jne 0x5feda4
        pc = 0x5fed5e; continue;
      case 0x5fed5e:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 5fed5e: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fed65: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5fed68: shl eax, 8
        R.eax = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 5fed6b: mov eax, dword ptr [eax + 0xb74c26]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fed71: test eax, eax
        if (!R.zf) { pc = 0x5feda4; continue; } // 5fed73: jne 0x5feda4
        pc = 0x5fed75; continue;
      case 0x5fed75:
        R.ecx = (((R.esp) | 0)) | 0; // 5fed75: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 5fed79: lea edx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 5fed80: push ecx
        R.push((R.edx >>> 0)); // 5fed81: push edx
        R.push((R.eax >>> 0)); // 5fed82: push eax
        R.push((R.eax >>> 0)); // 5fed83: push eax
        R.push(0x9cf11c); // 5fed84: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fed89: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fed8e: add esp, 0x14
        R.eax = (((R.esp) | 0)) | 0; // 5fed91: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5fed95: lea ecx, [esp + 0x100]
        R.push(0x803); // 5fed9c: push 0x803
        R.push((R.eax >>> 0)); // 5feda1: push eax
        pc = 0x5fee10; continue; // 5feda2: jmp 0x5fee10
      case 0x5feda4:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5feda4: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5feda6: mov eax, dword ptr [0xae2364]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5fedab: sub edx, eax
        R.edx = (R.add((R.edx >>> 0), 0x10, 32)) | 0; // 5fedad: add edx, 0x10
        if (R.sf) { pc = 0x5fede1; continue; } // 5fedb0: js 0x5fede1
        pc = 0x5fedb2; continue;
      case 0x5fedb2:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5fedb2: mov eax, dword ptr [ecx + 4]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5fedb5: dec eax
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5fedb6: cmp edx, eax
        if (!R.cLE) { pc = 0x5fede1; continue; } // 5fedb8: jg 0x5fede1
        pc = 0x5fedba; continue;
      case 0x5fedba:
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 5fedba: lea eax, [edx + edx*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5fedbd: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5fedc0: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5fedc2: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5fedc4: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5fedc7: add eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fedc9: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5fedcc: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5fedcf: mov eax, dword ptr [ecx]
        R.eax = (((R.edx + R.eax + 0x9b28) | 0)) | 0; // 5fedd1: lea eax, [edx + eax + 0x9b28]
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fedd8: add esp, 0x200
        return R.ret(1); // 5fedde: ret 4
      case 0x5fede1:
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5fede1: lea ecx, [esp + 0x100]
        R.edx = (((R.esp) | 0)) | 0; // 5fede8: lea edx, [esp]
        R.push((R.ecx >>> 0)); // 5fedec: push ecx
        R.push((R.edx >>> 0)); // 5feded: push edx
        R.push(0x0); // 5fedee: push 0
        R.push(0x0); // 5fedf0: push 0
        R.push(0x9cf11c); // 5fedf2: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fedf7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fedfc: add esp, 0x14
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 5fedff: lea eax, [esp + 0x100]
        R.ecx = (((R.esp) | 0)) | 0; // 5fee06: lea ecx, [esp]
        R.push(0x80f); // 5fee0a: push 0x80f
        R.push((R.eax >>> 0)); // 5fee0f: push eax
        pc = 0x5fee10; continue;
      case 0x5fee10:
        R.push((R.ecx >>> 0)); // 5fee10: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5fee11: call 0x90d130
        R.push((R.eax >>> 0)); // 5fee16: push eax
        R.push(0x9870e8); // 5fee17: push 0x9870e8
        R.push(0xae24d0); // 5fee1c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5fee21: call 0x944c9f
        R.push(0x0); // 5fee26: push 0
        R.push(0xae24d0); // 5fee28: push 0xae24d0
        R.push(0x9870e0); // 5fee2d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5fee32: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5fee37: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5fee3a: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fee44: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fee46: add esp, 0x200
        return R.ret(1); // 5fee4c: ret 4
      default: throw new Error(`f_5fed50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
