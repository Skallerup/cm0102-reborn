// 0x549cf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_549cf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x549cf0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x549cf0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 549cf0: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 549cf4: push esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 549cf5: test edx, edx
        if (R.zf) { pc = 0x549d5e; continue; } // 549cf7: je 0x549d5e
        pc = 0x549cf9; continue;
      case 0x549cf9:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 549cf9: mov eax, dword ptr [edx]
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 549cfb: mov esi, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 549d01: cmp eax, esi
        if (!R.cL) { pc = 0x549d5e; continue; } // 549d03: jge 0x549d5e
        pc = 0x549d05; continue;
      case 0x549d05:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 549d05: mov ecx, dword ptr [esp + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 549d09: test ecx, ecx
        if (R.zf) { pc = 0x549d5e; continue; } // 549d0b: je 0x549d5e
        pc = 0x549d0d; continue;
      case 0x549d0d:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 549d0d: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 549d0f: cmp ecx, esi
        if (!R.cL) { pc = 0x549d5e; continue; } // 549d11: jge 0x549d5e
        pc = 0x549d13; continue;
      case 0x549d13:
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 549d13: lea esi, [eax + eax*4]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 549d16: shl esi, 4
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 549d19: sub esi, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 549d1b: mov eax, dword ptr [0xae2d0c]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 549d20: add eax, esi
        R.sub(R.m.u32(((R.eax + 0x27) | 0) >>> 0), 0xffffffff, 32); // 549d22: cmp dword ptr [eax + 0x27], -1
        if (!R.zf) { pc = 0x549d44; continue; } // 549d26: jne 0x549d44
        pc = 0x549d28; continue;
      case 0x549d28:
        R.m.w32(((R.eax + 0x27) | 0) >>> 0, (R.ecx >>> 0)); // 549d28: mov dword ptr [eax + 0x27], ecx
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 549d2b: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 549d2d: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.pop()) | 0; // 549d31: pop esi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 549d32: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 549d35: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 549d38: sub ecx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 549d3a: mov eax, dword ptr [0xae2d0c]
        R.m.w32(((R.ecx + R.eax + 0x37) | 0) >>> 0, (R.edx >>> 0)); // 549d3f: mov dword ptr [ecx + eax + 0x37], edx
        return R.ret(0); // 549d43: ret 
      case 0x549d44:
        R.m.w32(((R.eax + 0x3b) | 0) >>> 0, (R.ecx >>> 0)); // 549d44: mov dword ptr [eax + 0x3b], ecx
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 549d47: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 549d49: mov edx, dword ptr [esp + 0x10]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 549d4d: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 549d50: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 549d53: sub ecx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 549d55: mov eax, dword ptr [0xae2d0c]
        R.m.w32(((R.ecx + R.eax + 0x4b) | 0) >>> 0, (R.edx >>> 0)); // 549d5a: mov dword ptr [ecx + eax + 0x4b], edx
        pc = 0x549d5e; continue;
      case 0x549d5e:
        R.esi = (R.pop()) | 0; // 549d5e: pop esi
        return R.ret(0); // 549d5f: ret 
      default: throw new Error(`f_549cf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
