// 0x94af63 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94af9e=0, 94b003=0, 94fe2a=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94af63(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94af63;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94af63:
        R.push((R.esi >>> 0)); // 94af63: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 94af64: mov esi, dword ptr [esp + 8]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 94af68: test esi, esi
        if (!R.zf) { pc = 0x94af75; continue; } // 94af6a: jne 0x94af75
        pc = 0x94af6c; continue;
      case 0x94af6c:
        R.push((R.esi >>> 0)); // 94af6c: push esi
        R.call(0x94b003, { n: 0, thisEcx: false, calleeClean: false }); // 94af6d: call 0x94b003
        R.ecx = (R.pop()) | 0; // 94af72: pop ecx
        R.esi = (R.pop()) | 0; // 94af73: pop esi
        return R.ret(0); // 94af74: ret 
      case 0x94af75:
        R.push((R.esi >>> 0)); // 94af75: push esi
        R.call(0x94af9e, { n: 0, thisEcx: false, calleeClean: false }); // 94af76: call 0x94af9e
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94af7b: test eax, eax
        R.ecx = (R.pop()) | 0; // 94af7d: pop ecx
        if (R.zf) { pc = 0x94af85; continue; } // 94af7e: je 0x94af85
        pc = 0x94af80; continue;
      case 0x94af80:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 94af80: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 94af83: pop esi
        return R.ret(0); // 94af84: ret 
      case 0x94af85:
        R.logic(R.m.u8(((R.esi + 0xd) | 0) >>> 0) & 0x40, 8); // 94af85: test byte ptr [esi + 0xd], 0x40
        if (R.zf) { pc = 0x94af9a; continue; } // 94af89: je 0x94af9a
        pc = 0x94af8b; continue;
      case 0x94af8b:
        R.push(R.m.u32(((R.esi + 0x10) | 0) >>> 0)); // 94af8b: push dword ptr [esi + 0x10]
        R.call(0x94fe2a, { n: 0, thisEcx: false, calleeClean: false }); // 94af8e: call 0x94fe2a
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 94af93: neg eax
        R.ecx = (R.pop()) | 0; // 94af95: pop ecx
        R.esi = (R.pop()) | 0; // 94af96: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 94af97: sbb eax, eax
        return R.ret(0); // 94af99: ret 
      case 0x94af9a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94af9a: xor eax, eax
        R.esi = (R.pop()) | 0; // 94af9c: pop esi
        return R.ret(0); // 94af9d: ret 
      default: throw new Error(`f_94af63: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
