// 0x415600 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55fba0=11tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_415600(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x415600;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x415600:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 415600: mov eax, dword ptr [esp + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 415604: mov dx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 41560b: push eax
        R.push((R.edx >>> 0)); // 41560c: push edx
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 41560d: movsx eax, word ptr [ecx + 0x382a]
        R.push(0x30); // 415614: push 0x30
        R.push(0x0); // 415616: push 0
        R.push(0x0); // 415618: push 0
        R.push(0x0); // 41561a: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 41561c: lea eax, [eax + eax*2]
        R.push(0x0); // 41561f: push 0
        R.push(0x0); // 415621: push 0
        R.push(0x0); // 415623: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 415625: shl eax, 8
        R.push(0x0); // 415628: push 0
        R.push(0x0); // 41562a: push 0
        R.ecx = (R.m.u32(((R.eax + R.ecx + 0x7fc) | 0) >>> 0)) | 0; // 41562c: mov ecx, dword ptr [eax + ecx + 0x7fc]
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 415633: call 0x55fba0
        return R.ret(1); // 415638: ret 4
      default: throw new Error(`f_415600: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
