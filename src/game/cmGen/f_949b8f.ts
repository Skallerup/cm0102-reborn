// 0x949b8f – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_949b8f(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x949b8f;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x949b8f:
        R.push((R.ebp >>> 0)); // 949b8f: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 949b90: mov ebp, esp
        R.push((R.ecx >>> 0)); // 949b92: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 949b93: mov ecx, dword ptr [ebp + 8]
        R.edx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 949b96: mov edx, dword ptr [ebp + 0x10]
        R.push((R.ebx >>> 0)); // 949b99: push ebx
        R.push((R.esi >>> 0)); // 949b9a: push esi
        R.esi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 949b9b: mov esi, dword ptr [ecx + 4]
        R.push((R.edi >>> 0)); // 949b9e: push edi
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 949b9f: mov edi, dword ptr [ecx]
        R.ebx = (((R.ecx + 0xf8) | 0)) | 0; // 949ba1: lea ebx, [ecx + 0xf8]
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 949ba7: cmp esi, edx
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.edi >>> 0)); // 949ba9: mov dword ptr [ebp - 4], edi
        R.eax = ((R.edi >>> 0)) | 0; // 949bac: mov eax, edi
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 949bae: mov dword ptr [ebp + 8], ebx
        if (R.cf) { pc = 0x949bd4; continue; } // 949bb1: jb 0x949bd4
        pc = 0x949bb3; continue;
      case 0x949bb3:
        R.eax = (((R.edi + R.edx) | 0)) | 0; // 949bb3: lea eax, [edi + edx]
        R.m.w8(((R.edi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 949bb6: mov byte ptr [edi], dl
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 949bb8: cmp eax, ebx
        if (!R.cf) { pc = 0x949bc3; continue; } // 949bba: jae 0x949bc3
        pc = 0x949bbc; continue;
      case 0x949bbc:
        R.m.w32(((R.ecx) | 0) >>> 0, R.add(R.m.u32(((R.ecx) | 0) >>> 0), (R.edx >>> 0), 32)); // 949bbc: add dword ptr [ecx], edx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, R.sub(R.m.u32(((R.ecx + 0x4) | 0) >>> 0), (R.edx >>> 0), 32)); // 949bbe: sub dword ptr [ecx + 4], edx
        pc = 0x949bcc; continue; // 949bc1: jmp 0x949bcc
      case 0x949bc3:
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ecx + 0x4) | 0) >>> 0) & 0x0, 32)); // 949bc3: and dword ptr [ecx + 4], 0
        R.eax = (((R.ecx + 0x8) | 0)) | 0; // 949bc7: lea eax, [ecx + 8]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 949bca: mov dword ptr [ecx], eax
        pc = 0x949bcc; continue;
      case 0x949bcc:
        R.eax = (((R.edi + 0x8) | 0)) | 0; // 949bcc: lea eax, [edi + 8]
        pc = 0x949ca2; continue; // 949bcf: jmp 0x949ca2
      case 0x949bd4:
        R.esi = (R.add((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 949bd4: add esi, edi
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), 0x0, 8); // 949bd6: cmp byte ptr [esi], 0
        if (R.zf) { pc = 0x949bdd; continue; } // 949bd9: je 0x949bdd
        pc = 0x949bdb; continue;
      case 0x949bdb:
        R.eax = ((R.esi >>> 0)) | 0; // 949bdb: mov eax, esi
        pc = 0x949bdd; continue;
      case 0x949bdd:
        R.esi = (((R.eax + R.edx) | 0)) | 0; // 949bdd: lea esi, [eax + edx]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 949be0: cmp esi, ebx
        if (!R.cf) { pc = 0x949c27; continue; } // 949be2: jae 0x949c27
        pc = 0x949be4; continue;
      case 0x949be4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 949be4: mov bl, byte ptr [eax]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 949be6: test bl, bl
        if (!R.zf) { pc = 0x949c1a; continue; } // 949be8: jne 0x949c1a
        pc = 0x949bea; continue;
      case 0x949bea:
        R.push(0x1); // 949bea: push 1
        R.ebx = (((R.eax + 0x1) | 0)) | 0; // 949bec: lea ebx, [eax + 1]
        R.esi = (R.pop()) | 0; // 949bef: pop esi
        pc = 0x949bf0; continue;
      case 0x949bf0:
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x0, 8); // 949bf0: cmp byte ptr [ebx], 0
        if (!R.zf) { pc = 0x949bf9; continue; } // 949bf3: jne 0x949bf9
        pc = 0x949bf5; continue;
      case 0x949bf5:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 949bf5: inc ebx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 949bf6: inc esi
        pc = 0x949bf0; continue; // 949bf7: jmp 0x949bf0
      case 0x949bf9:
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 949bf9: cmp esi, edx
        if (!R.cf) { pc = 0x949c4b; continue; } // 949bfb: jae 0x949c4b
        pc = 0x949bfd; continue;
      case 0x949bfd:
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 32); // 949bfd: cmp eax, dword ptr [ebp - 4]
        if (!R.zf) { pc = 0x949c07; continue; } // 949c00: jne 0x949c07
        pc = 0x949c02; continue;
      case 0x949c02:
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 949c02: mov dword ptr [ecx + 4], esi
        pc = 0x949c13; continue; // 949c05: jmp 0x949c13
      case 0x949c07:
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, R.sub(R.m.u32(((R.ebp + 0xc) | 0) >>> 0), (R.esi >>> 0), 32)); // 949c07: sub dword ptr [ebp + 0xc], esi
        R.sub(R.m.u32(((R.ebp + 0xc) | 0) >>> 0), (R.edx >>> 0), 32); // 949c0a: cmp dword ptr [ebp + 0xc], edx
        if (R.cf) { pc = 0x949cac; continue; } // 949c0d: jb 0x949cac
        pc = 0x949c13; continue;
      case 0x949c13:
        R.edi = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 949c13: mov edi, dword ptr [ebp - 4]
        R.eax = ((R.ebx >>> 0)) | 0; // 949c16: mov eax, ebx
        pc = 0x949c1f; continue; // 949c18: jmp 0x949c1f
      case 0x949c1a:
        R.esi = (((R.ebx >>> 0) & 0xff)) | 0; // 949c1a: movzx esi, bl
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 949c1d: add eax, esi
        pc = 0x949c1f; continue;
      case 0x949c1f:
        R.esi = (((R.eax + R.edx) | 0)) | 0; // 949c1f: lea esi, [eax + edx]
        R.sub((R.esi >>> 0), R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 32); // 949c22: cmp esi, dword ptr [ebp + 8]
        if (R.cf) { pc = 0x949be4; continue; } // 949c25: jb 0x949be4
        pc = 0x949c27; continue;
      case 0x949c27:
        R.esi = (((R.ecx + 0x8) | 0)) | 0; // 949c27: lea esi, [ecx + 8]
        pc = 0x949c2a; continue;
      case 0x949c2a:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 949c2a: cmp esi, edi
        if (!R.cf) { pc = 0x949cac; continue; } // 949c2c: jae 0x949cac
        pc = 0x949c2e; continue;
      case 0x949c2e:
        R.eax = (((R.esi + R.edx) | 0)) | 0; // 949c2e: lea eax, [esi + edx]
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 32); // 949c31: cmp eax, dword ptr [ebp + 8]
        if (!R.cf) { pc = 0x949cac; continue; } // 949c34: jae 0x949cac
        pc = 0x949c36; continue;
      case 0x949c36:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 949c36: mov al, byte ptr [esi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 949c38: test al, al
        if (!R.zf) { pc = 0x949c7c; continue; } // 949c3a: jne 0x949c7c
        pc = 0x949c3c; continue;
      case 0x949c3c:
        R.push(0x1); // 949c3c: push 1
        R.ebx = (((R.esi + 0x1) | 0)) | 0; // 949c3e: lea ebx, [esi + 1]
        R.eax = (R.pop()) | 0; // 949c41: pop eax
        pc = 0x949c42; continue;
      case 0x949c42:
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x0, 8); // 949c42: cmp byte ptr [ebx], 0
        if (!R.zf) { pc = 0x949c6c; continue; } // 949c45: jne 0x949c6c
        pc = 0x949c47; continue;
      case 0x949c47:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 949c47: inc ebx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 949c48: inc eax
        pc = 0x949c42; continue; // 949c49: jmp 0x949c42
      case 0x949c4b:
        R.ebx = (((R.eax + R.edx) | 0)) | 0; // 949c4b: lea ebx, [eax + edx]
        R.sub((R.ebx >>> 0), R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 32); // 949c4e: cmp ebx, dword ptr [ebp + 8]
        if (!R.cf) { pc = 0x949c5c; continue; } // 949c51: jae 0x949c5c
        pc = 0x949c53; continue;
      case 0x949c53:
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 949c53: sub esi, edx
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 949c55: mov dword ptr [ecx], ebx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 949c57: mov dword ptr [ecx + 4], esi
        pc = 0x949c65; continue; // 949c5a: jmp 0x949c65
      case 0x949c5c:
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ecx + 0x4) | 0) >>> 0) & 0x0, 32)); // 949c5c: and dword ptr [ecx + 4], 0
        R.esi = (((R.ecx + 0x8) | 0)) | 0; // 949c60: lea esi, [ecx + 8]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 949c63: mov dword ptr [ecx], esi
        pc = 0x949c65; continue;
      case 0x949c65:
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 949c65: mov byte ptr [eax], dl
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 949c67: add eax, 8
        pc = 0x949ca2; continue; // 949c6a: jmp 0x949ca2
      case 0x949c6c:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 949c6c: cmp eax, edx
        if (!R.cf) { pc = 0x949c83; continue; } // 949c6e: jae 0x949c83
        pc = 0x949c70; continue;
      case 0x949c70:
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, R.sub(R.m.u32(((R.ebp + 0xc) | 0) >>> 0), (R.eax >>> 0), 32)); // 949c70: sub dword ptr [ebp + 0xc], eax
        R.sub(R.m.u32(((R.ebp + 0xc) | 0) >>> 0), (R.edx >>> 0), 32); // 949c73: cmp dword ptr [ebp + 0xc], edx
        if (R.cf) { pc = 0x949cac; continue; } // 949c76: jb 0x949cac
        pc = 0x949c78; continue;
      case 0x949c78:
        R.esi = ((R.ebx >>> 0)) | 0; // 949c78: mov esi, ebx
        pc = 0x949c2a; continue; // 949c7a: jmp 0x949c2a
      case 0x949c7c:
        R.eax = (((R.eax >>> 0) & 0xff)) | 0; // 949c7c: movzx eax, al
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 949c7f: add esi, eax
        pc = 0x949c2a; continue; // 949c81: jmp 0x949c2a
      case 0x949c83:
        R.ebx = (((R.esi + R.edx) | 0)) | 0; // 949c83: lea ebx, [esi + edx]
        R.sub((R.ebx >>> 0), R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 32); // 949c86: cmp ebx, dword ptr [ebp + 8]
        if (!R.cf) { pc = 0x949c94; continue; } // 949c89: jae 0x949c94
        pc = 0x949c8b; continue;
      case 0x949c8b:
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 949c8b: sub eax, edx
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 949c8d: mov dword ptr [ecx], ebx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 949c8f: mov dword ptr [ecx + 4], eax
        pc = 0x949c9d; continue; // 949c92: jmp 0x949c9d
      case 0x949c94:
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ecx + 0x4) | 0) >>> 0) & 0x0, 32)); // 949c94: and dword ptr [ecx + 4], 0
        R.eax = (((R.ecx + 0x8) | 0)) | 0; // 949c98: lea eax, [ecx + 8]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 949c9b: mov dword ptr [ecx], eax
        pc = 0x949c9d; continue;
      case 0x949c9d:
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 949c9d: mov byte ptr [esi], dl
        R.eax = (((R.esi + 0x8) | 0)) | 0; // 949c9f: lea eax, [esi + 8]
        pc = 0x949ca2; continue;
      case 0x949ca2:
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt(15); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 949ca2: imul ecx, ecx, 0xf
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 949ca5: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 949ca8: sub eax, ecx
        pc = 0x949cae; continue; // 949caa: jmp 0x949cae
      case 0x949cac:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 949cac: xor eax, eax
        pc = 0x949cae; continue;
      case 0x949cae:
        R.edi = (R.pop()) | 0; // 949cae: pop edi
        R.esi = (R.pop()) | 0; // 949caf: pop esi
        R.ebx = (R.pop()) | 0; // 949cb0: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 949cb1: leave 
        return R.ret(0); // 949cb2: ret 
      default: throw new Error(`f_949b8f: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
