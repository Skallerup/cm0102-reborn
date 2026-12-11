// 0x905ce0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_905ce0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x905ce0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x905ce0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 905ce0: mov ecx, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 905ce4: mov edx, dword ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 905ce8: push ebx
        R.push((R.esi >>> 0)); // 905ce9: push esi
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 905cea: mov eax, dword ptr [ecx + 4]
        R.esi = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 905ced: mov esi, dword ptr [edx + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 905cf0: sub eax, esi
        if (!R.zf) { pc = 0x905d2e; continue; } // 905cf2: jne 0x905d2e
        pc = 0x905cf4; continue;
      case 0x905cf4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 905cf4: mov al, byte ptr [ecx + 8]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 905cf7: cmp al, 0xff
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 905cf9: mov byte ptr [esp + 0xc], al
        if (R.zf) { pc = 0x905d2c; continue; } // 905cfd: je 0x905d2c
        pc = 0x905cff; continue;
      case 0x905cff:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 905cff: mov bl, byte ptr [edx + 8]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 905d02: cmp bl, 0xff
        if (R.zf) { pc = 0x905d2c; continue; } // 905d05: je 0x905d2c
        pc = 0x905d07; continue;
      case 0x905d07:
        R.esi = (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 905d07: movsx esi, word ptr [ecx + 9]
        R.eax = (((R.m.u16(((R.edx + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 905d0b: movsx eax, word ptr [edx + 9]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 905d0f: sub eax, esi
        if (!R.zf) { pc = 0x905d2e; continue; } // 905d11: jne 0x905d2e
        pc = 0x905d13; continue;
      case 0x905d13:
        R.eax = (((R.m.u8(((R.ecx + 0xb) | 0) >>> 0)) << 24 >> 24)) | 0; // 905d13: movsx eax, byte ptr [ecx + 0xb]
        R.ecx = (((R.m.u8(((R.edx + 0xb) | 0) >>> 0)) << 24 >> 24)) | 0; // 905d17: movsx ecx, byte ptr [edx + 0xb]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 905d1b: sub eax, ecx
        if (!R.zf) { pc = 0x905d2e; continue; } // 905d1d: jne 0x905d2e
        pc = 0x905d1f; continue;
      case 0x905d1f:
        R.edx = (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) << 24 >> 24)) | 0; // 905d1f: movsx edx, byte ptr [esp + 0xc]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 905d24: movsx eax, bl
        R.esi = (R.pop()) | 0; // 905d27: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 905d28: sub eax, edx
        R.ebx = (R.pop()) | 0; // 905d2a: pop ebx
        return R.ret(0); // 905d2b: ret 
      case 0x905d2c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 905d2c: xor eax, eax
        pc = 0x905d2e; continue;
      case 0x905d2e:
        R.esi = (R.pop()) | 0; // 905d2e: pop esi
        R.ebx = (R.pop()) | 0; // 905d2f: pop ebx
        return R.ret(0); // 905d30: ret 
      default: throw new Error(`f_905ce0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
