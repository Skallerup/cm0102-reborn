// 0x911f00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 5e8290=9, 68a160=0, 68a1c0=16, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_911f00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x911f00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x911f00:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 911f00: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 911f04: sub esp, 0x200
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 911f0a: cmp al, 9
        R.push((R.ebx >>> 0)); // 911f0c: push ebx
        R.push((R.esi >>> 0)); // 911f0d: push esi
        R.push((R.edi >>> 0)); // 911f0e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 911f0f: mov edi, ecx
        if (!R.cL) { pc = 0x91209c; continue; } // 911f11: jge 0x91209c
        pc = 0x911f17; continue;
      case 0x911f17:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 911f17: mov ecx, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 911f1e: xor ebx, ebx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 911f20: cmp ecx, ebx
        if (R.zf) { pc = 0x911f2a; continue; } // 911f22: je 0x911f2a
        pc = 0x911f24; continue;
      case 0x911f24:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x1); // 911f24: mov dword ptr [ecx], 1
        pc = 0x911f2a; continue;
      case 0x911f2a:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 911f2a: mov ecx, dword ptr [esp + 0x214]
        R.push(0x186); // 911f31: push 0x186
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 911f36: movsx dx, al
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 911f3a: mov eax, dword ptr [esp + 0x21c]
        R.edx = (R.add((R.edx >>> 0), 0x3fe, 32)) | 0; // 911f41: add edx, 0x3fe
        R.m.w16(((R.ecx) | 0) >>> 0, 0x6); // 911f47: mov word ptr [ecx], 6
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 911f4c: mov word ptr [eax], dx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 911f4f: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 911f54: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 911f56: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 911f59: cmp esi, ebx
        if (!R.zf) { pc = 0x911f90; continue; } // 911f5b: jne 0x911f90
        pc = 0x911f5d; continue;
      case 0x911f5d:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 911f5d: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 911f61: lea edx, [esp + 0x10c]
        R.push((R.ecx >>> 0)); // 911f68: push ecx
        R.push((R.edx >>> 0)); // 911f69: push edx
        R.push((R.ebx >>> 0)); // 911f6a: push ebx
        R.push((R.ebx >>> 0)); // 911f6b: push ebx
        R.push(0xad4680); // 911f6c: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 911f71: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 911f76: add esp, 0x14
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 911f79: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 911f7d: lea ecx, [esp + 0x10c]
        R.push(0xc0); // 911f84: push 0xc0
        R.push((R.eax >>> 0)); // 911f89: push eax
        R.push((R.ecx >>> 0)); // 911f8a: push ecx
        pc = 0x912442; continue; // 911f8b: jmp 0x912442
      case 0x911f90:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 911f90: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 911f94: push ebx
        R.push((R.edx >>> 0)); // 911f95: push edx
        R.push(0x2); // 911f96: push 2
        R.push((R.ebx >>> 0)); // 911f98: push ebx
        R.push(0x1); // 911f99: push 1
        R.push(0x3); // 911f9b: push 3
        R.push(0x1e); // 911f9d: push 0x1e
        R.push((R.ebx >>> 0)); // 911f9f: push ebx
        R.push((R.esi >>> 0)); // 911fa0: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 911fa1: call 0x68a160
        R.push((R.ebx >>> 0)); // 911fa6: push ebx
        R.push(0xffffffff); // 911fa7: push -1
        R.push(0xffffffff); // 911fa9: push -1
        R.push(0xffffffff); // 911fab: push -1
        R.push((R.ebx >>> 0)); // 911fad: push ebx
        R.push((R.ebx >>> 0)); // 911fae: push ebx
        R.push((R.esi >>> 0)); // 911faf: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 911fb0: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 911fb5: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 911fb9: add esp, 0x40
        R.push((R.ebx >>> 0)); // 911fbc: push ebx
        R.push((R.eax >>> 0)); // 911fbd: push eax
        R.push(0x2); // 911fbe: push 2
        R.push(0x4); // 911fc0: push 4
        R.push(0x1); // 911fc2: push 1
        R.push(0x4); // 911fc4: push 4
        R.push(0x4); // 911fc6: push 4
        R.push(0x1); // 911fc8: push 1
        R.push((R.esi >>> 0)); // 911fca: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 911fcb: call 0x68a160
        R.push((R.ebx >>> 0)); // 911fd0: push ebx
        R.push(0xffffffff); // 911fd1: push -1
        R.push(0xffffffff); // 911fd3: push -1
        R.push(0xffffffff); // 911fd5: push -1
        R.push((R.ebx >>> 0)); // 911fd7: push ebx
        R.push(0x1); // 911fd8: push 1
        R.push((R.esi >>> 0)); // 911fda: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 911fdb: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 911fe0: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 911fe4: add esp, 0x40
        R.push((R.ebx >>> 0)); // 911fe7: push ebx
        R.push((R.ecx >>> 0)); // 911fe8: push ecx
        R.push(0x2); // 911fe9: push 2
        R.push((R.ebx >>> 0)); // 911feb: push ebx
        R.push(0x1); // 911fec: push 1
        R.push(0x4); // 911fee: push 4
        R.push(0x7); // 911ff0: push 7
        R.push(0x2); // 911ff2: push 2
        R.push((R.esi >>> 0)); // 911ff4: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 911ff5: call 0x68a160
        R.push((R.ebx >>> 0)); // 911ffa: push ebx
        R.push(0xffffffff); // 911ffb: push -1
        R.push(0xffffffff); // 911ffd: push -1
        R.push(0xffffffff); // 911fff: push -1
        R.push((R.ebx >>> 0)); // 912001: push ebx
        R.push(0x2); // 912002: push 2
        R.push((R.esi >>> 0)); // 912004: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 912005: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91200a: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91200e: add esp, 0x40
        R.push((R.ebx >>> 0)); // 912011: push ebx
        R.push((R.edx >>> 0)); // 912012: push edx
        R.push(0x2); // 912013: push 2
        R.push(0x4); // 912015: push 4
        R.push(0x1); // 912017: push 1
        R.push(0x4); // 912019: push 4
        R.push(0xb); // 91201b: push 0xb
        R.push(0x3); // 91201d: push 3
        R.push((R.esi >>> 0)); // 91201f: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 912020: call 0x68a160
        R.push((R.ebx >>> 0)); // 912025: push ebx
        R.push(0xffffffff); // 912026: push -1
        R.push(0xffffffff); // 912028: push -1
        R.push(0xffffffff); // 91202a: push -1
        R.push((R.ebx >>> 0)); // 91202c: push ebx
        R.push(0x3); // 91202d: push 3
        R.push((R.esi >>> 0)); // 91202f: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 912030: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 912035: add esp, 0x40
        R.push((R.ebx >>> 0)); // 912038: push ebx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 912039: mov ax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 91203d: push eax
        R.push(0x2); // 91203e: push 2
        R.push(0x4); // 912040: push 4
        R.push(0x1); // 912042: push 1
        R.push(0x4); // 912044: push 4
        R.push(0x12); // 912046: push 0x12
        R.push(0x4); // 912048: push 4
        R.push((R.esi >>> 0)); // 91204a: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 91204b: call 0x68a160
        R.push((R.ebx >>> 0)); // 912050: push ebx
        R.push(0xffffffff); // 912051: push -1
        R.push(0xffffffff); // 912053: push -1
        R.push(0xffffffff); // 912055: push -1
        R.push((R.ebx >>> 0)); // 912057: push ebx
        R.push(0x4); // 912058: push 4
        R.push((R.esi >>> 0)); // 91205a: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 91205b: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 912060: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 912064: add esp, 0x40
        R.push((R.ebx >>> 0)); // 912067: push ebx
        R.push((R.ecx >>> 0)); // 912068: push ecx
        R.push(0x2); // 912069: push 2
        R.push(0x4); // 91206b: push 4
        R.push(0x1); // 91206d: push 1
        R.push(0x4); // 91206f: push 4
        R.push(0x19); // 912071: push 0x19
        R.push(0x5); // 912073: push 5
        R.push((R.esi >>> 0)); // 912075: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 912076: call 0x68a160
        R.push((R.ebx >>> 0)); // 91207b: push ebx
        R.push(0xffffffff); // 91207c: push -1
        R.push(0xffffffff); // 91207e: push -1
        R.push(0xffffffff); // 912080: push -1
        R.push((R.ebx >>> 0)); // 912082: push ebx
        R.push(0x5); // 912083: push 5
        R.push((R.esi >>> 0)); // 912085: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 912086: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91208b: add esp, 0x40
        R.eax = ((R.esi >>> 0)) | 0; // 91208e: mov eax, esi
        R.edi = (R.pop()) | 0; // 912090: pop edi
        R.esi = (R.pop()) | 0; // 912091: pop esi
        R.ebx = (R.pop()) | 0; // 912092: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 912093: add esp, 0x200
        return R.ret(4); // 912099: ret 0x10
      case 0x91209c:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 91209c: cmp al, 0xb
        if (!R.cL) { pc = 0x9122e4; continue; } // 91209e: jge 0x9122e4
        pc = 0x9120a4; continue;
      case 0x9120a4:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 9120a4: mov ecx, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9120ab: xor ebx, ebx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 9120ad: cmp ecx, ebx
        if (R.zf) { pc = 0x9120b7; continue; } // 9120af: je 0x9120b7
        pc = 0x9120b1; continue;
      case 0x9120b1:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x1); // 9120b1: mov dword ptr [ecx], 1
        pc = 0x9120b7; continue;
      case 0x9120b7:
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 9120b7: mov edx, dword ptr [esp + 0x214]
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 9120be: cmp al, 9
        R.m.w16(((R.edx) | 0) >>> 0, 0xa); // 9120c0: mov word ptr [edx], 0xa
        if (!R.zf) { pc = 0x9120d5; continue; } // 9120c5: jne 0x9120d5
        pc = 0x9120c7; continue;
      case 0x9120c7:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 9120c7: mov eax, dword ptr [esp + 0x218]
        R.m.w16(((R.eax) | 0) >>> 0, 0x407); // 9120ce: mov word ptr [eax], 0x407
        pc = 0x9120e5; continue; // 9120d3: jmp 0x9120e5
      case 0x9120d5:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 9120d5: cmp al, 0xa
        if (!R.zf) { pc = 0x9120e5; continue; } // 9120d7: jne 0x9120e5
        pc = 0x9120d9; continue;
      case 0x9120d9:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 9120d9: mov ecx, dword ptr [esp + 0x218]
        R.m.w16(((R.ecx) | 0) >>> 0, 0x408); // 9120e0: mov word ptr [ecx], 0x408
        pc = 0x9120e5; continue;
      case 0x9120e5:
        R.push(0x28a); // 9120e5: push 0x28a
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 9120ea: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 9120ef: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9120f1: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 9120f4: cmp esi, ebx
        if (!R.zf) { pc = 0x91212a; continue; } // 9120f6: jne 0x91212a
        pc = 0x9120f8; continue;
      case 0x9120f8:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 9120f8: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 9120ff: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 912103: push edx
        R.push((R.eax >>> 0)); // 912104: push eax
        R.push((R.ebx >>> 0)); // 912105: push ebx
        R.push((R.ebx >>> 0)); // 912106: push ebx
        R.push(0xad4680); // 912107: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91210c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 912111: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 912114: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 91211b: lea edx, [esp + 0xc]
        R.push(0xea); // 91211f: push 0xea
        R.push((R.ecx >>> 0)); // 912124: push ecx
        pc = 0x912441; continue; // 912125: jmp 0x912441
      case 0x91212a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91212a: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 91212e: push ebx
        R.push((R.eax >>> 0)); // 91212f: push eax
        R.push(0x2); // 912130: push 2
        R.push(0x4); // 912132: push 4
        R.push(0x1); // 912134: push 1
        R.push(0x7); // 912136: push 7
        R.push(0x11); // 912138: push 0x11
        R.push((R.ebx >>> 0)); // 91213a: push ebx
        R.push((R.esi >>> 0)); // 91213b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 91213c: call 0x68a160
        R.push((R.ebx >>> 0)); // 912141: push ebx
        R.push(0xffffffff); // 912142: push -1
        R.push(0xffffffff); // 912144: push -1
        R.push(0xffffffff); // 912146: push -1
        R.push((R.ebx >>> 0)); // 912148: push ebx
        R.push((R.ebx >>> 0)); // 912149: push ebx
        R.push((R.esi >>> 0)); // 91214a: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 91214b: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 912150: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 912154: add esp, 0x40
        R.push((R.ebx >>> 0)); // 912157: push ebx
        R.push((R.ecx >>> 0)); // 912158: push ecx
        R.push(0x2); // 912159: push 2
        R.push(0x4); // 91215b: push 4
        R.push(0x1); // 91215d: push 1
        R.push(0x7); // 91215f: push 7
        R.push(0x18); // 912161: push 0x18
        R.push(0x1); // 912163: push 1
        R.push((R.esi >>> 0)); // 912165: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 912166: call 0x68a160
        R.push((R.ebx >>> 0)); // 91216b: push ebx
        R.push(0xffffffff); // 91216c: push -1
        R.push(0xffffffff); // 91216e: push -1
        R.push(0xffffffff); // 912170: push -1
        R.push((R.ebx >>> 0)); // 912172: push ebx
        R.push(0x1); // 912173: push 1
        R.push((R.esi >>> 0)); // 912175: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 912176: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91217b: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91217f: add esp, 0x40
        R.push((R.ebx >>> 0)); // 912182: push ebx
        R.push((R.edx >>> 0)); // 912183: push edx
        R.push(0x2); // 912184: push 2
        R.push(0x4); // 912186: push 4
        R.push(0x1); // 912188: push 1
        R.push(0x7); // 91218a: push 7
        R.push(0x1f); // 91218c: push 0x1f
        R.push(0x2); // 91218e: push 2
        R.push((R.esi >>> 0)); // 912190: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 912191: call 0x68a160
        R.push((R.ebx >>> 0)); // 912196: push ebx
        R.push(0xffffffff); // 912197: push -1
        R.push(0xffffffff); // 912199: push -1
        R.push(0xffffffff); // 91219b: push -1
        R.push((R.ebx >>> 0)); // 91219d: push ebx
        R.push(0x2); // 91219e: push 2
        R.push((R.esi >>> 0)); // 9121a0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9121a1: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9121a6: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9121aa: add esp, 0x40
        R.push((R.ebx >>> 0)); // 9121ad: push ebx
        R.push((R.eax >>> 0)); // 9121ae: push eax
        R.push(0x2); // 9121af: push 2
        R.push(0x4); // 9121b1: push 4
        R.push(0x1); // 9121b3: push 1
        R.push(0x8); // 9121b5: push 8
        R.push(0x7); // 9121b7: push 7
        R.push(0x3); // 9121b9: push 3
        R.push((R.esi >>> 0)); // 9121bb: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9121bc: call 0x68a160
        R.push((R.ebx >>> 0)); // 9121c1: push ebx
        R.push(0xffffffff); // 9121c2: push -1
        R.push(0xffffffff); // 9121c4: push -1
        R.push(0xffffffff); // 9121c6: push -1
        R.push((R.ebx >>> 0)); // 9121c8: push ebx
        R.push(0x3); // 9121c9: push 3
        R.push((R.esi >>> 0)); // 9121cb: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9121cc: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9121d1: add esp, 0x40
        R.push((R.ebx >>> 0)); // 9121d4: push ebx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9121d5: mov cx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 9121d9: push ecx
        R.push(0x2); // 9121da: push 2
        R.push(0x4); // 9121dc: push 4
        R.push(0x1); // 9121de: push 1
        R.push(0x8); // 9121e0: push 8
        R.push(0xe); // 9121e2: push 0xe
        R.push(0x4); // 9121e4: push 4
        R.push((R.esi >>> 0)); // 9121e6: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9121e7: call 0x68a160
        R.push((R.ebx >>> 0)); // 9121ec: push ebx
        R.push(0xffffffff); // 9121ed: push -1
        R.push(0xffffffff); // 9121ef: push -1
        R.push(0xffffffff); // 9121f1: push -1
        R.push((R.ebx >>> 0)); // 9121f3: push ebx
        R.push(0x4); // 9121f4: push 4
        R.push((R.esi >>> 0)); // 9121f6: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9121f7: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9121fc: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 912200: add esp, 0x40
        R.push((R.ebx >>> 0)); // 912203: push ebx
        R.push((R.edx >>> 0)); // 912204: push edx
        R.push(0x2); // 912205: push 2
        R.push(0x4); // 912207: push 4
        R.push(0x1); // 912209: push 1
        R.push(0x8); // 91220b: push 8
        R.push(0x15); // 91220d: push 0x15
        R.push(0x5); // 91220f: push 5
        R.push((R.esi >>> 0)); // 912211: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 912212: call 0x68a160
        R.push((R.ebx >>> 0)); // 912217: push ebx
        R.push(0xffffffff); // 912218: push -1
        R.push(0xffffffff); // 91221a: push -1
        R.push(0xffffffff); // 91221c: push -1
        R.push((R.ebx >>> 0)); // 91221e: push ebx
        R.push(0x5); // 91221f: push 5
        R.push((R.esi >>> 0)); // 912221: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 912222: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 912227: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91222b: add esp, 0x40
        R.push((R.ebx >>> 0)); // 91222e: push ebx
        R.push((R.eax >>> 0)); // 91222f: push eax
        R.push(0x2); // 912230: push 2
        R.push(0x4); // 912232: push 4
        R.push(0x1); // 912234: push 1
        R.push(0x8); // 912236: push 8
        R.push(0x1c); // 912238: push 0x1c
        R.push(0x6); // 91223a: push 6
        R.push((R.esi >>> 0)); // 91223c: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 91223d: call 0x68a160
        R.push((R.ebx >>> 0)); // 912242: push ebx
        R.push(0xffffffff); // 912243: push -1
        R.push(0xffffffff); // 912245: push -1
        R.push(0xffffffff); // 912247: push -1
        R.push((R.ebx >>> 0)); // 912249: push ebx
        R.push(0x6); // 91224a: push 6
        R.push((R.esi >>> 0)); // 91224c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 91224d: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 912252: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 912256: add esp, 0x40
        R.push((R.ebx >>> 0)); // 912259: push ebx
        R.push((R.ecx >>> 0)); // 91225a: push ecx
        R.push(0x2); // 91225b: push 2
        R.push(0x4); // 91225d: push 4
        R.push(0x1); // 91225f: push 1
        R.push(0x9); // 912261: push 9
        R.push(0x5); // 912263: push 5
        R.push(0x7); // 912265: push 7
        R.push((R.esi >>> 0)); // 912267: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 912268: call 0x68a160
        R.push((R.ebx >>> 0)); // 91226d: push ebx
        R.push(0xffffffff); // 91226e: push -1
        R.push(0xffffffff); // 912270: push -1
        R.push(0xffffffff); // 912272: push -1
        R.push((R.ebx >>> 0)); // 912274: push ebx
        R.push(0x7); // 912275: push 7
        R.push((R.esi >>> 0)); // 912277: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 912278: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91227d: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 912281: add esp, 0x40
        R.push((R.ebx >>> 0)); // 912284: push ebx
        R.push((R.edx >>> 0)); // 912285: push edx
        R.push(0x2); // 912286: push 2
        R.push(0x4); // 912288: push 4
        R.push(0x1); // 91228a: push 1
        R.push(0x9); // 91228c: push 9
        R.push(0xc); // 91228e: push 0xc
        R.push(0x8); // 912290: push 8
        R.push((R.esi >>> 0)); // 912292: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 912293: call 0x68a160
        R.push((R.ebx >>> 0)); // 912298: push ebx
        R.push(0xffffffff); // 912299: push -1
        R.push(0xffffffff); // 91229b: push -1
        R.push(0xffffffff); // 91229d: push -1
        R.push((R.ebx >>> 0)); // 91229f: push ebx
        R.push(0x8); // 9122a0: push 8
        R.push((R.esi >>> 0)); // 9122a2: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9122a3: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9122a8: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9122ac: add esp, 0x40
        R.push((R.ebx >>> 0)); // 9122af: push ebx
        R.push((R.eax >>> 0)); // 9122b0: push eax
        R.push(0x2); // 9122b1: push 2
        R.push(0x4); // 9122b3: push 4
        R.push(0x1); // 9122b5: push 1
        R.push(0x9); // 9122b7: push 9
        R.push(0x13); // 9122b9: push 0x13
        R.push(0x9); // 9122bb: push 9
        R.push((R.esi >>> 0)); // 9122bd: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9122be: call 0x68a160
        R.push((R.ebx >>> 0)); // 9122c3: push ebx
        R.push(0xffffffff); // 9122c4: push -1
        R.push(0xffffffff); // 9122c6: push -1
        R.push(0xffffffff); // 9122c8: push -1
        R.push((R.ebx >>> 0)); // 9122ca: push ebx
        R.push(0x9); // 9122cb: push 9
        R.push((R.esi >>> 0)); // 9122cd: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9122ce: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9122d3: add esp, 0x40
        R.eax = ((R.esi >>> 0)) | 0; // 9122d6: mov eax, esi
        R.edi = (R.pop()) | 0; // 9122d8: pop edi
        R.esi = (R.pop()) | 0; // 9122d9: pop esi
        R.ebx = (R.pop()) | 0; // 9122da: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 9122db: add esp, 0x200
        return R.ret(4); // 9122e1: ret 0x10
      case 0x9122e4:
        if (!R.zf) { pc = 0x9123d5; continue; } // 9122e4: jne 0x9123d5
        pc = 0x9122ea; continue;
      case 0x9122ea:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 9122ea: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9122f1: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 9122f3: cmp eax, ebx
        if (R.zf) { pc = 0x9122f9; continue; } // 9122f5: je 0x9122f9
        pc = 0x9122f7; continue;
      case 0x9122f7:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 9122f7: mov dword ptr [eax], ebx
        pc = 0x9122f9; continue;
      case 0x9122f9:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 9122f9: mov ecx, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 912300: mov edx, dword ptr [esp + 0x218]
        R.push(0x68); // 912307: push 0x68
        R.m.w16(((R.ecx) | 0) >>> 0, 0x1); // 912309: mov word ptr [ecx], 1
        R.m.w16(((R.edx) | 0) >>> 0, 0x1e); // 91230e: mov word ptr [edx], 0x1e
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 912313: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 912318: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91231a: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 91231d: cmp esi, ebx
        if (!R.zf) { pc = 0x912354; continue; } // 91231f: jne 0x912354
        pc = 0x912321; continue;
      case 0x912321:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 912321: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 912328: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 91232c: push eax
        R.push((R.ecx >>> 0)); // 91232d: push ecx
        R.push((R.ebx >>> 0)); // 91232e: push ebx
        R.push((R.ebx >>> 0)); // 91232f: push ebx
        R.push(0xad4680); // 912330: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 912335: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91233a: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 91233d: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 912344: lea eax, [esp + 0xc]
        R.push(0x120); // 912348: push 0x120
        R.push((R.edx >>> 0)); // 91234d: push edx
        R.push((R.eax >>> 0)); // 91234e: push eax
        pc = 0x912442; continue; // 91234f: jmp 0x912442
      case 0x912354:
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 912354: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 912358: push ecx
        R.push(0x5); // 912359: push 5
        R.push(0x1); // 91235b: push 1
        R.push(0x9); // 91235d: push 9
        R.push(0x14); // 91235f: push 0x14
        R.push((R.ebx >>> 0)); // 912361: push ebx
        R.push((R.esi >>> 0)); // 912362: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 912363: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 912368: movsx edx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 91236c: push ebx
        R.edi = (0x2) | 0; // 91236d: mov edi, 2
        R.push((R.edx >>> 0)); // 912372: push edx
        R.push((R.edi >>> 0)); // 912373: push edi
        R.push(0x4); // 912374: push 4
        R.push(0x1); // 912376: push 1
        R.push(0x9); // 912378: push 9
        R.push(0x1a); // 91237a: push 0x1a
        R.push((R.ebx >>> 0)); // 91237c: push ebx
        R.push((R.esi >>> 0)); // 91237d: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 91237e: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 912383: add esp, 0x40
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 912386: mov word ptr [esi + 0x18], di
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 91238a: mov word ptr [esi + 0x1c], di
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x96); // 91238e: mov word ptr [esi + 7], 0x96
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 912394: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 912398: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x3); // 91239c: mov word ptr [esi + 0xd], 3
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 9123a2: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x1); // 9123a6: mov word ptr [esi + 0x1a], 1
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9123ac: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9123b0: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9123b4: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 9123b7: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9123bb: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 9123be: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 9123c1: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 9123c4: mov dword ptr [esi + 0x64], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 9123c7: mov eax, esi
        R.edi = (R.pop()) | 0; // 9123c9: pop edi
        R.esi = (R.pop()) | 0; // 9123ca: pop esi
        R.ebx = (R.pop()) | 0; // 9123cb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 9123cc: add esp, 0x200
        return R.ret(4); // 9123d2: ret 0x10
      case 0x9123d5:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 9123d5: cmp al, 0xc
        if (!R.zf) { pc = 0x912470; continue; } // 9123d7: jne 0x912470
        pc = 0x9123dd; continue;
      case 0x9123dd:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 9123dd: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9123e4: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 9123e6: cmp eax, ebx
        if (R.zf) { pc = 0x9123ec; continue; } // 9123e8: je 0x9123ec
        pc = 0x9123ea; continue;
      case 0x9123ea:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 9123ea: mov dword ptr [eax], ebx
        pc = 0x9123ec; continue;
      case 0x9123ec:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 9123ec: mov eax, dword ptr [esp + 0x214]
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 9123f3: mov ecx, dword ptr [esp + 0x218]
        R.push(0x68); // 9123fa: push 0x68
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 9123fc: mov word ptr [eax], 1
        R.m.w16(((R.ecx) | 0) >>> 0, 0xa0); // 912401: mov word ptr [ecx], 0xa0
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 912406: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 91240b: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91240d: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 912410: cmp esi, ebx
        if (!R.zf) { pc = 0x91247e; continue; } // 912412: jne 0x91247e
        pc = 0x912414; continue;
      case 0x912414:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 912414: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 91241b: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 91241f: push edx
        R.push((R.eax >>> 0)); // 912420: push eax
        R.push((R.ebx >>> 0)); // 912421: push ebx
        R.push((R.ebx >>> 0)); // 912422: push ebx
        R.push(0xad4680); // 912423: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 912428: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91242d: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 912430: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 912437: lea edx, [esp + 0xc]
        R.push(0x14b); // 91243b: push 0x14b
        R.push((R.ecx >>> 0)); // 912440: push ecx
        pc = 0x912441; continue;
      case 0x912441:
        R.push((R.edx >>> 0)); // 912441: push edx
        pc = 0x912442; continue;
      case 0x912442:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 912442: call 0x90d130
        R.push((R.eax >>> 0)); // 912447: push eax
        R.push(0x9870e8); // 912448: push 0x9870e8
        R.push(0xae24d0); // 91244d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 912452: call 0x944c9f
        R.push((R.ebx >>> 0)); // 912457: push ebx
        R.push(0xae24d0); // 912458: push 0xae24d0
        R.push(0x9870e0); // 91245d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 912462: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 912467: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 91246a: mov dword ptr [0xb67a34], ebx
        pc = 0x912470; continue;
      case 0x912470:
        R.edi = (R.pop()) | 0; // 912470: pop edi
        R.esi = (R.pop()) | 0; // 912471: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 912472: xor eax, eax
        R.ebx = (R.pop()) | 0; // 912474: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 912475: add esp, 0x200
        return R.ret(4); // 91247b: ret 0x10
      case 0x91247e:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 91247e: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 912482: push eax
        R.push(0x5); // 912483: push 5
        R.push(0x1); // 912485: push 1
        R.push(0x9); // 912487: push 9
        R.push(0x1b); // 912489: push 0x1b
        R.push((R.ebx >>> 0)); // 91248b: push ebx
        R.push((R.esi >>> 0)); // 91248c: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 91248d: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 912492: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 912496: push ebx
        R.push((R.ecx >>> 0)); // 912497: push ecx
        R.push(0x1); // 912498: push 1
        R.push(0x5); // 91249a: push 5
        R.push(0x1); // 91249c: push 1
        R.push(0xa); // 91249e: push 0xa
        R.push(0xb); // 9124a0: push 0xb
        R.push((R.ebx >>> 0)); // 9124a2: push ebx
        R.push((R.esi >>> 0)); // 9124a3: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 9124a4: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9124a9: add esp, 0x40
        R.eax = (0x2) | 0; // 9124ac: mov eax, 2
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9124b1: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9124b5: mov word ptr [esi + 0x1c], ax
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 9124b9: mov byte ptr [esi + 0x21], al
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9124bc: mov word ptr [esi + 7], bx
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9124c0: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9124c4: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9124c8: mov word ptr [esi + 0xd], bx
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 9124cc: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x1); // 9124d0: mov word ptr [esi + 0x1a], 1
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, 0x3); // 9124d6: mov word ptr [esi + 0xf], 3
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9124dc: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9124e0: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x4); // 9124e3: mov byte ptr [esi + 0x22], 4
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 9124e7: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 9124ea: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 9124ed: mov dword ptr [esi + 0x64], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 9124f0: mov eax, esi
        R.edi = (R.pop()) | 0; // 9124f2: pop edi
        R.esi = (R.pop()) | 0; // 9124f3: pop esi
        R.ebx = (R.pop()) | 0; // 9124f4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 9124f5: add esp, 0x200
        return R.ret(4); // 9124fb: ret 0x10
      default: throw new Error(`f_911f00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
