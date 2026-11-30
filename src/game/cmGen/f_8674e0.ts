// 0x8674e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549d60=2, 867240=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x8674e0]);
const CH = new Uint8Array([0]);
function f_8674e0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 8674e0
        R.push((R.esi >>> 0)); // 8674e0: push esi
        R.push((R.edi >>> 0)); // 8674e1: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8674e2: mov edi, dword ptr [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 8674e6: mov esi, ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 8674e8: mov ecx, edi
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 8674ea: mov eax, dword ptr [esi + 0x45]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 8674ed: not ecx
        R.ecx = (R.logic((R.ecx >>> 0) & (R.eax >>> 0), 32)) | 0; // 8674ef: and ecx, eax
        R.push((R.eax >>> 0)); // 8674f1: push eax
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ecx >>> 0)); // 8674f2: mov dword ptr [esi + 0x45], ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 8674f5: mov ecx, esi
        R.call(0x867240, { n: 1, thisEcx: true, calleeClean: true }); // 8674f7: call 0x867240
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8674fc: mov esi, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8674fe: mov ecx, dword ptr [0xae23bc]
        R.push((R.edi >>> 0)); // 867504: push edi
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 867505: lea edx, [esi + esi*4]
        R.eax = (((R.esi + R.edx * 2) | 0)) | 0; // 867508: lea eax, [esi + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86750b: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 86750e: lea edx, [ecx + eax*2]
        R.push((R.edx >>> 0)); // 867511: push edx
        R.call(0x549d60, { n: 2, thisEcx: false, calleeClean: false }); // 867512: call 0x549d60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 867517: add esp, 8
        R.edi = (R.pop()) | 0; // 86751a: pop edi
        R.esi = (R.pop()) | 0; // 86751b: pop esi
        R.rv = R.ret(1); return -1; // 86751c: ret 4
      default: return pc;
    }
  }
}
export function f_8674e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 1) throw new Error(`f_8674e0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_8674e0_0(R, pc); break;
      default: throw new Error(`f_8674e0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_8674e0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_8674e0.shared = true;
