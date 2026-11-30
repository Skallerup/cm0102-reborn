// 0x741020 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2e10=2tcf, 4cf5a0=1c, 53b900=1, 544710=3, 547790=2, 5477d0=2, 547810=2, 547840=2, 547af0=3, 547c50=2, 56a100=4tc, 72bbf0=3c, 736c00=7tc, 738340=5c, 7386f0=6c, 866f60=0t, 867560=1tc, 8676d0=1tc, 8676f0=0t, 867700=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';
import { ROT } from './x86';

const RO_741f20_1u = [0x0, 0x0, 0x0, 0x1, 0x1, 0x0, 0x0, 0x2, 0x2, 0x0, 0x2, 0x0, 0x1, 0x0, 0x0, 0x0, 0x1, 0x0, 0x0, 0x0, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x1, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x6a, 0xff, 0x68, 0x5b, 0xd7, 0x95, 0x0, 0x64, 0xa1, 0x0, 0x0, 0x0, 0x0, 0x50, 0x64, 0x89, 0x25, 0x0, 0x0, 0x0, 0x0, 0x81, 0xec, 0xf0, 0x2, 0x0, 0x0, 0x56, 0x33, 0xf6, 0x56, 0x56, 0x8d, 0x4c, 0x24, 0x1c, 0xe8, 0x67, 0x9c, 0x3, 0x0, 0x8b, 0x84, 0x24, 0x4, 0x3, 0x0, 0x0, 0x89, 0xb4, 0x24, 0xfc, 0x2, 0x0, 0x0, 0x3b, 0xc6, 0xc7, 0x44, 0x24, 0x4, 0xff, 0xff, 0xff, 0xff, 0x75, 0x35, 0x8d, 0x84, 0x24, 0xf4, 0x0, 0x0, 0x0, 0x8d, 0x8c, 0x24, 0xf4, 0x1, 0x0, 0x0, 0x50, 0x51, 0x56, 0x56, 0x68, 0xec, 0x7b, 0xa1, 0x0, 0xe8, 0x50, 0x2d, 0x20, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x94, 0x24, 0xf4, 0x0, 0x0, 0x0, 0x8d, 0x84, 0x24, 0xf4, 0x1, 0x0, 0x0, 0x68, 0x7c, 0x3b, 0x0, 0x0, 0x52, 0xeb, 0x50, 0x8b, 0x94, 0x24, 0x8, 0x3, 0x0, 0x0, 0x8d, 0x4c, 0x24, 0x14, 0x51, 0x8b, 0xd, 0x1c, 0x43, 0xb7, 0x0, 0x52, 0x50, 0xe8, 0x8f, 0x4b, 0x4, 0x0, 0x85, 0xc0, 0x75, 0x78, 0x8d, 0x84, 0x24, 0xf4, 0x1, 0x0, 0x0, 0x8d, 0x8c, 0x24, 0xf4, 0x0, 0x0, 0x0, 0x50, 0x51, 0x56, 0x56, 0x68, 0xec, 0x7b, 0xa1, 0x0, 0xe8, 0xfe, 0x2c, 0x20, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x94, 0x24, 0xf4, 0x1, 0x0, 0x0, 0x8d, 0x84, 0x24, 0xf4, 0x0, 0x0, 0x0, 0x68, 0x83, 0x3b, 0x0, 0x0, 0x52, 0x50, 0xe8, 0x12, 0xb1, 0x1c, 0x0, 0x50, 0x68];

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x741020, 0x741043, 0x74104f, 0x741061, 0x74106c, 0x741084, 0x741091, 0x74109c, 0x7410ae, 0x7410bb, 0x7410d4, 0x7410e5, 0x741104, 0x741108, 0x741118, 0x741120, 0x74112e, 0x74113a, 0x741141, 0x741148, 0x741179, 0x741180, 0x741187, 0x74118e, 0x741191, 0x7411c7, 0x7411d9, 0x7411df, 0x7411f1, 0x741201, 0x741237, 0x74123d, 0x741242, 0x741259, 0x741260, 0x741266, 0x74126d, 0x741270, 0x74127f, 0x741290, 0x7412a5, 0x7412ae, 0x7412b6, 0x7412d0, 0x7412e0, 0x7412e7, 0x7412f7, 0x7412fa, 0x741301, 0x741311, 0x741314, 0x74131e, 0x74132e, 0x741334, 0x741354, 0x74135b, 0x741374, 0x741377, 0x74138c, 0x7413b0, 0x7413be, 0x7413cd, 0x7413f3, 0x7413fa, 0x7413fe, 0x741417, 0x74141e, 0x741424, 0x74142b, 0x74142e, 0x741438, 0x741449, 0x741450, 0x741460, 0x741463, 0x74146a, 0x74147a, 0x74147d, 0x741498, 0x7414aa, 0x7414b4, 0x7414c9, 0x7414dd, 0x7414f3, 0x7414fd, 0x741509, 0x74150c, 0x741517, 0x741521, 0x741530, 0x741534, 0x74153b, 0x741547, 0x741554, 0x741568, 0x74156e, 0x741578, 0x741586, 0x741595, 0x7415a5, 0x7415d7, 0x7415de, 0x7415e5, 0x7415ec, 0x7415ef, 0x74160f, 0x741621, 0x741653, 0x74165a, 0x741661, 0x741668, 0x74166b, 0x741689, 0x7416a0, 0x7416a7, 0x7416ad, 0x7416b4, 0x7416b7, 0x7416ba, 0x7416ce, 0x7416eb, 0x7416ff, 0x74171a, 0x741731, 0x741738, 0x74173e, 0x741745, 0x741748, 0x74174b, 0x74175e, 0x741784, 0x74178b, 0x74179b, 0x74179e, 0x7417b0, 0x7417b8, 0x7417c3, 0x7417ce, 0x7417e0, 0x7417f0, 0x7417fe, 0x741800, 0x741804, 0x74181e, 0x741838, 0x74183c, 0x741842, 0x741845, 0x741857, 0x741861, 0x741873, 0x741885, 0x741895, 0x7418c7, 0x7418ce, 0x7418d5, 0x7418dc, 0x7418df, 0x7418fe, 0x741910, 0x741941, 0x741948, 0x74194f, 0x741956, 0x741959, 0x741976, 0x74198d, 0x741994, 0x74199a, 0x7419a1, 0x7419a4, 0x7419a7, 0x7419bb, 0x7419d8, 0x7419ec, 0x741a07, 0x741a1e, 0x741a25, 0x741a2b, 0x741a32, 0x741a35, 0x741a38, 0x741a49, 0x741a6f, 0x741a76, 0x741a86, 0x741a89, 0x741aad, 0x741abb, 0x741ac2, 0x741ac7, 0x741acb, 0x741ad2, 0x741ade, 0x741af0, 0x741af6, 0x741b06, 0x741b0a, 0x741b20, 0x741b21, 0x741b29, 0x741b43, 0x741b4d, 0x741b57, 0x741b61, 0x741b68, 0x741b7a, 0x741b8b, 0x741b9f, 0x741bbd, 0x741bdf, 0x741bf1, 0x741bf9, 0x741c08, 0x741c0f, 0x741c14, 0x741c33, 0x741c4e, 0x741c65, 0x741c7d, 0x741c82, 0x741caf, 0x741cbd, 0x741cc0, 0x741cc7, 0x741cec, 0x741cf8, 0x741d07, 0x741d16, 0x741d22, 0x741d2e, 0x741d39, 0x741d42, 0x741d4b, 0x741d59, 0x741d66, 0x741d72, 0x741d77, 0x741d80, 0x741d8f, 0x741d9a, 0x741da4, 0x741db5, 0x741dce, 0x741ddc, 0x741deb, 0x741dfa, 0x741e09, 0x741e15, 0x741e1d, 0x741e2b, 0x741e36, 0x741e3f, 0x741e44, 0x741e4e, 0x741e56, 0x741e5e, 0x741e64, 0x741e73, 0x741e7a, 0x741e80, 0x741e8b, 0x741ea0, 0x741eae, 0x741eb2, 0x741eb4, 0x741eb8, 0x741ec3, 0x741eec, 0x741f07]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 20, 20, 20, 20, 21, 21, 21, 21, 21, 21, 21, 21, 22, 22, 22, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 24, 24, 24, 24, 24, 25, 25, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 31, 31, 31]);
function f_741020_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 741020
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 741020: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 741023: push ebx
        R.push((R.ebp >>> 0)); // 741024: push ebp
        R.push((R.esi >>> 0)); // 741025: push esi
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741026: mov esi, dword ptr [esp + 0x24]
        R.push((R.edi >>> 0)); // 74102a: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 74102b: xor edi, edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 74102d: test esi, esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 74102f: mov ebp, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 741031: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3fe00000); // 741035: mov dword ptr [esp + 0x1c], 0x3fe00000
        if (R.zf) { pc = 269; continue; } // 74103d: je 0x741f07
        pc = 1; continue;
      case 1: // 741043
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741043: mov ecx, dword ptr [esp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 741047: test ecx, ecx
        if (R.zf) { pc = 269; continue; } // 741049: je 0x741f07
        pc = 2; continue;
      case 2: // 74104f
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 74104f: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741055: test eax, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 741057: mov dword ptr [esp + 0x14], eax
        if (R.zf) { pc = 269; continue; } // 74105b: je 0x741f07
        pc = 3; continue;
      case 3: // 741061
        R.edx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 741061: mov edx, dword ptr [eax + 0x69]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 741064: test edx, edx
        if (R.zf) { pc = 269; continue; } // 741066: je 0x741f07
        pc = 4; continue;
      case 4: // 74106c
        R.push((R.ecx >>> 0)); // 74106c: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 74106d: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 741073: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741078: test eax, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 74107a: mov dword ptr [esp + 0x28], eax
        if (R.zf) { pc = 269; continue; } // 74107e: je 0x741f07
        pc = 5; continue;
      case 5: // 741084
        R.push((R.esi >>> 0)); // 741084: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 741085: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74108a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74108d: test eax, eax
        if (!R.zf) { pc = 8; continue; } // 74108f: jne 0x7410ae
        pc = 6; continue;
      case 6: // 741091
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 741091: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741094: test eax, eax
        if (R.zf) { pc = 269; continue; } // 741096: je 0x741f07
        pc = 7; continue;
      case 7: // 74109c
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 74109c: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 74109e: mov ecx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 7410a4: cmp dword ptr [ecx + eax*4], 0
        if (R.zf) { pc = 269; continue; } // 7410a8: je 0x741f07
        pc = 8; continue;
      default: return pc;
    }
  }
}
function f_741020_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 8: // 7410ae
        R.push((R.esi >>> 0)); // 7410ae: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 7410af: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7410b4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7410b7: test eax, eax
        if (!R.zf) { pc = 10; continue; } // 7410b9: jne 0x7410d4
        pc = 9; continue;
      case 9: // 7410bb
        R.edx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 7410bb: mov edx, dword ptr [esi + 0x57]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7410be: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7410c4: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 7410c6: mov edx, dword ptr [ecx + eax*4]
        R.edi = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 7410c9: mov edi, dword ptr [edx + 8]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7410cc: test edi, edi
        if (R.zf) { pc = 269; continue; } // 7410ce: je 0x741f07
        pc = 10; continue;
      case 10: // 7410d4
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7410d4: mov eax, dword ptr [esp + 0x24]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7410d8: mov bl, byte ptr [eax + 0x18]
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 7410db: mov eax, dword ptr [esi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7410e1: test eax, eax
        if (R.zf) { pc = 12; continue; } // 7410e3: je 0x741104
        pc = 11; continue;
      case 11: // 7410e5
        R.ecx = (((R.m.u8(((R.eax + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 7410e5: movsx ecx, byte ptr [eax + 0x57]
        R.ecx = (R.sub((R.ecx >>> 0), 0xa, 32)) | 0; // 7410e9: sub ecx, 0xa
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7410ec: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7410f0: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.05; // 7410f4: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 1.0; // 7410fa: fadd qword ptr [0x967890]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 741100: fstp qword ptr [esp + 0x18]
        pc = 12; continue;
      case 12: // 741104
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 741104: test edi, edi
        if (R.zf) { pc = 14; continue; } // 741106: je 0x741118
        pc = 13; continue;
      case 13: // 741108
        R.push(0x3); // 741108: push 3
        R.push((R.esi >>> 0)); // 74110a: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 74110b: mov ecx, edi
        R.call(0x4a2e10, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 74110d: call 0x4a2e10
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 741112: fstp dword ptr [esp + 0x10]
        pc = 15; continue; // 741116: jmp 0x741120
      case 14: // 741118
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 741118: mov dword ptr [esp + 0x10], 0
        pc = 15; continue;
      case 15: // 741120
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 741120: mov edi, dword ptr [esp + 0x2c]
        R.sub(((R.edi >>> 0) & 0xffff), 0x25, 16); // 741124: cmp di, 0x25
        if (!R.zf) { pc = 83; continue; } // 741128: jne 0x7414f3
        pc = 16; continue;
      case 16: // 74112e
        R.eax = (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 74112e: movsx eax, byte ptr [esp + 0x30]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 741133: dec eax
        if (R.zf) { pc = 61; continue; } // 741134: je 0x7413cd
        pc = 17; continue;
      case 17: // 74113a
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 74113a: dec eax
        if (R.zf) { pc = 29; continue; } // 74113b: je 0x741201
        pc = 18; continue;
      default: return pc;
    }
  }
}
function f_741020_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 18: // 741141
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 741141: dec eax
        if (!R.zf) { pc = 269; continue; } // 741142: jne 0x741f07
        pc = 19; continue;
      case 19: // 741148
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 741148: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 74114a: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 741150: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 741153: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 741156: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x8) | 0) >>> 0), 0xff9c, 16)); // 741158: add word ptr [eax + edx + 8], -0x64
        R.eax = (((R.eax + R.edx + 0x8) | 0)) | 0; // 74115e: lea eax, [eax + edx + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 741162: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 741164: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 741166: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 741169: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0x8) | 0)) | 0; // 74116c: lea eax, [eax + ecx + 8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 741170: mov cx, word ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 741173: cmp cx, 1
        if (!R.cL) { pc = 21; continue; } // 741177: jge 0x741180
        pc = 20; continue;
      case 20: // 741179
        R.ecx = (0x1) | 0; // 741179: mov ecx, 1
        pc = 24; continue; // 74117e: jmp 0x741191
      case 21: // 741180
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 741180: cmp cx, 0x2710
        if (R.cLE) { pc = 23; continue; } // 741185: jle 0x74118e
        pc = 22; continue;
      case 22: // 741187
        R.ecx = (0x2710) | 0; // 741187: mov ecx, 0x2710
        pc = 24; continue; // 74118c: jmp 0x741191
      case 23: // 74118e
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 74118e: movsx ecx, cx
        pc = 24; continue;
      case 24: // 741191
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 741191: mov word ptr [eax], cx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 741194: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 741196: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 74119c: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 74119f: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7411a2: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0), 0xffce, 16)); // 7411a4: add word ptr [eax + edx + 6], -0x32
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7411aa: mov esi, dword ptr [esi]
        R.eax = (((R.eax + R.edx + 0x6) | 0)) | 0; // 7411ac: lea eax, [eax + edx + 6]
        R.eax = (((R.esi + R.esi * 8) | 0)) | 0; // 7411b0: lea eax, [esi + esi*8]
        R.edx = (((R.esi + R.eax * 8) | 0)) | 0; // 7411b3: lea edx, [esi + eax*8]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7411b6: mov eax, dword ptr [ecx]
        R.ecx = (((R.edx + R.eax + 0x6) | 0)) | 0; // 7411b8: lea ecx, [edx + eax + 6]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7411bc: mov ax, word ptr [edx + eax + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 7411c1: cmp ax, 1
        if (!R.cL) { pc = 26; continue; } // 7411c5: jge 0x7411d9
        pc = 25; continue;
      default: return pc;
    }
  }
}
function f_741020_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 25: // 7411c7
        R.edi = (R.pop()) | 0; // 7411c7: pop edi
        R.eax = (0x1) | 0; // 7411c8: mov eax, 1
        R.esi = (R.pop()) | 0; // 7411cd: pop esi
        R.ebp = (R.pop()) | 0; // 7411ce: pop ebp
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7411cf: mov word ptr [ecx], ax
        R.ebx = (R.pop()) | 0; // 7411d2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7411d3: add esp, 0x10
        R.rv = R.ret(4); return -1; // 7411d6: ret 0x10
      case 26: // 7411d9
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 7411d9: cmp ax, 0x2710
        if (R.cLE) { pc = 28; continue; } // 7411dd: jle 0x7411f1
        pc = 27; continue;
      case 27: // 7411df
        R.edi = (R.pop()) | 0; // 7411df: pop edi
        R.eax = (0x2710) | 0; // 7411e0: mov eax, 0x2710
        R.esi = (R.pop()) | 0; // 7411e5: pop esi
        R.ebp = (R.pop()) | 0; // 7411e6: pop ebp
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7411e7: mov word ptr [ecx], ax
        R.ebx = (R.pop()) | 0; // 7411ea: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7411eb: add esp, 0x10
        R.rv = R.ret(4); return -1; // 7411ee: ret 0x10
      case 28: // 7411f1
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7411f1: movsx eax, ax
        R.edi = (R.pop()) | 0; // 7411f4: pop edi
        R.esi = (R.pop()) | 0; // 7411f5: pop esi
        R.ebp = (R.pop()) | 0; // 7411f6: pop ebp
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7411f7: mov word ptr [ecx], ax
        R.ebx = (R.pop()) | 0; // 7411fa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7411fb: add esp, 0x10
        R.rv = R.ret(4); return -1; // 7411fe: ret 0x10
      case 29: // 741201
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741201: mov edi, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 741205: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 74120b: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 74120c: call 0x4cf5a0
        R.push((R.esi >>> 0)); // 741211: push esi
        R.push((R.edi >>> 0)); // 741212: push edi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 741213: mov dword ptr [esp + 0x30], eax
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 741217: call 0x547790
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 74121c: mov ecx, dword ptr [0xb67a44]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 741222: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741225: test eax, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 741227: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 741229: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 74122c: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 74122f: mov edx, dword ptr [ecx]
        R.eax = (((R.eax + R.edx + 0x8) | 0)) | 0; // 741231: lea eax, [eax + edx + 8]
        if (R.zf) { pc = 31; continue; } // 741235: je 0x74123d
        pc = 30; continue;
      case 30: // 741237
        R.m.w16(((R.eax) | 0) >>> 0, R.add(R.m.u16(((R.eax) | 0) >>> 0), 0xffce, 16)); // 741237: add word ptr [eax], -0x32
        pc = 32; continue; // 74123b: jmp 0x741242
      case 31: // 74123d
        R.m.w16(((R.eax) | 0) >>> 0, R.add(R.m.u16(((R.eax) | 0) >>> 0), 0xc8, 16)); // 74123d: add word ptr [eax], 0xc8
        pc = 32; continue;
      default: return pc;
    }
  }
}
function f_741020_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 32: // 741242
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 741242: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 741244: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 741246: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 741249: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0x8) | 0)) | 0; // 74124c: lea ecx, [eax + ecx + 8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 741250: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 741253: cmp ax, 1
        if (!R.cL) { pc = 34; continue; } // 741257: jge 0x741260
        pc = 33; continue;
      case 33: // 741259
        R.eax = (0x1) | 0; // 741259: mov eax, 1
        pc = 37; continue; // 74125e: jmp 0x741270
      case 34: // 741260
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 741260: cmp ax, 0x2710
        if (R.cLE) { pc = 36; continue; } // 741264: jle 0x74126d
        pc = 35; continue;
      case 35: // 741266
        R.eax = (0x2710) | 0; // 741266: mov eax, 0x2710
        pc = 37; continue; // 74126b: jmp 0x741270
      case 36: // 74126d
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 74126d: movsx eax, ax
        pc = 37; continue;
      case 37: // 741270
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741270: mov edi, dword ptr [esp + 0x24]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 741274: mov word ptr [ecx], ax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 741277: mov bl, byte ptr [edi + 0x5b]
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 74127a: cmp bl, 0xa
        if (R.cLE) { pc = 40; continue; } // 74127d: jle 0x7412a5
        pc = 38; continue;
      case 38: // 74127f
        R.push(0x14); // 74127f: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741281: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 741286: movsx edx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 741289: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 74128c: cmp edx, eax
        if (R.cLE) { pc = 40; continue; } // 74128e: jle 0x7412a5
        pc = 39; continue;
      case 39: // 741290
        R.push(0x25); // 741290: push 0x25
        R.push((R.esi >>> 0)); // 741292: push esi
        R.push((R.edi >>> 0)); // 741293: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 741294: mov ecx, ebp
        R.call(0x72bbf0, { n: 3, thisEcx: false, calleeClean: true }); // 741296: call 0x72bbf0
        R.edi = (R.pop()) | 0; // 74129b: pop edi
        R.esi = (R.pop()) | 0; // 74129c: pop esi
        R.ebp = (R.pop()) | 0; // 74129d: pop ebp
        R.ebx = (R.pop()) | 0; // 74129e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 74129f: add esp, 0x10
        R.rv = R.ret(4); return -1; // 7412a2: ret 0x10
      case 40: // 7412a5
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 7412a5: cmp bl, 6
        if (!R.cL) { pc = 269; continue; } // 7412a8: jge 0x741f07
        pc = 41; continue;
      case 41: // 7412ae
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7412ae: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7412b2: test eax, eax
        if (R.zf) { pc = 44; continue; } // 7412b4: je 0x7412e0
        pc = 42; continue;
      default: return pc;
    }
  }
}
function f_741020_5(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 42: // 7412b6
        R.eax = (((R.m.u8(((R.edi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 7412b6: movsx eax, byte ptr [edi + 0x5a]
        R.push((R.eax >>> 0)); // 7412ba: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7412bb: call 0x90cfc0
        R.push(0xa); // 7412c0: push 0xa
        R.esi = ((R.eax >>> 0)) | 0; // 7412c2: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7412c4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7412c9: add esp, 8
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7412cc: cmp esi, eax
        if (!R.cL) { pc = 44; continue; } // 7412ce: jge 0x7412e0
        pc = 43; continue;
      case 43: // 7412d0
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7412d0: mov ecx, dword ptr [esp + 0x28]
        R.push(0x800); // 7412d4: push 0x800
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 7412d9: call 0x867560
        pc = 53; continue; // 7412de: jmp 0x741334
      case 44: // 7412e0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7412e0: mov al, byte ptr [edi + 0x5a]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 7412e3: cmp al, 0x14
        if (!R.cL) { pc = 47; continue; } // 7412e5: jge 0x7412fa
        pc = 45; continue;
      case 45: // 7412e7
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7412e7: movsx ecx, al
        R.push((R.ecx >>> 0)); // 7412ea: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7412eb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7412f0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7412f3: test eax, eax
        if (!R.zf) { pc = 47; continue; } // 7412f5: jne 0x7412fa
        pc = 46; continue;
      case 46: // 7412f7
        R.m.w8(((R.edi + 0x5a) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x5a) | 0) >>> 0), 1, 8)); // 7412f7: inc byte ptr [edi + 0x5a]
        pc = 47; continue;
      case 47: // 7412fa
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7412fa: mov al, byte ptr [edi + 0x58]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 7412fd: cmp al, 0x14
        if (!R.cL) { pc = 50; continue; } // 7412ff: jge 0x741314
        pc = 48; continue;
      case 48: // 741301
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 741301: movsx edx, al
        R.push((R.edx >>> 0)); // 741304: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741305: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74130a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74130d: test eax, eax
        if (!R.zf) { pc = 50; continue; } // 74130f: jne 0x741314
        pc = 49; continue;
      case 49: // 741311
        R.m.w8(((R.edi + 0x58) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x58) | 0) >>> 0), 1, 8)); // 741311: inc byte ptr [edi + 0x58]
        pc = 50; continue;
      case 50: // 741314
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 741314: mov eax, dword ptr [edi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 741317: mov al, byte ptr [eax + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 74131a: cmp al, 0x14
        if (!R.cL) { pc = 53; continue; } // 74131c: jge 0x741334
        pc = 51; continue;
      default: return pc;
    }
  }
}
function f_741020_6(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 51: // 74131e
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 74131e: movsx ecx, al
        R.push((R.ecx >>> 0)); // 741321: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741322: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 741327: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74132a: test eax, eax
        if (!R.zf) { pc = 53; continue; } // 74132c: jne 0x741334
        pc = 52; continue;
      case 52: // 74132e
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 74132e: mov eax, dword ptr [edi + 0x61]
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x44) | 0) >>> 0), 1, 8)); // 741331: inc byte ptr [eax + 0x44]
        pc = 53; continue;
      case 53: // 741334
        R.push(0x1); // 741334: push 1
        R.push(0xfffffff6); // 741336: push -0xa
        R.push((R.edi >>> 0)); // 741338: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 741339: call 0x544710
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 74133e: mov esi, dword ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 741342: add esp, 0xc
        R.ecx = ((R.esi >>> 0)) | 0; // 741345: mov ecx, esi
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 741347: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74134c: test eax, eax
        if (R.zf) { pc = 269; continue; } // 74134e: je 0x741f07
        pc = 54; continue;
      case 54: // 741354
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 741354: mov al, byte ptr [edi + 0x59]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 741357: cmp al, 1
        if (R.cLE) { pc = 57; continue; } // 741359: jle 0x741377
        pc = 55; continue;
      case 55: // 74135b
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 74135b: movsx edx, al
        R.push((R.edx >>> 0)); // 74135e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74135f: call 0x90cfc0
        R.push(0x19); // 741364: push 0x19
        R.ebx = ((R.eax >>> 0)) | 0; // 741366: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741368: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 74136d: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 741370: cmp ebx, eax
        if (!R.cL) { pc = 57; continue; } // 741372: jge 0x741377
        pc = 56; continue;
      case 56: // 741374
        R.m.w8(((R.edi + 0x59) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x59) | 0) >>> 0), -1, 8)); // 741374: dec byte ptr [edi + 0x59]
        pc = 57; continue;
      case 57: // 741377
        R.eax = (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 741377: movsx eax, byte ptr [edi + 0x59]
        R.push((R.eax >>> 0)); // 74137b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74137c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 741381: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741384: test eax, eax
        if (!R.zf) { pc = 269; continue; } // 741386: jne 0x741f07
        pc = 58; continue;
      default: return pc;
    }
  }
}
function f_741020_7(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 58: // 74138c
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 74138c: mov ecx, dword ptr [esp + 0x14]
        R.push(0x1); // 741390: push 1
        R.push((R.ecx >>> 0)); // 741392: push ecx
        R.push((R.edi >>> 0)); // 741393: push edi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 741394: call 0x547af0
        R.edx = (((R.m.u8(((R.edi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 741399: movsx edx, byte ptr [edi + 0x5a]
        R.push((R.edx >>> 0)); // 74139d: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74139e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7413a3: add esp, 0x10
        R.ecx = ((R.esi >>> 0)) | 0; // 7413a6: mov ecx, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7413a8: test eax, eax
        R.push(0x0); // 7413aa: push 0
        R.push(0x8); // 7413ac: push 8
        if (!R.zf) { pc = 60; continue; } // 7413ae: jne 0x7413be
        pc = 59; continue;
      case 59: // 7413b0
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 7413b0: call 0x867700
        R.push(0x0); // 7413b5: push 0
        R.push(0x2000); // 7413b7: push 0x2000
        R.ecx = ((R.esi >>> 0)) | 0; // 7413bc: mov ecx, esi
        pc = 60; continue;
      case 60: // 7413be
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 7413be: call 0x867700
        R.edi = (R.pop()) | 0; // 7413c3: pop edi
        R.esi = (R.pop()) | 0; // 7413c4: pop esi
        R.ebp = (R.pop()) | 0; // 7413c5: pop ebp
        R.ebx = (R.pop()) | 0; // 7413c6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7413c7: add esp, 0x10
        R.rv = R.ret(4); return -1; // 7413ca: ret 0x10
      case 61: // 7413cd
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7413cd: mov edi, dword ptr [esp + 0x24]
        R.push((R.esi >>> 0)); // 7413d1: push esi
        R.push((R.edi >>> 0)); // 7413d2: push edi
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 7413d3: call 0x547790
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 7413d8: mov ecx, dword ptr [0xb67a44]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7413de: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7413e1: test eax, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7413e3: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7413e5: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7413e8: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7413eb: mov edx, dword ptr [ecx]
        R.eax = (((R.eax + R.edx + 0x8) | 0)) | 0; // 7413ed: lea eax, [eax + edx + 8]
        if (R.zf) { pc = 63; continue; } // 7413f1: je 0x7413fa
        pc = 62; continue;
      case 62: // 7413f3
        R.m.w16(((R.eax) | 0) >>> 0, R.add(R.m.u16(((R.eax) | 0) >>> 0), 0xc8, 16)); // 7413f3: add word ptr [eax], 0xc8
        pc = 64; continue; // 7413f8: jmp 0x7413fe
      case 63: // 7413fa
        R.m.w16(((R.eax) | 0) >>> 0, R.add(R.m.u16(((R.eax) | 0) >>> 0), 0xffce, 16)); // 7413fa: add word ptr [eax], -0x32
        pc = 64; continue;
      default: return pc;
    }
  }
}
function f_741020_8(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 64: // 7413fe
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7413fe: mov esi, dword ptr [esi]
        R.eax = (((R.esi + R.esi * 8) | 0)) | 0; // 741400: lea eax, [esi + esi*8]
        R.edx = (((R.esi + R.eax * 8) | 0)) | 0; // 741403: lea edx, [esi + eax*8]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 741406: mov eax, dword ptr [ecx]
        R.ecx = (((R.edx + R.eax + 0x8) | 0)) | 0; // 741408: lea ecx, [edx + eax + 8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 74140c: mov ax, word ptr [edx + eax + 8]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 741411: cmp ax, 1
        if (!R.cL) { pc = 66; continue; } // 741415: jge 0x74141e
        pc = 65; continue;
      case 65: // 741417
        R.eax = (0x1) | 0; // 741417: mov eax, 1
        pc = 69; continue; // 74141c: jmp 0x74142e
      case 66: // 74141e
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 74141e: cmp ax, 0x2710
        if (R.cLE) { pc = 68; continue; } // 741422: jle 0x74142b
        pc = 67; continue;
      case 67: // 741424
        R.eax = (0x2710) | 0; // 741424: mov eax, 0x2710
        pc = 69; continue; // 741429: jmp 0x74142e
      case 68: // 74142b
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 74142b: movsx eax, ax
        pc = 69; continue;
      case 69: // 74142e
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 74142e: mov word ptr [ecx], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 741431: mov al, byte ptr [edi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 741434: cmp al, 0xa
        if (!R.cL) { pc = 77; continue; } // 741436: jge 0x74147d
        pc = 70; continue;
      case 70: // 741438
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 741438: movsx ecx, al
        R.push((R.ecx >>> 0)); // 74143b: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74143c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 741441: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 741444: cmp eax, 5
        if (!R.cL) { pc = 77; continue; } // 741447: jge 0x74147d
        pc = 71; continue;
      case 71: // 741449
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 741449: mov al, byte ptr [edi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 74144c: cmp al, 1
        if (R.cLE) { pc = 74; continue; } // 74144e: jle 0x741463
        pc = 72; continue;
      case 72: // 741450
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 741450: movsx edx, al
        R.push((R.edx >>> 0)); // 741453: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741454: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 741459: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74145c: test eax, eax
        if (R.zf) { pc = 74; continue; } // 74145e: je 0x741463
        pc = 73; continue;
      case 73: // 741460
        R.m.w8(((R.edi + 0x5b) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x5b) | 0) >>> 0), -1, 8)); // 741460: dec byte ptr [edi + 0x5b]
        pc = 74; continue;
      case 74: // 741463
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 741463: mov al, byte ptr [edi + 0x5d]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 741466: cmp al, 1
        if (R.cLE) { pc = 77; continue; } // 741468: jle 0x74147d
        pc = 75; continue;
      default: return pc;
    }
  }
}
function f_741020_9(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 75: // 74146a
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 74146a: movsx eax, al
        R.push((R.eax >>> 0)); // 74146d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74146e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 741473: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741476: test eax, eax
        if (R.zf) { pc = 77; continue; } // 741478: je 0x74147d
        pc = 76; continue;
      case 76: // 74147a
        R.m.w8(((R.edi + 0x5d) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x5d) | 0) >>> 0), -1, 8)); // 74147a: dec byte ptr [edi + 0x5d]
        pc = 77; continue;
      case 77: // 74147d
        R.push(0x1); // 74147d: push 1
        R.push(0xa); // 74147f: push 0xa
        R.push((R.edi >>> 0)); // 741481: push edi
        R.call(0x544710, { n: 0, thisEcx: false, calleeClean: false }); // 741482: call 0x544710
        R.ecx = (((R.m.u8(((R.edi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 741487: movsx ecx, byte ptr [edi + 0x5d]
        R.push((R.ecx >>> 0)); // 74148b: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74148c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 741491: add esp, 0x10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741494: test eax, eax
        if (R.zf) { pc = 80; continue; } // 741496: je 0x7414b4
        pc = 78; continue;
      case 78: // 741498
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 741498: mov esi, dword ptr [esp + 0x14]
        R.push((R.esi >>> 0)); // 74149c: push esi
        R.push((R.edi >>> 0)); // 74149d: push edi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 74149e: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7414a3: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7414a6: test eax, eax
        if (R.zf) { pc = 80; continue; } // 7414a8: je 0x7414b4
        pc = 79; continue;
      case 79: // 7414aa
        R.push((R.esi >>> 0)); // 7414aa: push esi
        R.push((R.edi >>> 0)); // 7414ab: push edi
        R.call(0x547c50, { n: 2, thisEcx: false, calleeClean: false }); // 7414ac: call 0x547c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7414b1: add esp, 8
        pc = 80; continue;
      case 80: // 7414b4
        R.edx = (((R.m.u8(((R.edi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 7414b4: movsx edx, byte ptr [edi + 0x5a]
        R.push((R.edx >>> 0)); // 7414b8: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7414b9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7414be: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7414c1: test eax, eax
        if (R.zf) { pc = 269; continue; } // 7414c3: je 0x741f07
        pc = 81; continue;
      case 81: // 7414c9
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7414c9: mov esi, dword ptr [esp + 0x28]
        R.ecx = ((R.esi >>> 0)) | 0; // 7414cd: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 7414cf: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x8, 8); // 7414d4: test ah, 8
        if (R.zf) { pc = 269; continue; } // 7414d7: je 0x741f07
        pc = 82; continue;
      default: return pc;
    }
  }
}
function f_741020_10(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 82: // 7414dd
        R.push(0x800); // 7414dd: push 0x800
        R.ecx = ((R.esi >>> 0)) | 0; // 7414e2: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 7414e4: call 0x8676d0
        R.edi = (R.pop()) | 0; // 7414e9: pop edi
        R.esi = (R.pop()) | 0; // 7414ea: pop esi
        R.ebp = (R.pop()) | 0; // 7414eb: pop ebp
        R.ebx = (R.pop()) | 0; // 7414ec: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7414ed: add esp, 0x10
        R.rv = R.ret(4); return -1; // 7414f0: ret 0x10
      case 83: // 7414f3
        R.sub(((R.edi >>> 0) & 0xffff), 0x1f, 16); // 7414f3: cmp di, 0x1f
        if (!R.zf) { pc = 202; continue; } // 7414f7: jne 0x741b4d
        pc = 84; continue;
      case 84: // 7414fd
        R.eax = (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 7414fd: movsx eax, byte ptr [esp + 0x30]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 741502: dec eax
        if (R.zf) { pc = 149; continue; } // 741503: je 0x741861
        pc = 85; continue;
      case 85: // 741509
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 741509: dec eax
        if (R.zf) { pc = 96; continue; } // 74150a: je 0x741578
        pc = 86; continue;
      case 86: // 74150c
        R.edi = (((R.esi + 0xd7) | 0)) | 0; // 74150c: lea edi, [esi + 0xd7]
        R.ebp = (0x32) | 0; // 741512: mov ebp, 0x32
        pc = 87; continue;
      case 87: // 741517
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 741517: mov esi, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741519: mov eax, dword ptr [esp + 0x24]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 74151d: cmp esi, eax
        if (!R.zf) { pc = 89; continue; } // 74151f: jne 0x741530
        pc = 88; continue;
      case 88: // 741521
        R.push(0x1); // 741521: push 1
        R.push(0x8); // 741523: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741525: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 74152a: mov ebx, eax
        R.push(0x8); // 74152c: push 8
        pc = 93; continue; // 74152e: jmp 0x741554
      case 89: // 741530
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 741530: test esi, esi
        if (R.zf) { pc = 94; continue; } // 741532: je 0x741568
        pc = 90; continue;
      case 90: // 741534
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 741534: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741537: test eax, eax
        if (R.zf) { pc = 94; continue; } // 741539: je 0x741568
        pc = 91; continue;
      case 91: // 74153b
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 74153b: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 74153d: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 741543: cmp eax, ecx
        if (!R.cL) { pc = 94; continue; } // 741545: jge 0x741568
        pc = 92; continue;
      default: return pc;
    }
  }
}
function f_741020_11(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 92: // 741547
        R.push(0x1); // 741547: push 1
        R.push(0x5); // 741549: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74154b: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 741550: mov ebx, eax
        R.push(0x5); // 741552: push 5
        pc = 93; continue;
      case 93: // 741554
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741554: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 741559: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 74155c: sub bl, al
        R.push((R.ebx >>> 0)); // 74155e: push ebx
        R.push((R.esi >>> 0)); // 74155f: push esi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 741560: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 741565: add esp, 0xc
        pc = 94; continue;
      case 94: // 741568
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 741568: add edi, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 74156b: dec ebp
        if (!R.zf) { pc = 87; continue; } // 74156c: jne 0x741517
        pc = 95; continue;
      case 95: // 74156e
        R.edi = (R.pop()) | 0; // 74156e: pop edi
        R.esi = (R.pop()) | 0; // 74156f: pop esi
        R.ebp = (R.pop()) | 0; // 741570: pop ebp
        R.ebx = (R.pop()) | 0; // 741571: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 741572: add esp, 0x10
        R.rv = R.ret(4); return -1; // 741575: ret 0x10
      case 96: // 741578
        R.ebp = (((R.esi + 0xd7) | 0)) | 0; // 741578: lea ebp, [esi + 0xd7]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x32); // 74157e: mov dword ptr [esp + 0x30], 0x32
        pc = 97; continue;
      case 97: // 741586
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 741586: mov edi, dword ptr [ebp]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741589: mov eax, dword ptr [esp + 0x24]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 74158d: cmp edi, eax
        if (!R.zf) { pc = 134; continue; } // 74158f: jne 0x7417b0
        pc = 98; continue;
      case 98: // 741595
        R.edi = ((R.eax >>> 0)) | 0; // 741595: mov edi, eax
        R.push((R.esi >>> 0)); // 741597: push esi
        R.push((R.edi >>> 0)); // 741598: push edi
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 741599: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 74159e: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7415a1: test eax, eax
        if (R.zf) { pc = 105; continue; } // 7415a3: je 0x74160f
        pc = 99; continue;
      default: return pc;
    }
  }
}
function f_741020_12(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 99: // 7415a5
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7415a5: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 7415a7: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7415ad: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7415b0: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7415b3: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x8) | 0) >>> 0), 0xfe0c, 16)); // 7415b5: add word ptr [eax + edx + 8], 0xfe0c
        R.eax = (((R.eax + R.edx + 0x8) | 0)) | 0; // 7415bc: lea eax, [eax + edx + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7415c0: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7415c2: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7415c4: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7415c7: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0x8) | 0)) | 0; // 7415ca: lea eax, [eax + ecx + 8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7415ce: mov cx, word ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 7415d1: cmp cx, 1
        if (!R.cL) { pc = 101; continue; } // 7415d5: jge 0x7415de
        pc = 100; continue;
      case 100: // 7415d7
        R.ecx = (0x1) | 0; // 7415d7: mov ecx, 1
        pc = 104; continue; // 7415dc: jmp 0x7415ef
      case 101: // 7415de
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 7415de: cmp cx, 0x2710
        if (R.cLE) { pc = 103; continue; } // 7415e3: jle 0x7415ec
        pc = 102; continue;
      case 102: // 7415e5
        R.ecx = (0x2710) | 0; // 7415e5: mov ecx, 0x2710
        pc = 104; continue; // 7415ea: jmp 0x7415ef
      case 103: // 7415ec
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7415ec: movsx ecx, cx
        pc = 104; continue;
      case 104: // 7415ef
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7415ef: mov word ptr [eax], cx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7415f2: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 7415f4: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7415fa: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7415fd: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 741600: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0), 0xff38, 16)); // 741602: add word ptr [eax + edx + 6], 0xff38
        R.eax = (((R.eax + R.edx + 0x6) | 0)) | 0; // 741609: lea eax, [eax + edx + 6]
        pc = 112; continue; // 74160d: jmp 0x741689
      case 105: // 74160f
        R.push((R.esi >>> 0)); // 74160f: push esi
        R.push((R.edi >>> 0)); // 741610: push edi
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 741611: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 741616: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741619: test eax, eax
        if (R.zf) { pc = 118; continue; } // 74161b: je 0x7416ba
        pc = 106; continue;
      default: return pc;
    }
  }
}
function f_741020_13(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 106: // 741621
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 741621: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 741623: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 741629: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 74162c: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 74162f: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x8) | 0) >>> 0), 0x1f4, 16)); // 741631: add word ptr [eax + edx + 8], 0x1f4
        R.eax = (((R.eax + R.edx + 0x8) | 0)) | 0; // 741638: lea eax, [eax + edx + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 74163c: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 74163e: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 741640: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 741643: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0x8) | 0)) | 0; // 741646: lea eax, [eax + ecx + 8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 74164a: mov cx, word ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 74164d: cmp cx, 1
        if (!R.cL) { pc = 108; continue; } // 741651: jge 0x74165a
        pc = 107; continue;
      case 107: // 741653
        R.ecx = (0x1) | 0; // 741653: mov ecx, 1
        pc = 111; continue; // 741658: jmp 0x74166b
      case 108: // 74165a
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 74165a: cmp cx, 0x2710
        if (R.cLE) { pc = 110; continue; } // 74165f: jle 0x741668
        pc = 109; continue;
      case 109: // 741661
        R.ecx = (0x2710) | 0; // 741661: mov ecx, 0x2710
        pc = 111; continue; // 741666: jmp 0x74166b
      case 110: // 741668
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 741668: movsx ecx, cx
        pc = 111; continue;
      case 111: // 74166b
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 74166b: mov word ptr [eax], cx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 74166e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 741670: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 741676: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 741679: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 74167c: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0), 0xc8, 16)); // 74167e: add word ptr [eax + edx + 6], 0xc8
        R.eax = (((R.eax + R.edx + 0x6) | 0)) | 0; // 741685: lea eax, [eax + edx + 6]
        pc = 112; continue;
      case 112: // 741689
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 741689: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 74168b: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 74168d: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 741690: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 741693: lea ecx, [eax + ecx + 6]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 741697: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 74169a: cmp ax, 1
        if (!R.cL) { pc = 114; continue; } // 74169e: jge 0x7416a7
        pc = 113; continue;
      case 113: // 7416a0
        R.eax = (0x1) | 0; // 7416a0: mov eax, 1
        pc = 117; continue; // 7416a5: jmp 0x7416b7
      case 114: // 7416a7
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 7416a7: cmp ax, 0x2710
        if (R.cLE) { pc = 116; continue; } // 7416ab: jle 0x7416b4
        pc = 115; continue;
      case 115: // 7416ad
        R.eax = (0x2710) | 0; // 7416ad: mov eax, 0x2710
        pc = 117; continue; // 7416b2: jmp 0x7416b7
      default: return pc;
    }
  }
}
function f_741020_14(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 116: // 7416b4
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7416b4: movsx eax, ax
        pc = 117; continue;
      case 117: // 7416b7
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7416b7: mov word ptr [ecx], ax
        pc = 118; continue;
      case 118: // 7416ba
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 7416ba: mov edx, dword ptr [esi + 0xbf]
        R.push((R.edx >>> 0)); // 7416c0: push edx
        R.push((R.edi >>> 0)); // 7416c1: push edi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 7416c2: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7416c7: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7416ca: test eax, eax
        if (R.zf) { pc = 120; continue; } // 7416cc: je 0x7416eb
        pc = 119; continue;
      case 119: // 7416ce
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7416ce: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 7416d0: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7416d6: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7416d9: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7416dc: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0), 0xfe0c, 16)); // 7416de: add word ptr [eax + edx + 6], 0xfe0c
        R.eax = (((R.eax + R.edx + 0x6) | 0)) | 0; // 7416e5: lea eax, [eax + edx + 6]
        pc = 122; continue; // 7416e9: jmp 0x74171a
      case 120: // 7416eb
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 7416eb: mov edx, dword ptr [esi + 0xbf]
        R.push((R.edx >>> 0)); // 7416f1: push edx
        R.push((R.edi >>> 0)); // 7416f2: push edi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 7416f3: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7416f8: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7416fb: test eax, eax
        if (R.zf) { pc = 128; continue; } // 7416fd: je 0x74174b
        pc = 121; continue;
      case 121: // 7416ff
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7416ff: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 741701: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 741707: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 74170a: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 74170d: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0), 0xc8, 16)); // 74170f: add word ptr [eax + edx + 6], 0xc8
        R.eax = (((R.eax + R.edx + 0x6) | 0)) | 0; // 741716: lea eax, [eax + edx + 6]
        pc = 122; continue;
      case 122: // 74171a
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 74171a: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 74171c: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 74171e: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 741721: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 741724: lea ecx, [eax + ecx + 6]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 741728: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 74172b: cmp ax, 1
        if (!R.cL) { pc = 124; continue; } // 74172f: jge 0x741738
        pc = 123; continue;
      case 123: // 741731
        R.eax = (0x1) | 0; // 741731: mov eax, 1
        pc = 127; continue; // 741736: jmp 0x741748
      case 124: // 741738
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 741738: cmp ax, 0x2710
        if (R.cLE) { pc = 126; continue; } // 74173c: jle 0x741745
        pc = 125; continue;
      default: return pc;
    }
  }
}
function f_741020_15(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 125: // 74173e
        R.eax = (0x2710) | 0; // 74173e: mov eax, 0x2710
        pc = 127; continue; // 741743: jmp 0x741748
      case 126: // 741745
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 741745: movsx eax, ax
        pc = 127; continue;
      case 127: // 741748
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 741748: mov word ptr [ecx], ax
        pc = 128; continue;
      case 128: // 74174b
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 74174b: mov ecx, dword ptr [esp + 0x28]
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 74174f: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741754: test eax, eax
        R.push(0x1); // 741756: push 1
        if (!R.zf) { pc = 141; continue; } // 741758: jne 0x741800
        pc = 129; continue;
      case 129: // 74175e
        R.push(0xfffffff6); // 74175e: push -0xa
        R.push((R.edi >>> 0)); // 741760: push edi
        R.call(0x544710, { n: 0, thisEcx: false, calleeClean: false }); // 741761: call 0x544710
        R.edx = (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 741766: movsx edx, byte ptr [edi + 0x59]
        R.push((R.edx >>> 0)); // 74176a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74176b: call 0x90cfc0
        R.push(0x19); // 741770: push 0x19
        R.ebx = ((R.eax >>> 0)) | 0; // 741772: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741774: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 741779: add esp, 0x14
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 74177c: cmp ebx, eax
        if (!R.cL) { pc = 147; continue; } // 74177e: jge 0x741845
        pc = 130; continue;
      case 130: // 741784
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 741784: mov al, byte ptr [edi + 0x59]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 741787: cmp al, 1
        if (R.cLE) { pc = 133; continue; } // 741789: jle 0x74179e
        pc = 131; continue;
      case 131: // 74178b
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 74178b: movsx eax, al
        R.push((R.eax >>> 0)); // 74178e: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74178f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 741794: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741797: test eax, eax
        if (!R.zf) { pc = 133; continue; } // 741799: jne 0x74179e
        pc = 132; continue;
      case 132: // 74179b
        R.m.w8(((R.edi + 0x59) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x59) | 0) >>> 0), -1, 8)); // 74179b: dec byte ptr [edi + 0x59]
        pc = 133; continue;
      case 133: // 74179e
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 74179e: mov ecx, dword ptr [esp + 0x14]
        R.push(0x1); // 7417a2: push 1
        R.push((R.ecx >>> 0)); // 7417a4: push ecx
        R.push((R.edi >>> 0)); // 7417a5: push edi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 7417a6: call 0x547af0
        pc = 146; continue; // 7417ab: jmp 0x741842
      case 134: // 7417b0
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7417b0: test edi, edi
        if (R.zf) { pc = 147; continue; } // 7417b2: je 0x741845
        pc = 135; continue;
      default: return pc;
    }
  }
}
function f_741020_16(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 135: // 7417b8
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 7417b8: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7417bb: test eax, eax
        if (R.zf) { pc = 147; continue; } // 7417bd: je 0x741845
        pc = 136; continue;
      case 136: // 7417c3
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7417c3: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7417c5: mov eax, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7417ca: cmp edx, eax
        if (!R.cL) { pc = 147; continue; } // 7417cc: jge 0x741845
        pc = 137; continue;
      case 137: // 7417ce
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7417ce: mov ebx, dword ptr [esp + 0x24]
        R.push((R.edi >>> 0)); // 7417d2: push edi
        R.push((R.ebx >>> 0)); // 7417d3: push ebx
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 7417d4: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7417d9: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7417dc: test eax, eax
        if (R.zf) { pc = 139; continue; } // 7417de: je 0x7417f0
        pc = 138; continue;
      case 138: // 7417e0
        R.eax = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7417e0: movsx eax, byte ptr [edi + 0x5b]
        R.edx = R.eax < 0 ? -1 : 0; // 7417e4: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7417e5: sub eax, edx
        R.push(0x1); // 7417e7: push 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 7417e9: sar eax, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 7417eb: sub al, 0xf
        R.push((R.eax >>> 0)); // 7417ed: push eax
        pc = 145; continue; // 7417ee: jmp 0x74183c
      case 139: // 7417f0
        R.push((R.edi >>> 0)); // 7417f0: push edi
        R.push((R.ebx >>> 0)); // 7417f1: push ebx
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 7417f2: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7417f7: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7417fa: test eax, eax
        if (R.zf) { pc = 142; continue; } // 7417fc: je 0x741804
        pc = 140; continue;
      case 140: // 7417fe
        R.push(0x1); // 7417fe: push 1
        pc = 141; continue;
      case 141: // 741800
        R.push(0xa); // 741800: push 0xa
        pc = 145; continue; // 741802: jmp 0x74183c
      case 142: // 741804
        R.eax = (((R.m.u8(((R.edi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 741804: movsx eax, byte ptr [edi + 0x57]
        R.push((R.eax >>> 0)); // 741808: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741809: call 0x90cfc0
        R.push(0x14); // 74180e: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 741810: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741812: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 741817: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 74181a: cmp ebx, eax
        if (R.cLE) { pc = 147; continue; } // 74181c: jle 0x741845
        pc = 143; continue;
      default: return pc;
    }
  }
}
function f_741020_17(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 143: // 74181e
        R.ecx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 74181e: movsx ecx, byte ptr [edi + 0x5b]
        R.push((R.ecx >>> 0)); // 741822: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741823: call 0x90cfc0
        R.push(0x14); // 741828: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 74182a: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74182c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 741831: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 741834: cmp ebx, eax
        if (!R.cL) { pc = 147; continue; } // 741836: jge 0x741845
        pc = 144; continue;
      case 144: // 741838
        R.push(0x1); // 741838: push 1
        R.push(0xfffffffb); // 74183a: push -5
        pc = 145; continue;
      case 145: // 74183c
        R.push((R.edi >>> 0)); // 74183c: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 74183d: call 0x544710
        pc = 146; continue;
      case 146: // 741842
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 741842: add esp, 0xc
        pc = 147; continue;
      case 147: // 741845
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 741845: mov eax, dword ptr [esp + 0x30]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 741849: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 74184c: dec eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 74184d: mov dword ptr [esp + 0x30], eax
        if (!R.zf) { pc = 97; continue; } // 741851: jne 0x741586
        pc = 148; continue;
      case 148: // 741857
        R.edi = (R.pop()) | 0; // 741857: pop edi
        R.esi = (R.pop()) | 0; // 741858: pop esi
        R.ebp = (R.pop()) | 0; // 741859: pop ebp
        R.ebx = (R.pop()) | 0; // 74185a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 74185b: add esp, 0x10
        R.rv = R.ret(4); return -1; // 74185e: ret 0x10
      case 149: // 741861
        R.edx = (((R.esi + 0xd7) | 0)) | 0; // 741861: lea edx, [esi + 0xd7]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x32); // 741867: mov dword ptr [esp + 0x2c], 0x32
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 74186f: mov dword ptr [esp + 0x30], edx
        pc = 150; continue;
      case 150: // 741873
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 741873: mov eax, dword ptr [esp + 0x30]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 741877: mov edi, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741879: mov eax, dword ptr [esp + 0x24]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 74187d: cmp edi, eax
        if (!R.zf) { pc = 190; continue; } // 74187f: jne 0x741ac7
        pc = 151; continue;
      case 151: // 741885
        R.ebx = ((R.eax >>> 0)) | 0; // 741885: mov ebx, eax
        R.push((R.esi >>> 0)); // 741887: push esi
        R.push((R.ebx >>> 0)); // 741888: push ebx
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 741889: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 74188e: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741891: test eax, eax
        if (R.zf) { pc = 158; continue; } // 741893: je 0x7418fe
        pc = 152; continue;
      default: return pc;
    }
  }
}
function f_741020_18(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 152: // 741895
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 741895: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 741897: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 74189d: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7418a0: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7418a3: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x8) | 0) >>> 0), 0xc8, 16)); // 7418a5: add word ptr [eax + edx + 8], 0xc8
        R.eax = (((R.eax + R.edx + 0x8) | 0)) | 0; // 7418ac: lea eax, [eax + edx + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7418b0: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7418b2: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7418b4: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7418b7: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0x8) | 0)) | 0; // 7418ba: lea eax, [eax + ecx + 8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7418be: mov cx, word ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 7418c1: cmp cx, 1
        if (!R.cL) { pc = 154; continue; } // 7418c5: jge 0x7418ce
        pc = 153; continue;
      case 153: // 7418c7
        R.ecx = (0x1) | 0; // 7418c7: mov ecx, 1
        pc = 157; continue; // 7418cc: jmp 0x7418df
      case 154: // 7418ce
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 7418ce: cmp cx, 0x2710
        if (R.cLE) { pc = 156; continue; } // 7418d3: jle 0x7418dc
        pc = 155; continue;
      case 155: // 7418d5
        R.ecx = (0x2710) | 0; // 7418d5: mov ecx, 0x2710
        pc = 157; continue; // 7418da: jmp 0x7418df
      case 156: // 7418dc
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7418dc: movsx ecx, cx
        pc = 157; continue;
      case 157: // 7418df
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7418df: mov word ptr [eax], cx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7418e2: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 7418e4: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7418ea: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7418ed: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7418f0: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0), 0x64, 16)); // 7418f2: add word ptr [eax + edx + 6], 0x64
        R.eax = (((R.eax + R.edx + 0x6) | 0)) | 0; // 7418f8: lea eax, [eax + edx + 6]
        pc = 165; continue; // 7418fc: jmp 0x741976
      case 158: // 7418fe
        R.push((R.esi >>> 0)); // 7418fe: push esi
        R.push((R.ebx >>> 0)); // 7418ff: push ebx
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 741900: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 741905: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741908: test eax, eax
        if (R.zf) { pc = 171; continue; } // 74190a: je 0x7419a7
        pc = 159; continue;
      default: return pc;
    }
  }
}
function f_741020_19(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 159: // 741910
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 741910: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 741912: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 741918: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 74191b: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 74191e: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x8) | 0) >>> 0), 0xff9c, 16)); // 741920: add word ptr [eax + edx + 8], -0x64
        R.eax = (((R.eax + R.edx + 0x8) | 0)) | 0; // 741926: lea eax, [eax + edx + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 74192a: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 74192c: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 74192e: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 741931: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0x8) | 0)) | 0; // 741934: lea eax, [eax + ecx + 8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 741938: mov cx, word ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 74193b: cmp cx, 1
        if (!R.cL) { pc = 161; continue; } // 74193f: jge 0x741948
        pc = 160; continue;
      case 160: // 741941
        R.ecx = (0x1) | 0; // 741941: mov ecx, 1
        pc = 164; continue; // 741946: jmp 0x741959
      case 161: // 741948
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 741948: cmp cx, 0x2710
        if (R.cLE) { pc = 163; continue; } // 74194d: jle 0x741956
        pc = 162; continue;
      case 162: // 74194f
        R.ecx = (0x2710) | 0; // 74194f: mov ecx, 0x2710
        pc = 164; continue; // 741954: jmp 0x741959
      case 163: // 741956
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 741956: movsx ecx, cx
        pc = 164; continue;
      case 164: // 741959
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 741959: mov word ptr [eax], cx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 74195c: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 74195e: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 741964: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 741967: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 74196a: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0), 0xff9c, 16)); // 74196c: add word ptr [eax + edx + 6], -0x64
        R.eax = (((R.eax + R.edx + 0x6) | 0)) | 0; // 741972: lea eax, [eax + edx + 6]
        pc = 165; continue;
      case 165: // 741976
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 741976: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 741978: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 74197a: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 74197d: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 741980: lea ecx, [eax + ecx + 6]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 741984: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 741987: cmp ax, 1
        if (!R.cL) { pc = 167; continue; } // 74198b: jge 0x741994
        pc = 166; continue;
      case 166: // 74198d
        R.eax = (0x1) | 0; // 74198d: mov eax, 1
        pc = 170; continue; // 741992: jmp 0x7419a4
      case 167: // 741994
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 741994: cmp ax, 0x2710
        if (R.cLE) { pc = 169; continue; } // 741998: jle 0x7419a1
        pc = 168; continue;
      case 168: // 74199a
        R.eax = (0x2710) | 0; // 74199a: mov eax, 0x2710
        pc = 170; continue; // 74199f: jmp 0x7419a4
      default: return pc;
    }
  }
}
function f_741020_20(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 169: // 7419a1
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7419a1: movsx eax, ax
        pc = 170; continue;
      case 170: // 7419a4
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7419a4: mov word ptr [ecx], ax
        pc = 171; continue;
      case 171: // 7419a7
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 7419a7: mov edx, dword ptr [esi + 0xbf]
        R.push((R.edx >>> 0)); // 7419ad: push edx
        R.push((R.ebx >>> 0)); // 7419ae: push ebx
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 7419af: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7419b4: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7419b7: test eax, eax
        if (R.zf) { pc = 173; continue; } // 7419b9: je 0x7419d8
        pc = 172; continue;
      case 172: // 7419bb
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7419bb: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 7419bd: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7419c3: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7419c6: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7419c9: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0), 0xfa, 16)); // 7419cb: add word ptr [eax + edx + 6], 0xfa
        R.eax = (((R.eax + R.edx + 0x6) | 0)) | 0; // 7419d2: lea eax, [eax + edx + 6]
        pc = 175; continue; // 7419d6: jmp 0x741a07
      case 173: // 7419d8
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 7419d8: mov edx, dword ptr [esi + 0xbf]
        R.push((R.edx >>> 0)); // 7419de: push edx
        R.push((R.ebx >>> 0)); // 7419df: push ebx
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 7419e0: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7419e5: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7419e8: test eax, eax
        if (R.zf) { pc = 181; continue; } // 7419ea: je 0x741a38
        pc = 174; continue;
      case 174: // 7419ec
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7419ec: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 7419ee: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7419f4: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7419f7: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7419fa: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0), 0xff06, 16)); // 7419fc: add word ptr [eax + edx + 6], 0xff06
        R.eax = (((R.eax + R.edx + 0x6) | 0)) | 0; // 741a03: lea eax, [eax + edx + 6]
        pc = 175; continue;
      case 175: // 741a07
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 741a07: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 741a09: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 741a0b: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 741a0e: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 741a11: lea ecx, [eax + ecx + 6]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 741a15: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 741a18: cmp ax, 1
        if (!R.cL) { pc = 177; continue; } // 741a1c: jge 0x741a25
        pc = 176; continue;
      case 176: // 741a1e
        R.eax = (0x1) | 0; // 741a1e: mov eax, 1
        pc = 180; continue; // 741a23: jmp 0x741a35
      case 177: // 741a25
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 741a25: cmp ax, 0x2710
        if (R.cLE) { pc = 179; continue; } // 741a29: jle 0x741a32
        pc = 178; continue;
      default: return pc;
    }
  }
}
function f_741020_21(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 178: // 741a2b
        R.eax = (0x2710) | 0; // 741a2b: mov eax, 0x2710
        pc = 180; continue; // 741a30: jmp 0x741a35
      case 179: // 741a32
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 741a32: movsx eax, ax
        pc = 180; continue;
      case 180: // 741a35
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 741a35: mov word ptr [ecx], ax
        pc = 181; continue;
      case 181: // 741a38
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 741a38: mov edi, dword ptr [esp + 0x28]
        R.ecx = ((R.edi >>> 0)) | 0; // 741a3c: mov ecx, edi
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 741a3e: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741a43: test eax, eax
        R.push(0x1); // 741a45: push 1
        if (R.zf) { pc = 189; continue; } // 741a47: je 0x741ac2
        pc = 182; continue;
      case 182: // 741a49
        R.push(0xfffffff6); // 741a49: push -0xa
        R.push((R.ebx >>> 0)); // 741a4b: push ebx
        R.call(0x544710, { n: 0, thisEcx: false, calleeClean: false }); // 741a4c: call 0x544710
        R.edx = (((R.m.u8(((R.ebx + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 741a51: movsx edx, byte ptr [ebx + 0x59]
        R.push((R.edx >>> 0)); // 741a55: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741a56: call 0x90cfc0
        R.push(0x19); // 741a5b: push 0x19
        R.ebp = ((R.eax >>> 0)) | 0; // 741a5d: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741a5f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 741a64: add esp, 0x14
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 741a67: cmp ebp, eax
        if (!R.cL) { pc = 200; continue; } // 741a69: jge 0x741b29
        pc = 183; continue;
      case 183: // 741a6f
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 741a6f: mov al, byte ptr [ebx + 0x59]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 741a72: cmp al, 1
        if (R.cLE) { pc = 186; continue; } // 741a74: jle 0x741a89
        pc = 184; continue;
      case 184: // 741a76
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 741a76: movsx eax, al
        R.push((R.eax >>> 0)); // 741a79: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741a7a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 741a7f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741a82: test eax, eax
        if (!R.zf) { pc = 186; continue; } // 741a84: jne 0x741a89
        pc = 185; continue;
      case 185: // 741a86
        R.m.w8(((R.ebx + 0x59) | 0) >>> 0, R.incdec(R.m.u8(((R.ebx + 0x59) | 0) >>> 0), -1, 8)); // 741a86: dec byte ptr [ebx + 0x59]
        pc = 186; continue;
      default: return pc;
    }
  }
}
function f_741020_22(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 186: // 741a89
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 741a89: mov ecx, dword ptr [esp + 0x14]
        R.push(0x1); // 741a8d: push 1
        R.push((R.ecx >>> 0)); // 741a8f: push ecx
        R.push((R.ebx >>> 0)); // 741a90: push ebx
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 741a91: call 0x547af0
        R.edx = (((R.m.u8(((R.ebx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 741a96: movsx edx, byte ptr [ebx + 0x5a]
        R.push((R.edx >>> 0)); // 741a9a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741a9b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 741aa0: add esp, 0x10
        R.ecx = ((R.edi >>> 0)) | 0; // 741aa3: mov ecx, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741aa5: test eax, eax
        R.push(0x0); // 741aa7: push 0
        R.push(0x8); // 741aa9: push 8
        if (!R.zf) { pc = 188; continue; } // 741aab: jne 0x741abb
        pc = 187; continue;
      case 187: // 741aad
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 741aad: call 0x867700
        R.push(0x0); // 741ab2: push 0
        R.push(0x2000); // 741ab4: push 0x2000
        R.ecx = ((R.edi >>> 0)) | 0; // 741ab9: mov ecx, edi
        pc = 188; continue;
      case 188: // 741abb
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 741abb: call 0x867700
        pc = 200; continue; // 741ac0: jmp 0x741b29
      case 189: // 741ac2
        R.push(0xa); // 741ac2: push 0xa
        R.push((R.ebx >>> 0)); // 741ac4: push ebx
        pc = 199; continue; // 741ac5: jmp 0x741b21
      case 190: // 741ac7
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 741ac7: test edi, edi
        if (R.zf) { pc = 200; continue; } // 741ac9: je 0x741b29
        pc = 191; continue;
      case 191: // 741acb
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 741acb: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741ace: test eax, eax
        if (R.zf) { pc = 200; continue; } // 741ad0: je 0x741b29
        pc = 192; continue;
      case 192: // 741ad2
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 741ad2: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 741ad4: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 741ada: cmp eax, ecx
        if (!R.cL) { pc = 200; continue; } // 741adc: jge 0x741b29
        pc = 193; continue;
      case 193: // 741ade
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741ade: mov ebx, dword ptr [esp + 0x24]
        R.push((R.edi >>> 0)); // 741ae2: push edi
        R.push((R.ebx >>> 0)); // 741ae3: push ebx
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 741ae4: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 741ae9: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741aec: test eax, eax
        if (R.zf) { pc = 195; continue; } // 741aee: je 0x741af6
        pc = 194; continue;
      case 194: // 741af0
        R.push(0x1); // 741af0: push 1
        R.push(0xa); // 741af2: push 0xa
        pc = 198; continue; // 741af4: jmp 0x741b20
      default: return pc;
    }
  }
}
function f_741020_23(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 195: // 741af6
        R.push((R.edi >>> 0)); // 741af6: push edi
        R.push((R.ebx >>> 0)); // 741af7: push ebx
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 741af8: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 741afd: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741b00: test eax, eax
        R.push(0x1); // 741b02: push 1
        if (R.zf) { pc = 197; continue; } // 741b04: je 0x741b0a
        pc = 196; continue;
      case 196: // 741b06
        R.push(0xfffffffb); // 741b06: push -5
        pc = 198; continue; // 741b08: jmp 0x741b20
      case 197: // 741b0a
        R.push(0x5); // 741b0a: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741b0c: call 0x90cfc0
        R.push(0x5); // 741b11: push 5
        R.ebx = ((R.eax >>> 0)) | 0; // 741b13: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741b15: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 741b1a: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 741b1d: sub bl, al
        R.push((R.ebx >>> 0)); // 741b1f: push ebx
        pc = 198; continue;
      case 198: // 741b20
        R.push((R.edi >>> 0)); // 741b20: push edi
        pc = 199; continue;
      case 199: // 741b21
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 741b21: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 741b26: add esp, 0xc
        pc = 200; continue;
      case 200: // 741b29
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 741b29: mov ecx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 741b2d: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 741b31: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 741b34: dec eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 741b35: mov dword ptr [esp + 0x30], ecx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 741b39: mov dword ptr [esp + 0x2c], eax
        if (!R.zf) { pc = 150; continue; } // 741b3d: jne 0x741873
        pc = 201; continue;
      case 201: // 741b43
        R.edi = (R.pop()) | 0; // 741b43: pop edi
        R.esi = (R.pop()) | 0; // 741b44: pop esi
        R.ebp = (R.pop()) | 0; // 741b45: pop ebp
        R.ebx = (R.pop()) | 0; // 741b46: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 741b47: add esp, 0x10
        R.rv = R.ret(4); return -1; // 741b4a: ret 0x10
      case 202: // 741b4d
        R.sub(((R.edi >>> 0) & 0xffff), 0x20, 16); // 741b4d: cmp di, 0x20
        if (!R.zf) { pc = 221; continue; } // 741b51: jne 0x741caf
        pc = 203; continue;
      case 203: // 741b57
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 741b57: mov ebx, dword ptr [esp + 0x30]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 741b5b: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 741b5e: dec eax
        if (R.zf) { pc = 210; continue; } // 741b5f: je 0x741bdf
        pc = 204; continue;
      case 204: // 741b61
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 741b61: dec eax
        if (!R.zf) { pc = 269; continue; } // 741b62: jne 0x741f07
        pc = 205; continue;
      default: return pc;
    }
  }
}
function f_741020_24(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 205: // 741b68
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741b68: mov edi, dword ptr [esp + 0x24]
        R.push((R.esi >>> 0)); // 741b6c: push esi
        R.push((R.edi >>> 0)); // 741b6d: push edi
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 741b6e: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 741b73: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741b76: test eax, eax
        if (R.zf) { pc = 207; continue; } // 741b78: je 0x741b8b
        pc = 206; continue;
      case 206: // 741b7a
        R.push((R.ebx >>> 0)); // 741b7a: push ebx
        R.push(0xbb8); // 741b7b: push 0xbb8
        R.push(0x20); // 741b80: push 0x20
        R.push((R.edi >>> 0)); // 741b82: push edi
        R.push((R.esi >>> 0)); // 741b83: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 741b84: mov ecx, ebp
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 741b86: call 0x738340
        pc = 207; continue;
      case 207: // 741b8b
        R.ecx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 741b8b: mov ecx, dword ptr [esi + 0xbf]
        R.push((R.ecx >>> 0)); // 741b91: push ecx
        R.push((R.edi >>> 0)); // 741b92: push edi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 741b93: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 741b98: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741b9b: test eax, eax
        if (R.zf) { pc = 209; continue; } // 741b9d: je 0x741bbd
        pc = 208; continue;
      case 208: // 741b9f
        R.fpush(R.f64(((R.esp + 0x18) | 0))); // 741b9f: fld qword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 3000.0; // 741ba3: fmul qword ptr [0x96d200]
        R.push(0x0); // 741ba9: push 0
        R.push((R.ebx >>> 0)); // 741bab: push ebx
        R.ftol(); // 741bac: call 0x945640
        R.push((R.eax >>> 0)); // 741bb1: push eax
        R.push(0x20); // 741bb2: push 0x20
        R.push((R.edi >>> 0)); // 741bb4: push edi
        R.push((R.esi >>> 0)); // 741bb5: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 741bb6: mov ecx, ebp
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 741bb8: call 0x7386f0
        pc = 209; continue;
      case 209: // 741bbd
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 741bbd: mov edx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 741bc1: push edi
        R.push(0x0); // 741bc2: push 0
        R.push((R.ebx >>> 0)); // 741bc4: push ebx
        R.push((R.edx >>> 0)); // 741bc5: push edx
        R.push(0x80); // 741bc6: push 0x80
        R.push(0x20); // 741bcb: push 0x20
        R.push((R.esi >>> 0)); // 741bcd: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 741bce: mov ecx, ebp
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 741bd0: call 0x736c00
        R.edi = (R.pop()) | 0; // 741bd5: pop edi
        R.esi = (R.pop()) | 0; // 741bd6: pop esi
        R.ebp = (R.pop()) | 0; // 741bd7: pop ebp
        R.ebx = (R.pop()) | 0; // 741bd8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 741bd9: add esp, 0x10
        R.rv = R.ret(4); return -1; // 741bdc: ret 0x10
      default: return pc;
    }
  }
}
function f_741020_25(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 210: // 741bdf
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741bdf: mov edi, dword ptr [esp + 0x24]
        R.push((R.esi >>> 0)); // 741be3: push esi
        R.push((R.edi >>> 0)); // 741be4: push edi
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 741be5: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 741bea: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741bed: test eax, eax
        if (R.zf) { pc = 212; continue; } // 741bef: je 0x741bf9
        pc = 211; continue;
      case 211: // 741bf1
        R.push((R.ebx >>> 0)); // 741bf1: push ebx
        R.push(0x1f4); // 741bf2: push 0x1f4
        pc = 215; continue; // 741bf7: jmp 0x741c14
      case 212: // 741bf9
        R.push((R.esi >>> 0)); // 741bf9: push esi
        R.push((R.edi >>> 0)); // 741bfa: push edi
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 741bfb: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 741c00: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741c03: test eax, eax
        R.push((R.ebx >>> 0)); // 741c05: push ebx
        if (R.zf) { pc = 214; continue; } // 741c06: je 0x741c0f
        pc = 213; continue;
      case 213: // 741c08
        R.push(0xfffffa24); // 741c08: push 0xfffffa24
        pc = 215; continue; // 741c0d: jmp 0x741c14
      case 214: // 741c0f
        R.push(0xfffffe0c); // 741c0f: push 0xfffffe0c
        pc = 215; continue;
      case 215: // 741c14
        R.push(0x20); // 741c14: push 0x20
        R.push((R.edi >>> 0)); // 741c16: push edi
        R.push((R.esi >>> 0)); // 741c17: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 741c18: mov ecx, ebp
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 741c1a: call 0x738340
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 741c1f: mov eax, dword ptr [esi + 0xbf]
        R.push((R.eax >>> 0)); // 741c25: push eax
        R.push((R.edi >>> 0)); // 741c26: push edi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 741c27: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 741c2c: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741c2f: test eax, eax
        if (R.zf) { pc = 217; continue; } // 741c31: je 0x741c4e
        pc = 216; continue;
      case 216: // 741c33
        R.fpush(R.f64(((R.esp + 0x18) | 0))); // 741c33: fld qword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1000.0; // 741c37: fmul qword ptr [0x968908]
        R.push(0x0); // 741c3d: push 0
        R.push((R.ebx >>> 0)); // 741c3f: push ebx
        R.st[0] = R.st[0] - 2000.0; // 741c40: fsub qword ptr [0x9688f8]
        R.ftol(); // 741c46: call 0x945640
        R.push((R.eax >>> 0)); // 741c4b: push eax
        pc = 220; continue; // 741c4c: jmp 0x741c82
      default: return pc;
    }
  }
}
function f_741020_26(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 217: // 741c4e
        R.ecx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 741c4e: mov ecx, dword ptr [esi + 0xbf]
        R.push((R.ecx >>> 0)); // 741c54: push ecx
        R.push((R.edi >>> 0)); // 741c55: push edi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 741c56: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 741c5b: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741c5e: test eax, eax
        R.push(0x0); // 741c60: push 0
        R.push((R.ebx >>> 0)); // 741c62: push ebx
        if (R.zf) { pc = 219; continue; } // 741c63: je 0x741c7d
        pc = 218; continue;
      case 218: // 741c65
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 741c65: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * -1000.0; // 741c69: fmul qword ptr [0x96d7f8]
        R.st[0] = R.st[0] - 2000.0; // 741c6f: fsub qword ptr [0x9688f8]
        R.ftol(); // 741c75: call 0x945640
        R.push((R.eax >>> 0)); // 741c7a: push eax
        pc = 220; continue; // 741c7b: jmp 0x741c82
      case 219: // 741c7d
        R.push(0xfffff830); // 741c7d: push 0xfffff830
        pc = 220; continue;
      case 220: // 741c82
        R.push(0x20); // 741c82: push 0x20
        R.push((R.edi >>> 0)); // 741c84: push edi
        R.push((R.esi >>> 0)); // 741c85: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 741c86: mov ecx, ebp
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 741c88: call 0x7386f0
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 741c8d: mov edx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 741c91: push edi
        R.push(0x0); // 741c92: push 0
        R.push((R.ebx >>> 0)); // 741c94: push ebx
        R.push((R.edx >>> 0)); // 741c95: push edx
        R.push(0x100); // 741c96: push 0x100
        R.push(0x20); // 741c9b: push 0x20
        R.push((R.esi >>> 0)); // 741c9d: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 741c9e: mov ecx, ebp
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 741ca0: call 0x736c00
        R.edi = (R.pop()) | 0; // 741ca5: pop edi
        R.esi = (R.pop()) | 0; // 741ca6: pop esi
        R.ebp = (R.pop()) | 0; // 741ca7: pop ebp
        R.ebx = (R.pop()) | 0; // 741ca8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 741ca9: add esp, 0x10
        R.rv = R.ret(4); return -1; // 741cac: ret 0x10
      case 221: // 741caf
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 741caf: mov ecx, dword ptr [esp + 0x30]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 741cb3: movsx eax, cl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 741cb6: dec eax
        if (R.zf) { pc = 268; continue; } // 741cb7: je 0x741eec
        pc = 222; continue;
      case 222: // 741cbd
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 741cbd: dec eax
        if (R.zf) { pc = 225; continue; } // 741cbe: je 0x741cec
        pc = 223; continue;
      case 223: // 741cc0
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 741cc0: dec eax
        if (!R.zf) { pc = 269; continue; } // 741cc1: jne 0x741f07
        pc = 224; continue;
      default: return pc;
    }
  }
}
function f_741020_27(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 224: // 741cc7
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741cc7: mov eax, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 741ccb: push eax
        R.push(0x0); // 741ccc: push 0
        R.push((R.ecx >>> 0)); // 741cce: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 741ccf: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 741cd3: push ecx
        R.push(0x404); // 741cd4: push 0x404
        R.push((R.edi >>> 0)); // 741cd9: push edi
        R.push((R.esi >>> 0)); // 741cda: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 741cdb: mov ecx, ebp
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 741cdd: call 0x736c00
        R.edi = (R.pop()) | 0; // 741ce2: pop edi
        R.esi = (R.pop()) | 0; // 741ce3: pop esi
        R.ebp = (R.pop()) | 0; // 741ce4: pop ebp
        R.ebx = (R.pop()) | 0; // 741ce5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 741ce6: add esp, 0x10
        R.rv = R.ret(4); return -1; // 741ce9: ret 0x10
      case 225: // 741cec
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 741cec: movsx eax, di
        R.sub((R.eax >>> 0), 0x23, 32); // 741cef: cmp eax, 0x23
        if (!R.cBE) { pc = 267; continue; } // 741cf2: ja 0x741ec3
        pc = 226; continue;
      case 226: // 741cf8
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 741cf8: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_741f20_1u, 0x741f20, 1, ((R.eax + 0x741f20) | 0))) & 0xff) << 0)) | 0; // 741cfa: mov dl, byte ptr [eax + 0x741f20]
        pc = [246, 227, 267][R.edx >>> 0] ?? -2; continue; // 741d00: jmp dword ptr [edx*4 + 0x741f14]
      case 227: // 741d07
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741d07: mov eax, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 741d0b: mov eax, dword ptr [eax + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741d0e: test eax, eax
        if (R.zf) { pc = 267; continue; } // 741d10: je 0x741ec3
        pc = 228; continue;
      case 228: // 741d16
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1a5e, 16); // 741d16: cmp word ptr [eax + 0xb], 0x1a5e
        if (R.cLE) { pc = 267; continue; } // 741d1c: jle 0x741ec3
        pc = 229; continue;
      case 229: // 741d22
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0xea6, 16); // 741d22: cmp word ptr [eax + 0xd], 0xea6
        if (R.cLE) { pc = 267; continue; } // 741d28: jle 0x741ec3
        pc = 230; continue;
      case 230: // 741d2e
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), 0x78, 16); // 741d2e: cmp word ptr [eax + 5], 0x78
        if (R.cLE) { pc = 267; continue; } // 741d33: jle 0x741ec3
        pc = 231; continue;
      case 231: // 741d39
        R.sub(((R.ebx >>> 0) & 0xff), 0x13, 8); // 741d39: cmp bl, 0x13
        if (R.cLE) { pc = 267; continue; } // 741d3c: jle 0x741ec3
        pc = 232; continue;
      case 232: // 741d42
        R.sub(((R.ebx >>> 0) & 0xff), 0x22, 8); // 741d42: cmp bl, 0x22
        if (!R.cL) { pc = 267; continue; } // 741d45: jge 0x741ec3
        pc = 233; continue;
      case 233: // 741d4b
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741d4b: mov ecx, dword ptr [esp + 0x24]
        R.sub(R.m.u8(((R.ecx + 0x57) | 0) >>> 0), 0xa, 8); // 741d4f: cmp byte ptr [ecx + 0x57], 0xa
        if (R.cLE) { pc = 267; continue; } // 741d53: jle 0x741ec3
        pc = 234; continue;
      default: return pc;
    }
  }
}
function f_741020_28(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 234: // 741d59
        R.edx = ((R.ecx >>> 0)) | 0; // 741d59: mov edx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 741d5b: mov al, 6
        R.sub(R.m.u8(((R.edx + 0x5b) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 741d5d: cmp byte ptr [edx + 0x5b], al
        if (!R.cL) { pc = 267; continue; } // 741d60: jge 0x741ec3
        pc = 235; continue;
      case 235: // 741d66
        R.ecx = ((R.edx >>> 0)) | 0; // 741d66: mov ecx, edx
        R.sub(R.m.u8(((R.ecx + 0x5a) | 0) >>> 0), 0xa, 8); // 741d68: cmp byte ptr [ecx + 0x5a], 0xa
        if (R.cLE) { pc = 267; continue; } // 741d6c: jle 0x741ec3
        pc = 236; continue;
      case 236: // 741d72
        R.sub(R.m.u8(((R.ecx + 0x59) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 741d72: cmp byte ptr [ecx + 0x59], al
        if (R.cL) { pc = 238; continue; } // 741d75: jl 0x741d80
        pc = 237; continue;
      case 237: // 741d77
        R.sub(R.m.u8(((R.ecx + 0x5d) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 741d77: cmp byte ptr [ecx + 0x5d], al
        if (!R.cL) { pc = 267; continue; } // 741d7a: jge 0x741ec3
        pc = 238; continue;
      case 238: // 741d80
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 741d80: mov ebx, dword ptr [esp + 0x28]
        R.ecx = ((R.ebx >>> 0)) | 0; // 741d84: mov ecx, ebx
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 741d86: call 0x8676f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741d8b: test eax, eax
        if (!R.zf) { pc = 240; continue; } // 741d8d: jne 0x741d9a
        pc = 239; continue;
      case 239: // 741d8f
        R.eax = (R.m.u32(((R.ebx + 0x45) | 0) >>> 0)) | 0; // 741d8f: mov eax, dword ptr [ebx + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741d92: test eax, eax
        if (R.zf) { pc = 267; continue; } // 741d94: je 0x741ec3
        pc = 240; continue;
      case 240: // 741d9a
        R.sub(R.m.u8(((R.ebx + 0x44) | 0) >>> 0), 0xe7, 8); // 741d9a: cmp byte ptr [ebx + 0x44], 0xe7
        if (!R.cL) { pc = 267; continue; } // 741d9e: jge 0x741ec3
        pc = 241; continue;
      case 241: // 741da4
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 741da4: mov ecx, dword ptr [esp + 0x28]
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 741da8: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741dad: test eax, eax
        if (R.zf) { pc = 267; continue; } // 741daf: je 0x741ec3
        pc = 242; continue;
      case 242: // 741db5
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741db5: mov edx, dword ptr [esp + 0x24]
        R.eax = (((R.m.u8(((R.edx + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 741db9: movsx eax, byte ptr [edx + 0x59]
        R.push((R.eax >>> 0)); // 741dbd: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741dbe: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 741dc3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741dc6: test eax, eax
        if (!R.zf) { pc = 267; continue; } // 741dc8: jne 0x741ec3
        pc = 243; continue;
      case 243: // 741dce
        R.push(0x4); // 741dce: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741dd0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 741dd5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741dd8: test eax, eax
        if (R.zf) { pc = 245; continue; } // 741dda: je 0x741deb
        pc = 244; continue;
      default: return pc;
    }
  }
}
function f_741020_29(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 244: // 741ddc
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741ddc: mov ecx, dword ptr [esp + 0x24]
        R.push(0x0); // 741de0: push 0
        R.push(0x4); // 741de2: push 4
        R.push((R.esi >>> 0)); // 741de4: push esi
        R.push((R.ecx >>> 0)); // 741de5: push ecx
        pc = 266; continue; // 741de6: jmp 0x741eb8
      case 245: // 741deb
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741deb: mov edx, dword ptr [esp + 0x24]
        R.push(0x1); // 741def: push 1
        R.push(0x4); // 741df1: push 4
        R.push((R.esi >>> 0)); // 741df3: push esi
        R.push((R.edx >>> 0)); // 741df4: push edx
        pc = 266; continue; // 741df5: jmp 0x741eb8
      case 246: // 741dfa
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741dfa: mov eax, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 741dfe: mov eax, dword ptr [eax + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741e01: test eax, eax
        if (R.zf) { pc = 267; continue; } // 741e03: je 0x741ec3
        pc = 247; continue;
      case 247: // 741e09
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1a5e, 16); // 741e09: cmp word ptr [eax + 0xb], 0x1a5e
        if (R.cLE) { pc = 267; continue; } // 741e0f: jle 0x741ec3
        pc = 248; continue;
      case 248: // 741e15
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0xea6, 16); // 741e15: cmp word ptr [eax + 0xd], 0xea6
        if (!R.cLE) { pc = 250; continue; } // 741e1b: jg 0x741e2b
        pc = 249; continue;
      case 249: // 741e1d
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 741e1d: mov ecx, dword ptr [esp + 0x28]
        R.sub(R.m.u8(((R.ecx + 0x3d) | 0) >>> 0), 0x64, 8); // 741e21: cmp byte ptr [ecx + 0x3d], 0x64
        if (!R.zf) { pc = 267; continue; } // 741e25: jne 0x741ec3
        pc = 250; continue;
      case 250: // 741e2b
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), 0x78, 16); // 741e2b: cmp word ptr [eax + 5], 0x78
        if (R.cLE) { pc = 267; continue; } // 741e30: jle 0x741ec3
        pc = 251; continue;
      case 251: // 741e36
        R.sub(((R.ebx >>> 0) & 0xff), 0x13, 8); // 741e36: cmp bl, 0x13
        if (R.cLE) { pc = 267; continue; } // 741e39: jle 0x741ec3
        pc = 252; continue;
      case 252: // 741e3f
        R.sub(((R.ebx >>> 0) & 0xff), 0x22, 8); // 741e3f: cmp bl, 0x22
        if (!R.cL) { pc = 267; continue; } // 741e42: jge 0x741ec3
        pc = 253; continue;
      case 253: // 741e44
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741e44: mov edx, dword ptr [esp + 0x24]
        R.sub(R.m.u8(((R.edx + 0x57) | 0) >>> 0), 0xa, 8); // 741e48: cmp byte ptr [edx + 0x57], 0xa
        if (R.cLE) { pc = 267; continue; } // 741e4c: jle 0x741ec3
        pc = 254; continue;
      case 254: // 741e4e
        R.eax = ((R.edx >>> 0)) | 0; // 741e4e: mov eax, edx
        R.sub(R.m.u8(((R.eax + 0x5b) | 0) >>> 0), 0xa, 8); // 741e50: cmp byte ptr [eax + 0x5b], 0xa
        if (!R.cL) { pc = 267; continue; } // 741e54: jge 0x741ec3
        pc = 255; continue;
      case 255: // 741e56
        R.ecx = ((R.edx >>> 0)) | 0; // 741e56: mov ecx, edx
        R.sub(R.m.u8(((R.ecx + 0x59) | 0) >>> 0), 0x6, 8); // 741e58: cmp byte ptr [ecx + 0x59], 6
        if (!R.cL) { pc = 267; continue; } // 741e5c: jge 0x741ec3
        pc = 256; continue;
      default: return pc;
    }
  }
}
function f_741020_30(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 256: // 741e5e
        R.sub(R.m.u8(((R.edx + 0x5d) | 0) >>> 0), 0xa, 8); // 741e5e: cmp byte ptr [edx + 0x5d], 0xa
        if (!R.cL) { pc = 267; continue; } // 741e62: jge 0x741ec3
        pc = 257; continue;
      case 257: // 741e64
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 741e64: mov ebx, dword ptr [esp + 0x28]
        R.ecx = ((R.ebx >>> 0)) | 0; // 741e68: mov ecx, ebx
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 741e6a: call 0x8676f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741e6f: test eax, eax
        if (!R.zf) { pc = 259; continue; } // 741e71: jne 0x741e7a
        pc = 258; continue;
      case 258: // 741e73
        R.eax = (R.m.u32(((R.ebx + 0x45) | 0) >>> 0)) | 0; // 741e73: mov eax, dword ptr [ebx + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741e76: test eax, eax
        if (R.zf) { pc = 267; continue; } // 741e78: je 0x741ec3
        pc = 259; continue;
      case 259: // 741e7a
        R.sub(R.m.u8(((R.ebx + 0x44) | 0) >>> 0), 0xe7, 8); // 741e7a: cmp byte ptr [ebx + 0x44], 0xe7
        if (!R.cL) { pc = 267; continue; } // 741e7e: jge 0x741ec3
        pc = 260; continue;
      case 260: // 741e80
        R.ecx = ((R.ebx >>> 0)) | 0; // 741e80: mov ecx, ebx
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 741e82: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741e87: test eax, eax
        if (R.zf) { pc = 267; continue; } // 741e89: je 0x741ec3
        pc = 261; continue;
      case 261: // 741e8b
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741e8b: mov ebx, dword ptr [esp + 0x24]
        R.eax = (((R.m.u8(((R.ebx + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 741e8f: movsx eax, byte ptr [ebx + 0x59]
        R.push((R.eax >>> 0)); // 741e93: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741e94: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 741e99: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741e9c: test eax, eax
        if (!R.zf) { pc = 267; continue; } // 741e9e: jne 0x741ec3
        pc = 262; continue;
      case 262: // 741ea0
        R.push(0x4); // 741ea0: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 741ea2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 741ea7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 741eaa: test eax, eax
        if (R.zf) { pc = 264; continue; } // 741eac: je 0x741eb2
        pc = 263; continue;
      case 263: // 741eae
        R.push(0x0); // 741eae: push 0
        pc = 265; continue; // 741eb0: jmp 0x741eb4
      case 264: // 741eb2
        R.push(0x1); // 741eb2: push 1
        pc = 265; continue;
      case 265: // 741eb4
        R.push(0x4); // 741eb4: push 4
        R.push((R.esi >>> 0)); // 741eb6: push esi
        R.push((R.ebx >>> 0)); // 741eb7: push ebx
        pc = 266; continue;
      case 266: // 741eb8
        R.ecx = (R.m.u32(((0xae2a30) | 0) >>> 0)) | 0; // 741eb8: mov ecx, dword ptr [0xae2a30]
        R.call(0x56a100, { n: 4, thisEcx: true, calleeClean: true }); // 741ebe: call 0x56a100
        pc = 267; continue;
      default: return pc;
    }
  }
}
function f_741020_31(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 267: // 741ec3
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741ec3: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 741ec7: mov edx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 741ecb: mov eax, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 741ecf: push ecx
        R.push(0x0); // 741ed0: push 0
        R.push((R.edx >>> 0)); // 741ed2: push edx
        R.push((R.eax >>> 0)); // 741ed3: push eax
        R.push(0x480); // 741ed4: push 0x480
        R.push((R.edi >>> 0)); // 741ed9: push edi
        R.push((R.esi >>> 0)); // 741eda: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 741edb: mov ecx, ebp
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 741edd: call 0x736c00
        R.edi = (R.pop()) | 0; // 741ee2: pop edi
        R.esi = (R.pop()) | 0; // 741ee3: pop esi
        R.ebp = (R.pop()) | 0; // 741ee4: pop ebp
        R.ebx = (R.pop()) | 0; // 741ee5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 741ee6: add esp, 0x10
        R.rv = R.ret(4); return -1; // 741ee9: ret 0x10
      case 268: // 741eec
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 741eec: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 741ef0: mov eax, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 741ef4: push edx
        R.push(0x0); // 741ef5: push 0
        R.push((R.ecx >>> 0)); // 741ef7: push ecx
        R.push((R.eax >>> 0)); // 741ef8: push eax
        R.push(0x500); // 741ef9: push 0x500
        R.push((R.edi >>> 0)); // 741efe: push edi
        R.push((R.esi >>> 0)); // 741eff: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 741f00: mov ecx, ebp
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 741f02: call 0x736c00
        pc = 269; continue;
      case 269: // 741f07
        R.edi = (R.pop()) | 0; // 741f07: pop edi
        R.esi = (R.pop()) | 0; // 741f08: pop esi
        R.ebp = (R.pop()) | 0; // 741f09: pop ebp
        R.ebx = (R.pop()) | 0; // 741f0a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 741f0b: add esp, 0x10
        R.rv = R.ret(4); return -1; // 741f0e: ret 0x10
      default: return pc;
    }
  }
}
export function f_741020(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 270) throw new Error(`f_741020: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_741020_0(R, pc); break;
      case 1: np = f_741020_1(R, pc); break;
      case 2: np = f_741020_2(R, pc); break;
      case 3: np = f_741020_3(R, pc); break;
      case 4: np = f_741020_4(R, pc); break;
      case 5: np = f_741020_5(R, pc); break;
      case 6: np = f_741020_6(R, pc); break;
      case 7: np = f_741020_7(R, pc); break;
      case 8: np = f_741020_8(R, pc); break;
      case 9: np = f_741020_9(R, pc); break;
      case 10: np = f_741020_10(R, pc); break;
      case 11: np = f_741020_11(R, pc); break;
      case 12: np = f_741020_12(R, pc); break;
      case 13: np = f_741020_13(R, pc); break;
      case 14: np = f_741020_14(R, pc); break;
      case 15: np = f_741020_15(R, pc); break;
      case 16: np = f_741020_16(R, pc); break;
      case 17: np = f_741020_17(R, pc); break;
      case 18: np = f_741020_18(R, pc); break;
      case 19: np = f_741020_19(R, pc); break;
      case 20: np = f_741020_20(R, pc); break;
      case 21: np = f_741020_21(R, pc); break;
      case 22: np = f_741020_22(R, pc); break;
      case 23: np = f_741020_23(R, pc); break;
      case 24: np = f_741020_24(R, pc); break;
      case 25: np = f_741020_25(R, pc); break;
      case 26: np = f_741020_26(R, pc); break;
      case 27: np = f_741020_27(R, pc); break;
      case 28: np = f_741020_28(R, pc); break;
      case 29: np = f_741020_29(R, pc); break;
      case 30: np = f_741020_30(R, pc); break;
      case 31: np = f_741020_31(R, pc); break;
      default: throw new Error(`f_741020: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_741020: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_741020.shared = true;
