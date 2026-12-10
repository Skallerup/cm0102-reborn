// 0x85ddb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85ddb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85ddb0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x85ddb0:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 85ddb0: sub esp, 0x14
        R.push((R.esi >>> 0)); // 85ddb3: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 85ddb4: mov esi, ecx
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 85ddb6: lea ecx, [esp + 0x10]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 85ddba: call 0x54a110
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x0, 32); // 85ddbf: cmp dword ptr [esi], 0
        if (!R.zf) { pc = 0x85ddd0; continue; } // 85ddc2: jne 0x85ddd0
        pc = 0x85ddc4; continue;
      case 0x85ddc4:
        R.eax = (0x1) | 0; // 85ddc4: mov eax, 1
        R.esi = (R.pop()) | 0; // 85ddc9: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85ddca: add esp, 0x14
        return R.ret(2); // 85ddcd: ret 8
      case 0x85ddd0:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85ddd0: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 85ddd4: mov edx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 85ddd8: push edx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85ddd9: mov ecx, dword ptr [eax]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 85dddb: lea eax, [esp + 8]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 85dddf: mov dword ptr [esp + 0x10], ecx
        R.push((R.eax >>> 0)); // 85dde3: push eax
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 85dde4: lea ecx, [esp + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 85dde8: call 0x417c10
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85dded: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85ddf0: mov edx, dword ptr [esi]
        R.push(0x85e380); // 85ddf2: push 0x85e380
        R.push(0xc); // 85ddf7: push 0xc
        R.push((R.ecx >>> 0)); // 85ddf9: push ecx
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 85ddfa: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 85ddfe: push edx
        R.push((R.eax >>> 0)); // 85ddff: push eax
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 85de00: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85de05: add esp, 0x14
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 85de08: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 85de0a: sbb eax, eax
        R.esi = (R.pop()) | 0; // 85de0c: pop esi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 85de0d: inc eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85de0e: add esp, 0x14
        return R.ret(2); // 85de11: ret 8
      default: throw new Error(`f_85ddb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
