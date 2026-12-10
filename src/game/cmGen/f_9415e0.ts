// 0x9415e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9415e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9415e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9415e0:
        R.push((R.ebx >>> 0)); // 9415e0: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9415e1: mov ebx, dword ptr [esp + 0x10]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 9415e5: test ebx, ebx
        if (R.cLE) { pc = 0x941613; continue; } // 9415e7: jle 0x941613
        pc = 0x9415e9; continue;
      case 0x9415e9:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 9415e9: mov edx, dword ptr [esp + 8]
        R.push((R.ebp >>> 0)); // 9415ed: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 9415ee: mov ecx, ebx
        R.push((R.esi >>> 0)); // 9415f0: push esi
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 9415f1: mov eax, dword ptr [edx + 4]
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 9415f4: mov esi, dword ptr [edx]
        R.ebp = ((R.ecx >>> 0)) | 0; // 9415f6: mov ebp, ecx
        R.push((R.edi >>> 0)); // 9415f8: push edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9415f9: mov edi, dword ptr [esp + 0x18]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 9415fd: add esi, eax
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 9415ff: shr ecx, 2
        R.str('rep movsd'); // 941602: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 941604: mov ecx, ebp
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 941606: and ecx, 3
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 941609: add eax, ebx
        R.str('rep movsb'); // 94160b: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 94160d: pop edi
        R.esi = (R.pop()) | 0; // 94160e: pop esi
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 94160f: mov dword ptr [edx + 4], eax
        R.ebp = (R.pop()) | 0; // 941612: pop ebp
        pc = 0x941613; continue;
      case 0x941613:
        R.ebx = (R.pop()) | 0; // 941613: pop ebx
        return R.ret(0); // 941614: ret 
      default: throw new Error(`f_9415e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
