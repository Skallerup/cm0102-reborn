// 0x544f30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_544f30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x544f30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x544f30:
        R.push((R.esi >>> 0)); // 544f30: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 544f31: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 544f33: mov eax, dword ptr [esi + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544f36: test eax, eax
        if (R.zf) { pc = 0x544f43; continue; } // 544f38: je 0x544f43
        pc = 0x544f3a; continue;
      case 0x544f3a:
        R.push((R.eax >>> 0)); // 544f3a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 544f3b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 544f40: add esp, 4
        pc = 0x544f43; continue;
      case 0x544f43:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 544f43: mov eax, dword ptr [esi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544f46: test eax, eax
        if (R.zf) { pc = 0x544f53; continue; } // 544f48: je 0x544f53
        pc = 0x544f4a; continue;
      case 0x544f4a:
        R.push((R.eax >>> 0)); // 544f4a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 544f4b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 544f50: add esp, 4
        pc = 0x544f53; continue;
      case 0x544f53:
        R.eax = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 544f53: mov eax, dword ptr [esi + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544f56: test eax, eax
        if (R.zf) { pc = 0x544f63; continue; } // 544f58: je 0x544f63
        pc = 0x544f5a; continue;
      case 0x544f5a:
        R.push((R.eax >>> 0)); // 544f5a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 544f5b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 544f60: add esp, 4
        pc = 0x544f63; continue;
      case 0x544f63:
        R.eax = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 544f63: mov eax, dword ptr [esi + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544f66: test eax, eax
        if (R.zf) { pc = 0x544f73; continue; } // 544f68: je 0x544f73
        pc = 0x544f6a; continue;
      case 0x544f6a:
        R.push((R.eax >>> 0)); // 544f6a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 544f6b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 544f70: add esp, 4
        pc = 0x544f73; continue;
      case 0x544f73:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 544f73: mov eax, dword ptr [esi + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544f76: test eax, eax
        if (R.zf) { pc = 0x544f83; continue; } // 544f78: je 0x544f83
        pc = 0x544f7a; continue;
      case 0x544f7a:
        R.push((R.eax >>> 0)); // 544f7a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 544f7b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 544f80: add esp, 4
        pc = 0x544f83; continue;
      case 0x544f83:
        R.eax = (R.m.u32(((R.esi + 0x34) | 0) >>> 0)) | 0; // 544f83: mov eax, dword ptr [esi + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544f86: test eax, eax
        if (R.zf) { pc = 0x544f93; continue; } // 544f88: je 0x544f93
        pc = 0x544f8a; continue;
      case 0x544f8a:
        R.push((R.eax >>> 0)); // 544f8a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 544f8b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 544f90: add esp, 4
        pc = 0x544f93; continue;
      case 0x544f93:
        R.eax = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 544f93: mov eax, dword ptr [esi + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544f96: test eax, eax
        if (R.zf) { pc = 0x544fa3; continue; } // 544f98: je 0x544fa3
        pc = 0x544f9a; continue;
      case 0x544f9a:
        R.push((R.eax >>> 0)); // 544f9a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 544f9b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 544fa0: add esp, 4
        pc = 0x544fa3; continue;
      case 0x544fa3:
        R.esi = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 544fa3: mov esi, dword ptr [esi + 0x3c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 544fa6: test esi, esi
        if (R.zf) { pc = 0x544fb3; continue; } // 544fa8: je 0x544fb3
        pc = 0x544faa; continue;
      case 0x544faa:
        R.push((R.esi >>> 0)); // 544faa: push esi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 544fab: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 544fb0: add esp, 4
        pc = 0x544fb3; continue;
      case 0x544fb3:
        R.esi = (R.pop()) | 0; // 544fb3: pop esi
        return R.ret(0); // 544fb4: ret 
      default: throw new Error(`f_544f30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
