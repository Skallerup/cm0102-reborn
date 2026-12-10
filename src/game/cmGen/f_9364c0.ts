// 0x9364c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9364c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9364c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9364c0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 9364c0: mov eax, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9364c4: test eax, eax
        if (R.zf) { pc = 0x9364dc; continue; } // 9364c6: je 0x9364dc
        pc = 0x9364c8; continue;
      case 0x9364c8:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xa5a0f5a5, 32); // 9364c8: cmp dword ptr [eax], 0xa5a0f5a5
        if (!R.zf) { pc = 0x9364dc; continue; } // 9364ce: jne 0x9364dc
        pc = 0x9364d0; continue;
      case 0x9364d0:
        R.sub(R.m.u32(((R.eax + 0x44c) | 0) >>> 0), 0xfa55af0, 32); // 9364d0: cmp dword ptr [eax + 0x44c], 0xfa55af0
        if (R.zf) { pc = 0x9364e0; continue; } // 9364da: je 0x9364e0
        pc = 0x9364dc; continue;
      case 0x9364dc:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 9364dc: or eax, 0xffffffff
        return R.ret(0); // 9364df: ret 
      case 0x9364e0:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 9364e0: mov ecx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 9364e4: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 9364e5: mov esi, dword ptr [esp + 0xc]
        R.m.w32(((R.eax + 0x2a6) | 0) >>> 0, (R.ecx >>> 0)); // 9364e9: mov dword ptr [eax + 0x2a6], ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 9364ef: test esi, esi
        if (R.zf) { pc = 0x936502; continue; } // 9364f1: je 0x936502
        pc = 0x9364f3; continue;
      case 0x9364f3:
        R.push((R.edi >>> 0)); // 9364f3: push edi
        R.edi = (((R.eax + 0x34e) | 0)) | 0; // 9364f4: lea edi, [eax + 0x34e]
        R.ecx = (0x1b) | 0; // 9364fa: mov ecx, 0x1b
        R.str('rep movsd'); // 9364ff: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.edi = (R.pop()) | 0; // 936501: pop edi
        pc = 0x936502; continue;
      case 0x936502:
        R.m.w8(((R.eax + 0x443) | 0) >>> 0, 0x1); // 936502: mov byte ptr [eax + 0x443], 1
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 936509: xor eax, eax
        R.esi = (R.pop()) | 0; // 93650b: pop esi
        return R.ret(0); // 93650c: ret 
      default: throw new Error(`f_9364c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
