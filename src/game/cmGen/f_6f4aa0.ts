// 0x6f4aa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6c38c0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f4aa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f4aa0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f4aa0:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 6f4aa0: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 6f4aa3: push ebx
        R.push((R.esi >>> 0)); // 6f4aa4: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6f4aa5: mov esi, ecx
        R.push((R.edi >>> 0)); // 6f4aa7: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4aa8: mov al, byte ptr [esi + 0x2b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4aab: test al, al
        if (R.cLE) { pc = 0x6f4ab6; continue; } // 6f4aad: jle 0x6f4ab6
        pc = 0x6f4aaf; continue;
      case 0x6f4aaf:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6f4aaf: dec al
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f4ab1: mov byte ptr [esi + 0x2b], al
        pc = 0x6f4abc; continue; // 6f4ab4: jmp 0x6f4abc
      case 0x6f4ab6:
        if (!R.cL) { pc = 0x6f4abc; continue; } // 6f4ab6: jge 0x6f4abc
        pc = 0x6f4ab8; continue;
      case 0x6f4ab8:
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, 0x0); // 6f4ab8: mov byte ptr [esi + 0x2b], 0
        pc = 0x6f4abc; continue;
      case 0x6f4abc:
        R.fpush(R.f32(((R.esi + 0x1a2) | 0))); // 6f4abc: fld dword ptr [esi + 0x1a2]
        R.st[0] = R.st[0] * 0.8500000238418579; // 6f4ac2: fmul dword ptr [0x96d364]
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f4ac8: mov eax, dword ptr [esi + 0x69]
        R.edx = (0x19) | 0; // 6f4acb: mov edx, 0x19
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 6f4ad0: fst dword ptr [esi + 0x1a2]
        R.ecx = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4ad6: movsx ecx, byte ptr [eax + 0x5d]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f4ada: sub edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 6f4adc: shl edx, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6f4ade: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f4ae2: fild dword ptr [esp + 0x10]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6f4ae6: fstp dword ptr [esp + 0x10]
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6f4aea: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f4aee: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f4af0: test ah, 0x41
        if (R.zf) { pc = 0x6f4afb; continue; } // 6f4af3: je 0x6f4afb
        pc = 0x6f4af5; continue;
      case 0x6f4af5:
        R.fpop(); // 6f4af5: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6f4af7: fld dword ptr [esp + 0x10]
        pc = 0x6f4afb; continue;
      case 0x6f4afb:
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 6f4afb: fst dword ptr [esi + 0x1a2]
        R.fcom(R.st[0], 100.0); R.fpop(); // 6f4b01: fcomp qword ptr [0x9688a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f4b07: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f4b09: test ah, 0x41
        if (!R.zf) { pc = 0x6f4b18; continue; } // 6f4b0c: jne 0x6f4b18
        pc = 0x6f4b0e; continue;
      case 0x6f4b0e:
        R.m.w32(((R.esi + 0x1a2) | 0) >>> 0, 0x42c80000); // 6f4b0e: mov dword ptr [esi + 0x1a2], 0x42c80000
        pc = 0x6f4b18; continue;
      case 0x6f4b18:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f4b18: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f4b1a: xor ecx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4b1c: mov al, byte ptr [esi + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4b1f: mov cl, byte ptr [esi + 0xc]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f4b22: add eax, ecx
        R.sub((R.eax >>> 0), 0x2, 32); // 6f4b24: cmp eax, 2
        if (!R.cL) { pc = 0x6f4b78; continue; } // 6f4b27: jge 0x6f4b78
        pc = 0x6f4b29; continue;
      case 0x6f4b29:
        R.sub(R.m.u8(((R.esi + 0x6) | 0) >>> 0), 0x7, 8); // 6f4b29: cmp byte ptr [esi + 6], 7
        if (!R.cf) { pc = 0x6f4b78; continue; } // 6f4b2d: jae 0x6f4b78
        pc = 0x6f4b2f; continue;
      case 0x6f4b2f:
        R.sub(R.m.u8(((R.esi + 0x3) | 0) >>> 0), 0x4, 8); // 6f4b2f: cmp byte ptr [esi + 3], 4
        if (!R.cf) { pc = 0x6f4b78; continue; } // 6f4b33: jae 0x6f4b78
        pc = 0x6f4b35; continue;
      case 0x6f4b35:
        R.sub(R.m.u8(((R.esi + 0x11) | 0) >>> 0), 0x6, 8); // 6f4b35: cmp byte ptr [esi + 0x11], 6
        if (!R.cf) { pc = 0x6f4b78; continue; } // 6f4b39: jae 0x6f4b78
        pc = 0x6f4b3b; continue;
      case 0x6f4b3b:
        R.edi = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f4b3b: movsx edi, word ptr [esi + 0x35]
        R.push(0x5dc); // 6f4b3f: push 0x5dc
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f4b44: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x203a, 32)) | 0; // 6f4b49: add eax, 0x203a
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f4b4e: add esp, 4
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6f4b51: cmp edi, eax
        if (R.cLE) { pc = 0x6f4b78; continue; } // 6f4b53: jle 0x6f4b78
        pc = 0x6f4b55; continue;
      case 0x6f4b55:
        R.edi = (R.add((R.edi >>> 0), 0xffffdfc6, 32)) | 0; // 6f4b55: add edi, 0xffffdfc6
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 6f4b5b: mov dword ptr [esp + 0x10], edi
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f4b5f: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.96; // 6f4b63: fmul qword ptr [0x96d5c0]
        R.st[0] = R.st[0] + 8250.0; // 6f4b69: fadd qword ptr [0x96d760]
        R.ftol(); // 6f4b6f: call 0x945640
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f4b74: mov word ptr [esi + 0x35], ax
        pc = 0x6f4b78; continue;
      case 0x6f4b78:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4b78: mov al, byte ptr [esi + 1]
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 6f4b7b: cmp al, 0x32
        if (R.cBE) { pc = 0x6f4bfd; continue; } // 6f4b7d: jbe 0x6f4bfd
        pc = 0x6f4b7f; continue;
      case 0x6f4b7f:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f4b7f: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6f4b81: and eax, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4b86: mov cl, byte ptr [esi + 3]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6f4b89: mov dword ptr [esp + 0x10], eax
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6f4b8d: lea edx, [ecx + ecx*4]
        R.ecx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f4b90: movsx ecx, word ptr [esi + 0x35]
        R.eax = (((R.eax + R.edx * 4 + 0x113) | 0)) | 0; // 6f4b94: lea eax, [eax + edx*4 + 0x113]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f4b9b: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6f4b9e: shl eax, 2
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6f4ba1: cmp eax, ecx
        if (R.cLE) { pc = 0x6f4ba7; continue; } // 6f4ba3: jle 0x6f4ba7
        pc = 0x6f4ba5; continue;
      case 0x6f4ba5:
        R.ecx = ((R.eax >>> 0)) | 0; // 6f4ba5: mov ecx, eax
        pc = 0x6f4ba7; continue;
      case 0x6f4ba7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4ba7: mov al, byte ptr [esi + 2]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6f4baa: mov word ptr [esi + 0x35], cx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4bae: test al, al
        if (R.zf) { pc = 0x6f4bfd; continue; } // 6f4bb0: je 0x6f4bfd
        pc = 0x6f4bb2; continue;
      case 0x6f4bb2:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f4bb2: fild dword ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6f4bb6: and eax, 0xff
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6f4bbb: mov dword ptr [esp + 0x10], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 6f4bbf: fidiv dword ptr [esp + 0x10]
        R.fcom(R.st[0], 0.75); // 6f4bc3: fcom qword ptr [0x969040]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f4bc9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f4bcb: test ah, 0x41
        if (!R.zf) { pc = 0x6f4bfb; continue; } // 6f4bce: jne 0x6f4bfb
        pc = 0x6f4bd0; continue;
      case 0x6f4bd0:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f4bd0: movsx eax, cx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6f4bd3: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f4bd7: fild dword ptr [esp + 0x10]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6f4bdb: fxch st(1)
        R.st[0] = R.st[0] * 1000.0; // 6f4bdd: fmul dword ptr [0x96d2dc]
        R.st[0] = R.st[0] + 5850.0; // 6f4be3: fadd dword ptr [0x96d75c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6f4be9: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f4beb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f4bed: test ah, 0x41
        if (!R.zf) { pc = 0x6f4bfd; continue; } // 6f4bf0: jne 0x6f4bfd
        pc = 0x6f4bf2; continue;
      case 0x6f4bf2:
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 6f4bf2: add ecx, 5
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6f4bf5: mov word ptr [esi + 0x35], cx
        pc = 0x6f4bfd; continue; // 6f4bf9: jmp 0x6f4bfd
      case 0x6f4bfb:
        R.fpop(); // 6f4bfb: fstp st(0)
        pc = 0x6f4bfd; continue;
      case 0x6f4bfd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4bfd: mov dl, byte ptr [esi + 0x10]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f4c00: test dl, dl
        if (R.zf) { pc = 0x6f4c2b; continue; } // 6f4c02: je 0x6f4c2b
        pc = 0x6f4c04; continue;
      case 0x6f4c04:
        R.ecx = ((R.edx >>> 0)) | 0; // 6f4c04: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 6f4c06: and ecx, 0xff
        R.eax = ((R.ecx >>> 0)) | 0; // 6f4c0c: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 6f4c0e: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f4c11: add eax, ecx
        R.ecx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f4c13: movsx ecx, word ptr [esi + 0x35]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f4c17: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4 + 0x1770) | 0)) | 0; // 6f4c1a: lea eax, [eax + eax*4 + 0x1770]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6f4c21: cmp eax, ecx
        if (!R.cLE) { pc = 0x6f4c27; continue; } // 6f4c23: jg 0x6f4c27
        pc = 0x6f4c25; continue;
      case 0x6f4c25:
        R.eax = ((R.ecx >>> 0)) | 0; // 6f4c25: mov eax, ecx
        pc = 0x6f4c27; continue;
      case 0x6f4c27:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f4c27: mov word ptr [esi + 0x35], ax
        pc = 0x6f4c2b; continue;
      case 0x6f4c2b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4c2b: mov al, byte ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4c2e: test al, al
        if (R.zf) { pc = 0x6f4c62; continue; } // 6f4c30: je 0x6f4c62
        pc = 0x6f4c32; continue;
      case 0x6f4c32:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6f4c32: and eax, 0xff
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 6f4c37: and edx, 0xff
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f4c3d: add eax, edx
        R.sub((R.eax >>> 0), 0x1, 32); // 6f4c3f: cmp eax, 1
        if (R.cLE) { pc = 0x6f4c62; continue; } // 6f4c42: jle 0x6f4c62
        pc = 0x6f4c44; continue;
      case 0x6f4c44:
        R.ecx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f4c44: movsx ecx, word ptr [esi + 0x35]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6f4c48: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f4c4b: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f4c4e: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4 + 0x1964) | 0)) | 0; // 6f4c51: lea eax, [eax + eax*4 + 0x1964]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6f4c58: cmp eax, ecx
        if (!R.cLE) { pc = 0x6f4c5e; continue; } // 6f4c5a: jg 0x6f4c5e
        pc = 0x6f4c5c; continue;
      case 0x6f4c5c:
        R.eax = ((R.ecx >>> 0)) | 0; // 6f4c5c: mov eax, ecx
        pc = 0x6f4c5e; continue;
      case 0x6f4c5e:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f4c5e: mov word ptr [esi + 0x35], ax
        pc = 0x6f4c62; continue;
      case 0x6f4c62:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f4c62: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f4c68: test ecx, ecx
        if (R.zf) { pc = 0x6f4c74; continue; } // 6f4c6a: je 0x6f4c74
        pc = 0x6f4c6c; continue;
      case 0x6f4c6c:
        R.push((R.esi >>> 0)); // 6f4c6c: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f4c6d: call 0x6c38c0
        pc = 0x6f4c76; continue; // 6f4c72: jmp 0x6f4c76
      case 0x6f4c74:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f4c74: xor eax, eax
        pc = 0x6f4c76; continue;
      case 0x6f4c76:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6f4c76: test al, 1
        if (R.zf) { pc = 0x6f4e3b; continue; } // 6f4c78: je 0x6f4e3b
        pc = 0x6f4c7e; continue;
      case 0x6f4c7e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f4c7e: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4c80: mov al, byte ptr [esi + 0xf]
        R.ecx = ((R.eax >>> 0)) | 0; // 6f4c83: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f4c85: imul ecx, eax
        R.push((R.ecx >>> 0)); // 6f4c88: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f4c89: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f4c8e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f4c91: test eax, eax
        if (!R.zf) { pc = 0x6f4ca4; continue; } // 6f4c93: jne 0x6f4ca4
        pc = 0x6f4c95; continue;
      case 0x6f4c95:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f4c95: mov ax, word ptr [esi + 0x35]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1cb6, 16); // 6f4c99: cmp ax, 0x1cb6
        if (!R.cL) { pc = 0x6f4ca4; continue; } // 6f4c9d: jge 0x6f4ca4
        pc = 0x6f4c9f; continue;
      case 0x6f4c9f:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6f4c9f: inc eax
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f4ca0: mov word ptr [esi + 0x35], ax
        pc = 0x6f4ca4; continue;
      case 0x6f4ca4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4ca4: mov al, byte ptr [esi + 0x1f]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6f4ca7: cmp al, 0xff
        if (R.zf) { pc = 0x6f4cc7; continue; } // 6f4ca9: je 0x6f4cc7
        pc = 0x6f4cab; continue;
      case 0x6f4cab:
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 6f4cab: cmp al, 0x1e
        if (R.cLE) { pc = 0x6f4cc7; continue; } // 6f4cad: jle 0x6f4cc7
        pc = 0x6f4caf; continue;
      case 0x6f4caf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4caf: mov al, byte ptr [esi + 0xf]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4cb2: test al, al
        if (!R.zf) { pc = 0x6f55ad; continue; } // 6f4cb4: jne 0x6f55ad
        pc = 0x6f4cba; continue;
      case 0x6f4cba:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f4cba: mov ax, word ptr [esi + 0x35]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1b58, 16); // 6f4cbe: cmp ax, 0x1b58
        pc = 0x6f53e5; continue; // 6f4cc2: jmp 0x6f53e5
      case 0x6f4cc7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4cc7: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f4cca: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4cd0: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f4cd2: sete dl
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f4cd5: movsx eax, dl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6f4cd8: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6f4cdb: lea eax, [eax + eax*8]
        R.edx = (((R.ecx + R.eax * 2 + 0xf5bf) | 0)) | 0; // 6f4cde: lea edx, [ecx + eax*2 + 0xf5bf]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f4ce5: xor eax, eax
        R.ecx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f4ce7: movsx ecx, word ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4ceb: mov al, byte ptr [edx]
        R.eax = (R.add((R.eax >>> 0), 0xe, 32)) | 0; // 6f4ced: add eax, 0xe
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(500); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6f4cf0: imul eax, eax, 0x1f4
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6f4cf6: cmp eax, ecx
        if (R.cL) { pc = 0x6f4cfc; continue; } // 6f4cf8: jl 0x6f4cfc
        pc = 0x6f4cfa; continue;
      case 0x6f4cfa:
        R.eax = ((R.ecx >>> 0)) | 0; // 6f4cfa: mov eax, ecx
        pc = 0x6f4cfc; continue;
      case 0x6f4cfc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4cfc: mov cl, byte ptr [esi + 0xf]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f4cff: mov word ptr [esi + 0x35], ax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f4d03: test cl, cl
        if (!R.zf) { pc = 0x6f4d5f; continue; } // 6f4d05: jne 0x6f4d5f
        pc = 0x6f4d07; continue;
      case 0x6f4d07:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f4d07: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4d09: mov cl, byte ptr [edx]
        R.ecx = (R.add((R.ecx >>> 0), 0x14, 32)) | 0; // 6f4d0b: add ecx, 0x14
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f4d0e: movsx eax, ax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6f4d11: lea ecx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6f4d14: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6f4d17: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 6f4d1a: shl ecx, 2
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6f4d1d: cmp ecx, eax
        if (R.cLE) { pc = 0x6f4d23; continue; } // 6f4d1f: jle 0x6f4d23
        pc = 0x6f4d21; continue;
      case 0x6f4d21:
        R.eax = ((R.ecx >>> 0)) | 0; // 6f4d21: mov eax, ecx
        pc = 0x6f4d23; continue;
      case 0x6f4d23:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f4d23: mov word ptr [esi + 0x35], ax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4d27: mov dl, byte ptr [edx]
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 6f4d29: cmp dl, 2
        if (!R.cf) { pc = 0x6f4d47; continue; } // 6f4d2c: jae 0x6f4d47
        pc = 0x6f4d2e; continue;
      case 0x6f4d2e:
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 6f4d2e: and edx, 0xff
        R.edx = (R.add((R.edx >>> 0), 0x1c, 32)) | 0; // 6f4d34: add edx, 0x1c
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(250); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f4d37: imul edx, edx, 0xfa
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f4d3d: movsx ecx, ax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6f4d40: cmp ecx, edx
        pc = 0x6f53e5; continue; // 6f4d42: jmp 0x6f53e5
      case 0x6f4d47:
        R.edx = (0x2) | 0; // 6f4d47: mov edx, 2
        R.edx = (R.add((R.edx >>> 0), 0x1c, 32)) | 0; // 6f4d4c: add edx, 0x1c
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(250); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f4d4f: imul edx, edx, 0xfa
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f4d55: movsx ecx, ax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6f4d58: cmp ecx, edx
        pc = 0x6f53e5; continue; // 6f4d5a: jmp 0x6f53e5
      case 0x6f4d5f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 6f4d5f: cmp ax, 0x109a
        if (R.cLE) { pc = 0x6f55ad; continue; } // 6f4d63: jle 0x6f55ad
        pc = 0x6f4d69; continue;
      case 0x6f4d69:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f4d69: cmp cl, 1
        if (R.cBE) { pc = 0x6f4dcc; continue; } // 6f4d6c: jbe 0x6f4dcc
        pc = 0x6f4d6e; continue;
      case 0x6f4d6e:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 6f4d6e: and ecx, 0xff
        R.push((R.ecx >>> 0)); // 6f4d74: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f4d75: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f4d7a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f4d7d: test eax, eax
        if (R.zf) { pc = 0x6f4dcc; continue; } // 6f4d7f: je 0x6f4dcc
        pc = 0x6f4d81; continue;
      case 0x6f4d81:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4d81: mov cl, byte ptr [esi + 0xf]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f4d84: cmp cl, 2
        if (R.cBE) { pc = 0x6f4d98; continue; } // 6f4d87: jbe 0x6f4d98
        pc = 0x6f4d89; continue;
      case 0x6f4d89:
        R.eax = (0x1e46) | 0; // 6f4d89: mov eax, 0x1e46
        R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 6f4d8e: cmp word ptr [esi + 0x35], ax
        if (!R.cLE) { pc = 0x6f55a9; continue; } // 6f4d92: jg 0x6f55a9
        pc = 0x6f4d98; continue;
      case 0x6f4d98:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f4d98: mov ax, word ptr [esi + 0x35]
        R.sub(((R.eax >>> 0) & 0xffff), 0x222e, 16); // 6f4d9c: cmp ax, 0x222e
        if (R.cLE) { pc = 0x6f4db0; continue; } // 6f4da0: jle 0x6f4db0
        pc = 0x6f4da2; continue;
      case 0x6f4da2:
        R.eax = (R.add((R.eax >>> 0), 0xffffffe7, 32)) | 0; // 6f4da2: add eax, -0x19
        R.edi = (R.pop()) | 0; // 6f4da5: pop edi
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f4da6: mov word ptr [esi + 0x35], ax
        R.esi = (R.pop()) | 0; // 6f4daa: pop esi
        R.ebx = (R.pop()) | 0; // 6f4dab: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f4dac: add esp, 0x10
        return R.ret(0); // 6f4daf: ret 
      case 0x6f4db0:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1c52, 16); // 6f4db0: cmp ax, 0x1c52
        if (R.cLE) { pc = 0x6f51ed; continue; } // 6f4db4: jle 0x6f51ed
        pc = 0x6f4dba; continue;
      case 0x6f4dba:
        R.edx = ((R.edx & 0xffff0000) | (((R.logic(((R.edx >>> 0) & 0xffff) ^ ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6f4dba: xor dx, dx
        R.edi = (R.pop()) | 0; // 6f4dbd: pop edi
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6f4dbe: mov dl, cl
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f4dc0: sub eax, edx
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f4dc2: mov word ptr [esi + 0x35], ax
        R.esi = (R.pop()) | 0; // 6f4dc6: pop esi
        R.ebx = (R.pop()) | 0; // 6f4dc7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f4dc8: add esp, 0x10
        return R.ret(0); // 6f4dcb: ret 
      case 0x6f4dcc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4dcc: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f4dcf: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4dd5: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f4dd7: sete al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f4dda: movsx eax, al
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6f4ddd: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6f4de0: lea edx, [eax + eax*8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f4de3: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 2 + 0xf5bf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4de5: mov al, byte ptr [ecx + edx*2 + 0xf5bf]
        R.eax = (R.add((R.eax >>> 0), 0x19, 32)) | 0; // 6f4dec: add eax, 0x19
        R.edx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f4def: movsx edx, word ptr [esi + 0x35]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(250); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6f4df3: imul eax, eax, 0xfa
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6f4df9: cmp edx, eax
        if (R.cLE) { pc = 0x6f55ad; continue; } // 6f4dfb: jle 0x6f55ad
        pc = 0x6f4e01; continue;
      case 0x6f4e01:
        R.ecx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f4e01: movsx ecx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6f4e08: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f4e0d: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6f4e0f: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6f4e11: mov eax, edx
        R.ecx = (0x5a) | 0; // 6f4e13: mov ecx, 0x5a
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6f4e18: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f4e1b: add edx, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6f4e1d: sub ecx, edx
        R.push((R.ecx >>> 0)); // 6f4e1f: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f4e20: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f4e25: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f4e28: test eax, eax
        if (!R.zf) { pc = 0x6f55ad; continue; } // 6f4e2a: jne 0x6f55ad
        pc = 0x6f4e30; continue;
      case 0x6f4e30:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x35) | 0) >>> 0), -1, 16)); // 6f4e30: dec word ptr [esi + 0x35]
        R.edi = (R.pop()) | 0; // 6f4e34: pop edi
        R.esi = (R.pop()) | 0; // 6f4e35: pop esi
        R.ebx = (R.pop()) | 0; // 6f4e36: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f4e37: add esp, 0x10
        return R.ret(0); // 6f4e3a: ret 
      case 0x6f4e3b:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f4e3b: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f4e41: test ecx, ecx
        if (R.zf) { pc = 0x6f4e4d; continue; } // 6f4e43: je 0x6f4e4d
        pc = 0x6f4e45; continue;
      case 0x6f4e45:
        R.push((R.esi >>> 0)); // 6f4e45: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f4e46: call 0x6c38c0
        pc = 0x6f4e4f; continue; // 6f4e4b: jmp 0x6f4e4f
      case 0x6f4e4d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f4e4d: xor eax, eax
        pc = 0x6f4e4f; continue;
      case 0x6f4e4f:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6f4e4f: test al, 2
        if (R.zf) { pc = 0x6f4ec8; continue; } // 6f4e51: je 0x6f4ec8
        pc = 0x6f4e53; continue;
      case 0x6f4e53:
        R.push(0x4b); // 6f4e53: push 0x4b
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f4e55: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f4e5a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f4e5d: test eax, eax
        if (!R.zf) { pc = 0x6f4e65; continue; } // 6f4e5f: jne 0x6f4e65
        pc = 0x6f4e61; continue;
      case 0x6f4e61:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x35) | 0) >>> 0), -1, 16)); // 6f4e61: dec word ptr [esi + 0x35]
        pc = 0x6f4e65; continue;
      case 0x6f4e65:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4e65: mov al, byte ptr [esi + 6]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4e68: test al, al
        if (!R.zf) { pc = 0x6f4e92; continue; } // 6f4e6a: jne 0x6f4e92
        pc = 0x6f4e6c; continue;
      case 0x6f4e6c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4e6c: mov al, byte ptr [esi + 9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4e6f: test al, al
        if (!R.zf) { pc = 0x6f4e92; continue; } // 6f4e71: jne 0x6f4e92
        pc = 0x6f4e73; continue;
      case 0x6f4e73:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4e73: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4e76: test al, al
        if (!R.zf) { pc = 0x6f4e92; continue; } // 6f4e78: jne 0x6f4e92
        pc = 0x6f4e7a; continue;
      case 0x6f4e7a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4e7a: mov al, byte ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4e7d: test al, al
        if (!R.zf) { pc = 0x6f4e92; continue; } // 6f4e7f: jne 0x6f4e92
        pc = 0x6f4e81; continue;
      case 0x6f4e81:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f4e81: mov ax, word ptr [esi + 0x35]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1d4c, 16); // 6f4e85: cmp ax, 0x1d4c
        if (R.cLE) { pc = 0x6f4e92; continue; } // 6f4e89: jle 0x6f4e92
        pc = 0x6f4e8b; continue;
      case 0x6f4e8b:
        R.eax = (R.add((R.eax >>> 0), 0xfffffff6, 32)) | 0; // 6f4e8b: add eax, -0xa
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f4e8e: mov word ptr [esi + 0x35], ax
        pc = 0x6f4e92; continue;
      case 0x6f4e92:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4e92: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4e95: test al, al
        if (R.zf) { pc = 0x6f4ea7; continue; } // 6f4e97: je 0x6f4ea7
        pc = 0x6f4e99; continue;
      case 0x6f4e99:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f4e99: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4e9f: mov al, byte ptr [edx + 0xf5bd]
        pc = 0x6f4eb3; continue; // 6f4ea5: jmp 0x6f4eb3
      case 0x6f4ea7:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f4ea7: mov eax, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4ead: mov al, byte ptr [eax + 0xf5f3]
        pc = 0x6f4eb3; continue;
      case 0x6f4eb3:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4eb3: test al, al
        if (!R.zf) { pc = 0x6f55ad; continue; } // 6f4eb5: jne 0x6f55ad
        pc = 0x6f4ebb; continue;
      case 0x6f4ebb:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f4ebb: mov ax, word ptr [esi + 0x35]
        pc = 0x6f4ebf; continue;
      case 0x6f4ebf:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 6f4ebf: cmp ax, 0x1676
        pc = 0x6f53e5; continue; // 6f4ec3: jmp 0x6f53e5
      case 0x6f4ec8:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f4ec8: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f4ece: test ecx, ecx
        if (R.zf) { pc = 0x6f4eda; continue; } // 6f4ed0: je 0x6f4eda
        pc = 0x6f4ed2; continue;
      case 0x6f4ed2:
        R.push((R.esi >>> 0)); // 6f4ed2: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f4ed3: call 0x6c38c0
        pc = 0x6f4edc; continue; // 6f4ed8: jmp 0x6f4edc
      case 0x6f4eda:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f4eda: xor eax, eax
        pc = 0x6f4edc; continue;
      case 0x6f4edc:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6f4edc: test al, 4
        if (R.zf) { pc = 0x6f5316; continue; } // 6f4ede: je 0x6f5316
        pc = 0x6f4ee4; continue;
      case 0x6f4ee4:
        R.push(0x4b); // 6f4ee4: push 0x4b
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f4ee6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f4eeb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f4eee: test eax, eax
        if (!R.zf) { pc = 0x6f4ef6; continue; } // 6f4ef0: jne 0x6f4ef6
        pc = 0x6f4ef2; continue;
      case 0x6f4ef2:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x35) | 0) >>> 0), -1, 16)); // 6f4ef2: dec word ptr [esi + 0x35]
        pc = 0x6f4ef6; continue;
      case 0x6f4ef6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4ef6: mov cl, byte ptr [esi + 4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f4ef9: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4efb: mov dl, byte ptr [esi + 7]
        R.eax = ((R.ecx >>> 0)) | 0; // 6f4efe: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6f4f00: and eax, 0xff
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6f4f05: mov dword ptr [esp + 0x18], eax
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f4f09: add eax, edx
        R.sub((R.eax >>> 0), 0x9, 32); // 6f4f0b: cmp eax, 9
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6f4f0e: mov dword ptr [esp + 0xc], eax
        if (R.cLE) { pc = 0x6f50b7; continue; } // 6f4f12: jle 0x6f50b7
        pc = 0x6f4f18; continue;
      case 0x6f4f18:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f4f18: xor eax, eax
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f4f1a: xor edx, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4f1c: mov al, byte ptr [esi + 5]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4f1f: mov dl, byte ptr [esi + 8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f4f22: add edx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6f4f24: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6f4f28: mov dword ptr [esp + 0x10], edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f4f2c: xor eax, eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f4f2e: fild dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4f32: mov al, byte ptr [esi + 9]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f4f35: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4f37: mov dl, byte ptr [esi + 6]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0xc) | 0) >>> 0); // 6f4f3a: fidiv dword ptr [esp + 0xc]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f4f3e: add eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f4f40: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6f4f42: mov dword ptr [esp + 0x10], eax
        R.m.wf32(((R.esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 6f4f46: fstp dword ptr [esp + 0xc]
        if (R.zf) { pc = 0x6f4f5e; continue; } // 6f4f4a: je 0x6f4f5e
        pc = 0x6f4f4c; continue;
      case 0x6f4f4c:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f4f4c: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.025; // 6f4f50: fmul qword ptr [0x967878]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0xc) | 0)); // 6f4f56: fadd dword ptr [esp + 0xc]
        R.m.wf32(((R.esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 6f4f5a: fstp dword ptr [esp + 0xc]
        pc = 0x6f4f5e; continue;
      case 0x6f4f5e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 6f4f5e: cmp cl, 4
        if (R.cBE) { pc = 0x6f4fba; continue; } // 6f4f61: jbe 0x6f4fba
        pc = 0x6f4f63; continue;
      case 0x6f4f63:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6f4f63: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 6f4f67: fidiv dword ptr [esp + 0x18]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 6f4f6b: fst dword ptr [esp + 0x10]
        R.fcom(R.st[0], 0.65); R.fpop(); // 6f4f6f: fcomp qword ptr [0x96a5d0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f4f75: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6f4f77: test ah, 1
        if (R.zf) { pc = 0x6f4fba; continue; } // 6f4f7a: je 0x6f4fba
        pc = 0x6f4f7c; continue;
      case 0x6f4f7c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f4f7c: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f4f82: test ecx, ecx
        if (R.zf) { pc = 0x6f4f8e; continue; } // 6f4f84: je 0x6f4f8e
        pc = 0x6f4f86; continue;
      case 0x6f4f86:
        R.push((R.esi >>> 0)); // 6f4f86: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f4f87: call 0x6c38c0
        pc = 0x6f4f90; continue; // 6f4f8c: jmp 0x6f4f90
      case 0x6f4f8e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f4f8e: xor eax, eax
        pc = 0x6f4f90; continue;
      case 0x6f4f90:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6f4f90: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 0.65; // 6f4f94: fsub qword ptr [0x96a5d0]
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6f4f9a: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6f4f9f: test ax, ax
        if (R.zf) { pc = 0x6f4fac; continue; } // 6f4fa2: je 0x6f4fac
        pc = 0x6f4fa4; continue;
      case 0x6f4fa4:
        R.st[0] = R.st[0] * 0.2; // 6f4fa4: fmul qword ptr [0x968918]
        pc = 0x6f4fb2; continue; // 6f4faa: jmp 0x6f4fb2
      case 0x6f4fac:
        R.st[0] = R.st[0] * 0.25; // 6f4fac: fmul qword ptr [0x9689e0]
        pc = 0x6f4fb2; continue;
      case 0x6f4fb2:
        R.st[0] = R.f32(((R.esp + 0xc) | 0)) - R.st[0]; // 6f4fb2: fsubr dword ptr [esp + 0xc]
        R.m.wf32(((R.esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 6f4fb6: fstp dword ptr [esp + 0xc]
        pc = 0x6f4fba; continue;
      case 0x6f4fba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4fba: mov al, byte ptr [esi + 7]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f4fbd: cmp al, 4
        if (R.cBE) { pc = 0x6f502a; continue; } // 6f4fbf: jbe 0x6f502a
        pc = 0x6f4fc1; continue;
      case 0x6f4fc1:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f4fc1: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6f4fc3: and eax, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4fc8: mov cl, byte ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6f4fcb: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6f4fcf: fild dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6f4fd3: mov dword ptr [esp + 0x18], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 6f4fd7: fidiv dword ptr [esp + 0x18]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 6f4fdb: fst dword ptr [esp + 0x10]
        R.fcom(R.st[0], 0.65); R.fpop(); // 6f4fdf: fcomp qword ptr [0x96a5d0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f4fe5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6f4fe7: test ah, 1
        if (R.zf) { pc = 0x6f502a; continue; } // 6f4fea: je 0x6f502a
        pc = 0x6f4fec; continue;
      case 0x6f4fec:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f4fec: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f4ff2: test ecx, ecx
        if (R.zf) { pc = 0x6f4ffe; continue; } // 6f4ff4: je 0x6f4ffe
        pc = 0x6f4ff6; continue;
      case 0x6f4ff6:
        R.push((R.esi >>> 0)); // 6f4ff6: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f4ff7: call 0x6c38c0
        pc = 0x6f5000; continue; // 6f4ffc: jmp 0x6f5000
      case 0x6f4ffe:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f4ffe: xor eax, eax
        pc = 0x6f5000; continue;
      case 0x6f5000:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6f5000: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 0.65; // 6f5004: fsub qword ptr [0x96a5d0]
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6f500a: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6f500f: test ax, ax
        if (R.zf) { pc = 0x6f501c; continue; } // 6f5012: je 0x6f501c
        pc = 0x6f5014; continue;
      case 0x6f5014:
        R.st[0] = R.st[0] * 0.1; // 6f5014: fmul qword ptr [0x967880]
        pc = 0x6f5022; continue; // 6f501a: jmp 0x6f5022
      case 0x6f501c:
        R.st[0] = R.st[0] * 0.25; // 6f501c: fmul qword ptr [0x9689e0]
        pc = 0x6f5022; continue;
      case 0x6f5022:
        R.st[0] = R.f32(((R.esp + 0xc) | 0)) - R.st[0]; // 6f5022: fsubr dword ptr [esp + 0xc]
        R.m.wf32(((R.esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 6f5026: fstp dword ptr [esp + 0xc]
        pc = 0x6f502a; continue;
      case 0x6f502a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f502a: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f502d: test al, al
        if (R.zf) { pc = 0x6f503f; continue; } // 6f502f: je 0x6f503f
        pc = 0x6f5031; continue;
      case 0x6f5031:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5031: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5037: mov al, byte ptr [edx + 0xf5bd]
        pc = 0x6f504b; continue; // 6f503d: jmp 0x6f504b
      case 0x6f503f:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f503f: mov eax, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5045: mov al, byte ptr [eax + 0xf5f3]
        pc = 0x6f504b; continue;
      case 0x6f504b:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f504b: movsx dx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f504f: mov al, byte ptr [esi + 0xc]
        R.ecx = (0x1d) | 0; // 6f5052: mov ecx, 0x1d
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6f5057: sub ecx, edx
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt(250); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f5059: imul ecx, ecx, 0xfa
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f505f: test al, al
        if (R.zf) { pc = 0x6f506f; continue; } // 6f5061: je 0x6f506f
        pc = 0x6f5063; continue;
      case 0x6f5063:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 6f5063: movzx ax, al
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(500); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6f5067: imul eax, eax, 0x1f4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f506d: add ecx, eax
        pc = 0x6f506f; continue;
      case 0x6f506f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f506f: mov al, byte ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5072: test al, al
        if (R.zf) { pc = 0x6f5083; continue; } // 6f5074: je 0x6f5083
        pc = 0x6f5076; continue;
      case 0x6f5076:
        R.edx = ((R.edx & 0xffff0000) | (((R.logic(((R.edx >>> 0) & 0xffff) ^ ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6f5076: xor dx, dx
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6f5079: mov dl, al
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(250); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f507b: imul edx, edx, 0xfa
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6f5081: add ecx, edx
        pc = 0x6f5083; continue;
      case 0x6f5083:
        R.fpush(R.f32(((R.esp + 0xc) | 0))); // 6f5083: fld dword ptr [esp + 0xc]
        R.fcom(R.st[0], 0.625); R.fpop(); // 6f5087: fcomp qword ptr [0x968fe0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f508d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6f508f: test ah, 1
        if (R.zf) { pc = 0x6f509c; continue; } // 6f5092: je 0x6f509c
        pc = 0x6f5094; continue;
      case 0x6f5094:
        R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 6f5094: cmp word ptr [esi + 0x35], cx
        if (R.cLE) { pc = 0x6f50b7; continue; } // 6f5098: jle 0x6f50b7
        pc = 0x6f509a; continue;
      case 0x6f509a:
        pc = 0x6f50b3; continue; // 6f509a: jmp 0x6f50b3
      case 0x6f509c:
        R.fpush(R.f32(((R.esp + 0xc) | 0))); // 6f509c: fld dword ptr [esp + 0xc]
        R.fcom(R.st[0], 0.825); R.fpop(); // 6f50a0: fcomp qword ptr [0x96afb8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f50a6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f50a8: test ah, 0x41
        if (!R.zf) { pc = 0x6f50b7; continue; } // 6f50ab: jne 0x6f50b7
        pc = 0x6f50ad; continue;
      case 0x6f50ad:
        R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 6f50ad: cmp word ptr [esi + 0x35], cx
        if (!R.cL) { pc = 0x6f50b7; continue; } // 6f50b1: jge 0x6f50b7
        pc = 0x6f50b3; continue;
      case 0x6f50b3:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6f50b3: mov word ptr [esi + 0x35], cx
        pc = 0x6f50b7; continue;
      case 0x6f50b7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f50b7: mov bl, byte ptr [esi + 6]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6f50ba: test bl, bl
        if (!R.zf) { pc = 0x6f50e4; continue; } // 6f50bc: jne 0x6f50e4
        pc = 0x6f50be; continue;
      case 0x6f50be:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f50be: mov al, byte ptr [esi + 9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f50c1: test al, al
        if (!R.zf) { pc = 0x6f50e4; continue; } // 6f50c3: jne 0x6f50e4
        pc = 0x6f50c5; continue;
      case 0x6f50c5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f50c5: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f50c8: test al, al
        if (!R.zf) { pc = 0x6f50e4; continue; } // 6f50ca: jne 0x6f50e4
        pc = 0x6f50cc; continue;
      case 0x6f50cc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f50cc: mov al, byte ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f50cf: test al, al
        if (!R.zf) { pc = 0x6f50e4; continue; } // 6f50d1: jne 0x6f50e4
        pc = 0x6f50d3; continue;
      case 0x6f50d3:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f50d3: mov ax, word ptr [esi + 0x35]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1d4c, 16); // 6f50d7: cmp ax, 0x1d4c
        if (R.cLE) { pc = 0x6f50e4; continue; } // 6f50db: jle 0x6f50e4
        pc = 0x6f50dd; continue;
      case 0x6f50dd:
        R.eax = (R.add((R.eax >>> 0), 0xfffffff6, 32)) | 0; // 6f50dd: add eax, -0xa
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f50e0: mov word ptr [esi + 0x35], ax
        pc = 0x6f50e4; continue;
      case 0x6f50e4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f50e4: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f50e7: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f50ed: test dl, dl
        if (R.zf) { pc = 0x6f50f9; continue; } // 6f50ef: je 0x6f50f9
        pc = 0x6f50f1; continue;
      case 0x6f50f1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f50f1: mov al, byte ptr [ecx + 0xf5bd]
        pc = 0x6f50ff; continue; // 6f50f7: jmp 0x6f50ff
      case 0x6f50f9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f50f9: mov al, byte ptr [ecx + 0xf5f3]
        pc = 0x6f50ff; continue;
      case 0x6f50ff:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f50ff: test al, al
        if (!R.zf) { pc = 0x6f5195; continue; } // 6f5101: jne 0x6f5195
        pc = 0x6f5107; continue;
      case 0x6f5107:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6f5107: test bl, bl
        if (!R.zf) { pc = 0x6f5179; continue; } // 6f5109: jne 0x6f5179
        pc = 0x6f510b; continue;
      case 0x6f510b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f510b: mov al, byte ptr [esi + 9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f510e: test al, al
        if (!R.zf) { pc = 0x6f5179; continue; } // 6f5110: jne 0x6f5179
        pc = 0x6f5112; continue;
      case 0x6f5112:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5112: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5115: test al, al
        if (!R.zf) { pc = 0x6f5179; continue; } // 6f5117: jne 0x6f5179
        pc = 0x6f5119; continue;
      case 0x6f5119:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5119: mov al, byte ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f511c: test al, al
        if (!R.zf) { pc = 0x6f5179; continue; } // 6f511e: jne 0x6f5179
        pc = 0x6f5120; continue;
      case 0x6f5120:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5120: mov al, byte ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5123: test al, al
        if (!R.zf) { pc = 0x6f5179; continue; } // 6f5125: jne 0x6f5179
        pc = 0x6f5127; continue;
      case 0x6f5127:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5127: mov al, byte ptr [esi + 2]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6f512a: cmp al, 0x14
        if (R.cBE) { pc = 0x6f4ebb; continue; } // 6f512c: jbe 0x6f4ebb
        pc = 0x6f5132; continue;
      case 0x6f5132:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f5132: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6f5134: and eax, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5139: mov cl, byte ptr [esi + 1]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6f513c: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6f5140: fild dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6f5144: mov dword ptr [esp + 0x18], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 6f5148: fidiv dword ptr [esp + 0x18]
        R.fcom(R.st[0], 0.75); R.fpop(); // 6f514c: fcomp qword ptr [0x969040]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f5152: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f5154: test ah, 0x41
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f5157: mov ax, word ptr [esi + 0x35]
        if (!R.zf) { pc = 0x6f4ebf; continue; } // 6f515b: jne 0x6f4ebf
        pc = 0x6f5161; continue;
      case 0x6f5161:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 6f5161: cmp ax, 0x1676
        if (!R.cL) { pc = 0x6f53e1; continue; } // 6f5165: jge 0x6f53e1
        pc = 0x6f516b; continue;
      case 0x6f516b:
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 6f516b: add eax, 5
        R.edi = (R.pop()) | 0; // 6f516e: pop edi
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f516f: mov word ptr [esi + 0x35], ax
        R.esi = (R.pop()) | 0; // 6f5173: pop esi
        R.ebx = (R.pop()) | 0; // 6f5174: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f5175: add esp, 0x10
        return R.ret(0); // 6f5178: ret 
      case 0x6f5179:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f5179: mov ax, word ptr [esi + 0x35]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 6f517d: cmp ax, 0x1676
        if (!R.cL) { pc = 0x6f53e1; continue; } // 6f5181: jge 0x6f53e1
        pc = 0x6f5187; continue;
      case 0x6f5187:
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 6f5187: add eax, 5
        R.edi = (R.pop()) | 0; // 6f518a: pop edi
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f518b: mov word ptr [esi + 0x35], ax
        R.esi = (R.pop()) | 0; // 6f518f: pop esi
        R.ebx = (R.pop()) | 0; // 6f5190: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f5191: add esp, 0x10
        return R.ret(0); // 6f5194: ret 
      case 0x6f5195:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f5195: test dl, dl
        if (R.zf) { pc = 0x6f51a1; continue; } // 6f5197: je 0x6f51a1
        pc = 0x6f5199; continue;
      case 0x6f5199:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5199: mov al, byte ptr [ecx + 0xf5bd]
        pc = 0x6f51a7; continue; // 6f519f: jmp 0x6f51a7
      case 0x6f51a1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f51a1: mov al, byte ptr [ecx + 0xf5f3]
        pc = 0x6f51a7; continue;
      case 0x6f51a7:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f51a7: cmp al, 1
        if (!R.zf) { pc = 0x6f51f9; continue; } // 6f51a9: jne 0x6f51f9
        pc = 0x6f51ab; continue;
      case 0x6f51ab:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6f51ab: test bl, bl
        if (!R.zf) { pc = 0x6f53af; continue; } // 6f51ad: jne 0x6f53af
        pc = 0x6f51b3; continue;
      case 0x6f51b3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f51b3: mov al, byte ptr [esi + 9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f51b6: test al, al
        if (!R.zf) { pc = 0x6f53af; continue; } // 6f51b8: jne 0x6f53af
        pc = 0x6f51be; continue;
      case 0x6f51be:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f51be: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f51c1: test al, al
        if (!R.zf) { pc = 0x6f53af; continue; } // 6f51c3: jne 0x6f53af
        pc = 0x6f51c9; continue;
      case 0x6f51c9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f51c9: mov al, byte ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f51cc: test al, al
        if (!R.zf) { pc = 0x6f53af; continue; } // 6f51ce: jne 0x6f53af
        pc = 0x6f51d4; continue;
      case 0x6f51d4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f51d4: mov al, byte ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f51d7: test al, al
        if (!R.zf) { pc = 0x6f53af; continue; } // 6f51d9: jne 0x6f53af
        pc = 0x6f51df; continue;
      case 0x6f51df:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f51df: mov ax, word ptr [esi + 0x35]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1c52, 16); // 6f51e3: cmp ax, 0x1c52
        if (R.cLE) { pc = 0x6f55ad; continue; } // 6f51e7: jle 0x6f55ad
        pc = 0x6f51ed; continue;
      case 0x6f51ed:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f51ed: dec eax
        R.edi = (R.pop()) | 0; // 6f51ee: pop edi
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f51ef: mov word ptr [esi + 0x35], ax
        R.esi = (R.pop()) | 0; // 6f51f3: pop esi
        R.ebx = (R.pop()) | 0; // 6f51f4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f51f5: add esp, 0x10
        return R.ret(0); // 6f51f8: ret 
      case 0x6f51f9:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f51f9: test dl, dl
        if (R.zf) { pc = 0x6f5205; continue; } // 6f51fb: je 0x6f5205
        pc = 0x6f51fd; continue;
      case 0x6f51fd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f51fd: mov al, byte ptr [ecx + 0xf5bd]
        pc = 0x6f520b; continue; // 6f5203: jmp 0x6f520b
      case 0x6f5205:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5205: mov al, byte ptr [ecx + 0xf5f3]
        pc = 0x6f520b; continue;
      case 0x6f520b:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f520b: movsx dx, al
        R.eax = (0x1f) | 0; // 6f520f: mov eax, 0x1f
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f5214: sub eax, edx
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(250); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6f5216: imul eax, eax, 0xfa
        R.sub(((R.eax >>> 0) & 0xffff), 0x1a5e, 16); // 6f521c: cmp ax, 0x1a5e
        if (!R.cL) { pc = 0x6f5227; continue; } // 6f5220: jge 0x6f5227
        pc = 0x6f5222; continue;
      case 0x6f5222:
        R.eax = (0x1a5e) | 0; // 6f5222: mov eax, 0x1a5e
        pc = 0x6f5227; continue;
      case 0x6f5227:
        R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 6f5227: cmp word ptr [esi + 0x35], ax
        if (R.cLE) { pc = 0x6f55ad; continue; } // 6f522b: jle 0x6f55ad
        pc = 0x6f5231; continue;
      case 0x6f5231:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f5231: test ecx, ecx
        if (R.zf) { pc = 0x6f523d; continue; } // 6f5233: je 0x6f523d
        pc = 0x6f5235; continue;
      case 0x6f5235:
        R.push((R.esi >>> 0)); // 6f5235: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f5236: call 0x6c38c0
        pc = 0x6f523f; continue; // 6f523b: jmp 0x6f523f
      case 0x6f523d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f523d: xor eax, eax
        pc = 0x6f523f; continue;
      case 0x6f523f:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6f523f: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6f5244: test ax, ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5247: mov al, byte ptr [esi + 6]
        if (R.zf) { pc = 0x6f52bd; continue; } // 6f524a: je 0x6f52bd
        pc = 0x6f524c; continue;
      case 0x6f524c:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f524c: test al, al
        if (!R.zf) { pc = 0x6f4e30; continue; } // 6f524e: jne 0x6f4e30
        pc = 0x6f5254; continue;
      case 0x6f5254:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5254: mov al, byte ptr [esi + 9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5257: test al, al
        if (!R.zf) { pc = 0x6f4e30; continue; } // 6f5259: jne 0x6f4e30
        pc = 0x6f525f; continue;
      case 0x6f525f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f525f: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5262: test al, al
        if (!R.zf) { pc = 0x6f4e30; continue; } // 6f5264: jne 0x6f4e30
        pc = 0x6f526a; continue;
      case 0x6f526a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f526a: mov al, byte ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f526d: test al, al
        if (!R.zf) { pc = 0x6f4e30; continue; } // 6f526f: jne 0x6f4e30
        pc = 0x6f5275; continue;
      case 0x6f5275:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5275: mov al, byte ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5278: test al, al
        if (!R.zf) { pc = 0x6f4e30; continue; } // 6f527a: jne 0x6f4e30
        pc = 0x6f5280; continue;
      case 0x6f5280:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5280: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5283: test al, al
        if (R.zf) { pc = 0x6f52a2; continue; } // 6f5285: je 0x6f52a2
        pc = 0x6f5287; continue;
      case 0x6f5287:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5287: mov eax, dword ptr [esi + 0x19e]
        R.edi = (R.pop()) | 0; // 6f528d: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f528e: mov al, byte ptr [eax + 0xf5bd]
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f5294: movsx dx, al
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6f5298: sub word ptr [esi + 0x35], dx
        R.esi = (R.pop()) | 0; // 6f529c: pop esi
        R.ebx = (R.pop()) | 0; // 6f529d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f529e: add esp, 0x10
        return R.ret(0); // 6f52a1: ret 
      case 0x6f52a2:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f52a2: mov ecx, dword ptr [esi + 0x19e]
        R.edi = (R.pop()) | 0; // 6f52a8: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f52a9: mov al, byte ptr [ecx + 0xf5f3]
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f52af: movsx dx, al
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6f52b3: sub word ptr [esi + 0x35], dx
        R.esi = (R.pop()) | 0; // 6f52b7: pop esi
        R.ebx = (R.pop()) | 0; // 6f52b8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f52b9: add esp, 0x10
        return R.ret(0); // 6f52bc: ret 
      case 0x6f52bd:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f52bd: test al, al
        if (!R.zf) { pc = 0x6f5280; continue; } // 6f52bf: jne 0x6f5280
        pc = 0x6f52c1; continue;
      case 0x6f52c1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f52c1: mov al, byte ptr [esi + 9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f52c4: test al, al
        if (!R.zf) { pc = 0x6f5280; continue; } // 6f52c6: jne 0x6f5280
        pc = 0x6f52c8; continue;
      case 0x6f52c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f52c8: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f52cb: test al, al
        if (!R.zf) { pc = 0x6f5280; continue; } // 6f52cd: jne 0x6f5280
        pc = 0x6f52cf; continue;
      case 0x6f52cf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f52cf: mov al, byte ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f52d2: test al, al
        if (!R.zf) { pc = 0x6f5280; continue; } // 6f52d4: jne 0x6f5280
        pc = 0x6f52d6; continue;
      case 0x6f52d6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f52d6: mov al, byte ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f52d9: test al, al
        if (!R.zf) { pc = 0x6f5280; continue; } // 6f52db: jne 0x6f5280
        pc = 0x6f52dd; continue;
      case 0x6f52dd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f52dd: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f52e0: test al, al
        if (R.zf) { pc = 0x6f52f2; continue; } // 6f52e2: je 0x6f52f2
        pc = 0x6f52e4; continue;
      case 0x6f52e4:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f52e4: mov eax, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f52ea: mov al, byte ptr [eax + 0xf5bd]
        pc = 0x6f52fe; continue; // 6f52f0: jmp 0x6f52fe
      case 0x6f52f2:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f52f2: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f52f8: mov al, byte ptr [ecx + 0xf5f3]
        pc = 0x6f52fe; continue;
      case 0x6f52fe:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f52fe: movsx ax, al
        R.edx = ((R.eax >>> 0)) | 0; // 6f5302: mov edx, eax
        R.edi = (R.pop()) | 0; // 6f5304: pop edi
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 6f5305: neg edx
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 6f5307: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f530a: sub edx, eax
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6f530c: add word ptr [esi + 0x35], dx
        R.esi = (R.pop()) | 0; // 6f5310: pop esi
        R.ebx = (R.pop()) | 0; // 6f5311: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f5312: add esp, 0x10
        return R.ret(0); // 6f5315: ret 
      case 0x6f5316:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5316: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f531c: test ecx, ecx
        if (R.zf) { pc = 0x6f5328; continue; } // 6f531e: je 0x6f5328
        pc = 0x6f5320; continue;
      case 0x6f5320:
        R.push((R.esi >>> 0)); // 6f5320: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f5321: call 0x6c38c0
        pc = 0x6f532a; continue; // 6f5326: jmp 0x6f532a
      case 0x6f5328:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f5328: xor eax, eax
        pc = 0x6f532a; continue;
      case 0x6f532a:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6f532a: test al, 8
        if (R.zf) { pc = 0x6f53f7; continue; } // 6f532c: je 0x6f53f7
        pc = 0x6f5332; continue;
      case 0x6f5332:
        R.push(0x1f4); // 6f5332: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f5337: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f533c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f533f: test eax, eax
        if (!R.zf) { pc = 0x6f5347; continue; } // 6f5341: jne 0x6f5347
        pc = 0x6f5343; continue;
      case 0x6f5343:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x35) | 0) >>> 0), -1, 16)); // 6f5343: dec word ptr [esi + 0x35]
        pc = 0x6f5347; continue;
      case 0x6f5347:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5347: mov cl, byte ptr [esi + 6]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f534a: test cl, cl
        if (!R.zf) { pc = 0x6f536d; continue; } // 6f534c: jne 0x6f536d
        pc = 0x6f534e; continue;
      case 0x6f534e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f534e: mov al, byte ptr [esi + 9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5351: test al, al
        if (!R.zf) { pc = 0x6f536d; continue; } // 6f5353: jne 0x6f536d
        pc = 0x6f5355; continue;
      case 0x6f5355:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5355: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5358: test al, al
        if (!R.zf) { pc = 0x6f536d; continue; } // 6f535a: jne 0x6f536d
        pc = 0x6f535c; continue;
      case 0x6f535c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f535c: mov ax, word ptr [esi + 0x35]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1d4c, 16); // 6f5360: cmp ax, 0x1d4c
        if (R.cLE) { pc = 0x6f536d; continue; } // 6f5364: jle 0x6f536d
        pc = 0x6f5366; continue;
      case 0x6f5366:
        R.eax = (R.add((R.eax >>> 0), 0xfffffff6, 32)) | 0; // 6f5366: add eax, -0xa
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f5369: mov word ptr [esi + 0x35], ax
        pc = 0x6f536d; continue;
      case 0x6f536d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f536d: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5370: test al, al
        if (R.zf) { pc = 0x6f5382; continue; } // 6f5372: je 0x6f5382
        pc = 0x6f5374; continue;
      case 0x6f5374:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5374: mov eax, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f537a: mov al, byte ptr [eax + 0xf5bd]
        pc = 0x6f538e; continue; // 6f5380: jmp 0x6f538e
      case 0x6f5382:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5382: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5388: mov al, byte ptr [edx + 0xf5f3]
        pc = 0x6f538e; continue;
      case 0x6f538e:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f538e: test al, al
        if (!R.zf) { pc = 0x6f55ad; continue; } // 6f5390: jne 0x6f55ad
        pc = 0x6f5396; continue;
      case 0x6f5396:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f5396: test cl, cl
        if (!R.zf) { pc = 0x6f53c9; continue; } // 6f5398: jne 0x6f53c9
        pc = 0x6f539a; continue;
      case 0x6f539a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f539a: mov al, byte ptr [esi + 9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f539d: test al, al
        if (!R.zf) { pc = 0x6f53c9; continue; } // 6f539f: jne 0x6f53c9
        pc = 0x6f53a1; continue;
      case 0x6f53a1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f53a1: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f53a4: test al, al
        if (!R.zf) { pc = 0x6f53c9; continue; } // 6f53a6: jne 0x6f53c9
        pc = 0x6f53a8; continue;
      case 0x6f53a8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f53a8: mov al, byte ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f53ab: test al, al
        if (!R.zf) { pc = 0x6f53c9; continue; } // 6f53ad: jne 0x6f53c9
        pc = 0x6f53af; continue;
      case 0x6f53af:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f53af: mov ax, word ptr [esi + 0x35]
        R.sub(((R.eax >>> 0) & 0xffff), 0x186a, 16); // 6f53b3: cmp ax, 0x186a
        if (!R.cL) { pc = 0x6f55ad; continue; } // 6f53b7: jge 0x6f55ad
        pc = 0x6f53bd; continue;
      case 0x6f53bd:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6f53bd: inc eax
        R.edi = (R.pop()) | 0; // 6f53be: pop edi
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f53bf: mov word ptr [esi + 0x35], ax
        R.esi = (R.pop()) | 0; // 6f53c3: pop esi
        R.ebx = (R.pop()) | 0; // 6f53c4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f53c5: add esp, 0x10
        return R.ret(0); // 6f53c8: ret 
      case 0x6f53c9:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f53c9: mov ax, word ptr [esi + 0x35]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 6f53cd: cmp ax, 0x1676
        if (!R.cL) { pc = 0x6f53e1; continue; } // 6f53d1: jge 0x6f53e1
        pc = 0x6f53d3; continue;
      case 0x6f53d3:
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 6f53d3: add eax, 5
        R.edi = (R.pop()) | 0; // 6f53d6: pop edi
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f53d7: mov word ptr [esi + 0x35], ax
        R.esi = (R.pop()) | 0; // 6f53db: pop esi
        R.ebx = (R.pop()) | 0; // 6f53dc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f53dd: add esp, 0x10
        return R.ret(0); // 6f53e0: ret 
      case 0x6f53e1:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1a5e, 16); // 6f53e1: cmp ax, 0x1a5e
        pc = 0x6f53e5; continue;
      case 0x6f53e5:
        if (!R.cL) { pc = 0x6f55ad; continue; } // 6f53e5: jge 0x6f55ad
        pc = 0x6f53eb; continue;
      case 0x6f53eb:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6f53eb: inc eax
        R.edi = (R.pop()) | 0; // 6f53ec: pop edi
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f53ed: mov word ptr [esi + 0x35], ax
        R.esi = (R.pop()) | 0; // 6f53f1: pop esi
        R.ebx = (R.pop()) | 0; // 6f53f2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f53f3: add esp, 0x10
        return R.ret(0); // 6f53f6: ret 
      case 0x6f53f7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f53f7: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f53fd: test ecx, ecx
        if (R.zf) { pc = 0x6f5409; continue; } // 6f53ff: je 0x6f5409
        pc = 0x6f5401; continue;
      case 0x6f5401:
        R.push((R.esi >>> 0)); // 6f5401: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f5402: call 0x6c38c0
        pc = 0x6f540b; continue; // 6f5407: jmp 0x6f540b
      case 0x6f5409:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f5409: xor eax, eax
        pc = 0x6f540b; continue;
      case 0x6f540b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6f540b: test al, 0x10
        if (R.zf) { pc = 0x6f544d; continue; } // 6f540d: je 0x6f544d
        pc = 0x6f540f; continue;
      case 0x6f540f:
        R.push(0x3e8); // 6f540f: push 0x3e8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f5414: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f5419: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f541c: test eax, eax
        if (!R.zf) { pc = 0x6f5424; continue; } // 6f541e: jne 0x6f5424
        pc = 0x6f5420; continue;
      case 0x6f5420:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x35) | 0) >>> 0), -1, 16)); // 6f5420: dec word ptr [esi + 0x35]
        pc = 0x6f5424; continue;
      case 0x6f5424:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5424: mov al, byte ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5427: test al, al
        if (!R.zf) { pc = 0x6f55ad; continue; } // 6f5429: jne 0x6f55ad
        pc = 0x6f542f; continue;
      case 0x6f542f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f542f: mov al, byte ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5432: test al, al
        if (!R.zf) { pc = 0x6f55ad; continue; } // 6f5434: jne 0x6f55ad
        pc = 0x6f543a; continue;
      case 0x6f543a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f543a: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f543d: test al, al
        if (!R.zf) { pc = 0x6f549e; continue; } // 6f543f: jne 0x6f549e
        pc = 0x6f5441; continue;
      case 0x6f5441:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5441: mov al, byte ptr [esi + 0xb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5444: test al, al
        if (!R.zf) { pc = 0x6f549e; continue; } // 6f5446: jne 0x6f549e
        pc = 0x6f5448; continue;
      case 0x6f5448:
        pc = 0x6f554d; continue; // 6f5448: jmp 0x6f554d
      case 0x6f544d:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f544d: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f5453: test ecx, ecx
        if (R.zf) { pc = 0x6f545f; continue; } // 6f5455: je 0x6f545f
        pc = 0x6f5457; continue;
      case 0x6f5457:
        R.push((R.esi >>> 0)); // 6f5457: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f5458: call 0x6c38c0
        pc = 0x6f5461; continue; // 6f545d: jmp 0x6f5461
      case 0x6f545f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f545f: xor eax, eax
        pc = 0x6f5461; continue;
      case 0x6f5461:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6f5461: test al, 0x20
        if (R.zf) { pc = 0x6f54f9; continue; } // 6f5463: je 0x6f54f9
        pc = 0x6f5469; continue;
      case 0x6f5469:
        R.push(0x1f4); // 6f5469: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f546e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f5473: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f5476: test eax, eax
        if (!R.zf) { pc = 0x6f547e; continue; } // 6f5478: jne 0x6f547e
        pc = 0x6f547a; continue;
      case 0x6f547a:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x35) | 0) >>> 0), -1, 16)); // 6f547a: dec word ptr [esi + 0x35]
        pc = 0x6f547e; continue;
      case 0x6f547e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f547e: mov al, byte ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5481: test al, al
        if (!R.zf) { pc = 0x6f54c2; continue; } // 6f5483: jne 0x6f54c2
        pc = 0x6f5485; continue;
      case 0x6f5485:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5485: mov cl, byte ptr [esi + 0x10]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f5488: test cl, cl
        if (!R.zf) { pc = 0x6f54ba; continue; } // 6f548a: jne 0x6f54ba
        pc = 0x6f548c; continue;
      case 0x6f548c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f548c: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f548f: test al, al
        if (!R.zf) { pc = 0x6f549e; continue; } // 6f5491: jne 0x6f549e
        pc = 0x6f5493; continue;
      case 0x6f5493:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5493: mov al, byte ptr [esi + 0xb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5496: test al, al
        if (R.zf) { pc = 0x6f554d; continue; } // 6f5498: je 0x6f554d
        pc = 0x6f549e; continue;
      case 0x6f549e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f549e: mov ax, word ptr [esi + 0x35]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1c52, 16); // 6f54a2: cmp ax, 0x1c52
        if (R.cLE) { pc = 0x6f55ad; continue; } // 6f54a6: jle 0x6f55ad
        pc = 0x6f54ac; continue;
      case 0x6f54ac:
        R.eax = (R.add((R.eax >>> 0), 0xfffffffb, 32)) | 0; // 6f54ac: add eax, -5
        R.edi = (R.pop()) | 0; // 6f54af: pop edi
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f54b0: mov word ptr [esi + 0x35], ax
        R.esi = (R.pop()) | 0; // 6f54b4: pop esi
        R.ebx = (R.pop()) | 0; // 6f54b5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f54b6: add esp, 0x10
        return R.ret(0); // 6f54b9: ret 
      case 0x6f54ba:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f54ba: test al, al
        if (R.zf) { pc = 0x6f55ad; continue; } // 6f54bc: je 0x6f55ad
        pc = 0x6f54c2; continue;
      case 0x6f54c2:
        R.edx = ((R.eax >>> 0)) | 0; // 6f54c2: mov edx, eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f54c4: mov cx, word ptr [esi + 0x35]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 6f54c8: and edx, 0xff
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(500); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f54ce: imul edx, edx, 0x1f4
        R.edi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f54d4: movsx edi, cx
        R.edx = (R.add((R.edx >>> 0), 0x1a5e, 32)) | 0; // 6f54d7: add edx, 0x1a5e
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 6f54dd: cmp edi, edx
        if (!R.cL) { pc = 0x6f55ad; continue; } // 6f54df: jge 0x6f55ad
        pc = 0x6f54e5; continue;
      case 0x6f54e5:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 6f54e5: movzx ax, al
        R.edi = (R.pop()) | 0; // 6f54e9: pop edi
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 6f54ea: lea ecx, [ecx + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f54ed: add eax, ecx
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f54ef: mov word ptr [esi + 0x35], ax
        R.esi = (R.pop()) | 0; // 6f54f3: pop esi
        R.ebx = (R.pop()) | 0; // 6f54f4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f54f5: add esp, 0x10
        return R.ret(0); // 6f54f8: ret 
      case 0x6f54f9:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f54f9: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f54ff: test ecx, ecx
        if (R.zf) { pc = 0x6f550b; continue; } // 6f5501: je 0x6f550b
        pc = 0x6f5503; continue;
      case 0x6f5503:
        R.push((R.esi >>> 0)); // 6f5503: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f5504: call 0x6c38c0
        pc = 0x6f550d; continue; // 6f5509: jmp 0x6f550d
      case 0x6f550b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f550b: xor eax, eax
        pc = 0x6f550d; continue;
      case 0x6f550d:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6f550d: test al, 0x40
        if (R.zf) { pc = 0x6f55ad; continue; } // 6f550f: je 0x6f55ad
        pc = 0x6f5515; continue;
      case 0x6f5515:
        R.push(0x96); // 6f5515: push 0x96
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f551a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f551f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f5522: test eax, eax
        if (!R.zf) { pc = 0x6f552a; continue; } // 6f5524: jne 0x6f552a
        pc = 0x6f5526; continue;
      case 0x6f5526:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x35) | 0) >>> 0), -1, 16)); // 6f5526: dec word ptr [esi + 0x35]
        pc = 0x6f552a; continue;
      case 0x6f552a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f552a: mov al, byte ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f552d: test al, al
        if (!R.zf) { pc = 0x6f5581; continue; } // 6f552f: jne 0x6f5581
        pc = 0x6f5531; continue;
      case 0x6f5531:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5531: mov cl, byte ptr [esi + 0x10]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f5534: test cl, cl
        if (!R.zf) { pc = 0x6f557d; continue; } // 6f5536: jne 0x6f557d
        pc = 0x6f5538; continue;
      case 0x6f5538:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5538: mov cl, byte ptr [esi + 0xb]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f553b: test cl, cl
        if (!R.zf) { pc = 0x6f557d; continue; } // 6f553d: jne 0x6f557d
        pc = 0x6f553f; continue;
      case 0x6f553f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f553f: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5542: test al, al
        if (!R.zf) { pc = 0x6f5565; continue; } // 6f5544: jne 0x6f5565
        pc = 0x6f5546; continue;
      case 0x6f5546:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5546: mov al, byte ptr [esi + 9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5549: test al, al
        if (!R.zf) { pc = 0x6f5565; continue; } // 6f554b: jne 0x6f5565
        pc = 0x6f554d; continue;
      case 0x6f554d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f554d: mov ax, word ptr [esi + 0x35]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1c52, 16); // 6f5551: cmp ax, 0x1c52
        if (R.cLE) { pc = 0x6f55ad; continue; } // 6f5555: jle 0x6f55ad
        pc = 0x6f5557; continue;
      case 0x6f5557:
        R.eax = (R.add((R.eax >>> 0), 0xfffffff6, 32)) | 0; // 6f5557: add eax, -0xa
        R.edi = (R.pop()) | 0; // 6f555a: pop edi
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f555b: mov word ptr [esi + 0x35], ax
        R.esi = (R.pop()) | 0; // 6f555f: pop esi
        R.ebx = (R.pop()) | 0; // 6f5560: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f5561: add esp, 0x10
        return R.ret(0); // 6f5564: ret 
      case 0x6f5565:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f5565: mov ax, word ptr [esi + 0x35]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1e46, 16); // 6f5569: cmp ax, 0x1e46
        if (R.cLE) { pc = 0x6f55ad; continue; } // 6f556d: jle 0x6f55ad
        pc = 0x6f556f; continue;
      case 0x6f556f:
        R.eax = (R.add((R.eax >>> 0), 0xfffffffb, 32)) | 0; // 6f556f: add eax, -5
        R.edi = (R.pop()) | 0; // 6f5572: pop edi
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f5573: mov word ptr [esi + 0x35], ax
        R.esi = (R.pop()) | 0; // 6f5577: pop esi
        R.ebx = (R.pop()) | 0; // 6f5578: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f5579: add esp, 0x10
        return R.ret(0); // 6f557c: ret 
      case 0x6f557d:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f557d: test al, al
        if (R.zf) { pc = 0x6f55ad; continue; } // 6f557f: je 0x6f55ad
        pc = 0x6f5581; continue;
      case 0x6f5581:
        R.edx = ((R.eax >>> 0)) | 0; // 6f5581: mov edx, eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f5583: mov cx, word ptr [esi + 0x35]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 6f5587: and edx, 0xff
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(500); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f558d: imul edx, edx, 0x1f4
        R.edi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f5593: movsx edi, cx
        R.edx = (R.add((R.edx >>> 0), 0x1a5e, 32)) | 0; // 6f5596: add edx, 0x1a5e
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 6f559c: cmp edi, edx
        if (!R.cL) { pc = 0x6f55ad; continue; } // 6f559e: jge 0x6f55ad
        pc = 0x6f55a0; continue;
      case 0x6f55a0:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 6f55a0: movzx ax, al
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 6f55a4: lea ecx, [ecx + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f55a7: add eax, ecx
        pc = 0x6f55a9; continue;
      case 0x6f55a9:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f55a9: mov word ptr [esi + 0x35], ax
        pc = 0x6f55ad; continue;
      case 0x6f55ad:
        R.edi = (R.pop()) | 0; // 6f55ad: pop edi
        R.esi = (R.pop()) | 0; // 6f55ae: pop esi
        R.ebx = (R.pop()) | 0; // 6f55af: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f55b0: add esp, 0x10
        return R.ret(0); // 6f55b3: ret 
      default: throw new Error(`f_6f4aa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
