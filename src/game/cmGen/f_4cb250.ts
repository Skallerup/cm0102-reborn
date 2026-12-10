// 0x4cb250 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cbb60=2tc, 62c400=1tc, 669340=1, 7a7eb0=1c, 8674e0=1tc, 867700=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cb250(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cb250;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cb250:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 4cb250: sub esp, 8
        R.push((R.esi >>> 0)); // 4cb253: push esi
        R.push((R.edi >>> 0)); // 4cb254: push edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4cb255: mov edi, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4cb259: mov dword ptr [esp + 8], ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4cb25d: test edi, edi
        if (R.zf) { pc = 0x4cb94d; continue; } // 4cb25f: je 0x4cb94d
        pc = 0x4cb265; continue;
      case 0x4cb265:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4cb265: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cb269: test eax, eax
        if (R.zf) { pc = 0x4cb94d; continue; } // 4cb26b: je 0x4cb94d
        pc = 0x4cb271; continue;
      case 0x4cb271:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4cb271: mov esi, dword ptr [esp + 0x14]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cb275: test esi, esi
        if (R.zf) { pc = 0x4cb94d; continue; } // 4cb277: je 0x4cb94d
        pc = 0x4cb27d; continue;
      case 0x4cb27d:
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xcf) | 0) >>> 0), 32); // 4cb27d: cmp esi, dword ptr [eax + 0xcf]
        if (R.zf) { pc = 0x4cb94d; continue; } // 4cb283: je 0x4cb94d
        pc = 0x4cb289; continue;
      case 0x4cb289:
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xd3) | 0) >>> 0), 32); // 4cb289: cmp esi, dword ptr [eax + 0xd3]
        if (R.zf) { pc = 0x4cb94d; continue; } // 4cb28f: je 0x4cb94d
        pc = 0x4cb295; continue;
      case 0x4cb295:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0xb, 8); // 4cb295: cmp byte ptr [esi + 0x3d], 0xb
        if (!R.zf) { pc = 0x4cb94d; continue; } // 4cb299: jne 0x4cb94d
        pc = 0x4cb29f; continue;
      case 0x4cb29f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cb29f: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4cb2a1: xor ecx, ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cb2a3: mov ax, word ptr [esi + 0x40]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cb2a7: mov cx, word ptr [0xae2c92]
        R.push((R.ebx >>> 0)); // 4cb2ae: push ebx
        R.push((R.ebp >>> 0)); // 4cb2af: push ebp
        R.ebp = ((R.eax >>> 0)) | 0; // 4cb2b0: mov ebp, eax
        R.eax = ((R.ecx >>> 0)) | 0; // 4cb2b2: mov eax, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 4cb2b4: sub eax, ebp
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cb2b6: mov bl, byte ptr [esi + 0x18]
        R.edx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cb2b9: movsx edx, word ptr [0xae2c90]
        R.ebp = (((R.eax + R.eax * 8) | 0)) | 0; // 4cb2c0: lea ebp, [eax + eax*8]
        R.eax = (((R.eax + R.ebp * 8) | 0)) | 0; // 4cb2c3: lea eax, [eax + ebp*8]
        R.ebp = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cb2c6: movsx ebp, word ptr [esi + 0x3e]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb2ca: lea eax, [eax + eax*4]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 4cb2cd: sub eax, ebp
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4cb2cf: add eax, edx
        if (!R.sf) { pc = 0x4cb2d7; continue; } // 4cb2d1: jns 0x4cb2d7
        pc = 0x4cb2d3; continue;
      case 0x4cb2d3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cb2d3: xor eax, eax
        pc = 0x4cb2e3; continue; // 4cb2d5: jmp 0x4cb2e3
      case 0x4cb2d7:
        R.sub((R.eax >>> 0), 0x190, 32); // 4cb2d7: cmp eax, 0x190
        if (R.cLE) { pc = 0x4cb2e3; continue; } // 4cb2dc: jle 0x4cb2e3
        pc = 0x4cb2de; continue;
      case 0x4cb2de:
        R.eax = (0x190) | 0; // 4cb2de: mov eax, 0x190
        pc = 0x4cb2e3; continue;
      case 0x4cb2e3:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 4cb2e3: xor ebp, ebp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edi + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cb2e5: mov bp, word ptr [edi + 0x2f]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 4cb2e9: sub ecx, ebp
        R.ebp = (((R.ecx + R.ecx * 8) | 0)) | 0; // 4cb2eb: lea ebp, [ecx + ecx*8]
        R.ecx = (((R.ecx + R.ebp * 8) | 0)) | 0; // 4cb2ee: lea ecx, [ecx + ebp*8]
        R.ebp = (((R.m.u16(((R.edi + 0x2d) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cb2f1: movsx ebp, word ptr [edi + 0x2d]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4cb2f5: lea ecx, [ecx + ecx*4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 4cb2f8: sub ecx, ebp
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4cb2fa: add ecx, edx
        if (!R.sf) { pc = 0x4cb302; continue; } // 4cb2fc: jns 0x4cb302
        pc = 0x4cb2fe; continue;
      case 0x4cb2fe:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4cb2fe: xor ecx, ecx
        pc = 0x4cb30f; continue; // 4cb300: jmp 0x4cb30f
      case 0x4cb302:
        R.sub((R.ecx >>> 0), 0x190, 32); // 4cb302: cmp ecx, 0x190
        if (R.cLE) { pc = 0x4cb30f; continue; } // 4cb308: jle 0x4cb30f
        pc = 0x4cb30a; continue;
      case 0x4cb30a:
        R.ecx = (0x190) | 0; // 4cb30a: mov ecx, 0x190
        pc = 0x4cb30f; continue;
      case 0x4cb30f:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4cb30f: mov edx, dword ptr [esi + 0x61]
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4cb312: mov ebp, dword ptr [esp + 0x20]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb316: lea eax, [eax + eax*4]
        R.edx = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cb319: movsx edx, word ptr [edx + 0xb]
        R.ebp = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cb31d: movsx ebp, word ptr [ebp + 0x80]
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 4cb324: sub edx, ebp
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb326: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 4cb329: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4cb32d: fild dword ptr [esp + 0x1c]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 4cb331: shl eax, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4cb333: mov dword ptr [esp + 0x1c], eax
        R.sub((R.ecx >>> 0), 0x190, 32); // 4cb337: cmp ecx, 0x190
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4cb33d: fild dword ptr [esp + 0x1c]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cb341: movsx edx, bl
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4cb344: faddp st(1)
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 4cb346: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4cb34a: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 417.0; // 4cb34e: fmul qword ptr [0x968d90]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4cb354: faddp st(1)
        R.st[0] = R.st[0] - 31680.0; // 4cb356: fsub qword ptr [0x968db8]
        if (R.cLE) { pc = 0x4cb38a; continue; } // 4cb35c: jle 0x4cb38a
        pc = 0x4cb35e; continue;
      case 0x4cb35e:
        R.sub(((R.ebx >>> 0) & 0xff), 0x17, 8); // 4cb35e: cmp bl, 0x17
        if (R.cLE) { pc = 0x4cb38a; continue; } // 4cb361: jle 0x4cb38a
        pc = 0x4cb363; continue;
      case 0x4cb363:
        R.sub(((R.ebx >>> 0) & 0xff), 0x20, 8); // 4cb363: cmp bl, 0x20
        if (!R.cL) { pc = 0x4cb38a; continue; } // 4cb366: jge 0x4cb38a
        pc = 0x4cb368; continue;
      case 0x4cb368:
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cb368: movsx eax, byte ptr [esi + 0x57]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb36c: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb36f: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb372: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 4cb375: shl eax, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4cb377: mov dword ptr [esp + 0x1c], eax
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 4cb37b: fiadd dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + 5000.0; // 4cb37f: fadd dword ptr [0x968db0]
        pc = 0x4cb419; continue; // 4cb385: jmp 0x4cb419
      case 0x4cb38a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cb38a: mov al, byte ptr [esi + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4cb38d: test al, al
        if (R.zf) { pc = 0x4cb3d2; continue; } // 4cb38f: je 0x4cb3d2
        pc = 0x4cb391; continue;
      case 0x4cb391:
        R.ecx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 4cb391: mov ecx, dword ptr [esi + 0x1a]
        R.sub(R.m.u16(((R.ecx + 0x8e) | 0) >>> 0), 0xdac, 16); // 4cb394: cmp word ptr [ecx + 0x8e], 0xdac
        if (R.cLE) { pc = 0x4cb3d2; continue; } // 4cb39d: jle 0x4cb3d2
        pc = 0x4cb39f; continue;
      case 0x4cb39f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x20, 8); // 4cb39f: cmp bl, 0x20
        if (!R.cL) { pc = 0x4cb3d2; continue; } // 4cb3a2: jge 0x4cb3d2
        pc = 0x4cb3a4; continue;
      case 0x4cb3a4:
        R.ecx = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cb3a4: movsx ecx, byte ptr [esi + 0x57]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4cb3a8: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4cb3ab: lea ecx, [ecx + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4cb3ae: lea edx, [ecx + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 4cb3b1: shl edx, 1
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 4cb3b3: and eax, 0xff
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 4cb3b8: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4cb3bc: fild dword ptr [esp + 0x1c]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb3c0: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb3c3: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4cb3c6: mov dword ptr [esp + 0x1c], eax
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 4cb3ca: fiadd dword ptr [esp + 0x1c]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4cb3ce: faddp st(1)
        pc = 0x4cb413; continue; // 4cb3d0: jmp 0x4cb413
      case 0x4cb3d2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cb3d2: mov cl, byte ptr [edi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4cb3d5: shr cl, 4
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cb3d8: movsx eax, cl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4cb3db: dec eax
        if (R.zf) { pc = 0x4cb428; continue; } // 4cb3dc: je 0x4cb428
        pc = 0x4cb3de; continue;
      case 0x4cb3de:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4cb3de: dec eax
        if (R.zf) { pc = 0x4cb3fe; continue; } // 4cb3df: je 0x4cb3fe
        pc = 0x4cb3e1; continue;
      case 0x4cb3e1:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4cb3e1: dec eax
        if (!R.zf) { pc = 0x4cb45a; continue; } // 4cb3e2: jne 0x4cb45a
        pc = 0x4cb3e4; continue;
      case 0x4cb3e4:
        R.eax = (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cb3e4: movsx eax, byte ptr [edi + 0x3e]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb3e8: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb3eb: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb3ee: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 4cb3f1: shl edx, 3
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 4cb3f4: mov dword ptr [esp + 0x1c], edx
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 4cb3f8: fiadd dword ptr [esp + 0x1c]
        pc = 0x4cb419; continue; // 4cb3fc: jmp 0x4cb419
      case 0x4cb3fe:
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cb3fe: movsx eax, byte ptr [esi + 0x57]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb402: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb405: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb408: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4cb40b: mov dword ptr [esp + 0x1c], eax
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 4cb40f: fiadd dword ptr [esp + 0x1c]
        pc = 0x4cb413; continue;
      case 0x4cb413:
        R.st[0] = R.st[0] + 2500.0; // 4cb413: fadd dword ptr [0x968dac]
        pc = 0x4cb419; continue;
      case 0x4cb419:
        R.fcom(R.st[0], 15000.0); // 4cb419: fcom dword ptr [0x968da8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cb41f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4cb421: test ah, 1
        if (!R.zf) { pc = 0x4cb45a; continue; } // 4cb424: jne 0x4cb45a
        pc = 0x4cb426; continue;
      case 0x4cb426:
        pc = 0x4cb452; continue; // 4cb426: jmp 0x4cb452
      case 0x4cb428:
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cb428: movsx eax, byte ptr [esi + 0x57]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb42c: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb42f: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb432: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 4cb435: shl ecx, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 4cb437: mov dword ptr [esp + 0x1c], ecx
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 4cb43b: fiadd dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + 5000.0; // 4cb43f: fadd dword ptr [0x968db0]
        R.fcom(R.st[0], 15000.0); // 4cb445: fcom dword ptr [0x968da8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cb44b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4cb44d: test ah, 1
        if (!R.zf) { pc = 0x4cb45a; continue; } // 4cb450: jne 0x4cb45a
        pc = 0x4cb452; continue;
      case 0x4cb452:
        R.fpop(); // 4cb452: fstp st(0)
        R.fpush(15000.0); // 4cb454: fld dword ptr [0x968da8]
        pc = 0x4cb45a; continue;
      case 0x4cb45a:
        R.fcom(R.st[0], 0.0); // 4cb45a: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cb460: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4cb462: test ah, 1
        if (R.zf) { pc = 0x4cb46f; continue; } // 4cb465: je 0x4cb46f
        pc = 0x4cb467; continue;
      case 0x4cb467:
        R.st[0] = R.st[0] * 0.0006666666666666666; // 4cb467: fmul qword ptr [0x968da0]
        pc = 0x4cb475; continue; // 4cb46d: jmp 0x4cb475
      case 0x4cb46f:
        R.st[0] = R.st[0] * 6e-05; // 4cb46f: fmul qword ptr [0x968d98]
        pc = 0x4cb475; continue;
      case 0x4cb475:
        R.st[0] = 1.0 - R.st[0]; // 4cb475: fsubr qword ptr [0x967890]
        R.fpush(R.st[0]); // 4cb47b: fld st(0)
        R.fcom(R.st[0], 0.1); R.fpop(); // 4cb47d: fcomp qword ptr [0x967880]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cb483: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4cb485: test ah, 1
        if (R.zf) { pc = 0x4cb494; continue; } // 4cb488: je 0x4cb494
        pc = 0x4cb48a; continue;
      case 0x4cb48a:
        R.fpop(); // 4cb48a: fstp st(0)
        R.fpush(0.1); // 4cb48c: fld qword ptr [0x967880]
        pc = 0x4cb4ab; continue; // 4cb492: jmp 0x4cb4ab
      case 0x4cb494:
        R.fpush(R.st[0]); // 4cb494: fld st(0)
        R.fcom(R.st[0], 10.0); R.fpop(); // 4cb496: fcomp qword ptr [0x9688b0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cb49c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cb49e: test ah, 0x41
        if (!R.zf) { pc = 0x4cb4ab; continue; } // 4cb4a1: jne 0x4cb4ab
        pc = 0x4cb4a3; continue;
      case 0x4cb4a3:
        R.fpop(); // 4cb4a3: fstp st(0)
        R.fpush(10.0); // 4cb4a5: fld qword ptr [0x9688b0]
        pc = 0x4cb4ab; continue;
      case 0x4cb4ab:
        R.edx = (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cb4ab: movsx edx, byte ptr [edi + 0x3e]
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 4cb4af: add edx, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 4cb4b2: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4cb4b6: fild dword ptr [esp + 0x1c]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4cb4ba: fxch st(1)
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 4cb4bc: fdivp st(1)
        R.st[0] = R.st[0] + 0.5; // 4cb4be: fadd qword ptr [0x968968]
        R.ftol(); // 4cb4c4: call 0x945640
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 4cb4c9: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 4cb4cf: push esi
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cb4d0: mov byte ptr [esp + 0x20], al
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 4cb4d4: call 0x62c400
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4cb4d9: test al, al
        if (!R.zf) { pc = 0x4cb8f1; continue; } // 4cb4db: jne 0x4cb8f1
        pc = 0x4cb4e1; continue;
      case 0x4cb4e1:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cb4e1: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cb4e3: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4cb4e9: cmp eax, ecx
        if (!R.cL) { pc = 0x4cb51b; continue; } // 4cb4eb: jge 0x4cb51b
        pc = 0x4cb4ed; continue;
      case 0x4cb4ed:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cb4ed: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb4f3: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cb4f6: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cb4f9: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx + 0x4) | 0) >>> 0)) | 0; // 4cb4fb: mov eax, dword ptr [ecx + edx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cb4ff: test eax, eax
        if (R.cL) { pc = 0x4cb51b; continue; } // 4cb501: jl 0x4cb51b
        pc = 0x4cb503; continue;
      case 0x4cb503:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4cb503: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb509: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cb50c: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4cb50f: add eax, dword ptr [ecx]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cb511: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x4cb8f1; continue; } // 4cb515: jne 0x4cb8f1
        pc = 0x4cb51b; continue;
      case 0x4cb51b:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4cb51b: mov ecx, dword ptr [0xb7434c]
        R.push((R.esi >>> 0)); // 4cb521: push esi
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 4cb522: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4cb527: test al, al
        if (!R.zf) { pc = 0x4cb8f1; continue; } // 4cb529: jne 0x4cb8f1
        pc = 0x4cb52f; continue;
      case 0x4cb52f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x12, 8); // 4cb52f: cmp bl, 0x12
        if (R.cL) { pc = 0x4cb8f1; continue; } // 4cb532: jl 0x4cb8f1
        pc = 0x4cb538; continue;
      case 0x4cb538:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cb538: mov al, byte ptr [edi + 0x49]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4cb53b: test al, al
        if (!R.zf) { pc = 0x4cb8f1; continue; } // 4cb53d: jne 0x4cb8f1
        pc = 0x4cb543; continue;
      case 0x4cb543:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cb543: mov al, byte ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 4cb547: cmp al, 5
        if (R.cLE) { pc = 0x4cb90f; continue; } // 4cb549: jle 0x4cb90f
        pc = 0x4cb54f; continue;
      case 0x4cb54f:
        R.edx = (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cb54f: movsx edx, byte ptr [edi + 0x44]
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cb553: movsx ecx, byte ptr [esi + 0x59]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cb557: movsx eax, al
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cb55a: sub edx, eax
        R.eax = (0xffffffe2) | 0; // 4cb55c: mov eax, 0xffffffe2
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cb561: sub eax, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4cb563: cmp edx, eax
        if (!R.cL) { pc = 0x4cb90f; continue; } // 4cb565: jge 0x4cb90f
        pc = 0x4cb56b; continue;
      case 0x4cb56b:
        R.sub(((R.ebx >>> 0) & 0xff), 0x15, 8); // 4cb56b: cmp bl, 0x15
        if (R.cLE) { pc = 0x4cb8a0; continue; } // 4cb56e: jle 0x4cb8a0
        pc = 0x4cb574; continue;
      case 0x4cb574:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4cb574: mov ecx, dword ptr [esi + 0x61]
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4cb577: mov ebp, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cb57b: mov ax, word ptr [ecx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x80) | 0) >>> 0), 16); // 4cb57f: cmp ax, word ptr [ebp + 0x80]
        if (R.cLE) { pc = 0x4cb6df; continue; } // 4cb586: jle 0x4cb6df
        pc = 0x4cb58c; continue;
      case 0x4cb58c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x8ca, 16); // 4cb58c: cmp ax, 0x8ca
        if (R.cLE) { pc = 0x4cb6df; continue; } // 4cb590: jle 0x4cb6df
        pc = 0x4cb596; continue;
      case 0x4cb596:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cb596: mov eax, dword ptr [esi]
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cb598: mov edi, dword ptr [0xae2364]
        R.ebp = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4cb59e: mov ebp, dword ptr [0xae1050]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cb5a4: mov edx, dword ptr [0xae2d0c]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4cb5aa: cmp eax, edi
        if (R.cL) { pc = 0x4cb5b2; continue; } // 4cb5ac: jl 0x4cb5b2
        pc = 0x4cb5ae; continue;
      case 0x4cb5ae:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cb5ae: xor eax, eax
        pc = 0x4cb5d0; continue; // 4cb5b0: jmp 0x4cb5d0
      case 0x4cb5b2:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb5b2: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cb5b5: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cb5b8: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4cb5ba: mov eax, dword ptr [ecx + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cb5bd: test eax, eax
        if (!R.cL) { pc = 0x4cb5c5; continue; } // 4cb5bf: jge 0x4cb5c5
        pc = 0x4cb5c1; continue;
      case 0x4cb5c1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cb5c1: xor eax, eax
        pc = 0x4cb5d0; continue; // 4cb5c3: jmp 0x4cb5d0
      case 0x4cb5c5:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cb5c5: mov ecx, dword ptr [ebp]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb5c8: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cb5cb: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cb5ce: add eax, ecx
        pc = 0x4cb5d0; continue;
      case 0x4cb5d0:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cb5d0: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4cb5d6: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cb5db: test eax, eax
        if (R.zf) { pc = 0x4cb5f1; continue; } // 4cb5dd: je 0x4cb5f1
        pc = 0x4cb5df; continue;
      case 0x4cb5df:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cb5df: mov eax, dword ptr [eax + 4]
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cb5e2: lea ebx, [eax + eax*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 4cb5e5: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cb5e8: add ebx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cb5ea: add eax, ecx
        R.eax = (((R.eax + R.ebx * 4) | 0)) | 0; // 4cb5ec: lea eax, [eax + ebx*4]
        pc = 0x4cb5f3; continue; // 4cb5ef: jmp 0x4cb5f3
      case 0x4cb5f1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cb5f1: xor eax, eax
        pc = 0x4cb5f3; continue;
      case 0x4cb5f3:
        R.ebx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 4cb5f3: mov ebx, dword ptr [eax + 0x53]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4cb5f6: test ebx, ebx
        if (R.zf) { pc = 0x4cb65a; continue; } // 4cb5f8: je 0x4cb65a
        pc = 0x4cb5fa; continue;
      case 0x4cb5fa:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cb5fa: mov esi, dword ptr [esi]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 4cb5fc: cmp esi, edi
        if (R.cL) { pc = 0x4cb604; continue; } // 4cb5fe: jl 0x4cb604
        pc = 0x4cb600; continue;
      case 0x4cb600:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cb600: xor eax, eax
        pc = 0x4cb622; continue; // 4cb602: jmp 0x4cb622
      case 0x4cb604:
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 4cb604: lea eax, [esi + esi*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cb607: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 4cb60a: sub eax, esi
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 4cb60c: mov eax, dword ptr [eax + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cb60f: test eax, eax
        if (!R.cL) { pc = 0x4cb617; continue; } // 4cb611: jge 0x4cb617
        pc = 0x4cb613; continue;
      case 0x4cb613:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cb613: xor eax, eax
        pc = 0x4cb622; continue; // 4cb615: jmp 0x4cb622
      case 0x4cb617:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cb617: mov edx, dword ptr [ebp]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb61a: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cb61d: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4cb620: add eax, edx
        pc = 0x4cb622; continue;
      case 0x4cb622:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cb622: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4cb624: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4cb64a; continue; } // 4cb629: je 0x4cb64a
        pc = 0x4cb62b; continue;
      case 0x4cb62b:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cb62b: mov eax, dword ptr [eax + 4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cb62e: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cb630: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cb633: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cb636: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4cb638: lea eax, [ecx + edx*4]
        R.eax = (R.m.u32(((R.ecx + R.edx * 4 + 0x53) | 0) >>> 0)) | 0; // 4cb63b: mov eax, dword ptr [ecx + edx*4 + 0x53]
        R.push((R.eax >>> 0)); // 4cb63f: push eax
        R.call(0x669340, { n: 1, thisEcx: false, calleeClean: false }); // 4cb640: call 0x669340
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cb645: add esp, 4
        pc = 0x4cb65e; continue; // 4cb648: jmp 0x4cb65e
      case 0x4cb64a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cb64a: xor eax, eax
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 4cb64c: mov eax, dword ptr [eax + 0x53]
        R.push((R.eax >>> 0)); // 4cb64f: push eax
        R.call(0x669340, { n: 1, thisEcx: false, calleeClean: false }); // 4cb650: call 0x669340
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cb655: add esp, 4
        pc = 0x4cb65e; continue; // 4cb658: jmp 0x4cb65e
      case 0x4cb65a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cb65a: mov al, byte ptr [esp + 0x20]
        pc = 0x4cb65e; continue;
      case 0x4cb65e:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4cb65e: test al, al
        if (R.cL) { pc = 0x4cb90f; continue; } // 4cb660: jl 0x4cb90f
        pc = 0x4cb666; continue;
      case 0x4cb666:
        R.sub(((R.eax >>> 0) & 0xff), 0x23, 8); // 4cb666: cmp al, 0x23
        if (!R.cL) { pc = 0x4cb90f; continue; } // 4cb668: jge 0x4cb90f
        pc = 0x4cb66e; continue;
      case 0x4cb66e:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cb66e: movsx eax, al
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 4cb671: mov edx, dword ptr [0xae2c90]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cb677: mov cx, word ptr [0xae2c92]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 4cb67e: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 4cb681: shl eax, 3
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d8a) | 0) >>> 0), 16); // 4cb684: cmp dx, word ptr [eax + 0xb63d8a]
        if (R.cLE) { pc = 0x4cb696; continue; } // 4cb68b: jle 0x4cb696
        pc = 0x4cb68d; continue;
      case 0x4cb68d:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d8c) | 0) >>> 0), 16); // 4cb68d: cmp cx, word ptr [eax + 0xb63d8c]
        if (R.zf) { pc = 0x4cb6a3; continue; } // 4cb694: je 0x4cb6a3
        pc = 0x4cb696; continue;
      case 0x4cb696:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d8c) | 0) >>> 0), 16); // 4cb696: cmp cx, word ptr [eax + 0xb63d8c]
        if (R.cBE) { pc = 0x4cb90f; continue; } // 4cb69d: jbe 0x4cb90f
        pc = 0x4cb6a3; continue;
      case 0x4cb6a3:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d99) | 0) >>> 0), 16); // 4cb6a3: cmp dx, word ptr [eax + 0xb63d99]
        if (!R.cL) { pc = 0x4cb6b5; continue; } // 4cb6aa: jge 0x4cb6b5
        pc = 0x4cb6ac; continue;
      case 0x4cb6ac:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d9b) | 0) >>> 0), 16); // 4cb6ac: cmp cx, word ptr [eax + 0xb63d9b]
        if (R.zf) { pc = 0x4cb6c2; continue; } // 4cb6b3: je 0x4cb6c2
        pc = 0x4cb6b5; continue;
      case 0x4cb6b5:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d9b) | 0) >>> 0), 16); // 4cb6b5: cmp cx, word ptr [eax + 0xb63d9b]
        if (!R.cf) { pc = 0x4cb90f; continue; } // 4cb6bc: jae 0x4cb90f
        pc = 0x4cb6c2; continue;
      case 0x4cb6c2:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4cb6c2: mov esi, dword ptr [esp + 0x24]
        R.push(0x4); // 4cb6c6: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 4cb6c8: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 4cb6ca: call 0x8674e0
        R.push(0x0); // 4cb6cf: push 0
        R.push(0x4); // 4cb6d1: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 4cb6d3: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 4cb6d5: call 0x867700
        pc = 0x4cb90f; continue; // 4cb6da: jmp 0x4cb90f
      case 0x4cb6df:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cb6df: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ebp >>> 0)); // 4cb6e3: push ebp
        R.push((R.esi >>> 0)); // 4cb6e4: push esi
        R.call(0x4cbb60, { n: 2, thisEcx: true, calleeClean: true }); // 4cb6e5: call 0x4cbb60
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4cb6ea: cmp al, 1
        if (!R.zf) { pc = 0x4cb72b; continue; } // 4cb6ec: jne 0x4cb72b
        pc = 0x4cb6ee; continue;
      case 0x4cb6ee:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4cb6ee: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x4e2, 16); // 4cb6f1: cmp word ptr [ecx + 0xb], 0x4e2
        if (R.cLE) { pc = 0x4cb72b; continue; } // 4cb6f7: jle 0x4cb72b
        pc = 0x4cb6f9; continue;
      case 0x4cb6f9:
        R.sub(((R.ebx >>> 0) & 0xff), 0x17, 8); // 4cb6f9: cmp bl, 0x17
        if (R.cLE) { pc = 0x4cb72b; continue; } // 4cb6fc: jle 0x4cb72b
        pc = 0x4cb6fe; continue;
      case 0x4cb6fe:
        R.edx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cb6fe: movsx edx, byte ptr [esi + 0x59]
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 4cb702: add edx, 5
        R.push((R.edx >>> 0)); // 4cb705: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4cb706: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cb70b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cb70e: test eax, eax
        if (!R.zf) { pc = 0x4cb72b; continue; } // 4cb710: jne 0x4cb72b
        pc = 0x4cb712; continue;
      case 0x4cb712:
        R.push(0x4); // 4cb712: push 4
        R.ecx = ((R.edi >>> 0)) | 0; // 4cb714: mov ecx, edi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 4cb716: call 0x8674e0
        R.push(0x0); // 4cb71b: push 0
        R.push(0x10); // 4cb71d: push 0x10
        R.ecx = ((R.edi >>> 0)) | 0; // 4cb71f: mov ecx, edi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 4cb721: call 0x867700
        pc = 0x4cb90f; continue; // 4cb726: jmp 0x4cb90f
      case 0x4cb72b:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4cb72b: mov eax, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cb72e: movsx ecx, word ptr [ebp + 0x80]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cb735: mov ax, word ptr [eax + 0xd]
        R.ecx = (R.sub((R.ecx >>> 0), 0x5dc, 32)) | 0; // 4cb739: sub ecx, 0x5dc
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4cb73f: movsx edx, ax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4cb742: cmp edx, ecx
        if (R.cLE) { pc = 0x4cb90f; continue; } // 4cb744: jle 0x4cb90f
        pc = 0x4cb74a; continue;
      case 0x4cb74a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f4, 16); // 4cb74a: cmp ax, 0x1f4
        if (R.cLE) { pc = 0x4cb90f; continue; } // 4cb74e: jle 0x4cb90f
        pc = 0x4cb754; continue;
      case 0x4cb754:
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cb754: movsx eax, byte ptr [esi + 0x57]
        R.push((R.eax >>> 0)); // 4cb758: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4cb759: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cb75e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cb761: test eax, eax
        if (R.zf) { pc = 0x4cb90f; continue; } // 4cb763: je 0x4cb90f
        pc = 0x4cb769; continue;
      case 0x4cb769:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cb769: mov al, byte ptr [edi + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4cb76c: test al, al
        if (!R.cL) { pc = 0x4cb90f; continue; } // 4cb76e: jge 0x4cb90f
        pc = 0x4cb774; continue;
      case 0x4cb774:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cb774: mov eax, dword ptr [esi]
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cb776: mov edi, dword ptr [0xae2364]
        R.ebp = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4cb77c: mov ebp, dword ptr [0xae1050]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cb782: mov edx, dword ptr [0xae2d0c]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4cb788: cmp eax, edi
        if (R.cL) { pc = 0x4cb790; continue; } // 4cb78a: jl 0x4cb790
        pc = 0x4cb78c; continue;
      case 0x4cb78c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cb78c: xor eax, eax
        pc = 0x4cb7ae; continue; // 4cb78e: jmp 0x4cb7ae
      case 0x4cb790:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb790: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cb793: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cb796: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4cb798: mov eax, dword ptr [ecx + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cb79b: test eax, eax
        if (!R.cL) { pc = 0x4cb7a3; continue; } // 4cb79d: jge 0x4cb7a3
        pc = 0x4cb79f; continue;
      case 0x4cb79f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cb79f: xor eax, eax
        pc = 0x4cb7ae; continue; // 4cb7a1: jmp 0x4cb7ae
      case 0x4cb7a3:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cb7a3: mov ecx, dword ptr [ebp]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb7a6: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cb7a9: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cb7ac: add eax, ecx
        pc = 0x4cb7ae; continue;
      case 0x4cb7ae:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cb7ae: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4cb7b4: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cb7b9: test eax, eax
        if (R.zf) { pc = 0x4cb7cf; continue; } // 4cb7bb: je 0x4cb7cf
        pc = 0x4cb7bd; continue;
      case 0x4cb7bd:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cb7bd: mov eax, dword ptr [eax + 4]
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cb7c0: lea ebx, [eax + eax*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 4cb7c3: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cb7c6: add ebx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cb7c8: add eax, ecx
        R.eax = (((R.eax + R.ebx * 4) | 0)) | 0; // 4cb7ca: lea eax, [eax + ebx*4]
        pc = 0x4cb7d1; continue; // 4cb7cd: jmp 0x4cb7d1
      case 0x4cb7cf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cb7cf: xor eax, eax
        pc = 0x4cb7d1; continue;
      case 0x4cb7d1:
        R.ebx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 4cb7d1: mov ebx, dword ptr [eax + 0x53]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4cb7d4: test ebx, ebx
        if (R.zf) { pc = 0x4cb838; continue; } // 4cb7d6: je 0x4cb838
        pc = 0x4cb7d8; continue;
      case 0x4cb7d8:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cb7d8: mov esi, dword ptr [esi]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 4cb7da: cmp esi, edi
        if (R.cL) { pc = 0x4cb7e2; continue; } // 4cb7dc: jl 0x4cb7e2
        pc = 0x4cb7de; continue;
      case 0x4cb7de:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cb7de: xor eax, eax
        pc = 0x4cb800; continue; // 4cb7e0: jmp 0x4cb800
      case 0x4cb7e2:
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 4cb7e2: lea eax, [esi + esi*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cb7e5: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 4cb7e8: sub eax, esi
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 4cb7ea: mov eax, dword ptr [eax + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cb7ed: test eax, eax
        if (!R.cL) { pc = 0x4cb7f5; continue; } // 4cb7ef: jge 0x4cb7f5
        pc = 0x4cb7f1; continue;
      case 0x4cb7f1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cb7f1: xor eax, eax
        pc = 0x4cb800; continue; // 4cb7f3: jmp 0x4cb800
      case 0x4cb7f5:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cb7f5: mov edx, dword ptr [ebp]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cb7f8: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cb7fb: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4cb7fe: add eax, edx
        pc = 0x4cb800; continue;
      case 0x4cb800:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cb800: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4cb802: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4cb828; continue; } // 4cb807: je 0x4cb828
        pc = 0x4cb809; continue;
      case 0x4cb809:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cb809: mov eax, dword ptr [eax + 4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cb80c: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cb80e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cb811: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cb814: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4cb816: lea eax, [ecx + edx*4]
        R.eax = (R.m.u32(((R.ecx + R.edx * 4 + 0x53) | 0) >>> 0)) | 0; // 4cb819: mov eax, dword ptr [ecx + edx*4 + 0x53]
        R.push((R.eax >>> 0)); // 4cb81d: push eax
        R.call(0x669340, { n: 1, thisEcx: false, calleeClean: false }); // 4cb81e: call 0x669340
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cb823: add esp, 4
        pc = 0x4cb83c; continue; // 4cb826: jmp 0x4cb83c
      case 0x4cb828:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cb828: xor eax, eax
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 4cb82a: mov eax, dword ptr [eax + 0x53]
        R.push((R.eax >>> 0)); // 4cb82d: push eax
        R.call(0x669340, { n: 1, thisEcx: false, calleeClean: false }); // 4cb82e: call 0x669340
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cb833: add esp, 4
        pc = 0x4cb83c; continue; // 4cb836: jmp 0x4cb83c
      case 0x4cb838:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cb838: mov al, byte ptr [esp + 0x20]
        pc = 0x4cb83c; continue;
      case 0x4cb83c:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4cb83c: test al, al
        if (R.cL) { pc = 0x4cb90f; continue; } // 4cb83e: jl 0x4cb90f
        pc = 0x4cb844; continue;
      case 0x4cb844:
        R.sub(((R.eax >>> 0) & 0xff), 0x23, 8); // 4cb844: cmp al, 0x23
        if (!R.cL) { pc = 0x4cb90f; continue; } // 4cb846: jge 0x4cb90f
        pc = 0x4cb84c; continue;
      case 0x4cb84c:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cb84c: movsx eax, al
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 4cb84f: mov edx, dword ptr [0xae2c90]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cb855: mov cx, word ptr [0xae2c92]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 4cb85c: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 4cb85f: shl eax, 3
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d8a) | 0) >>> 0), 16); // 4cb862: cmp dx, word ptr [eax + 0xb63d8a]
        if (R.cLE) { pc = 0x4cb874; continue; } // 4cb869: jle 0x4cb874
        pc = 0x4cb86b; continue;
      case 0x4cb86b:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d8c) | 0) >>> 0), 16); // 4cb86b: cmp cx, word ptr [eax + 0xb63d8c]
        if (R.zf) { pc = 0x4cb881; continue; } // 4cb872: je 0x4cb881
        pc = 0x4cb874; continue;
      case 0x4cb874:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d8c) | 0) >>> 0), 16); // 4cb874: cmp cx, word ptr [eax + 0xb63d8c]
        if (R.cBE) { pc = 0x4cb90f; continue; } // 4cb87b: jbe 0x4cb90f
        pc = 0x4cb881; continue;
      case 0x4cb881:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d99) | 0) >>> 0), 16); // 4cb881: cmp dx, word ptr [eax + 0xb63d99]
        if (!R.cL) { pc = 0x4cb6b5; continue; } // 4cb888: jge 0x4cb6b5
        pc = 0x4cb88e; continue;
      case 0x4cb88e:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d9b) | 0) >>> 0), 16); // 4cb88e: cmp cx, word ptr [eax + 0xb63d9b]
        if (R.zf) { pc = 0x4cb6c2; continue; } // 4cb895: je 0x4cb6c2
        pc = 0x4cb89b; continue;
      case 0x4cb89b:
        pc = 0x4cb6b5; continue; // 4cb89b: jmp 0x4cb6b5
      case 0x4cb8a0:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4cb8a0: mov ebx, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cb8a4: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 4cb8a8: push ebx
        R.push((R.esi >>> 0)); // 4cb8a9: push esi
        R.call(0x4cbb60, { n: 2, thisEcx: true, calleeClean: true }); // 4cb8aa: call 0x4cbb60
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4cb8af: cmp al, 1
        if (!R.zf) { pc = 0x4cb90f; continue; } // 4cb8b1: jne 0x4cb90f
        pc = 0x4cb8b3; continue;
      case 0x4cb8b3:
        R.ecx = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cb8b3: movsx ecx, byte ptr [esi + 0x57]
        R.push((R.ecx >>> 0)); // 4cb8b7: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4cb8b8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cb8bd: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 4cb8c0: cmp eax, 5
        if (R.cLE) { pc = 0x4cb90f; continue; } // 4cb8c3: jle 0x4cb90f
        pc = 0x4cb8c5; continue;
      case 0x4cb8c5:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4cb8c5: mov edx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cb8c8: mov ax, word ptr [edx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 16); // 4cb8cc: cmp ax, word ptr [ebx + 0x80]
        if (R.cLE) { pc = 0x4cb90f; continue; } // 4cb8d3: jle 0x4cb90f
        pc = 0x4cb8d5; continue;
      case 0x4cb8d5:
        R.sub(((R.eax >>> 0) & 0xffff), 0x4e2, 16); // 4cb8d5: cmp ax, 0x4e2
        if (R.cLE) { pc = 0x4cb90f; continue; } // 4cb8d9: jle 0x4cb90f
        pc = 0x4cb8db; continue;
      case 0x4cb8db:
        R.push(0x4); // 4cb8db: push 4
        R.ecx = ((R.edi >>> 0)) | 0; // 4cb8dd: mov ecx, edi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 4cb8df: call 0x8674e0
        R.push(0x0); // 4cb8e4: push 0
        R.push(0x10); // 4cb8e6: push 0x10
        R.ecx = ((R.edi >>> 0)) | 0; // 4cb8e8: mov ecx, edi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 4cb8ea: call 0x867700
        pc = 0x4cb90f; continue; // 4cb8ef: jmp 0x4cb90f
      case 0x4cb8f1:
        R.logic(R.m.u8(((R.edi + 0x45) | 0) >>> 0) & 0x4, 8); // 4cb8f1: test byte ptr [edi + 0x45], 4
        if (R.zf) { pc = 0x4cb900; continue; } // 4cb8f5: je 0x4cb900
        pc = 0x4cb8f7; continue;
      case 0x4cb8f7:
        R.push(0x4); // 4cb8f7: push 4
        R.ecx = ((R.edi >>> 0)) | 0; // 4cb8f9: mov ecx, edi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 4cb8fb: call 0x8674e0
        pc = 0x4cb900; continue;
      case 0x4cb900:
        R.logic(R.m.u8(((R.edi + 0x45) | 0) >>> 0) & 0x10, 8); // 4cb900: test byte ptr [edi + 0x45], 0x10
        if (R.zf) { pc = 0x4cb90f; continue; } // 4cb904: je 0x4cb90f
        pc = 0x4cb906; continue;
      case 0x4cb906:
        R.push(0x10); // 4cb906: push 0x10
        R.ecx = ((R.edi >>> 0)) | 0; // 4cb908: mov ecx, edi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 4cb90a: call 0x8674e0
        pc = 0x4cb90f; continue;
      case 0x4cb90f:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4cb90f: mov esi, dword ptr [esp + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cb913: mov cl, byte ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.neg(((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cb917: neg cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cb919: mov al, byte ptr [esi + 0x44]
        R.ebp = (R.pop()) | 0; // 4cb91c: pop ebp
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cb91d: movsx edx, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cb920: movsx edi, cl
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 4cb923: add edx, edi
        R.ebx = (R.pop()) | 0; // 4cb925: pop ebx
        R.sub((R.edx >>> 0), 0x64, 32); // 4cb926: cmp edx, 0x64
        if (R.cLE) { pc = 0x4cb937; continue; } // 4cb929: jle 0x4cb937
        pc = 0x4cb92b; continue;
      case 0x4cb92b:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 4cb92b: mov byte ptr [esi + 0x44], 0x64
        R.edi = (R.pop()) | 0; // 4cb92f: pop edi
        R.esi = (R.pop()) | 0; // 4cb930: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4cb931: add esp, 8
        return R.ret(3); // 4cb934: ret 0xc
      case 0x4cb937:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 4cb937: cmp edx, -0x64
        if (!R.cL) { pc = 0x4cb948; continue; } // 4cb93a: jge 0x4cb948
        pc = 0x4cb93c; continue;
      case 0x4cb93c:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 4cb93c: mov byte ptr [esi + 0x44], 0x9c
        R.edi = (R.pop()) | 0; // 4cb940: pop edi
        R.esi = (R.pop()) | 0; // 4cb941: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4cb942: add esp, 8
        return R.ret(3); // 4cb945: ret 0xc
      case 0x4cb948:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cb948: add al, cl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cb94a: mov byte ptr [esi + 0x44], al
        pc = 0x4cb94d; continue;
      case 0x4cb94d:
        R.edi = (R.pop()) | 0; // 4cb94d: pop edi
        R.esi = (R.pop()) | 0; // 4cb94e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4cb94f: add esp, 8
        return R.ret(3); // 4cb952: ret 0xc
      default: throw new Error(`f_4cb250: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
