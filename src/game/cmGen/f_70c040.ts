// 0x70c040 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 6bac40=0t, 6bb8d0=2tc, 6bb950=2tc, 6bba50=0t, 6c38c0=1tc, 6cbbb0=1tc, 6cd770=7tc, 6ce110=1tc, 6ce310=7tc, 6d4250=0t, 6d6f70=7tc, 6eecb0=1tc, 6f0630=134t, 700420=6tc, 716e10=1tc, 7172d0=1tc, 717470=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_70c040(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x70c040;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x70c040:
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 70c040: sub esp, 0x218
        R.fpush(R.f32(((R.esp + 0x21c) | 0))); // 70c046: fld dword ptr [esp + 0x21c]
        R.fcom(R.st[0], 0.0); R.fpop(); // 70c04d: fcomp qword ptr [0x9689a0]
        R.push((R.ebx >>> 0)); // 70c053: push ebx
        R.push((R.ebp >>> 0)); // 70c054: push ebp
        R.push((R.esi >>> 0)); // 70c055: push esi
        R.push((R.edi >>> 0)); // 70c056: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 70c057: mov esi, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 70c059: mov dword ptr [esp + 0x24], 0
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 70c061: fnstsw ax
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 70c063: mov byte ptr [esp + 0x18], 0
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 70c068: mov byte ptr [esp + 0x12], 0
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 70c06d: test ah, 0x40
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 70c070: mov byte ptr [esp + 0x14], 0
        if (R.zf) { pc = 0x70c082; continue; } // 70c075: je 0x70c082
        pc = 0x70c077; continue;
      case 0x70c077:
        R.m.w32(((R.esp + 0x22c) | 0) >>> 0, 0x3f800000); // 70c077: mov dword ptr [esp + 0x22c], 0x3f800000
        pc = 0x70c082; continue;
      case 0x70c082:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c082: mov eax, dword ptr [esi + 0x19e]
        R.push(0x7d0); // 70c088: push 0x7d0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eaa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c08d: mov bl, byte ptr [eax + 0x8eaa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c093: call 0x90cfc0
        R.push(0x3e8); // 70c098: push 0x3e8
        R.edi = ((R.eax >>> 0)) | 0; // 70c09d: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c09f: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70c0a4: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 70c0a7: add esp, 8
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 70c0aa: sub eax, edi
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 70c0ac: inc ecx
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 70c0ad: imul eax, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 70c0b0: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 70c0b4: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x22c) | 0)); // 70c0b8: fdiv dword ptr [esp + 0x22c]
        R.ftol(); // 70c0bf: call 0x945640
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c0c4: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c0c7: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70c0cd: push edx
        R.ebp = ((R.eax >>> 0)) | 0; // 70c0ce: mov ebp, eax
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 70c0d0: call 0x6ce110
        R.edi = ((R.eax >>> 0)) | 0; // 70c0d5: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 70c0d7: test edi, edi
        if (!R.zf) { pc = 0x70c148; continue; } // 70c0d9: jne 0x70c148
        pc = 0x70c0db; continue;
      case 0x70c0db:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 70c0db: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 70c0df: lea ecx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 70c0e6: push eax
        R.push((R.ecx >>> 0)); // 70c0e7: push ecx
        R.push((R.edi >>> 0)); // 70c0e8: push edi
        R.push((R.edi >>> 0)); // 70c0e9: push edi
        R.push(0xa16058); // 70c0ea: push 0xa16058
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 70c0ef: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 70c0f4: add esp, 0x14
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 70c0f7: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 70c0fb: lea eax, [esp + 0x128]
        R.push(0x422b); // 70c102: push 0x422b
        R.push((R.edx >>> 0)); // 70c107: push edx
        R.push((R.eax >>> 0)); // 70c108: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 70c109: call 0x90d130
        R.push((R.eax >>> 0)); // 70c10e: push eax
        R.push(0x9870e8); // 70c10f: push 0x9870e8
        R.push(0xae24d0); // 70c114: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 70c119: call 0x944c9f
        R.push((R.edi >>> 0)); // 70c11e: push edi
        R.push(0xae24d0); // 70c11f: push 0xae24d0
        R.push(0x9870e0); // 70c124: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 70c129: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 70c12e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 70c131: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 70c137: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 70c13c: call 0x5a8f60
        R.push(0xffffffff); // 70c141: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 70c143: call 0x945934
        pc = 0x70c148; continue;
      case 0x70c148:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c148: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0x3, 8); // 70c14e: cmp byte ptr [ecx + 0x8ea9], 3
        if (R.cLE) { pc = 0x70c15f; continue; } // 70c155: jle 0x70c15f
        pc = 0x70c157; continue;
      case 0x70c157:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70c157: mov bl, 1
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 70c159: mov byte ptr [esp + 0x18], bl
        pc = 0x70c163; continue; // 70c15d: jmp 0x70c163
      case 0x70c15f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c15f: mov bl, byte ptr [esp + 0x18]
        pc = 0x70c163; continue;
      case 0x70c163:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 70c163: cmp edi, esi
        if (R.zf) { pc = 0x70c193; continue; } // 70c165: je 0x70c193
        pc = 0x70c167; continue;
      case 0x70c167:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 70c167: mov ecx, dword ptr [esp + 0x18]
        R.edx = (((R.esp + 0x13) | 0)) | 0; // 70c16b: lea edx, [esp + 0x13]
        R.eax = (((R.esp + 0x16) | 0)) | 0; // 70c16f: lea eax, [esp + 0x16]
        R.push((R.edx >>> 0)); // 70c173: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c174: mov dl, byte ptr [esi + 0x103]
        R.push((R.eax >>> 0)); // 70c17a: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c17b: mov al, byte ptr [esi + 0x102]
        R.push(0xffffffff); // 70c181: push -1
        R.push((R.ecx >>> 0)); // 70c183: push ecx
        R.push((R.edx >>> 0)); // 70c184: push edx
        R.push((R.eax >>> 0)); // 70c185: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 70c186: mov ecx, edi
        R.call(0x700420, { n: 6, thisEcx: true, calleeClean: true }); // 70c188: call 0x700420
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 70c18d: mov dword ptr [esp + 0x24], eax
        pc = 0x70c197; continue; // 70c191: jmp 0x70c197
      case 0x70c193:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 70c193: mov eax, dword ptr [esp + 0x24]
        pc = 0x70c197; continue;
      case 0x70c197:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c197: mov cl, byte ptr [esp + 0x13]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70c19b: test cl, cl
        if (!R.zf) { pc = 0x70c1b7; continue; } // 70c19d: jne 0x70c1b7
        pc = 0x70c19f; continue;
      case 0x70c19f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x177, 16); // 70c19f: cmp ax, 0x177
        if (R.cLE) { pc = 0x70c1ac; continue; } // 70c1a3: jle 0x70c1ac
        pc = 0x70c1a5; continue;
      case 0x70c1a5:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 70c1a5: mov byte ptr [esp + 0x12], 1
        pc = 0x70c1b7; continue; // 70c1aa: jmp 0x70c1b7
      case 0x70c1ac:
        R.sub(((R.eax >>> 0) & 0xffff), 0x104, 16); // 70c1ac: cmp ax, 0x104
        if (R.cLE) { pc = 0x70c1b7; continue; } // 70c1b0: jle 0x70c1b7
        pc = 0x70c1b2; continue;
      case 0x70c1b2:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x1); // 70c1b2: mov byte ptr [esp + 0x14], 1
        pc = 0x70c1b7; continue;
      case 0x70c1b7:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xf0, 16); // 70c1b7: cmp bp, 0xf0
        if (R.cLE) { pc = 0x70c1c2; continue; } // 70c1bc: jle 0x70c1c2
        pc = 0x70c1be; continue;
      case 0x70c1be:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70c1be: mov bl, 1
        pc = 0x70c237; continue; // 70c1c0: jmp 0x70c237
      case 0x70c1c2:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xa, 16); // 70c1c2: cmp bp, 0xa
        if (!R.cL) { pc = 0x70c1e5; continue; } // 70c1c6: jge 0x70c1e5
        pc = 0x70c1c8; continue;
      case 0x70c1c8:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70c1c8: test bl, bl
        if (R.zf) { pc = 0x70c1e1; continue; } // 70c1ca: je 0x70c1e1
        pc = 0x70c1cc; continue;
      case 0x70c1cc:
        R.push(0x4); // 70c1cc: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c1ce: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 70c1d3: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c1d5: add esp, 4
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 70c1d8: neg ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 70c1da: sbb bl, bl
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 70c1dc: add ebx, 4
        pc = 0x70c237; continue; // 70c1df: jmp 0x70c237
      case 0x70c1e1:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 70c1e1: mov bl, 2
        pc = 0x70c237; continue; // 70c1e3: jmp 0x70c237
      case 0x70c1e5:
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70c1e5: movsx ecx, bp
        R.eax = (0xf0) | 0; // 70c1e8: mov eax, 0xf0
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 70c1ed: sub eax, ecx
        R.sub((R.eax >>> 0), 0x32, 32); // 70c1ef: cmp eax, 0x32
        if (R.cLE) { pc = 0x70c211; continue; } // 70c1f2: jle 0x70c211
        pc = 0x70c1f4; continue;
      case 0x70c1f4:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70c1f4: test bl, bl
        if (R.zf) { pc = 0x70c20d; continue; } // 70c1f6: je 0x70c20d
        pc = 0x70c1f8; continue;
      case 0x70c1f8:
        R.push(0x4); // 70c1f8: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c1fa: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 70c1ff: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c201: add esp, 4
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 70c204: neg ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 70c206: sbb bl, bl
        R.ebx = (R.add((R.ebx >>> 0), 0x7, 32)) | 0; // 70c208: add ebx, 7
        pc = 0x70c237; continue; // 70c20b: jmp 0x70c237
      case 0x70c20d:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 70c20d: mov bl, 5
        pc = 0x70c237; continue; // 70c20f: jmp 0x70c237
      case 0x70c211:
        R.sub((R.eax >>> 0), 0xa, 32); // 70c211: cmp eax, 0xa
        if (R.cLE) { pc = 0x70c220; continue; } // 70c214: jle 0x70c220
        pc = 0x70c216; continue;
      case 0x70c216:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70c216: test bl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70c218: setne bl
        R.ebx = (R.add((R.ebx >>> 0), 0x8, 32)) | 0; // 70c21b: add ebx, 8
        pc = 0x70c237; continue; // 70c21e: jmp 0x70c237
      case 0x70c220:
        R.sub((R.eax >>> 0), 0x6, 32); // 70c220: cmp eax, 6
        if (R.cLE) { pc = 0x70c22f; continue; } // 70c223: jle 0x70c22f
        pc = 0x70c225; continue;
      case 0x70c225:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70c225: test bl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70c227: setne bl
        R.ebx = (R.add((R.ebx >>> 0), 0xa, 32)) | 0; // 70c22a: add ebx, 0xa
        pc = 0x70c237; continue; // 70c22d: jmp 0x70c237
      case 0x70c22f:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70c22f: test bl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70c231: setne bl
        R.ebx = (R.add((R.ebx >>> 0), 0xc, 32)) | 0; // 70c234: add ebx, 0xc
        pc = 0x70c237; continue;
      case 0x70c237:
        R.edx = (((R.esp + 0x17) | 0)) | 0; // 70c237: lea edx, [esp + 0x17]
        R.push(0x1); // 70c23b: push 1
        R.eax = (((R.esp + 0x27) | 0)) | 0; // 70c23d: lea eax, [esp + 0x27]
        R.push((R.edx >>> 0)); // 70c241: push edx
        R.ecx = (((R.esp + 0x1d) | 0)) | 0; // 70c242: lea ecx, [esp + 0x1d]
        R.push((R.eax >>> 0)); // 70c246: push eax
        R.edx = (((R.esp + 0x1d) | 0)) | 0; // 70c247: lea edx, [esp + 0x1d]
        R.push((R.ecx >>> 0)); // 70c24b: push ecx
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 70c24c: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 70c250: push edx
        R.push((R.eax >>> 0)); // 70c251: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c252: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70c255: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70c257: sete cl
        R.push((R.ecx >>> 0)); // 70c25a: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c25b: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 70c261: call 0x6ce310
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 70c266: cmp bl, 1
        if (R.zf) { pc = 0x70c3c9; continue; } // 70c269: je 0x70c3c9
        pc = 0x70c26f; continue;
      case 0x70c26f:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70c26f: movsx eax, bl
        R.eax = (R.sub((R.eax >>> 0), 0xc, 32)) | 0; // 70c272: sub eax, 0xc
        if (R.zf) { pc = 0x70c29b; continue; } // 70c275: je 0x70c29b
        pc = 0x70c277; continue;
      case 0x70c277:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 70c277: dec eax
        if (!R.zf) { pc = 0x70c2c5; continue; } // 70c278: jne 0x70c2c5
        pc = 0x70c27a; continue;
      case 0x70c27a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c27a: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c27d: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c280: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70c286: push 0
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70c288: test dl, dl
        R.push(0xffffffff); // 70c28a: push -1
        R.push(0xffffffff); // 70c28c: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70c28e: sete dl
        R.push((R.edx >>> 0)); // 70c291: push edx
        R.push((R.ecx >>> 0)); // 70c292: push ecx
        R.push((R.eax >>> 0)); // 70c293: push eax
        R.push(0x1fcb); // 70c294: push 0x1fcb
        pc = 0x70c2ba; continue; // 70c299: jmp 0x70c2ba
      case 0x70c29b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c29b: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c29e: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c2a1: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70c2a7: push 0
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70c2a9: test dl, dl
        R.push(0xffffffff); // 70c2ab: push -1
        R.push(0xffffffff); // 70c2ad: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70c2af: sete dl
        R.push((R.edx >>> 0)); // 70c2b2: push edx
        R.push((R.ecx >>> 0)); // 70c2b3: push ecx
        R.push((R.eax >>> 0)); // 70c2b4: push eax
        R.push(0x1fca); // 70c2b5: push 0x1fca
        pc = 0x70c2ba; continue;
      case 0x70c2ba:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70c2ba: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c2c0: call 0x6d6f70
        pc = 0x70c2c5; continue;
      case 0x70c2c5:
        R.sub(((R.ebx >>> 0) & 0xff), 0xc, 8); // 70c2c5: cmp bl, 0xc
        if (R.cL) { pc = 0x70d418; continue; } // 70c2c8: jl 0x70d418
        pc = 0x70c2ce; continue;
      case 0x70c2ce:
        R.sub(((R.ebx >>> 0) & 0xff), 0xd, 8); // 70c2ce: cmp bl, 0xd
        if (!R.cLE) { pc = 0x70d418; continue; } // 70c2d1: jg 0x70d418
        pc = 0x70c2d7; continue;
      case 0x70c2d7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c2d7: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70c2db: test al, al
        if (R.zf) { pc = 0x70c322; continue; } // 70c2dd: je 0x70c322
        pc = 0x70c2df; continue;
      case 0x70c2df:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c2df: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70c2e3: test al, al
        if (!R.zf) { pc = 0x70c322; continue; } // 70c2e5: jne 0x70c322
        pc = 0x70c2e7; continue;
      case 0x70c2e7:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70c2e7: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70c2ed: test ecx, ecx
        if (R.zf) { pc = 0x70c322; continue; } // 70c2ef: je 0x70c322
        pc = 0x70c2f1; continue;
      case 0x70c2f1:
        R.push((R.edi >>> 0)); // 70c2f1: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70c2f2: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70c2f7: cmp ax, 1
        if (!R.zf) { pc = 0x70c322; continue; } // 70c2fb: jne 0x70c322
        pc = 0x70c2fd; continue;
      case 0x70c2fd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c2fd: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c300: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c303: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70c309: push 0
        R.push(0xffffffff); // 70c30b: push -1
        R.push(0xffffffff); // 70c30d: push -1
        R.push((R.edx >>> 0)); // 70c30f: push edx
        R.push((R.ecx >>> 0)); // 70c310: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70c311: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70c317: push eax
        R.push(0x20d5); // 70c318: push 0x20d5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c31d: call 0x6d6f70
        pc = 0x70c322; continue;
      case 0x70c322:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c322: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c325: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c328: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70c32e: push 0
        R.push(0xffffffff); // 70c330: push -1
        R.push(0xffffffff); // 70c332: push -1
        R.push((R.edx >>> 0)); // 70c334: push edx
        R.push((R.ecx >>> 0)); // 70c335: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70c336: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70c33c: push eax
        R.push(0x211b); // 70c33d: push 0x211b
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c342: call 0x6d6f70
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c347: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 70c34d: push 0
        R.sub(((R.ebx >>> 0) & 0xff), 0xc, 8); // 70c34f: cmp bl, 0xc
        R.push(0x1); // 70c352: push 1
        R.push(0x1); // 70c354: push 1
        if (!R.zf) { pc = 0x70c36e; continue; } // 70c356: jne 0x70c36e
        pc = 0x70c358; continue;
      case 0x70c358:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c358: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c35b: mov al, byte ptr [ecx + 0x8ea8]
        R.push((R.edx >>> 0)); // 70c361: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c362: mov dl, byte ptr [ecx + 0x8ea7]
        R.push(0x2); // 70c368: push 2
        R.push((R.eax >>> 0)); // 70c36a: push eax
        R.push((R.edx >>> 0)); // 70c36b: push edx
        pc = 0x70c382; continue; // 70c36c: jmp 0x70c382
      case 0x70c36e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c36e: mov al, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c371: mov dl, byte ptr [ecx + 0x8ea8]
        R.push((R.eax >>> 0)); // 70c377: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c378: mov al, byte ptr [ecx + 0x8ea7]
        R.push(0x2); // 70c37e: push 2
        R.push((R.edx >>> 0)); // 70c380: push edx
        R.push((R.eax >>> 0)); // 70c381: push eax
        pc = 0x70c382; continue;
      case 0x70c382:
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 70c382: call 0x6cd770
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70c387: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70c38d: test ecx, ecx
        if (R.zf) { pc = 0x70c3af; continue; } // 70c38f: je 0x70c3af
        pc = 0x70c391; continue;
      case 0x70c391:
        R.push((R.edi >>> 0)); // 70c391: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70c392: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70c397: cmp ax, 1
        if (!R.zf) { pc = 0x70c3af; continue; } // 70c39b: jne 0x70c3af
        pc = 0x70c39d; continue;
      case 0x70c39d:
        R.push(0x3); // 70c39d: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c39f: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c3a4: mov cl, byte ptr [edi + 0x2b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c3a7: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70c3aa: add cl, al
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70c3ac: mov byte ptr [edi + 0x2b], cl
        pc = 0x70c3af; continue;
      case 0x70c3af:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c3af: mov ecx, dword ptr [esi + 0x19e]
        R.edi = (R.pop()) | 0; // 70c3b5: pop edi
        R.esi = (R.pop()) | 0; // 70c3b6: pop esi
        R.ebp = (R.pop()) | 0; // 70c3b7: pop ebp
        R.m.w8(((R.ecx + 0x1cd) | 0) >>> 0, 0x1); // 70c3b8: mov byte ptr [ecx + 0x1cd], 1
        R.ebx = (R.pop()) | 0; // 70c3bf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 70c3c0: add esp, 0x218
        return R.ret(1); // 70c3c6: ret 4
      case 0x70c3c9:
        R.edx = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 70c3c9: movsx edx, word ptr [esp + 0x24]
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70c3ce: movsx eax, bp
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 70c3d1: lea ecx, [edx + eax]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70c3d4: test ecx, ecx
        if (R.zf) { pc = 0x70c454; continue; } // 70c3d6: je 0x70c454
        pc = 0x70c3d8; continue;
      case 0x70c3d8:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 70c3d8: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 70c3db: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 70c3de: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 70c3e1: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 70c3e2: idiv ecx
        R.ebp = ((R.eax >>> 0)) | 0; // 70c3e4: mov ebp, eax
        R.sub(((R.ebp >>> 0) & 0xffff), 0x47, 16); // 70c3e6: cmp bp, 0x47
        if (!R.cLE) { pc = 0x70c4c3; continue; } // 70c3ea: jg 0x70c4c3
        pc = 0x70c3f0; continue;
      case 0x70c3f0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c3f0: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70c3f4: test al, al
        if (R.zf) { pc = 0x70c458; continue; } // 70c3f6: je 0x70c458
        pc = 0x70c3f8; continue;
      case 0x70c3f8:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70c3f8: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70c3fe: test ecx, ecx
        if (R.zf) { pc = 0x70c458; continue; } // 70c400: je 0x70c458
        pc = 0x70c402; continue;
      case 0x70c402:
        R.push((R.edi >>> 0)); // 70c402: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70c403: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70c408: cmp ax, 1
        if (!R.zf) { pc = 0x70c458; continue; } // 70c40c: jne 0x70c458
        pc = 0x70c40e; continue;
      case 0x70c40e:
        R.eax = (((R.m.u8(((R.edi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 70c40e: movsx eax, byte ptr [edi + 0x17]
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x15e, 16)); // 70c412: add word ptr [edi + 0x35], 0x15e
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 70c418: lea eax, [eax + eax*4]
        R.ecx = (((R.eax * 4 + 0x32) | 0)) | 0; // 70c41b: lea ecx, [eax*4 + 0x32]
        R.push((R.ecx >>> 0)); // 70c422: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c423: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c428: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70c42b: test eax, eax
        if (!R.zf) { pc = 0x70c4b5; continue; } // 70c42d: jne 0x70c4b5
        pc = 0x70c433; continue;
      case 0x70c433:
        R.push(0x4); // 70c433: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c435: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c43a: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 70c43d: mov ecx, edi
        R.push((R.eax >>> 0)); // 70c43f: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 70c440: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70c445: test al, al
        if (R.zf) { pc = 0x70c4b5; continue; } // 70c447: je 0x70c4b5
        pc = 0x70c449; continue;
      case 0x70c449:
        R.push(0x0); // 70c449: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 70c44b: mov ecx, edi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 70c44d: call 0x6eecb0
        pc = 0x70c4b5; continue; // 70c452: jmp 0x70c4b5
      case 0x70c454:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 70c454: xor ebp, ebp
        pc = 0x70c3f0; continue; // 70c456: jmp 0x70c3f0
      case 0x70c458:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c458: mov bl, byte ptr [esp + 0x12]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70c45c: test bl, bl
        if (R.zf) { pc = 0x70c4b9; continue; } // 70c45e: je 0x70c4b9
        pc = 0x70c460; continue;
      case 0x70c460:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70c460: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70c466: test ecx, ecx
        if (R.zf) { pc = 0x70c4b9; continue; } // 70c468: je 0x70c4b9
        pc = 0x70c46a; continue;
      case 0x70c46a:
        R.push((R.edi >>> 0)); // 70c46a: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70c46b: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70c470: cmp ax, 1
        if (!R.zf) { pc = 0x70c4b9; continue; } // 70c474: jne 0x70c4b9
        pc = 0x70c476; continue;
      case 0x70c476:
        R.eax = (((R.m.u8(((R.edi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 70c476: movsx eax, byte ptr [edi + 0x17]
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x258, 16)); // 70c47a: add word ptr [edi + 0x35], 0x258
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 70c480: inc eax
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 70c481: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 70c484: shl edx, 2
        R.push((R.edx >>> 0)); // 70c487: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c488: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c48d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70c490: test eax, eax
        if (!R.zf) { pc = 0x70c4b9; continue; } // 70c492: jne 0x70c4b9
        pc = 0x70c494; continue;
      case 0x70c494:
        R.push(0x7); // 70c494: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c496: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c49b: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 70c49e: mov ecx, edi
        R.push((R.eax >>> 0)); // 70c4a0: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 70c4a1: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70c4a6: test al, al
        if (R.zf) { pc = 0x70c4b9; continue; } // 70c4a8: je 0x70c4b9
        pc = 0x70c4aa; continue;
      case 0x70c4aa:
        R.push(0x0); // 70c4aa: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 70c4ac: mov ecx, edi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 70c4ae: call 0x6eecb0
        pc = 0x70c4b9; continue; // 70c4b3: jmp 0x70c4b9
      case 0x70c4b5:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c4b5: mov bl, byte ptr [esp + 0x12]
        pc = 0x70c4b9; continue;
      case 0x70c4b9:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x47, 16); // 70c4b9: cmp bp, 0x47
        if (R.cLE) { pc = 0x70ce31; continue; } // 70c4bd: jle 0x70ce31
        pc = 0x70c4c3; continue;
      case 0x70c4c3:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c4c3: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70c4c9: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 70c4ce: cmp al, 0xff
        if (!R.zf) { pc = 0x70c59b; continue; } // 70c4d0: jne 0x70c59b
        pc = 0x70c4d6; continue;
      case 0x70c4d6:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c4d6: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6d4250, { n: 0, thisEcx: true, calleeClean: false }); // 70c4dc: call 0x6d4250
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70c4e1: test al, al
        if (R.zf) { pc = 0x70c4f2; continue; } // 70c4e3: je 0x70c4f2
        pc = 0x70c4e5; continue;
      case 0x70c4e5:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c4e5: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x1a8) | 0) >>> 0, 0x1); // 70c4eb: mov byte ptr [eax + 0x1a8], 1
        pc = 0x70c4f2; continue;
      case 0x70c4f2:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70c4f2: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70c4f8: test ecx, ecx
        if (R.zf) { pc = 0x70c59b; continue; } // 70c4fa: je 0x70c59b
        pc = 0x70c500; continue;
      case 0x70c500:
        R.push((R.edi >>> 0)); // 70c500: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70c501: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70c506: cmp ax, 1
        if (!R.zf) { pc = 0x70c59b; continue; } // 70c50a: jne 0x70c59b
        pc = 0x70c510; continue;
      case 0x70c510:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c510: mov al, byte ptr [edi + 0xf]
        R.ecx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 70c513: mov ecx, dword ptr [edi + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70c516: inc al
        R.m.w8(((R.edi + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70c518: mov byte ptr [edi + 0xf], al
        R.edx = (((R.m.u8(((R.ecx + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 70c51b: movsx edx, byte ptr [ecx + 0x58]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 70c51f: inc edx
        R.push((R.edx >>> 0)); // 70c520: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c521: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c526: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70c529: test eax, eax
        if (R.zf) { pc = 0x70c580; continue; } // 70c52b: je 0x70c580
        pc = 0x70c52d; continue;
      case 0x70c52d:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 70c52d: mov eax, dword ptr [edi + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 70c530: movsx ecx, byte ptr [eax + 0x5a]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 70c534: inc ecx
        R.push((R.ecx >>> 0)); // 70c535: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c536: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c53b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70c53e: test eax, eax
        if (R.zf) { pc = 0x70c580; continue; } // 70c540: je 0x70c580
        pc = 0x70c542; continue;
      case 0x70c542:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 70c542: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c544: mov al, byte ptr [edi + 0xf]
        R.edx = ((R.eax >>> 0)) | 0; // 70c547: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 70c549: imul edx, eax
        R.push((R.edx >>> 0)); // 70c54c: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c54d: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c552: mov cl, byte ptr [esi + 0xf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c555: add esp, 4
        R.edx = ((R.ecx >>> 0)) | 0; // 70c558: mov edx, ecx
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70c55a: movsx ebx, al
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 70c55d: and edx, 0xff
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 70c563: cmp ebx, edx
        if (!R.cL) { pc = 0x70c569; continue; } // 70c565: jge 0x70c569
        pc = 0x70c567; continue;
      case 0x70c567:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 70c567: mov al, cl
        pc = 0x70c569; continue;
      case 0x70c569:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x100) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c569: mov cl, byte ptr [edi + 0x100]
        R.push(0x0); // 70c56f: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70c571: add cl, al
        R.m.w8(((R.edi + 0x100) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70c573: mov byte ptr [edi + 0x100], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 70c579: mov ecx, edi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 70c57b: call 0x6eecb0
        pc = 0x70c580; continue;
      case 0x70c580:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 70c580: add word ptr [edi + 0x35], 0xfe0c
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c586: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70c58a: mov ax, word ptr [edi + 0x35]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70c58e: test cl, cl
        if (R.zf) { pc = 0x70c59b; continue; } // 70c590: je 0x70c59b
        pc = 0x70c592; continue;
      case 0x70c592:
        R.eax = (R.add((R.eax >>> 0), 0xfffffda8, 32)) | 0; // 70c592: add eax, 0xfffffda8
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 70c597: mov word ptr [edi + 0x35], ax
        pc = 0x70c59b; continue;
      case 0x70c59b:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70c59b: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70c5a1: test ecx, ecx
        if (R.zf) { pc = 0x70c5f8; continue; } // 70c5a3: je 0x70c5f8
        pc = 0x70c5a5; continue;
      case 0x70c5a5:
        R.push((R.edi >>> 0)); // 70c5a5: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70c5a6: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70c5ab: cmp ax, 1
        if (!R.zf) { pc = 0x70c5f8; continue; } // 70c5af: jne 0x70c5f8
        pc = 0x70c5b1; continue;
      case 0x70c5b1:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 70c5b1: cmp edi, esi
        if (R.zf) { pc = 0x70c5f8; continue; } // 70c5b3: je 0x70c5f8
        pc = 0x70c5b5; continue;
      case 0x70c5b5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c5b5: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70c5b9: test al, al
        if (!R.zf) { pc = 0x70c5f8; continue; } // 70c5bb: jne 0x70c5f8
        pc = 0x70c5bd; continue;
      case 0x70c5bd:
        R.push(0x32); // 70c5bd: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c5bf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c5c4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70c5c7: test eax, eax
        if (!R.zf) { pc = 0x70c5f8; continue; } // 70c5c9: jne 0x70c5f8
        pc = 0x70c5cb; continue;
      case 0x70c5cb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c5cb: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70c5cf: test al, al
        if (!R.zf) { pc = 0x70c5f8; continue; } // 70c5d1: jne 0x70c5f8
        pc = 0x70c5d3; continue;
      case 0x70c5d3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c5d3: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c5d6: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c5d9: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70c5df: push 0
        R.push(0xffffffff); // 70c5e1: push -1
        R.push(0xffffffff); // 70c5e3: push -1
        R.push((R.ecx >>> 0)); // 70c5e5: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70c5e6: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70c5ec: push edx
        R.push((R.eax >>> 0)); // 70c5ed: push eax
        R.push(0x20d6); // 70c5ee: push 0x20d6
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c5f3: call 0x6d6f70
        pc = 0x70c5f8; continue;
      case 0x70c5f8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c5f8: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c5fb: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c5fe: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70c604: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70c606: test cl, cl
        R.push(0xffffffff); // 70c608: push -1
        R.push(0xffffffff); // 70c60a: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70c60c: sete cl
        R.push((R.ecx >>> 0)); // 70c60f: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70c610: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70c616: push edx
        R.push((R.eax >>> 0)); // 70c617: push eax
        R.push(0x1fff); // 70c618: push 0x1fff
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c61d: call 0x6d6f70
        R.push(0x3); // 70c622: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c624: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c629: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70c62c: test eax, eax
        if (R.zf) { pc = 0x70c725; continue; } // 70c62e: je 0x70c725
        pc = 0x70c634; continue;
      case 0x70c634:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c634: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70c63a: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 70c63f: cmp al, 0xff
        if (R.cLE) { pc = 0x70c725; continue; } // 70c641: jle 0x70c725
        pc = 0x70c647; continue;
      case 0x70c647:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c647: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c64a: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70c650: test cl, cl
        R.push(0x0); // 70c652: push 0
        R.push(0xffffffff); // 70c654: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70c656: sete cl
        R.push(0xffffffff); // 70c659: push -1
        R.push((R.ecx >>> 0)); // 70c65b: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70c65c: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70c662: push -1
        R.push((R.eax >>> 0)); // 70c664: push eax
        R.push(0x20ed); // 70c665: push 0x20ed
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c66a: call 0x6d6f70
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c66f: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70c675: call 0x6bba50
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c67a: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 70c680: mov bl, al
        R.call(0x6bac40, { n: 0, thisEcx: true, calleeClean: false }); // 70c682: call 0x6bac40
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c687: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 70c68a: cmp bl, cl
        if (!R.zf) { pc = 0x70c6e3; continue; } // 70c68c: jne 0x70c6e3
        pc = 0x70c68e; continue;
      case 0x70c68e:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c68e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70c694: push 0
        R.push(0xffffffff); // 70c696: push -1
        R.push(0xffffffff); // 70c698: push -1
        R.push((R.ecx >>> 0)); // 70c69a: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70c69b: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70c6a1: push -1
        R.push((R.eax >>> 0)); // 70c6a3: push eax
        R.push(0x20df); // 70c6a4: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c6a9: call 0x6d6f70
        R.edx = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 70c6ae: movsx edx, byte ptr [esp + 0x10]
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 70c6b3: movsx eax, byte ptr [esp + 0x11]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 70c6b8: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 70c6ba: add eax, 3
        R.push((R.eax >>> 0)); // 70c6bd: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c6be: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c6c3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70c6c6: test eax, eax
        if (R.cLE) { pc = 0x70c814; continue; } // 70c6c8: jle 0x70c814
        pc = 0x70c6ce; continue;
      case 0x70c6ce:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c6ce: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c6d1: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70c6d7: push 0
        R.push(0xffffffff); // 70c6d9: push -1
        R.push(0xffffffff); // 70c6db: push -1
        R.push((R.ecx >>> 0)); // 70c6dd: push ecx
        pc = 0x70c801; continue; // 70c6de: jmp 0x70c801
      case 0x70c6e3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c6e3: mov al, byte ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c6e7: mov cl, byte ptr [esp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 70c6eb: cmp al, cl
        if (R.zf) { pc = 0x70c6fe; continue; } // 70c6ed: je 0x70c6fe
        pc = 0x70c6ef; continue;
      case 0x70c6ef:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70c6ef: movsx edx, al
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70c6f2: movsx eax, cl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 70c6f5: dec edx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 70c6f6: cmp edx, eax
        if (!R.zf) { pc = 0x70c863; continue; } // 70c6f8: jne 0x70c863
        pc = 0x70c6fe; continue;
      case 0x70c6fe:
        R.push(0x28); // 70c6fe: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c700: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c705: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70c708: test eax, eax
        if (!R.zf) { pc = 0x70c863; continue; } // 70c70a: jne 0x70c863
        pc = 0x70c710; continue;
      case 0x70c710:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c710: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c713: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70c719: push 0
        R.push(0xffffffff); // 70c71b: push -1
        R.push(0xffffffff); // 70c71d: push -1
        R.push((R.ecx >>> 0)); // 70c71f: push ecx
        pc = 0x70c850; continue; // 70c720: jmp 0x70c850
      case 0x70c725:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c725: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70c72b: call 0x6bba50
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c730: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c733: mov cl, byte ptr [esi + 0x2e]
        R.push(0x0); // 70c736: push 0
        R.push(0xffffffff); // 70c738: push -1
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 70c73a: cmp al, 0xff
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c73c: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 70c742: push -1
        R.push((R.edx >>> 0)); // 70c744: push edx
        R.push((R.ecx >>> 0)); // 70c745: push ecx
        R.push((R.eax >>> 0)); // 70c746: push eax
        if (R.cLE) { pc = 0x70c750; continue; } // 70c747: jle 0x70c750
        pc = 0x70c749; continue;
      case 0x70c749:
        R.push(0x20fa); // 70c749: push 0x20fa
        pc = 0x70c755; continue; // 70c74e: jmp 0x70c755
      case 0x70c750:
        R.push(0x1fcd); // 70c750: push 0x1fcd
        pc = 0x70c755; continue;
      case 0x70c755:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70c755: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c75b: call 0x6d6f70
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c760: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70c766: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 70c76b: cmp al, 0xff
        if (R.cLE) { pc = 0x70c88a; continue; } // 70c76d: jle 0x70c88a
        pc = 0x70c773; continue;
      case 0x70c773:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c773: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c776: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70c77c: push 0
        R.push(0xffffffff); // 70c77e: push -1
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70c780: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70c786: push -1
        R.push((R.edx >>> 0)); // 70c788: push edx
        R.push(0xffffffff); // 70c789: push -1
        R.push((R.eax >>> 0)); // 70c78b: push eax
        R.push(0x20ed); // 70c78c: push 0x20ed
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c791: call 0x6d6f70
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c796: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70c79c: call 0x6bba50
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c7a1: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 70c7a7: mov bl, al
        R.call(0x6bac40, { n: 0, thisEcx: true, calleeClean: false }); // 70c7a9: call 0x6bac40
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c7ae: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 70c7b1: cmp bl, cl
        if (!R.zf) { pc = 0x70c81b; continue; } // 70c7b3: jne 0x70c81b
        pc = 0x70c7b5; continue;
      case 0x70c7b5:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c7b5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70c7bb: push 0
        R.push(0xffffffff); // 70c7bd: push -1
        R.push(0xffffffff); // 70c7bf: push -1
        R.push((R.ecx >>> 0)); // 70c7c1: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70c7c2: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70c7c8: push -1
        R.push((R.eax >>> 0)); // 70c7ca: push eax
        R.push(0x20df); // 70c7cb: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c7d0: call 0x6d6f70
        R.eax = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 70c7d5: movsx eax, byte ptr [esp + 0x10]
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 70c7da: movsx ecx, byte ptr [esp + 0x11]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 70c7df: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), 0x3, 32)) | 0; // 70c7e1: add ecx, 3
        R.push((R.ecx >>> 0)); // 70c7e4: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c7e5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c7ea: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70c7ed: test eax, eax
        if (R.cLE) { pc = 0x70c814; continue; } // 70c7ef: jle 0x70c814
        pc = 0x70c7f1; continue;
      case 0x70c7f1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c7f1: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c7f4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70c7fa: push 0
        R.push(0xffffffff); // 70c7fc: push -1
        R.push(0xffffffff); // 70c7fe: push -1
        R.push((R.edx >>> 0)); // 70c800: push edx
        pc = 0x70c801; continue;
      case 0x70c801:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70c801: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70c807: push -1
        R.push((R.eax >>> 0)); // 70c809: push eax
        R.push(0x20d9); // 70c80a: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c80f: call 0x6d6f70
        pc = 0x70c814; continue;
      case 0x70c814:
        R.push(0x40400000); // 70c814: push 0x40400000
        pc = 0x70c868; continue; // 70c819: jmp 0x70c868
      case 0x70c81b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c81b: mov al, byte ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c81f: mov cl, byte ptr [esp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 70c823: cmp al, cl
        if (R.zf) { pc = 0x70c832; continue; } // 70c825: je 0x70c832
        pc = 0x70c827; continue;
      case 0x70c827:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70c827: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70c82a: movsx ecx, cl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 70c82d: dec eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 70c82e: cmp eax, ecx
        if (!R.zf) { pc = 0x70c863; continue; } // 70c830: jne 0x70c863
        pc = 0x70c832; continue;
      case 0x70c832:
        R.push(0x28); // 70c832: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70c834: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70c839: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70c83c: test eax, eax
        if (!R.zf) { pc = 0x70c863; continue; } // 70c83e: jne 0x70c863
        pc = 0x70c840; continue;
      case 0x70c840:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c840: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c843: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70c849: push 0
        R.push(0xffffffff); // 70c84b: push -1
        R.push(0xffffffff); // 70c84d: push -1
        R.push((R.edx >>> 0)); // 70c84f: push edx
        pc = 0x70c850; continue;
      case 0x70c850:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70c850: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70c856: push -1
        R.push((R.eax >>> 0)); // 70c858: push eax
        R.push(0x20d9); // 70c859: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c85e: call 0x6d6f70
        pc = 0x70c863; continue;
      case 0x70c863:
        R.push(0x3fb9999a); // 70c863: push 0x3fb9999a
        pc = 0x70c868; continue;
      case 0x70c868:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c868: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 70c86e: push esi
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 70c86f: call 0x6bb8d0
        R.push(0x0); // 70c874: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 70c876: mov ecx, esi
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 70c878: call 0x716e10
        R.edi = (R.pop()) | 0; // 70c87d: pop edi
        R.esi = (R.pop()) | 0; // 70c87e: pop esi
        R.ebp = (R.pop()) | 0; // 70c87f: pop ebp
        R.ebx = (R.pop()) | 0; // 70c880: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 70c881: add esp, 0x218
        return R.ret(1); // 70c887: ret 4
      case 0x70c88a:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70c88a: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70c890: test ecx, ecx
        if (R.zf) { pc = 0x70c8d3; continue; } // 70c892: je 0x70c8d3
        pc = 0x70c894; continue;
      case 0x70c894:
        R.push((R.edi >>> 0)); // 70c894: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70c895: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70c89a: cmp ax, 1
        if (!R.zf) { pc = 0x70c8d3; continue; } // 70c89e: jne 0x70c8d3
        pc = 0x70c8a0; continue;
      case 0x70c8a0:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 70c8a0: cmp edi, esi
        if (R.zf) { pc = 0x70c8d3; continue; } // 70c8a2: je 0x70c8d3
        pc = 0x70c8a4; continue;
      case 0x70c8a4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c8a4: mov cl, byte ptr [esp + 0x16]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70c8a8: test cl, cl
        if (R.zf) { pc = 0x70c8d3; continue; } // 70c8aa: je 0x70c8d3
        pc = 0x70c8ac; continue;
      case 0x70c8ac:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c8ac: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c8af: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70c8b5: movsx ecx, cl
        R.push((R.ecx >>> 0)); // 70c8b8: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c8b9: mov cl, byte ptr [edi + 0x2e]
        R.push(0xffffffff); // 70c8bc: push -1
        R.push(0xffffffff); // 70c8be: push -1
        R.push((R.edx >>> 0)); // 70c8c0: push edx
        R.push((R.ecx >>> 0)); // 70c8c1: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70c8c2: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70c8c8: push eax
        R.push(0x1fe1); // 70c8c9: push 0x1fe1
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c8ce: call 0x6d6f70
        pc = 0x70c8d3; continue;
      case 0x70c8d3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c8d3: mov cl, byte ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70c8d7: inc cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70c8d9: mov byte ptr [esp + 0x10], cl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c8dd: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c8e3: mov al, byte ptr [ecx + 0x1a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70c8e9: test al, al
        if (R.zf) { pc = 0x70c914; continue; } // 70c8eb: je 0x70c914
        pc = 0x70c8ed; continue;
      case 0x70c8ed:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c8ed: mov al, byte ptr [esi + 0x27]
        R.push(0x0); // 70c8f0: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70c8f2: test al, al
        R.push(0xffffffff); // 70c8f4: push -1
        R.push(0xffffffff); // 70c8f6: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70c8f8: sete dl
        R.push((R.edx >>> 0)); // 70c8fb: push edx
        R.push(0xffffffff); // 70c8fc: push -1
        R.push((R.ecx >>> 0)); // 70c8fe: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70c8ff: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1fd2); // 70c905: push 0x1fd2
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c90a: call 0x6d6f70
        pc = 0x70cc29; continue; // 70c90f: jmp 0x70cc29
      case 0x70c914:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c914: mov al, byte ptr [esp + 0x17]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70c918: test al, al
        if (!R.zf) { pc = 0x70cbc4; continue; } // 70c91a: jne 0x70cbc4
        pc = 0x70c920; continue;
      case 0x70c920:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c920: mov bl, byte ptr [esp + 0x11]
        R.ebp = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 70c924: movsx ebp, byte ptr [esp + 0x10]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70c929: movsx eax, bl
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 70c92c: sub ebp, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 70c92e: mov dword ptr [esp + 0x1c], eax
        R.sub((R.ebp >>> 0), 0x2, 32); // 70c932: cmp ebp, 2
        if (!R.zf) { pc = 0x70c999; continue; } // 70c935: jne 0x70c999
        pc = 0x70c937; continue;
      case 0x70c937:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70c937: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 70c93e: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70c943: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70c945: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70c947: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70c949: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70c94c: add edx, eax
        R.sub((R.edx >>> 0), 0x46, 32); // 70c94e: cmp edx, 0x46
        if (R.cL) { pc = 0x70c95e; continue; } // 70c951: jl 0x70c95e
        pc = 0x70c953; continue;
      case 0x70c953:
        R.sub(R.m.u16(((R.ecx + 0x8ed4) | 0) >>> 0), 0x3de, 16); // 70c953: cmp word ptr [ecx + 0x8ed4], 0x3de
        if (R.zf) { pc = 0x70c963; continue; } // 70c95c: je 0x70c963
        pc = 0x70c95e; continue;
      case 0x70c95e:
        R.sub((R.edx >>> 0), 0x6a, 32); // 70c95e: cmp edx, 0x6a
        if (R.cL) { pc = 0x70c999; continue; } // 70c961: jl 0x70c999
        pc = 0x70c963; continue;
      case 0x70c963:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c963: mov al, byte ptr [esi + 0x27]
        R.push(0x0); // 70c966: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70c968: test al, al
        R.push(0xffffffff); // 70c96a: push -1
        R.push(0xffffffff); // 70c96c: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70c96e: sete dl
        R.push((R.edx >>> 0)); // 70c971: push edx
        R.push(0xffffffff); // 70c972: push -1
        R.push((R.ecx >>> 0)); // 70c974: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70c975: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1fd0); // 70c97b: push 0x1fd0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c980: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c985: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c988: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x3fc66666); // 70c98e: push 0x3fc66666
        R.push((R.eax >>> 0)); // 70c993: push eax
        pc = 0x70cc24; continue; // 70c994: jmp 0x70cc24
      case 0x70c999:
        R.sub((R.ebp >>> 0), 0x1, 32); // 70c999: cmp ebp, 1
        if (R.zf) { pc = 0x70c9a6; continue; } // 70c99c: je 0x70c9a6
        pc = 0x70c99e; continue;
      case 0x70c99e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c99e: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70c9a2: test al, al
        if (R.zf) { pc = 0x70ca08; continue; } // 70c9a4: je 0x70ca08
        pc = 0x70c9a6; continue;
      case 0x70c9a6:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70c9a6: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 70c9ad: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70c9b2: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70c9b4: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70c9b6: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70c9b8: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70c9bb: add edx, eax
        R.sub((R.edx >>> 0), 0x50, 32); // 70c9bd: cmp edx, 0x50
        if (R.cL) { pc = 0x70c9cd; continue; } // 70c9c0: jl 0x70c9cd
        pc = 0x70c9c2; continue;
      case 0x70c9c2:
        R.sub(R.m.u16(((R.ecx + 0x8ed4) | 0) >>> 0), 0x3de, 16); // 70c9c2: cmp word ptr [ecx + 0x8ed4], 0x3de
        if (R.zf) { pc = 0x70c9d2; continue; } // 70c9cb: je 0x70c9d2
        pc = 0x70c9cd; continue;
      case 0x70c9cd:
        R.sub((R.edx >>> 0), 0x6e, 32); // 70c9cd: cmp edx, 0x6e
        if (R.cL) { pc = 0x70ca08; continue; } // 70c9d0: jl 0x70ca08
        pc = 0x70c9d2; continue;
      case 0x70c9d2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c9d2: mov al, byte ptr [esi + 0x27]
        R.push(0x0); // 70c9d5: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70c9d7: test al, al
        R.push(0xffffffff); // 70c9d9: push -1
        R.push(0xffffffff); // 70c9db: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70c9dd: sete dl
        R.push((R.edx >>> 0)); // 70c9e0: push edx
        R.push(0xffffffff); // 70c9e1: push -1
        R.push((R.ecx >>> 0)); // 70c9e3: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70c9e4: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1fd1); // 70c9ea: push 0x1fd1
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c9ef: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70c9f4: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70c9f7: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x3fb9999a); // 70c9fd: push 0x3fb9999a
        R.push((R.eax >>> 0)); // 70ca02: push eax
        pc = 0x70cc24; continue; // 70ca03: jmp 0x70cc24
      case 0x70ca08:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 70ca08: cmp byte ptr [esp + 0x10], bl
        if (!R.zf) { pc = 0x70cb31; continue; } // 70ca0c: jne 0x70cb31
        pc = 0x70ca12; continue;
      case 0x70ca12:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ca12: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ca16: test al, al
        if (!R.zf) { pc = 0x70cb31; continue; } // 70ca18: jne 0x70cb31
        pc = 0x70ca1e; continue;
      case 0x70ca1e:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70ca1e: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 70ca25: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70ca2a: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70ca2c: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70ca2e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70ca30: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70ca33: add edx, eax
        R.sub((R.edx >>> 0), 0x46, 32); // 70ca35: cmp edx, 0x46
        if (R.cL) { pc = 0x70cb31; continue; } // 70ca38: jl 0x70cb31
        pc = 0x70ca3e; continue;
      case 0x70ca3e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ca3e: mov al, byte ptr [esi + 0x27]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0xff); // 70ca41: mov byte ptr [esp + 0x12], 0xff
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ca46: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70ca48: sete dl
        R.push((R.edx >>> 0)); // 70ca4b: push edx
        R.call(0x6cbbb0, { n: 1, thisEcx: true, calleeClean: true }); // 70ca4c: call 0x6cbbb0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ca51: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 70ca57: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ca59: mov al, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 70ca5c: push eax
        R.call(0x6cbbb0, { n: 1, thisEcx: true, calleeClean: true }); // 70ca5d: call 0x6cbbb0
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 70ca62: cmp bl, al
        if (!R.cL) { pc = 0x70ca7d; continue; } // 70ca64: jge 0x70ca7d
        pc = 0x70ca66; continue;
      case 0x70ca66:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ca66: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ca69: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ca6b: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70ca71: sete cl
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70ca74: movsx edx, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ca77: mov bl, byte ptr [edx + eax + 4]
        pc = 0x70ca81; continue; // 70ca7b: jmp 0x70ca81
      case 0x70ca7d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ca7d: mov bl, byte ptr [esp + 0x12]
        pc = 0x70ca81; continue;
      case 0x70ca81:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ca81: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (0x2e8ba2e9) | 0; // 70ca87: mov eax, 0x2e8ba2e9
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70ca8c: movsx edx, word ptr [ecx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70ca93: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70ca95: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70ca97: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70ca99: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70ca9c: add edx, eax
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 70ca9e: cmp bl, 0xff
        if (!R.zf) { pc = 0x70cad1; continue; } // 70caa1: jne 0x70cad1
        pc = 0x70caa3; continue;
      case 0x70caa3:
        R.sub(((R.edx >>> 0) & 0xffff), 0x55, 16); // 70caa3: cmp dx, 0x55
        if (R.cL) { pc = 0x70caaf; continue; } // 70caa7: jl 0x70caaf
        pc = 0x70caa9; continue;
      case 0x70caa9:
        R.sub(((R.edx >>> 0) & 0xffff), 0x5a, 16); // 70caa9: cmp dx, 0x5a
        if (R.cL) { pc = 0x70cab5; continue; } // 70caad: jl 0x70cab5
        pc = 0x70caaf; continue;
      case 0x70caaf:
        R.sub(((R.edx >>> 0) & 0xffff), 0x73, 16); // 70caaf: cmp dx, 0x73
        if (R.cL) { pc = 0x70cac5; continue; } // 70cab3: jl 0x70cac5
        pc = 0x70cab5; continue;
      case 0x70cab5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cab5: mov dl, byte ptr [esi + 0x27]
        R.push(0x3fb9999a); // 70cab8: push 0x3fb9999a
        R.ebp = (0x1fd8) | 0; // 70cabd: mov ebp, 0x1fd8
        R.push((R.edx >>> 0)); // 70cac2: push edx
        pc = 0x70cb01; continue; // 70cac3: jmp 0x70cb01
      case 0x70cac5:
        R.ebp = (0x1fd6) | 0; // 70cac5: mov ebp, 0x1fd6
        R.push(0x3faccccd); // 70caca: push 0x3faccccd
        pc = 0x70cafd; continue; // 70cacf: jmp 0x70cafd
      case 0x70cad1:
        R.sub(((R.edx >>> 0) & 0xffff), 0x55, 16); // 70cad1: cmp dx, 0x55
        if (R.cL) { pc = 0x70cadd; continue; } // 70cad5: jl 0x70cadd
        pc = 0x70cad7; continue;
      case 0x70cad7:
        R.sub(((R.edx >>> 0) & 0xffff), 0x5a, 16); // 70cad7: cmp dx, 0x5a
        if (R.cL) { pc = 0x70cae3; continue; } // 70cadb: jl 0x70cae3
        pc = 0x70cadd; continue;
      case 0x70cadd:
        R.sub(((R.edx >>> 0) & 0xffff), 0x73, 16); // 70cadd: cmp dx, 0x73
        if (R.cL) { pc = 0x70caf3; continue; } // 70cae1: jl 0x70caf3
        pc = 0x70cae3; continue;
      case 0x70cae3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cae3: mov dl, byte ptr [esi + 0x27]
        R.push(0x3fd33333); // 70cae6: push 0x3fd33333
        R.ebp = (0x1fd9) | 0; // 70caeb: mov ebp, 0x1fd9
        R.push((R.edx >>> 0)); // 70caf0: push edx
        pc = 0x70cb01; continue; // 70caf1: jmp 0x70cb01
      case 0x70caf3:
        R.ebp = (0x1fd7) | 0; // 70caf3: mov ebp, 0x1fd7
        R.push(0x3fb33333); // 70caf8: push 0x3fb33333
        pc = 0x70cafd; continue;
      case 0x70cafd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cafd: mov al, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 70cb00: push eax
        pc = 0x70cb01; continue;
      case 0x70cb01:
        R.call(0x6bb950, { n: 2, thisEcx: true, calleeClean: true }); // 70cb01: call 0x6bb950
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cb06: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cb09: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70cb0f: movsx ecx, bl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70cb12: test dl, dl
        R.push((R.ecx >>> 0)); // 70cb14: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70cb15: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70cb1b: push -1
        R.push(0xffffffff); // 70cb1d: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70cb1f: sete dl
        R.push((R.edx >>> 0)); // 70cb22: push edx
        R.push(0xffffffff); // 70cb23: push -1
        R.push((R.eax >>> 0)); // 70cb25: push eax
        R.push((R.ebp >>> 0)); // 70cb26: push ebp
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70cb27: call 0x6d6f70
        pc = 0x70cc29; continue; // 70cb2c: jmp 0x70cc29
      case 0x70cb31:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 70cb31: test ebp, ebp
        if (!R.cL) { pc = 0x70cbc4; continue; } // 70cb33: jge 0x70cbc4
        pc = 0x70cb39; continue;
      case 0x70cb39:
        R.sub((R.ebp >>> 0), 0xfffffffd, 32); // 70cb39: cmp ebp, -3
        if (R.cLE) { pc = 0x70cbc4; continue; } // 70cb3c: jle 0x70cbc4
        pc = 0x70cb42; continue;
      case 0x70cb42:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70cb42: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 70cb49: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70cb4e: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70cb50: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70cb52: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70cb54: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70cb57: add edx, eax
        R.sub((R.edx >>> 0), 0x50, 32); // 70cb59: cmp edx, 0x50
        if (!R.cL) { pc = 0x70cb86; continue; } // 70cb5c: jge 0x70cb86
        pc = 0x70cb5e; continue;
      case 0x70cb5e:
        R.sub((R.edx >>> 0), 0x46, 32); // 70cb5e: cmp edx, 0x46
        if (R.cL) { pc = 0x70cb6a; continue; } // 70cb61: jl 0x70cb6a
        pc = 0x70cb63; continue;
      case 0x70cb63:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0x1, 8); // 70cb63: cmp byte ptr [esp + 0x10], 1
        if (R.zf) { pc = 0x70cb86; continue; } // 70cb68: je 0x70cb86
        pc = 0x70cb6a; continue;
      case 0x70cb6a:
        R.sub((R.edx >>> 0), 0x3c, 32); // 70cb6a: cmp edx, 0x3c
        if (R.cL) { pc = 0x70cbc4; continue; } // 70cb6d: jl 0x70cbc4
        pc = 0x70cb6f; continue;
      case 0x70cb6f:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0x1, 8); // 70cb6f: cmp byte ptr [esp + 0x10], 1
        if (!R.zf) { pc = 0x70cbc4; continue; } // 70cb74: jne 0x70cbc4
        pc = 0x70cb76; continue;
      case 0x70cb76:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 70cb76: mov ebp, dword ptr [esp + 0x1c]
        R.eax = (0x1) | 0; // 70cb7a: mov eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 70cb7f: sub eax, ebp
        R.sub((R.eax >>> 0), 0xfffffffe, 32); // 70cb81: cmp eax, -2
        if (!R.zf) { pc = 0x70cbc4; continue; } // 70cb84: jne 0x70cbc4
        pc = 0x70cb86; continue;
      case 0x70cb86:
        R.sub(((R.edx >>> 0) & 0xffff), 0x55, 16); // 70cb86: cmp dx, 0x55
        if (R.cL) { pc = 0x70cb92; continue; } // 70cb8a: jl 0x70cb92
        pc = 0x70cb8c; continue;
      case 0x70cb8c:
        R.sub(((R.edx >>> 0) & 0xffff), 0x5a, 16); // 70cb8c: cmp dx, 0x5a
        if (R.cL) { pc = 0x70cb98; continue; } // 70cb90: jl 0x70cb98
        pc = 0x70cb92; continue;
      case 0x70cb92:
        R.sub(((R.edx >>> 0) & 0xffff), 0x73, 16); // 70cb92: cmp dx, 0x73
        if (R.cL) { pc = 0x70cb9f; continue; } // 70cb96: jl 0x70cb9f
        pc = 0x70cb98; continue;
      case 0x70cb98:
        R.eax = (0x1fdb) | 0; // 70cb98: mov eax, 0x1fdb
        pc = 0x70cba4; continue; // 70cb9d: jmp 0x70cba4
      case 0x70cb9f:
        R.eax = (0x1fda) | 0; // 70cb9f: mov eax, 0x1fda
        pc = 0x70cba4; continue;
      case 0x70cba4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cba4: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 70cba7: push 0
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70cba9: test dl, dl
        R.push(0xffffffff); // 70cbab: push -1
        R.push(0xffffffff); // 70cbad: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70cbaf: sete dl
        R.push((R.edx >>> 0)); // 70cbb2: push edx
        R.push(0xffffffff); // 70cbb3: push -1
        R.push((R.ecx >>> 0)); // 70cbb5: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70cbb6: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push((R.eax >>> 0)); // 70cbbc: push eax
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70cbbd: call 0x6d6f70
        pc = 0x70cc29; continue; // 70cbc2: jmp 0x70cc29
      case 0x70cbc4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cbc4: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70cbc8: test al, al
        if (R.zf) { pc = 0x70cc1b; continue; } // 70cbca: je 0x70cc1b
        pc = 0x70cbcc; continue;
      case 0x70cbcc:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70cbcc: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 70cbd3: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70cbd8: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70cbda: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70cbdc: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70cbde: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70cbe1: add edx, eax
        R.sub((R.edx >>> 0), 0x50, 32); // 70cbe3: cmp edx, 0x50
        if (!R.cL) { pc = 0x70cc1b; continue; } // 70cbe6: jge 0x70cc1b
        pc = 0x70cbe8; continue;
      case 0x70cbe8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cbe8: mov al, byte ptr [esi + 0x27]
        R.push(0x0); // 70cbeb: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70cbed: test al, al
        R.push(0xffffffff); // 70cbef: push -1
        R.push(0xffffffff); // 70cbf1: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70cbf3: sete dl
        R.push((R.edx >>> 0)); // 70cbf6: push edx
        R.push(0xffffffff); // 70cbf7: push -1
        R.push((R.ecx >>> 0)); // 70cbf9: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70cbfa: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1fdc); // 70cc00: push 0x1fdc
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70cc05: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cc0a: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cc0d: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x3fb9999a); // 70cc13: push 0x3fb9999a
        R.push((R.eax >>> 0)); // 70cc18: push eax
        pc = 0x70cc24; continue; // 70cc19: jmp 0x70cc24
      case 0x70cc1b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cc1b: mov dl, byte ptr [esi + 0x27]
        R.push(0x3fa00000); // 70cc1e: push 0x3fa00000
        R.push((R.edx >>> 0)); // 70cc23: push edx
        pc = 0x70cc24; continue;
      case 0x70cc24:
        R.call(0x6bb950, { n: 2, thisEcx: true, calleeClean: true }); // 70cc24: call 0x6bb950
        pc = 0x70cc29; continue;
      case 0x70cc29:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70cc29: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70cc2f: test ecx, ecx
        if (R.zf) { pc = 0x70cc78; continue; } // 70cc31: je 0x70cc78
        pc = 0x70cc33; continue;
      case 0x70cc33:
        R.push((R.edi >>> 0)); // 70cc33: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70cc34: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70cc39: cmp ax, 1
        if (!R.zf) { pc = 0x70cc78; continue; } // 70cc3d: jne 0x70cc78
        pc = 0x70cc3f; continue;
      case 0x70cc3f:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 70cc3f: cmp edi, esi
        if (R.zf) { pc = 0x70cc78; continue; } // 70cc41: je 0x70cc78
        pc = 0x70cc43; continue;
      case 0x70cc43:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cc43: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70cc47: test al, al
        if (R.zf) { pc = 0x70cc78; continue; } // 70cc49: je 0x70cc78
        pc = 0x70cc4b; continue;
      case 0x70cc4b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cc4b: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70cc4f: test al, al
        if (!R.zf) { pc = 0x70cc78; continue; } // 70cc51: jne 0x70cc78
        pc = 0x70cc53; continue;
      case 0x70cc53:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cc53: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cc56: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cc59: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70cc5f: push 0
        R.push(0xffffffff); // 70cc61: push -1
        R.push(0xffffffff); // 70cc63: push -1
        R.push((R.ecx >>> 0)); // 70cc65: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70cc66: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70cc6c: push edx
        R.push((R.eax >>> 0)); // 70cc6d: push eax
        R.push(0x20d5); // 70cc6e: push 0x20d5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70cc73: call 0x6d6f70
        pc = 0x70cc78; continue;
      case 0x70cc78:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cc78: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x3fd9999a); // 70cc7e: push 0x3fd9999a
        R.push((R.esi >>> 0)); // 70cc83: push esi
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 70cc84: call 0x6bb8d0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cc89: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cc8c: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70cc92: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70cc94: sete al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70cc97: movsx eax, al
        R.push(0x5); // 70cc9a: push 5
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 70cc9c: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 70cc9f: lea eax, [eax + eax*8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 2 + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cca2: mov bl, byte ptr [ecx + eax*2 + 0xf5bd]
        R.eax = (((R.ecx + R.eax * 2 + 0xf5bd) | 0)) | 0; // 70cca9: lea eax, [ecx + eax*2 + 0xf5bd]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70ccb0: inc bl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 70ccb2: mov byte ptr [eax], bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70ccb4: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ccb9: mov cl, byte ptr [esp + 0x14]
        R.edx = ((R.eax >>> 0)) | 0; // 70ccbd: mov edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ccbf: mov al, byte ptr [esp + 0x15]
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 70ccc3: add edx, 2
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70ccc6: movsx edi, cl
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70ccc9: movsx ebx, al
        R.edi = (R.sub((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 70cccc: sub edi, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70ccce: add esp, 4
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 70ccd1: cmp edi, edx
        if (R.cLE) { pc = 0x70cd41; continue; } // 70ccd3: jle 0x70cd41
        pc = 0x70ccd5; continue;
      case 0x70ccd5:
        R.push(0x7); // 70ccd5: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70ccd7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70ccdc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70ccdf: test eax, eax
        if (!R.zf) { pc = 0x70cd39; continue; } // 70cce1: jne 0x70cd39
        pc = 0x70cce3; continue;
      case 0x70cce3:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cce3: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cce9: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70ccec: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 70ccee: mov edx, dword ptr [eax + 0x4792]
        if (!R.zf) { pc = 0x70ccfb; continue; } // 70ccf4: jne 0x70ccfb
        pc = 0x70ccf6; continue;
      case 0x70ccf6:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 70ccf6: mov edx, dword ptr [edx + 0x20]
        pc = 0x70ccfe; continue; // 70ccf9: jmp 0x70ccfe
      case 0x70ccfb:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 70ccfb: mov edx, dword ptr [edx + 0x1c]
        pc = 0x70ccfe; continue;
      case 0x70ccfe:
        R.edi = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 70ccfe: mov edi, dword ptr [edx + 0x53]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 70cd01: test edi, edi
        if (R.zf) { pc = 0x70cd39; continue; } // 70cd03: je 0x70cd39
        pc = 0x70cd05; continue;
      case 0x70cd05:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 70cd05: mov edx, dword ptr [eax + 0x4792]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70cd0b: test cl, cl
        if (!R.zf) { pc = 0x70cd14; continue; } // 70cd0d: jne 0x70cd14
        pc = 0x70cd0f; continue;
      case 0x70cd0f:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 70cd0f: mov edx, dword ptr [edx + 0x20]
        pc = 0x70cd17; continue; // 70cd12: jmp 0x70cd17
      case 0x70cd14:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 70cd14: mov edx, dword ptr [edx + 0x1c]
        pc = 0x70cd17; continue;
      case 0x70cd17:
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 70cd17: mov edx, dword ptr [edx + 0x53]
        R.sub(R.m.u8(((R.edx + 0x77) | 0) >>> 0), 0x8, 8); // 70cd1a: cmp byte ptr [edx + 0x77], 8
        if (!R.zf) { pc = 0x70cd39; continue; } // 70cd1e: jne 0x70cd39
        pc = 0x70cd20; continue;
      case 0x70cd20:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70cd20: test cl, cl
        R.push(0x0); // 70cd22: push 0
        R.push(0xffffffff); // 70cd24: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70cd26: sete cl
        R.push(0xffffffff); // 70cd29: push -1
        R.push((R.ecx >>> 0)); // 70cd2b: push ecx
        R.push(0xffffffff); // 70cd2c: push -1
        R.push((R.eax >>> 0)); // 70cd2e: push eax
        R.push(0x2117); // 70cd2f: push 0x2117
        pc = 0x70cde0; continue; // 70cd34: jmp 0x70cde0
      case 0x70cd39:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cd39: mov al, byte ptr [esp + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cd3d: mov cl, byte ptr [esp + 0x10]
        pc = 0x70cd41; continue;
      case 0x70cd41:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 70cd41: cmp cl, al
        if (R.zf) { pc = 0x70cd5c; continue; } // 70cd43: je 0x70cd5c
        pc = 0x70cd45; continue;
      case 0x70cd45:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70cd45: movsx edx, cl
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70cd48: movsx eax, al
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 70cd4b: dec edx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 70cd4c: cmp edx, eax
        if (R.zf) { pc = 0x70cd5c; continue; } // 70cd4e: je 0x70cd5c
        pc = 0x70cd50; continue;
      case 0x70cd50:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cd50: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70cd54: test al, al
        if (R.zf) { pc = 0x70cdeb; continue; } // 70cd56: je 0x70cdeb
        pc = 0x70cd5c; continue;
      case 0x70cd5c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cd5c: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (0x2e8ba2e9) | 0; // 70cd62: mov eax, 0x2e8ba2e9
        R.ecx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70cd67: movsx ecx, word ptr [ecx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70cd6e: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70cd70: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70cd72: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70cd74: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70cd77: add edx, eax
        R.push((R.edx >>> 0)); // 70cd79: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70cd7a: call 0x90cfc0
        R.push(0x78); // 70cd7f: push 0x78
        R.edi = ((R.eax >>> 0)) | 0; // 70cd81: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70cd83: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 70cd88: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 70cd8b: cmp edi, eax
        if (R.cLE) { pc = 0x70cdeb; continue; } // 70cd8d: jle 0x70cdeb
        pc = 0x70cd8f; continue;
      case 0x70cd8f:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cd8f: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cd95: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70cd98: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 70cd9a: mov edx, dword ptr [eax + 0x4792]
        if (!R.zf) { pc = 0x70cda7; continue; } // 70cda0: jne 0x70cda7
        pc = 0x70cda2; continue;
      case 0x70cda2:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 70cda2: mov edx, dword ptr [edx + 0x20]
        pc = 0x70cdaa; continue; // 70cda5: jmp 0x70cdaa
      case 0x70cda7:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 70cda7: mov edx, dword ptr [edx + 0x1c]
        pc = 0x70cdaa; continue;
      case 0x70cdaa:
        R.edi = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 70cdaa: mov edi, dword ptr [edx + 0x53]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 70cdad: test edi, edi
        if (R.zf) { pc = 0x70cdeb; continue; } // 70cdaf: je 0x70cdeb
        pc = 0x70cdb1; continue;
      case 0x70cdb1:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 70cdb1: mov edx, dword ptr [eax + 0x4792]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70cdb7: test cl, cl
        if (!R.zf) { pc = 0x70cdc0; continue; } // 70cdb9: jne 0x70cdc0
        pc = 0x70cdbb; continue;
      case 0x70cdbb:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 70cdbb: mov edx, dword ptr [edx + 0x20]
        pc = 0x70cdc3; continue; // 70cdbe: jmp 0x70cdc3
      case 0x70cdc0:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 70cdc0: mov edx, dword ptr [edx + 0x1c]
        pc = 0x70cdc3; continue;
      case 0x70cdc3:
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 70cdc3: mov edx, dword ptr [edx + 0x53]
        R.sub(R.m.u8(((R.edx + 0x77) | 0) >>> 0), 0x8, 8); // 70cdc6: cmp byte ptr [edx + 0x77], 8
        if (!R.zf) { pc = 0x70cdeb; continue; } // 70cdca: jne 0x70cdeb
        pc = 0x70cdcc; continue;
      case 0x70cdcc:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70cdcc: test cl, cl
        R.push(0x0); // 70cdce: push 0
        R.push(0xffffffff); // 70cdd0: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70cdd2: sete cl
        R.push(0xffffffff); // 70cdd5: push -1
        R.push((R.ecx >>> 0)); // 70cdd7: push ecx
        R.push(0xffffffff); // 70cdd8: push -1
        R.push((R.eax >>> 0)); // 70cdda: push eax
        R.push(0x2116); // 70cddb: push 0x2116
        pc = 0x70cde0; continue;
      case 0x70cde0:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70cde0: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70cde6: call 0x6d6f70
        pc = 0x70cdeb; continue;
      case 0x70cdeb:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cdeb: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cdf1: mov al, byte ptr [esi + 0x27]
        R.edi = (R.pop()) | 0; // 70cdf4: pop edi
        R.m.w8(((R.edx + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70cdf5: mov byte ptr [edx + 0x8eae], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cdfb: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.ecx + 0xf582) | 0) >>> 0, 0x0); // 70ce01: mov dword ptr [ecx + 0xf582], 0
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ce0b: mov edx, dword ptr [esi + 0x19e]
        R.m.w8(((R.edx + 0x8eb2) | 0) >>> 0, 0x8); // 70ce11: mov byte ptr [edx + 0x8eb2], 8
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ce18: mov eax, dword ptr [esi + 0x19e]
        R.esi = (R.pop()) | 0; // 70ce1e: pop esi
        R.ebp = (R.pop()) | 0; // 70ce1f: pop ebp
        R.m.w8(((R.eax + 0x1ca) | 0) >>> 0, 0x0); // 70ce20: mov byte ptr [eax + 0x1ca], 0
        R.ebx = (R.pop()) | 0; // 70ce27: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 70ce28: add esp, 0x218
        return R.ret(1); // 70ce2e: ret 4
      case 0x70ce31:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x3d, 16); // 70ce31: cmp bp, 0x3d
        if (R.cLE) { pc = 0x70d02e; continue; } // 70ce35: jle 0x70d02e
        pc = 0x70ce3b; continue;
      case 0x70ce3b:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70ce3b: test bl, bl
        if (R.zf) { pc = 0x70cf7c; continue; } // 70ce3d: je 0x70cf7c
        pc = 0x70ce43; continue;
      case 0x70ce43:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ce43: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ce46: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ce49: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70ce4f: push 0
        R.push(0xffffffff); // 70ce51: push -1
        R.push(0xffffffff); // 70ce53: push -1
        R.push((R.ecx >>> 0)); // 70ce55: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70ce56: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70ce5c: push edx
        R.push((R.eax >>> 0)); // 70ce5d: push eax
        R.push(0x2111); // 70ce5e: push 0x2111
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70ce63: call 0x6d6f70
        R.push(0x219f); // 70ce68: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 70ce6d: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70ce6f: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70ce74: test eax, eax
        if (R.zf) { pc = 0x70ce97; continue; } // 70ce76: je 0x70ce97
        pc = 0x70ce78; continue;
      case 0x70ce78:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ce78: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ce7b: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ce7e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70ce84: push 0
        R.push(0xffffffff); // 70ce86: push -1
        R.push(0xffffffff); // 70ce88: push -1
        R.push((R.ecx >>> 0)); // 70ce8a: push ecx
        R.push((R.edx >>> 0)); // 70ce8b: push edx
        R.push((R.eax >>> 0)); // 70ce8c: push eax
        R.push(0x219f); // 70ce8d: push 0x219f
        pc = 0x70cfa5; continue; // 70ce92: jmp 0x70cfa5
      case 0x70ce97:
        R.push(0x21a0); // 70ce97: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 70ce9c: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70ce9e: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70cea3: test eax, eax
        if (R.zf) { pc = 0x70cec6; continue; } // 70cea5: je 0x70cec6
        pc = 0x70cea7; continue;
      case 0x70cea7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cea7: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ceaa: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cead: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70ceb3: push 0
        R.push(0xffffffff); // 70ceb5: push -1
        R.push(0xffffffff); // 70ceb7: push -1
        R.push((R.ecx >>> 0)); // 70ceb9: push ecx
        R.push((R.edx >>> 0)); // 70ceba: push edx
        R.push((R.eax >>> 0)); // 70cebb: push eax
        R.push(0x21a0); // 70cebc: push 0x21a0
        pc = 0x70cfa5; continue; // 70cec1: jmp 0x70cfa5
      case 0x70cec6:
        R.push(0x21b0); // 70cec6: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 70cecb: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70cecd: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70ced2: test eax, eax
        if (R.zf) { pc = 0x70cef5; continue; } // 70ced4: je 0x70cef5
        pc = 0x70ced6; continue;
      case 0x70ced6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ced6: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ced9: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cedc: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70cee2: push 0
        R.push(0xffffffff); // 70cee4: push -1
        R.push(0xffffffff); // 70cee6: push -1
        R.push((R.ecx >>> 0)); // 70cee8: push ecx
        R.push((R.edx >>> 0)); // 70cee9: push edx
        R.push((R.eax >>> 0)); // 70ceea: push eax
        R.push(0x21b0); // 70ceeb: push 0x21b0
        pc = 0x70cfa5; continue; // 70cef0: jmp 0x70cfa5
      case 0x70cef5:
        R.push(0x21b3); // 70cef5: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 70cefa: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70cefc: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70cf01: test eax, eax
        if (R.zf) { pc = 0x70cf24; continue; } // 70cf03: je 0x70cf24
        pc = 0x70cf05; continue;
      case 0x70cf05:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cf05: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cf08: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cf0b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70cf11: push 0
        R.push(0xffffffff); // 70cf13: push -1
        R.push(0xffffffff); // 70cf15: push -1
        R.push((R.ecx >>> 0)); // 70cf17: push ecx
        R.push((R.edx >>> 0)); // 70cf18: push edx
        R.push((R.eax >>> 0)); // 70cf19: push eax
        R.push(0x21b3); // 70cf1a: push 0x21b3
        pc = 0x70cfa5; continue; // 70cf1f: jmp 0x70cfa5
      case 0x70cf24:
        R.push(0x21b4); // 70cf24: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 70cf29: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70cf2b: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70cf30: test eax, eax
        if (R.zf) { pc = 0x70cf50; continue; } // 70cf32: je 0x70cf50
        pc = 0x70cf34; continue;
      case 0x70cf34:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cf34: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cf37: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cf3a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70cf40: push 0
        R.push(0xffffffff); // 70cf42: push -1
        R.push(0xffffffff); // 70cf44: push -1
        R.push((R.ecx >>> 0)); // 70cf46: push ecx
        R.push((R.edx >>> 0)); // 70cf47: push edx
        R.push((R.eax >>> 0)); // 70cf48: push eax
        R.push(0x21b4); // 70cf49: push 0x21b4
        pc = 0x70cfa5; continue; // 70cf4e: jmp 0x70cfa5
      case 0x70cf50:
        R.push(0x21b5); // 70cf50: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 70cf55: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70cf57: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70cf5c: test eax, eax
        if (R.zf) { pc = 0x70cfb0; continue; } // 70cf5e: je 0x70cfb0
        pc = 0x70cf60; continue;
      case 0x70cf60:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cf60: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cf63: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cf66: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70cf6c: push 0
        R.push(0xffffffff); // 70cf6e: push -1
        R.push(0xffffffff); // 70cf70: push -1
        R.push((R.ecx >>> 0)); // 70cf72: push ecx
        R.push((R.edx >>> 0)); // 70cf73: push edx
        R.push((R.eax >>> 0)); // 70cf74: push eax
        R.push(0x21b5); // 70cf75: push 0x21b5
        pc = 0x70cfa5; continue; // 70cf7a: jmp 0x70cfa5
      case 0x70cf7c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cf7c: mov al, byte ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cf80: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cf83: mov dl, byte ptr [edi + 0x2e]
        R.push(0x0); // 70cf86: push 0
        R.push(0xffffffff); // 70cf88: push -1
        R.push(0xffffffff); // 70cf8a: push -1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70cf8c: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cf8e: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 70cf94: push ecx
        R.push((R.edx >>> 0)); // 70cf95: push edx
        R.push((R.eax >>> 0)); // 70cf96: push eax
        if (R.zf) { pc = 0x70cfa0; continue; } // 70cf97: je 0x70cfa0
        pc = 0x70cf99; continue;
      case 0x70cf99:
        R.push(0x210f); // 70cf99: push 0x210f
        pc = 0x70cfa5; continue; // 70cf9e: jmp 0x70cfa5
      case 0x70cfa0:
        R.push(0x1fe6); // 70cfa0: push 0x1fe6
        pc = 0x70cfa5; continue;
      case 0x70cfa5:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70cfa5: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70cfab: call 0x6d6f70
        pc = 0x70cfb0; continue;
      case 0x70cfb0:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x8c, 16)); // 70cfb0: add word ptr [edi + 0x35], 0x8c
        R.push(0x3); // 70cfb6: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70cfb8: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cfbd: mov cl, byte ptr [edi + 0x2b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70cfc0: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70cfc3: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70cfc5: add cl, al
        R.push(0x0); // 70cfc7: push 0
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70cfc9: mov byte ptr [edi + 0x2b], cl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cfcc: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cfd2: mov al, byte ptr [esi + 0x27]
        R.push(0x1); // 70cfd5: push 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cfd7: mov dl, byte ptr [ecx + 0x8ea8]
        R.push(0x0); // 70cfdd: push 0
        R.push((R.eax >>> 0)); // 70cfdf: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cfe0: mov al, byte ptr [ecx + 0x8ea7]
        R.push(0x0); // 70cfe6: push 0
        R.push((R.edx >>> 0)); // 70cfe8: push edx
        R.push((R.eax >>> 0)); // 70cfe9: push eax
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 70cfea: call 0x6cd770
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cfef: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70cff2: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70cff5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70cffb: push 0
        R.push(0xffffffff); // 70cffd: push -1
        R.push(0xffffffff); // 70cfff: push -1
        R.push((R.ecx >>> 0)); // 70d001: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70d002: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70d008: push edx
        R.push((R.eax >>> 0)); // 70d009: push eax
        R.push(0x211b); // 70d00a: push 0x211b
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70d00f: call 0x6d6f70
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d014: mov eax, dword ptr [esi + 0x19e]
        R.edi = (R.pop()) | 0; // 70d01a: pop edi
        R.esi = (R.pop()) | 0; // 70d01b: pop esi
        R.ebp = (R.pop()) | 0; // 70d01c: pop ebp
        R.m.w8(((R.eax + 0x1cd) | 0) >>> 0, 0x1); // 70d01d: mov byte ptr [eax + 0x1cd], 1
        R.ebx = (R.pop()) | 0; // 70d024: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 70d025: add esp, 0x218
        return R.ret(1); // 70d02b: ret 4
      case 0x70d02e:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x33, 16); // 70d02e: cmp bp, 0x33
        if (R.cLE) { pc = 0x70d25f; continue; } // 70d032: jle 0x70d25f
        pc = 0x70d038; continue;
      case 0x70d038:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70d038: test bl, bl
        if (R.zf) { pc = 0x70d179; continue; } // 70d03a: je 0x70d179
        pc = 0x70d040; continue;
      case 0x70d040:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d040: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d043: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d046: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d04c: push 0
        R.push(0xffffffff); // 70d04e: push -1
        R.push(0xffffffff); // 70d050: push -1
        R.push((R.ecx >>> 0)); // 70d052: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70d053: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70d059: push edx
        R.push((R.eax >>> 0)); // 70d05a: push eax
        R.push(0x2111); // 70d05b: push 0x2111
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70d060: call 0x6d6f70
        R.push(0x219f); // 70d065: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 70d06a: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70d06c: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d071: test eax, eax
        if (R.zf) { pc = 0x70d094; continue; } // 70d073: je 0x70d094
        pc = 0x70d075; continue;
      case 0x70d075:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d075: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d078: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d07b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d081: push 0
        R.push(0xffffffff); // 70d083: push -1
        R.push(0xffffffff); // 70d085: push -1
        R.push((R.ecx >>> 0)); // 70d087: push ecx
        R.push((R.edx >>> 0)); // 70d088: push edx
        R.push((R.eax >>> 0)); // 70d089: push eax
        R.push(0x219f); // 70d08a: push 0x219f
        pc = 0x70d1a2; continue; // 70d08f: jmp 0x70d1a2
      case 0x70d094:
        R.push(0x21a0); // 70d094: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 70d099: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70d09b: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d0a0: test eax, eax
        if (R.zf) { pc = 0x70d0c3; continue; } // 70d0a2: je 0x70d0c3
        pc = 0x70d0a4; continue;
      case 0x70d0a4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d0a4: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d0a7: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d0aa: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d0b0: push 0
        R.push(0xffffffff); // 70d0b2: push -1
        R.push(0xffffffff); // 70d0b4: push -1
        R.push((R.ecx >>> 0)); // 70d0b6: push ecx
        R.push((R.edx >>> 0)); // 70d0b7: push edx
        R.push((R.eax >>> 0)); // 70d0b8: push eax
        R.push(0x21a0); // 70d0b9: push 0x21a0
        pc = 0x70d1a2; continue; // 70d0be: jmp 0x70d1a2
      case 0x70d0c3:
        R.push(0x21b0); // 70d0c3: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 70d0c8: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70d0ca: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d0cf: test eax, eax
        if (R.zf) { pc = 0x70d0f2; continue; } // 70d0d1: je 0x70d0f2
        pc = 0x70d0d3; continue;
      case 0x70d0d3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d0d3: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d0d6: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d0d9: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d0df: push 0
        R.push(0xffffffff); // 70d0e1: push -1
        R.push(0xffffffff); // 70d0e3: push -1
        R.push((R.ecx >>> 0)); // 70d0e5: push ecx
        R.push((R.edx >>> 0)); // 70d0e6: push edx
        R.push((R.eax >>> 0)); // 70d0e7: push eax
        R.push(0x21b0); // 70d0e8: push 0x21b0
        pc = 0x70d1a2; continue; // 70d0ed: jmp 0x70d1a2
      case 0x70d0f2:
        R.push(0x21b3); // 70d0f2: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 70d0f7: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70d0f9: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d0fe: test eax, eax
        if (R.zf) { pc = 0x70d121; continue; } // 70d100: je 0x70d121
        pc = 0x70d102; continue;
      case 0x70d102:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d102: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d105: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d108: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d10e: push 0
        R.push(0xffffffff); // 70d110: push -1
        R.push(0xffffffff); // 70d112: push -1
        R.push((R.ecx >>> 0)); // 70d114: push ecx
        R.push((R.edx >>> 0)); // 70d115: push edx
        R.push((R.eax >>> 0)); // 70d116: push eax
        R.push(0x21b3); // 70d117: push 0x21b3
        pc = 0x70d1a2; continue; // 70d11c: jmp 0x70d1a2
      case 0x70d121:
        R.push(0x21b4); // 70d121: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 70d126: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70d128: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d12d: test eax, eax
        if (R.zf) { pc = 0x70d14d; continue; } // 70d12f: je 0x70d14d
        pc = 0x70d131; continue;
      case 0x70d131:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d131: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d134: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d137: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d13d: push 0
        R.push(0xffffffff); // 70d13f: push -1
        R.push(0xffffffff); // 70d141: push -1
        R.push((R.ecx >>> 0)); // 70d143: push ecx
        R.push((R.edx >>> 0)); // 70d144: push edx
        R.push((R.eax >>> 0)); // 70d145: push eax
        R.push(0x21b4); // 70d146: push 0x21b4
        pc = 0x70d1a2; continue; // 70d14b: jmp 0x70d1a2
      case 0x70d14d:
        R.push(0x21b5); // 70d14d: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 70d152: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70d154: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d159: test eax, eax
        if (R.zf) { pc = 0x70d1ad; continue; } // 70d15b: je 0x70d1ad
        pc = 0x70d15d; continue;
      case 0x70d15d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d15d: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d160: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d163: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d169: push 0
        R.push(0xffffffff); // 70d16b: push -1
        R.push(0xffffffff); // 70d16d: push -1
        R.push((R.ecx >>> 0)); // 70d16f: push ecx
        R.push((R.edx >>> 0)); // 70d170: push edx
        R.push((R.eax >>> 0)); // 70d171: push eax
        R.push(0x21b5); // 70d172: push 0x21b5
        pc = 0x70d1a2; continue; // 70d177: jmp 0x70d1a2
      case 0x70d179:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d179: mov al, byte ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d17d: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d180: mov dl, byte ptr [edi + 0x2e]
        R.push(0x0); // 70d183: push 0
        R.push(0xffffffff); // 70d185: push -1
        R.push(0xffffffff); // 70d187: push -1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70d189: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d18b: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 70d191: push ecx
        R.push((R.edx >>> 0)); // 70d192: push edx
        R.push((R.eax >>> 0)); // 70d193: push eax
        if (R.zf) { pc = 0x70d19d; continue; } // 70d194: je 0x70d19d
        pc = 0x70d196; continue;
      case 0x70d196:
        R.push(0x210f); // 70d196: push 0x210f
        pc = 0x70d1a2; continue; // 70d19b: jmp 0x70d1a2
      case 0x70d19d:
        R.push(0x1fe4); // 70d19d: push 0x1fe4
        pc = 0x70d1a2; continue;
      case 0x70d1a2:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70d1a2: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70d1a8: call 0x6d6f70
        pc = 0x70d1ad; continue;
      case 0x70d1ad:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d1ad: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70d1b0: cmp al, 1
        if (!R.zf) { pc = 0x70d1c3; continue; } // 70d1b2: jne 0x70d1c3
        pc = 0x70d1b4; continue;
      case 0x70d1b4:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d1b4: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x8ea8) | 0) >>> 0, 0xff); // 70d1ba: mov byte ptr [eax + 0x8ea8], 0xff
        pc = 0x70d1d4; continue; // 70d1c1: jmp 0x70d1d4
      case 0x70d1c3:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70d1c3: test al, al
        if (!R.zf) { pc = 0x70d1d4; continue; } // 70d1c5: jne 0x70d1d4
        pc = 0x70d1c7; continue;
      case 0x70d1c7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d1c7: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x8ea8) | 0) >>> 0, 0xc); // 70d1cd: mov byte ptr [ecx + 0x8ea8], 0xc
        pc = 0x70d1d4; continue;
      case 0x70d1d4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d1d4: mov al, byte ptr [esi + 0x27]
        R.push(0x0); // 70d1d7: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70d1d9: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d1db: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 70d1e1: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70d1e3: sete dl
        R.m.w8(((R.eax + 0x8eae) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 70d1e6: mov byte ptr [eax + 0x8eae], dl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d1ec: mov ecx, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 70d1f2: push -1
        R.m.w32(((R.ecx + 0xf582) | 0) >>> 0, 0x0); // 70d1f4: mov dword ptr [ecx + 0xf582], 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d1fe: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d201: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d204: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70d20a: push edx
        R.push((R.ecx >>> 0)); // 70d20b: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70d20c: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70d212: push eax
        R.push(0x211b); // 70d213: push 0x211b
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70d218: call 0x6d6f70
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d21d: mov edx, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d223: push 0
        R.push(0xffffffff); // 70d225: push -1
        R.push(0xffffffff); // 70d227: push -1
        R.m.w8(((R.edx + 0x8eb2) | 0) >>> 0, 0x3); // 70d229: mov byte ptr [edx + 0x8eb2], 3
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d230: mov bl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d233: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70d239: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70d23b: sete cl
        R.push((R.ecx >>> 0)); // 70d23e: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70d23f: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70d245: push -1
        R.push((R.eax >>> 0)); // 70d247: push eax
        R.push(0x1f75); // 70d248: push 0x1f75
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70d24d: call 0x6d6f70
        R.edi = (R.pop()) | 0; // 70d252: pop edi
        R.esi = (R.pop()) | 0; // 70d253: pop esi
        R.ebp = (R.pop()) | 0; // 70d254: pop ebp
        R.ebx = (R.pop()) | 0; // 70d255: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 70d256: add esp, 0x218
        return R.ret(1); // 70d25c: ret 4
      case 0x70d25f:
        R.push(0x3); // 70d25f: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d261: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d266: mov dl, byte ptr [edi + 0x2b]
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xc8, 16)); // 70d269: add word ptr [edi + 0x35], 0xc8
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70d26f: add esp, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70d272: add dl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70d274: test bl, bl
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 70d276: mov byte ptr [edi + 0x2b], dl
        if (R.zf) { pc = 0x70d3b8; continue; } // 70d279: je 0x70d3b8
        pc = 0x70d27f; continue;
      case 0x70d27f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d27f: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d282: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d285: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d28b: push 0
        R.push(0xffffffff); // 70d28d: push -1
        R.push(0xffffffff); // 70d28f: push -1
        R.push((R.edx >>> 0)); // 70d291: push edx
        R.push((R.ecx >>> 0)); // 70d292: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70d293: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70d299: push eax
        R.push(0x2112); // 70d29a: push 0x2112
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70d29f: call 0x6d6f70
        R.push(0x219f); // 70d2a4: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 70d2a9: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70d2ab: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d2b0: test eax, eax
        if (R.zf) { pc = 0x70d2d3; continue; } // 70d2b2: je 0x70d2d3
        pc = 0x70d2b4; continue;
      case 0x70d2b4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d2b4: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d2b7: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d2ba: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d2c0: push 0
        R.push(0xffffffff); // 70d2c2: push -1
        R.push(0xffffffff); // 70d2c4: push -1
        R.push((R.edx >>> 0)); // 70d2c6: push edx
        R.push((R.ecx >>> 0)); // 70d2c7: push ecx
        R.push((R.eax >>> 0)); // 70d2c8: push eax
        R.push(0x219f); // 70d2c9: push 0x219f
        pc = 0x70d3e1; continue; // 70d2ce: jmp 0x70d3e1
      case 0x70d2d3:
        R.push(0x21a0); // 70d2d3: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 70d2d8: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70d2da: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d2df: test eax, eax
        if (R.zf) { pc = 0x70d302; continue; } // 70d2e1: je 0x70d302
        pc = 0x70d2e3; continue;
      case 0x70d2e3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d2e3: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d2e6: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d2e9: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d2ef: push 0
        R.push(0xffffffff); // 70d2f1: push -1
        R.push(0xffffffff); // 70d2f3: push -1
        R.push((R.edx >>> 0)); // 70d2f5: push edx
        R.push((R.ecx >>> 0)); // 70d2f6: push ecx
        R.push((R.eax >>> 0)); // 70d2f7: push eax
        R.push(0x21a0); // 70d2f8: push 0x21a0
        pc = 0x70d3e1; continue; // 70d2fd: jmp 0x70d3e1
      case 0x70d302:
        R.push(0x21b0); // 70d302: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 70d307: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70d309: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d30e: test eax, eax
        if (R.zf) { pc = 0x70d331; continue; } // 70d310: je 0x70d331
        pc = 0x70d312; continue;
      case 0x70d312:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d312: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d315: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d318: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d31e: push 0
        R.push(0xffffffff); // 70d320: push -1
        R.push(0xffffffff); // 70d322: push -1
        R.push((R.edx >>> 0)); // 70d324: push edx
        R.push((R.ecx >>> 0)); // 70d325: push ecx
        R.push((R.eax >>> 0)); // 70d326: push eax
        R.push(0x21b0); // 70d327: push 0x21b0
        pc = 0x70d3e1; continue; // 70d32c: jmp 0x70d3e1
      case 0x70d331:
        R.push(0x21b3); // 70d331: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 70d336: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70d338: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d33d: test eax, eax
        if (R.zf) { pc = 0x70d360; continue; } // 70d33f: je 0x70d360
        pc = 0x70d341; continue;
      case 0x70d341:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d341: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d344: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d347: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d34d: push 0
        R.push(0xffffffff); // 70d34f: push -1
        R.push(0xffffffff); // 70d351: push -1
        R.push((R.edx >>> 0)); // 70d353: push edx
        R.push((R.ecx >>> 0)); // 70d354: push ecx
        R.push((R.eax >>> 0)); // 70d355: push eax
        R.push(0x21b3); // 70d356: push 0x21b3
        pc = 0x70d3e1; continue; // 70d35b: jmp 0x70d3e1
      case 0x70d360:
        R.push(0x21b4); // 70d360: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 70d365: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70d367: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d36c: test eax, eax
        if (R.zf) { pc = 0x70d38c; continue; } // 70d36e: je 0x70d38c
        pc = 0x70d370; continue;
      case 0x70d370:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d370: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d373: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d376: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d37c: push 0
        R.push(0xffffffff); // 70d37e: push -1
        R.push(0xffffffff); // 70d380: push -1
        R.push((R.edx >>> 0)); // 70d382: push edx
        R.push((R.ecx >>> 0)); // 70d383: push ecx
        R.push((R.eax >>> 0)); // 70d384: push eax
        R.push(0x21b4); // 70d385: push 0x21b4
        pc = 0x70d3e1; continue; // 70d38a: jmp 0x70d3e1
      case 0x70d38c:
        R.push(0x21b5); // 70d38c: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 70d391: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70d393: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d398: test eax, eax
        if (R.zf) { pc = 0x70d3ec; continue; } // 70d39a: je 0x70d3ec
        pc = 0x70d39c; continue;
      case 0x70d39c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d39c: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d39f: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d3a2: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d3a8: push 0
        R.push(0xffffffff); // 70d3aa: push -1
        R.push(0xffffffff); // 70d3ac: push -1
        R.push((R.edx >>> 0)); // 70d3ae: push edx
        R.push((R.ecx >>> 0)); // 70d3af: push ecx
        R.push((R.eax >>> 0)); // 70d3b0: push eax
        R.push(0x21b5); // 70d3b1: push 0x21b5
        pc = 0x70d3e1; continue; // 70d3b6: jmp 0x70d3e1
      case 0x70d3b8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d3b8: mov al, byte ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d3bc: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d3bf: mov cl, byte ptr [edi + 0x2e]
        R.push(0x0); // 70d3c2: push 0
        R.push(0xffffffff); // 70d3c4: push -1
        R.push(0xffffffff); // 70d3c6: push -1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70d3c8: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d3ca: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70d3d0: push edx
        R.push((R.ecx >>> 0)); // 70d3d1: push ecx
        R.push((R.eax >>> 0)); // 70d3d2: push eax
        if (R.zf) { pc = 0x70d3dc; continue; } // 70d3d3: je 0x70d3dc
        pc = 0x70d3d5; continue;
      case 0x70d3d5:
        R.push(0x2110); // 70d3d5: push 0x2110
        pc = 0x70d3e1; continue; // 70d3da: jmp 0x70d3e1
      case 0x70d3dc:
        R.push(0x1fe5); // 70d3dc: push 0x1fe5
        pc = 0x70d3e1; continue;
      case 0x70d3e1:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70d3e1: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70d3e7: call 0x6d6f70
        pc = 0x70d3ec; continue;
      case 0x70d3ec:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d3ec: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d3ef: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d3f2: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d3f8: push 0
        R.push(0xffffffff); // 70d3fa: push -1
        R.push(0xffffffff); // 70d3fc: push -1
        R.push((R.edx >>> 0)); // 70d3fe: push edx
        R.push((R.ecx >>> 0)); // 70d3ff: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70d400: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70d406: push eax
        R.push(0x211b); // 70d407: push 0x211b
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70d40c: call 0x6d6f70
        R.ecx = ((R.edi >>> 0)) | 0; // 70d411: mov ecx, edi
        R.call(0x6f0630, { n: 134, thisEcx: true, calleeClean: false }); // 70d413: call 0x6f0630
        pc = 0x70d418; continue;
      case 0x70d418:
        R.edi = (R.pop()) | 0; // 70d418: pop edi
        R.esi = (R.pop()) | 0; // 70d419: pop esi
        R.ebp = (R.pop()) | 0; // 70d41a: pop ebp
        R.ebx = (R.pop()) | 0; // 70d41b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 70d41c: add esp, 0x218
        return R.ret(1); // 70d422: ret 4
      default: throw new Error(`f_70c040: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
