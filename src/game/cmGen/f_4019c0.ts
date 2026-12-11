// 0x4019c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=129t, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4019c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4019c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4019c0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 4019c0: sub esp, 0x204
        R.push((R.esi >>> 0)); // 4019c6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4019c7: mov esi, ecx
        R.push(0xec); // 4019c9: push 0xec
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x4); // 4019ce: mov word ptr [esi + 0x3e], 4
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 4019d4: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4019d9: add esp, 4
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 4019dc: mov dword ptr [esi + 0xb1], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4019e2: test eax, eax
        if (!R.zf) { pc = 0x401a53; continue; } // 4019e4: jne 0x401a53
        pc = 0x4019e6; continue;
      case 0x4019e6:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 4019e6: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 4019ea: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 4019f1: push eax
        R.push((R.ecx >>> 0)); // 4019f2: push ecx
        R.push(0x0); // 4019f3: push 0
        R.push(0x0); // 4019f5: push 0
        R.push(0x9870f8); // 4019f7: push 0x9870f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4019fc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 401a01: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 401a04: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 401a08: lea eax, [esp + 0x108]
        R.push(0x1f1); // 401a0f: push 0x1f1
        R.push((R.edx >>> 0)); // 401a14: push edx
        R.push((R.eax >>> 0)); // 401a15: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 401a16: call 0x90d130
        R.push((R.eax >>> 0)); // 401a1b: push eax
        R.push(0x9870e8); // 401a1c: push 0x9870e8
        R.push(0xae24d0); // 401a21: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 401a26: call 0x944c9f
        R.push(0x0); // 401a2b: push 0
        R.push(0xae24d0); // 401a2d: push 0xae24d0
        R.push(0x9870e0); // 401a32: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 401a37: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 401a3c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 401a3f: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 401a49: xor eax, eax
        R.esi = (R.pop()) | 0; // 401a4b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 401a4c: add esp, 0x204
        return R.ret(0); // 401a52: ret 
      case 0x401a53:
        R.push((R.ebx >>> 0)); // 401a53: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 401a54: xor bl, bl
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 0x0, 16); // 401a56: cmp word ptr [esi + 0x3e], 0
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 401a5b: mov byte ptr [esp + 8], bl
        if (R.cLE) { pc = 0x401a8e; continue; } // 401a5f: jle 0x401a8e
        pc = 0x401a61; continue;
      case 0x401a61:
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 401a61: mov edx, dword ptr [esi + 0xee]
        R.push(0x0); // 401a67: push 0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 401a69: movsx ecx, bl
        R.push(0x0); // 401a6c: push 0
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 401a6e: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 401a71: mov ecx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 401a75: push eax
        R.push((R.ecx >>> 0)); // 401a76: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 401a77: mov ecx, esi
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 401a79: call 0x687430
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 401a7e: inc bl
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 401a80: movsx dx, bl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 401a84: cmp dx, word ptr [esi + 0x3e]
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 401a88: mov byte ptr [esp + 8], bl
        if (R.cL) { pc = 0x401a61; continue; } // 401a8c: jl 0x401a61
        pc = 0x401a8e; continue;
      case 0x401a8e:
        R.ecx = ((R.esi >>> 0)) | 0; // 401a8e: mov ecx, esi
        R.call(0x684230, { n: 129, thisEcx: true, calleeClean: false }); // 401a90: call 0x684230
        R.ebx = (R.pop()) | 0; // 401a95: pop ebx
        R.eax = (0x1) | 0; // 401a96: mov eax, 1
        R.esi = (R.pop()) | 0; // 401a9b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 401a9c: add esp, 0x204
        return R.ret(0); // 401aa2: ret 
      default: throw new Error(`f_4019c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
