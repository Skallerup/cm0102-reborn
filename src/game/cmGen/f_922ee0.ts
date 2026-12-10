// 0x922ee0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_922ee0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x922ee0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x922ee0:
        R.push((R.ecx >>> 0)); // 922ee0: push ecx
        R.push((R.esi >>> 0)); // 922ee1: push esi
        R.push((R.edi >>> 0)); // 922ee2: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 922ee3: mov edi, ecx
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 922ee5: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 922ee8: test eax, eax
        if (R.zf) { pc = 0x923009; continue; } // 922eea: je 0x923009
        pc = 0x922ef0; continue;
      case 0x922ef0:
        R.eax = (R.m.u32(((0xae2354) | 0) >>> 0)) | 0; // 922ef0: mov eax, dword ptr [0xae2354]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 922ef5: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 922ef7: test eax, eax
        if (R.cLE) { pc = 0x923009; continue; } // 922ef9: jle 0x923009
        pc = 0x922eff; continue;
      case 0x922eff:
        R.push((R.ebx >>> 0)); // 922eff: push ebx
        pc = 0x922f00; continue;
      case 0x922f00:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 922f00: mov eax, dword ptr [edi + 4]
        R.push(0x64); // 922f03: push 0x64
        R.ebx = (((R.eax + R.esi * 4) | 0)) | 0; // 922f05: lea ebx, [eax + esi*4]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 922f08: call 0x90cfc0
        R.edx = (((R.m.u8(((R.ebx) | 0) >>> 0)) << 24 >> 24)) | 0; // 922f0d: movsx edx, byte ptr [ebx]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 922f10: movsx ecx, ax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 922f13: add ecx, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 922f15: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 922f18: mov dword ptr [esp + 0xc], ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 922f1c: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.5; // 922f20: fmul qword ptr [0x968968]
        R.ftol(); // 922f26: call 0x945640
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 922f2b: mov byte ptr [ebx], al
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 922f2d: mov eax, dword ptr [edi + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi * 4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922f30: mov cl, byte ptr [eax + esi*4]
        R.eax = (((R.eax + R.esi * 4) | 0)) | 0; // 922f33: lea eax, [eax + esi*4]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 922f36: test cl, cl
        if (!R.cL) { pc = 0x922f3f; continue; } // 922f38: jge 0x922f3f
        pc = 0x922f3a; continue;
      case 0x922f3a:
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 922f3a: mov byte ptr [eax], 0
        pc = 0x922f47; continue; // 922f3d: jmp 0x922f47
      case 0x922f3f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x64, 8); // 922f3f: cmp cl, 0x64
        if (R.cLE) { pc = 0x922f47; continue; } // 922f42: jle 0x922f47
        pc = 0x922f44; continue;
      case 0x922f44:
        R.m.w8(((R.eax) | 0) >>> 0, 0x64); // 922f44: mov byte ptr [eax], 0x64
        pc = 0x922f47; continue;
      case 0x922f47:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 922f47: mov ecx, dword ptr [edi + 4]
        R.push(0x64); // 922f4a: push 0x64
        R.ebx = (((R.ecx + R.esi * 4 + 0x1) | 0)) | 0; // 922f4c: lea ebx, [ecx + esi*4 + 1]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 922f50: call 0x90cfc0
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 922f55: movsx edx, ax
        R.eax = (((R.m.u8(((R.ebx) | 0) >>> 0)) << 24 >> 24)) | 0; // 922f58: movsx eax, byte ptr [ebx]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 922f5b: add edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 922f5d: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 922f60: mov dword ptr [esp + 0xc], edx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 922f64: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.5; // 922f68: fmul qword ptr [0x968968]
        R.ftol(); // 922f6e: call 0x945640
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 922f73: mov byte ptr [ebx], al
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 922f75: mov ecx, dword ptr [edi + 4]
        R.eax = (((R.ecx + R.esi * 4 + 0x1) | 0)) | 0; // 922f78: lea eax, [ecx + esi*4 + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi * 4 + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922f7c: mov cl, byte ptr [ecx + esi*4 + 1]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 922f80: test cl, cl
        if (!R.cL) { pc = 0x922f89; continue; } // 922f82: jge 0x922f89
        pc = 0x922f84; continue;
      case 0x922f84:
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 922f84: mov byte ptr [eax], 0
        pc = 0x922f91; continue; // 922f87: jmp 0x922f91
      case 0x922f89:
        R.sub(((R.ecx >>> 0) & 0xff), 0x64, 8); // 922f89: cmp cl, 0x64
        if (R.cLE) { pc = 0x922f91; continue; } // 922f8c: jle 0x922f91
        pc = 0x922f8e; continue;
      case 0x922f8e:
        R.m.w8(((R.eax) | 0) >>> 0, 0x64); // 922f8e: mov byte ptr [eax], 0x64
        pc = 0x922f91; continue;
      case 0x922f91:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 922f91: mov edx, dword ptr [edi + 4]
        R.push(0x64); // 922f94: push 0x64
        R.ebx = (((R.edx + R.esi * 4 + 0x2) | 0)) | 0; // 922f96: lea ebx, [edx + esi*4 + 2]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 922f9a: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebx) | 0) >>> 0)) << 24 >> 24)) | 0; // 922f9f: movsx ecx, byte ptr [ebx]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 922fa2: movsx eax, ax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 922fa5: add eax, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 922fa7: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 922faa: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 922fae: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.5; // 922fb2: fmul qword ptr [0x968968]
        R.ftol(); // 922fb8: call 0x945640
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 922fbd: mov byte ptr [ebx], al
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 922fbf: mov edx, dword ptr [edi + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.esi * 4 + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922fc2: mov cl, byte ptr [edx + esi*4 + 2]
        R.eax = (((R.edx + R.esi * 4 + 0x2) | 0)) | 0; // 922fc6: lea eax, [edx + esi*4 + 2]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 922fca: test cl, cl
        if (!R.cL) { pc = 0x922fd3; continue; } // 922fcc: jge 0x922fd3
        pc = 0x922fce; continue;
      case 0x922fce:
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 922fce: mov byte ptr [eax], 0
        pc = 0x922fdb; continue; // 922fd1: jmp 0x922fdb
      case 0x922fd3:
        R.sub(((R.ecx >>> 0) & 0xff), 0x64, 8); // 922fd3: cmp cl, 0x64
        if (R.cLE) { pc = 0x922fdb; continue; } // 922fd6: jle 0x922fdb
        pc = 0x922fd8; continue;
      case 0x922fd8:
        R.m.w8(((R.eax) | 0) >>> 0, 0x64); // 922fd8: mov byte ptr [eax], 0x64
        pc = 0x922fdb; continue;
      case 0x922fdb:
        R.push(0xa); // 922fdb: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 922fdd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 922fe2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 922fe5: test eax, eax
        if (!R.zf) { pc = 0x922ffa; continue; } // 922fe7: jne 0x922ffa
        pc = 0x922fe9; continue;
      case 0x922fe9:
        R.push(0x3); // 922fe9: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 922feb: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 922ff0: mov ecx, dword ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 922ff3: add esp, 4
        R.m.w8(((R.ecx + R.esi * 4 + 0x3) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 922ff6: mov byte ptr [ecx + esi*4 + 3], al
        pc = 0x922ffa; continue;
      case 0x922ffa:
        R.eax = (R.m.u32(((0xae2354) | 0) >>> 0)) | 0; // 922ffa: mov eax, dword ptr [0xae2354]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 922fff: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 923000: cmp esi, eax
        if (R.cL) { pc = 0x922f00; continue; } // 923002: jl 0x922f00
        pc = 0x923008; continue;
      case 0x923008:
        R.ebx = (R.pop()) | 0; // 923008: pop ebx
        pc = 0x923009; continue;
      case 0x923009:
        R.edi = (R.pop()) | 0; // 923009: pop edi
        R.esi = (R.pop()) | 0; // 92300a: pop esi
        R.ecx = (R.pop()) | 0; // 92300b: pop ecx
        return R.ret(0); // 92300c: ret 
      default: throw new Error(`f_922ee0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
