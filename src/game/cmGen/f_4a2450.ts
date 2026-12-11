// 0x4a2450 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4ad9c0=4, 77bbe0=2tc, 786860=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a2450(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a2450;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4a2450:
        R.eax = (0) | 0; // 4a2450: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 4a2456: push -1
        R.push(0x95672b); // 4a2458: push 0x95672b
        R.push((R.eax >>> 0)); // 4a245d: push eax
        /* fs */ // 4a245e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 4a2465: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 4a246b: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4a246c: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x562) | 0) >>> 0)) | 0; // 4a246e: mov eax, dword ptr [esi + 0x562]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a2474: test eax, eax
        if (!R.zf) { pc = 0x4a2490; continue; } // 4a2476: jne 0x4a2490
        pc = 0x4a2478; continue;
      case 0x4a2478:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a2478: xor eax, eax
        R.esi = (R.pop()) | 0; // 4a247a: pop esi
        R.ecx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 4a247b: mov ecx, dword ptr [esp + 0xe0]
        /* fs */ // 4a2482: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 4a2489: add esp, 0xec
        return R.ret(0); // 4a248f: ret 
      case 0x4a2490:
        R.push((R.ebx >>> 0)); // 4a2490: push ebx
        R.push((R.edi >>> 0)); // 4a2491: push edi
        R.edi = (0x1) | 0; // 4a2492: mov edi, 1
        R.ebx = (((R.esi + 0x50a) | 0)) | 0; // 4a2497: lea ebx, [esi + 0x50a]
        pc = 0x4a249d; continue;
      case 0x4a249d:
        R.sub(R.m.u32(((R.ebx) | 0) >>> 0), 0x0, 32); // 4a249d: cmp dword ptr [ebx], 0
        if (R.zf) { pc = 0x4a2506; continue; } // 4a24a0: je 0x4a2506
        pc = 0x4a24a2; continue;
      case 0x4a24a2:
        R.push(0x0); // 4a24a2: push 0
        R.push(0x3e9); // 4a24a4: push 0x3e9
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4a24a9: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 4a24ad: call 0x77bbe0
        R.edx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a24b2: mov edx, dword ptr [esi + 0x502]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 4a24b8: lea eax, [esp + 0xc]
        R.push((R.eax >>> 0)); // 4a24bc: push eax
        R.ecx = (((R.esi + 0x26) | 0)) | 0; // 4a24bd: lea ecx, [esi + 0x26]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 4a24c0: mov eax, dword ptr [edx + 4]
        R.push((R.edi >>> 0)); // 4a24c3: push edi
        R.push((R.ecx >>> 0)); // 4a24c4: push ecx
        R.m.w32(((R.esp + 0x100) | 0) >>> 0, 0x0); // 4a24c5: mov dword ptr [esp + 0x100], 0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4a24d0: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 4a24d2: push ecx
        R.call(0x4ad9c0, { n: 4, thisEcx: false, calleeClean: false }); // 4a24d3: call 0x4ad9c0
        R.edx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a24d8: mov edx, dword ptr [esi + 0x502]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4a24de: add esp, 0x10
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4a24e1: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 4a24e5: mov eax, dword ptr [edx + 4]
        R.push((R.eax >>> 0)); // 4a24e8: push eax
        R.push((R.ecx >>> 0)); // 4a24e9: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4a24ea: mov ecx, dword ptr [0xb7431c]
        R.call(0x786860, { n: 2, thisEcx: false, calleeClean: true }); // 4a24f0: call 0x786860
        R.m.w32(((R.ebx) | 0) >>> 0, 0x0); // 4a24f5: mov dword ptr [ebx], 0
        R.m.w32(((R.esp + 0xf4) | 0) >>> 0, 0xffffffff); // 4a24fb: mov dword ptr [esp + 0xf4], 0xffffffff
        pc = 0x4a2506; continue;
      case 0x4a2506:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 4a2506: inc edi
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 4a2507: add ebx, 4
        R.sub((R.edi >>> 0), 0x16, 32); // 4a250a: cmp edi, 0x16
        if (R.cLE) { pc = 0x4a249d; continue; } // 4a250d: jle 0x4a249d
        pc = 0x4a250f; continue;
      case 0x4a250f:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 4a250f: mov ecx, dword ptr [esp + 0xec]
        R.edi = (R.pop()) | 0; // 4a2516: pop edi
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, 0x0); // 4a2517: mov dword ptr [esi + 0x562], 0
        R.ebx = (R.pop()) | 0; // 4a2521: pop ebx
        R.eax = (0x1) | 0; // 4a2522: mov eax, 1
        R.esi = (R.pop()) | 0; // 4a2527: pop esi
        /* fs */ // 4a2528: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 4a252f: add esp, 0xec
        return R.ret(0); // 4a2535: ret 
      default: throw new Error(`f_4a2450: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
