// 0x950fc4 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_950fc4(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x950fc4;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x950fc4:
        R.push((R.ebp >>> 0)); // 950fc4: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 950fc5: mov ebp, esp
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 950fc7: xor edx, edx
        R.sub(R.m.u32(((R.ebp + 0xc) | 0) >>> 0), 0x7ff00000, 32); // 950fc9: cmp dword ptr [ebp + 0xc], 0x7ff00000
        if (!R.zf) { pc = 0x950fdb; continue; } // 950fd0: jne 0x950fdb
        pc = 0x950fd2; continue;
      case 0x950fd2:
        R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), (R.edx >>> 0), 32); // 950fd2: cmp dword ptr [ebp + 8], edx
        if (!R.zf) { pc = 0x950fed; continue; } // 950fd5: jne 0x950fed
        pc = 0x950fd7; continue;
      case 0x950fd7:
        R.push(0x1); // 950fd7: push 1
        pc = 0x951017; continue; // 950fd9: jmp 0x951017
      case 0x950fdb:
        R.sub(R.m.u32(((R.ebp + 0xc) | 0) >>> 0), 0xfff00000, 32); // 950fdb: cmp dword ptr [ebp + 0xc], 0xfff00000
        if (!R.zf) { pc = 0x950fed; continue; } // 950fe2: jne 0x950fed
        pc = 0x950fe4; continue;
      case 0x950fe4:
        R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), (R.edx >>> 0), 32); // 950fe4: cmp dword ptr [ebp + 8], edx
        if (!R.zf) { pc = 0x950fed; continue; } // 950fe7: jne 0x950fed
        pc = 0x950fe9; continue;
      case 0x950fe9:
        R.push(0x2); // 950fe9: push 2
        pc = 0x951017; continue; // 950feb: jmp 0x951017
      case 0x950fed:
        R.ecx = (R.m.u32(((R.ebp + 0xe) | 0) >>> 0)) | 0; // 950fed: mov ecx, dword ptr [ebp + 0xe]
        R.eax = (0x7ff8) | 0; // 950ff0: mov eax, 0x7ff8
        R.ecx = (R.logic((R.ecx >>> 0) & (R.eax >>> 0), 32)) | 0; // 950ff5: and ecx, eax
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 950ff7: cmp cx, ax
        if (!R.zf) { pc = 0x951000; continue; } // 950ffa: jne 0x951000
        pc = 0x950ffc; continue;
      case 0x950ffc:
        R.push(0x3); // 950ffc: push 3
        pc = 0x951017; continue; // 950ffe: jmp 0x951017
      case 0x951000:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x7ff0, 16); // 951000: cmp cx, 0x7ff0
        if (!R.zf) { pc = 0x95101a; continue; } // 951005: jne 0x95101a
        pc = 0x951007; continue;
      case 0x951007:
        R.logic(R.m.u32(((R.ebp + 0xc) | 0) >>> 0) & 0x7ffff, 32); // 951007: test dword ptr [ebp + 0xc], 0x7ffff
        if (!R.zf) { pc = 0x951015; continue; } // 95100e: jne 0x951015
        pc = 0x951010; continue;
      case 0x951010:
        R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), (R.edx >>> 0), 32); // 951010: cmp dword ptr [ebp + 8], edx
        if (R.zf) { pc = 0x95101a; continue; } // 951013: je 0x95101a
        pc = 0x951015; continue;
      case 0x951015:
        R.push(0x4); // 951015: push 4
        pc = 0x951017; continue;
      case 0x951017:
        R.eax = (R.pop()) | 0; // 951017: pop eax
        R.ebp = (R.pop()) | 0; // 951018: pop ebp
        return R.ret(0); // 951019: ret 
      case 0x95101a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 95101a: xor eax, eax
        R.ebp = (R.pop()) | 0; // 95101c: pop ebp
        return R.ret(0); // 95101d: ret 
      default: throw new Error(`f_950fc4: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
