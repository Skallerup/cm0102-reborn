// 0x775000 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 6a3770=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_775000(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x775000;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x775000:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 775000: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 775004: push esi
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 775005: mov eax, dword ptr [edx]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 775007: lea esi, [eax + eax*4]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 77500a: lea eax, [eax + esi*2]
        R.esi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 77500d: mov esi, dword ptr [ecx + 4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 775010: lea eax, [eax + eax*4]
        R.m.w32(((R.esi + R.eax * 2 + 0x4) | 0) >>> 0, 0xffffffff); // 775013: mov dword ptr [esi + eax*2 + 4], 0xffffffff
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 77501b: mov eax, dword ptr [edx]
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 77501d: mov esi, dword ptr [ecx + 8]
        R.esi = (R.m.u32(((R.esi + R.eax * 4) | 0) >>> 0)) | 0; // 775020: mov esi, dword ptr [esi + eax*4]
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 775023: cmp esi, -1
        if (R.zf) { pc = 0x775066; continue; } // 775026: je 0x775066
        pc = 0x775028; continue;
      case 0x775028:
        R.push((R.edi >>> 0)); // 775028: push edi
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 775029: lea edi, [eax + eax*4]
        R.eax = (((R.eax + R.edi * 2) | 0)) | 0; // 77502c: lea eax, [eax + edi*2]
        R.edi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 77502f: mov edi, dword ptr [ecx + 4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 775032: lea eax, [eax + eax*4]
        R.m.w32(((R.edi + R.eax * 2 + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 775035: mov dword ptr [edi + eax*2 + 4], esi
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 775039: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 77503b: mov ecx, dword ptr [ecx + 8]
        R.edi = (R.pop()) | 0; // 77503e: pop edi
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, 0xffffffff); // 77503f: mov dword ptr [ecx + eax*4], 0xffffffff
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 775046: mov eax, dword ptr [0xb67a44]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 77504b: test eax, eax
        if (R.zf) { pc = 0x775066; continue; } // 77504d: je 0x775066
        pc = 0x77504f; continue;
      case 0x77504f:
        R.push(0x1); // 77504f: push 1
        R.push((R.edx >>> 0)); // 775051: push edx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 775052: call 0x53b3d0
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 775057: mov ecx, dword ptr [0xb67a44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 77505d: add esp, 4
        R.push((R.eax >>> 0)); // 775060: push eax
        R.call(0x6a3770, { n: 2, thisEcx: true, calleeClean: true }); // 775061: call 0x6a3770
        pc = 0x775066; continue;
      case 0x775066:
        R.esi = (R.pop()) | 0; // 775066: pop esi
        return R.ret(1); // 775067: ret 4
      default: throw new Error(`f_775000: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
