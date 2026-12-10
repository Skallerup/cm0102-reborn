// 0x793900 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_793900(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x793900;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x793900:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 793900: mov eax, dword ptr [esp + 8]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 793904: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 79390a: push eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 79390b: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 793910: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 793912: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x79392f; continue; } // 793917: je 0x79392f
        pc = 0x793919; continue;
      case 0x793919:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 793919: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 79391c: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 793922: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 793925: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 793928: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 79392a: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 79392c: lea eax, [edx + ecx*4]
        pc = 0x79392f; continue;
      case 0x79392f:
        R.eax = (0x1) | 0; // 79392f: mov eax, 1
        return R.ret(4); // 793934: ret 0x10
      default: throw new Error(`f_793900: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
