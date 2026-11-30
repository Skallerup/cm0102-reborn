// 0x757fa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x757fa0, 0x757faf, 0x757fbd, 0x757fc3, 0x757fc7, 0x757fcd, 0x757fd1, 0x757fd7, 0x757fdb, 0x757fe1, 0x757feb, 0x757ff9, 0x758003, 0x758008]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
function f_757fa0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 757fa0
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 757fa0: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 757fa4: mov ecx, dword ptr [eax + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x186a, 16); // 757fa7: cmp word ptr [ecx + 0xb], 0x186a
        if (R.cLE) { pc = 10; continue; } // 757fad: jle 0x757feb
        pc = 1; continue;
      case 1: // 757faf
        R.push(0x64); // 757faf: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 757fb1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 757fb6: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 757fb9: test al, al
        if (!R.zf) { pc = 3; continue; } // 757fbb: jne 0x757fc3
        pc = 2; continue;
      case 2: // 757fbd
        R.eax = (0x6) | 0; // 757fbd: mov eax, 6
        R.rv = R.ret(0); return -1; // 757fc2: ret 
      case 3: // 757fc3
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 757fc3: cmp al, 8
        if (!R.cL) { pc = 5; continue; } // 757fc5: jge 0x757fcd
        pc = 4; continue;
      case 4: // 757fc7
        R.eax = (0x3) | 0; // 757fc7: mov eax, 3
        R.rv = R.ret(0); return -1; // 757fcc: ret 
      case 5: // 757fcd
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 757fcd: cmp al, 0xf
        if (!R.cL) { pc = 7; continue; } // 757fcf: jge 0x757fd7
        pc = 6; continue;
      case 6: // 757fd1
        R.eax = (0x5) | 0; // 757fd1: mov eax, 5
        R.rv = R.ret(0); return -1; // 757fd6: ret 
      case 7: // 757fd7
        R.sub(((R.eax >>> 0) & 0xff), 0x28, 8); // 757fd7: cmp al, 0x28
        if (!R.cL) { pc = 9; continue; } // 757fd9: jge 0x757fe1
        pc = 8; continue;
      case 8: // 757fdb
        R.eax = (0x2) | 0; // 757fdb: mov eax, 2
        R.rv = R.ret(0); return -1; // 757fe0: ret 
      case 9: // 757fe1
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 757fe1: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xff), 0x3c, 8); // 757fe3: cmp al, 0x3c
        R.edx = ((R.edx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 757fe5: setge dl
        R.eax = ((R.edx >>> 0)) | 0; // 757fe8: mov eax, edx
        R.rv = R.ret(0); return -1; // 757fea: ret 
      case 10: // 757feb
        R.push(0x4); // 757feb: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 757fed: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 757ff2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 757ff5: test eax, eax
        if (R.cL) { pc = 12; continue; } // 757ff7: jl 0x758003
        pc = 11; continue;
      case 11: // 757ff9
        R.sub((R.eax >>> 0), 0x2, 32); // 757ff9: cmp eax, 2
        R.eax = (0x2) | 0; // 757ffc: mov eax, 2
        if (R.cLE) { pc = 13; continue; } // 758001: jle 0x758008
        pc = 12; continue;
      case 12: // 758003
        R.eax = (0x4) | 0; // 758003: mov eax, 4
        pc = 13; continue;
      case 13: // 758008
        R.rv = R.ret(0); return -1; // 758008: ret 
      default: return pc;
    }
  }
}
export function f_757fa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 14) throw new Error(`f_757fa0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_757fa0_0(R, pc); break;
      default: throw new Error(`f_757fa0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_757fa0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_757fa0.shared = true;
