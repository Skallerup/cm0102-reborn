// 0x5b8dc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b2ae0=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b8dc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b8dc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b8dc0:
        R.esp = (R.sub((R.esp >>> 0), 0xe04, 32)) | 0; // 5b8dc0: sub esp, 0xe04
        R.push((R.ebx >>> 0)); // 5b8dc6: push ebx
        R.push((R.esi >>> 0)); // 5b8dc7: push esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b8dc8: xor bl, bl
        R.push((R.edi >>> 0)); // 5b8dca: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5b8dcb: mov edi, ecx
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5b8dcd: mov byte ptr [esp + 0xc], bl
        pc = 0x5b8dd1; continue;
      case 0x5b8dd1:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b8dd1: test bl, bl
        if (R.cL) { pc = 0x5b8de9; continue; } // 5b8dd3: jl 0x5b8de9
        pc = 0x5b8dd5; continue;
      case 0x5b8dd5:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 5b8dd5: cmp bl, 0xa
        if (!R.cLE) { pc = 0x5b8de9; continue; } // 5b8dd8: jg 0x5b8de9
        pc = 0x5b8dda; continue;
      case 0x5b8dda:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8dda: movsx eax, bl
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5b8ddd: xor esi, esi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.eax * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b8ddf: mov ax, word ptr [edi + eax*2 + 0x12d]
        pc = 0x5b8e52; continue; // 5b8de7: jmp 0x5b8e52
      case 0x5b8de9:
        R.ecx = (((R.esp + 0xa10) | 0)) | 0; // 5b8de9: lea ecx, [esp + 0xa10]
        R.edx = (((R.esp + 0x210) | 0)) | 0; // 5b8df0: lea edx, [esp + 0x210]
        R.push((R.ecx >>> 0)); // 5b8df7: push ecx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5b8df8: xor esi, esi
        R.push((R.edx >>> 0)); // 5b8dfa: push edx
        R.push((R.esi >>> 0)); // 5b8dfb: push esi
        R.push((R.esi >>> 0)); // 5b8dfc: push esi
        R.push(0x9cc3dc); // 5b8dfd: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b8e02: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b8e07: add esp, 0x14
        R.eax = (((R.esp + 0xa10) | 0)) | 0; // 5b8e0a: lea eax, [esp + 0xa10]
        R.ecx = (((R.esp + 0x210) | 0)) | 0; // 5b8e11: lea ecx, [esp + 0x210]
        R.push(0x102); // 5b8e18: push 0x102
        R.push((R.eax >>> 0)); // 5b8e1d: push eax
        R.push((R.ecx >>> 0)); // 5b8e1e: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b8e1f: call 0x90d130
        R.push((R.eax >>> 0)); // 5b8e24: push eax
        R.push(0x9870e8); // 5b8e25: push 0x9870e8
        R.push(0xae24d0); // 5b8e2a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b8e2f: call 0x944c9f
        R.push((R.esi >>> 0)); // 5b8e34: push esi
        R.push(0xae24d0); // 5b8e35: push 0xae24d0
        R.push(0x9870e0); // 5b8e3a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b8e3f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b8e44: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5b8e47: mov dword ptr [0xb67a34], esi
        R.eax = (0x1) | 0; // 5b8e4d: mov eax, 1
        pc = 0x5b8e52; continue;
      case 0x5b8e52:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 5b8e52: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b8e57: test ax, ax
        if (R.zf) { pc = 0x5b8ee5; continue; } // 5b8e5a: je 0x5b8ee5
        pc = 0x5b8e60; continue;
      case 0x5b8e60:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b8e60: test bl, bl
        if (R.cL) { pc = 0x5b8e76; continue; } // 5b8e62: jl 0x5b8e76
        pc = 0x5b8e64; continue;
      case 0x5b8e64:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 5b8e64: cmp bl, 0xa
        if (!R.cLE) { pc = 0x5b8e76; continue; } // 5b8e67: jg 0x5b8e76
        pc = 0x5b8e69; continue;
      case 0x5b8e69:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8e69: movsx edx, bl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.edx * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b8e6c: mov ax, word ptr [edi + edx*2 + 0x12d]
        pc = 0x5b8edd; continue; // 5b8e74: jmp 0x5b8edd
      case 0x5b8e76:
        R.eax = (((R.esp + 0x810) | 0)) | 0; // 5b8e76: lea eax, [esp + 0x810]
        R.ecx = (((R.esp + 0x410) | 0)) | 0; // 5b8e7d: lea ecx, [esp + 0x410]
        R.push((R.eax >>> 0)); // 5b8e84: push eax
        R.push((R.ecx >>> 0)); // 5b8e85: push ecx
        R.push((R.esi >>> 0)); // 5b8e86: push esi
        R.push((R.esi >>> 0)); // 5b8e87: push esi
        R.push(0x9cc3dc); // 5b8e88: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b8e8d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b8e92: add esp, 0x14
        R.edx = (((R.esp + 0x810) | 0)) | 0; // 5b8e95: lea edx, [esp + 0x810]
        R.eax = (((R.esp + 0x410) | 0)) | 0; // 5b8e9c: lea eax, [esp + 0x410]
        R.push(0x102); // 5b8ea3: push 0x102
        R.push((R.edx >>> 0)); // 5b8ea8: push edx
        R.push((R.eax >>> 0)); // 5b8ea9: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b8eaa: call 0x90d130
        R.push((R.eax >>> 0)); // 5b8eaf: push eax
        R.push(0x9870e8); // 5b8eb0: push 0x9870e8
        R.push(0xae24d0); // 5b8eb5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b8eba: call 0x944c9f
        R.push((R.esi >>> 0)); // 5b8ebf: push esi
        R.push(0xae24d0); // 5b8ec0: push 0xae24d0
        R.push(0x9870e0); // 5b8ec5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b8eca: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b8ecf: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5b8ed2: mov dword ptr [0xb67a34], esi
        R.eax = (0x1) | 0; // 5b8ed8: mov eax, 1
        pc = 0x5b8edd; continue;
      case 0x5b8edd:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 5b8edd: test al, 4
        if (!R.zf) { pc = 0x5b91af; continue; } // 5b8edf: jne 0x5b91af
        pc = 0x5b8ee5; continue;
      case 0x5b8ee5:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b8ee5: test bl, bl
        if (R.cL) { pc = 0x5b8efb; continue; } // 5b8ee7: jl 0x5b8efb
        pc = 0x5b8ee9; continue;
      case 0x5b8ee9:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 5b8ee9: cmp bl, 0xa
        if (!R.cLE) { pc = 0x5b8efb; continue; } // 5b8eec: jg 0x5b8efb
        pc = 0x5b8eee; continue;
      case 0x5b8eee:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8eee: movsx ecx, bl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.ecx * 2 + 0x14e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b8ef1: mov ax, word ptr [edi + ecx*2 + 0x14e]
        pc = 0x5b8f62; continue; // 5b8ef9: jmp 0x5b8f62
      case 0x5b8efb:
        R.edx = (((R.esp + 0xc10) | 0)) | 0; // 5b8efb: lea edx, [esp + 0xc10]
        R.eax = (((R.esp + 0x610) | 0)) | 0; // 5b8f02: lea eax, [esp + 0x610]
        R.push((R.edx >>> 0)); // 5b8f09: push edx
        R.push((R.eax >>> 0)); // 5b8f0a: push eax
        R.push((R.esi >>> 0)); // 5b8f0b: push esi
        R.push((R.esi >>> 0)); // 5b8f0c: push esi
        R.push(0x9cc3dc); // 5b8f0d: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b8f12: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b8f17: add esp, 0x14
        R.ecx = (((R.esp + 0xc10) | 0)) | 0; // 5b8f1a: lea ecx, [esp + 0xc10]
        R.edx = (((R.esp + 0x610) | 0)) | 0; // 5b8f21: lea edx, [esp + 0x610]
        R.push(0x102); // 5b8f28: push 0x102
        R.push((R.ecx >>> 0)); // 5b8f2d: push ecx
        R.push((R.edx >>> 0)); // 5b8f2e: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b8f2f: call 0x90d130
        R.push((R.eax >>> 0)); // 5b8f34: push eax
        R.push(0x9870e8); // 5b8f35: push 0x9870e8
        R.push(0xae24d0); // 5b8f3a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b8f3f: call 0x944c9f
        R.push((R.esi >>> 0)); // 5b8f44: push esi
        R.push(0xae24d0); // 5b8f45: push 0xae24d0
        R.push(0x9870e0); // 5b8f4a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b8f4f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b8f54: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5b8f57: mov dword ptr [0xb67a34], esi
        R.eax = (0x1) | 0; // 5b8f5d: mov eax, 1
        pc = 0x5b8f62; continue;
      case 0x5b8f62:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 5b8f62: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b8f67: test ax, ax
        if (R.zf) { pc = 0x5b8feb; continue; } // 5b8f6a: je 0x5b8feb
        pc = 0x5b8f6c; continue;
      case 0x5b8f6c:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b8f6c: test bl, bl
        if (R.cL) { pc = 0x5b8f82; continue; } // 5b8f6e: jl 0x5b8f82
        pc = 0x5b8f70; continue;
      case 0x5b8f70:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 5b8f70: cmp bl, 0xa
        if (!R.cLE) { pc = 0x5b8f82; continue; } // 5b8f73: jg 0x5b8f82
        pc = 0x5b8f75; continue;
      case 0x5b8f75:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8f75: movsx eax, bl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.eax * 2 + 0x14e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b8f78: mov ax, word ptr [edi + eax*2 + 0x14e]
        pc = 0x5b8fe3; continue; // 5b8f80: jmp 0x5b8fe3
      case 0x5b8f82:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5b8f82: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 5b8f86: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 5b8f8d: push ecx
        R.push((R.edx >>> 0)); // 5b8f8e: push edx
        R.push((R.esi >>> 0)); // 5b8f8f: push esi
        R.push((R.esi >>> 0)); // 5b8f90: push esi
        R.push(0x9cc3dc); // 5b8f91: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b8f96: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b8f9b: add esp, 0x14
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5b8f9e: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 5b8fa2: lea ecx, [esp + 0x110]
        R.push(0x102); // 5b8fa9: push 0x102
        R.push((R.eax >>> 0)); // 5b8fae: push eax
        R.push((R.ecx >>> 0)); // 5b8faf: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b8fb0: call 0x90d130
        R.push((R.eax >>> 0)); // 5b8fb5: push eax
        R.push(0x9870e8); // 5b8fb6: push 0x9870e8
        R.push(0xae24d0); // 5b8fbb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b8fc0: call 0x944c9f
        R.push((R.esi >>> 0)); // 5b8fc5: push esi
        R.push(0xae24d0); // 5b8fc6: push 0xae24d0
        R.push(0x9870e0); // 5b8fcb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b8fd0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b8fd5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5b8fd8: mov dword ptr [0xb67a34], esi
        R.eax = (0x1) | 0; // 5b8fde: mov eax, 1
        pc = 0x5b8fe3; continue;
      case 0x5b8fe3:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 5b8fe3: test al, 4
        if (!R.zf) { pc = 0x5b91af; continue; } // 5b8fe5: jne 0x5b91af
        pc = 0x5b8feb; continue;
      case 0x5b8feb:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b8feb: test bl, bl
        if (R.cL) { pc = 0x5b9001; continue; } // 5b8fed: jl 0x5b9001
        pc = 0x5b8fef; continue;
      case 0x5b8fef:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 5b8fef: cmp bl, 0xa
        if (!R.cLE) { pc = 0x5b9001; continue; } // 5b8ff2: jg 0x5b9001
        pc = 0x5b8ff4; continue;
      case 0x5b8ff4:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8ff4: movsx edx, bl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.edx * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b8ff7: mov ax, word ptr [edi + edx*2 + 0x12d]
        pc = 0x5b9068; continue; // 5b8fff: jmp 0x5b9068
      case 0x5b9001:
        R.eax = (((R.esp + 0x310) | 0)) | 0; // 5b9001: lea eax, [esp + 0x310]
        R.ecx = (((R.esp + 0x510) | 0)) | 0; // 5b9008: lea ecx, [esp + 0x510]
        R.push((R.eax >>> 0)); // 5b900f: push eax
        R.push((R.ecx >>> 0)); // 5b9010: push ecx
        R.push((R.esi >>> 0)); // 5b9011: push esi
        R.push((R.esi >>> 0)); // 5b9012: push esi
        R.push(0x9cc3dc); // 5b9013: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b9018: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b901d: add esp, 0x14
        R.edx = (((R.esp + 0x310) | 0)) | 0; // 5b9020: lea edx, [esp + 0x310]
        R.eax = (((R.esp + 0x510) | 0)) | 0; // 5b9027: lea eax, [esp + 0x510]
        R.push(0x102); // 5b902e: push 0x102
        R.push((R.edx >>> 0)); // 5b9033: push edx
        R.push((R.eax >>> 0)); // 5b9034: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b9035: call 0x90d130
        R.push((R.eax >>> 0)); // 5b903a: push eax
        R.push(0x9870e8); // 5b903b: push 0x9870e8
        R.push(0xae24d0); // 5b9040: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b9045: call 0x944c9f
        R.push((R.esi >>> 0)); // 5b904a: push esi
        R.push(0xae24d0); // 5b904b: push 0xae24d0
        R.push(0x9870e0); // 5b9050: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b9055: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b905a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5b905d: mov dword ptr [0xb67a34], esi
        R.eax = (0x1) | 0; // 5b9063: mov eax, 1
        pc = 0x5b9068; continue;
      case 0x5b9068:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 5b9068: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b906d: test ax, ax
        if (R.zf) { pc = 0x5b90fb; continue; } // 5b9070: je 0x5b90fb
        pc = 0x5b9076; continue;
      case 0x5b9076:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b9076: test bl, bl
        if (R.cL) { pc = 0x5b908c; continue; } // 5b9078: jl 0x5b908c
        pc = 0x5b907a; continue;
      case 0x5b907a:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 5b907a: cmp bl, 0xa
        if (!R.cLE) { pc = 0x5b908c; continue; } // 5b907d: jg 0x5b908c
        pc = 0x5b907f; continue;
      case 0x5b907f:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b907f: movsx ecx, bl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.ecx * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b9082: mov ax, word ptr [edi + ecx*2 + 0x12d]
        pc = 0x5b90f3; continue; // 5b908a: jmp 0x5b90f3
      case 0x5b908c:
        R.edx = (((R.esp + 0x710) | 0)) | 0; // 5b908c: lea edx, [esp + 0x710]
        R.eax = (((R.esp + 0x910) | 0)) | 0; // 5b9093: lea eax, [esp + 0x910]
        R.push((R.edx >>> 0)); // 5b909a: push edx
        R.push((R.eax >>> 0)); // 5b909b: push eax
        R.push((R.esi >>> 0)); // 5b909c: push esi
        R.push((R.esi >>> 0)); // 5b909d: push esi
        R.push(0x9cc3dc); // 5b909e: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b90a3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b90a8: add esp, 0x14
        R.ecx = (((R.esp + 0x710) | 0)) | 0; // 5b90ab: lea ecx, [esp + 0x710]
        R.edx = (((R.esp + 0x910) | 0)) | 0; // 5b90b2: lea edx, [esp + 0x910]
        R.push(0x102); // 5b90b9: push 0x102
        R.push((R.ecx >>> 0)); // 5b90be: push ecx
        R.push((R.edx >>> 0)); // 5b90bf: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b90c0: call 0x90d130
        R.push((R.eax >>> 0)); // 5b90c5: push eax
        R.push(0x9870e8); // 5b90c6: push 0x9870e8
        R.push(0xae24d0); // 5b90cb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b90d0: call 0x944c9f
        R.push((R.esi >>> 0)); // 5b90d5: push esi
        R.push(0xae24d0); // 5b90d6: push 0xae24d0
        R.push(0x9870e0); // 5b90db: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b90e0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b90e5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5b90e8: mov dword ptr [0xb67a34], esi
        R.eax = (0x1) | 0; // 5b90ee: mov eax, 1
        pc = 0x5b90f3; continue;
      case 0x5b90f3:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 5b90f3: test al, 8
        if (!R.zf) { pc = 0x5b91af; continue; } // 5b90f5: jne 0x5b91af
        pc = 0x5b90fb; continue;
      case 0x5b90fb:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b90fb: test bl, bl
        if (R.cL) { pc = 0x5b9111; continue; } // 5b90fd: jl 0x5b9111
        pc = 0x5b90ff; continue;
      case 0x5b90ff:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 5b90ff: cmp bl, 0xa
        if (!R.cLE) { pc = 0x5b9111; continue; } // 5b9102: jg 0x5b9111
        pc = 0x5b9104; continue;
      case 0x5b9104:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b9104: movsx eax, bl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.eax * 2 + 0x14e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b9107: mov ax, word ptr [edi + eax*2 + 0x14e]
        pc = 0x5b9178; continue; // 5b910f: jmp 0x5b9178
      case 0x5b9111:
        R.ecx = (((R.esp + 0xb10) | 0)) | 0; // 5b9111: lea ecx, [esp + 0xb10]
        R.edx = (((R.esp + 0xd10) | 0)) | 0; // 5b9118: lea edx, [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 5b911f: push ecx
        R.push((R.edx >>> 0)); // 5b9120: push edx
        R.push((R.esi >>> 0)); // 5b9121: push esi
        R.push((R.esi >>> 0)); // 5b9122: push esi
        R.push(0x9cc3dc); // 5b9123: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b9128: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b912d: add esp, 0x14
        R.eax = (((R.esp + 0xb10) | 0)) | 0; // 5b9130: lea eax, [esp + 0xb10]
        R.ecx = (((R.esp + 0xd10) | 0)) | 0; // 5b9137: lea ecx, [esp + 0xd10]
        R.push(0x102); // 5b913e: push 0x102
        R.push((R.eax >>> 0)); // 5b9143: push eax
        R.push((R.ecx >>> 0)); // 5b9144: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b9145: call 0x90d130
        R.push((R.eax >>> 0)); // 5b914a: push eax
        R.push(0x9870e8); // 5b914b: push 0x9870e8
        R.push(0xae24d0); // 5b9150: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b9155: call 0x944c9f
        R.push((R.esi >>> 0)); // 5b915a: push esi
        R.push(0xae24d0); // 5b915b: push 0xae24d0
        R.push(0x9870e0); // 5b9160: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b9165: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b916a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5b916d: mov dword ptr [0xb67a34], esi
        R.eax = (0x1) | 0; // 5b9173: mov eax, 1
        pc = 0x5b9178; continue;
      case 0x5b9178:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 5b9178: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b917d: test ax, ax
        if (R.zf) { pc = 0x5b9194; continue; } // 5b9180: je 0x5b9194
        pc = 0x5b9182; continue;
      case 0x5b9182:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5b9182: mov edx, dword ptr [esp + 0xc]
        R.push(0x1); // 5b9186: push 1
        R.push((R.edx >>> 0)); // 5b9188: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 5b9189: mov ecx, edi
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 5b918b: call 0x5b2ae0
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 5b9190: test al, 8
        if (!R.zf) { pc = 0x5b91af; continue; } // 5b9192: jne 0x5b91af
        pc = 0x5b9194; continue;
      case 0x5b9194:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5b9194: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 5b9196: cmp bl, 0xb
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5b9199: mov byte ptr [esp + 0xc], bl
        if (R.cL) { pc = 0x5b8dd1; continue; } // 5b919d: jl 0x5b8dd1
        pc = 0x5b91a3; continue;
      case 0x5b91a3:
        R.edi = (R.pop()) | 0; // 5b91a3: pop edi
        R.esi = (R.pop()) | 0; // 5b91a4: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5b91a5: mov al, 1
        R.ebx = (R.pop()) | 0; // 5b91a7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xe04, 32)) | 0; // 5b91a8: add esp, 0xe04
        return R.ret(0); // 5b91ae: ret 
      case 0x5b91af:
        R.edi = (R.pop()) | 0; // 5b91af: pop edi
        R.esi = (R.pop()) | 0; // 5b91b0: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b91b1: xor al, al
        R.ebx = (R.pop()) | 0; // 5b91b3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xe04, 32)) | 0; // 5b91b4: add esp, 0xe04
        return R.ret(0); // 5b91ba: ret 
      default: throw new Error(`f_5b8dc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
