// 0x7dcf90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t, 7e7760=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7dcf90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7dcf90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7dcf90:
        R.push(0xffffffff); // 7dcf90: push -1
        R.push(0x95ff58); // 7dcf92: push 0x95ff58
        R.eax = (0) | 0; // 7dcf97: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7dcf9d: push eax
        /* fs */ // 7dcf9e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 7dcfa5: push ecx
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7dcfa6: mov eax, dword ptr [esp + 0x14]
        R.push((R.esi >>> 0)); // 7dcfaa: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7dcfab: mov esi, ecx
        R.push((R.eax >>> 0)); // 7dcfad: push eax
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 7dcfae: mov dword ptr [esp + 8], esi
        R.call(0x7e7760, { n: 1, thisEcx: true, calleeClean: true }); // 7dcfb2: call 0x7e7760
        R.ecx = (((R.esi + 0x23) | 0)) | 0; // 7dcfb7: lea ecx, [esi + 0x23]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 7dcfba: mov dword ptr [esp + 0x10], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7dcfc2: call 0x54a110
        R.eax = ((R.eax & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 7dcfc7: mov al, 9
        R.m.w32(((R.esi) | 0) >>> 0, 0x96eb14); // 7dcfc9: mov dword ptr [esi], 0x96eb14
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, 0x0); // 7dcfcf: mov byte ptr [esi + 4], 0
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7dcfd3: mov byte ptr [esi + 5], al
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, 0x5); // 7dcfd6: mov byte ptr [esi + 6], 5
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 7dcfda: mov ecx, dword ptr [0x9cf2e4]
        R.m.w32(((R.esi + 0x17) | 0) >>> 0, (R.ecx >>> 0)); // 7dcfe0: mov dword ptr [esi + 0x17], ecx
        R.edx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 7dcfe3: mov edx, dword ptr [0x9cfa10]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7dcfe9: mov ecx, dword ptr [esp + 8]
        R.m.w8(((R.esi + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7dcfed: mov byte ptr [esi + 0x1f], al
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 7dcff0: mov dword ptr [esi + 0x1b], edx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, 0xff); // 7dcff3: mov byte ptr [esi + 0x20], 0xff
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 7dcff7: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x0); // 7dcffb: mov byte ptr [esi + 0x22], 0
        R.eax = ((R.esi >>> 0)) | 0; // 7dcfff: mov eax, esi
        R.esi = (R.pop()) | 0; // 7dd001: pop esi
        /* fs */ // 7dd002: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7dd009: add esp, 0x10
        return R.ret(1); // 7dd00c: ret 4
      default: throw new Error(`f_7dcf90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
