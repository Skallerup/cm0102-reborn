// 0x949cb3 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_949cb3(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x949cb3;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x949cb3:
        R.push((R.ebp >>> 0)); // 949cb3: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 949cb4: mov ebp, esp
        R.push((R.ecx >>> 0)); // 949cb6: push ecx
        R.edx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 949cb7: mov edx, dword ptr [ebp + 0x10]
        R.push((R.ebx >>> 0)); // 949cba: push ebx
        R.ebx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 949cbb: mov ebx, dword ptr [ebp + 0xc]
        R.push((R.esi >>> 0)); // 949cbe: push esi
        R.ecx = (R.m.u8(((R.edx) | 0) >>> 0)) | 0; // 949cbf: movzx ecx, byte ptr [edx]
        R.push((R.edi >>> 0)); // 949cc2: push edi
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 949cc3: mov edi, dword ptr [ebp + 8]
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) & 0x0, 32)); // 949cc6: and dword ptr [ebp - 4], 0
        R.eax = ((R.ebx >>> 0)) | 0; // 949cca: mov eax, ebx
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0x10) | 0) >>> 0), 32)) | 0; // 949ccc: sub eax, dword ptr [edi + 0x10]
        R.eax = (R.sar((R.eax >>> 0), 0xc, 32)) | 0; // 949ccf: sar eax, 0xc
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + 0x14) | 0) >>> 0), 32); // 949cd2: cmp ecx, dword ptr [ebp + 0x14]
        R.edi = (((R.edi + R.eax * 8 + 0x18) | 0)) | 0; // 949cd5: lea edi, [edi + eax*8 + 0x18]
        if (R.cBE) { pc = 0x949ced; continue; } // 949cd9: jbe 0x949ced
        pc = 0x949cdb; continue;
      case 0x949cdb:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 949cdb: mov eax, dword ptr [ebp + 0x14]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 949cde: sub ecx, eax
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 949ce0: mov byte ptr [edx], al
        R.m.w32(((R.edi) | 0) >>> 0, R.add(R.m.u32(((R.edi) | 0) >>> 0), (R.ecx >>> 0), 32)); // 949ce2: add dword ptr [edi], ecx
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, 0xf1); // 949ce4: mov dword ptr [edi + 4], 0xf1
        pc = 0x949d4d; continue; // 949ceb: jmp 0x949d4d
      case 0x949ced:
        if (!R.cf) { pc = 0x949d54; continue; } // 949ced: jae 0x949d54
        pc = 0x949cef; continue;
      case 0x949cef:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 949cef: mov eax, dword ptr [ebp + 0x14]
        R.esi = (((R.edx + R.eax) | 0)) | 0; // 949cf2: lea esi, [edx + eax]
        R.eax = (((R.ebx + 0xf8) | 0)) | 0; // 949cf5: lea eax, [ebx + 0xf8]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 949cfb: cmp eax, esi
        if (R.cf) { pc = 0x949d54; continue; } // 949cfd: jb 0x949d54
        pc = 0x949cff; continue;
      case 0x949cff:
        R.eax = (((R.ecx + R.edx) | 0)) | 0; // 949cff: lea eax, [ecx + edx]
        pc = 0x949d02; continue;
      case 0x949d02:
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 949d02: cmp eax, esi
        if (!R.cf) { pc = 0x949d10; continue; } // 949d04: jae 0x949d10
        pc = 0x949d06; continue;
      case 0x949d06:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 949d06: cmp byte ptr [eax], 0
        if (!R.zf) { pc = 0x949d0e; continue; } // 949d09: jne 0x949d0e
        pc = 0x949d0b; continue;
      case 0x949d0b:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 949d0b: inc eax
        pc = 0x949d02; continue; // 949d0c: jmp 0x949d02
      case 0x949d0e:
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 949d0e: cmp eax, esi
        pc = 0x949d10; continue;
      case 0x949d10:
        if (!R.zf) { pc = 0x949d54; continue; } // 949d10: jne 0x949d54
        pc = 0x949d12; continue;
      case 0x949d12:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 949d12: mov al, byte ptr [ebp + 0x14]
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 949d15: mov byte ptr [edx], al
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 949d17: mov eax, dword ptr [ebx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 949d19: cmp edx, eax
        if (!R.cBE) { pc = 0x949d48; continue; } // 949d1b: ja 0x949d48
        pc = 0x949d1d; continue;
      case 0x949d1d:
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 949d1d: cmp esi, eax
        if (R.cBE) { pc = 0x949d48; continue; } // 949d1f: jbe 0x949d48
        pc = 0x949d21; continue;
      case 0x949d21:
        R.eax = (((R.ebx + 0xf8) | 0)) | 0; // 949d21: lea eax, [ebx + 0xf8]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 949d27: cmp esi, eax
        if (!R.cf) { pc = 0x949d3f; continue; } // 949d29: jae 0x949d3f
        pc = 0x949d2b; continue;
      case 0x949d2b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 949d2b: xor eax, eax
        R.m.w32(((R.ebx) | 0) >>> 0, (R.esi >>> 0)); // 949d2d: mov dword ptr [ebx], esi
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 949d2f: cmp byte ptr [esi], al
        if (!R.zf) { pc = 0x949d3a; continue; } // 949d31: jne 0x949d3a
        pc = 0x949d33; continue;
      case 0x949d33:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 949d33: inc eax
        R.sub(R.m.u8(((R.esi + R.eax) | 0) >>> 0), 0x0, 8); // 949d34: cmp byte ptr [esi + eax], 0
        if (R.zf) { pc = 0x949d33; continue; } // 949d38: je 0x949d33
        pc = 0x949d3a; continue;
      case 0x949d3a:
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 949d3a: mov dword ptr [ebx + 4], eax
        pc = 0x949d48; continue; // 949d3d: jmp 0x949d48
      case 0x949d3f:
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebx + 0x4) | 0) >>> 0) & 0x0, 32)); // 949d3f: and dword ptr [ebx + 4], 0
        R.eax = (((R.ebx + 0x8) | 0)) | 0; // 949d43: lea eax, [ebx + 8]
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 949d46: mov dword ptr [ebx], eax
        pc = 0x949d48; continue;
      case 0x949d48:
        R.ecx = (R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + 0x14) | 0) >>> 0), 32)) | 0; // 949d48: sub ecx, dword ptr [ebp + 0x14]
        R.m.w32(((R.edi) | 0) >>> 0, R.add(R.m.u32(((R.edi) | 0) >>> 0), (R.ecx >>> 0), 32)); // 949d4b: add dword ptr [edi], ecx
        pc = 0x949d4d; continue;
      case 0x949d4d:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, 0x1); // 949d4d: mov dword ptr [ebp - 4], 1
        pc = 0x949d54; continue;
      case 0x949d54:
        R.eax = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 949d54: mov eax, dword ptr [ebp - 4]
        R.edi = (R.pop()) | 0; // 949d57: pop edi
        R.esi = (R.pop()) | 0; // 949d58: pop esi
        R.ebx = (R.pop()) | 0; // 949d59: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 949d5a: leave 
        return R.ret(0); // 949d5b: ret 
      default: throw new Error(`f_949cb3: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
