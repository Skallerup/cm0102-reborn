// 0x6869a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6869a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6869a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6869a0:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6869a0: mov eax, dword ptr [esp + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6869a4: test eax, eax
        if (R.cL) { pc = 0x686a65; continue; } // 6869a6: jl 0x686a65
        pc = 0x6869ac; continue;
      case 0x6869ac:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6869ac: mov edx, dword ptr [esp + 0xc]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6869b0: test edx, edx
        if (R.cL) { pc = 0x686a65; continue; } // 6869b2: jl 0x686a65
        pc = 0x6869b8; continue;
      case 0x6869b8:
        R.push((R.ebx >>> 0)); // 6869b8: push ebx
        R.push((R.esi >>> 0)); // 6869b9: push esi
        R.esi = (((R.eax * 8) | 0)) | 0; // 6869ba: lea esi, [eax*8]
        R.push((R.edi >>> 0)); // 6869c1: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6869c2: mov edi, dword ptr [esp + 0x10]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 6869c6: sub esi, eax
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6869c8: add edi, eax
        R.esi = (((R.eax + R.esi * 4) | 0)) | 0; // 6869ca: lea esi, [eax + esi*4]
        R.eax = (((R.edx * 8) | 0)) | 0; // 6869cd: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6869d4: sub eax, edx
        R.edx = (R.m.u32(((R.edi + R.esi * 2 + 0x5) | 0) >>> 0)) | 0; // 6869d6: mov edx, dword ptr [edi + esi*2 + 5]
        R.esi = (((R.edi + R.esi * 2 + 0x5) | 0)) | 0; // 6869da: lea esi, [edi + esi*2 + 5]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6869de: shl eax, 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6869e0: mov bl, byte ptr [eax + edx + 4]
        R.edx = (((R.eax + R.edx + 0x4) | 0)) | 0; // 6869e4: lea edx, [eax + edx + 4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6869e8: inc bl
        R.m.w8(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6869ea: mov byte ptr [edx], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6869ec: mov bl, byte ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6869f0: mov dl, byte ptr [esp + 0x20]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6869f4: cmp bl, dl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6869f6: mov edx, dword ptr [esi]
        if (R.cLE) { pc = 0x686a17; continue; } // 6869f8: jle 0x686a17
        pc = 0x6869fa; continue;
      case 0x6869fa:
        R.m.w8(((R.eax + R.edx + 0x5) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + R.edx + 0x5) | 0) >>> 0), 1, 8)); // 6869fa: inc byte ptr [eax + edx + 5]
        R.edx = (((R.eax + R.edx + 0x5) | 0)) | 0; // 6869fe: lea edx, [eax + edx + 5]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 686a02: mov edx, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0xc2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 686a04: movsx cx, byte ptr [ecx + 0xc2]
        R.m.w16(((R.eax + R.edx + 0xc) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0xc) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 686a0c: add word ptr [eax + edx + 0xc], cx
        R.edx = (((R.eax + R.edx + 0xc) | 0)) | 0; // 686a11: lea edx, [eax + edx + 0xc]
        pc = 0x686a42; continue; // 686a15: jmp 0x686a42
      case 0x686a17:
        if (!R.zf) { pc = 0x686a36; continue; } // 686a17: jne 0x686a36
        pc = 0x686a19; continue;
      case 0x686a19:
        R.m.w8(((R.eax + R.edx + 0x6) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + R.edx + 0x6) | 0) >>> 0), 1, 8)); // 686a19: inc byte ptr [eax + edx + 6]
        R.edx = (((R.eax + R.edx + 0x6) | 0)) | 0; // 686a1d: lea edx, [eax + edx + 6]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 686a21: mov edx, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0xc3) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 686a23: movsx cx, byte ptr [ecx + 0xc3]
        R.m.w16(((R.eax + R.edx + 0xc) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0xc) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 686a2b: add word ptr [eax + edx + 0xc], cx
        R.edx = (((R.eax + R.edx + 0xc) | 0)) | 0; // 686a30: lea edx, [eax + edx + 0xc]
        pc = 0x686a42; continue; // 686a34: jmp 0x686a42
      case 0x686a36:
        R.ecx = (((R.eax + R.edx + 0x7) | 0)) | 0; // 686a36: lea ecx, [eax + edx + 7]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686a3a: mov dl, byte ptr [eax + edx + 7]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 686a3e: inc dl
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 686a40: mov byte ptr [ecx], dl
        pc = 0x686a42; continue;
      case 0x686a42:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 686a42: mov ecx, dword ptr [esi]
        R.edi = (R.pop()) | 0; // 686a44: pop edi
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 686a45: movsx dx, bl
        R.m.w16(((R.eax + R.ecx + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x8) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 686a49: add word ptr [eax + ecx + 8], dx
        R.ecx = (((R.eax + R.ecx + 0x8) | 0)) | 0; // 686a4e: lea ecx, [eax + ecx + 8]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 686a52: mov ecx, dword ptr [esi]
        R.esi = (R.pop()) | 0; // 686a54: pop esi
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 686a55: movsx dx, byte ptr [esp + 0x18]
        R.m.w16(((R.eax + R.ecx + 0xa) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0xa) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 686a5b: add word ptr [eax + ecx + 0xa], dx
        R.eax = (((R.eax + R.ecx + 0xa) | 0)) | 0; // 686a60: lea eax, [eax + ecx + 0xa]
        R.ebx = (R.pop()) | 0; // 686a64: pop ebx
        pc = 0x686a65; continue;
      case 0x686a65:
        return R.ret(5); // 686a65: ret 0x14
      default: throw new Error(`f_6869a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
