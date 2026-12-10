// 0x4d8610 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4d0c60=5c, 4d1600=6tc, 4d71b0=2tc, 544710=0, 5e8290=9, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c, 842c00=2tc, 8676f0=0t, 867700=2tc, 8c1870=1tc, 8c5cf0=3tc, 8c5e40=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4d8610(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4d8610;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4d8610:
        R.eax = (0) | 0; // 4d8610: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 4d8616: push -1
        R.push(0x956f4b); // 4d8618: push 0x956f4b
        R.push((R.eax >>> 0)); // 4d861d: push eax
        /* fs */ // 4d861e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2ec, 32)) | 0; // 4d8625: sub esp, 0x2ec
        R.push((R.ebx >>> 0)); // 4d862b: push ebx
        R.push((R.ebp >>> 0)); // 4d862c: push ebp
        R.push((R.esi >>> 0)); // 4d862d: push esi
        R.push((R.edi >>> 0)); // 4d862e: push edi
        R.edi = (R.m.u32(((R.esp + 0x30c) | 0) >>> 0)) | 0; // 4d862f: mov edi, dword ptr [esp + 0x30c]
        R.ebp = ((R.ecx >>> 0)) | 0; // 4d8636: mov ebp, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4d8638: test edi, edi
        if (!R.zf) { pc = 0x4d86a3; continue; } // 4d863a: jne 0x4d86a3
        pc = 0x4d863c; continue;
      case 0x4d863c:
        R.eax = (((R.esp + 0xfc) | 0)) | 0; // 4d863c: lea eax, [esp + 0xfc]
        R.ecx = (((R.esp + 0x1fc) | 0)) | 0; // 4d8643: lea ecx, [esp + 0x1fc]
        R.push((R.eax >>> 0)); // 4d864a: push eax
        R.push((R.ecx >>> 0)); // 4d864b: push ecx
        R.push((R.edi >>> 0)); // 4d864c: push edi
        R.push((R.edi >>> 0)); // 4d864d: push edi
        R.push(0x9a8190); // 4d864e: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4d8653: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4d8658: add esp, 0x14
        R.edx = (((R.esp + 0xfc) | 0)) | 0; // 4d865b: lea edx, [esp + 0xfc]
        R.eax = (((R.esp + 0x1fc) | 0)) | 0; // 4d8662: lea eax, [esp + 0x1fc]
        R.push(0x2999); // 4d8669: push 0x2999
        R.push((R.edx >>> 0)); // 4d866e: push edx
        R.push((R.eax >>> 0)); // 4d866f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4d8670: call 0x90d130
        R.push((R.eax >>> 0)); // 4d8675: push eax
        R.push(0x9870e8); // 4d8676: push 0x9870e8
        R.push(0xae24d0); // 4d867b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4d8680: call 0x944c9f
        R.push((R.edi >>> 0)); // 4d8685: push edi
        R.push(0xae24d0); // 4d8686: push 0xae24d0
        R.push(0x9870e0); // 4d868b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4d8690: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4d8695: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4d8698: mov dword ptr [0xb67a34], edi
        pc = 0x4d8969; continue; // 4d869e: jmp 0x4d8969
      case 0x4d86a3:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 4d86a3: mov eax, dword ptr [edi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d86a6: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d86ac: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d86ae: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d86b1: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d86b4: add ecx, eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4d86b6: mov eax, dword ptr [edi]
        R.ebx = (((R.edx + R.ecx * 4) | 0)) | 0; // 4d86b8: lea ebx, [edx + ecx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d86bb: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 4d86be: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d86c1: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4d86c4: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 4d86c9: lea esi, [eax + edx*2]
        R.eax = (R.m.u32(((R.eax + R.edx * 2 + 0x61) | 0) >>> 0)) | 0; // 4d86cc: mov eax, dword ptr [eax + edx*2 + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d86d0: test eax, eax
        if (R.zf) { pc = 0x4d8969; continue; } // 4d86d2: je 0x4d8969
        pc = 0x4d86d8; continue;
      case 0x4d86d8:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4d86d8: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebx >>> 0)); // 4d86de: push ebx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 4d86df: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d86e4: test eax, eax
        if (!R.zf) { pc = 0x4d87ff; continue; } // 4d86e6: jne 0x4d87ff
        pc = 0x4d86ec; continue;
      case 0x4d86ec:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d86ec: mov cl, byte ptr [edi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 4d86ef: and cl, 0xf0
        R.sub(((R.ecx >>> 0) & 0xff), 0x10, 8); // 4d86f2: cmp cl, 0x10
        if (R.zf) { pc = 0x4d8781; continue; } // 4d86f5: je 0x4d8781
        pc = 0x4d86fb; continue;
      case 0x4d86fb:
        R.push(0x1); // 4d86fb: push 1
        R.push(0x1); // 4d86fd: push 1
        R.push((R.eax >>> 0)); // 4d86ff: push eax
        R.push((R.esi >>> 0)); // 4d8700: push esi
        R.push((R.eax >>> 0)); // 4d8701: push eax
        R.push((R.ebx >>> 0)); // 4d8702: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 4d8703: mov ecx, ebp
        R.call(0x4d1600, { n: 6, thisEcx: true, calleeClean: true }); // 4d8705: call 0x4d1600
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4d870a: mov dword ptr [esp + 0x10], eax
        R.push(0x0); // 4d870e: push 0
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4d8710: fild dword ptr [esp + 0x14]
        R.push(0xffffffff); // 4d8714: push -1
        R.push(0x0); // 4d8716: push 0
        R.push((R.ebx >>> 0)); // 4d8718: push ebx
        R.push((R.esi >>> 0)); // 4d8719: push esi
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 4d871a: fstp qword ptr [esp + 0x28]
        R.ecx = ((R.ebp >>> 0)) | 0; // 4d871e: mov ecx, ebp
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 4d8720: call 0x4d0c60
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4d8725: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 4d8729: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.5; // 4d872d: fmul qword ptr [0x968940]
        R.fcom(R.st[0], R.f64(((R.esp + 0x14) | 0))); R.fpop(); // 4d8733: fcomp qword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4d8737: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4d8739: test ah, 0x41
        if (!R.zf) { pc = 0x4d8781; continue; } // 4d873c: jne 0x4d8781
        pc = 0x4d873e; continue;
      case 0x4d873e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d873e: mov al, byte ptr [edi + 0x4e]
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 4d8741: test al, 2
        if (R.zf) { pc = 0x4d874a; continue; } // 4d8743: je 0x4d874a
        pc = 0x4d8745; continue;
      case 0x4d8745:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 4d8745: and al, 0xfd
        R.m.w8(((R.edi + 0x4e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d8747: mov byte ptr [edi + 0x4e], al
        pc = 0x4d874a; continue;
      case 0x4d874a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d874a: mov al, byte ptr [edi + 0x4e]
        R.push(0x0); // 4d874d: push 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x8, 8)) & 0xff) << 0)) | 0; // 4d874f: or al, 8
        R.push(0xc); // 4d8751: push 0xc
        R.push((R.esi >>> 0)); // 4d8753: push esi
        R.m.w8(((R.edi + 0x4e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d8754: mov byte ptr [edi + 0x4e], al
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 4d8757: call 0x544710
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4d875c: mov edx, dword ptr [0xde1f54]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4d8762: add esp, 0xc
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 4d8765: mov ecx, dword ptr [edx + 0x856]
        R.push(0x1); // 4d876b: push 1
        R.push((R.esi >>> 0)); // 4d876d: push esi
        R.call(0x842c00, { n: 2, thisEcx: true, calleeClean: true }); // 4d876e: call 0x842c00
        R.push((R.ebx >>> 0)); // 4d8773: push ebx
        R.push((R.esi >>> 0)); // 4d8774: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 4d8775: mov ecx, ebp
        R.call(0x4d71b0, { n: 2, thisEcx: true, calleeClean: true }); // 4d8777: call 0x4d71b0
        pc = 0x4d8969; continue; // 4d877c: jmp 0x4d8969
      case 0x4d8781:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 4d8781: movsx eax, byte ptr [esi + 0x59]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d8785: mov cl, byte ptr [edi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 4d8788: add eax, 5
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4d878b: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d878e: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 4d8791: lea edx, [ecx + eax*4]
        R.push((R.edx >>> 0)); // 4d8794: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4d8795: call 0x90cfc0
        R.push(0x32); // 4d879a: push 0x32
        R.ebx = ((R.eax >>> 0)) | 0; // 4d879c: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4d879e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4d87a3: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 4d87a6: cmp ebx, eax
        if (!R.cL) { pc = 0x4d87b8; continue; } // 4d87a8: jge 0x4d87b8
        pc = 0x4d87aa; continue;
      case 0x4d87aa:
        R.push(0x0); // 4d87aa: push 0
        R.push(0x10000); // 4d87ac: push 0x10000
        R.ecx = ((R.edi >>> 0)) | 0; // 4d87b1: mov ecx, edi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 4d87b3: call 0x867700
        pc = 0x4d87b8; continue;
      case 0x4d87b8:
        R.push(0x0); // 4d87b8: push 0
        R.push(0xfffffff4); // 4d87ba: push -0xc
        R.push((R.esi >>> 0)); // 4d87bc: push esi
        R.call(0x544710, { n: 0, thisEcx: false, calleeClean: false }); // 4d87bd: call 0x544710
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d87c2: mov al, byte ptr [esi + 0x59]
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 4d87c5: mov cl, 5
        { const p = ((R.eax << 24) >> 24) * ((((R.ecx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 4d87c7: imul cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d87c9: mov cl, byte ptr [edi + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x38, 8)) & 0xff) << 0)) | 0; // 4d87cc: add al, 0x38
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4d87ce: movsx edx, cl
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4d87d1: movsx esi, al
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 4d87d4: add edx, esi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4d87d6: add esp, 0xc
        R.sub((R.edx >>> 0), 0x64, 32); // 4d87d9: cmp edx, 0x64
        if (R.cLE) { pc = 0x4d87e7; continue; } // 4d87dc: jle 0x4d87e7
        pc = 0x4d87de; continue;
      case 0x4d87de:
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, 0x64); // 4d87de: mov byte ptr [edi + 0x44], 0x64
        pc = 0x4d8969; continue; // 4d87e2: jmp 0x4d8969
      case 0x4d87e7:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 4d87e7: cmp edx, -0x64
        if (!R.cL) { pc = 0x4d87f5; continue; } // 4d87ea: jge 0x4d87f5
        pc = 0x4d87ec; continue;
      case 0x4d87ec:
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, 0x9c); // 4d87ec: mov byte ptr [edi + 0x44], 0x9c
        pc = 0x4d8969; continue; // 4d87f0: jmp 0x4d8969
      case 0x4d87f5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d87f5: add cl, al
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4d87f7: mov byte ptr [edi + 0x44], cl
        pc = 0x4d8969; continue; // 4d87fa: jmp 0x4d8969
      case 0x4d87ff:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4d87ff: mov ecx, dword ptr [0xde1f54]
        R.push((R.esi >>> 0)); // 4d8805: push esi
        R.call(0x8c1870, { n: 1, thisEcx: true, calleeClean: true }); // 4d8806: call 0x8c1870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d880b: test eax, eax
        if (!R.zf) { pc = 0x4d8969; continue; } // 4d880d: jne 0x4d8969
        pc = 0x4d8813; continue;
      case 0x4d8813:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4d8813: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 4d8819: push eax
        R.push((R.eax >>> 0)); // 4d881a: push eax
        R.push((R.esi >>> 0)); // 4d881b: push esi
        R.call(0x8c5cf0, { n: 3, thisEcx: true, calleeClean: true }); // 4d881c: call 0x8c5cf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d8821: test eax, eax
        if (!R.zf) { pc = 0x4d8969; continue; } // 4d8823: jne 0x4d8969
        pc = 0x4d8829; continue;
      case 0x4d8829:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4d8829: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 4d882f: push eax
        R.push((R.esi >>> 0)); // 4d8830: push esi
        R.call(0x8c5e40, { n: 2, thisEcx: true, calleeClean: true }); // 4d8831: call 0x8c5e40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d8836: test eax, eax
        if (!R.zf) { pc = 0x4d8969; continue; } // 4d8838: jne 0x4d8969
        pc = 0x4d883e; continue;
      case 0x4d883e:
        R.push((R.eax >>> 0)); // 4d883e: push eax
        R.push(0xbbf); // 4d883f: push 0xbbf
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d8844: lea ecx, [esp + 0x24]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 4d8848: call 0x77bbe0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4d884d: mov eax, dword ptr [ebx]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4d884f: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 4d8853: push eax
        R.push(0x0); // 4d8854: push 0
        R.m.w32(((R.esp + 0x30c) | 0) >>> 0, 0x0); // 4d8856: mov dword ptr [esp + 0x30c], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d8861: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d8866: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 4d8868: push ecx
        R.push(0x2); // 4d8869: push 2
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d886b: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d886f: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d8874: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4d8877: lea ecx, [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 4d887b: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 4d887e: push eax
        R.push(0x3); // 4d887f: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d8881: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4d8886: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 4d8889: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4d888c: lea ecx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 4d8890: push edx
        R.push(0x4); // 4d8891: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d8893: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4d8898: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 4d889b: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 4d889e: push ecx
        R.push(0x5); // 4d889f: push 5
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d88a1: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d88a5: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 4d88aa: mov edx, dword ptr [edi + 0x45]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4d88ad: lea ecx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 4d88b1: push edx
        R.push(0x6); // 4d88b2: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d88b4: call 0x785790
        R.push(0x0); // 4d88b9: push 0
        R.push(0x7); // 4d88bb: push 7
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d88bd: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d88c1: call 0x785790
        R.push(0x0); // 4d88c6: push 0
        R.push(0x8); // 4d88c8: push 8
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d88ca: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d88ce: call 0x785790
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 4d88d3: movsx eax, byte ptr [esi + 0x59]
        R.push((R.eax >>> 0)); // 4d88d7: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4d88d8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4d88dd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d88e0: test eax, eax
        if (R.zf) { pc = 0x4d88f5; continue; } // 4d88e2: je 0x4d88f5
        pc = 0x4d88e4; continue;
      case 0x4d88e4:
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 4d88e4: movsx ecx, byte ptr [esi + 0x5b]
        R.push((R.ecx >>> 0)); // 4d88e8: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4d88e9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4d88ee: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d88f1: test eax, eax
        if (!R.zf) { pc = 0x4d8908; continue; } // 4d88f3: jne 0x4d8908
        pc = 0x4d88f5; continue;
      case 0x4d88f5:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4d88f5: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d88f8: test eax, eax
        if (R.zf) { pc = 0x4d8908; continue; } // 4d88fa: je 0x4d8908
        pc = 0x4d88fc; continue;
      case 0x4d88fc:
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x128e, 16); // 4d88fc: cmp word ptr [eax + 0xd], 0x128e
        if (R.cLE) { pc = 0x4d8908; continue; } // 4d8902: jle 0x4d8908
        pc = 0x4d8904; continue;
      case 0x4d8904:
        R.push(0x1); // 4d8904: push 1
        pc = 0x4d890a; continue; // 4d8906: jmp 0x4d890a
      case 0x4d8908:
        R.push(0x0); // 4d8908: push 0
        pc = 0x4d890a; continue;
      case 0x4d890a:
        R.push(0x9); // 4d890a: push 9
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d890c: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d8910: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 4d8915: mov eax, dword ptr [esi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d8918: test eax, eax
        if (R.zf) { pc = 0x4d8921; continue; } // 4d891a: je 0x4d8921
        pc = 0x4d891c; continue;
      case 0x4d891c:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4d891c: mov edx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 4d891e: push edx
        pc = 0x4d8923; continue; // 4d891f: jmp 0x4d8923
      case 0x4d8921:
        R.push(0xffffffff); // 4d8921: push -1
        pc = 0x4d8923; continue;
      case 0x4d8923:
        R.push(0xa); // 4d8923: push 0xa
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d8925: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d8929: call 0x785790
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x20, 8); // 4d892e: cmp byte ptr [esi + 0x18], 0x20
        if (R.cLE) { pc = 0x4d8938; continue; } // 4d8932: jle 0x4d8938
        pc = 0x4d8934; continue;
      case 0x4d8934:
        R.push(0x1); // 4d8934: push 1
        pc = 0x4d893a; continue; // 4d8936: jmp 0x4d893a
      case 0x4d8938:
        R.push(0x0); // 4d8938: push 0
        pc = 0x4d893a; continue;
      case 0x4d893a:
        R.push(0xb); // 4d893a: push 0xb
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d893c: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d8940: call 0x785790
        R.ecx = ((R.edi >>> 0)) | 0; // 4d8945: mov ecx, edi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 4d8947: call 0x8676f0
        R.push((R.eax >>> 0)); // 4d894c: push eax
        R.push(0xc); // 4d894d: push 0xc
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d894f: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d8953: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4d8958: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4d895e: lea eax, [esp + 0x1c]
        R.push((R.ebx >>> 0)); // 4d8962: push ebx
        R.push((R.eax >>> 0)); // 4d8963: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 4d8964: call 0x7861e0
        pc = 0x4d8969; continue;
      case 0x4d8969:
        R.ecx = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 4d8969: mov ecx, dword ptr [esp + 0x2fc]
        R.edi = (R.pop()) | 0; // 4d8970: pop edi
        R.esi = (R.pop()) | 0; // 4d8971: pop esi
        R.ebp = (R.pop()) | 0; // 4d8972: pop ebp
        R.ebx = (R.pop()) | 0; // 4d8973: pop ebx
        /* fs */ // 4d8974: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2f8, 32)) | 0; // 4d897b: add esp, 0x2f8
        return R.ret(1); // 4d8981: ret 4
      default: throw new Error(`f_4d8610: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
