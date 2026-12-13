// 0x556210 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_556210(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x556210;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x556210:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 556210: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 556214: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 556216: mov eax, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 55621b: mov eax, dword ptr [eax + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55621e: test eax, eax
        if (R.zf) { pc = 0x556239; continue; } // 556220: je 0x556239
        pc = 0x556222; continue;
      case 0x556222:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556222: mov al, byte ptr [eax + 0x50]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 556225: cmp al, 0xff
        if (R.zf) { pc = 0x556239; continue; } // 556227: je 0x556239
        pc = 0x556229; continue;
      case 0x556229:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 556229: movsx edx, al
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 55622c: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 55622e: mov ecx, dword ptr [eax + edx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 556231: test ecx, ecx
        if (R.zf) { pc = 0x556239; continue; } // 556233: je 0x556239
        pc = 0x556235; continue;
      case 0x556235:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 556235: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx) | 0) >>> 0)); // 556237: call dword ptr [edx]
        pc = 0x556239; continue;
      case 0x556239:
        return R.ret(1); // 556239: ret 4
      default: throw new Error(`f_556210: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
