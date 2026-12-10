// 0x518640 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48c580=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_518640(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x518640;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x518640:
        R.push((R.esi >>> 0)); // 518640: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 518641: mov esi, ecx
        R.call(0x48c580, { n: 0, thisEcx: true, calleeClean: false }); // 518643: call 0x48c580
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 518648: xor al, al
        R.m.w32(((R.esi) | 0) >>> 0, 0x9693c8); // 51864a: mov dword ptr [esi], 0x9693c8
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 518650: mov byte ptr [esi + 0xab], al
        R.m.w8(((R.esi + 0xac) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 518656: mov byte ptr [esi + 0xac], al
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x1); // 51865c: mov byte ptr [esi + 0x43], 1
        R.eax = ((R.esi >>> 0)) | 0; // 518660: mov eax, esi
        R.esi = (R.pop()) | 0; // 518662: pop esi
        return R.ret(0); // 518663: ret 
      default: throw new Error(`f_518640: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
