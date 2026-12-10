// 0x630ee0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 419840=3tc, 4cf5a0=1tc, 547810=2, 547840=2, 547a10=3, 547af0=3, 547c10=2, 547c50=2, 77bbe0=2tc, 785790=2tc, 786090=6c, 7875e0=1c, 8674e0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_630ee0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x630ee0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x630ee0:
        R.eax = (0) | 0; // 630ee0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 630ee6: push -1
        R.push(0x95b1cb); // 630ee8: push 0x95b1cb
        R.push((R.eax >>> 0)); // 630eed: push eax
        /* fs */ // 630eee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe8, 32)) | 0; // 630ef5: sub esp, 0xe8
        R.push((R.ebx >>> 0)); // 630efb: push ebx
        R.push((R.ebp >>> 0)); // 630efc: push ebp
        R.push((R.esi >>> 0)); // 630efd: push esi
        R.esi = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 630efe: mov esi, dword ptr [esp + 0x104]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 630f05: test esi, esi
        R.push((R.edi >>> 0)); // 630f07: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 630f08: mov ebp, ecx
        if (R.zf) { pc = 0x63152a; continue; } // 630f0a: je 0x63152a
        pc = 0x630f10; continue;
      case 0x630f10:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x114) | 0) >>> 0)) & 0xff) << 0)) | 0; // 630f10: mov al, byte ptr [esp + 0x114]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 630f17: test al, al
        if (!R.zf) { pc = 0x630f3a; continue; } // 630f19: jne 0x630f3a
        pc = 0x630f1b; continue;
      case 0x630f1b:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 630f1b: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 630f1e: test eax, eax
        if (R.zf) { pc = 0x63152a; continue; } // 630f20: je 0x63152a
        pc = 0x630f26; continue;
      case 0x630f26:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 630f26: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 630f2c: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 630f2d: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 630f32: test eax, eax
        if (R.zf) { pc = 0x63152a; continue; } // 630f34: je 0x63152a
        pc = 0x630f3a; continue;
      case 0x630f3a:
        R.push(0x0); // 630f3a: push 0
        R.push(0x7d1); // 630f3c: push 0x7d1
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 630f41: lea ecx, [esp + 0x20]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 630f45: call 0x77bbe0
        R.eax = (((R.m.u8(((R.esp + 0x10c) | 0) >>> 0)) << 24 >> 24)) | 0; // 630f4a: movsx eax, byte ptr [esp + 0x10c]
        R.push((R.eax >>> 0)); // 630f52: push eax
        R.push(0x0); // 630f53: push 0
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 630f55: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x108) | 0) >>> 0, 0x0); // 630f59: mov dword ptr [esp + 0x108], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 630f64: call 0x785790
        R.edi = (((R.m.u8(((R.esp + 0x110) | 0) >>> 0)) << 24 >> 24)) | 0; // 630f69: movsx edi, byte ptr [esp + 0x110]
        R.push((R.edi >>> 0)); // 630f71: push edi
        R.push(0x1); // 630f72: push 1
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 630f74: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 630f78: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 630f7d: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 630f7f: push ecx
        R.push(0x2); // 630f80: push 2
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 630f82: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 630f86: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 630f8b: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 630f8e: lea ecx, [esp + 0x18]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 630f92: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 630f95: push eax
        R.push(0x3); // 630f96: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 630f98: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 630f9d: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 630fa0: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 630fa3: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 630fa7: push edx
        R.push(0x4); // 630fa8: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 630faa: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 630faf: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 630fb2: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 630fb5: push ecx
        R.push(0x5); // 630fb6: push 5
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 630fb8: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 630fbc: call 0x785790
        R.edx = (((R.m.u16(((R.esi + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 630fc1: movsx edx, word ptr [esi + 0x10]
        R.push((R.edx >>> 0)); // 630fc5: push edx
        R.push(0x6); // 630fc6: push 6
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 630fc8: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 630fcc: call 0x785790
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 630fd1: xor eax, eax
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 630fd3: lea ecx, [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 630fd7: mov ax, word ptr [esi + 0x12]
        R.push((R.eax >>> 0)); // 630fdb: push eax
        R.push(0x7); // 630fdc: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 630fde: call 0x785790
        R.ecx = (((R.m.u16(((R.esp + 0x118) | 0) >>> 0)) << 16 >> 16)) | 0; // 630fe3: movsx ecx, word ptr [esp + 0x118]
        R.push((R.ecx >>> 0)); // 630feb: push ecx
        R.push(0x8); // 630fec: push 8
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 630fee: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 630ff2: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 630ff7: mov edx, dword ptr [esi + 0x39]
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 630ffa: lea eax, [edi + edi*2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 630ffd: or bl, 0xff
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 631000: mov dword ptr [esp + 0x14], edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.eax * 4 + 0x9e7ad9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 631004: mov cl, byte ptr [edi + eax*4 + 0x9e7ad9]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 63100b: mov byte ptr [esp + 0x13], 0
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 631010: cmp cl, 0xc
        if (!R.zf) { pc = 0x631407; continue; } // 631013: jne 0x631407
        pc = 0x631019; continue;
      case 0x631019:
        R.push(0x7d00); // 631019: push 0x7d00
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 63101e: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x114) | 0) >>> 0)) & 0xff) << 0)) | 0; // 631023: mov cl, byte ptr [esp + 0x114]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 63102a: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xff), 0x51, 8); // 63102d: cmp cl, 0x51
        if (!R.zf) { pc = 0x6312a4; continue; } // 631030: jne 0x6312a4
        pc = 0x631036; continue;
      case 0x631036:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 631036: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 63103c: push esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 63103d: xor bl, bl
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 63103f: call 0x4cf5a0
        R.edi = ((R.eax >>> 0)) | 0; // 631044: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 631046: test edi, edi
        if (R.zf) { pc = 0x631294; continue; } // 631048: je 0x631294
        pc = 0x63104e; continue;
      case 0x63104e:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 63104e: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 631051: test eax, eax
        if (R.zf) { pc = 0x631294; continue; } // 631053: je 0x631294
        pc = 0x631059; continue;
      case 0x631059:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 631059: mov ebp, dword ptr [esp + 0x14]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 63105d: test ebp, ebp
        if (R.zf) { pc = 0x631298; continue; } // 63105f: je 0x631298
        pc = 0x631065; continue;
      case 0x631065:
        R.logic(R.m.u32(((R.edi + 0x45) | 0) >>> 0) & 0x20000, 32); // 631065: test dword ptr [edi + 0x45], 0x20000
        if (R.zf) { pc = 0x63109a; continue; } // 63106c: je 0x63109a
        pc = 0x63106e; continue;
      case 0x63106e:
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 63106e: movsx ecx, byte ptr [esi + 0x5b]
        R.push((R.ecx >>> 0)); // 631072: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 631073: call 0x90cfc0
        R.push(0x19); // 631078: push 0x19
        R.ebp = ((R.eax >>> 0)) | 0; // 63107a: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 63107c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 631081: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 631084: cmp ebp, eax
        if (R.cLE) { pc = 0x631096; continue; } // 631086: jle 0x631096
        pc = 0x631088; continue;
      case 0x631088:
        R.push(0x20000); // 631088: push 0x20000
        R.ecx = ((R.edi >>> 0)) | 0; // 63108d: mov ecx, edi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 63108f: call 0x8674e0
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 631094: mov bl, 1
        pc = 0x631096; continue;
      case 0x631096:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 631096: mov ebp, dword ptr [esp + 0x14]
        pc = 0x63109a; continue;
      case 0x63109a:
        R.logic(R.m.u8(((R.edi + 0x45) | 0) >>> 0) & 0x20, 8); // 63109a: test byte ptr [edi + 0x45], 0x20
        if (R.zf) { pc = 0x6310c9; continue; } // 63109e: je 0x6310c9
        pc = 0x6310a0; continue;
      case 0x6310a0:
        R.edx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6310a0: movsx edx, byte ptr [esi + 0x5b]
        R.push((R.edx >>> 0)); // 6310a4: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6310a5: call 0x90cfc0
        R.push(0x19); // 6310aa: push 0x19
        R.ebp = ((R.eax >>> 0)) | 0; // 6310ac: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6310ae: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6310b3: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6310b6: cmp ebp, eax
        if (R.cLE) { pc = 0x6310c5; continue; } // 6310b8: jle 0x6310c5
        pc = 0x6310ba; continue;
      case 0x6310ba:
        R.push(0x20); // 6310ba: push 0x20
        R.ecx = ((R.edi >>> 0)) | 0; // 6310bc: mov ecx, edi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 6310be: call 0x8674e0
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6310c3: mov bl, 1
        pc = 0x6310c5; continue;
      case 0x6310c5:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6310c5: mov ebp, dword ptr [esp + 0x14]
        pc = 0x6310c9; continue;
      case 0x6310c9:
        R.logic(R.m.u8(((R.edi + 0x45) | 0) >>> 0) & 0x40, 8); // 6310c9: test byte ptr [edi + 0x45], 0x40
        if (R.zf) { pc = 0x6310fe; continue; } // 6310cd: je 0x6310fe
        pc = 0x6310cf; continue;
      case 0x6310cf:
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6310cf: movsx eax, byte ptr [esi + 0x5b]
        R.push((R.eax >>> 0)); // 6310d3: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6310d4: call 0x90cfc0
        R.push(0x19); // 6310d9: push 0x19
        R.ebp = ((R.eax >>> 0)) | 0; // 6310db: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6310dd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6310e2: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6310e5: cmp ebp, eax
        if (R.cLE) { pc = 0x6310fa; continue; } // 6310e7: jle 0x6310fa
        pc = 0x6310e9; continue;
      case 0x6310e9:
        R.push(0x40); // 6310e9: push 0x40
        R.ecx = ((R.edi >>> 0)) | 0; // 6310eb: mov ecx, edi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 6310ed: call 0x8674e0
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6310f2: mov ebp, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6310f6: mov bl, 1
        pc = 0x631117; continue; // 6310f8: jmp 0x631117
      case 0x6310fa:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6310fa: mov ebp, dword ptr [esp + 0x14]
        pc = 0x6310fe; continue;
      case 0x6310fe:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6310fe: test bl, bl
        if (!R.zf) { pc = 0x631117; continue; } // 631100: jne 0x631117
        pc = 0x631102; continue;
      case 0x631102:
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 631102: movsx ecx, byte ptr [esi + 0x5b]
        R.push((R.ecx >>> 0)); // 631106: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 631107: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 63110c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63110f: test eax, eax
        if (R.zf) { pc = 0x631199; continue; } // 631111: je 0x631199
        pc = 0x631117; continue;
      case 0x631117:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 631117: mov al, byte ptr [edi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 63111a: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xf, 32)) | 0; // 63111d: add ecx, 0xf
        R.sub((R.ecx >>> 0), 0x64, 32); // 631120: cmp ecx, 0x64
        if (R.cLE) { pc = 0x63112b; continue; } // 631123: jle 0x63112b
        pc = 0x631125; continue;
      case 0x631125:
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, 0x64); // 631125: mov byte ptr [edi + 0x44], 0x64
        pc = 0x63113b; continue; // 631129: jmp 0x63113b
      case 0x63112b:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 63112b: cmp ecx, -0x64
        if (!R.cL) { pc = 0x631136; continue; } // 63112e: jge 0x631136
        pc = 0x631130; continue;
      case 0x631130:
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, 0x9c); // 631130: mov byte ptr [edi + 0x44], 0x9c
        pc = 0x63113b; continue; // 631134: jmp 0x63113b
      case 0x631136:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 631136: add al, 0xf
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 631138: mov byte ptr [edi + 0x44], al
        pc = 0x63113b; continue;
      case 0x63113b:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 63113b: test bl, bl
        if (R.zf) { pc = 0x631199; continue; } // 63113d: je 0x631199
        pc = 0x63113f; continue;
      case 0x63113f:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 63113f: mov eax, dword ptr [ebp + 0xcf]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 631145: mov bl, 2
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 631147: test eax, eax
        if (R.zf) { pc = 0x631169; continue; } // 631149: je 0x631169
        pc = 0x63114b; continue;
      case 0x63114b:
        R.push((R.eax >>> 0)); // 63114b: push eax
        R.push((R.esi >>> 0)); // 63114c: push esi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 63114d: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 631152: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 631155: test eax, eax
        if (R.zf) { pc = 0x631169; continue; } // 631157: je 0x631169
        pc = 0x631159; continue;
      case 0x631159:
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 631159: mov edx, dword ptr [ebp + 0xcf]
        R.push((R.edx >>> 0)); // 63115f: push edx
        R.push((R.esi >>> 0)); // 631160: push esi
        R.call(0x547c50, { n: 2, thisEcx: false, calleeClean: false }); // 631161: call 0x547c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 631166: add esp, 8
        pc = 0x631169; continue;
      case 0x631169:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 631169: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63116f: test eax, eax
        if (R.zf) { pc = 0x6311d8; continue; } // 631171: je 0x6311d8
        pc = 0x631173; continue;
      case 0x631173:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 631173: movsx eax, byte ptr [esi + 0x59]
        R.push((R.eax >>> 0)); // 631177: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 631178: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 63117d: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 631180: cmp eax, 5
        if (R.cLE) { pc = 0x6311d8; continue; } // 631183: jle 0x6311d8
        pc = 0x631185; continue;
      case 0x631185:
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 631185: mov ecx, dword ptr [ebp + 0xcf]
        R.push(0x1); // 63118b: push 1
        R.push((R.ecx >>> 0)); // 63118d: push ecx
        R.push((R.esi >>> 0)); // 63118e: push esi
        R.call(0x547a10, { n: 3, thisEcx: false, calleeClean: false }); // 63118f: call 0x547a10
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 631194: add esp, 0xc
        pc = 0x6311d8; continue; // 631197: jmp 0x6311d8
      case 0x631199:
        R.eax = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 631199: mov eax, dword ptr [0xad9c6c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63119e: test eax, eax
        if (R.zf) { pc = 0x6311d6; continue; } // 6311a0: je 0x6311d6
        pc = 0x6311a2; continue;
      case 0x6311a2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6311a2: mov al, byte ptr [esi + 0x59]
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6311a5: cmp al, 0xc
        if (!R.cL) { pc = 0x6311d6; continue; } // 6311a7: jge 0x6311d6
        pc = 0x6311a9; continue;
      case 0x6311a9:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6311a9: movsx edx, al
        R.push((R.edx >>> 0)); // 6311ac: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6311ad: call 0x90cfc0
        R.push(0x5); // 6311b2: push 5
        R.edi = ((R.eax >>> 0)) | 0; // 6311b4: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6311b6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6311bb: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6311be: cmp edi, eax
        if (!R.cL) { pc = 0x6311d6; continue; } // 6311c0: jge 0x6311d6
        pc = 0x6311c2; continue;
      case 0x6311c2:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 6311c2: mov ecx, dword ptr [0xad9c6c]
        R.push(0x4); // 6311c8: push 4
        R.push((R.ebp >>> 0)); // 6311ca: push ebp
        R.push((R.esi >>> 0)); // 6311cb: push esi
        R.call(0x419840, { n: 3, thisEcx: true, calleeClean: true }); // 6311cc: call 0x419840
        pc = 0x63152a; continue; // 6311d1: jmp 0x63152a
      case 0x6311d6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6311d6: xor bl, bl
        pc = 0x6311d8; continue;
      case 0x6311d8:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6311d8: movsx ax, byte ptr [esi + 0x5b]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6311dd: movsx cx, byte ptr [esi + 0x59]
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6311e2: mov edx, dword ptr [esi + 0x61]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6311e5: add eax, ecx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6311e7: mov byte ptr [esp + 0x13], 1
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), 0x1c52, 16); // 6311ec: cmp word ptr [edx + 0xb], 0x1c52
        if (R.cLE) { pc = 0x6311f7; continue; } // 6311f2: jle 0x6311f7
        pc = 0x6311f4; continue;
      case 0x6311f4:
        R.eax = (R.sub((R.eax >>> 0), 0x5, 32)) | 0; // 6311f4: sub eax, 5
        pc = 0x6311f7; continue;
      case 0x6311f7:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6311f7: movsx eax, ax
        R.push((R.eax >>> 0)); // 6311fa: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6311fb: call 0x90cfc0
        R.push(0x14); // 631200: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 631202: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 631204: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 631209: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 63120c: cmp edi, eax
        if (!R.cL) { pc = 0x63140b; continue; } // 63120e: jge 0x63140b
        pc = 0x631214; continue;
      case 0x631214:
        R.push(0x4); // 631214: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 631216: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 63121b: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 63121e: sub eax, 0
        if (R.zf) { pc = 0x631258; continue; } // 631221: je 0x631258
        pc = 0x631223; continue;
      case 0x631223:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 631223: dec eax
        if (R.zf) { pc = 0x63124a; continue; } // 631224: je 0x63124a
        pc = 0x631226; continue;
      case 0x631226:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 631226: mov al, byte ptr [esi + 0x5d]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 631229: cmp al, 1
        if (R.cLE) { pc = 0x631232; continue; } // 63122b: jle 0x631232
        pc = 0x63122d; continue;
      case 0x63122d:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 63122d: dec al
        R.m.w8(((R.esi + 0x5d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 63122f: mov byte ptr [esi + 0x5d], al
        pc = 0x631232; continue;
      case 0x631232:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 631232: mov ecx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 631235: mov al, byte ptr [ecx + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 631238: cmp al, 1
        if (R.cLE) { pc = 0x63140b; continue; } // 63123a: jle 0x63140b
        pc = 0x631240; continue;
      case 0x631240:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 631240: dec al
        R.m.w8(((R.ecx + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 631242: mov byte ptr [ecx + 0x44], al
        pc = 0x63140b; continue; // 631245: jmp 0x63140b
      case 0x63124a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 63124a: mov al, byte ptr [esi + 0x57]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 63124d: cmp al, 0x14
        if (!R.cL) { pc = 0x63127f; continue; } // 63124f: jge 0x63127f
        pc = 0x631251; continue;
      case 0x631251:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 631251: inc al
        R.m.w8(((R.esi + 0x57) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 631253: mov byte ptr [esi + 0x57], al
        pc = 0x63127f; continue; // 631256: jmp 0x63127f
      case 0x631258:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 631258: mov al, byte ptr [esi + 0x57]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 63125b: cmp al, 0x14
        if (!R.cL) { pc = 0x631264; continue; } // 63125d: jge 0x631264
        pc = 0x63125f; continue;
      case 0x63125f:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 63125f: inc al
        R.m.w8(((R.esi + 0x57) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 631261: mov byte ptr [esi + 0x57], al
        pc = 0x631264; continue;
      case 0x631264:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 631264: mov al, byte ptr [esi + 0x5d]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 631267: cmp al, 1
        if (R.cLE) { pc = 0x631270; continue; } // 631269: jle 0x631270
        pc = 0x63126b; continue;
      case 0x63126b:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 63126b: dec al
        R.m.w8(((R.esi + 0x5d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 63126d: mov byte ptr [esi + 0x5d], al
        pc = 0x631270; continue;
      case 0x631270:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 631270: mov ecx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 631273: mov al, byte ptr [ecx + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 631276: cmp al, 1
        if (R.cLE) { pc = 0x63127f; continue; } // 631278: jle 0x63127f
        pc = 0x63127a; continue;
      case 0x63127a:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 63127a: dec al
        R.m.w8(((R.ecx + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 63127c: mov byte ptr [ecx + 0x44], al
        pc = 0x63127f; continue;
      case 0x63127f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 63127f: mov al, byte ptr [esi + 0x59]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 631282: cmp al, 1
        if (R.cLE) { pc = 0x63140b; continue; } // 631284: jle 0x63140b
        pc = 0x63128a; continue;
      case 0x63128a:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 63128a: dec al
        R.m.w8(((R.esi + 0x59) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 63128c: mov byte ptr [esi + 0x59], al
        pc = 0x63140b; continue; // 63128f: jmp 0x63140b
      case 0x631294:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 631294: mov ebp, dword ptr [esp + 0x14]
        pc = 0x631298; continue;
      case 0x631298:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 631298: mov byte ptr [esp + 0x13], 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 63129d: xor bl, bl
        pc = 0x63140b; continue; // 63129f: jmp 0x63140b
      case 0x6312a4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6312a4: mov cl, byte ptr [esp + 0x10c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6312ab: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x110) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6312ad: mov cl, byte ptr [esp + 0x110]
        if (!R.zf) { pc = 0x63143b; continue; } // 6312b4: jne 0x63143b
        pc = 0x6312ba; continue;
      case 0x6312ba:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4d, 8); // 6312ba: cmp cl, 0x4d
        if (!R.zf) { pc = 0x631404; continue; } // 6312bd: jne 0x631404
        pc = 0x6312c3; continue;
      case 0x6312c3:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6312c3: test ax, ax
        if (!R.zf) { pc = 0x63136f; continue; } // 6312c6: jne 0x63136f
        pc = 0x6312cc; continue;
      case 0x6312cc:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6312cc: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6312ce: mov edx, dword ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 6312d1: mov ecx, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6312d3: mov bl, 2
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6312d5: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6312d8: sub ecx, eax
        R.m.w8(((R.ecx + R.edx + 0x12) | 0) >>> 0, 0xff); // 6312da: mov byte ptr [ecx + edx + 0x12], 0xff
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6312df: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6312e1: mov edx, dword ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 6312e4: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6312e6: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6312e9: sub ecx, eax
        R.m.w8(((R.ecx + R.edx + 0x13) | 0) >>> 0, 0x0); // 6312eb: mov byte ptr [ecx + edx + 0x13], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6312f0: mov al, byte ptr [esi + 0x59]
        pc = 0x6312f3; continue;
      case 0x6312f3:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6312f3: cmp al, 0xa
        if (R.cLE) { pc = 0x631407; continue; } // 6312f5: jle 0x631407
        pc = 0x6312fb; continue;
      case 0x6312fb:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6312fb: mov ebp, dword ptr [esp + 0x14]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6312ff: mov byte ptr [esp + 0x13], 1
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 631304: test ebp, ebp
        if (R.zf) { pc = 0x63140b; continue; } // 631306: je 0x63140b
        pc = 0x63130c; continue;
      case 0x63130c:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 63130c: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 631312: test eax, eax
        if (R.zf) { pc = 0x631334; continue; } // 631314: je 0x631334
        pc = 0x631316; continue;
      case 0x631316:
        R.push((R.eax >>> 0)); // 631316: push eax
        R.push((R.esi >>> 0)); // 631317: push esi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 631318: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 63131d: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 631320: test eax, eax
        if (R.zf) { pc = 0x631334; continue; } // 631322: je 0x631334
        pc = 0x631324; continue;
      case 0x631324:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 631324: mov eax, dword ptr [ebp + 0xcf]
        R.push((R.eax >>> 0)); // 63132a: push eax
        R.push((R.esi >>> 0)); // 63132b: push esi
        R.call(0x547c50, { n: 2, thisEcx: false, calleeClean: false }); // 63132c: call 0x547c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 631331: add esp, 8
        pc = 0x631334; continue;
      case 0x631334:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 631334: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63133a: test eax, eax
        if (R.zf) { pc = 0x63140b; continue; } // 63133c: je 0x63140b
        pc = 0x631342; continue;
      case 0x631342:
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 631342: movsx ecx, byte ptr [esi + 0x59]
        R.push((R.ecx >>> 0)); // 631346: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 631347: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 63134c: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 63134f: cmp eax, 5
        if (R.cLE) { pc = 0x63140b; continue; } // 631352: jle 0x63140b
        pc = 0x631358; continue;
      case 0x631358:
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 631358: mov edx, dword ptr [ebp + 0xcf]
        R.push(0x1); // 63135e: push 1
        R.push((R.edx >>> 0)); // 631360: push edx
        R.push((R.esi >>> 0)); // 631361: push esi
        R.call(0x547a10, { n: 3, thisEcx: false, calleeClean: false }); // 631362: call 0x547a10
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 631367: add esp, 0xc
        pc = 0x63140b; continue; // 63136a: jmp 0x63140b
      case 0x63136f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 63136f: cmp ax, 5
        if (!R.cL) { pc = 0x631397; continue; } // 631373: jge 0x631397
        pc = 0x631375; continue;
      case 0x631375:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 631375: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 631377: mov edx, dword ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 63137a: mov ecx, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 63137c: mov bl, 1
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 63137e: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 631381: sub ecx, eax
        R.m.w8(((R.ecx + R.edx + 0x13) | 0) >>> 0, 0x0); // 631383: mov byte ptr [ecx + edx + 0x13], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 631388: mov al, byte ptr [esi + 0x59]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 63138b: cmp al, 0xf
        if (R.cLE) { pc = 0x631407; continue; } // 63138d: jle 0x631407
        pc = 0x63138f; continue;
      case 0x63138f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 63138f: mov al, byte ptr [esi + 0x57]
        pc = 0x6312f3; continue; // 631392: jmp 0x6312f3
      case 0x631397:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 631397: mov al, byte ptr [esi + 0x5d]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 63139a: xor bl, bl
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 63139c: cmp al, 5
        if (!R.cL) { pc = 0x631407; continue; } // 63139e: jge 0x631407
        pc = 0x6313a0; continue;
      case 0x6313a0:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6313a0: mov ebp, dword ptr [esp + 0x14]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xff); // 6313a4: mov byte ptr [esp + 0x13], 0xff
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6313a9: test ebp, ebp
        if (R.zf) { pc = 0x63140b; continue; } // 6313ab: je 0x63140b
        pc = 0x6313ad; continue;
      case 0x6313ad:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 6313ad: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6313b3: test eax, eax
        if (R.zf) { pc = 0x6313d5; continue; } // 6313b5: je 0x6313d5
        pc = 0x6313b7; continue;
      case 0x6313b7:
        R.push((R.eax >>> 0)); // 6313b7: push eax
        R.push((R.esi >>> 0)); // 6313b8: push esi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 6313b9: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6313be: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6313c1: test eax, eax
        if (R.zf) { pc = 0x6313d5; continue; } // 6313c3: je 0x6313d5
        pc = 0x6313c5; continue;
      case 0x6313c5:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 6313c5: mov eax, dword ptr [ebp + 0xcf]
        R.push((R.eax >>> 0)); // 6313cb: push eax
        R.push((R.esi >>> 0)); // 6313cc: push esi
        R.call(0x547c10, { n: 2, thisEcx: false, calleeClean: false }); // 6313cd: call 0x547c10
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6313d2: add esp, 8
        pc = 0x6313d5; continue;
      case 0x6313d5:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 6313d5: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6313db: test eax, eax
        if (R.zf) { pc = 0x63140b; continue; } // 6313dd: je 0x63140b
        pc = 0x6313df; continue;
      case 0x6313df:
        R.ecx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6313df: movsx ecx, byte ptr [esi + 0x5d]
        R.push((R.ecx >>> 0)); // 6313e3: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6313e4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6313e9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6313ec: test eax, eax
        if (!R.zf) { pc = 0x63140b; continue; } // 6313ee: jne 0x63140b
        pc = 0x6313f0; continue;
      case 0x6313f0:
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 6313f0: mov edx, dword ptr [ebp + 0xcf]
        R.push(0x1); // 6313f6: push 1
        R.push((R.edx >>> 0)); // 6313f8: push edx
        R.push((R.esi >>> 0)); // 6313f9: push esi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 6313fa: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6313ff: add esp, 0xc
        pc = 0x63140b; continue; // 631402: jmp 0x63140b
      case 0x631404:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 631404: or bl, 0xff
        pc = 0x631407; continue;
      case 0x631407:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 631407: mov ebp, dword ptr [esp + 0x14]
        pc = 0x63140b; continue;
      case 0x63140b:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 63140b: movsx eax, bl
        R.push((R.eax >>> 0)); // 63140e: push eax
        R.push(0x9); // 63140f: push 9
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 631411: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 631415: call 0x785790
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 63141a: movsx ecx, byte ptr [esp + 0x13]
        R.push((R.ecx >>> 0)); // 63141f: push ecx
        R.push(0xa); // 631420: push 0xa
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 631422: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 631426: call 0x785790
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 63142b: test ebp, ebp
        if (R.zf) { pc = 0x6314ff; continue; } // 63142d: je 0x6314ff
        pc = 0x631433; continue;
      case 0x631433:
        R.esi = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 631433: mov esi, dword ptr [ebp + 0x53]
        pc = 0x631502; continue; // 631436: jmp 0x631502
      case 0x63143b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4f, 8); // 63143b: cmp cl, 0x4f
        if (!R.zf) { pc = 0x6314b5; continue; } // 63143e: jne 0x6314b5
        pc = 0x631440; continue;
      case 0x631440:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7530, 16); // 631440: cmp ax, 0x7530
        if (!R.cL) { pc = 0x63146c; continue; } // 631444: jge 0x63146c
        pc = 0x631446; continue;
      case 0x631446:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 631446: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 631448: mov edx, dword ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 63144b: mov ecx, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 63144d: mov bl, 2
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 63144f: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 631452: sub ecx, eax
        R.m.w8(((R.ecx + R.edx + 0x12) | 0) >>> 0, 0xff); // 631454: mov byte ptr [ecx + edx + 0x12], 0xff
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 631459: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 63145b: mov edx, dword ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 63145e: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 631460: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 631463: sub ecx, eax
        R.m.w8(((R.ecx + R.edx + 0x13) | 0) >>> 0, 0x0); // 631465: mov byte ptr [ecx + edx + 0x13], 0
        pc = 0x6314dd; continue; // 63146a: jmp 0x6314dd
      case 0x63146c:
        R.push(0x5); // 63146c: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 63146e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 631473: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 631476: test eax, eax
        if (R.zf) { pc = 0x63148f; continue; } // 631478: je 0x63148f
        pc = 0x63147a; continue;
      case 0x63147a:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 63147a: mov bl, 1
        pc = 0x63147c; continue;
      case 0x63147c:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 63147c: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 63147e: mov edx, dword ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 631481: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 631483: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 631486: sub ecx, eax
        R.m.w8(((R.ecx + R.edx + 0x13) | 0) >>> 0, 0x0); // 631488: mov byte ptr [ecx + edx + 0x13], 0
        pc = 0x6314dd; continue; // 63148d: jmp 0x6314dd
      case 0x63148f:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 63148f: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 631491: mov edx, dword ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 631494: mov ecx, eax
        R.push(0x4); // 631496: push 4
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 631498: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 63149b: sub ecx, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 63149d: mov bl, 3
        R.edi = (((R.ecx + R.edx + 0x13) | 0)) | 0; // 63149f: lea edi, [ecx + edx + 0x13]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6314a3: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6314a8: mov cl, byte ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6314aa: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6314ad: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6314af: add cl, al
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6314b1: mov byte ptr [edi], cl
        pc = 0x6314dd; continue; // 6314b3: jmp 0x6314dd
      case 0x6314b5:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4e, 8); // 6314b5: cmp cl, 0x4e
        if (!R.zf) { pc = 0x6314dd; continue; } // 6314b8: jne 0x6314dd
        pc = 0x6314ba; continue;
      case 0x6314ba:
        R.sub(((R.eax >>> 0) & 0xffff), 0x733c, 16); // 6314ba: cmp ax, 0x733c
        if (!R.cL) { pc = 0x6314d5; continue; } // 6314be: jge 0x6314d5
        pc = 0x6314c0; continue;
      case 0x6314c0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6314c0: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6314c2: mov edx, dword ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 6314c5: mov ecx, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6314c7: mov bl, 2
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6314c9: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6314cc: sub ecx, eax
        R.m.w8(((R.ecx + R.edx + 0x12) | 0) >>> 0, 0xff); // 6314ce: mov byte ptr [ecx + edx + 0x12], 0xff
        pc = 0x63147c; continue; // 6314d3: jmp 0x63147c
      case 0x6314d5:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7530, 16); // 6314d5: cmp ax, 0x7530
        if (R.cL) { pc = 0x63147a; continue; } // 6314d9: jl 0x63147a
        pc = 0x6314db; continue;
      case 0x6314db:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6314db: xor bl, bl
        pc = 0x6314dd; continue;
      case 0x6314dd:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6314dd: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 6314df: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6314e5: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6314e8: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6314eb: sub ecx, eax
        R.eax = (((R.ecx + R.edx + 0xc) | 0)) | 0; // 6314ed: lea eax, [ecx + edx + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6314f1: mov cl, byte ptr [ecx + edx + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 6314f5: and cl, 0xfe
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6314f8: mov byte ptr [eax], cl
        pc = 0x631407; continue; // 6314fa: jmp 0x631407
      case 0x6314ff:
        R.esi = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 6314ff: mov esi, dword ptr [esi + 0x1a]
        pc = 0x631502; continue;
      case 0x631502:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 631502: test esi, esi
        if (R.zf) { pc = 0x63150b; continue; } // 631504: je 0x63150b
        pc = 0x631506; continue;
      case 0x631506:
        R.eax = (R.m.u32(((R.esi + 0x71) | 0) >>> 0)) | 0; // 631506: mov eax, dword ptr [esi + 0x71]
        pc = 0x63150d; continue; // 631509: jmp 0x63150d
      case 0x63150b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 63150b: xor eax, eax
        pc = 0x63150d; continue;
      case 0x63150d:
        R.edx = (R.m.u32(((R.esp + 0x114) | 0) >>> 0)) | 0; // 63150d: mov edx, dword ptr [esp + 0x114]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 631514: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 63151a: push edx
        R.push((R.eax >>> 0)); // 63151b: push eax
        R.push((R.esi >>> 0)); // 63151c: push esi
        R.push(0x0); // 63151d: push 0
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 63151f: lea eax, [esp + 0x28]
        R.push((R.ebp >>> 0)); // 631523: push ebp
        R.push((R.eax >>> 0)); // 631524: push eax
        R.call(0x786090, { n: 6, thisEcx: false, calleeClean: true }); // 631525: call 0x786090
        pc = 0x63152a; continue;
      case 0x63152a:
        R.ecx = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 63152a: mov ecx, dword ptr [esp + 0xf8]
        R.edi = (R.pop()) | 0; // 631531: pop edi
        R.esi = (R.pop()) | 0; // 631532: pop esi
        R.ebp = (R.pop()) | 0; // 631533: pop ebp
        R.ebx = (R.pop()) | 0; // 631534: pop ebx
        /* fs */ // 631535: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf4, 32)) | 0; // 63153c: add esp, 0xf4
        return R.ret(5); // 631542: ret 0x14
      default: throw new Error(`f_630ee0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
