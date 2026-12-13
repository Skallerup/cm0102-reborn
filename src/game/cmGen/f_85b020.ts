// 0x85b020 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 541f90=3, 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85b020(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85b020;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x85b020:
        R.push(0xffffffff); // 85b020: push -1
        R.push(0x96299b); // 85b022: push 0x96299b
        R.eax = (0) | 0; // 85b027: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 85b02d: push eax
        /* fs */ // 85b02e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x1ac, 32)) | 0; // 85b035: sub esp, 0x1ac
        R.push((R.ebx >>> 0)); // 85b03b: push ebx
        R.push((R.esi >>> 0)); // 85b03c: push esi
        R.push((R.edi >>> 0)); // 85b03d: push edi
        R.edi = (R.m.u32(((R.esp + 0x1c8) | 0) >>> 0)) | 0; // 85b03e: mov edi, dword ptr [esp + 0x1c8]
        R.eax = (((R.esp + 0xf0) | 0)) | 0; // 85b045: lea eax, [esp + 0xf0]
        R.push(0x0); // 85b04c: push 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85b04e: xor bl, bl
        R.push((R.eax >>> 0)); // 85b050: push eax
        R.push((R.edi >>> 0)); // 85b051: push edi
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85b052: mov byte ptr [esp + 0x1a], bl
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x19); // 85b056: mov byte ptr [esp + 0x1b], 0x19
        R.call(0x541f90, { n: 3, thisEcx: false, calleeClean: false }); // 85b05b: call 0x541f90
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 85b060: mov esi, dword ptr [0xae2364]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 85b066: add esp, 0xc
        R.ecx = (((R.esp + 0xf0) | 0)) | 0; // 85b069: lea ecx, [esp + 0xf0]
        R.edx = (0x32) | 0; // 85b070: mov edx, 0x32
        pc = 0x85b075; continue;
      case 0x85b075:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 85b075: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85b077: test eax, eax
        if (R.zf) { pc = 0x85b08c; continue; } // 85b079: je 0x85b08c
        pc = 0x85b07b; continue;
      case 0x85b07b:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 85b07b: cmp dword ptr [eax], esi
        if (!R.cL) { pc = 0x85b08c; continue; } // 85b07d: jge 0x85b08c
        pc = 0x85b07f; continue;
      case 0x85b07f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85b07f: mov al, byte ptr [eax + 0x6d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85b082: test al, al
        if (R.zf) { pc = 0x85b08c; continue; } // 85b084: je 0x85b08c
        pc = 0x85b086; continue;
      case 0x85b086:
        R.logic(((R.eax >>> 0) & 0xff) & 0x18, 8); // 85b086: test al, 0x18
        if (!R.zf) { pc = 0x85b08c; continue; } // 85b088: jne 0x85b08c
        pc = 0x85b08a; continue;
      case 0x85b08a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85b08a: inc bl
        pc = 0x85b08c; continue;
      case 0x85b08c:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 85b08c: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 85b08f: dec edx
        if (!R.zf) { pc = 0x85b075; continue; } // 85b090: jne 0x85b075
        pc = 0x85b092; continue;
      case 0x85b092:
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85b092: mov byte ptr [esp + 0xe], bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x19, 8); // 85b096: cmp bl, 0x19
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1d0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85b099: mov bl, byte ptr [esp + 0x1d0]
        if (!R.zf) { pc = 0x85b0ad; continue; } // 85b0a0: jne 0x85b0ad
        pc = 0x85b0a2; continue;
      case 0x85b0a2:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 85b0a2: cmp bl, 3
        if (!R.zf) { pc = 0x85b16c; continue; } // 85b0a5: jne 0x85b16c
        pc = 0x85b0ab; continue;
      case 0x85b0ab:
        pc = 0x85b0b2; continue; // 85b0ab: jmp 0x85b0b2
      case 0x85b0ad:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 85b0ad: cmp bl, 3
        if (!R.zf) { pc = 0x85b0c8; continue; } // 85b0b0: jne 0x85b0c8
        pc = 0x85b0b2; continue;
      case 0x85b0b2:
        R.eax = (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 85b0b2: movsx eax, byte ptr [esp + 0xe]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 85b0b7: add eax, 2
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x19); // 85b0ba: mov byte ptr [esp + 0xf], 0x19
        R.sub((R.eax >>> 0), 0x19, 32); // 85b0bf: cmp eax, 0x19
        if (!R.cLE) { pc = 0x85b0c8; continue; } // 85b0c2: jg 0x85b0c8
        pc = 0x85b0c4; continue;
      case 0x85b0c4:
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85b0c4: mov byte ptr [esp + 0xf], al
        pc = 0x85b0c8; continue;
      case 0x85b0c8:
        R.esi = (R.m.u32(((R.esp + 0x1cc) | 0) >>> 0)) | 0; // 85b0c8: mov esi, dword ptr [esp + 0x1cc]
        R.eax = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 85b0cf: mov eax, dword ptr [0x9cf6f8]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 85b0d4: cmp esi, eax
        if (!R.zf) { pc = 0x85b0de; continue; } // 85b0d6: jne 0x85b0de
        pc = 0x85b0d8; continue;
      case 0x85b0d8:
        R.esi = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 85b0d8: mov esi, dword ptr [0x9cf6f0]
        pc = 0x85b0de; continue;
      case 0x85b0de:
        R.push(0x0); // 85b0de: push 0
        R.push(0x19); // 85b0e0: push 0x19
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 85b0e2: lea ecx, [esp + 0x18]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 85b0e6: call 0x77bbe0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 85b0eb: mov ecx, dword ptr [edi]
        R.m.w32(((R.esp + 0x1c0) | 0) >>> 0, 0x0); // 85b0ed: mov dword ptr [esp + 0x1c0], 0
        R.push((R.ecx >>> 0)); // 85b0f8: push ecx
        R.push(0x0); // 85b0f9: push 0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 85b0fb: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 85b0ff: call 0x785790
        R.push((R.esi >>> 0)); // 85b104: push esi
        R.push(0x1); // 85b105: push 1
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 85b107: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 85b10b: call 0x785790
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85b110: movsx edx, bl
        R.push((R.edx >>> 0)); // 85b113: push edx
        R.push(0x2); // 85b114: push 2
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 85b116: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 85b11a: call 0x785790
        R.push(0x0); // 85b11f: push 0
        R.push(0x3); // 85b121: push 3
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 85b123: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 85b127: call 0x785790
        R.eax = (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) << 24 >> 24)) | 0; // 85b12c: movsx eax, byte ptr [esp + 0xf]
        R.push((R.eax >>> 0)); // 85b131: push eax
        R.push(0x4); // 85b132: push 4
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 85b134: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 85b138: call 0x785790
        R.ecx = (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 85b13d: movsx ecx, byte ptr [esp + 0xe]
        R.push((R.ecx >>> 0)); // 85b142: push ecx
        R.push(0x5); // 85b143: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 85b145: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 85b149: call 0x785790
        R.push(0x0); // 85b14e: push 0
        R.push(0x6); // 85b150: push 6
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 85b152: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 85b156: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 85b15b: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 85b161: lea edx, [esp + 0x10]
        R.push((R.edi >>> 0)); // 85b165: push edi
        R.push((R.edx >>> 0)); // 85b166: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 85b167: call 0x7861e0
        pc = 0x85b16c; continue;
      case 0x85b16c:
        R.ecx = (R.m.u32(((R.esp + 0x1b8) | 0) >>> 0)) | 0; // 85b16c: mov ecx, dword ptr [esp + 0x1b8]
        R.edi = (R.pop()) | 0; // 85b173: pop edi
        R.esi = (R.pop()) | 0; // 85b174: pop esi
        R.ebx = (R.pop()) | 0; // 85b175: pop ebx
        /* fs */ // 85b176: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1b8, 32)) | 0; // 85b17d: add esp, 0x1b8
        return R.ret(3); // 85b183: ret 0xc
      default: throw new Error(`f_85b020: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
