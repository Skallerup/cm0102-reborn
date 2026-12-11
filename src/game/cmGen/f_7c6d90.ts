// 0x7c6d90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c6d90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c6d90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7c6d90:
        R.push((R.esi >>> 0)); // 7c6d90: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7c6d91: mov esi, dword ptr [esp + 8]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7c6d95: test esi, esi
        if (!R.zf) { pc = 0x7c6da0; continue; } // 7c6d97: jne 0x7c6da0
        pc = 0x7c6d99; continue;
      case 0x7c6d99:
        R.eax = (0x1) | 0; // 7c6d99: mov eax, 1
        R.esi = (R.pop()) | 0; // 7c6d9e: pop esi
        return R.ret(0); // 7c6d9f: ret 
      case 0x7c6da0:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7c6da0: mov edx, dword ptr [esp + 0xc]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7c6da4: test edx, edx
        if (!R.zf) { pc = 0x7c6dad; continue; } // 7c6da6: jne 0x7c6dad
        pc = 0x7c6da8; continue;
      case 0x7c6da8:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7c6da8: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 7c6dab: pop esi
        return R.ret(0); // 7c6dac: ret 
      case 0x7c6dad:
        R.eax = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 7c6dad: mov eax, dword ptr [esi + 0xa]
        R.ecx = (R.m.u32(((R.edx + 0xa) | 0) >>> 0)) | 0; // 7c6db0: mov ecx, dword ptr [edx + 0xa]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7c6db3: cmp eax, ecx
        if (R.cBE) { pc = 0x7c6dbe; continue; } // 7c6db5: jbe 0x7c6dbe
        pc = 0x7c6db7; continue;
      case 0x7c6db7:
        R.eax = (0x1) | 0; // 7c6db7: mov eax, 1
        R.esi = (R.pop()) | 0; // 7c6dbc: pop esi
        return R.ret(0); // 7c6dbd: ret 
      case 0x7c6dbe:
        if (!R.cf) { pc = 0x7c6dc5; continue; } // 7c6dbe: jae 0x7c6dc5
        pc = 0x7c6dc0; continue;
      case 0x7c6dc0:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7c6dc0: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 7c6dc3: pop esi
        return R.ret(0); // 7c6dc4: ret 
      case 0x7c6dc5:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7c6dc5: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 7c6dc8: mov ecx, dword ptr [edx + 4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7c6dcb: cmp eax, ecx
        if (R.cBE) { pc = 0x7c6dd6; continue; } // 7c6dcd: jbe 0x7c6dd6
        pc = 0x7c6dcf; continue;
      case 0x7c6dcf:
        R.eax = (0x1) | 0; // 7c6dcf: mov eax, 1
        R.esi = (R.pop()) | 0; // 7c6dd4: pop esi
        return R.ret(0); // 7c6dd5: ret 
      case 0x7c6dd6:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c6dd6: sub eax, ecx
        R.esi = (R.pop()) | 0; // 7c6dd8: pop esi
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 7c6dd9: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 7c6ddb: sbb eax, eax
        return R.ret(0); // 7c6ddd: ret 
      default: throw new Error(`f_7c6d90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
