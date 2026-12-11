// 0x48e190 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48e190(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48e190;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x48e190:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 48e190: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 48e194: push esi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x42) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48e195: mov al, byte ptr [edx + 0x42]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 48e198: cmp al, 0xff
        if (R.zf) { pc = 0x48e1a5; continue; } // 48e19a: je 0x48e1a5
        pc = 0x48e19c; continue;
      case 0x48e19c:
        R.ecx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 48e19c: mov ecx, dword ptr [ecx + 0xc]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 48e19f: movsx eax, al
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 48e1a2: mov ecx, dword ptr [ecx + eax*4]
        pc = 0x48e1a5; continue;
      case 0x48e1a5:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 48e1a5: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 48e1a9: mov eax, dword ptr [ecx]
        R.push((R.esi >>> 0)); // 48e1ab: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 48e1ac: mov esi, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 48e1b0: push esi
        R.push((R.edx >>> 0)); // 48e1b1: push edx
        R.callInd(R.m.u32(((R.eax + 0x54) | 0) >>> 0)); // 48e1b2: call dword ptr [eax + 0x54]
        R.esi = (R.pop()) | 0; // 48e1b5: pop esi
        return R.ret(3); // 48e1b6: ret 0xc
      default: throw new Error(`f_48e190: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
