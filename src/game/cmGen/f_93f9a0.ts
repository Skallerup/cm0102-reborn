// 0x93f9a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9446e0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93f9a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93f9a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93f9a0:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93f9a0: mov eax, dword ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 93f9a4: push ebx
        R.push((R.ebp >>> 0)); // 93f9a5: push ebp
        R.push((R.esi >>> 0)); // 93f9a6: push esi
        R.edx = (((R.m.u16(((R.eax + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 93f9a7: movsx edx, word ptr [eax + 0x10]
        R.ebx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 93f9ab: mov ebx, dword ptr [eax + 8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93f9ae: mov cx, word ptr [eax]
        R.edx = (R.sub((R.edx >>> 0), 0x0, 32)) | 0; // 93f9b1: sub edx, 0
        R.push((R.edi >>> 0)); // 93f9b4: push edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 93f9b5: mov dword ptr [esp + 0x20], ebx
        if (R.zf) { pc = 0x93fa50; continue; } // 93f9b9: je 0x93fa50
        pc = 0x93f9bf; continue;
      case 0x93f9bf:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 93f9bf: dec edx
        if (R.zf) { pc = 0x93f9fd; continue; } // 93f9c0: je 0x93f9fd
        pc = 0x93f9c2; continue;
      case 0x93f9c2:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 93f9c2: dec edx
        if (!R.zf) { pc = 0x93fa86; continue; } // 93f9c3: jne 0x93fa86
        pc = 0x93f9c9; continue;
      case 0x93f9c9:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93f9c9: mov ebx, dword ptr [esp + 0x1c]
        R.ebp = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 93f9cd: mov ebp, dword ptr [eax + 0xc]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 93f9d0: test ebx, ebx
        if (R.cLE) { pc = 0x93fa86; continue; } // 93f9d2: jle 0x93fa86
        pc = 0x93f9d8; continue;
      case 0x93f9d8:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93f9d8: mov edi, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93f9dc: mov esi, dword ptr [esp + 0x14]
        pc = 0x93f9e0; continue;
      case 0x93f9e0:
        R.eax = (((R.m.u16(((R.esi) | 0) >>> 0)) << 16 >> 16)) | 0; // 93f9e0: movsx eax, word ptr [esi]
        R.push((R.eax >>> 0)); // 93f9e3: push eax
        R.push((R.ebp >>> 0)); // 93f9e4: push ebp
        R.call(0x9446e0, { n: 2, thisEcx: false, calleeClean: false }); // 93f9e5: call 0x9446e0
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 93f9ea: mov dword ptr [edi], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93f9ec: add esp, 8
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 93f9ef: add esi, 2
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 93f9f2: add edi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 93f9f5: dec ebx
        if (!R.zf) { pc = 0x93f9e0; continue; } // 93f9f6: jne 0x93f9e0
        pc = 0x93f9f8; continue;
      case 0x93f9f8:
        R.edi = (R.pop()) | 0; // 93f9f8: pop edi
        R.esi = (R.pop()) | 0; // 93f9f9: pop esi
        R.ebp = (R.pop()) | 0; // 93f9fa: pop ebp
        R.ebx = (R.pop()) | 0; // 93f9fb: pop ebx
        return R.ret(0); // 93f9fc: ret 
      case 0x93f9fd:
        R.ebp = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 93f9fd: mov ebp, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93fa00: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93fa04: test eax, eax
        if (R.cLE) { pc = 0x93fa86; continue; } // 93fa06: jle 0x93fa86
        pc = 0x93fa08; continue;
      case 0x93fa08:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93fa08: mov edi, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93fa0c: mov esi, dword ptr [esp + 0x14]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93fa10: movsx ecx, cx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 93fa13: mov dword ptr [esp + 0x20], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 93fa17: mov dword ptr [esp + 0x1c], eax
        pc = 0x93fa1b; continue;
      case 0x93fa1b:
        R.ecx = (((R.m.u16(((R.esi) | 0) >>> 0)) << 16 >> 16)) | 0; // 93fa1b: movsx ecx, word ptr [esi]
        { const p = BigInt(((R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 93fa1e: imul ecx, dword ptr [esp + 0x20]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93fa23: test ecx, ecx
        if (R.cL) { pc = 0x93fa2f; continue; } // 93fa25: jl 0x93fa2f
        pc = 0x93fa27; continue;
      case 0x93fa27:
        R.eax = (((R.ecx + R.ebx) | 0)) | 0; // 93fa27: lea eax, [ecx + ebx]
        R.edx = R.eax < 0 ? -1 : 0; // 93fa2a: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 93fa2b: idiv ebp
        pc = 0x93fa38; continue; // 93fa2d: jmp 0x93fa38
      case 0x93fa2f:
        R.eax = ((R.ebx >>> 0)) | 0; // 93fa2f: mov eax, ebx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 93fa31: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 93fa33: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 93fa34: idiv ebp
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 93fa36: neg eax
        pc = 0x93fa38; continue;
      case 0x93fa38:
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 93fa38: mov dword ptr [edi], eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93fa3a: mov eax, dword ptr [esp + 0x1c]
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 93fa3e: add esi, 2
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 93fa41: add edi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 93fa44: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 93fa45: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x93fa1b; continue; } // 93fa49: jne 0x93fa1b
        pc = 0x93fa4b; continue;
      case 0x93fa4b:
        R.edi = (R.pop()) | 0; // 93fa4b: pop edi
        R.esi = (R.pop()) | 0; // 93fa4c: pop esi
        R.ebp = (R.pop()) | 0; // 93fa4d: pop ebp
        R.ebx = (R.pop()) | 0; // 93fa4e: pop ebx
        return R.ret(0); // 93fa4f: ret 
      case 0x93fa50:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93fa50: mov esi, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93fa54: mov ax, word ptr [eax + 2]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 93fa58: test esi, esi
        if (R.cLE) { pc = 0x93fa86; continue; } // 93fa5a: jle 0x93fa86
        pc = 0x93fa5c; continue;
      case 0x93fa5c:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93fa5c: mov edx, dword ptr [esp + 0x18]
        R.edi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93fa60: movsx edi, cx
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93fa63: movsx ecx, ax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93fa66: mov eax, dword ptr [esp + 0x14]
        pc = 0x93fa70; continue; // 93fa6a: jmp 0x93fa70
      case 0x93fa6c:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93fa6c: mov ebx, dword ptr [esp + 0x20]
        pc = 0x93fa70; continue;
      case 0x93fa70:
        R.ebp = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 93fa70: movsx ebp, word ptr [eax]
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.ebp >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = (Number(BigInt.asIntN(32, p))) | 0; } // 93fa73: imul ebp, edi
        R.ebp = (R.add((R.ebp >>> 0), (R.ebx >>> 0), 32)) | 0; // 93fa76: add ebp, ebx
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 93fa78: add eax, 2
        R.ebp = (R.sar((R.ebp >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 93fa7b: sar ebp, cl
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 93fa7d: add edx, 4
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 93fa80: dec esi
        R.m.w32(((R.edx + -0x4) | 0) >>> 0, (R.ebp >>> 0)); // 93fa81: mov dword ptr [edx - 4], ebp
        if (!R.zf) { pc = 0x93fa6c; continue; } // 93fa84: jne 0x93fa6c
        pc = 0x93fa86; continue;
      case 0x93fa86:
        R.edi = (R.pop()) | 0; // 93fa86: pop edi
        R.esi = (R.pop()) | 0; // 93fa87: pop esi
        R.ebp = (R.pop()) | 0; // 93fa88: pop ebp
        R.ebx = (R.pop()) | 0; // 93fa89: pop ebx
        return R.ret(0); // 93fa8a: ret 
      default: throw new Error(`f_93f9a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
