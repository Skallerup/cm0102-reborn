// 0x8d1da0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1c, 5e8290=9, 68d020=0t, 68d040=0t, 68d1b0=0t, 7875e0=1c, 7c1e30=4tcf, 842180=5tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x8d1da0, 0x8d1ded, 0x8d1e06, 0x8d1e24, 0x8d1e39, 0x8d1e51, 0x8d1e53, 0x8d1e63, 0x8d1e78, 0x8d1e9b, 0x8d1eaa, 0x8d1eb1, 0x8d1ebf, 0x8d1ef1, 0x8d1f1b, 0x8d1f24, 0x8d1f44, 0x8d1fa7, 0x8d1fba, 0x8d1fc8, 0x8d2007, 0x8d2012, 0x8d202c, 0x8d2041, 0x8d204c, 0x8d2064, 0x8d2066, 0x8d206d, 0x8d207a, 0x8d2088, 0x8d208f, 0x8d209b, 0x8d20ab, 0x8d20b2, 0x8d20bc, 0x8d20c3, 0x8d20ca, 0x8d20d1, 0x8d20d8, 0x8d20df, 0x8d20e6, 0x8d20f0, 0x8d20fb, 0x8d2106, 0x8d210e, 0x8d2147, 0x8d2156, 0x8d2164, 0x8d2182, 0x8d2191, 0x8d21af, 0x8d21c4, 0x8d21cf, 0x8d21f2, 0x8d2200, 0x8d220e, 0x8d221a, 0x8d2233, 0x8d2238, 0x8d2243, 0x8d224e, 0x8d226d, 0x8d2280, 0x8d228a, 0x8d2296, 0x8d229d, 0x8d22a7, 0x8d22ae, 0x8d22b8, 0x8d22bf, 0x8d22ca, 0x8d22cf, 0x8d22da, 0x8d22e5, 0x8d22e9, 0x8d231e, 0x8d2329, 0x8d2337, 0x8d2345, 0x8d2351, 0x8d2371, 0x8d237c, 0x8d2387, 0x8d23ab, 0x8d23b7, 0x8d23be, 0x8d23c3, 0x8d23c5, 0x8d23da, 0x8d23e5, 0x8d23ff, 0x8d2414, 0x8d241f, 0x8d2437, 0x8d2439, 0x8d2440, 0x8d2446, 0x8d2453, 0x8d247b, 0x8d2486, 0x8d2490, 0x8d2495, 0x8d2497, 0x8d249b, 0x8d24a0, 0x8d24a2, 0x8d24ae, 0x8d24b6, 0x8d24ba, 0x8d24c4, 0x8d24ce, 0x8d24d6, 0x8d24e0, 0x8d24e9, 0x8d24f5, 0x8d24f9, 0x8d2501, 0x8d2509, 0x8d250b, 0x8d2513, 0x8d2517, 0x8d251b, 0x8d251f, 0x8d2531, 0x8d2539, 0x8d2545, 0x8d2549, 0x8d2553, 0x8d2557, 0x8d2561, 0x8d2570, 0x8d2578, 0x8d257c, 0x8d2580, 0x8d2584, 0x8d2586, 0x8d2588, 0x8d2597, 0x8d259f, 0x8d25aa, 0x8d25b7, 0x8d25b9, 0x8d25cb, 0x8d25cd, 0x8d2630, 0x8d263a, 0x8d2644, 0x8d2651, 0x8d265e, 0x8d2669, 0x8d266f, 0x8d267c]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 15]);
function f_8d1da0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 8d1da0
        R.push(0xffffffff); // 8d1da0: push -1
        R.push(0x9640fb); // 8d1da2: push 0x9640fb
        R.eax = (0) | 0; // 8d1da7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8d1dad: push eax
        /* fs */ // 8d1dae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x230, 32)) | 0; // 8d1db5: sub esp, 0x230
        R.push((R.ebx >>> 0)); // 8d1dbb: push ebx
        R.push((R.ebp >>> 0)); // 8d1dbc: push ebp
        R.push((R.esi >>> 0)); // 8d1dbd: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8d1dbe: mov esi, ecx
        R.push((R.edi >>> 0)); // 8d1dc0: push edi
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8d1dc1: lea ecx, [esp + 0x30]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8d1dc5: xor bl, bl
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8d1dc7: call 0x68d020
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x254) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d1dcc: mov al, byte ptr [esp + 0x254]
        R.ebp = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 8d1dd3: mov ebp, dword ptr [esp + 0x250]
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 8d1dda: test al, 2
        R.m.w32(((R.esp + 0x248) | 0) >>> 0, 0x0); // 8d1ddc: mov dword ptr [esp + 0x248], 0
        if (R.zf) { pc = 10; continue; } // 8d1de7: je 0x8d1eaa
        pc = 1; continue;
      case 1: // 8d1ded
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d1ded: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8d1df3: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 8d1df4: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1df9: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d1dfb: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 10; continue; } // 8d1e00: je 0x8d1eaa
        pc = 2; continue;
      case 2: // 8d1e06
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d1e06: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d1e09: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1e0f: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d1e11: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d1e14: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1e17: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8d1e19: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1e1c: test eax, eax
        if (R.zf) { pc = 10; continue; } // 8d1e1e: je 0x8d1eaa
        pc = 3; continue;
      case 3: // 8d1e24
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d1e24: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8d1e2a: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 8d1e2b: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1e30: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d1e32: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 5; continue; } // 8d1e37: je 0x8d1e51
        pc = 4; continue;
      case 4: // 8d1e39
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d1e39: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d1e3c: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d1e42: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d1e45: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1e48: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1e4a: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8d1e4c: lea eax, [edx + ecx*4]
        pc = 6; continue; // 8d1e4f: jmp 0x8d1e53
      case 5: // 8d1e51
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d1e51: xor eax, eax
        pc = 6; continue;
      default: return pc;
    }
  }
}
function f_8d1da0_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 6: // 8d1e53
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d1e53: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 8d1e59: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8d1e5a: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1e5f: test eax, eax
        if (R.zf) { pc = 10; continue; } // 8d1e61: je 0x8d1eaa
        pc = 7; continue;
      case 7: // 8d1e63
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d1e63: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8d1e69: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 8d1e6a: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1e6f: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d1e71: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 9; continue; } // 8d1e76: je 0x8d1e9b
        pc = 8; continue;
      case 8: // 8d1e78
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d1e78: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d1e7b: mov edx, dword ptr [0xae23b4]
        R.edi = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 8d1e81: mov edi, dword ptr [esp + 0x258]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8d1e88: mov bl, 1
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d1e8a: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d1e8d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1e90: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1e92: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8d1e94: lea eax, [edx + ecx*4]
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 8d1e97: mov dword ptr [edi], eax
        pc = 11; continue; // 8d1e99: jmp 0x8d1eb1
      case 9: // 8d1e9b
        R.edi = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 8d1e9b: mov edi, dword ptr [esp + 0x258]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d1ea2: xor eax, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8d1ea4: mov bl, 1
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 8d1ea6: mov dword ptr [edi], eax
        pc = 11; continue; // 8d1ea8: jmp 0x8d1eb1
      case 10: // 8d1eaa
        R.edi = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 8d1eaa: mov edi, dword ptr [esp + 0x258]
        pc = 11; continue;
      case 11: // 8d1eb1
        R.logic(R.m.u8(((R.esp + 0x254) | 0) >>> 0) & 0x8, 8); // 8d1eb1: test byte ptr [esp + 0x254], 8
        if (R.zf) { pc = 18; continue; } // 8d1eb9: je 0x8d1fba
        pc = 12; continue;
      case 12: // 8d1ebf
        R.ecx = (R.m.u32(((R.esi + 0x856) | 0) >>> 0)) | 0; // 8d1ebf: mov ecx, dword ptr [esi + 0x856]
        R.push(0x0); // 8d1ec5: push 0
        R.push(0x1); // 8d1ec7: push 1
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 8d1ec9: lea eax, [esp + 0x38]
        R.push(0x1); // 8d1ecd: push 1
        R.push((R.eax >>> 0)); // 8d1ecf: push eax
        R.push((R.ebp >>> 0)); // 8d1ed0: push ebp
        R.call(0x842180, { n: 5, thisEcx: true, calleeClean: true }); // 8d1ed1: call 0x842180
        R.ecx = (R.m.u32(((R.esp + 0x32) | 0) >>> 0)) | 0; // 8d1ed6: mov ecx, dword ptr [esp + 0x32]
        R.m.w32(((R.esp + 0x3a) | 0) >>> 0, (R.ecx >>> 0)); // 8d1eda: mov dword ptr [esp + 0x3a], ecx
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8d1ede: lea ecx, [esp + 0x30]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d1ee2: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 8d1ee7: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d1ee9: test esi, esi
        if (R.zf) { pc = 18; continue; } // 8d1eeb: je 0x8d1fba
        pc = 13; continue;
      default: return pc;
    }
  }
}
function f_8d1da0_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 13: // 8d1ef1
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d1ef1: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d1ef4: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1efa: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d1efc: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d1eff: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1f02: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d1f04: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d1f07: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 8d1f0d: push edx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8d1f0e: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1f13: test eax, eax
        if (R.zf) { pc = 17; continue; } // 8d1f15: je 0x8d1fa7
        pc = 14; continue;
      case 14: // 8d1f1b
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x25c) | 0) >>> 0), 8); // 8d1f1b: cmp bl, byte ptr [esp + 0x25c]
        if (!R.cL) { pc = 16; continue; } // 8d1f22: jge 0x8d1f44
        pc = 15; continue;
      case 15: // 8d1f24
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d1f24: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d1f27: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1f2d: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d1f2f: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d1f32: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1f35: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8d1f37: lea eax, [edx + ecx*4]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d1f3a: movsx ecx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d1f3d: inc bl
        R.m.w32(((R.edi + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 8d1f3f: mov dword ptr [edi + ecx*4], eax
        pc = 17; continue; // 8d1f42: jmp 0x8d1fa7
      case 16: // 8d1f44
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 8d1f44: lea edx, [esp + 0x40]
        R.eax = (((R.esp + 0x140) | 0)) | 0; // 8d1f48: lea eax, [esp + 0x140]
        R.push((R.edx >>> 0)); // 8d1f4f: push edx
        R.push((R.eax >>> 0)); // 8d1f50: push eax
        R.push(0x0); // 8d1f51: push 0
        R.push(0x0); // 8d1f53: push 0
        R.push(0xa8d514); // 8d1f55: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8d1f5a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8d1f5f: add esp, 0x14
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 8d1f62: lea ecx, [esp + 0x40]
        R.edx = (((R.esp + 0x140) | 0)) | 0; // 8d1f66: lea edx, [esp + 0x140]
        R.push(0x3aa4); // 8d1f6d: push 0x3aa4
        R.push((R.ecx >>> 0)); // 8d1f72: push ecx
        R.push((R.edx >>> 0)); // 8d1f73: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8d1f74: call 0x90d130
        R.push((R.eax >>> 0)); // 8d1f79: push eax
        R.push(0x9870e8); // 8d1f7a: push 0x9870e8
        R.push(0xae24d0); // 8d1f7f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8d1f84: call 0x944c9f
        R.push(0x0); // 8d1f89: push 0
        R.push(0xae24d0); // 8d1f8b: push 0xae24d0
        R.push(0x9870e0); // 8d1f90: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8d1f95: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8d1f9a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8d1f9d: mov dword ptr [0xb67a34], 0
        pc = 17; continue;
      default: return pc;
    }
  }
}
function f_8d1da0_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 17: // 8d1fa7
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8d1fa7: lea ecx, [esp + 0x30]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d1fab: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 8d1fb0: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d1fb2: test esi, esi
        if (!R.zf) { pc = 13; continue; } // 8d1fb4: jne 0x8d1ef1
        pc = 18; continue;
      case 18: // 8d1fba
        R.logic(R.m.u8(((R.esp + 0x254) | 0) >>> 0) & 0x10, 8); // 8d1fba: test byte ptr [esp + 0x254], 0x10
        if (R.zf) { pc = 144; continue; } // 8d1fc2: je 0x8d2630
        pc = 19; continue;
      case 19: // 8d1fc8
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d1fc8: mov ecx, dword ptr [0xae1050]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8d1fce: xor esi, esi
        R.push((R.ebp >>> 0)); // 8d1fd0: push ebp
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, 0x0); // 8d1fd1: mov byte ptr [esp + 0x1a], 0
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 8d1fd6: mov byte ptr [esp + 0x18], 0
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x0); // 8d1fdb: mov byte ptr [esp + 0x17], 0
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, 0x0); // 8d1fe0: mov byte ptr [esp + 0x19], 0
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 8d1fe5: mov dword ptr [esp + 0x28], esi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 8d1fe9: mov dword ptr [esp + 0x30], esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 8d1fed: mov dword ptr [esp + 0x2c], esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 8d1ff1: mov dword ptr [esp + 0x24], esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 8d1ff5: mov dword ptr [esp + 0x20], esi
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 8d1ff9: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8d1ffe: cmp eax, esi
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d2000: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 27; continue; } // 8d2005: je 0x8d206d
        pc = 20; continue;
      case 20: // 8d2007
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d2007: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d200a: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8d200d: cmp cl, 5
        if (R.zf) { pc = 27; continue; } // 8d2010: je 0x8d206d
        pc = 21; continue;
      case 21: // 8d2012
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d2012: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d2015: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d201b: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d201d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d2020: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d2023: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d2025: lea eax, [ecx + edx*4]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8d2028: cmp eax, esi
        if (R.zf) { pc = 27; continue; } // 8d202a: je 0x8d206d
        pc = 22; continue;
      case 22: // 8d202c
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d202c: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8d2032: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 8d2033: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8d2038: cmp eax, esi
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d203a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 25; continue; } // 8d203f: je 0x8d2064
        pc = 23; continue;
      case 23: // 8d2041
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d2041: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d2044: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8d2047: cmp dl, 5
        if (R.zf) { pc = 25; continue; } // 8d204a: je 0x8d2064
        pc = 24; continue;
      default: return pc;
    }
  }
}
function f_8d1da0_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 24: // 8d204c
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d204c: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d204f: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d2055: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d2058: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d205b: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d205d: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8d205f: lea eax, [edx + ecx*4]
        pc = 26; continue; // 8d2062: jmp 0x8d2066
      case 25: // 8d2064
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2064: xor eax, eax
        pc = 26; continue;
      case 26: // 8d2066
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 8d2066: mov eax, dword ptr [eax + 0x57]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8d2069: mov dword ptr [esp + 0x1c], eax
        pc = 27; continue;
      case 27: // 8d206d
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 8d206d: mov eax, dword ptr [ebp + 0x61]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8d2070: xor esi, esi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8d2072: xor ecx, ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8d2074: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2076: test eax, eax
        if (R.zf) { pc = 29; continue; } // 8d2078: je 0x8d2088
        pc = 28; continue;
      case 28: // 8d207a
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d207a: mov si, word ptr [eax + 0xb]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d207e: mov cx, word ptr [eax + 9]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d2082: mov di, word ptr [eax + 0xd]
        pc = 31; continue; // 8d2086: jmp 0x8d209b
      case 29: // 8d2088
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 8d2088: mov edx, dword ptr [ebp + 0x69]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8d208b: test edx, edx
        if (R.zf) { pc = 31; continue; } // 8d208d: je 0x8d209b
        pc = 30; continue;
      case 30: // 8d208f
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d208f: mov si, word ptr [edx + 0xa]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d2093: mov cx, word ptr [edx + 8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d2097: mov di, word ptr [edx + 0xc]
        pc = 31; continue;
      case 31: // 8d209b
        R.edx = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 8d209b: mov edx, dword ptr [esp + 0x254]
        R.logic(((R.edx >>> 8) & 0xff) & 0x2, 8); // 8d20a2: test dh, 2
        if (R.zf) { pc = 66; continue; } // 8d20a5: je 0x8d22a7
        pc = 32; continue;
      case 32: // 8d20ab
        R.sub(((R.edi >>> 0) & 0xffff), 0x251c, 16); // 8d20ab: cmp di, 0x251c
        if (R.cLE) { pc = 34; continue; } // 8d20b0: jle 0x8d20bc
        pc = 33; continue;
      case 33: // 8d20b2
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x1); // 8d20b2: mov byte ptr [esp + 0x16], 1
        pc = 95; continue; // 8d20b7: jmp 0x8d2440
      case 34: // 8d20bc
        R.sub(((R.edi >>> 0) & 0xffff), 0x2328, 16); // 8d20bc: cmp di, 0x2328
        if (R.cLE) { pc = 41; continue; } // 8d20c1: jle 0x8d20f0
        pc = 35; continue;
      case 35: // 8d20c3
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 8d20c3: mov eax, dword ptr [ebp + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d20c6: test eax, eax
        if (R.zf) { pc = 37; continue; } // 8d20c8: je 0x8d20d1
        pc = 36; continue;
      default: return pc;
    }
  }
}
function f_8d1da0_5(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 36: // 8d20ca
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 8d20ca: mov ecx, dword ptr [eax + 0x71]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 8d20cd: mov dword ptr [esp + 0x24], ecx
        pc = 37; continue;
      case 37: // 8d20d1
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 8d20d1: mov eax, dword ptr [ebp + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d20d4: test eax, eax
        if (R.zf) { pc = 40; continue; } // 8d20d6: je 0x8d20e6
        pc = 38; continue;
      case 38: // 8d20d8
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 8d20d8: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d20db: test eax, eax
        if (R.zf) { pc = 40; continue; } // 8d20dd: je 0x8d20e6
        pc = 39; continue;
      case 39: // 8d20df
        R.edx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 8d20df: mov edx, dword ptr [eax + 0x71]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 8d20e2: mov dword ptr [esp + 0x2c], edx
        pc = 40; continue;
      case 40: // 8d20e6
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x1); // 8d20e6: mov byte ptr [esp + 0x14], 1
        pc = 95; continue; // 8d20eb: jmp 0x8d2440
      case 41: // 8d20f0
        R.sub(((R.ecx >>> 0) & 0xffff), 0x206c, 16); // 8d20f0: cmp cx, 0x206c
        if (!R.cLE) { pc = 63; continue; } // 8d20f5: jg 0x8d228a
        pc = 42; continue;
      case 42: // 8d20fb
        R.sub(((R.esi >>> 0) & 0xffff), 0x206c, 16); // 8d20fb: cmp si, 0x206c
        if (!R.cLE) { pc = 63; continue; } // 8d2100: jg 0x8d228a
        pc = 43; continue;
      case 43: // 8d2106
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2106: test eax, eax
        if (R.zf) { pc = 54; continue; } // 8d2108: je 0x8d2200
        pc = 44; continue;
      case 44: // 8d210e
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 8d210e: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 8d2114: push 0x40d00000
        R.push(0x12); // 8d2119: push 0x12
        R.push(0x2); // 8d211b: push 2
        R.push((R.eax >>> 0)); // 8d211d: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 8d211e: call 0x7c1e30
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8d2123: movsx eax, si
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8d2126: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8d212a: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.00015; // 8d212e: fmul qword ptr [0x970430]
        R.st[0] = 9.25 - R.st[0]; // 8d2134: fsubr qword ptr [0x970428]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8d213a: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8d213c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8d213e: test ah, 1
        if (R.zf) { pc = 54; continue; } // 8d2141: je 0x8d2200
        pc = 45; continue;
      case 45: // 8d2147
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 8d2147: mov ecx, dword ptr [ebp + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0xbb8, 16); // 8d214a: cmp word ptr [ecx + 0xb], 0xbb8
        if (R.cLE) { pc = 54; continue; } // 8d2150: jle 0x8d2200
        pc = 46; continue;
      case 46: // 8d2156
        R.logic(R.m.u8(((R.esp + 0x254) | 0) >>> 0) & 0x80, 8); // 8d2156: test byte ptr [esp + 0x254], 0x80
        if (R.zf) { pc = 54; continue; } // 8d215e: je 0x8d2200
        pc = 47; continue;
      default: return pc;
    }
  }
}
function f_8d1da0_6(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 47: // 8d2164
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d2164: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8d216a: push ebp
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x1); // 8d216b: mov byte ptr [esp + 0x17], 1
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 8d2170: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2175: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d2177: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 95; continue; } // 8d217c: je 0x8d2440
        pc = 48; continue;
      case 48: // 8d2182
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d2182: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d2185: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8d2188: cmp dl, 5
        if (R.zf) { pc = 95; continue; } // 8d218b: je 0x8d2440
        pc = 49; continue;
      case 49: // 8d2191
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d2191: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d2194: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d219a: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d219c: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d219f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d21a2: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8d21a4: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d21a7: test eax, eax
        if (R.zf) { pc = 95; continue; } // 8d21a9: je 0x8d2440
        pc = 50; continue;
      case 50: // 8d21af
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d21af: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8d21b5: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 8d21b6: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d21bb: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d21bd: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 53; continue; } // 8d21c2: je 0x8d21f2
        pc = 51; continue;
      case 51: // 8d21c4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d21c4: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d21c7: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8d21ca: cmp cl, 5
        if (R.zf) { pc = 53; continue; } // 8d21cd: je 0x8d21f2
        pc = 52; continue;
      case 52: // 8d21cf
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d21cf: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d21d2: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d21d8: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d21db: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d21de: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d21e0: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d21e2: lea eax, [ecx + edx*4]
        R.edx = (R.m.u32(((R.ecx + R.edx * 4 + 0x53) | 0) >>> 0)) | 0; // 8d21e5: mov edx, dword ptr [ecx + edx*4 + 0x53]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 8d21e9: mov dword ptr [esp + 0x20], edx
        pc = 95; continue; // 8d21ed: jmp 0x8d2440
      case 53: // 8d21f2
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d21f2: xor eax, eax
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 8d21f4: mov edx, dword ptr [eax + 0x53]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 8d21f7: mov dword ptr [esp + 0x20], edx
        pc = 95; continue; // 8d21fb: jmp 0x8d2440
      case 54: // 8d2200
        R.logic(R.m.u8(((R.esp + 0x254) | 0) >>> 0) & 0x40, 8); // 8d2200: test byte ptr [esp + 0x254], 0x40
        if (R.zf) { pc = 95; continue; } // 8d2208: je 0x8d2440
        pc = 55; continue;
      default: return pc;
    }
  }
}
function f_8d1da0_7(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 55: // 8d220e
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8d220e: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2212: test eax, eax
        if (R.zf) { pc = 95; continue; } // 8d2214: je 0x8d2440
        pc = 56; continue;
      case 56: // 8d221a
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 8d221a: movsx eax, word ptr [eax + 0x69]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 8d221e: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 8d2221: lea eax, [eax + ecx*8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8d2224: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8d2227: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 8d222a: shl eax, 1
        R.sub((R.eax >>> 0), 0x1388, 32); // 8d222c: cmp eax, 0x1388
        if (!R.cLE) { pc = 58; continue; } // 8d2231: jg 0x8d2238
        pc = 57; continue;
      case 57: // 8d2233
        R.eax = (0x1388) | 0; // 8d2233: mov eax, 0x1388
        pc = 58; continue;
      case 58: // 8d2238
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8d2238: movsx ecx, si
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8d223b: cmp ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8d223d: mov dword ptr [esp + 0x18], ecx
        if (!R.cLE) { pc = 62; continue; } // 8d2241: jg 0x8d2280
        pc = 59; continue;
      case 59: // 8d2243
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 8d2243: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2246: test eax, eax
        if (R.zf) { pc = 95; continue; } // 8d2248: je 0x8d2440
        pc = 60; continue;
      case 60: // 8d224e
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 8d224e: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 8d2254: push 0x40d00000
        R.push(0x12); // 8d2259: push 0x12
        R.push(0x2); // 8d225b: push 2
        R.push((R.eax >>> 0)); // 8d225d: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 8d225e: call 0x7c1e30
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8d2263: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.00015; // 8d2267: fmul qword ptr [0x970430]
        pc = 61; continue;
      case 61: // 8d226d
        R.st[0] = 9.0 - R.st[0]; // 8d226d: fsubr qword ptr [0x96d230]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8d2273: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8d2275: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8d2277: test ah, 1
        if (R.zf) { pc = 95; continue; } // 8d227a: je 0x8d2440
        pc = 62; continue;
      case 62: // 8d2280
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x1); // 8d2280: mov byte ptr [esp + 0x15], 1
        pc = 95; continue; // 8d2285: jmp 0x8d2440
      case 63: // 8d228a
        R.sub(((R.ecx >>> 0) & 0xffff), 0x206c, 16); // 8d228a: cmp cx, 0x206c
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 8d228f: mov byte ptr [esp + 0x13], 1
        if (R.cLE) { pc = 65; continue; } // 8d2294: jle 0x8d229d
        pc = 64; continue;
      case 64: // 8d2296
        R.edx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 8d2296: mov edx, dword ptr [ebp + 0x1a]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 8d2299: mov dword ptr [esp + 0x28], edx
        pc = 65; continue;
      default: return pc;
    }
  }
}
function f_8d1da0_8(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 65: // 8d229d
        R.sub(((R.esi >>> 0) & 0xffff), 0x206c, 16); // 8d229d: cmp si, 0x206c
        pc = 86; continue; // 8d22a2: jmp 0x8d23c3
      case 66: // 8d22a7
        R.sub(((R.edi >>> 0) & 0xffff), 0x23f0, 16); // 8d22a7: cmp di, 0x23f0
        if (R.cLE) { pc = 68; continue; } // 8d22ac: jle 0x8d22b8
        pc = 67; continue;
      case 67: // 8d22ae
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x1); // 8d22ae: mov byte ptr [esp + 0x16], 1
        pc = 95; continue; // 8d22b3: jmp 0x8d2440
      case 68: // 8d22b8
        R.sub(((R.edi >>> 0) & 0xffff), 0x206c, 16); // 8d22b8: cmp di, 0x206c
        if (R.cLE) { pc = 71; continue; } // 8d22bd: jle 0x8d22cf
        pc = 69; continue;
      case 69: // 8d22bf
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 8d22bf: mov eax, dword ptr [ebp + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d22c2: test eax, eax
        if (R.zf) { pc = 37; continue; } // 8d22c4: je 0x8d20d1
        pc = 70; continue;
      case 70: // 8d22ca
        pc = 36; continue; // 8d22ca: jmp 0x8d20ca
      case 71: // 8d22cf
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1c20, 16); // 8d22cf: cmp cx, 0x1c20
        if (!R.cLE) { pc = 83; continue; } // 8d22d4: jg 0x8d23ab
        pc = 72; continue;
      case 72: // 8d22da
        R.sub(((R.esi >>> 0) & 0xffff), 0x1c20, 16); // 8d22da: cmp si, 0x1c20
        if (!R.cLE) { pc = 83; continue; } // 8d22df: jg 0x8d23ab
        pc = 73; continue;
      case 73: // 8d22e5
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d22e5: test eax, eax
        if (R.zf) { pc = 77; continue; } // 8d22e7: je 0x8d2337
        pc = 74; continue;
      case 74: // 8d22e9
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 8d22e9: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 8d22ef: push 0x40d00000
        R.push(0x12); // 8d22f4: push 0x12
        R.push(0x2); // 8d22f6: push 2
        R.push((R.eax >>> 0)); // 8d22f8: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 8d22f9: call 0x7c1e30
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8d22fe: movsx eax, si
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8d2301: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8d2305: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.00025; // 8d2309: fmul qword ptr [0x96a680]
        R.st[0] = 9.25 - R.st[0]; // 8d230f: fsubr qword ptr [0x970428]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8d2315: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8d2317: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8d2319: test ah, 1
        if (R.zf) { pc = 77; continue; } // 8d231c: je 0x8d2337
        pc = 75; continue;
      case 75: // 8d231e
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 8d231e: mov ecx, dword ptr [ebp + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0xbb8, 16); // 8d2321: cmp word ptr [ecx + 0xb], 0xbb8
        if (R.cLE) { pc = 77; continue; } // 8d2327: jle 0x8d2337
        pc = 76; continue;
      case 76: // 8d2329
        R.logic(R.m.u8(((R.esp + 0x254) | 0) >>> 0) & 0x80, 8); // 8d2329: test byte ptr [esp + 0x254], 0x80
        if (!R.zf) { pc = 47; continue; } // 8d2331: jne 0x8d2164
        pc = 77; continue;
      default: return pc;
    }
  }
}
function f_8d1da0_9(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 77: // 8d2337
        R.logic(R.m.u8(((R.esp + 0x254) | 0) >>> 0) & 0x40, 8); // 8d2337: test byte ptr [esp + 0x254], 0x40
        if (R.zf) { pc = 95; continue; } // 8d233f: je 0x8d2440
        pc = 78; continue;
      case 78: // 8d2345
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8d2345: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2349: test eax, eax
        if (R.zf) { pc = 95; continue; } // 8d234b: je 0x8d2440
        pc = 79; continue;
      case 79: // 8d2351
        R.ecx = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 8d2351: movsx ecx, word ptr [eax + 0x69]
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8d2355: movsx edx, si
        R.eax = (((R.ecx * 8) | 0)) | 0; // 8d2358: lea eax, [ecx*8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8d235f: mov dword ptr [esp + 0x18], edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8d2363: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8d2365: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d2368: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 8d236b: shl ecx, 1
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8d236d: cmp edx, ecx
        if (R.cLE) { pc = 81; continue; } // 8d236f: jle 0x8d237c
        pc = 80; continue;
      case 80: // 8d2371
        R.sub(((R.esi >>> 0) & 0xffff), 0x9c4, 16); // 8d2371: cmp si, 0x9c4
        if (!R.cLE) { pc = 62; continue; } // 8d2376: jg 0x8d2280
        pc = 81; continue;
      case 81: // 8d237c
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 8d237c: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d237f: test eax, eax
        if (R.zf) { pc = 95; continue; } // 8d2381: je 0x8d2440
        pc = 82; continue;
      case 82: // 8d2387
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 8d2387: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 8d238d: push 0x40d00000
        R.push(0x12); // 8d2392: push 0x12
        R.push(0x2); // 8d2394: push 2
        R.push((R.eax >>> 0)); // 8d2396: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 8d2397: call 0x7c1e30
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8d239c: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.00025; // 8d23a0: fmul qword ptr [0x96a680]
        pc = 61; continue; // 8d23a6: jmp 0x8d226d
      case 83: // 8d23ab
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1c20, 16); // 8d23ab: cmp cx, 0x1c20
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 8d23b0: mov byte ptr [esp + 0x13], 1
        if (R.cLE) { pc = 85; continue; } // 8d23b5: jle 0x8d23be
        pc = 84; continue;
      case 84: // 8d23b7
        R.edx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 8d23b7: mov edx, dword ptr [ebp + 0x1a]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 8d23ba: mov dword ptr [esp + 0x28], edx
        pc = 85; continue;
      case 85: // 8d23be
        R.sub(((R.esi >>> 0) & 0xffff), 0x1c20, 16); // 8d23be: cmp si, 0x1c20
        pc = 86; continue;
      case 86: // 8d23c3
        if (R.cLE) { pc = 95; continue; } // 8d23c3: jle 0x8d2440
        pc = 87; continue;
      default: return pc;
    }
  }
}
function f_8d1da0_10(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 87: // 8d23c5
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d23c5: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8d23cb: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 8d23cc: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d23d1: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d23d3: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 95; continue; } // 8d23d8: je 0x8d2440
        pc = 88; continue;
      case 88: // 8d23da
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d23da: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d23dd: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8d23e0: cmp cl, 5
        if (R.zf) { pc = 95; continue; } // 8d23e3: je 0x8d2440
        pc = 89; continue;
      case 89: // 8d23e5
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d23e5: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d23e8: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d23ee: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d23f0: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d23f3: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d23f6: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d23f8: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d23fb: test eax, eax
        if (R.zf) { pc = 95; continue; } // 8d23fd: je 0x8d2440
        pc = 90; continue;
      case 90: // 8d23ff
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d23ff: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8d2405: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 8d2406: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d240b: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d240d: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 93; continue; } // 8d2412: je 0x8d2437
        pc = 91; continue;
      case 91: // 8d2414
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d2414: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d2417: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8d241a: cmp dl, 5
        if (R.zf) { pc = 93; continue; } // 8d241d: je 0x8d2437
        pc = 92; continue;
      case 92: // 8d241f
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d241f: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d2422: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d2428: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d242b: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d242e: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d2430: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8d2432: lea eax, [edx + ecx*4]
        pc = 94; continue; // 8d2435: jmp 0x8d2439
      case 93: // 8d2437
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2437: xor eax, eax
        pc = 94; continue;
      case 94: // 8d2439
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 8d2439: mov eax, dword ptr [eax + 0x53]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8d243c: mov dword ptr [esp + 0x20], eax
        pc = 95; continue;
      case 95: // 8d2440
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8d2440: xor al, al
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8d2442: mov byte ptr [esp + 0x17], al
        pc = 96; continue;
      default: return pc;
    }
  }
}
function f_8d1da0_11(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 96: // 8d2446
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x25c) | 0) >>> 0), 8); // 8d2446: cmp bl, byte ptr [esp + 0x25c]
        if (R.zf) { pc = 143; continue; } // 8d244d: je 0x8d25cd
        pc = 97; continue;
      case 97: // 8d2453
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d2453: movsx ecx, al
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8d2456: mov eax, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8d245b: sub eax, ecx
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d245d: mov ecx, dword ptr [0xae23bc]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8d2463: dec eax
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d2464: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8d2467: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8d246a: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8d246d: lea ecx, [ecx + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d2470: mov al, byte ptr [ecx + 0x5f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d2473: test al, al
        if (R.zf) { pc = 141; continue; } // 8d2475: je 0x8d25b9
        pc = 98; continue;
      case 98: // 8d247b
        R.eax = (R.m.u32(((R.ecx + 0x39) | 0) >>> 0)) | 0; // 8d247b: mov eax, dword ptr [ecx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d247e: test eax, eax
        if (R.zf) { pc = 141; continue; } // 8d2480: je 0x8d25b9
        pc = 99; continue;
      case 99: // 8d2486
        R.ecx = (R.m.u32(((R.ecx + 0x1a) | 0) >>> 0)) | 0; // 8d2486: mov ecx, dword ptr [ecx + 0x1a]
        R.esi = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 8d2489: mov esi, dword ptr [eax + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8d248c: test ecx, ecx
        if (R.zf) { pc = 101; continue; } // 8d248e: je 0x8d2495
        pc = 100; continue;
      case 100: // 8d2490
        R.ebp = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 8d2490: mov ebp, dword ptr [ecx + 0x71]
        pc = 102; continue; // 8d2493: jmp 0x8d2497
      case 101: // 8d2495
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8d2495: xor ebp, ebp
        pc = 102; continue;
      case 102: // 8d2497
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d2497: test esi, esi
        if (R.zf) { pc = 104; continue; } // 8d2499: je 0x8d24a0
        pc = 103; continue;
      case 103: // 8d249b
        R.edi = (R.m.u32(((R.esi + 0x71) | 0) >>> 0)) | 0; // 8d249b: mov edi, dword ptr [esi + 0x71]
        pc = 105; continue; // 8d249e: jmp 0x8d24a2
      case 104: // 8d24a0
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8d24a0: xor edi, edi
        pc = 105; continue;
      case 105: // 8d24a2
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d24a2: mov dl, byte ptr [esp + 0x16]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 8d24a6: test dl, dl
        if (!R.zf) { pc = 136; continue; } // 8d24a8: jne 0x8d2588
        pc = 106; continue;
      case 106: // 8d24ae
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d24ae: mov dl, byte ptr [esp + 0x14]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 8d24b2: test dl, dl
        if (R.zf) { pc = 113; continue; } // 8d24b4: je 0x8d24e9
        pc = 107; continue;
      case 107: // 8d24b6
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8d24b6: test ebp, ebp
        if (R.zf) { pc = 110; continue; } // 8d24b8: je 0x8d24ce
        pc = 108; continue;
      default: return pc;
    }
  }
}
function f_8d1da0_12(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 108: // 8d24ba
        R.sub((R.ebp >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32); // 8d24ba: cmp ebp, dword ptr [esp + 0x24]
        if (R.zf) { pc = 136; continue; } // 8d24be: je 0x8d2588
        pc = 109; continue;
      case 109: // 8d24c4
        R.sub((R.ebp >>> 0), R.m.u32(((R.esp + 0x2c) | 0) >>> 0), 32); // 8d24c4: cmp ebp, dword ptr [esp + 0x2c]
        if (R.zf) { pc = 136; continue; } // 8d24c8: je 0x8d2588
        pc = 110; continue;
      case 110: // 8d24ce
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8d24ce: test edi, edi
        if (R.zf) { pc = 141; continue; } // 8d24d0: je 0x8d25b9
        pc = 111; continue;
      case 111: // 8d24d6
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32); // 8d24d6: cmp edi, dword ptr [esp + 0x24]
        if (R.zf) { pc = 136; continue; } // 8d24da: je 0x8d2588
        pc = 112; continue;
      case 112: // 8d24e0
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x2c) | 0) >>> 0), 32); // 8d24e0: cmp edi, dword ptr [esp + 0x2c]
        pc = 135; continue; // 8d24e4: jmp 0x8d2586
      case 113: // 8d24e9
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d24e9: mov dl, byte ptr [esp + 0x13]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 8d24ed: test dl, dl
        if (R.zf) { pc = 137; continue; } // 8d24ef: je 0x8d2597
        pc = 114; continue;
      case 114: // 8d24f5
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8d24f5: test ecx, ecx
        if (R.zf) { pc = 118; continue; } // 8d24f7: je 0x8d250b
        pc = 115; continue;
      case 115: // 8d24f9
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8d24f9: mov edx, dword ptr [esp + 0x28]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8d24fd: cmp ecx, edx
        if (R.zf) { pc = 122; continue; } // 8d24ff: je 0x8d251f
        pc = 116; continue;
      case 116: // 8d2501
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8d2501: mov edi, dword ptr [esp + 0x20]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 8d2505: cmp ecx, edi
        if (R.zf) { pc = 122; continue; } // 8d2507: je 0x8d251f
        pc = 117; continue;
      case 117: // 8d2509
        pc = 119; continue; // 8d2509: jmp 0x8d2513
      case 118: // 8d250b
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8d250b: mov edi, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8d250f: mov edx, dword ptr [esp + 0x28]
        pc = 119; continue;
      case 119: // 8d2513
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d2513: test esi, esi
        if (R.zf) { pc = 123; continue; } // 8d2515: je 0x8d2531
        pc = 120; continue;
      case 120: // 8d2517
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 8d2517: cmp esi, edx
        if (R.zf) { pc = 122; continue; } // 8d2519: je 0x8d251f
        pc = 121; continue;
      case 121: // 8d251b
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 8d251b: cmp esi, edi
        if (!R.zf) { pc = 123; continue; } // 8d251d: jne 0x8d2531
        pc = 122; continue;
      default: return pc;
    }
  }
}
function f_8d1da0_13(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 122: // 8d251f
        R.ecx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 8d251f: mov ecx, dword ptr [esp + 0x258]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d2526: movsx edx, bl
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 8d2529: mov dword ptr [ecx + edx*4], eax
        pc = 140; continue; // 8d252c: jmp 0x8d25b7
      case 123: // 8d2531
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8d2531: test ecx, ecx
        if (R.zf) { pc = 141; continue; } // 8d2533: je 0x8d25b9
        pc = 124; continue;
      case 124: // 8d2539
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8d2539: mov ecx, dword ptr [ecx]
        R.esi = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 8d253b: mov esi, dword ptr [0x9cf2e4]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 8d2541: cmp ecx, esi
        if (!R.zf) { pc = 130; continue; } // 8d2543: jne 0x8d2570
        pc = 125; continue;
      case 125: // 8d2545
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8d2545: test edx, edx
        if (R.zf) { pc = 127; continue; } // 8d2547: je 0x8d2553
        pc = 126; continue;
      case 126: // 8d2549
        R.ebp = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8d2549: mov ebp, dword ptr [edx]
        R.sub((R.ebp >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 8d254b: cmp ebp, dword ptr [0x9cf45c]
        if (R.zf) { pc = 129; continue; } // 8d2551: je 0x8d2561
        pc = 127; continue;
      case 127: // 8d2553
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8d2553: test edi, edi
        if (R.zf) { pc = 130; continue; } // 8d2555: je 0x8d2570
        pc = 128; continue;
      case 128: // 8d2557
        R.ebp = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 8d2557: mov ebp, dword ptr [0x9cf45c]
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), (R.ebp >>> 0), 32); // 8d255d: cmp dword ptr [edi], ebp
        if (!R.zf) { pc = 130; continue; } // 8d255f: jne 0x8d2570
        pc = 129; continue;
      case 129: // 8d2561
        R.ecx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 8d2561: mov ecx, dword ptr [esp + 0x258]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d2568: movsx edx, bl
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 8d256b: mov dword ptr [ecx + edx*4], eax
        pc = 140; continue; // 8d256e: jmp 0x8d25b7
      case 130: // 8d2570
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 8d2570: cmp ecx, dword ptr [0x9cf45c]
        if (!R.zf) { pc = 141; continue; } // 8d2576: jne 0x8d25b9
        pc = 131; continue;
      case 131: // 8d2578
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8d2578: test edx, edx
        if (R.zf) { pc = 133; continue; } // 8d257a: je 0x8d2580
        pc = 132; continue;
      case 132: // 8d257c
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.esi >>> 0), 32); // 8d257c: cmp dword ptr [edx], esi
        if (R.zf) { pc = 136; continue; } // 8d257e: je 0x8d2588
        pc = 133; continue;
      case 133: // 8d2580
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8d2580: test edi, edi
        if (R.zf) { pc = 141; continue; } // 8d2582: je 0x8d25b9
        pc = 134; continue;
      case 134: // 8d2584
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), (R.esi >>> 0), 32); // 8d2584: cmp dword ptr [edi], esi
        pc = 135; continue;
      case 135: // 8d2586
        if (!R.zf) { pc = 141; continue; } // 8d2586: jne 0x8d25b9
        pc = 136; continue;
      default: return pc;
    }
  }
}
function f_8d1da0_14(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 136: // 8d2588
        R.ecx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 8d2588: mov ecx, dword ptr [esp + 0x258]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d258f: movsx edx, bl
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 8d2592: mov dword ptr [ecx + edx*4], eax
        pc = 140; continue; // 8d2595: jmp 0x8d25b7
      case 137: // 8d2597
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d2597: mov cl, byte ptr [esp + 0x15]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8d259b: test cl, cl
        if (R.zf) { pc = 141; continue; } // 8d259d: je 0x8d25b9
        pc = 138; continue;
      case 138: // 8d259f
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8d259f: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 8d25a3: mov ecx, dword ptr [eax + 0x57]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8d25a6: cmp ecx, edx
        if (!R.zf) { pc = 141; continue; } // 8d25a8: jne 0x8d25b9
        pc = 139; continue;
      case 139: // 8d25aa
        R.edx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 8d25aa: mov edx, dword ptr [esp + 0x258]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d25b1: movsx ecx, bl
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 8d25b4: mov dword ptr [edx + ecx*4], eax
        pc = 140; continue;
      case 140: // 8d25b7
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d25b7: inc bl
        pc = 141; continue;
      case 141: // 8d25b9
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d25b9: mov al, byte ptr [esp + 0x17]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d25bd: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8d25bf: cmp al, 0x10
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8d25c1: mov byte ptr [esp + 0x17], al
        if (R.cL) { pc = 96; continue; } // 8d25c5: jl 0x8d2446
        pc = 142; continue;
      case 142: // 8d25cb
        pc = 144; continue; // 8d25cb: jmp 0x8d2630
      case 143: // 8d25cd
        R.eax = (((R.esp + 0x140) | 0)) | 0; // 8d25cd: lea eax, [esp + 0x140]
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 8d25d4: lea ecx, [esp + 0x40]
        R.push((R.eax >>> 0)); // 8d25d8: push eax
        R.push((R.ecx >>> 0)); // 8d25d9: push ecx
        R.push(0x0); // 8d25da: push 0
        R.push(0x0); // 8d25dc: push 0
        R.push(0xa8d514); // 8d25de: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8d25e3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8d25e8: add esp, 0x14
        R.edx = (((R.esp + 0x140) | 0)) | 0; // 8d25eb: lea edx, [esp + 0x140]
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 8d25f2: lea eax, [esp + 0x40]
        R.push(0x3b43); // 8d25f6: push 0x3b43
        R.push((R.edx >>> 0)); // 8d25fb: push edx
        R.push((R.eax >>> 0)); // 8d25fc: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8d25fd: call 0x90d130
        R.push((R.eax >>> 0)); // 8d2602: push eax
        R.push(0x9870e8); // 8d2603: push 0x9870e8
        R.push(0xae24d0); // 8d2608: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8d260d: call 0x944c9f
        R.push(0x0); // 8d2612: push 0
        R.push(0xae24d0); // 8d2614: push 0xae24d0
        R.push(0x9870e0); // 8d2619: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8d261e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8d2623: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8d2626: mov dword ptr [0xb67a34], 0
        pc = 144; continue;
      default: return pc;
    }
  }
}
function f_8d1da0_15(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 144: // 8d2630
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d2630: movsx ecx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8d2633: xor al, al
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8d2635: dec ecx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8d2636: test ecx, ecx
        if (R.cLE) { pc = 151; continue; } // 8d2638: jle 0x8d267c
        pc = 145; continue;
      case 145: // 8d263a
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d263a: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d263c: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8d263e: cmp dl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d2640: mov cl, dl
        if (!R.cL) { pc = 150; continue; } // 8d2642: jge 0x8d266f
        pc = 146; continue;
      case 146: // 8d2644
        R.edi = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 8d2644: mov edi, dword ptr [esp + 0x258]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d264b: movsx eax, al
        R.esi = (((R.edi + R.eax * 4) | 0)) | 0; // 8d264e: lea esi, [edi + eax*4]
        pc = 147; continue;
      case 147: // 8d2651
        R.ebp = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d2651: mov ebp, dword ptr [esi]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d2653: movsx eax, cl
        R.sub((R.ebp >>> 0), R.m.u32(((R.edi + R.eax * 4) | 0) >>> 0), 32); // 8d2656: cmp ebp, dword ptr [edi + eax*4]
        R.eax = (((R.edi + R.eax * 4) | 0)) | 0; // 8d2659: lea eax, [edi + eax*4]
        if (!R.zf) { pc = 149; continue; } // 8d265c: jne 0x8d2669
        pc = 148; continue;
      case 148: // 8d265e
        R.ebp = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d265e: movsx ebp, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8d2661: dec bl
        R.ebp = (R.m.u32(((R.edi + R.ebp * 4 + -0x4) | 0) >>> 0)) | 0; // 8d2663: mov ebp, dword ptr [edi + ebp*4 - 4]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebp >>> 0)); // 8d2667: mov dword ptr [eax], ebp
        pc = 149; continue;
      case 149: // 8d2669
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d2669: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8d266b: cmp cl, bl
        if (R.cL) { pc = 147; continue; } // 8d266d: jl 0x8d2651
        pc = 150; continue;
      case 150: // 8d266f
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d266f: mov al, dl
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d2671: movsx ecx, bl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d2674: movsx edx, al
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8d2677: dec ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8d2678: cmp edx, ecx
        if (R.cL) { pc = 145; continue; } // 8d267a: jl 0x8d263a
        pc = 151; continue;
      case 151: // 8d267c
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8d267c: lea ecx, [esp + 0x30]
        R.m.w32(((R.esp + 0x248) | 0) >>> 0, 0xffffffff); // 8d2680: mov dword ptr [esp + 0x248], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8d268b: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 8d2690: mov ecx, dword ptr [esp + 0x240]
        R.edi = (R.pop()) | 0; // 8d2697: pop edi
        R.esi = (R.pop()) | 0; // 8d2698: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d2699: mov al, bl
        R.ebp = (R.pop()) | 0; // 8d269b: pop ebp
        R.ebx = (R.pop()) | 0; // 8d269c: pop ebx
        /* fs */ // 8d269d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x23c, 32)) | 0; // 8d26a4: add esp, 0x23c
        R.rv = R.ret(4); return -1; // 8d26aa: ret 0x10
      default: return pc;
    }
  }
}
export function f_8d1da0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 152) throw new Error(`f_8d1da0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_8d1da0_0(R, pc); break;
      case 1: np = f_8d1da0_1(R, pc); break;
      case 2: np = f_8d1da0_2(R, pc); break;
      case 3: np = f_8d1da0_3(R, pc); break;
      case 4: np = f_8d1da0_4(R, pc); break;
      case 5: np = f_8d1da0_5(R, pc); break;
      case 6: np = f_8d1da0_6(R, pc); break;
      case 7: np = f_8d1da0_7(R, pc); break;
      case 8: np = f_8d1da0_8(R, pc); break;
      case 9: np = f_8d1da0_9(R, pc); break;
      case 10: np = f_8d1da0_10(R, pc); break;
      case 11: np = f_8d1da0_11(R, pc); break;
      case 12: np = f_8d1da0_12(R, pc); break;
      case 13: np = f_8d1da0_13(R, pc); break;
      case 14: np = f_8d1da0_14(R, pc); break;
      case 15: np = f_8d1da0_15(R, pc); break;
      default: throw new Error(`f_8d1da0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_8d1da0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_8d1da0.shared = true;
