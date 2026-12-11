// 0x6c0c60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5c6710=1tc, 5e8290=9, 6f56c0=2tc, 7165b0=1tc, 717410=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c0c60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c0c60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c0c60:
        R.esp = (R.sub((R.esp >>> 0), 0x220, 32)) | 0; // 6c0c60: sub esp, 0x220
        R.push((R.ebx >>> 0)); // 6c0c66: push ebx
        R.push((R.ebp >>> 0)); // 6c0c67: push ebp
        R.ebp = (((R.m.u8(((R.esp + 0x22c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c0c68: movsx ebp, byte ptr [esp + 0x22c]
        R.push((R.esi >>> 0)); // 6c0c70: push esi
        R.push((R.edi >>> 0)); // 6c0c71: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6c0c72: mov edi, ecx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c0c74: xor eax, eax
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, 0x0); // 6c0c76: mov byte ptr [esp + 0x2b], 0
        R.m.w16(((R.edi + R.ebp * 2 + 0x1da) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c0c7b: mov word ptr [edi + ebp*2 + 0x1da], ax
        R.m.w16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c0c83: mov word ptr [edi + ebp*2 + 0x1de], ax
        R.m.w16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c0c8b: mov word ptr [edi + ebp*2 + 0x1e2], ax
        R.m.w16(((R.edi + R.ebp * 2 + 0x1e6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c0c93: mov word ptr [edi + ebp*2 + 0x1e6], ax
        R.m.w16(((R.edi + R.ebp * 2 + 0x1ea) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c0c9b: mov word ptr [edi + ebp*2 + 0x1ea], ax
        R.m.w16(((R.edi + R.ebp * 2 + 0x1ee) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c0ca3: mov word ptr [edi + ebp*2 + 0x1ee], ax
        R.m.w16(((R.edi + R.ebp * 2 + 0x1f2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c0cab: mov word ptr [edi + ebp*2 + 0x1f2], ax
        R.eax = (((R.ebp * 8) | 0)) | 0; // 6c0cb3: lea eax, [ebp*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6c0cba: sub eax, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c0cbc: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6c0cbf: sub eax, ebp
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c0cc1: lea eax, [eax + eax*4]
        R.esi = (((R.edi + R.eax * 8 + 0x4796) | 0)) | 0; // 6c0cc4: lea esi, [edi + eax*8 + 0x4796]
        pc = 0x6c0ccb; continue;
      case 0x6c0ccb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0ccb: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c0cce: test al, al
        if (R.cL) { pc = 0x6c1aa2; continue; } // 6c0cd0: jl 0x6c1aa2
        pc = 0x6c0cd6; continue;
      case 0x6c0cd6:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6c0cd6: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c0cd9: test eax, eax
        if (R.zf) { pc = 0x6c1b42; continue; } // 6c0cdb: je 0x6c1b42
        pc = 0x6c0ce1; continue;
      case 0x6c0ce1:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6c0ce1: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (0x1e) | 0; // 6c0ce4: mov eax, 0x1e
        R.push(0xffffffff); // 6c0ce9: push -1
        R.push((R.ecx >>> 0)); // 6c0ceb: push ecx
        R.edx = (((R.m.u8(((R.ecx + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c0cec: movsx edx, byte ptr [ecx + 0x3c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c0cf0: sub eax, edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6c0cf2: mov ecx, esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6c0cf4: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6c0cf8: fild dword ptr [esp + 0x24]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6c0cfc: fstp dword ptr [esp]
        R.call(0x6f56c0, { n: 2, thisEcx: true, calleeClean: true }); // 6c0cff: call 0x6f56c0
        R.ecx = ((R.esi >>> 0)) | 0; // 6c0d04: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c0d06: call 0x717410
        R.fpush(R.f32(((R.esi + 0xdd) | 0))); // 6c0d0b: fld dword ptr [esi + 0xdd]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xcd) | 0)); // 6c0d11: fadd dword ptr [esi + 0xcd]
        R.ebx = ((R.eax >>> 0)) | 0; // 6c0d17: mov ebx, eax
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6c0d19: mov eax, dword ptr [esi + 0x6d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c0d1c: test eax, eax
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xc1) | 0)); // 6c0d1e: fadd dword ptr [esi + 0xc1]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 6c0d24: mov dword ptr [esp + 0x24], ebx
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x7d) | 0)); // 6c0d28: fadd dword ptr [esi + 0x7d]
        R.st[0] = R.st[0] + 50.0; // 6c0d2b: fadd dword ptr [0x969560]
        R.st[0] = R.st[0] * 0.5; // 6c0d31: fmul dword ptr [0x968f18]
        R.st[0] = R.st[0] + 48.0; // 6c0d37: fadd dword ptr [0x96d3c8]
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6c0d3d: fld dword ptr [esi + 0x4d]
        R.st[0] = R.st[0] * 0.01; // 6c0d40: fmul qword ptr [0x967898]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c0d46: faddp st(1)
        R.st[0] = R.st[0] - 100.0; // 6c0d48: fsub qword ptr [0x9688a8]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6c0d4e: fstp dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x6c0fc3; continue; } // 6c0d52: je 0x6c0fc3
        pc = 0x6c0d58; continue;
      case 0x6c0d58:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0d58: mov cl, byte ptr [eax + 0x2f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6c0d5b: sar cl, 2
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c0d5e: movsx edx, cl
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6c0d61: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c0d65: fild dword ptr [esp + 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6c0d69: test bl, 4
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x14) | 0)); // 6c0d6c: fadd dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x6c0d86; continue; } // 6c0d70: je 0x6c0d86
        pc = 0x6c0d72; continue;
      case 0x6c0d72:
        R.ecx = (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c0d72: movsx ecx, word ptr [eax + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6c0d76: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c0d7a: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.1; // 6c0d7e: fmul qword ptr [0x967880]
        pc = 0x6c0dca; continue; // 6c0d84: jmp 0x6c0dca
      case 0x6c0d86:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6c0d86: test bl, 2
        if (R.zf) { pc = 0x6c0d9f; continue; } // 6c0d89: je 0x6c0d9f
        pc = 0x6c0d8b; continue;
      case 0x6c0d8b:
        R.edx = (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c0d8b: movsx edx, word ptr [eax + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6c0d8f: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c0d93: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.1; // 6c0d97: fmul qword ptr [0x967880]
        pc = 0x6c0dca; continue; // 6c0d9d: jmp 0x6c0dca
      case 0x6c0d9f:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6c0d9f: test bl, 8
        if (R.zf) { pc = 0x6c0db8; continue; } // 6c0da2: je 0x6c0db8
        pc = 0x6c0da4; continue;
      case 0x6c0da4:
        R.ecx = (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c0da4: movsx ecx, word ptr [eax + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6c0da8: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c0dac: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.028; // 6c0db0: fmul qword ptr [0x96d3c0]
        pc = 0x6c0dca; continue; // 6c0db6: jmp 0x6c0dca
      case 0x6c0db8:
        R.edx = (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c0db8: movsx edx, word ptr [eax + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6c0dbc: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c0dc0: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.01; // 6c0dc4: fmul qword ptr [0x967898]
        pc = 0x6c0dca; continue;
      case 0x6c0dca:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0dca: mov cl, byte ptr [eax + 0x32]
        R.st[0] = R.st[0] + R.st[1]; // 6c0dcd: fadd st(1)
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 6c0dcf: cmp cl, 0xf
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6c0dd2: fstp dword ptr [esp + 0x14]
        R.fpop(); // 6c0dd6: fstp st(0)
        if (R.cLE) { pc = 0x6c0de6; continue; } // 6c0dd8: jle 0x6c0de6
        pc = 0x6c0dda; continue;
      case 0x6c0dda:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0dda: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6c0dde: fmul dword ptr [0x96d3b8]
        pc = 0x6c0e06; continue; // 6c0de4: jmp 0x6c0e06
      case 0x6c0de6:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6c0de6: cmp cl, 6
        if (!R.cL) { pc = 0x6c0df7; continue; } // 6c0de9: jge 0x6c0df7
        pc = 0x6c0deb; continue;
      case 0x6c0deb:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0deb: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c0def: fmul dword ptr [0x96b014]
        pc = 0x6c0e06; continue; // 6c0df5: jmp 0x6c0e06
      case 0x6c0df7:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6c0df7: cmp cl, 0xa
        if (!R.cL) { pc = 0x6c0e0a; continue; } // 6c0dfa: jge 0x6c0e0a
        pc = 0x6c0dfc; continue;
      case 0x6c0dfc:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0dfc: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.9800000190734863; // 6c0e00: fmul dword ptr [0x96d3b4]
        pc = 0x6c0e06; continue;
      case 0x6c0e06:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6c0e06: fstp dword ptr [esp + 0x14]
        pc = 0x6c0e0a; continue;
      case 0x6c0e0a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0e0a: mov cl, byte ptr [eax + 0x3c]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 6c0e0d: cmp cl, 0xf
        if (R.cLE) { pc = 0x6c0e1e; continue; } // 6c0e10: jle 0x6c0e1e
        pc = 0x6c0e12; continue;
      case 0x6c0e12:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0e12: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6c0e16: fmul dword ptr [0x96d3b8]
        pc = 0x6c0e3e; continue; // 6c0e1c: jmp 0x6c0e3e
      case 0x6c0e1e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6c0e1e: cmp cl, 6
        if (!R.cL) { pc = 0x6c0e2f; continue; } // 6c0e21: jge 0x6c0e2f
        pc = 0x6c0e23; continue;
      case 0x6c0e23:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0e23: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6c0e27: fmul dword ptr [0x96a32c]
        pc = 0x6c0e3e; continue; // 6c0e2d: jmp 0x6c0e3e
      case 0x6c0e2f:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6c0e2f: cmp cl, 0xa
        if (!R.cL) { pc = 0x6c0e42; continue; } // 6c0e32: jge 0x6c0e42
        pc = 0x6c0e34; continue;
      case 0x6c0e34:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0e34: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c0e38: fmul dword ptr [0x96b014]
        pc = 0x6c0e3e; continue;
      case 0x6c0e3e:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6c0e3e: fstp dword ptr [esp + 0x14]
        pc = 0x6c0e42; continue;
      case 0x6c0e42:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0e42: mov cl, byte ptr [eax + 0x44]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 6c0e45: cmp cl, 0xf
        if (R.cLE) { pc = 0x6c0e56; continue; } // 6c0e48: jle 0x6c0e56
        pc = 0x6c0e4a; continue;
      case 0x6c0e4a:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0e4a: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.0199999809265137; // 6c0e4e: fmul dword ptr [0x96d3b0]
        pc = 0x6c0e76; continue; // 6c0e54: jmp 0x6c0e76
      case 0x6c0e56:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6c0e56: cmp cl, 6
        if (!R.cL) { pc = 0x6c0e67; continue; } // 6c0e59: jge 0x6c0e67
        pc = 0x6c0e5b; continue;
      case 0x6c0e5b:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0e5b: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c0e5f: fmul dword ptr [0x96b014]
        pc = 0x6c0e76; continue; // 6c0e65: jmp 0x6c0e76
      case 0x6c0e67:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6c0e67: cmp cl, 0xa
        if (!R.cL) { pc = 0x6c0e7a; continue; } // 6c0e6a: jge 0x6c0e7a
        pc = 0x6c0e6c; continue;
      case 0x6c0e6c:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0e6c: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.9800000190734863; // 6c0e70: fmul dword ptr [0x96d3b4]
        pc = 0x6c0e76; continue;
      case 0x6c0e76:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6c0e76: fstp dword ptr [esp + 0x14]
        pc = 0x6c0e7a; continue;
      case 0x6c0e7a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0e7a: mov cl, byte ptr [eax + 0x3e]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 6c0e7d: cmp cl, 0xf
        if (R.cLE) { pc = 0x6c0e8e; continue; } // 6c0e80: jle 0x6c0e8e
        pc = 0x6c0e82; continue;
      case 0x6c0e82:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0e82: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6c0e86: fmul dword ptr [0x96d3b8]
        pc = 0x6c0eae; continue; // 6c0e8c: jmp 0x6c0eae
      case 0x6c0e8e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6c0e8e: cmp cl, 6
        if (!R.cL) { pc = 0x6c0e9f; continue; } // 6c0e91: jge 0x6c0e9f
        pc = 0x6c0e93; continue;
      case 0x6c0e93:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0e93: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c0e97: fmul dword ptr [0x96b014]
        pc = 0x6c0eae; continue; // 6c0e9d: jmp 0x6c0eae
      case 0x6c0e9f:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6c0e9f: cmp cl, 0xa
        if (!R.cL) { pc = 0x6c0eb2; continue; } // 6c0ea2: jge 0x6c0eb2
        pc = 0x6c0ea4; continue;
      case 0x6c0ea4:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0ea4: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.9800000190734863; // 6c0ea8: fmul dword ptr [0x96d3b4]
        pc = 0x6c0eae; continue;
      case 0x6c0eae:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6c0eae: fstp dword ptr [esp + 0x14]
        pc = 0x6c0eb2; continue;
      case 0x6c0eb2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0eb2: mov cl, byte ptr [eax + 0x1e]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 6c0eb5: cmp cl, 0xf
        if (R.cLE) { pc = 0x6c0ec6; continue; } // 6c0eb8: jle 0x6c0ec6
        pc = 0x6c0eba; continue;
      case 0x6c0eba:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0eba: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6c0ebe: fmul dword ptr [0x96d3b8]
        pc = 0x6c0ee6; continue; // 6c0ec4: jmp 0x6c0ee6
      case 0x6c0ec6:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6c0ec6: cmp cl, 6
        if (!R.cL) { pc = 0x6c0ed7; continue; } // 6c0ec9: jge 0x6c0ed7
        pc = 0x6c0ecb; continue;
      case 0x6c0ecb:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0ecb: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c0ecf: fmul dword ptr [0x96b014]
        pc = 0x6c0ee6; continue; // 6c0ed5: jmp 0x6c0ee6
      case 0x6c0ed7:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6c0ed7: cmp cl, 0xa
        if (!R.cL) { pc = 0x6c0eea; continue; } // 6c0eda: jge 0x6c0eea
        pc = 0x6c0edc; continue;
      case 0x6c0edc:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0edc: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.9800000190734863; // 6c0ee0: fmul dword ptr [0x96d3b4]
        pc = 0x6c0ee6; continue;
      case 0x6c0ee6:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6c0ee6: fstp dword ptr [esp + 0x14]
        pc = 0x6c0eea; continue;
      case 0x6c0eea:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0eea: mov cl, byte ptr [eax + 0x2e]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 6c0eed: cmp cl, 0xf
        if (R.cLE) { pc = 0x6c0efe; continue; } // 6c0ef0: jle 0x6c0efe
        pc = 0x6c0ef2; continue;
      case 0x6c0ef2:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0ef2: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.0199999809265137; // 6c0ef6: fmul dword ptr [0x96d3b0]
        pc = 0x6c0f1e; continue; // 6c0efc: jmp 0x6c0f1e
      case 0x6c0efe:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6c0efe: cmp cl, 6
        if (!R.cL) { pc = 0x6c0f0f; continue; } // 6c0f01: jge 0x6c0f0f
        pc = 0x6c0f03; continue;
      case 0x6c0f03:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0f03: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c0f07: fmul dword ptr [0x96b014]
        pc = 0x6c0f1e; continue; // 6c0f0d: jmp 0x6c0f1e
      case 0x6c0f0f:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6c0f0f: cmp cl, 0xa
        if (!R.cL) { pc = 0x6c0f22; continue; } // 6c0f12: jge 0x6c0f22
        pc = 0x6c0f14; continue;
      case 0x6c0f14:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0f14: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.9800000190734863; // 6c0f18: fmul dword ptr [0x96d3b4]
        pc = 0x6c0f1e; continue;
      case 0x6c0f1e:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6c0f1e: fstp dword ptr [esp + 0x14]
        pc = 0x6c0f22; continue;
      case 0x6c0f22:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0f22: mov cl, byte ptr [eax + 0x2b]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 6c0f25: cmp cl, 0xf
        if (R.cLE) { pc = 0x6c0f36; continue; } // 6c0f28: jle 0x6c0f36
        pc = 0x6c0f2a; continue;
      case 0x6c0f2a:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0f2a: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.0199999809265137; // 6c0f2e: fmul dword ptr [0x96d3b0]
        pc = 0x6c0f56; continue; // 6c0f34: jmp 0x6c0f56
      case 0x6c0f36:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6c0f36: cmp cl, 6
        if (!R.cL) { pc = 0x6c0f47; continue; } // 6c0f39: jge 0x6c0f47
        pc = 0x6c0f3b; continue;
      case 0x6c0f3b:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0f3b: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c0f3f: fmul dword ptr [0x96b014]
        pc = 0x6c0f56; continue; // 6c0f45: jmp 0x6c0f56
      case 0x6c0f47:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6c0f47: cmp cl, 0xa
        if (!R.cL) { pc = 0x6c0f5a; continue; } // 6c0f4a: jge 0x6c0f5a
        pc = 0x6c0f4c; continue;
      case 0x6c0f4c:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0f4c: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.9800000190734863; // 6c0f50: fmul dword ptr [0x96d3b4]
        pc = 0x6c0f56; continue;
      case 0x6c0f56:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6c0f56: fstp dword ptr [esp + 0x14]
        pc = 0x6c0f5a; continue;
      case 0x6c0f5a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0f5a: mov cl, byte ptr [eax + 0x36]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0f5d: mov bl, byte ptr [eax + 0x1b]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c0f60: add cl, bl
        R.sub(((R.ecx >>> 0) & 0xff), 0x23, 8); // 6c0f62: cmp cl, 0x23
        if (R.cLE) { pc = 0x6c0f73; continue; } // 6c0f65: jle 0x6c0f73
        pc = 0x6c0f67; continue;
      case 0x6c0f67:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0f67: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.0199999809265137; // 6c0f6b: fmul dword ptr [0x96d3b0]
        pc = 0x6c0f93; continue; // 6c0f71: jmp 0x6c0f93
      case 0x6c0f73:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6c0f73: cmp cl, 0xa
        if (!R.cL) { pc = 0x6c0f84; continue; } // 6c0f76: jge 0x6c0f84
        pc = 0x6c0f78; continue;
      case 0x6c0f78:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0f78: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6c0f7c: fmul dword ptr [0x96a32c]
        pc = 0x6c0f93; continue; // 6c0f82: jmp 0x6c0f93
      case 0x6c0f84:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 6c0f84: cmp cl, 0x14
        if (!R.cL) { pc = 0x6c0f97; continue; } // 6c0f87: jge 0x6c0f97
        pc = 0x6c0f89; continue;
      case 0x6c0f89:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0f89: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.9800000190734863; // 6c0f8d: fmul dword ptr [0x96d3b4]
        pc = 0x6c0f93; continue;
      case 0x6c0f93:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6c0f93: fstp dword ptr [esp + 0x14]
        pc = 0x6c0f97; continue;
      case 0x6c0f97:
        R.eax = (((R.m.u8(((R.eax + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c0f97: movsx eax, byte ptr [eax + 0x21]
        R.push((R.eax >>> 0)); // 6c0f9b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c0f9c: call 0x90cfc0
        R.push(0x14); // 6c0fa1: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 6c0fa3: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c0fa5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c0faa: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6c0fad: cmp ebx, eax
        if (!R.cL) { pc = 0x6c0fbf; continue; } // 6c0faf: jge 0x6c0fbf
        pc = 0x6c0fb1; continue;
      case 0x6c0fb1:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c0fb1: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 6c0fb5: fmul dword ptr [0x96d248]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6c0fbb: fstp dword ptr [esp + 0x14]
        pc = 0x6c0fbf; continue;
      case 0x6c0fbf:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6c0fbf: mov ebx, dword ptr [esp + 0x24]
        pc = 0x6c0fc3; continue;
      case 0x6c0fc3:
        R.fpush(R.f32(((R.esi + 0xf1) | 0))); // 6c0fc3: fld dword ptr [esi + 0xf1]
        R.st[0] = R.st[0] + R.st[0]; // 6c0fc9: fadd st(0), st(0)
        R.fpush(R.f32(((R.esi + 0xc5) | 0))); // 6c0fcb: fld dword ptr [esi + 0xc5]
        R.st[0] = R.st[0] + R.st[0]; // 6c0fd1: fadd st(0), st(0)
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6c0fd3: mov ecx, dword ptr [esi + 0x6d]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c0fd6: faddp st(1)
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6c0fd8: test ecx, ecx
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x9d) | 0)); // 6c0fda: fadd dword ptr [esi + 0x9d]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xa9) | 0)); // 6c0fe0: fadd dword ptr [esi + 0xa9]
        R.fpush(R.f32(((R.esi + 0x8d) | 0))); // 6c0fe6: fld dword ptr [esi + 0x8d]
        R.st[0] = R.st[0] * 1.5; // 6c0fec: fmul qword ptr [0x968940]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c0ff2: faddp st(1)
        R.st[0] = R.st[0] + 50.0; // 6c0ff4: fadd qword ptr [0x968ff8]
        R.st[0] = R.st[0] * 0.5; // 6c0ffa: fmul qword ptr [0x968968]
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6c1000: fld dword ptr [esi + 0x4d]
        R.st[0] = R.st[0] * 0.01; // 6c1003: fmul qword ptr [0x967898]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c1009: faddp st(1)
        R.st[0] = R.st[0] + 57.0; // 6c100b: fadd qword ptr [0x96d3a8]
        R.st[0] = R.st[0] - 100.0; // 6c1011: fsub qword ptr [0x9688a8]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c1017: fstp dword ptr [esp + 0x10]
        if (R.zf) { pc = 0x6c12a3; continue; } // 6c101b: je 0x6c12a3
        pc = 0x6c1021; continue;
      case 0x6c1021:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6c1021: test bl, 0x40
        if (R.zf) { pc = 0x6c103a; continue; } // 6c1024: je 0x6c103a
        pc = 0x6c1026; continue;
      case 0x6c1026:
        R.edx = (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1026: movsx edx, word ptr [ecx + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6c102a: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c102e: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.1; // 6c1032: fmul qword ptr [0x967880]
        pc = 0x6c1097; continue; // 6c1038: jmp 0x6c1097
      case 0x6c103a:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6c103a: test bl, 0x20
        if (R.zf) { pc = 0x6c1053; continue; } // 6c103d: je 0x6c1053
        pc = 0x6c103f; continue;
      case 0x6c103f:
        R.eax = (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c103f: movsx eax, word ptr [ecx + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6c1043: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c1047: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.26; // 6c104b: fmul qword ptr [0x96d3a0]
        pc = 0x6c1097; continue; // 6c1051: jmp 0x6c1097
      case 0x6c1053:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6c1053: test bl, 0x10
        if (R.zf) { pc = 0x6c106c; continue; } // 6c1056: je 0x6c106c
        pc = 0x6c1058; continue;
      case 0x6c1058:
        R.edx = (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1058: movsx edx, word ptr [ecx + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6c105c: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c1060: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.21; // 6c1064: fmul qword ptr [0x96d398]
        pc = 0x6c1097; continue; // 6c106a: jmp 0x6c1097
      case 0x6c106c:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6c106c: test bl, 8
        if (R.zf) { pc = 0x6c1085; continue; } // 6c106f: je 0x6c1085
        pc = 0x6c1071; continue;
      case 0x6c1071:
        R.eax = (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1071: movsx eax, word ptr [ecx + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6c1075: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c1079: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.0125; // 6c107d: fmul qword ptr [0x96a740]
        pc = 0x6c1097; continue; // 6c1083: jmp 0x6c1097
      case 0x6c1085:
        R.edx = (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1085: movsx edx, word ptr [ecx + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6c1089: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c108d: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.01; // 6c1091: fmul qword ptr [0x967898]
        pc = 0x6c1097; continue;
      case 0x6c1097:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c1097: mov al, byte ptr [ecx + 0x44]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x10) | 0)); // 6c109a: fadd dword ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c109e: cmp al, 0xf
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c10a0: fstp dword ptr [esp + 0x10]
        if (R.cLE) { pc = 0x6c10b2; continue; } // 6c10a4: jle 0x6c10b2
        pc = 0x6c10a6; continue;
      case 0x6c10a6:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c10a6: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6c10aa: fmul dword ptr [0x96d3b8]
        pc = 0x6c10c0; continue; // 6c10b0: jmp 0x6c10c0
      case 0x6c10b2:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6c10b2: cmp al, 5
        if (!R.cLE) { pc = 0x6c10c4; continue; } // 6c10b4: jg 0x6c10c4
        pc = 0x6c10b6; continue;
      case 0x6c10b6:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c10b6: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.9200000166893005; // 6c10ba: fmul dword ptr [0x96d394]
        pc = 0x6c10c0; continue;
      case 0x6c10c0:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c10c0: fstp dword ptr [esp + 0x10]
        pc = 0x6c10c4; continue;
      case 0x6c10c4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c10c4: mov al, byte ptr [ecx + 0x3c]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c10c7: cmp al, 0xf
        if (R.cLE) { pc = 0x6c10d7; continue; } // 6c10c9: jle 0x6c10d7
        pc = 0x6c10cb; continue;
      case 0x6c10cb:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c10cb: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.0199999809265137; // 6c10cf: fmul dword ptr [0x96d3b0]
        pc = 0x6c10e5; continue; // 6c10d5: jmp 0x6c10e5
      case 0x6c10d7:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6c10d7: cmp al, 5
        if (!R.cLE) { pc = 0x6c10e9; continue; } // 6c10d9: jg 0x6c10e9
        pc = 0x6c10db; continue;
      case 0x6c10db:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c10db: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c10df: fmul dword ptr [0x96b014]
        pc = 0x6c10e5; continue;
      case 0x6c10e5:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c10e5: fstp dword ptr [esp + 0x10]
        pc = 0x6c10e9; continue;
      case 0x6c10e9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c10e9: mov al, byte ptr [ecx + 0x35]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c10ec: cmp al, 0xf
        if (R.cLE) { pc = 0x6c10fc; continue; } // 6c10ee: jle 0x6c10fc
        pc = 0x6c10f0; continue;
      case 0x6c10f0:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c10f0: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.100000023841858; // 6c10f4: fmul dword ptr [0x96a33c]
        pc = 0x6c110a; continue; // 6c10fa: jmp 0x6c110a
      case 0x6c10fc:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6c10fc: cmp al, 5
        if (!R.cLE) { pc = 0x6c110e; continue; } // 6c10fe: jg 0x6c110e
        pc = 0x6c1100; continue;
      case 0x6c1100:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c1100: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6c1104: fmul dword ptr [0x96a32c]
        pc = 0x6c110a; continue;
      case 0x6c110a:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c110a: fstp dword ptr [esp + 0x10]
        pc = 0x6c110e; continue;
      case 0x6c110e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c110e: mov al, byte ptr [ecx + 0x37]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c1111: cmp al, 0xf
        if (R.cLE) { pc = 0x6c1121; continue; } // 6c1113: jle 0x6c1121
        pc = 0x6c1115; continue;
      case 0x6c1115:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c1115: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.149999976158142; // 6c1119: fmul dword ptr [0x96d390]
        pc = 0x6c113f; continue; // 6c111f: jmp 0x6c113f
      case 0x6c1121:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c1121: cmp al, 6
        if (!R.cL) { pc = 0x6c1131; continue; } // 6c1123: jge 0x6c1131
        pc = 0x6c1125; continue;
      case 0x6c1125:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c1125: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.800000011920929; // 6c1129: fmul dword ptr [0x96d38c]
        pc = 0x6c113f; continue; // 6c112f: jmp 0x6c113f
      case 0x6c1131:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c1131: cmp al, 0xa
        if (!R.cL) { pc = 0x6c1143; continue; } // 6c1133: jge 0x6c1143
        pc = 0x6c1135; continue;
      case 0x6c1135:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c1135: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.9200000166893005; // 6c1139: fmul dword ptr [0x96d394]
        pc = 0x6c113f; continue;
      case 0x6c113f:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c113f: fstp dword ptr [esp + 0x10]
        pc = 0x6c1143; continue;
      case 0x6c1143:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c1143: mov al, byte ptr [ecx + 0x43]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c1146: cmp al, 0xf
        if (R.cLE) { pc = 0x6c1156; continue; } // 6c1148: jle 0x6c1156
        pc = 0x6c114a; continue;
      case 0x6c114a:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c114a: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.149999976158142; // 6c114e: fmul dword ptr [0x96d390]
        pc = 0x6c1174; continue; // 6c1154: jmp 0x6c1174
      case 0x6c1156:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c1156: cmp al, 6
        if (!R.cL) { pc = 0x6c1166; continue; } // 6c1158: jge 0x6c1166
        pc = 0x6c115a; continue;
      case 0x6c115a:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c115a: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.800000011920929; // 6c115e: fmul dword ptr [0x96d38c]
        pc = 0x6c1174; continue; // 6c1164: jmp 0x6c1174
      case 0x6c1166:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c1166: cmp al, 0xa
        if (!R.cL) { pc = 0x6c1178; continue; } // 6c1168: jge 0x6c1178
        pc = 0x6c116a; continue;
      case 0x6c116a:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c116a: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.9200000166893005; // 6c116e: fmul dword ptr [0x96d394]
        pc = 0x6c1174; continue;
      case 0x6c1174:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c1174: fstp dword ptr [esp + 0x10]
        pc = 0x6c1178; continue;
      case 0x6c1178:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c1178: mov al, byte ptr [ecx + 0x40]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c117b: mov bl, byte ptr [ecx + 0x36]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c117e: mov dl, byte ptr [ecx + 0x26]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c1181: add al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c1183: mov bl, byte ptr [ecx + 0x1b]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c1186: add al, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c1188: add al, bl
        R.sub(((R.eax >>> 0) & 0xff), 0x4b, 8); // 6c118a: cmp al, 0x4b
        if (R.cLE) { pc = 0x6c119a; continue; } // 6c118c: jle 0x6c119a
        pc = 0x6c118e; continue;
      case 0x6c118e:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c118e: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.0800000429153442; // 6c1192: fmul dword ptr [0x96d388]
        pc = 0x6c11d4; continue; // 6c1198: jmp 0x6c11d4
      case 0x6c119a:
        R.sub(((R.eax >>> 0) & 0xff), 0x41, 8); // 6c119a: cmp al, 0x41
        if (R.cLE) { pc = 0x6c11aa; continue; } // 6c119c: jle 0x6c11aa
        pc = 0x6c119e; continue;
      case 0x6c119e:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c119e: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6c11a2: fmul dword ptr [0x96d3b8]
        pc = 0x6c11d4; continue; // 6c11a8: jmp 0x6c11d4
      case 0x6c11aa:
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 6c11aa: cmp al, 0x32
        if (R.cLE) { pc = 0x6c11ba; continue; } // 6c11ac: jle 0x6c11ba
        pc = 0x6c11ae; continue;
      case 0x6c11ae:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c11ae: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.0199999809265137; // 6c11b2: fmul dword ptr [0x96d3b0]
        pc = 0x6c11d4; continue; // 6c11b8: jmp 0x6c11d4
      case 0x6c11ba:
        R.sub(((R.eax >>> 0) & 0xff), 0x23, 8); // 6c11ba: cmp al, 0x23
        if (!R.cLE) { pc = 0x6c11d8; continue; } // 6c11bc: jg 0x6c11d8
        pc = 0x6c11be; continue;
      case 0x6c11be:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c11be: fld dword ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 6c11c2: cmp al, 0x19
        if (R.cLE) { pc = 0x6c11ce; continue; } // 6c11c4: jle 0x6c11ce
        pc = 0x6c11c6; continue;
      case 0x6c11c6:
        R.st[0] = R.st[0] * 0.9800000190734863; // 6c11c6: fmul dword ptr [0x96d3b4]
        pc = 0x6c11d4; continue; // 6c11cc: jmp 0x6c11d4
      case 0x6c11ce:
        R.st[0] = R.st[0] * 0.9200000166893005; // 6c11ce: fmul dword ptr [0x96d394]
        pc = 0x6c11d4; continue;
      case 0x6c11d4:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c11d4: fstp dword ptr [esp + 0x10]
        pc = 0x6c11d8; continue;
      case 0x6c11d8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c11d8: mov al, byte ptr [ecx + 0x1e]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c11db: cmp al, 0xf
        if (R.cLE) { pc = 0x6c11eb; continue; } // 6c11dd: jle 0x6c11eb
        pc = 0x6c11df; continue;
      case 0x6c11df:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c11df: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.100000023841858; // 6c11e3: fmul dword ptr [0x96a33c]
        pc = 0x6c1209; continue; // 6c11e9: jmp 0x6c1209
      case 0x6c11eb:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c11eb: cmp al, 0xa
        if (!R.cL) { pc = 0x6c11fb; continue; } // 6c11ed: jge 0x6c11fb
        pc = 0x6c11ef; continue;
      case 0x6c11ef:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c11ef: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c11f3: fmul dword ptr [0x96b014]
        pc = 0x6c1209; continue; // 6c11f9: jmp 0x6c1209
      case 0x6c11fb:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c11fb: cmp al, 6
        if (!R.cL) { pc = 0x6c120d; continue; } // 6c11fd: jge 0x6c120d
        pc = 0x6c11ff; continue;
      case 0x6c11ff:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c11ff: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6c1203: fmul dword ptr [0x96a32c]
        pc = 0x6c1209; continue;
      case 0x6c1209:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c1209: fstp dword ptr [esp + 0x10]
        pc = 0x6c120d; continue;
      case 0x6c120d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x33) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c120d: mov al, byte ptr [ecx + 0x33]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c1210: cmp al, 0xf
        if (R.cLE) { pc = 0x6c1220; continue; } // 6c1212: jle 0x6c1220
        pc = 0x6c1214; continue;
      case 0x6c1214:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c1214: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6c1218: fmul dword ptr [0x96d3b8]
        pc = 0x6c123e; continue; // 6c121e: jmp 0x6c123e
      case 0x6c1220:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c1220: cmp al, 6
        if (!R.cL) { pc = 0x6c1230; continue; } // 6c1222: jge 0x6c1230
        pc = 0x6c1224; continue;
      case 0x6c1224:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c1224: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c1228: fmul dword ptr [0x96b014]
        pc = 0x6c123e; continue; // 6c122e: jmp 0x6c123e
      case 0x6c1230:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c1230: cmp al, 0xa
        if (!R.cL) { pc = 0x6c1242; continue; } // 6c1232: jge 0x6c1242
        pc = 0x6c1234; continue;
      case 0x6c1234:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c1234: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.9800000190734863; // 6c1238: fmul dword ptr [0x96d3b4]
        pc = 0x6c123e; continue;
      case 0x6c123e:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c123e: fstp dword ptr [esp + 0x10]
        pc = 0x6c1242; continue;
      case 0x6c1242:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c1242: mov al, byte ptr [ecx + 0x3f]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c1245: cmp al, 0xf
        if (R.cLE) { pc = 0x6c1255; continue; } // 6c1247: jle 0x6c1255
        pc = 0x6c1249; continue;
      case 0x6c1249:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c1249: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.0199999809265137; // 6c124d: fmul dword ptr [0x96d3b0]
        pc = 0x6c1273; continue; // 6c1253: jmp 0x6c1273
      case 0x6c1255:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c1255: cmp al, 0xa
        if (!R.cL) { pc = 0x6c1265; continue; } // 6c1257: jge 0x6c1265
        pc = 0x6c1259; continue;
      case 0x6c1259:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c1259: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c125d: fmul dword ptr [0x96b014]
        pc = 0x6c1273; continue; // 6c1263: jmp 0x6c1273
      case 0x6c1265:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6c1265: cmp al, 5
        if (!R.cL) { pc = 0x6c1277; continue; } // 6c1267: jge 0x6c1277
        pc = 0x6c1269; continue;
      case 0x6c1269:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c1269: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6c126d: fmul dword ptr [0x96a32c]
        pc = 0x6c1273; continue;
      case 0x6c1273:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c1273: fstp dword ptr [esp + 0x10]
        pc = 0x6c1277; continue;
      case 0x6c1277:
        R.eax = (((R.m.u8(((R.ecx + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c1277: movsx eax, byte ptr [ecx + 0x21]
        R.push((R.eax >>> 0)); // 6c127b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c127c: call 0x90cfc0
        R.push(0x14); // 6c1281: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 6c1283: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c1285: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c128a: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6c128d: cmp ebx, eax
        if (!R.cL) { pc = 0x6c129f; continue; } // 6c128f: jge 0x6c129f
        pc = 0x6c1291; continue;
      case 0x6c1291:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c1291: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.75; // 6c1295: fmul dword ptr [0x96d248]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c129b: fstp dword ptr [esp + 0x10]
        pc = 0x6c129f; continue;
      case 0x6c129f:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6c129f: mov ebx, dword ptr [esp + 0x24]
        pc = 0x6c12a3; continue;
      case 0x6c12a3:
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6c12a3: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x71) | 0)); // 6c12a9: fadd dword ptr [esi + 0x71]
        R.fpush(R.f32(((R.esi + 0xb9) | 0))); // 6c12ac: fld dword ptr [esi + 0xb9]
        R.st[0] = R.st[0] * 1.5; // 6c12b2: fmul qword ptr [0x968940]
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6c12b8: mov ecx, dword ptr [esi + 0x6d]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6c12bb: test ecx, ecx
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c12bd: faddp st(1)
        R.fpush(R.f32(((R.esi + 0x99) | 0))); // 6c12bf: fld dword ptr [esi + 0x99]
        R.st[0] = R.st[0] + R.st[0]; // 6c12c5: fadd st(0), st(0)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c12c7: faddp st(1)
        R.fpush(R.f32(((R.esi + 0x7d) | 0))); // 6c12c9: fld dword ptr [esi + 0x7d]
        R.st[0] = R.st[0] * 1.5; // 6c12cc: fmul qword ptr [0x968940]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c12d2: faddp st(1)
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xa9) | 0)); // 6c12d4: fadd dword ptr [esi + 0xa9]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xc1) | 0)); // 6c12da: fadd dword ptr [esi + 0xc1]
        R.st[0] = R.st[0] + 50.0; // 6c12e0: fadd qword ptr [0x968ff8]
        R.st[0] = R.st[0] * 0.5; // 6c12e6: fmul qword ptr [0x968968]
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6c12ec: fld dword ptr [esi + 0x4d]
        R.st[0] = R.st[0] * 0.01; // 6c12ef: fmul qword ptr [0x967898]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c12f5: faddp st(1)
        R.st[0] = R.st[0] + 76.0; // 6c12f7: fadd qword ptr [0x96d380]
        R.st[0] = R.st[0] - 100.0; // 6c12fd: fsub qword ptr [0x9688a8]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c1303: fstp dword ptr [esp + 0x20]
        if (R.zf) { pc = 0x6c151a; continue; } // 6c1307: je 0x6c151a
        pc = 0x6c130d; continue;
      case 0x6c130d:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6c130d: test bl, 0x40
        if (R.zf) { pc = 0x6c1326; continue; } // 6c1310: je 0x6c1326
        pc = 0x6c1312; continue;
      case 0x6c1312:
        R.edx = (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1312: movsx edx, word ptr [ecx + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6c1316: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c131a: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.2; // 6c131e: fmul qword ptr [0x968918]
        pc = 0x6c1383; continue; // 6c1324: jmp 0x6c1383
      case 0x6c1326:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6c1326: test bl, 0x20
        if (R.zf) { pc = 0x6c133f; continue; } // 6c1329: je 0x6c133f
        pc = 0x6c132b; continue;
      case 0x6c132b:
        R.eax = (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c132b: movsx eax, word ptr [ecx + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6c132f: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c1333: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.11; // 6c1337: fmul qword ptr [0x96d378]
        pc = 0x6c1383; continue; // 6c133d: jmp 0x6c1383
      case 0x6c133f:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6c133f: test bl, 0x10
        if (R.zf) { pc = 0x6c1358; continue; } // 6c1342: je 0x6c1358
        pc = 0x6c1344; continue;
      case 0x6c1344:
        R.edx = (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1344: movsx edx, word ptr [ecx + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6c1348: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c134c: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.06; // 6c1350: fmul qword ptr [0x96d1e0]
        pc = 0x6c1383; continue; // 6c1356: jmp 0x6c1383
      case 0x6c1358:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6c1358: test bl, 8
        if (R.zf) { pc = 0x6c1371; continue; } // 6c135b: je 0x6c1371
        pc = 0x6c135d; continue;
      case 0x6c135d:
        R.eax = (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c135d: movsx eax, word ptr [ecx + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6c1361: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c1365: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.015; // 6c1369: fmul qword ptr [0x96d370]
        pc = 0x6c1383; continue; // 6c136f: jmp 0x6c1383
      case 0x6c1371:
        R.edx = (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1371: movsx edx, word ptr [ecx + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6c1375: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c1379: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.01; // 6c137d: fmul qword ptr [0x967898]
        pc = 0x6c1383; continue;
      case 0x6c1383:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c1383: mov al, byte ptr [ecx + 0x44]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x20) | 0)); // 6c1386: fadd dword ptr [esp + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c138a: cmp al, 0xf
        if (R.cLE) { pc = 0x6c1396; continue; } // 6c138c: jle 0x6c1396
        pc = 0x6c138e; continue;
      case 0x6c138e:
        R.st[0] = R.st[0] * 1.0199999809265137; // 6c138e: fmul dword ptr [0x96d3b0]
        pc = 0x6c13ac; continue; // 6c1394: jmp 0x6c13ac
      case 0x6c1396:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c1396: cmp al, 6
        if (!R.cL) { pc = 0x6c13a2; continue; } // 6c1398: jge 0x6c13a2
        pc = 0x6c139a; continue;
      case 0x6c139a:
        R.st[0] = R.st[0] * 0.949999988079071; // 6c139a: fmul dword ptr [0x96b014]
        pc = 0x6c13ac; continue; // 6c13a0: jmp 0x6c13ac
      case 0x6c13a2:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c13a2: cmp al, 0xa
        if (!R.cL) { pc = 0x6c13ac; continue; } // 6c13a4: jge 0x6c13ac
        pc = 0x6c13a6; continue;
      case 0x6c13a6:
        R.st[0] = R.st[0] * 0.9800000190734863; // 6c13a6: fmul dword ptr [0x96d3b4]
        pc = 0x6c13ac; continue;
      case 0x6c13ac:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c13ac: mov al, byte ptr [ecx + 0x3c]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c13af: cmp al, 0xf
        if (R.cLE) { pc = 0x6c13bb; continue; } // 6c13b1: jle 0x6c13bb
        pc = 0x6c13b3; continue;
      case 0x6c13b3:
        R.st[0] = R.st[0] * 1.0199999809265137; // 6c13b3: fmul dword ptr [0x96d3b0]
        pc = 0x6c13d1; continue; // 6c13b9: jmp 0x6c13d1
      case 0x6c13bb:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c13bb: cmp al, 6
        if (!R.cL) { pc = 0x6c13c7; continue; } // 6c13bd: jge 0x6c13c7
        pc = 0x6c13bf; continue;
      case 0x6c13bf:
        R.st[0] = R.st[0] * 0.949999988079071; // 6c13bf: fmul dword ptr [0x96b014]
        pc = 0x6c13d1; continue; // 6c13c5: jmp 0x6c13d1
      case 0x6c13c7:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c13c7: cmp al, 0xa
        if (!R.cL) { pc = 0x6c13d1; continue; } // 6c13c9: jge 0x6c13d1
        pc = 0x6c13cb; continue;
      case 0x6c13cb:
        R.st[0] = R.st[0] * 0.9800000190734863; // 6c13cb: fmul dword ptr [0x96d3b4]
        pc = 0x6c13d1; continue;
      case 0x6c13d1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c13d1: mov al, byte ptr [ecx + 0x35]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c13d4: cmp al, 0xf
        if (R.cLE) { pc = 0x6c13e0; continue; } // 6c13d6: jle 0x6c13e0
        pc = 0x6c13d8; continue;
      case 0x6c13d8:
        R.st[0] = R.st[0] * 1.0499999523162842; // 6c13d8: fmul dword ptr [0x96d3b8]
        pc = 0x6c13f6; continue; // 6c13de: jmp 0x6c13f6
      case 0x6c13e0:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c13e0: cmp al, 0xa
        if (R.cLE) { pc = 0x6c13ec; continue; } // 6c13e2: jle 0x6c13ec
        pc = 0x6c13e4; continue;
      case 0x6c13e4:
        R.st[0] = R.st[0] * 1.0199999809265137; // 6c13e4: fmul dword ptr [0x96d3b0]
        pc = 0x6c13f6; continue; // 6c13ea: jmp 0x6c13f6
      case 0x6c13ec:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c13ec: cmp al, 6
        if (!R.cL) { pc = 0x6c13f6; continue; } // 6c13ee: jge 0x6c13f6
        pc = 0x6c13f0; continue;
      case 0x6c13f0:
        R.st[0] = R.st[0] * 0.9200000166893005; // 6c13f0: fmul dword ptr [0x96d394]
        pc = 0x6c13f6; continue;
      case 0x6c13f6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c13f6: mov al, byte ptr [ecx + 0x31]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c13f9: cmp al, 0xf
        if (R.cLE) { pc = 0x6c1405; continue; } // 6c13fb: jle 0x6c1405
        pc = 0x6c13fd; continue;
      case 0x6c13fd:
        R.st[0] = R.st[0] * 1.0399999618530273; // 6c13fd: fmul dword ptr [0x96d368]
        pc = 0x6c141b; continue; // 6c1403: jmp 0x6c141b
      case 0x6c1405:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c1405: cmp al, 0xa
        if (R.cLE) { pc = 0x6c1411; continue; } // 6c1407: jle 0x6c1411
        pc = 0x6c1409; continue;
      case 0x6c1409:
        R.st[0] = R.st[0] * 1.0199999809265137; // 6c1409: fmul dword ptr [0x96d3b0]
        pc = 0x6c141b; continue; // 6c140f: jmp 0x6c141b
      case 0x6c1411:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c1411: cmp al, 6
        if (!R.cL) { pc = 0x6c141b; continue; } // 6c1413: jge 0x6c141b
        pc = 0x6c1415; continue;
      case 0x6c1415:
        R.st[0] = R.st[0] * 0.9800000190734863; // 6c1415: fmul dword ptr [0x96d3b4]
        pc = 0x6c141b; continue;
      case 0x6c141b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c141b: mov al, byte ptr [ecx + 0x36]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c141e: mov bl, byte ptr [ecx + 0x26]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c1421: mov dl, byte ptr [ecx + 0x40]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c1424: add al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), R.m.u8(((R.ecx + 0x1b) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 6c1426: add al, byte ptr [ecx + 0x1b]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c1429: add al, dl
        R.sub(((R.eax >>> 0) & 0xff), 0x4b, 8); // 6c142b: cmp al, 0x4b
        if (R.cLE) { pc = 0x6c1437; continue; } // 6c142d: jle 0x6c1437
        pc = 0x6c142f; continue;
      case 0x6c142f:
        R.st[0] = R.st[0] * 1.0800000429153442; // 6c142f: fmul dword ptr [0x96d388]
        pc = 0x6c146d; continue; // 6c1435: jmp 0x6c146d
      case 0x6c1437:
        R.sub(((R.eax >>> 0) & 0xff), 0x41, 8); // 6c1437: cmp al, 0x41
        if (R.cLE) { pc = 0x6c1443; continue; } // 6c1439: jle 0x6c1443
        pc = 0x6c143b; continue;
      case 0x6c143b:
        R.st[0] = R.st[0] * 1.0499999523162842; // 6c143b: fmul dword ptr [0x96d3b8]
        pc = 0x6c146d; continue; // 6c1441: jmp 0x6c146d
      case 0x6c1443:
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 6c1443: cmp al, 0x32
        if (R.cLE) { pc = 0x6c144f; continue; } // 6c1445: jle 0x6c144f
        pc = 0x6c1447; continue;
      case 0x6c1447:
        R.st[0] = R.st[0] * 1.0199999809265137; // 6c1447: fmul dword ptr [0x96d3b0]
        pc = 0x6c146d; continue; // 6c144d: jmp 0x6c146d
      case 0x6c144f:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c144f: cmp al, 0xa
        if (!R.cL) { pc = 0x6c145b; continue; } // 6c1451: jge 0x6c145b
        pc = 0x6c1453; continue;
      case 0x6c1453:
        R.st[0] = R.st[0] * 0.6499999761581421; // 6c1453: fmul dword ptr [0x96d320]
        pc = 0x6c146d; continue; // 6c1459: jmp 0x6c146d
      case 0x6c145b:
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 6c145b: cmp al, 0x19
        if (!R.cL) { pc = 0x6c1467; continue; } // 6c145d: jge 0x6c1467
        pc = 0x6c145f; continue;
      case 0x6c145f:
        R.st[0] = R.st[0] * 0.8500000238418579; // 6c145f: fmul dword ptr [0x96d364]
        pc = 0x6c146d; continue; // 6c1465: jmp 0x6c146d
      case 0x6c1467:
        R.st[0] = R.st[0] * 0.949999988079071; // 6c1467: fmul dword ptr [0x96b014]
        pc = 0x6c146d; continue;
      case 0x6c146d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c146d: mov al, byte ptr [ecx + 0x1e]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c1470: fstp dword ptr [esp + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c1474: cmp al, 0xf
        if (R.cLE) { pc = 0x6c1484; continue; } // 6c1476: jle 0x6c1484
        pc = 0x6c1478; continue;
      case 0x6c1478:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c1478: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 1.0800000429153442; // 6c147c: fmul dword ptr [0x96d388]
        pc = 0x6c14a2; continue; // 6c1482: jmp 0x6c14a2
      case 0x6c1484:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c1484: cmp al, 6
        if (!R.cL) { pc = 0x6c1494; continue; } // 6c1486: jge 0x6c1494
        pc = 0x6c1488; continue;
      case 0x6c1488:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c1488: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6c148c: fmul dword ptr [0x96a32c]
        pc = 0x6c14a2; continue; // 6c1492: jmp 0x6c14a2
      case 0x6c1494:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c1494: cmp al, 0xa
        if (!R.cL) { pc = 0x6c14a6; continue; } // 6c1496: jge 0x6c14a6
        pc = 0x6c1498; continue;
      case 0x6c1498:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c1498: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.9700000286102295; // 6c149c: fmul dword ptr [0x96d360]
        pc = 0x6c14a2; continue;
      case 0x6c14a2:
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c14a2: fstp dword ptr [esp + 0x20]
        pc = 0x6c14a6; continue;
      case 0x6c14a6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x33) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c14a6: mov al, byte ptr [ecx + 0x33]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c14a9: cmp al, 0xf
        if (R.cLE) { pc = 0x6c14b9; continue; } // 6c14ab: jle 0x6c14b9
        pc = 0x6c14ad; continue;
      case 0x6c14ad:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c14ad: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 1.0800000429153442; // 6c14b1: fmul dword ptr [0x96d388]
        pc = 0x6c14d7; continue; // 6c14b7: jmp 0x6c14d7
      case 0x6c14b9:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c14b9: cmp al, 0xa
        if (R.cLE) { pc = 0x6c14c9; continue; } // 6c14bb: jle 0x6c14c9
        pc = 0x6c14bd; continue;
      case 0x6c14bd:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c14bd: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 1.0199999809265137; // 6c14c1: fmul dword ptr [0x96d3b0]
        pc = 0x6c14d7; continue; // 6c14c7: jmp 0x6c14d7
      case 0x6c14c9:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c14c9: cmp al, 6
        if (!R.cL) { pc = 0x6c14db; continue; } // 6c14cb: jge 0x6c14db
        pc = 0x6c14cd; continue;
      case 0x6c14cd:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c14cd: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.9200000166893005; // 6c14d1: fmul dword ptr [0x96d394]
        pc = 0x6c14d7; continue;
      case 0x6c14d7:
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c14d7: fstp dword ptr [esp + 0x20]
        pc = 0x6c14db; continue;
      case 0x6c14db:
        R.sub(((R.edx >>> 0) & 0xff), 0xf, 8); // 6c14db: cmp dl, 0xf
        if (R.cLE) { pc = 0x6c14ee; continue; } // 6c14de: jle 0x6c14ee
        pc = 0x6c14e0; continue;
      case 0x6c14e0:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c14e0: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6c14e4: fmul dword ptr [0x96d3b8]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c14ea: fstp dword ptr [esp + 0x20]
        pc = 0x6c14ee; continue;
      case 0x6c14ee:
        R.eax = (((R.m.u8(((R.ecx + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c14ee: movsx eax, byte ptr [ecx + 0x21]
        R.push((R.eax >>> 0)); // 6c14f2: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c14f3: call 0x90cfc0
        R.push(0x14); // 6c14f8: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 6c14fa: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c14fc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c1501: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6c1504: cmp ebx, eax
        if (!R.cL) { pc = 0x6c1516; continue; } // 6c1506: jge 0x6c1516
        pc = 0x6c1508; continue;
      case 0x6c1508:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c1508: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.75; // 6c150c: fmul dword ptr [0x96d248]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c1512: fstp dword ptr [esp + 0x20]
        pc = 0x6c1516; continue;
      case 0x6c1516:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6c1516: mov ebx, dword ptr [esp + 0x24]
        pc = 0x6c151a; continue;
      case 0x6c151a:
        R.fpush(R.f32(((R.esi + 0xd1) | 0))); // 6c151a: fld dword ptr [esi + 0xd1]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xcd) | 0)); // 6c1520: fadd dword ptr [esi + 0xcd]
        R.push(0x0); // 6c1526: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6c1528: mov ecx, esi
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xa5) | 0)); // 6c152a: fadd dword ptr [esi + 0xa5]
        R.st[0] = R.st[0] + 50.0; // 6c1530: fadd dword ptr [0x969560]
        R.st[0] = R.st[0] * 0.5; // 6c1536: fmul dword ptr [0x968f18]
        R.st[0] = R.st[0] + 50.0; // 6c153c: fadd dword ptr [0x969560]
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6c1542: fld dword ptr [esi + 0x4d]
        R.st[0] = R.st[0] * 0.01; // 6c1545: fmul qword ptr [0x967898]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c154b: faddp st(1)
        R.st[0] = R.st[0] - 100.0; // 6c154d: fsub qword ptr [0x9688a8]
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6c1553: fstp dword ptr [esp + 0x30]
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6c1557: fld dword ptr [esi + 0x4d]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6c155a: fstp dword ptr [esp + 0x28]
        R.call(0x7165b0, { n: 1, thisEcx: true, calleeClean: true }); // 6c155e: call 0x7165b0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c1563: movsx ecx, al
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6c1566: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c156a: fild dword ptr [esp + 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6c156e: test bl, 1
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x75) | 0)); // 6c1571: fadd dword ptr [esi + 0x75]
        R.st[0] = R.st[0] + 50.0; // 6c1574: fadd dword ptr [0x969560]
        R.st[0] = R.st[0] * 0.5; // 6c157a: fmul dword ptr [0x968f18]
        R.st[0] = R.st[0] + 50.0; // 6c1580: fadd dword ptr [0x969560]
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c1586: fld dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.01; // 6c158a: fmul qword ptr [0x967898]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c1590: faddp st(1)
        R.st[0] = R.st[0] - 100.0; // 6c1592: fsub qword ptr [0x9688a8]
        R.fpush(R.f32(((R.esi + 0xad) | 0))); // 6c1598: fld dword ptr [esi + 0xad]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xcd) | 0)); // 6c159e: fadd dword ptr [esi + 0xcd]
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6c15a4: fld dword ptr [esi + 0x4d]
        R.st[0] = R.st[0] * 0.01; // 6c15a7: fmul qword ptr [0x967898]
        R.fpush(R.st[1]); // 6c15ad: fld st(1)
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xa9) | 0)); // 6c15af: fadd dword ptr [esi + 0xa9]
        R.st[0] = R.st[0] + 50.0; // 6c15b5: fadd dword ptr [0x969560]
        R.st[0] = R.st[0] * 0.5; // 6c15bb: fmul dword ptr [0x968f18]
        R.st[0] = R.st[0] + 50.0; // 6c15c1: fadd dword ptr [0x969560]
        R.st[0] = R.st[0] + R.st[1]; // 6c15c7: fadd st(1)
        R.st[0] = R.st[0] - 100.0; // 6c15c9: fsub qword ptr [0x9688a8]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6c15cf: fstp dword ptr [esp + 0x1c]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6c15d3: fxch st(1)
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xa5) | 0)); // 6c15d5: fadd dword ptr [esi + 0xa5]
        R.st[0] = R.st[0] + 50.0; // 6c15db: fadd dword ptr [0x969560]
        R.st[0] = R.st[0] * 0.5; // 6c15e1: fmul dword ptr [0x968f18]
        R.st[0] = R.st[0] + 50.0; // 6c15e7: fadd dword ptr [0x969560]
        R.st[0] = R.st[0] + R.st[1]; // 6c15ed: fadd st(1)
        R.st[0] = R.st[0] - 100.0; // 6c15ef: fsub qword ptr [0x9688a8]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6c15f5: fstp dword ptr [esp + 0x24]
        R.fpop(); // 6c15f9: fstp st(0)
        if (R.zf) { pc = 0x6c1687; continue; } // 6c15fb: je 0x6c1687
        pc = 0x6c1601; continue;
      case 0x6c1601:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfffd, 16)); // 6c1601: add word ptr [esi + 0x35], -3
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c1606: mov cx, word ptr [esi + 0x35]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c160a: movsx edx, cx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6c160d: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6c1611: fild dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 7920.00048828125); R.fpop(); // 6c1615: fcomp dword ptr [0x96d35c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c161b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c161d: test ah, 0x41
        if (!R.zf) { pc = 0x6c1627; continue; } // 6c1620: jne 0x6c1627
        pc = 0x6c1622; continue;
      case 0x6c1622:
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 6c1622: add ecx, -5
        pc = 0x6c162a; continue; // 6c1625: jmp 0x6c162a
      case 0x6c1627:
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 6c1627: add ecx, 5
        pc = 0x6c162a; continue;
      case 0x6c162a:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c162a: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.16; // 6c162e: fmul qword ptr [0x96d330]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6c1634: mov word ptr [esi + 0x35], cx
        R.ftol(); // 6c1638: call 0x945640
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 6c163d: fld dword ptr [esp + 0x2c]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1da) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1da) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1641: add word ptr [edi + ebp*2 + 0x1da], ax
        R.st[0] = R.st[0] + R.st[0]; // 6c1649: fadd st(0), st(0)
        R.ftol(); // 6c164b: call 0x945640
        R.st[0] = R.st[0] * 0.1; // 6c1650: fmul qword ptr [0x967880]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1e6) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1e6) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1656: add word ptr [edi + ebp*2 + 0x1e6], ax
        R.ftol(); // 6c165e: call 0x945640
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c1663: fld dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.16; // 6c1667: fmul qword ptr [0x96d330]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1ea) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1ea) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c166d: add word ptr [edi + ebp*2 + 0x1ea], ax
        R.ftol(); // 6c1675: call 0x945640
        R.m.w16(((R.edi + R.ebp * 2 + 0x1f2) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1f2) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c167a: add word ptr [edi + ebp*2 + 0x1f2], ax
        pc = 0x6c1aa2; continue; // 6c1682: jmp 0x6c1aa2
      case 0x6c1687:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6c1687: test bl, 2
        if (R.zf) { pc = 0x6c175f; continue; } // 6c168a: je 0x6c175f
        pc = 0x6c1690; continue;
      case 0x6c1690:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfff3, 16)); // 6c1690: add word ptr [esi + 0x35], -0xd
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c1695: mov cx, word ptr [esi + 0x35]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c1699: movsx eax, cx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c169c: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c16a0: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], 5940.0); R.fpop(); // 6c16a4: fcomp dword ptr [0x96d358]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c16aa: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c16ac: test ah, 0x41
        if (!R.zf) { pc = 0x6c16b6; continue; } // 6c16af: jne 0x6c16b6
        pc = 0x6c16b1; continue;
      case 0x6c16b1:
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 6c16b1: add ecx, -5
        pc = 0x6c16b9; continue; // 6c16b4: jmp 0x6c16b9
      case 0x6c16b6:
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 6c16b6: add ecx, 5
        pc = 0x6c16b9; continue;
      case 0x6c16b9:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c16b9: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.05; // 6c16bd: fmul qword ptr [0x9689b8]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6c16c3: mov word ptr [esi + 0x35], cx
        R.ftol(); // 6c16c7: call 0x945640
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c16cc: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.2; // 6c16d0: fmul qword ptr [0x968918]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1da) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1da) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c16d6: add word ptr [edi + ebp*2 + 0x1da], ax
        R.ftol(); // 6c16de: call 0x945640
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c16e3: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.1; // 6c16e7: fmul qword ptr [0x967880]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c16ed: add word ptr [edi + ebp*2 + 0x1de], ax
        R.ftol(); // 6c16f5: call 0x945640
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 6c16fa: fld dword ptr [esp + 0x2c]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c16fe: add word ptr [edi + ebp*2 + 0x1e2], ax
        R.st[0] = R.st[0] * 0.25; // 6c1706: fmul qword ptr [0x9689e0]
        pc = 0x6c170c; continue;
      case 0x6c170c:
        R.ftol(); // 6c170c: call 0x945640
        R.st[0] = R.st[0] * 0.5; // 6c1711: fmul qword ptr [0x968968]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1e6) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1e6) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1717: add word ptr [edi + ebp*2 + 0x1e6], ax
        R.ftol(); // 6c171f: call 0x945640
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c1724: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.75; // 6c1728: fmul qword ptr [0x969040]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1ea) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1ea) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c172e: add word ptr [edi + ebp*2 + 0x1ea], ax
        R.ftol(); // 6c1736: call 0x945640
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c173b: fld dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.5; // 6c173f: fmul qword ptr [0x968968]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1ee) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1ee) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1745: add word ptr [edi + ebp*2 + 0x1ee], ax
        R.ftol(); // 6c174d: call 0x945640
        R.m.w16(((R.edi + R.ebp * 2 + 0x1f2) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1f2) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1752: add word ptr [edi + ebp*2 + 0x1f2], ax
        pc = 0x6c1aa2; continue; // 6c175a: jmp 0x6c1aa2
      case 0x6c175f:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6c175f: test bl, 4
        if (R.zf) { pc = 0x6c17df; continue; } // 6c1762: je 0x6c17df
        pc = 0x6c1764; continue;
      case 0x6c1764:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfff3, 16)); // 6c1764: add word ptr [esi + 0x35], -0xd
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c1769: mov cx, word ptr [esi + 0x35]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c176d: movsx edx, cx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6c1770: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1774: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], 5940.0); R.fpop(); // 6c1778: fcomp dword ptr [0x96d358]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c177e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c1780: test ah, 0x41
        if (!R.zf) { pc = 0x6c178a; continue; } // 6c1783: jne 0x6c178a
        pc = 0x6c1785; continue;
      case 0x6c1785:
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 6c1785: add ecx, -5
        pc = 0x6c178d; continue; // 6c1788: jmp 0x6c178d
      case 0x6c178a:
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 6c178a: add ecx, 5
        pc = 0x6c178d; continue;
      case 0x6c178d:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c178d: fld dword ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6c1791: mov word ptr [esi + 0x35], cx
        R.ftol(); // 6c1795: call 0x945640
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c179a: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.15; // 6c179e: fmul qword ptr [0x968f20]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1da) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1da) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c17a4: add word ptr [edi + ebp*2 + 0x1da], ax
        R.ftol(); // 6c17ac: call 0x945640
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c17b1: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.1; // 6c17b5: fmul qword ptr [0x967880]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c17bb: add word ptr [edi + ebp*2 + 0x1de], ax
        R.ftol(); // 6c17c3: call 0x945640
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 6c17c8: fld dword ptr [esp + 0x2c]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c17cc: add word ptr [edi + ebp*2 + 0x1e2], ax
        R.st[0] = R.st[0] * 0.2; // 6c17d4: fmul qword ptr [0x968918]
        pc = 0x6c170c; continue; // 6c17da: jmp 0x6c170c
      case 0x6c17df:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6c17df: test bl, 8
        if (R.zf) { pc = 0x6c1869; continue; } // 6c17e2: je 0x6c1869
        pc = 0x6c17e8; continue;
      case 0x6c17e8:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfff4, 16)); // 6c17e8: add word ptr [esi + 0x35], -0xc
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c17ed: mov cx, word ptr [esi + 0x35]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c17f1: movsx eax, cx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c17f4: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c17f8: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], 5610.0); R.fpop(); // 6c17fc: fcomp dword ptr [0x96d354]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c1802: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c1804: test ah, 0x41
        if (!R.zf) { pc = 0x6c180e; continue; } // 6c1807: jne 0x6c180e
        pc = 0x6c1809; continue;
      case 0x6c1809:
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 6c1809: add ecx, -5
        pc = 0x6c1811; continue; // 6c180c: jmp 0x6c1811
      case 0x6c180e:
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 6c180e: add ecx, 5
        pc = 0x6c1811; continue;
      case 0x6c1811:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c1811: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.85; // 6c1815: fmul qword ptr [0x969520]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6c181b: mov word ptr [esi + 0x35], cx
        R.ftol(); // 6c181f: call 0x945640
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c1824: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.255; // 6c1828: fmul qword ptr [0x96d328]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1da) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1da) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c182e: add word ptr [edi + ebp*2 + 0x1da], ax
        R.ftol(); // 6c1836: call 0x945640
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c183b: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.235; // 6c183f: fmul qword ptr [0x96d340]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1845: add word ptr [edi + ebp*2 + 0x1de], ax
        R.ftol(); // 6c184d: call 0x945640
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 6c1852: fld dword ptr [esp + 0x2c]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1856: add word ptr [edi + ebp*2 + 0x1e2], ax
        R.st[0] = R.st[0] * 0.15; // 6c185e: fmul qword ptr [0x968f20]
        pc = 0x6c170c; continue; // 6c1864: jmp 0x6c170c
      case 0x6c1869:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6c1869: test bl, 0x10
        if (R.zf) { pc = 0x6c18f3; continue; } // 6c186c: je 0x6c18f3
        pc = 0x6c1872; continue;
      case 0x6c1872:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfff8, 16)); // 6c1872: add word ptr [esi + 0x35], -8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c1877: mov cx, word ptr [esi + 0x35]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c187b: movsx edx, cx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6c187e: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1882: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], 6270.0); R.fpop(); // 6c1886: fcomp dword ptr [0x96d350]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c188c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c188e: test ah, 0x41
        if (!R.zf) { pc = 0x6c1898; continue; } // 6c1891: jne 0x6c1898
        pc = 0x6c1893; continue;
      case 0x6c1893:
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 6c1893: add ecx, -5
        pc = 0x6c189b; continue; // 6c1896: jmp 0x6c189b
      case 0x6c1898:
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 6c1898: add ecx, 5
        pc = 0x6c189b; continue;
      case 0x6c189b:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c189b: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.4; // 6c189f: fmul qword ptr [0x968e00]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6c18a5: mov word ptr [esi + 0x35], cx
        R.ftol(); // 6c18a9: call 0x945640
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c18ae: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.75; // 6c18b2: fmul qword ptr [0x969040]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1da) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1da) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c18b8: add word ptr [edi + ebp*2 + 0x1da], ax
        R.ftol(); // 6c18c0: call 0x945640
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c18c5: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.68; // 6c18c9: fmul qword ptr [0x96d338]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c18cf: add word ptr [edi + ebp*2 + 0x1de], ax
        R.ftol(); // 6c18d7: call 0x945640
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 6c18dc: fld dword ptr [esp + 0x2c]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c18e0: add word ptr [edi + ebp*2 + 0x1e2], ax
        R.st[0] = R.st[0] * 0.05; // 6c18e8: fmul qword ptr [0x967888]
        pc = 0x6c170c; continue; // 6c18ee: jmp 0x6c170c
      case 0x6c18f3:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6c18f3: test bl, 0x20
        if (R.zf) { pc = 0x6c19cb; continue; } // 6c18f6: je 0x6c19cb
        pc = 0x6c18fc; continue;
      case 0x6c18fc:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfff5, 16)); // 6c18fc: add word ptr [esi + 0x35], -0xb
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c1901: mov cx, word ptr [esi + 0x35]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c1905: movsx eax, cx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c1908: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c190c: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], 6929.99951171875); R.fpop(); // 6c1910: fcomp dword ptr [0x96d34c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c1916: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c1918: test ah, 0x41
        if (!R.zf) { pc = 0x6c1922; continue; } // 6c191b: jne 0x6c1922
        pc = 0x6c191d; continue;
      case 0x6c191d:
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 6c191d: add ecx, -5
        pc = 0x6c1925; continue; // 6c1920: jmp 0x6c1925
      case 0x6c1922:
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 6c1922: add ecx, 5
        pc = 0x6c1925; continue;
      case 0x6c1925:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c1925: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.15; // 6c1929: fmul qword ptr [0x968f20]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6c192f: mov word ptr [esi + 0x35], cx
        R.ftol(); // 6c1933: call 0x945640
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c1938: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.2; // 6c193c: fmul qword ptr [0x968978]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1da) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1da) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1942: add word ptr [edi + ebp*2 + 0x1da], ax
        R.ftol(); // 6c194a: call 0x945640
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c194f: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.95; // 6c1953: fmul qword ptr [0x9689d0]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1959: add word ptr [edi + ebp*2 + 0x1de], ax
        R.ftol(); // 6c1961: call 0x945640
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 6c1966: fld dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 0.02; // 6c196a: fmul qword ptr [0x968a98]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1970: add word ptr [edi + ebp*2 + 0x1e2], ax
        R.ftol(); // 6c1978: call 0x945640
        R.st[0] = R.st[0] * 0.5; // 6c197d: fmul qword ptr [0x968968]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1e6) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1e6) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1983: add word ptr [edi + ebp*2 + 0x1e6], ax
        R.ftol(); // 6c198b: call 0x945640
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c1990: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.75; // 6c1994: fmul qword ptr [0x969040]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1ea) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1ea) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c199a: add word ptr [edi + ebp*2 + 0x1ea], ax
        R.ftol(); // 6c19a2: call 0x945640
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c19a7: fld dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.35; // 6c19ab: fmul qword ptr [0x969510]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1ee) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1ee) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c19b1: add word ptr [edi + ebp*2 + 0x1ee], ax
        R.ftol(); // 6c19b9: call 0x945640
        R.m.w16(((R.edi + R.ebp * 2 + 0x1f2) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1f2) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c19be: add word ptr [edi + ebp*2 + 0x1f2], ax
        pc = 0x6c1aa2; continue; // 6c19c6: jmp 0x6c1aa2
      case 0x6c19cb:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6c19cb: test bl, 0x40
        if (R.zf) { pc = 0x6c1aa0; continue; } // 6c19ce: je 0x6c1aa0
        pc = 0x6c19d4; continue;
      case 0x6c19d4:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xffe7, 16)); // 6c19d4: add word ptr [esi + 0x35], -0x19
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c19d9: mov cx, word ptr [esi + 0x35]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c19dd: movsx edx, cx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6c19e0: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c19e4: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], 7590.0); R.fpop(); // 6c19e8: fcomp dword ptr [0x96d348]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c19ee: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c19f0: test ah, 0x41
        if (!R.zf) { pc = 0x6c19fa; continue; } // 6c19f3: jne 0x6c19fa
        pc = 0x6c19f5; continue;
      case 0x6c19f5:
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 6c19f5: add ecx, -5
        pc = 0x6c19fd; continue; // 6c19f8: jmp 0x6c19fd
      case 0x6c19fa:
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 6c19fa: add ecx, 5
        pc = 0x6c19fd; continue;
      case 0x6c19fd:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c19fd: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.05; // 6c1a01: fmul qword ptr [0x967888]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6c1a07: mov word ptr [esi + 0x35], cx
        R.ftol(); // 6c1a0b: call 0x945640
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c1a10: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.02; // 6c1a14: fmul qword ptr [0x968f88]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1da) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1da) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1a1a: add word ptr [edi + ebp*2 + 0x1da], ax
        R.ftol(); // 6c1a22: call 0x945640
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c1a27: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 1.5; // 6c1a2b: fmul qword ptr [0x968940]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1a31: add word ptr [edi + ebp*2 + 0x1de], ax
        R.ftol(); // 6c1a39: call 0x945640
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 6c1a3e: fld dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 0.02; // 6c1a42: fmul qword ptr [0x968a98]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1a48: add word ptr [edi + ebp*2 + 0x1e2], ax
        R.ftol(); // 6c1a50: call 0x945640
        R.st[0] = R.st[0] * 0.5; // 6c1a55: fmul qword ptr [0x968968]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1e6) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1e6) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1a5b: add word ptr [edi + ebp*2 + 0x1e6], ax
        R.ftol(); // 6c1a63: call 0x945640
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c1a68: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.5; // 6c1a6c: fmul qword ptr [0x968940]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1ea) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1ea) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1a72: add word ptr [edi + ebp*2 + 0x1ea], ax
        R.ftol(); // 6c1a7a: call 0x945640
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6c1a7f: fld dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.2; // 6c1a83: fmul qword ptr [0x968918]
        R.m.w16(((R.edi + R.ebp * 2 + 0x1ee) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1ee) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1a89: add word ptr [edi + ebp*2 + 0x1ee], ax
        R.ftol(); // 6c1a91: call 0x945640
        R.m.w16(((R.edi + R.ebp * 2 + 0x1f2) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.ebp * 2 + 0x1f2) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c1a96: add word ptr [edi + ebp*2 + 0x1f2], ax
        pc = 0x6c1aa2; continue; // 6c1a9e: jmp 0x6c1aa2
      case 0x6c1aa0:
        R.fpop(); // 6c1aa0: fstp st(0)
        pc = 0x6c1aa2; continue;
      case 0x6c1aa2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c1aa2: mov al, byte ptr [esp + 0x2b]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c1aa6: add esi, 0x1be
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c1aac: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6c1aae: cmp al, 0x14
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c1ab0: mov byte ptr [esp + 0x2b], al
        if (R.cL) { pc = 0x6c0ccb; continue; } // 6c1ab4: jl 0x6c0ccb
        pc = 0x6c1aba; continue;
      case 0x6c1aba:
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c1aba: mov eax, dword ptr [edi + 0x4792]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c1ac0: test eax, eax
        if (R.zf) { pc = 0x6c1c32; continue; } // 6c1ac2: je 0x6c1c32
        pc = 0x6c1ac8; continue;
      case 0x6c1ac8:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c1ac8: mov ecx, dword ptr [eax + 0x1c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6c1acb: test ecx, ecx
        if (R.zf) { pc = 0x6c1c32; continue; } // 6c1acd: je 0x6c1c32
        pc = 0x6c1ad3; continue;
      case 0x6c1ad3:
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6c1ad3: mov eax, dword ptr [eax + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c1ad6: test eax, eax
        if (R.zf) { pc = 0x6c1c32; continue; } // 6c1ad8: je 0x6c1c32
        pc = 0x6c1ade; continue;
      case 0x6c1ade:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6c1ade: mov ecx, dword ptr [ecx + 0x53]
        R.edx = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 6c1ae1: mov edx, dword ptr [eax + 0x5d]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6c1ae4: cmp edx, ecx
        if (!R.zf) { pc = 0x6c1c32; continue; } // 6c1ae6: jne 0x6c1c32
        pc = 0x6c1aec; continue;
      case 0x6c1aec:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6c1aec: test ecx, ecx
        if (R.zf) { pc = 0x6c1c32; continue; } // 6c1aee: je 0x6c1c32
        pc = 0x6c1af4; continue;
      case 0x6c1af4:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6c1af4: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 6c1af6: mov ecx, dword ptr [0x9cf314]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6c1afc: cmp eax, ecx
        if (R.zf) { pc = 0x6c1c10; continue; } // 6c1afe: je 0x6c1c10
        pc = 0x6c1b04; continue;
      case 0x6c1b04:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 6c1b04: cmp eax, dword ptr [0x9cf45c]
        if (R.zf) { pc = 0x6c1c10; continue; } // 6c1b0a: je 0x6c1c10
        pc = 0x6c1b10; continue;
      case 0x6c1b10:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf244) | 0) >>> 0), 32); // 6c1b10: cmp eax, dword ptr [0x9cf244]
        if (R.zf) { pc = 0x6c1c10; continue; } // 6c1b16: je 0x6c1c10
        pc = 0x6c1b1c; continue;
      case 0x6c1b1c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4a8) | 0) >>> 0), 32); // 6c1b1c: cmp eax, dword ptr [0x9cf4a8]
        if (!R.zf) { pc = 0x6c1bb2; continue; } // 6c1b22: jne 0x6c1bb2
        pc = 0x6c1b28; continue;
      case 0x6c1b28:
        R.ecx = (((R.m.u16(((R.edi + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1b28: movsx ecx, word ptr [edi + 0x1de]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6c1b2f: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1b33: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.25; // 6c1b37: fmul dword ptr [0x96b010]
        pc = 0x6c1c25; continue; // 6c1b3d: jmp 0x6c1c25
      case 0x6c1b42:
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 6c1b42: lea eax, [esp + 0x30]
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 6c1b46: lea ecx, [esp + 0x130]
        R.push((R.eax >>> 0)); // 6c1b4d: push eax
        R.push((R.ecx >>> 0)); // 6c1b4e: push ecx
        R.push(0x0); // 6c1b4f: push 0
        R.push(0x0); // 6c1b51: push 0
        R.push(0xa15884); // 6c1b53: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6c1b58: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6c1b5d: add esp, 0x14
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 6c1b60: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 6c1b64: lea eax, [esp + 0x130]
        R.push(0x1860); // 6c1b6b: push 0x1860
        R.push((R.edx >>> 0)); // 6c1b70: push edx
        R.push((R.eax >>> 0)); // 6c1b71: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6c1b72: call 0x90d130
        R.push((R.eax >>> 0)); // 6c1b77: push eax
        R.push(0x9870e8); // 6c1b78: push 0x9870e8
        R.push(0xae24d0); // 6c1b7d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6c1b82: call 0x944c9f
        R.push(0x0); // 6c1b87: push 0
        R.push(0xae24d0); // 6c1b89: push 0xae24d0
        R.push(0x9870e0); // 6c1b8e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6c1b93: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c1b98: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6c1b9b: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 6c1ba5: pop edi
        R.esi = (R.pop()) | 0; // 6c1ba6: pop esi
        R.ebp = (R.pop()) | 0; // 6c1ba7: pop ebp
        R.ebx = (R.pop()) | 0; // 6c1ba8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 6c1ba9: add esp, 0x220
        return R.ret(1); // 6c1baf: ret 4
      case 0x6c1bb2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf408) | 0) >>> 0), 32); // 6c1bb2: cmp eax, dword ptr [0x9cf408]
        if (R.zf) { pc = 0x6c1bf9; continue; } // 6c1bb8: je 0x6c1bf9
        pc = 0x6c1bba; continue;
      case 0x6c1bba:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 6c1bba: cmp eax, dword ptr [0x9cf2e4]
        if (R.zf) { pc = 0x6c1bf9; continue; } // 6c1bc0: je 0x6c1bf9
        pc = 0x6c1bc2; continue;
      case 0x6c1bc2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf338) | 0) >>> 0), 32); // 6c1bc2: cmp eax, dword ptr [0x9cf338]
        if (R.zf) { pc = 0x6c1be2; continue; } // 6c1bc8: je 0x6c1be2
        pc = 0x6c1bca; continue;
      case 0x6c1bca:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2c0) | 0) >>> 0), 32); // 6c1bca: cmp eax, dword ptr [0x9cf2c0]
        if (R.zf) { pc = 0x6c1be2; continue; } // 6c1bd0: je 0x6c1be2
        pc = 0x6c1bd2; continue;
      case 0x6c1bd2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf434) | 0) >>> 0), 32); // 6c1bd2: cmp eax, dword ptr [0x9cf434]
        if (R.zf) { pc = 0x6c1be2; continue; } // 6c1bd8: je 0x6c1be2
        pc = 0x6c1bda; continue;
      case 0x6c1bda:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 6c1bda: cmp eax, dword ptr [0x9cf300]
        if (!R.zf) { pc = 0x6c1c32; continue; } // 6c1be0: jne 0x6c1c32
        pc = 0x6c1be2; continue;
      case 0x6c1be2:
        R.edx = (((R.m.u16(((R.edi + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1be2: movsx edx, word ptr [edi + 0x1de]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6c1be9: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1bed: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.100000023841858; // 6c1bf1: fmul dword ptr [0x96a33c]
        pc = 0x6c1c25; continue; // 6c1bf7: jmp 0x6c1c25
      case 0x6c1bf9:
        R.eax = (((R.m.u16(((R.edi + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1bf9: movsx eax, word ptr [edi + 0x1de]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c1c00: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1c04: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6c1c08: fmul dword ptr [0x96d3b8]
        pc = 0x6c1c25; continue; // 6c1c0e: jmp 0x6c1c25
      case 0x6c1c10:
        R.ecx = (((R.m.u16(((R.edi + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1c10: movsx ecx, word ptr [edi + 0x1de]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6c1c17: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1c1b: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.149999976158142; // 6c1c1f: fmul dword ptr [0x96d390]
        pc = 0x6c1c25; continue;
      case 0x6c1c25:
        R.ftol(); // 6c1c25: call 0x945640
        R.m.w16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1c2a: mov word ptr [edi + ebp*2 + 0x1de], ax
        pc = 0x6c1c32; continue;
      case 0x6c1c32:
        R.edx = (((R.m.u16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1c32: movsx edx, word ptr [edi + ebp*2 + 0x1de]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6c1c3a: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1c3e: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6c1c42: fmul dword ptr [0x96d3b8]
        R.ftol(); // 6c1c48: call 0x945640
        R.m.w16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1c4d: mov word ptr [edi + ebp*2 + 0x1de], ax
        R.eax = (((R.m.u16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1c55: movsx eax, word ptr [edi + ebp*2 + 0x1e2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c1c5d: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1c61: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.0199999809265137; // 6c1c65: fmul dword ptr [0x96d3b0]
        R.ftol(); // 6c1c6b: call 0x945640
        R.m.w16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1c70: mov word ptr [edi + ebp*2 + 0x1e2], ax
        R.ecx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c1c78: mov ecx, dword ptr [edi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 6c1c7e: mov eax, dword ptr [ecx + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c1c81: test eax, eax
        if (R.zf) { pc = 0x6c1c99; continue; } // 6c1c83: je 0x6c1c99
        pc = 0x6c1c85; continue;
      case 0x6c1c85:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6c1c85: mov ecx, dword ptr [0xae2c74]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6c1c8b: test ecx, ecx
        if (R.zf) { pc = 0x6c1cbb; continue; } // 6c1c8d: je 0x6c1cbb
        pc = 0x6c1c8f; continue;
      case 0x6c1c8f:
        R.push((R.eax >>> 0)); // 6c1c8f: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6c1c90: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c1c95: test eax, eax
        if (R.zf) { pc = 0x6c1cbb; continue; } // 6c1c97: je 0x6c1cbb
        pc = 0x6c1c99; continue;
      case 0x6c1c99:
        R.edx = (((R.m.u16(((R.edi + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1c99: movsx edx, word ptr [edi + 0x1de]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6c1ca0: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1ca4: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.100000023841858; // 6c1ca8: fmul dword ptr [0x96a33c]
        R.ftol(); // 6c1cae: call 0x945640
        R.m.w16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1cb3: mov word ptr [edi + ebp*2 + 0x1de], ax
        pc = 0x6c1cbb; continue;
      case 0x6c1cbb:
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c1cbb: mov eax, dword ptr [edi + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c1cc1: mov ecx, dword ptr [eax + 0x1c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6c1cc4: test ecx, ecx
        if (R.zf) { pc = 0x6c1d20; continue; } // 6c1cc6: je 0x6c1d20
        pc = 0x6c1cc8; continue;
      case 0x6c1cc8:
        R.edx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6c1cc8: mov edx, dword ptr [eax + 0x20]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6c1ccb: test edx, edx
        if (R.zf) { pc = 0x6c1d20; continue; } // 6c1ccd: je 0x6c1d20
        pc = 0x6c1ccf; continue;
      case 0x6c1ccf:
        R.sub(R.m.u16(((R.ecx + 0x80) | 0) >>> 0), 0x9c4, 16); // 6c1ccf: cmp word ptr [ecx + 0x80], 0x9c4
        if (!R.cL) { pc = 0x6c1d20; continue; } // 6c1cd8: jge 0x6c1d20
        pc = 0x6c1cda; continue;
      case 0x6c1cda:
        R.eax = (((R.m.u16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1cda: movsx eax, word ptr [edi + ebp*2 + 0x1de]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c1ce2: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1ce6: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.0399999618530273; // 6c1cea: fmul dword ptr [0x96d368]
        R.ftol(); // 6c1cf0: call 0x945640
        R.m.w16(((R.edi + R.ebp * 2 + 0x1de) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1cf5: mov word ptr [edi + ebp*2 + 0x1de], ax
        R.ecx = (((R.m.u16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1cfd: movsx ecx, word ptr [edi + ebp*2 + 0x1e2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6c1d05: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1d09: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.149999976158142; // 6c1d0d: fmul dword ptr [0x96d390]
        R.ftol(); // 6c1d13: call 0x945640
        R.m.w16(((R.edi + R.ebp * 2 + 0x1e2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1d18: mov word ptr [edi + ebp*2 + 0x1e2], ax
        pc = 0x6c1d20; continue;
      case 0x6c1d20:
        R.esi = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c1d20: mov esi, dword ptr [edi + 0x4792]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x234) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c1d26: mov bl, byte ptr [esp + 0x234]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6c1d2d: test esi, esi
        if (R.zf) { pc = 0x6c1e7c; continue; } // 6c1d2f: je 0x6c1e7c
        pc = 0x6c1d35; continue;
      case 0x6c1d35:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c1d35: test bl, bl
        if (!R.zf) { pc = 0x6c1e7c; continue; } // 6c1d37: jne 0x6c1e7c
        pc = 0x6c1d3d; continue;
      case 0x6c1d3d:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6c1d3d: mov eax, dword ptr [esi + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c1d40: test eax, eax
        if (R.zf) { pc = 0x6c1e7c; continue; } // 6c1d42: je 0x6c1e7c
        pc = 0x6c1d48; continue;
      case 0x6c1d48:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6c1d48: mov ecx, dword ptr [esi + 0x20]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6c1d4b: test ecx, ecx
        if (R.zf) { pc = 0x6c1e7c; continue; } // 6c1d4d: je 0x6c1e7c
        pc = 0x6c1d53; continue;
      case 0x6c1d53:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c1d53: mov ax, word ptr [eax + 0x80]
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ecx + 0x80) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6c1d5a: sub ax, word ptr [ecx + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x3e8, 16); // 6c1d61: cmp ax, 0x3e8
        if (R.cLE) { pc = 0x6c1dcf; continue; } // 6c1d65: jle 0x6c1dcf
        pc = 0x6c1d67; continue;
      case 0x6c1d67:
        R.edx = (((R.m.u16(((R.edi + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1d67: movsx edx, word ptr [edi + 0x1de]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6c1d6e: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1d72: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.02; // 6c1d76: fmul qword ptr [0x968f88]
        R.ftol(); // 6c1d7c: call 0x945640
        R.m.w16(((R.edi + 0x1de) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1d81: mov word ptr [edi + 0x1de], ax
        R.eax = (((R.m.u16(((R.edi + 0x1e2) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1d88: movsx eax, word ptr [edi + 0x1e2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c1d8f: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1d93: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.02; // 6c1d97: fmul qword ptr [0x968f88]
        R.ftol(); // 6c1d9d: call 0x945640
        R.ecx = (((R.m.u16(((R.edi + 0x1da) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1da2: movsx ecx, word ptr [edi + 0x1da]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6c1da9: mov dword ptr [esp + 0x18], ecx
        R.m.w16(((R.edi + 0x1e2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1dad: mov word ptr [edi + 0x1e2], ax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1db4: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.02; // 6c1db8: fmul qword ptr [0x968f88]
        R.ftol(); // 6c1dbe: call 0x945640
        R.m.w16(((R.edi + 0x1da) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1dc3: mov word ptr [edi + 0x1da], ax
        pc = 0x6c1e7c; continue; // 6c1dca: jmp 0x6c1e7c
      case 0x6c1dcf:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff06, 16); // 6c1dcf: cmp ax, 0xff06
        if (R.cLE) { pc = 0x6c1e3a; continue; } // 6c1dd3: jle 0x6c1e3a
        pc = 0x6c1dd5; continue;
      case 0x6c1dd5:
        R.edx = (((R.m.u16(((R.edi + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1dd5: movsx edx, word ptr [edi + 0x1de]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6c1ddc: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1de0: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.02; // 6c1de4: fmul qword ptr [0x968f88]
        R.ftol(); // 6c1dea: call 0x945640
        R.m.w16(((R.edi + 0x1de) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1def: mov word ptr [edi + 0x1de], ax
        R.eax = (((R.m.u16(((R.edi + 0x1e2) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1df6: movsx eax, word ptr [edi + 0x1e2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c1dfd: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1e01: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.01; // 6c1e05: fmul qword ptr [0x96afa8]
        R.ftol(); // 6c1e0b: call 0x945640
        R.ecx = (((R.m.u16(((R.edi + 0x1da) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1e10: movsx ecx, word ptr [edi + 0x1da]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6c1e17: mov dword ptr [esp + 0x18], ecx
        R.m.w16(((R.edi + 0x1e2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1e1b: mov word ptr [edi + 0x1e2], ax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1e22: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.01; // 6c1e26: fmul qword ptr [0x96afa8]
        R.ftol(); // 6c1e2c: call 0x945640
        R.m.w16(((R.edi + 0x1da) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1e31: mov word ptr [edi + 0x1da], ax
        pc = 0x6c1e7c; continue; // 6c1e38: jmp 0x6c1e7c
      case 0x6c1e3a:
        R.edx = (((R.m.u16(((R.edi + 0x1da) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1e3a: movsx edx, word ptr [edi + 0x1da]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6c1e41: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1e45: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.02; // 6c1e49: fmul qword ptr [0x968f88]
        R.ftol(); // 6c1e4f: call 0x945640
        R.m.w16(((R.edi + 0x1da) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1e54: mov word ptr [edi + 0x1da], ax
        R.eax = (((R.m.u16(((R.edi + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1e5b: movsx eax, word ptr [edi + 0x1de]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c1e62: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1e66: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.975; // 6c1e6a: fmul qword ptr [0x96a6d8]
        R.ftol(); // 6c1e70: call 0x945640
        R.m.w16(((R.edi + 0x1de) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1e75: mov word ptr [edi + 0x1de], ax
        pc = 0x6c1e7c; continue;
      case 0x6c1e7c:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6c1e7c: test esi, esi
        if (R.zf) { pc = 0x6c2037; continue; } // 6c1e7e: je 0x6c2037
        pc = 0x6c1e84; continue;
      case 0x6c1e84:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6c1e84: mov eax, dword ptr [esi + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c1e87: test eax, eax
        if (R.zf) { pc = 0x6c2037; continue; } // 6c1e89: je 0x6c2037
        pc = 0x6c1e8f; continue;
      case 0x6c1e8f:
        R.esi = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6c1e8f: mov esi, dword ptr [esi + 0x20]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6c1e92: test esi, esi
        if (R.zf) { pc = 0x6c2037; continue; } // 6c1e94: je 0x6c2037
        pc = 0x6c1e9a; continue;
      case 0x6c1e9a:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c1e9a: test bl, bl
        if (!R.zf) { pc = 0x6c1fd1; continue; } // 6c1e9c: jne 0x6c1fd1
        pc = 0x6c1ea2; continue;
      case 0x6c1ea2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c1ea2: mov ax, word ptr [eax + 0x80]
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x80) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6c1ea9: sub ax, word ptr [esi + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x4e2, 16); // 6c1eb0: cmp ax, 0x4e2
        if (R.cLE) { pc = 0x6c1f0f; continue; } // 6c1eb4: jle 0x6c1f0f
        pc = 0x6c1eb6; continue;
      case 0x6c1eb6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c1eb6: mov al, byte ptr [edi + 0xf5bd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c1ebc: test al, al
        if (!R.zf) { pc = 0x6c1ee1; continue; } // 6c1ebe: jne 0x6c1ee1
        pc = 0x6c1ec0; continue;
      case 0x6c1ec0:
        R.ecx = (((R.m.u16(((R.edi + 0x1e2) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1ec0: movsx ecx, word ptr [edi + 0x1e2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6c1ec7: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1ecb: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.02; // 6c1ecf: fmul qword ptr [0x968f88]
        R.ftol(); // 6c1ed5: call 0x945640
        R.m.w16(((R.edi + 0x1e2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1eda: mov word ptr [edi + 0x1e2], ax
        pc = 0x6c1ee1; continue;
      case 0x6c1ee1:
        R.edx = (((R.m.u16(((R.edi + 0x1da) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1ee1: movsx edx, word ptr [edi + 0x1da]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6c1ee8: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1eec: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.05; // 6c1ef0: fmul qword ptr [0x9689b8]
        R.ftol(); // 6c1ef6: call 0x945640
        R.m.w16(((R.edi + 0x1da) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1efb: mov word ptr [edi + 0x1da], ax
        R.edi = (R.pop()) | 0; // 6c1f02: pop edi
        R.esi = (R.pop()) | 0; // 6c1f03: pop esi
        R.ebp = (R.pop()) | 0; // 6c1f04: pop ebp
        R.ebx = (R.pop()) | 0; // 6c1f05: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 6c1f06: add esp, 0x220
        return R.ret(1); // 6c1f0c: ret 4
      case 0x6c1f0f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2ee, 16); // 6c1f0f: cmp ax, 0x2ee
        if (R.cLE) { pc = 0x6c1f6e; continue; } // 6c1f13: jle 0x6c1f6e
        pc = 0x6c1f15; continue;
      case 0x6c1f15:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c1f15: mov al, byte ptr [edi + 0xf5bd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c1f1b: test al, al
        if (!R.zf) { pc = 0x6c1f40; continue; } // 6c1f1d: jne 0x6c1f40
        pc = 0x6c1f1f; continue;
      case 0x6c1f1f:
        R.eax = (((R.m.u16(((R.edi + 0x1e2) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1f1f: movsx eax, word ptr [edi + 0x1e2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c1f26: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1f2a: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.02; // 6c1f2e: fmul qword ptr [0x968f88]
        R.ftol(); // 6c1f34: call 0x945640
        R.m.w16(((R.edi + 0x1e2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1f39: mov word ptr [edi + 0x1e2], ax
        pc = 0x6c1f40; continue;
      case 0x6c1f40:
        R.ecx = (((R.m.u16(((R.edi + 0x1da) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1f40: movsx ecx, word ptr [edi + 0x1da]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6c1f47: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1f4b: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.03; // 6c1f4f: fmul qword ptr [0x969098]
        R.ftol(); // 6c1f55: call 0x945640
        R.m.w16(((R.edi + 0x1da) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1f5a: mov word ptr [edi + 0x1da], ax
        R.edi = (R.pop()) | 0; // 6c1f61: pop edi
        R.esi = (R.pop()) | 0; // 6c1f62: pop esi
        R.ebp = (R.pop()) | 0; // 6c1f63: pop ebp
        R.ebx = (R.pop()) | 0; // 6c1f64: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 6c1f65: add esp, 0x220
        return R.ret(1); // 6c1f6b: ret 4
      case 0x6c1f6e:
        R.sub(((R.eax >>> 0) & 0xffff), 0xfa, 16); // 6c1f6e: cmp ax, 0xfa
        if (R.cLE) { pc = 0x6c2037; continue; } // 6c1f72: jle 0x6c2037
        pc = 0x6c1f78; continue;
      case 0x6c1f78:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c1f78: mov al, byte ptr [edi + 0xf5bd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c1f7e: test al, al
        if (!R.zf) { pc = 0x6c1fa3; continue; } // 6c1f80: jne 0x6c1fa3
        pc = 0x6c1f82; continue;
      case 0x6c1f82:
        R.edx = (((R.m.u16(((R.edi + 0x1e2) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1f82: movsx edx, word ptr [edi + 0x1e2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6c1f89: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1f8d: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.01; // 6c1f91: fmul qword ptr [0x96afa8]
        R.ftol(); // 6c1f97: call 0x945640
        R.m.w16(((R.edi + 0x1e2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1f9c: mov word ptr [edi + 0x1e2], ax
        pc = 0x6c1fa3; continue;
      case 0x6c1fa3:
        R.eax = (((R.m.u16(((R.edi + 0x1da) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1fa3: movsx eax, word ptr [edi + 0x1da]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c1faa: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c1fae: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.02; // 6c1fb2: fmul qword ptr [0x968f88]
        R.ftol(); // 6c1fb8: call 0x945640
        R.m.w16(((R.edi + 0x1da) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c1fbd: mov word ptr [edi + 0x1da], ax
        R.edi = (R.pop()) | 0; // 6c1fc4: pop edi
        R.esi = (R.pop()) | 0; // 6c1fc5: pop esi
        R.ebp = (R.pop()) | 0; // 6c1fc6: pop ebp
        R.ebx = (R.pop()) | 0; // 6c1fc7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 6c1fc8: add esp, 0x220
        return R.ret(1); // 6c1fce: ret 4
      case 0x6c1fd1:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6c1fd1: cmp bl, 1
        if (!R.zf) { pc = 0x6c2037; continue; } // 6c1fd4: jne 0x6c2037
        pc = 0x6c1fd6; continue;
      case 0x6c1fd6:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c1fd6: mov cx, word ptr [eax + 0x80]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x80) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6c1fdd: sub cx, word ptr [esi + 0x80]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xfd12, 16); // 6c1fe4: cmp cx, 0xfd12
        if (!R.cL) { pc = 0x6c2037; continue; } // 6c1fe9: jge 0x6c2037
        pc = 0x6c1feb; continue;
      case 0x6c1feb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c1feb: mov al, byte ptr [edi + 0xf5f3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c1ff1: test al, al
        if (!R.zf) { pc = 0x6c2037; continue; } // 6c1ff3: jne 0x6c2037
        pc = 0x6c1ff5; continue;
      case 0x6c1ff5:
        R.edx = (((R.m.u16(((R.edi + 0x1e4) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c1ff5: movsx edx, word ptr [edi + 0x1e4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6c1ffc: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c2000: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.02; // 6c2004: fmul qword ptr [0x968f88]
        R.ftol(); // 6c200a: call 0x945640
        R.m.w16(((R.edi + 0x1e4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c200f: mov word ptr [edi + 0x1e4], ax
        R.eax = (((R.m.u16(((R.edi + 0x1dc) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c2016: movsx eax, word ptr [edi + 0x1dc]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c201d: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c2021: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.01; // 6c2025: fmul qword ptr [0x96afa8]
        R.ftol(); // 6c202b: call 0x945640
        R.m.w16(((R.edi + 0x1dc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c2030: mov word ptr [edi + 0x1dc], ax
        pc = 0x6c2037; continue;
      case 0x6c2037:
        R.edi = (R.pop()) | 0; // 6c2037: pop edi
        R.esi = (R.pop()) | 0; // 6c2038: pop esi
        R.ebp = (R.pop()) | 0; // 6c2039: pop ebp
        R.ebx = (R.pop()) | 0; // 6c203a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 6c203b: add esp, 0x220
        return R.ret(1); // 6c2041: ret 4
      default: throw new Error(`f_6c0c60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
