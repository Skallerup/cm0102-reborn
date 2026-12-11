// 0x4afbd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4afbd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4afbd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4afbd0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4afbd0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 4afbd6: push ebx
        R.push((R.esi >>> 0)); // 4afbd7: push esi
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 4afbd8: mov esi, dword ptr [esp + 0x210]
        R.push((R.edi >>> 0)); // 4afbdf: push edi
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 4afbe0: test si, si
        if (R.cL) { pc = 0x4afc64; continue; } // 4afbe3: jl 0x4afc64
        pc = 0x4afbe5; continue;
      case 0x4afbe5:
        R.ebx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 4afbe5: mov ebx, dword ptr [esp + 0x218]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 4afbec: cmp si, bx
        if (R.cL) { pc = 0x4afc64; continue; } // 4afbef: jl 0x4afc64
        pc = 0x4afbf1; continue;
      case 0x4afbf1:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1, 16); // 4afbf1: cmp bx, 1
        if (R.cL) { pc = 0x4afcc7; continue; } // 4afbf5: jl 0x4afcc7
        pc = 0x4afbfb; continue;
      case 0x4afbfb:
        R.edi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 4afbfb: mov edi, dword ptr [esp + 0x210]
        R.push(0x4b07d0); // 4afc02: push 0x4b07d0
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4afc07: movsx eax, si
        R.push(0x4); // 4afc0a: push 4
        R.push((R.eax >>> 0)); // 4afc0c: push eax
        R.push((R.edi >>> 0)); // 4afc0d: push edi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 4afc0e: call 0x945333
        R.eax = (((R.ebx + R.ebx * 2) | 0)) | 0; // 4afc13: lea eax, [ebx + ebx*2]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4afc16: add esp, 0x10
        R.sub(((R.eax >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 4afc19: cmp ax, si
        if (R.cLE) { pc = 0x4afc20; continue; } // 4afc1c: jle 0x4afc20
        pc = 0x4afc1e; continue;
      case 0x4afc1e:
        R.eax = ((R.esi >>> 0)) | 0; // 4afc1e: mov eax, esi
        pc = 0x4afc20; continue;
      case 0x4afc20:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 4afc20: test ax, ax
        if (R.cLE) { pc = 0x4afcc7; continue; } // 4afc23: jle 0x4afcc7
        pc = 0x4afc29; continue;
      case 0x4afc29:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4afc29: movsx esi, ax
        R.push((R.ebp >>> 0)); // 4afc2c: push ebp
        R.ebp = ((R.esi >>> 0)) | 0; // 4afc2d: mov ebp, esi
        pc = 0x4afc2f; continue;
      case 0x4afc2f:
        R.push((R.esi >>> 0)); // 4afc2f: push esi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4afc30: call 0x90cfc0
        R.push((R.esi >>> 0)); // 4afc35: push esi
        R.ebx = ((R.eax >>> 0)) | 0; // 4afc36: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4afc38: call 0x90cfc0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4afc3d: movsx eax, ax
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4afc40: movsx ecx, bx
        R.ebx = (R.m.u32(((R.edi + R.eax * 4) | 0) >>> 0)) | 0; // 4afc43: mov ebx, dword ptr [edi + eax*4]
        R.edx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 4afc46: mov edx, dword ptr [edi + ecx*4]
        R.eax = (((R.edi + R.eax * 4) | 0)) | 0; // 4afc49: lea eax, [edi + eax*4]
        R.ecx = (((R.edi + R.ecx * 4) | 0)) | 0; // 4afc4c: lea ecx, [edi + ecx*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4afc4f: add esp, 8
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 4afc52: dec ebp
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 4afc53: mov dword ptr [ecx], ebx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 4afc55: mov dword ptr [eax], edx
        if (!R.zf) { pc = 0x4afc2f; continue; } // 4afc57: jne 0x4afc2f
        pc = 0x4afc59; continue;
      case 0x4afc59:
        R.ebp = (R.pop()) | 0; // 4afc59: pop ebp
        R.edi = (R.pop()) | 0; // 4afc5a: pop edi
        R.esi = (R.pop()) | 0; // 4afc5b: pop esi
        R.ebx = (R.pop()) | 0; // 4afc5c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4afc5d: add esp, 0x200
        return R.ret(0); // 4afc63: ret 
      case 0x4afc64:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4afc64: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 4afc68: lea edx, [esp + 0x10c]
        R.push((R.ecx >>> 0)); // 4afc6f: push ecx
        R.push((R.edx >>> 0)); // 4afc70: push edx
        R.push(0x0); // 4afc71: push 0
        R.push(0x0); // 4afc73: push 0
        R.push(0x99ec20); // 4afc75: push 0x99ec20
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4afc7a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4afc7f: add esp, 0x14
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 4afc82: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 4afc86: lea ecx, [esp + 0x10c]
        R.push(0xf1); // 4afc8d: push 0xf1
        R.push((R.eax >>> 0)); // 4afc92: push eax
        R.push((R.ecx >>> 0)); // 4afc93: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4afc94: call 0x90d130
        R.push((R.eax >>> 0)); // 4afc99: push eax
        R.push(0x9870e8); // 4afc9a: push 0x9870e8
        R.push(0xae24d0); // 4afc9f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4afca4: call 0x944c9f
        R.push(0x0); // 4afca9: push 0
        R.push(0xae24d0); // 4afcab: push 0xae24d0
        R.push(0x9870e0); // 4afcb0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4afcb5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4afcba: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4afcbd: mov dword ptr [0xb67a34], 0
        pc = 0x4afcc7; continue;
      case 0x4afcc7:
        R.edi = (R.pop()) | 0; // 4afcc7: pop edi
        R.esi = (R.pop()) | 0; // 4afcc8: pop esi
        R.ebx = (R.pop()) | 0; // 4afcc9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4afcca: add esp, 0x200
        return R.ret(0); // 4afcd0: ret 
      default: throw new Error(`f_4afbd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
