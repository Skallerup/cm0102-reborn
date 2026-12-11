// 0x6cd770 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6cd490=1tc, 6f0970=0t, 70a910=1tc, 70c040=1tc, 7160d0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cd770(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cd770;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cd770:
        R.push((R.esi >>> 0)); // 6cd770: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6cd771: mov esi, ecx
        R.push((R.edi >>> 0)); // 6cd773: push edi
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6cd774: mov ecx, dword ptr [esi + 0xf582]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6cd77a: test ecx, ecx
        if (R.zf) { pc = 0x6cd783; continue; } // 6cd77c: je 0x6cd783
        pc = 0x6cd77e; continue;
      case 0x6cd77e:
        R.call(0x6f0970, { n: 0, thisEcx: true, calleeClean: false }); // 6cd77e: call 0x6f0970
        pc = 0x6cd783; continue;
      case 0x6cd783:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd783: mov al, byte ptr [esp + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd787: mov cl, byte ptr [esp + 0x10]
        R.m.w8(((R.esi + 0x8ea7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cd78b: mov byte ptr [esi + 0x8ea7], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd791: mov al, byte ptr [esi + 0x8eae]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6cd797: cmp al, 0xff
        R.m.w8(((R.esi + 0x8ea8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cd799: mov byte ptr [esi + 0x8ea8], cl
        if (R.zf) { pc = 0x6cd7a8; continue; } // 6cd79f: je 0x6cd7a8
        pc = 0x6cd7a1; continue;
      case 0x6cd7a1:
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, 0xff); // 6cd7a1: mov byte ptr [esi + 0x8eae], 0xff
        pc = 0x6cd7a8; continue;
      case 0x6cd7a8:
        R.sub(R.m.u8(((R.esp + 0x18) | 0) >>> 0), 0xff, 8); // 6cd7a8: cmp byte ptr [esp + 0x18], 0xff
        if (!R.zf) { pc = 0x6cd7c0; continue; } // 6cd7ad: jne 0x6cd7c0
        pc = 0x6cd7af; continue;
      case 0x6cd7af:
        R.push(0x2); // 6cd7af: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cd7b1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cd7b6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cd7b9: test eax, eax
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, R.zf ? 1 : 0); // 6cd7bb: sete byte ptr [esp + 0x18]
        pc = 0x6cd7c0; continue;
      case 0x6cd7c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd7c0: mov al, byte ptr [esp + 0x1c]
        R.push((R.ebx >>> 0)); // 6cd7c4: push ebx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd7c5: test al, al
        R.push((R.ebp >>> 0)); // 6cd7c7: push ebp
        if (!R.zf) { pc = 0x6cd81d; continue; } // 6cd7c8: jne 0x6cd81d
        pc = 0x6cd7ca; continue;
      case 0x6cd7ca:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd7ca: mov al, byte ptr [esi + 0x8ea7]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6cd7d0: cmp al, 2
        if (R.cL) { pc = 0x6cd7d8; continue; } // 6cd7d2: jl 0x6cd7d8
        pc = 0x6cd7d4; continue;
      case 0x6cd7d4:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6cd7d4: cmp al, 6
        if (R.cLE) { pc = 0x6cd81d; continue; } // 6cd7d6: jle 0x6cd81d
        pc = 0x6cd7d8; continue;
      case 0x6cd7d8:
        R.push(0x4); // 6cd7d8: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cd7da: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cd7df: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cd7e2: test eax, eax
        if (R.zf) { pc = 0x6cd81d; continue; } // 6cd7e4: je 0x6cd81d
        pc = 0x6cd7e6; continue;
      case 0x6cd7e6:
        R.sub(R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0), 0x2, 8); // 6cd7e6: cmp byte ptr [esi + 0x8ea7], 2
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6cd7ed: setge al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6cd7f0: dec eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf6, 8)) & 0xff) << 0)) | 0; // 6cd7f1: and al, 0xf6
        R.eax = (R.add((R.eax >>> 0), 0x9, 32)) | 0; // 6cd7f3: add eax, 9
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cd7f6: mov byte ptr [esp + 0x14], al
        R.eax = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cd7fa: movsx eax, byte ptr [esp + 0x1c]
        R.edi = (((R.eax + 0x1) | 0)) | 0; // 6cd7ff: lea edi, [eax + 1]
        R.push((R.edi >>> 0)); // 6cd802: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cd803: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd808: mov bl, byte ptr [esi + 0x8ea8]
        R.push((R.edi >>> 0)); // 6cd80e: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cd80f: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cd811: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6cd816: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cd819: add bl, al
        pc = 0x6cd869; continue; // 6cd81b: jmp 0x6cd869
      case 0x6cd81d:
        R.eax = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cd81d: movsx eax, byte ptr [esp + 0x1c]
        R.edi = (((R.eax + 0x1) | 0)) | 0; // 6cd822: lea edi, [eax + 1]
        R.push((R.edi >>> 0)); // 6cd825: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cd826: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd82b: mov bl, byte ptr [esi + 0x8ea7]
        R.push((R.edi >>> 0)); // 6cd831: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cd832: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cd834: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cd839: add bl, al
        R.push((R.edi >>> 0)); // 6cd83b: push edi
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cd83c: mov byte ptr [esp + 0x20], bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cd840: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd845: mov bl, byte ptr [esi + 0x8ea8]
        R.push((R.edi >>> 0)); // 6cd84b: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cd84c: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cd84e: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cd853: add bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd855: mov al, byte ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6cd859: add esp, 0x10
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd85c: test al, al
        if (R.zf) { pc = 0x6cd869; continue; } // 6cd85e: je 0x6cd869
        pc = 0x6cd860; continue;
      case 0x6cd860:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cd860: test bl, bl
        if (R.cL) { pc = 0x6cd81d; continue; } // 6cd862: jl 0x6cd81d
        pc = 0x6cd864; continue;
      case 0x6cd864:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6cd864: cmp bl, 0xb
        if (!R.cLE) { pc = 0x6cd81d; continue; } // 6cd867: jg 0x6cd81d
        pc = 0x6cd869; continue;
      case 0x6cd869:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd869: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd86d: test al, al
        if (!R.zf) { pc = 0x6cd875; continue; } // 6cd86f: jne 0x6cd875
        pc = 0x6cd871; continue;
      case 0x6cd871:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6cd871: xor eax, eax
        pc = 0x6cd883; continue; // 6cd873: jmp 0x6cd883
      case 0x6cd875:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cd875: movsx edx, al
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6cd878: inc edx
        R.push((R.edx >>> 0)); // 6cd879: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cd87a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cd87f: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6cd882: inc eax
        pc = 0x6cd883; continue;
      case 0x6cd883:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd883: mov cl, byte ptr [esi + 0x8ea7]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd889: mov dl, byte ptr [esi + 0x8ea8]
        R.m.w8(((R.esi + 0x8eaa) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cd88f: mov byte ptr [esi + 0x8eaa], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd895: mov al, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cd899: sub al, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cd89b: mov cl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cd89d: sub cl, dl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd89f: test al, al
        if (!R.zf) { pc = 0x6cd8b0; continue; } // 6cd8a1: jne 0x6cd8b0
        pc = 0x6cd8a3; continue;
      case 0x6cd8a3:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cd8a3: test cl, cl
        if (!R.zf) { pc = 0x6cd8b0; continue; } // 6cd8a5: jne 0x6cd8b0
        pc = 0x6cd8a7; continue;
      case 0x6cd8a7:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x8ed8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6cd8a7: mov ax, word ptr [esi + 0x8ed8]
        pc = 0x6cd8c4; continue; // 6cd8ae: jmp 0x6cd8c4
      case 0x6cd8b0:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cd8b0: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cd8b3: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6cd8b6: lea eax, [eax + eax*2]
        R.edx = (((R.ecx + R.eax * 8) | 0)) | 0; // 6cd8b9: lea edx, [ecx + eax*8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx * 2 + 0xb67c30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6cd8bc: mov ax, word ptr [edx*2 + 0xb67c30]
        pc = 0x6cd8c4; continue;
      case 0x6cd8c4:
        R.push(0x4); // 6cd8c4: push 4
        R.m.w16(((R.esi + 0x8ed8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6cd8c6: mov word ptr [esi + 0x8ed8], ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cd8cd: call 0x90cfc0
        R.m.w8(((R.esi + 0x8ea9) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cd8d2: mov byte ptr [esi + 0x8ea9], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd8d8: mov al, byte ptr [esp + 0x18]
        R.m.w8(((R.esi + 0x8ea7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cd8dc: mov byte ptr [esi + 0x8ea7], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd8e2: mov al, byte ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cd8e6: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6cd8e9: cmp al, 0xff
        R.m.w8(((R.esi + 0x8ea8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cd8eb: mov byte ptr [esi + 0x8ea8], bl
        R.m.w8(((R.esi + 0x8eab) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cd8f1: mov byte ptr [esi + 0x8eab], al
        if (R.zf) { pc = 0x6cd92b; continue; } // 6cd8f7: je 0x6cd92b
        pc = 0x6cd8f9; continue;
      case 0x6cd8f9:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cd8f9: movsx ecx, al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi + 0x8d46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd8fc: mov bl, byte ptr [ecx + esi + 0x8d46]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cd903: xor edx, edx
        R.ecx = (((R.ecx + R.esi + 0x8d46) | 0)) | 0; // 6cd905: lea ecx, [ecx + esi + 0x8d46]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cd90c: inc bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd90e: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cd910: sete dl
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cd913: mov byte ptr [ecx], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.esi + 0x8d46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd915: mov al, byte ptr [edx + esi + 0x8d46]
        R.ecx = (((R.edx + R.esi + 0x8d46) | 0)) | 0; // 6cd91c: lea ecx, [edx + esi + 0x8d46]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd923: test al, al
        if (R.cLE) { pc = 0x6cd92b; continue; } // 6cd925: jle 0x6cd92b
        pc = 0x6cd927; continue;
      case 0x6cd927:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 6cd927: sub al, 0xa
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cd929: mov byte ptr [ecx], al
        pc = 0x6cd92b; continue;
      case 0x6cd92b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cd92b: xor bl, bl
        pc = 0x6cd92d; continue;
      case 0x6cd92d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd92d: mov al, byte ptr [esp + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd931: test al, al
        if (R.zf) { pc = 0x6cd996; continue; } // 6cd933: je 0x6cd996
        pc = 0x6cd935; continue;
      case 0x6cd935:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cd935: movsx ecx, bl
        R.ebp = (0x14) | 0; // 6cd938: mov ebp, 0x14
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6cd93d: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cd944: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6cd946: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cd949: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6cd94b: lea eax, [eax + eax*4]
        R.edi = (((R.esi + R.eax * 8 + 0x4796) | 0)) | 0; // 6cd94e: lea edi, [esi + eax*8 + 0x4796]
        pc = 0x6cd955; continue;
      case 0x6cd955:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd955: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd958: test al, al
        if (R.cL) { pc = 0x6cd986; continue; } // 6cd95a: jl 0x6cd986
        pc = 0x6cd95c; continue;
      case 0x6cd95c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x105) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd95c: mov al, byte ptr [edi + 0x105]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd962: test al, al
        if (!R.zf) { pc = 0x6cd986; continue; } // 6cd964: jne 0x6cd986
        pc = 0x6cd966; continue;
      case 0x6cd966:
        R.push(0x3); // 6cd966: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cd968: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cd96d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cd970: test eax, eax
        if (!R.zf) { pc = 0x6cd986; continue; } // 6cd972: jne 0x6cd986
        pc = 0x6cd974; continue;
      case 0x6cd974:
        R.push(0x2); // 6cd974: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cd976: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cd97b: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 6cd97e: mov ecx, edi
        R.push((R.eax >>> 0)); // 6cd980: push eax
        R.call(0x7160d0, { n: 1, thisEcx: true, calleeClean: true }); // 6cd981: call 0x7160d0
        pc = 0x6cd986; continue;
      case 0x6cd986:
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6cd986: add edi, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6cd98c: dec ebp
        if (!R.zf) { pc = 0x6cd955; continue; } // 6cd98d: jne 0x6cd955
        pc = 0x6cd98f; continue;
      case 0x6cd98f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cd98f: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6cd991: cmp bl, 2
        if (R.cL) { pc = 0x6cd92d; continue; } // 6cd994: jl 0x6cd92d
        pc = 0x6cd996; continue;
      case 0x6cd996:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6cd996: mov edi, dword ptr [esp + 0x2c]
        R.ebp = (R.pop()) | 0; // 6cd99a: pop ebp
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6cd99b: test edi, edi
        R.ebx = (R.pop()) | 0; // 6cd99d: pop ebx
        if (R.zf) { pc = 0x6cda0c; continue; } // 6cd99e: je 0x6cda0c
        pc = 0x6cd9a0; continue;
      case 0x6cd9a0:
        R.sub(R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0), 0x4, 8); // 6cd9a0: cmp byte ptr [esi + 0x8ea7], 4
        if (!R.zf) { pc = 0x6cda0c; continue; } // 6cd9a7: jne 0x6cda0c
        pc = 0x6cd9a9; continue;
      case 0x6cd9a9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd9a9: mov al, byte ptr [esi + 0x8ea8]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6cd9af: cmp al, 0xff
        if (R.zf) { pc = 0x6cd9b7; continue; } // 6cd9b1: je 0x6cd9b7
        pc = 0x6cd9b3; continue;
      case 0x6cd9b3:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6cd9b3: cmp al, 0xc
        if (!R.zf) { pc = 0x6cda0c; continue; } // 6cd9b5: jne 0x6cda0c
        pc = 0x6cd9b7; continue;
      case 0x6cd9b7:
        R.push(0x4); // 6cd9b7: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cd9b9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cd9be: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cd9c1: test eax, eax
        if (R.zf) { pc = 0x6cda0c; continue; } // 6cd9c3: je 0x6cda0c
        pc = 0x6cd9c5; continue;
      case 0x6cd9c5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd9c5: mov al, byte ptr [esi + 0x8ea8]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6cd9cb: cmp al, 0xff
        if (R.zf) { pc = 0x6cd9e8; continue; } // 6cd9cd: je 0x6cd9e8
        pc = 0x6cd9cf; continue;
      case 0x6cd9cf:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6cd9cf: cmp al, 0xc
        if (!R.zf) { pc = 0x6cda02; continue; } // 6cd9d1: jne 0x6cda02
        pc = 0x6cd9d3; continue;
      case 0x6cd9d3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd9d3: mov al, byte ptr [edi + 0x27]
        R.push(0x3f800000); // 6cd9d6: push 0x3f800000
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd9db: test al, al
        R.ecx = ((R.edi >>> 0)) | 0; // 6cd9dd: mov ecx, edi
        if (R.zf) { pc = 0x6cd9fd; continue; } // 6cd9df: je 0x6cd9fd
        pc = 0x6cd9e1; continue;
      case 0x6cd9e1:
        R.call(0x70c040, { n: 1, thisEcx: true, calleeClean: true }); // 6cd9e1: call 0x70c040
        pc = 0x6cda02; continue; // 6cd9e6: jmp 0x6cda02
      case 0x6cd9e8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd9e8: mov al, byte ptr [edi + 0x27]
        R.push(0x3f800000); // 6cd9eb: push 0x3f800000
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd9f0: test al, al
        R.ecx = ((R.edi >>> 0)) | 0; // 6cd9f2: mov ecx, edi
        if (!R.zf) { pc = 0x6cd9fd; continue; } // 6cd9f4: jne 0x6cd9fd
        pc = 0x6cd9f6; continue;
      case 0x6cd9f6:
        R.call(0x70c040, { n: 1, thisEcx: true, calleeClean: true }); // 6cd9f6: call 0x70c040
        pc = 0x6cda02; continue; // 6cd9fb: jmp 0x6cda02
      case 0x6cd9fd:
        R.call(0x70a910, { n: 1, thisEcx: true, calleeClean: true }); // 6cd9fd: call 0x70a910
        pc = 0x6cda02; continue;
      case 0x6cda02:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cda02: mov al, byte ptr [esi + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cda08: test al, al
        if (!R.zf) { pc = 0x6cda18; continue; } // 6cda0a: jne 0x6cda18
        pc = 0x6cda0c; continue;
      case 0x6cda0c:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cda0c: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6cda10: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6cda11: mov ecx, esi
        R.call(0x6cd490, { n: 1, thisEcx: true, calleeClean: true }); // 6cda13: call 0x6cd490
        pc = 0x6cda18; continue;
      case 0x6cda18:
        R.edi = (R.pop()) | 0; // 6cda18: pop edi
        R.esi = (R.pop()) | 0; // 6cda19: pop esi
        return R.ret(7); // 6cda1a: ret 0x1c
      default: throw new Error(`f_6cd770: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
