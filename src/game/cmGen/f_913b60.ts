// 0x913b60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 51c800=1tc, 522e00=15tc, 5e8290=9, 6826d0=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_913b60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x913b60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x913b60:
        R.eax = (0) | 0; // 913b60: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 913b66: push -1
        R.push(0x9657de); // 913b68: push 0x9657de
        R.push((R.eax >>> 0)); // 913b6d: push eax
        /* fs */ // 913b6e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 913b75: sub esp, 0x40c
        R.push((R.esi >>> 0)); // 913b7b: push esi
        R.push((R.edi >>> 0)); // 913b7c: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 913b7d: mov esi, ecx
        R.push(0x8); // 913b7f: push 8
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 913b81: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 913b86: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 913b88: add esp, 4
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 913b8b: test edi, edi
        if (!R.zf) { pc = 0x913bc1; continue; } // 913b8d: jne 0x913bc1
        pc = 0x913b8f; continue;
      case 0x913b8f:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 913b8f: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x214) | 0)) | 0; // 913b93: lea ecx, [esp + 0x214]
        R.push((R.eax >>> 0)); // 913b9a: push eax
        R.push((R.ecx >>> 0)); // 913b9b: push ecx
        R.push((R.edi >>> 0)); // 913b9c: push edi
        R.push((R.edi >>> 0)); // 913b9d: push edi
        R.push(0xad4680); // 913b9e: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 913ba3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 913ba8: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 913bab: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x214) | 0)) | 0; // 913baf: lea eax, [esp + 0x214]
        R.push(0x552); // 913bb6: push 0x552
        R.push((R.edx >>> 0)); // 913bbb: push edx
        pc = 0x913ce0; continue; // 913bbc: jmp 0x913ce0
      case 0x913bc1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xee) | 0) >>> 0)) & 0xff) << 0)) | 0; // 913bc1: mov al, byte ptr [esi + 0xee]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 913bc7: test al, al
        if (!R.zf) { pc = 0x913bf0; continue; } // 913bc9: jne 0x913bf0
        pc = 0x913bcb; continue;
      case 0x913bcb:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 913bcb: mov ecx, dword ptr [esi + 0xc]
        R.push(0x2); // 913bce: push 2
        R.ecx = (R.m.u32(((R.ecx + 0x24) | 0) >>> 0)) | 0; // 913bd0: mov ecx, dword ptr [ecx + 0x24]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 913bd3: call 0x6826d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 913bd8: mov edx, dword ptr [eax]
        R.push(0x2); // 913bda: push 2
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 913bdc: mov dword ptr [edi], edx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 913bde: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 913be1: mov ecx, dword ptr [eax + 0x28]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 913be4: call 0x6826d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 913be9: mov ecx, dword ptr [eax]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 913beb: mov dword ptr [edi + 4], ecx
        pc = 0x913c13; continue; // 913bee: jmp 0x913c13
      case 0x913bf0:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 913bf0: mov edx, dword ptr [esi + 0xc]
        R.push(0x1); // 913bf3: push 1
        R.ecx = (R.m.u32(((R.edx + 0x24) | 0) >>> 0)) | 0; // 913bf5: mov ecx, dword ptr [edx + 0x24]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 913bf8: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 913bfd: mov eax, dword ptr [eax]
        R.push(0x1); // 913bff: push 1
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 913c01: mov dword ptr [edi], eax
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 913c03: mov ecx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.ecx + 0x28) | 0) >>> 0)) | 0; // 913c06: mov ecx, dword ptr [ecx + 0x28]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 913c09: call 0x6826d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 913c0e: mov edx, dword ptr [eax]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 913c10: mov dword ptr [edi + 4], edx
        pc = 0x913c13; continue;
      case 0x913c13:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 913c13: mov eax, dword ptr [esi]
        R.push((R.ebp >>> 0)); // 913c15: push ebp
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 913c16: lea ecx, [esp + 0x10]
        R.push(0x0); // 913c1a: push 0
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 913c1c: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 913c20: push ecx
        R.push((R.edx >>> 0)); // 913c21: push edx
        R.push(0xb); // 913c22: push 0xb
        R.ecx = ((R.esi >>> 0)) | 0; // 913c24: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 913c26: call dword ptr [eax + 0x3c]
        R.push(0xb2); // 913c29: push 0xb2
        R.ebp = ((R.eax >>> 0)) | 0; // 913c2e: mov ebp, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 913c30: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 913c35: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 913c38: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 913c3c: test eax, eax
        R.m.w32(((R.esp + 0x420) | 0) >>> 0, 0x0); // 913c3e: mov dword ptr [esp + 0x420], 0
        if (R.zf) { pc = 0x913c7a; continue; } // 913c49: je 0x913c7a
        pc = 0x913c4b; continue;
      case 0x913c4b:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 913c4b: mov ecx, dword ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 913c4f: mov dx, word ptr [esi + 0x40]
        R.push(0x0); // 913c53: push 0
        R.push(0x0); // 913c55: push 0
        R.push(0x0); // 913c57: push 0
        R.push(0x0); // 913c59: push 0
        R.push(0x14); // 913c5b: push 0x14
        R.push((R.ecx >>> 0)); // 913c5d: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 913c5e: mov ecx, dword ptr [esi + 4]
        R.push(0x4); // 913c61: push 4
        R.push(0xb); // 913c63: push 0xb
        R.push((R.edx >>> 0)); // 913c65: push edx
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 913c66: mov edx, dword ptr [esp + 0x30]
        R.push((R.ebp >>> 0)); // 913c6a: push ebp
        R.push((R.ecx >>> 0)); // 913c6b: push ecx
        R.push((R.edx >>> 0)); // 913c6c: push edx
        R.push((R.edi >>> 0)); // 913c6d: push edi
        R.push(0x2); // 913c6e: push 2
        R.push((R.esi >>> 0)); // 913c70: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 913c71: mov ecx, eax
        R.call(0x522e00, { n: 15, thisEcx: true, calleeClean: true }); // 913c73: call 0x522e00
        pc = 0x913c7c; continue; // 913c78: jmp 0x913c7c
      case 0x913c7a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 913c7a: xor eax, eax
        pc = 0x913c7c; continue;
      case 0x913c7c:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 913c7c: mov ecx, dword ptr [esi + 0xc]
        R.push((R.edi >>> 0)); // 913c7f: push edi
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0xffffffff); // 913c80: mov dword ptr [esp + 0x424], 0xffffffff
        R.m.w32(((R.ecx + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 913c8b: mov dword ptr [ecx + 0x2c], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 913c8e: call 0x9452ca
        R.push((R.ebp >>> 0)); // 913c93: push ebp
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 913c94: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 913c99: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 913c9c: add esp, 8
        R.ecx = (R.m.u32(((R.edx + 0x2c) | 0) >>> 0)) | 0; // 913c9f: mov ecx, dword ptr [edx + 0x2c]
        R.ebp = (R.pop()) | 0; // 913ca2: pop ebp
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 913ca3: test ecx, ecx
        if (!R.zf) { pc = 0x913d2b; continue; } // 913ca5: jne 0x913d2b
        pc = 0x913cab; continue;
      case 0x913cab:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 913cab: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x314) | 0)) | 0; // 913cb2: lea ecx, [esp + 0x314]
        R.push((R.eax >>> 0)); // 913cb9: push eax
        R.push((R.ecx >>> 0)); // 913cba: push ecx
        R.push(0x0); // 913cbb: push 0
        R.push(0x0); // 913cbd: push 0
        R.push(0xad4680); // 913cbf: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 913cc4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 913cc9: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 913ccc: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x314) | 0)) | 0; // 913cd3: lea eax, [esp + 0x314]
        R.push(0x572); // 913cda: push 0x572
        R.push((R.edx >>> 0)); // 913cdf: push edx
        pc = 0x913ce0; continue;
      case 0x913ce0:
        R.push((R.eax >>> 0)); // 913ce0: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 913ce1: call 0x90d130
        R.push((R.eax >>> 0)); // 913ce6: push eax
        R.push(0x9870e8); // 913ce7: push 0x9870e8
        R.push(0xae24d0); // 913cec: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 913cf1: call 0x944c9f
        R.push(0x0); // 913cf6: push 0
        R.push(0xae24d0); // 913cf8: push 0xae24d0
        R.push(0x9870e0); // 913cfd: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 913d02: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 913d07: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 913d0a: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 913d14: pop edi
        R.esi = (R.pop()) | 0; // 913d15: pop esi
        R.ecx = (R.m.u32(((R.esp + 0x40c) | 0) >>> 0)) | 0; // 913d16: mov ecx, dword ptr [esp + 0x40c]
        /* fs */ // 913d1d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 913d24: add esp, 0x418
        return R.ret(0); // 913d2a: ret 
      case 0x913d2b:
        R.push(0x0); // 913d2b: push 0
        R.call(0x51c800, { n: 1, thisEcx: true, calleeClean: true }); // 913d2d: call 0x51c800
        R.ecx = (R.m.u32(((R.esp + 0x414) | 0) >>> 0)) | 0; // 913d32: mov ecx, dword ptr [esp + 0x414]
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xb); // 913d39: mov dword ptr [esi + 0x30], 0xb
        R.edi = (R.pop()) | 0; // 913d40: pop edi
        R.esi = (R.pop()) | 0; // 913d41: pop esi
        /* fs */ // 913d42: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 913d49: add esp, 0x418
        return R.ret(0); // 913d4f: ret 
      default: throw new Error(`f_913b60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
