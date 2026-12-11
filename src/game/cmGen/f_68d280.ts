// 0x68d280 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d010=0t, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68d280(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68d280;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68d280:
        R.eax = (R.m.u32(((R.ecx + 0x2) | 0) >>> 0)) | 0; // 68d280: mov eax, dword ptr [ecx + 2]
        R.push((R.esi >>> 0)); // 68d283: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 68d284: mov esi, dword ptr [esp + 8]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 68d288: cmp esi, eax
        if (!R.zf) { pc = 0x68d294; continue; } // 68d28a: jne 0x68d294
        pc = 0x68d28c; continue;
      case 0x68d28c:
        R.eax = (R.m.u32(((R.esi + 0x6) | 0) >>> 0)) | 0; // 68d28c: mov eax, dword ptr [esi + 6]
        R.m.w32(((R.ecx + 0x2) | 0) >>> 0, (R.eax >>> 0)); // 68d28f: mov dword ptr [ecx + 2], eax
        pc = 0x68d29d; continue; // 68d292: jmp 0x68d29d
      case 0x68d294:
        R.edx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 68d294: mov edx, dword ptr [esi + 0xa]
        R.eax = (R.m.u32(((R.esi + 0x6) | 0) >>> 0)) | 0; // 68d297: mov eax, dword ptr [esi + 6]
        R.m.w32(((R.edx + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 68d29a: mov dword ptr [edx + 6], eax
        pc = 0x68d29d; continue;
      case 0x68d29d:
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + 0x6) | 0) >>> 0), 32); // 68d29d: cmp esi, dword ptr [ecx + 6]
        if (!R.zf) { pc = 0x68d2aa; continue; } // 68d2a0: jne 0x68d2aa
        pc = 0x68d2a2; continue;
      case 0x68d2a2:
        R.edx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 68d2a2: mov edx, dword ptr [esi + 0xa]
        R.m.w32(((R.ecx + 0x6) | 0) >>> 0, (R.edx >>> 0)); // 68d2a5: mov dword ptr [ecx + 6], edx
        pc = 0x68d2b3; continue; // 68d2a8: jmp 0x68d2b3
      case 0x68d2aa:
        R.eax = (R.m.u32(((R.esi + 0x6) | 0) >>> 0)) | 0; // 68d2aa: mov eax, dword ptr [esi + 6]
        R.edx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 68d2ad: mov edx, dword ptr [esi + 0xa]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 68d2b0: mov dword ptr [eax + 0xa], edx
        pc = 0x68d2b3; continue;
      case 0x68d2b3:
        R.eax = (R.m.u32(((R.ecx + 0xa) | 0) >>> 0)) | 0; // 68d2b3: mov eax, dword ptr [ecx + 0xa]
        R.m.w16(((R.ecx) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx) | 0) >>> 0), -1, 16)); // 68d2b6: dec word ptr [ecx]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 68d2b9: cmp esi, eax
        if (!R.zf) { pc = 0x68d2c3; continue; } // 68d2bb: jne 0x68d2c3
        pc = 0x68d2bd; continue;
      case 0x68d2bd:
        R.eax = (R.m.u32(((R.eax + 0x6) | 0) >>> 0)) | 0; // 68d2bd: mov eax, dword ptr [eax + 6]
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 68d2c0: mov dword ptr [ecx + 0xa], eax
        pc = 0x68d2c3; continue;
      case 0x68d2c3:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 68d2c3: test esi, esi
        if (R.zf) { pc = 0x68d2d7; continue; } // 68d2c5: je 0x68d2d7
        pc = 0x68d2c7; continue;
      case 0x68d2c7:
        R.ecx = ((R.esi >>> 0)) | 0; // 68d2c7: mov ecx, esi
        R.call(0x68d010, { n: 0, thisEcx: true, calleeClean: false }); // 68d2c9: call 0x68d010
        R.push((R.esi >>> 0)); // 68d2ce: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68d2cf: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68d2d4: add esp, 4
        pc = 0x68d2d7; continue;
      case 0x68d2d7:
        R.eax = (0x1) | 0; // 68d2d7: mov eax, 1
        R.esi = (R.pop()) | 0; // 68d2dc: pop esi
        return R.ret(1); // 68d2dd: ret 4
      default: throw new Error(`f_68d280: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
