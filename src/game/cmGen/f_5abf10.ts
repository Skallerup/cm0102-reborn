// 0x5abf10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a9cf0=3tc, 5aa2d0=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5abf10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5abf10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5abf10:
        R.eax = (0) | 0; // 5abf10: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5abf16: push -1
        R.push(0x95977e); // 5abf18: push 0x95977e
        R.push((R.eax >>> 0)); // 5abf1d: push eax
        /* fs */ // 5abf1e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 5abf25: sub esp, 0x204
        R.push((R.esi >>> 0)); // 5abf2b: push esi
        R.push((R.edi >>> 0)); // 5abf2c: push edi
        R.edi = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 5abf2d: mov edi, dword ptr [esp + 0x21c]
        R.esi = ((R.ecx >>> 0)) | 0; // 5abf34: mov esi, ecx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + 0x1130) | 0) >>> 0), 16); // 5abf36: cmp di, word ptr [esi + 0x1130]
        if (R.zf) { pc = 0x5abfb1; continue; } // 5abf3d: je 0x5abfb1
        pc = 0x5abf3f; continue;
      case 0x5abf3f:
        R.ecx = (R.m.u32(((R.esi + 0x112c) | 0) >>> 0)) | 0; // 5abf3f: mov ecx, dword ptr [esi + 0x112c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5abf45: test ecx, ecx
        if (R.zf) { pc = 0x5abf5e; continue; } // 5abf47: je 0x5abf5e
        pc = 0x5abf49; continue;
      case 0x5abf49:
        R.sub(R.m.u16(((R.ecx + 0x1130) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 5abf49: cmp word ptr [ecx + 0x1130], di
        if (R.zf) { pc = 0x5abfa2; continue; } // 5abf50: je 0x5abfa2
        pc = 0x5abf52; continue;
      case 0x5abf52:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5abf52: test ecx, ecx
        if (R.zf) { pc = 0x5abf5e; continue; } // 5abf54: je 0x5abf5e
        pc = 0x5abf56; continue;
      case 0x5abf56:
        R.push((R.edi >>> 0)); // 5abf56: push edi
        R.call(0x5aa2d0, { n: 1, thisEcx: true, calleeClean: true }); // 5abf57: call 0x5aa2d0
        pc = 0x5abfa2; continue; // 5abf5c: jmp 0x5abfa2
      case 0x5abf5e:
        R.push(0x1184); // 5abf5e: push 0x1184
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5abf63: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5abf68: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5abf6b: mov dword ptr [esp + 8], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5abf6f: test eax, eax
        R.m.w32(((R.esp + 0x214) | 0) >>> 0, 0x0); // 5abf71: mov dword ptr [esp + 0x214], 0
        if (R.zf) { pc = 0x5abf8b; continue; } // 5abf7c: je 0x5abf8b
        pc = 0x5abf7e; continue;
      case 0x5abf7e:
        R.push(0x0); // 5abf7e: push 0
        R.push((R.esi >>> 0)); // 5abf80: push esi
        R.push((R.edi >>> 0)); // 5abf81: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 5abf82: mov ecx, eax
        R.call(0x5a9cf0, { n: 3, thisEcx: true, calleeClean: true }); // 5abf84: call 0x5a9cf0
        pc = 0x5abf8d; continue; // 5abf89: jmp 0x5abf8d
      case 0x5abf8b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5abf8b: xor eax, eax
        pc = 0x5abf8d; continue;
      case 0x5abf8d:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5abf8d: test eax, eax
        R.m.w32(((R.esp + 0x214) | 0) >>> 0, 0xffffffff); // 5abf8f: mov dword ptr [esp + 0x214], 0xffffffff
        R.m.w32(((R.esi + 0x112c) | 0) >>> 0, (R.eax >>> 0)); // 5abf9a: mov dword ptr [esi + 0x112c], eax
        if (R.zf) { pc = 0x5abfdf; continue; } // 5abfa0: je 0x5abfdf
        pc = 0x5abfa2; continue;
      case 0x5abfa2:
        R.esi = (R.m.u32(((R.esi + 0x112c) | 0) >>> 0)) | 0; // 5abfa2: mov esi, dword ptr [esi + 0x112c]
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + 0x1130) | 0) >>> 0), 16); // 5abfa8: cmp di, word ptr [esi + 0x1130]
        if (!R.zf) { pc = 0x5abf3f; continue; } // 5abfaf: jne 0x5abf3f
        pc = 0x5abfb1; continue;
      case 0x5abfb1:
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 5abfb1: mov eax, dword ptr [esp + 0x220]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5abfb8: mov ecx, dword ptr [esp + 0x224]
        R.edx = (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) << 24 >> 24)) | 0; // 5abfbf: movsx edx, byte ptr [esp + 0x228]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5abfc7: and eax, 0xffff
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5abfcc: and ecx, 0xff
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5abfd2: lea eax, [eax + eax*2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5abfd5: add eax, ecx
        R.eax = (R.m.u32(((R.esi + R.eax * 4) | 0) >>> 0)) | 0; // 5abfd7: mov eax, dword ptr [esi + eax*4]
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 5abfda: mov eax, dword ptr [eax + edx*4]
        pc = 0x5ac044; continue; // 5abfdd: jmp 0x5ac044
      case 0x5abfdf:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5abfdf: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 5abfe3: lea edx, [esp + 0x10c]
        R.push((R.ecx >>> 0)); // 5abfea: push ecx
        R.push((R.edx >>> 0)); // 5abfeb: push edx
        R.push(0x0); // 5abfec: push 0
        R.push(0x0); // 5abfee: push 0
        R.push(0x9cc208); // 5abff0: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5abff5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5abffa: add esp, 0x14
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5abffd: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 5ac001: lea ecx, [esp + 0x10c]
        R.push(0x681); // 5ac008: push 0x681
        R.push((R.eax >>> 0)); // 5ac00d: push eax
        R.push((R.ecx >>> 0)); // 5ac00e: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ac00f: call 0x90d130
        R.push((R.eax >>> 0)); // 5ac014: push eax
        R.push(0x9870e8); // 5ac015: push 0x9870e8
        R.push(0xae24d0); // 5ac01a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ac01f: call 0x944c9f
        R.push(0x0); // 5ac024: push 0
        R.push(0xae24d0); // 5ac026: push 0xae24d0
        R.push(0x9870e0); // 5ac02b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ac030: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ac035: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5ac038: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ac042: xor eax, eax
        pc = 0x5ac044; continue;
      case 0x5ac044:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 5ac044: mov ecx, dword ptr [esp + 0x20c]
        R.edi = (R.pop()) | 0; // 5ac04b: pop edi
        R.esi = (R.pop()) | 0; // 5ac04c: pop esi
        /* fs */ // 5ac04d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5ac054: add esp, 0x210
        return R.ret(4); // 5ac05a: ret 0x10
      default: throw new Error(`f_5abf10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
