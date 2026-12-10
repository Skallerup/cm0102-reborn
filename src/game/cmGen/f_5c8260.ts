// 0x5c8260 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 54c5b0=2tc, 54c8e0=2tc, 5ab230=1tc, 5abc30=1tc, 5ac7a0=1tc, 5acbe0=9tc, 5e8290=9, 68d020=0t, 68d040=145t, 68d1b0=0t, 68d1f0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c8260(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c8260;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c8260:
        R.push(0xffffffff); // 5c8260: push -1
        R.push(0x95a277); // 5c8262: push 0x95a277
        R.eax = (0) | 0; // 5c8267: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c826d: push eax
        /* fs */ // 5c826e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x238, 32)) | 0; // 5c8275: sub esp, 0x238
        R.push((R.ebx >>> 0)); // 5c827b: push ebx
        R.push((R.ebp >>> 0)); // 5c827c: push ebp
        R.push((R.edi >>> 0)); // 5c827d: push edi
        R.edi = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 5c827e: mov edi, dword ptr [esp + 0x254]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5c8285: xor ebx, ebx
        R.ebp = ((R.ecx >>> 0)) | 0; // 5c8287: mov ebp, ecx
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 5c8289: cmp edi, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 5c828b: mov dword ptr [esp + 0x14], ebp
        if (!R.zf) { pc = 0x5c82f2; continue; } // 5c828f: jne 0x5c82f2
        pc = 0x5c8291; continue;
      case 0x5c8291:
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 5c8291: lea eax, [esp + 0x44]
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 5c8295: lea ecx, [esp + 0x144]
        R.push((R.eax >>> 0)); // 5c829c: push eax
        R.push((R.ecx >>> 0)); // 5c829d: push ecx
        R.push((R.ebx >>> 0)); // 5c829e: push ebx
        R.push((R.ebx >>> 0)); // 5c829f: push ebx
        R.push(0x9cd0a0); // 5c82a0: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c82a5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c82aa: add esp, 0x14
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 5c82ad: lea edx, [esp + 0x44]
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 5c82b1: lea eax, [esp + 0x144]
        R.push(0x10ad); // 5c82b8: push 0x10ad
        R.push((R.edx >>> 0)); // 5c82bd: push edx
        R.push((R.eax >>> 0)); // 5c82be: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c82bf: call 0x90d130
        R.push((R.eax >>> 0)); // 5c82c4: push eax
        R.push(0x9870e8); // 5c82c5: push 0x9870e8
        R.push(0xae24d0); // 5c82ca: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c82cf: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5c82d4: push ebx
        R.push(0xae24d0); // 5c82d5: push 0xae24d0
        R.push(0x9870e0); // 5c82da: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c82df: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c82e4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5c82e7: mov dword ptr [0xb67a34], ebx
        pc = 0x5c85b2; continue; // 5c82ed: jmp 0x5c85b2
      case 0x5c82f2:
        R.push((R.esi >>> 0)); // 5c82f2: push esi
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 5c82f3: lea ecx, [esp + 0x40]
        R.push(0x7); // 5c82f7: push 7
        R.push((R.ecx >>> 0)); // 5c82f9: push ecx
        R.ecx = (0xae2c90) | 0; // 5c82fa: mov ecx, 0xae2c90
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c82ff: call 0x54c8e0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c8304: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5c8306: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c8309: mov ax, word ptr [edi + 6]
        R.esi = (((R.edi + 0x4) | 0)) | 0; // 5c830d: lea esi, [edi + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5c8310: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5c8314: mov dword ptr [esp + 0x14], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c8318: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5c831d: cmp dx, ax
        if (R.cf) { pc = 0x5c8338; continue; } // 5c8320: jb 0x5c8338
        pc = 0x5c8322; continue;
      case 0x5c8322:
        if (!R.cBE) { pc = 0x5c83dc; continue; } // 5c8322: ja 0x5c83dc
        pc = 0x5c8328; continue;
      case 0x5c8328:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c8328: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 5c832a: cmp cx, word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5c832d: setl al
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c8330: cmp eax, ebx
        if (R.zf) { pc = 0x5c83dc; continue; } // 5c8332: je 0x5c83dc
        pc = 0x5c8338; continue;
      case 0x5c8338:
        R.push((R.ebx >>> 0)); // 5c8338: push ebx
        R.push(0xb); // 5c8339: push 0xb
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 5c833b: lea ecx, [esp + 0x50]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 5c833f: call 0x77bbe0
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5c8344: mov eax, dword ptr [edi]
        R.m.w32(((R.esp + 0x250) | 0) >>> 0, (R.ebx >>> 0)); // 5c8346: mov dword ptr [esp + 0x250], ebx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c834d: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 5c834f: push ecx
        R.push((R.ebx >>> 0)); // 5c8350: push ebx
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 5c8351: lea ecx, [esp + 0x50]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c8355: call 0x785790
        R.edx = (((R.m.u16(((R.esi) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c835a: movsx edx, word ptr [esi]
        R.push((R.edx >>> 0)); // 5c835d: push edx
        R.push(0x1); // 5c835e: push 1
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 5c8360: lea ecx, [esp + 0x50]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c8364: call 0x785790
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c8369: mov ax, word ptr [edi + 6]
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 5c836d: lea ecx, [esp + 0x48]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5c8371: and eax, 0xffff
        R.push((R.eax >>> 0)); // 5c8376: push eax
        R.push(0x2); // 5c8377: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c8379: call 0x785790
        R.ebx = (((R.edi + 0x25) | 0)) | 0; // 5c837e: lea ebx, [edi + 0x25]
        R.ebp = (((R.edi + 0x15) | 0)) | 0; // 5c8381: lea ebp, [edi + 0x15]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x4); // 5c8384: mov dword ptr [esp + 0x10], 4
        pc = 0x5c838c; continue;
      case 0x5c838c:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c838c: mov eax, dword ptr [ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c838f: test eax, eax
        if (R.zf) { pc = 0x5c83be; continue; } // 5c8391: je 0x5c83be
        pc = 0x5c8393; continue;
      case 0x5c8393:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5c8393: mov ecx, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5c8395: cmp eax, ecx
        if (!R.zf) { pc = 0x5c83a4; continue; } // 5c8397: jne 0x5c83a4
        pc = 0x5c8399; continue;
      case 0x5c8399:
        R.edx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 5c8399: mov edx, dword ptr [esp + 0x25c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5c83a0: test edx, edx
        if (!R.zf) { pc = 0x5c83be; continue; } // 5c83a2: jne 0x5c83be
        pc = 0x5c83a4; continue;
      case 0x5c83a4:
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x1, 8); // 5c83a4: cmp byte ptr [ebx], 1
        if (!R.zf) { pc = 0x5c83ad; continue; } // 5c83a7: jne 0x5c83ad
        pc = 0x5c83a9; continue;
      case 0x5c83a9:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5c83a9: cmp eax, ecx
        if (!R.zf) { pc = 0x5c83be; continue; } // 5c83ab: jne 0x5c83be
        pc = 0x5c83ad; continue;
      case 0x5c83ad:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5c83ad: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 5c83b3: push eax
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 5c83b4: lea eax, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 5c83b8: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5c83b9: call 0x7861e0
        pc = 0x5c83be; continue;
      case 0x5c83be:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c83be: mov eax, dword ptr [esp + 0x10]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5c83c2: inc ebx
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 5c83c3: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5c83c6: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5c83c7: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x5c838c; continue; } // 5c83cb: jne 0x5c838c
        pc = 0x5c83cd; continue;
      case 0x5c83cd:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c83cd: mov ebp, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x250) | 0) >>> 0, 0xffffffff); // 5c83d1: mov dword ptr [esp + 0x250], 0xffffffff
        pc = 0x5c83dc; continue;
      case 0x5c83dc:
        R.eax = (R.m.u32(((R.ebp + 0x34d0) | 0) >>> 0)) | 0; // 5c83dc: mov eax, dword ptr [ebp + 0x34d0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c83e2: test eax, eax
        if (R.zf) { pc = 0x5c8426; continue; } // 5c83e4: je 0x5c8426
        pc = 0x5c83e6; continue;
      case 0x5c83e6:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c83e6: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5c83e9: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x34d0) | 0) >>> 0)) | 0; // 5c83ec: mov ecx, dword ptr [ebp + 0x34d0]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c83f2: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c83f7: test eax, eax
        if (R.zf) { pc = 0x5c8426; continue; } // 5c83f9: je 0x5c8426
        pc = 0x5c83fb; continue;
      case 0x5c83fb:
        R.sub((R.edi >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 5c83fb: cmp edi, dword ptr [eax]
        if (!R.zf) { pc = 0x5c8417; continue; } // 5c83fd: jne 0x5c8417
        pc = 0x5c83ff; continue;
      case 0x5c83ff:
        R.ecx = (R.m.u32(((R.ebp + 0x34d0) | 0) >>> 0)) | 0; // 5c83ff: mov ecx, dword ptr [ebp + 0x34d0]
        R.push((R.eax >>> 0)); // 5c8405: push eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 5c8406: call 0x68d1f0
        R.eax = (R.m.u32(((R.ebp + 0x34d0) | 0) >>> 0)) | 0; // 5c840b: mov eax, dword ptr [ebp + 0x34d0]
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c8411: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5c8414: mov dword ptr [eax + 0xa], edx
        pc = 0x5c8417; continue;
      case 0x5c8417:
        R.ecx = (R.m.u32(((R.ebp + 0x34d0) | 0) >>> 0)) | 0; // 5c8417: mov ecx, dword ptr [ebp + 0x34d0]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c841d: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c8422: test eax, eax
        if (!R.zf) { pc = 0x5c83fb; continue; } // 5c8424: jne 0x5c83fb
        pc = 0x5c8426; continue;
      case 0x5c8426:
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 5c8426: lea eax, [esp + 0x30]
        R.push(0x7); // 5c842a: push 7
        R.push((R.eax >>> 0)); // 5c842c: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 5c842d: mov ecx, esi
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c842f: call 0x54c8e0
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 5c8434: lea ecx, [esp + 0x38]
        R.push(0xa); // 5c8438: push 0xa
        R.push((R.ecx >>> 0)); // 5c843a: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c843b: mov ecx, esi
        R.m.w32(((R.esp + 0x258) | 0) >>> 0, 0x1); // 5c843d: mov dword ptr [esp + 0x258], 1
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c8448: call 0x54c5b0
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c844d: lea ecx, [esp + 0x20]
        R.m.w8(((R.esp + 0x250) | 0) >>> 0, 0x2); // 5c8451: mov byte ptr [esp + 0x250], 2
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c8459: call 0x68d020
        R.eax = (R.m.u32(((R.edi + 0x65) | 0) >>> 0)) | 0; // 5c845e: mov eax, dword ptr [edi + 0x65]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5c8461: mov bl, 3
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c8463: test eax, eax
        R.m.w8(((R.esp + 0x250) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c8465: mov byte ptr [esp + 0x250], bl
        if (R.zf) { pc = 0x5c8580; continue; } // 5c846c: je 0x5c8580
        pc = 0x5c8472; continue;
      case 0x5c8472:
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5c8472: mov edx, dword ptr [eax + 4]
        R.push(0xffffffff); // 5c8475: push -1
        R.push(0xfffffffe); // 5c8477: push -2
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5c8479: lea ecx, [esp + 0x28]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c847d: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x42) | 0) >>> 0)) | 0; // 5c847f: mov edx, dword ptr [esp + 0x42]
        R.push((R.eax >>> 0)); // 5c8483: push eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5c8484: mov eax, dword ptr [esp + 0x44]
        R.push((R.ecx >>> 0)); // 5c8488: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x42) | 0) >>> 0)) | 0; // 5c8489: mov ecx, dword ptr [esp + 0x42]
        R.push(0xffffffff); // 5c848d: push -1
        R.push((R.edx >>> 0)); // 5c848f: push edx
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5c8490: mov edx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 5c8494: push eax
        R.push((R.ecx >>> 0)); // 5c8495: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5c8496: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 5c849c: push edx
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 5c849d: call 0x5acbe0
        R.eax = (R.m.u32(((R.esp + 0x22) | 0) >>> 0)) | 0; // 5c84a2: mov eax, dword ptr [esp + 0x22]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c84a6: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x2a) | 0) >>> 0, (R.eax >>> 0)); // 5c84aa: mov dword ptr [esp + 0x2a], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c84ae: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5c84b3: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c84b5: test esi, esi
        if (R.zf) { pc = 0x5c856c; continue; } // 5c84b7: je 0x5c856c
        pc = 0x5c84bd; continue;
      case 0x5c84bd:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c84bd: mov cx, word ptr [esi + 0x28]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c84c1: mov dx, word ptr [esi + 0x2a]
        R.push((R.ecx >>> 0)); // 5c84c5: push ecx
        R.push((R.edx >>> 0)); // 5c84c6: push edx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5c84c7: lea ecx, [esp + 0x18]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5c84cb: call 0x549ef0
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5c84d0: mov eax, dword ptr [0xae2c90]
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 5c84d5: mov ecx, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5c84db: mov dword ptr [esp + 0x18], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c84df: mov dx, word ptr [esp + 0x1a]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x12) | 0) >>> 0), 16); // 5c84e4: cmp dx, word ptr [esp + 0x12]
        R.m.w8(((R.esp + 0x250) | 0) >>> 0, 0x4); // 5c84e9: mov byte ptr [esp + 0x250], 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 5c84f1: mov dword ptr [esp + 0x1c], ecx
        if (!R.zf) { pc = 0x5c8522; continue; } // 5c84f5: jne 0x5c8522
        pc = 0x5c84f7; continue;
      case 0x5c84f7:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x10) | 0) >>> 0), 16); // 5c84f7: cmp ax, word ptr [esp + 0x10]
        if (!R.zf) { pc = 0x5c8522; continue; } // 5c84fc: jne 0x5c8522
        pc = 0x5c84fe; continue;
      case 0x5c84fe:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5c84fe: mov ecx, dword ptr [0xae2a58]
        R.push((R.esi >>> 0)); // 5c8504: push esi
        R.call(0x5ac7a0, { n: 1, thisEcx: true, calleeClean: true }); // 5c8505: call 0x5ac7a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c850a: test eax, eax
        if (R.zf) { pc = 0x5c8552; continue; } // 5c850c: je 0x5c8552
        pc = 0x5c850e; continue;
      case 0x5c850e:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5c850e: mov ecx, dword ptr [ebp + 4]
        R.m.w8(((R.eax + 0x42) | 0) >>> 0, 0xff); // 5c8511: mov byte ptr [eax + 0x42], 0xff
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5c8515: mov dword ptr [eax + 0x14], ecx
        R.edx = (R.m.u32(((0x9cf668) | 0) >>> 0)) | 0; // 5c8518: mov edx, dword ptr [0x9cf668]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 5c851e: mov dword ptr [eax], edx
        pc = 0x5c8552; continue; // 5c8520: jmp 0x5c8552
      case 0x5c8522:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5c8522: mov ecx, dword ptr [0xae2a58]
        R.push((R.esi >>> 0)); // 5c8528: push esi
        R.call(0x5abc30, { n: 1, thisEcx: true, calleeClean: true }); // 5c8529: call 0x5abc30
        R.sub(R.m.u8(((R.esi + 0x43) | 0) >>> 0), 0xff, 8); // 5c852e: cmp byte ptr [esi + 0x43], 0xff
        if (R.zf) { pc = 0x5c8552; continue; } // 5c8532: je 0x5c8552
        pc = 0x5c8534; continue;
      case 0x5c8534:
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0xff); // 5c8534: mov byte ptr [esi + 0x42], 0xff
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5c8538: mov eax, dword ptr [ebp + 4]
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c853b: mov dword ptr [esi + 0x14], eax
        R.ecx = (R.m.u32(((0x9cf668) | 0) >>> 0)) | 0; // 5c853e: mov ecx, dword ptr [0x9cf668]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 5c8544: mov dword ptr [esi], ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5c8546: mov ecx, dword ptr [0xae2a58]
        R.push((R.esi >>> 0)); // 5c854c: push esi
        R.call(0x5ab230, { n: 1, thisEcx: true, calleeClean: true }); // 5c854d: call 0x5ab230
        pc = 0x5c8552; continue;
      case 0x5c8552:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c8552: lea ecx, [esp + 0x20]
        R.m.w8(((R.esp + 0x250) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c8556: mov byte ptr [esp + 0x250], bl
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c855d: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5c8562: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c8564: test esi, esi
        if (!R.zf) { pc = 0x5c84bd; continue; } // 5c8566: jne 0x5c84bd
        pc = 0x5c856c; continue;
      case 0x5c856c:
        R.ecx = (R.m.u32(((R.edi + 0x65) | 0) >>> 0)) | 0; // 5c856c: mov ecx, dword ptr [edi + 0x65]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5c856f: test ecx, ecx
        if (R.zf) { pc = 0x5c8579; continue; } // 5c8571: je 0x5c8579
        pc = 0x5c8573; continue;
      case 0x5c8573:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c8573: mov edx, dword ptr [ecx]
        R.push(0x1); // 5c8575: push 1
        R.callInd(R.m.u32(((R.edx) | 0) >>> 0)); // 5c8577: call dword ptr [edx]
        pc = 0x5c8579; continue;
      case 0x5c8579:
        R.m.w32(((R.edi + 0x65) | 0) >>> 0, 0x0); // 5c8579: mov dword ptr [edi + 0x65], 0
        pc = 0x5c8580; continue;
      case 0x5c8580:
        R.eax = (((R.m.u16(((R.ebp + 0xaf) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c8580: movsx eax, word ptr [ebp + 0xaf]
        R.ecx = (((R.m.u8(((R.edi + 0x64) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c8587: movsx ecx, byte ptr [edi + 0x64]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5c858b: mov edx, dword ptr [0xadadfc]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c8591: add eax, ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c8593: lea ecx, [esp + 0x20]
        R.m.w8(((R.esp + 0x250) | 0) >>> 0, 0x2); // 5c8597: mov byte ptr [esp + 0x250], 2
        R.m.w32(((R.edx + R.eax * 4) | 0) >>> 0, 0x0); // 5c859f: mov dword ptr [edx + eax*4], 0
        R.m.w32(((R.edi) | 0) >>> 0, 0x0); // 5c85a6: mov dword ptr [edi], 0
        R.call(0x68d040, { n: 145, thisEcx: true, calleeClean: false }); // 5c85ac: call 0x68d040
        R.esi = (R.pop()) | 0; // 5c85b1: pop esi
        pc = 0x5c85b2; continue;
      case 0x5c85b2:
        R.ecx = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 5c85b2: mov ecx, dword ptr [esp + 0x244]
        R.edi = (R.pop()) | 0; // 5c85b9: pop edi
        R.ebp = (R.pop()) | 0; // 5c85ba: pop ebp
        R.ebx = (R.pop()) | 0; // 5c85bb: pop ebx
        /* fs */ // 5c85bc: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x244, 32)) | 0; // 5c85c3: add esp, 0x244
        return R.ret(2); // 5c85c9: ret 8
      default: throw new Error(`f_5c8260: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
