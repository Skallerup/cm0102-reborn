// 0x57e7e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 57d9d0=1tc, 5e8290=9, 684230=129t, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57e7e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57e7e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57e7e0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 57e7e0: sub esp, 0x204
        R.push((R.esi >>> 0)); // 57e7e6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57e7e7: mov esi, ecx
        R.push(0xffffffff); // 57e7e9: push -1
        R.call(0x57d9d0, { n: 1, thisEcx: true, calleeClean: true }); // 57e7eb: call 0x57d9d0
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 57e7f0: mov word ptr [esi + 0x3e], ax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57e7f4: movsx eax, ax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 57e7f7: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e7fe: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 57e800: lea edx, [eax + ecx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 57e803: lea eax, [eax + edx*2]
        R.push((R.eax >>> 0)); // 57e806: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57e807: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57e80c: add esp, 4
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 57e80f: mov dword ptr [esi + 0xb1], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57e815: test eax, eax
        if (!R.zf) { pc = 0x57e884; continue; } // 57e817: jne 0x57e884
        pc = 0x57e819; continue;
      case 0x57e819:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 57e819: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 57e81d: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 57e824: push ecx
        R.push((R.edx >>> 0)); // 57e825: push edx
        R.push((R.eax >>> 0)); // 57e826: push eax
        R.push((R.eax >>> 0)); // 57e827: push eax
        R.push(0x9c4674); // 57e828: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57e82d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57e832: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 57e835: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 57e839: lea ecx, [esp + 0x108]
        R.push(0x2d2); // 57e840: push 0x2d2
        R.push((R.eax >>> 0)); // 57e845: push eax
        R.push((R.ecx >>> 0)); // 57e846: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57e847: call 0x90d130
        R.push((R.eax >>> 0)); // 57e84c: push eax
        R.push(0x9870e8); // 57e84d: push 0x9870e8
        R.push(0xae24d0); // 57e852: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57e857: call 0x944c9f
        R.push(0x0); // 57e85c: push 0
        R.push(0xae24d0); // 57e85e: push 0xae24d0
        R.push(0x9870e0); // 57e863: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57e868: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57e86d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 57e870: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57e87a: xor eax, eax
        R.esi = (R.pop()) | 0; // 57e87c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 57e87d: add esp, 0x204
        return R.ret(0); // 57e883: ret 
      case 0x57e884:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57e884: mov ax, word ptr [esi + 0x3e]
        R.push((R.ebx >>> 0)); // 57e888: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 57e889: xor bl, bl
        R.edx = (((R.eax + -0x1) | 0)) | 0; // 57e88b: lea edx, [eax - 1]
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57e88e: mov byte ptr [esp + 8], bl
        { const p = BigInt(((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) * BigInt(((((R.edx >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = ((R.edx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 57e892: imul dx, word ptr [esi + 0x3c]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 57e897: test ax, ax
        R.m.w16(((R.esi + 0xa7) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 57e89a: mov word ptr [esi + 0xa7], dx
        if (R.cLE) { pc = 0x57e8d0; continue; } // 57e8a1: jle 0x57e8d0
        pc = 0x57e8a3; continue;
      case 0x57e8a3:
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e8a3: mov ecx, dword ptr [esi + 0xf7]
        R.push(0x0); // 57e8a9: push 0
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 57e8ab: movsx eax, bl
        R.push(0x0); // 57e8ae: push 0
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 57e8b0: mov edx, dword ptr [ecx + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 57e8b3: mov eax, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 57e8b7: push edx
        R.push((R.eax >>> 0)); // 57e8b8: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 57e8b9: mov ecx, esi
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 57e8bb: call 0x687430
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 57e8c0: inc bl
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 57e8c2: movsx cx, bl
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 57e8c6: cmp cx, word ptr [esi + 0x3e]
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57e8ca: mov byte ptr [esp + 8], bl
        if (R.cL) { pc = 0x57e8a3; continue; } // 57e8ce: jl 0x57e8a3
        pc = 0x57e8d0; continue;
      case 0x57e8d0:
        R.ecx = ((R.esi >>> 0)) | 0; // 57e8d0: mov ecx, esi
        R.call(0x684230, { n: 129, thisEcx: true, calleeClean: false }); // 57e8d2: call 0x684230
        R.ebx = (R.pop()) | 0; // 57e8d7: pop ebx
        R.eax = (0x1) | 0; // 57e8d8: mov eax, 1
        R.esi = (R.pop()) | 0; // 57e8dd: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 57e8de: add esp, 0x204
        return R.ret(0); // 57e8e4: ret 
      default: throw new Error(`f_57e7e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
