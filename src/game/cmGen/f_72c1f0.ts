// 0x72c1f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2e10=2tcf, 4ca470=2c, 4cf5f0=2tc, 5431e0=3, 546ab0=2, 5470d0=2, 547af0=3, 5481a0=1t, 54a110=0t, 54cdb0=2tc, 5b2ae0=2tc, 5b7d20=1, 600a50=5, 62c400=1tc, 72b940=1c, 733a60=2tc, 735870=3tc, 741020=4tc, 74b060=6tc, 755340=5c, 757a50=5tc, 757da0=5tc, 757fa0=1, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7c1e30=4tcf, 7dab90=3c, 7e4750=3, 7e4de0=3, 867700=2tc, 896660=2tc, 8972c0=3tc, 8d1da0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';
import { ROT } from './x86';

const RO_72d244_1u = [0x0, 0x1, 0x2, 0x3, 0x4, 0x5, 0x6, 0x5, 0x5, 0x7, 0x6, 0xc, 0x6, 0x8, 0x9, 0xc, 0xc, 0xa, 0xc, 0x6, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0x4, 0x8, 0x5, 0xb, 0xc, 0x6, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x6a, 0xff, 0x64, 0xa1, 0x0, 0x0, 0x0, 0x0, 0x68, 0x9b, 0xd6, 0x95, 0x0, 0x50, 0xb8, 0x88, 0x32, 0x0, 0x0, 0x64, 0x89, 0x25, 0x0, 0x0, 0x0, 0x0, 0xe8, 0x81, 0x83, 0x21, 0x0, 0x53, 0x55, 0x56, 0x57, 0x8d, 0x8c, 0x24, 0xe4, 0x0, 0x0, 0x0, 0xe8, 0x71, 0xce, 0xe1, 0xff, 0x8b, 0x84, 0x24, 0xac, 0x32, 0x0, 0x0, 0x8b, 0xb4, 0x24, 0xa8, 0x32, 0x0, 0x0, 0x85, 0xc0, 0xc7, 0x84, 0x24, 0xa0, 0x32, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x6a, 0x0, 0x8b, 0xce, 0xf, 0x84, 0xf7, 0x52, 0x0, 0x0, 0xe8, 0x67, 0x85, 0x5, 0x0, 0x6a, 0x1, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x44, 0xe8, 0x5a, 0x85, 0x5, 0x0, 0x6a, 0x2, 0x8b, 0xce, 0x89, 0x84, 0x24, 0x10, 0x1, 0x0, 0x0, 0xe8, 0x4a, 0x85, 0x5, 0x0, 0x6a, 0x3, 0x8b, 0xce, 0x89, 0x84, 0x24, 0x18, 0x1, 0x0, 0x0, 0xe8, 0x3a, 0x85, 0x5, 0x0, 0x6a, 0x4, 0x8b, 0xce, 0x89, 0x84, 0x24, 0xb0, 0x1, 0x0, 0x0, 0xe8, 0x2a, 0x85, 0x5, 0x0, 0x6a, 0x5, 0x8b, 0xce, 0x8b, 0xe8, 0xe8, 0x1f, 0x85, 0x5, 0x0, 0x6a, 0x6, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x24, 0xe8, 0x12, 0x85, 0x5, 0x0, 0x6a, 0x7, 0x8b, 0xce, 0x89, 0x84, 0x24, 0xb8, 0x1, 0x0, 0x0, 0xe8, 0x2, 0x85, 0x5, 0x0, 0x6a, 0x8, 0x8b, 0xce, 0x8b, 0xf8, 0xe8, 0xf7, 0x84, 0x5, 0x0, 0x6a, 0x9, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x68, 0xe8, 0xea, 0x84];

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x72c1f0, 0x72c23b, 0x72c246, 0x72c252, 0x72c25d, 0x72c26c, 0x72c277, 0x72c282, 0x72c28d, 0x72c29b, 0x72c2ec, 0x72c2f2, 0x72c2f4, 0x72c314, 0x72c329, 0x72c32d, 0x72c331, 0x72c34c, 0x72c366, 0x72c36f, 0x72c37b, 0x72c382, 0x72c386, 0x72c38d, 0x72c391, 0x72c396, 0x72c39c, 0x72c3a0, 0x72c3a8, 0x72c3ad, 0x72c3b2, 0x72c3b6, 0x72c3bc, 0x72c3c2, 0x72c3cc, 0x72c3d8, 0x72c3de, 0x72c3e4, 0x72c3ee, 0x72c401, 0x72c40b, 0x72c415, 0x72c433, 0x72c453, 0x72c461, 0x72c46c, 0x72c47a, 0x72c488, 0x72c496, 0x72c4d7, 0x72c4de, 0x72c4eb, 0x72c4f6, 0x72c4fb, 0x72c500, 0x72c508, 0x72c50a, 0x72c50f, 0x72c515, 0x72c51b, 0x72c52b, 0x72c547, 0x72c550, 0x72c55a, 0x72c564, 0x72c571, 0x72c57c, 0x72c581, 0x72c58a, 0x72c592, 0x72c597, 0x72c5a1, 0x72c5ba, 0x72c5d2, 0x72c5e3, 0x72c5f4, 0x72c605, 0x72c60f, 0x72c624, 0x72c63f, 0x72c646, 0x72c64d, 0x72c652, 0x72c658, 0x72c662, 0x72c668, 0x72c66c, 0x72c672, 0x72c678, 0x72c67c, 0x72c682, 0x72c688, 0x72c696, 0x72c69b, 0x72c6a2, 0x72c6aa, 0x72c6ae, 0x72c6cb, 0x72c6d2, 0x72c6d8, 0x72c6e1, 0x72c6ea, 0x72c6ee, 0x72c6f2, 0x72c70f, 0x72c714, 0x72c71b, 0x72c724, 0x72c729, 0x72c72f, 0x72c735, 0x72c741, 0x72c763, 0x72c76f, 0x72c77e, 0x72c787, 0x72c7a0, 0x72c7b2, 0x72c7c4, 0x72c7dd, 0x72c7f1, 0x72c805, 0x72c817, 0x72c820, 0x72c82e, 0x72c857, 0x72c863, 0x72c86d, 0x72c870, 0x72c879, 0x72c883, 0x72c892, 0x72c8a9, 0x72c8b8, 0x72c8c7, 0x72c8ce, 0x72c8d4, 0x72c8df, 0x72c8ee, 0x72c8fe, 0x72c917, 0x72c923, 0x72c929, 0x72c93a, 0x72c94b, 0x72c957, 0x72c963, 0x72c969, 0x72c974, 0x72c97b, 0x72c987, 0x72c989, 0x72ca00, 0x72ca12, 0x72ca14, 0x72ca2b, 0x72ca56, 0x72cab1, 0x72cb2a, 0x72cb37, 0x72cb3c, 0x72cb3e, 0x72cb5c, 0x72cb68, 0x72cbaa, 0x72cbbc, 0x72cbce, 0x72cbda, 0x72cbea, 0x72cc22, 0x72cc63, 0x72cc82, 0x72cc9d, 0x72ccc6, 0x72ccd4, 0x72ccea, 0x72ccee, 0x72cd0e, 0x72cd26, 0x72cd77, 0x72cd8d, 0x72cd92, 0x72cd94, 0x72cdad, 0x72cdc3, 0x72cde2, 0x72cdf1, 0x72ce00, 0x72ce42, 0x72ce52, 0x72ce59, 0x72ce66, 0x72ce70, 0x72ce72, 0x72ce7f, 0x72ce89, 0x72ce91, 0x72ce9b, 0x72cefc, 0x72cf6a, 0x72cf78, 0x72cf88, 0x72cf8a, 0x72cf98, 0x72cfbe, 0x72cfc8, 0x72cfcf, 0x72cfd5, 0x72cfd7, 0x72cff1, 0x72d02c, 0x72d055, 0x72d057, 0x72d06a, 0x72d083, 0x72d085, 0x72d08f, 0x72d0b8, 0x72d0e2, 0x72d0fc, 0x72d113, 0x72d115, 0x72d119, 0x72d127, 0x72d147, 0x72d14d, 0x72d152, 0x72d158, 0x72d15d, 0x72d163, 0x72d169, 0x72d17a, 0x72d181, 0x72d199, 0x72d1a0, 0x72d1ae, 0x72d1c5, 0x72d1e1, 0x72d1f2]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 20, 20, 21, 21, 21, 21, 21, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 23, 23, 23, 24, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 28, 28, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 30, 30, 30, 30, 30, 30, 31]);
function f_72c1f0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 72c1f0
        R.push(0xffffffff); // 72c1f0: push -1
        R.push(0x95d686); // 72c1f2: push 0x95d686
        R.eax = (0) | 0; // 72c1f7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 72c1fd: push eax
        /* fs */ // 72c1fe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x1b4, 32)) | 0; // 72c205: sub esp, 0x1b4
        R.push((R.ebx >>> 0)); // 72c20b: push ebx
        R.push((R.ebp >>> 0)); // 72c20c: push ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 72c20d: mov ebx, ecx
        R.push((R.esi >>> 0)); // 72c20f: push esi
        R.push((R.edi >>> 0)); // 72c210: push edi
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 72c211: lea ecx, [esp + 0x12c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 72c218: mov dword ptr [esp + 0x14], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 72c21c: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x1d4) | 0) >>> 0)) | 0; // 72c221: mov esi, dword ptr [esp + 0x1d4]
        R.m.w32(((R.esp + 0x1cc) | 0) >>> 0, 0x0); // 72c228: mov dword ptr [esp + 0x1cc], 0
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 72c233: test esi, esi
        if (R.zf) { pc = 238; continue; } // 72c235: je 0x72d1f2
        pc = 1; continue;
      case 1: // 72c23b
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 72c23b: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72c23e: test eax, eax
        if (R.zf) { pc = 238; continue; } // 72c240: je 0x72d1f2
        pc = 2; continue;
      case 2: // 72c246
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0xdac, 16); // 72c246: cmp word ptr [eax + 0xb], 0xdac
        if (R.cL) { pc = 238; continue; } // 72c24c: jl 0x72d1f2
        pc = 3; continue;
      case 3: // 72c252
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 72c252: mov eax, dword ptr [esi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72c255: test eax, eax
        if (R.zf) { pc = 238; continue; } // 72c257: je 0x72d1f2
        pc = 4; continue;
      case 4: // 72c25d
        R.edi = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72c25d: mov edi, dword ptr [esp + 0x1d8]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 72c264: test edi, edi
        if (R.zf) { pc = 238; continue; } // 72c266: je 0x72d1f2
        pc = 5; continue;
      case 5: // 72c26c
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 72c26c: mov eax, dword ptr [edi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72c26f: test eax, eax
        if (R.zf) { pc = 238; continue; } // 72c271: je 0x72d1f2
        pc = 6; continue;
      case 6: // 72c277
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 72c277: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72c27a: test eax, eax
        if (R.zf) { pc = 238; continue; } // 72c27c: je 0x72d1f2
        pc = 7; continue;
      case 7: // 72c282
        R.ecx = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 72c282: mov ecx, dword ptr [eax + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 72c285: test ecx, ecx
        if (R.zf) { pc = 238; continue; } // 72c287: je 0x72d1f2
        pc = 8; continue;
      case 8: // 72c28d
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 72c28d: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72c293: test eax, eax
        if (R.zf) { pc = 238; continue; } // 72c295: je 0x72d1f2
        pc = 9; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 9: // 72c29b
        R.push(0x0); // 72c29b: push 0
        R.push(0xbd0); // 72c29d: push 0xbd0
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72c2a2: lea ecx, [esp + 0x54]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 72c2a6: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 72c2ab: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72c2ad: lea ecx, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 72c2b1: push eax
        R.push(0x0); // 72c2b2: push 0
        R.m.w8(((R.esp + 0x1d4) | 0) >>> 0, 0x1); // 72c2b4: mov byte ptr [esp + 0x1d4], 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72c2bc: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 72c2c1: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 72c2c4: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72c2c7: lea ecx, [esp + 0x4c]
        R.push((R.edx >>> 0)); // 72c2cb: push edx
        R.push(0x1); // 72c2cc: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72c2ce: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 72c2d3: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 72c2d6: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 72c2d9: push ecx
        R.push(0x2); // 72c2da: push 2
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72c2dc: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72c2e0: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 72c2e5: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72c2e8: test eax, eax
        if (R.zf) { pc = 11; continue; } // 72c2ea: je 0x72c2f2
        pc = 10; continue;
      case 10: // 72c2ec
        R.edx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 72c2ec: mov edx, dword ptr [eax + 0x33]
        R.push((R.edx >>> 0)); // 72c2ef: push edx
        pc = 12; continue; // 72c2f0: jmp 0x72c2f4
      case 11: // 72c2f2
        R.push(0xffffffff); // 72c2f2: push -1
        pc = 12; continue;
      case 12: // 72c2f4
        R.push(0x3); // 72c2f4: push 3
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72c2f6: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72c2fa: call 0x785790
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 72c2ff: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72c301: lea ecx, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 72c305: push eax
        R.push(0x4); // 72c306: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72c308: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 72c30d: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72c310: test eax, eax
        if (R.zf) { pc = 14; continue; } // 72c312: je 0x72c329
        pc = 13; continue;
      case 13: // 72c314
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 72c314: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 72c31a: push eax
        R.push((R.esi >>> 0)); // 72c31b: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 72c31c: call 0x4cf5f0
        R.ebp = ((R.eax >>> 0)) | 0; // 72c321: mov ebp, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 72c323: mov dword ptr [esp + 0x18], ebp
        pc = 15; continue; // 72c327: jmp 0x72c32d
      case 14: // 72c329
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72c329: mov ebp, dword ptr [esp + 0x18]
        pc = 15; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 15: // 72c32d
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 72c32d: test ebp, ebp
        if (!R.zf) { pc = 17; continue; } // 72c32f: jne 0x72c34c
        pc = 16; continue;
      case 16: // 72c331
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 72c331: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 72c337: push edi
        R.push((R.esi >>> 0)); // 72c338: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 72c339: call 0x4cf5f0
        R.ebp = ((R.eax >>> 0)) | 0; // 72c33e: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 72c340: test ebp, ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 72c342: mov dword ptr [esp + 0x18], ebp
        if (R.zf) { pc = 238; continue; } // 72c346: je 0x72d1f2
        pc = 17; continue;
      case 17: // 72c34c
        R.ecx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 72c34c: mov ecx, dword ptr [edi + 0xcf]
        R.push((R.edi >>> 0)); // 72c352: push edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 72c353: mov dword ptr [esp + 0x28], ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 72c357: mov ecx, ebx
        R.call(0x72b940, { n: 1, thisEcx: false, calleeClean: true }); // 72c359: call 0x72b940
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 72c35e: test ebp, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 72c360: mov dword ptr [esp + 0x1c], eax
        if (R.zf) { pc = 33; continue; } // 72c364: je 0x72c3c2
        pc = 18; continue;
      case 18: // 72c366
        R.logic(R.m.u32(((R.ebp + 0x45) | 0) >>> 0) & 0x30321, 32); // 72c366: test dword ptr [ebp + 0x45], 0x30321
        if (R.zf) { pc = 33; continue; } // 72c36d: je 0x72c3c2
        pc = 19; continue;
      case 19: // 72c36f
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72c36f: mov al, byte ptr [esi + 0x5b]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 72c372: mov byte ptr [esp + 0x13], 0
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 72c377: cmp al, 1
        if (!R.zf) { pc = 21; continue; } // 72c379: jne 0x72c382
        pc = 20; continue;
      case 20: // 72c37b
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x3); // 72c37b: mov byte ptr [esp + 0x13], 3
        pc = 25; continue; // 72c380: jmp 0x72c396
      case 21: // 72c382
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 72c382: cmp al, 6
        if (!R.cL) { pc = 23; continue; } // 72c384: jge 0x72c38d
        pc = 22; continue;
      case 22: // 72c386
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x2); // 72c386: mov byte ptr [esp + 0x13], 2
        pc = 25; continue; // 72c38b: jmp 0x72c396
      case 23: // 72c38d
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 72c38d: cmp al, 0xf
        if (!R.cL) { pc = 25; continue; } // 72c38f: jge 0x72c396
        pc = 24; continue;
      case 24: // 72c391
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 72c391: mov byte ptr [esp + 0x13], 1
        pc = 25; continue;
      case 25: // 72c396
        R.sub(R.m.u8(((R.esi + 0x57) | 0) >>> 0), 0xf, 8); // 72c396: cmp byte ptr [esi + 0x57], 0xf
        if (R.cLE) { pc = 27; continue; } // 72c39a: jle 0x72c3a0
        pc = 26; continue;
      case 26: // 72c39c
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 72c39c: inc byte ptr [esp + 0x13]
        pc = 27; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 27: // 72c3a0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72c3a0: mov cl, byte ptr [esi + 0x5d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 72c3a3: cmp cl, 1
        if (!R.zf) { pc = 29; continue; } // 72c3a6: jne 0x72c3ad
        pc = 28; continue;
      case 28: // 72c3a8
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.add(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x2, 8)); // 72c3a8: add byte ptr [esp + 0x13], 2
        pc = 29; continue;
      case 29: // 72c3ad
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 72c3ad: cmp cl, 6
        if (!R.cL) { pc = 31; continue; } // 72c3b0: jge 0x72c3b6
        pc = 30; continue;
      case 30: // 72c3b2
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 72c3b2: inc byte ptr [esp + 0x13]
        pc = 31; continue;
      case 31: // 72c3b6
        R.sub(R.m.u8(((R.esi + 0x5a) | 0) >>> 0), 0xa, 8); // 72c3b6: cmp byte ptr [esi + 0x5a], 0xa
        if (!R.cL) { pc = 34; continue; } // 72c3ba: jge 0x72c3cc
        pc = 32; continue;
      case 32: // 72c3bc
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 72c3bc: inc byte ptr [esp + 0x13]
        pc = 34; continue; // 72c3c0: jmp 0x72c3cc
      case 33: // 72c3c2
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72c3c2: mov al, byte ptr [esi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 72c3c5: cmp al, 1
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.zf ? 1 : 0); // 72c3c7: sete byte ptr [esp + 0x13]
        pc = 34; continue;
      case 34: // 72c3cc
        R.ebx = (R.m.u32(((R.esp + 0x1dc) | 0) >>> 0)) | 0; // 72c3cc: mov ebx, dword ptr [esp + 0x1dc]
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 72c3d3: test bx, bx
        if (R.zf) { pc = 38; continue; } // 72c3d6: je 0x72c3ee
        pc = 35; continue;
      case 35: // 72c3d8
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2, 16); // 72c3d8: cmp bx, 2
        if (R.zf) { pc = 38; continue; } // 72c3dc: je 0x72c3ee
        pc = 36; continue;
      case 36: // 72c3de
        R.sub(((R.ebx >>> 0) & 0xffff), 0x23, 16); // 72c3de: cmp bx, 0x23
        if (R.zf) { pc = 38; continue; } // 72c3e2: je 0x72c3ee
        pc = 37; continue;
      case 37: // 72c3e4
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1, 16); // 72c3e4: cmp bx, 1
        if (!R.zf) { pc = 50; continue; } // 72c3e8: jne 0x72c4de
        pc = 38; continue;
      case 38: // 72c3ee
        R.edi = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 72c3ee: movsx edi, byte ptr [esp + 0x13]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72c3f3: movsx eax, al
        R.edx = (((R.edi + 0x6) | 0)) | 0; // 72c3f6: lea edx, [edi + 6]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 72c3f9: cmp eax, edx
        if (!R.cL) { pc = 50; continue; } // 72c3fb: jge 0x72c4de
        pc = 39; continue;
      case 39: // 72c401
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0xf, 8); // 72c401: cmp byte ptr [esi + 0x59], 0xf
        if (!R.cL) { pc = 50; continue; } // 72c405: jge 0x72c4de
        pc = 40; continue;
      case 40: // 72c40b
        R.sub(R.m.u8(((R.esi + 0x5d) | 0) >>> 0), 0xa, 8); // 72c40b: cmp byte ptr [esi + 0x5d], 0xa
        if (!R.cL) { pc = 50; continue; } // 72c40f: jge 0x72c4de
        pc = 41; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 41: // 72c415
        R.ecx = (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 72c415: movsx ecx, byte ptr [ebp + 0x44]
        R.push((R.ecx >>> 0)); // 72c419: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c41a: call 0x90cfc0
        R.push(0xffffffb5); // 72c41f: push -0x4b
        R.ebx = ((R.eax >>> 0)) | 0; // 72c421: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c423: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 72c428: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 72c42b: cmp ebx, eax
        if (!R.cL) { pc = 49; continue; } // 72c42d: jge 0x72c4d7
        pc = 42; continue;
      case 42: // 72c433
        R.edi = (R.add((R.edi >>> 0), 0xa, 32)) | 0; // 72c433: add edi, 0xa
        R.push((R.edi >>> 0)); // 72c436: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c437: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 72c43c: movsx edx, byte ptr [esi + 0x5b]
        R.push((R.edx >>> 0)); // 72c440: push edx
        R.edi = ((R.eax >>> 0)) | 0; // 72c441: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c443: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 72c448: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 72c44b: cmp eax, edi
        if (!R.cL) { pc = 49; continue; } // 72c44d: jge 0x72c4d7
        pc = 43; continue;
      case 43: // 72c453
        R.push(0x3); // 72c453: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c455: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c45a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72c45d: test eax, eax
        if (!R.zf) { pc = 46; continue; } // 72c45f: jne 0x72c47a
        pc = 44; continue;
      case 44: // 72c461
        R.sub(R.m.u16(((R.esp + 0x1dc) | 0) >>> 0), 0x2, 16); // 72c461: cmp word ptr [esp + 0x1dc], 2
        if (!R.zf) { pc = 46; continue; } // 72c46a: jne 0x72c47a
        pc = 45; continue;
      case 45: // 72c46c
        R.ebx = (0x1e) | 0; // 72c46c: mov ebx, 0x1e
        R.m.w32(((R.esp + 0x1dc) | 0) >>> 0, (R.ebx >>> 0)); // 72c471: mov dword ptr [esp + 0x1dc], ebx
        pc = 50; continue; // 72c478: jmp 0x72c4de
      case 46: // 72c47a
        R.push(0x4); // 72c47a: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c47c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c481: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72c484: test eax, eax
        if (!R.zf) { pc = 48; continue; } // 72c486: jne 0x72c496
        pc = 47; continue;
      case 47: // 72c488
        R.ebx = (0x20) | 0; // 72c488: mov ebx, 0x20
        R.m.w32(((R.esp + 0x1dc) | 0) >>> 0, (R.ebx >>> 0)); // 72c48d: mov dword ptr [esp + 0x1dc], ebx
        pc = 50; continue; // 72c494: jmp 0x72c4de
      default: return pc;
    }
  }
}
function f_72c1f0_5(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 48: // 72c496
        R.eax = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72c496: mov eax, dword ptr [esp + 0x1d8]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 72c49d: mov edx, dword ptr [esi]
        R.push(0x0); // 72c49f: push 0
        R.m.w32(((R.esp + 0x43) | 0) >>> 0, 0xffffffff); // 72c4a1: mov dword ptr [esp + 0x43], 0xffffffff
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 72c4a9: mov ecx, dword ptr [eax]
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 72c4ab: lea eax, [esp + 0x34]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 72c4af: mov dword ptr [esp + 0x38], ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72c4b3: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 72c4b7: push eax
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, 0x0); // 72c4b8: mov byte ptr [esp + 0x44], 0
        R.m.w8(((R.esp + 0x46) | 0) >>> 0, 0x0); // 72c4bd: mov byte ptr [esp + 0x46], 0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 72c4c2: mov dword ptr [esp + 0x38], edx
        R.m.w16(((R.esp + 0x4b) | 0) >>> 0, 0x1e); // 72c4c6: mov word ptr [esp + 0x4b], 0x1e
        R.call(0x733a60, { n: 2, thisEcx: true, calleeClean: true }); // 72c4cd: call 0x733a60
        pc = 238; continue; // 72c4d2: jmp 0x72d1f2
      case 49: // 72c4d7
        R.ebx = (R.m.u32(((R.esp + 0x1dc) | 0) >>> 0)) | 0; // 72c4d7: mov ebx, dword ptr [esp + 0x1dc]
        pc = 50; continue;
      case 50: // 72c4de
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 72c4de: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 72c4e2: xor ecx, ecx
        R.edx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 72c4e4: mov edx, dword ptr [edx + 8]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 72c4e7: test edx, edx
        if (R.cLE) { pc = 57; continue; } // 72c4e9: jle 0x72c50f
        pc = 51; continue;
      case 51: // 72c4eb
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 72c4eb: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 72c4ef: mov edi, dword ptr [esi]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 72c4f1: mov eax, dword ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 72c4f3: add eax, 0x10
        pc = 52; continue;
      case 52: // 72c4f6
        R.sub(R.m.u32(((R.eax + -0x8) | 0) >>> 0), (R.edi >>> 0), 32); // 72c4f6: cmp dword ptr [eax - 8], edi
        if (!R.zf) { pc = 54; continue; } // 72c4f9: jne 0x72c500
        pc = 53; continue;
      case 53: // 72c4fb
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x2, 8); // 72c4fb: cmp byte ptr [eax], 2
        if (R.zf) { pc = 56; continue; } // 72c4fe: je 0x72c50a
        pc = 54; continue;
      case 54: // 72c500
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 72c500: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x17, 32)) | 0; // 72c501: add eax, 0x17
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 72c504: cmp ecx, edx
        if (R.cL) { pc = 52; continue; } // 72c506: jl 0x72c4f6
        pc = 55; continue;
      case 55: // 72c508
        pc = 57; continue; // 72c508: jmp 0x72c50f
      case 56: // 72c50a
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.add(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x5, 8)); // 72c50a: add byte ptr [esp + 0x13], 5
        pc = 57; continue;
      case 57: // 72c50f
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0xf, 8); // 72c50f: cmp byte ptr [esi + 0x59], 0xf
        if (!R.cL) { pc = 69; continue; } // 72c513: jge 0x72c592
        pc = 58; continue;
      case 58: // 72c515
        R.sub(R.m.u8(((R.esi + 0x5d) | 0) >>> 0), 0xa, 8); // 72c515: cmp byte ptr [esi + 0x5d], 0xa
        if (!R.cL) { pc = 69; continue; } // 72c519: jge 0x72c592
        pc = 59; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_6(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 59: // 72c51b
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 72c51b: movsx eax, byte ptr [esp + 0x13]
        R.edx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 72c520: movsx edx, byte ptr [esi + 0x5b]
        R.ecx = (((R.eax + 0x6) | 0)) | 0; // 72c524: lea ecx, [eax + 6]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 72c527: cmp edx, ecx
        if (!R.cL) { pc = 69; continue; } // 72c529: jge 0x72c592
        pc = 60; continue;
      case 60: // 72c52b
        R.eax = (R.add((R.eax >>> 0), 0x7, 32)) | 0; // 72c52b: add eax, 7
        R.push((R.eax >>> 0)); // 72c52e: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c52f: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 72c534: mov edi, eax
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 72c536: movsx eax, byte ptr [esi + 0x5b]
        R.push((R.eax >>> 0)); // 72c53a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c53b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 72c540: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 72c543: cmp eax, edi
        if (!R.cL) { pc = 69; continue; } // 72c545: jge 0x72c592
        pc = 61; continue;
      case 61: // 72c547
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 72c547: test bx, bx
        if (R.zf) { pc = 80; continue; } // 72c54a: je 0x72c646
        pc = 62; continue;
      case 62: // 72c550
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2, 16); // 72c550: cmp bx, 2
        if (R.zf) { pc = 80; continue; } // 72c554: je 0x72c646
        pc = 63; continue;
      case 63: // 72c55a
        R.sub(((R.ebx >>> 0) & 0xffff), 0xd, 16); // 72c55a: cmp bx, 0xd
        if (R.zf) { pc = 80; continue; } // 72c55e: je 0x72c646
        pc = 64; continue;
      case 64: // 72c564
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 72c564: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 72c568: xor ecx, ecx
        R.edx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 72c56a: mov edx, dword ptr [edx + 8]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 72c56d: test edx, edx
        if (R.cLE) { pc = 69; continue; } // 72c56f: jle 0x72c592
        pc = 65; continue;
      case 65: // 72c571
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 72c571: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 72c575: mov edi, dword ptr [esi]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 72c577: mov eax, dword ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 72c579: add eax, 0x10
        pc = 66; continue;
      case 66: // 72c57c
        R.sub(R.m.u32(((R.eax + -0x8) | 0) >>> 0), (R.edi >>> 0), 32); // 72c57c: cmp dword ptr [eax - 8], edi
        if (!R.zf) { pc = 68; continue; } // 72c57f: jne 0x72c58a
        pc = 67; continue;
      case 67: // 72c581
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x2, 8); // 72c581: cmp byte ptr [eax], 2
        if (R.zf) { pc = 77; continue; } // 72c584: je 0x72c60f
        pc = 68; continue;
      case 68: // 72c58a
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 72c58a: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x17, 32)) | 0; // 72c58b: add eax, 0x17
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 72c58e: cmp ecx, edx
        if (R.cL) { pc = 66; continue; } // 72c590: jl 0x72c57c
        pc = 69; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_7(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 69: // 72c592
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 72c592: test bx, bx
        if (R.zf) { pc = 71; continue; } // 72c595: je 0x72c5a1
        pc = 70; continue;
      case 70: // 72c597
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2, 16); // 72c597: cmp bx, 2
        if (!R.zf) { pc = 81; continue; } // 72c59b: jne 0x72c64d
        pc = 71; continue;
      case 71: // 72c5a1
        R.push(0x2); // 72c5a1: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c5a3: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 72c5a8: movsx ecx, byte ptr [esi + 0x18]
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 72c5ac: add eax, 0x12
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c5af: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 72c5b2: cmp ecx, eax
        if (!R.cL) { pc = 81; continue; } // 72c5b4: jge 0x72c64d
        pc = 72; continue;
      case 72: // 72c5ba
        R.push(0x1b58); // 72c5ba: push 0x1b58
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c5bf: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 72c5c4: mov edx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c5c7: add esp, 4
        R.ecx = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 72c5ca: movsx ecx, word ptr [edx + 0xb]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 72c5ce: cmp ecx, eax
        if (!R.cL) { pc = 81; continue; } // 72c5d0: jge 0x72c64d
        pc = 73; continue;
      case 73: // 72c5d2
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 72c5d2: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 72c5d8: push ebp
        R.push((R.esi >>> 0)); // 72c5d9: push esi
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 72c5da: call 0x4ca470
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 72c5df: cmp al, 1
        if (R.zf) { pc = 76; continue; } // 72c5e1: je 0x72c605
        pc = 74; continue;
      case 74: // 72c5e3
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 72c5e3: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 72c5e9: push ebp
        R.push((R.esi >>> 0)); // 72c5ea: push esi
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 72c5eb: call 0x4ca470
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 72c5f0: cmp al, 2
        if (R.zf) { pc = 76; continue; } // 72c5f2: je 0x72c605
        pc = 75; continue;
      case 75: // 72c5f4
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 72c5f4: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 72c5fa: push ebp
        R.push((R.esi >>> 0)); // 72c5fb: push esi
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 72c5fc: call 0x4ca470
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 72c601: cmp al, 3
        if (!R.zf) { pc = 81; continue; } // 72c603: jne 0x72c64d
        pc = 76; continue;
      case 76: // 72c605
        R.ebx = (0x7) | 0; // 72c605: mov ebx, 7
        pc = 93; continue; // 72c60a: jmp 0x72c69b
      case 77: // 72c60f
        R.ecx = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72c60f: mov ecx, dword ptr [esp + 0x1d8]
        R.eax = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 72c616: mov eax, dword ptr [ecx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72c61c: test eax, eax
        if (R.zf) { pc = 69; continue; } // 72c61e: je 0x72c592
        pc = 78; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_8(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 78: // 72c624
        R.edx = (R.m.u32(((R.eax + 0x42) | 0) >>> 0)) | 0; // 72c624: mov edx, dword ptr [eax + 0x42]
        R.eax = (R.m.u32(((R.eax + 0x3e) | 0) >>> 0)) | 0; // 72c627: mov eax, dword ptr [eax + 0x3e]
        R.push((R.edx >>> 0)); // 72c62a: push edx
        R.push((R.eax >>> 0)); // 72c62b: push eax
        R.ecx = (0xae2c90) | 0; // 72c62c: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 72c631: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x2d, 32); // 72c636: cmp eax, 0x2d
        if (R.cLE) { pc = 69; continue; } // 72c639: jle 0x72c592
        pc = 79; continue;
      case 79: // 72c63f
        R.ebx = (0x22) | 0; // 72c63f: mov ebx, 0x22
        pc = 93; continue; // 72c644: jmp 0x72c69b
      case 80: // 72c646
        R.ebx = (0x21) | 0; // 72c646: mov ebx, 0x21
        pc = 93; continue; // 72c64b: jmp 0x72c69b
      case 81: // 72c64d
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 72c64d: test bx, bx
        if (R.zf) { pc = 83; continue; } // 72c650: je 0x72c658
        pc = 82; continue;
      case 82: // 72c652
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2, 16); // 72c652: cmp bx, 2
        if (!R.zf) { pc = 94; continue; } // 72c656: jne 0x72c6a2
        pc = 83; continue;
      case 83: // 72c658
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 72c658: mov ecx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72c65b: mov al, byte ptr [ecx + 0xf]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 72c65e: cmp al, 0x14
        if (!R.zf) { pc = 86; continue; } // 72c660: jne 0x72c66c
        pc = 84; continue;
      case 84: // 72c662
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x22, 8); // 72c662: cmp byte ptr [esi + 0x18], 0x22
        if (!R.cLE) { pc = 91; continue; } // 72c666: jg 0x72c688
        pc = 85; continue;
      case 85: // 72c668
        R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 72c668: cmp al, al
        if (R.zf) { pc = 94; continue; } // 72c66a: je 0x72c6a2
        pc = 86; continue;
      case 86: // 72c66c
        R.sub(R.m.u8(((R.ecx + 0x11) | 0) >>> 0), 0x14, 8); // 72c66c: cmp byte ptr [ecx + 0x11], 0x14
        if (!R.zf) { pc = 88; continue; } // 72c670: jne 0x72c678
        pc = 87; continue;
      case 87: // 72c672
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x21, 8); // 72c672: cmp byte ptr [esi + 0x18], 0x21
        if (!R.cLE) { pc = 91; continue; } // 72c676: jg 0x72c688
        pc = 88; continue;
      case 88: // 72c678
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 72c678: cmp al, 0x14
        if (R.zf) { pc = 94; continue; } // 72c67a: je 0x72c6a2
        pc = 89; continue;
      case 89: // 72c67c
        R.sub(R.m.u8(((R.ecx + 0x11) | 0) >>> 0), 0x14, 8); // 72c67c: cmp byte ptr [ecx + 0x11], 0x14
        if (R.zf) { pc = 94; continue; } // 72c680: je 0x72c6a2
        pc = 90; continue;
      case 90: // 72c682
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x20, 8); // 72c682: cmp byte ptr [esi + 0x18], 0x20
        if (R.cLE) { pc = 94; continue; } // 72c686: jle 0x72c6a2
        pc = 91; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_9(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 91: // 72c688
        R.push(0x3); // 72c688: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c68a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c68f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72c692: test eax, eax
        if (!R.zf) { pc = 94; continue; } // 72c694: jne 0x72c6a2
        pc = 92; continue;
      case 92: // 72c696
        R.ebx = (0x4) | 0; // 72c696: mov ebx, 4
        pc = 93; continue;
      case 93: // 72c69b
        R.m.w32(((R.esp + 0x1dc) | 0) >>> 0, (R.ebx >>> 0)); // 72c69b: mov dword ptr [esp + 0x1dc], ebx
        pc = 94; continue;
      case 94: // 72c6a2
        R.eax = (R.m.u32(((R.ebp + 0x45) | 0) >>> 0)) | 0; // 72c6a2: mov eax, dword ptr [ebp + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x20, 8); // 72c6a5: test ah, 0x20
        if (!R.zf) { pc = 96; continue; } // 72c6a8: jne 0x72c6ae
        pc = 95; continue;
      case 95: // 72c6aa
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 72c6aa: test al, 8
        if (R.zf) { pc = 98; continue; } // 72c6ac: je 0x72c6d2
        pc = 96; continue;
      case 96: // 72c6ae
        R.edx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 72c6ae: movsx edx, byte ptr [esi + 0x5b]
        R.push((R.edx >>> 0)); // 72c6b2: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c6b3: call 0x90cfc0
        R.push(0xa); // 72c6b8: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 72c6ba: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c6bc: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 72c6c1: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 72c6c4: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 72c6c7: cmp edi, eax
        if (!R.cL) { pc = 98; continue; } // 72c6c9: jge 0x72c6d2
        pc = 97; continue;
      case 97: // 72c6cb
        R.ebx = (0x21) | 0; // 72c6cb: mov ebx, 0x21
        pc = 105; continue; // 72c6d0: jmp 0x72c714
      case 98: // 72c6d2
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2, 16); // 72c6d2: cmp bx, 2
        if (!R.zf) { pc = 106; continue; } // 72c6d6: jne 0x72c71b
        pc = 99; continue;
      case 99: // 72c6d8
        R.sub(R.m.u32(((R.ebp + 0xc) | 0) >>> 0), 0x1d4c, 32); // 72c6d8: cmp dword ptr [ebp + 0xc], 0x1d4c
        if (R.cLE) { pc = 106; continue; } // 72c6df: jle 0x72c71b
        pc = 100; continue;
      case 100: // 72c6e1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72c6e1: mov al, byte ptr [ebp + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 72c6e4: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 72c6e6: cmp al, 0x30
        if (R.zf) { pc = 103; continue; } // 72c6e8: je 0x72c6f2
        pc = 101; continue;
      case 101: // 72c6ea
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 72c6ea: cmp al, 0x10
        if (R.zf) { pc = 103; continue; } // 72c6ec: je 0x72c6f2
        pc = 102; continue;
      case 102: // 72c6ee
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 72c6ee: cmp al, 0x20
        if (!R.zf) { pc = 106; continue; } // 72c6f0: jne 0x72c71b
        pc = 103; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_10(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 103: // 72c6f2
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 72c6f2: mov eax, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u8(((R.eax + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 72c6f5: movsx ecx, byte ptr [eax + 0x21]
        R.push((R.ecx >>> 0)); // 72c6f9: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c6fa: call 0x90cfc0
        R.push(0x19); // 72c6ff: push 0x19
        R.edi = ((R.eax >>> 0)) | 0; // 72c701: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c703: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 72c708: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 72c70b: cmp edi, eax
        if (!R.cL) { pc = 106; continue; } // 72c70d: jge 0x72c71b
        pc = 104; continue;
      case 104: // 72c70f
        R.ebx = (0x9) | 0; // 72c70f: mov ebx, 9
        pc = 105; continue;
      case 105: // 72c714
        R.m.w32(((R.esp + 0x1dc) | 0) >>> 0, (R.ebx >>> 0)); // 72c714: mov dword ptr [esp + 0x1dc], ebx
        pc = 106; continue;
      case 106: // 72c71b
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 72c71b: mov edx, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.edx + 0xf) | 0) >>> 0), 0x14, 8); // 72c71e: cmp byte ptr [edx + 0xf], 0x14
        if (!R.zf) { pc = 111; continue; } // 72c722: jne 0x72c741
        pc = 107; continue;
      case 107: // 72c724
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 72c724: test bx, bx
        if (R.zf) { pc = 110; continue; } // 72c727: je 0x72c735
        pc = 108; continue;
      case 108: // 72c729
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2, 16); // 72c729: cmp bx, 2
        if (R.zf) { pc = 110; continue; } // 72c72d: je 0x72c735
        pc = 109; continue;
      case 109: // 72c72f
        R.sub(((R.ebx >>> 0) & 0xffff), 0xd, 16); // 72c72f: cmp bx, 0xd
        if (!R.zf) { pc = 111; continue; } // 72c733: jne 0x72c741
        pc = 110; continue;
      case 110: // 72c735
        R.ebx = (0xe) | 0; // 72c735: mov ebx, 0xe
        R.m.w32(((R.esp + 0x1dc) | 0) >>> 0, (R.ebx >>> 0)); // 72c73a: mov dword ptr [esp + 0x1dc], ebx
        pc = 111; continue;
      case 111: // 72c741
        R.eax = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72c741: mov eax, dword ptr [esp + 0x1d8]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 72c748: mov ecx, dword ptr [esp + 0x14]
        R.push(0x0); // 72c74c: push 0
        R.push((R.ebx >>> 0)); // 72c74e: push ebx
        R.push(0xbd0); // 72c74f: push 0xbd0
        R.push((R.eax >>> 0)); // 72c754: push eax
        R.push((R.esi >>> 0)); // 72c755: push esi
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 72c756: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72c75b: test eax, eax
        if (!R.zf) { pc = 238; continue; } // 72c75d: jne 0x72d1f2
        pc = 112; continue;
      case 112: // 72c763
        R.edi = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 72c763: movsx edi, bx
        R.sub((R.edi >>> 0), 0x25, 32); // 72c766: cmp edi, 0x25
        if (!R.cBE) { pc = 150; continue; } // 72c769: ja 0x72c987
        pc = 113; continue;
      case 113: // 72c76f
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 72c76f: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_72d244_1u, 0x72d244, 1, ((R.edi + 0x72d244) | 0))) & 0xff) << 0)) | 0; // 72c771: mov cl, byte ptr [edi + 0x72d244]
        pc = [133, 139, 144, 134, 149, 145, 150, 122, 132, 114, 121, 146, 150][R.ecx >>> 0] ?? -2; continue; // 72c777: jmp dword ptr [ecx*4 + 0x72d210]
      default: return pc;
    }
  }
}
function f_72c1f0_11(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 114: // 72c77e
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 72c77e: mov edx, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.edx + 0x21) | 0) >>> 0), 0x6, 8); // 72c781: cmp byte ptr [edx + 0x21], 6
        if (!R.cL) { pc = 118; continue; } // 72c785: jge 0x72c7c4
        pc = 115; continue;
      case 115: // 72c787
        R.eax = (R.m.u32(((R.esi + 0x42) | 0) >>> 0)) | 0; // 72c787: mov eax, dword ptr [esi + 0x42]
        R.ecx = (R.m.u32(((R.esi + 0x3e) | 0) >>> 0)) | 0; // 72c78a: mov ecx, dword ptr [esi + 0x3e]
        R.push((R.eax >>> 0)); // 72c78d: push eax
        R.push((R.ecx >>> 0)); // 72c78e: push ecx
        R.ecx = (0xae2c90) | 0; // 72c78f: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 72c794: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x16d, 32); // 72c799: cmp eax, 0x16d
        if (R.cLE) { pc = 117; continue; } // 72c79e: jle 0x72c7b2
        pc = 116; continue;
      case 116: // 72c7a0
        R.push(0x5); // 72c7a0: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c7a2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c7a7: add esp, 4
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72c7aa: movsx eax, al
        pc = 151; continue; // 72c7ad: jmp 0x72c989
      case 117: // 72c7b2
        R.push(0x4); // 72c7b2: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c7b4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c7b9: add esp, 4
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72c7bc: movsx eax, al
        pc = 151; continue; // 72c7bf: jmp 0x72c989
      case 118: // 72c7c4
        R.edx = (R.m.u32(((R.esi + 0x42) | 0) >>> 0)) | 0; // 72c7c4: mov edx, dword ptr [esi + 0x42]
        R.eax = (R.m.u32(((R.esi + 0x3e) | 0) >>> 0)) | 0; // 72c7c7: mov eax, dword ptr [esi + 0x3e]
        R.push((R.edx >>> 0)); // 72c7ca: push edx
        R.push((R.eax >>> 0)); // 72c7cb: push eax
        R.ecx = (0xae2c90) | 0; // 72c7cc: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 72c7d1: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x16d, 32); // 72c7d6: cmp eax, 0x16d
        if (R.cLE) { pc = 120; continue; } // 72c7db: jle 0x72c7f1
        pc = 119; continue;
      case 119: // 72c7dd
        R.push(0x3); // 72c7dd: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c7df: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c7e4: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 72c7e7: add al, 2
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72c7e9: movsx eax, al
        pc = 151; continue; // 72c7ec: jmp 0x72c989
      case 120: // 72c7f1
        R.push(0x2); // 72c7f1: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c7f3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c7f8: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 72c7fb: add al, 2
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72c7fd: movsx eax, al
        pc = 151; continue; // 72c800: jmp 0x72c989
      case 121: // 72c805
        R.push(0x3); // 72c805: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c807: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c80c: add esp, 4
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72c80f: movsx eax, al
        pc = 151; continue; // 72c812: jmp 0x72c989
      default: return pc;
    }
  }
}
function f_72c1f0_12(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 122: // 72c817
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 72c817: mov eax, dword ptr [esp + 0x1c]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 72c81b: cmp eax, -1
        if (!R.zf) { pc = 124; continue; } // 72c81e: jne 0x72c82e
        pc = 123; continue;
      case 123: // 72c820
        R.push(0x4); // 72c820: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c822: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c827: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 72c82a: add al, 2
        pc = 127; continue; // 72c82c: jmp 0x72c86d
      case 124: // 72c82e
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 72c82e: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 72c831: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 72c834: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 72c837: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.m.u8(((R.eax + R.edx * 2 + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 72c83c: movsx ecx, byte ptr [eax + edx*2 + 0x5d]
        R.push((R.ecx >>> 0)); // 72c841: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c842: call 0x90cfc0
        R.push(0x14); // 72c847: push 0x14
        R.ebp = ((R.eax >>> 0)) | 0; // 72c849: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c84b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 72c850: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 72c853: cmp ebp, eax
        if (!R.cL) { pc = 126; continue; } // 72c855: jge 0x72c863
        pc = 125; continue;
      case 125: // 72c857
        R.push(0x2); // 72c857: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c859: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c85e: add esp, 4
        pc = 128; continue; // 72c861: jmp 0x72c870
      case 126: // 72c863
        R.push(0x6); // 72c863: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c865: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c86a: add esp, 4
        pc = 127; continue;
      case 127: // 72c86d
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72c86d: movsx eax, al
        pc = 128; continue;
      case 128: // 72c870
        R.sub((R.eax >>> 0), 0x3, 32); // 72c870: cmp eax, 3
        if (!R.zf) { pc = 151; continue; } // 72c873: jne 0x72c989
        pc = 129; continue;
      case 129: // 72c879
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x15, 8); // 72c879: cmp byte ptr [esi + 0x18], 0x15
        if (!R.cL) { pc = 151; continue; } // 72c87d: jge 0x72c989
        pc = 130; continue;
      case 130: // 72c883
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 72c883: mov edx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), 0x186a, 16); // 72c886: cmp word ptr [edx + 0xb], 0x186a
        if (R.cLE) { pc = 151; continue; } // 72c88c: jle 0x72c989
        pc = 131; continue;
      case 131: // 72c892
        R.push(0x2); // 72c892: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c894: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c899: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72c89c: inc al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72c89e: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 72c8a1: add eax, 3
        pc = 151; continue; // 72c8a4: jmp 0x72c989
      default: return pc;
    }
  }
}
function f_72c1f0_13(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 132: // 72c8a9
        R.push(0x4); // 72c8a9: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c8ab: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c8b0: add esp, 4
        pc = 151; continue; // 72c8b3: jmp 0x72c989
      case 133: // 72c8b8
        R.push(0xc); // 72c8b8: push 0xc
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c8ba: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c8bf: add esp, 4
        pc = 151; continue; // 72c8c2: jmp 0x72c989
      case 134: // 72c8c7
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72c8c7: mov al, byte ptr [esi + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 72c8ca: test al, al
        if (R.zf) { pc = 138; continue; } // 72c8cc: je 0x72c8ee
        pc = 135; continue;
      case 135: // 72c8ce
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x20, 8); // 72c8ce: cmp byte ptr [esi + 0x18], 0x20
        if (!R.cL) { pc = 138; continue; } // 72c8d2: jge 0x72c8ee
        pc = 136; continue;
      case 136: // 72c8d4
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 72c8d4: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x186a, 16); // 72c8d7: cmp word ptr [eax + 0xb], 0x186a
        if (R.cLE) { pc = 138; continue; } // 72c8dd: jle 0x72c8ee
        pc = 137; continue;
      case 137: // 72c8df
        R.push(0x5); // 72c8df: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c8e1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c8e6: add esp, 4
        pc = 151; continue; // 72c8e9: jmp 0x72c989
      case 138: // 72c8ee
        R.push(0x4); // 72c8ee: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c8f0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c8f5: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 72c8f8: inc eax
        pc = 151; continue; // 72c8f9: jmp 0x72c989
      case 139: // 72c8fe
        R.ecx = (R.m.u32(((R.esi + 0x42) | 0) >>> 0)) | 0; // 72c8fe: mov ecx, dword ptr [esi + 0x42]
        R.edx = (R.m.u32(((R.esi + 0x3e) | 0) >>> 0)) | 0; // 72c901: mov edx, dword ptr [esi + 0x3e]
        R.push((R.ecx >>> 0)); // 72c904: push ecx
        R.push((R.edx >>> 0)); // 72c905: push edx
        R.ecx = (0xae2c90) | 0; // 72c906: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 72c90b: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x16d, 32); // 72c910: cmp eax, 0x16d
        if (!R.cL) { pc = 141; continue; } // 72c915: jge 0x72c923
        pc = 140; continue;
      case 140: // 72c917
        R.push(0x4); // 72c917: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c919: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c91e: add esp, 4
        pc = 151; continue; // 72c921: jmp 0x72c989
      case 141: // 72c923
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x20, 8); // 72c923: cmp byte ptr [esi + 0x18], 0x20
        if (R.cLE) { pc = 143; continue; } // 72c927: jle 0x72c93a
        pc = 142; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_14(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 142: // 72c929
        R.push(0x3); // 72c929: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c92b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c930: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 72c933: add al, 4
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72c935: movsx eax, al
        pc = 151; continue; // 72c938: jmp 0x72c989
      case 143: // 72c93a
        R.push(0x2); // 72c93a: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c93c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c941: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 72c944: add al, 4
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72c946: movsx eax, al
        pc = 151; continue; // 72c949: jmp 0x72c989
      case 144: // 72c94b
        R.push(0x1); // 72c94b: push 1
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c94d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c952: add esp, 4
        pc = 151; continue; // 72c955: jmp 0x72c989
      case 145: // 72c957
        R.push(0x2); // 72c957: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c959: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c95e: add esp, 4
        pc = 151; continue; // 72c961: jmp 0x72c989
      case 146: // 72c963
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x17, 8); // 72c963: cmp byte ptr [esi + 0x18], 0x17
        if (!R.cLE) { pc = 149; continue; } // 72c967: jg 0x72c97b
        pc = 147; continue;
      case 147: // 72c969
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 72c969: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x186a, 16); // 72c96c: cmp word ptr [eax + 0xb], 0x186a
        if (!R.cLE) { pc = 149; continue; } // 72c972: jg 0x72c97b
        pc = 148; continue;
      case 148: // 72c974
        R.eax = (0x3) | 0; // 72c974: mov eax, 3
        pc = 151; continue; // 72c979: jmp 0x72c989
      case 149: // 72c97b
        R.push(0x3); // 72c97b: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72c97d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c982: add esp, 4
        pc = 151; continue; // 72c985: jmp 0x72c989
      case 150: // 72c987
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 72c987: xor eax, eax
        pc = 151; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_15(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 151: // 72c989
        R.push((R.eax >>> 0)); // 72c989: push eax
        R.push(0x5); // 72c98a: push 5
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72c98c: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72c990: call 0x785790
        R.push((R.esi >>> 0)); // 72c995: push esi
        R.call(0x757fa0, { n: 1, thisEcx: false, calleeClean: false }); // 72c996: call 0x757fa0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72c99b: add esp, 4
        R.ebp = ((R.eax >>> 0)) | 0; // 72c99e: mov ebp, eax
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72c9a0: lea ecx, [esp + 0x4c]
        R.push((R.ebp >>> 0)); // 72c9a4: push ebp
        R.push(0x6); // 72c9a5: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72c9a7: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 72c9ac: mov ecx, dword ptr [esi + 0x1a]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 72c9af: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72c9b1: lea ecx, [esp + 0x4c]
        R.push((R.edx >>> 0)); // 72c9b5: push edx
        R.push(0x7); // 72c9b6: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72c9b8: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72c9bd: mov eax, dword ptr [esp + 0x1d8]
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 72c9c4: mov ecx, dword ptr [eax + 0x69]
        R.edx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 72c9c7: mov edx, dword ptr [ecx + 0x38]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72c9ca: lea ecx, [esp + 0x4c]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 72c9ce: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 72c9d0: push eax
        R.push(0x8); // 72c9d1: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72c9d3: call 0x785790
        R.push((R.edi >>> 0)); // 72c9d8: push edi
        R.push(0x9); // 72c9d9: push 9
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72c9db: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72c9df: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72c9e4: mov ecx, dword ptr [esp + 0x1d8]
        R.push(0x0); // 72c9eb: push 0
        R.push(0x0); // 72c9ed: push 0
        R.push(0x1); // 72c9ef: push 1
        R.push(0x0); // 72c9f1: push 0
        R.push((R.ecx >>> 0)); // 72c9f3: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 72c9f4: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 72c9f9: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72c9fc: test eax, eax
        if (!R.zf) { pc = 153; continue; } // 72c9fe: jne 0x72ca12
        pc = 152; continue;
      case 152: // 72ca00
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 72ca00: mov edx, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 72ca04: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 72ca08: push ebx
        R.push((R.esi >>> 0)); // 72ca09: push esi
        R.push((R.edx >>> 0)); // 72ca0a: push edx
        R.call(0x735870, { n: 3, thisEcx: true, calleeClean: true }); // 72ca0b: call 0x735870
        pc = 154; continue; // 72ca10: jmp 0x72ca14
      case 153: // 72ca12
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 72ca12: xor eax, eax
        pc = 154; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_16(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 154: // 72ca14
        R.push((R.eax >>> 0)); // 72ca14: push eax
        R.push(0xa); // 72ca15: push 0xa
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72ca17: lea ecx, [esp + 0x54]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 72ca1b: mov dword ptr [esp + 0x28], eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72ca1f: call 0x785790
        R.sub(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 0xffffffff, 32); // 72ca24: cmp dword ptr [esp + 0x1c], -1
        if (!R.zf) { pc = 156; continue; } // 72ca29: jne 0x72ca56
        pc = 155; continue;
      case 155: // 72ca2b
        R.push(0xffffffff); // 72ca2b: push -1
        R.push(0xb); // 72ca2d: push 0xb
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72ca2f: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72ca33: call 0x785790
        R.push(0xffffffff); // 72ca38: push -1
        R.push(0xc); // 72ca3a: push 0xc
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72ca3c: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72ca40: call 0x785790
        R.push(0xffffffff); // 72ca45: push -1
        R.push(0xd); // 72ca47: push 0xd
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72ca49: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72ca4d: call 0x785790
        R.push(0xffffffff); // 72ca52: push -1
        pc = 157; continue; // 72ca54: jmp 0x72cab1
      case 156: // 72ca56
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 72ca56: mov edi, dword ptr [esp + 0x1c]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72ca5a: lea ecx, [esp + 0x4c]
        R.push((R.edi >>> 0)); // 72ca5e: push edi
        R.push(0xb); // 72ca5f: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72ca61: call 0x785790
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 72ca66: lea eax, [edi + edi*4]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 72ca69: mov ecx, dword ptr [0xae23bc]
        R.edi = (((R.edi + R.eax * 2) | 0)) | 0; // 72ca6f: lea edi, [edi + eax*2]
        R.edi = (((R.edi + R.edi * 4) | 0)) | 0; // 72ca72: lea edi, [edi + edi*4]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 72ca75: shl edi, 1
        R.edx = (R.m.u32(((R.edi + R.ecx + 0x4) | 0) >>> 0)) | 0; // 72ca77: mov edx, dword ptr [edi + ecx + 4]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72ca7b: lea ecx, [esp + 0x4c]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 72ca7f: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 72ca82: push eax
        R.push(0xc); // 72ca83: push 0xc
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72ca85: call 0x785790
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 72ca8a: mov ecx, dword ptr [0xae23bc]
        R.edx = (R.m.u32(((R.edi + R.ecx + 0x8) | 0) >>> 0)) | 0; // 72ca90: mov edx, dword ptr [edi + ecx + 8]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72ca94: lea ecx, [esp + 0x4c]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 72ca98: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 72ca9b: push eax
        R.push(0xd); // 72ca9c: push 0xd
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72ca9e: call 0x785790
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 72caa3: mov ecx, dword ptr [0xae23bc]
        R.edx = (R.m.u32(((R.edi + R.ecx + 0xc) | 0) >>> 0)) | 0; // 72caa9: mov edx, dword ptr [edi + ecx + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 72caad: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 72cab0: push eax
        pc = 157; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_17(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 157: // 72cab1
        R.push(0xe); // 72cab1: push 0xe
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72cab3: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cab7: call 0x785790
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72cabc: mov edi, dword ptr [esp + 0x18]
        R.sub(R.m.u8(((R.edi + 0x3e) | 0) >>> 0), 0x1, 8); // 72cac0: cmp byte ptr [edi + 0x3e], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 72cac4: setle al
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72cac7: movsx ecx, al
        R.push((R.ecx >>> 0)); // 72caca: push ecx
        R.push(0xf); // 72cacb: push 0xf
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72cacd: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cad1: call 0x785790
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 72cad6: xor edx, edx
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72cad8: lea ecx, [esp + 0x4c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72cadc: mov dl, byte ptr [edi + 0x4f]
        R.edx = (R.shr((R.edx >>> 0), 0x4, 32)) | 0; // 72cadf: shr edx, 4
        R.push((R.edx >>> 0)); // 72cae2: push edx
        R.push(0x10); // 72cae3: push 0x10
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cae5: call 0x785790
        R.eax = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 72caea: movsx eax, byte ptr [esi + 0x18]
        R.push((R.eax >>> 0)); // 72caee: push eax
        R.push(0x11); // 72caef: push 0x11
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72caf1: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72caf5: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72cafa: mov ecx, dword ptr [esp + 0x1d8]
        R.push((R.ecx >>> 0)); // 72cb01: push ecx
        R.push((R.esi >>> 0)); // 72cb02: push esi
        R.call(0x5470d0, { n: 2, thisEcx: false, calleeClean: false }); // 72cb03: call 0x5470d0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 72cb08: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 72cb0b: mov ecx, dword ptr [0xb74350]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 72cb11: add esp, 8
        R.ebx = ((R.eax >>> 0)) | 0; // 72cb14: mov ebx, eax
        R.push(0x40d00000); // 72cb16: push 0x40d00000
        R.push(0x1); // 72cb1b: push 1
        R.push(0x6); // 72cb1d: push 6
        R.push((R.edx >>> 0)); // 72cb1f: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 72cb20: call 0x7c1e30
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 72cb25: test bl, 8
        if (R.zf) { pc = 160; continue; } // 72cb28: je 0x72cb3c
        pc = 158; continue;
      case 158: // 72cb2a
        R.fcom(R.st[0], 20.0); R.fpop(); // 72cb2a: fcomp dword ptr [0x96afb0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 72cb30: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 72cb32: test ah, 1
        if (R.zf) { pc = 161; continue; } // 72cb35: je 0x72cb3e
        pc = 159; continue;
      case 159: // 72cb37
        R.ebx = (R.logic((R.ebx >>> 0) ^ 0x8, 32)) | 0; // 72cb37: xor ebx, 8
        pc = 161; continue; // 72cb3a: jmp 0x72cb3e
      case 160: // 72cb3c
        R.fpop(); // 72cb3c: fstp st(0)
        pc = 161; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_18(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 161: // 72cb3e
        R.push((R.ebx >>> 0)); // 72cb3e: push ebx
        R.push(0x12); // 72cb3f: push 0x12
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72cb41: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cb45: call 0x785790
        R.eax = ((R.ebx >>> 0)) | 0; // 72cb4a: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x200200, 32)) | 0; // 72cb4c: and eax, 0x200200
        R.sub((R.eax >>> 0), 0x200200, 32); // 72cb51: cmp eax, 0x200200
        if (!R.zf) { pc = 178; continue; } // 72cb56: jne 0x72cd26
        pc = 162; continue;
      case 162: // 72cb5c
        R.logic((R.ebx >>> 0) & 0x180, 32); // 72cb5c: test ebx, 0x180
        if (!R.zf) { pc = 178; continue; } // 72cb62: jne 0x72cd26
        pc = 163; continue;
      case 163: // 72cb68
        R.push(0x4); // 72cb68: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72cb6a: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x1dc) | 0) >>> 0)) | 0; // 72cb6f: mov ecx, dword ptr [esp + 0x1dc]
        R.edi = ((R.eax >>> 0)) | 0; // 72cb76: mov edi, eax
        R.eax = (0x68db8bad) | 0; // 72cb78: mov eax, 0x68db8bad
        R.push(0xc); // 72cb7d: push 0xc
        R.ecx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 72cb7f: movsx ecx, word ptr [ecx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 72cb86: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x9, 32)) | 0; // 72cb88: sar edx, 9
        R.eax = ((R.edx >>> 0)) | 0; // 72cb8b: mov eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 72cb8d: add edx, edi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 72cb8f: shr eax, 0x1f
        R.push((R.esi >>> 0)); // 72cb92: push esi
        R.edi = (((R.eax + R.edx + 0x8) | 0)) | 0; // 72cb93: lea edi, [eax + edx + 8]
        R.call(0x5431e0, { n: 3, thisEcx: false, calleeClean: false }); // 72cb97: call 0x5431e0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72cb9c: movsx ecx, al
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 72cb9f: add esp, 0xc
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 72cba2: cmp ecx, edi
        if (R.cLE) { pc = 178; continue; } // 72cba4: jle 0x72cd26
        pc = 164; continue;
      case 164: // 72cbaa
        R.edx = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72cbaa: mov edx, dword ptr [esp + 0x1d8]
        R.eax = (R.m.u32(((R.edx + 0x57) | 0) >>> 0)) | 0; // 72cbb1: mov eax, dword ptr [edx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72cbb4: test eax, eax
        if (R.zf) { pc = 178; continue; } // 72cbb6: je 0x72cd26
        pc = 165; continue;
      case 165: // 72cbbc
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 72cbbc: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 72cbbe: mov ecx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 72cbc4: cmp dword ptr [ecx + eax*4], 0
        if (R.zf) { pc = 178; continue; } // 72cbc8: je 0x72cd26
        pc = 166; continue;
      case 166: // 72cbce
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72cbce: mov bl, byte ptr [esi + 0x59]
        R.sub(((R.ebx >>> 0) & 0xff), 0xf, 8); // 72cbd1: cmp bl, 0xf
        if (!R.cL) { pc = 170; continue; } // 72cbd4: jge 0x72cc63
        pc = 167; continue;
      case 167: // 72cbda
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 72cbda: movsx edx, byte ptr [esp + 0x13]
        R.edi = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 72cbdf: movsx edi, byte ptr [esi + 0x5b]
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 72cbe3: add edx, 5
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 72cbe6: cmp edi, edx
        if (!R.cL) { pc = 170; continue; } // 72cbe8: jge 0x72cc63
        pc = 168; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_19(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 168: // 72cbea
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72cbea: mov eax, dword ptr [esp + 0x18]
        R.ecx = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 72cbee: movsx ecx, byte ptr [eax + 0x44]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 72cbf2: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 72cbf6: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * -0.1; // 72cbfa: fmul qword ptr [0x969518]
        R.ftol(); // 72cc00: call 0x945640
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72cc05: movsx edx, bl
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 72cc08: sub edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 72cc0a: add edx, edi
        R.push((R.edx >>> 0)); // 72cc0c: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72cc0d: call 0x90cfc0
        R.push(0x32); // 72cc12: push 0x32
        R.edi = ((R.eax >>> 0)) | 0; // 72cc14: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72cc16: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 72cc1b: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 72cc1e: cmp edi, eax
        if (!R.cL) { pc = 170; continue; } // 72cc20: jge 0x72cc63
        pc = 169; continue;
      case 169: // 72cc22
        R.eax = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72cc22: mov eax, dword ptr [esp + 0x1d8]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 72cc29: mov edx, dword ptr [esi]
        R.push(0x0); // 72cc2b: push 0
        R.m.w32(((R.esp + 0x43) | 0) >>> 0, 0xffffffff); // 72cc2d: mov dword ptr [esp + 0x43], 0xffffffff
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 72cc35: mov ecx, dword ptr [eax]
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 72cc37: lea eax, [esp + 0x34]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 72cc3b: mov dword ptr [esp + 0x38], ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72cc3f: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 72cc43: push eax
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, 0x0); // 72cc44: mov byte ptr [esp + 0x44], 0
        R.m.w8(((R.esp + 0x46) | 0) >>> 0, 0x0); // 72cc49: mov byte ptr [esp + 0x46], 0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 72cc4e: mov dword ptr [esp + 0x38], edx
        R.m.w16(((R.esp + 0x4b) | 0) >>> 0, 0x52); // 72cc52: mov word ptr [esp + 0x4b], 0x52
        R.call(0x733a60, { n: 2, thisEcx: true, calleeClean: true }); // 72cc59: call 0x733a60
        pc = 238; continue; // 72cc5e: jmp 0x72d1f2
      case 170: // 72cc63
        R.ebx = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72cc63: mov ebx, dword ptr [esp + 0x1d8]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 72cc6a: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 72cc6f: mov ecx, dword ptr [ebx + 0x57]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 72cc72: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 72cc74: mov ecx, dword ptr [eax + edx*4]
        R.edi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 72cc77: mov edi, dword ptr [ecx + 8]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 72cc7a: test edi, edi
        if (R.zf) { pc = 178; continue; } // 72cc7c: je 0x72cd26
        pc = 171; continue;
      case 171: // 72cc82
        R.push(0x3); // 72cc82: push 3
        R.push((R.ebx >>> 0)); // 72cc84: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 72cc85: mov ecx, edi
        R.call(0x4a2e10, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 72cc87: call 0x4a2e10
        R.fcom(R.st[0], 0.0); R.fpop(); // 72cc8c: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 72cc92: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 72cc94: test ah, 0x41
        if (R.zf) { pc = 178; continue; } // 72cc97: je 0x72cd26
        pc = 172; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_20(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 172: // 72cc9d
        R.push(0xa); // 72cc9d: push 0xa
        R.push((R.ebx >>> 0)); // 72cc9f: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 72cca0: mov ecx, edi
        R.call(0x4a2e10, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 72cca2: call 0x4a2e10
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 72cca7: fstp qword ptr [esp + 0x28]
        R.push(0x1); // 72ccab: push 1
        R.push((R.ebx >>> 0)); // 72ccad: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 72ccae: mov ecx, edi
        R.call(0x4a2e10, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 72ccb0: call 0x4a2e10
        R.st[0] = R.st[0] * 1.4; // 72ccb5: fmul qword ptr [0x968dc0]
        R.fcom(R.st[0], R.f64(((R.esp + 0x28) | 0))); R.fpop(); // 72ccbb: fcomp qword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 72ccbf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 72ccc1: test ah, 0x41
        if (!R.zf) { pc = 178; continue; } // 72ccc4: jne 0x72cd26
        pc = 173; continue;
      case 173: // 72ccc6
        R.push(0x4); // 72ccc6: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72ccc8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72cccd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72ccd0: test eax, eax
        if (!R.zf) { pc = 178; continue; } // 72ccd2: jne 0x72cd26
        pc = 174; continue;
      case 174: // 72ccd4
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 72ccd4: mov ecx, dword ptr [0xde1d08]
        R.push((R.eax >>> 0)); // 72ccda: push eax
        R.push((R.esi >>> 0)); // 72ccdb: push esi
        R.push((R.ebx >>> 0)); // 72ccdc: push ebx
        R.call(0x8972c0, { n: 3, thisEcx: true, calleeClean: true }); // 72ccdd: call 0x8972c0
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 72cce2: cmp al, 0xff
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72cce4: mov byte ptr [esp + 0x28], al
        if (R.cLE) { pc = 178; continue; } // 72cce8: jle 0x72cd26
        pc = 175; continue;
      case 175: // 72ccea
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 72ccea: cmp al, 0xb
        if (!R.cL) { pc = 178; continue; } // 72ccec: jge 0x72cd26
        pc = 176; continue;
      case 176: // 72ccee
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 72ccee: mov edx, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 72ccf2: mov ecx, dword ptr [0xde1d08]
        R.push(0x0); // 72ccf8: push 0
        R.push((R.edx >>> 0)); // 72ccfa: push edx
        R.push(0x0); // 72ccfb: push 0
        R.push((R.ebx >>> 0)); // 72ccfd: push ebx
        R.call(0x896660, { n: 2, thisEcx: true, calleeClean: true }); // 72ccfe: call 0x896660
        R.ecx = ((R.eax >>> 0)) | 0; // 72cd03: mov ecx, eax
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 72cd05: call 0x5b2ae0
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 72cd0a: test al, 0x40
        if (R.zf) { pc = 178; continue; } // 72cd0c: je 0x72cd26
        pc = 177; continue;
      case 177: // 72cd0e
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 72cd0e: mov ecx, dword ptr [esp + 0x14]
        R.push(0xffffffff); // 72cd12: push -1
        R.push(0x0); // 72cd14: push 0
        R.push(0x0); // 72cd16: push 0
        R.push((R.esi >>> 0)); // 72cd18: push esi
        R.push(0x52); // 72cd19: push 0x52
        R.push((R.ebx >>> 0)); // 72cd1b: push ebx
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 72cd1c: call 0x74b060
        pc = 238; continue; // 72cd21: jmp 0x72d1f2
      default: return pc;
    }
  }
}
function f_72c1f0_21(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 178: // 72cd26
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 72cd26: mov edi, dword ptr [esp + 0x24]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72cd2a: lea ecx, [esp + 0x4c]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 72cd2e: mov eax, dword ptr [edi]
        R.push((R.eax >>> 0)); // 72cd30: push eax
        R.push(0x17); // 72cd31: push 0x17
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cd33: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 72cd38: mov ecx, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 72cd3b: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72cd3e: lea ecx, [esp + 0x4c]
        R.push((R.edx >>> 0)); // 72cd42: push edx
        R.push(0x18); // 72cd43: push 0x18
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cd45: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 72cd4a: mov eax, dword ptr [edi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 72cd4d: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 72cd50: push ecx
        R.push(0x19); // 72cd51: push 0x19
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72cd53: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cd57: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 72cd5c: mov edx, dword ptr [edi + 0xc]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72cd5f: lea ecx, [esp + 0x4c]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 72cd63: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 72cd66: push eax
        R.push(0x1a); // 72cd67: push 0x1a
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cd69: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 72cd6e: mov eax, dword ptr [esp + 0x1c]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 72cd72: cmp eax, -1
        if (R.cLE) { pc = 181; continue; } // 72cd75: jle 0x72cd92
        pc = 179; continue;
      case 179: // 72cd77
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 72cd77: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 72cd7a: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 72cd7d: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 72cd80: mov eax, dword ptr [0xae23bc]
        R.eax = (R.m.u32(((R.eax + R.edx * 2 + 0x39) | 0) >>> 0)) | 0; // 72cd85: mov eax, dword ptr [eax + edx*2 + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72cd89: test eax, eax
        if (R.zf) { pc = 181; continue; } // 72cd8b: je 0x72cd92
        pc = 180; continue;
      case 180: // 72cd8d
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 72cd8d: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 72cd8f: push ecx
        pc = 182; continue; // 72cd90: jmp 0x72cd94
      case 181: // 72cd92
        R.push(0xffffffff); // 72cd92: push -1
        pc = 182; continue;
      case 182: // 72cd94
        R.push(0x1b); // 72cd94: push 0x1b
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72cd96: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cd9a: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72cd9f: mov edx, dword ptr [esp + 0x1d8]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 72cda6: mov eax, dword ptr [edx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72cda9: test eax, eax
        if (R.zf) { pc = 184; continue; } // 72cdab: je 0x72cdc3
        pc = 183; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_22(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 183: // 72cdad
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 72cdad: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xb74430) | 0) >>> 0)) | 0; // 72cdaf: mov ecx, dword ptr [0xb74430]
        R.push((R.eax >>> 0)); // 72cdb5: push eax
        R.ebx = ((R.edx >>> 0)) | 0; // 72cdb6: mov ebx, edx
        R.push((R.ebp >>> 0)); // 72cdb8: push ebp
        R.push((R.ebx >>> 0)); // 72cdb9: push ebx
        R.call(0x7dab90, { n: 3, thisEcx: false, calleeClean: true }); // 72cdba: call 0x7dab90
        R.ebp = ((R.eax >>> 0)) | 0; // 72cdbf: mov ebp, eax
        pc = 185; continue; // 72cdc1: jmp 0x72cde2
      case 184: // 72cdc3
        R.ecx = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72cdc3: mov ecx, dword ptr [esp + 0x1d8]
        R.push(0xffffffff); // 72cdca: push -1
        R.push((R.ebp >>> 0)); // 72cdcc: push ebp
        R.push((R.ecx >>> 0)); // 72cdcd: push ecx
        R.ecx = (R.m.u32(((0xb74430) | 0) >>> 0)) | 0; // 72cdce: mov ecx, dword ptr [0xb74430]
        R.call(0x7dab90, { n: 3, thisEcx: false, calleeClean: true }); // 72cdd4: call 0x7dab90
        R.ebx = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72cdd9: mov ebx, dword ptr [esp + 0x1d8]
        R.ebp = ((R.eax >>> 0)) | 0; // 72cde0: mov ebp, eax
        pc = 185; continue;
      case 185: // 72cde2
        R.edi = (R.m.u32(((R.esp + 0x1e0) | 0) >>> 0)) | 0; // 72cde2: mov edi, dword ptr [esp + 0x1e0]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 72cde9: test edi, edi
        if (R.zf) { pc = 198; continue; } // 72cdeb: je 0x72cefc
        pc = 186; continue;
      case 186: // 72cdf1
        R.sub(R.m.u16(((R.esp + 0x1dc) | 0) >>> 0), 0x13, 16); // 72cdf1: cmp word ptr [esp + 0x1dc], 0x13
        if (R.zf) { pc = 198; continue; } // 72cdfa: je 0x72cefc
        pc = 187; continue;
      case 187: // 72ce00
        R.push(0x1); // 72ce00: push 1
        R.push(0x1c); // 72ce02: push 0x1c
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72ce04: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72ce08: call 0x785790
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 72ce0d: lea edx, [esp + 0x12c]
        R.push((R.edx >>> 0)); // 72ce14: push edx
        R.push((R.ebx >>> 0)); // 72ce15: push ebx
        R.push((R.edi >>> 0)); // 72ce16: push edi
        R.call(0x7e4750, { n: 3, thisEcx: false, calleeClean: false }); // 72ce17: call 0x7e4750
        R.eax = (((R.esp + 0x1e) | 0)) | 0; // 72ce1c: lea eax, [esp + 0x1e]
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 72ce20: lea ecx, [esp + 0x58]
        R.push((R.eax >>> 0)); // 72ce24: push eax
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 72ce25: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 72ce2c: push ecx
        R.push((R.edx >>> 0)); // 72ce2d: push edx
        R.m.w8(((R.esp + 0x2a) | 0) >>> 0, 0x1d); // 72ce2e: mov byte ptr [esp + 0x2a], 0x1d
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 72ce33: call 0x7e4de0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72ce38: mov al, byte ptr [edi + 0x49]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 72ce3b: add esp, 0x18
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 72ce3e: cmp al, 0xff
        if (!R.zf) { pc = 189; continue; } // 72ce40: jne 0x72ce52
        pc = 188; continue;
      case 188: // 72ce42
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72ce42: mov al, byte ptr [esp + 0x12]
        R.push(0x0); // 72ce46: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72ce48: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72ce4a: inc al
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72ce4c: mov byte ptr [esp + 0x16], al
        pc = 196; continue; // 72ce50: jmp 0x72ce91
      default: return pc;
    }
  }
}
function f_72c1f0_23(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 189: // 72ce52
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72ce52: mov cl, byte ptr [edi + 0x4a]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 72ce55: cmp al, cl
        if (R.cLE) { pc = 192; continue; } // 72ce57: jle 0x72ce70
        pc = 190; continue;
      case 190: // 72ce59
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 72ce59: mov eax, dword ptr [edi + 0x1c]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 72ce5c: cmp eax, ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72ce5e: mov al, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72ce62: mov cl, al
        if (!R.zf) { pc = 195; continue; } // 72ce64: jne 0x72ce89
        pc = 191; continue;
      case 191: // 72ce66
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72ce66: inc al
        R.push(0x1); // 72ce68: push 1
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72ce6a: mov byte ptr [esp + 0x16], al
        pc = 196; continue; // 72ce6e: jmp 0x72ce91
      case 192: // 72ce70
        if (!R.cL) { pc = 197; continue; } // 72ce70: jge 0x72ce9b
        pc = 193; continue;
      case 193: // 72ce72
        R.eax = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 72ce72: mov eax, dword ptr [edi + 0x20]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 72ce75: cmp eax, ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72ce77: mov al, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72ce7b: mov cl, al
        if (!R.zf) { pc = 195; continue; } // 72ce7d: jne 0x72ce89
        pc = 194; continue;
      case 194: // 72ce7f
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72ce7f: inc al
        R.push(0x1); // 72ce81: push 1
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72ce83: mov byte ptr [esp + 0x16], al
        pc = 196; continue; // 72ce87: jmp 0x72ce91
      case 195: // 72ce89
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72ce89: inc al
        R.push(0x2); // 72ce8b: push 2
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72ce8d: mov byte ptr [esp + 0x16], al
        pc = 196; continue;
      case 196: // 72ce91
        R.push((R.ecx >>> 0)); // 72ce91: push ecx
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72ce92: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72ce96: call 0x785790
        pc = 197; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_24(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 197: // 72ce9b
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72ce9b: mov al, byte ptr [esp + 0x12]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72ce9f: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72cea1: inc al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72cea3: mov byte ptr [esp + 0x12], al
        R.eax = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72cea7: mov eax, dword ptr [esp + 0x1d8]
        R.push((R.eax >>> 0)); // 72ceae: push eax
        R.push((R.esi >>> 0)); // 72ceaf: push esi
        R.call(0x546ab0, { n: 2, thisEcx: false, calleeClean: false }); // 72ceb0: call 0x546ab0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 72ceb5: add esp, 8
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72ceb8: lea ecx, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 72cebc: push eax
        R.push((R.ebx >>> 0)); // 72cebd: push ebx
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cebe: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72cec3: mov al, byte ptr [esp + 0x12]
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 72cec7: mov ecx, dword ptr [esi + 0x61]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72ceca: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72cecc: inc al
        R.push((R.ecx >>> 0)); // 72cece: push ecx
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72cecf: mov byte ptr [esp + 0x16], al
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 72ced3: call 0x5b7d20
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 72ced8: movsx edx, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72cedb: add esp, 4
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72cede: lea ecx, [esp + 0x4c]
        R.push((R.edx >>> 0)); // 72cee2: push edx
        R.push((R.ebx >>> 0)); // 72cee3: push ebx
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cee4: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72cee9: mov al, byte ptr [esp + 0x12]
        R.push((R.ebp >>> 0)); // 72ceed: push ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72ceee: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72cef0: inc al
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72cef2: mov byte ptr [esp + 0x16], al
        R.push((R.ecx >>> 0)); // 72cef6: push ecx
        pc = 212; continue; // 72cef7: jmp 0x72d057
      default: return pc;
    }
  }
}
function f_72c1f0_25(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 198: // 72cefc
        R.push(0x0); // 72cefc: push 0
        R.push(0x1c); // 72cefe: push 0x1c
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72cf00: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cf04: call 0x785790
        R.edi = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72cf09: mov edi, dword ptr [esp + 0x1d8]
        R.push((R.edi >>> 0)); // 72cf10: push edi
        R.push((R.esi >>> 0)); // 72cf11: push esi
        R.call(0x546ab0, { n: 2, thisEcx: false, calleeClean: false }); // 72cf12: call 0x546ab0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 72cf17: add esp, 8
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72cf1a: lea ecx, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 72cf1e: push eax
        R.push(0x1d); // 72cf1f: push 0x1d
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cf21: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 72cf26: mov eax, dword ptr [esi + 0x61]
        R.push((R.eax >>> 0)); // 72cf29: push eax
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 72cf2a: call 0x5b7d20
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 72cf2f: movsx ecx, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72cf32: add esp, 4
        R.push((R.ecx >>> 0)); // 72cf35: push ecx
        R.push(0x1e); // 72cf36: push 0x1e
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72cf38: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cf3c: call 0x785790
        R.push((R.ebp >>> 0)); // 72cf41: push ebp
        R.push(0x1f); // 72cf42: push 0x1f
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72cf44: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cf48: call 0x785790
        R.push((R.esi >>> 0)); // 72cf4d: push esi
        R.call(0x5481a0, { n: 1, thisEcx: true, calleeClean: false }); // 72cf4e: call 0x5481a0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72cf53: add esp, 4
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72cf56: lea ecx, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 72cf5a: push eax
        R.push(0x20); // 72cf5b: push 0x20
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cf5d: call 0x785790
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72cf62: xor bl, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72cf64: xor al, al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72cf66: mov byte ptr [esp + 0x12], al
        pc = 199; continue;
      case 199: // 72cf6a
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72cf6a: movsx edx, al
        R.eax = (R.m.u32(((R.edi + R.edx * 4 + 0xd7) | 0) >>> 0)) | 0; // 72cf6d: mov eax, dword ptr [edi + edx*4 + 0xd7]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72cf74: test eax, eax
        if (R.zf) { pc = 202; continue; } // 72cf76: je 0x72cf8a
        pc = 200; continue;
      case 200: // 72cf78
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 72cf78: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 72cf7e: push esi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 72cf7f: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 72cf84: cmp al, 2
        if (!R.zf) { pc = 202; continue; } // 72cf86: jne 0x72cf8a
        pc = 201; continue;
      case 201: // 72cf88
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72cf88: inc bl
        pc = 202; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_26(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 202: // 72cf8a
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72cf8a: mov al, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72cf8e: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 72cf90: cmp al, 0x32
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72cf92: mov byte ptr [esp + 0x12], al
        if (R.cL) { pc = 199; continue; } // 72cf96: jl 0x72cf6a
        pc = 203; continue;
      case 203: // 72cf98
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72cf98: movsx eax, bl
        R.push((R.eax >>> 0)); // 72cf9b: push eax
        R.push(0x21); // 72cf9c: push 0x21
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72cf9e: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cfa2: call 0x785790
        R.push(0x0); // 72cfa7: push 0
        R.push(0x0); // 72cfa9: push 0
        R.push(0x1); // 72cfab: push 1
        R.push(0x0); // 72cfad: push 0
        R.push((R.edi >>> 0)); // 72cfaf: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72cfb0: xor bl, bl
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 72cfb2: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 72cfb7: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72cfba: test eax, eax
        if (!R.zf) { pc = 208; continue; } // 72cfbc: jne 0x72cfd7
        pc = 204; continue;
      case 204: // 72cfbe
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 72cfbe: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72cfc4: test eax, eax
        if (R.zf) { pc = 208; continue; } // 72cfc6: je 0x72cfd7
        pc = 205; continue;
      case 205: // 72cfc8
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 72cfc8: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72cfcb: test eax, eax
        if (R.zf) { pc = 208; continue; } // 72cfcd: je 0x72cfd7
        pc = 206; continue;
      case 206: // 72cfcf
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), 0xa, 8); // 72cfcf: cmp byte ptr [eax + 0x19], 0xa
        if (!R.cL) { pc = 208; continue; } // 72cfd3: jge 0x72cfd7
        pc = 207; continue;
      case 207: // 72cfd5
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 72cfd5: mov bl, 1
        pc = 208; continue;
      case 208: // 72cfd7
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72cfd7: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 72cfda: push ecx
        R.push(0x22); // 72cfdb: push 0x22
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72cfdd: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cfe1: call 0x785790
        R.edi = (R.m.u32(((R.esp + 0x1e4) | 0) >>> 0)) | 0; // 72cfe6: mov edi, dword ptr [esp + 0x1e4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 72cfed: test edi, edi
        if (R.zf) { pc = 210; continue; } // 72cfef: je 0x72d02c
        pc = 209; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_27(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 209: // 72cff1
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 72cff1: mov edx, dword ptr [edi]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72cff3: lea ecx, [esp + 0x4c]
        R.push((R.edx >>> 0)); // 72cff7: push edx
        R.push(0x23); // 72cff8: push 0x23
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72cffa: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 72cfff: mov eax, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 72d002: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 72d005: push ecx
        R.push(0x24); // 72d006: push 0x24
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72d008: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72d00c: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 72d011: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 72d014: lea ecx, [esp + 0x4c]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 72d018: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 72d01b: push eax
        R.push(0x25); // 72d01c: push 0x25
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72d01e: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 72d023: mov ecx, dword ptr [edi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 72d026: mov edx, dword ptr [ecx + 0x33]
        R.push((R.edx >>> 0)); // 72d029: push edx
        pc = 211; continue; // 72d02a: jmp 0x72d055
      case 210: // 72d02c
        R.push(0xffffffff); // 72d02c: push -1
        R.push(0x23); // 72d02e: push 0x23
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72d030: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72d034: call 0x785790
        R.push(0xffffffff); // 72d039: push -1
        R.push(0x24); // 72d03b: push 0x24
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72d03d: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72d041: call 0x785790
        R.push(0xffffffff); // 72d046: push -1
        R.push(0x25); // 72d048: push 0x25
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72d04a: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72d04e: call 0x785790
        R.push(0xffffffff); // 72d053: push -1
        pc = 211; continue;
      case 211: // 72d055
        R.push(0x26); // 72d055: push 0x26
        pc = 212; continue;
      case 212: // 72d057
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 72d057: lea ecx, [esp + 0x54]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72d05b: call 0x785790
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 72d060: mov ecx, dword ptr [0xde1f54]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 72d066: test ecx, ecx
        if (R.zf) { pc = 214; continue; } // 72d068: je 0x72d083
        pc = 213; continue;
      case 213: // 72d06a
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 72d06a: lea eax, [esp + 0x14c]
        R.push(0x1e); // 72d071: push 0x1e
        R.push((R.eax >>> 0)); // 72d073: push eax
        R.push(0x2da); // 72d074: push 0x2da
        R.push((R.esi >>> 0)); // 72d079: push esi
        R.call(0x8d1da0, { n: 4, thisEcx: true, calleeClean: true }); // 72d07a: call 0x8d1da0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72d07f: mov bl, al
        pc = 215; continue; // 72d081: jmp 0x72d085
      case 214: // 72d083
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72d083: xor bl, bl
        pc = 215; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_28(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 215: // 72d085
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72d085: xor al, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 72d087: test bl, bl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72d089: mov byte ptr [esp + 0x12], al
        if (R.cLE) { pc = 217; continue; } // 72d08d: jle 0x72d0b8
        pc = 216; continue;
      case 216: // 72d08f
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72d08f: movsx ecx, al
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 72d092: lea eax, [esp + 0x4c]
        R.edx = (R.m.u32(((R.esp + R.ecx * 4 + 0x14c) | 0) >>> 0)) | 0; // 72d096: mov edx, dword ptr [esp + ecx*4 + 0x14c]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 72d09d: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 72d0a3: push edx
        R.push((R.eax >>> 0)); // 72d0a4: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 72d0a5: call 0x7861e0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72d0aa: mov al, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72d0ae: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 72d0b0: cmp al, bl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72d0b2: mov byte ptr [esp + 0x12], al
        if (R.cL) { pc = 216; continue; } // 72d0b6: jl 0x72d08f
        pc = 217; continue;
      case 217: // 72d0b8
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 72d0b8: mov ecx, dword ptr [esp + 0x20]
        R.ebp = (R.m.u32(((R.esp + 0x1dc) | 0) >>> 0)) | 0; // 72d0bc: mov ebp, dword ptr [esp + 0x1dc]
        R.edx = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72d0c3: mov edx, dword ptr [esp + 0x1d8]
        R.push((R.ecx >>> 0)); // 72d0ca: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72d0cb: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ebp >>> 0)); // 72d0cf: push ebp
        R.push(0xbd0); // 72d0d0: push 0xbd0
        R.push((R.edx >>> 0)); // 72d0d5: push edx
        R.push((R.esi >>> 0)); // 72d0d6: push esi
        R.call(0x757a50, { n: 5, thisEcx: true, calleeClean: true }); // 72d0d7: call 0x757a50
        R.sub(((R.ebp >>> 0) & 0xffff), 0x13, 16); // 72d0dc: cmp bp, 0x13
        if (R.zf) { pc = 219; continue; } // 72d0e0: je 0x72d0fc
        pc = 218; continue;
      case 218: // 72d0e2
        R.eax = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 72d0e2: movsx eax, byte ptr [esi + 0x5a]
        R.push((R.eax >>> 0)); // 72d0e6: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72d0e7: call 0x90cfc0
        R.push(0x5); // 72d0ec: push 5
        R.edi = ((R.eax >>> 0)) | 0; // 72d0ee: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72d0f0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 72d0f5: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 72d0f8: cmp edi, eax
        if (R.cL) { pc = 221; continue; } // 72d0fa: jl 0x72d115
        pc = 219; continue;
      case 219: // 72d0fc
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72d0fc: mov ebx, dword ptr [esp + 0x18]
        R.edx = (0xffffffba) | 0; // 72d100: mov edx, 0xffffffba
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 72d105: movsx ecx, byte ptr [esi + 0x5b]
        R.eax = (((R.m.u8(((R.ebx + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 72d109: movsx eax, byte ptr [ebx + 0x44]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 72d10d: sub edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 72d10f: cmp eax, edx
        if (!R.cL) { pc = 223; continue; } // 72d111: jge 0x72d127
        pc = 220; continue;
      case 220: // 72d113
        pc = 222; continue; // 72d113: jmp 0x72d119
      case 221: // 72d115
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72d115: mov ebx, dword ptr [esp + 0x18]
        pc = 222; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_29(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 222: // 72d119
        R.push(0x0); // 72d119: push 0
        R.push(0x40000); // 72d11b: push 0x40000
        R.ecx = ((R.ebx >>> 0)) | 0; // 72d120: mov ecx, ebx
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 72d122: call 0x867700
        pc = 223; continue;
      case 223: // 72d127
        R.ecx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 72d127: movsx ecx, byte ptr [esi + 0x5a]
        R.ecx = (R.sub((R.ecx >>> 0), 0x1e, 32)) | 0; // 72d12b: sub ecx, 0x1e
        R.push((R.ecx >>> 0)); // 72d12e: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72d12f: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72d134: mov cl, byte ptr [ebx + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72d137: add esp, 4
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72d13a: movsx edx, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72d13d: movsx edi, cl
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 72d140: add edx, edi
        R.sub((R.edx >>> 0), 0x64, 32); // 72d142: cmp edx, 0x64
        if (R.cLE) { pc = 225; continue; } // 72d145: jle 0x72d14d
        pc = 224; continue;
      case 224: // 72d147
        R.m.w8(((R.ebx + 0x44) | 0) >>> 0, 0x64); // 72d147: mov byte ptr [ebx + 0x44], 0x64
        pc = 228; continue; // 72d14b: jmp 0x72d15d
      case 225: // 72d14d
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 72d14d: cmp edx, -0x64
        if (!R.cL) { pc = 227; continue; } // 72d150: jge 0x72d158
        pc = 226; continue;
      case 226: // 72d152
        R.m.w8(((R.ebx + 0x44) | 0) >>> 0, 0x9c); // 72d152: mov byte ptr [ebx + 0x44], 0x9c
        pc = 228; continue; // 72d156: jmp 0x72d15d
      case 227: // 72d158
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72d158: add al, cl
        R.m.w8(((R.ebx + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72d15a: mov byte ptr [ebx + 0x44], al
        pc = 228; continue;
      case 228: // 72d15d
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1e, 16); // 72d15d: cmp bp, 0x1e
        if (R.zf) { pc = 235; continue; } // 72d161: je 0x72d1ae
        pc = 229; continue;
      case 229: // 72d163
        R.sub(((R.ebp >>> 0) & 0xffff), 0x20, 16); // 72d163: cmp bp, 0x20
        if (R.zf) { pc = 235; continue; } // 72d167: je 0x72d1ae
        pc = 230; continue;
      case 230: // 72d169
        R.eax = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72d169: mov eax, dword ptr [esp + 0x1d8]
        R.edi = (R.m.u32(((R.eax + 0xbf) | 0) >>> 0)) | 0; // 72d170: mov edi, dword ptr [eax + 0xbf]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 72d176: test edi, edi
        if (R.zf) { pc = 236; continue; } // 72d178: je 0x72d1c5
        pc = 231; continue;
      case 231: // 72d17a
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 72d17a: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72d17d: test eax, eax
        if (R.zf) { pc = 236; continue; } // 72d17f: je 0x72d1c5
        pc = 232; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_30(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 232: // 72d181
        R.push(0x96); // 72d181: push 0x96
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72d186: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 72d18b: mov ecx, dword ptr [edi + 0x69]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72d18e: add esp, 4
        R.edx = (((R.m.u8(((R.ecx + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 72d191: movsx edx, byte ptr [ecx + 0x16]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 72d195: cmp edx, eax
        if (R.cLE) { pc = 236; continue; } // 72d197: jle 0x72d1c5
        pc = 233; continue;
      case 233: // 72d199
        R.eax = (R.m.u32(((R.ebx + 0x45) | 0) >>> 0)) | 0; // 72d199: mov eax, dword ptr [ebx + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72d19c: test eax, eax
        if (R.zf) { pc = 236; continue; } // 72d19e: je 0x72d1c5
        pc = 234; continue;
      case 234: // 72d1a0
        R.push(0x1); // 72d1a0: push 1
        R.push((R.esi >>> 0)); // 72d1a2: push esi
        R.push((R.edi >>> 0)); // 72d1a3: push edi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 72d1a4: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 72d1a9: add esp, 0xc
        pc = 236; continue; // 72d1ac: jmp 0x72d1c5
      case 235: // 72d1ae
        R.eax = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72d1ae: mov eax, dword ptr [esp + 0x1d8]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 72d1b5: mov ecx, dword ptr [esp + 0x14]
        R.push(0xffffffff); // 72d1b9: push -1
        R.push(0x0); // 72d1bb: push 0
        R.push((R.eax >>> 0)); // 72d1bd: push eax
        R.push((R.esi >>> 0)); // 72d1be: push esi
        R.push((R.ebp >>> 0)); // 72d1bf: push ebp
        R.call(0x755340, { n: 5, thisEcx: false, calleeClean: true }); // 72d1c0: call 0x755340
        pc = 236; continue;
      case 236: // 72d1c5
        R.edi = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 72d1c5: mov edi, dword ptr [esp + 0x1d8]
        R.push(0x0); // 72d1cc: push 0
        R.push(0x0); // 72d1ce: push 0
        R.push(0x1); // 72d1d0: push 1
        R.push(0x0); // 72d1d2: push 0
        R.push((R.edi >>> 0)); // 72d1d4: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 72d1d5: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 72d1da: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72d1dd: test eax, eax
        if (!R.zf) { pc = 238; continue; } // 72d1df: jne 0x72d1f2
        pc = 237; continue;
      case 237: // 72d1e1
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 72d1e1: mov ecx, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 72d1e5: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72d1e6: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ebp >>> 0)); // 72d1ea: push ebp
        R.push((R.edi >>> 0)); // 72d1eb: push edi
        R.push((R.esi >>> 0)); // 72d1ec: push esi
        R.call(0x741020, { n: 4, thisEcx: true, calleeClean: true }); // 72d1ed: call 0x741020
        pc = 238; continue;
      default: return pc;
    }
  }
}
function f_72c1f0_31(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 238: // 72d1f2
        R.ecx = (R.m.u32(((R.esp + 0x1c4) | 0) >>> 0)) | 0; // 72d1f2: mov ecx, dword ptr [esp + 0x1c4]
        R.edi = (R.pop()) | 0; // 72d1f9: pop edi
        R.esi = (R.pop()) | 0; // 72d1fa: pop esi
        R.ebp = (R.pop()) | 0; // 72d1fb: pop ebp
        R.ebx = (R.pop()) | 0; // 72d1fc: pop ebx
        /* fs */ // 72d1fd: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c0, 32)) | 0; // 72d204: add esp, 0x1c0
        R.rv = R.ret(5); return -1; // 72d20a: ret 0x14
      default: return pc;
    }
  }
}
export function f_72c1f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 239) throw new Error(`f_72c1f0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_72c1f0_0(R, pc); break;
      case 1: np = f_72c1f0_1(R, pc); break;
      case 2: np = f_72c1f0_2(R, pc); break;
      case 3: np = f_72c1f0_3(R, pc); break;
      case 4: np = f_72c1f0_4(R, pc); break;
      case 5: np = f_72c1f0_5(R, pc); break;
      case 6: np = f_72c1f0_6(R, pc); break;
      case 7: np = f_72c1f0_7(R, pc); break;
      case 8: np = f_72c1f0_8(R, pc); break;
      case 9: np = f_72c1f0_9(R, pc); break;
      case 10: np = f_72c1f0_10(R, pc); break;
      case 11: np = f_72c1f0_11(R, pc); break;
      case 12: np = f_72c1f0_12(R, pc); break;
      case 13: np = f_72c1f0_13(R, pc); break;
      case 14: np = f_72c1f0_14(R, pc); break;
      case 15: np = f_72c1f0_15(R, pc); break;
      case 16: np = f_72c1f0_16(R, pc); break;
      case 17: np = f_72c1f0_17(R, pc); break;
      case 18: np = f_72c1f0_18(R, pc); break;
      case 19: np = f_72c1f0_19(R, pc); break;
      case 20: np = f_72c1f0_20(R, pc); break;
      case 21: np = f_72c1f0_21(R, pc); break;
      case 22: np = f_72c1f0_22(R, pc); break;
      case 23: np = f_72c1f0_23(R, pc); break;
      case 24: np = f_72c1f0_24(R, pc); break;
      case 25: np = f_72c1f0_25(R, pc); break;
      case 26: np = f_72c1f0_26(R, pc); break;
      case 27: np = f_72c1f0_27(R, pc); break;
      case 28: np = f_72c1f0_28(R, pc); break;
      case 29: np = f_72c1f0_29(R, pc); break;
      case 30: np = f_72c1f0_30(R, pc); break;
      case 31: np = f_72c1f0_31(R, pc); break;
      default: throw new Error(`f_72c1f0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_72c1f0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_72c1f0.shared = true;
