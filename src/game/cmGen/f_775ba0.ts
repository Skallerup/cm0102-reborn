// 0x775ba0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 76d810=3c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_775ba0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x775ba0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x775ba0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 775ba0: sub esp, 8
        R.push((R.ebx >>> 0)); // 775ba3: push ebx
        R.push((R.esi >>> 0)); // 775ba4: push esi
        R.push((R.edi >>> 0)); // 775ba5: push edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 775ba6: mov edi, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 775baa: mov dword ptr [esp + 0x10], ecx
        R.eax = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 775bae: mov eax, dword ptr [edi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775bb1: test eax, eax
        if (R.zf) { pc = 0x775cbb; continue; } // 775bb3: je 0x775cbb
        pc = 0x775bb9; continue;
      case 0x775bb9:
        R.edx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 775bb9: mov edx, dword ptr [edi + 0x61]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 775bbc: test edx, edx
        if (R.zf) { pc = 0x775cbb; continue; } // 775bbe: je 0x775cbb
        pc = 0x775bc4; continue;
      case 0x775bc4:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 775bc4: mov eax, dword ptr [eax]
        R.push((R.ebp >>> 0)); // 775bc6: push ebp
        R.push(0x0); // 775bc7: push 0
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 775bc9: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 775bcc: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 775bcf: mov edx, dword ptr [ecx + 4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 775bd2: lea eax, [eax + eax*4]
        R.esi = (((R.edx + R.eax * 2) | 0)) | 0; // 775bd5: lea esi, [edx + eax*2]
        R.push((R.esi >>> 0)); // 775bd8: push esi
        R.push((R.edi >>> 0)); // 775bd9: push edi
        R.call(0x76d810, { n: 3, thisEcx: false, calleeClean: true }); // 775bda: call 0x76d810
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 775bdf: mov ecx, dword ptr [edi + 0x61]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 775be2: movsx edx, al
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esi + R.edx * 4 + 0xf) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 775be5: mov bx, word ptr [esi + edx*4 + 0xf]
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.ecx + 0x9) | 0) >>> 0), 16); // 775bea: cmp bx, word ptr [ecx + 9]
        if (!R.cL) { pc = 0x775c74; continue; } // 775bee: jge 0x775c74
        pc = 0x775bf4; continue;
      case 0x775bf4:
        R.edi = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 775bf4: mov edi, dword ptr [esi + 8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 775bf7: test al, al
        if (R.cLE) { pc = 0x775c0d; continue; } // 775bf9: jle 0x775c0d
        pc = 0x775bfb; continue;
      case 0x775bfb:
        R.ebp = (((R.esi + 0xe) | 0)) | 0; // 775bfb: lea ebp, [esi + 0xe]
        R.ecx = ((R.edx >>> 0)) | 0; // 775bfe: mov ecx, edx
        pc = 0x775c00; continue;
      case 0x775c00:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 775c00: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 775c02: mov bl, byte ptr [ebp]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 775c05: add ebp, 4
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 775c08: add edi, ebx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 775c0a: dec ecx
        if (!R.zf) { pc = 0x775c00; continue; } // 775c0b: jne 0x775c00
        pc = 0x775c0d; continue;
      case 0x775c0d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx * 4 + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 775c0d: mov bl, byte ptr [esi + edx*4 + 0xd]
        R.ebp = (((R.esi + R.edx * 4 + 0xd) | 0)) | 0; // 775c11: lea ebp, [esi + edx*4 + 0xd]
        R.ecx = ((R.ebx >>> 0)) | 0; // 775c15: mov ecx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 775c17: mov dword ptr [esp + 0x10], ebp
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 775c1b: and ecx, 0xff
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 775c21: add ecx, edi
        R.edi = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 775c23: mov edi, dword ptr [esi + 8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 775c26: test al, al
        if (R.cLE) { pc = 0x775c3f; continue; } // 775c28: jle 0x775c3f
        pc = 0x775c2a; continue;
      case 0x775c2a:
        R.esi = (R.add((R.esi >>> 0), 0xe, 32)) | 0; // 775c2a: add esi, 0xe
        R.ebp = ((R.edx >>> 0)) | 0; // 775c2d: mov ebp, edx
        pc = 0x775c2f; continue;
      case 0x775c2f:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 775c2f: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 775c31: mov dl, byte ptr [esi]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 775c33: add esi, 4
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 775c36: add edi, edx
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 775c38: dec ebp
        if (!R.zf) { pc = 0x775c2f; continue; } // 775c39: jne 0x775c2f
        pc = 0x775c3b; continue;
      case 0x775c3b:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 775c3b: mov ebp, dword ptr [esp + 0x10]
        pc = 0x775c3f; continue;
      case 0x775c3f:
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 775c3f: cmp edi, ecx
        R.eax = ((R.edi >>> 0)) | 0; // 775c41: mov eax, edi
        if (!R.cL) { pc = 0x775c70; continue; } // 775c43: jge 0x775c70
        pc = 0x775c45; continue;
      case 0x775c45:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 775c45: mov edx, dword ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 775c49: mov esi, dword ptr [edx + 0xc]
        R.edi = (((R.esi + R.edi * 4) | 0)) | 0; // 775c4c: lea edi, [esi + edi*4]
        pc = 0x775c4f; continue;
      case 0x775c4f:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 775c4f: mov esi, dword ptr [esp + 0x1c]
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), (R.esi >>> 0), 32); // 775c53: cmp dword ptr [edi], esi
        if (R.zf) { pc = 0x775c61; continue; } // 775c55: je 0x775c61
        pc = 0x775c57; continue;
      case 0x775c57:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 775c57: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 775c58: add edi, 4
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 775c5b: cmp eax, ecx
        if (R.cL) { pc = 0x775c4f; continue; } // 775c5d: jl 0x775c4f
        pc = 0x775c5f; continue;
      case 0x775c5f:
        pc = 0x775c70; continue; // 775c5f: jmp 0x775c70
      case 0x775c61:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 775c61: dec bl
        R.m.w8(((R.ebp) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 775c63: mov byte ptr [ebp], bl
        R.edx = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 775c66: mov edx, dword ptr [edx + 0xc]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4 + -0x4) | 0) >>> 0)) | 0; // 775c69: mov ecx, dword ptr [edx + ecx*4 - 4]
        R.m.w32(((R.edx + R.eax * 4) | 0) >>> 0, (R.ecx >>> 0)); // 775c6d: mov dword ptr [edx + eax*4], ecx
        pc = 0x775c70; continue;
      case 0x775c70:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 775c70: mov edi, dword ptr [esp + 0x1c]
        pc = 0x775c74; continue;
      case 0x775c74:
        R.ecx = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 775c74: mov ecx, dword ptr [edi + 0x24]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 775c77: xor edx, edx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 775c79: cmp ecx, edx
        R.ebp = (R.pop()) | 0; // 775c7b: pop ebp
        if (R.zf) { pc = 0x775cbb; continue; } // 775c7c: je 0x775cbb
        pc = 0x775c7e; continue;
      case 0x775c7e:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 775c7e: xor al, al
        pc = 0x775c80; continue;
      case 0x775c80:
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 775c80: movsx esi, al
        R.sub(R.m.u32(((R.ecx + R.esi * 4 + 0xd7) | 0) >>> 0), (R.edi >>> 0), 32); // 775c83: cmp dword ptr [ecx + esi*4 + 0xd7], edi
        if (R.zf) { pc = 0x775ca6; continue; } // 775c8a: je 0x775ca6
        pc = 0x775c8c; continue;
      case 0x775c8c:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 775c8c: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 775c8e: cmp al, 0x32
        if (R.cL) { pc = 0x775c80; continue; } // 775c90: jl 0x775c80
        pc = 0x775c92; continue;
      case 0x775c92:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 775c92: mov al, byte ptr [edi + 0x5e]
        R.m.w32(((R.edi + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 775c95: mov dword ptr [edi + 0x24], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3, 8)) & 0xff) << 0)) | 0; // 775c98: and al, 3
        R.m.w8(((R.edi + 0x5e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 775c9a: mov byte ptr [edi + 0x5e], al
        R.edi = (R.pop()) | 0; // 775c9d: pop edi
        R.esi = (R.pop()) | 0; // 775c9e: pop esi
        R.ebx = (R.pop()) | 0; // 775c9f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 775ca0: add esp, 8
        return R.ret(1); // 775ca3: ret 4
      case 0x775ca6:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 775ca6: movsx eax, al
        R.m.w32(((R.ecx + R.eax * 4 + 0xd7) | 0) >>> 0, (R.edx >>> 0)); // 775ca9: mov dword ptr [ecx + eax*4 + 0xd7], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 775cb0: mov al, byte ptr [edi + 0x5e]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3, 8)) & 0xff) << 0)) | 0; // 775cb3: and al, 3
        R.m.w32(((R.edi + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 775cb5: mov dword ptr [edi + 0x24], edx
        R.m.w8(((R.edi + 0x5e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 775cb8: mov byte ptr [edi + 0x5e], al
        pc = 0x775cbb; continue;
      case 0x775cbb:
        R.edi = (R.pop()) | 0; // 775cbb: pop edi
        R.esi = (R.pop()) | 0; // 775cbc: pop esi
        R.ebx = (R.pop()) | 0; // 775cbd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 775cbe: add esp, 8
        return R.ret(1); // 775cc1: ret 4
      default: throw new Error(`f_775ba0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
