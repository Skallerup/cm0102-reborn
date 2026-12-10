// 0x8e05d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 786780=1tc, 7875e0=1c, 8d1130=4tc, 8e7a70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e05d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e05d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e05d0:
        R.push(0xffffffff); // 8e05d0: push -1
        R.push(0x96469b); // 8e05d2: push 0x96469b
        R.eax = (0) | 0; // 8e05d7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8e05dd: push eax
        /* fs */ // 8e05de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x15c, 32)) | 0; // 8e05e5: sub esp, 0x15c
        R.push((R.esi >>> 0)); // 8e05eb: push esi
        R.push((R.edi >>> 0)); // 8e05ec: push edi
        R.edi = (R.m.u32(((R.esp + 0x174) | 0) >>> 0)) | 0; // 8e05ed: mov edi, dword ptr [esp + 0x174]
        R.push(0x1e); // 8e05f4: push 0x1e
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x0); // 8e05f6: mov byte ptr [esp + 0xe], 0
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8e05fb: mov eax, dword ptr [edi + 0xc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e05fe: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8e0601: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8e0604: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8e060a: lea eax, [eax + eax*4]
        R.esi = (((R.edx + R.eax * 2) | 0)) | 0; // 8e060d: lea esi, [edx + eax*2]
        R.eax = (((R.esp + 0xf0) | 0)) | 0; // 8e0610: lea eax, [esp + 0xf0]
        R.push((R.eax >>> 0)); // 8e0617: push eax
        R.push(0xf); // 8e0618: push 0xf
        R.push((R.edi >>> 0)); // 8e061a: push edi
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8e061b: call 0x8d1130
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8e0620: test al, al
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8e0622: mov byte ptr [esp + 0xb], al
        if (R.zf) { pc = 0x8e08bd; continue; } // 8e0626: je 0x8e08bd
        pc = 0x8e062c; continue;
      case 0x8e062c:
        R.push(0x0); // 8e062c: push 0
        R.push(0xfb3); // 8e062e: push 0xfb3
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e0633: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8e0637: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e063c: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x16c) | 0) >>> 0, 0x0); // 8e063e: mov dword ptr [esp + 0x16c], 0
        R.push((R.ecx >>> 0)); // 8e0649: push ecx
        R.push(0x0); // 8e064a: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e064c: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e0650: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e0655: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e0658: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8e065c: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8e065f: push eax
        R.push(0x1); // 8e0660: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e0662: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8e0667: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e066a: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e066d: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e0671: push edx
        R.push(0x2); // 8e0672: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e0674: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8e0679: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8e067c: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8e067f: push ecx
        R.push(0x3); // 8e0680: push 3
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e0682: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e0686: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8e068b: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e068e: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e0692: push edx
        R.push(0x4); // 8e0693: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e0695: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e069a: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e06a0: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e06a1: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e06a6: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e06a8: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e0715; continue; } // 8e06ad: je 0x8e0715
        pc = 0x8e06af; continue;
      case 0x8e06af:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e06af: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e06b2: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8e06b5: cmp cl, 5
        if (R.zf) { pc = 0x8e0715; continue; } // 8e06b8: je 0x8e0715
        pc = 0x8e06ba; continue;
      case 0x8e06ba:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e06ba: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e06bd: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e06c3: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e06c5: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e06c8: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e06cb: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e06cd: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e06d0: test eax, eax
        if (R.zf) { pc = 0x8e0715; continue; } // 8e06d2: je 0x8e0715
        pc = 0x8e06d4; continue;
      case 0x8e06d4:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e06d4: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e06da: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e06db: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e06e0: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e06e2: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e070f; continue; } // 8e06e7: je 0x8e070f
        pc = 0x8e06e9; continue;
      case 0x8e06e9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e06e9: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e06ec: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8e06ef: cmp dl, 5
        if (R.zf) { pc = 0x8e070f; continue; } // 8e06f2: je 0x8e070f
        pc = 0x8e06f4; continue;
      case 0x8e06f4:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e06f4: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e06f7: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e06fd: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8e0700: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e0703: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e0705: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8e0707: lea eax, [edx + ecx*4]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 8e070a: mov eax, dword ptr [edx + ecx*4]
        pc = 0x8e0718; continue; // 8e070d: jmp 0x8e0718
      case 0x8e070f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e070f: xor eax, eax
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e0711: mov eax, dword ptr [eax]
        pc = 0x8e0718; continue; // 8e0713: jmp 0x8e0718
      case 0x8e0715:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8e0715: or eax, 0xffffffff
        pc = 0x8e0718; continue;
      case 0x8e0718:
        R.push((R.ebx >>> 0)); // 8e0718: push ebx
        R.push((R.eax >>> 0)); // 8e0719: push eax
        R.push(0x5); // 8e071a: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e071c: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e0720: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x1b) | 0) >>> 0)) | 0; // 8e0725: mov eax, dword ptr [edi + 0x1b]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e0728: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8e072c: push eax
        R.push(0x6); // 8e072d: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e072f: call 0x785790
        R.ecx = (((R.m.u8(((R.edi + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 8e0734: movsx ecx, byte ptr [edi + 0x2f]
        R.push((R.ecx >>> 0)); // 8e0738: push ecx
        R.push(0x7); // 8e0739: push 7
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e073b: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e073f: call 0x785790
        R.push(0x1); // 8e0744: push 1
        R.push(0x0); // 8e0746: push 0
        R.push(0x1); // 8e0748: push 1
        R.push(0x0); // 8e074a: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 8e074c: mov ecx, edi
        R.call(0x8e7a70, { n: 4, thisEcx: true, calleeClean: true }); // 8e074e: call 0x8e7a70
        R.push((R.eax >>> 0)); // 8e0753: push eax
        R.push(0x8); // 8e0754: push 8
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e0756: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e075a: call 0x785790
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e075f: mov dl, byte ptr [edi + 0x30]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e0762: lea ecx, [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8e0766: shl dl, 4
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e0769: movsx eax, dl
        R.eax = (R.sar((R.eax >>> 0), 0x4, 32)) | 0; // 8e076c: sar eax, 4
        R.push((R.eax >>> 0)); // 8e076f: push eax
        R.push(0x9); // 8e0770: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e0772: call 0x785790
        R.esi = (R.m.u32(((R.esp + 0x17c) | 0) >>> 0)) | 0; // 8e0777: mov esi, dword ptr [esp + 0x17c]
        R.ecx = (((R.m.u16(((R.esi) | 0) >>> 0)) << 16 >> 16)) | 0; // 8e077e: movsx ecx, word ptr [esi]
        R.push((R.ecx >>> 0)); // 8e0781: push ecx
        R.push(0xa); // 8e0782: push 0xa
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e0784: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e0788: call 0x785790
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8e078d: xor edx, edx
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e078f: lea ecx, [esp + 0x10]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8e0793: mov dx, word ptr [esi + 2]
        R.push((R.edx >>> 0)); // 8e0797: push edx
        R.push(0xb); // 8e0798: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e079a: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8e079f: mov eax, dword ptr [edi + 4]
        R.ebx = ((R.ebx & 0xffffff00) | (((0xd) & 0xff) << 0)) | 0; // 8e07a2: mov bl, 0xd
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e07a4: test eax, eax
        if (R.zf) { pc = 0x8e0848; continue; } // 8e07a6: je 0x8e0848
        pc = 0x8e07ac; continue;
      case 0x8e07ac:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8e07ac: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8e07af: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8e07b2: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8e07b5: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e07ba: test eax, eax
        if (R.zf) { pc = 0x8e0848; continue; } // 8e07bc: je 0x8e0848
        pc = 0x8e07c2; continue;
      case 0x8e07c2:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e07c2: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8e07c4: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e07ca: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8e07cd: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8e07d0: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 8e07d3: lea esi, [ecx + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e07d6: mov al, byte ptr [esp + 0xe]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8e07da: cmp al, 3
        if (!R.cL) { pc = 0x8e082e; continue; } // 8e07dc: jge 0x8e082e
        pc = 0x8e07de; continue;
      case 0x8e07de:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e07de: mov edx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8e07e0: mov al, bl
        R.push((R.edx >>> 0)); // 8e07e2: push edx
        R.push((R.eax >>> 0)); // 8e07e3: push eax
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e07e4: lea ecx, [esp + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8e07e8: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e07ea: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e07ef: mov ecx, dword ptr [esi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8e07f2: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8e07f4: inc bl
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e07f6: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e07f9: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8e07fd: push edx
        R.push((R.eax >>> 0)); // 8e07fe: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e07ff: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8e0804: mov ecx, dword ptr [esi + 8]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8e0807: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8e0809: inc bl
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e080b: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e080e: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8e0812: push edx
        R.push((R.eax >>> 0)); // 8e0813: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e0814: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8e0819: mov ecx, dword ptr [esi + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8e081c: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8e081e: inc bl
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e0820: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e0823: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8e0827: push edx
        R.push((R.eax >>> 0)); // 8e0828: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e0829: call 0x785790
        pc = 0x8e082e; continue;
      case 0x8e082e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e082e: mov dl, byte ptr [esp + 0xe]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8e0832: mov ecx, dword ptr [edi + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8e0835: inc dl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8e0837: mov byte ptr [esp + 0xe], dl
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8e083b: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e0840: test eax, eax
        if (!R.zf) { pc = 0x8e07c2; continue; } // 8e0842: jne 0x8e07c2
        pc = 0x8e0848; continue;
      case 0x8e0848:
        R.eax = (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 8e0848: movsx eax, byte ptr [esp + 0xe]
        R.push((R.eax >>> 0)); // 8e084d: push eax
        R.push(0xc); // 8e084e: push 0xc
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e0850: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e0854: call 0x785790
        R.edi = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8e0859: mov edi, dword ptr [edi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e085c: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 8e0862: add edx, edi
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 8e0864: lea ecx, [edi + edi*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8e0867: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 8e086a: add ecx, edi
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8e086c: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e086f: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 8e0875: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8e0876: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e087b: test eax, eax
        R.ebx = (R.pop()) | 0; // 8e087d: pop ebx
        if (R.zf) { pc = 0x8e0892; continue; } // 8e087e: je 0x8e0892
        pc = 0x8e0880; continue;
      case 0x8e0880:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e0880: lea ecx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 8e0884: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e0885: mov ecx, dword ptr [0xb7431c]
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 8e088b: call 0x786780
        pc = 0x8e08bd; continue; // 8e0890: jmp 0x8e08bd
      case 0x8e0892:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e0892: mov al, byte ptr [esp + 0xb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8e0896: test al, al
        if (R.cLE) { pc = 0x8e08bd; continue; } // 8e0898: jle 0x8e08bd
        pc = 0x8e089a; continue;
      case 0x8e089a:
        R.esi = (((R.esp + 0xec) | 0)) | 0; // 8e089a: lea esi, [esp + 0xec]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e08a1: movsx edi, al
        pc = 0x8e08a4; continue;
      case 0x8e08a4:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e08a4: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e08a6: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8e08ac: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e08b0: push edx
        R.push((R.eax >>> 0)); // 8e08b1: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8e08b2: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8e08b7: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8e08ba: dec edi
        if (!R.zf) { pc = 0x8e08a4; continue; } // 8e08bb: jne 0x8e08a4
        pc = 0x8e08bd; continue;
      case 0x8e08bd:
        R.ecx = (R.m.u32(((R.esp + 0x164) | 0) >>> 0)) | 0; // 8e08bd: mov ecx, dword ptr [esp + 0x164]
        R.edi = (R.pop()) | 0; // 8e08c4: pop edi
        R.esi = (R.pop()) | 0; // 8e08c5: pop esi
        /* fs */ // 8e08c6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x168, 32)) | 0; // 8e08cd: add esp, 0x168
        return R.ret(2); // 8e08d3: ret 8
      default: throw new Error(`f_8e05d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
