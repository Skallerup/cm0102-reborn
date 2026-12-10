// 0x4041d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e4800=9, 5e49f0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4041d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4041d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4041d0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4041d0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 4041d4: sub esp, 0x28
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4041d7: test eax, eax
        R.push((R.esi >>> 0)); // 4041d9: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4041da: mov esi, ecx
        if (R.zf) { pc = 0x4041f0; continue; } // 4041dc: je 0x4041f0
        pc = 0x4041de; continue;
      case 0x4041de:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xf800); // 4041de: mov dword ptr [esp + 0x1c], 0xf800
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x7e0); // 4041e6: mov dword ptr [esp + 0x20], 0x7e0
        pc = 0x404200; continue; // 4041ee: jmp 0x404200
      case 0x4041f0:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x7c00); // 4041f0: mov dword ptr [esp + 0x1c], 0x7c00
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x3e0); // 4041f8: mov dword ptr [esp + 0x20], 0x3e0
        pc = 0x404200; continue;
      case 0x404200:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 404200: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 404204: lea ecx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 404208: push eax
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 404209: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 40420d: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x20c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 40420e: mov cx, word ptr [esi + 0x20c]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 404215: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 404219: push edx
        R.push((R.eax >>> 0)); // 40421a: push eax
        R.push((R.ecx >>> 0)); // 40421b: push ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x1f); // 40421c: mov dword ptr [esp + 0x38], 0x1f
        R.call(0x5e49f0, { n: 0, thisEcx: false, calleeClean: false }); // 404224: call 0x5e49f0
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 404229: mov edx, dword ptr [esp + 0x44]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 40422d: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 404231: mov ecx, dword ptr [esp + 0x1c]
        R.push(0x0); // 404235: push 0
        R.push((R.edx >>> 0)); // 404237: push edx
        R.push((R.eax >>> 0)); // 404238: push eax
        R.push((R.ecx >>> 0)); // 404239: push ecx
        R.call(0x5e4800, { n: 9, thisEcx: false, calleeClean: false }); // 40423a: call 0x5e4800
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 40423f: add esp, 0x24
        R.m.w16(((R.esi + 0x20c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 404242: mov word ptr [esi + 0x20c], ax
        R.esi = (R.pop()) | 0; // 404249: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 40424a: add esp, 0x28
        return R.ret(1); // 40424d: ret 4
      default: throw new Error(`f_4041d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
