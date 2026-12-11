// 0x6b6510 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 90c1d0=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b6510(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b6510;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b6510:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6b6510: mov ecx, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6b6514: mov edx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 6b6518: push esi
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 6b6519: mov eax, dword ptr [ecx + 4]
        R.esi = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 6b651c: mov esi, dword ptr [edx + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6b651f: sub eax, esi
        if (!R.zf) { pc = 0x6b656d; continue; } // 6b6521: jne 0x6b656d
        pc = 0x6b6523; continue;
      case 0x6b6523:
        R.eax = (((R.m.u8(((R.ecx + 0x46) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b6523: movsx eax, byte ptr [ecx + 0x46]
        R.esi = (((R.m.u8(((R.edx + 0x46) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b6527: movsx esi, byte ptr [edx + 0x46]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6b652b: sub eax, esi
        if (!R.zf) { pc = 0x6b656d; continue; } // 6b652d: jne 0x6b656d
        pc = 0x6b652f; continue;
      case 0x6b652f:
        R.eax = (((R.m.u16(((R.ecx + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b652f: movsx eax, word ptr [ecx + 0x36]
        R.esi = (((R.m.u16(((R.edx + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b6533: movsx esi, word ptr [edx + 0x36]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6b6537: sub eax, esi
        if (!R.zf) { pc = 0x6b656d; continue; } // 6b6539: jne 0x6b656d
        pc = 0x6b653b; continue;
      case 0x6b653b:
        R.eax = (((R.m.u16(((R.ecx + 0x38) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b653b: movsx eax, word ptr [ecx + 0x38]
        R.esi = (((R.m.u16(((R.edx + 0x38) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b653f: movsx esi, word ptr [edx + 0x38]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6b6543: sub eax, esi
        if (!R.zf) { pc = 0x6b656d; continue; } // 6b6545: jne 0x6b656d
        pc = 0x6b6547; continue;
      case 0x6b6547:
        R.eax = (((R.m.u16(((R.ecx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b6547: movsx eax, word ptr [ecx + 0x34]
        R.esi = (((R.m.u16(((R.edx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b654b: movsx esi, word ptr [edx + 0x34]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6b654f: sub eax, esi
        if (!R.zf) { pc = 0x6b656d; continue; } // 6b6551: jne 0x6b656d
        pc = 0x6b6553; continue;
      case 0x6b6553:
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6b6553: mov eax, dword ptr [edx + 0x20]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6b6556: mov ecx, dword ptr [ecx + 0x20]
        R.push(0x0); // 6b6559: push 0
        R.eax = (R.add((R.eax >>> 0), 0x38, 32)) | 0; // 6b655b: add eax, 0x38
        R.push(0x1); // 6b655e: push 1
        R.ecx = (R.add((R.ecx >>> 0), 0x38, 32)) | 0; // 6b6560: add ecx, 0x38
        R.push((R.eax >>> 0)); // 6b6563: push eax
        R.push((R.ecx >>> 0)); // 6b6564: push ecx
        R.call(0x90c1d0, { n: 4, thisEcx: true, calleeClean: false }); // 6b6565: call 0x90c1d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6b656a: add esp, 0x10
        pc = 0x6b656d; continue;
      case 0x6b656d:
        R.esi = (R.pop()) | 0; // 6b656d: pop esi
        return R.ret(0); // 6b656e: ret 
      default: throw new Error(`f_6b6510: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
