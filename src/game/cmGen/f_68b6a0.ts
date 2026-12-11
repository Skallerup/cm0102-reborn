// 0x68b6a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 682300=4t, 687970=1tc, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68b6a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68b6a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68b6a0:
        R.push(0xffffffff); // 68b6a0: push -1
        R.push(0x95cb28); // 68b6a2: push 0x95cb28
        R.eax = (0) | 0; // 68b6a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 68b6ad: push eax
        /* fs */ // 68b6ae: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 68b6b5: push ecx
        R.push((R.esi >>> 0)); // 68b6b6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 68b6b7: mov esi, ecx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 68b6b9: mov dword ptr [esp + 4], esi
        R.m.w32(((R.esi) | 0) >>> 0, 0x96d0f0); // 68b6bd: mov dword ptr [esi], 0x96d0f0
        R.push(0x0); // 68b6c3: push 0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 68b6c5: mov dword ptr [esp + 0x14], 0
        R.call(0x687970, { n: 1, thisEcx: true, calleeClean: true }); // 68b6cd: call 0x687970
        R.eax = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 68b6d2: mov eax, dword ptr [esi + 0xba]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68b6d8: test eax, eax
        if (R.zf) { pc = 0x68b6e5; continue; } // 68b6da: je 0x68b6e5
        pc = 0x68b6dc; continue;
      case 0x68b6dc:
        R.push((R.eax >>> 0)); // 68b6dc: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 68b6dd: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68b6e2: add esp, 4
        pc = 0x68b6e5; continue;
      case 0x68b6e5:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 68b6e5: mov eax, dword ptr [esi + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68b6e8: test eax, eax
        if (R.zf) { pc = 0x68b6fc; continue; } // 68b6ea: je 0x68b6fc
        pc = 0x68b6ec; continue;
      case 0x68b6ec:
        R.push((R.eax >>> 0)); // 68b6ec: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 68b6ed: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68b6f2: add esp, 4
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, 0x0); // 68b6f5: mov dword ptr [esi + 0x18], 0
        pc = 0x68b6fc; continue;
      case 0x68b6fc:
        R.ecx = ((R.esi >>> 0)) | 0; // 68b6fc: mov ecx, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0xffffffff); // 68b6fe: mov dword ptr [esp + 0x10], 0xffffffff
        R.call(0x682300, { n: 4, thisEcx: true, calleeClean: false }); // 68b706: call 0x682300
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 68b70b: mov ecx, dword ptr [esp + 8]
        R.esi = (R.pop()) | 0; // 68b70f: pop esi
        /* fs */ // 68b710: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 68b717: add esp, 0x10
        return R.ret(0); // 68b71a: ret 
      default: throw new Error(`f_68b6a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
