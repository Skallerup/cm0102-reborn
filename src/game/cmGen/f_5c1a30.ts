// 0x5c1a30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c1a30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c1a30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c1a30:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5c1a30: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 5c1a34: push edi
        R.ecx = (0xa) | 0; // 5c1a35: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5c1a3a: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 5c1a3d: mov edi, edx
        R.str('rep stosd'); // 5c1a3f: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 5c1a41: stosw word ptr es:[edi], ax
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5c1a43: mov eax, dword ptr [esp + 8]
        R.edi = (R.pop()) | 0; // 5c1a47: pop edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c1a48: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf5cc) | 0) >>> 0)) | 0; // 5c1a4a: mov eax, dword ptr [0x9cf5cc]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5c1a4f: cmp ecx, eax
        if (!R.zf) { pc = 0x5c1a5a; continue; } // 5c1a51: jne 0x5c1a5a
        pc = 0x5c1a53; continue;
      case 0x5c1a53:
        R.m.w8(((R.edx + 0x5) | 0) >>> 0, 0x5); // 5c1a53: mov byte ptr [edx + 5], 5
        return R.ret(2); // 5c1a57: ret 8
      case 0x5c1a5a:
        R.m.w8(((R.edx + 0x5) | 0) >>> 0, 0x3); // 5c1a5a: mov byte ptr [edx + 5], 3
        return R.ret(2); // 5c1a5e: ret 8
      default: throw new Error(`f_5c1a30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
