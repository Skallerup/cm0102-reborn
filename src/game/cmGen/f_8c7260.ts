// 0x8c7260 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c7260(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c7260;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c7260:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8c7260: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 8c7264: sub esp, 0x10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c7267: test eax, eax
        if (R.zf) { pc = 0x8c7281; continue; } // 8c7269: je 0x8c7281
        pc = 0x8c726b; continue;
      case 0x8c726b:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c726b: mov edx, dword ptr [eax]
        R.push((R.esi >>> 0)); // 8c726d: push esi
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8c726e: mov esi, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 8c7274: cmp edx, esi
        R.esi = (R.pop()) | 0; // 8c7276: pop esi
        if (R.cL) { pc = 0x8c7281; continue; } // 8c7277: jl 0x8c7281
        pc = 0x8c7279; continue;
      case 0x8c7279:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c7279: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8c727b: add esp, 0x10
        return R.ret(1); // 8c727e: ret 4
      case 0x8c7281:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c7281: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx + 0x86e) | 0) >>> 0)) | 0; // 8c7283: mov edx, dword ptr [ecx + 0x86e]
        R.logic(R.m.u8(((R.edx + R.eax * 8) | 0) >>> 0) & 0x20, 8); // 8c7289: test byte ptr [edx + eax*8], 0x20
        if (!R.zf) { pc = 0x8c7297; continue; } // 8c728d: jne 0x8c7297
        pc = 0x8c728f; continue;
      case 0x8c728f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c728f: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8c7291: add esp, 0x10
        return R.ret(1); // 8c7294: ret 4
      case 0x8c7297:
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 8c7297: mov dword ptr [esp], eax
        R.eax = (R.m.u32(((R.ecx + 0x93e) | 0) >>> 0)) | 0; // 8c729b: mov eax, dword ptr [ecx + 0x93e]
        R.ecx = (R.m.u32(((R.ecx + 0x93a) | 0) >>> 0)) | 0; // 8c72a1: mov ecx, dword ptr [ecx + 0x93a]
        R.push(0x8e55c0); // 8c72a7: push 0x8e55c0
        R.push(0xe); // 8c72ac: push 0xe
        R.push((R.eax >>> 0)); // 8c72ae: push eax
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 8c72af: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 8c72b3: push ecx
        R.push((R.edx >>> 0)); // 8c72b4: push edx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 8c72b5: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c72ba: add esp, 0x14
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8c72bd: add esp, 0x10
        return R.ret(1); // 8c72c0: ret 4
      default: throw new Error(`f_8c7260: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
