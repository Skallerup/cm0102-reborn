// 0x62ece0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62ece0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62ece0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x62ece0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 62ece0: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 62ece4: push esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 62ece5: test edx, edx
        if (R.zf) { pc = 0x62ed20; continue; } // 62ece7: je 0x62ed20
        pc = 0x62ece9; continue;
      case 0x62ece9:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 62ece9: mov eax, dword ptr [edx]
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62eceb: mov esi, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 62ecf1: cmp eax, esi
        if (!R.cL) { pc = 0x62ed20; continue; } // 62ecf3: jge 0x62ed20
        pc = 0x62ecf5; continue;
      case 0x62ecf5:
        R.esi = (R.m.u32(((R.edx + 0x61) | 0) >>> 0)) | 0; // 62ecf5: mov esi, dword ptr [edx + 0x61]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 62ecf8: test esi, esi
        if (R.zf) { pc = 0x62ed20; continue; } // 62ecfa: je 0x62ed20
        pc = 0x62ecfc; continue;
      case 0x62ecfc:
        R.edx = ((R.eax >>> 0)) | 0; // 62ecfc: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 62ecfe: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62ed01: sub edx, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 62ed03: mov eax, dword ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62ed05: add eax, edx
        R.sub(R.m.u8(((R.eax + 0x12) | 0) >>> 0), 0xff, 8); // 62ed07: cmp byte ptr [eax + 0x12], 0xff
        if (R.cLE) { pc = 0x62ed20; continue; } // 62ed0b: jle 0x62ed20
        pc = 0x62ed0d; continue;
      case 0x62ed0d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62ed0d: mov al, byte ptr [eax + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 62ed10: cmp al, 1
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62ed12: movsx eax, al
        if (!R.cLE) { pc = 0x62ed22; continue; } // 62ed15: jg 0x62ed22
        pc = 0x62ed17; continue;
      case 0x62ed17:
        R.eax = (0x1) | 0; // 62ed17: mov eax, 1
        R.esi = (R.pop()) | 0; // 62ed1c: pop esi
        return R.ret(1); // 62ed1d: ret 4
      case 0x62ed20:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62ed20: xor al, al
        pc = 0x62ed22; continue;
      case 0x62ed22:
        R.esi = (R.pop()) | 0; // 62ed22: pop esi
        return R.ret(1); // 62ed23: ret 4
      default: throw new Error(`f_62ece0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
