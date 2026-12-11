// 0x83a1b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 4d0c60=5c, 540a50=3, 600a50=5, 66f4e0=2, 802f80=4tc, 83a780=0t, 83b6e0=1tc, 83cb40=4tc, 862720=6cf
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_83a1b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x83a1b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x83a1b0:
        R.esp = (R.sub((R.esp >>> 0), 0x74, 32)) | 0; // 83a1b0: sub esp, 0x74
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 83a1b3: lea eax, [esp + 0x10]
        R.push((R.ebx >>> 0)); // 83a1b7: push ebx
        R.push((R.ebp >>> 0)); // 83a1b8: push ebp
        R.push((R.esi >>> 0)); // 83a1b9: push esi
        R.push((R.edi >>> 0)); // 83a1ba: push edi
        R.push(0xa825ec); // 83a1bb: push 0xa825ec
        R.ebx = ((R.ecx >>> 0)) | 0; // 83a1c0: mov ebx, ecx
        R.push((R.eax >>> 0)); // 83a1c2: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 83a1c3: call 0x66f4e0
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 83a1c8: mov ecx, dword ptr [0xae235c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 83a1ce: add esp, 8
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 83a1d1: xor esi, esi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 83a1d3: test ecx, ecx
        if (R.cLE) { pc = 0x83a237; continue; } // 83a1d5: jle 0x83a237
        pc = 0x83a1d7; continue;
      case 0x83a1d7:
        R.eax = ((R.esi >>> 0)) | 0; // 83a1d7: mov eax, esi
        R.edi = (0x64) | 0; // 83a1d9: mov edi, 0x64
        R.edx = R.eax < 0 ? -1 : 0; // 83a1de: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 83a1df: idiv edi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 83a1e1: test edx, edx
        if (!R.zf) { pc = 0x83a1f8; continue; } // 83a1e3: jne 0x83a1f8
        pc = 0x83a1e5; continue;
      case 0x83a1e5:
        R.push(0xffffffff); // 83a1e5: push -1
        R.push((R.ecx >>> 0)); // 83a1e7: push ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 83a1e8: lea ecx, [esp + 0x28]
        R.push((R.esi >>> 0)); // 83a1ec: push esi
        R.push((R.ecx >>> 0)); // 83a1ed: push ecx
        R.ecx = (0xb74450) | 0; // 83a1ee: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 83a1f3: call 0x802f80
        pc = 0x83a1f8; continue;
      case 0x83a1f8:
        R.edx = (R.m.u32(((0xae2d1c) | 0) >>> 0)) | 0; // 83a1f8: mov edx, dword ptr [0xae2d1c]
        R.ebp = (R.m.u32(((R.ebx + 0xdc) | 0) >>> 0)) | 0; // 83a1fe: mov ebp, dword ptr [ebx + 0xdc]
        R.push(0x1); // 83a204: push 1
        R.push(0x0); // 83a206: push 0
        R.eax = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 83a208: mov eax, dword ptr [edx + esi*4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 83a20b: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 83a211: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 83a213: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 83a216: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 83a219: add ecx, eax
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 83a21b: lea ecx, [edx + ecx*4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 83a21e: lea edx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 83a221: add edx, ebp
        R.push((R.ecx >>> 0)); // 83a223: push ecx
        R.push((R.edx >>> 0)); // 83a224: push edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 83a225: mov ecx, ebx
        R.call(0x83cb40, { n: 4, thisEcx: true, calleeClean: true }); // 83a227: call 0x83cb40
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 83a22c: mov ecx, dword ptr [0xae235c]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 83a232: inc esi
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 83a233: cmp esi, ecx
        if (R.cL) { pc = 0x83a1d7; continue; } // 83a235: jl 0x83a1d7
        pc = 0x83a237; continue;
      case 0x83a237:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 83a237: lea eax, [esp + 0x20]
        R.push(0xa825d8); // 83a23b: push 0xa825d8
        R.push((R.eax >>> 0)); // 83a240: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 83a241: call 0x66f4e0
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 83a246: mov eax, dword ptr [0xae2364]
        R.ebp = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 83a24b: mov ebp, dword ptr [0xae23bc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 83a251: add esp, 8
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 83a254: mov dword ptr [esp + 0x14], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83a25c: test eax, eax
        if (R.cLE) { pc = 0x83a6b1; continue; } // 83a25e: jle 0x83a6b1
        pc = 0x83a264; continue;
      case 0x83a264:
        R.esi = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 83a264: mov esi, dword ptr [ebp + 0x39]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 83a267: test esi, esi
        if (R.zf) { pc = 0x83a289; continue; } // 83a269: je 0x83a289
        pc = 0x83a26b; continue;
      case 0x83a26b:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 83a26b: lea ecx, [esp + 0x18]
        R.push(0x1); // 83a26f: push 1
        R.push((R.ecx >>> 0)); // 83a271: push ecx
        R.push((R.esi >>> 0)); // 83a272: push esi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 83a273: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 83a278: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83a27b: test eax, eax
        if (R.zf) { pc = 0x83a289; continue; } // 83a27d: je 0x83a289
        pc = 0x83a27f; continue;
      case 0x83a27f:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83a27f: mov ecx, dword ptr [esp + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 83a283: test ecx, ecx
        if (!R.zf) { pc = 0x83a289; continue; } // 83a285: jne 0x83a289
        pc = 0x83a287; continue;
      case 0x83a287:
        R.esi = ((R.eax >>> 0)) | 0; // 83a287: mov esi, eax
        pc = 0x83a289; continue;
      case 0x83a289:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83a289: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 83a28f: push esi
        R.push((R.ebp >>> 0)); // 83a290: push ebp
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 83a291: call 0x4cf5f0
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 83a296: test esi, esi
        R.edi = ((R.eax >>> 0)) | 0; // 83a298: mov edi, eax
        if (R.zf) { pc = 0x83a65d; continue; } // 83a29a: je 0x83a65d
        pc = 0x83a2a0; continue;
      case 0x83a2a0:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 83a2a0: test edi, edi
        if (R.zf) { pc = 0x83a65d; continue; } // 83a2a2: je 0x83a65d
        pc = 0x83a2a8; continue;
      case 0x83a2a8:
        R.sub(R.m.u32(((R.edi + 0xc) | 0) >>> 0), 0xffffffff, 32); // 83a2a8: cmp dword ptr [edi + 0xc], -1
        if (!R.zf) { pc = 0x83a65d; continue; } // 83a2ac: jne 0x83a65d
        pc = 0x83a2b2; continue;
      case 0x83a2b2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83a2b2: mov dl, byte ptr [edi + 0x4f]
        R.push(0x0); // 83a2b5: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 83a2b7: shr dl, 4
        R.push(0xb); // 83a2ba: push 0xb
        R.push((R.edx >>> 0)); // 83a2bc: push edx
        R.push(0x1); // 83a2bd: push 1
        R.push((R.esi >>> 0)); // 83a2bf: push esi
        R.push((R.ebp >>> 0)); // 83a2c0: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 83a2c1: mov ecx, edi
        R.call(0x862720, { n: 6, thisEcx: false, calleeClean: true, float: true }); // 83a2c3: call 0x862720
        R.ftol(); // 83a2c8: call 0x945640
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83a2cd: mov dword ptr [edi + 0xc], eax
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 83a2d0: mov ecx, dword ptr [esi + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 83a2d3: test ecx, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 83a2d5: mov dword ptr [esp + 0x10], eax
        if (R.zf) { pc = 0x83a65d; continue; } // 83a2d9: je 0x83a65d
        pc = 0x83a2df; continue;
      case 0x83a2df:
        R.sub(R.m.u32(((R.ebp + 0x1a) | 0) >>> 0), (R.ecx >>> 0), 32); // 83a2df: cmp dword ptr [ebp + 0x1a], ecx
        if (R.zf) { pc = 0x83a65d; continue; } // 83a2e2: je 0x83a65d
        pc = 0x83a2e8; continue;
      case 0x83a2e8:
        R.edx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 83a2e8: movsx edx, word ptr [esi + 0x80]
        R.eax = (0x10624dd3) | 0; // 83a2ef: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 83a2f4: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 83a2f6: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 83a2f9: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 83a2fb: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 83a2fe: add edx, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83a300: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((0x9cf484) | 0) >>> 0)) | 0; // 83a302: mov ecx, dword ptr [0x9cf484]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83a308: inc dl
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 83a30a: cmp eax, ecx
        if (!R.zf) { pc = 0x83a370; continue; } // 83a30c: jne 0x83a370
        pc = 0x83a30e; continue;
      case 0x83a30e:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 83a30e: fild dword ptr [esp + 0x10]
        R.fcom(R.st[0], 1000.0); // 83a312: fcom qword ptr [0x968908]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83a318: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 83a31a: test ah, 0x41
        if (!R.zf) { pc = 0x83a33b; continue; } // 83a31d: jne 0x83a33b
        pc = 0x83a31f; continue;
      case 0x83a31f:
        R.st[0] = R.st[0] - 1000.0; // 83a31f: fsub qword ptr [0x968908]
        R.st[0] = R.st[0] * 0.5; // 83a325: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 1000.0; // 83a32b: fadd qword ptr [0x968908]
        R.ftol(); // 83a331: call 0x945640
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83a336: mov dword ptr [edi + 0xc], eax
        pc = 0x83a33d; continue; // 83a339: jmp 0x83a33d
      case 0x83a33b:
        R.fpop(); // 83a33b: fstp st(0)
        pc = 0x83a33d; continue;
      case 0x83a33d:
        R.fpush(R.m.s32(((R.edi + 0xc) | 0) >>> 0)); // 83a33d: fild dword ptr [edi + 0xc]
        R.fcom(R.st[0], 2500.0); // 83a340: fcom qword ptr [0x9690b0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83a346: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 83a348: test ah, 0x41
        if (!R.zf) { pc = 0x83a65b; continue; } // 83a34b: jne 0x83a65b
        pc = 0x83a351; continue;
      case 0x83a351:
        R.st[0] = R.st[0] - 2500.0; // 83a351: fsub qword ptr [0x9690b0]
        R.st[0] = R.st[0] * 0.5; // 83a357: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 2500.0; // 83a35d: fadd qword ptr [0x9690b0]
        R.ftol(); // 83a363: call 0x945640
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83a368: mov dword ptr [edi + 0xc], eax
        pc = 0x83a65d; continue; // 83a36b: jmp 0x83a65d
      case 0x83a370:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 83a370: cmp eax, dword ptr [0x9cf314]
        if (R.zf) { pc = 0x83a62e; continue; } // 83a376: je 0x83a62e
        pc = 0x83a37c; continue;
      case 0x83a37c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 83a37c: cmp eax, dword ptr [0x9cf300]
        if (R.zf) { pc = 0x83a62e; continue; } // 83a382: je 0x83a62e
        pc = 0x83a388; continue;
      case 0x83a388:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 83a388: cmp eax, dword ptr [0x9cf45c]
        if (R.zf) { pc = 0x83a62e; continue; } // 83a38e: je 0x83a62e
        pc = 0x83a394; continue;
      case 0x83a394:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf338) | 0) >>> 0), 32); // 83a394: cmp eax, dword ptr [0x9cf338]
        if (R.zf) { pc = 0x83a62e; continue; } // 83a39a: je 0x83a62e
        pc = 0x83a3a0; continue;
      case 0x83a3a0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4a8) | 0) >>> 0), 32); // 83a3a0: cmp eax, dword ptr [0x9cf4a8]
        if (!R.zf) { pc = 0x83a413; continue; } // 83a3a6: jne 0x83a413
        pc = 0x83a3a8; continue;
      case 0x83a3a8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83a3a8: mov al, byte ptr [esi + 0x64]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 83a3ab: fild dword ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 83a3af: cmp al, 1
        if (R.zf) { pc = 0x83a3e3; continue; } // 83a3b1: je 0x83a3e3
        pc = 0x83a3b3; continue;
      case 0x83a3b3:
        R.fcom(R.st[0], 250.0); // 83a3b3: fcom qword ptr [0x968898]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83a3b9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 83a3bb: test ah, 0x41
        if (!R.zf) { pc = 0x83a65b; continue; } // 83a3be: jne 0x83a65b
        pc = 0x83a3c4; continue;
      case 0x83a3c4:
        R.st[0] = R.st[0] - 250.0; // 83a3c4: fsub qword ptr [0x968898]
        R.st[0] = R.st[0] * 0.25; // 83a3ca: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 250.0; // 83a3d0: fadd qword ptr [0x968898]
        R.ftol(); // 83a3d6: call 0x945640
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83a3db: mov dword ptr [edi + 0xc], eax
        pc = 0x83a65d; continue; // 83a3de: jmp 0x83a65d
      case 0x83a3e3:
        R.fcom(R.st[0], 500.0); // 83a3e3: fcom qword ptr [0x968878]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83a3e9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 83a3eb: test ah, 0x41
        if (!R.zf) { pc = 0x83a65b; continue; } // 83a3ee: jne 0x83a65b
        pc = 0x83a3f4; continue;
      case 0x83a3f4:
        R.st[0] = R.st[0] - 500.0; // 83a3f4: fsub qword ptr [0x968878]
        R.st[0] = R.st[0] * 0.25; // 83a3fa: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 500.0; // 83a400: fadd qword ptr [0x968878]
        R.ftol(); // 83a406: call 0x945640
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83a40b: mov dword ptr [edi + 0xc], eax
        pc = 0x83a65d; continue; // 83a40e: jmp 0x83a65d
      case 0x83a413:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf510) | 0) >>> 0), 32); // 83a413: cmp eax, dword ptr [0x9cf510]
        if (R.zf) { pc = 0x83a5d1; continue; } // 83a419: je 0x83a5d1
        pc = 0x83a41f; continue;
      case 0x83a41f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2fc) | 0) >>> 0), 32); // 83a41f: cmp eax, dword ptr [0x9cf2fc]
        if (R.zf) { pc = 0x83a5d1; continue; } // 83a425: je 0x83a5d1
        pc = 0x83a42b; continue;
      case 0x83a42b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2dc) | 0) >>> 0), 32); // 83a42b: cmp eax, dword ptr [0x9cf2dc]
        if (R.zf) { pc = 0x83a5d1; continue; } // 83a431: je 0x83a5d1
        pc = 0x83a437; continue;
      case 0x83a437:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3e4) | 0) >>> 0), 32); // 83a437: cmp eax, dword ptr [0x9cf3e4]
        if (R.zf) { pc = 0x83a5d1; continue; } // 83a43d: je 0x83a5d1
        pc = 0x83a443; continue;
      case 0x83a443:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2c0) | 0) >>> 0), 32); // 83a443: cmp eax, dword ptr [0x9cf2c0]
        if (R.zf) { pc = 0x83a566; continue; } // 83a449: je 0x83a566
        pc = 0x83a44f; continue;
      case 0x83a44f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf408) | 0) >>> 0), 32); // 83a44f: cmp eax, dword ptr [0x9cf408]
        if (R.zf) { pc = 0x83a566; continue; } // 83a455: je 0x83a566
        pc = 0x83a45b; continue;
      case 0x83a45b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf244) | 0) >>> 0), 32); // 83a45b: cmp eax, dword ptr [0x9cf244]
        if (R.zf) { pc = 0x83a4db; continue; } // 83a461: je 0x83a4db
        pc = 0x83a463; continue;
      case 0x83a463:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf434) | 0) >>> 0), 32); // 83a463: cmp eax, dword ptr [0x9cf434]
        if (R.zf) { pc = 0x83a4db; continue; } // 83a469: je 0x83a4db
        pc = 0x83a46b; continue;
      case 0x83a46b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 83a46b: cmp eax, dword ptr [0x9cf2e4]
        if (R.zf) { pc = 0x83a65d; continue; } // 83a471: je 0x83a65d
        pc = 0x83a477; continue;
      case 0x83a477:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 83a477: cmp eax, dword ptr [0x9cf360]
        if (R.zf) { pc = 0x83a65d; continue; } // 83a47d: je 0x83a65d
        pc = 0x83a483; continue;
      case 0x83a483:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 83a483: cmp eax, dword ptr [0x9cf488]
        if (R.zf) { pc = 0x83a65d; continue; } // 83a489: je 0x83a65d
        pc = 0x83a48f; continue;
      case 0x83a48f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf36c) | 0) >>> 0), 32); // 83a48f: cmp eax, dword ptr [0x9cf36c]
        if (R.zf) { pc = 0x83a65d; continue; } // 83a495: je 0x83a65d
        pc = 0x83a49b; continue;
      case 0x83a49b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4f8) | 0) >>> 0), 32); // 83a49b: cmp eax, dword ptr [0x9cf4f8]
        if (R.zf) { pc = 0x83a65d; continue; } // 83a4a1: je 0x83a65d
        pc = 0x83a4a7; continue;
      case 0x83a4a7:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 83a4a7: fild dword ptr [esp + 0x10]
        R.fcom(R.st[0], 25000.0); // 83a4ab: fcom qword ptr [0x9688d0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83a4b1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 83a4b3: test ah, 0x41
        if (!R.zf) { pc = 0x83a65b; continue; } // 83a4b6: jne 0x83a65b
        pc = 0x83a4bc; continue;
      case 0x83a4bc:
        R.st[0] = R.st[0] - 25000.0; // 83a4bc: fsub qword ptr [0x9688d0]
        R.st[0] = R.st[0] * 0.25; // 83a4c2: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 25000.0; // 83a4c8: fadd qword ptr [0x9688d0]
        R.ftol(); // 83a4ce: call 0x945640
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83a4d3: mov dword ptr [edi + 0xc], eax
        pc = 0x83a65d; continue; // 83a4d6: jmp 0x83a65d
      case 0x83a4db:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83a4db: movsx eax, dl
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 83a4de: fild dword ptr [esp + 0x10]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 83a4e2: imul eax, eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 83a4e5: lea ecx, [eax + eax*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 83a4e8: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 83a4ec: fild dword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 83a4f0: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83a4f2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 83a4f4: test ah, 0x41
        if (!R.zf) { pc = 0x83a4fc; continue; } // 83a4f7: jne 0x83a4fc
        pc = 0x83a4f9; continue;
      case 0x83a4f9:
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 83a4f9: mov dword ptr [edi + 0xc], ecx
        pc = 0x83a4fc; continue;
      case 0x83a4fc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83a4fc: mov al, byte ptr [esi + 0x64]
        R.fpush(R.m.s32(((R.edi + 0xc) | 0) >>> 0)); // 83a4ff: fild dword ptr [edi + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 83a502: cmp al, 1
        if (R.zf) { pc = 0x83a536; continue; } // 83a504: je 0x83a536
        pc = 0x83a506; continue;
      case 0x83a506:
        R.fcom(R.st[0], 250.0); // 83a506: fcom qword ptr [0x968898]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83a50c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 83a50e: test ah, 0x41
        if (!R.zf) { pc = 0x83a65b; continue; } // 83a511: jne 0x83a65b
        pc = 0x83a517; continue;
      case 0x83a517:
        R.st[0] = R.st[0] - 250.0; // 83a517: fsub qword ptr [0x968898]
        R.st[0] = R.st[0] * 0.2; // 83a51d: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 250.0; // 83a523: fadd qword ptr [0x968898]
        R.ftol(); // 83a529: call 0x945640
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83a52e: mov dword ptr [edi + 0xc], eax
        pc = 0x83a65d; continue; // 83a531: jmp 0x83a65d
      case 0x83a536:
        R.fcom(R.st[0], 500.0); // 83a536: fcom qword ptr [0x968878]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83a53c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 83a53e: test ah, 0x41
        if (!R.zf) { pc = 0x83a65b; continue; } // 83a541: jne 0x83a65b
        pc = 0x83a547; continue;
      case 0x83a547:
        R.st[0] = R.st[0] - 500.0; // 83a547: fsub qword ptr [0x968878]
        R.st[0] = R.st[0] * 0.2; // 83a54d: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 500.0; // 83a553: fadd qword ptr [0x968878]
        R.ftol(); // 83a559: call 0x945640
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83a55e: mov dword ptr [edi + 0xc], eax
        pc = 0x83a65d; continue; // 83a561: jmp 0x83a65d
      case 0x83a566:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83a566: mov al, byte ptr [esi + 0x64]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 83a569: fild dword ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 83a56d: cmp al, 1
        if (R.zf) { pc = 0x83a5a1; continue; } // 83a56f: je 0x83a5a1
        pc = 0x83a571; continue;
      case 0x83a571:
        R.fcom(R.st[0], 250.0); // 83a571: fcom qword ptr [0x968898]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83a577: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 83a579: test ah, 0x41
        if (!R.zf) { pc = 0x83a65b; continue; } // 83a57c: jne 0x83a65b
        pc = 0x83a582; continue;
      case 0x83a582:
        R.st[0] = R.st[0] - 250.0; // 83a582: fsub qword ptr [0x968898]
        R.st[0] = R.st[0] * 0.1; // 83a588: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + 250.0; // 83a58e: fadd qword ptr [0x968898]
        R.ftol(); // 83a594: call 0x945640
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83a599: mov dword ptr [edi + 0xc], eax
        pc = 0x83a65d; continue; // 83a59c: jmp 0x83a65d
      case 0x83a5a1:
        R.fcom(R.st[0], 350.0); // 83a5a1: fcom qword ptr [0x96f870]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83a5a7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 83a5a9: test ah, 0x41
        if (!R.zf) { pc = 0x83a65b; continue; } // 83a5ac: jne 0x83a65b
        pc = 0x83a5b2; continue;
      case 0x83a5b2:
        R.st[0] = R.st[0] - 350.0; // 83a5b2: fsub qword ptr [0x96f870]
        R.st[0] = R.st[0] * 0.1; // 83a5b8: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + 350.0; // 83a5be: fadd qword ptr [0x96f870]
        R.ftol(); // 83a5c4: call 0x945640
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83a5c9: mov dword ptr [edi + 0xc], eax
        pc = 0x83a65d; continue; // 83a5cc: jmp 0x83a65d
      case 0x83a5d1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83a5d1: mov al, byte ptr [esi + 0x64]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 83a5d4: fild dword ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 83a5d8: cmp al, 1
        if (R.zf) { pc = 0x83a605; continue; } // 83a5da: je 0x83a605
        pc = 0x83a5dc; continue;
      case 0x83a5dc:
        R.fcom(R.st[0], 100.0); // 83a5dc: fcom qword ptr [0x9688a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83a5e2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 83a5e4: test ah, 0x41
        if (!R.zf) { pc = 0x83a65b; continue; } // 83a5e7: jne 0x83a65b
        pc = 0x83a5e9; continue;
      case 0x83a5e9:
        R.st[0] = R.st[0] - 100.0; // 83a5e9: fsub qword ptr [0x9688a8]
        R.st[0] = R.st[0] * 0.15; // 83a5ef: fmul qword ptr [0x968f20]
        R.st[0] = R.st[0] + 100.0; // 83a5f5: fadd qword ptr [0x9688a8]
        R.ftol(); // 83a5fb: call 0x945640
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83a600: mov dword ptr [edi + 0xc], eax
        pc = 0x83a65d; continue; // 83a603: jmp 0x83a65d
      case 0x83a605:
        R.fcom(R.st[0], 200.0); // 83a605: fcom qword ptr [0x96a648]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83a60b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 83a60d: test ah, 0x41
        if (!R.zf) { pc = 0x83a65b; continue; } // 83a610: jne 0x83a65b
        pc = 0x83a612; continue;
      case 0x83a612:
        R.st[0] = R.st[0] - 200.0; // 83a612: fsub qword ptr [0x96a648]
        R.st[0] = R.st[0] * 0.15; // 83a618: fmul qword ptr [0x968f20]
        R.st[0] = R.st[0] + 200.0; // 83a61e: fadd qword ptr [0x96a648]
        R.ftol(); // 83a624: call 0x945640
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83a629: mov dword ptr [edi + 0xc], eax
        pc = 0x83a65d; continue; // 83a62c: jmp 0x83a65d
      case 0x83a62e:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 83a62e: fild dword ptr [esp + 0x10]
        R.fcom(R.st[0], 20000.0); // 83a632: fcom qword ptr [0x968888]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83a638: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 83a63a: test ah, 0x41
        if (!R.zf) { pc = 0x83a65b; continue; } // 83a63d: jne 0x83a65b
        pc = 0x83a63f; continue;
      case 0x83a63f:
        R.st[0] = R.st[0] - 20000.0; // 83a63f: fsub qword ptr [0x968888]
        R.st[0] = R.st[0] * 0.25; // 83a645: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 20000.0; // 83a64b: fadd qword ptr [0x968888]
        R.ftol(); // 83a651: call 0x945640
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83a656: mov dword ptr [edi + 0xc], eax
        pc = 0x83a65d; continue; // 83a659: jmp 0x83a65d
      case 0x83a65b:
        R.fpop(); // 83a65b: fstp st(0)
        pc = 0x83a65d; continue;
      case 0x83a65d:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 83a65d: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83a660: test eax, eax
        if (R.zf) { pc = 0x83a697; continue; } // 83a662: je 0x83a697
        pc = 0x83a664; continue;
      case 0x83a664:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 83a664: test esi, esi
        if (R.zf) { pc = 0x83a681; continue; } // 83a666: je 0x83a681
        pc = 0x83a668; continue;
      case 0x83a668:
        R.push(0x0); // 83a668: push 0
        R.push(0x0); // 83a66a: push 0
        R.push(0x1); // 83a66c: push 1
        R.push(0x0); // 83a66e: push 0
        R.push((R.esi >>> 0)); // 83a670: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83a671: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83a676: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83a679: test eax, eax
        if (R.zf) { pc = 0x83a681; continue; } // 83a67b: je 0x83a681
        pc = 0x83a67d; continue;
      case 0x83a67d:
        R.push(0x1); // 83a67d: push 1
        pc = 0x83a683; continue; // 83a67f: jmp 0x83a683
      case 0x83a681:
        R.push(0x0); // 83a681: push 0
        pc = 0x83a683; continue;
      case 0x83a683:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83a683: mov ecx, dword ptr [0xae1050]
        R.push(0xffffffff); // 83a689: push -1
        R.push(0x0); // 83a68b: push 0
        R.push((R.esi >>> 0)); // 83a68d: push esi
        R.push((R.ebp >>> 0)); // 83a68e: push ebp
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 83a68f: call 0x4d0c60
        R.m.w32(((R.ebp + 0x52) | 0) >>> 0, (R.eax >>> 0)); // 83a694: mov dword ptr [ebp + 0x52], eax
        pc = 0x83a697; continue;
      case 0x83a697:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 83a697: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 83a69b: mov ecx, dword ptr [0xae2364]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 83a6a1: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 83a6a2: add ebp, 0x6e
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 83a6a5: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 83a6a7: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x83a264; continue; } // 83a6ab: jl 0x83a264
        pc = 0x83a6b1; continue;
      case 0x83a6b1:
        R.ecx = ((R.ebx >>> 0)) | 0; // 83a6b1: mov ecx, ebx
        R.call(0x83a780, { n: 0, thisEcx: true, calleeClean: false }); // 83a6b3: call 0x83a780
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 83a6b8: mov ecx, dword ptr [0xae235c]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 83a6be: xor esi, esi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 83a6c0: test ecx, ecx
        if (R.cLE) { pc = 0x83a714; continue; } // 83a6c2: jle 0x83a714
        pc = 0x83a6c4; continue;
      case 0x83a6c4:
        R.edx = (R.m.u32(((0xae2d1c) | 0) >>> 0)) | 0; // 83a6c4: mov edx, dword ptr [0xae2d1c]
        R.eax = ((R.esi >>> 0)) | 0; // 83a6ca: mov eax, esi
        R.ebp = (0x64) | 0; // 83a6cc: mov ebp, 0x64
        R.edi = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 83a6d1: mov edi, dword ptr [edx + esi*4]
        R.edx = R.eax < 0 ? -1 : 0; // 83a6d4: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 83a6d5: idiv ebp
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 83a6d7: test edx, edx
        if (!R.zf) { pc = 0x83a6ee; continue; } // 83a6d9: jne 0x83a6ee
        pc = 0x83a6db; continue;
      case 0x83a6db:
        R.push(0xffffffff); // 83a6db: push -1
        R.push((R.ecx >>> 0)); // 83a6dd: push ecx
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 83a6de: lea eax, [esp + 0x28]
        R.push((R.esi >>> 0)); // 83a6e2: push esi
        R.push((R.eax >>> 0)); // 83a6e3: push eax
        R.ecx = (0xb74450) | 0; // 83a6e4: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 83a6e9: call 0x802f80
        pc = 0x83a6ee; continue;
      case 0x83a6ee:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 83a6ee: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 83a6f4: lea ecx, [edi + edi*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 83a6f7: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 83a6fa: add ecx, edi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 83a6fc: add edx, edi
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 83a6fe: lea eax, [edx + ecx*4]
        R.ecx = ((R.ebx >>> 0)) | 0; // 83a701: mov ecx, ebx
        R.push((R.eax >>> 0)); // 83a703: push eax
        R.call(0x83b6e0, { n: 1, thisEcx: true, calleeClean: true }); // 83a704: call 0x83b6e0
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 83a709: mov ecx, dword ptr [0xae235c]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 83a70f: inc esi
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 83a710: cmp esi, ecx
        if (R.cL) { pc = 0x83a6c4; continue; } // 83a712: jl 0x83a6c4
        pc = 0x83a714; continue;
      case 0x83a714:
        R.push(0xffffffff); // 83a714: push -1
        R.push((R.ecx >>> 0)); // 83a716: push ecx
        R.push((R.ecx >>> 0)); // 83a717: push ecx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 83a718: lea ecx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 83a71c: push ecx
        R.ecx = (0xb74450) | 0; // 83a71d: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 83a722: call 0x802f80
        R.edi = (R.pop()) | 0; // 83a727: pop edi
        R.esi = (R.pop()) | 0; // 83a728: pop esi
        R.ebp = (R.pop()) | 0; // 83a729: pop ebp
        R.ebx = (R.pop()) | 0; // 83a72a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x74, 32)) | 0; // 83a72b: add esp, 0x74
        return R.ret(0); // 83a72e: ret 
      default: throw new Error(`f_83a1b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
