// 0x93be40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 93bbd0=3, 9415c0=4, 9417f0=1, 944250=3, 9443a0=2, 944480=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93be40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93be40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93be40:
        R.esp = (R.sub((R.esp >>> 0), 0x24, 32)) | 0; // 93be40: sub esp, 0x24
        R.push((R.ebx >>> 0)); // 93be43: push ebx
        R.push((R.ebp >>> 0)); // 93be44: push ebp
        R.push((R.esi >>> 0)); // 93be45: push esi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 93be46: xor ebp, ebp
        R.push((R.edi >>> 0)); // 93be48: push edi
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93be49: mov edi, dword ptr [esp + 0x38]
        R.push((R.ebp >>> 0)); // 93be4d: push ebp
        R.push(0x73); // 93be4e: push 0x73
        R.push((R.edi >>> 0)); // 93be50: push edi
        R.call(0x944250, { n: 0, thisEcx: false, calleeClean: false }); // 93be51: call 0x944250
        R.esi = ((R.eax >>> 0)) | 0; // 93be56: mov esi, eax
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 93be58: mov eax, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 93be5c: push eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 93be5d: mov dword ptr [esp + 0x28], ebp
        R.m.w32(((R.esi) | 0) >>> 0, (R.edi >>> 0)); // 93be61: mov dword ptr [esi], edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 93be63: xor ebx, ebx
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.ebp >>> 0)); // 93be65: mov dword ptr [esi + 0x3c], ebp
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.ebp >>> 0)); // 93be68: mov dword ptr [esi + 0x38], ebp
        R.m.w32(((R.esi + 0x54) | 0) >>> 0, (R.ebp >>> 0)); // 93be6b: mov dword ptr [esi + 0x54], ebp
        R.m.w32(((R.esi + 0x50) | 0) >>> 0, (R.ebp >>> 0)); // 93be6e: mov dword ptr [esi + 0x50], ebp
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebp >>> 0)); // 93be71: mov dword ptr [esi + 0x4c], ebp
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.ebp >>> 0)); // 93be74: mov dword ptr [esi + 0xa], ebp
        R.m.w32(((R.esi + 0xe) | 0) >>> 0, (R.ebp >>> 0)); // 93be77: mov dword ptr [esi + 0xe], ebp
        R.m.w16(((R.esi + 0x32) | 0) >>> 0, 0x2); // 93be7a: mov word ptr [esi + 0x32], 2
        R.m.w16(((R.esi + 0x4) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 93be80: mov word ptr [esi + 4], bp
        R.m.w32(((R.esi + 0x6) | 0) >>> 0, (R.ebp >>> 0)); // 93be84: mov dword ptr [esi + 6], ebp
        R.call(0x9415c0, { n: 4, thisEcx: false, calleeClean: false }); // 93be87: call 0x9415c0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93be8c: add esp, 0x10
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93be8f: xor edi, edi
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 93be91: cmp ax, bp
        R.m.w16(((R.esi + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93be94: mov word ptr [esi + 0x34], ax
        R.m.w16(((R.esi + 0x68) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 93be98: mov word ptr [esi + 0x68], bp
        R.m.w16(((R.esi + 0x6a) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 93be9c: mov word ptr [esi + 0x6a], bp
        R.m.w16(((R.esi + 0x6c) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 93bea0: mov word ptr [esi + 0x6c], bp
        R.m.w16(((R.esi + 0x6e) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 93bea4: mov word ptr [esi + 0x6e], bp
        R.m.w32(((R.esi + 0x58) | 0) >>> 0, (R.ebp >>> 0)); // 93bea8: mov dword ptr [esi + 0x58], ebp
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebp >>> 0)); // 93beab: mov dword ptr [esi + 0x64], ebp
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebp >>> 0)); // 93beae: mov dword ptr [esi + 0x60], ebp
        if (!R.cL) { pc = 0x93c026; continue; } // 93beb1: jge 0x93c026
        pc = 0x93beb7; continue;
      case 0x93beb7:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93beb7: mov ecx, dword ptr [esi]
        R.push(0x800); // 93beb9: push 0x800
        R.push((R.ecx >>> 0)); // 93bebe: push ecx
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, 0x400); // 93bebf: mov dword ptr [esi + 0x5c], 0x400
        R.call(0x9443a0, { n: 2, thisEcx: false, calleeClean: false }); // 93bec6: call 0x9443a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93becb: add esp, 8
        R.ebx = ((R.eax >>> 0)) | 0; // 93bece: mov ebx, eax
        pc = 0x93bed0; continue;
      case 0x93bed0:
        R.ecx = (R.m.u32(((R.esi + 0x5c) | 0) >>> 0)) | 0; // 93bed0: mov ecx, dword ptr [esi + 0x5c]
        R.edx = (((R.ecx + -0xa) | 0)) | 0; // 93bed3: lea edx, [ecx - 0xa]
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 93bed6: cmp ebp, edx
        if (R.cL) { pc = 0x93bef7; continue; } // 93bed8: jl 0x93bef7
        pc = 0x93beda; continue;
      case 0x93beda:
        R.eax = ((R.ecx >>> 0)) | 0; // 93beda: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 93bedc: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93bedd: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 93bedf: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 93bee1: add eax, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93bee3: mov ecx, dword ptr [esi]
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 93bee5: mov dword ptr [esi + 0x5c], eax
        R.eax = (R.add((R.eax >>> 0), (R.eax >>> 0), 32)) | 0; // 93bee8: add eax, eax
        R.push((R.eax >>> 0)); // 93beea: push eax
        R.push((R.ebx >>> 0)); // 93beeb: push ebx
        R.push((R.ecx >>> 0)); // 93beec: push ecx
        R.call(0x944480, { n: 3, thisEcx: false, calleeClean: false }); // 93beed: call 0x944480
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 93bef2: add esp, 0xc
        R.ebx = ((R.eax >>> 0)) | 0; // 93bef5: mov ebx, eax
        pc = 0x93bef7; continue;
      case 0x93bef7:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93bef7: mov edx, dword ptr [esp + 0x3c]
        R.push((R.edx >>> 0)); // 93befb: push edx
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 93befc: call 0x9415c0
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 93bf01: mov dword ptr [esp + 0x3c], eax
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93bf05: mov word ptr [ebx + ebp*2], ax
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93bf09: mov eax, dword ptr [esp + 0x40]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 93bf0d: inc ebp
        R.push((R.eax >>> 0)); // 93bf0e: push eax
        R.call(0x9415c0, { n: 2, thisEcx: false, calleeClean: false }); // 93bf0f: call 0x9415c0
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93bf14: mov word ptr [ebx + ebp*2], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93bf18: mov al, byte ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93bf1c: add esp, 8
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 93bf1f: inc ebp
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 93bf20: test al, 1
        if (R.zf) { pc = 0x93bf42; continue; } // 93bf22: je 0x93bf42
        pc = 0x93bf24; continue;
      case 0x93bf24:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93bf24: mov ecx, dword ptr [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 93bf28: push ecx
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 93bf29: call 0x9415c0
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93bf2e: mov edx, dword ptr [esp + 0x40]
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93bf32: mov word ptr [ebx + ebp*2], ax
        R.push((R.edx >>> 0)); // 93bf36: push edx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 93bf37: inc ebp
        R.call(0x9415c0, { n: 2, thisEcx: false, calleeClean: false }); // 93bf38: call 0x9415c0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93bf3d: add esp, 8
        pc = 0x93bf4f; continue; // 93bf40: jmp 0x93bf4f
      case 0x93bf42:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93bf42: mov eax, dword ptr [esp + 0x3c]
        R.push((R.eax >>> 0)); // 93bf46: push eax
        R.call(0x9415c0, { n: 1, thisEcx: false, calleeClean: false }); // 93bf47: call 0x9415c0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93bf4c: add esp, 4
        pc = 0x93bf4f; continue;
      case 0x93bf4f:
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93bf4f: mov word ptr [ebx + ebp*2], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93bf53: mov al, byte ptr [esp + 0x38]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 93bf57: inc ebp
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 93bf58: test al, 8
        if (R.zf) { pc = 0x93bf6b; continue; } // 93bf5a: je 0x93bf6b
        pc = 0x93bf5c; continue;
      case 0x93bf5c:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93bf5c: mov ecx, dword ptr [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 93bf60: push ecx
        R.call(0x9415c0, { n: 1, thisEcx: false, calleeClean: false }); // 93bf61: call 0x9415c0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93bf66: add esp, 4
        pc = 0x93bfcb; continue; // 93bf69: jmp 0x93bfcb
      case 0x93bf6b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 93bf6b: test al, 0x40
        if (R.zf) { pc = 0x93bf8d; continue; } // 93bf6d: je 0x93bf8d
        pc = 0x93bf6f; continue;
      case 0x93bf6f:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93bf6f: mov edx, dword ptr [esp + 0x3c]
        R.push((R.edx >>> 0)); // 93bf73: push edx
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 93bf74: call 0x9415c0
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93bf79: mov word ptr [ebx + ebp*2], ax
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93bf7d: mov eax, dword ptr [esp + 0x40]
        R.push((R.eax >>> 0)); // 93bf81: push eax
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 93bf82: inc ebp
        R.call(0x9415c0, { n: 2, thisEcx: false, calleeClean: false }); // 93bf83: call 0x9415c0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93bf88: add esp, 8
        pc = 0x93bfcb; continue; // 93bf8b: jmp 0x93bfcb
      case 0x93bf8d:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 93bf8d: test al, 0x80
        if (R.zf) { pc = 0x93bfd0; continue; } // 93bf8f: je 0x93bfd0
        pc = 0x93bf91; continue;
      case 0x93bf91:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93bf91: mov ecx, dword ptr [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 93bf95: push ecx
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 93bf96: call 0x9415c0
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93bf9b: mov edx, dword ptr [esp + 0x40]
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93bf9f: mov word ptr [ebx + ebp*2], ax
        R.push((R.edx >>> 0)); // 93bfa3: push edx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 93bfa4: inc ebp
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 93bfa5: call 0x9415c0
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93bfaa: mov word ptr [ebx + ebp*2], ax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93bfae: mov eax, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 93bfb2: push eax
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 93bfb3: inc ebp
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 93bfb4: call 0x9415c0
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 93bfb9: mov ecx, dword ptr [esp + 0x48]
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93bfbd: mov word ptr [ebx + ebp*2], ax
        R.push((R.ecx >>> 0)); // 93bfc1: push ecx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 93bfc2: inc ebp
        R.call(0x9415c0, { n: 4, thisEcx: false, calleeClean: false }); // 93bfc3: call 0x9415c0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93bfc8: add esp, 0x10
        pc = 0x93bfcb; continue;
      case 0x93bfcb:
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93bfcb: mov word ptr [ebx + ebp*2], ax
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 93bfcf: inc ebp
        pc = 0x93bfd0; continue;
      case 0x93bfd0:
        R.logic(R.m.u8(((R.esp + 0x38) | 0) >>> 0) & 0x20, 8); // 93bfd0: test byte ptr [esp + 0x38], 0x20
        if (!R.zf) { pc = 0x93bed0; continue; } // 93bfd5: jne 0x93bed0
        pc = 0x93bfdb; continue;
      case 0x93bfdb:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93bfdb: mov edx, dword ptr [esi]
        R.push(0x1); // 93bfdd: push 1
        R.push(0x34); // 93bfdf: push 0x34
        R.push((R.edx >>> 0)); // 93bfe1: push edx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, 0x0); // 93bfe2: mov dword ptr [esi + 0x64], 0
        R.call(0x944250, { n: 3, thisEcx: false, calleeClean: false }); // 93bfe9: call 0x944250
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 93bfee: mov dword ptr [esi + 0x4c], eax
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 93bff1: add eax, 0x10
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 93bff4: add esp, 0xc
        R.m.w32(((R.esi + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 93bff7: mov dword ptr [esi + 0x50], eax
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 93bffa: add eax, 0x10
        R.m.w32(((R.esi + 0x6) | 0) >>> 0, 0x0); // 93bffd: mov dword ptr [esi + 6], 0
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 93c004: mov dword ptr [esi + 0x40], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 93c007: mov dword ptr [esp + 0x14], eax
        R.ecx = (((R.eax + 0x8) | 0)) | 0; // 93c00b: lea ecx, [eax + 8]
        R.m.w32(((R.esi + 0x54) | 0) >>> 0, (R.ebx >>> 0)); // 93c00e: mov dword ptr [esi + 0x54], ebx
        R.m.w32(((R.esi + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 93c011: mov dword ptr [esi + 0x44], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 93c014: mov dword ptr [esp + 0x18], ecx
        R.edx = (((R.ecx + 0x8) | 0)) | 0; // 93c018: lea edx, [ecx + 8]
        R.m.w32(((R.esi + 0x58) | 0) >>> 0, (R.ebp >>> 0)); // 93c01b: mov dword ptr [esi + 0x58], ebp
        R.m.w32(((R.esi + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 93c01e: mov dword ptr [esi + 0x48], edx
        pc = 0x93c183; continue; // 93c021: jmp 0x93c183
      case 0x93c026:
        if (R.cLE) { pc = 0x93c189; continue; } // 93c026: jle 0x93c189
        pc = 0x93c02c; continue;
      case 0x93c02c:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 93c02c: xor ebx, ebx
        R.sub(((R.eax >>> 0) & 0xffff), 0x8, 16); // 93c02e: cmp ax, 8
        if (!R.cLE) { pc = 0x93c03f; continue; } // 93c032: jg 0x93c03f
        pc = 0x93c034; continue;
      case 0x93c034:
        R.eax = (((R.esi + 0x12) | 0)) | 0; // 93c034: lea eax, [esi + 0x12]
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 93c037: mov dword ptr [esi + 0x38], eax
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 93c03a: add eax, 0x10
        pc = 0x93c05b; continue; // 93c03d: jmp 0x93c05b
      case 0x93c03f:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93c03f: mov ecx, dword ptr [esi]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93c041: movsx eax, ax
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 93c044: shl eax, 2
        R.push((R.eax >>> 0)); // 93c047: push eax
        R.push((R.ecx >>> 0)); // 93c048: push ecx
        R.call(0x9443a0, { n: 2, thisEcx: false, calleeClean: false }); // 93c049: call 0x9443a0
        R.edx = (((R.m.u16(((R.esi + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c04e: movsx edx, word ptr [esi + 0x34]
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 93c052: mov dword ptr [esi + 0x38], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93c055: add esp, 8
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 93c058: lea eax, [eax + edx*2]
        pc = 0x93c05b; continue;
      case 0x93c05b:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93c05b: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x34) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 93c05d: cmp word ptr [esi + 0x34], bp
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 93c061: mov dword ptr [esi + 0x3c], eax
        if (R.cLE) { pc = 0x93c095; continue; } // 93c064: jle 0x93c095
        pc = 0x93c066; continue;
      case 0x93c066:
        R.ecx = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 93c066: mov ecx, dword ptr [esi + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93c069: mov edx, dword ptr [esp + 0x3c]
        R.push((R.edx >>> 0)); // 93c06d: push edx
        R.m.w16(((R.ecx + R.edi * 2) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 93c06e: mov word ptr [ecx + edi*2], bx
        R.call(0x9417f0, { n: 1, thisEcx: false, calleeClean: false }); // 93c072: call 0x9417f0
        R.ecx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 93c077: mov ecx, dword ptr [esi + 0x3c]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 93c07a: add eax, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93c07c: add esp, 4
        R.m.w16(((R.ecx + R.edi * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93c07f: mov word ptr [ecx + edi*2], ax
        R.edx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 93c083: mov edx, dword ptr [esi + 0x3c]
        R.eax = (((R.m.u16(((R.esi + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c086: movsx eax, word ptr [esi + 0x34]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.edx + R.edi * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93c08a: mov bx, word ptr [edx + edi*2]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.incdec(((R.ebx >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 93c08e: inc bx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 93c090: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 93c091: cmp edi, eax
        if (R.cL) { pc = 0x93c066; continue; } // 93c093: jl 0x93c066
        pc = 0x93c095; continue;
      case 0x93c095:
        R.edi = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93c095: movsx edi, bx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93c098: mov eax, dword ptr [esi]
        R.push(0x1); // 93c09a: push 1
        R.ecx = (((R.edi + R.edi * 2 + 0xc) | 0)) | 0; // 93c09c: lea ecx, [edi + edi*2 + 0xc]
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebp >>> 0)); // 93c0a0: mov dword ptr [esi + 0x64], ebp
        R.edx = (((R.edi + R.ecx * 4 + 0x4) | 0)) | 0; // 93c0a3: lea edx, [edi + ecx*4 + 4]
        R.push((R.edx >>> 0)); // 93c0a7: push edx
        R.push((R.eax >>> 0)); // 93c0a8: push eax
        R.call(0x944250, { n: 3, thisEcx: false, calleeClean: false }); // 93c0a9: call 0x944250
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 93c0ae: mov dword ptr [esi + 0x4c], eax
        R.eax = (((R.eax + R.edi * 4 + 0x10) | 0)) | 0; // 93c0b1: lea eax, [eax + edi*4 + 0x10]
        R.m.w32(((R.esi + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 93c0b5: mov dword ptr [esi + 0x50], eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 93c0b8: add esp, 0xc
        R.eax = (((R.eax + R.edi * 4 + 0x10) | 0)) | 0; // 93c0bb: lea eax, [eax + edi*4 + 0x10]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 93c0bf: xor ebx, ebx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 93c0c1: test edi, edi
        R.ecx = (((R.eax + R.edi * 2 + 0x8) | 0)) | 0; // 93c0c3: lea ecx, [eax + edi*2 + 8]
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 93c0c7: mov dword ptr [esi + 0x40], eax
        R.m.w32(((R.esi + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 93c0ca: mov dword ptr [esi + 0x44], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 93c0cd: mov dword ptr [esp + 0x14], eax
        R.edx = (((R.ecx + R.edi * 2 + 0x8) | 0)) | 0; // 93c0d1: lea edx, [ecx + edi*2 + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 93c0d5: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 93c0d9: mov dword ptr [esp + 0x24], edx
        R.m.w32(((R.esi + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 93c0dd: mov dword ptr [esi + 0x48], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93c0e0: mov dx, word ptr [esi + 0x34]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x7fff); // 93c0e4: mov dword ptr [esp + 0x38], 0x7fff
        R.m.w16(((R.esi + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93c0ec: mov word ptr [esi + 4], dx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0xffff8001); // 93c0f0: mov dword ptr [esp + 0x10], 0xffff8001
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93c0f8: movsx edx, di
        R.m.w32(((R.esi + 0x6) | 0) >>> 0, (R.edx >>> 0)); // 93c0fb: mov dword ptr [esi + 6], edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 93c0fe: mov dword ptr [esp + 0x1c], ebx
        if (R.cLE) { pc = 0x93c171; continue; } // 93c102: jle 0x93c171
        pc = 0x93c104; continue;
      case 0x93c104:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 93c104: sub eax, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 93c106: mov dword ptr [esp + 0x20], ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 93c10a: mov dword ptr [esp + 0x30], eax
        pc = 0x93c10e; continue;
      case 0x93c10e:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93c10e: mov edx, dword ptr [esp + 0x3c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 93c112: lea eax, [esp + 0x2c]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 93c116: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 93c11a: push eax
        R.push((R.ecx >>> 0)); // 93c11b: push ecx
        R.push((R.edx >>> 0)); // 93c11c: push edx
        R.call(0x93bbd0, { n: 3, thisEcx: false, calleeClean: false }); // 93c11d: call 0x93bbd0
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 93c122: mov ecx, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 93c126: mov edx, dword ptr [esp + 0x30]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 93c12a: add esp, 0xc
        R.m.w8(((R.ecx + R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 93c12d: mov byte ptr [ecx + edx], al
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 93c130: mov eax, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93c134: mov edx, dword ptr [esp + 0x2c]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 93c138: add ebx, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 93c13a: add ebp, edx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x38) | 0) >>> 0), 16); // 93c13c: cmp bx, word ptr [esp + 0x38]
        if (!R.cL) { pc = 0x93c147; continue; } // 93c141: jge 0x93c147
        pc = 0x93c143; continue;
      case 0x93c143:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 93c143: mov dword ptr [esp + 0x38], ebx
        pc = 0x93c147; continue;
      case 0x93c147:
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esp + 0x10) | 0) >>> 0), 16); // 93c147: cmp bp, word ptr [esp + 0x10]
        if (R.cLE) { pc = 0x93c152; continue; } // 93c14c: jle 0x93c152
        pc = 0x93c14e; continue;
      case 0x93c14e:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 93c14e: mov dword ptr [esp + 0x10], ebp
        pc = 0x93c152; continue;
      case 0x93c152:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 93c152: mov edx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93c156: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 93c15a: inc ecx
        R.m.w16(((R.edx + R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 93c15b: mov word ptr [edx + eax], bx
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 93c15f: mov word ptr [eax], bp
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 93c162: add eax, 2
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 93c165: cmp ecx, edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 93c167: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 93c16b: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x93c10e; continue; } // 93c16f: jl 0x93c10e
        pc = 0x93c171; continue;
      case 0x93c171:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93c171: mov ax, word ptr [esp + 0x38]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93c176: mov cx, word ptr [esp + 0x10]
        R.m.w16(((R.esi + 0x68) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93c17b: mov word ptr [esi + 0x68], ax
        R.m.w16(((R.esi + 0x6e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93c17f: mov word ptr [esi + 0x6e], cx
        pc = 0x93c183; continue;
      case 0x93c183:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93c183: mov ebx, dword ptr [esp + 0x14]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 93c187: xor ebp, ebp
        pc = 0x93c189; continue;
      case 0x93c189:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93c189: mov ecx, dword ptr [esp + 0x18]
        R.m.w16(((R.ecx + R.edi * 2) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 93c18d: mov word ptr [ecx + edi*2], bp
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x68) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93c191: mov dx, word ptr [esi + 0x68]
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x44) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 93c195: sub dx, word ptr [esp + 0x44]
        R.m.w16(((R.ebx + R.edi * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93c19a: mov word ptr [ebx + edi*2], dx
        R.m.w16(((R.ecx + R.edi * 2 + 0x2) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 93c19e: mov word ptr [ecx + edi*2 + 2], bp
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + R.edi * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93c1a3: mov ax, word ptr [ebx + edi*2]
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x48) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 93c1a7: add ax, word ptr [esp + 0x48]
        R.m.w16(((R.ebx + R.edi * 2 + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93c1ac: mov word ptr [ebx + edi*2 + 2], ax
        R.edx = (((R.m.u16(((R.ebx + R.edi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c1b1: movsx edx, word ptr [ebx + edi*2]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93c1b5: movsx eax, ax
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93c1b8: add eax, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x6e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93c1ba: mov dx, word ptr [esi + 0x6e]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x4c) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 93c1be: add dx, word ptr [esp + 0x4c]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 93c1c3: sar eax, 1
        R.m.w16(((R.ecx + R.edi * 2 + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93c1c5: mov word ptr [ecx + edi*2 + 4], dx
        R.m.w16(((R.ebx + R.edi * 2 + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93c1ca: mov word ptr [ebx + edi*2 + 4], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edi * 2 + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93c1cf: mov dx, word ptr [ecx + edi*2 + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x50) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 93c1d4: sub dx, word ptr [esp + 0x50]
        R.m.w16(((R.ecx + R.edi * 2 + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93c1d9: mov word ptr [ecx + edi*2 + 6], dx
        R.m.w16(((R.ebx + R.edi * 2 + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93c1de: mov word ptr [ebx + edi*2 + 6], ax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93c1e3: mov word ptr [esi + 0x36], di
        R.eax = ((R.esi >>> 0)) | 0; // 93c1e7: mov eax, esi
        R.edi = (R.pop()) | 0; // 93c1e9: pop edi
        R.esi = (R.pop()) | 0; // 93c1ea: pop esi
        R.ebp = (R.pop()) | 0; // 93c1eb: pop ebp
        R.ebx = (R.pop()) | 0; // 93c1ec: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 93c1ed: add esp, 0x24
        return R.ret(0); // 93c1f0: ret 
      default: throw new Error(`f_93be40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
