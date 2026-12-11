// 0x6cfda0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 714d30=0t, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cfda0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cfda0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cfda0:
        R.push((R.esi >>> 0)); // 6cfda0: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6cfda1: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 6cfda5: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6cfda6: mov edi, ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6cfda8: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cfdaa: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6cfdaf: cmp ax, 1
        if (!R.zf) { pc = 0x6cfde1; continue; } // 6cfdb3: jne 0x6cfde1
        pc = 0x6cfdb5; continue;
      case 0x6cfdb5:
        R.ecx = ((R.esi >>> 0)) | 0; // 6cfdb5: mov ecx, esi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cfdb7: call 0x714d30
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6cfdbc: cmp al, 1
        if (!R.zf) { pc = 0x6cfdcb; continue; } // 6cfdbe: jne 0x6cfdcb
        pc = 0x6cfdc0; continue;
      case 0x6cfdc0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ead) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cfdc0: mov al, byte ptr [edi + 0x8ead]
        R.edi = (R.pop()) | 0; // 6cfdc6: pop edi
        R.esi = (R.pop()) | 0; // 6cfdc7: pop esi
        return R.ret(1); // 6cfdc8: ret 4
      case 0x6cfdcb:
        R.ecx = ((R.esi >>> 0)) | 0; // 6cfdcb: mov ecx, esi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cfdcd: call 0x714d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cfdd2: test al, al
        if (!R.zf) { pc = 0x6cfde1; continue; } // 6cfdd4: jne 0x6cfde1
        pc = 0x6cfdd6; continue;
      case 0x6cfdd6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cfdd6: mov al, byte ptr [edi + 0x8eac]
        R.edi = (R.pop()) | 0; // 6cfddc: pop edi
        R.esi = (R.pop()) | 0; // 6cfddd: pop esi
        return R.ret(1); // 6cfdde: ret 4
      case 0x6cfde1:
        R.ecx = ((R.esi >>> 0)) | 0; // 6cfde1: mov ecx, esi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cfde3: call 0x714d30
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6cfde8: cmp al, 1
        if (!R.zf) { pc = 0x6cfdfe; continue; } // 6cfdea: jne 0x6cfdfe
        pc = 0x6cfdec; continue;
      case 0x6cfdec:
        R.ecx = (R.m.u32(((R.edi + 0xf58a) | 0) >>> 0)) | 0; // 6cfdec: mov ecx, dword ptr [edi + 0xf58a]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6cfdf2: xor eax, eax
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 6cfdf4: cmp esi, ecx
        R.edi = (R.pop()) | 0; // 6cfdf6: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cfdf7: sete al
        R.esi = (R.pop()) | 0; // 6cfdfa: pop esi
        return R.ret(1); // 6cfdfb: ret 4
      case 0x6cfdfe:
        R.ecx = (R.m.u32(((R.edi + 0xf586) | 0) >>> 0)) | 0; // 6cfdfe: mov ecx, dword ptr [edi + 0xf586]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6cfe04: xor eax, eax
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 6cfe06: cmp esi, ecx
        R.edi = (R.pop()) | 0; // 6cfe08: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cfe09: sete al
        R.esi = (R.pop()) | 0; // 6cfe0c: pop esi
        return R.ret(1); // 6cfe0d: ret 4
      default: throw new Error(`f_6cfda0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
