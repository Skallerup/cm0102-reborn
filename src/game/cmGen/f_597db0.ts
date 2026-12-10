// 0x597db0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5986b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_597db0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x597db0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x597db0:
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 597db0: sub esp, 0x18
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 597db3: mov eax, dword ptr [ecx + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 597db6: mov edx, dword ptr [0xae23b4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 597dbc: mov dword ptr [esp + 0x10], ecx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 597dc0: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 597dc2: lea ecx, [eax + eax*8]
        R.push((R.esi >>> 0)); // 597dc5: push esi
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 597dc6: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 597dc9: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 4 + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 597dcb: mov al, byte ptr [edx + ecx*4 + 0x64]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 597dcf: cmp al, 3
        R.push((R.edi >>> 0)); // 597dd1: push edi
        R.esi = (((R.edx + R.ecx * 4) | 0)) | 0; // 597dd2: lea esi, [edx + ecx*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 597dd5: mov dword ptr [esp + 0x10], esi
        if (!R.zf) { pc = 0x597de5; continue; } // 597dd9: jne 0x597de5
        pc = 0x597ddb; continue;
      case 0x597ddb:
        R.edi = (R.pop()) | 0; // 597ddb: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 597ddc: xor eax, eax
        R.esi = (R.pop()) | 0; // 597dde: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 597ddf: add esp, 0x18
        return R.ret(1); // 597de2: ret 4
      case 0x597de5:
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 597de5: movsx ecx, word ptr [esi + 0x80]
        R.eax = (0x51eb851f) | 0; // 597dec: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 597df1: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 597df3: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 597df6: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 597df8: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 597dfb: add edx, eax
        R.eax = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 597dfd: movsx eax, byte ptr [esp + 0x24]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffb, 32)) | 0; // 597e02: add eax, -5
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 597e05: mov dword ptr [esp + 0xc], edx
        R.sub((R.eax >>> 0), 0x5, 32); // 597e09: cmp eax, 5
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 597e0c: mov dword ptr [esp + 0x1c], eax
        if (!R.cBE) { pc = 0x597e35; continue; } // 597e10: ja 0x597e35
        pc = 0x597e12; continue;
      case 0x597e12:
        pc = [0x597e19, 0x597e19, 0x597e19, 0x597e27, 0x597e20, 0x597e2e][R.eax >>> 0]; continue; // 597e12: jmp dword ptr [eax*4 + 0x5982f0]
      case 0x597e19:
        R.edi = (0x88b8) | 0; // 597e19: mov edi, 0x88b8
        pc = 0x597e3a; continue; // 597e1e: jmp 0x597e3a
      case 0x597e20:
        R.edi = (0x5dc) | 0; // 597e20: mov edi, 0x5dc
        pc = 0x597e3a; continue; // 597e25: jmp 0x597e3a
      case 0x597e27:
        R.edi = (0x4e20) | 0; // 597e27: mov edi, 0x4e20
        pc = 0x597e3a; continue; // 597e2c: jmp 0x597e3a
      case 0x597e2e:
        R.edi = (0x3e8) | 0; // 597e2e: mov edi, 0x3e8
        pc = 0x597e3a; continue; // 597e33: jmp 0x597e3a
      case 0x597e35:
        R.edi = (0x2ee) | 0; // 597e35: mov edi, 0x2ee
        pc = 0x597e3a; continue;
      case 0x597e3a:
        R.push((R.esi >>> 0)); // 597e3a: push esi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 597e3b: mov dword ptr [esp + 0xc], edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 597e3f: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 597e44: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 597e47: test eax, eax
        if (R.zf) { pc = 0x597e55; continue; } // 597e49: je 0x597e55
        pc = 0x597e4b; continue;
      case 0x597e4b:
        R.eax = ((R.edi >>> 0)) | 0; // 597e4b: mov eax, edi
        R.edi = (R.pop()) | 0; // 597e4d: pop edi
        R.esi = (R.pop()) | 0; // 597e4e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 597e4f: add esp, 0x18
        return R.ret(1); // 597e52: ret 4
      case 0x597e55:
        R.push((R.ebp >>> 0)); // 597e55: push ebp
        R.ebp = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 597e56: mov ebp, dword ptr [esi + 0x53]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 597e59: test ebp, ebp
        if (R.zf) { pc = 0x59816e; continue; } // 597e5b: je 0x59816e
        pc = 0x597e61; continue;
      case 0x597e61:
        R.push((R.ebx >>> 0)); // 597e61: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x7e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 597e62: mov bl, byte ptr [ebp + 0x7e]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 597e65: cmp bl, 1
        if (!R.cL) { pc = 0x597e6e; continue; } // 597e68: jge 0x597e6e
        pc = 0x597e6a; continue;
      case 0x597e6a:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 597e6a: mov bl, 1
        pc = 0x597e75; continue; // 597e6c: jmp 0x597e75
      case 0x597e6e:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 597e6e: cmp bl, 3
        if (R.cLE) { pc = 0x597e75; continue; } // 597e71: jle 0x597e75
        pc = 0x597e73; continue;
      case 0x597e73:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 597e73: mov bl, 3
        pc = 0x597e75; continue;
      case 0x597e75:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 597e75: mov al, byte ptr [ebp + 0x85]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 597e7b: mov byte ptr [esp + 0x2c], al
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 597e7f: movsx edi, al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 597e82: movsx eax, bl
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 597e85: mov dword ptr [esp + 0x1c], edi
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 597e89: fild dword ptr [esp + 0x1c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 597e8d: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 597e90: shl ecx, 2
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 597e93: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 597e97: fild dword ptr [esp + 0x1c]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 597e9b: fdivp st(1)
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 597e9d: fimul dword ptr [esp + 0x10]
        R.ftol(); // 597ea1: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 597ea6: mov esi, eax
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 597ea8: cmp bl, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 597eab: mov dword ptr [esp + 0x10], esi
        R.ebx = (R.pop()) | 0; // 597eaf: pop ebx
        if (!R.zf) { pc = 0x59814b; continue; } // 597eb0: jne 0x59814b
        pc = 0x597eb6; continue;
      case 0x597eb6:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 597eb6: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 597eb9: mov ecx, dword ptr [0x9cf2e4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 597ebf: cmp eax, ecx
        if (R.zf) { pc = 0x598123; continue; } // 597ec1: je 0x598123
        pc = 0x597ec7; continue;
      case 0x597ec7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 597ec7: cmp eax, dword ptr [0x9cf360]
        if (R.zf) { pc = 0x598123; continue; } // 597ecd: je 0x598123
        pc = 0x597ed3; continue;
      case 0x597ed3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 597ed3: cmp eax, dword ptr [0x9cf488]
        if (R.zf) { pc = 0x598123; continue; } // 597ed9: je 0x598123
        pc = 0x597edf; continue;
      case 0x597edf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf36c) | 0) >>> 0), 32); // 597edf: cmp eax, dword ptr [0x9cf36c]
        if (R.zf) { pc = 0x59814b; continue; } // 597ee5: je 0x59814b
        pc = 0x597eeb; continue;
      case 0x597eeb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4f8) | 0) >>> 0), 32); // 597eeb: cmp eax, dword ptr [0x9cf4f8]
        if (!R.zf) { pc = 0x597f29; continue; } // 597ef1: jne 0x597f29
        pc = 0x597ef3; continue;
      case 0x597ef3:
        R.sub((R.esi >>> 0), 0x6d6, 32); // 597ef3: cmp esi, 0x6d6
        if (R.cLE) { pc = 0x59814b; continue; } // 597ef9: jle 0x59814b
        pc = 0x597eff; continue;
      case 0x597eff:
        R.esi = (R.add((R.esi >>> 0), 0xfffff92a, 32)) | 0; // 597eff: add esi, 0xfffff92a
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 597f05: mov dword ptr [esp + 0x28], esi
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 597f09: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.75; // 597f0d: fmul qword ptr [0x969040]
        R.st[0] = R.st[0] + 1750.0; // 597f13: fadd qword ptr [0x96a5f8]
        R.ftol(); // 597f19: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 597f1e: mov esi, eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 597f20: mov dword ptr [esp + 0xc], esi
        pc = 0x59814b; continue; // 597f24: jmp 0x59814b
      case 0x597f29:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 597f29: cmp eax, dword ptr [0x9cf314]
        if (R.zf) { pc = 0x59809f; continue; } // 597f2f: je 0x59809f
        pc = 0x597f35; continue;
      case 0x597f35:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 597f35: cmp eax, dword ptr [0x9cf300]
        if (R.zf) { pc = 0x59809f; continue; } // 597f3b: je 0x59809f
        pc = 0x597f41; continue;
      case 0x597f41:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 597f41: cmp eax, dword ptr [0x9cf45c]
        if (R.zf) { pc = 0x59809f; continue; } // 597f47: je 0x59809f
        pc = 0x597f4d; continue;
      case 0x597f4d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf338) | 0) >>> 0), 32); // 597f4d: cmp eax, dword ptr [0x9cf338]
        if (R.zf) { pc = 0x59809f; continue; } // 597f53: je 0x59809f
        pc = 0x597f59; continue;
      case 0x597f59:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4a8) | 0) >>> 0), 32); // 597f59: cmp eax, dword ptr [0x9cf4a8]
        if (R.zf) { pc = 0x598014; continue; } // 597f5f: je 0x598014
        pc = 0x597f65; continue;
      case 0x597f65:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2c0) | 0) >>> 0), 32); // 597f65: cmp eax, dword ptr [0x9cf2c0]
        if (R.zf) { pc = 0x598014; continue; } // 597f6b: je 0x598014
        pc = 0x597f71; continue;
      case 0x597f71:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf244) | 0) >>> 0), 32); // 597f71: cmp eax, dword ptr [0x9cf244]
        if (R.zf) { pc = 0x598014; continue; } // 597f77: je 0x598014
        pc = 0x597f7d; continue;
      case 0x597f7d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf434) | 0) >>> 0), 32); // 597f7d: cmp eax, dword ptr [0x9cf434]
        if (R.zf) { pc = 0x598014; continue; } // 597f83: je 0x598014
        pc = 0x597f89; continue;
      case 0x597f89:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 597f89: movsx eax, word ptr [esp + 0x10]
        R.fpush(0.3); // 597f8e: fld qword ptr [0x968e80]
        R.edx = (((R.edi + R.edi * 4) | 0)) | 0; // 597f94: lea edx, [edi + edi*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 597f97: mov dword ptr [esp + 0x10], eax
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 597f9b: shl edx, 1
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 597f9d: cmp eax, edx
        if (R.cLE) { pc = 0x597fcb; continue; } // 597f9f: jle 0x597fcb
        pc = 0x597fa1; continue;
      case 0x597fa1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 597fa1: mov al, byte ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x1); // 597fa5: mov dword ptr [esp + 0x28], 1
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 597fad: cmp al, 1
        R.fpop(); // 597faf: fstp st(0)
        if (R.cL) { pc = 0x597fb7; continue; } // 597fb1: jl 0x597fb7
        pc = 0x597fb3; continue;
      case 0x597fb3:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 597fb3: mov dword ptr [esp + 0x28], edi
        pc = 0x597fb7; continue;
      case 0x597fb7:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 597fb7: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x28) | 0) >>> 0); // 597fbb: fidiv dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.1; // 597fbf: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.3; // 597fc5: fmul qword ptr [0x968e80]
        pc = 0x597fcb; continue;
      case 0x597fcb:
        R.sub((R.esi >>> 0), 0x2ee, 32); // 597fcb: cmp esi, 0x2ee
        if (R.cLE) { pc = 0x598149; continue; } // 597fd1: jle 0x598149
        pc = 0x597fd7; continue;
      case 0x597fd7:
        R.fcom(R.st[0], 1.0); // 597fd7: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 597fdd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 597fdf: test ah, 0x41
        if (!R.zf) { pc = 0x597fec; continue; } // 597fe2: jne 0x597fec
        pc = 0x597fe4; continue;
      case 0x597fe4:
        R.fpop(); // 597fe4: fstp st(0)
        R.fpush(1.0); // 597fe6: fld qword ptr [0x967890]
        pc = 0x597fec; continue;
      case 0x597fec:
        R.esi = (R.add((R.esi >>> 0), 0xfffffd12, 32)) | 0; // 597fec: add esi, 0xfffffd12
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 597ff2: mov dword ptr [esp + 0x28], esi
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 597ff6: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * R.st[1]; // 597ffa: fmul st(1)
        R.st[0] = R.st[0] + 750.0; // 597ffc: fadd qword ptr [0x96a5f0]
        R.ftol(); // 598002: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 598007: mov esi, eax
        R.fpop(); // 598009: fstp st(0)
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 59800b: mov dword ptr [esp + 0xc], esi
        pc = 0x59814b; continue; // 59800f: jmp 0x59814b
      case 0x598014:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 598014: movsx eax, word ptr [esp + 0x10]
        R.fpush(0.75); // 598019: fld qword ptr [0x969040]
        R.ecx = (((R.edi + R.edi * 4) | 0)) | 0; // 59801f: lea ecx, [edi + edi*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 598022: mov dword ptr [esp + 0x10], eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 598026: shl ecx, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 598028: cmp eax, ecx
        if (R.cLE) { pc = 0x598056; continue; } // 59802a: jle 0x598056
        pc = 0x59802c; continue;
      case 0x59802c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59802c: mov al, byte ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x1); // 598030: mov dword ptr [esp + 0x28], 1
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 598038: cmp al, 1
        R.fpop(); // 59803a: fstp st(0)
        if (R.cL) { pc = 0x598042; continue; } // 59803c: jl 0x598042
        pc = 0x59803e; continue;
      case 0x59803e:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 59803e: mov dword ptr [esp + 0x28], edi
        pc = 0x598042; continue;
      case 0x598042:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 598042: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x28) | 0) >>> 0); // 598046: fidiv dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.1; // 59804a: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.75; // 598050: fmul qword ptr [0x969040]
        pc = 0x598056; continue;
      case 0x598056:
        R.sub((R.esi >>> 0), 0x4e2, 32); // 598056: cmp esi, 0x4e2
        if (R.cLE) { pc = 0x598149; continue; } // 59805c: jle 0x598149
        pc = 0x598062; continue;
      case 0x598062:
        R.fcom(R.st[0], 1.0); // 598062: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 598068: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 59806a: test ah, 0x41
        if (!R.zf) { pc = 0x598077; continue; } // 59806d: jne 0x598077
        pc = 0x59806f; continue;
      case 0x59806f:
        R.fpop(); // 59806f: fstp st(0)
        R.fpush(1.0); // 598071: fld qword ptr [0x967890]
        pc = 0x598077; continue;
      case 0x598077:
        R.esi = (R.add((R.esi >>> 0), 0xfffffb1e, 32)) | 0; // 598077: add esi, 0xfffffb1e
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 59807d: mov dword ptr [esp + 0x28], esi
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 598081: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * R.st[1]; // 598085: fmul st(1)
        R.st[0] = R.st[0] + 1250.0; // 598087: fadd qword ptr [0x96a5e8]
        R.ftol(); // 59808d: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 598092: mov esi, eax
        R.fpop(); // 598094: fstp st(0)
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 598096: mov dword ptr [esp + 0xc], esi
        pc = 0x59814b; continue; // 59809a: jmp 0x59814b
      case 0x59809f:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 59809f: movsx eax, word ptr [esp + 0x10]
        R.fpush(0.75); // 5980a4: fld qword ptr [0x969040]
        R.edx = (((R.edi + R.edi * 4) | 0)) | 0; // 5980aa: lea edx, [edi + edi*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5980ad: mov dword ptr [esp + 0x10], eax
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 5980b1: shl edx, 1
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5980b3: cmp eax, edx
        if (R.cLE) { pc = 0x5980e1; continue; } // 5980b5: jle 0x5980e1
        pc = 0x5980b7; continue;
      case 0x5980b7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5980b7: mov al, byte ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x1); // 5980bb: mov dword ptr [esp + 0x28], 1
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5980c3: cmp al, 1
        R.fpop(); // 5980c5: fstp st(0)
        if (R.cL) { pc = 0x5980cd; continue; } // 5980c7: jl 0x5980cd
        pc = 0x5980c9; continue;
      case 0x5980c9:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 5980c9: mov dword ptr [esp + 0x28], edi
        pc = 0x5980cd; continue;
      case 0x5980cd:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 5980cd: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x28) | 0) >>> 0); // 5980d1: fidiv dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.1; // 5980d5: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.75; // 5980db: fmul qword ptr [0x969040]
        pc = 0x5980e1; continue;
      case 0x5980e1:
        R.sub((R.esi >>> 0), 0x9c4, 32); // 5980e1: cmp esi, 0x9c4
        if (R.cLE) { pc = 0x598149; continue; } // 5980e7: jle 0x598149
        pc = 0x5980e9; continue;
      case 0x5980e9:
        R.fcom(R.st[0], 1.0); // 5980e9: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5980ef: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5980f1: test ah, 0x41
        if (!R.zf) { pc = 0x5980fe; continue; } // 5980f4: jne 0x5980fe
        pc = 0x5980f6; continue;
      case 0x5980f6:
        R.fpop(); // 5980f6: fstp st(0)
        R.fpush(1.0); // 5980f8: fld qword ptr [0x967890]
        pc = 0x5980fe; continue;
      case 0x5980fe:
        R.esi = (R.add((R.esi >>> 0), 0xfffff63c, 32)) | 0; // 5980fe: add esi, 0xfffff63c
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 598104: mov dword ptr [esp + 0x28], esi
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 598108: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * R.st[1]; // 59810c: fmul st(1)
        R.st[0] = R.st[0] + 2500.0; // 59810e: fadd qword ptr [0x9690b0]
        R.ftol(); // 598114: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 598119: mov esi, eax
        R.fpop(); // 59811b: fstp st(0)
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 59811d: mov dword ptr [esp + 0xc], esi
        pc = 0x59814b; continue; // 598121: jmp 0x59814b
      case 0x598123:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 598123: mov eax, dword ptr [esp + 0x14]
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x1c52, 16); // 598127: cmp word ptr [eax + 0x80], 0x1c52
        if (R.cLE) { pc = 0x59814b; continue; } // 598130: jle 0x59814b
        pc = 0x598132; continue;
      case 0x598132:
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 598132: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.05; // 598136: fmul qword ptr [0x9689b8]
        R.ftol(); // 59813c: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 598141: mov esi, eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 598143: mov dword ptr [esp + 0xc], esi
        pc = 0x59814b; continue; // 598147: jmp 0x59814b
      case 0x598149:
        R.fpop(); // 598149: fstp st(0)
        pc = 0x59814b; continue;
      case 0x59814b:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 59814b: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 59814f: mov eax, dword ptr [ecx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 598152: test eax, eax
        if (R.zf) { pc = 0x598183; continue; } // 598154: je 0x598183
        pc = 0x598156; continue;
      case 0x598156:
        R.edx = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 598156: movsx edx, word ptr [eax + 0x69]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 59815a: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 59815e: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0xc) | 0) >>> 0); // 598162: fimul dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.2; // 598166: fmul qword ptr [0x968918]
        pc = 0x598178; continue; // 59816c: jmp 0x598178
      case 0x59816e:
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 59816e: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.25; // 598172: fmul qword ptr [0x9689e0]
        pc = 0x598178; continue;
      case 0x598178:
        R.ftol(); // 598178: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 59817d: mov esi, eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 59817f: mov dword ptr [esp + 0xc], esi
        pc = 0x598183; continue;
      case 0x598183:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 598183: mov edi, dword ptr [esp + 0x1c]
        R.ecx = ((R.edi >>> 0)) | 0; // 598187: mov ecx, edi
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 598189: call 0x5986b0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59818e: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 598191: add eax, 2
        R.ebp = (R.pop()) | 0; // 598194: pop ebp
        R.sub((R.eax >>> 0), 0x4, 32); // 598195: cmp eax, 4
        if (!R.cBE) { pc = 0x5981ce; continue; } // 598198: ja 0x5981ce
        pc = 0x59819a; continue;
      case 0x59819a:
        pc = [0x5981bd, 0x5981b1, 0x5981ce, 0x5981a5, 0x5981a1][R.eax >>> 0]; continue; // 59819a: jmp dword ptr [eax*4 + 0x598308]
      case 0x5981a1:
        R.esi = (R.add((R.esi >>> 0), (R.esi >>> 0), 32)) | 0; // 5981a1: add esi, esi
        pc = 0x5981ce; continue; // 5981a3: jmp 0x5981ce
      case 0x5981a5:
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 5981a5: fild dword ptr [esp + 8]
        R.st[0] = R.st[0] * 1.5; // 5981a9: fmul qword ptr [0x968940]
        pc = 0x5981c7; continue; // 5981af: jmp 0x5981c7
      case 0x5981b1:
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 5981b1: fild dword ptr [esp + 8]
        R.st[0] = R.st[0] * 0.95; // 5981b5: fmul qword ptr [0x9689d0]
        pc = 0x5981c7; continue; // 5981bb: jmp 0x5981c7
      case 0x5981bd:
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 5981bd: fild dword ptr [esp + 8]
        R.st[0] = R.st[0] * 0.75; // 5981c1: fmul qword ptr [0x969040]
        pc = 0x5981c7; continue;
      case 0x5981c7:
        R.ftol(); // 5981c7: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 5981cc: mov esi, eax
        pc = 0x5981ce; continue;
      case 0x5981ce:
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 5981ce: mov eax, dword ptr [edi + 0x14]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5981d1: cmp eax, esi
        if (!R.cL) { pc = 0x5981d7; continue; } // 5981d3: jge 0x5981d7
        pc = 0x5981d5; continue;
      case 0x5981d5:
        R.esi = ((R.eax >>> 0)) | 0; // 5981d5: mov esi, eax
        pc = 0x5981d7; continue;
      case 0x5981d7:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5981d7: mov eax, dword ptr [esp + 0x1c]
        R.sub((R.eax >>> 0), 0x5, 32); // 5981db: cmp eax, 5
        if (!R.cBE) { pc = 0x5982ab; continue; } // 5981de: ja 0x5982ab
        pc = 0x5981e4; continue;
      case 0x5981e4:
        pc = [0x5981eb, 0x59821d, 0x59821d, 0x598266, 0x59824f, 0x598294][R.eax >>> 0]; continue; // 5981e4: jmp dword ptr [eax*4 + 0x59831c]
      case 0x5981eb:
        R.sub((R.esi >>> 0), 0x88b8, 32); // 5981eb: cmp esi, 0x88b8
        if (R.cLE) { pc = 0x598202; continue; } // 5981f1: jle 0x598202
        pc = 0x5981f3; continue;
      case 0x5981f3:
        R.esi = (0x88b8) | 0; // 5981f3: mov esi, 0x88b8
        R.edi = (R.pop()) | 0; // 5981f8: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 5981f9: mov eax, esi
        R.esi = (R.pop()) | 0; // 5981fb: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5981fc: add esp, 0x18
        return R.ret(1); // 5981ff: ret 4
      case 0x598202:
        R.sub((R.esi >>> 0), 0x6d6, 32); // 598202: cmp esi, 0x6d6
        if (!R.cL) { pc = 0x5982d6; continue; } // 598208: jge 0x5982d6
        pc = 0x59820e; continue;
      case 0x59820e:
        R.esi = (0x6d6) | 0; // 59820e: mov esi, 0x6d6
        R.edi = (R.pop()) | 0; // 598213: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 598214: mov eax, esi
        R.esi = (R.pop()) | 0; // 598216: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 598217: add esp, 0x18
        return R.ret(1); // 59821a: ret 4
      case 0x59821d:
        R.sub((R.esi >>> 0), 0x4e20, 32); // 59821d: cmp esi, 0x4e20
        if (R.cLE) { pc = 0x598234; continue; } // 598223: jle 0x598234
        pc = 0x598225; continue;
      case 0x598225:
        R.esi = (0x4e20) | 0; // 598225: mov esi, 0x4e20
        R.edi = (R.pop()) | 0; // 59822a: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 59822b: mov eax, esi
        R.esi = (R.pop()) | 0; // 59822d: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 59822e: add esp, 0x18
        return R.ret(1); // 598231: ret 4
      case 0x598234:
        R.sub((R.esi >>> 0), 0x1f4, 32); // 598234: cmp esi, 0x1f4
        if (!R.cL) { pc = 0x5982d6; continue; } // 59823a: jge 0x5982d6
        pc = 0x598240; continue;
      case 0x598240:
        R.esi = (0x1f4) | 0; // 598240: mov esi, 0x1f4
        R.edi = (R.pop()) | 0; // 598245: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 598246: mov eax, esi
        R.esi = (R.pop()) | 0; // 598248: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 598249: add esp, 0x18
        return R.ret(1); // 59824c: ret 4
      case 0x59824f:
        R.sub((R.esi >>> 0), 0x7d0, 32); // 59824f: cmp esi, 0x7d0
        if (R.cLE) { pc = 0x5982c2; continue; } // 598255: jle 0x5982c2
        pc = 0x598257; continue;
      case 0x598257:
        R.esi = (0x7d0) | 0; // 598257: mov esi, 0x7d0
        R.edi = (R.pop()) | 0; // 59825c: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 59825d: mov eax, esi
        R.esi = (R.pop()) | 0; // 59825f: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 598260: add esp, 0x18
        return R.ret(1); // 598263: ret 4
      case 0x598266:
        R.sub((R.esi >>> 0), 0x1d4c, 32); // 598266: cmp esi, 0x1d4c
        if (R.cLE) { pc = 0x59827d; continue; } // 59826c: jle 0x59827d
        pc = 0x59826e; continue;
      case 0x59826e:
        R.esi = (0x1d4c) | 0; // 59826e: mov esi, 0x1d4c
        R.edi = (R.pop()) | 0; // 598273: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 598274: mov eax, esi
        R.esi = (R.pop()) | 0; // 598276: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 598277: add esp, 0x18
        return R.ret(1); // 59827a: ret 4
      case 0x59827d:
        R.sub((R.esi >>> 0), 0xfa, 32); // 59827d: cmp esi, 0xfa
        if (!R.cL) { pc = 0x5982d6; continue; } // 598283: jge 0x5982d6
        pc = 0x598285; continue;
      case 0x598285:
        R.esi = (0xfa) | 0; // 598285: mov esi, 0xfa
        R.edi = (R.pop()) | 0; // 59828a: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 59828b: mov eax, esi
        R.esi = (R.pop()) | 0; // 59828d: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 59828e: add esp, 0x18
        return R.ret(1); // 598291: ret 4
      case 0x598294:
        R.sub((R.esi >>> 0), 0x5dc, 32); // 598294: cmp esi, 0x5dc
        if (R.cLE) { pc = 0x5982c2; continue; } // 59829a: jle 0x5982c2
        pc = 0x59829c; continue;
      case 0x59829c:
        R.esi = (0x5dc) | 0; // 59829c: mov esi, 0x5dc
        R.edi = (R.pop()) | 0; // 5982a1: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 5982a2: mov eax, esi
        R.esi = (R.pop()) | 0; // 5982a4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5982a5: add esp, 0x18
        return R.ret(1); // 5982a8: ret 4
      case 0x5982ab:
        R.sub((R.esi >>> 0), 0x3e8, 32); // 5982ab: cmp esi, 0x3e8
        if (R.cLE) { pc = 0x5982c2; continue; } // 5982b1: jle 0x5982c2
        pc = 0x5982b3; continue;
      case 0x5982b3:
        R.esi = (0x3e8) | 0; // 5982b3: mov esi, 0x3e8
        R.edi = (R.pop()) | 0; // 5982b8: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 5982b9: mov eax, esi
        R.esi = (R.pop()) | 0; // 5982bb: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5982bc: add esp, 0x18
        return R.ret(1); // 5982bf: ret 4
      case 0x5982c2:
        R.sub((R.esi >>> 0), 0x7d, 32); // 5982c2: cmp esi, 0x7d
        if (!R.cL) { pc = 0x5982d6; continue; } // 5982c5: jge 0x5982d6
        pc = 0x5982c7; continue;
      case 0x5982c7:
        R.esi = (0x7d) | 0; // 5982c7: mov esi, 0x7d
        R.edi = (R.pop()) | 0; // 5982cc: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 5982cd: mov eax, esi
        R.esi = (R.pop()) | 0; // 5982cf: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5982d0: add esp, 0x18
        return R.ret(1); // 5982d3: ret 4
      case 0x5982d6:
        R.sub((R.esi >>> 0), 0x3d090, 32); // 5982d6: cmp esi, 0x3d090
        if (R.cLE) { pc = 0x5982e3; continue; } // 5982dc: jle 0x5982e3
        pc = 0x5982de; continue;
      case 0x5982de:
        R.esi = (0x3d090) | 0; // 5982de: mov esi, 0x3d090
        pc = 0x5982e3; continue;
      case 0x5982e3:
        R.eax = ((R.esi >>> 0)) | 0; // 5982e3: mov eax, esi
        R.edi = (R.pop()) | 0; // 5982e5: pop edi
        R.esi = (R.pop()) | 0; // 5982e6: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5982e7: add esp, 0x18
        return R.ret(1); // 5982ea: ret 4
      default: throw new Error(`f_597db0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
