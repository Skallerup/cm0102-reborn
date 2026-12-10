// 0x4cf560 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t, 68d1f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cf560(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cf560;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cf560:
        R.push((R.esi >>> 0)); // 4cf560: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4cf561: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 4cf563: mov eax, dword ptr [esi + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf566: test eax, eax
        if (R.zf) { pc = 0x4cf59b; continue; } // 4cf568: je 0x4cf59b
        pc = 0x4cf56a; continue;
      case 0x4cf56a:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 4cf56a: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 4cf56d: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 4cf570: mov ecx, dword ptr [esi + 0x38]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4cf573: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf578: test eax, eax
        if (R.zf) { pc = 0x4cf59b; continue; } // 4cf57a: je 0x4cf59b
        pc = 0x4cf57c; continue;
      case 0x4cf57c:
        R.push((R.edi >>> 0)); // 4cf57c: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4cf57d: mov edi, dword ptr [esp + 0xc]
        pc = 0x4cf581; continue;
      case 0x4cf581:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 4cf581: cmp dword ptr [eax], edi
        if (!R.zf) { pc = 0x4cf58e; continue; } // 4cf583: jne 0x4cf58e
        pc = 0x4cf585; continue;
      case 0x4cf585:
        R.ecx = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 4cf585: mov ecx, dword ptr [esi + 0x38]
        R.push((R.eax >>> 0)); // 4cf588: push eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 4cf589: call 0x68d1f0
        pc = 0x4cf58e; continue;
      case 0x4cf58e:
        R.ecx = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 4cf58e: mov ecx, dword ptr [esi + 0x38]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4cf591: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf596: test eax, eax
        if (!R.zf) { pc = 0x4cf581; continue; } // 4cf598: jne 0x4cf581
        pc = 0x4cf59a; continue;
      case 0x4cf59a:
        R.edi = (R.pop()) | 0; // 4cf59a: pop edi
        pc = 0x4cf59b; continue;
      case 0x4cf59b:
        R.esi = (R.pop()) | 0; // 4cf59b: pop esi
        return R.ret(1); // 4cf59c: ret 4
      default: throw new Error(`f_4cf560: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
