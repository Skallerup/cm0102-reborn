// 0x761260 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55f990=18tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_761260(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x761260;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x761260:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 761260: mov eax, dword ptr [esp + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 761264: mov dx, word ptr [0xaebdea]
        R.push((R.eax >>> 0)); // 76126b: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76126c: mov ax, word ptr [0xaebdec]
        R.push(0x0); // 761272: push 0
        R.push(0x0); // 761274: push 0
        R.push(0x0); // 761276: push 0
        R.push(0x0); // 761278: push 0
        R.push((R.edx >>> 0)); // 76127a: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76127b: mov dx, word ptr [0xae31aa]
        R.push(0x1); // 761282: push 1
        R.push(0x1); // 761284: push 1
        R.push((R.eax >>> 0)); // 761286: push eax
        R.push((R.edx >>> 0)); // 761287: push edx
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 761288: movsx eax, word ptr [ecx + 0x382a]
        R.push(0x1000010); // 76128f: push 0x1000010
        R.push(0x0); // 761294: push 0
        R.push(0x0); // 761296: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 761298: lea eax, [eax + eax*2]
        R.push(0x0); // 76129b: push 0
        R.push(0x0); // 76129d: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 76129f: shl eax, 8
        R.push(0x0); // 7612a2: push 0
        R.push(0x0); // 7612a4: push 0
        R.ecx = (R.m.u32(((R.eax + R.ecx + 0x7fc) | 0) >>> 0)) | 0; // 7612a6: mov ecx, dword ptr [eax + ecx + 0x7fc]
        R.push(0x1); // 7612ad: push 1
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 7612af: call 0x55f990
        return R.ret(1); // 7612b4: ret 4
      default: throw new Error(`f_761260: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
