// 0x424b90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 424c00=0t, 8e84a0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_424b90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x424b90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x424b90:
        R.push(0xffffffff); // 424b90: push -1
        R.push(0x9542c8); // 424b92: push 0x9542c8
        R.eax = (0) | 0; // 424b97: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 424b9d: push eax
        /* fs */ // 424b9e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 424ba5: push ecx
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 424ba6: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 424baa: mov edx, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 424bae: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 424baf: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 424bb1: mov ecx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 424bb5: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 424bb6: mov eax, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 424bba: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 424bbb: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 424bbf: push edx
        R.push((R.eax >>> 0)); // 424bc0: push eax
        R.push((R.ecx >>> 0)); // 424bc1: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 424bc2: mov ecx, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 424bc4: mov dword ptr [esp + 0x18], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 424bc8: call 0x8e84a0
        R.ecx = ((R.esi >>> 0)) | 0; // 424bcd: mov ecx, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 424bcf: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esi) | 0) >>> 0, 0x967c10); // 424bd7: mov dword ptr [esi], 0x967c10
        R.call(0x424c00, { n: 0, thisEcx: true, calleeClean: false }); // 424bdd: call 0x424c00
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 424be2: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 424be6: or al, 0xff
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 424be8: mov byte ptr [esi + 0x13], al
        R.m.w8(((R.esi + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 424beb: mov byte ptr [esi + 0x14], al
        R.eax = ((R.esi >>> 0)) | 0; // 424bee: mov eax, esi
        R.esi = (R.pop()) | 0; // 424bf0: pop esi
        /* fs */ // 424bf1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 424bf8: add esp, 0x10
        return R.ret(5); // 424bfb: ret 0x14
      default: throw new Error(`f_424b90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
