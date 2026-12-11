// 0x920590 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 68a160=0, 68a1c0=16, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_920590(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x920590;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x920590:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 920590: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 920594: sub esp, 0x204
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 92059a: cmp al, 0xff
        R.push((R.ebp >>> 0)); // 92059c: push ebp
        R.push((R.esi >>> 0)); // 92059d: push esi
        R.push((R.edi >>> 0)); // 92059e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 92059f: mov edi, ecx
        if (!R.zf) { pc = 0x92065a; continue; } // 9205a1: jne 0x92065a
        pc = 0x9205a7; continue;
      case 0x9205a7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xee) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9205a7: mov cl, byte ptr [edi + 0xee]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9205ad: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 9205af: cmp cl, 2
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 9205b2: setge al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 9205b5: dec eax
        R.eax = (R.logic((R.eax >>> 0) & 0x4, 32)) | 0; // 9205b6: and eax, 4
        R.eax = (R.add((R.eax >>> 0), 0xe, 32)) | 0; // 9205b9: add eax, 0xe
        R.ebp = ((R.eax >>> 0)) | 0; // 9205bc: mov ebp, eax
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 9205be: mov eax, dword ptr [esp + 0x220]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9205c5: test eax, eax
        if (R.zf) { pc = 0x9205cf; continue; } // 9205c7: je 0x9205cf
        pc = 0x9205c9; continue;
      case 0x9205c9:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 9205c9: mov dword ptr [eax], 1
        pc = 0x9205cf; continue;
      case 0x9205cf:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 9205cf: mov ecx, dword ptr [esp + 0x218]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 9205d6: mov edx, dword ptr [esp + 0x21c]
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9205dd: movsx eax, bp
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 9205e0: mov word ptr [ecx], bp
        R.ecx = ((R.eax >>> 0)) | 0; // 9205e3: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 9205e5: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 9205e8: add ecx, eax
        R.m.w16(((R.edx) | 0) >>> 0, 0x0); // 9205ea: mov word ptr [edx], 0
        R.push((R.ecx >>> 0)); // 9205ef: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 9205f0: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 9205f5: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9205f7: add esp, 4
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 9205fa: test esi, esi
        if (!R.zf) { pc = 0x920668; continue; } // 9205fc: jne 0x920668
        pc = 0x9205fe; continue;
      case 0x9205fe:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 9205fe: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 920602: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 920609: push edx
        R.push((R.eax >>> 0)); // 92060a: push eax
        R.push((R.esi >>> 0)); // 92060b: push esi
        R.push((R.esi >>> 0)); // 92060c: push esi
        R.push(0xad4ce0); // 92060d: push 0xad4ce0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 920612: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 920617: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 92061a: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 92061e: lea edx, [esp + 0x110]
        R.push(0xb5); // 920625: push 0xb5
        R.push((R.ecx >>> 0)); // 92062a: push ecx
        R.push((R.edx >>> 0)); // 92062b: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92062c: call 0x90d130
        R.push((R.eax >>> 0)); // 920631: push eax
        R.push(0x9870e8); // 920632: push 0x9870e8
        R.push(0xae24d0); // 920637: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92063c: call 0x944c9f
        R.push((R.esi >>> 0)); // 920641: push esi
        R.push(0xae24d0); // 920642: push 0xae24d0
        R.push(0x9870e0); // 920647: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92064c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 920651: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 920654: mov dword ptr [0xb67a34], esi
        pc = 0x92065a; continue;
      case 0x92065a:
        R.edi = (R.pop()) | 0; // 92065a: pop edi
        R.esi = (R.pop()) | 0; // 92065b: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92065c: xor eax, eax
        R.ebp = (R.pop()) | 0; // 92065e: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 92065f: add esp, 0x204
        return R.ret(4); // 920665: ret 0x10
      case 0x920668:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 920668: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 92066c: push ebx
        R.push(0x0); // 92066d: push 0
        R.push((R.eax >>> 0)); // 92066f: push eax
        R.push(0x2); // 920670: push 2
        R.push(0x2); // 920672: push 2
        R.push(0x0); // 920674: push 0
        R.push(0x2); // 920676: push 2
        R.push(0x1d); // 920678: push 0x1d
        R.push(0x0); // 92067a: push 0
        R.push((R.esi >>> 0)); // 92067c: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 92067d: call 0x68a160
        R.push(0x0); // 920682: push 0
        R.push(0xffffffff); // 920684: push -1
        R.push(0xffffffff); // 920686: push -1
        R.push(0xffffffff); // 920688: push -1
        R.push(0x0); // 92068a: push 0
        R.push(0x0); // 92068c: push 0
        R.push((R.esi >>> 0)); // 92068e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 92068f: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 920694: add esp, 0x40
        R.sub(((R.ebp >>> 0) & 0xffff), 0x12, 16); // 920697: cmp bp, 0x12
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 92069b: mov bl, 1
        if (!R.zf) { pc = 0x9206cf; continue; } // 92069d: jne 0x9206cf
        pc = 0x92069f; continue;
      case 0x92069f:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92069f: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 9206a3: push 0
        R.push((R.ecx >>> 0)); // 9206a5: push ecx
        R.push(0x2); // 9206a6: push 2
        R.push(0x2); // 9206a8: push 2
        R.push(0x0); // 9206aa: push 0
        R.push(0x3); // 9206ac: push 3
        R.push(0x1a); // 9206ae: push 0x1a
        R.push(0x1); // 9206b0: push 1
        R.push((R.esi >>> 0)); // 9206b2: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9206b3: call 0x68a160
        R.push(0x0); // 9206b8: push 0
        R.push(0xffffffff); // 9206ba: push -1
        R.push(0xffffffff); // 9206bc: push -1
        R.push(0xffffffff); // 9206be: push -1
        R.push(0x0); // 9206c0: push 0
        R.push(0x1); // 9206c2: push 1
        R.push((R.esi >>> 0)); // 9206c4: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9206c5: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9206ca: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 9206cd: mov bl, 2
        pc = 0x9206cf; continue;
      case 0x9206cf:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9206cf: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 9206d3: push 0
        R.push((R.edx >>> 0)); // 9206d5: push edx
        R.push(0x1); // 9206d6: push 1
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9206d8: movsx ax, bl
        R.push(0x6); // 9206dc: push 6
        R.push(0x0); // 9206de: push 0
        R.push(0x5); // 9206e0: push 5
        R.push(0x4); // 9206e2: push 4
        R.push((R.eax >>> 0)); // 9206e4: push eax
        R.push((R.esi >>> 0)); // 9206e5: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9206e6: call 0x68a160
        R.push(0x0); // 9206eb: push 0
        R.push(0xffffffff); // 9206ed: push -1
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9206ef: movsx ax, bl
        R.push(0xffffffff); // 9206f3: push -1
        R.push(0xffffffff); // 9206f5: push -1
        R.push(0x0); // 9206f7: push 0
        R.push((R.eax >>> 0)); // 9206f9: push eax
        R.push((R.esi >>> 0)); // 9206fa: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9206fb: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 920700: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 920704: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 920707: inc bl
        R.push(0x0); // 920709: push 0
        R.push((R.ecx >>> 0)); // 92070b: push ecx
        R.push(0x2); // 92070c: push 2
        R.push(0x2); // 92070e: push 2
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 920710: movsx ax, bl
        R.push(0x0); // 920714: push 0
        R.push(0x5); // 920716: push 5
        R.push(0x1c); // 920718: push 0x1c
        R.push((R.eax >>> 0)); // 92071a: push eax
        R.push((R.esi >>> 0)); // 92071b: push esi
        R.m.w16(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 92071c: mov word ptr [esp + 0x34], ax
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 920721: call 0x68a160
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 920726: mov edx, dword ptr [esp + 0x34]
        R.push(0x0); // 92072a: push 0
        R.push(0xffffffff); // 92072c: push -1
        R.push(0xffffffff); // 92072e: push -1
        R.push(0xffffffff); // 920730: push -1
        R.push(0x0); // 920732: push 0
        R.push((R.edx >>> 0)); // 920734: push edx
        R.push((R.esi >>> 0)); // 920735: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 920736: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92073b: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92073f: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 920742: inc bl
        R.push(0x0); // 920744: push 0
        R.push((R.ecx >>> 0)); // 920746: push ecx
        R.push(0x1); // 920747: push 1
        R.push(0x5); // 920749: push 5
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 92074b: movsx ax, bl
        R.push(0x0); // 92074f: push 0
        R.push(0x6); // 920751: push 6
        R.push(0x13); // 920753: push 0x13
        R.push((R.eax >>> 0)); // 920755: push eax
        R.push((R.esi >>> 0)); // 920756: push esi
        R.m.w16(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 920757: mov word ptr [esp + 0x34], ax
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 92075c: call 0x68a160
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 920761: mov edx, dword ptr [esp + 0x34]
        R.push(0x0); // 920765: push 0
        R.push(0xffffffff); // 920767: push -1
        R.push(0xffffffff); // 920769: push -1
        R.push(0xffffffff); // 92076b: push -1
        R.push(0x0); // 92076d: push 0
        R.push((R.edx >>> 0)); // 92076f: push edx
        R.push((R.esi >>> 0)); // 920770: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 920771: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 920776: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 920779: inc bl
        R.sub(((R.ebp >>> 0) & 0xffff), 0x12, 16); // 92077b: cmp bp, 0x12
        if (!R.zf) { pc = 0x9207b7; continue; } // 92077f: jne 0x9207b7
        pc = 0x920781; continue;
      case 0x920781:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 920781: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 920785: push 0
        R.push((R.ecx >>> 0)); // 920787: push ecx
        R.push(0x1); // 920788: push 1
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 92078a: movsx ax, bl
        R.push(0x5); // 92078e: push 5
        R.push(0x0); // 920790: push 0
        R.push(0x6); // 920792: push 6
        R.push(0x1a); // 920794: push 0x1a
        R.push((R.eax >>> 0)); // 920796: push eax
        R.push((R.esi >>> 0)); // 920797: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 920798: call 0x68a160
        R.push(0x0); // 92079d: push 0
        R.push(0xffffffff); // 92079f: push -1
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9207a1: movsx ax, bl
        R.push(0xffffffff); // 9207a5: push -1
        R.push(0xffffffff); // 9207a7: push -1
        R.push(0x0); // 9207a9: push 0
        R.push((R.eax >>> 0)); // 9207ab: push eax
        R.push((R.esi >>> 0)); // 9207ac: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9207ad: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9207b2: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 9207b5: inc bl
        pc = 0x9207b7; continue;
      case 0x9207b7:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9207b7: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 9207bb: push 0
        R.push((R.edx >>> 0)); // 9207bd: push edx
        R.push(0x2); // 9207be: push 2
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9207c0: movsx ax, bl
        R.push(0x2); // 9207c4: push 2
        R.push(0x0); // 9207c6: push 0
        R.push(0x7); // 9207c8: push 7
        R.push(0x10); // 9207ca: push 0x10
        R.push((R.eax >>> 0)); // 9207cc: push eax
        R.push((R.esi >>> 0)); // 9207cd: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9207ce: call 0x68a160
        R.push(0x0); // 9207d3: push 0
        R.push(0xffffffff); // 9207d5: push -1
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9207d7: movsx ax, bl
        R.push(0xffffffff); // 9207db: push -1
        R.push(0xffffffff); // 9207dd: push -1
        R.push(0x0); // 9207df: push 0
        R.push((R.eax >>> 0)); // 9207e1: push eax
        R.push((R.esi >>> 0)); // 9207e2: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9207e3: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9207e8: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9207ec: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 9207ef: inc bl
        R.push(0x0); // 9207f1: push 0
        R.push((R.ecx >>> 0)); // 9207f3: push ecx
        R.push(0x2); // 9207f4: push 2
        R.push(0x2); // 9207f6: push 2
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9207f8: movsx ax, bl
        R.push(0x0); // 9207fc: push 0
        R.push(0x8); // 9207fe: push 8
        R.push(0x6); // 920800: push 6
        R.push((R.eax >>> 0)); // 920802: push eax
        R.push((R.esi >>> 0)); // 920803: push esi
        R.m.w16(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 920804: mov word ptr [esp + 0x34], ax
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 920809: call 0x68a160
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 92080e: mov edx, dword ptr [esp + 0x34]
        R.push(0x0); // 920812: push 0
        R.push(0xffffffff); // 920814: push -1
        R.push(0xffffffff); // 920816: push -1
        R.push(0xffffffff); // 920818: push -1
        R.push(0x0); // 92081a: push 0
        R.push((R.edx >>> 0)); // 92081c: push edx
        R.push((R.esi >>> 0)); // 92081d: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 92081e: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 920823: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 920827: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 92082a: inc bl
        R.push(0x0); // 92082c: push 0
        R.push((R.ecx >>> 0)); // 92082e: push ecx
        R.push(0x1); // 92082f: push 1
        R.push(0x5); // 920831: push 5
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 920833: movsx ax, bl
        R.push(0x0); // 920837: push 0
        R.push(0x9); // 920839: push 9
        R.push(0x7); // 92083b: push 7
        R.push((R.eax >>> 0)); // 92083d: push eax
        R.push((R.esi >>> 0)); // 92083e: push esi
        R.m.w16(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 92083f: mov word ptr [esp + 0x34], ax
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 920844: call 0x68a160
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 920849: mov edx, dword ptr [esp + 0x34]
        R.push(0x0); // 92084d: push 0
        R.push(0xffffffff); // 92084f: push -1
        R.push(0xffffffff); // 920851: push -1
        R.push(0xffffffff); // 920853: push -1
        R.push(0x0); // 920855: push 0
        R.push((R.edx >>> 0)); // 920857: push edx
        R.push((R.esi >>> 0)); // 920858: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 920859: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92085e: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 920861: inc bl
        R.sub(((R.ebp >>> 0) & 0xffff), 0x12, 16); // 920863: cmp bp, 0x12
        if (!R.zf) { pc = 0x92089f; continue; } // 920867: jne 0x92089f
        pc = 0x920869; continue;
      case 0x920869:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 920869: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 92086d: push 0
        R.push((R.ecx >>> 0)); // 92086f: push ecx
        R.push(0x2); // 920870: push 2
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 920872: movsx ax, bl
        R.push(0x2); // 920876: push 2
        R.push(0x0); // 920878: push 0
        R.push(0xa); // 92087a: push 0xa
        R.push(0xf); // 92087c: push 0xf
        R.push((R.eax >>> 0)); // 92087e: push eax
        R.push((R.esi >>> 0)); // 92087f: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 920880: call 0x68a160
        R.push(0x0); // 920885: push 0
        R.push(0xffffffff); // 920887: push -1
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 920889: movsx ax, bl
        R.push(0xffffffff); // 92088d: push -1
        R.push(0xffffffff); // 92088f: push -1
        R.push(0x0); // 920891: push 0
        R.push((R.eax >>> 0)); // 920893: push eax
        R.push((R.esi >>> 0)); // 920894: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 920895: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92089a: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 92089d: inc bl
        pc = 0x92089f; continue;
      case 0x92089f:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92089f: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 9208a3: push 0
        R.push((R.edx >>> 0)); // 9208a5: push edx
        R.push(0x2); // 9208a6: push 2
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9208a8: movsx ax, bl
        R.push(0x2); // 9208ac: push 2
        R.push(0x1); // 9208ae: push 1
        R.push(0x2); // 9208b0: push 2
        R.push(0x1d); // 9208b2: push 0x1d
        R.push((R.eax >>> 0)); // 9208b4: push eax
        R.push((R.esi >>> 0)); // 9208b5: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9208b6: call 0x68a160
        R.push(0x0); // 9208bb: push 0
        R.push(0xffffffff); // 9208bd: push -1
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9208bf: movsx ax, bl
        R.push(0xffffffff); // 9208c3: push -1
        R.push(0xffffffff); // 9208c5: push -1
        R.push(0x0); // 9208c7: push 0
        R.push((R.eax >>> 0)); // 9208c9: push eax
        R.push((R.esi >>> 0)); // 9208ca: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9208cb: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9208d0: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9208d4: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 9208d7: inc bl
        R.push(0x0); // 9208d9: push 0
        R.push((R.ecx >>> 0)); // 9208db: push ecx
        R.push(0x2); // 9208dc: push 2
        R.push(0x2); // 9208de: push 2
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9208e0: movsx ax, bl
        R.push(0x1); // 9208e4: push 1
        R.push(0x3); // 9208e6: push 3
        R.push(0x1a); // 9208e8: push 0x1a
        R.push((R.eax >>> 0)); // 9208ea: push eax
        R.push((R.esi >>> 0)); // 9208eb: push esi
        R.m.w16(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9208ec: mov word ptr [esp + 0x34], ax
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9208f1: call 0x68a160
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 9208f6: mov edx, dword ptr [esp + 0x34]
        R.push(0x0); // 9208fa: push 0
        R.push(0xffffffff); // 9208fc: push -1
        R.push(0xffffffff); // 9208fe: push -1
        R.push(0xffffffff); // 920900: push -1
        R.push(0x0); // 920902: push 0
        R.push((R.edx >>> 0)); // 920904: push edx
        R.push((R.esi >>> 0)); // 920905: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 920906: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92090b: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 92090e: inc bl
        R.sub(((R.ebp >>> 0) & 0xffff), 0x12, 16); // 920910: cmp bp, 0x12
        if (!R.zf) { pc = 0x920948; continue; } // 920914: jne 0x920948
        pc = 0x920916; continue;
      case 0x920916:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 920916: mov ax, word ptr [edi + 0x40]
        R.push(0x0); // 92091a: push 0
        R.push((R.eax >>> 0)); // 92091c: push eax
        R.push(0x1); // 92091d: push 1
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 92091f: movsx bp, bl
        R.push(0x5); // 920923: push 5
        R.push(0x1); // 920925: push 1
        R.push(0x5); // 920927: push 5
        R.push(0x4); // 920929: push 4
        R.push((R.ebp >>> 0)); // 92092b: push ebp
        R.push((R.esi >>> 0)); // 92092c: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 92092d: call 0x68a160
        R.push(0x0); // 920932: push 0
        R.push(0xffffffff); // 920934: push -1
        R.push(0xffffffff); // 920936: push -1
        R.push(0xffffffff); // 920938: push -1
        R.push(0x0); // 92093a: push 0
        R.push((R.ebp >>> 0)); // 92093c: push ebp
        R.push((R.esi >>> 0)); // 92093d: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 92093e: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 920943: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 920946: inc bl
        pc = 0x920948; continue;
      case 0x920948:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 920948: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 92094c: push 0
        R.push((R.ecx >>> 0)); // 92094e: push ecx
        R.push(0x2); // 92094f: push 2
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 920951: movsx bp, bl
        R.push(0x2); // 920955: push 2
        R.push(0x1); // 920957: push 1
        R.push(0x7); // 920959: push 7
        R.push(0x10); // 92095b: push 0x10
        R.push((R.ebp >>> 0)); // 92095d: push ebp
        R.push((R.esi >>> 0)); // 92095e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 92095f: call 0x68a160
        R.push(0x0); // 920964: push 0
        R.push(0xffffffff); // 920966: push -1
        R.push(0xffffffff); // 920968: push -1
        R.push(0xffffffff); // 92096a: push -1
        R.push(0x0); // 92096c: push 0
        R.push((R.ebp >>> 0)); // 92096e: push ebp
        R.push((R.esi >>> 0)); // 92096f: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 920970: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 920975: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 920979: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 92097c: inc bl
        R.push(0x0); // 92097e: push 0
        R.push((R.edx >>> 0)); // 920980: push edx
        R.push(0x2); // 920981: push 2
        R.push(0x2); // 920983: push 2
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 920985: movsx bp, bl
        R.push(0x1); // 920989: push 1
        R.push(0x8); // 92098b: push 8
        R.push(0x6); // 92098d: push 6
        R.push((R.ebp >>> 0)); // 92098f: push ebp
        R.push((R.esi >>> 0)); // 920990: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 920991: call 0x68a160
        R.push(0x0); // 920996: push 0
        R.push(0xffffffff); // 920998: push -1
        R.push(0xffffffff); // 92099a: push -1
        R.push(0xffffffff); // 92099c: push -1
        R.push(0x0); // 92099e: push 0
        R.push((R.ebp >>> 0)); // 9209a0: push ebp
        R.push((R.esi >>> 0)); // 9209a1: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9209a2: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9209a7: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9209ab: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 9209ae: inc bl
        R.push(0x0); // 9209b0: push 0
        R.push((R.eax >>> 0)); // 9209b2: push eax
        R.push(0x1); // 9209b3: push 1
        R.push(0x5); // 9209b5: push 5
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9209b7: movsx bp, bl
        R.push(0x1); // 9209bb: push 1
        R.push(0x9); // 9209bd: push 9
        R.push(0x7); // 9209bf: push 7
        R.push((R.ebp >>> 0)); // 9209c1: push ebp
        R.push((R.esi >>> 0)); // 9209c2: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9209c3: call 0x68a160
        R.push(0x0); // 9209c8: push 0
        R.push(0xffffffff); // 9209ca: push -1
        R.push(0xffffffff); // 9209cc: push -1
        R.push(0xffffffff); // 9209ce: push -1
        R.push(0x0); // 9209d0: push 0
        R.push((R.ebp >>> 0)); // 9209d2: push ebp
        R.push((R.esi >>> 0)); // 9209d3: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9209d4: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9209d9: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9209dd: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 9209e0: inc bl
        R.push(0x0); // 9209e2: push 0
        R.push((R.ecx >>> 0)); // 9209e4: push ecx
        R.push(0x2); // 9209e5: push 2
        R.push(0x2); // 9209e7: push 2
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9209e9: movsx bp, bl
        R.push(0x1); // 9209ed: push 1
        R.push(0xa); // 9209ef: push 0xa
        R.push(0x8); // 9209f1: push 8
        R.push((R.ebp >>> 0)); // 9209f3: push ebp
        R.push((R.esi >>> 0)); // 9209f4: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9209f5: call 0x68a160
        R.push(0x0); // 9209fa: push 0
        R.push(0xffffffff); // 9209fc: push -1
        R.push(0xffffffff); // 9209fe: push -1
        R.push(0xffffffff); // 920a00: push -1
        R.push(0x0); // 920a02: push 0
        R.push((R.ebp >>> 0)); // 920a04: push ebp
        R.push((R.esi >>> 0)); // 920a05: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 920a06: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 920a0b: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 920a0f: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 920a12: inc bl
        R.push(0x0); // 920a14: push 0
        R.push((R.edx >>> 0)); // 920a16: push edx
        R.push(0x2); // 920a17: push 2
        R.push(0x2); // 920a19: push 2
        R.ebx = ((R.ebx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 920a1b: movsx bx, bl
        R.push(0x1); // 920a1f: push 1
        R.push(0xa); // 920a21: push 0xa
        R.push(0xf); // 920a23: push 0xf
        R.push((R.ebx >>> 0)); // 920a25: push ebx
        R.push((R.esi >>> 0)); // 920a26: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 920a27: call 0x68a160
        R.push(0x0); // 920a2c: push 0
        R.push(0xffffffff); // 920a2e: push -1
        R.push(0xffffffff); // 920a30: push -1
        R.push(0xffffffff); // 920a32: push -1
        R.push(0x0); // 920a34: push 0
        R.push((R.ebx >>> 0)); // 920a36: push ebx
        R.push((R.esi >>> 0)); // 920a37: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 920a38: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 920a3d: add esp, 0x40
        R.eax = ((R.esi >>> 0)) | 0; // 920a40: mov eax, esi
        R.ebx = (R.pop()) | 0; // 920a42: pop ebx
        R.edi = (R.pop()) | 0; // 920a43: pop edi
        R.esi = (R.pop()) | 0; // 920a44: pop esi
        R.ebp = (R.pop()) | 0; // 920a45: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 920a46: add esp, 0x204
        return R.ret(4); // 920a4c: ret 0x10
      default: throw new Error(`f_920590: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
