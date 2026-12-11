// 0x838d10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 7ffe40=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_838d10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x838d10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x838d10:
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 838d10: mov eax, dword ptr [0xae23bc]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 838d15: sub esp, 0x200
        R.push((R.esi >>> 0)); // 838d1b: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 838d1c: xor esi, esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 838d1e: cmp eax, esi
        if (!R.zf) { pc = 0x838d88; continue; } // 838d20: jne 0x838d88
        pc = 0x838d22; continue;
      case 0x838d22:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 838d22: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 838d26: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 838d2d: push eax
        R.push((R.ecx >>> 0)); // 838d2e: push ecx
        R.push((R.esi >>> 0)); // 838d2f: push esi
        R.push((R.esi >>> 0)); // 838d30: push esi
        R.push(0xa801dc); // 838d31: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 838d36: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 838d3b: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 838d3e: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 838d42: lea eax, [esp + 0x104]
        R.push(0x39d8); // 838d49: push 0x39d8
        R.push((R.edx >>> 0)); // 838d4e: push edx
        R.push((R.eax >>> 0)); // 838d4f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 838d50: call 0x90d130
        R.push((R.eax >>> 0)); // 838d55: push eax
        R.push(0x9870e8); // 838d56: push 0x9870e8
        R.push(0xae24d0); // 838d5b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 838d60: call 0x944c9f
        R.push((R.esi >>> 0)); // 838d65: push esi
        R.push(0xae24d0); // 838d66: push 0xae24d0
        R.push(0x9870e0); // 838d6b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 838d70: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 838d75: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 838d78: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 838d7e: xor eax, eax
        R.esi = (R.pop()) | 0; // 838d80: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 838d81: add esp, 0x200
        return R.ret(0); // 838d87: ret 
      case 0x838d88:
        R.push((R.ebp >>> 0)); // 838d88: push ebp
        R.push((R.edi >>> 0)); // 838d89: push edi
        R.edi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 838d8a: mov edi, dword ptr [esp + 0x210]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 838d91: xor ebp, ebp
        pc = 0x838d93; continue;
      case 0x838d93:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 838d93: mov eax, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 838d98: sub eax, esi
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 838d9a: dec eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 838d9b: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 838d9e: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 838da1: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 838da4: mov eax, dword ptr [0xae23bc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 838da9: mov cl, byte ptr [eax + edx*2 + 0x5f]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 838dad: lea eax, [eax + edx*2]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 838db0: cmp cl, 1
        if (!R.zf) { pc = 0x838dc9; continue; } // 838db3: jne 0x838dc9
        pc = 0x838db5; continue;
      case 0x838db5:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 838db5: test edi, edi
        if (R.zf) { pc = 0x838dc8; continue; } // 838db7: je 0x838dc8
        pc = 0x838db9; continue;
      case 0x838db9:
        R.push((R.eax >>> 0)); // 838db9: push eax
        R.ecx = (0xb74450) | 0; // 838dba: mov ecx, 0xb74450
        R.call(0x7ffe40, { n: 1, thisEcx: true, calleeClean: true }); // 838dbf: call 0x7ffe40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 838dc4: test eax, eax
        if (R.zf) { pc = 0x838dc9; continue; } // 838dc6: je 0x838dc9
        pc = 0x838dc8; continue;
      case 0x838dc8:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 838dc8: inc ebp
        pc = 0x838dc9; continue;
      case 0x838dc9:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 838dc9: inc esi
        R.sub((R.esi >>> 0), 0x10, 32); // 838dca: cmp esi, 0x10
        if (R.cL) { pc = 0x838d93; continue; } // 838dcd: jl 0x838d93
        pc = 0x838dcf; continue;
      case 0x838dcf:
        R.eax = ((R.ebp >>> 0)) | 0; // 838dcf: mov eax, ebp
        R.edi = (R.pop()) | 0; // 838dd1: pop edi
        R.ebp = (R.pop()) | 0; // 838dd2: pop ebp
        R.esi = (R.pop()) | 0; // 838dd3: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 838dd4: add esp, 0x200
        return R.ret(0); // 838dda: ret 
      default: throw new Error(`f_838d10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
