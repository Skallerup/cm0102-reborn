// 0x687a20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_687a20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x687a20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x687a20:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 687a20: sub esp, 0x200
        R.push((R.esi >>> 0)); // 687a26: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 687a27: mov esi, ecx
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 687a29: movsx eax, word ptr [esi + 0x3e]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 687a2d: shl eax, 2
        R.push((R.eax >>> 0)); // 687a30: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 687a31: call 0x944e46
        R.edx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 687a36: mov edx, dword ptr [esp + 0x20c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 687a3d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 687a40: test eax, eax
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 687a42: mov dword ptr [edx], eax
        if (!R.zf) { pc = 0x687abd; continue; } // 687a44: jne 0x687abd
        pc = 0x687a46; continue;
      case 0x687a46:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 687a46: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 687a4a: lea edx, [esp + 0x104]
        R.push((R.ecx >>> 0)); // 687a51: push ecx
        R.push((R.edx >>> 0)); // 687a52: push edx
        R.push((R.eax >>> 0)); // 687a53: push eax
        R.push((R.eax >>> 0)); // 687a54: push eax
        R.push(0x9f15f4); // 687a55: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 687a5a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687a5f: add esp, 0x14
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 687a62: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 687a66: lea ecx, [esp + 0x104]
        R.push(0x10cc); // 687a6d: push 0x10cc
        R.push((R.eax >>> 0)); // 687a72: push eax
        R.push((R.ecx >>> 0)); // 687a73: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 687a74: call 0x90d130
        R.push((R.eax >>> 0)); // 687a79: push eax
        R.push(0x9870e8); // 687a7a: push 0x9870e8
        R.push(0xae24d0); // 687a7f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 687a84: call 0x944c9f
        R.push(0x0); // 687a89: push 0
        R.push(0xae24d0); // 687a8b: push 0xae24d0
        R.push(0x9870e0); // 687a90: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 687a95: call 0x5e8290
        R.edx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 687a9a: mov edx, dword ptr [esp + 0x230]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 687aa1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 687aa4: mov dword ptr [0xb67a34], 0
        R.m.w16(((R.edx) | 0) >>> 0, 0x0); // 687aae: mov word ptr [edx], 0
        R.esi = (R.pop()) | 0; // 687ab3: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 687ab4: add esp, 0x200
        return R.ret(2); // 687aba: ret 8
      case 0x687abd:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 687abd: xor ecx, ecx
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 687abf: cmp word ptr [esi + 0x3e], cx
        if (R.cLE) { pc = 0x687af3; continue; } // 687ac3: jle 0x687af3
        pc = 0x687ac5; continue;
      case 0x687ac5:
        R.push((R.ebx >>> 0)); // 687ac5: push ebx
        R.push((R.ebp >>> 0)); // 687ac6: push ebp
        R.push((R.edi >>> 0)); // 687ac7: push edi
        pc = 0x687ac8; continue;
      case 0x687ac8:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 687ac8: movsx eax, cx
        R.ebx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 687acb: mov ebx, dword ptr [esi + 0xb1]
        R.ebp = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 687ad1: mov ebp, dword ptr [edx]
        R.edi = (((R.eax * 8) | 0)) | 0; // 687ad3: lea edi, [eax*8]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 687ada: sub edi, eax
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 687adc: inc ecx
        R.edi = (((R.eax + R.edi * 4) | 0)) | 0; // 687add: lea edi, [eax + edi*4]
        R.edi = (((R.eax + R.edi * 2) | 0)) | 0; // 687ae0: lea edi, [eax + edi*2]
        R.edi = (R.m.u32(((R.edi + R.ebx) | 0) >>> 0)) | 0; // 687ae3: mov edi, dword ptr [edi + ebx]
        R.m.w32(((R.ebp + R.eax * 4) | 0) >>> 0, (R.edi >>> 0)); // 687ae6: mov dword ptr [ebp + eax*4], edi
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 687aea: cmp cx, word ptr [esi + 0x3e]
        if (R.cL) { pc = 0x687ac8; continue; } // 687aee: jl 0x687ac8
        pc = 0x687af0; continue;
      case 0x687af0:
        R.edi = (R.pop()) | 0; // 687af0: pop edi
        R.ebp = (R.pop()) | 0; // 687af1: pop ebp
        R.ebx = (R.pop()) | 0; // 687af2: pop ebx
        pc = 0x687af3; continue;
      case 0x687af3:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 687af3: mov ecx, dword ptr [esp + 0x20c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 687afa: mov ax, word ptr [esi + 0x3e]
        R.esi = (R.pop()) | 0; // 687afe: pop esi
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 687aff: mov word ptr [ecx], ax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 687b02: add esp, 0x200
        return R.ret(2); // 687b08: ret 8
      default: throw new Error(`f_687a20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
