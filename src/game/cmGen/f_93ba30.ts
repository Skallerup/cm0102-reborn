// 0x93ba30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 93c5e0=1, 942350=6, 942a40=2, 9446a0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93ba30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93ba30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93ba30:
        R.esp = (R.sub((R.esp >>> 0), 0x50, 32)) | 0; // 93ba30: sub esp, 0x50
        R.push((R.ebx >>> 0)); // 93ba33: push ebx
        R.push((R.ebp >>> 0)); // 93ba34: push ebp
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 93ba35: xor ebx, ebx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 93ba37: xor ebp, ebp
        R.push((R.esi >>> 0)); // 93ba39: push esi
        R.push((R.edi >>> 0)); // 93ba3a: push edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 93ba3b: mov dword ptr [esp + 0x1c], ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 93ba3f: mov dword ptr [esp + 0x18], ebp
        pc = 0x93ba43; continue;
      case 0x93ba43:
        R.ecx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 93ba43: mov ecx, dword ptr [esp + 0x68]
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93ba47: movsx eax, bx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93ba4a: mov al, byte ptr [eax + ecx]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 93ba4d: test al, al
        if (R.zf) { pc = 0x93bb9c; continue; } // 93ba4f: je 0x93bb9c
        pc = 0x93ba55; continue;
      case 0x93ba55:
        R.edi = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 93ba55: mov edi, dword ptr [esp + 0x64]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 93ba59: lea edx, [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 93ba5d: movzx ax, al
        R.ecx = (((R.esp + 0x12) | 0)) | 0; // 93ba61: lea ecx, [esp + 0x12]
        R.push((R.edx >>> 0)); // 93ba65: push edx
        R.push((R.ecx >>> 0)); // 93ba66: push ecx
        R.push(0x0); // 93ba67: push 0
        R.push((R.eax >>> 0)); // 93ba69: push eax
        R.push((R.edi >>> 0)); // 93ba6a: push edi
        R.call(0x942a40, { n: 2, thisEcx: false, calleeClean: false }); // 93ba6b: call 0x942a40
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93ba70: add esp, 8
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 93ba73: and eax, 0xffff
        R.push((R.eax >>> 0)); // 93ba78: push eax
        R.push((R.edi >>> 0)); // 93ba79: push edi
        R.call(0x942350, { n: 5, thisEcx: false, calleeClean: false }); // 93ba7a: call 0x942350
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 93ba7f: add esp, 0x14
        R.sub(R.m.u16(((R.eax + 0x34) | 0) >>> 0), 0x0, 16); // 93ba82: cmp word ptr [eax + 0x34], 0
        if (!R.cL) { pc = 0x93bab2; continue; } // 93ba87: jge 0x93bab2
        pc = 0x93ba89; continue;
      case 0x93ba89:
        R.edx = (R.m.u32(((R.eax + 0x54) | 0) >>> 0)) | 0; // 93ba89: mov edx, dword ptr [eax + 0x54]
        R.push((R.eax >>> 0)); // 93ba8c: push eax
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93ba8d: mov si, word ptr [edx + 2]
        R.call(0x93c5e0, { n: 0, thisEcx: false, calleeClean: false }); // 93ba91: call 0x93c5e0
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 93ba96: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x16) | 0)) | 0; // 93ba9a: lea ecx, [esp + 0x16]
        R.push((R.eax >>> 0)); // 93ba9e: push eax
        R.push((R.ecx >>> 0)); // 93ba9f: push ecx
        R.esi = (R.logic((R.esi >>> 0) & 0xffff, 32)) | 0; // 93baa0: and esi, 0xffff
        R.push(0x0); // 93baa6: push 0
        R.push((R.esi >>> 0)); // 93baa8: push esi
        R.push((R.edi >>> 0)); // 93baa9: push edi
        R.call(0x942350, { n: 6, thisEcx: false, calleeClean: false }); // 93baaa: call 0x942350
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 93baaf: add esp, 0x18
        pc = 0x93bab2; continue;
      case 0x93bab2:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93bab2: mov cx, word ptr [eax + 0x34]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 93bab6: test cx, cx
        if (R.zf) { pc = 0x93bb84; continue; } // 93bab9: je 0x93bb84
        pc = 0x93babf; continue;
      case 0x93babf:
        R.sub(R.m.u16(((R.eax + 0x36) | 0) >>> 0), 0x0, 16); // 93babf: cmp word ptr [eax + 0x36], 0
        if (R.cLE) { pc = 0x93bb84; continue; } // 93bac4: jle 0x93bb84
        pc = 0x93baca; continue;
      case 0x93baca:
        R.sub(R.m.u16(((R.esp + 0x6c) | 0) >>> 0), 0x0, 16); // 93baca: cmp word ptr [esp + 0x6c], 0
        if (R.zf) { pc = 0x93bb22; continue; } // 93bad0: je 0x93bb22
        pc = 0x93bad2; continue;
      case 0x93bad2:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93bad2: movsx ecx, cx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93bad5: test ecx, ecx
        R.ebx = (0xffff8000) | 0; // 93bad7: mov ebx, 0xffff8000
        if (R.cLE) { pc = 0x93bb6c; continue; } // 93badc: jle 0x93bb6c
        pc = 0x93bae2; continue;
      case 0x93bae2:
        R.edi = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 93bae2: mov edi, dword ptr [eax + 0x3c]
        R.ebp = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 93bae5: mov ebp, dword ptr [eax + 0x38]
        R.ebp = (R.sub((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 93bae8: sub ebp, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 93baea: mov dword ptr [esp + 0x14], ecx
        pc = 0x93baee; continue;
      case 0x93baee:
        R.edx = (((R.m.u16(((R.edi + R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 93baee: movsx edx, word ptr [edi + ebp]
        R.ecx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 93baf2: movsx ecx, word ptr [edi]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 93baf5: cmp edx, ecx
        if (!R.cL) { pc = 0x93bb12; continue; } // 93baf7: jge 0x93bb12
        pc = 0x93baf9; continue;
      case 0x93baf9:
        R.esi = (R.m.u32(((R.eax + 0x44) | 0) >>> 0)) | 0; // 93baf9: mov esi, dword ptr [eax + 0x44]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 93bafc: sub ecx, edx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 93bafe: inc ecx
        R.esi = (((R.esi + R.edx * 2) | 0)) | 0; // 93baff: lea esi, [esi + edx*2]
        pc = 0x93bb02; continue;
      case 0x93bb02:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93bb02: mov dx, word ptr [esi]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 93bb05: cmp dx, bx
        if (R.cLE) { pc = 0x93bb0c; continue; } // 93bb08: jle 0x93bb0c
        pc = 0x93bb0a; continue;
      case 0x93bb0a:
        R.ebx = ((R.edx >>> 0)) | 0; // 93bb0a: mov ebx, edx
        pc = 0x93bb0c; continue;
      case 0x93bb0c:
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 93bb0c: add esi, 2
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 93bb0f: dec ecx
        if (!R.zf) { pc = 0x93bb02; continue; } // 93bb10: jne 0x93bb02
        pc = 0x93bb12; continue;
      case 0x93bb12:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93bb12: mov ecx, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 93bb16: add edi, 2
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 93bb19: dec ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 93bb1a: mov dword ptr [esp + 0x14], ecx
        if (!R.zf) { pc = 0x93baee; continue; } // 93bb1e: jne 0x93baee
        pc = 0x93bb20; continue;
      case 0x93bb20:
        pc = 0x93bb6c; continue; // 93bb20: jmp 0x93bb6c
      case 0x93bb22:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93bb22: movsx ecx, cx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93bb25: test ecx, ecx
        R.ebx = (0x7fff) | 0; // 93bb27: mov ebx, 0x7fff
        if (R.cLE) { pc = 0x93bb6c; continue; } // 93bb2c: jle 0x93bb6c
        pc = 0x93bb2e; continue;
      case 0x93bb2e:
        R.edi = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 93bb2e: mov edi, dword ptr [eax + 0x3c]
        R.ebp = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 93bb31: mov ebp, dword ptr [eax + 0x38]
        R.ebp = (R.sub((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 93bb34: sub ebp, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 93bb36: mov dword ptr [esp + 0x14], ecx
        pc = 0x93bb3a; continue;
      case 0x93bb3a:
        R.edx = (((R.m.u16(((R.edi + R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 93bb3a: movsx edx, word ptr [edi + ebp]
        R.ecx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 93bb3e: movsx ecx, word ptr [edi]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 93bb41: cmp edx, ecx
        if (!R.cL) { pc = 0x93bb5e; continue; } // 93bb43: jge 0x93bb5e
        pc = 0x93bb45; continue;
      case 0x93bb45:
        R.esi = (R.m.u32(((R.eax + 0x44) | 0) >>> 0)) | 0; // 93bb45: mov esi, dword ptr [eax + 0x44]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 93bb48: sub ecx, edx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 93bb4a: inc ecx
        R.esi = (((R.esi + R.edx * 2) | 0)) | 0; // 93bb4b: lea esi, [esi + edx*2]
        pc = 0x93bb4e; continue;
      case 0x93bb4e:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93bb4e: mov dx, word ptr [esi]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 93bb51: cmp dx, bx
        if (!R.cL) { pc = 0x93bb58; continue; } // 93bb54: jge 0x93bb58
        pc = 0x93bb56; continue;
      case 0x93bb56:
        R.ebx = ((R.edx >>> 0)) | 0; // 93bb56: mov ebx, edx
        pc = 0x93bb58; continue;
      case 0x93bb58:
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 93bb58: add esi, 2
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 93bb5b: dec ecx
        if (!R.zf) { pc = 0x93bb4e; continue; } // 93bb5c: jne 0x93bb4e
        pc = 0x93bb5e; continue;
      case 0x93bb5e:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93bb5e: mov ecx, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 93bb62: add edi, 2
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 93bb65: dec ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 93bb66: mov dword ptr [esp + 0x14], ecx
        if (!R.zf) { pc = 0x93bb3a; continue; } // 93bb6a: jne 0x93bb3a
        pc = 0x93bb6c; continue;
      case 0x93bb6c:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93bb6c: mov ebp, dword ptr [esp + 0x18]
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93bb70: movsx edx, bp
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93bb73: movsx ecx, bx
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93bb76: mov ebx, dword ptr [esp + 0x1c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 93bb7a: inc ebp
        R.m.w16(((R.esp + R.edx * 2 + 0x20) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93bb7b: mov word ptr [esp + edx*2 + 0x20], cx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 93bb80: mov dword ptr [esp + 0x18], ebp
        pc = 0x93bb84; continue;
      case 0x93bb84:
        R.push((R.eax >>> 0)); // 93bb84: push eax
        R.call(0x93c5e0, { n: 1, thisEcx: false, calleeClean: false }); // 93bb85: call 0x93c5e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93bb8a: add esp, 4
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 93bb8d: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), 0x20, 16); // 93bb8e: cmp bx, 0x20
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 93bb92: mov dword ptr [esp + 0x1c], ebx
        if (R.cL) { pc = 0x93ba43; continue; } // 93bb96: jl 0x93ba43
        pc = 0x93bb9c; continue;
      case 0x93bb9c:
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 93bb9c: test bp, bp
        if (!R.zf) { pc = 0x93bbac; continue; } // 93bb9f: jne 0x93bbac
        pc = 0x93bba1; continue;
      case 0x93bba1:
        R.edi = (R.pop()) | 0; // 93bba1: pop edi
        R.esi = (R.pop()) | 0; // 93bba2: pop esi
        R.ebp = (R.pop()) | 0; // 93bba3: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 93bba4: xor ax, ax
        R.ebx = (R.pop()) | 0; // 93bba7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 93bba8: add esp, 0x50
        return R.ret(0); // 93bbab: ret 
      case 0x93bbac:
        R.esi = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93bbac: movsx esi, bp
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 93bbaf: lea eax, [esp + 0x20]
        R.push((R.esi >>> 0)); // 93bbb3: push esi
        R.push((R.eax >>> 0)); // 93bbb4: push eax
        R.call(0x9446a0, { n: 2, thisEcx: false, calleeClean: false }); // 93bbb5: call 0x9446a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93bbba: add esp, 8
        R.esi = (R.sar((R.esi >>> 0), 0x1, 32)) | 0; // 93bbbd: sar esi, 1
        R.edi = (R.pop()) | 0; // 93bbbf: pop edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + R.esi * 2 + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93bbc0: mov ax, word ptr [esp + esi*2 + 0x1c]
        R.esi = (R.pop()) | 0; // 93bbc5: pop esi
        R.ebp = (R.pop()) | 0; // 93bbc6: pop ebp
        R.ebx = (R.pop()) | 0; // 93bbc7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 93bbc8: add esp, 0x50
        return R.ret(0); // 93bbcb: ret 
      default: throw new Error(`f_93ba30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
