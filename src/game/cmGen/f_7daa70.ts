// 0x7daa70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 946fa0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7daa70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7daa70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7daa70:
        R.push((R.esi >>> 0)); // 7daa70: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7daa71: mov esi, dword ptr [esp + 8]
        R.push(0x64); // 7daa75: push 0x64
        R.push(0xa794a8); // 7daa77: push 0xa794a8
        R.push((R.esi >>> 0)); // 7daa7c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7daa7d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7daa82: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7daa85: test eax, eax
        if (!R.zf) { pc = 0x7daa8f; continue; } // 7daa87: jne 0x7daa8f
        pc = 0x7daa89; continue;
      case 0x7daa89:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7daa89: mov al, 1
        R.esi = (R.pop()) | 0; // 7daa8b: pop esi
        return R.ret(1); // 7daa8c: ret 4
      case 0x7daa8f:
        R.push(0x64); // 7daa8f: push 0x64
        R.push(0xa79498); // 7daa91: push 0xa79498
        R.push((R.esi >>> 0)); // 7daa96: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7daa97: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7daa9c: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7daa9f: test eax, eax
        if (!R.zf) { pc = 0x7daaa9; continue; } // 7daaa1: jne 0x7daaa9
        pc = 0x7daaa3; continue;
      case 0x7daaa3:
        R.eax = ((R.eax & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 7daaa3: mov al, 7
        R.esi = (R.pop()) | 0; // 7daaa5: pop esi
        return R.ret(1); // 7daaa6: ret 4
      case 0x7daaa9:
        R.push(0x64); // 7daaa9: push 0x64
        R.push(0xa79490); // 7daaab: push 0xa79490
        R.push((R.esi >>> 0)); // 7daab0: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7daab1: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7daab6: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7daab9: test eax, eax
        if (!R.zf) { pc = 0x7daac3; continue; } // 7daabb: jne 0x7daac3
        pc = 0x7daabd; continue;
      case 0x7daabd:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7daabd: xor al, al
        R.esi = (R.pop()) | 0; // 7daabf: pop esi
        return R.ret(1); // 7daac0: ret 4
      case 0x7daac3:
        R.push(0x64); // 7daac3: push 0x64
        R.push(0xa79488); // 7daac5: push 0xa79488
        R.push((R.esi >>> 0)); // 7daaca: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7daacb: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7daad0: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7daad3: test eax, eax
        if (!R.zf) { pc = 0x7daadd; continue; } // 7daad5: jne 0x7daadd
        pc = 0x7daad7; continue;
      case 0x7daad7:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 7daad7: mov al, 3
        R.esi = (R.pop()) | 0; // 7daad9: pop esi
        return R.ret(1); // 7daada: ret 4
      case 0x7daadd:
        R.push(0x64); // 7daadd: push 0x64
        R.push(0xa7947c); // 7daadf: push 0xa7947c
        R.push((R.esi >>> 0)); // 7daae4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7daae5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7daaea: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7daaed: test eax, eax
        if (!R.zf) { pc = 0x7daaf7; continue; } // 7daaef: jne 0x7daaf7
        pc = 0x7daaf1; continue;
      case 0x7daaf1:
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 7daaf1: mov al, 5
        R.esi = (R.pop()) | 0; // 7daaf3: pop esi
        return R.ret(1); // 7daaf4: ret 4
      case 0x7daaf7:
        R.push(0x64); // 7daaf7: push 0x64
        R.push(0xa79470); // 7daaf9: push 0xa79470
        R.push((R.esi >>> 0)); // 7daafe: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7daaff: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7dab04: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7dab07: test eax, eax
        if (!R.zf) { pc = 0x7dab11; continue; } // 7dab09: jne 0x7dab11
        pc = 0x7dab0b; continue;
      case 0x7dab0b:
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 7dab0b: mov al, 4
        R.esi = (R.pop()) | 0; // 7dab0d: pop esi
        return R.ret(1); // 7dab0e: ret 4
      case 0x7dab11:
        R.push(0x64); // 7dab11: push 0x64
        R.push(0xa79464); // 7dab13: push 0xa79464
        R.push((R.esi >>> 0)); // 7dab18: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7dab19: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7dab1e: add esp, 0xc
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 7dab21: neg eax
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 7dab23: sbb al, al
        R.esi = (R.pop()) | 0; // 7dab25: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 7dab26: and al, 0xfd
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 7dab28: add al, 2
        return R.ret(1); // 7dab2a: ret 4
      default: throw new Error(`f_7daa70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
