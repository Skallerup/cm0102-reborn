// 0x6cc540 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6cd3d0=7tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cc540(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cc540;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cc540:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 6cc540: sub esp, 0x14
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc543: mov al, byte ptr [esp + 0x24]
        R.push((R.ebx >>> 0)); // 6cc547: push ebx
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6cc548: cmp al, 1
        R.push((R.ebp >>> 0)); // 6cc54a: push ebp
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cc54b: setne al
        R.push((R.esi >>> 0)); // 6cc54e: push esi
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6cc54f: dec eax
        R.esi = ((R.ecx >>> 0)) | 0; // 6cc550: mov esi, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xb, 32)) | 0; // 6cc552: and eax, 0xb
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc555: mov cl, byte ptr [esp + 0x24]
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc559: mov byte ptr [esp + 0xd], al
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc55d: movsx eax, cl
        R.ebp = (0x4) | 0; // 6cc560: mov ebp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6cc565: mov dword ptr [esp + 0x14], eax
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6cc569: sub ebp, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc56b: mov bl, byte ptr [esp + 0x28]
        R.eax = ((R.ebp >>> 0)) | 0; // 6cc56f: mov eax, ebp
        R.push((R.edi >>> 0)); // 6cc571: push edi
        R.edx = R.eax < 0 ? -1 : 0; // 6cc572: cdq 
        R.edi = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cc573: movsx edi, byte ptr [esp + 0x11]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc578: xor eax, edx
        R.m.w32(((R.esi + 0xf5ae) | 0) >>> 0, 0x0); // 6cc57a: mov dword ptr [esi + 0xf5ae], 0
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc584: sub eax, edx
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc586: mov byte ptr [esp + 0x10], al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc58a: movsx eax, bl
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6cc58d: sub edi, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6cc58f: mov dword ptr [esp + 0x1c], eax
        R.eax = ((R.edi >>> 0)) | 0; // 6cc593: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 6cc595: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc596: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc598: sub eax, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc59a: mov dl, byte ptr [esp + 0x10]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cc59e: test dl, dl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc5a0: mov byte ptr [esp + 0x12], al
        if (!R.zf) { pc = 0x6cc5ae; continue; } // 6cc5a4: jne 0x6cc5ae
        pc = 0x6cc5a6; continue;
      case 0x6cc5a6:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc5a6: test al, al
        if (R.zf) { pc = 0x6ccb4b; continue; } // 6cc5a8: je 0x6ccb4b
        pc = 0x6cc5ae; continue;
      case 0x6cc5ae:
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cc5ae: cmp dl, al
        if (R.cL) { pc = 0x6cc5bf; continue; } // 6cc5b0: jl 0x6cc5bf
        pc = 0x6cc5b2; continue;
      case 0x6cc5b2:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 6cc5b2: cmp cl, 4
        if (R.cL) { pc = 0x6cc5c9; continue; } // 6cc5b5: jl 0x6cc5c9
        pc = 0x6cc5b7; continue;
      case 0x6cc5b7:
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6cc5b7: cmp al, dl
        if (R.cLE) { pc = 0x6cc8a4; continue; } // 6cc5b9: jle 0x6cc8a4
        pc = 0x6cc5bf; continue;
      case 0x6cc5bf:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x11) | 0) >>> 0), 8); // 6cc5bf: cmp bl, byte ptr [esp + 0x11]
        if (!R.cL) { pc = 0x6cc89c; continue; } // 6cc5c3: jge 0x6cc89c
        pc = 0x6cc5c9; continue;
      case 0x6cc5c9:
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cc5c9: cmp dl, al
        if (R.cL) { pc = 0x6cc732; continue; } // 6cc5cb: jl 0x6cc732
        pc = 0x6cc5d1; continue;
      case 0x6cc5d1:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6cc5d1: test edi, edi
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6cc5d3: setge al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6cc5d6: dec eax
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cc5d7: mov byte ptr [esp + 0x28], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 6cc5db: and al, 0xfe
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cc5dd: mov byte ptr [esp + 0x2c], bl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6cc5e1: inc eax
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 6cc5e2: cmp cl, 4
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc5e5: mov byte ptr [esp + 0x11], al
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, 0x0); // 6cc5e9: mov byte ptr [esp + 0x34], 0
        if (!R.cLE) { pc = 0x6ccb4b; continue; } // 6cc5ee: jg 0x6ccb4b
        pc = 0x6cc5f4; continue;
      case 0x6cc5f4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc5f4: mov cl, byte ptr [esp + 0x10]
        pc = 0x6cc606; continue; // 6cc5f8: jmp 0x6cc606
      case 0x6cc5fa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc5fa: mov al, byte ptr [esp + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc5fe: mov cl, byte ptr [esp + 0x10]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc602: mov bl, byte ptr [esp + 0x2c]
        pc = 0x6cc606; continue;
      case 0x6cc606:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc606: mov dl, byte ptr [esp + 0x34]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6cc60a: cmp dl, cl
        if (R.cL) { pc = 0x6cc61a; continue; } // 6cc60c: jl 0x6cc61a
        pc = 0x6cc60e; continue;
      case 0x6cc60e:
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc60e: sub dl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc610: add bl, al
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cc612: mov byte ptr [esp + 0x34], dl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cc616: mov byte ptr [esp + 0x2c], bl
        pc = 0x6cc61a; continue;
      case 0x6cc61a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc61a: mov al, byte ptr [esp + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc61e: test al, al
        if (R.cL) { pc = 0x6ccb4b; continue; } // 6cc620: jl 0x6ccb4b
        pc = 0x6cc626; continue;
      case 0x6cc626:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6cc626: cmp al, 8
        if (!R.cLE) { pc = 0x6ccb4b; continue; } // 6cc628: jg 0x6ccb4b
        pc = 0x6cc62e; continue;
      case 0x6cc62e:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cc62e: test bl, bl
        if (R.cL) { pc = 0x6ccb4b; continue; } // 6cc630: jl 0x6ccb4b
        pc = 0x6cc636; continue;
      case 0x6cc636:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6cc636: cmp bl, 0xb
        if (!R.cLE) { pc = 0x6ccb4b; continue; } // 6cc639: jg 0x6ccb4b
        pc = 0x6cc63f; continue;
      case 0x6cc63f:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc63f: movsx eax, al
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc642: movsx edi, bl
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cc645: lea ecx, [eax + eax*2]
        R.ecx = (((R.edi + R.ecx * 4) | 0)) | 0; // 6cc648: lea ecx, [edi + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6cc64b: lea ecx, [ecx + ecx*4]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6cc64e: lea edx, [ecx + ecx*8]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cc651: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cc655: sub eax, ecx
        R.ebp = (((R.esi + R.edx * 2 + 0x215e) | 0)) | 0; // 6cc657: lea ebp, [esi + edx*2 + 0x215e]
        R.edx = R.eax < 0 ? -1 : 0; // 6cc65e: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cc65f: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 6cc661: mov eax, edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc663: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc665: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6cc667: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc66b: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cc66d: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc66e: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc670: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cc672: test cl, cl
        if (R.cL) { pc = 0x6cc69b; continue; } // 6cc674: jl 0x6cc69b
        pc = 0x6cc676; continue;
      case 0x6cc676:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cc676: cmp cl, 8
        if (!R.cLE) { pc = 0x6cc69b; continue; } // 6cc679: jg 0x6cc69b
        pc = 0x6cc67b; continue;
      case 0x6cc67b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc67b: test al, al
        if (R.cL) { pc = 0x6cc69b; continue; } // 6cc67d: jl 0x6cc69b
        pc = 0x6cc67f; continue;
      case 0x6cc67f:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cc67f: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cc69b; continue; } // 6cc681: jg 0x6cc69b
        pc = 0x6cc683; continue;
      case 0x6cc683:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc683: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc686: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6cc689: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cc68c: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6cc68e: fld dword ptr [eax*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6cc695: fstp dword ptr [esp + 0x20]
        pc = 0x6cc6a3; continue; // 6cc699: jmp 0x6cc6a3
      case 0x6cc69b:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x447a0000); // 6cc69b: mov dword ptr [esp + 0x20], 0x447a0000
        pc = 0x6cc6a3; continue;
      case 0x6cc6a3:
        R.push(0x2); // 6cc6a3: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cc6a5: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6cc6aa: mov edx, dword ptr [esp + 0x40]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6cc6ae: mov ecx, dword ptr [esp + 0x34]
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6cc6b2: mov edi, dword ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cc6b6: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cc6b9: mov bl, al
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6cc6bb: mov eax, dword ptr [esp + 0x38]
        R.push((R.edx >>> 0)); // 6cc6bf: push edx
        R.push((R.eax >>> 0)); // 6cc6c0: push eax
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cc6c1: mov byte ptr [esp + 0x1c], bl
        R.push(0x1); // 6cc6c5: push 1
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6cc6c7: mov edx, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 6cc6cb: push ecx
        R.push((R.edi >>> 0)); // 6cc6cc: push edi
        R.push((R.ebp >>> 0)); // 6cc6cd: push ebp
        R.push((R.edx >>> 0)); // 6cc6ce: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6cc6cf: mov ecx, esi
        R.call(0x6cd3d0, { n: 7, thisEcx: true, calleeClean: true }); // 6cc6d1: call 0x6cd3d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc6d6: test al, al
        if (!R.zf) { pc = 0x6ccb4d; continue; } // 6cc6d8: jne 0x6ccb4d
        pc = 0x6cc6de; continue;
      case 0x6cc6de:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6cc6de: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6cc6e2: mov ecx, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6cc6e6: mov edx, dword ptr [esp + 0x30]
        R.push((R.eax >>> 0)); // 6cc6ea: push eax
        R.push((R.ecx >>> 0)); // 6cc6eb: push ecx
        R.push(0x1); // 6cc6ec: push 1
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cc6ee: test bl, bl
        R.push((R.edx >>> 0)); // 6cc6f0: push edx
        R.push((R.edi >>> 0)); // 6cc6f1: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cc6f2: sete al
        R.push((R.ebp >>> 0)); // 6cc6f5: push ebp
        R.push((R.eax >>> 0)); // 6cc6f6: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6cc6f7: mov ecx, esi
        R.call(0x6cd3d0, { n: 7, thisEcx: true, calleeClean: true }); // 6cc6f9: call 0x6cd3d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc6fe: test al, al
        if (!R.zf) { pc = 0x6ccb4d; continue; } // 6cc700: jne 0x6ccb4d
        pc = 0x6cc706; continue;
      case 0x6cc706:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc706: mov al, byte ptr [esp + 0x28]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc70a: mov cl, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc70e: mov dl, byte ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cc712: inc al
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc714: add dl, cl
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6cc716: cmp al, 4
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc718: mov byte ptr [esp + 0x28], al
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cc71c: mov byte ptr [esp + 0x34], dl
        if (R.cLE) { pc = 0x6cc5fa; continue; } // 6cc720: jle 0x6cc5fa
        pc = 0x6cc726; continue;
      case 0x6cc726:
        R.edi = (R.pop()) | 0; // 6cc726: pop edi
        R.esi = (R.pop()) | 0; // 6cc727: pop esi
        R.ebp = (R.pop()) | 0; // 6cc728: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc729: xor al, al
        R.ebx = (R.pop()) | 0; // 6cc72b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6cc72c: add esp, 0x14
        return R.ret(6); // 6cc72f: ret 0x18
      case 0x6cc732:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6cc732: test ebp, ebp
        R.edx = ((R.edx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6cc734: setge dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6cc737: dec edx
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cc738: mov byte ptr [esp + 0x28], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc73c: mov cl, byte ptr [esp + 0x11]
        R.edx = (R.logic((R.edx >>> 0) & 0xfffffffe, 32)) | 0; // 6cc740: and edx, 0xfffffffe
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6cc743: inc edx
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6cc744: cmp bl, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cc746: mov byte ptr [esp + 0x13], dl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cc74a: mov byte ptr [esp + 0x2c], bl
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, 0x0); // 6cc74e: mov byte ptr [esp + 0x34], 0
        if (!R.cLE) { pc = 0x6ccb4b; continue; } // 6cc753: jg 0x6ccb4b
        pc = 0x6cc759; continue;
      case 0x6cc759:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc759: mov cl, byte ptr [esp + 0x28]
        pc = 0x6cc76b; continue; // 6cc75d: jmp 0x6cc76b
      case 0x6cc75f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc75f: mov al, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc763: mov cl, byte ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc767: mov dl, byte ptr [esp + 0x13]
        pc = 0x6cc76b; continue;
      case 0x6cc76b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc76b: mov bl, byte ptr [esp + 0x34]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cc76f: cmp bl, al
        if (R.cL) { pc = 0x6cc77f; continue; } // 6cc771: jl 0x6cc77f
        pc = 0x6cc773; continue;
      case 0x6cc773:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc773: sub bl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc775: add cl, dl
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cc777: mov byte ptr [esp + 0x34], bl
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cc77b: mov byte ptr [esp + 0x28], cl
        pc = 0x6cc77f; continue;
      case 0x6cc77f:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cc77f: test cl, cl
        if (R.cL) { pc = 0x6ccb4b; continue; } // 6cc781: jl 0x6ccb4b
        pc = 0x6cc787; continue;
      case 0x6cc787:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cc787: cmp cl, 8
        if (!R.cLE) { pc = 0x6ccb4b; continue; } // 6cc78a: jg 0x6ccb4b
        pc = 0x6cc790; continue;
      case 0x6cc790:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc790: mov dl, byte ptr [esp + 0x2c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cc794: test dl, dl
        if (R.cL) { pc = 0x6ccb4b; continue; } // 6cc796: jl 0x6ccb4b
        pc = 0x6cc79c; continue;
      case 0x6cc79c:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 6cc79c: cmp dl, 0xb
        if (!R.cLE) { pc = 0x6ccb4b; continue; } // 6cc79f: jg 0x6ccb4b
        pc = 0x6cc7a5; continue;
      case 0x6cc7a5:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc7a5: movsx eax, cl
        R.edi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc7a8: movsx edi, dl
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cc7ab: lea edx, [eax + eax*2]
        R.ecx = (((R.edi + R.edx * 4) | 0)) | 0; // 6cc7ae: lea ecx, [edi + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6cc7b1: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6cc7b4: lea ecx, [ecx + ecx*8]
        R.ebp = (((R.esi + R.ecx * 2 + 0x215e) | 0)) | 0; // 6cc7b7: lea ebp, [esi + ecx*2 + 0x215e]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cc7be: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cc7c2: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6cc7c4: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cc7c5: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 6cc7c7: mov eax, edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc7c9: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc7cb: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6cc7cd: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc7d1: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cc7d3: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc7d4: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc7d6: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cc7d8: test cl, cl
        if (R.cL) { pc = 0x6cc801; continue; } // 6cc7da: jl 0x6cc801
        pc = 0x6cc7dc; continue;
      case 0x6cc7dc:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cc7dc: cmp cl, 8
        if (!R.cLE) { pc = 0x6cc801; continue; } // 6cc7df: jg 0x6cc801
        pc = 0x6cc7e1; continue;
      case 0x6cc7e1:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc7e1: test al, al
        if (R.cL) { pc = 0x6cc801; continue; } // 6cc7e3: jl 0x6cc801
        pc = 0x6cc7e5; continue;
      case 0x6cc7e5:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cc7e5: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cc801; continue; } // 6cc7e7: jg 0x6cc801
        pc = 0x6cc7e9; continue;
      case 0x6cc7e9:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc7e9: movsx eax, al
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6cc7ec: lea edx, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc7ef: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6cc7f2: add edx, eax
        R.fpush(R.f32(((R.edx * 4 + 0xa15e44) | 0))); // 6cc7f4: fld dword ptr [edx*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6cc7fb: fstp dword ptr [esp + 0x20]
        pc = 0x6cc809; continue; // 6cc7ff: jmp 0x6cc809
      case 0x6cc801:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x447a0000); // 6cc801: mov dword ptr [esp + 0x20], 0x447a0000
        pc = 0x6cc809; continue;
      case 0x6cc809:
        R.push(0x2); // 6cc809: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cc80b: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6cc810: mov ecx, dword ptr [esp + 0x40]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6cc814: mov edx, dword ptr [esp + 0x3c]
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6cc818: mov edi, dword ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cc81c: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cc81f: mov bl, al
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6cc821: mov eax, dword ptr [esp + 0x30]
        R.push((R.ecx >>> 0)); // 6cc825: push ecx
        R.push((R.edx >>> 0)); // 6cc826: push edx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cc827: mov byte ptr [esp + 0x1c], bl
        R.push(0x1); // 6cc82b: push 1
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6cc82d: mov ecx, dword ptr [esp + 0x20]
        R.push((R.eax >>> 0)); // 6cc831: push eax
        R.push((R.edi >>> 0)); // 6cc832: push edi
        R.push((R.ebp >>> 0)); // 6cc833: push ebp
        R.push((R.ecx >>> 0)); // 6cc834: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6cc835: mov ecx, esi
        R.call(0x6cd3d0, { n: 7, thisEcx: true, calleeClean: true }); // 6cc837: call 0x6cd3d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc83c: test al, al
        if (!R.zf) { pc = 0x6ccb4d; continue; } // 6cc83e: jne 0x6ccb4d
        pc = 0x6cc844; continue;
      case 0x6cc844:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6cc844: mov edx, dword ptr [esp + 0x3c]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6cc848: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6cc84c: mov ecx, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 6cc850: push edx
        R.push((R.eax >>> 0)); // 6cc851: push eax
        R.push(0x1); // 6cc852: push 1
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cc854: test bl, bl
        R.push((R.ecx >>> 0)); // 6cc856: push ecx
        R.push((R.edi >>> 0)); // 6cc857: push edi
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cc858: sete dl
        R.push((R.ebp >>> 0)); // 6cc85b: push ebp
        R.push((R.edx >>> 0)); // 6cc85c: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6cc85d: mov ecx, esi
        R.call(0x6cd3d0, { n: 7, thisEcx: true, calleeClean: true }); // 6cc85f: call 0x6cd3d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc864: test al, al
        if (!R.zf) { pc = 0x6ccb4d; continue; } // 6cc866: jne 0x6ccb4d
        pc = 0x6cc86c; continue;
      case 0x6cc86c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc86c: mov cl, byte ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc870: mov dl, byte ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc874: mov al, byte ptr [esp + 0x2c]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc878: add dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc87a: mov cl, byte ptr [esp + 0x11]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cc87e: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6cc880: cmp al, cl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc882: mov byte ptr [esp + 0x2c], al
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cc886: mov byte ptr [esp + 0x34], dl
        if (R.cLE) { pc = 0x6cc75f; continue; } // 6cc88a: jle 0x6cc75f
        pc = 0x6cc890; continue;
      case 0x6cc890:
        R.edi = (R.pop()) | 0; // 6cc890: pop edi
        R.esi = (R.pop()) | 0; // 6cc891: pop esi
        R.ebp = (R.pop()) | 0; // 6cc892: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc893: xor al, al
        R.ebx = (R.pop()) | 0; // 6cc895: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6cc896: add esp, 0x14
        return R.ret(6); // 6cc899: ret 0x18
      case 0x6cc89c:
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cc89c: cmp dl, al
        if (R.cL) { pc = 0x6cca05; continue; } // 6cc89e: jl 0x6cca05
        pc = 0x6cc8a4; continue;
      case 0x6cc8a4:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6cc8a4: test edi, edi
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6cc8a6: setge al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6cc8a9: dec eax
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cc8aa: mov byte ptr [esp + 0x28], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 6cc8ae: and al, 0xfe
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cc8b0: mov byte ptr [esp + 0x2c], bl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6cc8b4: inc eax
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 6cc8b5: cmp cl, 4
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc8b8: mov byte ptr [esp + 0x11], al
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, 0x0); // 6cc8bc: mov byte ptr [esp + 0x34], 0
        if (R.cL) { pc = 0x6ccb4b; continue; } // 6cc8c1: jl 0x6ccb4b
        pc = 0x6cc8c7; continue;
      case 0x6cc8c7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc8c7: mov cl, byte ptr [esp + 0x10]
        pc = 0x6cc8d9; continue; // 6cc8cb: jmp 0x6cc8d9
      case 0x6cc8cd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc8cd: mov al, byte ptr [esp + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc8d1: mov cl, byte ptr [esp + 0x10]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc8d5: mov bl, byte ptr [esp + 0x2c]
        pc = 0x6cc8d9; continue;
      case 0x6cc8d9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc8d9: mov dl, byte ptr [esp + 0x34]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6cc8dd: cmp dl, cl
        if (R.cL) { pc = 0x6cc8ed; continue; } // 6cc8df: jl 0x6cc8ed
        pc = 0x6cc8e1; continue;
      case 0x6cc8e1:
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc8e1: sub dl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc8e3: add bl, al
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cc8e5: mov byte ptr [esp + 0x34], dl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cc8e9: mov byte ptr [esp + 0x2c], bl
        pc = 0x6cc8ed; continue;
      case 0x6cc8ed:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc8ed: mov al, byte ptr [esp + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc8f1: test al, al
        if (R.cL) { pc = 0x6ccb4b; continue; } // 6cc8f3: jl 0x6ccb4b
        pc = 0x6cc8f9; continue;
      case 0x6cc8f9:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6cc8f9: cmp al, 8
        if (!R.cLE) { pc = 0x6ccb4b; continue; } // 6cc8fb: jg 0x6ccb4b
        pc = 0x6cc901; continue;
      case 0x6cc901:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cc901: test bl, bl
        if (R.cL) { pc = 0x6ccb4b; continue; } // 6cc903: jl 0x6ccb4b
        pc = 0x6cc909; continue;
      case 0x6cc909:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6cc909: cmp bl, 0xb
        if (!R.cLE) { pc = 0x6ccb4b; continue; } // 6cc90c: jg 0x6ccb4b
        pc = 0x6cc912; continue;
      case 0x6cc912:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc912: movsx eax, al
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc915: movsx edi, bl
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cc918: lea edx, [eax + eax*2]
        R.ecx = (((R.edi + R.edx * 4) | 0)) | 0; // 6cc91b: lea ecx, [edi + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6cc91e: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6cc921: lea ecx, [ecx + ecx*8]
        R.ebp = (((R.esi + R.ecx * 2 + 0x215e) | 0)) | 0; // 6cc924: lea ebp, [esi + ecx*2 + 0x215e]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cc92b: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cc92f: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6cc931: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cc932: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 6cc934: mov eax, edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc936: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc938: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6cc93a: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc93e: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cc940: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc941: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc943: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cc945: test cl, cl
        if (R.cL) { pc = 0x6cc96e; continue; } // 6cc947: jl 0x6cc96e
        pc = 0x6cc949; continue;
      case 0x6cc949:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cc949: cmp cl, 8
        if (!R.cLE) { pc = 0x6cc96e; continue; } // 6cc94c: jg 0x6cc96e
        pc = 0x6cc94e; continue;
      case 0x6cc94e:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc94e: test al, al
        if (R.cL) { pc = 0x6cc96e; continue; } // 6cc950: jl 0x6cc96e
        pc = 0x6cc952; continue;
      case 0x6cc952:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cc952: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cc96e; continue; } // 6cc954: jg 0x6cc96e
        pc = 0x6cc956; continue;
      case 0x6cc956:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc956: movsx eax, al
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6cc959: lea edx, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc95c: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6cc95f: add edx, eax
        R.fpush(R.f32(((R.edx * 4 + 0xa15e44) | 0))); // 6cc961: fld dword ptr [edx*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6cc968: fstp dword ptr [esp + 0x20]
        pc = 0x6cc976; continue; // 6cc96c: jmp 0x6cc976
      case 0x6cc96e:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x447a0000); // 6cc96e: mov dword ptr [esp + 0x20], 0x447a0000
        pc = 0x6cc976; continue;
      case 0x6cc976:
        R.push(0x2); // 6cc976: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cc978: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6cc97d: mov ecx, dword ptr [esp + 0x40]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6cc981: mov edx, dword ptr [esp + 0x3c]
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6cc985: mov edi, dword ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cc989: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cc98c: mov bl, al
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6cc98e: mov eax, dword ptr [esp + 0x30]
        R.push((R.ecx >>> 0)); // 6cc992: push ecx
        R.push((R.edx >>> 0)); // 6cc993: push edx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cc994: mov byte ptr [esp + 0x1c], bl
        R.push(0x1); // 6cc998: push 1
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6cc99a: mov ecx, dword ptr [esp + 0x20]
        R.push((R.eax >>> 0)); // 6cc99e: push eax
        R.push((R.edi >>> 0)); // 6cc99f: push edi
        R.push((R.ebp >>> 0)); // 6cc9a0: push ebp
        R.push((R.ecx >>> 0)); // 6cc9a1: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6cc9a2: mov ecx, esi
        R.call(0x6cd3d0, { n: 7, thisEcx: true, calleeClean: true }); // 6cc9a4: call 0x6cd3d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc9a9: test al, al
        if (!R.zf) { pc = 0x6ccb4d; continue; } // 6cc9ab: jne 0x6ccb4d
        pc = 0x6cc9b1; continue;
      case 0x6cc9b1:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6cc9b1: mov edx, dword ptr [esp + 0x3c]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6cc9b5: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6cc9b9: mov ecx, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 6cc9bd: push edx
        R.push((R.eax >>> 0)); // 6cc9be: push eax
        R.push(0x1); // 6cc9bf: push 1
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cc9c1: test bl, bl
        R.push((R.ecx >>> 0)); // 6cc9c3: push ecx
        R.push((R.edi >>> 0)); // 6cc9c4: push edi
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cc9c5: sete dl
        R.push((R.ebp >>> 0)); // 6cc9c8: push ebp
        R.push((R.edx >>> 0)); // 6cc9c9: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6cc9ca: mov ecx, esi
        R.call(0x6cd3d0, { n: 7, thisEcx: true, calleeClean: true }); // 6cc9cc: call 0x6cd3d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc9d1: test al, al
        if (!R.zf) { pc = 0x6ccb4d; continue; } // 6cc9d3: jne 0x6ccb4d
        pc = 0x6cc9d9; continue;
      case 0x6cc9d9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc9d9: mov al, byte ptr [esp + 0x28]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc9dd: mov cl, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc9e1: mov dl, byte ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6cc9e5: dec al
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc9e7: add dl, cl
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6cc9e9: cmp al, 4
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc9eb: mov byte ptr [esp + 0x28], al
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cc9ef: mov byte ptr [esp + 0x34], dl
        if (!R.cL) { pc = 0x6cc8cd; continue; } // 6cc9f3: jge 0x6cc8cd
        pc = 0x6cc9f9; continue;
      case 0x6cc9f9:
        R.edi = (R.pop()) | 0; // 6cc9f9: pop edi
        R.esi = (R.pop()) | 0; // 6cc9fa: pop esi
        R.ebp = (R.pop()) | 0; // 6cc9fb: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc9fc: xor al, al
        R.ebx = (R.pop()) | 0; // 6cc9fe: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6cc9ff: add esp, 0x14
        return R.ret(6); // 6cca02: ret 0x18
      case 0x6cca05:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6cca05: test ebp, ebp
        R.edx = ((R.edx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6cca07: setge dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6cca0a: dec edx
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cca0b: mov byte ptr [esp + 0x28], cl
        R.edx = (R.logic((R.edx >>> 0) & 0xfffffffe, 32)) | 0; // 6cca0f: and edx, 0xfffffffe
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cca12: mov byte ptr [esp + 0x2c], bl
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6cca16: inc edx
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, 0x0); // 6cca17: mov byte ptr [esp + 0x34], 0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cca1c: mov byte ptr [esp + 0x13], dl
        pc = 0x6cca2e; continue; // 6cca20: jmp 0x6cca2e
      case 0x6cca22:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cca22: mov al, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cca26: mov cl, byte ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cca2a: mov dl, byte ptr [esp + 0x13]
        pc = 0x6cca2e; continue;
      case 0x6cca2e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cca2e: mov bl, byte ptr [esp + 0x34]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cca32: cmp bl, al
        if (R.cL) { pc = 0x6cca42; continue; } // 6cca34: jl 0x6cca42
        pc = 0x6cca36; continue;
      case 0x6cca36:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cca36: sub bl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cca38: add cl, dl
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cca3a: mov byte ptr [esp + 0x34], bl
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cca3e: mov byte ptr [esp + 0x28], cl
        pc = 0x6cca42; continue;
      case 0x6cca42:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cca42: test cl, cl
        if (R.cL) { pc = 0x6ccb4b; continue; } // 6cca44: jl 0x6ccb4b
        pc = 0x6cca4a; continue;
      case 0x6cca4a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cca4a: cmp cl, 8
        if (!R.cLE) { pc = 0x6ccb4b; continue; } // 6cca4d: jg 0x6ccb4b
        pc = 0x6cca53; continue;
      case 0x6cca53:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cca53: mov dl, byte ptr [esp + 0x2c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cca57: test dl, dl
        if (R.cL) { pc = 0x6ccb4b; continue; } // 6cca59: jl 0x6ccb4b
        pc = 0x6cca5f; continue;
      case 0x6cca5f:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 6cca5f: cmp dl, 0xb
        if (!R.cLE) { pc = 0x6ccb4b; continue; } // 6cca62: jg 0x6ccb4b
        pc = 0x6cca68; continue;
      case 0x6cca68:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cca68: movsx eax, cl
        R.edi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cca6b: movsx edi, dl
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cca6e: lea edx, [eax + eax*2]
        R.ecx = (((R.edi + R.edx * 4) | 0)) | 0; // 6cca71: lea ecx, [edi + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6cca74: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6cca77: lea ecx, [ecx + ecx*8]
        R.ebp = (((R.esi + R.ecx * 2 + 0x215e) | 0)) | 0; // 6cca7a: lea ebp, [esi + ecx*2 + 0x215e]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cca81: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cca85: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6cca87: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cca88: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 6cca8a: mov eax, edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cca8c: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cca8e: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6cca90: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cca94: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cca96: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cca97: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cca99: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cca9b: test cl, cl
        if (R.cL) { pc = 0x6ccac4; continue; } // 6cca9d: jl 0x6ccac4
        pc = 0x6cca9f; continue;
      case 0x6cca9f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cca9f: cmp cl, 8
        if (!R.cLE) { pc = 0x6ccac4; continue; } // 6ccaa2: jg 0x6ccac4
        pc = 0x6ccaa4; continue;
      case 0x6ccaa4:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ccaa4: test al, al
        if (R.cL) { pc = 0x6ccac4; continue; } // 6ccaa6: jl 0x6ccac4
        pc = 0x6ccaa8; continue;
      case 0x6ccaa8:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6ccaa8: cmp al, 0xb
        if (!R.cLE) { pc = 0x6ccac4; continue; } // 6ccaaa: jg 0x6ccac4
        pc = 0x6ccaac; continue;
      case 0x6ccaac:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ccaac: movsx eax, al
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6ccaaf: lea edx, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ccab2: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ccab5: add edx, eax
        R.fpush(R.f32(((R.edx * 4 + 0xa15e44) | 0))); // 6ccab7: fld dword ptr [edx*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6ccabe: fstp dword ptr [esp + 0x20]
        pc = 0x6ccacc; continue; // 6ccac2: jmp 0x6ccacc
      case 0x6ccac4:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x447a0000); // 6ccac4: mov dword ptr [esp + 0x20], 0x447a0000
        pc = 0x6ccacc; continue;
      case 0x6ccacc:
        R.push(0x2); // 6ccacc: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ccace: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6ccad3: mov ecx, dword ptr [esp + 0x40]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6ccad7: mov edx, dword ptr [esp + 0x3c]
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6ccadb: mov edi, dword ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ccadf: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6ccae2: mov bl, al
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6ccae4: mov eax, dword ptr [esp + 0x30]
        R.push((R.ecx >>> 0)); // 6ccae8: push ecx
        R.push((R.edx >>> 0)); // 6ccae9: push edx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ccaea: mov byte ptr [esp + 0x1c], bl
        R.push(0x1); // 6ccaee: push 1
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6ccaf0: mov ecx, dword ptr [esp + 0x20]
        R.push((R.eax >>> 0)); // 6ccaf4: push eax
        R.push((R.edi >>> 0)); // 6ccaf5: push edi
        R.push((R.ebp >>> 0)); // 6ccaf6: push ebp
        R.push((R.ecx >>> 0)); // 6ccaf7: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6ccaf8: mov ecx, esi
        R.call(0x6cd3d0, { n: 7, thisEcx: true, calleeClean: true }); // 6ccafa: call 0x6cd3d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ccaff: test al, al
        if (!R.zf) { pc = 0x6ccb4d; continue; } // 6ccb01: jne 0x6ccb4d
        pc = 0x6ccb03; continue;
      case 0x6ccb03:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6ccb03: mov edx, dword ptr [esp + 0x3c]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6ccb07: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6ccb0b: mov ecx, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 6ccb0f: push edx
        R.push((R.eax >>> 0)); // 6ccb10: push eax
        R.push(0x1); // 6ccb11: push 1
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6ccb13: test bl, bl
        R.push((R.ecx >>> 0)); // 6ccb15: push ecx
        R.push((R.edi >>> 0)); // 6ccb16: push edi
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ccb17: sete dl
        R.push((R.ebp >>> 0)); // 6ccb1a: push ebp
        R.push((R.edx >>> 0)); // 6ccb1b: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6ccb1c: mov ecx, esi
        R.call(0x6cd3d0, { n: 7, thisEcx: true, calleeClean: true }); // 6ccb1e: call 0x6cd3d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ccb23: test al, al
        if (!R.zf) { pc = 0x6ccb4d; continue; } // 6ccb25: jne 0x6ccb4d
        pc = 0x6ccb27; continue;
      case 0x6ccb27:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccb27: mov cl, byte ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccb2b: mov dl, byte ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccb2f: mov al, byte ptr [esp + 0x2c]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ccb33: add dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccb35: mov cl, byte ptr [esp + 0x11]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6ccb39: dec al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6ccb3b: cmp al, cl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ccb3d: mov byte ptr [esp + 0x2c], al
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ccb41: mov byte ptr [esp + 0x34], dl
        if (!R.cL) { pc = 0x6cca22; continue; } // 6ccb45: jge 0x6cca22
        pc = 0x6ccb4b; continue;
      case 0x6ccb4b:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ccb4b: xor al, al
        pc = 0x6ccb4d; continue;
      case 0x6ccb4d:
        R.edi = (R.pop()) | 0; // 6ccb4d: pop edi
        R.esi = (R.pop()) | 0; // 6ccb4e: pop esi
        R.ebp = (R.pop()) | 0; // 6ccb4f: pop ebp
        R.ebx = (R.pop()) | 0; // 6ccb50: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ccb51: add esp, 0x14
        return R.ret(6); // 6ccb54: ret 0x18
      default: throw new Error(`f_6cc540: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
