// 0x92c290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 521f10=0, 5e8290=9, 68a160=0, 68a1c0=21, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92c290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92c290;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x92c290:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 92c290: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 92c296: push ebx
        R.push((R.esi >>> 0)); // 92c297: push esi
        R.push((R.edi >>> 0)); // 92c298: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 92c299: mov edi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92c29b: mov cl, byte ptr [esp + 0x210]
        R.sub(((R.ecx >>> 0) & 0xff), 0x7, 8); // 92c2a2: cmp cl, 7
        if (!R.cL) { pc = 0x92c7eb; continue; } // 92c2a5: jge 0x92c7eb
        pc = 0x92c2ab; continue;
      case 0x92c2ab:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 92c2ab: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 92c2b2: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92c2b4: cmp eax, ebx
        if (R.zf) { pc = 0x92c2be; continue; } // 92c2b6: je 0x92c2be
        pc = 0x92c2b8; continue;
      case 0x92c2b8:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 92c2b8: mov dword ptr [eax], 1
        pc = 0x92c2be; continue;
      case 0x92c2be:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 92c2be: mov eax, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 92c2c5: mov edx, dword ptr [esp + 0x218]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 92c2cc: movsx cx, cl
        R.ecx = (R.add((R.ecx >>> 0), 0x420, 32)) | 0; // 92c2d0: add ecx, 0x420
        R.m.w16(((R.eax) | 0) >>> 0, 0x3); // 92c2d6: mov word ptr [eax], 3
        R.push(0xc3); // 92c2db: push 0xc3
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 92c2e0: mov word ptr [edx], cx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 92c2e3: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 92c2e8: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92c2ea: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 92c2ed: cmp esi, ebx
        if (!R.zf) { pc = 0x92c323; continue; } // 92c2ef: jne 0x92c323
        pc = 0x92c2f1; continue;
      case 0x92c2f1:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 92c2f1: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 92c2f5: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 92c2fc: push eax
        R.push((R.ecx >>> 0)); // 92c2fd: push ecx
        R.push((R.ebx >>> 0)); // 92c2fe: push ebx
        R.push((R.ebx >>> 0)); // 92c2ff: push ebx
        R.push(0xad5888); // 92c300: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92c305: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92c30a: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 92c30d: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 92c311: lea eax, [esp + 0x10c]
        R.push(0xcc); // 92c318: push 0xcc
        R.push((R.edx >>> 0)); // 92c31d: push edx
        pc = 0x92c856; continue; // 92c31e: jmp 0x92c856
      case 0x92c323:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92c323: mov cx, word ptr [edi + 0x40]
        R.push(0x1); // 92c327: push 1
        R.push((R.ecx >>> 0)); // 92c329: push ecx
        R.push(0x1); // 92c32a: push 1
        R.push(0x4); // 92c32c: push 4
        R.push((R.ebx >>> 0)); // 92c32e: push ebx
        R.push(0x5); // 92c32f: push 5
        R.push(0xc); // 92c331: push 0xc
        R.push((R.ebx >>> 0)); // 92c333: push ebx
        R.push((R.esi >>> 0)); // 92c334: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 92c335: call 0x68a160
        R.push((R.ebx >>> 0)); // 92c33a: push ebx
        R.push(0xffffffff); // 92c33b: push -1
        R.push(0xffffffff); // 92c33d: push -1
        R.push(0xffffffff); // 92c33f: push -1
        R.push(0x2); // 92c341: push 2
        R.push((R.ebx >>> 0)); // 92c343: push ebx
        R.push((R.esi >>> 0)); // 92c344: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 92c345: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92c34a: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92c34e: add esp, 0x40
        R.push(0x1); // 92c351: push 1
        R.push((R.edx >>> 0)); // 92c353: push edx
        R.push(0x1); // 92c354: push 1
        R.push(0x4); // 92c356: push 4
        R.push((R.ebx >>> 0)); // 92c358: push ebx
        R.push(0x5); // 92c359: push 5
        R.push(0x13); // 92c35b: push 0x13
        R.push(0x1); // 92c35d: push 1
        R.push((R.esi >>> 0)); // 92c35f: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 92c360: call 0x68a160
        R.push((R.ebx >>> 0)); // 92c365: push ebx
        R.push(0xffffffff); // 92c366: push -1
        R.push(0xffffffff); // 92c368: push -1
        R.push(0xffffffff); // 92c36a: push -1
        R.push(0x2); // 92c36c: push 2
        R.push(0x1); // 92c36e: push 1
        R.push((R.esi >>> 0)); // 92c370: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 92c371: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92c376: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92c37a: add esp, 0x40
        R.push(0x1); // 92c37d: push 1
        R.push((R.eax >>> 0)); // 92c37f: push eax
        R.push(0x1); // 92c380: push 1
        R.push(0x2); // 92c382: push 2
        R.push((R.ebx >>> 0)); // 92c384: push ebx
        R.push(0x5); // 92c385: push 5
        R.push(0x18); // 92c387: push 0x18
        R.push(0x2); // 92c389: push 2
        R.push((R.esi >>> 0)); // 92c38b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 92c38c: call 0x68a160
        R.push((R.ebx >>> 0)); // 92c391: push ebx
        R.push(0xffffffff); // 92c392: push -1
        R.push(0xffffffff); // 92c394: push -1
        R.push(0xffffffff); // 92c396: push -1
        R.push(0x2); // 92c398: push 2
        R.push(0x2); // 92c39a: push 2
        R.push((R.esi >>> 0)); // 92c39c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 92c39d: call 0x68a1c0
        R.eax = (((R.m.u8(((R.esp + 0x250) | 0) >>> 0)) << 24 >> 24)) | 0; // 92c3a2: movsx eax, byte ptr [esp + 0x250]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92c3aa: add esp, 0x40
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 92c3ad: inc eax
        R.sub((R.eax >>> 0), 0x7, 32); // 92c3ae: cmp eax, 7
        if (!R.cBE) { pc = 0x92c7dd; continue; } // 92c3b1: ja 0x92c7dd
        pc = 0x92c3b7; continue;
      case 0x92c3b7:
        pc = [0x92c3be, 0x92c445, 0x92c4cf, 0x92c556, 0x92c5e3, 0x92c66a, 0x92c6f6, 0x92c75e][R.eax >>> 0]; continue; // 92c3b7: jmp dword ptr [eax*4 + 0x92ccd0]
      case 0x92c3be:
        R.push(0x4); // 92c3be: push 4
        R.push(0x3); // 92c3c0: push 3
        R.push(0x1); // 92c3c2: push 1
        R.push(0x2); // 92c3c4: push 2
        R.push((R.ebx >>> 0)); // 92c3c6: push ebx
        R.push((R.ebx >>> 0)); // 92c3c7: push ebx
        R.push((R.esi >>> 0)); // 92c3c8: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c3c9: call 0x68a1c0
        R.push(0x4000); // 92c3ce: push 0x4000
        R.push(0x3); // 92c3d3: push 3
        R.push(0x2); // 92c3d5: push 2
        R.push(0x2); // 92c3d7: push 2
        R.push(0x1); // 92c3d9: push 1
        R.push((R.ebx >>> 0)); // 92c3db: push ebx
        R.push((R.esi >>> 0)); // 92c3dc: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c3dd: call 0x68a1c0
        R.push(0x1000); // 92c3e2: push 0x1000
        R.push(0x3); // 92c3e7: push 3
        R.push(0x1); // 92c3e9: push 1
        R.push(0x1); // 92c3eb: push 1
        R.push((R.ebx >>> 0)); // 92c3ed: push ebx
        R.push(0x1); // 92c3ee: push 1
        R.push((R.esi >>> 0)); // 92c3f0: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92c3f1: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c3f6: add esp, 0x54
        R.push(0x400); // 92c3f9: push 0x400
        R.push(0x3); // 92c3fe: push 3
        R.push(0x2); // 92c400: push 2
        R.push(0x1); // 92c402: push 1
        R.push(0x1); // 92c404: push 1
        R.push(0x1); // 92c406: push 1
        R.push((R.esi >>> 0)); // 92c408: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c409: call 0x68a1c0
        R.push(0x40); // 92c40e: push 0x40
        R.push(0x3); // 92c410: push 3
        R.push(0x2); // 92c412: push 2
        R.push(0x1); // 92c414: push 1
        R.push((R.ebx >>> 0)); // 92c416: push ebx
        R.push(0x2); // 92c417: push 2
        R.push((R.esi >>> 0)); // 92c419: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c41a: call 0x68a1c0
        R.push(0x2000); // 92c41f: push 0x2000
        R.push(0x3); // 92c424: push 3
        R.push(0x2); // 92c426: push 2
        R.push(0x1); // 92c428: push 1
        R.push(0x1); // 92c42a: push 1
        R.push(0x2); // 92c42c: push 2
        R.push((R.esi >>> 0)); // 92c42e: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92c42f: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c434: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 92c437: mov eax, esi
        R.edi = (R.pop()) | 0; // 92c439: pop edi
        R.esi = (R.pop()) | 0; // 92c43a: pop esi
        R.ebx = (R.pop()) | 0; // 92c43b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 92c43c: add esp, 0x200
        return R.ret(4); // 92c442: ret 0x10
      case 0x92c445:
        R.push(0x1000); // 92c445: push 0x1000
        R.push(0x3); // 92c44a: push 3
        R.push(0x1); // 92c44c: push 1
        R.push(0x3); // 92c44e: push 3
        R.push((R.ebx >>> 0)); // 92c450: push ebx
        R.push((R.ebx >>> 0)); // 92c451: push ebx
        R.push((R.esi >>> 0)); // 92c452: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c453: call 0x68a1c0
        R.push(0x800); // 92c458: push 0x800
        R.push(0x3); // 92c45d: push 3
        R.push(0x2); // 92c45f: push 2
        R.push(0x3); // 92c461: push 3
        R.push(0x1); // 92c463: push 1
        R.push((R.ebx >>> 0)); // 92c465: push ebx
        R.push((R.esi >>> 0)); // 92c466: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c467: call 0x68a1c0
        R.push(0x2000); // 92c46c: push 0x2000
        R.push(0x3); // 92c471: push 3
        R.push(0x1); // 92c473: push 1
        R.push(0x2); // 92c475: push 2
        R.push((R.ebx >>> 0)); // 92c477: push ebx
        R.push(0x1); // 92c478: push 1
        R.push((R.esi >>> 0)); // 92c47a: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92c47b: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c480: add esp, 0x54
        R.push(0x4000); // 92c483: push 0x4000
        R.push(0x3); // 92c488: push 3
        R.push(0x2); // 92c48a: push 2
        R.push(0x2); // 92c48c: push 2
        R.push(0x1); // 92c48e: push 1
        R.push(0x1); // 92c490: push 1
        R.push((R.esi >>> 0)); // 92c492: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c493: call 0x68a1c0
        R.push(0x4); // 92c498: push 4
        R.push(0x3); // 92c49a: push 3
        R.push(0x1); // 92c49c: push 1
        R.push(0x1); // 92c49e: push 1
        R.push((R.ebx >>> 0)); // 92c4a0: push ebx
        R.push(0x2); // 92c4a1: push 2
        R.push((R.esi >>> 0)); // 92c4a3: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c4a4: call 0x68a1c0
        R.push(0x400); // 92c4a9: push 0x400
        R.push(0x3); // 92c4ae: push 3
        R.push(0x1); // 92c4b0: push 1
        R.push(0x1); // 92c4b2: push 1
        R.push(0x1); // 92c4b4: push 1
        R.push(0x2); // 92c4b6: push 2
        R.push((R.esi >>> 0)); // 92c4b8: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92c4b9: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c4be: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 92c4c1: mov eax, esi
        R.edi = (R.pop()) | 0; // 92c4c3: pop edi
        R.esi = (R.pop()) | 0; // 92c4c4: pop esi
        R.ebx = (R.pop()) | 0; // 92c4c5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 92c4c6: add esp, 0x200
        return R.ret(4); // 92c4cc: ret 0x10
      case 0x92c4cf:
        R.push(0x200); // 92c4cf: push 0x200
        R.push(0x3); // 92c4d4: push 3
        R.push(0x1); // 92c4d6: push 1
        R.push(0x4); // 92c4d8: push 4
        R.push((R.ebx >>> 0)); // 92c4da: push ebx
        R.push((R.ebx >>> 0)); // 92c4db: push ebx
        R.push((R.esi >>> 0)); // 92c4dc: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c4dd: call 0x68a1c0
        R.push(0x40); // 92c4e2: push 0x40
        R.push(0x3); // 92c4e4: push 3
        R.push(0x2); // 92c4e6: push 2
        R.push(0x4); // 92c4e8: push 4
        R.push(0x1); // 92c4ea: push 1
        R.push((R.ebx >>> 0)); // 92c4ec: push ebx
        R.push((R.esi >>> 0)); // 92c4ed: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c4ee: call 0x68a1c0
        R.push(0x800); // 92c4f3: push 0x800
        R.push(0x3); // 92c4f8: push 3
        R.push(0x2); // 92c4fa: push 2
        R.push(0x3); // 92c4fc: push 3
        R.push((R.ebx >>> 0)); // 92c4fe: push ebx
        R.push(0x1); // 92c4ff: push 1
        R.push((R.esi >>> 0)); // 92c501: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92c502: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c507: add esp, 0x54
        R.push(0x4); // 92c50a: push 4
        R.push(0x3); // 92c50c: push 3
        R.push(0x1); // 92c50e: push 1
        R.push(0x3); // 92c510: push 3
        R.push(0x1); // 92c512: push 1
        R.push(0x1); // 92c514: push 1
        R.push((R.esi >>> 0)); // 92c516: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c517: call 0x68a1c0
        R.push(0x100); // 92c51c: push 0x100
        R.push(0x3); // 92c521: push 3
        R.push(0x1); // 92c523: push 1
        R.push(0x2); // 92c525: push 2
        R.push((R.ebx >>> 0)); // 92c527: push ebx
        R.push(0x2); // 92c528: push 2
        R.push((R.esi >>> 0)); // 92c52a: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c52b: call 0x68a1c0
        R.push(0x1000); // 92c530: push 0x1000
        R.push(0x3); // 92c535: push 3
        R.push(0x1); // 92c537: push 1
        R.push(0x2); // 92c539: push 2
        R.push(0x1); // 92c53b: push 1
        R.push(0x2); // 92c53d: push 2
        R.push((R.esi >>> 0)); // 92c53f: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92c540: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c545: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 92c548: mov eax, esi
        R.edi = (R.pop()) | 0; // 92c54a: pop edi
        R.esi = (R.pop()) | 0; // 92c54b: pop esi
        R.ebx = (R.pop()) | 0; // 92c54c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 92c54d: add esp, 0x200
        return R.ret(4); // 92c553: ret 0x10
      case 0x92c556:
        R.push(0x4000); // 92c556: push 0x4000
        R.push(0x3); // 92c55b: push 3
        R.push(0x1); // 92c55d: push 1
        R.push(0x4); // 92c55f: push 4
        R.push((R.ebx >>> 0)); // 92c561: push ebx
        R.push((R.ebx >>> 0)); // 92c562: push ebx
        R.push((R.esi >>> 0)); // 92c563: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c564: call 0x68a1c0
        R.push(0x400); // 92c569: push 0x400
        R.push(0x3); // 92c56e: push 3
        R.push(0x1); // 92c570: push 1
        R.push(0x5); // 92c572: push 5
        R.push(0x1); // 92c574: push 1
        R.push((R.ebx >>> 0)); // 92c576: push ebx
        R.push((R.esi >>> 0)); // 92c577: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c578: call 0x68a1c0
        R.push(0x2000); // 92c57d: push 0x2000
        R.push(0x3); // 92c582: push 3
        R.push(0x1); // 92c584: push 1
        R.push(0x5); // 92c586: push 5
        R.push((R.ebx >>> 0)); // 92c588: push ebx
        R.push(0x1); // 92c589: push 1
        R.push((R.esi >>> 0)); // 92c58b: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92c58c: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c591: add esp, 0x54
        R.push(0x80); // 92c594: push 0x80
        R.push(0x3); // 92c599: push 3
        R.push(0x2); // 92c59b: push 2
        R.push(0x5); // 92c59d: push 5
        R.push(0x1); // 92c59f: push 1
        R.push(0x1); // 92c5a1: push 1
        R.push((R.esi >>> 0)); // 92c5a3: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c5a4: call 0x68a1c0
        R.push(0x200); // 92c5a9: push 0x200
        R.push(0x3); // 92c5ae: push 3
        R.push(0x2); // 92c5b0: push 2
        R.push(0x2); // 92c5b2: push 2
        R.push((R.ebx >>> 0)); // 92c5b4: push ebx
        R.push(0x2); // 92c5b5: push 2
        R.push((R.esi >>> 0)); // 92c5b7: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c5b8: call 0x68a1c0
        R.push(0x800); // 92c5bd: push 0x800
        R.push(0x3); // 92c5c2: push 3
        R.push(0x2); // 92c5c4: push 2
        R.push(0x2); // 92c5c6: push 2
        R.push(0x1); // 92c5c8: push 1
        R.push(0x2); // 92c5ca: push 2
        R.push((R.esi >>> 0)); // 92c5cc: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92c5cd: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c5d2: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 92c5d5: mov eax, esi
        R.edi = (R.pop()) | 0; // 92c5d7: pop edi
        R.esi = (R.pop()) | 0; // 92c5d8: pop esi
        R.ebx = (R.pop()) | 0; // 92c5d9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 92c5da: add esp, 0x200
        return R.ret(4); // 92c5e0: ret 0x10
      case 0x92c5e3:
        R.push(0x100); // 92c5e3: push 0x100
        R.push(0x3); // 92c5e8: push 3
        R.push(0x1); // 92c5ea: push 1
        R.push(0x5); // 92c5ec: push 5
        R.push((R.ebx >>> 0)); // 92c5ee: push ebx
        R.push((R.ebx >>> 0)); // 92c5ef: push ebx
        R.push((R.esi >>> 0)); // 92c5f0: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c5f1: call 0x68a1c0
        R.push(0x4); // 92c5f6: push 4
        R.push(0x3); // 92c5f8: push 3
        R.push(0x2); // 92c5fa: push 2
        R.push(0x5); // 92c5fc: push 5
        R.push(0x1); // 92c5fe: push 1
        R.push((R.ebx >>> 0)); // 92c600: push ebx
        R.push((R.esi >>> 0)); // 92c601: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c602: call 0x68a1c0
        R.push(0x1000); // 92c607: push 0x1000
        R.push(0x3); // 92c60c: push 3
        R.push(0x1); // 92c60e: push 1
        R.push(0x5); // 92c610: push 5
        R.push((R.ebx >>> 0)); // 92c612: push ebx
        R.push(0x1); // 92c613: push 1
        R.push((R.esi >>> 0)); // 92c615: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92c616: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c61b: add esp, 0x54
        R.push(0x40); // 92c61e: push 0x40
        R.push(0x3); // 92c620: push 3
        R.push(0x2); // 92c622: push 2
        R.push(0x5); // 92c624: push 5
        R.push(0x1); // 92c626: push 1
        R.push(0x1); // 92c628: push 1
        R.push((R.esi >>> 0)); // 92c62a: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c62b: call 0x68a1c0
        R.push(0x2000); // 92c630: push 0x2000
        R.push(0x3); // 92c635: push 3
        R.push(0x1); // 92c637: push 1
        R.push(0x3); // 92c639: push 3
        R.push((R.ebx >>> 0)); // 92c63b: push ebx
        R.push(0x2); // 92c63c: push 2
        R.push((R.esi >>> 0)); // 92c63e: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c63f: call 0x68a1c0
        R.push(0x80); // 92c644: push 0x80
        R.push(0x3); // 92c649: push 3
        R.push(0x1); // 92c64b: push 1
        R.push(0x3); // 92c64d: push 3
        R.push(0x1); // 92c64f: push 1
        R.push(0x2); // 92c651: push 2
        R.push((R.esi >>> 0)); // 92c653: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92c654: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c659: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 92c65c: mov eax, esi
        R.edi = (R.pop()) | 0; // 92c65e: pop edi
        R.esi = (R.pop()) | 0; // 92c65f: pop esi
        R.ebx = (R.pop()) | 0; // 92c660: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 92c661: add esp, 0x200
        return R.ret(4); // 92c667: ret 0x10
      case 0x92c66a:
        R.push(0x2000); // 92c66a: push 0x2000
        R.push(0x3); // 92c66f: push 3
        R.push(0x1); // 92c671: push 1
        R.push(0x6); // 92c673: push 6
        R.push((R.ebx >>> 0)); // 92c675: push ebx
        R.push((R.ebx >>> 0)); // 92c676: push ebx
        R.push((R.esi >>> 0)); // 92c677: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c678: call 0x68a1c0
        R.push(0x80); // 92c67d: push 0x80
        R.push(0x3); // 92c682: push 3
        R.push(0x2); // 92c684: push 2
        R.push((R.ebx >>> 0)); // 92c686: push ebx
        R.push(0x1); // 92c687: push 1
        R.push((R.ebx >>> 0)); // 92c689: push ebx
        R.push((R.esi >>> 0)); // 92c68a: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c68b: call 0x68a1c0
        R.push(0x200); // 92c690: push 0x200
        R.push(0x3); // 92c695: push 3
        R.push(0x1); // 92c697: push 1
        R.push(0x6); // 92c699: push 6
        R.push((R.ebx >>> 0)); // 92c69b: push ebx
        R.push(0x1); // 92c69c: push 1
        R.push((R.esi >>> 0)); // 92c69e: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92c69f: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c6a4: add esp, 0x54
        R.push(0x100); // 92c6a7: push 0x100
        R.push(0x3); // 92c6ac: push 3
        R.push(0x2); // 92c6ae: push 2
        R.push(0x6); // 92c6b0: push 6
        R.push(0x1); // 92c6b2: push 1
        R.push(0x1); // 92c6b4: push 1
        R.push((R.esi >>> 0)); // 92c6b6: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c6b7: call 0x68a1c0
        R.push(0x4000); // 92c6bc: push 0x4000
        R.push(0x3); // 92c6c1: push 3
        R.push(0x2); // 92c6c3: push 2
        R.push(0x3); // 92c6c5: push 3
        R.push((R.ebx >>> 0)); // 92c6c7: push ebx
        R.push(0x2); // 92c6c8: push 2
        R.push((R.esi >>> 0)); // 92c6ca: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c6cb: call 0x68a1c0
        R.push(0x400); // 92c6d0: push 0x400
        R.push(0x3); // 92c6d5: push 3
        R.push(0x2); // 92c6d7: push 2
        R.push(0x3); // 92c6d9: push 3
        R.push(0x1); // 92c6db: push 1
        R.push(0x2); // 92c6dd: push 2
        R.push((R.esi >>> 0)); // 92c6df: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92c6e0: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c6e5: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 92c6e8: mov eax, esi
        R.edi = (R.pop()) | 0; // 92c6ea: pop edi
        R.esi = (R.pop()) | 0; // 92c6eb: pop esi
        R.ebx = (R.pop()) | 0; // 92c6ec: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 92c6ed: add esp, 0x200
        return R.ret(4); // 92c6f3: ret 0x10
      case 0x92c6f6:
        R.push(0x40); // 92c6f6: push 0x40
        R.push(0x3); // 92c6f8: push 3
        R.push(0x1); // 92c6fa: push 1
        R.push((R.ebx >>> 0)); // 92c6fc: push ebx
        R.push((R.ebx >>> 0)); // 92c6fd: push ebx
        R.push((R.ebx >>> 0)); // 92c6fe: push ebx
        R.push((R.esi >>> 0)); // 92c6ff: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c700: call 0x68a1c0
        R.push(0x100); // 92c705: push 0x100
        R.push(0x3); // 92c70a: push 3
        R.push(0x2); // 92c70c: push 2
        R.push((R.ebx >>> 0)); // 92c70e: push ebx
        R.push(0x1); // 92c70f: push 1
        R.push((R.ebx >>> 0)); // 92c711: push ebx
        R.push((R.esi >>> 0)); // 92c712: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c713: call 0x68a1c0
        R.push(0x4000); // 92c718: push 0x4000
        R.push(0x3); // 92c71d: push 3
        R.push(0x1); // 92c71f: push 1
        R.push((R.ebx >>> 0)); // 92c721: push ebx
        R.push((R.ebx >>> 0)); // 92c722: push ebx
        R.push(0x1); // 92c723: push 1
        R.push((R.esi >>> 0)); // 92c725: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92c726: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c72b: add esp, 0x54
        R.push(0x800); // 92c72e: push 0x800
        R.push(0x3); // 92c733: push 3
        R.push(0x2); // 92c735: push 2
        R.push((R.ebx >>> 0)); // 92c737: push ebx
        R.push(0x1); // 92c738: push 1
        R.push(0x1); // 92c73a: push 1
        R.push((R.esi >>> 0)); // 92c73c: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c73d: call 0x68a1c0
        R.push(0x4); // 92c742: push 4
        R.push(0x3); // 92c744: push 3
        R.push(0x2); // 92c746: push 2
        R.push(0x4); // 92c748: push 4
        R.push((R.ebx >>> 0)); // 92c74a: push ebx
        R.push(0x2); // 92c74b: push 2
        R.push((R.esi >>> 0)); // 92c74d: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c74e: call 0x68a1c0
        R.push(0x200); // 92c753: push 0x200
        R.push(0x3); // 92c758: push 3
        R.push(0x2); // 92c75a: push 2
        pc = 0x92c7ce; continue; // 92c75c: jmp 0x92c7ce
      case 0x92c75e:
        R.push(0x800); // 92c75e: push 0x800
        R.push(0x3); // 92c763: push 3
        R.push(0x1); // 92c765: push 1
        R.push(0x6); // 92c767: push 6
        R.push((R.ebx >>> 0)); // 92c769: push ebx
        R.push((R.ebx >>> 0)); // 92c76a: push ebx
        R.push((R.esi >>> 0)); // 92c76b: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c76c: call 0x68a1c0
        R.push(0x200); // 92c771: push 0x200
        R.push(0x3); // 92c776: push 3
        R.push(0x2); // 92c778: push 2
        R.push(0x6); // 92c77a: push 6
        R.push(0x1); // 92c77c: push 1
        R.push((R.ebx >>> 0)); // 92c77e: push ebx
        R.push((R.esi >>> 0)); // 92c77f: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c780: call 0x68a1c0
        R.push(0x400); // 92c785: push 0x400
        R.push(0x3); // 92c78a: push 3
        R.push(0x1); // 92c78c: push 1
        R.push(0x5); // 92c78e: push 5
        R.push((R.ebx >>> 0)); // 92c790: push ebx
        R.push(0x1); // 92c791: push 1
        R.push((R.esi >>> 0)); // 92c793: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92c794: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c799: add esp, 0x54
        R.push(0x80); // 92c79c: push 0x80
        R.push(0x3); // 92c7a1: push 3
        R.push(0x1); // 92c7a3: push 1
        R.push(0x6); // 92c7a5: push 6
        R.push(0x1); // 92c7a7: push 1
        R.push(0x1); // 92c7a9: push 1
        R.push((R.esi >>> 0)); // 92c7ab: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c7ac: call 0x68a1c0
        R.push(0x1000); // 92c7b1: push 0x1000
        R.push(0x3); // 92c7b6: push 3
        R.push(0x1); // 92c7b8: push 1
        R.push(0x4); // 92c7ba: push 4
        R.push((R.ebx >>> 0)); // 92c7bc: push ebx
        R.push(0x2); // 92c7bd: push 2
        R.push((R.esi >>> 0)); // 92c7bf: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92c7c0: call 0x68a1c0
        R.push(0x100); // 92c7c5: push 0x100
        R.push(0x3); // 92c7ca: push 3
        R.push(0x1); // 92c7cc: push 1
        pc = 0x92c7ce; continue;
      case 0x92c7ce:
        R.push(0x4); // 92c7ce: push 4
        R.push(0x1); // 92c7d0: push 1
        R.push(0x2); // 92c7d2: push 2
        R.push((R.esi >>> 0)); // 92c7d4: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92c7d5: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c7da: add esp, 0x54
        pc = 0x92c7dd; continue;
      case 0x92c7dd:
        R.eax = ((R.esi >>> 0)) | 0; // 92c7dd: mov eax, esi
        R.edi = (R.pop()) | 0; // 92c7df: pop edi
        R.esi = (R.pop()) | 0; // 92c7e0: pop esi
        R.ebx = (R.pop()) | 0; // 92c7e1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 92c7e2: add esp, 0x200
        return R.ret(4); // 92c7e8: ret 0x10
      case 0x92c7eb:
        if (!R.zf) { pc = 0x92c885; continue; } // 92c7eb: jne 0x92c885
        pc = 0x92c7f1; continue;
      case 0x92c7f1:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 92c7f1: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 92c7f8: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92c7fa: cmp eax, ebx
        if (R.zf) { pc = 0x92c800; continue; } // 92c7fc: je 0x92c800
        pc = 0x92c7fe; continue;
      case 0x92c7fe:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 92c7fe: mov dword ptr [eax], ebx
        pc = 0x92c800; continue;
      case 0x92c800:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 92c800: mov ecx, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 92c807: mov edx, dword ptr [esp + 0x218]
        R.push(0x208); // 92c80e: push 0x208
        R.m.w16(((R.ecx) | 0) >>> 0, 0x5); // 92c813: mov word ptr [ecx], 5
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92c818: mov word ptr [edx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 92c81b: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 92c820: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92c822: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 92c825: cmp esi, ebx
        if (!R.zf) { pc = 0x92c893; continue; } // 92c827: jne 0x92c893
        pc = 0x92c829; continue;
      case 0x92c829:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 92c829: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 92c830: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 92c834: push eax
        R.push((R.ecx >>> 0)); // 92c835: push ecx
        R.push((R.ebx >>> 0)); // 92c836: push ebx
        R.push((R.ebx >>> 0)); // 92c837: push ebx
        R.push(0xad5888); // 92c838: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92c83d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92c842: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 92c845: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 92c84c: lea eax, [esp + 0xc]
        R.push(0x12e); // 92c850: push 0x12e
        R.push((R.edx >>> 0)); // 92c855: push edx
        pc = 0x92c856; continue;
      case 0x92c856:
        R.push((R.eax >>> 0)); // 92c856: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92c857: call 0x90d130
        R.push((R.eax >>> 0)); // 92c85c: push eax
        R.push(0x9870e8); // 92c85d: push 0x9870e8
        R.push(0xae24d0); // 92c862: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92c867: call 0x944c9f
        R.push((R.ebx >>> 0)); // 92c86c: push ebx
        R.push(0xae24d0); // 92c86d: push 0xae24d0
        R.push(0x9870e0); // 92c872: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92c877: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92c87c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 92c87f: mov dword ptr [0xb67a34], ebx
        pc = 0x92c885; continue;
      case 0x92c885:
        R.edi = (R.pop()) | 0; // 92c885: pop edi
        R.esi = (R.pop()) | 0; // 92c886: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92c887: xor eax, eax
        R.ebx = (R.pop()) | 0; // 92c889: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 92c88a: add esp, 0x200
        return R.ret(4); // 92c890: ret 0x10
      case 0x92c893:
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92c893: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 92c897: push ecx
        R.push(0x4); // 92c898: push 4
        R.push((R.ebx >>> 0)); // 92c89a: push ebx
        R.push(0x5); // 92c89b: push 5
        R.push(0x1a); // 92c89d: push 0x1a
        R.push((R.ebx >>> 0)); // 92c89f: push ebx
        R.push((R.esi >>> 0)); // 92c8a0: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 92c8a1: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92c8a6: movsx edx, word ptr [edi + 0x40]
        R.push(0x1); // 92c8aa: push 1
        R.push((R.edx >>> 0)); // 92c8ac: push edx
        R.push(0x1); // 92c8ad: push 1
        R.push(0x1); // 92c8af: push 1
        R.push((R.ebx >>> 0)); // 92c8b1: push ebx
        R.push(0x5); // 92c8b2: push 5
        R.push(0x1e); // 92c8b4: push 0x1e
        R.push((R.ebx >>> 0)); // 92c8b6: push ebx
        R.push((R.esi >>> 0)); // 92c8b7: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 92c8b8: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92c8bd: add esp, 0x40
        R.push(0x40); // 92c8c0: push 0x40
        R.push(0x3); // 92c8c2: push 3
        R.push(0x1); // 92c8c4: push 1
        R.push(0x5); // 92c8c6: push 5
        R.push((R.ebx >>> 0)); // 92c8c8: push ebx
        R.push((R.ebx >>> 0)); // 92c8c9: push ebx
        R.push((R.esi >>> 0)); // 92c8ca: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 92c8cb: call 0x521f10
        R.push(0x80); // 92c8d0: push 0x80
        R.push(0x3); // 92c8d5: push 3
        R.push(0x2); // 92c8d7: push 2
        R.push(0x5); // 92c8d9: push 5
        R.push(0x1); // 92c8db: push 1
        R.push((R.ebx >>> 0)); // 92c8dd: push ebx
        R.push((R.esi >>> 0)); // 92c8de: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 92c8df: call 0x521f10
        R.push(0x200); // 92c8e4: push 0x200
        R.push(0x3); // 92c8e9: push 3
        R.push(0x2); // 92c8eb: push 2
        R.push(0x6); // 92c8ed: push 6
        R.push(0x2); // 92c8ef: push 2
        R.push((R.ebx >>> 0)); // 92c8f1: push ebx
        R.push((R.esi >>> 0)); // 92c8f2: push esi
        R.call(0x521f10, { n: 21, thisEcx: false, calleeClean: false }); // 92c8f3: call 0x521f10
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c8f8: add esp, 0x54
        R.push(0x4); // 92c8fb: push 4
        R.push(0x3); // 92c8fd: push 3
        R.push(0x1); // 92c8ff: push 1
        R.push(0x6); // 92c901: push 6
        R.push(0x3); // 92c903: push 3
        R.push((R.ebx >>> 0)); // 92c905: push ebx
        R.push((R.esi >>> 0)); // 92c906: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 92c907: call 0x521f10
        R.push(0x4000); // 92c90c: push 0x4000
        R.push(0x3); // 92c911: push 3
        R.push(0x2); // 92c913: push 2
        R.push((R.ebx >>> 0)); // 92c915: push ebx
        R.push(0x4); // 92c916: push 4
        R.push((R.ebx >>> 0)); // 92c918: push ebx
        R.push((R.esi >>> 0)); // 92c919: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 92c91a: call 0x521f10
        R.push(0x800); // 92c91f: push 0x800
        R.push(0x3); // 92c924: push 3
        R.push(0x1); // 92c926: push 1
        R.push((R.ebx >>> 0)); // 92c928: push ebx
        R.push(0x5); // 92c929: push 5
        R.push((R.ebx >>> 0)); // 92c92b: push ebx
        R.push((R.esi >>> 0)); // 92c92c: push esi
        R.call(0x521f10, { n: 21, thisEcx: false, calleeClean: false }); // 92c92d: call 0x521f10
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c932: add esp, 0x54
        R.push(0x1000); // 92c935: push 0x1000
        R.push(0x3); // 92c93a: push 3
        R.push(0x2); // 92c93c: push 2
        R.push(0x1); // 92c93e: push 1
        R.push(0x6); // 92c940: push 6
        R.push((R.ebx >>> 0)); // 92c942: push ebx
        R.push((R.esi >>> 0)); // 92c943: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 92c944: call 0x521f10
        R.push(0x2000); // 92c949: push 0x2000
        R.push(0x3); // 92c94e: push 3
        R.push(0x1); // 92c950: push 1
        R.push(0x1); // 92c952: push 1
        R.push(0x7); // 92c954: push 7
        R.push((R.ebx >>> 0)); // 92c956: push ebx
        R.push((R.esi >>> 0)); // 92c957: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 92c958: call 0x521f10
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x14); // 92c95d: mov word ptr [esi + 7], 0x14
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92c963: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92c967: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x383); // 92c96b: mov word ptr [esi + 0xd], 0x383
        R.eax = (0x10) | 0; // 92c971: mov eax, 0x10
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 92c976: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 92c97a: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x8); // 92c97e: mov word ptr [esi + 0x1a], 8
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 92c984: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92c988: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92c98c: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92c990: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 92c993: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92c997: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 92c99a: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 92c99d: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 92c9a0: mov dword ptr [esi + 0x64], ebx
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92c9a3: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 92c9a7: push eax
        R.push(0x2); // 92c9a8: push 2
        R.push((R.ebx >>> 0)); // 92c9aa: push ebx
        R.push(0x6); // 92c9ab: push 6
        R.push(0x1); // 92c9ad: push 1
        R.push(0x1); // 92c9af: push 1
        R.push((R.esi >>> 0)); // 92c9b1: push esi
        R.call(0x521e60, { n: 21, thisEcx: false, calleeClean: false }); // 92c9b2: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92c9b7: movsx ecx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92c9bb: add esp, 0x54
        R.push(0x1); // 92c9be: push 1
        R.push((R.ecx >>> 0)); // 92c9c0: push ecx
        R.push(0x1); // 92c9c1: push 1
        R.push(0x5); // 92c9c3: push 5
        R.push((R.ebx >>> 0)); // 92c9c5: push ebx
        R.push(0x6); // 92c9c6: push 6
        R.push(0x4); // 92c9c8: push 4
        R.push(0x1); // 92c9ca: push 1
        R.push((R.esi >>> 0)); // 92c9cc: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 92c9cd: call 0x521eb0
        R.push(0x4); // 92c9d2: push 4
        R.push(0x3); // 92c9d4: push 3
        R.push(0x2); // 92c9d6: push 2
        R.push(0x4); // 92c9d8: push 4
        R.push((R.ebx >>> 0)); // 92c9da: push ebx
        R.push(0x1); // 92c9db: push 1
        R.push((R.esi >>> 0)); // 92c9dd: push esi
        R.call(0x521f10, { n: 16, thisEcx: false, calleeClean: false }); // 92c9de: call 0x521f10
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92c9e3: add esp, 0x40
        R.push(0x400); // 92c9e6: push 0x400
        R.push(0x3); // 92c9eb: push 3
        R.push(0x1); // 92c9ed: push 1
        R.push(0x4); // 92c9ef: push 4
        R.push(0x1); // 92c9f1: push 1
        R.push(0x1); // 92c9f3: push 1
        R.push((R.esi >>> 0)); // 92c9f5: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 92c9f6: call 0x521f10
        R.push(0x40); // 92c9fb: push 0x40
        R.push(0x3); // 92c9fd: push 3
        R.push(0x2); // 92c9ff: push 2
        R.push(0x5); // 92ca01: push 5
        R.push(0x2); // 92ca03: push 2
        R.push(0x1); // 92ca05: push 1
        R.push((R.esi >>> 0)); // 92ca07: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 92ca08: call 0x521f10
        R.push(0x100); // 92ca0d: push 0x100
        R.push(0x3); // 92ca12: push 3
        R.push(0x1); // 92ca14: push 1
        R.push(0x5); // 92ca16: push 5
        R.push(0x3); // 92ca18: push 3
        R.push(0x1); // 92ca1a: push 1
        R.push((R.esi >>> 0)); // 92ca1c: push esi
        R.call(0x521f10, { n: 21, thisEcx: false, calleeClean: false }); // 92ca1d: call 0x521f10
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92ca22: add esp, 0x54
        R.push((R.ebx >>> 0)); // 92ca25: push ebx
        R.push(0xffffffff); // 92ca26: push -1
        R.push(0xffffffff); // 92ca28: push -1
        R.push(0xffffffff); // 92ca2a: push -1
        R.push(0x4); // 92ca2c: push 4
        R.push(0x1); // 92ca2e: push 1
        R.push((R.esi >>> 0)); // 92ca30: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 92ca31: call 0x521f10
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x78); // 92ca36: mov word ptr [esi + 0x6f], 0x78
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, 0x1); // 92ca3c: mov word ptr [esi + 0x71], 1
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92ca42: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x383); // 92ca46: mov word ptr [esi + 0x75], 0x383
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0xa); // 92ca4c: mov byte ptr [esi + 0x7f], 0xa
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x8); // 92ca50: mov word ptr [esi + 0x80], 8
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, 0x4); // 92ca59: mov word ptr [esi + 0x82], 4
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92ca62: mov word ptr [esi + 0x84], bx
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92ca69: mov word ptr [esi + 0x77], bx
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92ca6d: mov word ptr [esi + 0x86], bx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92ca74: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x1); // 92ca7a: mov byte ptr [esi + 0x89], 1
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92ca81: mov byte ptr [esi + 0x8a], bl
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 92ca87: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 92ca8d: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 92ca93: mov dword ptr [esi + 0xcc], ebx
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92ca99: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 92ca9d: push edx
        R.push(0x6); // 92ca9e: push 6
        R.push((R.ebx >>> 0)); // 92caa0: push ebx
        R.push(0x6); // 92caa1: push 6
        R.push(0x5); // 92caa3: push 5
        R.push(0x2); // 92caa5: push 2
        R.push((R.esi >>> 0)); // 92caa7: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 92caa8: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92caad: movsx eax, word ptr [edi + 0x40]
        R.push(0x1); // 92cab1: push 1
        R.push((R.eax >>> 0)); // 92cab3: push eax
        R.push(0x2); // 92cab4: push 2
        R.push(0x2); // 92cab6: push 2
        R.push((R.ebx >>> 0)); // 92cab8: push ebx
        R.push(0x6); // 92cab9: push 6
        R.push(0x8); // 92cabb: push 8
        R.push(0x2); // 92cabd: push 2
        R.push((R.esi >>> 0)); // 92cabf: push esi
        R.call(0x521eb0, { n: 23, thisEcx: false, calleeClean: false }); // 92cac0: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 92cac5: add esp, 0x5c
        R.push(0x40); // 92cac8: push 0x40
        R.push(0x3); // 92caca: push 3
        R.push(0x2); // 92cacc: push 2
        R.push(0x1); // 92cace: push 1
        R.push((R.ebx >>> 0)); // 92cad0: push ebx
        R.push(0x2); // 92cad1: push 2
        R.push((R.esi >>> 0)); // 92cad3: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 92cad4: call 0x521f10
        R.push(0x4); // 92cad9: push 4
        R.push(0x3); // 92cadb: push 3
        R.push(0x2); // 92cadd: push 2
        R.push(0x2); // 92cadf: push 2
        R.push(0x1); // 92cae1: push 1
        R.push(0x2); // 92cae3: push 2
        R.push((R.esi >>> 0)); // 92cae5: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 92cae6: call 0x521f10
        R.push((R.ebx >>> 0)); // 92caeb: push ebx
        R.push(0xffffffff); // 92caec: push -1
        R.push(0xffffffff); // 92caee: push -1
        R.push(0xffffffff); // 92caf0: push -1
        R.push(0x2); // 92caf2: push 2
        R.push(0x2); // 92caf4: push 2
        R.push((R.esi >>> 0)); // 92caf6: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 92caf7: call 0x521f10
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x82); // 92cafc: mov word ptr [esi + 0xd7], 0x82
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x2); // 92cb05: mov word ptr [esi + 0xd9], 2
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92cb0e: mov word ptr [esi + 0xdb], bx
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, 0x383); // 92cb15: mov word ptr [esi + 0xdd], 0x383
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0xa); // 92cb1e: mov byte ptr [esi + 0xe7], 0xa
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, 0x4); // 92cb25: mov word ptr [esi + 0xe8], 4
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, 0x2); // 92cb2e: mov word ptr [esi + 0xea], 2
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92cb37: mov word ptr [esi + 0xec], bx
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92cb3e: mov word ptr [esi + 0xdf], bx
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92cb45: mov word ptr [esi + 0xee], bx
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92cb4c: mov byte ptr [esi + 0xf0], bl
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x1); // 92cb52: mov byte ptr [esi + 0xf1], 1
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92cb59: mov byte ptr [esi + 0xf2], bl
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92cb5f: add esp, 0x54
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 92cb62: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, (R.ebx >>> 0)); // 92cb68: mov dword ptr [esi + 0x130], ebx
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 92cb6e: mov dword ptr [esi + 0x134], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92cb74: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 92cb78: push ecx
        R.push(0x3); // 92cb79: push 3
        R.push((R.ebx >>> 0)); // 92cb7b: push ebx
        R.push(0x6); // 92cb7c: push 6
        R.push(0x9); // 92cb7e: push 9
        R.push(0x3); // 92cb80: push 3
        R.push((R.esi >>> 0)); // 92cb82: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 92cb83: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92cb88: movsx edx, word ptr [edi + 0x40]
        R.push(0x4); // 92cb8c: push 4
        R.push((R.edx >>> 0)); // 92cb8e: push edx
        R.push(0x1); // 92cb8f: push 1
        R.push(0x6); // 92cb91: push 6
        R.push((R.ebx >>> 0)); // 92cb93: push ebx
        R.push(0x6); // 92cb94: push 6
        R.push(0xc); // 92cb96: push 0xc
        R.push(0x3); // 92cb98: push 3
        R.push((R.esi >>> 0)); // 92cb9a: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 92cb9b: call 0x521eb0
        R.m.w16(((R.esi + 0x13f) | 0) >>> 0, 0x96); // 92cba0: mov word ptr [esi + 0x13f], 0x96
        R.m.w16(((R.esi + 0x141) | 0) >>> 0, 0x3); // 92cba9: mov word ptr [esi + 0x141], 3
        R.m.w16(((R.esi + 0x143) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92cbb2: mov word ptr [esi + 0x143], bx
        R.m.w16(((R.esi + 0x145) | 0) >>> 0, 0x83); // 92cbb9: mov word ptr [esi + 0x145], 0x83
        R.m.w8(((R.esi + 0x14f) | 0) >>> 0, 0xa); // 92cbc2: mov byte ptr [esi + 0x14f], 0xa
        R.m.w16(((R.esi + 0x150) | 0) >>> 0, 0x2); // 92cbc9: mov word ptr [esi + 0x150], 2
        R.m.w16(((R.esi + 0x152) | 0) >>> 0, 0x1); // 92cbd2: mov word ptr [esi + 0x152], 1
        R.m.w16(((R.esi + 0x154) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92cbdb: mov word ptr [esi + 0x154], bx
        R.m.w16(((R.esi + 0x147) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92cbe2: mov word ptr [esi + 0x147], bx
        R.m.w16(((R.esi + 0x156) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92cbe9: mov word ptr [esi + 0x156], bx
        R.m.w8(((R.esi + 0x158) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92cbf0: mov byte ptr [esi + 0x158], bl
        R.m.w8(((R.esi + 0x159) | 0) >>> 0, 0x1); // 92cbf6: mov byte ptr [esi + 0x159], 1
        R.m.w8(((R.esi + 0x15a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92cbfd: mov byte ptr [esi + 0x15a], bl
        R.m.w32(((R.esi + 0x194) | 0) >>> 0, (R.ebx >>> 0)); // 92cc03: mov dword ptr [esi + 0x194], ebx
        R.m.w32(((R.esi + 0x198) | 0) >>> 0, (R.ebx >>> 0)); // 92cc09: mov dword ptr [esi + 0x198], ebx
        R.m.w32(((R.esi + 0x19c) | 0) >>> 0, (R.ebx >>> 0)); // 92cc0f: mov dword ptr [esi + 0x19c], ebx
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92cc15: movsx eax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92cc19: add esp, 0x40
        R.push((R.eax >>> 0)); // 92cc1c: push eax
        R.push(0x3); // 92cc1d: push 3
        R.push((R.ebx >>> 0)); // 92cc1f: push ebx
        R.push(0x6); // 92cc20: push 6
        R.push(0x9); // 92cc22: push 9
        R.push(0x4); // 92cc24: push 4
        R.push((R.esi >>> 0)); // 92cc26: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 92cc27: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92cc2c: movsx ecx, word ptr [edi + 0x40]
        R.push(0x80); // 92cc30: push 0x80
        R.push((R.ecx >>> 0)); // 92cc35: push ecx
        R.push(0x1); // 92cc36: push 1
        R.push(0x5); // 92cc38: push 5
        R.push((R.ebx >>> 0)); // 92cc3a: push ebx
        R.push(0x6); // 92cc3b: push 6
        R.push(0xb); // 92cc3d: push 0xb
        R.push(0x4); // 92cc3f: push 4
        R.push((R.esi >>> 0)); // 92cc41: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 92cc42: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92cc47: add esp, 0x40
        R.m.w16(((R.esi + 0x1a7) | 0) >>> 0, 0x8c); // 92cc4a: mov word ptr [esi + 0x1a7], 0x8c
        R.m.w16(((R.esi + 0x1a9) | 0) >>> 0, 0x4); // 92cc53: mov word ptr [esi + 0x1a9], 4
        R.m.w16(((R.esi + 0x1ab) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92cc5c: mov word ptr [esi + 0x1ab], bx
        R.m.w16(((R.esi + 0x1ad) | 0) >>> 0, 0x3); // 92cc63: mov word ptr [esi + 0x1ad], 3
        R.m.w8(((R.esi + 0x1b7) | 0) >>> 0, 0xa); // 92cc6c: mov byte ptr [esi + 0x1b7], 0xa
        R.m.w16(((R.esi + 0x1b8) | 0) >>> 0, 0x2); // 92cc73: mov word ptr [esi + 0x1b8], 2
        R.m.w16(((R.esi + 0x1ba) | 0) >>> 0, 0x1); // 92cc7c: mov word ptr [esi + 0x1ba], 1
        R.m.w16(((R.esi + 0x1bc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92cc85: mov word ptr [esi + 0x1bc], bx
        R.m.w16(((R.esi + 0x1af) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92cc8c: mov word ptr [esi + 0x1af], bx
        R.m.w16(((R.esi + 0x1be) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92cc93: mov word ptr [esi + 0x1be], bx
        R.m.w8(((R.esi + 0x1c0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92cc9a: mov byte ptr [esi + 0x1c0], bl
        R.m.w8(((R.esi + 0x1c1) | 0) >>> 0, 0x1); // 92cca0: mov byte ptr [esi + 0x1c1], 1
        R.m.w8(((R.esi + 0x1c2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92cca7: mov byte ptr [esi + 0x1c2], bl
        R.m.w32(((R.esi + 0x1fc) | 0) >>> 0, (R.ebx >>> 0)); // 92ccad: mov dword ptr [esi + 0x1fc], ebx
        R.m.w32(((R.esi + 0x200) | 0) >>> 0, (R.ebx >>> 0)); // 92ccb3: mov dword ptr [esi + 0x200], ebx
        R.m.w32(((R.esi + 0x204) | 0) >>> 0, (R.ebx >>> 0)); // 92ccb9: mov dword ptr [esi + 0x204], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 92ccbf: mov eax, esi
        R.edi = (R.pop()) | 0; // 92ccc1: pop edi
        R.esi = (R.pop()) | 0; // 92ccc2: pop esi
        R.ebx = (R.pop()) | 0; // 92ccc3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 92ccc4: add esp, 0x200
        return R.ret(4); // 92ccca: ret 0x10
      default: throw new Error(`f_92c290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
