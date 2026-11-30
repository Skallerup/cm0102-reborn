// 0x76e070 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5409b0=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76e070(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76e070;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x76e070:
        R.push((R.esi >>> 0)); // 76e070: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 76e071: mov esi, dword ptr [esp + 8]
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 76e075: mov eax, dword ptr [esi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76e078: test eax, eax
        if (R.zf) { pc = 0x76e09b; continue; } // 76e07a: je 0x76e09b
        pc = 0x76e07c; continue;
      case 0x76e07c:
        R.push((R.eax >>> 0)); // 76e07c: push eax
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76e07d: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76e082: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76e085: test eax, eax
        if (R.zf) { pc = 0x76e08f; continue; } // 76e087: je 0x76e08f
        pc = 0x76e089; continue;
      case 0x76e089:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 76e089: mov al, 2
        R.esi = (R.pop()) | 0; // 76e08b: pop esi
        return R.ret(1); // 76e08c: ret 4
      case 0x76e08f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76e08f: mov al, byte ptr [esi + 0x5e]
        R.esi = (R.pop()) | 0; // 76e092: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 76e093: shr al, 3
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8)) & 0xff) << 0)) | 0; // 76e096: and al, 1
        return R.ret(1); // 76e098: ret 4
      case 0x76e09b:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 76e09b: or al, 0xff
        R.esi = (R.pop()) | 0; // 76e09d: pop esi
        return R.ret(1); // 76e09e: ret 4
      default: throw new Error(`f_76e070: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
