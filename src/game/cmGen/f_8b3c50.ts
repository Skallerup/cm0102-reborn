// 0x8b3c50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b3c50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b3c50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8b3c50:
        R.eax = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 8b3c50: mov eax, dword ptr [0xae236c]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8b3c55: sub esp, 0x200
        R.push((R.esi >>> 0)); // 8b3c5b: push esi
        R.push(0x6); // 8b3c5c: push 6
        R.esi = ((R.ecx >>> 0)) | 0; // 8b3c5e: mov esi, ecx
        R.push((R.eax >>> 0)); // 8b3c60: push eax
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 8b3c61: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8b3c66: add esp, 8
        R.m.w32(((R.esi + 0x651d) | 0) >>> 0, (R.eax >>> 0)); // 8b3c69: mov dword ptr [esi + 0x651d], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b3c6f: test eax, eax
        if (!R.zf) { pc = 0x8b3cdc; continue; } // 8b3c71: jne 0x8b3cdc
        pc = 0x8b3c73; continue;
      case 0x8b3c73:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 8b3c73: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 8b3c77: lea edx, [esp + 0x104]
        R.push((R.ecx >>> 0)); // 8b3c7e: push ecx
        R.push((R.edx >>> 0)); // 8b3c7f: push edx
        R.push((R.eax >>> 0)); // 8b3c80: push eax
        R.push((R.eax >>> 0)); // 8b3c81: push eax
        R.push(0xa8ccd0); // 8b3c82: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b3c87: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b3c8c: add esp, 0x14
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 8b3c8f: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 8b3c93: lea ecx, [esp + 0x104]
        R.push(0x6e3); // 8b3c9a: push 0x6e3
        R.push((R.eax >>> 0)); // 8b3c9f: push eax
        R.push((R.ecx >>> 0)); // 8b3ca0: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b3ca1: call 0x90d130
        R.push((R.eax >>> 0)); // 8b3ca6: push eax
        R.push(0x9870e8); // 8b3ca7: push 0x9870e8
        R.push(0xae24d0); // 8b3cac: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b3cb1: call 0x944c9f
        R.push(0x0); // 8b3cb6: push 0
        R.push(0xae24d0); // 8b3cb8: push 0xae24d0
        R.push(0x9870e0); // 8b3cbd: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b3cc2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b3cc7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8b3cca: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 8b3cd4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b3cd5: add esp, 0x200
        return R.ret(0); // 8b3cdb: ret 
      case 0x8b3cdc:
        R.ecx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 8b3cdc: mov ecx, dword ptr [0xae236c]
        R.eax = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 8b3ce2: mov eax, dword ptr [0xae23c4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8b3ce7: xor edx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8b3ce9: test ecx, ecx
        if (R.cLE) { pc = 0x8b3d2e; continue; } // 8b3ceb: jle 0x8b3d2e
        pc = 0x8b3ced; continue;
      case 0x8b3ced:
        R.push((R.edi >>> 0)); // 8b3ced: push edi
        pc = 0x8b3cee; continue;
      case 0x8b3cee:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8b3cee: mov ecx, dword ptr [eax]
        R.edi = (R.m.u32(((R.esi + 0x651d) | 0) >>> 0)) | 0; // 8b3cf0: mov edi, dword ptr [esi + 0x651d]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 8b3cf6: lea ecx, [ecx + ecx*2]
        R.m.w8(((R.edi + R.ecx * 2 + 0x5) | 0) >>> 0, R.logic(R.m.u8(((R.edi + R.ecx * 2 + 0x5) | 0) >>> 0) & 0xdf, 8)); // 8b3cf9: and byte ptr [edi + ecx*2 + 5], 0xdf
        R.ecx = (((R.edi + R.ecx * 2 + 0x5) | 0)) | 0; // 8b3cfe: lea ecx, [edi + ecx*2 + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b3d02: mov cl, byte ptr [eax + 0xf]
        R.edi = (R.m.u32(((R.esi + 0x651d) | 0) >>> 0)) | 0; // 8b3d05: mov edi, dword ptr [esi + 0x651d]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 8b3d0b: cmp cl, 0xf
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8b3d0e: mov ecx, dword ptr [eax]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 8b3d10: lea ecx, [ecx + ecx*2]
        if (R.cL) { pc = 0x8b3d1b; continue; } // 8b3d13: jl 0x8b3d1b
        pc = 0x8b3d15; continue;
      case 0x8b3d15:
        R.m.w8(((R.edi + R.ecx * 2) | 0) >>> 0, 0x6); // 8b3d15: mov byte ptr [edi + ecx*2], 6
        pc = 0x8b3d1f; continue; // 8b3d19: jmp 0x8b3d1f
      case 0x8b3d1b:
        R.m.w8(((R.edi + R.ecx * 2) | 0) >>> 0, 0x1); // 8b3d1b: mov byte ptr [edi + ecx*2], 1
        pc = 0x8b3d1f; continue;
      case 0x8b3d1f:
        R.ecx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 8b3d1f: mov ecx, dword ptr [0xae236c]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 8b3d25: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x46, 32)) | 0; // 8b3d26: add eax, 0x46
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8b3d29: cmp edx, ecx
        if (R.cL) { pc = 0x8b3cee; continue; } // 8b3d2b: jl 0x8b3cee
        pc = 0x8b3d2d; continue;
      case 0x8b3d2d:
        R.edi = (R.pop()) | 0; // 8b3d2d: pop edi
        pc = 0x8b3d2e; continue;
      case 0x8b3d2e:
        R.esi = (R.pop()) | 0; // 8b3d2e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b3d2f: add esp, 0x200
        return R.ret(0); // 8b3d35: ret 
      default: throw new Error(`f_8b3c50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
