// 0x6d59b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 714d30=0t, 7160f0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d59b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d59b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d59b0:
        R.push((R.ebx >>> 0)); // 6d59b0: push ebx
        R.push((R.ebp >>> 0)); // 6d59b1: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6d59b2: mov ebp, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 6d59b6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6d59b7: mov esi, ecx
        R.push((R.edi >>> 0)); // 6d59b9: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 6d59ba: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6d59bc: call 0x714d30
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d59c1: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6d59c3: sbb eax, eax
        R.edi = (0x14) | 0; // 6d59c5: mov edi, 0x14
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6d59ca: inc eax
        R.ecx = ((R.eax >>> 0)) | 0; // 6d59cb: mov ecx, eax
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6d59cd: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d59d4: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d59d6: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d59d9: sub eax, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d59db: xor bl, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d59dd: lea eax, [eax + eax*4]
        R.esi = (((R.esi + R.eax * 8 + 0x4796) | 0)) | 0; // 6d59e0: lea esi, [esi + eax*8 + 0x4796]
        pc = 0x6d59e7; continue;
      case 0x6d59e7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d59e7: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d59ea: test al, al
        if (R.cL) { pc = 0x6d59fb; continue; } // 6d59ec: jl 0x6d59fb
        pc = 0x6d59ee; continue;
      case 0x6d59ee:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d59ee: mov ecx, esi
        R.call(0x7160f0, { n: 0, thisEcx: true, calleeClean: false }); // 6d59f0: call 0x7160f0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6d59f5: cmp eax, ebp
        if (!R.zf) { pc = 0x6d59fb; continue; } // 6d59f7: jne 0x6d59fb
        pc = 0x6d59f9; continue;
      case 0x6d59f9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d59f9: inc bl
        pc = 0x6d59fb; continue;
      case 0x6d59fb:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6d59fb: add esi, 0x1be
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6d5a01: dec edi
        if (!R.zf) { pc = 0x6d59e7; continue; } // 6d5a02: jne 0x6d59e7
        pc = 0x6d5a04; continue;
      case 0x6d5a04:
        R.edi = (R.pop()) | 0; // 6d5a04: pop edi
        R.esi = (R.pop()) | 0; // 6d5a05: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6d5a06: mov al, bl
        R.ebp = (R.pop()) | 0; // 6d5a08: pop ebp
        R.ebx = (R.pop()) | 0; // 6d5a09: pop ebx
        return R.ret(1); // 6d5a0a: ret 4
      default: throw new Error(`f_6d59b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
