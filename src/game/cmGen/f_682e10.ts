// 0x682e10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48e3e0=7tc, 5999a0=1tc, 5a0590=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_682e10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x682e10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x682e10:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 682e10: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 682e16: push ebx
        R.push((R.esi >>> 0)); // 682e17: push esi
        R.push((R.edi >>> 0)); // 682e18: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 682e19: mov edi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xe1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682e1b: mov al, byte ptr [edi + 0xe1]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 682e21: cmp al, 2
        if (R.zf) { pc = 0x682f58; continue; } // 682e23: je 0x682f58
        pc = 0x682e29; continue;
      case 0x682e29:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 682e29: cmp al, 3
        if (!R.zf) { pc = 0x682ebf; continue; } // 682e2b: jne 0x682ebf
        pc = 0x682e31; continue;
      case 0x682e31:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 682e31: mov eax, dword ptr [0xadadfc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 682e36: test eax, eax
        if (!R.zf) { pc = 0x682ea7; continue; } // 682e38: jne 0x682ea7
        pc = 0x682e3a; continue;
      case 0x682e3a:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 682e3a: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 682e3e: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 682e45: push eax
        R.push((R.ecx >>> 0)); // 682e46: push ecx
        R.push(0x0); // 682e47: push 0
        R.push(0x0); // 682e49: push 0
        R.push(0x9f15f4); // 682e4b: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 682e50: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 682e55: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 682e58: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 682e5c: lea eax, [esp + 0x110]
        R.push(0x1df); // 682e63: push 0x1df
        R.push((R.edx >>> 0)); // 682e68: push edx
        R.push((R.eax >>> 0)); // 682e69: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 682e6a: call 0x90d130
        R.push((R.eax >>> 0)); // 682e6f: push eax
        R.push(0x9870e8); // 682e70: push 0x9870e8
        R.push(0xae24d0); // 682e75: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 682e7a: call 0x944c9f
        R.push(0x0); // 682e7f: push 0
        R.push(0xae24d0); // 682e81: push 0xae24d0
        R.push(0x9870e0); // 682e86: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 682e8b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 682e90: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 682e93: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 682e9d: pop edi
        R.esi = (R.pop()) | 0; // 682e9e: pop esi
        R.ebx = (R.pop()) | 0; // 682e9f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 682ea0: add esp, 0x204
        return R.ret(0); // 682ea6: ret 
      case 0x682ea7:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 682ea7: mov ecx, dword ptr [edi + 4]
        R.push((R.edi >>> 0)); // 682eaa: push edi
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 682eab: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 682ead: mov ecx, dword ptr [eax + edx*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 682eb0: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x6c) | 0) >>> 0)); // 682eb2: call dword ptr [eax + 0x6c]
        R.edi = (R.pop()) | 0; // 682eb5: pop edi
        R.esi = (R.pop()) | 0; // 682eb6: pop esi
        R.ebx = (R.pop()) | 0; // 682eb7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 682eb8: add esp, 0x204
        return R.ret(0); // 682ebe: ret 
      case 0x682ebf:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 682ebf: mov cx, word ptr [edi + 0x3e]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 682ec3: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 682ec5: xor eax, eax
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 682ec7: test cx, cx
        if (R.cLE) { pc = 0x682ed6; continue; } // 682eca: jle 0x682ed6
        pc = 0x682ecc; continue;
      case 0x682ecc:
        R.eax = (((R.eax + R.edx + 0x1) | 0)) | 0; // 682ecc: lea eax, [eax + edx + 1]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 682ed0: inc edx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 682ed1: cmp dx, cx
        if (R.cL) { pc = 0x682ecc; continue; } // 682ed4: jl 0x682ecc
        pc = 0x682ed6; continue;
      case 0x682ed6:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682ed6: movsx esi, ax
        R.eax = (R.m.u32(((R.edi + 0x28) | 0) >>> 0)) | 0; // 682ed9: mov eax, dword ptr [edi + 0x28]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 682edc: xor ebx, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 682ede: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 682edf: idiv esi
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 682ee1: test cx, cx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 682ee4: mov dword ptr [esp + 0xc], eax
        if (R.cLE) { pc = 0x682f58; continue; } // 682ee8: jle 0x682f58
        pc = 0x682eea; continue;
      case 0x682eea:
        R.push((R.ebp >>> 0)); // 682eea: push ebp
        pc = 0x682eeb; continue;
      case 0x682eeb:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682eeb: movsx eax, bx
        R.esi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682eee: movsx esi, cx
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 682ef1: sub esi, eax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 682ef3: lea ecx, [eax*8]
        { const p = BigInt(((R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 682efa: imul esi, dword ptr [esp + 0x10]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 682eff: sub ecx, eax
        R.push((R.esi >>> 0)); // 682f01: push esi
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 682f02: lea edx, [eax + ecx*4]
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 682f05: lea ebp, [eax + edx*2]
        R.eax = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 682f08: mov eax, dword ptr [edi + 0xb1]
        R.ecx = (R.m.u32(((R.eax + R.ebp) | 0) >>> 0)) | 0; // 682f0e: mov ecx, dword ptr [eax + ebp]
        R.push((R.ecx >>> 0)); // 682f11: push ecx
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 682f12: mov ecx, dword ptr [0xae2a38]
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 682f18: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 682f1d: mov ecx, eax
        R.call(0x5999a0, { n: 1, thisEcx: true, calleeClean: true }); // 682f1f: call 0x5999a0
        R.sub((R.esi >>> 0), 0x3e8, 32); // 682f24: cmp esi, 0x3e8
        if (R.cLE) { pc = 0x682f4d; continue; } // 682f2a: jle 0x682f4d
        pc = 0x682f2c; continue;
      case 0x682f2c:
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 682f2c: mov dl, bl
        R.push(0xfffffffe); // 682f2e: push -2
        R.push(0x0); // 682f30: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 682f32: inc dl
        R.push(0x0); // 682f34: push 0
        R.eax = ((R.esi >>> 0)) | 0; // 682f36: mov eax, esi
        R.push((R.edx >>> 0)); // 682f38: push edx
        R.edx = R.eax < 0 ? -1 : 0; // 682f39: cdq 
        R.push((R.edx >>> 0)); // 682f3a: push edx
        R.push((R.eax >>> 0)); // 682f3b: push eax
        R.eax = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 682f3c: mov eax, dword ptr [edi + 0xb1]
        R.ecx = (R.m.u32(((R.eax + R.ebp) | 0) >>> 0)) | 0; // 682f42: mov ecx, dword ptr [eax + ebp]
        R.push((R.ecx >>> 0)); // 682f45: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 682f46: mov ecx, edi
        R.call(0x48e3e0, { n: 7, thisEcx: true, calleeClean: true }); // 682f48: call 0x48e3e0
        pc = 0x682f4d; continue;
      case 0x682f4d:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 682f4d: mov cx, word ptr [edi + 0x3e]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 682f51: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 682f52: cmp bx, cx
        if (R.cL) { pc = 0x682eeb; continue; } // 682f55: jl 0x682eeb
        pc = 0x682f57; continue;
      case 0x682f57:
        R.ebp = (R.pop()) | 0; // 682f57: pop ebp
        pc = 0x682f58; continue;
      case 0x682f58:
        R.edi = (R.pop()) | 0; // 682f58: pop edi
        R.esi = (R.pop()) | 0; // 682f59: pop esi
        R.ebx = (R.pop()) | 0; // 682f5a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 682f5b: add esp, 0x204
        return R.ret(0); // 682f61: ret 
      default: throw new Error(`f_682e10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
