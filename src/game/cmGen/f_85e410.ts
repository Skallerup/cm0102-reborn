// 0x85e410 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85e410(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85e410;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x85e410:
        R.push(0xffffffff); // 85e410: push -1
        R.push(0x9629eb); // 85e412: push 0x9629eb
        R.eax = (0) | 0; // 85e417: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 85e41d: push eax
        /* fs */ // 85e41e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 85e425: push ecx
        R.push((R.ebx >>> 0)); // 85e426: push ebx
        R.push((R.esi >>> 0)); // 85e427: push esi
        for (let k = 0; k < 0x50; k++) R.m.w8(((R.ecx + k) | 0) >>> 0, 0); R.esi = ((R.ecx >>> 0)) | 0; // 85e428: mov esi, ecx
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 85e42a: mov dword ptr [esp + 8], esi
        R.ecx = (((R.esi + 0x25) | 0)) | 0; // 85e42e: lea ecx, [esi + 0x25]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 85e431: call 0x54a110
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 85e436: xor ebx, ebx
        R.ecx = (((R.esi + 0x2d) | 0)) | 0; // 85e438: lea ecx, [esi + 0x2d]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 85e43b: mov dword ptr [esp + 0x14], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 85e43f: call 0x54a110
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 85e444: mov ecx, dword ptr [esp + 0xc]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 85e448: or eax, 0xffffffff
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 85e44b: mov dword ptr [esi + 4], eax
        R.m.w32(((R.esi + 0x4a) | 0) >>> 0, (R.eax >>> 0)); // 85e44e: mov dword ptr [esi + 0x4a], eax
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85e451: mov byte ptr [esi + 0x49], bl
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 85e454: mov word ptr [esi + 0x3b], bx
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85e458: mov byte ptr [esi + 0x4e], bl
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.ebx >>> 0)); // 85e45b: mov dword ptr [esi + 0x40], ebx
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 85e45e: mov dword ptr [esi + 0x45], ebx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 85e461: mov dword ptr [esi + 8], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 85e464: mov eax, esi
        R.esi = (R.pop()) | 0; // 85e466: pop esi
        R.ebx = (R.pop()) | 0; // 85e467: pop ebx
        /* fs */ // 85e468: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85e46f: add esp, 0x10
        return R.ret(0); // 85e472: ret 
      default: throw new Error(`f_85e410: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
