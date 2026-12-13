// 0x767330 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 546ab0=2, 5b7d20=1, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7862d0=2tc, 7863f0=2tc, 8d1da0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_767330(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x767330;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x767330:
        R.push(0xffffffff); // 767330: push -1
        R.push(0x95dbab); // 767332: push 0x95dbab
        R.eax = (0) | 0; // 767337: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 76733d: push eax
        /* fs */ // 76733e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x158, 32)) | 0; // 767345: sub esp, 0x158
        R.push((R.ebx >>> 0)); // 76734b: push ebx
        R.push((R.ebp >>> 0)); // 76734c: push ebp
        R.push((R.esi >>> 0)); // 76734d: push esi
        R.push((R.edi >>> 0)); // 76734e: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 76734f: mov ebp, ecx
        R.push(0x0); // 767351: push 0
        R.push(0x1b); // 767353: push 0x1b
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 767355: lea ecx, [esp + 0x18]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 767359: call 0x77bbe0
        R.edi = (((R.m.u8(((R.esp + 0x178) | 0) >>> 0)) << 24 >> 24)) | 0; // 76735e: movsx edi, byte ptr [esp + 0x178]
        R.m.w32(((R.esp + 0x170) | 0) >>> 0, 0x0); // 767366: mov dword ptr [esp + 0x170], 0
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 767371: lea eax, [edi + edi*4]
        R.ecx = (((R.edi + R.ebp) | 0)) | 0; // 767374: lea ecx, [edi + ebp]
        R.ebx = (((R.ecx + R.eax * 2) | 0)) | 0; // 767377: lea ebx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 76737a: mov ecx, dword ptr [0xae23bc]
        R.eax = (R.m.u32(((R.ebx + 0x1d) | 0) >>> 0)) | 0; // 767380: mov eax, dword ptr [ebx + 0x1d]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 767383: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 767386: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.ebp + 0xd) | 0) >>> 0)) | 0; // 767389: mov edx, dword ptr [ebp + 0xd]
        R.push((R.edx >>> 0)); // 76738c: push edx
        R.push(0x0); // 76738d: push 0
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76738f: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 767392: lea esi, [ecx + eax*2]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 767395: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 767399: call 0x785790
        R.eax = (R.m.u32(((R.ebp + 0x11) | 0) >>> 0)) | 0; // 76739e: mov eax, dword ptr [ebp + 0x11]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7673a1: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7673a5: push eax
        R.push(0x1); // 7673a6: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7673a8: call 0x785790
        R.ecx = (R.m.u32(((R.ebx + 0x1d) | 0) >>> 0)) | 0; // 7673ad: mov ecx, dword ptr [ebx + 0x1d]
        R.push((R.ecx >>> 0)); // 7673b0: push ecx
        R.push(0x2); // 7673b1: push 2
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7673b3: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7673b7: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7673bc: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7673bf: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 7673c3: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 7673c6: push eax
        R.push(0x3); // 7673c7: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7673c9: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7673ce: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 7673d1: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7673d4: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 7673d8: push edx
        R.push(0x4); // 7673d9: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7673db: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 7673e0: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 7673e3: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 7673e6: push ecx
        R.push(0x5); // 7673e7: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7673e9: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7673ed: call 0x785790
        R.edx = (((R.edi + R.edi * 4 + 0xf) | 0)) | 0; // 7673f2: lea edx, [edi + edi*4 + 0xf]
        R.eax = (((R.edi + R.ebp + 0x3) | 0)) | 0; // 7673f6: lea eax, [edi + ebp + 3]
        R.ecx = (R.m.u32(((R.eax + R.edx * 2) | 0) >>> 0)) | 0; // 7673fa: mov ecx, dword ptr [eax + edx*2]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 7673fd: lea edi, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 767400: push ecx
        R.push(0x6); // 767401: push 6
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 767403: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 767407: call 0x785790
        R.edx = (((R.m.u8(((R.ebx + 0x25) | 0) >>> 0)) << 24 >> 24)) | 0; // 76740c: movsx edx, byte ptr [ebx + 0x25]
        R.push((R.edx >>> 0)); // 767410: push edx
        R.push(0x7); // 767411: push 7
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 767413: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 767417: call 0x785790
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76741c: xor eax, eax
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 76741e: lea ecx, [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 767422: mov ax, word ptr [ebx + 0x26]
        R.push((R.eax >>> 0)); // 767426: push eax
        R.push(0x8); // 767427: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 767429: call 0x785790
        R.push(0x420e9); // 76742e: push 0x420e9
        R.push(0x9); // 767433: push 9
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 767435: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 767439: call 0x785790
        R.push(0x3); // 76743e: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 767440: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 767445: add esp, 4
        R.push((R.eax >>> 0)); // 767448: push eax
        R.push(0xa); // 767449: push 0xa
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 76744b: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76744f: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 767454: mov eax, dword ptr [esi + 0x61]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 767457: xor ecx, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 767459: test eax, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 76745b: sete cl
        R.push((R.ecx >>> 0)); // 76745e: push ecx
        R.push(0xb); // 76745f: push 0xb
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 767461: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 767465: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 76746a: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76746d: test eax, eax
        if (R.zf) { pc = 0x7674b4; continue; } // 76746f: je 0x7674b4
        pc = 0x767471; continue;
      case 0x767471:
        R.push((R.eax >>> 0)); // 767471: push eax
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 767472: call 0x5b7d20
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 767477: movsx edx, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76747a: add esp, 4
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 76747d: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 767481: push edx
        R.push(0xc); // 767482: push 0xc
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 767484: call 0x785790
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 767489: mov edi, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 76748b: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 767491: add ecx, edi
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 767493: lea eax, [edi + edi*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 767496: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 767499: add eax, edi
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 76749b: lea edx, [ecx + eax*4]
        R.push((R.edx >>> 0)); // 76749e: push edx
        R.push((R.esi >>> 0)); // 76749f: push esi
        R.call(0x546ab0, { n: 2, thisEcx: false, calleeClean: false }); // 7674a0: call 0x546ab0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7674a5: add esp, 8
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7674a8: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7674ac: push eax
        R.push(0xd); // 7674ad: push 0xd
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7674af: call 0x785790
        pc = 0x7674b4; continue;
      case 0x7674b4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7674b4: mov bl, byte ptr [esi + 0x3d]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7674b7: xor eax, eax
        R.sub(((R.ebx >>> 0) & 0xff), 0xc, 8); // 7674b9: cmp bl, 0xc
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7674bc: lea ecx, [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7674c0: sete al
        R.push((R.eax >>> 0)); // 7674c3: push eax
        R.push(0xe); // 7674c4: push 0xe
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7674c6: call 0x785790
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7674cb: mov ecx, dword ptr [0xde1f54]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7674d1: test ecx, ecx
        if (R.zf) { pc = 0x7674f2; continue; } // 7674d3: je 0x7674f2
        pc = 0x7674d5; continue;
      case 0x7674d5:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7674d5: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7674d8: test eax, eax
        if (R.zf) { pc = 0x7674f2; continue; } // 7674da: je 0x7674f2
        pc = 0x7674dc; continue;
      case 0x7674dc:
        R.edx = (((R.esp + 0xf0) | 0)) | 0; // 7674dc: lea edx, [esp + 0xf0]
        R.push(0x1e); // 7674e3: push 0x1e
        R.push((R.edx >>> 0)); // 7674e5: push edx
        R.push(0x48); // 7674e6: push 0x48
        R.push((R.esi >>> 0)); // 7674e8: push esi
        R.call(0x8d1da0, { n: 4, thisEcx: true, calleeClean: true }); // 7674e9: call 0x8d1da0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7674ee: mov bl, al
        pc = 0x7674f4; continue; // 7674f0: jmp 0x7674f4
      case 0x7674f2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7674f2: xor bl, bl
        pc = 0x7674f4; continue;
      case 0x7674f4:
        R.eax = (R.m.u32(((R.ebp + 0x9) | 0) >>> 0)) | 0; // 7674f4: mov eax, dword ptr [ebp + 9]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7674f7: test eax, eax
        if (R.zf) { pc = 0x76750e; continue; } // 7674f9: je 0x76750e
        pc = 0x7674fb; continue;
      case 0x7674fb:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7674fb: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 767501: push eax
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 767502: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 767506: push eax
        R.call(0x7862d0, { n: 2, thisEcx: true, calleeClean: true }); // 767507: call 0x7862d0
        pc = 0x767529; continue; // 76750c: jmp 0x767529
      case 0x76750e:
        R.eax = (R.m.u32(((R.ebp + 0x5) | 0) >>> 0)) | 0; // 76750e: mov eax, dword ptr [ebp + 5]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 767511: test eax, eax
        if (R.zf) { pc = 0x767529; continue; } // 767513: je 0x767529
        pc = 0x767515; continue;
      case 0x767515:
        R.ecx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 767515: mov ecx, dword ptr [eax + 0x57]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 767518: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 76751c: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 76751d: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 767523: push edx
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 767524: call 0x7863f0
        pc = 0x767529; continue;
      case 0x767529:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 767529: test bl, bl
        if (R.cLE) { pc = 0x76755a; continue; } // 76752b: jle 0x76755a
        pc = 0x76752d; continue;
      case 0x76752d:
        R.esi = (((R.esp + 0xf0) | 0)) | 0; // 76752d: lea esi, [esp + 0xf0]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 767534: movsx edi, bl
        pc = 0x767537; continue;
      case 0x767537:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 767537: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebp + 0x9) | 0) >>> 0)) | 0; // 767539: mov edx, dword ptr [ebp + 9]
        R.ecx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 76753c: mov ecx, dword ptr [eax + 0x57]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 76753f: cmp ecx, edx
        if (R.zf) { pc = 0x767554; continue; } // 767541: je 0x767554
        pc = 0x767543; continue;
      case 0x767543:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 767543: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 767549: lea edx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 76754d: push eax
        R.push((R.edx >>> 0)); // 76754e: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 76754f: call 0x7861e0
        pc = 0x767554; continue;
      case 0x767554:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 767554: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 767557: dec edi
        if (!R.zf) { pc = 0x767537; continue; } // 767558: jne 0x767537
        pc = 0x76755a; continue;
      case 0x76755a:
        R.ecx = (R.m.u32(((R.esp + 0x168) | 0) >>> 0)) | 0; // 76755a: mov ecx, dword ptr [esp + 0x168]
        R.edi = (R.pop()) | 0; // 767561: pop edi
        R.esi = (R.pop()) | 0; // 767562: pop esi
        R.ebp = (R.pop()) | 0; // 767563: pop ebp
        R.ebx = (R.pop()) | 0; // 767564: pop ebx
        /* fs */ // 767565: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x164, 32)) | 0; // 76756c: add esp, 0x164
        return R.ret(1); // 767572: ret 4
      default: throw new Error(`f_767330: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
