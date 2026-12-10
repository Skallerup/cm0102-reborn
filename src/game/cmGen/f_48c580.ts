// 0x48c580 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48c580(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48c580;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x48c580:
        R.eax = ((R.ecx >>> 0)) | 0; // 48c580: mov eax, ecx
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 48c582: or edx, 0xffffffff
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 48c585: xor ecx, ecx
        R.m.w32(((R.eax) | 0) >>> 0, 0x9689e8); // 48c587: mov dword ptr [eax], 0x9689e8
        R.m.w32(((R.eax + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 48c58d: mov dword ptr [eax + 0x18], ecx
        R.m.w16(((R.eax + 0x34) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 48c590: mov word ptr [eax + 0x34], cx
        R.m.w8(((R.eax + 0x42) | 0) >>> 0, 0x1); // 48c594: mov byte ptr [eax + 0x42], 1
        R.m.w32(((R.eax + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 48c598: mov dword ptr [eax + 0x20], edx
        R.m.w32(((R.eax + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 48c59b: mov dword ptr [eax + 0x1c], edx
        R.m.w16(((R.eax + 0x3a) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 48c59e: mov word ptr [eax + 0x3a], cx
        R.m.w8(((R.eax + 0x51) | 0) >>> 0, 0x14); // 48c5a2: mov byte ptr [eax + 0x51], 0x14
        R.m.w32(((R.eax + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 48c5a6: mov dword ptr [eax + 0x28], ecx
        R.m.w32(((R.eax + 0x4c) | 0) >>> 0, (R.ecx >>> 0)); // 48c5a9: mov dword ptr [eax + 0x4c], ecx
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 48c5ac: mov dword ptr [eax + 0x10], ecx
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 48c5af: mov dword ptr [eax + 8], ecx
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 48c5b2: mov dword ptr [eax + 0xc], ecx
        R.m.w32(((R.eax + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 48c5b5: mov dword ptr [eax + 0x30], edx
        R.m.w32(((R.eax + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 48c5b8: mov dword ptr [eax + 0x2c], ecx
        R.m.w32(((R.eax + 0x45) | 0) >>> 0, 0x1); // 48c5bb: mov dword ptr [eax + 0x45], 1
        R.m.w16(((R.eax + 0x3e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 48c5c2: mov word ptr [eax + 0x3e], cx
        R.m.w8(((R.eax + 0x52) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 48c5c6: mov byte ptr [eax + 0x52], cl
        R.m.w8(((R.eax + 0x49) | 0) >>> 0, 0x5); // 48c5c9: mov byte ptr [eax + 0x49], 5
        R.m.w8(((R.eax + 0x4a) | 0) >>> 0, 0x3); // 48c5cd: mov byte ptr [eax + 0x4a], 3
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 48c5d1: mov dword ptr [eax + 0x14], ecx
        R.m.w16(((R.eax + 0x38) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 48c5d4: mov word ptr [eax + 0x38], cx
        R.m.w16(((R.eax + 0x36) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 48c5d8: mov word ptr [eax + 0x36], cx
        R.m.w8(((R.eax + 0x4b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 48c5dc: mov byte ptr [eax + 0x4b], cl
        R.m.w32(((R.eax + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 48c5df: mov dword ptr [eax + 0x24], edx
        R.m.w8(((R.eax + 0x50) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 48c5e2: mov byte ptr [eax + 0x50], dl
        return R.ret(0); // 48c5e5: ret 
      default: throw new Error(`f_48c580: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
