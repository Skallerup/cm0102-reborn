// 0x5fdd30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fdd30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fdd30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5fdd30:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5fdd30: mov eax, dword ptr [esp + 8]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5fdd34: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fdd3a: test eax, eax
        if (!R.zf) { pc = 0x5fdd85; continue; } // 5fdd3c: jne 0x5fdd85
        pc = 0x5fdd3e; continue;
      case 0x5fdd3e:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 5fdd3e: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fdd45: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5fdd48: shl eax, 8
        R.eax = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 5fdd4b: mov eax, dword ptr [eax + 0xb74c26]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fdd51: test eax, eax
        if (!R.zf) { pc = 0x5fdd85; continue; } // 5fdd53: jne 0x5fdd85
        pc = 0x5fdd55; continue;
      case 0x5fdd55:
        R.ecx = (((R.esp) | 0)) | 0; // 5fdd55: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 5fdd59: lea edx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 5fdd60: push ecx
        R.push((R.edx >>> 0)); // 5fdd61: push edx
        R.push((R.eax >>> 0)); // 5fdd62: push eax
        R.push((R.eax >>> 0)); // 5fdd63: push eax
        R.push(0x9cf11c); // 5fdd64: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fdd69: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fdd6e: add esp, 0x14
        R.eax = (((R.esp) | 0)) | 0; // 5fdd71: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5fdd75: lea ecx, [esp + 0x100]
        R.push(0x5a6); // 5fdd7c: push 0x5a6
        R.push((R.eax >>> 0)); // 5fdd81: push eax
        R.push((R.ecx >>> 0)); // 5fdd82: push ecx
        pc = 0x5fddfe; continue; // 5fdd83: jmp 0x5fddfe
      case 0x5fdd85:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5fdd85: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5fdd87: mov eax, dword ptr [0xae2364]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5fdd8c: sub edx, eax
        R.edx = (R.add((R.edx >>> 0), 0x10, 32)) | 0; // 5fdd8e: add edx, 0x10
        if (R.sf) { pc = 0x5fddce; continue; } // 5fdd91: js 0x5fddce
        pc = 0x5fdd93; continue;
      case 0x5fdd93:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5fdd93: mov eax, dword ptr [ecx + 4]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5fdd96: dec eax
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5fdd97: cmp edx, eax
        if (!R.cLE) { pc = 0x5fddce; continue; } // 5fdd99: jg 0x5fddce
        pc = 0x5fdd9b; continue;
      case 0x5fdd9b:
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 5fdd9b: lea eax, [edx + edx*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5fdd9e: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5fdda1: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5fdda3: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5fdda5: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5fdda8: add eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fddaa: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5fddad: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5fddb0: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 5fddb2: mov ecx, dword ptr [esp + 0x204]
        R.m.w32(((R.edx + R.eax + 0x9a65) | 0) >>> 0, (R.ecx >>> 0)); // 5fddb9: mov dword ptr [edx + eax + 0x9a65], ecx
        R.eax = (0x1) | 0; // 5fddc0: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fddc5: add esp, 0x200
        return R.ret(2); // 5fddcb: ret 8
      case 0x5fddce:
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 5fddce: lea edx, [esp + 0x100]
        R.eax = (((R.esp) | 0)) | 0; // 5fddd5: lea eax, [esp]
        R.push((R.edx >>> 0)); // 5fddd9: push edx
        R.push((R.eax >>> 0)); // 5fddda: push eax
        R.push(0x0); // 5fdddb: push 0
        R.push(0x0); // 5fdddd: push 0
        R.push(0x9cf11c); // 5fdddf: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fdde4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fdde9: add esp, 0x14
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5fddec: lea ecx, [esp + 0x100]
        R.edx = (((R.esp) | 0)) | 0; // 5fddf3: lea edx, [esp]
        R.push(0x5b2); // 5fddf7: push 0x5b2
        R.push((R.ecx >>> 0)); // 5fddfc: push ecx
        R.push((R.edx >>> 0)); // 5fddfd: push edx
        pc = 0x5fddfe; continue;
      case 0x5fddfe:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5fddfe: call 0x90d130
        R.push((R.eax >>> 0)); // 5fde03: push eax
        R.push(0x9870e8); // 5fde04: push 0x9870e8
        R.push(0xae24d0); // 5fde09: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5fde0e: call 0x944c9f
        R.push(0x0); // 5fde13: push 0
        R.push(0xae24d0); // 5fde15: push 0xae24d0
        R.push(0x9870e0); // 5fde1a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5fde1f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5fde24: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5fde27: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fde31: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fde33: add esp, 0x200
        return R.ret(2); // 5fde39: ret 8
      default: throw new Error(`f_5fdd30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
