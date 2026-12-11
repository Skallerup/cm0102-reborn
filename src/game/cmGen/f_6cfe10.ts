// 0x6cfe10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 62ec00=1c, 62ece0=1tc, 62ed70=1tc, 6d0980=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6d0878_1u = [0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x2, 0x2, 0x3, 0x3, 0x4, 0x90, 0x20, 0x3, 0x6d, 0x0, 0x3c, 0x3, 0x6d, 0x0, 0x6a, 0x2, 0x6d, 0x0, 0x2e, 0x3, 0x6d, 0x0, 0xe0, 0x2, 0x6d, 0x0, 0x12, 0x3, 0x6d, 0x0, 0x7b, 0x2, 0x6d, 0x0, 0xaf, 0x2, 0x6d, 0x0, 0xc0, 0x2, 0x6d, 0x0, 0x8c, 0x2, 0x6d, 0x0, 0x4a, 0x3, 0x6d, 0x0, 0x0, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x1, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x2, 0xa, 0x3, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x2, 0x4, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x5, 0x6, 0x7, 0x8, 0x2, 0x2, 0x9, 0x90, 0xf8, 0x3, 0x6d, 0x0, 0xf8, 0x3, 0x6d, 0x0, 0xf8, 0x3, 0x6d, 0x0, 0x5, 0x4, 0x6d, 0x0, 0x14, 0x4, 0x6d, 0x0, 0xec, 0x5, 0x6d, 0x0, 0x58, 0x6, 0x6d, 0x0, 0x10, 0x6, 0x6d, 0x0, 0x34, 0x6, 0x6d, 0x0, 0x7c, 0x6, 0x6d, 0x0, 0x8c, 0x4, 0x6d, 0x0, 0x9b, 0x4, 0x6d, 0x0, 0x9b, 0x4, 0x6d, 0x0, 0x9b, 0x4, 0x6d, 0x0, 0xaa, 0x4, 0x6d, 0x0, 0xaa, 0x4, 0x6d, 0x0, 0xb9, 0x4, 0x6d, 0x0, 0xb9, 0x4, 0x6d, 0x0, 0xca, 0x4, 0x6d, 0x0, 0x8c, 0x4, 0x6d, 0x0, 0x8c, 0x4, 0x6d, 0x0, 0xa0, 0x6, 0x6d, 0x0, 0x30, 0x7, 0x6d, 0x0, 0xd0, 0x6, 0x6d, 0x0, 0x0, 0x7, 0x6d, 0x0, 0x60, 0x7, 0x6d, 0x0, 0x90, 0x7, 0x6d, 0x0, 0xc0, 0x7, 0x6d, 0x0, 0xf0, 0x7, 0x6d, 0x0, 0x20, 0x8, 0x6d, 0x0, 0xfc, 0x4, 0x6d, 0x0, 0x7, 0x5, 0x6d, 0x0, 0x12, 0x5, 0x6d, 0x0, 0x1d, 0x5, 0x6d, 0x0, 0x28, 0x5, 0x6d, 0x0, 0x33, 0x5, 0x6d, 0x0, 0x3e, 0x5, 0x6d, 0x0, 0x49, 0x5, 0x6d, 0x0];
const RO_6d08b0_1u = [0x0, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x1, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x2, 0xa, 0x3, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x2, 0x4, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x5, 0x6, 0x7, 0x8, 0x2, 0x2, 0x9, 0x90, 0xf8, 0x3, 0x6d, 0x0, 0xf8, 0x3, 0x6d, 0x0, 0xf8, 0x3, 0x6d, 0x0, 0x5, 0x4, 0x6d, 0x0, 0x14, 0x4, 0x6d, 0x0, 0xec, 0x5, 0x6d, 0x0, 0x58, 0x6, 0x6d, 0x0, 0x10, 0x6, 0x6d, 0x0, 0x34, 0x6, 0x6d, 0x0, 0x7c, 0x6, 0x6d, 0x0, 0x8c, 0x4, 0x6d, 0x0, 0x9b, 0x4, 0x6d, 0x0, 0x9b, 0x4, 0x6d, 0x0, 0x9b, 0x4, 0x6d, 0x0, 0xaa, 0x4, 0x6d, 0x0, 0xaa, 0x4, 0x6d, 0x0, 0xb9, 0x4, 0x6d, 0x0, 0xb9, 0x4, 0x6d, 0x0, 0xca, 0x4, 0x6d, 0x0, 0x8c, 0x4, 0x6d, 0x0, 0x8c, 0x4, 0x6d, 0x0, 0xa0, 0x6, 0x6d, 0x0, 0x30, 0x7, 0x6d, 0x0, 0xd0, 0x6, 0x6d, 0x0, 0x0, 0x7, 0x6d, 0x0, 0x60, 0x7, 0x6d, 0x0, 0x90, 0x7, 0x6d, 0x0, 0xc0, 0x7, 0x6d, 0x0, 0xf0, 0x7, 0x6d, 0x0, 0x20, 0x8, 0x6d, 0x0, 0xfc, 0x4, 0x6d, 0x0, 0x7, 0x5, 0x6d, 0x0, 0x12, 0x5, 0x6d, 0x0, 0x1d, 0x5, 0x6d, 0x0, 0x28, 0x5, 0x6d, 0x0, 0x33, 0x5, 0x6d, 0x0, 0x3e, 0x5, 0x6d, 0x0, 0x49, 0x5, 0x6d, 0x0, 0x54, 0x5, 0x6d, 0x0, 0x90, 0x90, 0x90, 0x90, 0x51, 0x57, 0x8b, 0xf9, 0xc7, 0x44, 0x24, 0x4, 0x0, 0x0, 0x0, 0x0, 0x66, 0x8b, 0x87, 0x39, 0xf6, 0x0, 0x0, 0x66, 0x3d, 0x3, 0x0, 0x7e, 0x25, 0xf, 0xbf, 0xc0, 0x50, 0xe8, 0x1e, 0xc6, 0x23, 0x0, 0x83, 0xc4, 0x4, 0x85, 0xc0, 0x74, 0x15, 0x68, 0xf4, 0x1, 0x0, 0x0, 0xe8, 0xd];

export function f_6cfe10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cfe10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cfe10:
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 6cfe10: sub esp, 0x18
        R.push((R.ebx >>> 0)); // 6cfe13: push ebx
        R.push((R.ebp >>> 0)); // 6cfe14: push ebp
        R.push((R.esi >>> 0)); // 6cfe15: push esi
        R.push((R.edi >>> 0)); // 6cfe16: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6cfe17: mov edi, ecx
        R.push(0x66); // 6cfe19: push 0x66
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0xff); // 6cfe1b: mov byte ptr [esp + 0x16], 0xff
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0xff); // 6cfe20: mov byte ptr [esp + 0x17], 0xff
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x40800000); // 6cfe25: mov dword ptr [esp + 0x1c], 0x40800000
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x40800000); // 6cfe2d: mov dword ptr [esp + 0x20], 0x40800000
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cfe35: call 0x90cfc0
        R.push((R.eax >>> 0)); // 6cfe3a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cfe3b: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cfe40: mov bl, al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6cfe42: add esp, 8
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 6cfe45: cmp bl, 0x32
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cfe48: mov byte ptr [esp + 0x14], bl
        if (R.cLE) { pc = 0x6cfe72; continue; } // 6cfe4c: jle 0x6cfe72
        pc = 0x6cfe4e; continue;
      case 0x6cfe4e:
        R.push(0x3); // 6cfe4e: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cfe50: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cfe55: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cfe58: test eax, eax
        if (R.zf) { pc = 0x6cfe72; continue; } // 6cfe5a: je 0x6cfe72
        pc = 0x6cfe5c; continue;
      case 0x6cfe5c:
        R.push(0x4c); // 6cfe5c: push 0x4c
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cfe5e: call 0x90cfc0
        R.push((R.eax >>> 0)); // 6cfe63: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cfe64: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cfe69: mov bl, al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6cfe6b: add esp, 8
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cfe6e: mov byte ptr [esp + 0x14], bl
        pc = 0x6cfe72; continue;
      case 0x6cfe72:
        R.push(0x66); // 6cfe72: push 0x66
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cfe74: call 0x90cfc0
        R.push((R.eax >>> 0)); // 6cfe79: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cfe7a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6cfe7f: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 6cfe82: cmp al, 0x32
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cfe84: mov byte ptr [esp + 0x15], al
        if (R.cLE) { pc = 0x6cfeac; continue; } // 6cfe88: jle 0x6cfeac
        pc = 0x6cfe8a; continue;
      case 0x6cfe8a:
        R.push(0x3); // 6cfe8a: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cfe8c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cfe91: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cfe94: test eax, eax
        if (R.zf) { pc = 0x6cfeac; continue; } // 6cfe96: je 0x6cfeac
        pc = 0x6cfe98; continue;
      case 0x6cfe98:
        R.push(0x4c); // 6cfe98: push 0x4c
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cfe9a: call 0x90cfc0
        R.push((R.eax >>> 0)); // 6cfe9f: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cfea0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6cfea5: add esp, 8
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cfea8: mov byte ptr [esp + 0x15], al
        pc = 0x6cfeac; continue;
      case 0x6cfeac:
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6cfeac: mov esi, dword ptr [esp + 0x2c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6cfeb0: test esi, esi
        if (R.zf) { pc = 0x6cffbe; continue; } // 6cfeb2: je 0x6cffbe
        pc = 0x6cfeb8; continue;
      case 0x6cfeb8:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6cfeb8: mov eax, dword ptr [esi + 0x69]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6cfebb: mov ecx, dword ptr [0xb63d28]
        R.push((R.eax >>> 0)); // 6cfec1: push eax
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 6cfec2: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cfec7: test eax, eax
        if (R.zf) { pc = 0x6cfef9; continue; } // 6cfec9: je 0x6cfef9
        pc = 0x6cfecb; continue;
      case 0x6cfecb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cfecb: mov cl, byte ptr [eax]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x40c00000); // 6cfecd: mov dword ptr [esp + 0x18], 0x40c00000
        R.push((R.ecx >>> 0)); // 6cfed5: push ecx
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6cfed6: mov ecx, dword ptr [0xb63d28]
        R.call(0x62ec00, { n: 1, thisEcx: false, calleeClean: true }); // 6cfedc: call 0x62ec00
        R.push(0x19); // 6cfee1: push 0x19
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cfee3: mov byte ptr [esp + 0x16], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cfee7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cfeec: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cfeef: test eax, eax
        if (R.zf) { pc = 0x6cfef9; continue; } // 6cfef1: je 0x6cfef9
        pc = 0x6cfef3; continue;
      case 0x6cfef3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.shl(((R.ebx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 6cfef3: shl bl, 1
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cfef5: mov byte ptr [esp + 0x14], bl
        pc = 0x6cfef9; continue;
      case 0x6cfef9:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6cfef9: fld dword ptr [esi + 0x4d]
        R.st[0] = R.st[0] * 0.5; // 6cfefc: fmul dword ptr [0x968f18]
        R.st[0] = R.st[0] + 5000.0; // 6cff02: fadd dword ptr [0x968db0]
        R.fcom(R.st[0], 1000.0); // 6cff08: fcom dword ptr [0x96d2dc]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6cff0e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6cff10: test ah, 0x41
        if (R.zf) { pc = 0x6cff1d; continue; } // 6cff13: je 0x6cff1d
        pc = 0x6cff15; continue;
      case 0x6cff15:
        R.fpop(); // 6cff15: fstp st(0)
        R.fpush(1000.0); // 6cff17: fld dword ptr [0x96d2dc]
        pc = 0x6cff1d; continue;
      case 0x6cff1d:
        R.st[0] = 10000.0 / R.st[0]; // 6cff1d: fdivr dword ptr [0x96d1b0]
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6cff23: mov edx, dword ptr [esi + 0x6d]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cff26: mov al, byte ptr [edx + 0x2d]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6cff29: cmp al, 0xa
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6cff2b: fmul dword ptr [esp + 0x18]
        if (R.cLE) { pc = 0x6cff46; continue; } // 6cff2f: jle 0x6cff46
        pc = 0x6cff31; continue;
      case 0x6cff31:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cff31: movsx eax, al
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6cff34: mov dword ptr [esp + 0x2c], eax
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 6cff38: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * R.st[1]; // 6cff3c: fmul st(1)
        R.st[0] = R.st[0] * 0.10000000149011612; // 6cff3e: fmul dword ptr [0x96afc4]
        pc = 0x6cff62; continue; // 6cff44: jmp 0x6cff62
      case 0x6cff46:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cff46: movsx ecx, al
        R.ecx = (R.sub((R.ecx >>> 0), 0xa, 32)) | 0; // 6cff49: sub ecx, 0xa
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 6cff4c: mov dword ptr [esp + 0x2c], ecx
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 6cff50: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 0.10000000149011612; // 6cff54: fmul dword ptr [0x96afc4]
        R.st[0] = R.st[0] + 1.0; // 6cff5a: fadd dword ptr [0x968e70]
        R.st[0] = R.st[0] * R.st[1]; // 6cff60: fmul st(1)
        pc = 0x6cff62; continue;
      case 0x6cff62:
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6cff62: fstp dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6cff66: mov edx, dword ptr [esi + 0x69]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6cff69: mov ecx, dword ptr [0xb63d28]
        R.push((R.edx >>> 0)); // 6cff6f: push edx
        R.fpop(); // 6cff70: fstp st(0)
        R.call(0x62ece0, { n: 1, thisEcx: true, calleeClean: true }); // 6cff72: call 0x62ece0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cff77: test al, al
        if (R.zf) { pc = 0x6cffbe; continue; } // 6cff79: je 0x6cffbe
        pc = 0x6cff7b; continue;
      case 0x6cff7b:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6cff7b: mov eax, dword ptr [esi + 0x69]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6cff7e: mov ecx, dword ptr [0xb63d28]
        R.push((R.eax >>> 0)); // 6cff84: push eax
        R.call(0x62ece0, { n: 1, thisEcx: true, calleeClean: true }); // 6cff85: call 0x62ece0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cff8a: movsx ecx, al
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 6cff8d: mov dword ptr [esp + 0x2c], ecx
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 6cff91: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 0.5; // 6cff95: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 1.5; // 6cff9b: fadd qword ptr [0x968940]
        R.fcom(R.st[0], 3.0); // 6cffa1: fcom qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6cffa7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6cffa9: test ah, 0x41
        if (!R.zf) { pc = 0x6cffb6; continue; } // 6cffac: jne 0x6cffb6
        pc = 0x6cffae; continue;
      case 0x6cffae:
        R.fpop(); // 6cffae: fstp st(0)
        R.fpush(3.0); // 6cffb0: fld dword ptr [0x969584]
        pc = 0x6cffb6; continue;
      case 0x6cffb6:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6cffb6: fmul dword ptr [esp + 0x18]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6cffba: fstp dword ptr [esp + 0x18]
        pc = 0x6cffbe; continue;
      case 0x6cffbe:
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6cffbe: mov ebx, dword ptr [esp + 0x34]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6cffc2: test ebx, ebx
        if (R.zf) { pc = 0x6d00db; continue; } // 6cffc4: je 0x6d00db
        pc = 0x6cffca; continue;
      case 0x6cffca:
        R.edx = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 6cffca: mov edx, dword ptr [ebx + 0x69]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6cffcd: mov ecx, dword ptr [0xb63d28]
        R.push((R.edx >>> 0)); // 6cffd3: push edx
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 6cffd4: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cffd9: test eax, eax
        if (R.zf) { pc = 0x6d000f; continue; } // 6cffdb: je 0x6d000f
        pc = 0x6cffdd; continue;
      case 0x6cffdd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cffdd: mov al, byte ptr [eax]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6cffdf: mov ecx, dword ptr [0xb63d28]
        R.push((R.eax >>> 0)); // 6cffe5: push eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x40c00000); // 6cffe6: mov dword ptr [esp + 0x20], 0x40c00000
        R.call(0x62ec00, { n: 1, thisEcx: false, calleeClean: true }); // 6cffee: call 0x62ec00
        R.push(0x19); // 6cfff3: push 0x19
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cfff5: mov byte ptr [esp + 0x17], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cfff9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cfffe: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d0001: test eax, eax
        if (R.zf) { pc = 0x6d000f; continue; } // 6d0003: je 0x6d000f
        pc = 0x6d0005; continue;
      case 0x6d0005:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0005: mov al, byte ptr [esp + 0x15]
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 6d0009: shl al, 1
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d000b: mov byte ptr [esp + 0x15], al
        pc = 0x6d000f; continue;
      case 0x6d000f:
        R.fpush(R.f32(((R.ebx + 0x4d) | 0))); // 6d000f: fld dword ptr [ebx + 0x4d]
        R.st[0] = R.st[0] * 0.5; // 6d0012: fmul dword ptr [0x968f18]
        R.st[0] = R.st[0] + 5000.0; // 6d0018: fadd dword ptr [0x968db0]
        R.fcom(R.st[0], 1000.0); // 6d001e: fcom dword ptr [0x96d2dc]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d0024: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6d0026: test ah, 0x41
        if (R.zf) { pc = 0x6d0033; continue; } // 6d0029: je 0x6d0033
        pc = 0x6d002b; continue;
      case 0x6d002b:
        R.fpop(); // 6d002b: fstp st(0)
        R.fpush(1000.0); // 6d002d: fld dword ptr [0x96d2dc]
        pc = 0x6d0033; continue;
      case 0x6d0033:
        R.st[0] = 10000.0 / R.st[0]; // 6d0033: fdivr dword ptr [0x96d1b0]
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6d0039: mov ecx, dword ptr [esi + 0x6d]
        R.sub(R.m.u8(((R.ecx + 0x2d) | 0) >>> 0), 0xa, 8); // 6d003c: cmp byte ptr [ecx + 0x2d], 0xa
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x1c) | 0)); // 6d0040: fmul dword ptr [esp + 0x1c]
        if (R.cLE) { pc = 0x6d005f; continue; } // 6d0044: jle 0x6d005f
        pc = 0x6d0046; continue;
      case 0x6d0046:
        R.edx = (R.m.u32(((R.ebx + 0x6d) | 0) >>> 0)) | 0; // 6d0046: mov edx, dword ptr [ebx + 0x6d]
        R.eax = (((R.m.u8(((R.edx + 0x2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d0049: movsx eax, byte ptr [edx + 0x2d]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6d004d: mov dword ptr [esp + 0x2c], eax
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 6d0051: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * R.st[1]; // 6d0055: fmul st(1)
        R.st[0] = R.st[0] * 0.10000000149011612; // 6d0057: fmul dword ptr [0x96afc4]
        pc = 0x6d007f; continue; // 6d005d: jmp 0x6d007f
      case 0x6d005f:
        R.ecx = (R.m.u32(((R.ebx + 0x6d) | 0) >>> 0)) | 0; // 6d005f: mov ecx, dword ptr [ebx + 0x6d]
        R.edx = (((R.m.u8(((R.ecx + 0x2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d0062: movsx edx, byte ptr [ecx + 0x2d]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6d0066: sub edx, 0xa
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 6d0069: mov dword ptr [esp + 0x2c], edx
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 6d006d: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 0.10000000149011612; // 6d0071: fmul dword ptr [0x96afc4]
        R.st[0] = R.st[0] + 1.0; // 6d0077: fadd dword ptr [0x968e70]
        R.st[0] = R.st[0] * R.st[1]; // 6d007d: fmul st(1)
        pc = 0x6d007f; continue;
      case 0x6d007f:
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6d007f: fstp dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 6d0083: mov eax, dword ptr [ebx + 0x69]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6d0086: mov ecx, dword ptr [0xb63d28]
        R.push((R.eax >>> 0)); // 6d008c: push eax
        R.fpop(); // 6d008d: fstp st(0)
        R.call(0x62ece0, { n: 1, thisEcx: true, calleeClean: true }); // 6d008f: call 0x62ece0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d0094: test al, al
        if (R.zf) { pc = 0x6d00db; continue; } // 6d0096: je 0x6d00db
        pc = 0x6d0098; continue;
      case 0x6d0098:
        R.ecx = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 6d0098: mov ecx, dword ptr [ebx + 0x69]
        R.push((R.ecx >>> 0)); // 6d009b: push ecx
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6d009c: mov ecx, dword ptr [0xb63d28]
        R.call(0x62ece0, { n: 1, thisEcx: true, calleeClean: true }); // 6d00a2: call 0x62ece0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d00a7: movsx edx, al
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 6d00aa: mov dword ptr [esp + 0x2c], edx
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 6d00ae: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 0.5; // 6d00b2: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 1.5; // 6d00b8: fadd qword ptr [0x968940]
        R.fcom(R.st[0], 3.0); // 6d00be: fcom qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d00c4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6d00c6: test ah, 0x41
        if (!R.zf) { pc = 0x6d00d3; continue; } // 6d00c9: jne 0x6d00d3
        pc = 0x6d00cb; continue;
      case 0x6d00cb:
        R.fpop(); // 6d00cb: fstp st(0)
        R.fpush(3.0); // 6d00cd: fld dword ptr [0x969584]
        pc = 0x6d00d3; continue;
      case 0x6d00d3:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x1c) | 0)); // 6d00d3: fmul dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6d00d7: fstp dword ptr [esp + 0x1c]
        pc = 0x6d00db; continue;
      case 0x6d00db:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6d00db: test esi, esi
        if (R.zf) { pc = 0x6d0107; continue; } // 6d00dd: je 0x6d0107
        pc = 0x6d00df; continue;
      case 0x6d00df:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6d00df: fld dword ptr [esi + 0x4d]
        R.fcom(R.st[0], 4000.0); R.fpop(); // 6d00e2: fcomp dword ptr [0x96d40c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d00e8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d00ea: test ah, 1
        if (R.zf) { pc = 0x6d0107; continue; } // 6d00ed: je 0x6d0107
        pc = 0x6d00ef; continue;
      case 0x6d00ef:
        R.push(0x0); // 6d00ef: push 0
        R.push((R.esi >>> 0)); // 6d00f1: push esi
        R.push(0x0); // 6d00f2: push 0
        R.push(0xffffffff); // 6d00f4: push -1
        R.ecx = ((R.edi >>> 0)) | 0; // 6d00f6: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d00f8: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d00fd: pop edi
        R.esi = (R.pop()) | 0; // 6d00fe: pop esi
        R.ebp = (R.pop()) | 0; // 6d00ff: pop ebp
        R.ebx = (R.pop()) | 0; // 6d0100: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d0101: add esp, 0x18
        return R.ret(5); // 6d0104: ret 0x14
      case 0x6d0107:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0107: mov al, byte ptr [esp + 0x3c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d010b: test al, al
        if (R.zf) { pc = 0x6d01fc; continue; } // 6d010d: je 0x6d01fc
        pc = 0x6d0113; continue;
      case 0x6d0113:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6d0113: test esi, esi
        if (R.zf) { pc = 0x6d01fc; continue; } // 6d0115: je 0x6d01fc
        pc = 0x6d011b; continue;
      case 0x6d011b:
        R.push(0xc350); // 6d011b: push 0xc350
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d0120: call 0x90cfc0
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6d0125: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 10.0; // 6d0129: fmul dword ptr [0x968a78]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d012f: add esp, 4
        R.ebx = ((R.eax >>> 0)) | 0; // 6d0132: mov ebx, eax
        R.ftol(); // 6d0134: call 0x945640
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6d0139: cmp ebx, eax
        if (!R.cL) { pc = 0x6d0846; continue; } // 6d013b: jge 0x6d0846
        pc = 0x6d0141; continue;
      case 0x6d0141:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d0141: movsx eax, byte ptr [esp + 0x12]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d0146: dec eax
        R.sub((R.eax >>> 0), 0x4, 32); // 6d0147: cmp eax, 4
        if (!R.cBE) { pc = 0x6d0153; continue; } // 6d014a: ja 0x6d0153
        pc = 0x6d014c; continue;
      case 0x6d014c:
        pc = [0x6d0175, 0x6d01c6, 0x6d0190, 0x6d01ab, 0x6d01e1][R.eax >>> 0]; continue; // 6d014c: jmp dword ptr [eax*4 + 0x6d0850]
      case 0x6d0153:
        R.push(0xb); // 6d0153: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d0155: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d015a: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 6d015d: cmp eax, 0xa
        if (!R.cBE) { pc = 0x6d0846; continue; } // 6d0160: ja 0x6d0846
        pc = 0x6d0166; continue;
      case 0x6d0166:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d0166: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6d0878_1u, 0x6d0878, 1, ((R.eax + 0x6d0878) | 0))) & 0xff) << 0)) | 0; // 6d0168: mov dl, byte ptr [eax + 0x6d0878]
        pc = [0x6d0175, 0x6d0190, 0x6d01ab, 0x6d01c6, 0x6d01e1][R.edx >>> 0]; continue; // 6d016e: jmp dword ptr [edx*4 + 0x6d0864]
      case 0x6d0175:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d0175: mov eax, dword ptr [esp + 0x14]
        R.push(0x0); // 6d0179: push 0
        R.push((R.esi >>> 0)); // 6d017b: push esi
        R.push((R.eax >>> 0)); // 6d017c: push eax
        R.push(0x1); // 6d017d: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6d017f: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d0181: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d0186: pop edi
        R.esi = (R.pop()) | 0; // 6d0187: pop esi
        R.ebp = (R.pop()) | 0; // 6d0188: pop ebp
        R.ebx = (R.pop()) | 0; // 6d0189: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d018a: add esp, 0x18
        return R.ret(5); // 6d018d: ret 0x14
      case 0x6d0190:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d0190: mov ecx, dword ptr [esp + 0x14]
        R.push(0x0); // 6d0194: push 0
        R.push((R.esi >>> 0)); // 6d0196: push esi
        R.push((R.ecx >>> 0)); // 6d0197: push ecx
        R.push(0x3); // 6d0198: push 3
        R.ecx = ((R.edi >>> 0)) | 0; // 6d019a: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d019c: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d01a1: pop edi
        R.esi = (R.pop()) | 0; // 6d01a2: pop esi
        R.ebp = (R.pop()) | 0; // 6d01a3: pop ebp
        R.ebx = (R.pop()) | 0; // 6d01a4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d01a5: add esp, 0x18
        return R.ret(5); // 6d01a8: ret 0x14
      case 0x6d01ab:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d01ab: mov edx, dword ptr [esp + 0x14]
        R.push(0x0); // 6d01af: push 0
        R.push((R.esi >>> 0)); // 6d01b1: push esi
        R.push((R.edx >>> 0)); // 6d01b2: push edx
        R.push(0x4); // 6d01b3: push 4
        R.ecx = ((R.edi >>> 0)) | 0; // 6d01b5: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d01b7: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d01bc: pop edi
        R.esi = (R.pop()) | 0; // 6d01bd: pop esi
        R.ebp = (R.pop()) | 0; // 6d01be: pop ebp
        R.ebx = (R.pop()) | 0; // 6d01bf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d01c0: add esp, 0x18
        return R.ret(5); // 6d01c3: ret 0x14
      case 0x6d01c6:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d01c6: mov eax, dword ptr [esp + 0x14]
        R.push(0x0); // 6d01ca: push 0
        R.push((R.esi >>> 0)); // 6d01cc: push esi
        R.push((R.eax >>> 0)); // 6d01cd: push eax
        R.push(0x2); // 6d01ce: push 2
        R.ecx = ((R.edi >>> 0)) | 0; // 6d01d0: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d01d2: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d01d7: pop edi
        R.esi = (R.pop()) | 0; // 6d01d8: pop esi
        R.ebp = (R.pop()) | 0; // 6d01d9: pop ebp
        R.ebx = (R.pop()) | 0; // 6d01da: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d01db: add esp, 0x18
        return R.ret(5); // 6d01de: ret 0x14
      case 0x6d01e1:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d01e1: mov ecx, dword ptr [esp + 0x14]
        R.push(0x0); // 6d01e5: push 0
        R.push((R.esi >>> 0)); // 6d01e7: push esi
        R.push((R.ecx >>> 0)); // 6d01e8: push ecx
        R.push(0x5); // 6d01e9: push 5
        R.ecx = ((R.edi >>> 0)) | 0; // 6d01eb: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d01ed: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d01f2: pop edi
        R.esi = (R.pop()) | 0; // 6d01f3: pop esi
        R.ebp = (R.pop()) | 0; // 6d01f4: pop ebp
        R.ebx = (R.pop()) | 0; // 6d01f5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d01f6: add esp, 0x18
        return R.ret(5); // 6d01f9: ret 0x14
      case 0x6d01fc:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d01fc: mov ax, word ptr [esp + 0x38]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d0201: mov dx, word ptr [esp + 0x30]
        R.m.w16(((R.esp + 0x32) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d0206: mov word ptr [esp + 0x32], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d020b: xor al, al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 6d020d: mov dword ptr [esp + 0x20], esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 6d0211: mov dword ptr [esp + 0x24], ebx
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6d0215: mov word ptr [esp + 0x30], dx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d021a: mov byte ptr [esp + 0x3c], al
        pc = 0x6d021e; continue;
      case 0x6d021e:
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d021e: movsx esi, al
        R.ebp = (R.m.u32(((R.esp + R.esi * 4 + 0x20) | 0) >>> 0)) | 0; // 6d0221: mov ebp, dword ptr [esp + esi*4 + 0x20]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6d0225: test ebp, ebp
        if (R.zf) { pc = 0x6d0564; continue; } // 6d0227: je 0x6d0564
        pc = 0x6d022d; continue;
      case 0x6d022d:
        R.sub((R.ebp >>> 0), R.m.u32(((R.edi + 0xf582) | 0) >>> 0), 32); // 6d022d: cmp ebp, dword ptr [edi + 0xf582]
        if (!R.zf) { pc = 0x6d035e; continue; } // 6d0233: jne 0x6d035e
        pc = 0x6d0239; continue;
      case 0x6d0239:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6d0239: xor ecx, ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d023b: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d023d: sete cl
        R.eax = (R.m.u32(((R.esp + R.ecx * 4 + 0x20) | 0) >>> 0)) | 0; // 6d0240: mov eax, dword ptr [esp + ecx*4 + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d0244: test eax, eax
        if (R.zf) { pc = 0x6d035e; continue; } // 6d0246: je 0x6d035e
        pc = 0x6d024c; continue;
      case 0x6d024c:
        R.ecx = (((R.m.u16(((R.esp + R.ecx * 2 + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d024c: movsx ecx, word ptr [esp + ecx*2 + 0x30]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6d0251: dec ecx
        R.sub((R.ecx >>> 0), 0x2e, 32); // 6d0252: cmp ecx, 0x2e
        if (!R.cBE) { pc = 0x6d034a; continue; } // 6d0255: ja 0x6d034a
        pc = 0x6d025b; continue;
      case 0x6d025b:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d025b: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6d08b0_1u, 0x6d08b0, 1, ((R.ecx + 0x6d08b0) | 0))) & 0xff) << 0)) | 0; // 6d025d: mov dl, byte ptr [ecx + 0x6d08b0]
        pc = [0x6d0320, 0x6d033c, 0x6d026a, 0x6d032e, 0x6d02e0, 0x6d0312, 0x6d027b, 0x6d02af, 0x6d02c0, 0x6d028c, 0x6d034a][R.edx >>> 0]; continue; // 6d0263: jmp dword ptr [edx*4 + 0x6d0884]
      case 0x6d026a:
        R.fpush(R.f32(((R.eax + 0xd9) | 0))); // 6d026a: fld dword ptr [eax + 0xd9]
        R.st[0] = R.st[0] * 0.1; // 6d0270: fmul qword ptr [0x967880]
        pc = 0x6d0356; continue; // 6d0276: jmp 0x6d0356
      case 0x6d027b:
        R.fpush(R.f32(((R.eax + 0xd9) | 0))); // 6d027b: fld dword ptr [eax + 0xd9]
        R.st[0] = R.st[0] * 0.02; // 6d0281: fmul qword ptr [0x968a98]
        pc = 0x6d0356; continue; // 6d0287: jmp 0x6d0356
      case 0x6d028c:
        R.fpush(R.f32(((R.eax + 0xd9) | 0))); // 6d028c: fld dword ptr [eax + 0xd9]
        R.st[0] = R.st[0] * 0.47619047619047616; // 6d0292: fmul qword ptr [0x96d450]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0298: mov al, byte ptr [esp + esi + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 6d029c: shl al, 1
        R.st[0] = R.st[0] * R.f32(((R.esp + R.esi * 4 + 0x18) | 0)); // 6d029e: fmul dword ptr [esp + esi*4 + 0x18]
        R.m.w8(((R.esp + R.esi + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d02a2: mov byte ptr [esp + esi + 0x14], al
        R.m.wf32(((R.esp + R.esi * 4 + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6d02a6: fstp dword ptr [esp + esi*4 + 0x18]
        pc = 0x6d035e; continue; // 6d02aa: jmp 0x6d035e
      case 0x6d02af:
        R.fpush(R.f32(((R.eax + 0xd9) | 0))); // 6d02af: fld dword ptr [eax + 0xd9]
        R.st[0] = R.st[0] * 0.0625; // 6d02b5: fmul qword ptr [0x96d448]
        pc = 0x6d0356; continue; // 6d02bb: jmp 0x6d0356
      case 0x6d02c0:
        R.fpush(R.f32(((R.eax + 0xd9) | 0))); // 6d02c0: fld dword ptr [eax + 0xd9]
        R.st[0] = R.st[0] * 0.5555555555555556; // 6d02c6: fmul qword ptr [0x96afd8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d02cc: mov cl, byte ptr [esp + esi + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 6d02d0: shl cl, 1
        R.st[0] = R.st[0] * R.f32(((R.esp + R.esi * 4 + 0x18) | 0)); // 6d02d2: fmul dword ptr [esp + esi*4 + 0x18]
        R.m.w8(((R.esp + R.esi + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d02d6: mov byte ptr [esp + esi + 0x14], cl
        R.m.wf32(((R.esp + R.esi * 4 + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6d02da: fstp dword ptr [esp + esi*4 + 0x18]
        pc = 0x6d035e; continue; // 6d02de: jmp 0x6d035e
      case 0x6d02e0:
        R.fpush(R.f32(((R.eax + 0xd9) | 0))); // 6d02e0: fld dword ptr [eax + 0xd9]
        R.st[0] = R.st[0] * 0.125; // 6d02e6: fmul qword ptr [0x968fd0]
        R.edx = (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d02ec: movsx edx, byte ptr [esp + esi + 0x14]
        R.st[0] = R.st[0] * R.f32(((R.esp + R.esi * 4 + 0x18) | 0)); // 6d02f1: fmul dword ptr [esp + esi*4 + 0x18]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 6d02f5: mov dword ptr [esp + 0x38], edx
        R.m.wf32(((R.esp + R.esi * 4 + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6d02f9: fstp dword ptr [esp + esi*4 + 0x18]
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 6d02fd: fild dword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 1.1; // 6d0301: fmul qword ptr [0x9689c0]
        R.ftol(); // 6d0307: call 0x945640
        R.m.w8(((R.esp + R.esi + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d030c: mov byte ptr [esp + esi + 0x14], al
        pc = 0x6d035e; continue; // 6d0310: jmp 0x6d035e
      case 0x6d0312:
        R.fpush(R.f32(((R.eax + 0xd9) | 0))); // 6d0312: fld dword ptr [eax + 0xd9]
        R.st[0] = R.st[0] * 0.125; // 6d0318: fmul qword ptr [0x968fd0]
        pc = 0x6d0356; continue; // 6d031e: jmp 0x6d0356
      case 0x6d0320:
        R.fpush(R.f32(((R.eax + 0xd9) | 0))); // 6d0320: fld dword ptr [eax + 0xd9]
        R.st[0] = R.st[0] * 0.03571428571428571; // 6d0326: fmul qword ptr [0x96d440]
        pc = 0x6d0356; continue; // 6d032c: jmp 0x6d0356
      case 0x6d032e:
        R.fpush(R.f32(((R.eax + 0xd9) | 0))); // 6d032e: fld dword ptr [eax + 0xd9]
        R.st[0] = R.st[0] * 0.06666666666666667; // 6d0334: fmul qword ptr [0x96d438]
        pc = 0x6d0356; continue; // 6d033a: jmp 0x6d0356
      case 0x6d033c:
        R.fpush(R.f32(((R.eax + 0xd9) | 0))); // 6d033c: fld dword ptr [eax + 0xd9]
        R.st[0] = R.st[0] * 0.09090909090909091; // 6d0342: fmul qword ptr [0x96d430]
        pc = 0x6d0356; continue; // 6d0348: jmp 0x6d0356
      case 0x6d034a:
        R.fpush(R.f32(((R.eax + 0xd9) | 0))); // 6d034a: fld dword ptr [eax + 0xd9]
        R.st[0] = R.st[0] * 0.2; // 6d0350: fmul qword ptr [0x968918]
        pc = 0x6d0356; continue;
      case 0x6d0356:
        R.st[0] = R.st[0] * R.f32(((R.esp + R.esi * 4 + 0x18) | 0)); // 6d0356: fmul dword ptr [esp + esi*4 + 0x18]
        R.m.wf32(((R.esp + R.esi * 4 + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6d035a: fstp dword ptr [esp + esi*4 + 0x18]
        pc = 0x6d035e; continue;
      case 0x6d035e:
        R.sub(R.m.u16(((R.esp + R.esi * 2 + 0x30) | 0) >>> 0), 0x5, 16); // 6d035e: cmp word ptr [esp + esi*2 + 0x30], 5
        if (!R.zf) { pc = 0x6d038f; continue; } // 6d0364: jne 0x6d038f
        pc = 0x6d0366; continue;
      case 0x6d0366:
        R.fpush(R.f32(((R.ebp + 0x79) | 0))); // 6d0366: fld dword ptr [ebp + 0x79]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6d0369: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d036f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6d0371: test ah, 0x41
        if (!R.zf) { pc = 0x6d037b; continue; } // 6d0374: jne 0x6d037b
        pc = 0x6d0376; continue;
      case 0x6d0376:
        R.fpush(R.f32(((R.ebp + 0x79) | 0))); // 6d0376: fld dword ptr [ebp + 0x79]
        pc = 0x6d0381; continue; // 6d0379: jmp 0x6d0381
      case 0x6d037b:
        R.fpush(2.0); // 6d037b: fld qword ptr [0x968950]
        pc = 0x6d0381; continue;
      case 0x6d0381:
        R.st[0] = 10.0 / R.st[0]; // 6d0381: fdivr dword ptr [0x968a78]
        R.st[0] = R.st[0] * R.f32(((R.esp + R.esi * 4 + 0x18) | 0)); // 6d0387: fmul dword ptr [esp + esi*4 + 0x18]
        R.m.wf32(((R.esp + R.esi * 4 + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6d038b: fstp dword ptr [esp + esi*4 + 0x18]
        pc = 0x6d038f; continue;
      case 0x6d038f:
        R.push(0xc350); // 6d038f: push 0xc350
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d0394: call 0x90cfc0
        R.fpush(R.f32(((R.esp + R.esi * 4 + 0x1c) | 0))); // 6d0399: fld dword ptr [esp + esi*4 + 0x1c]
        R.st[0] = R.st[0] * 10.0; // 6d039d: fmul dword ptr [0x968a78]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d03a3: add esp, 4
        R.ebx = ((R.eax >>> 0)) | 0; // 6d03a6: mov ebx, eax
        R.ftol(); // 6d03a8: call 0x945640
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6d03ad: cmp ebx, eax
        if (!R.cL) { pc = 0x6d0564; continue; } // 6d03af: jge 0x6d0564
        pc = 0x6d03b5; continue;
      case 0x6d03b5:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + R.esi * 2 + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d03b5: mov ax, word ptr [esp + esi*2 + 0x30]
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 6d03ba: cmp ax, 5
        if (!R.zf) { pc = 0x6d0423; continue; } // 6d03be: jne 0x6d0423
        pc = 0x6d03c0; continue;
      case 0x6d03c0:
        R.eax = (((R.m.u8(((R.esp + R.esi + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d03c0: movsx eax, byte ptr [esp + esi + 0x12]
        R.eax = (R.sub((R.eax >>> 0), 0x6, 32)) | 0; // 6d03c5: sub eax, 6
        if (R.zf) { pc = 0x6d05c8; continue; } // 6d03c8: je 0x6d05c8
        pc = 0x6d03ce; continue;
      case 0x6d03ce:
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 6d03ce: sub eax, 3
        if (R.zf) { pc = 0x6d05a4; continue; } // 6d03d1: je 0x6d05a4
        pc = 0x6d03d7; continue;
      case 0x6d03d7:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d03d7: dec eax
        if (R.zf) { pc = 0x6d0580; continue; } // 6d03d8: je 0x6d0580
        pc = 0x6d03de; continue;
      case 0x6d03de:
        R.push(0x5); // 6d03de: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d03e0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d03e5: add esp, 4
        R.sub((R.eax >>> 0), 0x4, 32); // 6d03e8: cmp eax, 4
        if (!R.cBE) { pc = 0x6d0564; continue; } // 6d03eb: ja 0x6d0564
        pc = 0x6d03f1; continue;
      case 0x6d03f1:
        pc = [0x6d03f8, 0x6d03f8, 0x6d03f8, 0x6d0405, 0x6d0414][R.eax >>> 0]; continue; // 6d03f1: jmp dword ptr [eax*4 + 0x6d08e0]
      case 0x6d03f8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d03f8: mov al, byte ptr [esp + esi + 0x14]
        R.push(0x0); // 6d03fc: push 0
        R.push((R.ebp >>> 0)); // 6d03fe: push ebp
        R.push((R.eax >>> 0)); // 6d03ff: push eax
        pc = 0x6d055b; continue; // 6d0400: jmp 0x6d055b
      case 0x6d0405:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0405: mov cl, byte ptr [esp + esi + 0x14]
        R.push(0x0); // 6d0409: push 0
        R.push((R.ebp >>> 0)); // 6d040b: push ebp
        R.push((R.ecx >>> 0)); // 6d040c: push ecx
        R.push(0x6); // 6d040d: push 6
        pc = 0x6d055d; continue; // 6d040f: jmp 0x6d055d
      case 0x6d0414:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0414: mov dl, byte ptr [esp + esi + 0x14]
        R.push(0x0); // 6d0418: push 0
        R.push((R.ebp >>> 0)); // 6d041a: push ebp
        R.push((R.edx >>> 0)); // 6d041b: push edx
        R.push(0xa); // 6d041c: push 0xa
        pc = 0x6d055d; continue; // 6d041e: jmp 0x6d055d
      case 0x6d0423:
        R.sub(R.m.u8(((R.edi + 0x8ea9) | 0) >>> 0), 0x4, 8); // 6d0423: cmp byte ptr [edi + 0x8ea9], 4
        if (!R.zf) { pc = 0x6d044d; continue; } // 6d042a: jne 0x6d044d
        pc = 0x6d042c; continue;
      case 0x6d042c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d042c: mov dl, byte ptr [esp + 0x3c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d0430: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d0432: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d0434: sete al
        R.eax = (R.m.u32(((R.esp + R.eax * 4 + 0x20) | 0) >>> 0)) | 0; // 6d0437: mov eax, dword ptr [esp + eax*4 + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d043b: test eax, eax
        if (R.zf) { pc = 0x6d044d; continue; } // 6d043d: je 0x6d044d
        pc = 0x6d043f; continue;
      case 0x6d043f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d043f: mov cl, byte ptr [esp + esi + 0x14]
        R.push((R.eax >>> 0)); // 6d0443: push eax
        R.push((R.ebp >>> 0)); // 6d0444: push ebp
        R.push((R.ecx >>> 0)); // 6d0445: push ecx
        R.push(0xb); // 6d0446: push 0xb
        pc = 0x6d055d; continue; // 6d0448: jmp 0x6d055d
      case 0x6d044d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d044d: mov cl, byte ptr [esp + 0x3c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d0451: xor edx, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d0453: test cl, cl
        R.eax = (((R.m.u8(((R.esp + R.esi + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d0455: movsx eax, byte ptr [esp + esi + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d045a: sete dl
        R.ebx = (R.m.u32(((R.esp + R.edx * 4 + 0x20) | 0) >>> 0)) | 0; // 6d045d: mov ebx, dword ptr [esp + edx*4 + 0x20]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6d0461: test ebx, ebx
        if (!R.zf) { pc = 0x6d04d9; continue; } // 6d0463: jne 0x6d04d9
        pc = 0x6d0465; continue;
      case 0x6d0465:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d0465: dec eax
        R.sub((R.eax >>> 0), 0x4, 32); // 6d0466: cmp eax, 4
        if (!R.cBE) { pc = 0x6d0472; continue; } // 6d0469: ja 0x6d0472
        pc = 0x6d046b; continue;
      case 0x6d046b:
        pc = [0x6d05ec, 0x6d0658, 0x6d0610, 0x6d0634, 0x6d067c][R.eax >>> 0]; continue; // 6d046b: jmp dword ptr [eax*4 + 0x6d08f4]
      case 0x6d0472:
        R.push(0xb); // 6d0472: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d0474: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d0479: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 6d047c: cmp eax, 0xa
        if (!R.cBE) { pc = 0x6d0564; continue; } // 6d047f: ja 0x6d0564
        pc = 0x6d0485; continue;
      case 0x6d0485:
        pc = [0x6d048c, 0x6d049b, 0x6d049b, 0x6d049b, 0x6d04aa, 0x6d04aa, 0x6d04b9, 0x6d04b9, 0x6d04ca, 0x6d048c, 0x6d048c][R.eax >>> 0]; continue; // 6d0485: jmp dword ptr [eax*4 + 0x6d0908]
      case 0x6d048c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d048c: mov al, byte ptr [esp + esi + 0x14]
        R.push(0x0); // 6d0490: push 0
        R.push((R.ebp >>> 0)); // 6d0492: push ebp
        R.push((R.eax >>> 0)); // 6d0493: push eax
        R.push(0x1); // 6d0494: push 1
        pc = 0x6d055d; continue; // 6d0496: jmp 0x6d055d
      case 0x6d049b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d049b: mov cl, byte ptr [esp + esi + 0x14]
        R.push(0x0); // 6d049f: push 0
        R.push((R.ebp >>> 0)); // 6d04a1: push ebp
        R.push((R.ecx >>> 0)); // 6d04a2: push ecx
        R.push(0x3); // 6d04a3: push 3
        pc = 0x6d055d; continue; // 6d04a5: jmp 0x6d055d
      case 0x6d04aa:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d04aa: mov dl, byte ptr [esp + esi + 0x14]
        R.push(0x0); // 6d04ae: push 0
        R.push((R.ebp >>> 0)); // 6d04b0: push ebp
        R.push((R.edx >>> 0)); // 6d04b1: push edx
        R.push(0x4); // 6d04b2: push 4
        pc = 0x6d055d; continue; // 6d04b4: jmp 0x6d055d
      case 0x6d04b9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d04b9: mov al, byte ptr [esp + esi + 0x14]
        R.push(0x0); // 6d04bd: push 0
        R.push((R.ebp >>> 0)); // 6d04bf: push ebp
        R.push((R.eax >>> 0)); // 6d04c0: push eax
        R.push(0x2); // 6d04c1: push 2
        R.ecx = ((R.edi >>> 0)) | 0; // 6d04c3: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d04c5: call 0x6d0980
        pc = 0x6d04ca; continue;
      case 0x6d04ca:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d04ca: mov cl, byte ptr [esp + esi + 0x14]
        R.push(0x0); // 6d04ce: push 0
        R.push((R.ebp >>> 0)); // 6d04d0: push ebp
        R.push((R.ecx >>> 0)); // 6d04d1: push ecx
        R.push(0x5); // 6d04d2: push 5
        pc = 0x6d055d; continue; // 6d04d4: jmp 0x6d055d
      case 0x6d04d9:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d04d9: dec eax
        R.sub((R.eax >>> 0), 0x8, 32); // 6d04da: cmp eax, 8
        if (!R.cBE) { pc = 0x6d04e6; continue; } // 6d04dd: ja 0x6d04e6
        pc = 0x6d04df; continue;
      case 0x6d04df:
        pc = [0x6d06a0, 0x6d0730, 0x6d06d0, 0x6d0700, 0x6d0760, 0x6d0790, 0x6d07c0, 0x6d07f0, 0x6d0820][R.eax >>> 0]; continue; // 6d04df: jmp dword ptr [eax*4 + 0x6d0934]
      case 0x6d04e6:
        R.push(0x9); // 6d04e6: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d04e8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d04ed: add esp, 4
        R.sub((R.eax >>> 0), 0x8, 32); // 6d04f0: cmp eax, 8
        if (!R.cBE) { pc = 0x6d0564; continue; } // 6d04f3: ja 0x6d0564
        pc = 0x6d04f5; continue;
      case 0x6d04f5:
        pc = [0x6d04fc, 0x6d0507, 0x6d0512, 0x6d051d, 0x6d0528, 0x6d0533, 0x6d053e, 0x6d0549, 0x6d0554][R.eax >>> 0]; continue; // 6d04f5: jmp dword ptr [eax*4 + 0x6d0958]
      case 0x6d04fc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d04fc: mov dl, byte ptr [esp + esi + 0x14]
        R.push((R.ebx >>> 0)); // 6d0500: push ebx
        R.push((R.ebp >>> 0)); // 6d0501: push ebp
        R.push((R.edx >>> 0)); // 6d0502: push edx
        R.push(0x1); // 6d0503: push 1
        pc = 0x6d055d; continue; // 6d0505: jmp 0x6d055d
      case 0x6d0507:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0507: mov al, byte ptr [esp + esi + 0x14]
        R.push((R.ebx >>> 0)); // 6d050b: push ebx
        R.push((R.ebp >>> 0)); // 6d050c: push ebp
        R.push((R.eax >>> 0)); // 6d050d: push eax
        R.push(0x2); // 6d050e: push 2
        pc = 0x6d055d; continue; // 6d0510: jmp 0x6d055d
      case 0x6d0512:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0512: mov cl, byte ptr [esp + esi + 0x14]
        R.push((R.ebx >>> 0)); // 6d0516: push ebx
        R.push((R.ebp >>> 0)); // 6d0517: push ebp
        R.push((R.ecx >>> 0)); // 6d0518: push ecx
        R.push(0x3); // 6d0519: push 3
        pc = 0x6d055d; continue; // 6d051b: jmp 0x6d055d
      case 0x6d051d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d051d: mov dl, byte ptr [esp + esi + 0x14]
        R.push((R.ebx >>> 0)); // 6d0521: push ebx
        R.push((R.ebp >>> 0)); // 6d0522: push ebp
        R.push((R.edx >>> 0)); // 6d0523: push edx
        R.push(0x4); // 6d0524: push 4
        pc = 0x6d055d; continue; // 6d0526: jmp 0x6d055d
      case 0x6d0528:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0528: mov al, byte ptr [esp + esi + 0x14]
        R.push((R.ebx >>> 0)); // 6d052c: push ebx
        R.push((R.ebp >>> 0)); // 6d052d: push ebp
        R.push((R.eax >>> 0)); // 6d052e: push eax
        R.push(0x5); // 6d052f: push 5
        pc = 0x6d055d; continue; // 6d0531: jmp 0x6d055d
      case 0x6d0533:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0533: mov cl, byte ptr [esp + esi + 0x14]
        R.push((R.ebx >>> 0)); // 6d0537: push ebx
        R.push((R.ebp >>> 0)); // 6d0538: push ebp
        R.push((R.ecx >>> 0)); // 6d0539: push ecx
        R.push(0x6); // 6d053a: push 6
        pc = 0x6d055d; continue; // 6d053c: jmp 0x6d055d
      case 0x6d053e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d053e: mov dl, byte ptr [esp + esi + 0x14]
        R.push((R.ebx >>> 0)); // 6d0542: push ebx
        R.push((R.ebp >>> 0)); // 6d0543: push ebp
        R.push((R.edx >>> 0)); // 6d0544: push edx
        R.push(0x7); // 6d0545: push 7
        pc = 0x6d055d; continue; // 6d0547: jmp 0x6d055d
      case 0x6d0549:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0549: mov al, byte ptr [esp + esi + 0x14]
        R.push((R.ebx >>> 0)); // 6d054d: push ebx
        R.push((R.ebp >>> 0)); // 6d054e: push ebp
        R.push((R.eax >>> 0)); // 6d054f: push eax
        R.push(0x8); // 6d0550: push 8
        pc = 0x6d055d; continue; // 6d0552: jmp 0x6d055d
      case 0x6d0554:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0554: mov cl, byte ptr [esp + esi + 0x14]
        R.push((R.ebx >>> 0)); // 6d0558: push ebx
        R.push((R.ebp >>> 0)); // 6d0559: push ebp
        R.push((R.ecx >>> 0)); // 6d055a: push ecx
        pc = 0x6d055b; continue;
      case 0x6d055b:
        R.push(0x9); // 6d055b: push 9
        pc = 0x6d055d; continue;
      case 0x6d055d:
        R.ecx = ((R.edi >>> 0)) | 0; // 6d055d: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d055f: call 0x6d0980
        pc = 0x6d0564; continue;
      case 0x6d0564:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0564: mov al, byte ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d0568: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6d056a: cmp al, 2
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d056c: mov byte ptr [esp + 0x3c], al
        if (R.cL) { pc = 0x6d021e; continue; } // 6d0570: jl 0x6d021e
        pc = 0x6d0576; continue;
      case 0x6d0576:
        R.edi = (R.pop()) | 0; // 6d0576: pop edi
        R.esi = (R.pop()) | 0; // 6d0577: pop esi
        R.ebp = (R.pop()) | 0; // 6d0578: pop ebp
        R.ebx = (R.pop()) | 0; // 6d0579: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d057a: add esp, 0x18
        return R.ret(5); // 6d057d: ret 0x14
      case 0x6d0580:
        R.eax = (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d0580: movsx eax, byte ptr [esp + 0x3c]
        R.push(0x0); // 6d0585: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6d0587: mov ecx, edi
        R.edx = (R.m.u32(((R.esp + R.eax * 4 + 0x24) | 0) >>> 0)) | 0; // 6d0589: mov edx, dword ptr [esp + eax*4 + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d058d: mov al, byte ptr [esp + eax + 0x18]
        R.push((R.edx >>> 0)); // 6d0591: push edx
        R.push((R.eax >>> 0)); // 6d0592: push eax
        R.push(0xa); // 6d0593: push 0xa
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d0595: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d059a: pop edi
        R.esi = (R.pop()) | 0; // 6d059b: pop esi
        R.ebp = (R.pop()) | 0; // 6d059c: pop ebp
        R.ebx = (R.pop()) | 0; // 6d059d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d059e: add esp, 0x18
        return R.ret(5); // 6d05a1: ret 0x14
      case 0x6d05a4:
        R.eax = (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d05a4: movsx eax, byte ptr [esp + 0x3c]
        R.push(0x0); // 6d05a9: push 0
        R.ecx = (R.m.u32(((R.esp + R.eax * 4 + 0x24) | 0) >>> 0)) | 0; // 6d05ab: mov ecx, dword ptr [esp + eax*4 + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d05af: mov dl, byte ptr [esp + eax + 0x18]
        R.push((R.ecx >>> 0)); // 6d05b3: push ecx
        R.push((R.edx >>> 0)); // 6d05b4: push edx
        R.push(0x9); // 6d05b5: push 9
        R.ecx = ((R.edi >>> 0)) | 0; // 6d05b7: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d05b9: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d05be: pop edi
        R.esi = (R.pop()) | 0; // 6d05bf: pop esi
        R.ebp = (R.pop()) | 0; // 6d05c0: pop ebp
        R.ebx = (R.pop()) | 0; // 6d05c1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d05c2: add esp, 0x18
        return R.ret(5); // 6d05c5: ret 0x14
      case 0x6d05c8:
        R.eax = (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d05c8: movsx eax, byte ptr [esp + 0x3c]
        R.push(0x0); // 6d05cd: push 0
        R.ecx = (R.m.u32(((R.esp + R.eax * 4 + 0x24) | 0) >>> 0)) | 0; // 6d05cf: mov ecx, dword ptr [esp + eax*4 + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d05d3: mov dl, byte ptr [esp + eax + 0x18]
        R.push((R.ecx >>> 0)); // 6d05d7: push ecx
        R.push((R.edx >>> 0)); // 6d05d8: push edx
        R.push(0x6); // 6d05d9: push 6
        R.ecx = ((R.edi >>> 0)) | 0; // 6d05db: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d05dd: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d05e2: pop edi
        R.esi = (R.pop()) | 0; // 6d05e3: pop esi
        R.ebp = (R.pop()) | 0; // 6d05e4: pop ebp
        R.ebx = (R.pop()) | 0; // 6d05e5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d05e6: add esp, 0x18
        return R.ret(5); // 6d05e9: ret 0x14
      case 0x6d05ec:
        R.eax = (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d05ec: movsx eax, byte ptr [esp + 0x3c]
        R.push(0x0); // 6d05f1: push 0
        R.ecx = (R.m.u32(((R.esp + R.eax * 4 + 0x24) | 0) >>> 0)) | 0; // 6d05f3: mov ecx, dword ptr [esp + eax*4 + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d05f7: mov dl, byte ptr [esp + eax + 0x18]
        R.push((R.ecx >>> 0)); // 6d05fb: push ecx
        R.push((R.edx >>> 0)); // 6d05fc: push edx
        R.push(0x1); // 6d05fd: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6d05ff: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d0601: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d0606: pop edi
        R.esi = (R.pop()) | 0; // 6d0607: pop esi
        R.ebp = (R.pop()) | 0; // 6d0608: pop ebp
        R.ebx = (R.pop()) | 0; // 6d0609: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d060a: add esp, 0x18
        return R.ret(5); // 6d060d: ret 0x14
      case 0x6d0610:
        R.eax = (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d0610: movsx eax, byte ptr [esp + 0x3c]
        R.push(0x0); // 6d0615: push 0
        R.ecx = (R.m.u32(((R.esp + R.eax * 4 + 0x24) | 0) >>> 0)) | 0; // 6d0617: mov ecx, dword ptr [esp + eax*4 + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d061b: mov dl, byte ptr [esp + eax + 0x18]
        R.push((R.ecx >>> 0)); // 6d061f: push ecx
        R.push((R.edx >>> 0)); // 6d0620: push edx
        R.push(0x3); // 6d0621: push 3
        R.ecx = ((R.edi >>> 0)) | 0; // 6d0623: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d0625: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d062a: pop edi
        R.esi = (R.pop()) | 0; // 6d062b: pop esi
        R.ebp = (R.pop()) | 0; // 6d062c: pop ebp
        R.ebx = (R.pop()) | 0; // 6d062d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d062e: add esp, 0x18
        return R.ret(5); // 6d0631: ret 0x14
      case 0x6d0634:
        R.eax = (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d0634: movsx eax, byte ptr [esp + 0x3c]
        R.push(0x0); // 6d0639: push 0
        R.ecx = (R.m.u32(((R.esp + R.eax * 4 + 0x24) | 0) >>> 0)) | 0; // 6d063b: mov ecx, dword ptr [esp + eax*4 + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d063f: mov dl, byte ptr [esp + eax + 0x18]
        R.push((R.ecx >>> 0)); // 6d0643: push ecx
        R.push((R.edx >>> 0)); // 6d0644: push edx
        R.push(0x4); // 6d0645: push 4
        R.ecx = ((R.edi >>> 0)) | 0; // 6d0647: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d0649: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d064e: pop edi
        R.esi = (R.pop()) | 0; // 6d064f: pop esi
        R.ebp = (R.pop()) | 0; // 6d0650: pop ebp
        R.ebx = (R.pop()) | 0; // 6d0651: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d0652: add esp, 0x18
        return R.ret(5); // 6d0655: ret 0x14
      case 0x6d0658:
        R.eax = (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d0658: movsx eax, byte ptr [esp + 0x3c]
        R.push(0x0); // 6d065d: push 0
        R.ecx = (R.m.u32(((R.esp + R.eax * 4 + 0x24) | 0) >>> 0)) | 0; // 6d065f: mov ecx, dword ptr [esp + eax*4 + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0663: mov dl, byte ptr [esp + eax + 0x18]
        R.push((R.ecx >>> 0)); // 6d0667: push ecx
        R.push((R.edx >>> 0)); // 6d0668: push edx
        R.push(0x2); // 6d0669: push 2
        R.ecx = ((R.edi >>> 0)) | 0; // 6d066b: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d066d: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d0672: pop edi
        R.esi = (R.pop()) | 0; // 6d0673: pop esi
        R.ebp = (R.pop()) | 0; // 6d0674: pop ebp
        R.ebx = (R.pop()) | 0; // 6d0675: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d0676: add esp, 0x18
        return R.ret(5); // 6d0679: ret 0x14
      case 0x6d067c:
        R.eax = (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d067c: movsx eax, byte ptr [esp + 0x3c]
        R.push(0x0); // 6d0681: push 0
        R.ecx = (R.m.u32(((R.esp + R.eax * 4 + 0x24) | 0) >>> 0)) | 0; // 6d0683: mov ecx, dword ptr [esp + eax*4 + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0687: mov dl, byte ptr [esp + eax + 0x18]
        R.push((R.ecx >>> 0)); // 6d068b: push ecx
        R.push((R.edx >>> 0)); // 6d068c: push edx
        R.push(0x5); // 6d068d: push 5
        R.ecx = ((R.edi >>> 0)) | 0; // 6d068f: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d0691: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d0696: pop edi
        R.esi = (R.pop()) | 0; // 6d0697: pop esi
        R.ebp = (R.pop()) | 0; // 6d0698: pop ebp
        R.ebx = (R.pop()) | 0; // 6d0699: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d069a: add esp, 0x18
        return R.ret(5); // 6d069d: ret 0x14
      case 0x6d06a0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d06a0: mov cl, byte ptr [esp + 0x3c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d06a4: xor edx, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d06a6: test cl, cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d06a8: movsx eax, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d06ab: sete dl
        R.ecx = (R.m.u32(((R.esp + R.edx * 4 + 0x20) | 0) >>> 0)) | 0; // 6d06ae: mov ecx, dword ptr [esp + edx*4 + 0x20]
        R.edx = (R.m.u32(((R.esp + R.eax * 4 + 0x20) | 0) >>> 0)) | 0; // 6d06b2: mov edx, dword ptr [esp + eax*4 + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d06b6: mov al, byte ptr [esp + eax + 0x14]
        R.push((R.ecx >>> 0)); // 6d06ba: push ecx
        R.push((R.edx >>> 0)); // 6d06bb: push edx
        R.push((R.eax >>> 0)); // 6d06bc: push eax
        R.push(0x1); // 6d06bd: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6d06bf: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d06c1: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d06c6: pop edi
        R.esi = (R.pop()) | 0; // 6d06c7: pop esi
        R.ebp = (R.pop()) | 0; // 6d06c8: pop ebp
        R.ebx = (R.pop()) | 0; // 6d06c9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d06ca: add esp, 0x18
        return R.ret(5); // 6d06cd: ret 0x14
      case 0x6d06d0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d06d0: mov cl, byte ptr [esp + 0x3c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d06d4: xor edx, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d06d6: test cl, cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d06d8: movsx eax, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d06db: sete dl
        R.ecx = (R.m.u32(((R.esp + R.edx * 4 + 0x20) | 0) >>> 0)) | 0; // 6d06de: mov ecx, dword ptr [esp + edx*4 + 0x20]
        R.edx = (R.m.u32(((R.esp + R.eax * 4 + 0x20) | 0) >>> 0)) | 0; // 6d06e2: mov edx, dword ptr [esp + eax*4 + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d06e6: mov al, byte ptr [esp + eax + 0x14]
        R.push((R.ecx >>> 0)); // 6d06ea: push ecx
        R.push((R.edx >>> 0)); // 6d06eb: push edx
        R.push((R.eax >>> 0)); // 6d06ec: push eax
        R.push(0x3); // 6d06ed: push 3
        R.ecx = ((R.edi >>> 0)) | 0; // 6d06ef: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d06f1: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d06f6: pop edi
        R.esi = (R.pop()) | 0; // 6d06f7: pop esi
        R.ebp = (R.pop()) | 0; // 6d06f8: pop ebp
        R.ebx = (R.pop()) | 0; // 6d06f9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d06fa: add esp, 0x18
        return R.ret(5); // 6d06fd: ret 0x14
      case 0x6d0700:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0700: mov cl, byte ptr [esp + 0x3c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d0704: xor edx, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d0706: test cl, cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d0708: movsx eax, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d070b: sete dl
        R.ecx = (R.m.u32(((R.esp + R.edx * 4 + 0x20) | 0) >>> 0)) | 0; // 6d070e: mov ecx, dword ptr [esp + edx*4 + 0x20]
        R.edx = (R.m.u32(((R.esp + R.eax * 4 + 0x20) | 0) >>> 0)) | 0; // 6d0712: mov edx, dword ptr [esp + eax*4 + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0716: mov al, byte ptr [esp + eax + 0x14]
        R.push((R.ecx >>> 0)); // 6d071a: push ecx
        R.push((R.edx >>> 0)); // 6d071b: push edx
        R.push((R.eax >>> 0)); // 6d071c: push eax
        R.push(0x4); // 6d071d: push 4
        R.ecx = ((R.edi >>> 0)) | 0; // 6d071f: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d0721: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d0726: pop edi
        R.esi = (R.pop()) | 0; // 6d0727: pop esi
        R.ebp = (R.pop()) | 0; // 6d0728: pop ebp
        R.ebx = (R.pop()) | 0; // 6d0729: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d072a: add esp, 0x18
        return R.ret(5); // 6d072d: ret 0x14
      case 0x6d0730:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0730: mov cl, byte ptr [esp + 0x3c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d0734: xor edx, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d0736: test cl, cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d0738: movsx eax, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d073b: sete dl
        R.ecx = (R.m.u32(((R.esp + R.edx * 4 + 0x20) | 0) >>> 0)) | 0; // 6d073e: mov ecx, dword ptr [esp + edx*4 + 0x20]
        R.edx = (R.m.u32(((R.esp + R.eax * 4 + 0x20) | 0) >>> 0)) | 0; // 6d0742: mov edx, dword ptr [esp + eax*4 + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0746: mov al, byte ptr [esp + eax + 0x14]
        R.push((R.ecx >>> 0)); // 6d074a: push ecx
        R.push((R.edx >>> 0)); // 6d074b: push edx
        R.push((R.eax >>> 0)); // 6d074c: push eax
        R.push(0x2); // 6d074d: push 2
        R.ecx = ((R.edi >>> 0)) | 0; // 6d074f: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d0751: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d0756: pop edi
        R.esi = (R.pop()) | 0; // 6d0757: pop esi
        R.ebp = (R.pop()) | 0; // 6d0758: pop ebp
        R.ebx = (R.pop()) | 0; // 6d0759: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d075a: add esp, 0x18
        return R.ret(5); // 6d075d: ret 0x14
      case 0x6d0760:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0760: mov cl, byte ptr [esp + 0x3c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d0764: xor edx, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d0766: test cl, cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d0768: movsx eax, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d076b: sete dl
        R.ecx = (R.m.u32(((R.esp + R.edx * 4 + 0x20) | 0) >>> 0)) | 0; // 6d076e: mov ecx, dword ptr [esp + edx*4 + 0x20]
        R.edx = (R.m.u32(((R.esp + R.eax * 4 + 0x20) | 0) >>> 0)) | 0; // 6d0772: mov edx, dword ptr [esp + eax*4 + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0776: mov al, byte ptr [esp + eax + 0x14]
        R.push((R.ecx >>> 0)); // 6d077a: push ecx
        R.push((R.edx >>> 0)); // 6d077b: push edx
        R.push((R.eax >>> 0)); // 6d077c: push eax
        R.push(0x5); // 6d077d: push 5
        R.ecx = ((R.edi >>> 0)) | 0; // 6d077f: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d0781: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d0786: pop edi
        R.esi = (R.pop()) | 0; // 6d0787: pop esi
        R.ebp = (R.pop()) | 0; // 6d0788: pop ebp
        R.ebx = (R.pop()) | 0; // 6d0789: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d078a: add esp, 0x18
        return R.ret(5); // 6d078d: ret 0x14
      case 0x6d0790:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0790: mov cl, byte ptr [esp + 0x3c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d0794: xor edx, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d0796: test cl, cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d0798: movsx eax, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d079b: sete dl
        R.ecx = (R.m.u32(((R.esp + R.edx * 4 + 0x20) | 0) >>> 0)) | 0; // 6d079e: mov ecx, dword ptr [esp + edx*4 + 0x20]
        R.edx = (R.m.u32(((R.esp + R.eax * 4 + 0x20) | 0) >>> 0)) | 0; // 6d07a2: mov edx, dword ptr [esp + eax*4 + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d07a6: mov al, byte ptr [esp + eax + 0x14]
        R.push((R.ecx >>> 0)); // 6d07aa: push ecx
        R.push((R.edx >>> 0)); // 6d07ab: push edx
        R.push((R.eax >>> 0)); // 6d07ac: push eax
        R.push(0x6); // 6d07ad: push 6
        R.ecx = ((R.edi >>> 0)) | 0; // 6d07af: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d07b1: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d07b6: pop edi
        R.esi = (R.pop()) | 0; // 6d07b7: pop esi
        R.ebp = (R.pop()) | 0; // 6d07b8: pop ebp
        R.ebx = (R.pop()) | 0; // 6d07b9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d07ba: add esp, 0x18
        return R.ret(5); // 6d07bd: ret 0x14
      case 0x6d07c0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d07c0: mov cl, byte ptr [esp + 0x3c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d07c4: xor edx, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d07c6: test cl, cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d07c8: movsx eax, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d07cb: sete dl
        R.ecx = (R.m.u32(((R.esp + R.edx * 4 + 0x20) | 0) >>> 0)) | 0; // 6d07ce: mov ecx, dword ptr [esp + edx*4 + 0x20]
        R.edx = (R.m.u32(((R.esp + R.eax * 4 + 0x20) | 0) >>> 0)) | 0; // 6d07d2: mov edx, dword ptr [esp + eax*4 + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d07d6: mov al, byte ptr [esp + eax + 0x14]
        R.push((R.ecx >>> 0)); // 6d07da: push ecx
        R.push((R.edx >>> 0)); // 6d07db: push edx
        R.push((R.eax >>> 0)); // 6d07dc: push eax
        R.push(0x7); // 6d07dd: push 7
        R.ecx = ((R.edi >>> 0)) | 0; // 6d07df: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d07e1: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d07e6: pop edi
        R.esi = (R.pop()) | 0; // 6d07e7: pop esi
        R.ebp = (R.pop()) | 0; // 6d07e8: pop ebp
        R.ebx = (R.pop()) | 0; // 6d07e9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d07ea: add esp, 0x18
        return R.ret(5); // 6d07ed: ret 0x14
      case 0x6d07f0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d07f0: mov cl, byte ptr [esp + 0x3c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d07f4: xor edx, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d07f6: test cl, cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d07f8: movsx eax, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d07fb: sete dl
        R.ecx = (R.m.u32(((R.esp + R.edx * 4 + 0x20) | 0) >>> 0)) | 0; // 6d07fe: mov ecx, dword ptr [esp + edx*4 + 0x20]
        R.edx = (R.m.u32(((R.esp + R.eax * 4 + 0x20) | 0) >>> 0)) | 0; // 6d0802: mov edx, dword ptr [esp + eax*4 + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0806: mov al, byte ptr [esp + eax + 0x14]
        R.push((R.ecx >>> 0)); // 6d080a: push ecx
        R.push((R.edx >>> 0)); // 6d080b: push edx
        R.push((R.eax >>> 0)); // 6d080c: push eax
        R.push(0x8); // 6d080d: push 8
        R.ecx = ((R.edi >>> 0)) | 0; // 6d080f: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d0811: call 0x6d0980
        R.edi = (R.pop()) | 0; // 6d0816: pop edi
        R.esi = (R.pop()) | 0; // 6d0817: pop esi
        R.ebp = (R.pop()) | 0; // 6d0818: pop ebp
        R.ebx = (R.pop()) | 0; // 6d0819: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d081a: add esp, 0x18
        return R.ret(5); // 6d081d: ret 0x14
      case 0x6d0820:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0820: mov cl, byte ptr [esp + 0x3c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d0824: xor edx, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d0826: test cl, cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d0828: movsx eax, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d082b: sete dl
        R.ecx = (R.m.u32(((R.esp + R.edx * 4 + 0x20) | 0) >>> 0)) | 0; // 6d082e: mov ecx, dword ptr [esp + edx*4 + 0x20]
        R.edx = (R.m.u32(((R.esp + R.eax * 4 + 0x20) | 0) >>> 0)) | 0; // 6d0832: mov edx, dword ptr [esp + eax*4 + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0836: mov al, byte ptr [esp + eax + 0x14]
        R.push((R.ecx >>> 0)); // 6d083a: push ecx
        R.push((R.edx >>> 0)); // 6d083b: push edx
        R.push((R.eax >>> 0)); // 6d083c: push eax
        R.push(0x9); // 6d083d: push 9
        R.ecx = ((R.edi >>> 0)) | 0; // 6d083f: mov ecx, edi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6d0841: call 0x6d0980
        pc = 0x6d0846; continue;
      case 0x6d0846:
        R.edi = (R.pop()) | 0; // 6d0846: pop edi
        R.esi = (R.pop()) | 0; // 6d0847: pop esi
        R.ebp = (R.pop()) | 0; // 6d0848: pop ebp
        R.ebx = (R.pop()) | 0; // 6d0849: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6d084a: add esp, 0x18
        return R.ret(5); // 6d084d: ret 0x14
      default: throw new Error(`f_6cfe10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
