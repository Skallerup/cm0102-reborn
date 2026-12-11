// 0x5cc2d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5cc2d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5cc2d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5cc2d0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5cc2d0: sub esp, 0x200
        R.push((R.esi >>> 0)); // 5cc2d6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5cc2d7: mov esi, ecx
        R.push(0x20); // 5cc2d9: push 0x20
        R.m.w8(((R.esi + 0x3506) | 0) >>> 0, 0x4); // 5cc2db: mov byte ptr [esi + 0x3506], 4
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5cc2e2: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cc2e7: add esp, 4
        R.m.w32(((R.esi + 0x3502) | 0) >>> 0, (R.eax >>> 0)); // 5cc2ea: mov dword ptr [esi + 0x3502], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cc2f0: test eax, eax
        if (!R.zf) { pc = 0x5cc366; continue; } // 5cc2f2: jne 0x5cc366
        pc = 0x5cc2f4; continue;
      case 0x5cc2f4:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 5cc2f4: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 5cc2f8: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 5cc2ff: push eax
        R.push((R.ecx >>> 0)); // 5cc300: push ecx
        R.push(0x0); // 5cc301: push 0
        R.push(0x0); // 5cc303: push 0
        R.push(0x9cd0a0); // 5cc305: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5cc30a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5cc30f: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 5cc312: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 5cc316: lea eax, [esp + 0x104]
        R.push(0x1800); // 5cc31d: push 0x1800
        R.push((R.edx >>> 0)); // 5cc322: push edx
        R.push((R.eax >>> 0)); // 5cc323: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5cc324: call 0x90d130
        R.push((R.eax >>> 0)); // 5cc329: push eax
        R.push(0x9870e8); // 5cc32a: push 0x9870e8
        R.push(0xae24d0); // 5cc32f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5cc334: call 0x944c9f
        R.push(0x0); // 5cc339: push 0
        R.push(0xae24d0); // 5cc33b: push 0xae24d0
        R.push(0x9870e0); // 5cc340: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5cc345: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5cc34a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5cc34d: mov dword ptr [0xb67a34], 0
        R.m.w8(((R.esi + 0x3506) | 0) >>> 0, 0x0); // 5cc357: mov byte ptr [esi + 0x3506], 0
        R.esi = (R.pop()) | 0; // 5cc35e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5cc35f: add esp, 0x200
        return R.ret(0); // 5cc365: ret 
      case 0x5cc366:
        R.ecx = (R.m.u32(((0x9cf354) | 0) >>> 0)) | 0; // 5cc366: mov ecx, dword ptr [0x9cf354]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 5cc36c: mov dword ptr [eax], ecx
        R.edx = (R.m.u32(((R.esi + 0x3502) | 0) >>> 0)) | 0; // 5cc36e: mov edx, dword ptr [esi + 0x3502]
        R.eax = (R.m.u32(((0x9cf4f8) | 0) >>> 0)) | 0; // 5cc374: mov eax, dword ptr [0x9cf4f8]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5cc379: mov dword ptr [edx + 4], eax
        R.ecx = (R.m.u32(((R.esi + 0x3502) | 0) >>> 0)) | 0; // 5cc37c: mov ecx, dword ptr [esi + 0x3502]
        R.edx = (R.m.u32(((0x9cf358) | 0) >>> 0)) | 0; // 5cc382: mov edx, dword ptr [0x9cf358]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 5cc388: mov dword ptr [ecx + 8], edx
        R.eax = (R.m.u32(((R.esi + 0x3502) | 0) >>> 0)) | 0; // 5cc38b: mov eax, dword ptr [esi + 0x3502]
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, 0xffffffff); // 5cc391: mov dword ptr [eax + 0xc], 0xffffffff
        R.ecx = (R.m.u32(((R.esi + 0x3502) | 0) >>> 0)) | 0; // 5cc398: mov ecx, dword ptr [esi + 0x3502]
        R.edx = (R.m.u32(((0x9cf508) | 0) >>> 0)) | 0; // 5cc39e: mov edx, dword ptr [0x9cf508]
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5cc3a4: mov dword ptr [ecx + 0x10], edx
        R.eax = (R.m.u32(((R.esi + 0x3502) | 0) >>> 0)) | 0; // 5cc3a7: mov eax, dword ptr [esi + 0x3502]
        R.ecx = (R.m.u32(((0x9cf4f8) | 0) >>> 0)) | 0; // 5cc3ad: mov ecx, dword ptr [0x9cf4f8]
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5cc3b3: mov dword ptr [eax + 0x14], ecx
        R.edx = (R.m.u32(((R.esi + 0x3502) | 0) >>> 0)) | 0; // 5cc3b6: mov edx, dword ptr [esi + 0x3502]
        R.eax = (R.m.u32(((0x9cf404) | 0) >>> 0)) | 0; // 5cc3bc: mov eax, dword ptr [0x9cf404]
        R.m.w32(((R.edx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5cc3c1: mov dword ptr [edx + 0x18], eax
        R.ecx = (R.m.u32(((R.esi + 0x3502) | 0) >>> 0)) | 0; // 5cc3c4: mov ecx, dword ptr [esi + 0x3502]
        R.edx = (R.m.u32(((0x9cf484) | 0) >>> 0)) | 0; // 5cc3ca: mov edx, dword ptr [0x9cf484]
        R.esi = (R.pop()) | 0; // 5cc3d0: pop esi
        R.m.w32(((R.ecx + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5cc3d1: mov dword ptr [ecx + 0x1c], edx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5cc3d4: add esp, 0x200
        return R.ret(0); // 5cc3da: ret 
      default: throw new Error(`f_5cc2d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
