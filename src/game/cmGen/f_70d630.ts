// 0x70d630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6cd5f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_70d630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x70d630;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x70d630:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d630: mov al, byte ptr [ecx + 0x27]
        R.push((R.esi >>> 0)); // 70d633: push esi
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70d634: neg al
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 70d636: sbb al, al
        R.eax = (R.logic((R.eax >>> 0) & 0xb, 32)) | 0; // 70d638: and eax, 0xb
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70d63b: movsx edx, al
        R.eax = (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 70d63e: movsx eax, byte ptr [ecx + 0x103]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 70d645: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 70d647: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 70d648: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 70d64a: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70d64c: movsx eax, al
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 70d64f: lea esi, [eax + eax*8]
        R.eax = (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 70d652: movsx eax, byte ptr [ecx + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 70d659: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 70d65c: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 70d65d: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 70d65f: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70d661: movsx eax, al
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 70d664: add esi, eax
        R.fpush(R.f32(((R.esi * 4 + 0xa15e44) | 0))); // 70d666: fld dword ptr [esi*4 + 0xa15e44]
        R.fcom(R.st[0], 1.0); R.fpop(); // 70d66d: fcomp qword ptr [0x967890]
        R.esi = (R.pop()) | 0; // 70d673: pop esi
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 70d674: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 70d676: test ah, 0x41
        if (!R.zf) { pc = 0x70d68c; continue; } // 70d679: jne 0x70d68c
        pc = 0x70d67b; continue;
      case 0x70d67b:
        R.push((R.ecx >>> 0)); // 70d67b: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 70d67c: mov ecx, dword ptr [ecx + 0x19e]
        R.call(0x6cd5f0, { n: 1, thisEcx: true, calleeClean: true }); // 70d682: call 0x6cd5f0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70d687: test al, al
        if (!R.zf) { pc = 0x70d68c; continue; } // 70d689: jne 0x70d68c
        pc = 0x70d68b; continue;
      case 0x70d68b:
        return R.ret(0); // 70d68b: ret 
      case 0x70d68c:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70d68c: mov al, 1
        return R.ret(0); // 70d68e: ret 
      default: throw new Error(`f_70d630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
