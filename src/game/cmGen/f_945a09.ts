// 0x945a09 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=0t, 94ae85=3, 94af38=0, 94af9e=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_945a09(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x945a09;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x945a09:
        R.push((R.esi >>> 0)); // 945a09: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 945a0a: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 945a0e: push edi
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 945a0f: or edi, 0xffffffff
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 945a12: mov eax, dword ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 945a15: test al, 0x40
        if (R.zf) { pc = 0x945a1e; continue; } // 945a17: je 0x945a1e
        pc = 0x945a19; continue;
      case 0x945a19:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 945a19: or eax, 0xffffffff
        pc = 0x945a58; continue; // 945a1c: jmp 0x945a58
      case 0x945a1e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x83, 8); // 945a1e: test al, 0x83
        if (R.zf) { pc = 0x945a56; continue; } // 945a20: je 0x945a56
        pc = 0x945a22; continue;
      case 0x945a22:
        R.push((R.esi >>> 0)); // 945a22: push esi
        R.call(0x94af9e, { n: 0, thisEcx: false, calleeClean: false }); // 945a23: call 0x94af9e
        R.push((R.esi >>> 0)); // 945a28: push esi
        R.edi = ((R.eax >>> 0)) | 0; // 945a29: mov edi, eax
        R.call(0x94af38, { n: 0, thisEcx: false, calleeClean: false }); // 945a2b: call 0x94af38
        R.push(R.m.u32(((R.esi + 0x10) | 0) >>> 0)); // 945a30: push dword ptr [esi + 0x10]
        R.call(0x94ae85, { n: 3, thisEcx: false, calleeClean: false }); // 945a33: call 0x94ae85
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 945a38: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 945a3b: test eax, eax
        if (!R.cL) { pc = 0x945a44; continue; } // 945a3d: jge 0x945a44
        pc = 0x945a3f; continue;
      case 0x945a3f:
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 945a3f: or edi, 0xffffffff
        pc = 0x945a56; continue; // 945a42: jmp 0x945a56
      case 0x945a44:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 945a44: mov eax, dword ptr [esi + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 945a47: test eax, eax
        if (R.zf) { pc = 0x945a56; continue; } // 945a49: je 0x945a56
        pc = 0x945a4b; continue;
      case 0x945a4b:
        R.push((R.eax >>> 0)); // 945a4b: push eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 945a4c: call 0x9452ca
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, R.logic(R.m.u32(((R.esi + 0x1c) | 0) >>> 0) & 0x0, 32)); // 945a51: and dword ptr [esi + 0x1c], 0
        R.ecx = (R.pop()) | 0; // 945a55: pop ecx
        pc = 0x945a56; continue;
      case 0x945a56:
        R.eax = ((R.edi >>> 0)) | 0; // 945a56: mov eax, edi
        pc = 0x945a58; continue;
      case 0x945a58:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, R.logic(R.m.u32(((R.esi + 0xc) | 0) >>> 0) & 0x0, 32)); // 945a58: and dword ptr [esi + 0xc], 0
        R.edi = (R.pop()) | 0; // 945a5c: pop edi
        R.esi = (R.pop()) | 0; // 945a5d: pop esi
        return R.ret(0); // 945a5e: ret 
      default: throw new Error(`f_945a09: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
