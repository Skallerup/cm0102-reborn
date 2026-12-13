// 0x8626e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 862720=6cf
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8626e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8626e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8626e0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8626e0: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 8626e4: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8626e5: mov esi, ecx
        R.push(0x0); // 8626e7: push 0
        R.ecx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 8626e9: mov ecx, dword ptr [eax + 0x39]
        R.push(0xb); // 8626ec: push 0xb
        R.push(0xffffffff); // 8626ee: push -1
        R.push(0x1); // 8626f0: push 1
        R.push((R.ecx >>> 0)); // 8626f2: push ecx
        R.push((R.eax >>> 0)); // 8626f3: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8626f4: mov ecx, esi
        R.call(0x862720, { n: 6, thisEcx: false, calleeClean: true, float: true }); // 8626f6: call 0x862720
        R.ftol(); // 8626fb: call 0x945640
        R.sub((R.eax >>> 0), 0x37, 32); // 862700: cmp eax, 0x37
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 862703: mov dword ptr [esi + 0xc], eax
        if (!R.cL) { pc = 0x86270f; continue; } // 862706: jge 0x86270f
        pc = 0x862708; continue;
      case 0x862708:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x37); // 862708: mov dword ptr [esi + 0xc], 0x37
        pc = 0x86270f; continue;
      case 0x86270f:
        R.esi = (R.pop()) | 0; // 86270f: pop esi
        return R.ret(1); // 862710: ret 4
      default: throw new Error(`f_8626e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
