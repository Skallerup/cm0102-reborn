// 0x62dca0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 786780=1tc, 7875e0=1c, 7e4de0=3, 8d1da0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62dca0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62dca0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x62dca0:
        R.eax = (0) | 0; // 62dca0: mov eax, dword ptr fs:[0]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 62dca6: mov ecx, dword ptr [0xde1f54]
        R.push(0xffffffff); // 62dcac: push -1
        R.push(0x95b13b); // 62dcae: push 0x95b13b
        R.push((R.eax >>> 0)); // 62dcb3: push eax
        /* fs */ // 62dcb4: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x15c, 32)) | 0; // 62dcbb: sub esp, 0x15c
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62dcc1: test ecx, ecx
        R.push((R.ebx >>> 0)); // 62dcc3: push ebx
        R.push((R.esi >>> 0)); // 62dcc4: push esi
        R.esi = (R.m.u32(((R.esp + 0x174) | 0) >>> 0)) | 0; // 62dcc5: mov esi, dword ptr [esp + 0x174]
        if (R.zf) { pc = 0x62dce4; continue; } // 62dccc: je 0x62dce4
        pc = 0x62dcce; continue;
      case 0x62dcce:
        R.eax = (((R.esp + 0xec) | 0)) | 0; // 62dcce: lea eax, [esp + 0xec]
        R.push(0x1e); // 62dcd5: push 0x1e
        R.push((R.eax >>> 0)); // 62dcd7: push eax
        R.push(0x5a); // 62dcd8: push 0x5a
        R.push((R.esi >>> 0)); // 62dcda: push esi
        R.call(0x8d1da0, { n: 4, thisEcx: true, calleeClean: true }); // 62dcdb: call 0x8d1da0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 62dce0: mov bl, al
        pc = 0x62dce6; continue; // 62dce2: jmp 0x62dce6
      case 0x62dce4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62dce4: xor bl, bl
        pc = 0x62dce6; continue;
      case 0x62dce6:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 62dce6: mov eax, dword ptr [esi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62dce9: test eax, eax
        if (R.zf) { pc = 0x62dcfe; continue; } // 62dceb: je 0x62dcfe
        pc = 0x62dced; continue;
      case 0x62dced:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1e, 8); // 62dced: cmp bl, 0x1e
        if (!R.cL) { pc = 0x62dcfe; continue; } // 62dcf0: jge 0x62dcfe
        pc = 0x62dcf2; continue;
      case 0x62dcf2:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62dcf2: movsx ecx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 62dcf5: inc bl
        R.m.w32(((R.esp + R.ecx * 4 + 0xec) | 0) >>> 0, (R.eax >>> 0)); // 62dcf7: mov dword ptr [esp + ecx*4 + 0xec], eax
        pc = 0x62dcfe; continue;
      case 0x62dcfe:
        R.push(0x0); // 62dcfe: push 0
        R.push(0x7d0); // 62dd00: push 0x7d0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 62dd05: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 62dd09: call 0x77bbe0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62dd0e: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 62dd10: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 62dd14: push edx
        R.push(0x0); // 62dd15: push 0
        R.m.w32(((R.esp + 0x174) | 0) >>> 0, 0x0); // 62dd17: mov dword ptr [esp + 0x174], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62dd22: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62dd27: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62dd2a: test eax, eax
        if (R.zf) { pc = 0x62dd33; continue; } // 62dd2c: je 0x62dd33
        pc = 0x62dd2e; continue;
      case 0x62dd2e:
        R.eax = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 62dd2e: mov eax, dword ptr [eax + 0x33]
        pc = 0x62dd35; continue; // 62dd31: jmp 0x62dd35
      case 0x62dd33:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 62dd33: xor eax, eax
        pc = 0x62dd35; continue;
      case 0x62dd35:
        R.push((R.eax >>> 0)); // 62dd35: push eax
        R.push(0x1); // 62dd36: push 1
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 62dd38: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62dd3c: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 62dd41: mov eax, dword ptr [esi + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62dd44: test eax, eax
        if (R.zf) { pc = 0x62dd4d; continue; } // 62dd46: je 0x62dd4d
        pc = 0x62dd48; continue;
      case 0x62dd48:
        R.eax = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 62dd48: mov eax, dword ptr [eax + 0x33]
        pc = 0x62dd4f; continue; // 62dd4b: jmp 0x62dd4f
      case 0x62dd4d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 62dd4d: xor eax, eax
        pc = 0x62dd4f; continue;
      case 0x62dd4f:
        R.push((R.eax >>> 0)); // 62dd4f: push eax
        R.push(0x2); // 62dd50: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 62dd52: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62dd56: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 62dd5b: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62dd5e: test eax, eax
        if (R.zf) { pc = 0x62dd67; continue; } // 62dd60: je 0x62dd67
        pc = 0x62dd62; continue;
      case 0x62dd62:
        R.eax = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 62dd62: mov eax, dword ptr [eax + 0x33]
        pc = 0x62dd69; continue; // 62dd65: jmp 0x62dd69
      case 0x62dd67:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 62dd67: xor eax, eax
        pc = 0x62dd69; continue;
      case 0x62dd69:
        R.push((R.edi >>> 0)); // 62dd69: push edi
        R.push((R.eax >>> 0)); // 62dd6a: push eax
        R.push(0x3); // 62dd6b: push 3
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 62dd6d: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62dd71: call 0x785790
        R.edi = (R.m.u32(((R.esp + 0x17c) | 0) >>> 0)) | 0; // 62dd76: mov edi, dword ptr [esp + 0x17c]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 62dd7d: lea ecx, [esp + 0x10]
        R.eax = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 62dd81: movsx eax, byte ptr [edi]
        R.push((R.eax >>> 0)); // 62dd84: push eax
        R.push(0x4); // 62dd85: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62dd87: call 0x785790
        R.ecx = (((R.m.u16(((R.edi + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 62dd8c: movsx ecx, word ptr [edi + 0x20]
        R.push((R.ecx >>> 0)); // 62dd90: push ecx
        R.push(0x5); // 62dd91: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 62dd93: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62dd97: call 0x785790
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 62dd9c: xor edx, edx
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 62dd9e: lea ecx, [esp + 0x10]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62dda2: mov dx, word ptr [edi + 0x22]
        R.push((R.edx >>> 0)); // 62dda6: push edx
        R.push(0x6); // 62dda7: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62dda9: call 0x785790
        R.eax = (((R.m.u16(((R.edi + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 62ddae: movsx eax, word ptr [edi + 0x28]
        R.push((R.eax >>> 0)); // 62ddb2: push eax
        R.push(0x7); // 62ddb3: push 7
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 62ddb5: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62ddb9: call 0x785790
        R.ecx = (((R.m.u16(((R.esi + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 62ddbe: movsx ecx, word ptr [esi + 0x10]
        R.push((R.ecx >>> 0)); // 62ddc2: push ecx
        R.push(0x8); // 62ddc3: push 8
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 62ddc5: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62ddc9: call 0x785790
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 62ddce: xor edx, edx
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 62ddd0: lea ecx, [esp + 0x10]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62ddd4: mov dx, word ptr [esi + 0x12]
        R.push((R.edx >>> 0)); // 62ddd8: push edx
        R.push(0x9); // 62ddd9: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62dddb: call 0x785790
        R.sub(R.m.u8(((R.edi + 0x1a) | 0) >>> 0), 0xff, 8); // 62dde0: cmp byte ptr [edi + 0x1a], 0xff
        if (R.zf) { pc = 0x62de0a; continue; } // 62dde4: je 0x62de0a
        pc = 0x62dde6; continue;
      case 0x62dde6:
        R.eax = (R.m.u32(((R.edi + 0x12) | 0) >>> 0)) | 0; // 62dde6: mov eax, dword ptr [edi + 0x12]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 62dde9: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 62dded: push eax
        R.push(0xa); // 62ddee: push 0xa
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62ddf0: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x16) | 0) >>> 0)) | 0; // 62ddf5: mov ecx, dword ptr [edi + 0x16]
        R.push((R.ecx >>> 0)); // 62ddf8: push ecx
        R.push(0xb); // 62ddf9: push 0xb
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 62ddfb: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62ddff: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 62de04: mov edx, dword ptr [edi + 9]
        R.push((R.edx >>> 0)); // 62de07: push edx
        pc = 0x62de26; continue; // 62de08: jmp 0x62de26
      case 0x62de0a:
        R.push(0xffffffff); // 62de0a: push -1
        R.push(0xa); // 62de0c: push 0xa
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 62de0e: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62de12: call 0x785790
        R.push(0xffffffff); // 62de17: push -1
        R.push(0xb); // 62de19: push 0xb
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 62de1b: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62de1f: call 0x785790
        R.push(0xffffffff); // 62de24: push -1
        pc = 0x62de26; continue;
      case 0x62de26:
        R.push(0xc); // 62de26: push 0xc
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 62de28: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62de2c: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x180) | 0) >>> 0)) | 0; // 62de31: mov eax, dword ptr [esp + 0x180]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 62de38: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 62de3c: push eax
        R.push(0xd); // 62de3d: push 0xd
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62de3f: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 62de44: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62de47: test eax, eax
        if (R.zf) { pc = 0x62de50; continue; } // 62de49: je 0x62de50
        pc = 0x62de4b; continue;
      case 0x62de4b:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 62de4b: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 62de4d: push ecx
        pc = 0x62de52; continue; // 62de4e: jmp 0x62de52
      case 0x62de50:
        R.push(0xffffffff); // 62de50: push -1
        pc = 0x62de52; continue;
      case 0x62de52:
        R.push(0xe); // 62de52: push 0xe
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 62de54: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62de58: call 0x785790
        R.push(0x420e9); // 62de5d: push 0x420e9
        R.push(0xf); // 62de62: push 0xf
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 62de64: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 62de68: call 0x785790
        R.edx = (((R.esp + 0xf) | 0)) | 0; // 62de6d: lea edx, [esp + 0xf]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 62de71: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 62de75: push edx
        R.ecx = (((R.edi + 0x1) | 0)) | 0; // 62de76: lea ecx, [edi + 1]
        R.push((R.eax >>> 0)); // 62de79: push eax
        R.push((R.ecx >>> 0)); // 62de7a: push ecx
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x10); // 62de7b: mov byte ptr [esp + 0x1b], 0x10
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 62de80: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 62de85: add esp, 0xc
        R.sub(R.m.u16(((R.edi + 0x28) | 0) >>> 0), 0x64, 16); // 62de88: cmp word ptr [edi + 0x28], 0x64
        R.edi = (R.pop()) | 0; // 62de8d: pop edi
        if (R.cLE) { pc = 0x62def0; continue; } // 62de8e: jle 0x62def0
        pc = 0x62de90; continue;
      case 0x62de90:
        R.esi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 62de90: mov esi, dword ptr [esi + 0x61]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 62de93: test esi, esi
        if (R.zf) { pc = 0x62deb4; continue; } // 62de95: je 0x62deb4
        pc = 0x62de97; continue;
      case 0x62de97:
        R.sub(R.m.u16(((R.esi + 0xd) | 0) >>> 0), 0x1f40, 16); // 62de97: cmp word ptr [esi + 0xd], 0x1f40
        if (R.cLE) { pc = 0x62deb4; continue; } // 62de9d: jle 0x62deb4
        pc = 0x62de9f; continue;
      case 0x62de9f:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 62de9f: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 62dea5: lea edx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 62dea9: push edx
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 62deaa: call 0x786780
        pc = 0x62dfea; continue; // 62deaf: jmp 0x62dfea
      case 0x62deb4:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62deb4: xor al, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 62deb6: test bl, bl
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62deb8: mov byte ptr [esp + 0xb], al
        if (R.cLE) { pc = 0x62dfea; continue; } // 62debc: jle 0x62dfea
        pc = 0x62dec2; continue;
      case 0x62dec2:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62dec2: movsx eax, al
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 62dec5: lea edx, [esp + 0xc]
        R.ecx = (R.m.u32(((R.esp + R.eax * 4 + 0xec) | 0) >>> 0)) | 0; // 62dec9: mov ecx, dword ptr [esp + eax*4 + 0xec]
        R.push((R.ecx >>> 0)); // 62ded0: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 62ded1: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 62ded7: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 62ded8: call 0x7861e0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62dedd: mov al, byte ptr [esp + 0xb]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 62dee1: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 62dee3: cmp al, bl
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62dee5: mov byte ptr [esp + 0xb], al
        if (R.cL) { pc = 0x62dec2; continue; } // 62dee9: jl 0x62dec2
        pc = 0x62deeb; continue;
      case 0x62deeb:
        pc = 0x62dfea; continue; // 62deeb: jmp 0x62dfea
      case 0x62def0:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 62def0: test esi, esi
        if (R.zf) { pc = 0x62dfea; continue; } // 62def2: je 0x62dfea
        pc = 0x62def8; continue;
      case 0x62def8:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 62def8: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62defb: test eax, eax
        if (R.zf) { pc = 0x62dfea; continue; } // 62defd: je 0x62dfea
        pc = 0x62df03; continue;
      case 0x62df03:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 62df03: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 62df09: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 62df0a: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62df0f: test eax, eax
        if (R.zf) { pc = 0x62dfea; continue; } // 62df11: je 0x62dfea
        pc = 0x62df17; continue;
      case 0x62df17:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 62df17: mov eax, dword ptr [esi + 0x39]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 62df1a: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 62df1e: push eax
        R.push((R.ecx >>> 0)); // 62df1f: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 62df20: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 62df26: call 0x7861e0
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 62df2b: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 62df31: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 62df32: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62df37: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 62df39: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x62dfd2; continue; } // 62df3e: je 0x62dfd2
        pc = 0x62df44; continue;
      case 0x62df44:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 62df44: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 62df47: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62df4d: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 62df4f: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 62df52: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62df55: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 62df57: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62df5a: test eax, eax
        if (R.zf) { pc = 0x62dfd2; continue; } // 62df5c: je 0x62dfd2
        pc = 0x62df5e; continue;
      case 0x62df5e:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 62df5e: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 62df64: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 62df65: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62df6a: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 62df6c: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x62df8b; continue; } // 62df71: je 0x62df8b
        pc = 0x62df73; continue;
      case 0x62df73:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 62df73: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 62df76: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 62df7c: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 62df7f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62df82: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62df84: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 62df86: lea eax, [ecx + edx*4]
        pc = 0x62df8d; continue; // 62df89: jmp 0x62df8d
      case 0x62df8b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 62df8b: xor eax, eax
        pc = 0x62df8d; continue;
      case 0x62df8d:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0x39) | 0) >>> 0), 32); // 62df8d: cmp eax, dword ptr [esi + 0x39]
        if (R.zf) { pc = 0x62dfd2; continue; } // 62df90: je 0x62dfd2
        pc = 0x62df92; continue;
      case 0x62df92:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 62df92: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 62df98: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 62df99: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62df9e: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 62dfa0: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x62dfbf; continue; } // 62dfa5: je 0x62dfbf
        pc = 0x62dfa7; continue;
      case 0x62dfa7:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 62dfa7: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 62dfaa: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 62dfb0: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 62dfb3: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62dfb6: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62dfb8: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 62dfba: lea eax, [ecx + edx*4]
        pc = 0x62dfc1; continue; // 62dfbd: jmp 0x62dfc1
      case 0x62dfbf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 62dfbf: xor eax, eax
        pc = 0x62dfc1; continue;
      case 0x62dfc1:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 62dfc1: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 62dfc7: lea edx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 62dfcb: push eax
        R.push((R.edx >>> 0)); // 62dfcc: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 62dfcd: call 0x7861e0
        pc = 0x62dfd2; continue;
      case 0x62dfd2:
        R.esi = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 62dfd2: mov esi, dword ptr [esi + 0x24]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 62dfd5: test esi, esi
        if (R.zf) { pc = 0x62dfea; continue; } // 62dfd7: je 0x62dfea
        pc = 0x62dfd9; continue;
      case 0x62dfd9:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 62dfd9: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 62dfdf: lea eax, [esp + 0xc]
        R.push((R.esi >>> 0)); // 62dfe3: push esi
        R.push((R.eax >>> 0)); // 62dfe4: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 62dfe5: call 0x7861e0
        pc = 0x62dfea; continue;
      case 0x62dfea:
        R.ecx = (R.m.u32(((R.esp + 0x164) | 0) >>> 0)) | 0; // 62dfea: mov ecx, dword ptr [esp + 0x164]
        R.esi = (R.pop()) | 0; // 62dff1: pop esi
        R.ebx = (R.pop()) | 0; // 62dff2: pop ebx
        /* fs */ // 62dff3: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x168, 32)) | 0; // 62dffa: add esp, 0x168
        return R.ret(3); // 62e000: ret 0xc
      default: throw new Error(`f_62dca0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
