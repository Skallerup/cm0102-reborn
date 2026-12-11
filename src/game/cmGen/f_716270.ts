// 0x716270 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b5270=1tc, 6c38c0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_716270(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x716270;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x716270:
        R.push((R.esi >>> 0)); // 716270: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 716271: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716273: mov al, byte ptr [esi + 0x19]
        R.push((R.eax >>> 0)); // 716276: push eax
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 716277: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 71627b: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 71627e: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 716281: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 716283: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 716286: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716289: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 71628f: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 716292: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 716299: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x20000, 32)) | 0; // 71629e: and eax, 0x20000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7162a3: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 7162a5: or eax, ecx
        if (R.zf) { pc = 0x7162ad; continue; } // 7162a7: je 0x7162ad
        pc = 0x7162a9; continue;
      case 0x7162a9:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7162a9: mov al, 1
        R.esi = (R.pop()) | 0; // 7162ab: pop esi
        return R.ret(0); // 7162ac: ret 
      case 0x7162ad:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7162ad: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7162b3: test ecx, ecx
        if (R.zf) { pc = 0x7162c3; continue; } // 7162b5: je 0x7162c3
        pc = 0x7162b7; continue;
      case 0x7162b7:
        R.push((R.esi >>> 0)); // 7162b7: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7162b8: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 7162bd: cmp ax, 1
        if (R.zf) { pc = 0x7162fd; continue; } // 7162c1: je 0x7162fd
        pc = 0x7162c3; continue;
      case 0x7162c3:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 7162c3: movsx eax, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7162c7: mov dl, byte ptr [esi + 0x19]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7162ca: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 7162cd: push edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 7162ce: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7162d1: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7162d3: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7162d6: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7162d9: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7162df: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 7162e2: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 7162e9: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x40000000, 32)) | 0; // 7162ee: and eax, 0x40000000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7162f3: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 7162f5: or eax, ecx
        if (R.zf) { pc = 0x7162fd; continue; } // 7162f7: je 0x7162fd
        pc = 0x7162f9; continue;
      case 0x7162f9:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7162f9: mov al, 2
        R.esi = (R.pop()) | 0; // 7162fb: pop esi
        return R.ret(0); // 7162fc: ret 
      case 0x7162fd:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7162fd: xor al, al
        R.esi = (R.pop()) | 0; // 7162ff: pop esi
        return R.ret(0); // 716300: ret 
      default: throw new Error(`f_716270: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
