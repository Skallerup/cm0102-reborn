// 0x9497d3 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9497d3(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9497d3;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9497d3:
        R.push((R.esi >>> 0)); // 9497d3: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 9497d4: mov esi, dword ptr [esp + 8]
        R.push(0x8000); // 9497d8: push 0x8000
        R.push(0x0); // 9497dd: push 0
        R.push(R.m.u32(((R.esi + 0x10) | 0) >>> 0)); // 9497df: push dword ptr [esi + 0x10]
        R.api('kernel32.dll!VirtualFree'); // 9497e2: call dword ptr [0x96710c]
        R.sub(R.m.u32(((0xad8d78) | 0) >>> 0), (R.esi >>> 0), 32); // 9497e8: cmp dword ptr [0xad8d78], esi
        if (!R.zf) { pc = 0x9497f8; continue; } // 9497ee: jne 0x9497f8
        pc = 0x9497f0; continue;
      case 0x9497f0:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 9497f0: mov eax, dword ptr [esi + 4]
        R.m.w32(((0xad8d78) | 0) >>> 0, (R.eax >>> 0)); // 9497f3: mov dword ptr [0xad8d78], eax
        pc = 0x9497f8; continue;
      case 0x9497f8:
        R.sub((R.esi >>> 0), 0xad6d58, 32); // 9497f8: cmp esi, 0xad6d58
        if (R.zf) { pc = 0x949820; continue; } // 9497fe: je 0x949820
        pc = 0x949800; continue;
      case 0x949800:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 949800: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 949803: mov ecx, dword ptr [esi]
        R.push((R.esi >>> 0)); // 949805: push esi
        R.push(0x0); // 949806: push 0
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 949808: mov dword ptr [eax], ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 94980a: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 94980c: mov ecx, dword ptr [esi + 4]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 94980f: mov dword ptr [eax + 4], ecx
        R.push(R.m.u32(((0xde4400) | 0) >>> 0)); // 949812: push dword ptr [0xde4400]
        R.api('kernel32.dll!HeapFree'); // 949818: call dword ptr [0x96715c]
        R.esi = (R.pop()) | 0; // 94981e: pop esi
        return R.ret(0); // 94981f: ret 
      case 0x949820:
        R.m.w32(((0xad6d68) | 0) >>> 0, R.logic(R.m.u32(((0xad6d68) | 0) >>> 0) | 0xffffffff, 32)); // 949820: or dword ptr [0xad6d68], 0xffffffff
        R.esi = (R.pop()) | 0; // 949827: pop esi
        return R.ret(0); // 949828: ret 
      default: throw new Error(`f_9497d3: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
