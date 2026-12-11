// 0x92fdf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc, 7690c0=6c, 769af0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92fdf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92fdf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92fdf0:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 92fdf0: sub esp, 0x10
        R.push((R.esi >>> 0)); // 92fdf3: push esi
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 92fdf4: mov esi, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 92fdf8: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 92fdf9: mov edi, ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92fdfb: mov ax, word ptr [esi + 2]
        R.ecx = ((R.eax >>> 0)) | 0; // 92fdff: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 92fe01: and ecx, 0xffff
        R.ecx = (R.sub((R.ecx >>> 0), 0x7ce, 32)) | 0; // 92fe07: sub ecx, 0x7ce
        R.ecx = (R.logic((R.ecx >>> 0) & 0x80000003, 32)) | 0; // 92fe0d: and ecx, 0x80000003
        if (!R.sf) { pc = 0x92fe1a; continue; } // 92fe13: jns 0x92fe1a
        pc = 0x92fe15; continue;
      case 0x92fe15:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 92fe15: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xfffffffc, 32)) | 0; // 92fe16: or ecx, 0xfffffffc
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 92fe19: inc ecx
        pc = 0x92fe1a; continue;
      case 0x92fe1a:
        if (!R.zf) { pc = 0x92fe77; continue; } // 92fe1a: jne 0x92fe77
        pc = 0x92fe1c; continue;
      case 0x92fe1c:
        R.push(0x0); // 92fe1c: push 0
        R.push((R.eax >>> 0)); // 92fe1e: push eax
        R.push(0x6); // 92fe1f: push 6
        R.push(0xd); // 92fe21: push 0xd
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 92fe23: lea ecx, [esp + 0x20]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 92fe27: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92fe2c: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 92fe2e: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 92fe31: mov dword ptr [esp + 8], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92fe35: mov ax, word ptr [esp + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2) | 0) >>> 0), 16); // 92fe3a: cmp ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 92fe3e: mov dword ptr [esp + 0xc], edx
        if (!R.zf) { pc = 0x92fe77; continue; } // 92fe42: jne 0x92fe77
        pc = 0x92fe44; continue;
      case 0x92fe44:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 92fe44: cmp cx, word ptr [esi]
        if (!R.zf) { pc = 0x92fe77; continue; } // 92fe47: jne 0x92fe77
        pc = 0x92fe49; continue;
      case 0x92fe49:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 92fe49: mov ecx, dword ptr [edi + 4]
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 92fe4c: mov eax, dword ptr [0x9cf79c]
        R.push(0x2); // 92fe51: push 2
        R.push(0x0); // 92fe53: push 0
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 92fe55: mov edx, dword ptr [ecx]
        R.push(0xffffffff); // 92fe57: push -1
        R.push((R.edx >>> 0)); // 92fe59: push edx
        R.push((R.esi >>> 0)); // 92fe5a: push esi
        R.push((R.eax >>> 0)); // 92fe5b: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 92fe5c: mov ecx, edi
        R.call(0x7690c0, { n: 6, thisEcx: false, calleeClean: true }); // 92fe5e: call 0x7690c0
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 92fe63: mov ecx, dword ptr [edi + 4]
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 92fe66: mov eax, dword ptr [0x9cf79c]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 92fe6b: mov edx, dword ptr [ecx + 4]
        R.ecx = ((R.edi >>> 0)) | 0; // 92fe6e: mov ecx, edi
        R.push((R.edx >>> 0)); // 92fe70: push edx
        R.push((R.eax >>> 0)); // 92fe71: push eax
        R.call(0x769af0, { n: 2, thisEcx: false, calleeClean: true }); // 92fe72: call 0x769af0
        pc = 0x92fe77; continue;
      case 0x92fe77:
        R.edi = (R.pop()) | 0; // 92fe77: pop edi
        R.esi = (R.pop()) | 0; // 92fe78: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 92fe79: add esp, 0x10
        return R.ret(1); // 92fe7c: ret 4
      default: throw new Error(`f_92fdf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
