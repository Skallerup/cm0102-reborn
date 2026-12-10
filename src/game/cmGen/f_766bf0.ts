// 0x766bf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_766bf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x766bf0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x766bf0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 766bf0: sub esp, 0x204
        R.push((R.esi >>> 0)); // 766bf6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 766bf7: mov esi, ecx
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 766bf9: movsx eax, word ptr [esi + 0x3e]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 766bfd: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 766c04: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 766c06: lea edx, [eax + ecx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 766c09: lea eax, [eax + edx*2]
        R.push((R.eax >>> 0)); // 766c0c: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 766c0d: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 766c12: add esp, 4
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 766c15: mov dword ptr [esi + 0xb1], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 766c1b: test eax, eax
        if (!R.zf) { pc = 0x766c8c; continue; } // 766c1d: jne 0x766c8c
        pc = 0x766c1f; continue;
      case 0x766c1f:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 766c1f: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 766c23: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 766c2a: push ecx
        R.push((R.edx >>> 0)); // 766c2b: push edx
        R.push((R.eax >>> 0)); // 766c2c: push eax
        R.push((R.eax >>> 0)); // 766c2d: push eax
        R.push(0xa5ab3c); // 766c2e: push 0xa5ab3c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 766c33: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 766c38: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 766c3b: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 766c3f: lea ecx, [esp + 0x108]
        R.push(0xee); // 766c46: push 0xee
        R.push((R.eax >>> 0)); // 766c4b: push eax
        R.push((R.ecx >>> 0)); // 766c4c: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 766c4d: call 0x90d130
        R.push((R.eax >>> 0)); // 766c52: push eax
        R.push(0x9870e8); // 766c53: push 0x9870e8
        R.push(0xae24d0); // 766c58: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 766c5d: call 0x944c9f
        R.push(0x0); // 766c62: push 0
        R.push(0xae24d0); // 766c64: push 0xae24d0
        R.push(0x9870e0); // 766c69: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 766c6e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 766c73: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 766c76: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 766c80: xor eax, eax
        R.esi = (R.pop()) | 0; // 766c82: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 766c83: add esp, 0x204
        return R.ret(1); // 766c89: ret 4
      case 0x766c8c:
        R.push((R.ebx >>> 0)); // 766c8c: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 766c8d: xor bl, bl
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 0x0, 16); // 766c8f: cmp word ptr [esi + 0x3e], 0
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 766c94: mov byte ptr [esp + 8], bl
        if (R.cLE) { pc = 0x766cd7; continue; } // 766c98: jle 0x766cd7
        pc = 0x766c9a; continue;
      case 0x766c9a:
        R.push((R.edi >>> 0)); // 766c9a: push edi
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 766c9b: mov edi, dword ptr [esp + 0x214]
        pc = 0x766ca2; continue;
      case 0x766ca2:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 766ca2: test edi, edi
        R.push(0x0); // 766ca4: push 0
        R.push(0x0); // 766ca6: push 0
        if (R.zf) { pc = 0x766cb8; continue; } // 766ca8: je 0x766cb8
        pc = 0x766caa; continue;
      case 0x766caa:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 766caa: mov ecx, dword ptr [esp + 0x14]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 766cae: movsx edx, bl
        R.eax = (R.m.u32(((R.edi + R.edx * 4) | 0) >>> 0)) | 0; // 766cb1: mov eax, dword ptr [edi + edx*4]
        R.push((R.eax >>> 0)); // 766cb4: push eax
        R.push((R.ecx >>> 0)); // 766cb5: push ecx
        pc = 0x766cbf; continue; // 766cb6: jmp 0x766cbf
      case 0x766cb8:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 766cb8: mov edx, dword ptr [esp + 0x14]
        R.push(0x0); // 766cbc: push 0
        R.push((R.edx >>> 0)); // 766cbe: push edx
        pc = 0x766cbf; continue;
      case 0x766cbf:
        R.ecx = ((R.esi >>> 0)) | 0; // 766cbf: mov ecx, esi
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 766cc1: call 0x687430
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 766cc6: inc bl
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 766cc8: movsx ax, bl
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 766ccc: cmp ax, word ptr [esi + 0x3e]
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 766cd0: mov byte ptr [esp + 0xc], bl
        if (R.cL) { pc = 0x766ca2; continue; } // 766cd4: jl 0x766ca2
        pc = 0x766cd6; continue;
      case 0x766cd6:
        R.edi = (R.pop()) | 0; // 766cd6: pop edi
        pc = 0x766cd7; continue;
      case 0x766cd7:
        R.ebx = (R.pop()) | 0; // 766cd7: pop ebx
        R.eax = (0x1) | 0; // 766cd8: mov eax, 1
        R.esi = (R.pop()) | 0; // 766cdd: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 766cde: add esp, 0x204
        return R.ret(1); // 766ce4: ret 4
      default: throw new Error(`f_766bf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
