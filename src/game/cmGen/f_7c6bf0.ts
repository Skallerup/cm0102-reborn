// 0x7c6bf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c6bf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c6bf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7c6bf0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7c6bf0: sub esp, 8
        R.push((R.esi >>> 0)); // 7c6bf3: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7c6bf4: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 7c6bf6: mov eax, dword ptr [esi + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c6bf9: test eax, eax
        if (R.zf) { pc = 0x7c6c99; continue; } // 7c6bfb: je 0x7c6c99
        pc = 0x7c6c01; continue;
      case 0x7c6c01:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c6c01: mov ecx, dword ptr [esp + 0x10]
        R.push(0x7c6d40); // 7c6c05: push 0x7c6d40
        R.push(0x6); // 7c6c0a: push 6
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7c6c0c: mov edx, dword ptr [ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6c0e: mov cl, byte ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 7c6c12: mov dword ptr [esp + 0xc], edx
        R.edx = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 7c6c16: mov edx, dword ptr [esi + 0x44]
        R.push((R.edx >>> 0)); // 7c6c19: push edx
        R.push((R.eax >>> 0)); // 7c6c1a: push eax
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7c6c1b: lea eax, [esp + 0x14]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c6c1f: mov byte ptr [esp + 0x18], cl
        R.push((R.eax >>> 0)); // 7c6c23: push eax
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 7c6c24: call 0x946464
        R.ecx = ((R.eax >>> 0)) | 0; // 7c6c29: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c6c2b: add esp, 0x14
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7c6c2e: test ecx, ecx
        if (R.zf) { pc = 0x7c6c99; continue; } // 7c6c30: je 0x7c6c99
        pc = 0x7c6c32; continue;
      case 0x7c6c32:
        R.eax = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 7c6c32: mov eax, dword ptr [esi + 0x3c]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c6c35: sub ecx, eax
        R.eax = (0xaaaaaaab) | 0; // 7c6c37: mov eax, 0xaaaaaaab
        { const p = BigInt(R.eax >>> 0) * BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 7c6c3c: mul ecx
        R.ecx = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 7c6c3e: mov ecx, dword ptr [esi + 0x44]
        R.edx = (R.shr((R.edx >>> 0), 0x2, 32)) | 0; // 7c6c41: shr edx, 2
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7c6c44: dec ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7c6c45: cmp edx, ecx
        if (!R.cL) { pc = 0x7c6c73; continue; } // 7c6c47: jge 0x7c6c73
        pc = 0x7c6c49; continue;
      case 0x7c6c49:
        R.eax = (((R.edx + R.edx * 2) | 0)) | 0; // 7c6c49: lea eax, [edx + edx*2]
        R.push((R.ebx >>> 0)); // 7c6c4c: push ebx
        R.push((R.edi >>> 0)); // 7c6c4d: push edi
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 7c6c4e: shl eax, 1
        pc = 0x7c6c50; continue;
      case 0x7c6c50:
        R.ecx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 7c6c50: mov ecx, dword ptr [esi + 0x3c]
        R.edi = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 7c6c53: lea edi, [eax + ecx + 6]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c6c57: add ecx, eax
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7c6c59: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 7c6c5a: add eax, 6
        R.ebx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c6c5d: mov ebx, dword ptr [edi]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 7c6c5f: mov dword ptr [ecx], ebx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c6c61: mov di, word ptr [edi + 4]
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7c6c65: mov word ptr [ecx + 4], di
        R.ecx = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 7c6c69: mov ecx, dword ptr [esi + 0x44]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7c6c6c: dec ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7c6c6d: cmp edx, ecx
        if (R.cL) { pc = 0x7c6c50; continue; } // 7c6c6f: jl 0x7c6c50
        pc = 0x7c6c71; continue;
      case 0x7c6c71:
        R.edi = (R.pop()) | 0; // 7c6c71: pop edi
        R.ebx = (R.pop()) | 0; // 7c6c72: pop ebx
        pc = 0x7c6c73; continue;
      case 0x7c6c73:
        R.eax = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 7c6c73: mov eax, dword ptr [esi + 0x44]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7c6c76: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 7c6c79: mov eax, dword ptr [esi + 0x3c]
        R.m.w32(((R.eax + R.edx * 2 + -0x6) | 0) >>> 0, 0xffffffff); // 7c6c7c: mov dword ptr [eax + edx*2 - 6], 0xffffffff
        R.eax = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 7c6c84: mov eax, dword ptr [esi + 0x44]
        R.edx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 7c6c87: mov edx, dword ptr [esi + 0x3c]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7c6c8a: lea ecx, [eax + eax*2]
        R.m.w8(((R.edx + R.ecx * 2 + -0x2) | 0) >>> 0, 0x0); // 7c6c8d: mov byte ptr [edx + ecx*2 - 2], 0
        R.eax = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 7c6c92: mov eax, dword ptr [esi + 0x44]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7c6c95: dec eax
        R.m.w32(((R.esi + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 7c6c96: mov dword ptr [esi + 0x44], eax
        pc = 0x7c6c99; continue;
      case 0x7c6c99:
        R.esi = (R.pop()) | 0; // 7c6c99: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7c6c9a: add esp, 8
        return R.ret(2); // 7c6c9d: ret 8
      default: throw new Error(`f_7c6bf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
