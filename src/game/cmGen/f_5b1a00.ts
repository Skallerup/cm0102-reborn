// 0x5b1a00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 93dd90=9, 93de70=7, 93fa90=2, 942ff0=0, 943f30=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b1a00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b1a00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5b1a00:
        R.esp = (R.sub((R.esp >>> 0), 0x2c, 32)) | 0; // 5b1a00: sub esp, 0x2c
        R.push((R.ebx >>> 0)); // 5b1a03: push ebx
        R.push((R.esi >>> 0)); // 5b1a04: push esi
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5b1a05: mov esi, dword ptr [ecx]
        R.push((R.edi >>> 0)); // 5b1a07: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5b1a08: xor edi, edi
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5b1a0a: mov eax, dword ptr [esi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b1a0d: test eax, eax
        if (R.zf) { pc = 0x5b1a26; continue; } // 5b1a0f: je 0x5b1a26
        pc = 0x5b1a11; continue;
      case 0x5b1a11:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1a11: mov dl, byte ptr [esi + 0x18]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1a14: mov cx, word ptr [esp + 0x3c]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b1a19: xor dl, cl
        R.logic(((R.edx >>> 0) & 0xff) & 0x3, 8); // 5b1a1b: test dl, 3
        if (R.zf) { pc = 0x5b1aef; continue; } // 5b1a1e: je 0x5b1aef
        pc = 0x5b1a24; continue;
      case 0x5b1a24:
        pc = 0x5b1a2b; continue; // 5b1a24: jmp 0x5b1a2b
      case 0x5b1a26:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1a26: mov cx, word ptr [esp + 0x3c]
        pc = 0x5b1a2b; continue;
      case 0x5b1a2b:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b1a2b: test eax, eax
        if (R.zf) { pc = 0x5b1a42; continue; } // 5b1a2d: je 0x5b1a42
        pc = 0x5b1a2f; continue;
      case 0x5b1a2f:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5b1a2f: lea ecx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 5b1a33: push ecx
        R.push((R.eax >>> 0)); // 5b1a34: push eax
        R.call(0x93fa90, { n: 2, thisEcx: false, calleeClean: false }); // 5b1a35: call 0x93fa90
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x44) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1a3a: mov cx, word ptr [esp + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b1a3f: add esp, 8
        pc = 0x5b1a42; continue;
      case 0x5b1a42:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5b1a42: mov eax, dword ptr [esi + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b1a45: test eax, eax
        if (R.zf) { pc = 0x5b1a5c; continue; } // 5b1a47: je 0x5b1a5c
        pc = 0x5b1a49; continue;
      case 0x5b1a49:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5b1a49: lea edx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 5b1a4d: push edx
        R.push((R.eax >>> 0)); // 5b1a4e: push eax
        R.call(0x943f30, { n: 2, thisEcx: true, calleeClean: false }); // 5b1a4f: call 0x943f30
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x44) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1a54: mov cx, word ptr [esp + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b1a59: add esp, 8
        pc = 0x5b1a5c; continue;
      case 0x5b1a5c:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x1, 8); // 5b1a5c: test cl, 1
        if (R.zf) { pc = 0x5b1a7b; continue; } // 5b1a5f: je 0x5b1a7b
        pc = 0x5b1a61; continue;
      case 0x5b1a61:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x93d870); // 5b1a61: mov dword ptr [esp + 0x20], 0x93d870
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x93d820); // 5b1a69: mov dword ptr [esp + 0x24], 0x93d820
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x14000); // 5b1a71: mov dword ptr [esp + 0x28], 0x14000
        pc = 0x5b1a98; continue; // 5b1a79: jmp 0x5b1a98
      case 0x5b1a7b:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x2, 8); // 5b1a7b: test cl, 2
        if (R.zf) { pc = 0x5b1a9c; continue; } // 5b1a7e: je 0x5b1a9c
        pc = 0x5b1a80; continue;
      case 0x5b1a80:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x93d870); // 5b1a80: mov dword ptr [esp + 0x20], 0x93d870
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x93d820); // 5b1a88: mov dword ptr [esp + 0x24], 0x93d820
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x18000); // 5b1a90: mov dword ptr [esp + 0x28], 0x18000
        pc = 0x5b1a98; continue;
      case 0x5b1a98:
        R.edi = (((R.esp + 0x20) | 0)) | 0; // 5b1a98: lea edi, [esp + 0x20]
        pc = 0x5b1a9c; continue;
      case 0x5b1a9c:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5b1a9c: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 5b1a9f: mov edx, dword ptr [esi + 8]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5b1aa2: lea eax, [esp + 0xc]
        R.push((R.eax >>> 0)); // 5b1aa6: push eax
        R.push((R.edi >>> 0)); // 5b1aa7: push edi
        R.push((R.ecx >>> 0)); // 5b1aa8: push ecx
        R.push(0x0); // 5b1aa9: push 0
        R.push(0x2); // 5b1aab: push 2
        R.push((R.edx >>> 0)); // 5b1aad: push edx
        R.call(0x942ff0, { n: 0, thisEcx: false, calleeClean: false }); // 5b1aae: call 0x942ff0
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5b1ab3: lea ecx, [esp + 0x24]
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5b1ab7: mov dword ptr [esi + 0x10], eax
        R.edx = (R.m.u32(((R.eax + 0x5c) | 0) >>> 0)) | 0; // 5b1aba: mov edx, dword ptr [eax + 0x5c]
        R.push((R.ecx >>> 0)); // 5b1abd: push ecx
        R.push((R.eax >>> 0)); // 5b1abe: push eax
        R.push((R.edx >>> 0)); // 5b1abf: push edx
        R.call(0x93dd90, { n: 9, thisEcx: false, calleeClean: false }); // 5b1ac0: call 0x93dd90
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5b1ac5: mov dword ptr [esi + 0x14], eax
        R.eax = (R.m.u32(((R.eax + 0x139) | 0) >>> 0)) | 0; // 5b1ac8: mov eax, dword ptr [eax + 0x139]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b1ace: add esp, 0x24
        R.m.w16(((R.eax + 0x30) | 0) >>> 0, 0x3); // 5b1ad1: mov word ptr [eax + 0x30], 3
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5b1ad7: mov ecx, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.ecx + 0x139) | 0) >>> 0)) | 0; // 5b1ada: mov edx, dword ptr [ecx + 0x139]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1ae0: mov cx, word ptr [esp + 0x3c]
        R.m.w16(((R.edx + 0x32) | 0) >>> 0, 0x1); // 5b1ae5: mov word ptr [edx + 0x32], 1
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, 0x0); // 5b1aeb: mov byte ptr [esi + 0x1a], 0
        pc = 0x5b1aef; continue;
      case 0x5b1aef:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1aef: mov al, byte ptr [esi + 0x18]
        R.ebx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5b1af2: mov ebx, dword ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b1af6: xor al, cl
        R.logic(((R.eax >>> 0) & 0xff) & 0xc, 8); // 5b1af8: test al, 0xc
        if (!R.zf) { pc = 0x5b1b05; continue; } // 5b1afa: jne 0x5b1b05
        pc = 0x5b1afc; continue;
      case 0x5b1afc:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x1a) | 0) >>> 0), 8); // 5b1afc: cmp bl, byte ptr [esi + 0x1a]
        if (R.zf) { pc = 0x5b1b89; continue; } // 5b1aff: je 0x5b1b89
        pc = 0x5b1b05; continue;
      case 0x5b1b05:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x4, 8); // 5b1b05: test cl, 4
        if (R.zf) { pc = 0x5b1b18; continue; } // 5b1b08: je 0x5b1b18
        pc = 0x5b1b0a; continue;
      case 0x5b1b0a:
        R.fpush(3.141592653589793); // 5b1b0a: fld qword ptr [0x96a798]
        R.st[0] = R.st[0] * 0.08333333333333333; // 5b1b10: fmul qword ptr [0x968f00]
        pc = 0x5b1b31; continue; // 5b1b16: jmp 0x5b1b31
      case 0x5b1b18:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x8, 8); // 5b1b18: test cl, 8
        if (R.zf) { pc = 0x5b1b2b; continue; } // 5b1b1b: je 0x5b1b2b
        pc = 0x5b1b1d; continue;
      case 0x5b1b1d:
        R.fpush(3.141592653589793); // 5b1b1d: fld qword ptr [0x96a798]
        R.st[0] = R.st[0] * 0.16666666666666666; // 5b1b23: fmul qword ptr [0x96a7a8]
        pc = 0x5b1b31; continue; // 5b1b29: jmp 0x5b1b31
      case 0x5b1b2b:
        R.fpush(0.0); // 5b1b2b: fld qword ptr [0x9689a0]
        pc = 0x5b1b31; continue;
      case 0x5b1b31:
        R.st[0] = Math.sin(R.st[0]); // 5b1b31: fsin 
        R.eax = ((R.ebx >>> 0)) | 0; // 5b1b33: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5b1b35: and eax, 0xff
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 5b1b3a: mov dword ptr [esp + 0x40], eax
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 5b1b3e: shl eax, 0x10
        R.edi = ((R.eax >>> 0)) | 0; // 5b1b41: mov edi, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5b1b43: mov dword ptr [esp + 0x10], edi
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x40) | 0) >>> 0); // 5b1b47: fimul dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 65536.0; // 5b1b4b: fmul qword ptr [0x96a7a0]
        R.ftol(); // 5b1b51: call 0x945640
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5b1b56: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5b1b5a: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 5b1b5e: push ecx
        R.push(0x1); // 5b1b5f: push 1
        R.push((R.edx >>> 0)); // 5b1b61: push edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5b1b62: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 5b1b66: mov dword ptr [esp + 0x24], 0
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 5b1b6e: mov dword ptr [esp + 0x28], edi
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5b1b72: mov eax, dword ptr [esi + 0x14]
        R.push(0x60); // 5b1b75: push 0x60
        R.push(0x60); // 5b1b77: push 0x60
        R.push(0x0); // 5b1b79: push 0
        R.push((R.eax >>> 0)); // 5b1b7b: push eax
        R.call(0x93de70, { n: 7, thisEcx: false, calleeClean: false }); // 5b1b7c: call 0x93de70
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x58) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1b81: mov cx, word ptr [esp + 0x58]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 5b1b86: add esp, 0x1c
        pc = 0x5b1b89; continue;
      case 0x5b1b89:
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b1b89: mov word ptr [esi + 0x18], cx
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5b1b8d: mov byte ptr [esi + 0x1a], bl
        R.edi = (R.pop()) | 0; // 5b1b90: pop edi
        R.esi = (R.pop()) | 0; // 5b1b91: pop esi
        R.ebx = (R.pop()) | 0; // 5b1b92: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 5b1b93: add esp, 0x2c
        return R.ret(2); // 5b1b96: ret 8
      default: throw new Error(`f_5b1a00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
