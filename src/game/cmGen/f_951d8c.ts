// 0x951d8c – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_951d8c(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x951d8c;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x951d8c:
        R.push((R.ebx >>> 0)); // 951d8c: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 951d8d: xor ebx, ebx
        R.sub(R.m.u32(((0xde3298) | 0) >>> 0), (R.ebx >>> 0), 32); // 951d8f: cmp dword ptr [0xde3298], ebx
        R.push((R.esi >>> 0)); // 951d95: push esi
        R.push((R.edi >>> 0)); // 951d96: push edi
        if (!R.zf) { pc = 0x951ddb; continue; } // 951d97: jne 0x951ddb
        pc = 0x951d99; continue;
      case 0x951d99:
        R.push(0x9719b8); // 951d99: push 0x9719b8
        R.api('kernel32.dll!LoadLibraryA'); // 951d9e: call dword ptr [0x9670b4]
        R.edi = ((R.eax >>> 0)) | 0; // 951da4: mov edi, eax
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 951da6: cmp edi, ebx
        if (R.zf) { pc = 0x951e11; continue; } // 951da8: je 0x951e11
        pc = 0x951daa; continue;
      case 0x951daa:
        R.esi = (0x5859bc) | 0; // 951daa: mov esi, dword ptr [0x9670b8]
        R.push(0x9719ac); // 951db0: push 0x9719ac
        R.push((R.edi >>> 0)); // 951db5: push edi
        R.callInd((R.esi >>> 0)); // 951db6: call esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 951db8: test eax, eax
        R.m.w32(((0xde3298) | 0) >>> 0, (R.eax >>> 0)); // 951dba: mov dword ptr [0xde3298], eax
        if (R.zf) { pc = 0x951e11; continue; } // 951dbf: je 0x951e11
        pc = 0x951dc1; continue;
      case 0x951dc1:
        R.push(0x97199c); // 951dc1: push 0x97199c
        R.push((R.edi >>> 0)); // 951dc6: push edi
        R.callInd((R.esi >>> 0)); // 951dc7: call esi
        R.push(0x971988); // 951dc9: push 0x971988
        R.push((R.edi >>> 0)); // 951dce: push edi
        R.m.w32(((0xde329c) | 0) >>> 0, (R.eax >>> 0)); // 951dcf: mov dword ptr [0xde329c], eax
        R.callInd((R.esi >>> 0)); // 951dd4: call esi
        R.m.w32(((0xde32a0) | 0) >>> 0, (R.eax >>> 0)); // 951dd6: mov dword ptr [0xde32a0], eax
        pc = 0x951ddb; continue;
      case 0x951ddb:
        R.eax = (R.m.u32(((0xde329c) | 0) >>> 0)) | 0; // 951ddb: mov eax, dword ptr [0xde329c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 951de0: test eax, eax
        if (R.zf) { pc = 0x951dfa; continue; } // 951de2: je 0x951dfa
        pc = 0x951de4; continue;
      case 0x951de4:
        R.callInd((R.eax >>> 0)); // 951de4: call eax
        R.ebx = ((R.eax >>> 0)) | 0; // 951de6: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 951de8: test ebx, ebx
        if (R.zf) { pc = 0x951dfa; continue; } // 951dea: je 0x951dfa
        pc = 0x951dec; continue;
      case 0x951dec:
        R.eax = (R.m.u32(((0xde32a0) | 0) >>> 0)) | 0; // 951dec: mov eax, dword ptr [0xde32a0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 951df1: test eax, eax
        if (R.zf) { pc = 0x951dfa; continue; } // 951df3: je 0x951dfa
        pc = 0x951df5; continue;
      case 0x951df5:
        R.push((R.ebx >>> 0)); // 951df5: push ebx
        R.callInd((R.eax >>> 0)); // 951df6: call eax
        R.ebx = ((R.eax >>> 0)) | 0; // 951df8: mov ebx, eax
        pc = 0x951dfa; continue;
      case 0x951dfa:
        R.push(R.m.u32(((R.esp + 0x18) | 0) >>> 0)); // 951dfa: push dword ptr [esp + 0x18]
        R.push(R.m.u32(((R.esp + 0x18) | 0) >>> 0)); // 951dfe: push dword ptr [esp + 0x18]
        R.push(R.m.u32(((R.esp + 0x18) | 0) >>> 0)); // 951e02: push dword ptr [esp + 0x18]
        R.push((R.ebx >>> 0)); // 951e06: push ebx
        R.callInd(R.m.u32(((0xde3298) | 0) >>> 0)); // 951e07: call dword ptr [0xde3298]
        pc = 0x951e0d; continue;
      case 0x951e0d:
        R.edi = (R.pop()) | 0; // 951e0d: pop edi
        R.esi = (R.pop()) | 0; // 951e0e: pop esi
        R.ebx = (R.pop()) | 0; // 951e0f: pop ebx
        return R.ret(0); // 951e10: ret 
      case 0x951e11:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 951e11: xor eax, eax
        pc = 0x951e0d; continue; // 951e13: jmp 0x951e0d
      default: throw new Error(`f_951d8c: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
