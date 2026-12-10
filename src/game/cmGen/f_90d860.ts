// 0x90d860 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 896c60=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90d860(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90d860;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x90d860:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 90d860: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 90d867: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 90d86a: shl eax, 8
        R.eax = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 90d86d: mov eax, dword ptr [eax + 0xb74c26]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d873: test eax, eax
        if (!R.zf) { pc = 0x90d87e; continue; } // 90d875: jne 0x90d87e
        pc = 0x90d877; continue;
      case 0x90d877:
        R.eax = (0x10) | 0; // 90d877: mov eax, 0x10
        pc = 0x90d88c; continue; // 90d87c: jmp 0x90d88c
      case 0x90d87e:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2364) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90d87e: mov dx, word ptr [0xae2364]
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 90d885: sub dx, word ptr [eax]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 90d888: dec edx
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 90d889: movsx eax, dx
        pc = 0x90d88c; continue;
      case 0x90d88c:
        R.push((R.ebx >>> 0)); // 90d88c: push ebx
        R.push((R.esi >>> 0)); // 90d88d: push esi
        R.push((R.edi >>> 0)); // 90d88e: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 90d88f: mov edi, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + R.eax * 4 + 0x18) | 0) >>> 0, 0x0); // 90d893: mov dword ptr [ecx + eax*4 + 0x18], 0
        R.ebx = (0x32) | 0; // 90d89b: mov ebx, 0x32
        R.esi = (((R.edi + 0xd7) | 0)) | 0; // 90d8a0: lea esi, [edi + 0xd7]
        pc = 0x90d8a6; continue;
      case 0x90d8a6:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90d8a6: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d8a8: test eax, eax
        if (R.zf) { pc = 0x90d8e2; continue; } // 90d8aa: je 0x90d8e2
        pc = 0x90d8ac; continue;
      case 0x90d8ac:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 90d8ac: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 90d8ae: mov edx, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 90d8b4: cmp ecx, edx
        if (R.cL) { pc = 0x90d8e2; continue; } // 90d8b6: jl 0x90d8e2
        pc = 0x90d8b8; continue;
      case 0x90d8b8:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 90d8b8: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 90d8be: push 1
        R.push(0x1); // 90d8c0: push 1
        R.push((R.eax >>> 0)); // 90d8c2: push eax
        R.push((R.edi >>> 0)); // 90d8c3: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 90d8c4: call 0x896c60
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90d8c9: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 90d8cb: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 90d8d1: push 1
        R.push(0x0); // 90d8d3: push 0
        R.push((R.edx >>> 0)); // 90d8d5: push edx
        R.push((R.edi >>> 0)); // 90d8d6: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 90d8d7: call 0x896c60
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 90d8dc: mov dword ptr [esi], 0
        pc = 0x90d8e2; continue;
      case 0x90d8e2:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 90d8e2: add esi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 90d8e5: dec ebx
        if (!R.zf) { pc = 0x90d8a6; continue; } // 90d8e6: jne 0x90d8a6
        pc = 0x90d8e8; continue;
      case 0x90d8e8:
        R.edi = (R.pop()) | 0; // 90d8e8: pop edi
        R.esi = (R.pop()) | 0; // 90d8e9: pop esi
        R.ebx = (R.pop()) | 0; // 90d8ea: pop ebx
        return R.ret(2); // 90d8eb: ret 8
      default: throw new Error(`f_90d860: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
