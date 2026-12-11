// 0x774f90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54c5b0=2tc, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_774f90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x774f90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x774f90:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 774f90: sub esp, 8
        R.push((R.esi >>> 0)); // 774f93: push esi
        R.push((R.edi >>> 0)); // 774f94: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 774f95: mov edi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 774f97: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 774f99: test eax, eax
        if (R.zf) { pc = 0x774ff3; continue; } // 774f9b: je 0x774ff3
        pc = 0x774f9d; continue;
      case 0x774f9d:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 774f9d: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 774fa0: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 774fa3: mov ecx, dword ptr [edi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 774fa5: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 774faa: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 774fac: test esi, esi
        if (R.zf) { pc = 0x774ff3; continue; } // 774fae: je 0x774ff3
        pc = 0x774fb0; continue;
      case 0x774fb0:
        R.push((R.ebx >>> 0)); // 774fb0: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 774fb1: mov ebx, dword ptr [esp + 0x1c]
        R.push((R.ebp >>> 0)); // 774fb5: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 774fb6: mov ebp, dword ptr [esp + 0x1c]
        pc = 0x774fba; continue;
      case 0x774fba:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 774fba: mov edx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 774fbd: mov eax, dword ptr [ebx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 774fbf: cmp edx, eax
        if (!R.zf) { pc = 0x774fe4; continue; } // 774fc1: jne 0x774fe4
        pc = 0x774fc3; continue;
      case 0x774fc3:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 774fc3: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 774fc5: mov ecx, dword ptr [ebp]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 774fc8: cmp eax, ecx
        if (!R.zf) { pc = 0x774fe4; continue; } // 774fca: jne 0x774fe4
        pc = 0x774fcc; continue;
      case 0x774fcc:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 774fcc: lea ecx, [esp + 0x10]
        R.push(0x1); // 774fd0: push 1
        R.push((R.ecx >>> 0)); // 774fd2: push ecx
        R.ecx = (0xae2c90) | 0; // 774fd3: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 774fd8: call 0x54c5b0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 774fdd: mov dx, word ptr [eax]
        R.m.w16(((R.esi + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 774fe0: mov word ptr [esi + 0x10], dx
        pc = 0x774fe4; continue;
      case 0x774fe4:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 774fe4: mov ecx, dword ptr [edi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 774fe6: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 774feb: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 774fed: test esi, esi
        if (!R.zf) { pc = 0x774fba; continue; } // 774fef: jne 0x774fba
        pc = 0x774ff1; continue;
      case 0x774ff1:
        R.ebp = (R.pop()) | 0; // 774ff1: pop ebp
        R.ebx = (R.pop()) | 0; // 774ff2: pop ebx
        pc = 0x774ff3; continue;
      case 0x774ff3:
        R.edi = (R.pop()) | 0; // 774ff3: pop edi
        R.esi = (R.pop()) | 0; // 774ff4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 774ff5: add esp, 8
        return R.ret(2); // 774ff8: ret 8
      default: throw new Error(`f_774f90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
