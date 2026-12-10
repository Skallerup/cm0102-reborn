// 0x58d710 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58d710(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58d710;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x58d710:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 58d710: mov edx, dword ptr [esp + 0xc]
        R.push((R.ebx >>> 0)); // 58d714: push ebx
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 58d715: and edx, 0xffff
        R.push((R.ebp >>> 0)); // 58d71b: push ebp
        R.push((R.esi >>> 0)); // 58d71c: push esi
        R.push((R.edi >>> 0)); // 58d71d: push edi
        R.eax = (((R.edx + R.edx * 2) | 0)) | 0; // 58d71e: lea eax, [edx + edx*2]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 58d721: xor ebp, ebp
        R.edx = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 58d723: movsx edx, byte ptr [esp + 0x18]
        R.edi = (((R.edx + R.eax * 4) | 0)) | 0; // 58d728: lea edi, [edx + eax*4]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 58d72b: mov edx, dword ptr [esp + 0x24]
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 58d72f: and edx, 0xffff
        R.eax = (((R.edx + R.edx * 2) | 0)) | 0; // 58d735: lea eax, [edx + edx*2]
        R.edx = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 58d738: movsx edx, byte ptr [esp + 0x20]
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 58d73d: lea eax, [edx + eax*4]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 58d740: mov edx, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 58d744: mov dword ptr [esp + 0x18], eax
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 58d748: mov edx, dword ptr [edx]
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 58d74a: lea eax, [edx + edx*4]
        R.edx = (((R.edx + R.eax * 2) | 0)) | 0; // 58d74d: lea edx, [edx + eax*2]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 58d750: mov eax, dword ptr [ecx]
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 58d752: lea ecx, [eax + edx*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx * 4 + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58d755: mov dx, word ptr [eax + edx*4 + 0xa]
        R.edx = ((R.edx & 0xffff0000) | (((R.incdec(((R.edx >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 58d75a: dec dx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 58d75c: test dx, dx
        if (R.cL) { pc = 0x58d78f; continue; } // 58d75f: jl 0x58d78f
        pc = 0x58d761; continue;
      case 0x58d761:
        R.ebx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 58d761: mov ebx, dword ptr [ecx + 4]
        pc = 0x58d764; continue;
      case 0x58d764:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 58d764: movsx ecx, dx
        R.eax = (((R.ebx + R.ecx * 4) | 0)) | 0; // 58d767: lea eax, [ebx + ecx*4]
        R.esi = (((R.ecx + R.eax) | 0)) | 0; // 58d76a: lea esi, [ecx + eax]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 58d76d: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58d76f: xor eax, eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58d771: mov cx, word ptr [esi + 3]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58d775: mov al, byte ptr [esi + 2]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 58d778: lea ecx, [ecx + ecx*2]
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 58d77b: lea ecx, [eax + ecx*4]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 58d77e: cmp ecx, edi
        if (R.cL) { pc = 0x58d78f; continue; } // 58d780: jl 0x58d78f
        pc = 0x58d782; continue;
      case 0x58d782:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 58d782: cmp ecx, dword ptr [esp + 0x18]
        if (!R.cLE) { pc = 0x58d789; continue; } // 58d786: jg 0x58d789
        pc = 0x58d788; continue;
      case 0x58d788:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 58d788: inc ebp
        pc = 0x58d789; continue;
      case 0x58d789:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 58d789: dec edx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 58d78a: test dx, dx
        if (!R.cL) { pc = 0x58d764; continue; } // 58d78d: jge 0x58d764
        pc = 0x58d78f; continue;
      case 0x58d78f:
        R.edi = (R.pop()) | 0; // 58d78f: pop edi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 58d790: mov ax, bp
        R.esi = (R.pop()) | 0; // 58d793: pop esi
        R.ebp = (R.pop()) | 0; // 58d794: pop ebp
        R.ebx = (R.pop()) | 0; // 58d795: pop ebx
        return R.ret(5); // 58d796: ret 0x14
      default: throw new Error(`f_58d710: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
