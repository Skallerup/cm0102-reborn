// 0x684230 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549ef0=2tc, 54a110=0t, 54a2d0=2tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c, 944c94=1, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_684230(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x684230;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x684230:
        R.eax = (0) | 0; // 684230: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 684236: push -1
        R.push(0x95c9f3); // 684238: push 0x95c9f3
        R.push((R.eax >>> 0)); // 68423d: push eax
        /* fs */ // 68423e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x34, 32)) | 0; // 684245: sub esp, 0x34
        R.push((R.ebx >>> 0)); // 684248: push ebx
        R.push((R.esi >>> 0)); // 684249: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 68424a: mov esi, ecx
        R.push((R.edi >>> 0)); // 68424c: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 68424d: xor edi, edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68424f: mov ax, word ptr [esi + 0x3e]
        R.sub(((R.eax >>> 0) & 0xffff), 0x8, 16); // 684253: cmp ax, 8
        if (!R.cLE) { pc = 0x684498; continue; } // 684257: jg 0x684498
        pc = 0x68425d; continue;
      case 0x68425d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 68425d: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 68425f: test ax, ax
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 684262: mov byte ptr [esp + 0xe], bl
        if (R.cLE) { pc = 0x684498; continue; } // 684266: jle 0x684498
        pc = 0x68426c; continue;
      case 0x68426c:
        R.push((R.ebp >>> 0)); // 68426c: push ebp
        pc = 0x68426d; continue;
      case 0x68426d:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 68426d: movsx eax, bl
        R.ecx = (((R.eax * 8) | 0)) | 0; // 684270: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 684277: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 684279: lea edx, [eax + ecx*4]
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 68427c: lea ebp, [eax + edx*2]
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 68427f: mov eax, dword ptr [esi + 0xb1]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 684285: mov dword ptr [esp + 0x14], ebp
        R.ecx = (R.m.u32(((R.eax + R.ebp) | 0) >>> 0)) | 0; // 684289: mov ecx, dword ptr [eax + ebp]
        R.push((R.ecx >>> 0)); // 68428c: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 68428d: mov ecx, dword ptr [0xb7431c]
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 684293: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 684298: test eax, eax
        if (R.zf) { pc = 0x684476; continue; } // 68429a: je 0x684476
        pc = 0x6842a0; continue;
      case 0x6842a0:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6842a0: test edi, edi
        if (!R.zf) { pc = 0x6843f8; continue; } // 6842a2: jne 0x6843f8
        pc = 0x6842a8; continue;
      case 0x6842a8:
        R.push(0xdf); // 6842a8: push 0xdf
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 6842ad: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6842b2: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6842b5: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6842b9: test eax, eax
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 6842bb: mov dword ptr [esp + 0x4c], edi
        if (R.zf) { pc = 0x6842cf; continue; } // 6842bf: je 0x6842cf
        pc = 0x6842c1; continue;
      case 0x6842c1:
        R.push((R.edi >>> 0)); // 6842c1: push edi
        R.push(0x15); // 6842c2: push 0x15
        R.ecx = ((R.eax >>> 0)) | 0; // 6842c4: mov ecx, eax
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 6842c6: call 0x77bbe0
        R.edi = ((R.eax >>> 0)) | 0; // 6842cb: mov edi, eax
        pc = 0x6842d1; continue; // 6842cd: jmp 0x6842d1
      case 0x6842cf:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6842cf: xor edi, edi
        pc = 0x6842d1; continue;
      case 0x6842d1:
        R.eax = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 6842d1: mov eax, dword ptr [esi + 0xba]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6842d7: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0xffffffff); // 6842db: mov dword ptr [esp + 0x4c], 0xffffffff
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6842e3: mov dx, word ptr [eax + 2]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6842e7: mov ax, word ptr [eax]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6842ea: add dx, word ptr [esi + 0x40]
        R.push((R.edx >>> 0)); // 6842ee: push edx
        R.push((R.eax >>> 0)); // 6842ef: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 6842f0: call 0x549ef0
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6842f5: lea ecx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x1); // 6842f9: mov dword ptr [esp + 0x4c], 1
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 684301: call 0x54a110
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 684306: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, 0x2); // 68430a: mov byte ptr [esp + 0x4c], 2
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 68430f: call 0x54a110
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 684314: lea ecx, [esp + 0x2c]
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 684318: lea edx, [esp + 0x34]
        R.push((R.ecx >>> 0)); // 68431c: push ecx
        R.push((R.edx >>> 0)); // 68431d: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 68431e: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, 0x3); // 684322: mov byte ptr [esp + 0x54], 3
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 684327: call 0x417c10
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 68432c: xor bl, bl
        pc = 0x68432e; continue;
      case 0x68432e:
        R.edx = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 68432e: mov edx, dword ptr [esi + 0xba]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 684334: movsx eax, bl
        R.ecx = (((R.eax * 8) | 0)) | 0; // 684337: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68433e: sub ecx, eax
        R.eax = (((R.ecx + R.edx) | 0)) | 0; // 684340: lea eax, [ecx + edx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684343: mov cl, byte ptr [ecx + edx + 0xb]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 684347: cmp cl, 0xff
        if (R.zf) { pc = 0x68439d; continue; } // 68434a: je 0x68439d
        pc = 0x68434c; continue;
      case 0x68434c:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x9) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 68434c: movsx dx, byte ptr [eax + 9]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 684351: lea ecx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 684355: push ecx
        R.push((R.edx >>> 0)); // 684356: push edx
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 684357: lea ecx, [esp + 0x34]
        R.call(0x54a2d0, { n: 2, thisEcx: true, calleeClean: true }); // 68435b: call 0x54a2d0
        R.eax = (R.m.u32(((R.esp + 0x1e) | 0) >>> 0)) | 0; // 684360: mov eax, dword ptr [esp + 0x1e]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684364: mov cx, word ptr [esp + 0x26]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 684369: cmp ax, cx
        if (!R.cBE) { pc = 0x684383; continue; } // 68436c: ja 0x684383
        pc = 0x68436e; continue;
      case 0x68436e:
        if (R.cf) { pc = 0x684396; continue; } // 68436e: jb 0x684396
        pc = 0x684370; continue;
      case 0x684370:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684370: mov cx, word ptr [esp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 684375: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x24) | 0) >>> 0), 16); // 684377: cmp cx, word ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 68437c: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68437f: test eax, eax
        if (R.zf) { pc = 0x684396; continue; } // 684381: je 0x684396
        pc = 0x684383; continue;
      case 0x684383:
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 684383: lea edx, [esp + 0x24]
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 684387: lea eax, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 68438b: push edx
        R.push((R.eax >>> 0)); // 68438c: push eax
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 68438d: lea ecx, [esp + 0x24]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 684391: call 0x417c10
        pc = 0x684396; continue;
      case 0x684396:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 684396: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 684398: cmp bl, 8
        if (R.cL) { pc = 0x68432e; continue; } // 68439b: jl 0x68432e
        pc = 0x68439d; continue;
      case 0x68439d:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 68439d: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6843a0: mov edx, dword ptr [ecx]
        R.ecx = ((R.edi >>> 0)) | 0; // 6843a2: mov ecx, edi
        R.push((R.edx >>> 0)); // 6843a4: push edx
        R.push(0x0); // 6843a5: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6843a7: call 0x785790
        R.eax = (((R.m.u16(((R.esi + 0x3a) | 0) >>> 0)) << 16 >> 16)) | 0; // 6843ac: movsx eax, word ptr [esi + 0x3a]
        R.push((R.eax >>> 0)); // 6843b0: push eax
        R.push(0x1); // 6843b1: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6843b3: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6843b5: call 0x785790
        R.ecx = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6843ba: movsx ecx, word ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 6843bf: push ecx
        R.push(0x3); // 6843c0: push 3
        R.ecx = ((R.edi >>> 0)) | 0; // 6843c2: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6843c4: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x1e) | 0) >>> 0)) | 0; // 6843c9: mov edx, dword ptr [esp + 0x1e]
        R.ecx = ((R.edi >>> 0)) | 0; // 6843cd: mov ecx, edi
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 6843cf: and edx, 0xffff
        R.push((R.edx >>> 0)); // 6843d5: push edx
        R.push(0x4); // 6843d6: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6843d8: call 0x785790
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6843dd: movsx eax, word ptr [esi + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6843e1: dec eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6843e2: mov ecx, edi
        R.push((R.eax >>> 0)); // 6843e4: push eax
        R.push(0x5); // 6843e5: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6843e7: call 0x785790
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6843ec: mov ebp, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0xffffffff); // 6843f0: mov dword ptr [esp + 0x4c], 0xffffffff
        pc = 0x6843f8; continue;
      case 0x6843f8:
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 6843f8: mov ecx, dword ptr [esi + 0xb1]
        R.edx = (R.m.u32(((R.ecx + R.ebp) | 0) >>> 0)) | 0; // 6843fe: mov edx, dword ptr [ecx + ebp]
        R.ecx = ((R.edi >>> 0)) | 0; // 684401: mov ecx, edi
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 684403: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 684405: push eax
        R.push(0x2); // 684406: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 684408: call 0x785790
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 68440d: xor bl, bl
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 0x0, 16); // 68440f: cmp word ptr [esi + 0x3e], 0
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 684414: mov al, 6
        if (R.cLE) { pc = 0x68445c; continue; } // 684416: jle 0x68445c
        pc = 0x684418; continue;
      case 0x684418:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x12) | 0) >>> 0), 8); // 684418: cmp bl, byte ptr [esp + 0x12]
        if (R.zf) { pc = 0x684450; continue; } // 68441c: je 0x684450
        pc = 0x68441e; continue;
      case 0x68441e:
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 68441e: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 684420: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 684422: mov byte ptr [esp + 0x13], al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 684426: movsx eax, bl
        R.edx = (((R.eax * 8) | 0)) | 0; // 684429: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 684430: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 684432: lea edx, [eax + edx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 684435: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 684438: mov edx, dword ptr [esi + 0xb1]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 68443e: mov eax, dword ptr [eax + edx]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 684441: mov edx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 684443: push edx
        R.push((R.ecx >>> 0)); // 684444: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 684445: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 684447: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68444c: mov al, byte ptr [esp + 0x13]
        pc = 0x684450; continue;
      case 0x684450:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 684450: inc bl
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 684452: movsx cx, bl
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 684456: cmp cx, word ptr [esi + 0x3e]
        if (R.cL) { pc = 0x684418; continue; } // 68445a: jl 0x684418
        pc = 0x68445c; continue;
      case 0x68445c:
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 68445c: mov edx, dword ptr [esi + 0xb1]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 684462: mov ecx, dword ptr [0xb7431c]
        R.eax = (R.m.u32(((R.edx + R.ebp) | 0) >>> 0)) | 0; // 684468: mov eax, dword ptr [edx + ebp]
        R.push((R.eax >>> 0)); // 68446b: push eax
        R.push((R.edi >>> 0)); // 68446c: push edi
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 68446d: call 0x7861e0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684472: mov bl, byte ptr [esp + 0x12]
        pc = 0x684476; continue;
      case 0x684476:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 684476: inc bl
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 684478: movsx cx, bl
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 68447c: cmp cx, word ptr [esi + 0x3e]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 684480: mov byte ptr [esp + 0x12], bl
        if (R.cL) { pc = 0x68426d; continue; } // 684484: jl 0x68426d
        pc = 0x68448a; continue;
      case 0x68448a:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 68448a: test edi, edi
        R.ebp = (R.pop()) | 0; // 68448c: pop ebp
        if (R.zf) { pc = 0x684498; continue; } // 68448d: je 0x684498
        pc = 0x68448f; continue;
      case 0x68448f:
        R.push((R.edi >>> 0)); // 68448f: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 684490: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 684495: add esp, 4
        pc = 0x684498; continue;
      case 0x684498:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 684498: mov ecx, dword ptr [esp + 0x40]
        R.edi = (R.pop()) | 0; // 68449c: pop edi
        R.esi = (R.pop()) | 0; // 68449d: pop esi
        R.ebx = (R.pop()) | 0; // 68449e: pop ebx
        /* fs */ // 68449f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 6844a6: add esp, 0x40
        return R.ret(0); // 6844a9: ret 
      default: throw new Error(`f_684230: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
