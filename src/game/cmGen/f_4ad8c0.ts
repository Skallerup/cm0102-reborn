// 0x4ad8c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ad8c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ad8c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4ad8c0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4ad8c0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4ad8c4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ad8ca: test eax, eax
        if (!R.zf) { pc = 0x4ad93a; continue; } // 4ad8cc: jne 0x4ad93a
        pc = 0x4ad8ce; continue;
      case 0x4ad8ce:
        R.eax = (((R.esp) | 0)) | 0; // 4ad8ce: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 4ad8d2: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 4ad8d9: push eax
        R.push((R.ecx >>> 0)); // 4ad8da: push ecx
        R.push(0x0); // 4ad8db: push 0
        R.push(0x0); // 4ad8dd: push 0
        R.push(0x99ca94); // 4ad8df: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ad8e4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ad8e9: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 4ad8ec: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 4ad8f0: lea eax, [esp + 0x100]
        R.push(0x1a84); // 4ad8f7: push 0x1a84
        R.push((R.edx >>> 0)); // 4ad8fc: push edx
        R.push((R.eax >>> 0)); // 4ad8fd: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4ad8fe: call 0x90d130
        R.push((R.eax >>> 0)); // 4ad903: push eax
        R.push(0x9870e8); // 4ad904: push 0x9870e8
        R.push(0xae24d0); // 4ad909: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4ad90e: call 0x944c9f
        R.push(0x0); // 4ad913: push 0
        R.push(0xae24d0); // 4ad915: push 0xae24d0
        R.push(0x9870e0); // 4ad91a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4ad91f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4ad924: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4ad927: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ad931: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4ad933: add esp, 0x200
        return R.ret(0); // 4ad939: ret 
      case 0x4ad93a:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4ad93a: or ecx, 0xffffffff
        R.m.w32(((R.eax + 0x189) | 0) >>> 0, 0xbf800000); // 4ad93d: mov dword ptr [eax + 0x189], 0xbf800000
        R.m.w32(((R.eax + 0x1) | 0) >>> 0, (R.ecx >>> 0)); // 4ad947: mov dword ptr [eax + 1], ecx
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ad94a: mov byte ptr [eax], cl
        R.m.w16(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4ad94c: mov word ptr [eax + 5], cx
        R.m.w16(((R.eax + 0xd) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4ad950: mov word ptr [eax + 0xd], cx
        R.m.w16(((R.eax + 0x15) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4ad954: mov word ptr [eax + 0x15], cx
        R.m.w8(((R.eax + 0x1d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ad958: mov byte ptr [eax + 0x1d], cl
        R.m.w32(((R.eax + 0x25) | 0) >>> 0, (R.ecx >>> 0)); // 4ad95b: mov dword ptr [eax + 0x25], ecx
        R.m.w32(((R.eax + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 4ad95e: mov dword ptr [eax + 0x48], ecx
        R.m.w32(((R.eax + 0x6b) | 0) >>> 0, (R.ecx >>> 0)); // 4ad961: mov dword ptr [eax + 0x6b], ecx
        R.m.w32(((R.eax + 0x7d) | 0) >>> 0, (R.ecx >>> 0)); // 4ad964: mov dword ptr [eax + 0x7d], ecx
        R.m.w32(((R.eax + 0x9c) | 0) >>> 0, (R.ecx >>> 0)); // 4ad967: mov dword ptr [eax + 0x9c], ecx
        R.m.w32(((R.eax + 0xb3) | 0) >>> 0, (R.ecx >>> 0)); // 4ad96d: mov dword ptr [eax + 0xb3], ecx
        R.m.w32(((R.eax + 0xcb) | 0) >>> 0, (R.ecx >>> 0)); // 4ad973: mov dword ptr [eax + 0xcb], ecx
        R.m.w32(((R.eax + 0xe3) | 0) >>> 0, (R.ecx >>> 0)); // 4ad979: mov dword ptr [eax + 0xe3], ecx
        R.m.w32(((R.eax + 0xfb) | 0) >>> 0, (R.ecx >>> 0)); // 4ad97f: mov dword ptr [eax + 0xfb], ecx
        R.m.w8(((R.eax + 0x113) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ad985: mov byte ptr [eax + 0x113], cl
        R.m.w8(((R.eax + 0x132) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ad98b: mov byte ptr [eax + 0x132], cl
        R.m.w8(((R.eax + 0x16a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ad991: mov byte ptr [eax + 0x16a], cl
        R.m.w8(((R.eax + 0x1ac) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ad997: mov byte ptr [eax + 0x1ac], cl
        R.m.w8(((R.eax + 0x1cb) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ad99d: mov byte ptr [eax + 0x1cb], cl
        R.m.w32(((R.eax + 0x213) | 0) >>> 0, (R.ecx >>> 0)); // 4ad9a3: mov dword ptr [eax + 0x213], ecx
        R.m.w32(((R.eax + 0x252) | 0) >>> 0, (R.ecx >>> 0)); // 4ad9a9: mov dword ptr [eax + 0x252], ecx
        R.eax = (0x1) | 0; // 4ad9af: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4ad9b4: add esp, 0x200
        return R.ret(0); // 4ad9ba: ret 
      default: throw new Error(`f_4ad8c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
