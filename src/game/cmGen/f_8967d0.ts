// 0x8967d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8982b0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8967d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8967d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8967d0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8967d0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8967d4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8967da: test eax, eax
        R.push((R.esi >>> 0)); // 8967dc: push esi
        R.push((R.edi >>> 0)); // 8967dd: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 8967de: mov esi, ecx
        if (!R.zf) { pc = 0x896817; continue; } // 8967e0: jne 0x896817
        pc = 0x8967e2; continue;
      case 0x8967e2:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 8967e2: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 8967e6: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 8967ed: push eax
        R.push((R.ecx >>> 0)); // 8967ee: push ecx
        R.push(0x0); // 8967ef: push 0
        R.push(0x0); // 8967f1: push 0
        R.push(0xa8b908); // 8967f3: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8967f8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8967fd: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 896800: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 896804: lea eax, [esp + 0x108]
        R.push(0x2a5); // 89680b: push 0x2a5
        R.push((R.edx >>> 0)); // 896810: push edx
        R.push((R.eax >>> 0)); // 896811: push eax
        pc = 0x8968a6; continue; // 896812: jmp 0x8968a6
      case 0x896817:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x210) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 896817: mov di, word ptr [esp + 0x210]
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 89681f: test di, di
        if (R.cL) { pc = 0x896876; continue; } // 896822: jl 0x896876
        pc = 0x896824; continue;
      case 0x896824:
        R.ecx = (R.m.u32(((R.esi + 0x5fd) | 0) >>> 0)) | 0; // 896824: mov ecx, dword ptr [esi + 0x5fd]
        R.edx = (R.m.u32(((R.esi + 0x5f5) | 0) >>> 0)) | 0; // 89682a: mov edx, dword ptr [esi + 0x5f5]
        R.ecx = (((R.ecx + R.edx + -0x1) | 0)) | 0; // 896830: lea ecx, [ecx + edx - 1]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 896834: movsx edx, di
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 896837: cmp edx, ecx
        if (!R.cLE) { pc = 0x896876; continue; } // 896839: jg 0x896876
        pc = 0x89683b; continue;
      case 0x89683b:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 89683b: mov ecx, dword ptr [esp + 0x214]
        R.push((R.ecx >>> 0)); // 896842: push ecx
        R.push((R.eax >>> 0)); // 896843: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 896844: mov ecx, esi
        R.call(0x8982b0, { n: 2, thisEcx: false, calleeClean: true }); // 896846: call 0x8982b0
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 89684b: cmp eax, -1
        if (R.zf) { pc = 0x8968d9; continue; } // 89684e: je 0x8968d9
        pc = 0x896854; continue;
      case 0x896854:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 896854: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 896857: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 89685a: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0x601) | 0) >>> 0)) | 0; // 89685c: mov eax, dword ptr [esi + 0x601]
        R.m.w16(((R.eax + R.edx) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 896862: mov word ptr [eax + edx], di
        R.edi = (R.pop()) | 0; // 896866: pop edi
        R.eax = (0x1) | 0; // 896867: mov eax, 1
        R.esi = (R.pop()) | 0; // 89686c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 89686d: add esp, 0x200
        return R.ret(3); // 896873: ret 0xc
      case 0x896876:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 896876: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 89687d: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 896881: push ecx
        R.push((R.edx >>> 0)); // 896882: push edx
        R.push(0x0); // 896883: push 0
        R.push(0x0); // 896885: push 0
        R.push(0xa8b908); // 896887: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 89688c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 896891: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 896894: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 89689b: lea ecx, [esp + 8]
        R.push(0x2ad); // 89689f: push 0x2ad
        R.push((R.eax >>> 0)); // 8968a4: push eax
        R.push((R.ecx >>> 0)); // 8968a5: push ecx
        pc = 0x8968a6; continue;
      case 0x8968a6:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8968a6: call 0x90d130
        R.push((R.eax >>> 0)); // 8968ab: push eax
        R.push(0x9870e8); // 8968ac: push 0x9870e8
        R.push(0xae24d0); // 8968b1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8968b6: call 0x944c9f
        R.push(0x0); // 8968bb: push 0
        R.push(0xae24d0); // 8968bd: push 0xae24d0
        R.push(0x9870e0); // 8968c2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8968c7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8968cc: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8968cf: mov dword ptr [0xb67a34], 0
        pc = 0x8968d9; continue;
      case 0x8968d9:
        R.edi = (R.pop()) | 0; // 8968d9: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8968da: xor eax, eax
        R.esi = (R.pop()) | 0; // 8968dc: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8968dd: add esp, 0x200
        return R.ret(3); // 8968e3: ret 0xc
      default: throw new Error(`f_8967d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
