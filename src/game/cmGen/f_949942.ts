// 0x949942 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 949829=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_949942(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x949942;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x949942:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 949942: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 949946: mov ecx, dword ptr [esp + 8]
        R.ecx = (R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x10) | 0) >>> 0), 32)) | 0; // 94994a: sub ecx, dword ptr [eax + 0x10]
        R.ecx = (R.sar((R.ecx >>> 0), 0xc, 32)) | 0; // 94994d: sar ecx, 0xc
        R.eax = (((R.eax + R.ecx * 8 + 0x18) | 0)) | 0; // 949950: lea eax, [eax + ecx*8 + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 949954: mov ecx, dword ptr [esp + 0xc]
        R.edx = (R.m.u8(((R.ecx) | 0) >>> 0)) | 0; // 949958: movzx edx, byte ptr [ecx]
        R.m.w32(((R.eax) | 0) >>> 0, R.add(R.m.u32(((R.eax) | 0) >>> 0), (R.edx >>> 0), 32)); // 94995b: add dword ptr [eax], edx
        R.m.w8(((R.ecx) | 0) >>> 0, R.logic(R.m.u8(((R.ecx) | 0) >>> 0) & 0x0, 8)); // 94995d: and byte ptr [ecx], 0
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xf0, 32); // 949960: cmp dword ptr [eax], 0xf0
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, 0xf1); // 949966: mov dword ptr [eax + 4], 0xf1
        if (!R.zf) { pc = 0x949986; continue; } // 94996d: jne 0x949986
        pc = 0x94996f; continue;
      case 0x94996f:
        R.m.w32(((0xde3010) | 0) >>> 0, R.incdec(R.m.u32(((0xde3010) | 0) >>> 0), 1, 32)); // 94996f: inc dword ptr [0xde3010]
        R.sub(R.m.u32(((0xde3010) | 0) >>> 0), 0x20, 32); // 949975: cmp dword ptr [0xde3010], 0x20
        if (!R.zf) { pc = 0x949986; continue; } // 94997c: jne 0x949986
        pc = 0x94997e; continue;
      case 0x94997e:
        R.push(0x10); // 94997e: push 0x10
        R.call(0x949829, { n: 0, thisEcx: true, calleeClean: false }); // 949980: call 0x949829
        R.ecx = (R.pop()) | 0; // 949985: pop ecx
        pc = 0x949986; continue;
      case 0x949986:
        return R.ret(0); // 949986: ret 
      default: throw new Error(`f_949942: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
