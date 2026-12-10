// 0x94fe2a – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94fded=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94fe2a(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94fe2a;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94fe2a:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 94fe2a: mov eax, dword ptr [esp + 4]
        R.sub((R.eax >>> 0), R.m.u32(((0xde43e0) | 0) >>> 0), 32); // 94fe2e: cmp eax, dword ptr [0xde43e0]
        if (!R.cf) { pc = 0x94fe73; continue; } // 94fe34: jae 0x94fe73
        pc = 0x94fe36; continue;
      case 0x94fe36:
        R.ecx = ((R.eax >>> 0)) | 0; // 94fe36: mov ecx, eax
        R.edx = ((R.eax >>> 0)) | 0; // 94fe38: mov edx, eax
        R.ecx = (R.sar((R.ecx >>> 0), 0x5, 32)) | 0; // 94fe3a: sar ecx, 5
        R.edx = (R.logic((R.edx >>> 0) & 0x1f, 32)) | 0; // 94fe3d: and edx, 0x1f
        R.ecx = (R.m.u32(((R.ecx * 4 + 0xde42e0) | 0) >>> 0)) | 0; // 94fe40: mov ecx, dword ptr [ecx*4 + 0xde42e0]
        R.logic(R.m.u8(((R.ecx + R.edx * 8 + 0x4) | 0) >>> 0) & 0x1, 8); // 94fe47: test byte ptr [ecx + edx*8 + 4], 1
        if (R.zf) { pc = 0x94fe73; continue; } // 94fe4c: je 0x94fe73
        pc = 0x94fe4e; continue;
      case 0x94fe4e:
        R.push((R.eax >>> 0)); // 94fe4e: push eax
        R.call(0x94fded, { n: 0, thisEcx: false, calleeClean: false }); // 94fe4f: call 0x94fded
        R.ecx = (R.pop()) | 0; // 94fe54: pop ecx
        R.push((R.eax >>> 0)); // 94fe55: push eax
        R.api('kernel32.dll!FlushFileBuffers'); // 94fe56: call dword ptr [0x967064]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94fe5c: test eax, eax
        if (!R.zf) { pc = 0x94fe68; continue; } // 94fe5e: jne 0x94fe68
        pc = 0x94fe60; continue;
      case 0x94fe60:
        R.api('kernel32.dll!GetLastError'); // 94fe60: call dword ptr [0x9670e8]
        pc = 0x94fe6a; continue; // 94fe66: jmp 0x94fe6a
      case 0x94fe68:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94fe68: xor eax, eax
        pc = 0x94fe6a; continue;
      case 0x94fe6a:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94fe6a: test eax, eax
        if (R.zf) { pc = 0x94fe80; continue; } // 94fe6c: je 0x94fe80
        pc = 0x94fe6e; continue;
      case 0x94fe6e:
        R.m.w32(((0xde2f90) | 0) >>> 0, (R.eax >>> 0)); // 94fe6e: mov dword ptr [0xde2f90], eax
        pc = 0x94fe73; continue;
      case 0x94fe73:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x9); // 94fe73: mov dword ptr [0xde2f8c], 9
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 94fe7d: or eax, 0xffffffff
        pc = 0x94fe80; continue;
      case 0x94fe80:
        return R.ret(0); // 94fe80: ret 
      default: throw new Error(`f_94fe2a: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
