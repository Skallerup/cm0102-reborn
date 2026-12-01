// 0x5cfa8b – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48f340=1tc, 544520=2, 547770=2, 54c5b0=2tc, 54cdb0=2tc, 5a0590=1tc, 62c400=1tc, 6e86d0=5t, 76d940=1c, 7751e0=1tc, 7c1950=1c, 7c1a60=1cf, 7c1e30=4tcf, 7c3a40=2c, 842c00=2tc, 8674e0=1tc, 8676d0=1tc, 8676f0=0t, 867700=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x5cfa8b, 0x5cfa97, 0x5cfaaf, 0x5cfab7, 0x5cfabe, 0x5cfac4, 0x5cfad2, 0x5cfad8, 0x5cfae7, 0x5cfaf5, 0x5cfafb, 0x5cfb04, 0x5cfb1e, 0x5cfb2a, 0x5cfb46, 0x5cfb4a, 0x5cfb61, 0x5cfb69, 0x5cfb78, 0x5cfb82, 0x5cfb93, 0x5cfb9d, 0x5cfba7, 0x5cfbad, 0x5cfbb7, 0x5cfbbf, 0x5cfbd1, 0x5cfbe0, 0x5cfbe8, 0x5cfbfe, 0x5cfc17, 0x5cfc34, 0x5cfc42, 0x5cfc4b, 0x5cfc51, 0x5cfc66, 0x5cfc80, 0x5cfc82, 0x5cfc95, 0x5cfcaf, 0x5cfcbb, 0x5cfcc4, 0x5cfcde, 0x5cfcea, 0x5cfcf3, 0x5cfd07, 0x5cfd0d, 0x5cfd1b, 0x5cfd21, 0x5cfd26, 0x5cfd2c, 0x5cfd33, 0x5cfd4a, 0x5cfd53, 0x5cfd5e, 0x5cfd72, 0x5cfd79, 0x5cfd82, 0x5cfd8e, 0x5cfda2, 0x5cfdae, 0x5cfdb9, 0x5cfdcd, 0x5cfddb, 0x5cfde1, 0x5cfdef, 0x5cfdf5, 0x5cfdfa, 0x5cfe00, 0x5cfe05, 0x5cfe0e, 0x5cfe26, 0x5cfe37, 0x5cfe43, 0x5cfe4d, 0x5cfe57, 0x5cfe6d, 0x5cfe79, 0x5cfe84, 0x5cfe8e, 0x5cfeb5, 0x5cfecb, 0x5cfee0, 0x5cfef5, 0x5cff12, 0x5cff18, 0x5cff32, 0x5cff43, 0x5cff5a, 0x5cff69, 0x5cff83, 0x5cff8c, 0x5cff95, 0x5cffa3, 0x5cffa9, 0x5cffae, 0x5cffb4, 0x5cffb9, 0x5cffd3, 0x5cffdf, 0x5cffe8, 0x5cffee, 0x5cfffc, 0x5d0002, 0x5d0007, 0x5d000d, 0x5d0012, 0x5d0030, 0x5d0041, 0x5d004c, 0x5d0054, 0x5d0062, 0x5d006e, 0x5d0079, 0x5d0083, 0x5d0099, 0x5d00ad, 0x5d00c8, 0x5d00e5, 0x5d0126, 0x5d0145, 0x5d015b, 0x5d0163, 0x5d0169, 0x5d0203, 0x5d0214, 0x5d0238, 0x5d0253, 0x5d0286, 0x5d029b, 0x5d02b5, 0x5d02c0, 0x5d02cc, 0x5d02eb, 0x5d0303, 0x5d030e, 0x5d0322, 0x5d0338, 0x5d0359, 0x5d0381, 0x5d03a0, 0x5d03f7, 0x5d03fe, 0x5d0400, 0x5d0404, 0x5d040e, 0x5d041e, 0x5d0475, 0x5d047c, 0x5d047e, 0x5d0482, 0x5d048c, 0x5d049c, 0x5d04b2, 0x5d04ba, 0x5d04c0, 0x5d0552, 0x5d0576, 0x5d05af, 0x5d05e8, 0x5d0601, 0x5d0e21, 0x5d0e23, 0x5d352d]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 17, 17, 18, 18, 18, 19, 19, 19, 19, 19, 19, 19]);
function f_5cfa8b_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 5cfa8b
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5cfa8b: mov edi, dword ptr [esp + 0x40]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5cfa8f: test esi, esi
        if (R.zf) { pc = 163; continue; } // 5cfa91: je 0x5d352d
        pc = 1; continue;
      case 1: // 5cfa97
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5cfa97: mov eax, dword ptr [ebp]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cfa9a: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5cfaa0: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5cfaa3: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5cfaa6: sub ecx, eax
        R.logic(R.m.u8(((R.ecx + R.edx + 0xb) | 0) >>> 0) & 0xf, 8); // 5cfaa8: test byte ptr [ecx + edx + 0xb], 0xf
        if (!R.zf) { pc = 10; continue; } // 5cfaad: jne 0x5cfafb
        pc = 2; continue;
      case 2: // 5cfaaf
        R.sub(R.m.u16(((R.edi + 0xb) | 0) >>> 0), 0x1676, 16); // 5cfaaf: cmp word ptr [edi + 0xb], 0x1676
        if (R.cLE) { pc = 4; continue; } // 5cfab5: jle 0x5cfabe
        pc = 3; continue;
      case 3: // 5cfab7
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5cfab7: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfaba: test eax, eax
        if (!R.zf) { pc = 5; continue; } // 5cfabc: jne 0x5cfac4
        pc = 4; continue;
      case 4: // 5cfabe
        R.logic(R.m.u8(((R.esi + 0x4e) | 0) >>> 0) & 0x1, 8); // 5cfabe: test byte ptr [esi + 0x4e], 1
        if (R.zf) { pc = 10; continue; } // 5cfac2: je 0x5cfafb
        pc = 5; continue;
      case 5: // 5cfac4
        R.push(0x14); // 5cfac4: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfac6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfacb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cface: test eax, eax
        if (!R.zf) { pc = 10; continue; } // 5cfad0: jne 0x5cfafb
        pc = 6; continue;
      case 6: // 5cfad2
        R.logic(R.m.u8(((R.esi + 0x4e) | 0) >>> 0) & 0x1, 8); // 5cfad2: test byte ptr [esi + 0x4e], 1
        if (R.zf) { pc = 8; continue; } // 5cfad6: je 0x5cfae7
        pc = 7; continue;
      case 7: // 5cfad8
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5cfad8: mov eax, dword ptr [0xde1f54]
        R.push(0x1); // 5cfadd: push 1
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 5cfadf: mov ecx, dword ptr [eax + 0x856]
        pc = 9; continue; // 5cfae5: jmp 0x5cfaf5
      case 8: // 5cfae7
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5cfae7: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 5cfaed: push 0
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 5cfaef: mov ecx, dword ptr [ecx + 0x856]
        pc = 9; continue;
      case 9: // 5cfaf5
        R.push((R.ebp >>> 0)); // 5cfaf5: push ebp
        R.call(0x842c00, { n: 2, thisEcx: true, calleeClean: true }); // 5cfaf6: call 0x842c00
        pc = 10; continue;
      case 10: // 5cfafb
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x80000, 32); // 5cfafb: test dword ptr [esi + 0x45], 0x80000
        if (R.zf) { pc = 13; continue; } // 5cfb02: je 0x5cfb2a
        pc = 11; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 11: // 5cfb04
        R.edx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfb04: movsx edx, byte ptr [ebp + 0x5a]
        R.push((R.edx >>> 0)); // 5cfb08: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfb09: call 0x90cfc0
        R.push(0x64); // 5cfb0e: push 0x64
        R.ebx = ((R.eax >>> 0)) | 0; // 5cfb10: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfb12: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cfb17: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cfb1a: cmp ebx, eax
        if (R.cLE) { pc = 13; continue; } // 5cfb1c: jle 0x5cfb2a
        pc = 12; continue;
      case 12: // 5cfb1e
        R.push(0x80000); // 5cfb1e: push 0x80000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfb23: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfb25: call 0x8674e0
        pc = 13; continue;
      case 13: // 5cfb2a
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cfb2a: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 5cfb2e: mov ecx, dword ptr [0xae2a38]
        R.push((R.eax >>> 0)); // 5cfb34: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 5cfb35: call 0x5a0590
        R.ebx = ((R.eax >>> 0)) | 0; // 5cfb3a: mov ebx, eax
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5cfb3c: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & 0x1000000, 32); // 5cfb3f: test eax, 0x1000000
        if (R.zf) { pc = 20; continue; } // 5cfb44: je 0x5cfb93
        pc = 14; continue;
      case 14: // 5cfb46
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5cfb46: test ebx, ebx
        if (R.zf) { pc = 19; continue; } // 5cfb48: je 0x5cfb82
        pc = 15; continue;
      case 15: // 5cfb4a
        R.ecx = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 5cfb4a: mov ecx, dword ptr [esi + 0x29]
        R.edx = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 5cfb4d: mov edx, dword ptr [esi + 0x25]
        R.push((R.ecx >>> 0)); // 5cfb50: push ecx
        R.push((R.edx >>> 0)); // 5cfb51: push edx
        R.ecx = (0xae2c90) | 0; // 5cfb52: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5cfb57: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x1e, 32); // 5cfb5c: cmp eax, 0x1e
        if (R.cL) { pc = 19; continue; } // 5cfb5f: jl 0x5cfb82
        pc = 16; continue;
      case 16: // 5cfb61
        R.sub(R.m.u16(((R.edi + 0xd) | 0) >>> 0), 0x1388, 16); // 5cfb61: cmp word ptr [edi + 0xd], 0x1388
        if (R.cL) { pc = 19; continue; } // 5cfb67: jl 0x5cfb82
        pc = 17; continue;
      case 17: // 5cfb69
        R.eax = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfb69: movsx eax, byte ptr [ebp + 0x57]
        R.ecx = (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cfb6d: movsx ecx, word ptr [edi + 5]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 5cfb71: add eax, 0x64
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cfb74: cmp ecx, eax
        if (R.cL) { pc = 19; continue; } // 5cfb76: jl 0x5cfb82
        pc = 18; continue;
      case 18: // 5cfb78
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x20, 8); // 5cfb78: cmp byte ptr [ebp + 0x18], 0x20
        if (R.cLE) { pc = 32; continue; } // 5cfb7c: jle 0x5cfc42
        pc = 19; continue;
      case 19: // 5cfb82
        R.push(0x1000000); // 5cfb82: push 0x1000000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfb87: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfb89: call 0x8674e0
        pc = 32; continue; // 5cfb8e: jmp 0x5cfc42
      default: return pc;
    }
  }
}
function f_5cfa8b_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 20: // 5cfb93
        R.sub(R.m.u8(((R.ebp + 0x59) | 0) >>> 0), 0xf, 8); // 5cfb93: cmp byte ptr [ebp + 0x59], 0xf
        if (!R.cL) { pc = 32; continue; } // 5cfb97: jge 0x5cfc42
        pc = 21; continue;
      case 21: // 5cfb9d
        R.sub(R.m.u8(((R.ebp + 0x57) | 0) >>> 0), 0xf, 8); // 5cfb9d: cmp byte ptr [ebp + 0x57], 0xf
        if (R.cLE) { pc = 32; continue; } // 5cfba1: jle 0x5cfc42
        pc = 22; continue;
      case 22: // 5cfba7
        R.sub(R.m.u8(((R.edi + 0x15) | 0) >>> 0), 0x14, 8); // 5cfba7: cmp byte ptr [edi + 0x15], 0x14
        if (R.zf) { pc = 24; continue; } // 5cfbab: je 0x5cfbb7
        pc = 23; continue;
      case 23: // 5cfbad
        R.sub(R.m.u8(((R.edi + 0x14) | 0) >>> 0), 0x14, 8); // 5cfbad: cmp byte ptr [edi + 0x14], 0x14
        if (!R.zf) { pc = 32; continue; } // 5cfbb1: jne 0x5cfc42
        pc = 24; continue;
      case 24: // 5cfbb7
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 5cfbb7: test al, 1
        if (!R.zf) { pc = 32; continue; } // 5cfbb9: jne 0x5cfc42
        pc = 25; continue;
      case 25: // 5cfbbf
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cfbbf: mov edx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 5cfbc3: push edx
        R.push((R.ebp >>> 0)); // 5cfbc4: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5cfbc5: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cfbca: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfbcd: test eax, eax
        if (!R.zf) { pc = 32; continue; } // 5cfbcf: jne 0x5cfc42
        pc = 26; continue;
      case 26: // 5cfbd1
        R.eax = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfbd1: movsx eax, byte ptr [ebp + 0x57]
        R.ecx = (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cfbd5: movsx ecx, word ptr [edi + 5]
        R.eax = (R.add((R.eax >>> 0), 0x69, 32)) | 0; // 5cfbd9: add eax, 0x69
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cfbdc: cmp ecx, eax
        if (R.cLE) { pc = 32; continue; } // 5cfbde: jle 0x5cfc42
        pc = 27; continue;
      case 27: // 5cfbe0
        R.sub(R.m.u16(((R.edi + 0xd) | 0) >>> 0), 0x1482, 16); // 5cfbe0: cmp word ptr [edi + 0xd], 0x1482
        if (R.cLE) { pc = 32; continue; } // 5cfbe6: jle 0x5cfc42
        pc = 28; continue;
      case 28: // 5cfbe8
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5cfbe8: mov eax, dword ptr [ebp]
        R.ecx = (0x7) | 0; // 5cfbeb: mov ecx, 7
        R.edx = R.eax < 0 ? -1 : 0; // 5cfbf0: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5cfbf1: idiv ecx
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cfbf3: movsx eax, word ptr [0xae2c90]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5cfbfa: add edx, eax
        if (!R.zf) { pc = 32; continue; } // 5cfbfc: jne 0x5cfc42
        pc = 29; continue;
      case 29: // 5cfbfe
        R.ecx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfbfe: movsx ecx, byte ptr [ebp + 0x5b]
        R.edx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfc02: movsx edx, byte ptr [ebp + 0x59]
        R.eax = (((R.ecx + R.edx + 0xa) | 0)) | 0; // 5cfc06: lea eax, [ecx + edx + 0xa]
        R.push((R.eax >>> 0)); // 5cfc0a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfc0b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfc10: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfc13: test eax, eax
        if (!R.zf) { pc = 32; continue; } // 5cfc15: jne 0x5cfc42
        pc = 30; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 30: // 5cfc17
        R.ecx = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 5cfc17: mov ecx, dword ptr [ebx + 0x10]
        R.ebx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5cfc1a: mov ebx, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5cfc1d: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5cfc21: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.9; // 5cfc25: fmul qword ptr [0x9689d8]
        R.ftol(); // 5cfc2b: call 0x945640
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cfc30: cmp eax, ebx
        if (R.cLE) { pc = 32; continue; } // 5cfc32: jle 0x5cfc42
        pc = 31; continue;
      case 31: // 5cfc34
        R.push(0x0); // 5cfc34: push 0
        R.push(0x1000000); // 5cfc36: push 0x1000000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfc3b: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5cfc3d: call 0x867700
        pc = 32; continue;
      case 32: // 5cfc42
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x100000, 32); // 5cfc42: test dword ptr [esi + 0x45], 0x100000
        if (R.zf) { pc = 40; continue; } // 5cfc49: je 0x5cfcbb
        pc = 33; continue;
      case 33: // 5cfc4b
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x18, 8); // 5cfc4b: cmp byte ptr [ebp + 0x18], 0x18
        if (!R.cL) { pc = 37; continue; } // 5cfc4f: jge 0x5cfc82
        pc = 34; continue;
      case 34: // 5cfc51
        R.edx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfc51: movsx edx, byte ptr [ebp + 0x5a]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfc55: mov al, byte ptr [esi + 0x3e]
        R.ecx = (0x15) | 0; // 5cfc58: mov ecx, 0x15
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5cfc5d: sub ecx, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cfc5f: movsx edx, al
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5cfc62: cmp edx, ecx
        if (R.cLE) { pc = 40; continue; } // 5cfc64: jle 0x5cfcbb
        pc = 35; continue;
      case 35: // 5cfc66
        R.eax = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfc66: movsx eax, byte ptr [ebp + 0x57]
        R.push((R.eax >>> 0)); // 5cfc6a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfc6b: call 0x90cfc0
        R.push(0x14); // 5cfc70: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 5cfc72: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfc74: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cfc79: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5cfc7c: cmp edi, eax
        if (R.cLE) { pc = 40; continue; } // 5cfc7e: jle 0x5cfcbb
        pc = 36; continue;
      case 36: // 5cfc80
        pc = 39; continue; // 5cfc80: jmp 0x5cfcaf
      case 37: // 5cfc82
        R.push(0x4); // 5cfc82: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfc84: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5cfc89: xor ecx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfc8b: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfc8e: mov cl, byte ptr [esi + 0x3f]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cfc91: cmp ecx, eax
        if (R.cL) { pc = 40; continue; } // 5cfc93: jl 0x5cfcbb
        pc = 38; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 38: // 5cfc95
        R.edx = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfc95: movsx edx, byte ptr [ebp + 0x57]
        R.push((R.edx >>> 0)); // 5cfc99: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfc9a: call 0x90cfc0
        R.push(0x64); // 5cfc9f: push 0x64
        R.edi = ((R.eax >>> 0)) | 0; // 5cfca1: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfca3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cfca8: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5cfcab: cmp edi, eax
        if (R.cLE) { pc = 40; continue; } // 5cfcad: jle 0x5cfcbb
        pc = 39; continue;
      case 39: // 5cfcaf
        R.push(0x100000); // 5cfcaf: push 0x100000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfcb4: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfcb6: call 0x8674e0
        pc = 40; continue;
      case 40: // 5cfcbb
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x200000, 32); // 5cfcbb: test dword ptr [esi + 0x45], 0x200000
        if (R.zf) { pc = 43; continue; } // 5cfcc2: je 0x5cfcea
        pc = 41; continue;
      case 41: // 5cfcc4
        R.eax = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfcc4: movsx eax, byte ptr [ebp + 0x57]
        R.push((R.eax >>> 0)); // 5cfcc8: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfcc9: call 0x90cfc0
        R.push(0x32); // 5cfcce: push 0x32
        R.edi = ((R.eax >>> 0)) | 0; // 5cfcd0: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfcd2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cfcd7: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5cfcda: cmp edi, eax
        if (R.cLE) { pc = 43; continue; } // 5cfcdc: jle 0x5cfcea
        pc = 42; continue;
      case 42: // 5cfcde
        R.push(0x200000); // 5cfcde: push 0x200000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfce3: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfce5: call 0x8674e0
        pc = 43; continue;
      case 43: // 5cfcea
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x2000000, 32); // 5cfcea: test dword ptr [esi + 0x45], 0x2000000
        if (R.zf) { pc = 53; continue; } // 5cfcf1: je 0x5cfd53
        pc = 44; continue;
      case 44: // 5cfcf3
        R.ecx = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfcf3: movsx ecx, byte ptr [ebp + 0x57]
        R.ecx = (R.add((R.ecx >>> 0), 0xf, 32)) | 0; // 5cfcf7: add ecx, 0xf
        R.push((R.ecx >>> 0)); // 5cfcfa: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfcfb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfd00: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfd03: test eax, eax
        if (R.zf) { pc = 51; continue; } // 5cfd05: je 0x5cfd33
        pc = 45; continue;
      case 45: // 5cfd07
        R.sub(R.m.u8(((R.esi + 0x3e) | 0) >>> 0), 0x1, 8); // 5cfd07: cmp byte ptr [esi + 0x3e], 1
        if (!R.cLE) { pc = 51; continue; } // 5cfd0b: jg 0x5cfd33
        pc = 46; continue;
      case 46: // 5cfd0d
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfd0d: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cfd10: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5cfd13: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5cfd16: cmp ecx, 0x64
        if (R.cLE) { pc = 48; continue; } // 5cfd19: jle 0x5cfd21
        pc = 47; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_5(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 47: // 5cfd1b
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5cfd1b: mov byte ptr [esi + 0x44], 0x64
        pc = 53; continue; // 5cfd1f: jmp 0x5cfd53
      case 48: // 5cfd21
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5cfd21: cmp ecx, -0x64
        if (!R.cL) { pc = 50; continue; } // 5cfd24: jge 0x5cfd2c
        pc = 49; continue;
      case 49: // 5cfd26
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5cfd26: mov byte ptr [esi + 0x44], 0x9c
        pc = 53; continue; // 5cfd2a: jmp 0x5cfd53
      case 50: // 5cfd2c
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5cfd2c: sub al, 5
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5cfd2e: mov byte ptr [esi + 0x44], al
        pc = 53; continue; // 5cfd31: jmp 0x5cfd53
      case 51: // 5cfd33
        R.push(0x2000000); // 5cfd33: push 0x2000000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfd38: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfd3a: call 0x8674e0
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfd3f: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cfd41: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 5cfd46: test al, 0x40
        if (R.zf) { pc = 53; continue; } // 5cfd48: je 0x5cfd53
        pc = 52; continue;
      case 52: // 5cfd4a
        R.push(0x40); // 5cfd4a: push 0x40
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfd4c: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfd4e: call 0x8676d0
        pc = 53; continue;
      case 53: // 5cfd53
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfd53: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cfd55: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 5cfd5a: test al, 0x40
        if (R.zf) { pc = 57; continue; } // 5cfd5c: je 0x5cfd82
        pc = 54; continue;
      case 54: // 5cfd5e
        R.edx = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfd5e: movsx edx, byte ptr [ebp + 0x57]
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 5cfd62: add edx, 5
        R.push((R.edx >>> 0)); // 5cfd65: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfd66: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfd6b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfd6e: test eax, eax
        if (R.zf) { pc = 56; continue; } // 5cfd70: je 0x5cfd79
        pc = 55; continue;
      case 55: // 5cfd72
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfd72: mov al, byte ptr [esi + 0x3e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5cfd75: test al, al
        if (R.cLE) { pc = 57; continue; } // 5cfd77: jle 0x5cfd82
        pc = 56; continue;
      case 56: // 5cfd79
        R.push(0x40); // 5cfd79: push 0x40
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfd7b: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfd7d: call 0x8676d0
        pc = 57; continue;
      case 57: // 5cfd82
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfd82: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cfd84: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5cfd89: test ah, 1
        if (R.zf) { pc = 60; continue; } // 5cfd8c: je 0x5cfdae
        pc = 58; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_6(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 58: // 5cfd8e
        R.eax = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfd8e: movsx eax, byte ptr [ebp + 0x57]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5cfd92: add eax, 5
        R.push((R.eax >>> 0)); // 5cfd95: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfd96: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfd9b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfd9e: test eax, eax
        if (!R.zf) { pc = 60; continue; } // 5cfda0: jne 0x5cfdae
        pc = 59; continue;
      case 59: // 5cfda2
        R.push(0x100); // 5cfda2: push 0x100
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfda7: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfda9: call 0x8676d0
        pc = 60; continue;
      case 60: // 5cfdae
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfdae: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cfdb0: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 5cfdb5: test al, 0x80
        if (R.zf) { pc = 69; continue; } // 5cfdb7: je 0x5cfe05
        pc = 61; continue;
      case 61: // 5cfdb9
        R.ecx = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfdb9: movsx ecx, byte ptr [ebp + 0x57]
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 5cfdbd: add ecx, 5
        R.push((R.ecx >>> 0)); // 5cfdc0: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfdc1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfdc6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfdc9: test eax, eax
        if (!R.zf) { pc = 63; continue; } // 5cfdcb: jne 0x5cfddb
        pc = 62; continue;
      case 62: // 5cfdcd
        R.push(0x80); // 5cfdcd: push 0x80
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfdd2: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfdd4: call 0x8676d0
        pc = 69; continue; // 5cfdd9: jmp 0x5cfe05
      case 63: // 5cfddb
        R.sub(R.m.u8(((R.ebp + 0x5d) | 0) >>> 0), 0x6, 8); // 5cfddb: cmp byte ptr [ebp + 0x5d], 6
        if (!R.cL) { pc = 69; continue; } // 5cfddf: jge 0x5cfe05
        pc = 64; continue;
      case 64: // 5cfde1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfde1: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cfde4: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5cfde7: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5cfdea: cmp ecx, 0x64
        if (R.cLE) { pc = 66; continue; } // 5cfded: jle 0x5cfdf5
        pc = 65; continue;
      case 65: // 5cfdef
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5cfdef: mov byte ptr [esi + 0x44], 0x64
        pc = 69; continue; // 5cfdf3: jmp 0x5cfe05
      case 66: // 5cfdf5
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5cfdf5: cmp ecx, -0x64
        if (!R.cL) { pc = 68; continue; } // 5cfdf8: jge 0x5cfe00
        pc = 67; continue;
      case 67: // 5cfdfa
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5cfdfa: mov byte ptr [esi + 0x44], 0x9c
        pc = 69; continue; // 5cfdfe: jmp 0x5cfe05
      case 68: // 5cfe00
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5cfe00: sub al, 5
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5cfe02: mov byte ptr [esi + 0x44], al
        pc = 69; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_7(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 69: // 5cfe05
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x4000000, 32); // 5cfe05: test dword ptr [esi + 0x45], 0x4000000
        if (R.zf) { pc = 73; continue; } // 5cfe0c: je 0x5cfe43
        pc = 70; continue;
      case 70: // 5cfe0e
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cfe0e: movsx eax, word ptr [0xae2c90]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5cfe15: mov ecx, dword ptr [ebp]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5cfe18: add eax, ecx
        R.ecx = (0xa) | 0; // 5cfe1a: mov ecx, 0xa
        R.edx = R.eax < 0 ? -1 : 0; // 5cfe1f: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5cfe20: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5cfe22: test edx, edx
        if (R.zf) { pc = 72; continue; } // 5cfe24: je 0x5cfe37
        pc = 71; continue;
      case 71: // 5cfe26
        R.edx = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfe26: movsx edx, byte ptr [ebp + 0x57]
        R.push((R.edx >>> 0)); // 5cfe2a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfe2b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfe30: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfe33: test eax, eax
        if (!R.zf) { pc = 73; continue; } // 5cfe35: jne 0x5cfe43
        pc = 72; continue;
      case 72: // 5cfe37
        R.push(0x4000000); // 5cfe37: push 0x4000000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfe3c: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfe3e: call 0x8674e0
        pc = 73; continue;
      case 73: // 5cfe43
        R.sub(R.m.u8(((R.ebp + 0x3d) | 0) >>> 0), 0xb, 8); // 5cfe43: cmp byte ptr [ebp + 0x3d], 0xb
        if (!R.zf) { pc = 88; continue; } // 5cfe47: jne 0x5cff5a
        pc = 74; continue;
      case 74: // 5cfe4d
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x10, 8); // 5cfe4d: test byte ptr [esi + 0x45], 0x10
        if (R.zf) { pc = 88; continue; } // 5cfe51: je 0x5cff5a
        pc = 75; continue;
      case 75: // 5cfe57
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cfe57: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 5cfe5b: push eax
        R.push((R.ebp >>> 0)); // 5cfe5c: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5cfe5d: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cfe62: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfe65: test eax, eax
        if (!R.zf) { pc = 88; continue; } // 5cfe67: jne 0x5cff5a
        pc = 76; continue;
      case 76: // 5cfe6d
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfe6d: mov al, byte ptr [esp + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5cfe71: test al, al
        if (!R.zf) { pc = 88; continue; } // 5cfe73: jne 0x5cff5a
        pc = 77; continue;
      case 77: // 5cfe79
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfe79: mov al, byte ptr [esi + 0x3f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5cfe7c: test al, al
        if (!R.zf) { pc = 88; continue; } // 5cfe7e: jne 0x5cff5a
        pc = 78; continue;
      case 78: // 5cfe84
        R.sub(R.m.u8(((R.esi + 0x3e) | 0) >>> 0), 0x1, 8); // 5cfe84: cmp byte ptr [esi + 0x3e], 1
        if (R.cLE) { pc = 88; continue; } // 5cfe88: jle 0x5cff5a
        pc = 79; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_8(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 79: // 5cfe8e
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfe8e: mov bl, byte ptr [esi + 0x3d]
        R.push(0x64); // 5cfe91: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfe93: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfe98: movsx ecx, byte ptr [ebp + 0x59]
        R.edx = (0xa) | 0; // 5cfe9c: mov edx, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfea1: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5cfea4: sub edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 5cfea6: shl edx, 1
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5cfea8: sub edx, eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cfeaa: movsx eax, bl
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5cfead: cmp eax, edx
        if (!R.cL) { pc = 88; continue; } // 5cfeaf: jge 0x5cff5a
        pc = 80; continue;
      case 80: // 5cfeb5
        R.push(0xa); // 5cfeb5: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfeb7: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfebc: movsx ecx, byte ptr [ebp + 0x57]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfec0: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cfec3: cmp ecx, eax
        if (R.cLE) { pc = 88; continue; } // 5cfec5: jle 0x5cff5a
        pc = 81; continue;
      case 81: // 5cfecb
        R.push(0x5); // 5cfecb: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfecd: call 0x90cfc0
        R.edx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfed2: movsx edx, byte ptr [ebp + 0x5b]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5cfed6: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfed9: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5cfedc: cmp edx, eax
        if (!R.cL) { pc = 88; continue; } // 5cfede: jge 0x5cff5a
        pc = 82; continue;
      case 82: // 5cfee0
        R.push(0x5); // 5cfee0: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfee2: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebp + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfee7: movsx ecx, byte ptr [ebp + 0x5d]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5cfeeb: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfeee: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cfef1: cmp ecx, eax
        if (!R.cL) { pc = 88; continue; } // 5cfef3: jge 0x5cff5a
        pc = 83; continue;
      case 83: // 5cfef5
        R.push(0xbb8); // 5cfef5: push 0xbb8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfefa: call 0x90cfc0
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5cfeff: mov edx, dword ptr [ebp + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0x5dc, 32)) | 0; // 5cff02: add eax, 0x5dc
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cff07: add esp, 4
        R.ecx = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cff0a: movsx ecx, word ptr [edx + 0xb]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cff0e: cmp ecx, eax
        if (R.cLE) { pc = 88; continue; } // 5cff10: jle 0x5cff5a
        pc = 84; continue;
      case 84: // 5cff12
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x13, 8); // 5cff12: cmp byte ptr [ebp + 0x18], 0x13
        if (R.cLE) { pc = 88; continue; } // 5cff16: jle 0x5cff5a
        pc = 85; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_9(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 85: // 5cff18
        R.edx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cff18: movsx edx, word ptr [0xae2c90]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5cff1f: mov eax, dword ptr [ebp]
        R.ecx = (0xe) | 0; // 5cff22: mov ecx, 0xe
        R.eax = (((R.edx + R.eax + 0x8) | 0)) | 0; // 5cff27: lea eax, [edx + eax + 8]
        R.edx = R.eax < 0 ? -1 : 0; // 5cff2b: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5cff2c: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5cff2e: test edx, edx
        if (!R.zf) { pc = 88; continue; } // 5cff30: jne 0x5cff5a
        pc = 86; continue;
      case 86: // 5cff32
        R.edx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cff32: movsx edx, byte ptr [ebp + 0x5b]
        R.push((R.edx >>> 0)); // 5cff36: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cff37: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cff3c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cff3f: test eax, eax
        if (!R.zf) { pc = 88; continue; } // 5cff41: jne 0x5cff5a
        pc = 87; continue;
      case 87: // 5cff43
        R.eax = 0x5cff43; R.rv = R.ret(0); return -1; // 5cff43: (stop) 
      case 88: // 5cff5a
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cff5a: mov edi, dword ptr [esp + 0x1c]
        R.ecx = ((R.esi >>> 0)) | 0; // 5cff5e: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cff60: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 5cff65: test al, 0x20
        if (R.zf) { pc = 91; continue; } // 5cff67: je 0x5cff8c
        pc = 89; continue;
      case 89: // 5cff69
        R.eax = (((R.m.u8(((R.ebp + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cff69: movsx eax, byte ptr [ebp + 0x5c]
        R.push((R.eax >>> 0)); // 5cff6d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cff6e: call 0x90cfc0
        R.push(0x32); // 5cff73: push 0x32
        R.ebx = ((R.eax >>> 0)) | 0; // 5cff75: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cff77: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cff7c: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cff7f: cmp ebx, eax
        if (R.cL) { pc = 91; continue; } // 5cff81: jl 0x5cff8c
        pc = 90; continue;
      case 90: // 5cff83
        R.push(0x20); // 5cff83: push 0x20
        R.ecx = ((R.esi >>> 0)) | 0; // 5cff85: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cff87: call 0x8676d0
        pc = 91; continue;
      case 91: // 5cff8c
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x8000000, 32); // 5cff8c: test dword ptr [esi + 0x45], 0x8000000
        if (R.zf) { pc = 99; continue; } // 5cff93: je 0x5cffdf
        pc = 92; continue;
      case 92: // 5cff95
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cff95: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cff98: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5cff9b: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5cff9e: cmp ecx, 0x64
        if (R.cLE) { pc = 94; continue; } // 5cffa1: jle 0x5cffa9
        pc = 93; continue;
      case 93: // 5cffa3
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5cffa3: mov byte ptr [esi + 0x44], 0x64
        pc = 97; continue; // 5cffa7: jmp 0x5cffb9
      default: return pc;
    }
  }
}
function f_5cfa8b_10(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 94: // 5cffa9
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5cffa9: cmp ecx, -0x64
        if (!R.cL) { pc = 96; continue; } // 5cffac: jge 0x5cffb4
        pc = 95; continue;
      case 95: // 5cffae
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5cffae: mov byte ptr [esi + 0x44], 0x9c
        pc = 97; continue; // 5cffb2: jmp 0x5cffb9
      case 96: // 5cffb4
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5cffb4: sub al, 5
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5cffb6: mov byte ptr [esi + 0x44], al
        pc = 97; continue;
      case 97: // 5cffb9
        R.ecx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cffb9: movsx ecx, byte ptr [ebp + 0x59]
        R.push((R.ecx >>> 0)); // 5cffbd: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cffbe: call 0x90cfc0
        R.push(0x4b); // 5cffc3: push 0x4b
        R.ebx = ((R.eax >>> 0)) | 0; // 5cffc5: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cffc7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cffcc: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cffcf: cmp ebx, eax
        if (R.cL) { pc = 99; continue; } // 5cffd1: jl 0x5cffdf
        pc = 98; continue;
      case 98: // 5cffd3
        R.push(0x8000000); // 5cffd3: push 0x8000000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cffd8: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cffda: call 0x8674e0
        pc = 99; continue;
      case 99: // 5cffdf
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x40000, 32); // 5cffdf: test dword ptr [esi + 0x45], 0x40000
        if (R.zf) { pc = 108; continue; } // 5cffe6: je 0x5d0041
        pc = 100; continue;
      case 100: // 5cffe8
        R.sub(R.m.u8(((R.ebp + 0x5a) | 0) >>> 0), 0x6, 8); // 5cffe8: cmp byte ptr [ebp + 0x5a], 6
        if (!R.cL) { pc = 106; continue; } // 5cffec: jge 0x5d0012
        pc = 101; continue;
      case 101: // 5cffee
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cffee: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cfff1: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5cfff4: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5cfff7: cmp ecx, 0x64
        if (R.cLE) { pc = 103; continue; } // 5cfffa: jle 0x5d0002
        pc = 102; continue;
      case 102: // 5cfffc
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5cfffc: mov byte ptr [esi + 0x44], 0x64
        pc = 106; continue; // 5d0000: jmp 0x5d0012
      case 103: // 5d0002
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d0002: cmp ecx, -0x64
        if (!R.cL) { pc = 105; continue; } // 5d0005: jge 0x5d000d
        pc = 104; continue;
      case 104: // 5d0007
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d0007: mov byte ptr [esi + 0x44], 0x9c
        pc = 106; continue; // 5d000b: jmp 0x5d0012
      case 105: // 5d000d
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5d000d: sub al, 5
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d000f: mov byte ptr [esi + 0x44], al
        pc = 106; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_11(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 106: // 5d0012
        R.edx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d0012: movsx edx, byte ptr [ebp + 0x5a]
        R.push((R.edx >>> 0)); // 5d0016: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0017: call 0x90cfc0
        R.push(0x32); // 5d001c: push 0x32
        R.edi = ((R.eax >>> 0)) | 0; // 5d001e: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0020: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d0025: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5d0028: cmp edi, eax
        if (R.cL) { pc = 162; continue; } // 5d002a: jl 0x5d0e23
        pc = 107; continue;
      case 107: // 5d0030
        R.push(0x40000); // 5d0030: push 0x40000
        R.ecx = ((R.esi >>> 0)) | 0; // 5d0035: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d0037: call 0x8674e0
        pc = 162; continue; // 5d003c: jmp 0x5d0e23
      case 108: // 5d0041
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d0041: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0044: test eax, eax
        if (R.zf) { pc = 162; continue; } // 5d0046: je 0x5d0e23
        pc = 109; continue;
      case 109: // 5d004c
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d004c: test edi, edi
        if (R.zf) { pc = 130; continue; } // 5d004e: je 0x5d02b5
        pc = 110; continue;
      case 110: // 5d0054
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 5d0054: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d005a: test eax, eax
        if (R.zf) { pc = 130; continue; } // 5d005c: je 0x5d02b5
        pc = 111; continue;
      case 111: // 5d0062
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d0062: mov al, byte ptr [esp + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d0066: test al, al
        if (!R.zf) { pc = 130; continue; } // 5d0068: jne 0x5d02b5
        pc = 112; continue;
      case 112: // 5d006e
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d006e: mov al, byte ptr [ebp + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d0071: test al, al
        if (!R.zf) { pc = 130; continue; } // 5d0073: jne 0x5d02b5
        pc = 113; continue;
      case 113: // 5d0079
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x16, 8); // 5d0079: cmp byte ptr [ebp + 0x18], 0x16
        if (!R.cL) { pc = 130; continue; } // 5d007d: jge 0x5d02b5
        pc = 114; continue;
      case 114: // 5d0083
        R.push(0xae2c90); // 5d0083: push 0xae2c90
        R.push((R.edi >>> 0)); // 5d0088: push edi
        R.call(0x547770, { n: 2, thisEcx: false, calleeClean: false }); // 5d0089: call 0x547770
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d008e: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0091: test eax, eax
        if (R.zf) { pc = 130; continue; } // 5d0093: je 0x5d02b5
        pc = 115; continue;
      case 115: // 5d0099
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d0099: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 5d009f: push ebp
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 5d00a0: call 0x62c400
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d00a5: test al, al
        if (!R.zf) { pc = 130; continue; } // 5d00a7: jne 0x5d02b5
        pc = 116; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_12(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 116: // 5d00ad
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d00ad: mov bl, byte ptr [esi + 0x3d]
        R.push(0x28); // 5d00b0: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d00b2: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d00b7: movsx ecx, bl
        R.eax = (R.sub((R.eax >>> 0), 0x14, 32)) | 0; // 5d00ba: sub eax, 0x14
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d00bd: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d00c0: cmp ecx, eax
        if (R.cLE) { pc = 130; continue; } // 5d00c2: jle 0x5d02b5
        pc = 117; continue;
      case 117: // 5d00c8
        R.push(0x7d0); // 5d00c8: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d00cd: call 0x90cfc0
        R.edx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d00d2: movsx edx, word ptr [edi + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x1770, 32)) | 0; // 5d00d9: add eax, 0x1770
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d00de: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d00e1: cmp edx, eax
        if (!R.cLE) { pc = 119; continue; } // 5d00e3: jg 0x5d0126
        pc = 118; continue;
      case 118: // 5d00e5
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d00e5: mov ecx, dword ptr [ebp + 0x61]
        R.eax = (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d00e8: movsx eax, word ptr [ecx + 0xb]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d00ec: mov cx, word ptr [ecx + 7]
        { const p = BigInt(((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(25); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = ((R.ecx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 5d00f0: imul cx, cx, 0x19
        R.edx = R.eax < 0 ? -1 : 0; // 5d00f4: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d00f5: sub eax, edx
        R.edx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 5d00f7: mov edx, dword ptr [edi + 0xcf]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5d00fd: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d00ff: add eax, ecx
        R.push((R.eax >>> 0)); // 5d0101: push eax
        R.push(0x1); // 5d0102: push 1
        R.push((R.edi >>> 0)); // 5d0104: push edi
        R.push((R.ebp >>> 0)); // 5d0105: push ebp
        R.push((R.edx >>> 0)); // 5d0106: push edx
        R.call(0x6e86d0, { n: 5, thisEcx: true, calleeClean: false }); // 5d0107: call 0x6e86d0
        R.push(0x14); // 5d010c: push 0x14
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d010e: movsx ebx, ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0111: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x82, 32)) | 0; // 5d0116: add eax, 0x82
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5d011b: add esp, 0x18
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5d011e: cmp ebx, eax
        if (R.cLE) { pc = 130; continue; } // 5d0120: jle 0x5d02b5
        pc = 119; continue;
      case 119: // 5d0126
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d0126: movsx eax, word ptr [0xae2c90]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d012d: mov ecx, dword ptr [ebp]
        R.eax = (((R.eax + R.ecx + 0x5) | 0)) | 0; // 5d0130: lea eax, [eax + ecx + 5]
        R.ecx = (0xe) | 0; // 5d0134: mov ecx, 0xe
        R.edx = R.eax < 0 ? -1 : 0; // 5d0139: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d013a: idiv ecx
        R.sub((R.edx >>> 0), 0x9, 32); // 5d013c: cmp edx, 9
        if (!R.zf) { pc = 130; continue; } // 5d013f: jne 0x5d02b5
        pc = 120; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_13(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 120: // 5d0145
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d0145: mov ecx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 5d014b: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5d014e: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0154: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5d0156: test ah, 0x40
        if (!R.zf) { pc = 122; continue; } // 5d0159: jne 0x5d0163
        pc = 121; continue;
      case 121: // 5d015b
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 5d015b: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 5d015e: fdiv qword ptr [ecx + 0x18]
        pc = 123; continue; // 5d0161: jmp 0x5d0169
      case 122: // 5d0163
        R.fpush(6.8); // 5d0163: fld qword ptr [0x968998]
        pc = 123; continue;
      case 123: // 5d0169
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0169: fstp dword ptr [esp + 0x30]
        R.push((R.edi >>> 0)); // 5d016d: push edi
        R.push((R.ebp >>> 0)); // 5d016e: push ebp
        R.call(0x7c3a40, { n: 2, thisEcx: false, calleeClean: true }); // 5d016f: call 0x7c3a40
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d0174: movsx edx, ax
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d0177: mov eax, dword ptr [ebp + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d017a: mov ecx, dword ptr [0xb74350]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 5d0180: mov dword ptr [esp + 0x34], edx
        R.push(0x40d00000); // 5d0184: push 0x40d00000
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 5d0189: fild dword ptr [esp + 0x38]
        R.push(0x1); // 5d018d: push 1
        R.push(0x6); // 5d018f: push 6
        R.push((R.eax >>> 0)); // 5d0191: push eax
        R.m.wf32(((R.esp + 0x54) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0192: fstp dword ptr [esp + 0x54]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d0196: call 0x7c1e30
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d019b: mov ecx, dword ptr [ebp + 0x61]
        R.push(0x40d00000); // 5d019e: push 0x40d00000
        R.m.wf32(((R.esp + 0x64) | 0) >>> 0, R.st[0]); R.fpop(); // 5d01a3: fstp dword ptr [esp + 0x64]
        R.push(0x11); // 5d01a7: push 0x11
        R.push(0x6); // 5d01a9: push 6
        R.push((R.ecx >>> 0)); // 5d01ab: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d01ac: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d01b2: call 0x7c1e30
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d01b7: mov edx, dword ptr [ebp + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d01ba: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 5d01c0: fstp dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 5d01c4: push edx
        R.call(0x7c1950, { n: 1, thisEcx: false, calleeClean: true }); // 5d01c5: call 0x7c1950
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d01ca: movsx eax, al
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d01cd: mov ecx, dword ptr [ebp + 0x61]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d01d0: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d01d4: fild dword ptr [esp + 0x34]
        R.push((R.ecx >>> 0)); // 5d01d8: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d01d9: mov ecx, dword ptr [0xb74350]
        R.st[0] = R.st[0] * 0.2; // 5d01df: fmul qword ptr [0x968918]
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 5d01e5: fstp dword ptr [esp + 0x30]
        R.call(0x7c1a60, { n: 1, thisEcx: false, calleeClean: true, float: true }); // 5d01e9: call 0x7c1a60
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 5d01ee: fld dword ptr [esp + 0x44]
        R.fcom(R.st[0], 100.0); R.fpop(); // 5d01f2: fcomp dword ptr [0x968960]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d01f8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d01fa: test ah, 1
        if (R.zf) { pc = 161; continue; } // 5d01fd: je 0x5d0e21
        pc = 124; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_14(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 124: // 5d0203
        R.fcom(R.st[0], 7.0); R.fpop(); // 5d0203: fcomp qword ptr [0x968988]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0209: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d020b: test ah, 1
        if (!R.zf) { pc = 162; continue; } // 5d020e: jne 0x5d0e23
        pc = 125; continue;
      case 125: // 5d0214
        R.push(0x5); // 5d0214: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0216: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 5d021b: add eax, 3
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d021e: add esp, 4
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d0221: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d0225: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); R.fpop(); // 5d0229: fcomp dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d022d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d022f: test ah, 1
        if (R.zf) { pc = 162; continue; } // 5d0232: je 0x5d0e23
        pc = 126; continue;
      case 126: // 5d0238
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5d0238: fld dword ptr [esp + 0x2c]
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 5d023c: fld dword ptr [esp + 0x30]
        R.st[0] = R.st[0] + 0.7; // 5d0240: fadd qword ptr [0x968e40]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5d0246: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0248: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d024a: test ah, 1
        if (R.zf) { pc = 162; continue; } // 5d024d: je 0x5d0e23
        pc = 127; continue;
      case 127: // 5d0253
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d0253: fld dword ptr [esp + 0x20]
        R.push(0x6); // 5d0257: push 6
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0259: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d025d: call 0x90cfc0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5d0262: mov dword ptr [esp + 0x38], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0266: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d0269: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.1; // 5d026d: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x30) | 0)); // 5d0273: fadd dword ptr [esp + 0x30]
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); R.fpop(); // 5d0277: fcomp qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d027b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d027d: test ah, 1
        if (R.zf) { pc = 162; continue; } // 5d0280: je 0x5d0e23
        pc = 128; continue;
      case 128: // 5d0286
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5d0286: mov eax, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d0288: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 5d028b: mov eax, dword ptr [0xae2d14]
        R.sub(R.m.u8(((R.eax + R.edx * 2 + 0x4) | 0) >>> 0), 0xfe, 8); // 5d0290: cmp byte ptr [eax + edx*2 + 4], 0xfe
        if (R.cLE) { pc = 162; continue; } // 5d0295: jle 0x5d0e23
        pc = 129; continue;
      case 129: // 5d029b
        R.eax = 0x5d029b; R.rv = R.ret(0); return -1; // 5d029b: (stop) 
      case 130: // 5d02b5
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d02b5: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d02b8: test eax, eax
        if (R.zf) { pc = 162; continue; } // 5d02ba: je 0x5d0e23
        pc = 131; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_15(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 131: // 5d02c0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d02c0: mov al, byte ptr [esp + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d02c4: test al, al
        if (!R.zf) { pc = 160; continue; } // 5d02c6: jne 0x5d0601
        pc = 132; continue;
      case 132: // 5d02cc
        R.edx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d02cc: movsx edx, word ptr [0xae2c90]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d02d3: mov eax, dword ptr [ebp]
        R.ecx = (0x1e) | 0; // 5d02d6: mov ecx, 0x1e
        R.eax = (((R.edx + R.eax + 0x5) | 0)) | 0; // 5d02db: lea eax, [edx + eax + 5]
        R.edx = R.eax < 0 ? -1 : 0; // 5d02df: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d02e0: idiv ecx
        R.sub((R.edx >>> 0), 0xd, 32); // 5d02e2: cmp edx, 0xd
        if (!R.zf) { pc = 160; continue; } // 5d02e5: jne 0x5d0601
        pc = 133; continue;
      case 133: // 5d02eb
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d02eb: mov bl, byte ptr [esi + 0x3d]
        R.push(0x28); // 5d02ee: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d02f0: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d02f5: movsx edx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d02f8: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d02fb: cmp edx, eax
        if (R.cLE) { pc = 160; continue; } // 5d02fd: jle 0x5d0601
        pc = 134; continue;
      case 134: // 5d0303
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 5d0303: mov eax, dword ptr [ebp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0306: test eax, eax
        if (R.zf) { pc = 160; continue; } // 5d0308: je 0x5d0601
        pc = 135; continue;
      case 135: // 5d030e
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d030e: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 5d0314: push ebp
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 5d0315: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5d031a: cmp al, 2
        if (R.zf) { pc = 160; continue; } // 5d031c: je 0x5d0601
        pc = 136; continue;
      case 136: // 5d0322
        R.push(0xa); // 5d0322: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0324: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d0329: xor ecx, ecx
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 5d032b: add eax, 0xa
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d032e: mov cl, byte ptr [ebp + 0x22]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0331: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d0334: cmp ecx, eax
        if (R.cL) { pc = 138; continue; } // 5d0336: jl 0x5d0359
        pc = 137; continue;
      case 137: // 5d0338
        R.push(0x7d0); // 5d0338: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d033d: call 0x90cfc0
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d0342: mov edx, dword ptr [ebp + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0x1388, 32)) | 0; // 5d0345: add eax, 0x1388
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d034a: add esp, 4
        R.ecx = (((R.m.u16(((R.edx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d034d: movsx ecx, word ptr [edx + 0xd]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d0351: cmp ecx, eax
        if (!R.cL) { pc = 160; continue; } // 5d0353: jge 0x5d0601
        pc = 138; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_16(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 138: // 5d0359
        R.edx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 5d0359: mov edx, dword ptr [ebp + 0x24]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 5d035c: mov ecx, dword ptr [0xb74318]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 5d0362: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 5d0365: push eax
        R.call(0x7751e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d0366: call 0x7751e0
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 5d036b: mov ecx, dword ptr [0xb74318]
        R.ebx = ((R.eax >>> 0)) | 0; // 5d0371: mov ebx, eax
        R.push((R.ebx >>> 0)); // 5d0373: push ebx
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 5d0374: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0379: test eax, eax
        if (R.zf) { pc = 160; continue; } // 5d037b: je 0x5d0601
        pc = 139; continue;
      case 139: // 5d0381
        R.push(0xdac); // 5d0381: push 0xdac
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0386: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d038b: mov ecx, dword ptr [ebp + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0x1388, 32)) | 0; // 5d038e: add eax, 0x1388
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0393: add esp, 4
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5d0396: cmp word ptr [ecx + 0xb], ax
        if (R.cLE) { pc = 160; continue; } // 5d039a: jle 0x5d0601
        pc = 140; continue;
      case 140: // 5d03a0
        R.edx = (((R.esp + 0xe8) | 0)) | 0; // 5d03a0: lea edx, [esp + 0xe8]
        R.push(0xa); // 5d03a7: push 0xa
        R.push((R.edx >>> 0)); // 5d03a9: push edx
        R.ecx = (0xae2c90) | 0; // 5d03aa: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5d03af: call 0x54c5b0
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5d03b4: mov edi, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d03b6: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5d03b9: mov edx, dword ptr [ebx]
        R.m.w32(((R.esp + 0xb4) | 0) >>> 0, (R.eax >>> 0)); // 5d03bb: mov dword ptr [esp + 0xb4], eax
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5d03c2: mov eax, dword ptr [0xadadfc]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5d03c7: lea ecx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 5d03ce: push ecx
        R.m.w8(((R.esp + 0x8a4) | 0) >>> 0, 0x1); // 5d03cf: mov byte ptr [esp + 0x8a4], 1
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 5d03d7: mov ecx, dword ptr [eax + edx*4]
        R.m.w32(((R.esp + 0xb4) | 0) >>> 0, (R.edi >>> 0)); // 5d03da: mov dword ptr [esp + 0xb4], edi
        R.call(0x48f340, { n: 1, thisEcx: true, calleeClean: true }); // 5d03e1: call 0x48f340
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d03e6: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xb2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d03ea: mov dx, word ptr [esp + 0xb2]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5d03f2: cmp dx, cx
        if (!R.cf) { pc = 142; continue; } // 5d03f5: jae 0x5d03fe
        pc = 141; continue;
      case 141: // 5d03f7
        R.eax = (0x1) | 0; // 5d03f7: mov eax, 1
        pc = 145; continue; // 5d03fc: jmp 0x5d040e
      case 142: // 5d03fe
        if (R.cBE) { pc = 144; continue; } // 5d03fe: jbe 0x5d0404
        pc = 143; continue;
      case 143: // 5d0400
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d0400: xor eax, eax
        pc = 145; continue; // 5d0402: jmp 0x5d040e
      case 144: // 5d0404
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d0404: xor ecx, ecx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5d0406: cmp di, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5d0409: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 5d040c: mov eax, ecx
        pc = 145; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_17(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 145: // 5d040e
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d040e: test eax, eax
        R.m.w8(((R.esp + 0x8a0) | 0) >>> 0, 0x0); // 5d0410: mov byte ptr [esp + 0x8a0], 0
        if (R.zf) { pc = 160; continue; } // 5d0418: je 0x5d0601
        pc = 146; continue;
      case 146: // 5d041e
        R.edx = (((R.esp + 0xf8) | 0)) | 0; // 5d041e: lea edx, [esp + 0xf8]
        R.push(0x64); // 5d0425: push 0x64
        R.push((R.edx >>> 0)); // 5d0427: push edx
        R.ecx = (0xae2c90) | 0; // 5d0428: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5d042d: call 0x54c5b0
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5d0432: mov edi, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d0434: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5d0437: mov edx, dword ptr [ebx]
        R.m.w32(((R.esp + 0xac) | 0) >>> 0, (R.eax >>> 0)); // 5d0439: mov dword ptr [esp + 0xac], eax
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5d0440: mov eax, dword ptr [0xadadfc]
        R.ecx = (((R.esp + 0xd0) | 0)) | 0; // 5d0445: lea ecx, [esp + 0xd0]
        R.push((R.ecx >>> 0)); // 5d044c: push ecx
        R.m.w8(((R.esp + 0x8a4) | 0) >>> 0, 0x2); // 5d044d: mov byte ptr [esp + 0x8a4], 2
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 5d0455: mov ecx, dword ptr [eax + edx*4]
        R.m.w32(((R.esp + 0xac) | 0) >>> 0, (R.edi >>> 0)); // 5d0458: mov dword ptr [esp + 0xac], edi
        R.call(0x48f340, { n: 1, thisEcx: true, calleeClean: true }); // 5d045f: call 0x48f340
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d0464: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xaa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d0468: mov dx, word ptr [esp + 0xaa]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5d0470: cmp dx, cx
        if (R.cBE) { pc = 148; continue; } // 5d0473: jbe 0x5d047c
        pc = 147; continue;
      case 147: // 5d0475
        R.eax = (0x1) | 0; // 5d0475: mov eax, 1
        pc = 151; continue; // 5d047a: jmp 0x5d048c
      case 148: // 5d047c
        if (!R.cf) { pc = 150; continue; } // 5d047c: jae 0x5d0482
        pc = 149; continue;
      case 149: // 5d047e
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d047e: xor eax, eax
        pc = 151; continue; // 5d0480: jmp 0x5d048c
      case 150: // 5d0482
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d0482: xor ecx, ecx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5d0484: cmp di, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5d0487: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 5d048a: mov eax, ecx
        pc = 151; continue;
      case 151: // 5d048c
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d048c: test eax, eax
        R.m.w8(((R.esp + 0x8a0) | 0) >>> 0, 0x0); // 5d048e: mov byte ptr [esp + 0x8a0], 0
        if (R.zf) { pc = 160; continue; } // 5d0496: je 0x5d0601
        pc = 152; continue;
      case 152: // 5d049c
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d049c: mov ecx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 5d04a2: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5d04a5: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d04ab: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5d04ad: test ah, 0x40
        if (!R.zf) { pc = 154; continue; } // 5d04b0: jne 0x5d04ba
        pc = 153; continue;
      case 153: // 5d04b2
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 5d04b2: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 5d04b5: fdiv qword ptr [ecx + 0x18]
        pc = 155; continue; // 5d04b8: jmp 0x5d04c0
      default: return pc;
    }
  }
}
function f_5cfa8b_18(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 154: // 5d04ba
        R.fpush(6.8); // 5d04ba: fld qword ptr [0x968998]
        pc = 155; continue;
      case 155: // 5d04c0
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d04c0: mov edx, dword ptr [ebp + 0x61]
        R.push(0x40d00000); // 5d04c3: push 0x40d00000
        R.m.wf32(((R.esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 5d04c8: fstp dword ptr [esp + 0x34]
        R.push(0x1); // 5d04cc: push 1
        R.push(0x6); // 5d04ce: push 6
        R.push((R.edx >>> 0)); // 5d04d0: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d04d1: call 0x7c1e30
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d04d6: mov eax, dword ptr [ebp + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d04d9: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 5d04df: fstp dword ptr [esp + 0x60]
        R.push(0x40d00000); // 5d04e3: push 0x40d00000
        R.push(0x1); // 5d04e8: push 1
        R.push(0x5); // 5d04ea: push 5
        R.push((R.eax >>> 0)); // 5d04ec: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d04ed: call 0x7c1e30
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d04f2: mov ecx, dword ptr [ebp + 0x61]
        R.push(0x40d00000); // 5d04f5: push 0x40d00000
        R.m.wf32(((R.esp + 0x48) | 0) >>> 0, R.st[0]); R.fpop(); // 5d04fa: fstp dword ptr [esp + 0x48]
        R.push(0x11); // 5d04fe: push 0x11
        R.push(0x6); // 5d0500: push 6
        R.push((R.ecx >>> 0)); // 5d0502: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d0503: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d0509: call 0x7c1e30
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d050e: mov edx, dword ptr [ebp + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d0511: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0517: fstp dword ptr [esp + 0x2c]
        R.push(0x40d00000); // 5d051b: push 0x40d00000
        R.push(0x11); // 5d0520: push 0x11
        R.push(0x5); // 5d0522: push 5
        R.push((R.edx >>> 0)); // 5d0524: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d0525: call 0x7c1e30
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 5d052a: fstp dword ptr [esp + 0x20]
        R.push(0x4); // 5d052e: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0530: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5d0535: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0538: add esp, 4
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d053b: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d053f: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f32(((R.esp + 0x44) | 0))); R.fpop(); // 5d0543: fcomp dword ptr [esp + 0x44]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0547: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0549: test ah, 1
        if (R.zf) { pc = 162; continue; } // 5d054c: je 0x5d0e23
        pc = 156; continue;
      case 156: // 5d0552
        R.push(0xa); // 5d0552: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0554: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5d0559: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d055c: add esp, 4
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d055f: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d0563: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); R.fpop(); // 5d0567: fcomp dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d056b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d056d: test ah, 1
        if (R.zf) { pc = 162; continue; } // 5d0570: je 0x5d0e23
        pc = 157; continue;
      default: return pc;
    }
  }
}
function f_5cfa8b_19(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 157: // 5d0576
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5d0576: fld dword ptr [esp + 0x2c]
        R.push(0x6); // 5d057a: push 6
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 5d057c: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0580: call 0x90cfc0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5d0585: mov dword ptr [esp + 0x38], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0589: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d058c: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.1; // 5d0590: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x30) | 0)); // 5d0596: fadd dword ptr [esp + 0x30]
        R.st[0] = R.st[0] + 0.5; // 5d059a: fadd qword ptr [0x968968]
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); R.fpop(); // 5d05a0: fcomp qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d05a4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d05a6: test ah, 1
        if (R.zf) { pc = 162; continue; } // 5d05a9: je 0x5d0e23
        pc = 158; continue;
      case 158: // 5d05af
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d05af: fld dword ptr [esp + 0x20]
        R.push(0x6); // 5d05b3: push 6
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 5d05b5: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d05b9: call 0x90cfc0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5d05be: mov dword ptr [esp + 0x38], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d05c2: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d05c5: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.1; // 5d05c9: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x30) | 0)); // 5d05cf: fadd dword ptr [esp + 0x30]
        R.st[0] = R.st[0] + 0.5; // 5d05d3: fadd qword ptr [0x968968]
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); R.fpop(); // 5d05d9: fcomp qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d05dd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d05df: test ah, 1
        if (R.zf) { pc = 162; continue; } // 5d05e2: je 0x5d0e23
        pc = 159; continue;
      case 159: // 5d05e8
        R.eax = 0x5d05e8; R.rv = R.ret(0); return -1; // 5d05e8: (stop) 
      case 160: // 5d0601
        R.eax = 0x5d0601; R.rv = R.ret(0); return -1; // 5d0601: (stop) 
      case 161: // 5d0e21
        R.eax = 0x5d0e21; R.rv = R.ret(0); return -1; // 5d0e21: (stop) 
      case 162: // 5d0e23
        R.eax = 0x5d0e23; R.rv = R.ret(0); return -1; // 5d0e23: (stop) 
      case 163: // 5d352d
        R.eax = 0x5d352d; R.rv = R.ret(0); return -1; // 5d352d: (stop) 
      default: return pc;
    }
  }
}
export function f_5cfa8b(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.esi = args[0] | 0; R.ebp = args[1] | 0; R.edi = args[2] | 0; // et stykke af 0x5ce2d0 (x86ts --regs --stop): esi kontrakt, ebp staff, edi
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 164) throw new Error(`f_5cfa8b: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_5cfa8b_0(R, pc); break;
      case 1: np = f_5cfa8b_1(R, pc); break;
      case 2: np = f_5cfa8b_2(R, pc); break;
      case 3: np = f_5cfa8b_3(R, pc); break;
      case 4: np = f_5cfa8b_4(R, pc); break;
      case 5: np = f_5cfa8b_5(R, pc); break;
      case 6: np = f_5cfa8b_6(R, pc); break;
      case 7: np = f_5cfa8b_7(R, pc); break;
      case 8: np = f_5cfa8b_8(R, pc); break;
      case 9: np = f_5cfa8b_9(R, pc); break;
      case 10: np = f_5cfa8b_10(R, pc); break;
      case 11: np = f_5cfa8b_11(R, pc); break;
      case 12: np = f_5cfa8b_12(R, pc); break;
      case 13: np = f_5cfa8b_13(R, pc); break;
      case 14: np = f_5cfa8b_14(R, pc); break;
      case 15: np = f_5cfa8b_15(R, pc); break;
      case 16: np = f_5cfa8b_16(R, pc); break;
      case 17: np = f_5cfa8b_17(R, pc); break;
      case 18: np = f_5cfa8b_18(R, pc); break;
      case 19: np = f_5cfa8b_19(R, pc); break;
      default: throw new Error(`f_5cfa8b: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_5cfa8b: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_5cfa8b.shared = true;
