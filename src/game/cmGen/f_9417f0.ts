// 0x9417f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9417f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9417f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9417f0:
        R.push((R.ebx >>> 0)); // 9417f0: push ebx
        R.push((R.ebp >>> 0)); // 9417f1: push ebp
        R.push((R.esi >>> 0)); // 9417f2: push esi
        R.push((R.edi >>> 0)); // 9417f3: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9417f4: mov edi, dword ptr [esp + 0x14]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 9417f8: xor ebp, ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 9417fa: xor esi, esi
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 9417fc: mov eax, dword ptr [edi]
        pc = 0x9417fe; continue;
      case 0x9417fe:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 9417fe: mov edx, dword ptr [edi + 4]
        R.ecx = ((R.esi >>> 0)) | 0; // 941801: mov ecx, esi
        R.esi = (R.add((R.esi >>> 0), 0x7, 32)) | 0; // 941803: add esi, 7
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 941806: mov bl, byte ptr [eax + edx]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 941809: inc edx
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 94180a: mov dword ptr [edi + 4], edx
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 94180d: mov dl, bl
        R.edx = (R.logic((R.edx >>> 0) & 0x7f, 32)) | 0; // 94180f: and edx, 0x7f
        R.edx = (R.shl((R.edx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 941812: shl edx, cl
        R.ebp = (R.logic((R.ebp >>> 0) | (R.edx >>> 0), 32)) | 0; // 941814: or ebp, edx
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 941816: test bl, 0x80
        if (!R.zf) { pc = 0x9417fe; continue; } // 941819: jne 0x9417fe
        pc = 0x94181b; continue;
      case 0x94181b:
        R.edi = (R.pop()) | 0; // 94181b: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 94181c: mov eax, ebp
        R.esi = (R.pop()) | 0; // 94181e: pop esi
        R.ebp = (R.pop()) | 0; // 94181f: pop ebp
        R.ebx = (R.pop()) | 0; // 941820: pop ebx
        return R.ret(0); // 941821: ret 
      default: throw new Error(`f_9417f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
