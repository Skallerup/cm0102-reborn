// 0x9349a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9349a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9349a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9349a0:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 9349a0: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 9349a3: push ebx
        R.push((R.ebp >>> 0)); // 9349a4: push ebp
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 9349a5: or eax, 0xffffffff
        R.sub(R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 0x0, 16); // 9349a8: cmp word ptr [esp + 0x1c], 0
        R.push((R.esi >>> 0)); // 9349ae: push esi
        R.push((R.edi >>> 0)); // 9349af: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 9349b0: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x7fff); // 9349b4: mov dword ptr [esp + 0x10], 0x7fff
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 9349bc: mov dword ptr [esp + 0x18], eax
        if (R.zf) { pc = 0x934a2c; continue; } // 9349c0: je 0x934a2c
        pc = 0x9349c2; continue;
      case 0x9349c2:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 9349c2: mov eax, dword ptr [esp + 0x20]
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 9349c6: mov ebp, dword ptr [esp + 0x30]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9349ca: xor ebx, ebx
        R.eax = (R.add((R.eax >>> 0), 0x38a, 32)) | 0; // 9349cc: add eax, 0x38a
        pc = 0x9349d1; continue;
      case 0x9349d1:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9349d1: mov cx, word ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 9349d4: test cx, cx
        if (R.zf) { pc = 0x934a10; continue; } // 9349d7: je 0x934a10
        pc = 0x9349d9; continue;
      case 0x9349d9:
        R.edx = ((R.edx & 0xffff0000) | (((((R.ecx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 9349d9: mov dx, cx
        R.esi = ((R.ecx >>> 0)) | 0; // 9349dc: mov esi, ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.sar(((R.edx >>> 0) & 0xffff), 0x1, 16)) & 0xffff) << 0)) | 0; // 9349de: sar dx, 1
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 9349e1: sub esi, edx
        R.edi = (((R.edx + R.ecx) | 0)) | 0; // 9349e3: lea edi, [edx + ecx]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 9349e6: sub ecx, ebp
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9349e8: movsx ecx, cx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9349eb: test ecx, ecx
        if (!R.cL) { pc = 0x9349f4; continue; } // 9349ed: jge 0x9349f4
        pc = 0x9349ef; continue;
      case 0x9349ef:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9349ef: movsx ecx, cx
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 9349f2: neg ecx
        pc = 0x9349f4; continue;
      case 0x9349f4:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 9349f4: cmp ecx, dword ptr [esp + 0x10]
        if (!R.cL) { pc = 0x934a10; continue; } // 9349f8: jge 0x934a10
        pc = 0x9349fa; continue;
      case 0x9349fa:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9349fa: movsx edx, si
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 9349fd: cmp ebp, edx
        if (R.cL) { pc = 0x934a10; continue; } // 9349ff: jl 0x934a10
        pc = 0x934a01; continue;
      case 0x934a01:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934a01: movsx edx, di
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 934a04: cmp ebp, edx
        if (!R.cLE) { pc = 0x934a10; continue; } // 934a06: jg 0x934a10
        pc = 0x934a08; continue;
      case 0x934a08:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 934a08: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 934a0c: mov dword ptr [esp + 0x14], ebx
        pc = 0x934a10; continue;
      case 0x934a10:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 934a10: inc ebx
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 934a11: add eax, 2
        R.sub((R.ebx >>> 0), 0xc, 32); // 934a14: cmp ebx, 0xc
        if (R.cL) { pc = 0x9349d1; continue; } // 934a17: jl 0x9349d1
        pc = 0x934a19; continue;
      case 0x934a19:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 934a19: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 934a1d: test eax, eax
        if (R.cL) { pc = 0x934a9e; continue; } // 934a1f: jl 0x934a9e
        pc = 0x934a21; continue;
      case 0x934a21:
        R.edi = (R.pop()) | 0; // 934a21: pop edi
        R.esi = (R.pop()) | 0; // 934a22: pop esi
        R.ebp = (R.pop()) | 0; // 934a23: pop ebp
        R.eax = (R.add((R.eax >>> 0), 0x48, 32)) | 0; // 934a24: add eax, 0x48
        R.ebx = (R.pop()) | 0; // 934a27: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 934a28: add esp, 0xc
        return R.ret(0); // 934a2b: ret 
      case 0x934a2c:
        R.sub(R.m.u16(((R.esp + 0x28) | 0) >>> 0), 0x0, 16); // 934a2c: cmp word ptr [esp + 0x28], 0
        if (R.zf) { pc = 0x934aa3; continue; } // 934a32: je 0x934aa3
        pc = 0x934a34; continue;
      case 0x934a34:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 934a34: mov eax, dword ptr [esp + 0x20]
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 934a38: mov ebp, dword ptr [esp + 0x30]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 934a3c: xor ebx, ebx
        R.eax = (R.add((R.eax >>> 0), 0x3a2, 32)) | 0; // 934a3e: add eax, 0x3a2
        pc = 0x934a43; continue;
      case 0x934a43:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934a43: mov cx, word ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 934a46: test cx, cx
        if (R.zf) { pc = 0x934a82; continue; } // 934a49: je 0x934a82
        pc = 0x934a4b; continue;
      case 0x934a4b:
        R.edx = ((R.edx & 0xffff0000) | (((((R.ecx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 934a4b: mov dx, cx
        R.esi = ((R.ecx >>> 0)) | 0; // 934a4e: mov esi, ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.sar(((R.edx >>> 0) & 0xffff), 0x1, 16)) & 0xffff) << 0)) | 0; // 934a50: sar dx, 1
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 934a53: sub esi, edx
        R.edi = (((R.edx + R.ecx) | 0)) | 0; // 934a55: lea edi, [edx + ecx]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 934a58: sub ecx, ebp
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934a5a: movsx ecx, cx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 934a5d: test ecx, ecx
        if (!R.cL) { pc = 0x934a66; continue; } // 934a5f: jge 0x934a66
        pc = 0x934a61; continue;
      case 0x934a61:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934a61: movsx ecx, cx
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 934a64: neg ecx
        pc = 0x934a66; continue;
      case 0x934a66:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 934a66: cmp ecx, dword ptr [esp + 0x10]
        if (!R.cL) { pc = 0x934a82; continue; } // 934a6a: jge 0x934a82
        pc = 0x934a6c; continue;
      case 0x934a6c:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934a6c: movsx edx, si
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 934a6f: cmp ebp, edx
        if (R.cL) { pc = 0x934a82; continue; } // 934a71: jl 0x934a82
        pc = 0x934a73; continue;
      case 0x934a73:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934a73: movsx edx, di
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 934a76: cmp ebp, edx
        if (!R.cLE) { pc = 0x934a82; continue; } // 934a78: jg 0x934a82
        pc = 0x934a7a; continue;
      case 0x934a7a:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 934a7a: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 934a7e: mov dword ptr [esp + 0x14], ebx
        pc = 0x934a82; continue;
      case 0x934a82:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 934a82: inc ebx
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 934a83: add eax, 2
        R.sub((R.ebx >>> 0), 0xc, 32); // 934a86: cmp ebx, 0xc
        if (R.cL) { pc = 0x934a43; continue; } // 934a89: jl 0x934a43
        pc = 0x934a8b; continue;
      case 0x934a8b:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 934a8b: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 934a8f: test eax, eax
        if (R.cL) { pc = 0x934a9e; continue; } // 934a91: jl 0x934a9e
        pc = 0x934a93; continue;
      case 0x934a93:
        R.edi = (R.pop()) | 0; // 934a93: pop edi
        R.esi = (R.pop()) | 0; // 934a94: pop esi
        R.ebp = (R.pop()) | 0; // 934a95: pop ebp
        R.eax = (R.add((R.eax >>> 0), 0x54, 32)) | 0; // 934a96: add eax, 0x54
        R.ebx = (R.pop()) | 0; // 934a99: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 934a9a: add esp, 0xc
        return R.ret(0); // 934a9d: ret 
      case 0x934a9e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934a9e: mov ax, word ptr [esp + 0x18]
        pc = 0x934aa3; continue;
      case 0x934aa3:
        R.edi = (R.pop()) | 0; // 934aa3: pop edi
        R.esi = (R.pop()) | 0; // 934aa4: pop esi
        R.ebp = (R.pop()) | 0; // 934aa5: pop ebp
        R.ebx = (R.pop()) | 0; // 934aa6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 934aa7: add esp, 0xc
        return R.ret(0); // 934aaa: ret 
      default: throw new Error(`f_9349a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
