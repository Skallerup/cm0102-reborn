// 0x94791c – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9451dc=1, 94521e=2, 9452b2=1tc, 94e432=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94791c(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94791c;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94791c:
        R.ebx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 94791c: mov ebx, dword ptr [esp + 4]
        R.ebp = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 947920: mov ebp, dword ptr [ebx]
        R.esi = (R.m.u32(((R.ebx + 0x18) | 0) >>> 0)) | 0; // 947922: mov esi, dword ptr [ebx + 0x18]
        R.sub((R.esi >>> 0), 0, 32); // 947925: cmp esi, dword ptr fs:[0]
        if (R.zf) { pc = 0x947937; continue; } // 94792c: je 0x947937
        pc = 0x94792e; continue;
      case 0x94792e:
        R.push((R.esi >>> 0)); // 94792e: push esi
        R.call(0x9451dc, { n: 1, thisEcx: false, calleeClean: false }); // 94792f: call 0x9451dc
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 947934: add esp, 4
        pc = 0x947937; continue;
      case 0x947937:
        R.sub((R.esi >>> 0), 0x0, 32); // 947937: cmp esi, 0
        if (R.zf) { pc = 0x94796c; continue; } // 94793a: je 0x94796c
        pc = 0x94793c; continue;
      case 0x94793c:
        R.eax = (((R.ebx + 0x20) | 0)) | 0; // 94793c: lea eax, [ebx + 0x20]
        R.push((R.eax >>> 0)); // 94793f: push eax
        R.call(0x94e432, { n: 0, thisEcx: false, calleeClean: false }); // 947940: call 0x94e432
        R.eax = (R.logic((R.eax >>> 0) | (R.eax >>> 0), 32)) | 0; // 947945: or eax, eax
        if (R.zf) { pc = 0x94795f; continue; } // 947947: je 0x94795f
        pc = 0x947949; continue;
      case 0x947949:
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 947949: mov eax, dword ptr [ebx + 0x20]
        R.sub((R.eax >>> 0), 0x56433230, 32); // 94794c: cmp eax, 0x56433230
        if (!R.zf) { pc = 0x94795f; continue; } // 947951: jne 0x94795f
        pc = 0x947953; continue;
      case 0x947953:
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 947953: mov eax, dword ptr [ebx + 0x24]
        R.eax = (R.logic((R.eax >>> 0) | (R.eax >>> 0), 32)) | 0; // 947956: or eax, eax
        if (R.zf) { pc = 0x94796c; continue; } // 947958: je 0x94796c
        pc = 0x94795a; continue;
      case 0x94795a:
        R.push((R.ebx >>> 0)); // 94795a: push ebx
        R.callInd((R.eax >>> 0)); // 94795b: call eax
        pc = 0x94796c; continue; // 94795d: jmp 0x94796c
      case 0x94795f:
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 94795f: mov eax, dword ptr [ebx + 0x1c]
        R.push((R.eax >>> 0)); // 947962: push eax
        R.push((R.esi >>> 0)); // 947963: push esi
        R.call(0x94521e, { n: 2, thisEcx: false, calleeClean: false }); // 947964: call 0x94521e
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 947969: add esp, 8
        pc = 0x94796c; continue;
      case 0x94796c:
        R.push(0x0); // 94796c: push 0
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 94796e: mov eax, dword ptr [ebx + 0x14]
        R.call(0x9452b2, { n: 1, thisEcx: true, calleeClean: true }); // 947971: call 0x9452b2
        R.edx = ((R.ebx >>> 0)) | 0; // 947976: mov edx, ebx
        R.ebx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 947978: mov ebx, dword ptr [edx + 4]
        R.edi = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 94797b: mov edi, dword ptr [edx + 8]
        R.esi = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 94797e: mov esi, dword ptr [edx + 0xc]
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 947981: mov eax, dword ptr [esp + 8]
        R.sub((R.eax >>> 0), 0x1, 32); // 947985: cmp eax, 1
        R.eax = (R.add((R.eax >>> 0), 0x0, 32, R.cf ? 1 : 0)) | 0; // 947988: adc eax, 0
        R.esp = (R.m.u32(((R.edx + 0x10) | 0) >>> 0)) | 0; // 94798b: mov esp, dword ptr [edx + 0x10]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 94798e: add esp, 4
        R.callIndTail(R.m.u32(((R.edx + 0x14) | 0) >>> 0)); return R.eax; // 947991: jmp dword ptr [edx + 0x14]
      default: throw new Error(`f_94791c: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
