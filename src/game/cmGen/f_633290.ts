// 0x633290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 51a150=2tc, 9058b0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_633290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x633290;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x633290:
        R.push((R.esi >>> 0)); // 633290: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 633291: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 633295: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 633296: mov edi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 633298: mov al, byte ptr [esi + 0x47]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 63329b: cmp al, 0xff
        if (R.zf) { pc = 0x6332a4; continue; } // 63329d: je 0x6332a4
        pc = 0x63329f; continue;
      case 0x63329f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 63329f: mov cl, byte ptr [esi + 0x48]
        pc = 0x6332aa; continue; // 6332a2: jmp 0x6332aa
      case 0x6332a4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6332a4: mov al, byte ptr [esi + 0x43]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6332a7: mov cl, byte ptr [esi + 0x44]
        pc = 0x6332aa; continue;
      case 0x6332aa:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6332aa: cmp al, cl
        if (R.cLE) { pc = 0x6332b5; continue; } // 6332ac: jle 0x6332b5
        pc = 0x6332ae; continue;
      case 0x6332ae:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6332ae: mov eax, dword ptr [esi + 0x1c]
        R.push(0x2); // 6332b1: push 2
        pc = 0x6332db; continue; // 6332b3: jmp 0x6332db
      case 0x6332b5:
        if (!R.cL) { pc = 0x6332c2; continue; } // 6332b5: jge 0x6332c2
        pc = 0x6332b7; continue;
      case 0x6332b7:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6332b7: mov edx, dword ptr [esi + 0x20]
        R.push(0x2); // 6332ba: push 2
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 6332bc: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 6332bf: push eax
        pc = 0x6332df; continue; // 6332c0: jmp 0x6332df
      case 0x6332c2:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6332c2: mov ecx, dword ptr [esi + 0x1c]
        R.push(0x1); // 6332c5: push 1
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6332c7: mov edx, dword ptr [ecx + 0x53]
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 6332ca: mov ecx, dword ptr [0xde1f58]
        R.push((R.edx >>> 0)); // 6332d0: push edx
        R.call(0x9058b0, { n: 2, thisEcx: true, calleeClean: true }); // 6332d1: call 0x9058b0
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6332d6: mov eax, dword ptr [esi + 0x20]
        R.push(0x1); // 6332d9: push 1
        pc = 0x6332db; continue;
      case 0x6332db:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 6332db: mov ecx, dword ptr [eax + 0x53]
        R.push((R.ecx >>> 0)); // 6332de: push ecx
        pc = 0x6332df; continue;
      case 0x6332df:
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 6332df: mov ecx, dword ptr [0xde1f58]
        R.call(0x9058b0, { n: 2, thisEcx: true, calleeClean: true }); // 6332e5: call 0x9058b0
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6332ea: mov edx, dword ptr [esp + 0x10]
        R.ecx = ((R.edi >>> 0)) | 0; // 6332ee: mov ecx, edi
        R.push((R.edx >>> 0)); // 6332f0: push edx
        R.push((R.esi >>> 0)); // 6332f1: push esi
        R.call(0x51a150, { n: 2, thisEcx: true, calleeClean: true }); // 6332f2: call 0x51a150
        R.edi = (R.pop()) | 0; // 6332f7: pop edi
        R.esi = (R.pop()) | 0; // 6332f8: pop esi
        return R.ret(2); // 6332f9: ret 8
      default: throw new Error(`f_633290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
