// 0x556240 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_556240(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x556240;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x556240:
        R.push((R.ebx >>> 0)); // 556240: push ebx
        R.push((R.ebp >>> 0)); // 556241: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 556242: mov ebp, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 556246: push esi
        R.push((R.edi >>> 0)); // 556247: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 556248: mov edi, ecx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 55624a: xor esi, esi
        R.ebx = (0x2b) | 0; // 55624c: mov ebx, 0x2b
        pc = 0x556251; continue;
      case 0x556251:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 556251: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi + R.eax) | 0) >>> 0)) | 0; // 556253: mov ecx, dword ptr [esi + eax]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 556256: test ecx, ecx
        if (R.zf) { pc = 0x556260; continue; } // 556258: je 0x556260
        pc = 0x55625a; continue;
      case 0x55625a:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 55625a: mov edx, dword ptr [ecx]
        R.push((R.ebp >>> 0)); // 55625c: push ebp
        R.callInd(R.m.u32(((R.edx + 0x4) | 0) >>> 0)); // 55625d: call dword ptr [edx + 4]
        pc = 0x556260; continue;
      case 0x556260:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 556260: add esi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 556263: dec ebx
        if (!R.zf) { pc = 0x556251; continue; } // 556264: jne 0x556251
        pc = 0x556266; continue;
      case 0x556266:
        R.edi = (R.pop()) | 0; // 556266: pop edi
        R.esi = (R.pop()) | 0; // 556267: pop esi
        R.ebp = (R.pop()) | 0; // 556268: pop ebp
        R.ebx = (R.pop()) | 0; // 556269: pop ebx
        return R.ret(1); // 55626a: ret 4
      default: throw new Error(`f_556240: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
