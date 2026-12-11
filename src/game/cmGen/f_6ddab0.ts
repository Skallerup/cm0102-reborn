// 0x6ddab0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5431e0=0, 543f30=2, 544410=2, 5b2ba0=3tc, 5b50d0=1tc, 5b5270=1tc, 5b5290=3tc, 5b5910=2tc, 5fd210=1c, 5fea50=2c, 6d4330=2tc, 717410=0t, 717450=0t, 7c1e30=4tcf, 897ee0=4tc, 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6ddab0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ddab0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ddab0:
        R.push((R.ebp >>> 0)); // 6ddab0: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 6ddab1: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 6ddab3: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x38, 32)) | 0; // 6ddab6: sub esp, 0x38
        R.push((R.ebx >>> 0)); // 6ddab9: push ebx
        R.push((R.ebp >>> 0)); // 6ddaba: push ebp
        R.push((R.esi >>> 0)); // 6ddabb: push esi
        R.push((R.edi >>> 0)); // 6ddabc: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6ddabd: mov edi, ecx
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x0); // 6ddabf: mov byte ptr [esp + 0x17], 0
        R.eax = (R.m.u32(((R.edi + 0x2f) | 0) >>> 0)) | 0; // 6ddac4: mov eax, dword ptr [edi + 0x2f]
        R.edx = (R.m.u32(((R.edi + 0x33) | 0) >>> 0)) | 0; // 6ddac7: mov edx, dword ptr [edi + 0x33]
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ddaca: movsx ecx, word ptr [eax + 0x80]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6ddad1: mov dword ptr [esp + 0x24], ecx
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ddad5: movsx ecx, word ptr [edx + 0x80]
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6ddadc: fild dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6ddae0: mov dword ptr [esp + 0x24], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ddae4: mov cl, byte ptr [edi + 0x19]
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6ddae7: fild dword ptr [esp + 0x24]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ddaeb: test cl, cl
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ddaed: faddp st(1)
        R.st[0] = R.st[0] * 5.882352941176471e-05; // 6ddaef: fmul qword ptr [0x96d500]
        R.m.wf64(((R.esp + 0x40) | 0) >>> 0, R.st[0]); R.fpop(); // 6ddaf5: fstp qword ptr [esp + 0x40]
        if (!R.zf) { pc = 0x6ddb4e; continue; } // 6ddaf9: jne 0x6ddb4e
        pc = 0x6ddafb; continue;
      case 0x6ddafb:
        R.eax = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6ddafb: mov eax, dword ptr [eax + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ddb01: test eax, eax
        if (R.zf) { pc = 0x6ddb4e; continue; } // 6ddb03: je 0x6ddb4e
        pc = 0x6ddb05; continue;
      case 0x6ddb05:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6ddb05: mov edx, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6ddb0b: mov ecx, dword ptr [eax]
        R.esi = (((R.edx + -0x10) | 0)) | 0; // 6ddb0d: lea esi, [edx - 0x10]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 6ddb10: cmp ecx, esi
        if (R.cL) { pc = 0x6ddb4e; continue; } // 6ddb12: jl 0x6ddb4e
        pc = 0x6ddb14; continue;
      case 0x6ddb14:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6ddb14: cmp ecx, edx
        if (!R.cL) { pc = 0x6ddb4e; continue; } // 6ddb16: jge 0x6ddb4e
        pc = 0x6ddb18; continue;
      case 0x6ddb18:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ddb18: mov cl, byte ptr [eax + 0x5f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ddb1b: test cl, cl
        if (R.zf) { pc = 0x6ddb4e; continue; } // 6ddb1d: je 0x6ddb4e
        pc = 0x6ddb1f; continue;
      case 0x6ddb1f:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6ddb1f: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6ddb25: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6ddb26: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ddb2b: test eax, eax
        if (R.zf) { pc = 0x6ddb4e; continue; } // 6ddb2d: je 0x6ddb4e
        pc = 0x6ddb2f; continue;
      case 0x6ddb2f:
        R.edx = (R.m.u32(((R.edi + 0x2f) | 0) >>> 0)) | 0; // 6ddb2f: mov edx, dword ptr [edi + 0x2f]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6ddb32: mov ecx, dword ptr [0xb63c98]
        R.eax = (R.m.u32(((R.edx + 0xcf) | 0) >>> 0)) | 0; // 6ddb38: mov eax, dword ptr [edx + 0xcf]
        R.push((R.eax >>> 0)); // 6ddb3e: push eax
        R.push(0x2); // 6ddb3f: push 2
        R.call(0x5fea50, { n: 2, thisEcx: false, calleeClean: true }); // 6ddb41: call 0x5fea50
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ddb46: test al, al
        if (!R.zf) { pc = 0x6df44f; continue; } // 6ddb48: jne 0x6df44f
        pc = 0x6ddb4e; continue;
      case 0x6ddb4e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ddb4e: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ddb51: test al, al
        if (!R.zf) { pc = 0x6ddb9e; continue; } // 6ddb53: jne 0x6ddb9e
        pc = 0x6ddb55; continue;
      case 0x6ddb55:
        R.ecx = (R.m.u32(((R.edi + 0x37) | 0) >>> 0)) | 0; // 6ddb55: mov ecx, dword ptr [edi + 0x37]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ddb58: mov cl, byte ptr [ecx + 0x3a]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6ddb5b: cmp cl, 1
        if (R.zf) { pc = 0x6ddb65; continue; } // 6ddb5e: je 0x6ddb65
        pc = 0x6ddb60; continue;
      case 0x6ddb60:
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 6ddb60: cmp cl, 9
        if (!R.zf) { pc = 0x6ddba8; continue; } // 6ddb63: jne 0x6ddba8
        pc = 0x6ddb65; continue;
      case 0x6ddb65:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ddb65: test al, al
        if (!R.zf) { pc = 0x6ddb9e; continue; } // 6ddb67: jne 0x6ddb9e
        pc = 0x6ddb69; continue;
      case 0x6ddb69:
        R.push(0x7d0); // 6ddb69: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ddb6e: call 0x90cfc0
        R.push(0xfffff060); // 6ddb73: push 0xfffff060
        R.esi = ((R.eax >>> 0)) | 0; // 6ddb78: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ddb7a: call 0x90cfc0
        R.edx = (R.m.u32(((R.edi + 0x2f) | 0) >>> 0)) | 0; // 6ddb7f: mov edx, dword ptr [edi + 0x2f]
        R.ecx = (R.m.u32(((R.edi + 0x33) | 0) >>> 0)) | 0; // 6ddb82: mov ecx, dword ptr [edi + 0x33]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 6ddb85: add esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ddb87: add esp, 8
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ddb8a: movsx eax, word ptr [edx + 0x80]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ddb91: movsx edx, word ptr [ecx + 0x80]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ddb98: sub eax, edx
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 6ddb9a: cmp eax, esi
        if (R.cLE) { pc = 0x6ddba8; continue; } // 6ddb9c: jle 0x6ddba8
        pc = 0x6ddb9e; continue;
      case 0x6ddb9e:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6ddb9e: mov ecx, dword ptr [edi + 0x2b]
        R.push(0x20); // 6ddba1: push 0x20
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6ddba3: call 0x5b50d0
        pc = 0x6ddba8; continue;
      case 0x6ddba8:
        R.eax = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6ddba8: mov eax, dword ptr [edi + 0x1f]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ddbab: test eax, eax
        if (R.zf) { pc = 0x6df44f; continue; } // 6ddbad: je 0x6df44f
        pc = 0x6ddbb3; continue;
      case 0x6ddbb3:
        R.ecx = (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ddbb3: movsx ecx, byte ptr [eax + 0xe]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6ddbb7: mov dword ptr [esp + 0x24], ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ddbbb: mov al, byte ptr [eax + 0x13]
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6ddbbe: fild dword ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6ddbc2: cmp al, 8
        R.st[0] = R.st[0] - 10.0; // 6ddbc4: fsub qword ptr [0x9688b0]
        R.st[0] = R.st[0] * 0.03333333333333333; // 6ddbca: fmul qword ptr [0x969020]
        R.st[0] = 1.0 - R.st[0]; // 6ddbd0: fsubr qword ptr [0x967890]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x40) | 0)); // 6ddbd6: fmul qword ptr [esp + 0x40]
        R.m.wf64(((R.esp + 0x40) | 0) >>> 0, R.st[0]); R.fpop(); // 6ddbda: fstp qword ptr [esp + 0x40]
        if (!R.cLE) { pc = 0x6ddbe4; continue; } // 6ddbde: jg 0x6ddbe4
        pc = 0x6ddbe0; continue;
      case 0x6ddbe0:
        R.push(0x2); // 6ddbe0: push 2
        pc = 0x6ddbfa; continue; // 6ddbe2: jmp 0x6ddbfa
      case 0x6ddbe4:
        R.sub(((R.eax >>> 0) & 0xff), 0xe, 8); // 6ddbe4: cmp al, 0xe
        if (!R.cLE) { pc = 0x6ddbec; continue; } // 6ddbe6: jg 0x6ddbec
        pc = 0x6ddbe8; continue;
      case 0x6ddbe8:
        R.push(0x1); // 6ddbe8: push 1
        pc = 0x6ddbfa; continue; // 6ddbea: jmp 0x6ddbfa
      case 0x6ddbec:
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 6ddbec: cmp al, 0x12
        if (!R.cLE) { pc = 0x6ddbf4; continue; } // 6ddbee: jg 0x6ddbf4
        pc = 0x6ddbf0; continue;
      case 0x6ddbf0:
        R.push(0x4); // 6ddbf0: push 4
        pc = 0x6ddbfa; continue; // 6ddbf2: jmp 0x6ddbfa
      case 0x6ddbf4:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6ddbf4: cmp al, 0x14
        if (!R.cLE) { pc = 0x6ddc02; continue; } // 6ddbf6: jg 0x6ddc02
        pc = 0x6ddbf8; continue;
      case 0x6ddbf8:
        R.push(0x8); // 6ddbf8: push 8
        pc = 0x6ddbfa; continue;
      case 0x6ddbfa:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6ddbfa: mov ecx, dword ptr [edi + 0x2b]
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6ddbfd: call 0x5b50d0
        pc = 0x6ddc02; continue;
      case 0x6ddc02:
        R.edx = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6ddc02: mov edx, dword ptr [edi + 0x1f]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ddc05: mov al, byte ptr [edx + 0x1f]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6ddc08: cmp al, 0xf
        if (R.cL) { pc = 0x6ddc13; continue; } // 6ddc0a: jl 0x6ddc13
        pc = 0x6ddc0c; continue;
      case 0x6ddc0c:
        R.push(0x100); // 6ddc0c: push 0x100
        pc = 0x6ddc1c; continue; // 6ddc11: jmp 0x6ddc1c
      case 0x6ddc13:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6ddc13: cmp al, 5
        if (!R.cLE) { pc = 0x6ddc24; continue; } // 6ddc15: jg 0x6ddc24
        pc = 0x6ddc17; continue;
      case 0x6ddc17:
        R.push(0x80); // 6ddc17: push 0x80
        pc = 0x6ddc1c; continue;
      case 0x6ddc1c:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6ddc1c: mov ecx, dword ptr [edi + 0x2b]
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6ddc1f: call 0x5b50d0
        pc = 0x6ddc24; continue;
      case 0x6ddc24:
        R.eax = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6ddc24: mov eax, dword ptr [edi + 0x1f]
        R.edx = (R.m.u32(((R.edi + 0x2f) | 0) >>> 0)) | 0; // 6ddc27: mov edx, dword ptr [edi + 0x2f]
        R.ecx = (((R.m.u8(((R.eax + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ddc2a: movsx ecx, byte ptr [eax + 0x1c]
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ddc2e: movsx eax, word ptr [edx + 0x80]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6ddc35: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6ddc39: fild dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6ddc3d: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6ddc41: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.0003; // 6ddc45: fmul qword ptr [0x96d4f8]
        R.st[0] = 19.0 - R.st[0]; // 6ddc4b: fsubr qword ptr [0x96d4f0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6ddc51: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ddc53: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ddc55: test ah, 1
        if (R.zf) { pc = 0x6ddc70; continue; } // 6ddc58: je 0x6ddc70
        pc = 0x6ddc5a; continue;
      case 0x6ddc5a:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6ddc5a: mov ecx, dword ptr [edi + 0x2b]
        R.logic(R.m.u8(((R.ecx + 0x187b) | 0) >>> 0) & 0x8, 8); // 6ddc5d: test byte ptr [ecx + 0x187b], 8
        if (!R.zf) { pc = 0x6ddc70; continue; } // 6ddc64: jne 0x6ddc70
        pc = 0x6ddc66; continue;
      case 0x6ddc66:
        R.push(0x400); // 6ddc66: push 0x400
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6ddc6b: call 0x5b50d0
        pc = 0x6ddc70; continue;
      case 0x6ddc70:
        R.ecx = (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ddc70: movsx ecx, byte ptr [edi + 0x19]
        R.edx = (R.m.u32(((R.edi + 0x2f) | 0) >>> 0)) | 0; // 6ddc74: mov edx, dword ptr [edi + 0x2f]
        R.push((R.ecx >>> 0)); // 6ddc77: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6ddc78: mov ecx, dword ptr [0xde1d08]
        R.push(0x0); // 6ddc7e: push 0
        R.push(0x0); // 6ddc80: push 0
        R.push((R.edx >>> 0)); // 6ddc82: push edx
        R.call(0x897ee0, { n: 4, thisEcx: true, calleeClean: true }); // 6ddc83: call 0x897ee0
        R.eax = (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ddc88: movsx eax, byte ptr [edi + 0x19]
        R.ecx = (R.m.u32(((R.edi + 0x2f) | 0) >>> 0)) | 0; // 6ddc8c: mov ecx, dword ptr [edi + 0x2f]
        R.push((R.eax >>> 0)); // 6ddc8f: push eax
        R.push(0x0); // 6ddc90: push 0
        R.push(0x1); // 6ddc92: push 1
        R.push((R.ecx >>> 0)); // 6ddc94: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6ddc95: mov ecx, dword ptr [0xde1d08]
        R.call(0x897ee0, { n: 4, thisEcx: true, calleeClean: true }); // 6ddc9b: call 0x897ee0
        R.ecx = (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ddca0: movsx ecx, byte ptr [edi + 0x18]
        R.ebp = (0x14) | 0; // 6ddca4: mov ebp, 0x14
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6ddca9: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ddcb0: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6ddcb2: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ddcb5: sub eax, ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6ddcb7: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.edi + 0x12) | 0) >>> 0)) | 0; // 6ddcba: mov eax, dword ptr [edi + 0x12]
        R.ebx = (((R.eax + R.edx * 8 + 0x4796) | 0)) | 0; // 6ddcbd: lea ebx, [eax + edx*8 + 0x4796]
        pc = 0x6ddcc4; continue;
      case 0x6ddcc4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ddcc4: mov al, byte ptr [ebx + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ddcc7: test al, al
        if (R.cL) { pc = 0x6ddd2e; continue; } // 6ddcc9: jl 0x6ddd2e
        pc = 0x6ddccb; continue;
      case 0x6ddccb:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6ddccb: mov ecx, ebx
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ddccd: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6ddcd2: test al, 0x40
        if (R.zf) { pc = 0x6ddd2e; continue; } // 6ddcd4: je 0x6ddd2e
        pc = 0x6ddcd6; continue;
      case 0x6ddcd6:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6ddcd6: mov ecx, ebx
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ddcd8: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6ddcdd: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ddce2: test ax, ax
        if (R.zf) { pc = 0x6ddd2e; continue; } // 6ddce5: je 0x6ddd2e
        pc = 0x6ddce7; continue;
      case 0x6ddce7:
        R.esi = (R.m.u32(((R.ebx + 0x6d) | 0) >>> 0)) | 0; // 6ddce7: mov esi, dword ptr [ebx + 0x6d]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ddcea: mov al, byte ptr [esi + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0xe, 8); // 6ddced: cmp al, 0xe
        if (R.cLE) { pc = 0x6ddd2e; continue; } // 6ddcef: jle 0x6ddd2e
        pc = 0x6ddcf1; continue;
      case 0x6ddcf1:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ddcf1: movsx ecx, al
        R.ecx = (R.sub((R.ecx >>> 0), 0xe, 32)) | 0; // 6ddcf4: sub ecx, 0xe
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6ddcf7: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6ddcfb: fild dword ptr [esp + 0x24]
        R.fpush(1.5); // 6ddcff: fld qword ptr [0x968940]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 6ddd05: call 0x945ff0
        R.ftol(); // 6ddd0a: call 0x945640
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ddd0f: mov dl, byte ptr [esp + 0x17]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ddd13: add dl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ddd15: mov al, byte ptr [esi + 0x40]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6ddd18: cmp al, 8
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ddd1a: mov byte ptr [esp + 0x17], dl
        if (!R.cL) { pc = 0x6ddd2e; continue; } // 6ddd1e: jge 0x6ddd2e
        pc = 0x6ddd20; continue;
      case 0x6ddd20:
        R.edx = ((R.edx & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 6ddd20: mov dl, 8
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ddd22: sub dl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ddd24: mov al, byte ptr [esp + 0x17]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ddd28: add al, dl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ddd2a: mov byte ptr [esp + 0x17], al
        pc = 0x6ddd2e; continue;
      case 0x6ddd2e:
        R.ebx = (R.add((R.ebx >>> 0), 0x1be, 32)) | 0; // 6ddd2e: add ebx, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6ddd34: dec ebp
        if (!R.zf) { pc = 0x6ddcc4; continue; } // 6ddd35: jne 0x6ddcc4
        pc = 0x6ddd37; continue;
      case 0x6ddd37:
        R.ecx = (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ddd37: movsx ecx, byte ptr [edi + 0x18]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 6ddd3b: mov dword ptr [esp + 0x24], 0
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6ddd43: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ddd4a: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6ddd4c: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ddd4f: sub eax, ecx
        R.ecx = (R.m.u32(((R.edi + 0x12) | 0) >>> 0)) | 0; // 6ddd51: mov ecx, dword ptr [edi + 0x12]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6ddd54: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6ddd57: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6ddd5e; continue;
      case 0x6ddd5e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ddd5e: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ddd61: test al, al
        if (R.cL) { pc = 0x6df437; continue; } // 6ddd63: jl 0x6df437
        pc = 0x6ddd69; continue;
      case 0x6ddd69:
        R.edx = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6ddd69: mov edx, dword ptr [edi + 0x1f]
        R.push(0xb); // 6ddd6c: push 0xb
        R.push((R.edx >>> 0)); // 6ddd6e: push edx
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 6ddd6f: call 0x544410
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ddd74: movsx eax, al
        R.ebx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ddd77: mov ebx, dword ptr [esi + 0x6d]
        R.ecx = (0xd) | 0; // 6ddd7a: mov ecx, 0xd
        R.edx = R.eax < 0 ? -1 : 0; // 6ddd7f: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ddd80: sub eax, edx
        R.edx = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6ddd82: mov edx, dword ptr [edi + 0x1f]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6ddd85: sar eax, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ddd87: sub ecx, eax
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6ddd89: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6ddd8b: mov edx, dword ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ddd8d: add esp, 8
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ddd90: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6ddd92: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6ddd93: idiv ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6ddd95: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6ddd99: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.05; // 6ddd9d: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 1.0; // 6ddda3: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x40) | 0)); // 6ddda9: fmul qword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 1.2; // 6dddad: fmul qword ptr [0x968978]
        R.m.wf64(((R.esp + 0x38) | 0) >>> 0, R.st[0]); // 6dddb3: fst qword ptr [esp + 0x38]
        R.fcom(R.st[0], 0.6); R.fpop(); // 6dddb7: fcomp qword ptr [0x968e48]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dddbd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dddbf: test ah, 1
        if (R.zf) { pc = 0x6dddd4; continue; } // 6dddc2: je 0x6dddd4
        pc = 0x6dddc4; continue;
      case 0x6dddc4:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x33333333); // 6dddc4: mov dword ptr [esp + 0x38], 0x33333333
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x3fe33333); // 6dddcc: mov dword ptr [esp + 0x3c], 0x3fe33333
        pc = 0x6dddd4; continue;
      case 0x6dddd4:
        R.eax = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6dddd4: mov eax, dword ptr [edi + 0x2b]
        R.logic(R.m.u32(((R.eax + 0x187b) | 0) >>> 0) & 0x1c00000, 32); // 6dddd7: test dword ptr [eax + 0x187b], 0x1c00000
        if (!R.zf) { pc = 0x6de0d1; continue; } // 6ddde1: jne 0x6de0d1
        pc = 0x6ddde7; continue;
      case 0x6ddde7:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ddde7: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ddde9: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6dddee: test al, 0x10
        if (R.zf) { pc = 0x6dde64; continue; } // 6dddf0: je 0x6dde64
        pc = 0x6dddf2; continue;
      case 0x6dddf2:
        R.ecx = ((R.esi >>> 0)) | 0; // 6dddf2: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6dddf4: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6dddf9: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6dddfe: test ax, ax
        if (R.zf) { pc = 0x6dde64; continue; } // 6dde01: je 0x6dde64
        pc = 0x6dde03; continue;
      case 0x6dde03:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6dde03: mov eax, dword ptr [esi + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dde06: movsx ecx, byte ptr [eax + 0x13]
        R.edx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dde0a: movsx edx, byte ptr [eax + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6dde0e: dec ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6dde0f: cmp edx, ecx
        if (R.cLE) { pc = 0x6dde64; continue; } // 6dde11: jle 0x6dde64
        pc = 0x6dde13; continue;
      case 0x6dde13:
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), 0x14, 8); // 6dde13: cmp byte ptr [eax + 0x19], 0x14
        if (!R.zf) { pc = 0x6dde64; continue; } // 6dde17: jne 0x6dde64
        pc = 0x6dde19; continue;
      case 0x6dde19:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6dde19: mov eax, dword ptr [esi + 0x69]
        R.push(0x7); // 6dde1c: push 7
        R.push((R.eax >>> 0)); // 6dde1e: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6dde1f: call 0x5431e0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dde24: movsx ecx, al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6dde27: mov dword ptr [esp + 0x20], ecx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6dde2b: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6dde2e: fild dword ptr [esp + 0x18]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6dde32: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 16.0; // 6dde36: fmul qword ptr [0x969508]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6dde3c: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dde3e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dde40: test ah, 1
        if (R.zf) { pc = 0x6dde64; continue; } // 6dde43: je 0x6dde64
        pc = 0x6dde45; continue;
      case 0x6dde45:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dde45: mov dl, byte ptr [esi + 0x19]
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6dde48: mov ecx, dword ptr [edi + 0x2b]
        R.push(0x0); // 6dde4b: push 0
        R.push(0x220); // 6dde4d: push 0x220
        R.push((R.edx >>> 0)); // 6dde52: push edx
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 6dde53: call 0x5b2ba0
        R.push(0x1); // 6dde58: push 1
        R.push(0x220); // 6dde5a: push 0x220
        pc = 0x6de0c5; continue; // 6dde5f: jmp 0x6de0c5
      case 0x6dde64:
        R.ecx = ((R.esi >>> 0)) | 0; // 6dde64: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6dde66: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6dde6b: test al, 0x10
        if (R.zf) { pc = 0x6ddedd; continue; } // 6dde6d: je 0x6ddedd
        pc = 0x6dde6f; continue;
      case 0x6dde6f:
        R.ecx = ((R.esi >>> 0)) | 0; // 6dde6f: mov ecx, esi
        R.call(0x717450, { n: 0, thisEcx: true, calleeClean: false }); // 6dde71: call 0x717450
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6dde76: test al, 0x20
        if (!R.zf) { pc = 0x6ddedd; continue; } // 6dde78: jne 0x6ddedd
        pc = 0x6dde7a; continue;
      case 0x6dde7a:
        R.ecx = ((R.esi >>> 0)) | 0; // 6dde7a: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6dde7c: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6dde81: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6dde86: test ax, ax
        if (R.zf) { pc = 0x6ddedd; continue; } // 6dde89: je 0x6ddedd
        pc = 0x6dde8b; continue;
      case 0x6dde8b:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6dde8b: mov eax, dword ptr [esi + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dde8e: movsx ecx, byte ptr [eax + 0x13]
        R.edx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dde92: movsx edx, byte ptr [eax + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6dde96: dec ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6dde97: cmp edx, ecx
        if (R.cL) { pc = 0x6ddedd; continue; } // 6dde99: jl 0x6ddedd
        pc = 0x6dde9b; continue;
      case 0x6dde9b:
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), 0x14, 8); // 6dde9b: cmp byte ptr [eax + 0x19], 0x14
        if (!R.zf) { pc = 0x6ddedd; continue; } // 6dde9f: jne 0x6ddedd
        pc = 0x6ddea1; continue;
      case 0x6ddea1:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ddea1: mov eax, dword ptr [esi + 0x69]
        R.push(0x7); // 6ddea4: push 7
        R.push((R.eax >>> 0)); // 6ddea6: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6ddea7: call 0x5431e0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ddeac: movsx ecx, al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6ddeaf: mov dword ptr [esp + 0x20], ecx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ddeb3: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6ddeb6: fild dword ptr [esp + 0x18]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6ddeba: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 16.0; // 6ddebe: fmul qword ptr [0x969508]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6ddec4: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ddec6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ddec8: test ah, 1
        if (R.zf) { pc = 0x6ddedd; continue; } // 6ddecb: je 0x6ddedd
        pc = 0x6ddecd; continue;
      case 0x6ddecd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ddecd: mov dl, byte ptr [esi + 0x19]
        R.push(0x1); // 6dded0: push 1
        R.push(0x220); // 6dded2: push 0x220
        R.push((R.edx >>> 0)); // 6dded7: push edx
        pc = 0x6de0c9; continue; // 6dded8: jmp 0x6de0c9
      case 0x6ddedd:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ddedd: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ddedf: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6ddee4: test al, 0x10
        if (R.zf) { pc = 0x6ddf56; continue; } // 6ddee6: je 0x6ddf56
        pc = 0x6ddee8; continue;
      case 0x6ddee8:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ddee8: mov ecx, esi
        R.call(0x717450, { n: 0, thisEcx: true, calleeClean: false }); // 6ddeea: call 0x717450
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6ddeef: test al, 0x20
        if (!R.zf) { pc = 0x6ddf56; continue; } // 6ddef1: jne 0x6ddf56
        pc = 0x6ddef3; continue;
      case 0x6ddef3:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ddef3: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ddef5: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6ddefa: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ddeff: test ax, ax
        if (R.zf) { pc = 0x6ddf56; continue; } // 6ddf02: je 0x6ddf56
        pc = 0x6ddf04; continue;
      case 0x6ddf04:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ddf04: mov eax, dword ptr [esi + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ddf07: movsx ecx, byte ptr [eax + 0x13]
        R.edx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ddf0b: movsx edx, byte ptr [eax + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6ddf0f: dec ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6ddf10: cmp edx, ecx
        if (R.cL) { pc = 0x6ddf56; continue; } // 6ddf12: jl 0x6ddf56
        pc = 0x6ddf14; continue;
      case 0x6ddf14:
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), 0x14, 8); // 6ddf14: cmp byte ptr [eax + 0x19], 0x14
        if (!R.zf) { pc = 0x6ddf56; continue; } // 6ddf18: jne 0x6ddf56
        pc = 0x6ddf1a; continue;
      case 0x6ddf1a:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ddf1a: mov eax, dword ptr [esi + 0x69]
        R.push(0x7); // 6ddf1d: push 7
        R.push((R.eax >>> 0)); // 6ddf1f: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6ddf20: call 0x5431e0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ddf25: movsx ecx, al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6ddf28: mov dword ptr [esp + 0x20], ecx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ddf2c: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6ddf2f: fild dword ptr [esp + 0x18]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6ddf33: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 16.0; // 6ddf37: fmul qword ptr [0x969508]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6ddf3d: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ddf3f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ddf41: test ah, 1
        if (R.zf) { pc = 0x6ddf56; continue; } // 6ddf44: je 0x6ddf56
        pc = 0x6ddf46; continue;
      case 0x6ddf46:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ddf46: mov dl, byte ptr [esi + 0x19]
        R.push(0x1); // 6ddf49: push 1
        R.push(0x220); // 6ddf4b: push 0x220
        R.push((R.edx >>> 0)); // 6ddf50: push edx
        pc = 0x6de0c9; continue; // 6ddf51: jmp 0x6de0c9
      case 0x6ddf56:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ddf56: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ddf58: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6ddf5d: test al, 0x40
        if (R.zf) { pc = 0x6ddfd3; continue; } // 6ddf5f: je 0x6ddfd3
        pc = 0x6ddf61; continue;
      case 0x6ddf61:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ddf61: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ddf63: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6ddf68: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ddf6d: test ax, ax
        if (R.zf) { pc = 0x6ddfd3; continue; } // 6ddf70: je 0x6ddfd3
        pc = 0x6ddf72; continue;
      case 0x6ddf72:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ddf72: mov eax, dword ptr [esi + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ddf75: movsx ecx, byte ptr [eax + 0x15]
        R.edx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ddf79: movsx edx, byte ptr [eax + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6ddf7d: dec ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6ddf7e: cmp edx, ecx
        if (R.cL) { pc = 0x6ddfd3; continue; } // 6ddf80: jl 0x6ddfd3
        pc = 0x6ddf82; continue;
      case 0x6ddf82:
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), 0x14, 8); // 6ddf82: cmp byte ptr [eax + 0x19], 0x14
        if (!R.zf) { pc = 0x6ddfd3; continue; } // 6ddf86: jne 0x6ddfd3
        pc = 0x6ddf88; continue;
      case 0x6ddf88:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ddf88: mov eax, dword ptr [esi + 0x69]
        R.push(0x7); // 6ddf8b: push 7
        R.push((R.eax >>> 0)); // 6ddf8d: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6ddf8e: call 0x5431e0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ddf93: movsx ecx, al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6ddf96: mov dword ptr [esp + 0x20], ecx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ddf9a: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6ddf9d: fild dword ptr [esp + 0x18]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6ddfa1: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 17.0; // 6ddfa5: fmul qword ptr [0x96d4e8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6ddfab: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ddfad: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ddfaf: test ah, 1
        if (R.zf) { pc = 0x6ddfd3; continue; } // 6ddfb2: je 0x6ddfd3
        pc = 0x6ddfb4; continue;
      case 0x6ddfb4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ddfb4: mov dl, byte ptr [esi + 0x19]
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6ddfb7: mov ecx, dword ptr [edi + 0x2b]
        R.push(0x0); // 6ddfba: push 0
        R.push(0x220); // 6ddfbc: push 0x220
        R.push((R.edx >>> 0)); // 6ddfc1: push edx
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 6ddfc2: call 0x5b2ba0
        R.push(0x1); // 6ddfc7: push 1
        R.push(0x240); // 6ddfc9: push 0x240
        pc = 0x6de0c5; continue; // 6ddfce: jmp 0x6de0c5
      case 0x6ddfd3:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ddfd3: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ddfd5: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6ddfda: test al, 0x40
        if (R.zf) { pc = 0x6de04d; continue; } // 6ddfdc: je 0x6de04d
        pc = 0x6ddfde; continue;
      case 0x6ddfde:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ddfde: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ddfe0: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6ddfe5: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ddfea: test ax, ax
        if (R.zf) { pc = 0x6de04d; continue; } // 6ddfed: je 0x6de04d
        pc = 0x6ddfef; continue;
      case 0x6ddfef:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ddfef: mov eax, dword ptr [esi + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ddff2: movsx ecx, byte ptr [eax + 0x15]
        R.edx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ddff6: movsx edx, byte ptr [eax + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6ddffa: dec ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6ddffb: cmp edx, ecx
        if (R.cL) { pc = 0x6de04d; continue; } // 6ddffd: jl 0x6de04d
        pc = 0x6ddfff; continue;
      case 0x6ddfff:
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), 0x14, 8); // 6ddfff: cmp byte ptr [eax + 0x19], 0x14
        if (!R.zf) { pc = 0x6de04d; continue; } // 6de003: jne 0x6de04d
        pc = 0x6de005; continue;
      case 0x6de005:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de005: mov eax, dword ptr [esi + 0x69]
        R.push(0x7); // 6de008: push 7
        R.push((R.eax >>> 0)); // 6de00a: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de00b: call 0x5431e0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6de010: movsx ecx, al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6de013: mov dword ptr [esp + 0x20], ecx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de017: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6de01a: fild dword ptr [esp + 0x18]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6de01e: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 17.0; // 6de022: fmul qword ptr [0x96d4e8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6de028: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6de02a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6de02c: test ah, 1
        if (R.zf) { pc = 0x6de04d; continue; } // 6de02f: je 0x6de04d
        pc = 0x6de031; continue;
      case 0x6de031:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de031: mov dl, byte ptr [esi + 0x19]
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6de034: mov ecx, dword ptr [edi + 0x2b]
        R.push(0x0); // 6de037: push 0
        R.push(0x120); // 6de039: push 0x120
        R.push((R.edx >>> 0)); // 6de03e: push edx
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 6de03f: call 0x5b2ba0
        R.push(0x1); // 6de044: push 1
        R.push(0x140); // 6de046: push 0x140
        pc = 0x6de0c5; continue; // 6de04b: jmp 0x6de0c5
      case 0x6de04d:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de04d: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de04f: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6de054: test al, 0x40
        if (R.zf) { pc = 0x6de0d1; continue; } // 6de056: je 0x6de0d1
        pc = 0x6de058; continue;
      case 0x6de058:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de058: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de05a: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6de05f: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de064: test ax, ax
        if (R.zf) { pc = 0x6de0d1; continue; } // 6de067: je 0x6de0d1
        pc = 0x6de069; continue;
      case 0x6de069:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6de069: mov eax, dword ptr [esi + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6de06c: movsx ecx, byte ptr [eax + 0x15]
        R.edx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6de070: movsx edx, byte ptr [eax + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6de074: dec ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6de075: cmp edx, ecx
        if (R.cL) { pc = 0x6de0d1; continue; } // 6de077: jl 0x6de0d1
        pc = 0x6de079; continue;
      case 0x6de079:
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), 0x14, 8); // 6de079: cmp byte ptr [eax + 0x19], 0x14
        if (!R.zf) { pc = 0x6de0d1; continue; } // 6de07d: jne 0x6de0d1
        pc = 0x6de07f; continue;
      case 0x6de07f:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de07f: mov eax, dword ptr [esi + 0x69]
        R.push(0x7); // 6de082: push 7
        R.push((R.eax >>> 0)); // 6de084: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de085: call 0x5431e0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6de08a: movsx ecx, al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6de08d: mov dword ptr [esp + 0x20], ecx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de091: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6de094: fild dword ptr [esp + 0x18]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6de098: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 17.0; // 6de09c: fmul qword ptr [0x96d4e8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6de0a2: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6de0a4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6de0a6: test ah, 1
        if (R.zf) { pc = 0x6de0d1; continue; } // 6de0a9: je 0x6de0d1
        pc = 0x6de0ab; continue;
      case 0x6de0ab:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de0ab: mov dl, byte ptr [esi + 0x19]
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6de0ae: mov ecx, dword ptr [edi + 0x2b]
        R.push(0x0); // 6de0b1: push 0
        R.push(0x420); // 6de0b3: push 0x420
        R.push((R.edx >>> 0)); // 6de0b8: push edx
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 6de0b9: call 0x5b2ba0
        R.push(0x1); // 6de0be: push 1
        R.push(0x440); // 6de0c0: push 0x440
        pc = 0x6de0c5; continue;
      case 0x6de0c5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de0c5: mov al, byte ptr [esi + 0x19]
        R.push((R.eax >>> 0)); // 6de0c8: push eax
        pc = 0x6de0c9; continue;
      case 0x6de0c9:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6de0c9: mov ecx, dword ptr [edi + 0x2b]
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 6de0cc: call 0x5b2ba0
        pc = 0x6de0d1; continue;
      case 0x6de0d1:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de0d1: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de0d3: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6de0d8: test al, 2
        if (!R.zf) { pc = 0x6de0f6; continue; } // 6de0da: jne 0x6de0f6
        pc = 0x6de0dc; continue;
      case 0x6de0dc:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de0dc: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de0de: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6de0e3: test al, 0x20
        if (!R.zf) { pc = 0x6de0f6; continue; } // 6de0e5: jne 0x6de0f6
        pc = 0x6de0e7; continue;
      case 0x6de0e7:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de0e7: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de0e9: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6de0ee: test al, 0x40
        if (R.zf) { pc = 0x6de1ce; continue; } // 6de0f0: je 0x6de1ce
        pc = 0x6de0f6; continue;
      case 0x6de0f6:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6de0f6: fld dword ptr [esi + 0x4d]
        R.fcom(R.st[0], 8250.0); R.fpop(); // 6de0f9: fcomp dword ptr [0x96d4e4]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6de0ff: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6de101: test ah, 0x41
        if (!R.zf) { pc = 0x6de1ce; continue; } // 6de104: jne 0x6de1ce
        pc = 0x6de10a; continue;
      case 0x6de10a:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6de10a: mov ecx, dword ptr [esi + 0x6d]
        R.sub(R.m.u8(((R.ecx + 0x3c) | 0) >>> 0), 0xc, 8); // 6de10d: cmp byte ptr [ecx + 0x3c], 0xc
        if (R.cLE) { pc = 0x6de1ce; continue; } // 6de111: jle 0x6de1ce
        pc = 0x6de117; continue;
      case 0x6de117:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de117: mov edx, dword ptr [esi + 0x69]
        R.push(0x7); // 6de11a: push 7
        R.push((R.edx >>> 0)); // 6de11c: push edx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de11d: call 0x5431e0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6de122: movsx eax, al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6de125: mov dword ptr [esp + 0x20], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de129: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6de12c: fild dword ptr [esp + 0x18]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6de130: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 17.0; // 6de134: fmul qword ptr [0x96d4e8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6de13a: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6de13c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6de13e: test ah, 1
        if (R.zf) { pc = 0x6de1ce; continue; } // 6de141: je 0x6de1ce
        pc = 0x6de147; continue;
      case 0x6de147:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6de147: mov ecx, dword ptr [esi + 0x6d]
        R.sub(R.m.u8(((R.ecx + 0x1a) | 0) >>> 0), 0xf, 8); // 6de14a: cmp byte ptr [ecx + 0x1a], 0xf
        if (R.cLE) { pc = 0x6de1ce; continue; } // 6de14e: jle 0x6de1ce
        pc = 0x6de150; continue;
      case 0x6de150:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de150: mov edx, dword ptr [esi + 0x69]
        R.push(0x14); // 6de153: push 0x14
        R.push((R.edx >>> 0)); // 6de155: push edx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de156: call 0x5431e0
        R.edx = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6de15b: mov edx, dword ptr [edi + 0x1f]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de15e: add esp, 8
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6de161: movsx ecx, al
        R.eax = (((R.m.u8(((R.edx + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6de164: movsx eax, byte ptr [edx + 0x15]
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 6de168: sub eax, 0xa
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6de16b: lea eax, [eax + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6de16e: add ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6de170: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6de174: fild dword ptr [esp + 0x18]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6de178: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 40.0; // 6de17c: fmul qword ptr [0x968e30]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6de182: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6de184: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6de186: test ah, 1
        if (R.zf) { pc = 0x6de1ce; continue; } // 6de189: je 0x6de1ce
        pc = 0x6de18b; continue;
      case 0x6de18b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de18b: mov cl, byte ptr [esi + 0x19]
        R.push(0x0); // 6de18e: push 0
        R.push(0x200000); // 6de190: push 0x200000
        R.push((R.ecx >>> 0)); // 6de195: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6de196: mov ecx, dword ptr [edi + 0x2b]
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6de199: call 0x5b5290
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6de19e: fld dword ptr [esi + 0x4d]
        R.fcom(R.st[0], 8500.0); R.fpop(); // 6de1a1: fcomp dword ptr [0x96d4e0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6de1a7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6de1a9: test ah, 1
        if (!R.zf) { pc = 0x6de1c1; continue; } // 6de1ac: jne 0x6de1c1
        pc = 0x6de1ae; continue;
      case 0x6de1ae:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6de1ae: mov eax, dword ptr [esi + 0x6d]
        R.sub(R.m.u8(((R.eax + 0x3c) | 0) >>> 0), 0x12, 8); // 6de1b1: cmp byte ptr [eax + 0x3c], 0x12
        if (R.cL) { pc = 0x6de1c1; continue; } // 6de1b5: jl 0x6de1c1
        pc = 0x6de1b7; continue;
      case 0x6de1b7:
        R.sub(R.m.u8(((R.eax + 0x44) | 0) >>> 0), 0x10, 8); // 6de1b7: cmp byte ptr [eax + 0x44], 0x10
        if (R.cLE) { pc = 0x6de244; continue; } // 6de1bb: jle 0x6de244
        pc = 0x6de1c1; continue;
      case 0x6de1c1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de1c1: mov dl, byte ptr [esi + 0x19]
        R.push(0x0); // 6de1c4: push 0
        R.push(0x4000); // 6de1c6: push 0x4000
        R.push((R.edx >>> 0)); // 6de1cb: push edx
        pc = 0x6de23c; continue; // 6de1cc: jmp 0x6de23c
      case 0x6de1ce:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de1ce: mov eax, dword ptr [esi + 0x69]
        R.push(0x14); // 6de1d1: push 0x14
        R.push((R.eax >>> 0)); // 6de1d3: push eax
        R.call(0x5431e0, { n: 0, thisEcx: false, calleeClean: false }); // 6de1d4: call 0x5431e0
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de1d9: mov ecx, dword ptr [esi + 0x69]
        R.push(0xd); // 6de1dc: push 0xd
        R.push((R.ecx >>> 0)); // 6de1de: push ecx
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6de1df: movsx ebx, al
        R.call(0x5431e0, { n: 0, thisEcx: false, calleeClean: false }); // 6de1e2: call 0x5431e0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6de1e7: movsx edx, al
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de1ea: mov eax, dword ptr [esi + 0x69]
        R.push(0x7); // 6de1ed: push 7
        R.push((R.eax >>> 0)); // 6de1ef: push eax
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6de1f0: add ebx, edx
        R.call(0x5431e0, { n: 6, thisEcx: false, calleeClean: false }); // 6de1f2: call 0x5431e0
        R.edx = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6de1f7: mov edx, dword ptr [edi + 0x1f]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6de1fa: add esp, 0x18
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6de1fd: movsx ecx, al
        R.eax = (((R.m.u8(((R.edx + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6de200: movsx eax, byte ptr [edx + 0x15]
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6de204: add ebx, ecx
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6de206: mov ecx, dword ptr [esi + 0x6d]
        R.edx = (((R.m.u8(((R.ecx + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6de209: movsx edx, byte ptr [ecx + 0x1a]
        R.eax = (((R.eax + R.edx + -0x14) | 0)) | 0; // 6de20d: lea eax, [eax + edx - 0x14]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6de211: lea eax, [eax + eax*2]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6de214: add ebx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 6de216: mov dword ptr [esp + 0x18], ebx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6de21a: fild dword ptr [esp + 0x18]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6de21e: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 40.0; // 6de222: fmul qword ptr [0x968e30]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6de228: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6de22a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6de22c: test ah, 0x41
        if (!R.zf) { pc = 0x6de244; continue; } // 6de22f: jne 0x6de244
        pc = 0x6de231; continue;
      case 0x6de231:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de231: mov cl, byte ptr [esi + 0x19]
        R.push(0x0); // 6de234: push 0
        R.push(0x100000); // 6de236: push 0x100000
        R.push((R.ecx >>> 0)); // 6de23b: push ecx
        pc = 0x6de23c; continue;
      case 0x6de23c:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6de23c: mov ecx, dword ptr [edi + 0x2b]
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6de23f: call 0x5b5290
        pc = 0x6de244; continue;
      case 0x6de244:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de244: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de246: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6de24b: test al, 0x20
        if (R.zf) { pc = 0x6de2ae; continue; } // 6de24d: je 0x6de2ae
        pc = 0x6de24f; continue;
      case 0x6de24f:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de24f: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de251: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6de256: test al, 0x80
        if (!R.zf) { pc = 0x6de2ae; continue; } // 6de258: jne 0x6de2ae
        pc = 0x6de25a; continue;
      case 0x6de25a:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de25a: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de25c: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6de261: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de266: test ax, ax
        if (!R.zf) { pc = 0x6de2ae; continue; } // 6de269: jne 0x6de2ae
        pc = 0x6de26b; continue;
      case 0x6de26b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de26b: mov dl, byte ptr [esi + 0x19]
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6de26e: mov ecx, dword ptr [edi + 0x2b]
        R.push((R.edx >>> 0)); // 6de271: push edx
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 6de272: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x1, 32)) | 0; // 6de277: and eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6de27a: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6de27c: or eax, ecx
        if (R.zf) { pc = 0x6de29e; continue; } // 6de27e: je 0x6de29e
        pc = 0x6de280; continue;
      case 0x6de280:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6de280: mov ecx, dword ptr [edi + 0x2b]
        R.push(0x0); // 6de283: push 0
        R.logic(R.m.u8(((R.ecx + 0x584) | 0) >>> 0) & 0x8, 8); // 6de285: test byte ptr [ecx + 0x584], 8
        if (R.zf) { pc = 0x6de296; continue; } // 6de28c: je 0x6de296
        pc = 0x6de28e; continue;
      case 0x6de28e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de28e: mov al, byte ptr [esi + 0x19]
        R.push(0x2); // 6de291: push 2
        R.push((R.eax >>> 0)); // 6de293: push eax
        pc = 0x6de2a9; continue; // 6de294: jmp 0x6de2a9
      case 0x6de296:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de296: mov dl, byte ptr [esi + 0x19]
        R.push(0x4); // 6de299: push 4
        R.push((R.edx >>> 0)); // 6de29b: push edx
        pc = 0x6de2a9; continue; // 6de29c: jmp 0x6de2a9
      case 0x6de29e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de29e: mov al, byte ptr [esi + 0x19]
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6de2a1: mov ecx, dword ptr [edi + 0x2b]
        R.push(0x0); // 6de2a4: push 0
        R.push(0x4); // 6de2a6: push 4
        R.push((R.eax >>> 0)); // 6de2a8: push eax
        pc = 0x6de2a9; continue;
      case 0x6de2a9:
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6de2a9: call 0x5b5290
        pc = 0x6de2ae; continue;
      case 0x6de2ae:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de2ae: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de2b0: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6de2b5: test al, 8
        if (!R.zf) { pc = 0x6de2c8; continue; } // 6de2b7: jne 0x6de2c8
        pc = 0x6de2b9; continue;
      case 0x6de2b9:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de2b9: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de2bb: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6de2c0: test al, 0x10
        if (R.zf) { pc = 0x6de90c; continue; } // 6de2c2: je 0x6de90c
        pc = 0x6de2c8; continue;
      case 0x6de2c8:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de2c8: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de2ca: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6de2cf: test al, 0x80
        if (!R.zf) { pc = 0x6de90c; continue; } // 6de2d1: jne 0x6de90c
        pc = 0x6de2d7; continue;
      case 0x6de2d7:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de2d7: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de2d9: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6de2de: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de2e3: test ax, ax
        if (!R.zf) { pc = 0x6de90c; continue; } // 6de2e6: jne 0x6de90c
        pc = 0x6de2ec; continue;
      case 0x6de2ec:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de2ec: mov ecx, dword ptr [esi + 0x69]
        R.push(0x7); // 6de2ef: push 7
        R.push((R.ecx >>> 0)); // 6de2f1: push ecx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de2f2: call 0x5431e0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6de2f7: movsx edx, al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 6de2fa: mov dword ptr [esp + 0x20], edx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de2fe: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6de301: fild dword ptr [esp + 0x18]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6de305: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 16.0; // 6de309: fmul qword ptr [0x969508]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6de30f: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6de311: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6de313: test ah, 0x41
        if (!R.zf) { pc = 0x6de90c; continue; } // 6de316: jne 0x6de90c
        pc = 0x6de31c; continue;
      case 0x6de31c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de31c: mov al, byte ptr [esi + 0x19]
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6de31f: mov ecx, dword ptr [edi + 0x2b]
        R.push((R.eax >>> 0)); // 6de322: push eax
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 6de323: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x1, 32)) | 0; // 6de328: and eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6de32b: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6de32d: or eax, ecx
        if (R.zf) { pc = 0x6de34f; continue; } // 6de32f: je 0x6de34f
        pc = 0x6de331; continue;
      case 0x6de331:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6de331: mov ecx, dword ptr [edi + 0x2b]
        R.push(0x0); // 6de334: push 0
        R.logic(R.m.u8(((R.ecx + 0x584) | 0) >>> 0) & 0x8, 8); // 6de336: test byte ptr [ecx + 0x584], 8
        if (R.zf) { pc = 0x6de347; continue; } // 6de33d: je 0x6de347
        pc = 0x6de33f; continue;
      case 0x6de33f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de33f: mov dl, byte ptr [esi + 0x19]
        R.push(0x2); // 6de342: push 2
        R.push((R.edx >>> 0)); // 6de344: push edx
        pc = 0x6de35a; continue; // 6de345: jmp 0x6de35a
      case 0x6de347:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de347: mov al, byte ptr [esi + 0x19]
        R.push(0x4); // 6de34a: push 4
        R.push((R.eax >>> 0)); // 6de34c: push eax
        pc = 0x6de35a; continue; // 6de34d: jmp 0x6de35a
      case 0x6de34f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de34f: mov cl, byte ptr [esi + 0x19]
        R.push(0x0); // 6de352: push 0
        R.push(0x4); // 6de354: push 4
        R.push((R.ecx >>> 0)); // 6de356: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6de357: mov ecx, dword ptr [edi + 0x2b]
        pc = 0x6de35a; continue;
      case 0x6de35a:
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6de35a: call 0x5b5290
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de35f: mov dl, byte ptr [esi + 0x19]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de362: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.edi + 0x12) | 0) >>> 0)) | 0; // 6de365: mov ecx, dword ptr [edi + 0x12]
        R.push((R.edx >>> 0)); // 6de368: push edx
        R.push((R.eax >>> 0)); // 6de369: push eax
        R.call(0x6d4330, { n: 2, thisEcx: true, calleeClean: true }); // 6de36a: call 0x6d4330
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6de36f: cmp al, 0xff
        if (R.zf) { pc = 0x6de90c; continue; } // 6de371: je 0x6de90c
        pc = 0x6de377; continue;
      case 0x6de377:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de377: mov dl, byte ptr [esi + 0x19]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6de37a: xor ecx, ecx
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6de37c: test dl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6de37e: sete cl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6de381: movsx edx, al
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6de384: lea ecx, [ecx + ecx*4]
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 6de387: lea eax, [edx + ecx*4]
        R.edx = (R.m.u32(((R.edi + 0x12) | 0) >>> 0)) | 0; // 6de38a: mov edx, dword ptr [edi + 0x12]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6de38d: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6de394: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6de396: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6de399: sub ecx, eax
        R.ebp = (((R.edx + R.ecx * 2 + 0x4796) | 0)) | 0; // 6de39b: lea ebp, [edx + ecx*2 + 0x4796]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6de3a2: test ebp, ebp
        if (R.zf) { pc = 0x6de90c; continue; } // 6de3a4: je 0x6de90c
        pc = 0x6de3aa; continue;
      case 0x6de3aa:
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6de3aa: mov eax, dword ptr [ebp + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6de3ad: test eax, eax
        if (R.zf) { pc = 0x6de90c; continue; } // 6de3af: je 0x6de90c
        pc = 0x6de3b5; continue;
      case 0x6de3b5:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6de3b5: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de3b7: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6de3bc: test al, 0x20
        if (!R.zf) { pc = 0x6de3cf; continue; } // 6de3be: jne 0x6de3cf
        pc = 0x6de3c0; continue;
      case 0x6de3c0:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6de3c0: mov ecx, ebp
        R.call(0x717450, { n: 0, thisEcx: true, calleeClean: false }); // 6de3c2: call 0x717450
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6de3c7: test al, 0x20
        if (R.zf) { pc = 0x6de56b; continue; } // 6de3c9: je 0x6de56b
        pc = 0x6de3cf; continue;
      case 0x6de3cf:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6de3cf: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de3d1: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6de3d6: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de3db: test ax, ax
        if (!R.zf) { pc = 0x6de406; continue; } // 6de3de: jne 0x6de406
        pc = 0x6de3e0; continue;
      case 0x6de3e0:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6de3e0: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de3e2: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6de3e7: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de3ec: test ax, ax
        if (!R.zf) { pc = 0x6de406; continue; } // 6de3ef: jne 0x6de406
        pc = 0x6de3f1; continue;
      case 0x6de3f1:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6de3f1: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de3f3: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6de3f8: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de3fd: test ax, ax
        if (R.zf) { pc = 0x6de56b; continue; } // 6de400: je 0x6de56b
        pc = 0x6de406; continue;
      case 0x6de406:
        R.ecx = (R.m.u32(((R.edi + 0x33) | 0) >>> 0)) | 0; // 6de406: mov ecx, dword ptr [edi + 0x33]
        R.eax = (R.m.u32(((R.edi + 0x2f) | 0) >>> 0)) | 0; // 6de409: mov eax, dword ptr [edi + 0x2f]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6de40c: mov dx, word ptr [ecx + 0x80]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6de413: mov ax, word ptr [eax + 0x80]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), 0xfa, 16)) & 0xffff) << 0)) | 0; // 6de41a: add dx, 0xfa
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 6de41f: cmp ax, dx
        if (R.cL) { pc = 0x6de439; continue; } // 6de422: jl 0x6de439
        pc = 0x6de424; continue;
      case 0x6de424:
        R.ecx = (R.m.u32(((R.ebp + 0x6d) | 0) >>> 0)) | 0; // 6de424: mov ecx, dword ptr [ebp + 0x6d]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6de427: mov dx, word ptr [ecx + 0xb]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), 0xfa, 16)) & 0xffff) << 0)) | 0; // 6de42b: add dx, 0xfa
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6de430: cmp dx, ax
        if (R.cLE) { pc = 0x6de56b; continue; } // 6de433: jle 0x6de56b
        pc = 0x6de439; continue;
      case 0x6de439:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de439: mov eax, dword ptr [esi + 0x69]
        R.push(0x1c); // 6de43c: push 0x1c
        R.push((R.eax >>> 0)); // 6de43e: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de43f: call 0x5431e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de444: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6de447: cmp al, 0xc
        if (R.cLE) { pc = 0x6de56b; continue; } // 6de449: jle 0x6de56b
        pc = 0x6de44f; continue;
      case 0x6de44f:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de44f: mov ecx, dword ptr [esi + 0x69]
        R.push(0x11); // 6de452: push 0x11
        R.push((R.ecx >>> 0)); // 6de454: push ecx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de455: call 0x5431e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de45a: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6de45d: cmp al, 0xa
        if (R.cLE) { pc = 0x6de56b; continue; } // 6de45f: jle 0x6de56b
        pc = 0x6de465; continue;
      case 0x6de465:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de465: mov edx, dword ptr [esi + 0x69]
        R.push(0x1f); // 6de468: push 0x1f
        R.push((R.edx >>> 0)); // 6de46a: push edx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de46b: call 0x5431e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de470: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6de473: cmp al, 0xa
        if (R.cLE) { pc = 0x6de56b; continue; } // 6de475: jle 0x6de56b
        pc = 0x6de47b; continue;
      case 0x6de47b:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6de47b: mov eax, dword ptr [esi + 0x6d]
        R.sub(R.m.u8(((R.eax + 0x12) | 0) >>> 0), 0x14, 8); // 6de47e: cmp byte ptr [eax + 0x12], 0x14
        if (!R.zf) { pc = 0x6de56b; continue; } // 6de482: jne 0x6de56b
        pc = 0x6de488; continue;
      case 0x6de488:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de488: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de48a: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6de48f: test al, 0x10
        if (R.zf) { pc = 0x6de56b; continue; } // 6de491: je 0x6de56b
        pc = 0x6de497; continue;
      case 0x6de497:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de497: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de499: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6de49e: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de4a3: test ax, ax
        if (!R.zf) { pc = 0x6de4ce; continue; } // 6de4a6: jne 0x6de4ce
        pc = 0x6de4a8; continue;
      case 0x6de4a8:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de4a8: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de4aa: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6de4af: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de4b4: test ax, ax
        if (!R.zf) { pc = 0x6de4ce; continue; } // 6de4b7: jne 0x6de4ce
        pc = 0x6de4b9; continue;
      case 0x6de4b9:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de4b9: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de4bb: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6de4c0: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de4c5: test ax, ax
        if (R.zf) { pc = 0x6de56b; continue; } // 6de4c8: je 0x6de56b
        pc = 0x6de4ce; continue;
      case 0x6de4ce:
        R.ecx = (R.m.u32(((R.edi + 0x1b) | 0) >>> 0)) | 0; // 6de4ce: mov ecx, dword ptr [edi + 0x1b]
        R.push(0xb); // 6de4d1: push 0xb
        R.push((R.ecx >>> 0)); // 6de4d3: push ecx
        R.call(0x543f30, { n: 2, thisEcx: false, calleeClean: false }); // 6de4d4: call 0x543f30
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6de4d9: mov edx, dword ptr [ebp + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6de4dc: mov cl, al
        R.ebx = (0x5) | 0; // 6de4de: mov ebx, 5
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de4e3: add esp, 8
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6de4e6: mov eax, dword ptr [edx]
        R.edx = R.eax < 0 ? -1 : 0; // 6de4e8: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6de4e9: idiv ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 6de4eb: add dl, 0xa
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6de4ee: cmp cl, dl
        if (R.cLE) { pc = 0x6de56b; continue; } // 6de4f0: jle 0x6de56b
        pc = 0x6de4f2; continue;
      case 0x6de4f2:
        R.eax = (R.m.u32(((R.edi + 0x12) | 0) >>> 0)) | 0; // 6de4f2: mov eax, dword ptr [edi + 0x12]
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6de4f5: mov ecx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.edi + 0x2f) | 0) >>> 0)) | 0; // 6de4fb: mov eax, dword ptr [edi + 0x2f]
        R.edx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6de4fe: mov edx, dword ptr [ecx + 0x1c]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6de501: cmp edx, eax
        if (!R.zf) { pc = 0x6de524; continue; } // 6de503: jne 0x6de524
        pc = 0x6de505; continue;
      case 0x6de505:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de505: mov eax, dword ptr [esi + 0x69]
        R.push(0x1a); // 6de508: push 0x1a
        R.push((R.eax >>> 0)); // 6de50a: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de50b: call 0x5431e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de510: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6de513: cmp al, 0xf
        if (R.cLE) { pc = 0x6de537; continue; } // 6de515: jle 0x6de537
        pc = 0x6de517; continue;
      case 0x6de517:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de517: mov cl, byte ptr [esi + 0x19]
        R.push(0x1); // 6de51a: push 1
        R.push(0x208); // 6de51c: push 0x208
        R.push((R.ecx >>> 0)); // 6de521: push ecx
        pc = 0x6de52f; continue; // 6de522: jmp 0x6de52f
      case 0x6de524:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de524: mov dl, byte ptr [esi + 0x19]
        R.push(0x1); // 6de527: push 1
        R.push(0x208); // 6de529: push 0x208
        R.push((R.edx >>> 0)); // 6de52e: push edx
        pc = 0x6de52f; continue;
      case 0x6de52f:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6de52f: mov ecx, dword ptr [edi + 0x2b]
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 6de532: call 0x5b2ba0
        pc = 0x6de537; continue;
      case 0x6de537:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6de537: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6de53b: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6de53e: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6de541: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6de543: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6de546: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.edi + 0x12) | 0) >>> 0)) | 0; // 6de549: mov ecx, dword ptr [edi + 0x12]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6de54c: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 6de54f: lea ecx, [eax + ecx + 0x91e2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6de556: test ecx, ecx
        if (R.zf) { pc = 0x6de90c; continue; } // 6de558: je 0x6de90c
        pc = 0x6de55e; continue;
      case 0x6de55e:
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6de55e: mov edx, dword ptr [ebp + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de561: mov al, byte ptr [esi + 0x19]
        R.push((R.edx >>> 0)); // 6de564: push edx
        R.push((R.eax >>> 0)); // 6de565: push eax
        pc = 0x6de907; continue; // 6de566: jmp 0x6de907
      case 0x6de56b:
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6de56b: mov eax, dword ptr [ebp + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6de56e: test eax, eax
        if (R.zf) { pc = 0x6de90c; continue; } // 6de570: je 0x6de90c
        pc = 0x6de576; continue;
      case 0x6de576:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de576: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de578: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6de57d: test al, 8
        if (R.zf) { pc = 0x6de6ba; continue; } // 6de57f: je 0x6de6ba
        pc = 0x6de585; continue;
      case 0x6de585:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de585: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de587: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6de58c: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de591: test ax, ax
        if (!R.zf) { pc = 0x6de5bc; continue; } // 6de594: jne 0x6de5bc
        pc = 0x6de596; continue;
      case 0x6de596:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de596: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de598: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6de59d: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de5a2: test ax, ax
        if (!R.zf) { pc = 0x6de5bc; continue; } // 6de5a5: jne 0x6de5bc
        pc = 0x6de5a7; continue;
      case 0x6de5a7:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de5a7: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de5a9: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6de5ae: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de5b3: test ax, ax
        if (R.zf) { pc = 0x6de6ba; continue; } // 6de5b6: je 0x6de6ba
        pc = 0x6de5bc; continue;
      case 0x6de5bc:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6de5bc: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de5be: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6de5c3: test al, 0x20
        if (!R.zf) { pc = 0x6de5d6; continue; } // 6de5c5: jne 0x6de5d6
        pc = 0x6de5c7; continue;
      case 0x6de5c7:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6de5c7: mov ecx, ebp
        R.call(0x717450, { n: 0, thisEcx: true, calleeClean: false }); // 6de5c9: call 0x717450
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6de5ce: test al, 0x20
        if (R.zf) { pc = 0x6de6ba; continue; } // 6de5d0: je 0x6de6ba
        pc = 0x6de5d6; continue;
      case 0x6de5d6:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6de5d6: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de5d8: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6de5dd: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de5e2: test ax, ax
        if (R.zf) { pc = 0x6de6ba; continue; } // 6de5e5: je 0x6de6ba
        pc = 0x6de5eb; continue;
      case 0x6de5eb:
        R.ecx = (R.m.u32(((R.edi + 0x2f) | 0) >>> 0)) | 0; // 6de5eb: mov ecx, dword ptr [edi + 0x2f]
        R.edx = (R.m.u32(((R.edi + 0x33) | 0) >>> 0)) | 0; // 6de5ee: mov edx, dword ptr [edi + 0x33]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6de5f1: mov ax, word ptr [ecx + 0x80]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6de5f8: mov cx, word ptr [edx + 0x80]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), 0xfa, 16)) & 0xffff) << 0)) | 0; // 6de5ff: add cx, 0xfa
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 6de604: cmp ax, cx
        if (R.cL) { pc = 0x6de61e; continue; } // 6de607: jl 0x6de61e
        pc = 0x6de609; continue;
      case 0x6de609:
        R.edx = (R.m.u32(((R.ebp + 0x6d) | 0) >>> 0)) | 0; // 6de609: mov edx, dword ptr [ebp + 0x6d]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6de60c: mov cx, word ptr [edx + 0xb]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), 0xfa, 16)) & 0xffff) << 0)) | 0; // 6de610: add cx, 0xfa
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6de615: cmp cx, ax
        if (R.cLE) { pc = 0x6de6ba; continue; } // 6de618: jle 0x6de6ba
        pc = 0x6de61e; continue;
      case 0x6de61e:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6de61e: movsx eax, byte ptr [esi + 0x27]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6de622: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6de625: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6de628: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 6de62a: lea ecx, [eax + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6de62d: lea ecx, [ecx + ecx*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 6de630: lea edx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.edi + 0x12) | 0) >>> 0)) | 0; // 6de633: mov eax, dword ptr [edi + 0x12]
        R.ecx = (((R.edx + R.eax + 0x91e2) | 0)) | 0; // 6de636: lea ecx, [edx + eax + 0x91e2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6de63d: test ecx, ecx
        if (R.zf) { pc = 0x6de6ba; continue; } // 6de63f: je 0x6de6ba
        pc = 0x6de641; continue;
      case 0x6de641:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de641: mov edx, dword ptr [esi + 0x69]
        R.push(0x1f); // 6de644: push 0x1f
        R.push((R.edx >>> 0)); // 6de646: push edx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de647: call 0x5431e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de64c: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6de64f: cmp al, 0xa
        if (R.cLE) { pc = 0x6de6ba; continue; } // 6de651: jle 0x6de6ba
        pc = 0x6de653; continue;
      case 0x6de653:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de653: mov eax, dword ptr [esi + 0x69]
        R.push(0x1c); // 6de656: push 0x1c
        R.push((R.eax >>> 0)); // 6de658: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de659: call 0x5431e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de65e: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6de661: cmp al, 0xf
        if (R.cLE) { pc = 0x6de6ba; continue; } // 6de663: jle 0x6de6ba
        pc = 0x6de665; continue;
      case 0x6de665:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de665: mov ecx, dword ptr [esi + 0x69]
        R.push(0x13); // 6de668: push 0x13
        R.push((R.ecx >>> 0)); // 6de66a: push ecx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de66b: call 0x5431e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de670: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6de673: cmp al, 0xa
        if (R.cLE) { pc = 0x6de6ba; continue; } // 6de675: jle 0x6de6ba
        pc = 0x6de677; continue;
      case 0x6de677:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de677: mov edx, dword ptr [esi + 0x69]
        R.push(0x1a); // 6de67a: push 0x1a
        R.push((R.edx >>> 0)); // 6de67c: push edx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de67d: call 0x5431e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de682: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6de685: cmp al, 0xa
        if (R.cLE) { pc = 0x6de6ba; continue; } // 6de687: jle 0x6de6ba
        pc = 0x6de689; continue;
      case 0x6de689:
        R.eax = (R.m.u32(((R.edi + 0x1b) | 0) >>> 0)) | 0; // 6de689: mov eax, dword ptr [edi + 0x1b]
        R.ebx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6de68c: mov ebx, dword ptr [ebp + 0x69]
        R.push(0xb); // 6de68f: push 0xb
        R.push((R.eax >>> 0)); // 6de691: push eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 6de692: mov dword ptr [esp + 0x20], ebx
        R.call(0x543f30, { n: 2, thisEcx: false, calleeClean: false }); // 6de696: call 0x543f30
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6de69b: mov cl, al
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6de69d: mov eax, dword ptr [ebx]
        R.edx = R.eax < 0 ? -1 : 0; // 6de69f: cdq 
        R.ebx = (0x5) | 0; // 6de6a0: mov ebx, 5
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de6a5: add esp, 8
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6de6a8: idiv ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 6de6aa: add dl, 7
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6de6ad: cmp cl, dl
        if (R.cLE) { pc = 0x6de6ba; continue; } // 6de6af: jle 0x6de6ba
        pc = 0x6de6b1; continue;
      case 0x6de6b1:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6de6b1: mov edx, dword ptr [esp + 0x18]
        pc = 0x6de8e3; continue; // 6de6b5: jmp 0x6de8e3
      case 0x6de6ba:
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6de6ba: mov eax, dword ptr [ebp + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6de6bd: test eax, eax
        if (R.zf) { pc = 0x6de90c; continue; } // 6de6bf: je 0x6de90c
        pc = 0x6de6c5; continue;
      case 0x6de6c5:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6de6c5: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de6c7: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6de6cc: test al, 0x10
        if (!R.zf) { pc = 0x6de6df; continue; } // 6de6ce: jne 0x6de6df
        pc = 0x6de6d0; continue;
      case 0x6de6d0:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6de6d0: mov ecx, ebp
        R.call(0x717450, { n: 0, thisEcx: true, calleeClean: false }); // 6de6d2: call 0x717450
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6de6d7: test al, 0x10
        if (R.zf) { pc = 0x6de90c; continue; } // 6de6d9: je 0x6de90c
        pc = 0x6de6df; continue;
      case 0x6de6df:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6de6df: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de6e1: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6de6e6: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de6eb: test ax, ax
        if (!R.zf) { pc = 0x6de716; continue; } // 6de6ee: jne 0x6de716
        pc = 0x6de6f0; continue;
      case 0x6de6f0:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6de6f0: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de6f2: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6de6f7: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de6fc: test ax, ax
        if (!R.zf) { pc = 0x6de716; continue; } // 6de6ff: jne 0x6de716
        pc = 0x6de701; continue;
      case 0x6de701:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6de701: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de703: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6de708: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de70d: test ax, ax
        if (R.zf) { pc = 0x6de90c; continue; } // 6de710: je 0x6de90c
        pc = 0x6de716; continue;
      case 0x6de716:
        R.edx = (R.m.u32(((R.edi + 0x2f) | 0) >>> 0)) | 0; // 6de716: mov edx, dword ptr [edi + 0x2f]
        R.ecx = (R.m.u32(((R.edi + 0x33) | 0) >>> 0)) | 0; // 6de719: mov ecx, dword ptr [edi + 0x33]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6de71c: mov ax, word ptr [edx + 0x80]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6de723: mov dx, word ptr [ecx + 0x80]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), 0xfa, 16)) & 0xffff) << 0)) | 0; // 6de72a: add dx, 0xfa
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 6de72f: cmp ax, dx
        if (R.cL) { pc = 0x6de749; continue; } // 6de732: jl 0x6de749
        pc = 0x6de734; continue;
      case 0x6de734:
        R.ecx = (R.m.u32(((R.ebp + 0x6d) | 0) >>> 0)) | 0; // 6de734: mov ecx, dword ptr [ebp + 0x6d]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6de737: mov dx, word ptr [ecx + 0xb]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), 0xfa, 16)) & 0xffff) << 0)) | 0; // 6de73b: add dx, 0xfa
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6de740: cmp dx, ax
        if (R.cLE) { pc = 0x6de90c; continue; } // 6de743: jle 0x6de90c
        pc = 0x6de749; continue;
      case 0x6de749:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6de749: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6de74d: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6de750: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6de753: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6de755: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6de758: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.edi + 0x12) | 0) >>> 0)) | 0; // 6de75b: mov ecx, dword ptr [edi + 0x12]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6de75e: lea eax, [eax + edx*2]
        R.edx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 6de761: lea edx, [eax + ecx + 0x91e2]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6de768: test edx, edx
        if (R.zf) { pc = 0x6de90c; continue; } // 6de76a: je 0x6de90c
        pc = 0x6de770; continue;
      case 0x6de770:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de770: mov eax, dword ptr [esi + 0x69]
        R.push(0x1f); // 6de773: push 0x1f
        R.push((R.eax >>> 0)); // 6de775: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de776: call 0x5431e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de77b: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6de77e: cmp al, 0xa
        if (R.cLE) { pc = 0x6de90c; continue; } // 6de780: jle 0x6de90c
        pc = 0x6de786; continue;
      case 0x6de786:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de786: mov ecx, dword ptr [esi + 0x69]
        R.push(0x1c); // 6de789: push 0x1c
        R.push((R.ecx >>> 0)); // 6de78b: push ecx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de78c: call 0x5431e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de791: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6de794: cmp al, 0xc
        if (R.cLE) { pc = 0x6de90c; continue; } // 6de796: jle 0x6de90c
        pc = 0x6de79c; continue;
      case 0x6de79c:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de79c: mov edx, dword ptr [esi + 0x69]
        R.push(0x13); // 6de79f: push 0x13
        R.push((R.edx >>> 0)); // 6de7a1: push edx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de7a2: call 0x5431e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de7a7: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6de7aa: cmp al, 0xa
        if (R.cLE) { pc = 0x6de90c; continue; } // 6de7ac: jle 0x6de90c
        pc = 0x6de7b2; continue;
      case 0x6de7b2:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de7b2: mov eax, dword ptr [esi + 0x69]
        R.push(0x1a); // 6de7b5: push 0x1a
        R.push((R.eax >>> 0)); // 6de7b7: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de7b8: call 0x5431e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de7bd: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6de7c0: cmp al, 0xa
        if (R.cLE) { pc = 0x6de90c; continue; } // 6de7c2: jle 0x6de90c
        pc = 0x6de7c8; continue;
      case 0x6de7c8:
        R.ecx = (R.m.u32(((R.edi + 0x1b) | 0) >>> 0)) | 0; // 6de7c8: mov ecx, dword ptr [edi + 0x1b]
        R.push(0xb); // 6de7cb: push 0xb
        R.push((R.ecx >>> 0)); // 6de7cd: push ecx
        R.call(0x543f30, { n: 2, thisEcx: false, calleeClean: false }); // 6de7ce: call 0x543f30
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6de7d3: mov edx, dword ptr [ebp + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6de7d6: mov cl, al
        R.ebx = (0x5) | 0; // 6de7d8: mov ebx, 5
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de7dd: add esp, 8
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6de7e0: mov eax, dword ptr [edx]
        R.edx = R.eax < 0 ? -1 : 0; // 6de7e2: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6de7e3: idiv ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x8, 8)) & 0xff) << 0)) | 0; // 6de7e5: add dl, 8
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6de7e8: cmp cl, dl
        if (R.cLE) { pc = 0x6de90c; continue; } // 6de7ea: jle 0x6de90c
        pc = 0x6de7f0; continue;
      case 0x6de7f0:
        R.eax = (R.m.u32(((R.ebp + 0x6d) | 0) >>> 0)) | 0; // 6de7f0: mov eax, dword ptr [ebp + 0x6d]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6de7f3: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 6de7f9: push 0x40d00000
        R.push(0x1); // 6de7fe: push 1
        R.push(0x6); // 6de800: push 6
        R.push((R.eax >>> 0)); // 6de802: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6de803: call 0x7c1e30
        R.ecx = (R.m.u32(((R.ebp + 0x6d) | 0) >>> 0)) | 0; // 6de808: mov ecx, dword ptr [ebp + 0x6d]
        R.push(0x40d00000); // 6de80b: push 0x40d00000
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6de810: fstp dword ptr [esp + 0x1c]
        R.push(0x2); // 6de814: push 2
        R.push(0x6); // 6de816: push 6
        R.push((R.ecx >>> 0)); // 6de818: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6de819: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6de81f: call 0x7c1e30
        R.edx = (R.m.u32(((R.ebp + 0x6d) | 0) >>> 0)) | 0; // 6de824: mov edx, dword ptr [ebp + 0x6d]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6de827: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6de82d: fstp dword ptr [esp + 0x28]
        R.push(0x40d00000); // 6de831: push 0x40d00000
        R.push((R.ebx >>> 0)); // 6de836: push ebx
        R.push(0x6); // 6de837: push 6
        R.push((R.edx >>> 0)); // 6de839: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6de83a: call 0x7c1e30
        R.m.wf32(((R.esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 6de83f: fstp dword ptr [esp + 0x34]
        R.fpush(0.0); // 6de843: fld dword ptr [0x968970]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6de849: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6de84d: fcomp dword ptr [0x9689a8]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6de853: mov dword ptr [esp + 0x20], 0
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6de85b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6de85d: test ah, 0x41
        if (!R.zf) { pc = 0x6de878; continue; } // 6de860: jne 0x6de878
        pc = 0x6de862; continue;
      case 0x6de862:
        R.fpop(); // 6de862: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6de864: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x18) | 0)); // 6de868: fdiv dword ptr [esp + 0x18]
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 6de86c: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x18) | 0)); // 6de870: fdiv dword ptr [esp + 0x18]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6de874: fstp dword ptr [esp + 0x20]
        pc = 0x6de878; continue;
      case 0x6de878:
        R.fcom(R.st[0], 0.35); R.fpop(); // 6de878: fcomp qword ptr [0x969510]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6de87e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6de880: test ah, 0x41
        if (R.zf) { pc = 0x6de896; continue; } // 6de883: je 0x6de896
        pc = 0x6de885; continue;
      case 0x6de885:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6de885: fld dword ptr [esp + 0x20]
        R.fcom(R.st[0], 0.4); R.fpop(); // 6de889: fcomp qword ptr [0x968e00]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6de88f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6de891: test ah, 0x41
        if (!R.zf) { pc = 0x6de90c; continue; } // 6de894: jne 0x6de90c
        pc = 0x6de896; continue;
      case 0x6de896:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6de896: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de898: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6de89d: test al, 0x20
        if (!R.zf) { pc = 0x6de8ac; continue; } // 6de89f: jne 0x6de8ac
        pc = 0x6de8a1; continue;
      case 0x6de8a1:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6de8a1: mov ecx, ebp
        R.call(0x717450, { n: 0, thisEcx: true, calleeClean: false }); // 6de8a3: call 0x717450
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6de8a8: test al, 0x20
        if (R.zf) { pc = 0x6de8e0; continue; } // 6de8aa: je 0x6de8e0
        pc = 0x6de8ac; continue;
      case 0x6de8ac:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6de8ac: mov eax, dword ptr [esi + 0x6d]
        R.sub(R.m.u8(((R.eax + 0x12) | 0) >>> 0), 0x14, 8); // 6de8af: cmp byte ptr [eax + 0x12], 0x14
        if (R.zf) { pc = 0x6de8bb; continue; } // 6de8b3: je 0x6de8bb
        pc = 0x6de8b5; continue;
      case 0x6de8b5:
        R.sub(R.m.u8(((R.eax + 0x13) | 0) >>> 0), 0x14, 8); // 6de8b5: cmp byte ptr [eax + 0x13], 0x14
        if (!R.zf) { pc = 0x6de8e0; continue; } // 6de8b9: jne 0x6de8e0
        pc = 0x6de8bb; continue;
      case 0x6de8bb:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de8bb: mov eax, dword ptr [esi + 0x69]
        R.push(0x1a); // 6de8be: push 0x1a
        R.push((R.eax >>> 0)); // 6de8c0: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de8c1: call 0x5431e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de8c6: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xe, 8); // 6de8c9: cmp al, 0xe
        if (R.cLE) { pc = 0x6de8e0; continue; } // 6de8cb: jle 0x6de8e0
        pc = 0x6de8cd; continue;
      case 0x6de8cd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de8cd: mov cl, byte ptr [esi + 0x19]
        R.push(0x1); // 6de8d0: push 1
        R.push(0x208); // 6de8d2: push 0x208
        R.push((R.ecx >>> 0)); // 6de8d7: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6de8d8: mov ecx, dword ptr [edi + 0x2b]
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 6de8db: call 0x5b2ba0
        pc = 0x6de8e0; continue;
      case 0x6de8e0:
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6de8e0: mov edx, dword ptr [ebp + 0x69]
        pc = 0x6de8e3; continue;
      case 0x6de8e3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de8e3: mov al, byte ptr [esi + 0x19]
        R.push((R.edx >>> 0)); // 6de8e6: push edx
        R.push((R.eax >>> 0)); // 6de8e7: push eax
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6de8e8: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6de8ec: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6de8ef: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6de8f2: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6de8f4: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6de8f7: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.edi + 0x12) | 0) >>> 0)) | 0; // 6de8fa: mov ecx, dword ptr [edi + 0x12]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6de8fd: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 6de900: lea ecx, [eax + ecx + 0x91e2]
        pc = 0x6de907; continue;
      case 0x6de907:
        R.call(0x5b5910, { n: 2, thisEcx: true, calleeClean: true }); // 6de907: call 0x5b5910
        pc = 0x6de90c; continue;
      case 0x6de90c:
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6de90c: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 10.0; // 6de910: fmul qword ptr [0x9688b0]
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de916: mov edx, dword ptr [esi + 0x69]
        R.push(0x12); // 6de919: push 0x12
        R.push((R.edx >>> 0)); // 6de91b: push edx
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6de91c: fstp qword ptr [esp + 0x20]
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de920: call 0x5431e0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6de925: movsx eax, al
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6de928: mov dword ptr [esp + 0x3c], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de92c: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6de92f: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f64(((R.esp + 0x18) | 0))); R.fpop(); // 6de933: fcomp qword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6de937: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6de939: test ah, 1
        if (R.zf) { pc = 0x6de947; continue; } // 6de93c: je 0x6de947
        pc = 0x6de93e; continue;
      case 0x6de93e:
        R.push(0x0); // 6de93e: push 0
        R.push(0x10000000); // 6de940: push 0x10000000
        pc = 0x6de97a; continue; // 6de945: jmp 0x6de97a
      case 0x6de947:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de947: mov edx, dword ptr [esi + 0x69]
        R.push(0x12); // 6de94a: push 0x12
        R.push((R.edx >>> 0)); // 6de94c: push edx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de94d: call 0x5431e0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6de952: movsx eax, al
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6de955: mov dword ptr [esp + 0x3c], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de959: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6de95c: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6de960: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 13.0; // 6de964: fmul qword ptr [0x96d4d8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6de96a: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6de96c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6de96e: test ah, 1
        if (R.zf) { pc = 0x6de986; continue; } // 6de971: je 0x6de986
        pc = 0x6de973; continue;
      case 0x6de973:
        R.push(0x0); // 6de973: push 0
        R.push(0x20000000); // 6de975: push 0x20000000
        pc = 0x6de97a; continue;
      case 0x6de97a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6de97a: mov cl, byte ptr [esi + 0x19]
        R.push((R.ecx >>> 0)); // 6de97d: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6de97e: mov ecx, dword ptr [edi + 0x2b]
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6de981: call 0x5b5290
        pc = 0x6de986; continue;
      case 0x6de986:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de986: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de988: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6de98d: test al, 8
        if (!R.zf) { pc = 0x6de9ab; continue; } // 6de98f: jne 0x6de9ab
        pc = 0x6de991; continue;
      case 0x6de991:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de991: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de993: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6de998: test al, 0x10
        if (!R.zf) { pc = 0x6de9ab; continue; } // 6de99a: jne 0x6de9ab
        pc = 0x6de99c; continue;
      case 0x6de99c:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de99c: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de99e: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6de9a3: test al, 0x20
        if (R.zf) { pc = 0x6deb70; continue; } // 6de9a5: je 0x6deb70
        pc = 0x6de9ab; continue;
      case 0x6de9ab:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de9ab: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de9ad: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6de9b2: test al, 0x80
        if (!R.zf) { pc = 0x6deb70; continue; } // 6de9b4: jne 0x6deb70
        pc = 0x6de9ba; continue;
      case 0x6de9ba:
        R.ecx = ((R.esi >>> 0)) | 0; // 6de9ba: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6de9bc: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6de9c1: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6de9c6: test ax, ax
        if (!R.zf) { pc = 0x6deb70; continue; } // 6de9c9: jne 0x6deb70
        pc = 0x6de9cf; continue;
      case 0x6de9cf:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6de9cf: mov edx, dword ptr [esi + 0x69]
        R.push(0x2); // 6de9d2: push 2
        R.push((R.edx >>> 0)); // 6de9d4: push edx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6de9d5: call 0x5431e0
        R.ecx = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6de9da: mov ecx, dword ptr [edi + 0x1f]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6de9dd: add esp, 8
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6de9e0: movsx eax, al
        R.ecx = (((R.m.u8(((R.ecx + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6de9e3: movsx ecx, byte ptr [ecx + 0x1f]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6de9e7: mov dword ptr [esp + 0x34], eax
        R.eax = (0x66666667) | 0; // 6de9eb: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6de9f0: imul ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6de9f2: fild dword ptr [esp + 0x34]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6de9f6: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6de9f8: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6de9fa: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6de9fd: add edx, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6de9ff: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6dea03: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x18) | 0)); // 6dea07: fadd qword ptr [esp + 0x18]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6dea0b: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dea0d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dea0f: test ah, 0x41
        if (!R.zf) { pc = 0x6deb70; continue; } // 6dea12: jne 0x6deb70
        pc = 0x6dea18; continue;
      case 0x6dea18:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6dea18: mov ecx, dword ptr [esi + 0x69]
        R.push(0x1f); // 6dea1b: push 0x1f
        R.push((R.ecx >>> 0)); // 6dea1d: push ecx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6dea1e: call 0x5431e0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dea23: movsx edx, al
        R.eax = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6dea26: mov eax, dword ptr [edi + 0x1f]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 6dea29: mov dword ptr [esp + 0x3c], edx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6dea2d: fild dword ptr [esp + 0x3c]
        R.ecx = (((R.m.u8(((R.eax + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dea31: movsx ecx, byte ptr [eax + 0x1f]
        R.eax = (0x66666667) | 0; // 6dea35: mov eax, 0x66666667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6dea3a: add esp, 8
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6dea3d: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6dea3f: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 6dea41: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6dea43: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6dea46: add edx, ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6dea48: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6dea4c: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6dea50: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 5.0; // 6dea54: fmul qword ptr [0x9688a0]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6dea5a: faddp st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6dea5c: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dea5e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dea60: test ah, 0x41
        if (!R.zf) { pc = 0x6deadd; continue; } // 6dea63: jne 0x6deadd
        pc = 0x6dea65; continue;
      case 0x6dea65:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dea65: mov dl, byte ptr [esi + 0x19]
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6dea68: mov ecx, dword ptr [edi + 0x2b]
        R.push((R.edx >>> 0)); // 6dea6b: push edx
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 6dea6c: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6dea71: and eax, 0x200
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6dea76: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6dea78: or eax, ecx
        if (R.zf) { pc = 0x6deabe; continue; } // 6dea7a: je 0x6deabe
        pc = 0x6dea7c; continue;
      case 0x6dea7c:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6dea7c: mov ecx, dword ptr [edi + 0x2b]
        R.push(0x0); // 6dea7f: push 0
        R.logic(R.m.u8(((R.ecx + 0x584) | 0) >>> 0) & 0x20, 8); // 6dea81: test byte ptr [ecx + 0x584], 0x20
        if (R.zf) { pc = 0x6deaa4; continue; } // 6dea88: je 0x6deaa4
        pc = 0x6dea8a; continue;
      case 0x6dea8a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dea8a: mov al, byte ptr [esi + 0x19]
        R.push(0x400); // 6dea8d: push 0x400
        R.push((R.eax >>> 0)); // 6dea92: push eax
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6dea93: call 0x5b5290
        R.push(0x0); // 6dea98: push 0
        R.push(0x8000); // 6dea9a: push 0x8000
        pc = 0x6deb64; continue; // 6dea9f: jmp 0x6deb64
      case 0x6deaa4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6deaa4: mov dl, byte ptr [esi + 0x19]
        R.push(0x1000); // 6deaa7: push 0x1000
        R.push((R.edx >>> 0)); // 6deaac: push edx
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6deaad: call 0x5b5290
        R.push(0x0); // 6deab2: push 0
        R.push(0x8000); // 6deab4: push 0x8000
        pc = 0x6deb64; continue; // 6deab9: jmp 0x6deb64
      case 0x6deabe:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6deabe: mov al, byte ptr [esi + 0x19]
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6deac1: mov ecx, dword ptr [edi + 0x2b]
        R.push(0x0); // 6deac4: push 0
        R.push(0x1000); // 6deac6: push 0x1000
        R.push((R.eax >>> 0)); // 6deacb: push eax
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6deacc: call 0x5b5290
        R.push(0x0); // 6dead1: push 0
        R.push(0x8000); // 6dead3: push 0x8000
        pc = 0x6deb64; continue; // 6dead8: jmp 0x6deb64
      case 0x6deadd:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6deadd: mov edx, dword ptr [esi + 0x69]
        R.push(0x1f); // 6deae0: push 0x1f
        R.push((R.edx >>> 0)); // 6deae2: push edx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6deae3: call 0x5431e0
        R.ecx = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6deae8: mov ecx, dword ptr [edi + 0x1f]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6deaeb: add esp, 8
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6deaee: movsx eax, al
        R.ecx = (((R.m.u8(((R.ecx + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6deaf1: movsx ecx, byte ptr [ecx + 0x1f]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6deaf5: mov dword ptr [esp + 0x34], eax
        R.eax = (0x66666667) | 0; // 6deaf9: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6deafe: imul ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6deb00: fild dword ptr [esp + 0x34]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6deb04: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6deb06: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6deb08: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6deb0b: add edx, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6deb0d: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6deb11: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x18) | 0)); // 6deb15: fadd qword ptr [esp + 0x18]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6deb19: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6deb1b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6deb1d: test ah, 0x41
        if (!R.zf) { pc = 0x6deb70; continue; } // 6deb20: jne 0x6deb70
        pc = 0x6deb22; continue;
      case 0x6deb22:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6deb22: mov cl, byte ptr [esi + 0x19]
        R.push((R.ecx >>> 0)); // 6deb25: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6deb26: mov ecx, dword ptr [edi + 0x2b]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 6deb29: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6deb2e: and eax, 0x200
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6deb33: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6deb35: or eax, ecx
        if (R.zf) { pc = 0x6deb5d; continue; } // 6deb37: je 0x6deb5d
        pc = 0x6deb39; continue;
      case 0x6deb39:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6deb39: mov ecx, dword ptr [edi + 0x2b]
        R.push(0x0); // 6deb3c: push 0
        R.logic(R.m.u8(((R.ecx + 0x584) | 0) >>> 0) & 0x20, 8); // 6deb3e: test byte ptr [ecx + 0x584], 0x20
        if (R.zf) { pc = 0x6deb52; continue; } // 6deb45: je 0x6deb52
        pc = 0x6deb47; continue;
      case 0x6deb47:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6deb47: mov dl, byte ptr [esi + 0x19]
        R.push(0x400); // 6deb4a: push 0x400
        R.push((R.edx >>> 0)); // 6deb4f: push edx
        pc = 0x6deb6b; continue; // 6deb50: jmp 0x6deb6b
      case 0x6deb52:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6deb52: mov al, byte ptr [esi + 0x19]
        R.push(0x1000); // 6deb55: push 0x1000
        R.push((R.eax >>> 0)); // 6deb5a: push eax
        pc = 0x6deb6b; continue; // 6deb5b: jmp 0x6deb6b
      case 0x6deb5d:
        R.push(0x0); // 6deb5d: push 0
        R.push(0x1000); // 6deb5f: push 0x1000
        pc = 0x6deb64; continue;
      case 0x6deb64:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6deb64: mov cl, byte ptr [esi + 0x19]
        R.push((R.ecx >>> 0)); // 6deb67: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6deb68: mov ecx, dword ptr [edi + 0x2b]
        pc = 0x6deb6b; continue;
      case 0x6deb6b:
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6deb6b: call 0x5b5290
        pc = 0x6deb70; continue;
      case 0x6deb70:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6deb70: mov al, byte ptr [esi + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6deb73: test al, al
        if (R.zf) { pc = 0x6debb2; continue; } // 6deb75: je 0x6debb2
        pc = 0x6deb77; continue;
      case 0x6deb77:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6deb77: mov edx, dword ptr [esi + 0x69]
        R.push(0x2); // 6deb7a: push 2
        R.push((R.edx >>> 0)); // 6deb7c: push edx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6deb7d: call 0x5431e0
        R.edx = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6deb82: mov edx, dword ptr [edi + 0x1f]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6deb85: add esp, 8
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6deb88: movsx ecx, al
        R.eax = (((R.m.u8(((R.edx + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6deb8b: movsx eax, byte ptr [edx + 0x1f]
        R.edx = R.eax < 0 ? -1 : 0; // 6deb8f: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6deb90: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6deb93: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 6deb95: sar eax, 2
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 6deb98: add eax, 8
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6deb9b: cmp ecx, eax
        if (R.cLE) { pc = 0x6debb2; continue; } // 6deb9d: jle 0x6debb2
        pc = 0x6deb9f; continue;
      case 0x6deb9f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6deb9f: mov al, byte ptr [esi + 0x19]
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6deba2: mov ecx, dword ptr [edi + 0x2b]
        R.push(0x0); // 6deba5: push 0
        R.push(0x800); // 6deba7: push 0x800
        R.push((R.eax >>> 0)); // 6debac: push eax
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6debad: call 0x5b5290
        pc = 0x6debb2; continue;
      case 0x6debb2:
        R.ecx = ((R.esi >>> 0)) | 0; // 6debb2: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6debb4: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6debb9: test al, 8
        if (!R.zf) { pc = 0x6debe4; continue; } // 6debbb: jne 0x6debe4
        pc = 0x6debbd; continue;
      case 0x6debbd:
        R.ecx = ((R.esi >>> 0)) | 0; // 6debbd: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6debbf: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6debc4: test al, 0x10
        if (!R.zf) { pc = 0x6debe4; continue; } // 6debc6: jne 0x6debe4
        pc = 0x6debc8; continue;
      case 0x6debc8:
        R.ecx = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6debc8: mov ecx, dword ptr [edi + 0x1f]
        R.sub(R.m.u8(((R.ecx + 0xe) | 0) >>> 0), 0x10, 8); // 6debcb: cmp byte ptr [ecx + 0xe], 0x10
        if (R.cLE) { pc = 0x6ded2d; continue; } // 6debcf: jle 0x6ded2d
        pc = 0x6debd5; continue;
      case 0x6debd5:
        R.ecx = ((R.esi >>> 0)) | 0; // 6debd5: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6debd7: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6debdc: test al, 0x40
        if (R.zf) { pc = 0x6ded2d; continue; } // 6debde: je 0x6ded2d
        pc = 0x6debe4; continue;
      case 0x6debe4:
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6debe4: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 14.0; // 6debe8: fmul qword ptr [0x969558]
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6debee: mov edx, dword ptr [esi + 0x69]
        R.push(0x14); // 6debf1: push 0x14
        R.push((R.edx >>> 0)); // 6debf3: push edx
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6debf4: fstp qword ptr [esp + 0x30]
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6debf8: call 0x5431e0
        R.ecx = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6debfd: mov ecx, dword ptr [edi + 0x1f]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6dec00: add esp, 8
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dec03: movsx eax, al
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6dec06: mov dword ptr [esp + 0x34], eax
        R.eax = (((R.m.u8(((R.ecx + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dec0a: movsx eax, byte ptr [ecx + 0xe]
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6dec0e: fild dword ptr [esp + 0x34]
        R.edx = R.eax < 0 ? -1 : 0; // 6dec12: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6dec13: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6dec16: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 6dec18: sar eax, 2
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6dec1b: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6dec1f: fild dword ptr [esp + 0x34]
        R.st[0] = R.f64(((R.esp + 0x28) | 0)) - R.st[0]; // 6dec23: fsubr qword ptr [esp + 0x28]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6dec27: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dec29: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dec2b: test ah, 1
        if (R.zf) { pc = 0x6dec8e; continue; } // 6dec2e: je 0x6dec8e
        pc = 0x6dec30; continue;
      case 0x6dec30:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6dec30: mov edx, dword ptr [esi + 0x69]
        R.push(0xc); // 6dec33: push 0xc
        R.push((R.edx >>> 0)); // 6dec35: push edx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6dec36: call 0x5431e0
        R.ecx = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6dec3b: mov ecx, dword ptr [edi + 0x1f]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6dec3e: add esp, 8
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dec41: movsx eax, al
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6dec44: mov dword ptr [esp + 0x34], eax
        R.eax = (((R.m.u8(((R.ecx + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dec48: movsx eax, byte ptr [ecx + 0xe]
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6dec4c: fild dword ptr [esp + 0x34]
        R.edx = R.eax < 0 ? -1 : 0; // 6dec50: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6dec51: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6dec54: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 6dec56: sar eax, 2
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6dec59: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6dec5d: fild dword ptr [esp + 0x34]
        R.st[0] = R.f64(((R.esp + 0x28) | 0)) - R.st[0]; // 6dec61: fsubr qword ptr [esp + 0x28]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6dec65: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dec67: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dec69: test ah, 1
        if (R.zf) { pc = 0x6dec8e; continue; } // 6dec6c: je 0x6dec8e
        pc = 0x6dec6e; continue;
      case 0x6dec6e:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6dec6e: fld dword ptr [esi + 0x4d]
        R.fcom(R.st[0], 8000.0); R.fpop(); // 6dec71: fcomp dword ptr [0x96d308]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dec77: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dec79: test ah, 0x41
        if (!R.zf) { pc = 0x6dec8e; continue; } // 6dec7c: jne 0x6dec8e
        pc = 0x6dec7e; continue;
      case 0x6dec7e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dec7e: mov dl, byte ptr [esi + 0x19]
        R.push(0x0); // 6dec81: push 0
        R.push(0x800000); // 6dec83: push 0x800000
        R.push((R.edx >>> 0)); // 6dec88: push edx
        pc = 0x6ded25; continue; // 6dec89: jmp 0x6ded25
      case 0x6dec8e:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6dec8e: mov eax, dword ptr [esi + 0x69]
        R.push(0x14); // 6dec91: push 0x14
        R.push((R.eax >>> 0)); // 6dec93: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6dec94: call 0x5431e0
        R.edx = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6dec99: mov edx, dword ptr [edi + 0x1f]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6dec9c: add esp, 8
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dec9f: movsx ecx, al
        R.eax = (((R.m.u8(((R.edx + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6deca2: movsx eax, byte ptr [edx + 0xe]
        R.edx = R.eax < 0 ? -1 : 0; // 6deca6: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6deca7: and edx, 3
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6decaa: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6decae: fild dword ptr [esp + 0x34]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6decb2: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 6decb4: sar eax, 2
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6decb7: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6decbb: fild dword ptr [esp + 0x34]
        R.st[0] = R.f64(((R.esp + 0x18) | 0)) - R.st[0]; // 6decbf: fsubr qword ptr [esp + 0x18]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6decc3: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6decc5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6decc7: test ah, 0x41
        if (!R.zf) { pc = 0x6ded0a; continue; } // 6decca: jne 0x6ded0a
        pc = 0x6deccc; continue;
      case 0x6deccc:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6deccc: mov eax, dword ptr [esi + 0x69]
        R.push(0xc); // 6deccf: push 0xc
        R.push((R.eax >>> 0)); // 6decd1: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6decd2: call 0x5431e0
        R.edx = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6decd7: mov edx, dword ptr [edi + 0x1f]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6decda: add esp, 8
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6decdd: movsx ecx, al
        R.eax = (((R.m.u8(((R.edx + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dece0: movsx eax, byte ptr [edx + 0xe]
        R.edx = R.eax < 0 ? -1 : 0; // 6dece4: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6dece5: and edx, 3
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6dece8: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6decec: fild dword ptr [esp + 0x34]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6decf0: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 6decf2: sar eax, 2
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6decf5: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6decf9: fild dword ptr [esp + 0x34]
        R.st[0] = R.f64(((R.esp + 0x18) | 0)) - R.st[0]; // 6decfd: fsubr qword ptr [esp + 0x18]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6ded01: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ded03: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ded05: test ah, 1
        if (!R.zf) { pc = 0x6ded1a; continue; } // 6ded08: jne 0x6ded1a
        pc = 0x6ded0a; continue;
      case 0x6ded0a:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6ded0a: fld dword ptr [esi + 0x4d]
        R.fcom(R.st[0], 8000.0); R.fpop(); // 6ded0d: fcomp dword ptr [0x96d308]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ded13: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ded15: test ah, 1
        if (R.zf) { pc = 0x6ded2d; continue; } // 6ded18: je 0x6ded2d
        pc = 0x6ded1a; continue;
      case 0x6ded1a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ded1a: mov al, byte ptr [esi + 0x19]
        R.push(0x0); // 6ded1d: push 0
        R.push(0x400000); // 6ded1f: push 0x400000
        R.push((R.eax >>> 0)); // 6ded24: push eax
        pc = 0x6ded25; continue;
      case 0x6ded25:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6ded25: mov ecx, dword ptr [edi + 0x2b]
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6ded28: call 0x5b5290
        pc = 0x6ded2d; continue;
      case 0x6ded2d:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ded2d: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ded2f: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6ded34: test al, 0x10
        if (!R.zf) { pc = 0x6ded7e; continue; } // 6ded36: jne 0x6ded7e
        pc = 0x6ded38; continue;
      case 0x6ded38:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ded38: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ded3a: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6ded3f: test al, 0x20
        if (!R.zf) { pc = 0x6ded7e; continue; } // 6ded41: jne 0x6ded7e
        pc = 0x6ded43; continue;
      case 0x6ded43:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ded43: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ded45: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6ded4a: test al, 0x40
        if (!R.zf) { pc = 0x6ded7e; continue; } // 6ded4c: jne 0x6ded7e
        pc = 0x6ded4e; continue;
      case 0x6ded4e:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ded4e: mov ecx, dword ptr [esi + 0x69]
        R.push(0xb); // 6ded51: push 0xb
        R.push((R.ecx >>> 0)); // 6ded53: push ecx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6ded54: call 0x5431e0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ded59: movsx edx, al
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 6ded5c: mov dword ptr [esp + 0x3c], edx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ded60: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ded63: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6ded67: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 16.0; // 6ded6b: fmul qword ptr [0x969508]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6ded71: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ded73: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ded75: test ah, 1
        if (R.zf) { pc = 0x6dee04; continue; } // 6ded78: je 0x6dee04
        pc = 0x6ded7e; continue;
      case 0x6ded7e:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ded7e: mov eax, dword ptr [esi + 0x69]
        R.push(0xb); // 6ded81: push 0xb
        R.push((R.eax >>> 0)); // 6ded83: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6ded84: call 0x5431e0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ded89: movsx ecx, al
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6ded8c: mov dword ptr [esp + 0x3c], ecx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ded90: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ded93: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6ded97: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 14.0; // 6ded9b: fmul qword ptr [0x969558]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6deda1: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6deda3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6deda5: test ah, 1
        if (!R.zf) { pc = 0x6dee67; continue; } // 6deda8: jne 0x6dee67
        pc = 0x6dedae; continue;
      case 0x6dedae:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6dedae: mov edx, dword ptr [esi + 0x69]
        R.push(0x15); // 6dedb1: push 0x15
        R.push((R.edx >>> 0)); // 6dedb3: push edx
        R.call(0x5431e0, { n: 0, thisEcx: false, calleeClean: false }); // 6dedb4: call 0x5431e0
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dedb9: movsx ebx, al
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6dedbc: mov eax, dword ptr [esi + 0x69]
        R.push(0xb); // 6dedbf: push 0xb
        R.push((R.eax >>> 0)); // 6dedc1: push eax
        R.call(0x5431e0, { n: 4, thisEcx: false, calleeClean: false }); // 6dedc2: call 0x5431e0
        R.edx = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6dedc7: mov edx, dword ptr [edi + 0x1f]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6dedca: add esp, 0x10
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dedcd: movsx ecx, al
        R.eax = (((R.m.u8(((R.edx + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dedd0: movsx eax, byte ptr [edx + 0xe]
        R.edx = R.eax < 0 ? -1 : 0; // 6dedd4: cdq 
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6dedd5: add ebx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6dedd7: and edx, 3
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 6dedda: mov dword ptr [esp + 0x34], ebx
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6dedde: add eax, edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6dede0: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6dede4: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 34.0; // 6dede8: fmul qword ptr [0x968df8]
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 6dedee: sar eax, 2
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6dedf1: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6dedf5: fild dword ptr [esp + 0x34]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6dedf9: fsubp st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6dedfb: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dedfd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dedff: test ah, 1
        if (!R.zf) { pc = 0x6dee67; continue; } // 6dee02: jne 0x6dee67
        pc = 0x6dee04; continue;
      case 0x6dee04:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6dee04: mov eax, dword ptr [esi + 0x69]
        R.push(0x15); // 6dee07: push 0x15
        R.push((R.eax >>> 0)); // 6dee09: push eax
        R.call(0x5431e0, { n: 0, thisEcx: false, calleeClean: false }); // 6dee0a: call 0x5431e0
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6dee0f: mov ecx, dword ptr [esi + 0x69]
        R.push(0xb); // 6dee12: push 0xb
        R.push((R.ecx >>> 0)); // 6dee14: push ecx
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dee15: movsx ebx, al
        R.call(0x5431e0, { n: 4, thisEcx: false, calleeClean: false }); // 6dee18: call 0x5431e0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dee1d: movsx edx, al
        R.eax = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 6dee20: mov eax, dword ptr [edi + 0x1f]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6dee23: add ebx, edx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebx >>> 0)); // 6dee25: mov dword ptr [esp + 0x44], ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6dee29: add esp, 0x10
        R.eax = (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dee2c: movsx eax, byte ptr [eax + 0xe]
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6dee30: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6dee34: fld qword ptr [esp + 0x38]
        R.edx = R.eax < 0 ? -1 : 0; // 6dee38: cdq 
        R.st[0] = R.st[0] * 25.0; // 6dee39: fmul qword ptr [0x968890]
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6dee3f: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6dee42: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 6dee44: sar eax, 2
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6dee47: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6dee4b: fild dword ptr [esp + 0x34]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6dee4f: fsubp st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6dee51: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dee53: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dee55: test ah, 0x41
        if (!R.zf) { pc = 0x6dee7a; continue; } // 6dee58: jne 0x6dee7a
        pc = 0x6dee5a; continue;
      case 0x6dee5a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dee5a: mov cl, byte ptr [esi + 0x19]
        R.push(0x0); // 6dee5d: push 0
        R.push(0x1000000); // 6dee5f: push 0x1000000
        R.push((R.ecx >>> 0)); // 6dee64: push ecx
        pc = 0x6dee72; continue; // 6dee65: jmp 0x6dee72
      case 0x6dee67:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dee67: mov dl, byte ptr [esi + 0x19]
        R.push(0x0); // 6dee6a: push 0
        R.push(0x2000000); // 6dee6c: push 0x2000000
        R.push((R.edx >>> 0)); // 6dee71: push edx
        pc = 0x6dee72; continue;
      case 0x6dee72:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6dee72: mov ecx, dword ptr [edi + 0x2b]
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6dee75: call 0x5b5290
        pc = 0x6dee7a; continue;
      case 0x6dee7a:
        R.ecx = ((R.esi >>> 0)) | 0; // 6dee7a: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6dee7c: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6dee81: test al, 0x10
        if (R.zf) { pc = 0x6deeee; continue; } // 6dee83: je 0x6deeee
        pc = 0x6dee85; continue;
      case 0x6dee85:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6dee85: mov eax, dword ptr [esi + 0x6d]
        R.sub(R.m.u8(((R.eax + 0x1a) | 0) >>> 0), 0xc, 8); // 6dee88: cmp byte ptr [eax + 0x1a], 0xc
        if (R.cLE) { pc = 0x6deeee; continue; } // 6dee8c: jle 0x6deeee
        pc = 0x6dee8e; continue;
      case 0x6dee8e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dee8e: mov cl, byte ptr [eax + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dee91: mov dl, byte ptr [eax + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6dee94: cmp cl, dl
        if (R.cL) { pc = 0x6deeee; continue; } // 6dee96: jl 0x6deeee
        pc = 0x6dee98; continue;
      case 0x6dee98:
        R.ecx = ((R.esi >>> 0)) | 0; // 6dee98: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6dee9a: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6dee9f: test al, 0x80
        if (R.zf) { pc = 0x6deebd; continue; } // 6deea1: je 0x6deebd
        pc = 0x6deea3; continue;
      case 0x6deea3:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6deea3: mov eax, dword ptr [esi + 0x6d]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6deea6: mov dl, byte ptr [eax + 0x19]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6deea9: mov cl, byte ptr [eax + 0x18]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6deeac: cmp dl, cl
        if (R.cLE) { pc = 0x6deebd; continue; } // 6deeae: jle 0x6deebd
        pc = 0x6deeb0; continue;
      case 0x6deeb0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6deeb0: mov al, byte ptr [esi + 0x19]
        R.push(0x1); // 6deeb3: push 1
        R.push(0x120); // 6deeb5: push 0x120
        R.push((R.eax >>> 0)); // 6deeba: push eax
        pc = 0x6deee6; continue; // 6deebb: jmp 0x6deee6
      case 0x6deebd:
        R.ecx = ((R.esi >>> 0)) | 0; // 6deebd: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6deebf: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6deec4: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6deec9: test ax, ax
        if (R.zf) { pc = 0x6deeee; continue; } // 6deecc: je 0x6deeee
        pc = 0x6deece; continue;
      case 0x6deece:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6deece: mov eax, dword ptr [esi + 0x6d]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6deed1: mov cl, byte ptr [eax + 0x19]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6deed4: mov dl, byte ptr [eax + 0x17]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6deed7: cmp cl, dl
        if (R.cLE) { pc = 0x6deeee; continue; } // 6deed9: jle 0x6deeee
        pc = 0x6deedb; continue;
      case 0x6deedb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6deedb: mov dl, byte ptr [esi + 0x19]
        R.push(0x1); // 6deede: push 1
        R.push(0x420); // 6deee0: push 0x420
        R.push((R.edx >>> 0)); // 6deee5: push edx
        pc = 0x6deee6; continue;
      case 0x6deee6:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6deee6: mov ecx, dword ptr [edi + 0x2b]
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 6deee9: call 0x5b2ba0
        pc = 0x6deeee; continue;
      case 0x6deeee:
        R.ecx = ((R.esi >>> 0)) | 0; // 6deeee: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6deef0: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6deef5: test al, 0x40
        if (R.zf) { pc = 0x6def53; continue; } // 6deef7: je 0x6def53
        pc = 0x6deef9; continue;
      case 0x6deef9:
        R.ecx = ((R.esi >>> 0)) | 0; // 6deef9: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6deefb: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6def00: test al, 0x80
        if (!R.zf) { pc = 0x6def53; continue; } // 6def02: jne 0x6def53
        pc = 0x6def04; continue;
      case 0x6def04:
        R.ecx = ((R.esi >>> 0)) | 0; // 6def04: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6def06: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6def0b: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6def10: test ax, ax
        if (!R.zf) { pc = 0x6def53; continue; } // 6def13: jne 0x6def53
        pc = 0x6def15; continue;
      case 0x6def15:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6def15: mov eax, dword ptr [esi + 0x69]
        R.push(0x1b); // 6def18: push 0x1b
        R.push((R.eax >>> 0)); // 6def1a: push eax
        R.call(0x5431e0, { n: 0, thisEcx: false, calleeClean: false }); // 6def1b: call 0x5431e0
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6def20: mov ecx, dword ptr [esi + 0x69]
        R.push(0x15); // 6def23: push 0x15
        R.push((R.ecx >>> 0)); // 6def25: push ecx
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6def26: movsx ebx, al
        R.call(0x5431e0, { n: 0, thisEcx: false, calleeClean: false }); // 6def29: call 0x5431e0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6def2e: movsx edx, al
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6def31: mov eax, dword ptr [esi + 0x69]
        R.push(0x14); // 6def34: push 0x14
        R.push((R.eax >>> 0)); // 6def36: push eax
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6def37: sub ebx, edx
        R.call(0x5431e0, { n: 6, thisEcx: false, calleeClean: false }); // 6def39: call 0x5431e0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6def3e: movsx ecx, al
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6def41: sub ebx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6def43: add esp, 0x18
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6def46: test ebx, ebx
        if (R.cLE) { pc = 0x6def53; continue; } // 6def48: jle 0x6def53
        pc = 0x6def4a; continue;
      case 0x6def4a:
        R.push(0x0); // 6def4a: push 0
        R.push(0x8000000); // 6def4c: push 0x8000000
        pc = 0x6def90; continue; // 6def51: jmp 0x6def90
      case 0x6def53:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6def53: mov eax, dword ptr [esi + 0x69]
        R.push(0x1b); // 6def56: push 0x1b
        R.push((R.eax >>> 0)); // 6def58: push eax
        R.call(0x5431e0, { n: 0, thisEcx: false, calleeClean: false }); // 6def59: call 0x5431e0
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6def5e: mov ecx, dword ptr [esi + 0x69]
        R.push(0x15); // 6def61: push 0x15
        R.push((R.ecx >>> 0)); // 6def63: push ecx
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6def64: movsx ebx, al
        R.call(0x5431e0, { n: 0, thisEcx: false, calleeClean: false }); // 6def67: call 0x5431e0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6def6c: movsx edx, al
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6def6f: mov eax, dword ptr [esi + 0x69]
        R.push(0x14); // 6def72: push 0x14
        R.push((R.eax >>> 0)); // 6def74: push eax
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6def75: sub ebx, edx
        R.call(0x5431e0, { n: 6, thisEcx: false, calleeClean: false }); // 6def77: call 0x5431e0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6def7c: movsx ecx, al
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6def7f: sub ebx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6def81: add esp, 0x18
        R.sub((R.ebx >>> 0), 0xfffffffb, 32); // 6def84: cmp ebx, -5
        if (!R.cL) { pc = 0x6def9c; continue; } // 6def87: jge 0x6def9c
        pc = 0x6def89; continue;
      case 0x6def89:
        R.push(0x0); // 6def89: push 0
        R.push(0x4000000); // 6def8b: push 0x4000000
        pc = 0x6def90; continue;
      case 0x6def90:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6def90: mov dl, byte ptr [esi + 0x19]
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6def93: mov ecx, dword ptr [edi + 0x2b]
        R.push((R.edx >>> 0)); // 6def96: push edx
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6def97: call 0x5b5290
        pc = 0x6def9c; continue;
      case 0x6def9c:
        R.ecx = ((R.esi >>> 0)) | 0; // 6def9c: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6def9e: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6defa3: test al, 0x80
        if (!R.zf) { pc = 0x6df049; continue; } // 6defa5: jne 0x6df049
        pc = 0x6defab; continue;
      case 0x6defab:
        R.ecx = ((R.esi >>> 0)) | 0; // 6defab: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6defad: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6defb2: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6defb7: test ax, ax
        if (!R.zf) { pc = 0x6df049; continue; } // 6defba: jne 0x6df049
        pc = 0x6defc0; continue;
      case 0x6defc0:
        R.eax = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6defc0: movsx eax, byte ptr [esp + 0x17]
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6defc5: mov ecx, dword ptr [esi + 0x69]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6defc8: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6defcc: fild dword ptr [esp + 0x34]
        R.push(0x8); // 6defd0: push 8
        R.push((R.ecx >>> 0)); // 6defd2: push ecx
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6defd3: fstp qword ptr [esp + 0x30]
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6defd7: call 0x5431e0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6defdc: movsx edx, al
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 6defdf: mov dword ptr [esp + 0x3c], edx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6defe3: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6defe6: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6defea: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 16.0; // 6defee: fmul qword ptr [0x969508]
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x28) | 0)); // 6deff4: fsub qword ptr [esp + 0x28]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6deff8: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6deffa: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6deffc: test ah, 1
        if (R.zf) { pc = 0x6df00e; continue; } // 6defff: je 0x6df00e
        pc = 0x6df001; continue;
      case 0x6df001:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df001: mov al, byte ptr [esi + 0x19]
        R.push(0x4); // 6df004: push 4
        R.push(0x0); // 6df006: push 0
        R.push((R.eax >>> 0)); // 6df008: push eax
        pc = 0x6df179; continue; // 6df009: jmp 0x6df179
      case 0x6df00e:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df00e: mov ecx, dword ptr [esi + 0x69]
        R.push(0x8); // 6df011: push 8
        R.push((R.ecx >>> 0)); // 6df013: push ecx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6df014: call 0x5431e0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df019: movsx edx, al
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 6df01c: mov dword ptr [esp + 0x3c], edx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6df020: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6df023: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x18) | 0))); // 6df027: fld qword ptr [esp + 0x18]
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x28) | 0)); // 6df02b: fsub qword ptr [esp + 0x28]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6df02f: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6df031: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6df033: test ah, 0x41
        if (!R.zf) { pc = 0x6df181; continue; } // 6df036: jne 0x6df181
        pc = 0x6df03c; continue;
      case 0x6df03c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df03c: mov al, byte ptr [esi + 0x19]
        R.push(0x8); // 6df03f: push 8
        R.push(0x0); // 6df041: push 0
        R.push((R.eax >>> 0)); // 6df043: push eax
        pc = 0x6df179; continue; // 6df044: jmp 0x6df179
      case 0x6df049:
        R.ecx = ((R.esi >>> 0)) | 0; // 6df049: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6df04b: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6df050: test al, 8
        if (!R.zf) { pc = 0x6df102; continue; } // 6df052: jne 0x6df102
        pc = 0x6df058; continue;
      case 0x6df058:
        R.ecx = ((R.esi >>> 0)) | 0; // 6df058: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6df05a: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6df05f: test al, 0x10
        if (!R.zf) { pc = 0x6df102; continue; } // 6df061: jne 0x6df102
        pc = 0x6df067; continue;
      case 0x6df067:
        R.ecx = ((R.esi >>> 0)) | 0; // 6df067: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6df069: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6df06e: test al, 0x20
        if (!R.zf) { pc = 0x6df102; continue; } // 6df070: jne 0x6df102
        pc = 0x6df076; continue;
      case 0x6df076:
        R.ecx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6df076: movsx ecx, byte ptr [esp + 0x17]
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df07b: mov edx, dword ptr [esi + 0x69]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6df07e: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6df082: fild dword ptr [esp + 0x34]
        R.push(0x8); // 6df086: push 8
        R.push((R.edx >>> 0)); // 6df088: push edx
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6df089: fstp qword ptr [esp + 0x30]
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6df08d: call 0x5431e0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df092: movsx eax, al
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6df095: mov dword ptr [esp + 0x3c], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6df099: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6df09c: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6df0a0: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 13.0; // 6df0a4: fmul qword ptr [0x96d4d8]
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x28) | 0)); // 6df0aa: fsub qword ptr [esp + 0x28]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6df0ae: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6df0b0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6df0b2: test ah, 1
        if (R.zf) { pc = 0x6df0c4; continue; } // 6df0b5: je 0x6df0c4
        pc = 0x6df0b7; continue;
      case 0x6df0b7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df0b7: mov cl, byte ptr [esi + 0x19]
        R.push(0x4); // 6df0ba: push 4
        R.push(0x0); // 6df0bc: push 0
        R.push((R.ecx >>> 0)); // 6df0be: push ecx
        pc = 0x6df179; continue; // 6df0bf: jmp 0x6df179
      case 0x6df0c4:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df0c4: mov edx, dword ptr [esi + 0x69]
        R.push(0x8); // 6df0c7: push 8
        R.push((R.edx >>> 0)); // 6df0c9: push edx
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6df0ca: call 0x5431e0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df0cf: movsx eax, al
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6df0d2: mov dword ptr [esp + 0x3c], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6df0d6: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6df0d9: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6df0dd: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 7.0; // 6df0e1: fmul qword ptr [0x968988]
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x28) | 0)); // 6df0e7: fsub qword ptr [esp + 0x28]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6df0eb: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6df0ed: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6df0ef: test ah, 0x41
        if (!R.zf) { pc = 0x6df181; continue; } // 6df0f2: jne 0x6df181
        pc = 0x6df0f8; continue;
      case 0x6df0f8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df0f8: mov cl, byte ptr [esi + 0x19]
        R.push(0x8); // 6df0fb: push 8
        R.push(0x0); // 6df0fd: push 0
        R.push((R.ecx >>> 0)); // 6df0ff: push ecx
        pc = 0x6df179; continue; // 6df100: jmp 0x6df179
      case 0x6df102:
        R.edx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6df102: movsx edx, byte ptr [esp + 0x17]
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df107: mov eax, dword ptr [esi + 0x69]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6df10a: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6df10e: fild dword ptr [esp + 0x34]
        R.push(0x8); // 6df112: push 8
        R.push((R.eax >>> 0)); // 6df114: push eax
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6df115: fstp qword ptr [esp + 0x30]
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6df119: call 0x5431e0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df11e: movsx ecx, al
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6df121: mov dword ptr [esp + 0x3c], ecx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6df125: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6df128: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x18) | 0))); // 6df12c: fld qword ptr [esp + 0x18]
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x28) | 0)); // 6df130: fsub qword ptr [esp + 0x28]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6df134: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6df136: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6df138: test ah, 1
        if (R.zf) { pc = 0x6df141; continue; } // 6df13b: je 0x6df141
        pc = 0x6df13d; continue;
      case 0x6df13d:
        R.push(0x4); // 6df13d: push 4
        pc = 0x6df173; continue; // 6df13f: jmp 0x6df173
      case 0x6df141:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df141: mov eax, dword ptr [esi + 0x69]
        R.push(0x8); // 6df144: push 8
        R.push((R.eax >>> 0)); // 6df146: push eax
        R.call(0x5431e0, { n: 2, thisEcx: false, calleeClean: false }); // 6df147: call 0x5431e0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df14c: movsx ecx, al
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6df14f: mov dword ptr [esp + 0x3c], ecx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6df153: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6df156: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6df15a: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 5.0; // 6df15e: fmul qword ptr [0x9688a0]
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x28) | 0)); // 6df164: fsub qword ptr [esp + 0x28]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6df168: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6df16a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6df16c: test ah, 0x41
        if (!R.zf) { pc = 0x6df181; continue; } // 6df16f: jne 0x6df181
        pc = 0x6df171; continue;
      case 0x6df171:
        R.push(0x8); // 6df171: push 8
        pc = 0x6df173; continue;
      case 0x6df173:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df173: mov dl, byte ptr [esi + 0x19]
        R.push(0x0); // 6df176: push 0
        R.push((R.edx >>> 0)); // 6df178: push edx
        pc = 0x6df179; continue;
      case 0x6df179:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6df179: mov ecx, dword ptr [edi + 0x2b]
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6df17c: call 0x5b5290
        pc = 0x6df181; continue;
      case 0x6df181:
        R.ecx = ((R.esi >>> 0)) | 0; // 6df181: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6df183: call 0x717410
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6df188: movsx eax, ax
        R.sub((R.eax >>> 0), 0x210, 32); // 6df18b: cmp eax, 0x210
        if (!R.cLE) { pc = 0x6df1e5; continue; } // 6df190: jg 0x6df1e5
        pc = 0x6df192; continue;
      case 0x6df192:
        if (R.zf) { pc = 0x6df2b4; continue; } // 6df192: je 0x6df2b4
        pc = 0x6df198; continue;
      case 0x6df198:
        R.sub((R.eax >>> 0), 0x110, 32); // 6df198: cmp eax, 0x110
        if (!R.cLE) { pc = 0x6df1c4; continue; } // 6df19d: jg 0x6df1c4
        pc = 0x6df19f; continue;
      case 0x6df19f:
        if (R.zf) { pc = 0x6df2b4; continue; } // 6df19f: je 0x6df2b4
        pc = 0x6df1a5; continue;
      case 0x6df1a5:
        R.eax = (R.sub((R.eax >>> 0), 0x90, 32)) | 0; // 6df1a5: sub eax, 0x90
        if (R.zf) { pc = 0x6df2fa; continue; } // 6df1aa: je 0x6df2fa
        pc = 0x6df1b0; continue;
      case 0x6df1b0:
        R.eax = (R.sub((R.eax >>> 0), 0x10, 32)) | 0; // 6df1b0: sub eax, 0x10
        if (R.zf) { pc = 0x6df2b4; continue; } // 6df1b3: je 0x6df2b4
        pc = 0x6df1b9; continue;
      case 0x6df1b9:
        R.eax = (R.sub((R.eax >>> 0), 0x68, 32)) | 0; // 6df1b9: sub eax, 0x68
        if (R.zf) { pc = 0x6df2fa; continue; } // 6df1bc: je 0x6df2fa
        pc = 0x6df1c2; continue;
      case 0x6df1c2:
        pc = 0x6df227; continue; // 6df1c2: jmp 0x6df227
      case 0x6df1c4:
        R.eax = (R.sub((R.eax >>> 0), 0x120, 32)) | 0; // 6df1c4: sub eax, 0x120
        if (R.zf) { pc = 0x6df2b4; continue; } // 6df1c9: je 0x6df2b4
        pc = 0x6df1cf; continue;
      case 0x6df1cf:
        R.eax = (R.sub((R.eax >>> 0), 0xe2, 32)) | 0; // 6df1cf: sub eax, 0xe2
        if (R.zf) { pc = 0x6df2fa; continue; } // 6df1d4: je 0x6df2fa
        pc = 0x6df1da; continue;
      case 0x6df1da:
        R.eax = (R.sub((R.eax >>> 0), 0x6, 32)) | 0; // 6df1da: sub eax, 6
        if (R.zf) { pc = 0x6df2fa; continue; } // 6df1dd: je 0x6df2fa
        pc = 0x6df1e3; continue;
      case 0x6df1e3:
        pc = 0x6df227; continue; // 6df1e3: jmp 0x6df227
      case 0x6df1e5:
        R.sub((R.eax >>> 0), 0x420, 32); // 6df1e5: cmp eax, 0x420
        if (!R.cLE) { pc = 0x6df213; continue; } // 6df1ea: jg 0x6df213
        pc = 0x6df1ec; continue;
      case 0x6df1ec:
        if (R.zf) { pc = 0x6df2b4; continue; } // 6df1ec: je 0x6df2b4
        pc = 0x6df1f2; continue;
      case 0x6df1f2:
        R.eax = (R.sub((R.eax >>> 0), 0x220, 32)) | 0; // 6df1f2: sub eax, 0x220
        if (R.zf) { pc = 0x6df2b4; continue; } // 6df1f7: je 0x6df2b4
        pc = 0x6df1fd; continue;
      case 0x6df1fd:
        R.eax = (R.sub((R.eax >>> 0), 0x1e8, 32)) | 0; // 6df1fd: sub eax, 0x1e8
        if (R.zf) { pc = 0x6df2fa; continue; } // 6df202: je 0x6df2fa
        pc = 0x6df208; continue;
      case 0x6df208:
        R.eax = (R.sub((R.eax >>> 0), 0x8, 32)) | 0; // 6df208: sub eax, 8
        if (R.zf) { pc = 0x6df2b4; continue; } // 6df20b: je 0x6df2b4
        pc = 0x6df211; continue;
      case 0x6df211:
        pc = 0x6df227; continue; // 6df211: jmp 0x6df227
      case 0x6df213:
        R.eax = (R.sub((R.eax >>> 0), 0x810, 32)) | 0; // 6df213: sub eax, 0x810
        if (R.zf) { pc = 0x6df2fa; continue; } // 6df218: je 0x6df2fa
        pc = 0x6df21e; continue;
      case 0x6df21e:
        R.eax = (R.sub((R.eax >>> 0), 0x10, 32)) | 0; // 6df21e: sub eax, 0x10
        if (R.zf) { pc = 0x6df2b4; continue; } // 6df221: je 0x6df2b4
        pc = 0x6df227; continue;
      case 0x6df227:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df227: mov eax, dword ptr [esi + 0x69]
        R.push(0x16); // 6df22a: push 0x16
        R.push((R.eax >>> 0)); // 6df22c: push eax
        R.call(0x5431e0, { n: 0, thisEcx: false, calleeClean: false }); // 6df22d: call 0x5431e0
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df232: mov ecx, dword ptr [esi + 0x69]
        R.push(0x7); // 6df235: push 7
        R.push((R.ecx >>> 0)); // 6df237: push ecx
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df238: movsx ebx, al
        R.call(0x5431e0, { n: 4, thisEcx: false, calleeClean: false }); // 6df23b: call 0x5431e0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df240: movsx edx, al
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6df243: add ebx, edx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6df245: add esp, 0x10
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 6df248: mov dword ptr [esp + 0x34], ebx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6df24c: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6df250: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 31.0; // 6df254: fmul qword ptr [0x968df0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6df25a: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6df25c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6df25e: test ah, 1
        if (!R.zf) { pc = 0x6df336; continue; } // 6df261: jne 0x6df336
        pc = 0x6df267; continue;
      case 0x6df267:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df267: mov ecx, dword ptr [esi + 0x69]
        R.push(0x16); // 6df26a: push 0x16
        R.push((R.ecx >>> 0)); // 6df26c: push ecx
        R.call(0x5431e0, { n: 0, thisEcx: false, calleeClean: false }); // 6df26d: call 0x5431e0
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df272: mov edx, dword ptr [esi + 0x69]
        R.push(0x7); // 6df275: push 7
        R.push((R.edx >>> 0)); // 6df277: push edx
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df278: movsx ebx, al
        R.call(0x5431e0, { n: 4, thisEcx: false, calleeClean: false }); // 6df27b: call 0x5431e0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df280: movsx eax, al
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6df283: add ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6df285: add esp, 0x10
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 6df288: mov dword ptr [esp + 0x34], ebx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6df28c: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6df290: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 20.0; // 6df294: fmul qword ptr [0x968ea8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6df29a: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6df29c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6df29e: test ah, 0x41
        if (!R.zf) { pc = 0x6df346; continue; } // 6df2a1: jne 0x6df346
        pc = 0x6df2a7; continue;
      case 0x6df2a7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df2a7: mov cl, byte ptr [esi + 0x19]
        R.push(0x2); // 6df2aa: push 2
        R.push(0x0); // 6df2ac: push 0
        R.push((R.ecx >>> 0)); // 6df2ae: push ecx
        pc = 0x6df33e; continue; // 6df2af: jmp 0x6df33e
      case 0x6df2b4:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df2b4: mov edx, dword ptr [esi + 0x69]
        R.push(0x16); // 6df2b7: push 0x16
        R.push((R.edx >>> 0)); // 6df2b9: push edx
        R.call(0x5431e0, { n: 0, thisEcx: false, calleeClean: false }); // 6df2ba: call 0x5431e0
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df2bf: movsx ebx, al
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df2c2: mov eax, dword ptr [esi + 0x69]
        R.push(0x7); // 6df2c5: push 7
        R.push((R.eax >>> 0)); // 6df2c7: push eax
        R.call(0x5431e0, { n: 4, thisEcx: false, calleeClean: false }); // 6df2c8: call 0x5431e0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df2cd: movsx ecx, al
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6df2d0: add ebx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6df2d2: add esp, 0x10
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 6df2d5: mov dword ptr [esp + 0x34], ebx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6df2d9: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6df2dd: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 23.0; // 6df2e1: fmul qword ptr [0x96d4d0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6df2e7: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6df2e9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6df2eb: test ah, 1
        if (R.zf) { pc = 0x6df346; continue; } // 6df2ee: je 0x6df346
        pc = 0x6df2f0; continue;
      case 0x6df2f0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df2f0: mov dl, byte ptr [esi + 0x19]
        R.push(0x1); // 6df2f3: push 1
        R.push(0x0); // 6df2f5: push 0
        R.push((R.edx >>> 0)); // 6df2f7: push edx
        pc = 0x6df33e; continue; // 6df2f8: jmp 0x6df33e
      case 0x6df2fa:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df2fa: mov eax, dword ptr [esi + 0x69]
        R.push(0x16); // 6df2fd: push 0x16
        R.push((R.eax >>> 0)); // 6df2ff: push eax
        R.call(0x5431e0, { n: 0, thisEcx: false, calleeClean: false }); // 6df300: call 0x5431e0
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df305: mov ecx, dword ptr [esi + 0x69]
        R.push(0x7); // 6df308: push 7
        R.push((R.ecx >>> 0)); // 6df30a: push ecx
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df30b: movsx ebx, al
        R.call(0x5431e0, { n: 4, thisEcx: false, calleeClean: false }); // 6df30e: call 0x5431e0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df313: movsx edx, al
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6df316: add ebx, edx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6df318: add esp, 0x10
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 6df31b: mov dword ptr [esp + 0x34], ebx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6df31f: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6df323: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 27.0; // 6df327: fmul qword ptr [0x96d4c8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6df32d: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6df32f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6df331: test ah, 1
        if (R.zf) { pc = 0x6df346; continue; } // 6df334: je 0x6df346
        pc = 0x6df336; continue;
      case 0x6df336:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df336: mov al, byte ptr [esi + 0x19]
        R.push(0x1); // 6df339: push 1
        R.push(0x0); // 6df33b: push 0
        R.push((R.eax >>> 0)); // 6df33d: push eax
        pc = 0x6df33e; continue;
      case 0x6df33e:
        R.ecx = (R.m.u32(((R.edi + 0x2b) | 0) >>> 0)) | 0; // 6df33e: mov ecx, dword ptr [edi + 0x2b]
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6df341: call 0x5b5290
        pc = 0x6df346; continue;
      case 0x6df346:
        R.ecx = ((R.esi >>> 0)) | 0; // 6df346: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6df348: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6df34d: test al, 0x10
        if (!R.zf) { pc = 0x6df36b; continue; } // 6df34f: jne 0x6df36b
        pc = 0x6df351; continue;
      case 0x6df351:
        R.ecx = ((R.esi >>> 0)) | 0; // 6df351: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6df353: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6df358: test al, 8
        if (!R.zf) { pc = 0x6df36b; continue; } // 6df35a: jne 0x6df36b
        pc = 0x6df35c; continue;
      case 0x6df35c:
        R.ecx = ((R.esi >>> 0)) | 0; // 6df35c: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6df35e: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6df363: test al, 0x20
        if (R.zf) { pc = 0x6df437; continue; } // 6df365: je 0x6df437
        pc = 0x6df36b; continue;
      case 0x6df36b:
        R.ecx = ((R.esi >>> 0)) | 0; // 6df36b: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6df36d: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6df372: test al, 0x80
        if (!R.zf) { pc = 0x6df437; continue; } // 6df374: jne 0x6df437
        pc = 0x6df37a; continue;
      case 0x6df37a:
        R.ecx = ((R.esi >>> 0)) | 0; // 6df37a: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6df37c: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6df381: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6df386: test ax, ax
        if (!R.zf) { pc = 0x6df437; continue; } // 6df389: jne 0x6df437
        pc = 0x6df38f; continue;
      case 0x6df38f:
        R.ecx = ((R.esi >>> 0)) | 0; // 6df38f: mov ecx, esi
        R.call(0x717450, { n: 0, thisEcx: true, calleeClean: false }); // 6df391: call 0x717450
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6df396: test al, 0x40
        if (!R.zf) { pc = 0x6df437; continue; } // 6df398: jne 0x6df437
        pc = 0x6df39e; continue;
      case 0x6df39e:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df39e: mov ecx, dword ptr [esi + 0x69]
        R.ebx = (R.m.u32(((R.edi + 0x2f) | 0) >>> 0)) | 0; // 6df3a1: mov ebx, dword ptr [edi + 0x2f]
        R.push(0x16); // 6df3a4: push 0x16
        R.push((R.ecx >>> 0)); // 6df3a6: push ecx
        R.call(0x5431e0, { n: 0, thisEcx: false, calleeClean: false }); // 6df3a7: call 0x5431e0
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df3ac: mov edx, dword ptr [esi + 0x69]
        R.push(0x9); // 6df3af: push 9
        R.push((R.edx >>> 0)); // 6df3b1: push edx
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df3b2: movsx ebp, al
        R.call(0x5431e0, { n: 0, thisEcx: false, calleeClean: false }); // 6df3b5: call 0x5431e0
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df3ba: mov ecx, dword ptr [esi + 0x69]
        R.push(0x7); // 6df3bd: push 7
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df3bf: movsx eax, al
        R.push((R.ecx >>> 0)); // 6df3c2: push ecx
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6df3c3: add ebp, eax
        R.call(0x5431e0, { n: 0, thisEcx: false, calleeClean: false }); // 6df3c5: call 0x5431e0
        R.ecx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6df3ca: movsx ecx, word ptr [ebx + 0x80]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df3d1: movsx edx, al
        R.eax = (0x10624dd3) | 0; // 6df3d4: mov eax, 0x10624dd3
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 6df3d9: add ebp, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6df3db: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 6df3dd: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 6df3e0: mov eax, edx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ebp >>> 0)); // 6df3e2: mov dword ptr [esp + 0x4c], ebp
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 6df3e6: fild dword ptr [esp + 0x4c]
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6df3ea: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6df3ed: add edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6df3ef: add esp, 0x18
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6df3f2: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6df3f6: fild dword ptr [esp + 0x34]
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6df3fa: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 30.0; // 6df3fe: fmul qword ptr [0x968dd8]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6df404: faddp st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6df406: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6df408: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6df40a: test ah, 1
        if (R.zf) { pc = 0x6df437; continue; } // 6df40d: je 0x6df437
        pc = 0x6df40f; continue;
      case 0x6df40f:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6df40f: mov eax, dword ptr [esi + 0x69]
        R.ecx = (R.m.u32(((R.edi + 0x6) | 0) >>> 0)) | 0; // 6df412: mov ecx, dword ptr [edi + 6]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6df415: cmp ecx, eax
        if (R.zf) { pc = 0x6df423; continue; } // 6df417: je 0x6df423
        pc = 0x6df419; continue;
      case 0x6df419:
        R.sub(R.m.u32(((R.edi + 0xa) | 0) >>> 0), (R.eax >>> 0), 32); // 6df419: cmp dword ptr [edi + 0xa], eax
        if (R.zf) { pc = 0x6df423; continue; } // 6df41c: je 0x6df423
        pc = 0x6df41e; continue;
      case 0x6df41e:
        R.sub(R.m.u32(((R.edi + 0xe) | 0) >>> 0), (R.eax >>> 0), 32); // 6df41e: cmp dword ptr [edi + 0xe], eax
        if (!R.zf) { pc = 0x6df437; continue; } // 6df421: jne 0x6df437
        pc = 0x6df423; continue;
      case 0x6df423:
        R.ecx = (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6df423: movsx ecx, byte ptr [edi + 0x19]
        R.push((R.ecx >>> 0)); // 6df427: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6df428: mov ecx, dword ptr [0xde1d08]
        R.push((R.eax >>> 0)); // 6df42e: push eax
        R.push(0x0); // 6df42f: push 0
        R.push((R.ebx >>> 0)); // 6df431: push ebx
        R.call(0x897ee0, { n: 4, thisEcx: true, calleeClean: true }); // 6df432: call 0x897ee0
        pc = 0x6df437; continue;
      case 0x6df437:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6df437: mov eax, dword ptr [esp + 0x24]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6df43b: add esi, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6df441: inc eax
        R.sub((R.eax >>> 0), 0x14, 32); // 6df442: cmp eax, 0x14
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6df445: mov dword ptr [esp + 0x24], eax
        if (R.cL) { pc = 0x6ddd5e; continue; } // 6df449: jl 0x6ddd5e
        pc = 0x6df44f; continue;
      case 0x6df44f:
        R.edi = (R.pop()) | 0; // 6df44f: pop edi
        R.esi = (R.pop()) | 0; // 6df450: pop esi
        R.ebp = (R.pop()) | 0; // 6df451: pop ebp
        R.ebx = (R.pop()) | 0; // 6df452: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 6df453: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 6df455: pop ebp
        return R.ret(0); // 6df456: ret 
      default: throw new Error(`f_6ddab0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
