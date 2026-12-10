// 0x8da5e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 54a110=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c, 8cee70=2tc, 8e7a70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8da5e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8da5e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8da5e0:
        R.push(0xffffffff); // 8da5e0: push -1
        R.push(0x964496); // 8da5e2: push 0x964496
        R.eax = (0) | 0; // 8da5e7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8da5ed: push eax
        /* fs */ // 8da5ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xf8, 32)) | 0; // 8da5f5: sub esp, 0xf8
        R.push((R.ebx >>> 0)); // 8da5fb: push ebx
        R.push((R.ebp >>> 0)); // 8da5fc: push ebp
        R.push((R.esi >>> 0)); // 8da5fd: push esi
        R.esi = (R.m.u32(((R.esp + 0x114) | 0) >>> 0)) | 0; // 8da5fe: mov esi, dword ptr [esp + 0x114]
        R.ebx = ((R.ecx >>> 0)) | 0; // 8da605: mov ebx, ecx
        R.push((R.edi >>> 0)); // 8da607: push edi
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8da608: mov eax, dword ptr [esi + 0xc]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 8da60b: mov byte ptr [esp + 0x13], 0
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8da610: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8da613: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8da616: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8da61c: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8da61f: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 8da624: lea edi, [eax + edx*2]
        R.push((R.edi >>> 0)); // 8da627: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8da628: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8da62d: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8da633: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8da638: test eax, eax
        if (R.zf) { pc = 0x8da659; continue; } // 8da63a: je 0x8da659
        pc = 0x8da63c; continue;
      case 0x8da63c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8da63c: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8da63f: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8da642: cmp dl, 5
        if (R.zf) { pc = 0x8da659; continue; } // 8da645: je 0x8da659
        pc = 0x8da647; continue;
      case 0x8da647:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8da647: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8da64a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8da64d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8da650: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8da652: add eax, ecx
        R.ebp = (((R.eax + R.edx * 4) | 0)) | 0; // 8da654: lea ebp, [eax + edx*4]
        pc = 0x8da65b; continue; // 8da657: jmp 0x8da65b
      case 0x8da659:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8da659: xor ebp, ebp
        pc = 0x8da65b; continue;
      case 0x8da65b:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8da65b: mov eax, dword ptr [esi + 8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8da65e: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8da660: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8da663: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8da666: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8da668: lea eax, [ecx + edx*4]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8da66b: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8da66f: mov dword ptr [esp + 0x1c], eax
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8da673: call 0x54a110
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8da678: test ebp, ebp
        R.m.w32(((R.esp + 0x110) | 0) >>> 0, 0x0); // 8da67a: mov dword ptr [esp + 0x110], 0
        if (R.zf) { pc = 0x8da6a0; continue; } // 8da685: je 0x8da6a0
        pc = 0x8da687; continue;
      case 0x8da687:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8da687: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8da68d: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8da68e: call 0x4cf5a0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8da693: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8da696: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8da699: cmp cl, 5
        if (!R.zf) { pc = 0x8da6a0; continue; } // 8da69c: jne 0x8da6a0
        pc = 0x8da69e; continue;
      case 0x8da69e:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8da69e: xor ebp, ebp
        pc = 0x8da6a0; continue;
      case 0x8da6a0:
        R.push(0x0); // 8da6a0: push 0
        R.push(0xfa5); // 8da6a2: push 0xfa5
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8da6a7: lea ecx, [esp + 0x30]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8da6ab: call 0x77bbe0
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8da6b0: mov edx, dword ptr [edi]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8da6b2: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 8da6b6: push edx
        R.push(0x0); // 8da6b7: push 0
        R.m.w8(((R.esp + 0x118) | 0) >>> 0, 0x1); // 8da6b9: mov byte ptr [esp + 0x118], 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da6c1: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8da6c6: mov eax, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8da6c9: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8da6cc: push ecx
        R.push(0x1); // 8da6cd: push 1
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8da6cf: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da6d3: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8da6d8: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8da6db: lea ecx, [esp + 0x28]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8da6df: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8da6e2: push eax
        R.push(0x2); // 8da6e3: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da6e5: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8da6ea: mov ecx, dword ptr [edi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8da6ed: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8da6f0: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 8da6f4: push edx
        R.push(0x3); // 8da6f5: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da6f7: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8da6fc: mov eax, dword ptr [esi + 8]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8da6ff: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 8da703: push eax
        R.push(0x4); // 8da704: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da706: call 0x785790
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8da70b: test ebp, ebp
        if (R.zf) { pc = 0x8da714; continue; } // 8da70d: je 0x8da714
        pc = 0x8da70f; continue;
      case 0x8da70f:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8da70f: mov eax, dword ptr [ebp]
        pc = 0x8da717; continue; // 8da712: jmp 0x8da717
      case 0x8da714:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8da714: or eax, 0xffffffff
        pc = 0x8da717; continue;
      case 0x8da717:
        R.push((R.eax >>> 0)); // 8da717: push eax
        R.push(0x5); // 8da718: push 5
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8da71a: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da71e: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8da723: mov ecx, dword ptr [esi + 0x20]
        R.push((R.ecx >>> 0)); // 8da726: push ecx
        R.push(0x6); // 8da727: push 6
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8da729: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da72d: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 8da732: mov edx, dword ptr [esi + 0x24]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8da735: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 8da739: push edx
        R.push(0x7); // 8da73a: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da73c: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 8da741: mov eax, dword ptr [esi + 0x1b]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8da744: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 8da748: push eax
        R.push(0x8); // 8da749: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da74b: call 0x785790
        R.ecx = (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 8da750: movsx ecx, byte ptr [esi + 0x2c]
        R.push((R.ecx >>> 0)); // 8da754: push ecx
        R.push(0x9); // 8da755: push 9
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8da757: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da75b: call 0x785790
        R.push(0x1); // 8da760: push 1
        R.push(0x0); // 8da762: push 0
        R.push(0x1); // 8da764: push 1
        R.push(0x0); // 8da766: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 8da768: mov ecx, esi
        R.call(0x8e7a70, { n: 4, thisEcx: true, calleeClean: true }); // 8da76a: call 0x8e7a70
        R.push((R.eax >>> 0)); // 8da76f: push eax
        R.push(0xa); // 8da770: push 0xa
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8da772: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da776: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 8da77b: movsx edx, byte ptr [esi + 0x2f]
        R.push((R.edx >>> 0)); // 8da77f: push edx
        R.push(0xc); // 8da780: push 0xc
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8da782: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da786: call 0x785790
        R.eax = (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 8da78b: movsx eax, byte ptr [esi + 0x11]
        R.push((R.eax >>> 0)); // 8da78f: push eax
        R.push(0x11); // 8da790: push 0x11
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8da792: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da796: call 0x785790
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8da79b: lea ecx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 8da79f: push ecx
        R.push((R.esi >>> 0)); // 8da7a0: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8da7a1: mov ecx, ebx
        R.call(0x8cee70, { n: 2, thisEcx: true, calleeClean: true }); // 8da7a3: call 0x8cee70
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 8da7a8: mov eax, dword ptr [0xae2c90]
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 8da7ad: mov edx, dword ptr [0xae2c94]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8da7b3: mov edi, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8da7b7: mov dword ptr [esp + 0x20], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8da7bb: mov cx, word ptr [esp + 0x22]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 8da7c0: mov dword ptr [esp + 0x24], edx
        R.edx = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 8da7c4: mov edx, dword ptr [esp + 0x16]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 8da7c8: cmp cx, dx
        if (R.cf) { pc = 0x8da7e0; continue; } // 8da7cb: jb 0x8da7e0
        pc = 0x8da7cd; continue;
      case 0x8da7cd:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 8da7cd: cmp cx, dx
        if (!R.cBE) { pc = 0x8da813; continue; } // 8da7d0: ja 0x8da813
        pc = 0x8da7d2; continue;
      case 0x8da7d2:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8da7d2: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 8da7d4: cmp ax, di
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 8da7d7: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 8da7da: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8da7dc: test eax, eax
        if (R.zf) { pc = 0x8da813; continue; } // 8da7de: je 0x8da813
        pc = 0x8da7e0; continue;
      case 0x8da7e0:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8da7e0: movsx edx, di
        R.push((R.edx >>> 0)); // 8da7e3: push edx
        R.push(0xe); // 8da7e4: push 0xe
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8da7e6: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da7ea: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 8da7ef: mov eax, dword ptr [esp + 0x16]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8da7f3: lea ecx, [esp + 0x28]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 8da7f7: and eax, 0xffff
        R.push((R.eax >>> 0)); // 8da7fc: push eax
        R.push(0xf); // 8da7fd: push 0xf
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da7ff: call 0x785790
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8da804: mov cl, byte ptr [esi + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8da807: shl cl, 4
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8da80a: movsx edx, cl
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 8da80d: sar edx, 4
        R.push((R.edx >>> 0)); // 8da810: push edx
        pc = 0x8da82f; continue; // 8da811: jmp 0x8da82f
      case 0x8da813:
        R.push(0x0); // 8da813: push 0
        R.push(0xe); // 8da815: push 0xe
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8da817: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da81b: call 0x785790
        R.push(0x0); // 8da820: push 0
        R.push(0xf); // 8da822: push 0xf
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8da824: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da828: call 0x785790
        R.push(0x0); // 8da82d: push 0
        pc = 0x8da82f; continue;
      case 0x8da82f:
        R.push(0xd); // 8da82f: push 0xd
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8da831: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da835: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8da83a: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8da83d: test eax, eax
        if (R.zf) { pc = 0x8da845; continue; } // 8da83f: je 0x8da845
        pc = 0x8da841; continue;
      case 0x8da841:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8da841: mov al, byte ptr [eax]
        pc = 0x8da849; continue; // 8da843: jmp 0x8da849
      case 0x8da845:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8da845: mov al, byte ptr [esp + 0x13]
        pc = 0x8da849; continue;
      case 0x8da849:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8da849: movsx eax, al
        R.push((R.eax >>> 0)); // 8da84c: push eax
        R.push(0xb); // 8da84d: push 0xb
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8da84f: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da853: call 0x785790
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8da858: test ebp, ebp
        if (R.zf) { pc = 0x8da89f; continue; } // 8da85a: je 0x8da89f
        pc = 0x8da85c; continue;
      case 0x8da85c:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8da85c: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebp >>> 0)); // 8da862: push ebp
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8da863: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8da868: test eax, eax
        if (R.zf) { pc = 0x8da89f; continue; } // 8da86a: je 0x8da89f
        pc = 0x8da86c; continue;
      case 0x8da86c:
        R.sub(R.m.u8(((R.esi + 0x2c) | 0) >>> 0), 0xc, 8); // 8da86c: cmp byte ptr [esi + 0x2c], 0xc
        if (R.zf) { pc = 0x8da89f; continue; } // 8da870: je 0x8da89f
        pc = 0x8da872; continue;
      case 0x8da872:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8da872: mov al, byte ptr [esi + 0x2f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8da875: test al, al
        if (R.zf) { pc = 0x8da87f; continue; } // 8da877: je 0x8da87f
        pc = 0x8da879; continue;
      case 0x8da879:
        R.logic(R.m.u8(((R.esi + 0x30) | 0) >>> 0) & 0xf, 8); // 8da879: test byte ptr [esi + 0x30], 0xf
        if (!R.zf) { pc = 0x8da89f; continue; } // 8da87d: jne 0x8da89f
        pc = 0x8da87f; continue;
      case 0x8da87f:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8da87f: mov ecx, dword ptr [ebp]
        R.push((R.ecx >>> 0)); // 8da882: push ecx
        R.push(0x10); // 8da883: push 0x10
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8da885: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da889: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8da88e: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 8da894: lea edx, [esp + 0x28]
        R.push((R.ebp >>> 0)); // 8da898: push ebp
        R.push((R.edx >>> 0)); // 8da899: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8da89a: call 0x7861e0
        pc = 0x8da89f; continue;
      case 0x8da89f:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8da89f: mov esi, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8da8a3: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 8da8a9: push esi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8da8aa: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8da8af: test eax, eax
        if (R.zf) { pc = 0x8da8d2; continue; } // 8da8b1: je 0x8da8d2
        pc = 0x8da8b3; continue;
      case 0x8da8b3:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8da8b3: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8da8b5: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 8da8b9: push eax
        R.push(0x10); // 8da8ba: push 0x10
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8da8bc: call 0x785790
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8da8c1: lea ecx, [esp + 0x28]
        R.push((R.esi >>> 0)); // 8da8c5: push esi
        R.push((R.ecx >>> 0)); // 8da8c6: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8da8c7: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8da8cd: call 0x7861e0
        pc = 0x8da8d2; continue;
      case 0x8da8d2:
        R.ecx = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 8da8d2: mov ecx, dword ptr [esp + 0x108]
        R.edi = (R.pop()) | 0; // 8da8d9: pop edi
        R.esi = (R.pop()) | 0; // 8da8da: pop esi
        R.ebp = (R.pop()) | 0; // 8da8db: pop ebp
        R.ebx = (R.pop()) | 0; // 8da8dc: pop ebx
        /* fs */ // 8da8dd: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x104, 32)) | 0; // 8da8e4: add esp, 0x104
        return R.ret(1); // 8da8ea: ret 4
      default: throw new Error(`f_8da5e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
