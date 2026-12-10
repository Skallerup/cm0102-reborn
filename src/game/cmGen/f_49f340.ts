// 0x49f340 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_49f340(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x49f340;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x49f340:
        R.push(0xffffffff); // 49f340: push -1
        R.push(0x95662b); // 49f342: push 0x95662b
        R.eax = (0) | 0; // 49f347: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 49f34d: push eax
        /* fs */ // 49f34e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 49f355: push ecx
        R.push((R.esi >>> 0)); // 49f356: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 49f357: mov esi, ecx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 49f359: mov dword ptr [esp + 4], esi
        R.ecx = (((R.esi + 0x11) | 0)) | 0; // 49f35d: lea ecx, [esi + 0x11]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 49f360: call 0x54a110
        R.ecx = (((R.esi + 0x19) | 0)) | 0; // 49f365: lea ecx, [esi + 0x19]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 49f368: mov dword ptr [esp + 0x10], 0
        R.call(0x54a110, { n: 4, thisEcx: true, calleeClean: false }); // 49f370: call 0x54a110
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 49f375: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.esi >>> 0)) | 0; // 49f379: mov eax, esi
        R.esi = (R.pop()) | 0; // 49f37b: pop esi
        /* fs */ // 49f37c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 49f383: add esp, 0x10
        return R.ret(0); // 49f386: ret 
      default: throw new Error(`f_49f340: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
