// 0x5c1710 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 40a7d0=2tc, 54c8e0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c1710(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c1710;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c1710:
        R.push(0xffffffff); // 5c1710: push -1
        R.push(0x959cd8); // 5c1712: push 0x959cd8
        R.eax = (0) | 0; // 5c1717: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c171d: push eax
        /* fs */ // 5c171e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 5c1725: sub esp, 0x18
        R.push((R.esi >>> 0)); // 5c1728: push esi
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5c1729: mov esi, dword ptr [esp + 0x2c]
        R.push((R.edi >>> 0)); // 5c172d: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5c172e: mov edi, ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c1730: mov ax, word ptr [esi + 2]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5c1734: mov ecx, dword ptr [edi + 4]
        R.push((R.eax >>> 0)); // 5c1737: push eax
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5c1738: lea eax, [esp + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), 0xc, 32)) | 0; // 5c173c: add ecx, 0xc
        R.push((R.eax >>> 0)); // 5c173f: push eax
        R.call(0x40a7d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c1740: call 0x40a7d0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5c1745: lea ecx, [esp + 0x18]
        R.push(0x1); // 5c1749: push 1
        R.push((R.ecx >>> 0)); // 5c174b: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5c174c: mov ecx, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 5c174e: mov dword ptr [esp + 0x30], 0
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c1756: call 0x54c8e0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c175b: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5c175d: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 5c1760: mov dword ptr [esp + 8], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c1764: mov ax, word ptr [esp + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2) | 0) >>> 0), 16); // 5c1769: cmp ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 5c176d: mov dword ptr [esp + 0xc], edx
        if (!R.zf) { pc = 0x5c17bb; continue; } // 5c1771: jne 0x5c17bb
        pc = 0x5c1773; continue;
      case 0x5c1773:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 5c1773: cmp cx, word ptr [esi]
        if (!R.zf) { pc = 0x5c17bb; continue; } // 5c1776: jne 0x5c17bb
        pc = 0x5c1778; continue;
      case 0x5c1778:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5c1778: mov eax, dword ptr [0xae235c]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c177d: mov ecx, dword ptr [0xae23b4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c1783: xor edx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c1785: test eax, eax
        if (R.cLE) { pc = 0x5c17bb; continue; } // 5c1787: jle 0x5c17bb
        pc = 0x5c1789; continue;
      case 0x5c1789:
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 5c1789: mov eax, dword ptr [ecx + 0x53]
        R.esi = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c178c: mov esi, dword ptr [edi + 0xa]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5c178f: cmp eax, esi
        if (!R.zf) { pc = 0x5c17ab; continue; } // 5c1791: jne 0x5c17ab
        pc = 0x5c1793; continue;
      case 0x5c1793:
        R.esi = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5c1793: mov esi, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c1799: mov eax, dword ptr [ecx]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 5c179b: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.esi + 0x91c) | 0) >>> 0), 32)) | 0; // 5c179e: add eax, dword ptr [esi + 0x91c]
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 5c17a4: mov byte ptr [eax], 0
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x0); // 5c17a7: mov byte ptr [eax + 1], 0
        pc = 0x5c17ab; continue;
      case 0x5c17ab:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5c17ab: mov eax, dword ptr [0xae235c]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5c17b0: inc edx
        R.ecx = (R.add((R.ecx >>> 0), 0x245, 32)) | 0; // 5c17b1: add ecx, 0x245
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5c17b7: cmp edx, eax
        if (R.cL) { pc = 0x5c1789; continue; } // 5c17b9: jl 0x5c1789
        pc = 0x5c17bb; continue;
      case 0x5c17bb:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c17bb: mov ecx, dword ptr [esp + 0x20]
        R.edi = (R.pop()) | 0; // 5c17bf: pop edi
        R.esi = (R.pop()) | 0; // 5c17c0: pop esi
        /* fs */ // 5c17c1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c17c8: add esp, 0x24
        return R.ret(1); // 5c17cb: ret 4
      default: throw new Error(`f_5c1710: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
