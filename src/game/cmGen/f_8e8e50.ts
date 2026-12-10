// 0x8e8e50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8e8c40=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e8e50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e8e50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e8e50:
        R.push((R.ebx >>> 0)); // 8e8e50: push ebx
        R.push((R.esi >>> 0)); // 8e8e51: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8e8e52: mov esi, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8e8e54: xor bl, bl
        R.push((R.edi >>> 0)); // 8e8e56: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e8e57: mov al, byte ptr [esi + 8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8e8e5a: test al, al
        if (R.cLE) { pc = 0x8e8e86; continue; } // 8e8e5c: jle 0x8e8e86
        pc = 0x8e8e5e; continue;
      case 0x8e8e5e:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8e8e5e: mov edi, dword ptr [esp + 0x10]
        pc = 0x8e8e62; continue;
      case 0x8e8e62:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e8e62: mov ecx, dword ptr [esi + 4]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e8e65: movsx eax, bl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8e8e68: lea eax, [eax + eax*2]
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 8e8e6b: lea edx, [ecx + eax*4]
        R.ecx = ((R.esi >>> 0)) | 0; // 8e8e6e: mov ecx, esi
        R.push((R.edx >>> 0)); // 8e8e70: push edx
        R.push((R.edi >>> 0)); // 8e8e71: push edi
        R.call(0x8e8c40, { n: 2, thisEcx: false, calleeClean: true }); // 8e8e72: call 0x8e8c40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8e77: test eax, eax
        if (!R.zf) { pc = 0x8e8ea1; continue; } // 8e8e79: jne 0x8e8ea1
        pc = 0x8e8e7b; continue;
      case 0x8e8e7b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e8e7b: mov al, byte ptr [esi + 8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8e8e7e: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 8e8e80: cmp bl, al
        if (R.cL) { pc = 0x8e8e62; continue; } // 8e8e82: jl 0x8e8e62
        pc = 0x8e8e84; continue;
      case 0x8e8e84:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8e8e84: test al, al
        pc = 0x8e8e86; continue;
      case 0x8e8e86:
        if (!R.zf) { pc = 0x8e8ec2; continue; } // 8e8e86: jne 0x8e8ec2
        pc = 0x8e8e88; continue;
      case 0x8e8e88:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8e8e88: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8e8c: test eax, eax
        if (R.zf) { pc = 0x8e8e96; continue; } // 8e8e8e: je 0x8e8e96
        pc = 0x8e8e90; continue;
      case 0x8e8e90:
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 8e8e90: mov dword ptr [eax], 0
        pc = 0x8e8e96; continue;
      case 0x8e8e96:
        R.edi = (R.pop()) | 0; // 8e8e96: pop edi
        R.esi = (R.pop()) | 0; // 8e8e97: pop esi
        R.eax = (0x1) | 0; // 8e8e98: mov eax, 1
        R.ebx = (R.pop()) | 0; // 8e8e9d: pop ebx
        return R.ret(2); // 8e8e9e: ret 8
      case 0x8e8ea1:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8e8ea1: mov ecx, dword ptr [esp + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8e8ea5: test ecx, ecx
        if (R.zf) { pc = 0x8e8eb7; continue; } // 8e8ea7: je 0x8e8eb7
        pc = 0x8e8ea9; continue;
      case 0x8e8ea9:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e8ea9: mov edx, dword ptr [esi + 4]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e8eac: movsx eax, bl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8e8eaf: lea eax, [eax + eax*2]
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 8e8eb2: lea eax, [edx + eax*4]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 8e8eb5: mov dword ptr [ecx], eax
        pc = 0x8e8eb7; continue;
      case 0x8e8eb7:
        R.edi = (R.pop()) | 0; // 8e8eb7: pop edi
        R.esi = (R.pop()) | 0; // 8e8eb8: pop esi
        R.eax = (0x1) | 0; // 8e8eb9: mov eax, 1
        R.ebx = (R.pop()) | 0; // 8e8ebe: pop ebx
        return R.ret(2); // 8e8ebf: ret 8
      case 0x8e8ec2:
        R.edi = (R.pop()) | 0; // 8e8ec2: pop edi
        R.esi = (R.pop()) | 0; // 8e8ec3: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e8ec4: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8e8ec6: pop ebx
        return R.ret(2); // 8e8ec7: ret 8
      default: throw new Error(`f_8e8e50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
