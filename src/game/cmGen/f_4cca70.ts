// 0x4cca70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t, 68d1f0=1tc, 7a81a0=3tc, 8c5430=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cca70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cca70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cca70:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 4cca70: mov eax, dword ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 4cca74: push ebx
        R.push((R.ebp >>> 0)); // 4cca75: push ebp
        R.push((R.esi >>> 0)); // 4cca76: push esi
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cca77: mov ebx, dword ptr [eax]
        R.push((R.edi >>> 0)); // 4cca79: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 4cca7a: mov edi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4cca7c: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.edi + 0x34) | 0) >>> 0)) | 0; // 4cca80: mov eax, dword ptr [edi + 0x34]
        R.ebp = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4cca83: mov ebp, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cca85: test eax, eax
        if (R.zf) { pc = 0x4ccb1d; continue; } // 4cca87: je 0x4ccb1d
        pc = 0x4cca8d; continue;
      case 0x4cca8d:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 4cca8d: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 4cca90: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.edi + 0x34) | 0) >>> 0)) | 0; // 4cca93: mov ecx, dword ptr [edi + 0x34]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4cca96: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 4cca9b: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cca9d: test esi, esi
        if (R.zf) { pc = 0x4ccb1d; continue; } // 4cca9f: je 0x4ccb1d
        pc = 0x4ccaa1; continue;
      case 0x4ccaa1:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), (R.ebp >>> 0), 32); // 4ccaa1: cmp dword ptr [esi], ebp
        if (!R.zf) { pc = 0x4ccaaa; continue; } // 4ccaa3: jne 0x4ccaaa
        pc = 0x4ccaa5; continue;
      case 0x4ccaa5:
        R.sub(R.m.u32(((R.esi + 0x4) | 0) >>> 0), (R.ebx >>> 0), 32); // 4ccaa5: cmp dword ptr [esi + 4], ebx
        if (R.zf) { pc = 0x4ccabf; continue; } // 4ccaa8: je 0x4ccabf
        pc = 0x4ccaaa; continue;
      case 0x4ccaaa:
        R.ecx = (R.m.u32(((R.edi + 0x34) | 0) >>> 0)) | 0; // 4ccaaa: mov ecx, dword ptr [edi + 0x34]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4ccaad: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 4ccab2: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4ccab4: test esi, esi
        if (!R.zf) { pc = 0x4ccaa1; continue; } // 4ccab6: jne 0x4ccaa1
        pc = 0x4ccab8; continue;
      case 0x4ccab8:
        R.edi = (R.pop()) | 0; // 4ccab8: pop edi
        R.esi = (R.pop()) | 0; // 4ccab9: pop esi
        R.ebp = (R.pop()) | 0; // 4ccaba: pop ebp
        R.ebx = (R.pop()) | 0; // 4ccabb: pop ebx
        return R.ret(2); // 4ccabc: ret 8
      case 0x4ccabf:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4ccabf: test esi, esi
        if (R.zf) { pc = 0x4ccb1d; continue; } // 4ccac1: je 0x4ccb1d
        pc = 0x4ccac3; continue;
      case 0x4ccac3:
        R.eax = (R.m.u32(((R.esi + 0x63) | 0) >>> 0)) | 0; // 4ccac3: mov eax, dword ptr [esi + 0x63]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4ccac6: cmp eax, -1
        if (R.zf) { pc = 0x4ccadf; continue; } // 4ccac9: je 0x4ccadf
        pc = 0x4ccacb; continue;
      case 0x4ccacb:
        R.ecx = (R.m.u32(((R.esi + 0x6b) | 0) >>> 0)) | 0; // 4ccacb: mov ecx, dword ptr [esi + 0x6b]
        R.edx = (R.m.u32(((R.esi + 0x67) | 0) >>> 0)) | 0; // 4ccace: mov edx, dword ptr [esi + 0x67]
        R.push((R.ecx >>> 0)); // 4ccad1: push ecx
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4ccad2: mov ecx, dword ptr [0xb7434c]
        R.push((R.edx >>> 0)); // 4ccad8: push edx
        R.push((R.eax >>> 0)); // 4ccad9: push eax
        R.call(0x7a81a0, { n: 3, thisEcx: true, calleeClean: true }); // 4ccada: call 0x7a81a0
        pc = 0x4ccadf; continue;
      case 0x4ccadf:
        R.sub(R.m.u8(((R.esi + 0x50) | 0) >>> 0), 0x2, 8); // 4ccadf: cmp byte ptr [esi + 0x50], 2
        if (!R.zf) { pc = 0x4ccaf5; continue; } // 4ccae3: jne 0x4ccaf5
        pc = 0x4ccae5; continue;
      case 0x4ccae5:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4ccae5: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4ccae9: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 4ccaef: push eax
        R.call(0x8c5430, { n: 1, thisEcx: true, calleeClean: true }); // 4ccaf0: call 0x8c5430
        pc = 0x4ccaf5; continue;
      case 0x4ccaf5:
        R.ecx = (R.m.u32(((R.edi + 0x34) | 0) >>> 0)) | 0; // 4ccaf5: mov ecx, dword ptr [edi + 0x34]
        R.push((R.esi >>> 0)); // 4ccaf8: push esi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 4ccaf9: call 0x68d1f0
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4ccafe: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4ccb02: mov eax, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4ccb04: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4ccb07: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ccb0a: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4ccb0c: mov eax, dword ptr [0xae2d0c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ccb11: mov cl, byte ptr [edx + eax + 8]
        R.eax = (((R.edx + R.eax + 0x8) | 0)) | 0; // 4ccb15: lea eax, [edx + eax + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 4ccb19: dec cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ccb1b: mov byte ptr [eax], cl
        pc = 0x4ccb1d; continue;
      case 0x4ccb1d:
        R.edi = (R.pop()) | 0; // 4ccb1d: pop edi
        R.esi = (R.pop()) | 0; // 4ccb1e: pop esi
        R.ebp = (R.pop()) | 0; // 4ccb1f: pop ebp
        R.ebx = (R.pop()) | 0; // 4ccb20: pop ebx
        return R.ret(2); // 4ccb21: ret 8
      default: throw new Error(`f_4cca70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
