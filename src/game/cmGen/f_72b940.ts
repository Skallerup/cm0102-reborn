// 0x72b940 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b02e0=3, 53b900=1, 5480f0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x72b940, 0x72b958, 0x72b95f, 0x72b970, 0x72b981, 0x72b99e, 0x72b9a9, 0x72b9b0, 0x72b9be, 0x72b9d0, 0x72b9da, 0x72b9e8, 0x72b9f2, 0x72ba03, 0x72ba1b, 0x72ba25, 0x72ba3d, 0x72ba4b, 0x72ba5c, 0x72ba6e, 0x72ba78, 0x72ba82, 0x72ba93, 0x72baab, 0x72bab5, 0x72bacc, 0x72bada, 0x72baeb, 0x72baf5, 0x72baff, 0x72bb10, 0x72bb28, 0x72bb32, 0x72bb4a, 0x72bb58, 0x72bb69, 0x72bb6b, 0x72bba2, 0x72bbac, 0x72bbbd, 0x72bbd5, 0x72bbdc]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 5, 5]);
function f_72b940_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 72b940
        R.esp = (R.sub((R.esp >>> 0), 0x50, 32)) | 0; // 72b940: sub esp, 0x50
        R.push((R.ebx >>> 0)); // 72b943: push ebx
        R.push((R.esi >>> 0)); // 72b944: push esi
        R.push((R.edi >>> 0)); // 72b945: push edi
        R.edi = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 72b946: mov edi, dword ptr [esp + 0x60]
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 72b94a: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b950: test eax, eax
        if (R.zf) { pc = 41; continue; } // 72b952: je 0x72bbdc
        pc = 1; continue;
      case 1: // 72b958
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 72b958: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b95b: test eax, eax
        if (!R.zf) { pc = 3; continue; } // 72b95d: jne 0x72b970
        pc = 2; continue;
      case 2: // 72b95f
        R.push((R.edi >>> 0)); // 72b95f: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 72b960: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72b965: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b968: test eax, eax
        if (R.zf) { pc = 41; continue; } // 72b96a: je 0x72bbdc
        pc = 3; continue;
      case 3: // 72b970
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 72b970: mov eax, dword ptr [edi + 0xcf]
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 72b976: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 72b979: test ecx, ecx
        if (R.zf) { pc = 41; continue; } // 72b97b: je 0x72bbdc
        pc = 4; continue;
      case 4: // 72b981
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 72b981: lea ecx, [esp + 0x60]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 72b985: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 72b989: push ecx
        R.push((R.edx >>> 0)); // 72b98a: push edx
        R.push((R.eax >>> 0)); // 72b98b: push eax
        R.call(0x5480f0, { n: 3, thisEcx: false, calleeClean: false }); // 72b98c: call 0x5480f0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72b991: mov al, byte ptr [esp + 0x6c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 72b995: add esp, 0xc
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72b998: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 72b99a: test al, al
        if (R.cLE) { pc = 10; continue; } // 72b99c: jle 0x72b9da
        pc = 5; continue;
      case 5: // 72b99e
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72b99e: movsx eax, bl
        R.eax = (R.m.u32(((R.esp + R.eax * 4 + 0xc) | 0) >>> 0)) | 0; // 72b9a1: mov eax, dword ptr [esp + eax*4 + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b9a5: test eax, eax
        if (R.zf) { pc = 9; continue; } // 72b9a7: je 0x72b9d0
        pc = 6; continue;
      case 6: // 72b9a9
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 72b9a9: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b9ac: test eax, eax
        if (R.zf) { pc = 9; continue; } // 72b9ae: je 0x72b9d0
        pc = 7; continue;
      case 7: // 72b9b0
        R.eax = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 72b9b0: movsx eax, word ptr [eax + 0xa]
        R.ecx = (((R.eax + 0x2ee) | 0)) | 0; // 72b9b4: lea ecx, [eax + 0x2ee]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 72b9ba: cmp ecx, eax
        if (!R.cL) { pc = 9; continue; } // 72b9bc: jge 0x72b9d0
        pc = 8; continue;
      default: return pc;
    }
  }
}
function f_72b940_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 8: // 72b9be
        R.push(0x3); // 72b9be: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72b9c0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72b9c5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b9c8: test eax, eax
        if (!R.zf) { pc = 18; continue; } // 72b9ca: jne 0x72ba5c
        pc = 9; continue;
      case 9: // 72b9d0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72b9d0: mov al, byte ptr [esp + 0x60]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72b9d4: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 72b9d6: cmp bl, al
        if (R.cL) { pc = 5; continue; } // 72b9d8: jl 0x72b99e
        pc = 10; continue;
      case 10: // 72b9da
        R.esi = (R.m.u32(((R.edi + 0xb3) | 0) >>> 0)) | 0; // 72b9da: mov esi, dword ptr [edi + 0xb3]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 72b9e0: test esi, esi
        if (R.zf) { pc = 19; continue; } // 72b9e2: je 0x72ba6e
        pc = 11; continue;
      case 11: // 72b9e8
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 72b9e8: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b9ee: test eax, eax
        if (R.zf) { pc = 19; continue; } // 72b9f0: je 0x72ba6e
        pc = 12; continue;
      case 12: // 72b9f2
        R.ecx = (((R.m.u8(((R.eax + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 72b9f2: movsx ecx, byte ptr [eax + 0x5c]
        R.push((R.ecx >>> 0)); // 72b9f6: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72b9f7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72b9fc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b9ff: test eax, eax
        if (!R.zf) { pc = 19; continue; } // 72ba01: jne 0x72ba6e
        pc = 13; continue;
      case 13: // 72ba03
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 72ba03: mov edx, dword ptr [esi + 0xcf]
        R.eax = (((R.m.u8(((R.edx + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 72ba09: movsx eax, byte ptr [edx + 0x57]
        R.push((R.eax >>> 0)); // 72ba0d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72ba0e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72ba13: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 72ba16: cmp eax, 5
        if (R.cLE) { pc = 19; continue; } // 72ba19: jle 0x72ba6e
        pc = 14; continue;
      case 14: // 72ba1b
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 72ba1b: mov ecx, dword ptr [esi + 0x57]
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 72ba1e: mov eax, dword ptr [edi + 0x57]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 72ba21: cmp ecx, eax
        if (!R.zf) { pc = 19; continue; } // 72ba23: jne 0x72ba6e
        pc = 15; continue;
      case 15: // 72ba25
        R.edx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 72ba25: movsx edx, word ptr [edi + 0x80]
        R.eax = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 72ba2c: movsx eax, word ptr [esi + 0x80]
        R.edx = (R.add((R.edx >>> 0), 0x2ee, 32)) | 0; // 72ba33: add edx, 0x2ee
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 72ba39: cmp edx, eax
        if (!R.cL) { pc = 19; continue; } // 72ba3b: jge 0x72ba6e
        pc = 16; continue;
      case 16: // 72ba3d
        R.push(0x3); // 72ba3d: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72ba3f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72ba44: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72ba47: test eax, eax
        if (R.zf) { pc = 19; continue; } // 72ba49: je 0x72ba6e
        pc = 17; continue;
      default: return pc;
    }
  }
}
function f_72b940_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 17: // 72ba4b
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 72ba4b: mov ecx, dword ptr [esi + 0xcf]
        R.edi = (R.pop()) | 0; // 72ba51: pop edi
        R.esi = (R.pop()) | 0; // 72ba52: pop esi
        R.ebx = (R.pop()) | 0; // 72ba53: pop ebx
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 72ba54: mov eax, dword ptr [ecx]
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 72ba56: add esp, 0x50
        R.rv = R.ret(1); return -1; // 72ba59: ret 4
      case 18: // 72ba5c
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72ba5c: movsx edx, bl
        R.edi = (R.pop()) | 0; // 72ba5f: pop edi
        R.esi = (R.pop()) | 0; // 72ba60: pop esi
        R.eax = (R.m.u32(((R.esp + R.edx * 4 + 0x4) | 0) >>> 0)) | 0; // 72ba61: mov eax, dword ptr [esp + edx*4 + 4]
        R.ebx = (R.pop()) | 0; // 72ba65: pop ebx
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 72ba66: mov eax, dword ptr [eax]
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 72ba68: add esp, 0x50
        R.rv = R.ret(1); return -1; // 72ba6b: ret 4
      case 19: // 72ba6e
        R.esi = (R.m.u32(((R.edi + 0xb7) | 0) >>> 0)) | 0; // 72ba6e: mov esi, dword ptr [edi + 0xb7]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 72ba74: test esi, esi
        if (R.zf) { pc = 27; continue; } // 72ba76: je 0x72baeb
        pc = 20; continue;
      case 20: // 72ba78
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 72ba78: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72ba7e: test eax, eax
        if (R.zf) { pc = 27; continue; } // 72ba80: je 0x72baeb
        pc = 21; continue;
      case 21: // 72ba82
        R.edx = (((R.m.u8(((R.eax + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 72ba82: movsx edx, byte ptr [eax + 0x5c]
        R.push((R.edx >>> 0)); // 72ba86: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72ba87: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72ba8c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72ba8f: test eax, eax
        if (!R.zf) { pc = 27; continue; } // 72ba91: jne 0x72baeb
        pc = 22; continue;
      case 22: // 72ba93
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 72ba93: mov eax, dword ptr [esi + 0xcf]
        R.ecx = (((R.m.u8(((R.eax + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 72ba99: movsx ecx, byte ptr [eax + 0x57]
        R.push((R.ecx >>> 0)); // 72ba9d: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72ba9e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72baa3: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 72baa6: cmp eax, 5
        if (R.cLE) { pc = 27; continue; } // 72baa9: jle 0x72baeb
        pc = 23; continue;
      case 23: // 72baab
        R.edx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 72baab: mov edx, dword ptr [esi + 0x57]
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 72baae: mov eax, dword ptr [edi + 0x57]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 72bab1: cmp edx, eax
        if (!R.zf) { pc = 27; continue; } // 72bab3: jne 0x72baeb
        pc = 24; continue;
      case 24: // 72bab5
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 72bab5: movsx eax, word ptr [edi + 0x80]
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 72babc: movsx ecx, word ptr [esi + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x2ee, 32)) | 0; // 72bac3: add eax, 0x2ee
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 72bac8: cmp eax, ecx
        if (!R.cL) { pc = 27; continue; } // 72baca: jge 0x72baeb
        pc = 25; continue;
      default: return pc;
    }
  }
}
function f_72b940_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 25: // 72bacc
        R.push(0x3); // 72bacc: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72bace: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72bad3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72bad6: test eax, eax
        if (R.zf) { pc = 27; continue; } // 72bad8: je 0x72baeb
        pc = 26; continue;
      case 26: // 72bada
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 72bada: mov edx, dword ptr [esi + 0xcf]
        R.edi = (R.pop()) | 0; // 72bae0: pop edi
        R.esi = (R.pop()) | 0; // 72bae1: pop esi
        R.ebx = (R.pop()) | 0; // 72bae2: pop ebx
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 72bae3: mov eax, dword ptr [edx]
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 72bae5: add esp, 0x50
        R.rv = R.ret(1); return -1; // 72bae8: ret 4
      case 27: // 72baeb
        R.esi = (R.m.u32(((R.edi + 0xbb) | 0) >>> 0)) | 0; // 72baeb: mov esi, dword ptr [edi + 0xbb]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 72baf1: test esi, esi
        if (R.zf) { pc = 35; continue; } // 72baf3: je 0x72bb69
        pc = 28; continue;
      case 28: // 72baf5
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 72baf5: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72bafb: test eax, eax
        if (R.zf) { pc = 35; continue; } // 72bafd: je 0x72bb69
        pc = 29; continue;
      case 29: // 72baff
        R.eax = (((R.m.u8(((R.eax + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 72baff: movsx eax, byte ptr [eax + 0x5c]
        R.push((R.eax >>> 0)); // 72bb03: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72bb04: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72bb09: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72bb0c: test eax, eax
        if (!R.zf) { pc = 35; continue; } // 72bb0e: jne 0x72bb69
        pc = 30; continue;
      case 30: // 72bb10
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 72bb10: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (((R.m.u8(((R.ecx + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 72bb16: movsx edx, byte ptr [ecx + 0x57]
        R.push((R.edx >>> 0)); // 72bb1a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72bb1b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72bb20: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 72bb23: cmp eax, 5
        if (R.cLE) { pc = 35; continue; } // 72bb26: jle 0x72bb69
        pc = 31; continue;
      case 31: // 72bb28
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 72bb28: mov eax, dword ptr [esi + 0x57]
        R.ecx = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 72bb2b: mov ecx, dword ptr [edi + 0x57]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 72bb2e: cmp eax, ecx
        if (!R.zf) { pc = 35; continue; } // 72bb30: jne 0x72bb69
        pc = 32; continue;
      case 32: // 72bb32
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 72bb32: movsx ecx, word ptr [edi + 0x80]
        R.edx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 72bb39: movsx edx, word ptr [esi + 0x80]
        R.ecx = (R.add((R.ecx >>> 0), 0x2ee, 32)) | 0; // 72bb40: add ecx, 0x2ee
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 72bb46: cmp ecx, edx
        if (!R.cL) { pc = 35; continue; } // 72bb48: jge 0x72bb69
        pc = 33; continue;
      default: return pc;
    }
  }
}
function f_72b940_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 33: // 72bb4a
        R.push(0x3); // 72bb4a: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72bb4c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72bb51: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72bb54: test eax, eax
        if (R.zf) { pc = 35; continue; } // 72bb56: je 0x72bb69
        pc = 34; continue;
      case 34: // 72bb58
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 72bb58: mov eax, dword ptr [esi + 0xcf]
        R.edi = (R.pop()) | 0; // 72bb5e: pop edi
        R.esi = (R.pop()) | 0; // 72bb5f: pop esi
        R.ebx = (R.pop()) | 0; // 72bb60: pop ebx
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 72bb61: mov eax, dword ptr [eax]
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 72bb63: add esp, 0x50
        R.rv = R.ret(1); return -1; // 72bb66: ret 4
      case 35: // 72bb69
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72bb69: xor bl, bl
        pc = 36; continue;
      case 36: // 72bb6b
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 72bb6b: mov ecx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 72bb71: mov eax, dword ptr [0xae235c]
        R.edx = (((R.ecx + R.ecx) | 0)) | 0; // 72bb76: lea edx, [ecx + ecx]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 72bb79: sub eax, edx
        R.push((R.eax >>> 0)); // 72bb7b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72bb7c: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 72bb81: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 72bb87: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 72bb8a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 72bb8d: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 72bb8f: add edx, eax
        R.esi = (((R.edx + R.ecx * 4) | 0)) | 0; // 72bb91: lea esi, [edx + ecx*4]
        R.push((R.esi >>> 0)); // 72bb94: push esi
        R.push((R.edi >>> 0)); // 72bb95: push edi
        R.call(0x4b02e0, { n: 3, thisEcx: false, calleeClean: false }); // 72bb96: call 0x4b02e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 72bb9b: add esp, 0xc
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 72bb9e: test al, al
        if (R.zf) { pc = 40; continue; } // 72bba0: je 0x72bbd5
        pc = 37; continue;
      case 37: // 72bba2
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 72bba2: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72bba8: test eax, eax
        if (R.zf) { pc = 40; continue; } // 72bbaa: je 0x72bbd5
        pc = 38; continue;
      case 38: // 72bbac
        R.eax = (((R.m.u8(((R.eax + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 72bbac: movsx eax, byte ptr [eax + 0x5c]
        R.push((R.eax >>> 0)); // 72bbb0: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72bbb1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72bbb6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72bbb9: test eax, eax
        if (!R.zf) { pc = 40; continue; } // 72bbbb: jne 0x72bbd5
        pc = 39; continue;
      case 39: // 72bbbd
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 72bbbd: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (((R.m.u8(((R.ecx + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 72bbc3: movsx edx, byte ptr [ecx + 0x57]
        R.push((R.edx >>> 0)); // 72bbc7: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72bbc8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72bbcd: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 72bbd0: cmp eax, 5
        if (!R.cLE) { pc = 34; continue; } // 72bbd3: jg 0x72bb58
        pc = 40; continue;
      default: return pc;
    }
  }
}
function f_72b940_5(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 40: // 72bbd5
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72bbd5: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 72bbd7: cmp bl, 0x32
        if (R.cL) { pc = 36; continue; } // 72bbda: jl 0x72bb6b
        pc = 41; continue;
      case 41: // 72bbdc
        R.edi = (R.pop()) | 0; // 72bbdc: pop edi
        R.esi = (R.pop()) | 0; // 72bbdd: pop esi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 72bbde: or eax, 0xffffffff
        R.ebx = (R.pop()) | 0; // 72bbe1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 72bbe2: add esp, 0x50
        R.rv = R.ret(1); return -1; // 72bbe5: ret 4
      default: return pc;
    }
  }
}
export function f_72b940(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 42) throw new Error(`f_72b940: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_72b940_0(R, pc); break;
      case 1: np = f_72b940_1(R, pc); break;
      case 2: np = f_72b940_2(R, pc); break;
      case 3: np = f_72b940_3(R, pc); break;
      case 4: np = f_72b940_4(R, pc); break;
      case 5: np = f_72b940_5(R, pc); break;
      default: throw new Error(`f_72b940: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_72b940: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_72b940.shared = true;
