// 0x49f2f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_49f2f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x49f2f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x49f2f0:
        R.push(0xffffffff); // 49f2f0: push -1
        R.push(0x95660b); // 49f2f2: push 0x95660b
        R.eax = (0) | 0; // 49f2f7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 49f2fd: push eax
        /* fs */ // 49f2fe: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 49f305: push ecx
        R.push((R.esi >>> 0)); // 49f306: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 49f307: mov esi, ecx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 49f309: mov dword ptr [esp + 4], esi
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 49f30d: lea ecx, [esi + 4]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 49f310: call 0x54a110
        R.ecx = (((R.esi + 0xc) | 0)) | 0; // 49f315: lea ecx, [esi + 0xc]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 49f318: mov dword ptr [esp + 0x10], 0
        R.call(0x54a110, { n: 4, thisEcx: true, calleeClean: false }); // 49f320: call 0x54a110
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 49f325: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.esi >>> 0)) | 0; // 49f329: mov eax, esi
        R.esi = (R.pop()) | 0; // 49f32b: pop esi
        /* fs */ // 49f32c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 49f333: add esp, 0x10
        return R.ret(0); // 49f336: ret 
      default: throw new Error(`f_49f2f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
