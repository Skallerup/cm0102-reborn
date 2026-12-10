// 0x40a710 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 40a7d0=2tc, 54c8e0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_40a710(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x40a710;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x40a710:
        R.push(0xffffffff); // 40a710: push -1
        R.push(0x953728); // 40a712: push 0x953728
        R.eax = (0) | 0; // 40a717: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 40a71d: push eax
        /* fs */ // 40a71e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 40a725: sub esp, 0x18
        R.push((R.esi >>> 0)); // 40a728: push esi
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 40a729: mov esi, dword ptr [esp + 0x2c]
        R.push((R.edi >>> 0)); // 40a72d: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 40a72e: mov edi, ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 40a730: mov ax, word ptr [esi + 2]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 40a734: mov ecx, dword ptr [edi + 4]
        R.push((R.eax >>> 0)); // 40a737: push eax
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 40a738: lea eax, [esp + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), 0xc, 32)) | 0; // 40a73c: add ecx, 0xc
        R.push((R.eax >>> 0)); // 40a73f: push eax
        R.call(0x40a7d0, { n: 2, thisEcx: true, calleeClean: true }); // 40a740: call 0x40a7d0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 40a745: lea ecx, [esp + 0x18]
        R.push(0x1); // 40a749: push 1
        R.push((R.ecx >>> 0)); // 40a74b: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 40a74c: mov ecx, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 40a74e: mov dword ptr [esp + 0x30], 0
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 40a756: call 0x54c8e0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 40a75b: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 40a75d: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 40a760: mov dword ptr [esp + 8], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 40a764: mov ax, word ptr [esp + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2) | 0) >>> 0), 16); // 40a769: cmp ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 40a76d: mov dword ptr [esp + 0xc], edx
        if (!R.zf) { pc = 0x40a7b8; continue; } // 40a771: jne 0x40a7b8
        pc = 0x40a773; continue;
      case 0x40a773:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 40a773: cmp cx, word ptr [esi]
        if (!R.zf) { pc = 0x40a7b8; continue; } // 40a776: jne 0x40a7b8
        pc = 0x40a778; continue;
      case 0x40a778:
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 40a778: mov edx, dword ptr [0xae235c]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 40a77e: mov eax, dword ptr [0xae23b4]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 40a783: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 40a785: test edx, edx
        if (R.cLE) { pc = 0x40a7b8; continue; } // 40a787: jle 0x40a7b8
        pc = 0x40a789; continue;
      case 0x40a789:
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 40a789: mov edx, dword ptr [eax + 0x53]
        R.esi = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 40a78c: mov esi, dword ptr [edi + 0xa]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 40a78f: cmp edx, esi
        if (!R.zf) { pc = 0x40a7a8; continue; } // 40a791: jne 0x40a7a8
        pc = 0x40a793; continue;
      case 0x40a793:
        R.esi = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 40a793: mov esi, dword ptr [0xde1f54]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 40a799: mov edx, dword ptr [eax]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 40a79b: shl edx, 4
        R.esi = (R.m.u32(((R.esi + 0x91c) | 0) >>> 0)) | 0; // 40a79e: mov esi, dword ptr [esi + 0x91c]
        R.m.w8(((R.edx + R.esi) | 0) >>> 0, 0x0); // 40a7a4: mov byte ptr [edx + esi], 0
        pc = 0x40a7a8; continue;
      case 0x40a7a8:
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 40a7a8: mov edx, dword ptr [0xae235c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 40a7ae: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 40a7af: add eax, 0x245
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 40a7b4: cmp ecx, edx
        if (R.cL) { pc = 0x40a789; continue; } // 40a7b6: jl 0x40a789
        pc = 0x40a7b8; continue;
      case 0x40a7b8:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 40a7b8: mov ecx, dword ptr [esp + 0x20]
        R.edi = (R.pop()) | 0; // 40a7bc: pop edi
        R.esi = (R.pop()) | 0; // 40a7bd: pop esi
        /* fs */ // 40a7be: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 40a7c5: add esp, 0x24
        return R.ret(1); // 40a7c8: ret 4
      default: throw new Error(`f_40a710: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
