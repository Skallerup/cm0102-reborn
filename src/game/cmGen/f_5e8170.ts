// 0x5e8170 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e8170(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e8170;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e8170:
        R.eax = (R.m.u32(((0x9cd804) | 0) >>> 0)) | 0; // 5e8170: mov eax, dword ptr [0x9cd804]
        R.push((R.esi >>> 0)); // 5e8175: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5e8176: mov esi, dword ptr [esp + 8]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5e817a: cmp eax, esi
        if (R.zf) { pc = 0x5e81d5; continue; } // 5e817c: je 0x5e81d5
        pc = 0x5e817e; continue;
      case 0x5e817e:
        R.push((R.edi >>> 0)); // 5e817e: push edi
        R.edi = (0x585ab2) | 0; // 5e817f: mov edi, dword ptr [0x9671c0]
        R.push(0x0); // 5e8185: push 0
        R.m.w32(((0x9cd804) | 0) >>> 0, (R.esi >>> 0)); // 5e8187: mov dword ptr [0x9cd804], esi
        R.callInd((R.edi >>> 0)); // 5e818d: call edi
        R.eax = ((R.esi >>> 0)) | 0; // 5e818f: mov eax, esi
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 5e8191: sub eax, 0
        if (R.zf) { pc = 0x5e81c3; continue; } // 5e8194: je 0x5e81c3
        pc = 0x5e8196; continue;
      case 0x5e8196:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5e8196: dec eax
        if (R.zf) { pc = 0x5e81af; continue; } // 5e8197: je 0x5e81af
        pc = 0x5e8199; continue;
      case 0x5e8199:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5e8199: dec eax
        if (!R.zf) { pc = 0x5e81d0; continue; } // 5e819a: jne 0x5e81d0
        pc = 0x5e819c; continue;
      case 0x5e819c:
        R.eax = (R.m.u32(((0xaebe20) | 0) >>> 0)) | 0; // 5e819c: mov eax, dword ptr [0xaebe20]
        R.push((R.eax >>> 0)); // 5e81a1: push eax
        R.api('user32.dll!SetCursor'); // 5e81a2: call dword ptr [0x9671bc]
        R.push(0x1); // 5e81a8: push 1
        R.callInd((R.edi >>> 0)); // 5e81aa: call edi
        R.edi = (R.pop()) | 0; // 5e81ac: pop edi
        R.esi = (R.pop()) | 0; // 5e81ad: pop esi
        return R.ret(0); // 5e81ae: ret 
      case 0x5e81af:
        R.ecx = (R.m.u32(((0xaebe1c) | 0) >>> 0)) | 0; // 5e81af: mov ecx, dword ptr [0xaebe1c]
        R.push((R.ecx >>> 0)); // 5e81b5: push ecx
        R.api('user32.dll!SetCursor'); // 5e81b6: call dword ptr [0x9671bc]
        R.push(0x1); // 5e81bc: push 1
        R.callInd((R.edi >>> 0)); // 5e81be: call edi
        R.edi = (R.pop()) | 0; // 5e81c0: pop edi
        R.esi = (R.pop()) | 0; // 5e81c1: pop esi
        return R.ret(0); // 5e81c2: ret 
      case 0x5e81c3:
        R.edx = (R.m.u32(((0xaebe24) | 0) >>> 0)) | 0; // 5e81c3: mov edx, dword ptr [0xaebe24]
        R.push((R.edx >>> 0)); // 5e81c9: push edx
        R.api('user32.dll!SetCursor'); // 5e81ca: call dword ptr [0x9671bc]
        pc = 0x5e81d0; continue;
      case 0x5e81d0:
        R.push(0x1); // 5e81d0: push 1
        R.callInd((R.edi >>> 0)); // 5e81d2: call edi
        R.edi = (R.pop()) | 0; // 5e81d4: pop edi
        pc = 0x5e81d5; continue;
      case 0x5e81d5:
        R.esi = (R.pop()) | 0; // 5e81d5: pop esi
        return R.ret(0); // 5e81d6: ret 
      default: throw new Error(`f_5e8170: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
