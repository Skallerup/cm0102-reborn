// 0x54cdb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 94627a=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_54cdb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x54cdb0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x54cdb0:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 54cdb0: sub esp, 0xc
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xae2418) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54cdb3: mov al, byte ptr [0xae2418]
        R.push((R.ebx >>> 0)); // 54cdb8: push ebx
        R.push((R.ebp >>> 0)); // 54cdb9: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 54cdba: mov ebp, ecx
        R.push((R.esi >>> 0)); // 54cdbc: push esi
        R.push((R.edi >>> 0)); // 54cdbd: push edi
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 54cdbe: test al, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 54cdc0: mov dword ptr [esp + 0x10], ebp
        if (!R.zf) { pc = 0x54cdfa; continue; } // 54cdc4: jne 0x54cdfa
        pc = 0x54cdc6; continue;
      case 0x54cdc6:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 54cdc6: mov dl, al
        R.push(0x54cf60); // 54cdc8: push 0x54cf60
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 54cdcd: or dl, 1
        R.m.w16(((0xae2470) | 0) >>> 0, 0x28); // 54cdd0: mov word ptr [0xae2470], 0x28
        R.m.w8(((0xae2418) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 54cdd9: mov byte ptr [0xae2418], dl
        R.m.w16(((0xae2472) | 0) >>> 0, 0x7b4); // 54cddf: mov word ptr [0xae2472], 0x7b4
        R.m.w32(((0xae2474) | 0) >>> 0, 0x1); // 54cde8: mov dword ptr [0xae2474], 1
        R.call(0x94627a, { n: 1, thisEcx: false, calleeClean: false }); // 54cdf2: call 0x94627a
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 54cdf7: add esp, 4
        pc = 0x54cdfa; continue;
      case 0x54cdfa:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54cdfa: mov ax, word ptr [ebp + 2]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54cdfe: mov bx, word ptr [esp + 0x22]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 54ce03: xor edi, edi
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 54ce05: cmp bx, ax
        if (!R.cBE) { pc = 0x54ce2f; continue; } // 54ce08: ja 0x54ce2f
        pc = 0x54ce0a; continue;
      case 0x54ce0a:
        if (R.cf) { pc = 0x54ceb4; continue; } // 54ce0a: jb 0x54ceb4
        pc = 0x54ce10; continue;
      case 0x54ce10:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54ce10: mov dx, word ptr [esp + 0x20]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 54ce15: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebp) | 0) >>> 0), 16); // 54ce17: cmp dx, word ptr [ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 54ce1b: setg cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 54ce1e: test ecx, ecx
        if (R.zf) { pc = 0x54ceb4; continue; } // 54ce20: je 0x54ceb4
        pc = 0x54ce26; continue;
      case 0x54ce26:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 54ce26: cmp ax, bx
        if (R.zf) { pc = 0x54cf41; continue; } // 54ce29: je 0x54cf41
        pc = 0x54ce2f; continue;
      case 0x54ce2f:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 54ce2f: lea eax, [esp + 0x14]
        R.push((R.ebp >>> 0)); // 54ce33: push ebp
        R.push((R.eax >>> 0)); // 54ce34: push eax
        R.ecx = (0xae2470) | 0; // 54ce35: mov ecx, 0xae2470
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 54ce3a: call 0x417c10
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((0xae2472) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54ce3f: mov si, word ptr [0xae2472]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 54ce46: cmp si, bx
        if (!R.cf) { pc = 0x54cf41; continue; } // 54ce49: jae 0x54cf41
        pc = 0x54ce4f; continue;
      case 0x54ce4f:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 54ce4f: mov cx, si
        R.ecx = ((R.ecx & 0xffff0000) | (((R.incdec(((R.ecx >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 54ce52: dec cx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 54ce54: and ecx, 0xffff
        R.edx = ((R.ecx >>> 0)) | 0; // 54ce5a: mov edx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0x80000001, 32)) | 0; // 54ce5c: and edx, 0x80000001
        if (!R.sf) { pc = 0x54ce69; continue; } // 54ce62: jns 0x54ce69
        pc = 0x54ce64; continue;
      case 0x54ce64:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 54ce64: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffe, 32)) | 0; // 54ce65: or edx, 0xfffffffe
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 54ce68: inc edx
        pc = 0x54ce69; continue;
      case 0x54ce69:
        R.sub((R.edx >>> 0), 0x1, 32); // 54ce69: cmp edx, 1
        if (R.zf) { pc = 0x54cea2; continue; } // 54ce6c: je 0x54cea2
        pc = 0x54ce6e; continue;
      case 0x54ce6e:
        R.eax = ((R.ecx >>> 0)) | 0; // 54ce6e: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 54ce70: and eax, 0x80000003
        if (!R.sf) { pc = 0x54ce7c; continue; } // 54ce75: jns 0x54ce7c
        pc = 0x54ce77; continue;
      case 0x54ce77:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54ce77: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 54ce78: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 54ce7b: inc eax
        pc = 0x54ce7c; continue;
      case 0x54ce7c:
        if (!R.zf) { pc = 0x54cea2; continue; } // 54ce7c: jne 0x54cea2
        pc = 0x54ce7e; continue;
      case 0x54ce7e:
        R.eax = ((R.ecx >>> 0)) | 0; // 54ce7e: mov eax, ecx
        R.ebp = (0x64) | 0; // 54ce80: mov ebp, 0x64
        R.edx = R.eax < 0 ? -1 : 0; // 54ce85: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54ce86: idiv ebp
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54ce88: test edx, edx
        if (!R.zf) { pc = 0x54ce9a; continue; } // 54ce8a: jne 0x54ce9a
        pc = 0x54ce8c; continue;
      case 0x54ce8c:
        R.eax = ((R.ecx >>> 0)) | 0; // 54ce8c: mov eax, ecx
        R.ecx = (0x190) | 0; // 54ce8e: mov ecx, 0x190
        R.edx = R.eax < 0 ? -1 : 0; // 54ce93: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54ce94: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54ce96: test edx, edx
        if (!R.zf) { pc = 0x54cea2; continue; } // 54ce98: jne 0x54cea2
        pc = 0x54ce9a; continue;
      case 0x54ce9a:
        R.edi = (R.sub((R.edi >>> 0), 0x16e, 32)) | 0; // 54ce9a: sub edi, 0x16e
        pc = 0x54cea8; continue; // 54cea0: jmp 0x54cea8
      case 0x54cea2:
        R.edi = (R.sub((R.edi >>> 0), 0x16d, 32)) | 0; // 54cea2: sub edi, 0x16d
        pc = 0x54cea8; continue;
      case 0x54cea8:
        R.esi = ((R.esi & 0xffff0000) | (((R.incdec(((R.esi >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 54cea8: inc si
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 54ceaa: cmp si, bx
        if (R.cf) { pc = 0x54ce4f; continue; } // 54cead: jb 0x54ce4f
        pc = 0x54ceaf; continue;
      case 0x54ceaf:
        pc = 0x54cf36; continue; // 54ceaf: jmp 0x54cf36
      case 0x54ceb4:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 54ceb4: cmp ax, bx
        if (R.zf) { pc = 0x54cf41; continue; } // 54ceb7: je 0x54cf41
        pc = 0x54cebd; continue;
      case 0x54cebd:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 54cebd: lea ecx, [esp + 0x14]
        R.push((R.ebp >>> 0)); // 54cec1: push ebp
        R.push((R.ecx >>> 0)); // 54cec2: push ecx
        R.ecx = (0xae2470) | 0; // 54cec3: mov ecx, 0xae2470
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 54cec8: call 0x417c10
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((0xae2472) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54cecd: mov si, word ptr [0xae2472]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 54ced4: cmp si, bx
        if (R.cBE) { pc = 0x54cf41; continue; } // 54ced7: jbe 0x54cf41
        pc = 0x54ced9; continue;
      case 0x54ced9:
        R.esi = ((R.esi & 0xffff0000) | (((R.incdec(((R.esi >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 54ced9: dec si
        R.ecx = ((R.esi >>> 0)) | 0; // 54cedb: mov ecx, esi
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 54cedd: and ecx, 0xffff
        R.edx = ((R.ecx >>> 0)) | 0; // 54cee3: mov edx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0x80000001, 32)) | 0; // 54cee5: and edx, 0x80000001
        if (!R.sf) { pc = 0x54cef2; continue; } // 54ceeb: jns 0x54cef2
        pc = 0x54ceed; continue;
      case 0x54ceed:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 54ceed: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffe, 32)) | 0; // 54ceee: or edx, 0xfffffffe
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 54cef1: inc edx
        pc = 0x54cef2; continue;
      case 0x54cef2:
        R.sub((R.edx >>> 0), 0x1, 32); // 54cef2: cmp edx, 1
        if (R.zf) { pc = 0x54cf2b; continue; } // 54cef5: je 0x54cf2b
        pc = 0x54cef7; continue;
      case 0x54cef7:
        R.eax = ((R.ecx >>> 0)) | 0; // 54cef7: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 54cef9: and eax, 0x80000003
        if (!R.sf) { pc = 0x54cf05; continue; } // 54cefe: jns 0x54cf05
        pc = 0x54cf00; continue;
      case 0x54cf00:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54cf00: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 54cf01: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 54cf04: inc eax
        pc = 0x54cf05; continue;
      case 0x54cf05:
        if (!R.zf) { pc = 0x54cf2b; continue; } // 54cf05: jne 0x54cf2b
        pc = 0x54cf07; continue;
      case 0x54cf07:
        R.eax = ((R.ecx >>> 0)) | 0; // 54cf07: mov eax, ecx
        R.ebp = (0x64) | 0; // 54cf09: mov ebp, 0x64
        R.edx = R.eax < 0 ? -1 : 0; // 54cf0e: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54cf0f: idiv ebp
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54cf11: test edx, edx
        if (!R.zf) { pc = 0x54cf23; continue; } // 54cf13: jne 0x54cf23
        pc = 0x54cf15; continue;
      case 0x54cf15:
        R.eax = ((R.ecx >>> 0)) | 0; // 54cf15: mov eax, ecx
        R.ecx = (0x190) | 0; // 54cf17: mov ecx, 0x190
        R.edx = R.eax < 0 ? -1 : 0; // 54cf1c: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54cf1d: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54cf1f: test edx, edx
        if (!R.zf) { pc = 0x54cf2b; continue; } // 54cf21: jne 0x54cf2b
        pc = 0x54cf23; continue;
      case 0x54cf23:
        R.edi = (R.add((R.edi >>> 0), 0x16e, 32)) | 0; // 54cf23: add edi, 0x16e
        pc = 0x54cf31; continue; // 54cf29: jmp 0x54cf31
      case 0x54cf2b:
        R.edi = (R.add((R.edi >>> 0), 0x16d, 32)) | 0; // 54cf2b: add edi, 0x16d
        pc = 0x54cf31; continue;
      case 0x54cf31:
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 54cf31: cmp si, bx
        if (!R.cBE) { pc = 0x54ced9; continue; } // 54cf34: ja 0x54ced9
        pc = 0x54cf36; continue;
      case 0x54cf36:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 54cf36: mov ebp, dword ptr [esp + 0x10]
        R.m.w16(((0xae2472) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 54cf3a: mov word ptr [0xae2472], si
        pc = 0x54cf41; continue;
      case 0x54cf41:
        R.edx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 54cf41: movsx edx, word ptr [ebp]
        R.eax = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 54cf45: movsx eax, word ptr [esp + 0x20]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 54cf4a: sub edx, eax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 54cf4c: add edi, edx
        R.eax = ((R.edi >>> 0)) | 0; // 54cf4e: mov eax, edi
        R.edi = (R.pop()) | 0; // 54cf50: pop edi
        R.esi = (R.pop()) | 0; // 54cf51: pop esi
        R.ebp = (R.pop()) | 0; // 54cf52: pop ebp
        R.ebx = (R.pop()) | 0; // 54cf53: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 54cf54: add esp, 0xc
        return R.ret(2); // 54cf57: ret 8
      default: throw new Error(`f_54cdb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
