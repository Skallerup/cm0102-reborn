// 0x933da0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9349a0=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_933da0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x933da0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x933da0:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 933da0: mov eax, dword ptr [esp + 0xc]
        R.push((R.ebx >>> 0)); // 933da4: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 933da5: mov ebx, dword ptr [esp + 0x2c]
        R.push((R.ebp >>> 0)); // 933da9: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 933daa: mov ebp, dword ptr [esp + 0x34]
        R.push((R.esi >>> 0)); // 933dae: push esi
        R.ecx = (((R.m.u16(((R.eax + R.ebx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 933daf: movsx ecx, word ptr [eax + ebx*2]
        R.eax = (((R.m.u16(((R.eax + R.ebp * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 933db3: movsx eax, word ptr [eax + ebp*2]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 933db7: sub eax, ecx
        R.push((R.edi >>> 0)); // 933db9: push edi
        if (R.sf) { pc = 0x933dc6; continue; } // 933dba: js 0x933dc6
        pc = 0x933dbc; continue;
      case 0x933dbc:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 933dbc: mov dword ptr [esp + 0x1c], 1
        pc = 0x933dd0; continue; // 933dc4: jmp 0x933dd0
      case 0x933dc6:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 933dc6: neg eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 933dc8: mov dword ptr [esp + 0x1c], 0
        pc = 0x933dd0; continue;
      case 0x933dd0:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 933dd0: mov edx, dword ptr [esp + 0x24]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 933dd4: mov edi, dword ptr [esp + 0x20]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 933dd8: mov esi, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 933ddc: push eax
        R.push(0x0); // 933ddd: push 0
        R.push((R.edx >>> 0)); // 933ddf: push edx
        R.push((R.edi >>> 0)); // 933de0: push edi
        R.push((R.esi >>> 0)); // 933de1: push esi
        R.call(0x9349a0, { n: 5, thisEcx: false, calleeClean: false }); // 933de2: call 0x9349a0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 933de7: add esp, 0x14
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 933dea: test ax, ax
        if (R.cL) { pc = 0x933e15; continue; } // 933ded: jl 0x933e15
        pc = 0x933def; continue;
      case 0x933def:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 933def: mov ecx, dword ptr [esp + 0x1c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 933df3: test ecx, ecx
        R.ecx = (0x934960) | 0; // 933df5: mov ecx, 0x934960
        if (!R.zf) { pc = 0x933e01; continue; } // 933dfa: jne 0x933e01
        pc = 0x933dfc; continue;
      case 0x933dfc:
        R.ecx = (0x934960) | 0; // 933dfc: mov ecx, 0x934960
        pc = 0x933e01; continue;
      case 0x933e01:
        R.push((R.edi >>> 0)); // 933e01: push edi
        R.push((R.ebp >>> 0)); // 933e02: push ebp
        R.push((R.ebx >>> 0)); // 933e03: push ebx
        R.push((R.eax >>> 0)); // 933e04: push eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 933e05: mov eax, dword ptr [esp + 0x28]
        R.push((R.eax >>> 0)); // 933e09: push eax
        R.push((R.esi >>> 0)); // 933e0a: push esi
        R.callInd((R.ecx >>> 0)); // 933e0b: call ecx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 933e0d: add esp, 0x18
        R.edi = (R.pop()) | 0; // 933e10: pop edi
        R.esi = (R.pop()) | 0; // 933e11: pop esi
        R.ebp = (R.pop()) | 0; // 933e12: pop ebp
        R.ebx = (R.pop()) | 0; // 933e13: pop ebx
        return R.ret(0); // 933e14: ret 
      case 0x933e15:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 933e15: test di, di
        R.eax = (0x9342c0) | 0; // 933e18: mov eax, 0x9342c0
        if (!R.zf) { pc = 0x933e24; continue; } // 933e1d: jne 0x933e24
        pc = 0x933e1f; continue;
      case 0x933e1f:
        R.eax = (0x934380) | 0; // 933e1f: mov eax, 0x934380
        pc = 0x933e24; continue;
      case 0x933e24:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 933e24: mov ecx, dword ptr [esp + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 933e28: mov edx, dword ptr [esp + 0x30]
        R.push((R.ebp >>> 0)); // 933e2c: push ebp
        R.push((R.ebx >>> 0)); // 933e2d: push ebx
        R.push((R.ecx >>> 0)); // 933e2e: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 933e2f: mov ecx, dword ptr [esp + 0x38]
        R.push((R.edx >>> 0)); // 933e33: push edx
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 933e34: mov edx, dword ptr [esp + 0x38]
        R.push((R.ecx >>> 0)); // 933e38: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 933e39: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.edx >>> 0)); // 933e3d: push edx
        R.push(0x1); // 933e3e: push 1
        R.push(0xffffffff); // 933e40: push -1
        R.push((R.ecx >>> 0)); // 933e42: push ecx
        R.push((R.esi >>> 0)); // 933e43: push esi
        R.callInd((R.eax >>> 0)); // 933e44: call eax
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 933e46: add esp, 0x28
        R.edi = (R.pop()) | 0; // 933e49: pop edi
        R.esi = (R.pop()) | 0; // 933e4a: pop esi
        R.ebp = (R.pop()) | 0; // 933e4b: pop ebp
        R.ebx = (R.pop()) | 0; // 933e4c: pop ebx
        return R.ret(0); // 933e4d: ret 
      default: throw new Error(`f_933da0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
