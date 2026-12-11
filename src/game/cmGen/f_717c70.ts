// 0x717c70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6c38c0=1tc, 6c38f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_717c70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x717c70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x717c70:
        R.push((R.esi >>> 0)); // 717c70: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 717c71: mov esi, ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 717c73: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 717c79: test ecx, ecx
        if (R.zf) { pc = 0x717c85; continue; } // 717c7b: je 0x717c85
        pc = 0x717c7d; continue;
      case 0x717c7d:
        R.push((R.esi >>> 0)); // 717c7d: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 717c7e: call 0x6c38c0
        pc = 0x717c87; continue; // 717c83: jmp 0x717c87
      case 0x717c85:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 717c85: xor eax, eax
        pc = 0x717c87; continue;
      case 0x717c87:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 717c87: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 717c8c: test ax, ax
        if (R.zf) { pc = 0x717cb3; continue; } // 717c8f: je 0x717cb3
        pc = 0x717c91; continue;
      case 0x717c91:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 717c91: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 717c97: test ecx, ecx
        if (R.zf) { pc = 0x717ca3; continue; } // 717c99: je 0x717ca3
        pc = 0x717c9b; continue;
      case 0x717c9b:
        R.push((R.esi >>> 0)); // 717c9b: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 717c9c: call 0x6c38f0
        pc = 0x717ca5; continue; // 717ca1: jmp 0x717ca5
      case 0x717ca3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 717ca3: xor eax, eax
        pc = 0x717ca5; continue;
      case 0x717ca5:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 717ca5: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 717caa: test ax, ax
        if (R.zf) { pc = 0x717cb3; continue; } // 717cad: je 0x717cb3
        pc = 0x717caf; continue;
      case 0x717caf:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 717caf: mov al, 1
        R.esi = (R.pop()) | 0; // 717cb1: pop esi
        return R.ret(0); // 717cb2: ret 
      case 0x717cb3:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 717cb3: xor al, al
        R.esi = (R.pop()) | 0; // 717cb5: pop esi
        return R.ret(0); // 717cb6: ret 
      default: throw new Error(`f_717c70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
