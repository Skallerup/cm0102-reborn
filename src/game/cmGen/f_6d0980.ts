// 0x6d0980 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 62be00=3tc, 7160e0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d0980(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d0980;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d0980:
        R.push((R.ecx >>> 0)); // 6d0980: push ecx
        R.push((R.edi >>> 0)); // 6d0981: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6d0982: mov edi, ecx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, 0x0); // 6d0984: mov dword ptr [esp + 4], 0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0xf639) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d098c: mov ax, word ptr [edi + 0xf639]
        R.sub(((R.eax >>> 0) & 0xffff), 0x3, 16); // 6d0993: cmp ax, 3
        if (R.cLE) { pc = 0x6d09be; continue; } // 6d0997: jle 0x6d09be
        pc = 0x6d0999; continue;
      case 0x6d0999:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d0999: movsx eax, ax
        R.push((R.eax >>> 0)); // 6d099c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d099d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d09a2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d09a5: test eax, eax
        if (R.zf) { pc = 0x6d09be; continue; } // 6d09a7: je 0x6d09be
        pc = 0x6d09a9; continue;
      case 0x6d09a9:
        R.push(0x1f4); // 6d09a9: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d09ae: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d09b3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d09b6: test eax, eax
        if (!R.zf) { pc = 0x6d0b54; continue; } // 6d09b8: jne 0x6d0b54
        pc = 0x6d09be; continue;
      case 0x6d09be:
        R.sub(R.m.u16(((R.edi + 0xf639) | 0) >>> 0), 0x6, 16); // 6d09be: cmp word ptr [edi + 0xf639], 6
        if (!R.cLE) { pc = 0x6d0b54; continue; } // 6d09c6: jg 0x6d0b54
        pc = 0x6d09cc; continue;
      case 0x6d09cc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d09cc: mov al, byte ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 6d09d0: push esi
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d09d1: mov esi, dword ptr [esp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6d09d5: cmp al, 0xff
        if (R.cLE) { pc = 0x6d09f2; continue; } // 6d09d7: jle 0x6d09f2
        pc = 0x6d09d9; continue;
      case 0x6d09d9:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6d09d9: mov eax, dword ptr [esi + 0x69]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6d09dc: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6d09e0: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 6d09e4: push ecx
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6d09e5: mov ecx, dword ptr [0xb63d28]
        R.push((R.edx >>> 0)); // 6d09eb: push edx
        R.push((R.eax >>> 0)); // 6d09ec: push eax
        R.call(0x62be00, { n: 3, thisEcx: true, calleeClean: true }); // 6d09ed: call 0x62be00
        pc = 0x6d09f2; continue;
      case 0x6d09f2:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6d09f2: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d09f6: test eax, eax
        R.m.w32(((R.esi + 0x55) | 0) >>> 0, (R.eax >>> 0)); // 6d09f8: mov dword ptr [esi + 0x55], eax
        if (R.zf) { pc = 0x6d0a02; continue; } // 6d09fb: je 0x6d0a02
        pc = 0x6d09fd; continue;
      case 0x6d09fd:
        R.m.w16(((R.eax + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x31) | 0) >>> 0), 0xfff6, 16)); // 6d09fd: add word ptr [eax + 0x31], -0xa
        pc = 0x6d0a02; continue;
      case 0x6d0a02:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0a02: mov al, byte ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 6d0a06: push ebx
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 6d0a07: cmp al, 0x32
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6d0a09: mov bl, 1
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d0a0b: movsx eax, al
        if (R.cLE) { pc = 0x6d0a28; continue; } // 6d0a0e: jle 0x6d0a28
        pc = 0x6d0a10; continue;
      case 0x6d0a10:
        R.ecx = ((R.eax >>> 0)) | 0; // 6d0a10: mov ecx, eax
        R.m.w8(((R.esi + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d0a12: mov byte ptr [esi + 0x1c], bl
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6d0a15: imul ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6d0a18: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6d0a1c: fild dword ptr [esp + 0x1c]
        R.st[0] = R.f32(((R.esi + 0x4d) | 0)) - R.st[0]; // 6d0a20: fsubr dword ptr [esi + 0x4d]
        R.m.wf32(((R.esi + 0x4d) | 0) >>> 0, R.st[0]); R.fpop(); // 6d0a23: fstp dword ptr [esi + 0x4d]
        pc = 0x6d0a91; continue; // 6d0a26: jmp 0x6d0a91
      case 0x6d0a28:
        R.edx = ((R.eax >>> 0)) | 0; // 6d0a28: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6d0a2a: imul edx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6d0a2d: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6d0a31: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.5; // 6d0a35: fmul qword ptr [0x968968]
        R.ftol(); // 6d0a3b: call 0x945640
        R.push((R.eax >>> 0)); // 6d0a40: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d0a41: call 0x90cfc0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6d0a46: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6d0a4a: fild dword ptr [esp + 0x20]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6d0a4e: fstp dword ptr [esp + 0x10]
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6d0a52: fld dword ptr [esi + 0x4d]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x10) | 0)); // 6d0a55: fsub dword ptr [esp + 0x10]
        R.m.wf32(((R.esi + 0x4d) | 0) >>> 0, R.st[0]); R.fpop(); // 6d0a59: fstp dword ptr [esi + 0x4d]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d0a5c: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.5; // 6d0a60: fmul dword ptr [0x968f18]
        R.ftol(); // 6d0a66: call 0x945640
        R.push((R.eax >>> 0)); // 6d0a6b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d0a6c: call 0x90cfc0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6d0a71: mov dword ptr [esp + 0x24], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d0a75: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6d0a78: fild dword ptr [esp + 0x1c]
        R.m.wf32(((R.esi + 0x59) | 0) >>> 0, R.st[0]); R.fpop(); // 6d0a7c: fstp dword ptr [esi + 0x59]
        R.fpush(R.f32(((R.esi + 0xd5) | 0))); // 6d0a7f: fld dword ptr [esi + 0xd5]
        R.st[0] = R.st[0] * 0.5; // 6d0a85: fmul dword ptr [0x968f18]
        R.m.wf32(((R.esi + 0xd5) | 0) >>> 0, R.st[0]); R.fpop(); // 6d0a8b: fstp dword ptr [esi + 0xd5]
        pc = 0x6d0a91; continue;
      case 0x6d0a91:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6d0a91: fld dword ptr [esi + 0x4d]
        R.fcom(R.st[0], 5000.0); R.fpop(); // 6d0a94: fcomp qword ptr [0x9688e8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d0a9a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d0a9c: test ah, 1
        if (R.zf) { pc = 0x6d0aaf; continue; } // 6d0a9f: je 0x6d0aaf
        pc = 0x6d0aa1; continue;
      case 0x6d0aa1:
        R.m.w8(((R.edi + 0x8eb5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d0aa1: mov byte ptr [edi + 0x8eb5], bl
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d0aa7: mov byte ptr [esi + 0x1d], bl
        R.m.w8(((R.esi + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d0aaa: mov byte ptr [esi + 0x1c], bl
        pc = 0x6d0b0b; continue; // 6d0aad: jmp 0x6d0b0b
      case 0x6d0aaf:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6d0aaf: mov eax, dword ptr [esi + 0x6d]
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6d0ab2: fld dword ptr [esi + 0x4d]
        R.eax = (((R.m.u8(((R.eax + 0x2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d0ab5: movsx eax, byte ptr [eax + 0x2d]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d0ab9: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d0abc: lea ecx, [eax + eax*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6d0abf: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6d0ac3: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + 7100.0; // 6d0ac7: fadd qword ptr [0x96d458]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6d0acd: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d0acf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6d0ad1: test ah, 0x41
        if (!R.zf) { pc = 0x6d0ae1; continue; } // 6d0ad4: jne 0x6d0ae1
        pc = 0x6d0ad6; continue;
      case 0x6d0ad6:
        R.push(0x5); // 6d0ad6: push 5
        R.ecx = ((R.esi >>> 0)) | 0; // 6d0ad8: mov ecx, esi
        R.call(0x7160e0, { n: 1, thisEcx: true, calleeClean: true }); // 6d0ada: call 0x7160e0
        pc = 0x6d0b02; continue; // 6d0adf: jmp 0x6d0b02
      case 0x6d0ae1:
        R.push(0x3); // 6d0ae1: push 3
        R.ecx = ((R.esi >>> 0)) | 0; // 6d0ae3: mov ecx, esi
        R.call(0x7160e0, { n: 1, thisEcx: true, calleeClean: true }); // 6d0ae5: call 0x7160e0
        R.fpush(R.f32(((R.esp + 0xc) | 0))); // 6d0aea: fld dword ptr [esp + 0xc]
        R.fcom(R.st[0], 500.0); R.fpop(); // 6d0aee: fcomp dword ptr [0x96d1a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d0af4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d0af6: test ah, 1
        if (!R.zf) { pc = 0x6d0b0b; continue; } // 6d0af9: jne 0x6d0b0b
        pc = 0x6d0afb; continue;
      case 0x6d0afb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0afb: mov al, byte ptr [esi + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d0afe: test al, al
        if (R.zf) { pc = 0x6d0b0b; continue; } // 6d0b00: je 0x6d0b0b
        pc = 0x6d0b02; continue;
      case 0x6d0b02:
        R.m.w8(((R.edi + 0x8eb5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d0b02: mov byte ptr [edi + 0x8eb5], bl
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d0b08: mov byte ptr [esi + 0x1d], bl
        pc = 0x6d0b0b; continue;
      case 0x6d0b0b:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6d0b0b: fld dword ptr [esi + 0x4d]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6d0b0e: fcomp qword ptr [0x967890]
        R.ebx = (R.pop()) | 0; // 6d0b14: pop ebx
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d0b15: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d0b17: test ah, 1
        if (R.zf) { pc = 0x6d0b24; continue; } // 6d0b1a: je 0x6d0b24
        pc = 0x6d0b1c; continue;
      case 0x6d0b1c:
        R.fpush(1.0); // 6d0b1c: fld qword ptr [0x967890]
        pc = 0x6d0b3f; continue; // 6d0b22: jmp 0x6d0b3f
      case 0x6d0b24:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6d0b24: fld dword ptr [esi + 0x4d]
        R.fcom(R.st[0], 10000.0); R.fpop(); // 6d0b27: fcomp qword ptr [0x968910]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d0b2d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6d0b2f: test ah, 0x41
        if (!R.zf) { pc = 0x6d0b3c; continue; } // 6d0b32: jne 0x6d0b3c
        pc = 0x6d0b34; continue;
      case 0x6d0b34:
        R.fpush(10000.0); // 6d0b34: fld qword ptr [0x968910]
        pc = 0x6d0b3f; continue; // 6d0b3a: jmp 0x6d0b3f
      case 0x6d0b3c:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6d0b3c: fld dword ptr [esi + 0x4d]
        pc = 0x6d0b3f; continue;
      case 0x6d0b3f:
        R.m.wf32(((R.esi + 0x4d) | 0) >>> 0, R.st[0]); R.fpop(); // 6d0b3f: fstp dword ptr [esi + 0x4d]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eb5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0b42: mov al, byte ptr [edi + 0x8eb5]
        R.esi = (R.pop()) | 0; // 6d0b48: pop esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d0b49: test al, al
        if (R.zf) { pc = 0x6d0b54; continue; } // 6d0b4b: je 0x6d0b54
        pc = 0x6d0b4d; continue;
      case 0x6d0b4d:
        R.m.w16(((R.edi + 0xf639) | 0) >>> 0, R.incdec(R.m.u16(((R.edi + 0xf639) | 0) >>> 0), 1, 16)); // 6d0b4d: inc word ptr [edi + 0xf639]
        pc = 0x6d0b54; continue;
      case 0x6d0b54:
        R.edi = (R.pop()) | 0; // 6d0b54: pop edi
        R.ecx = (R.pop()) | 0; // 6d0b55: pop ecx
        return R.ret(4); // 6d0b56: ret 0x10
      default: throw new Error(`f_6d0980: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
