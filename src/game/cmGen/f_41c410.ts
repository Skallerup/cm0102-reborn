// 0x41c410 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 41bfb0=0t, 41c9d0=2, 41cad0=2, 41cbd0=2, 4afd80=2, 7fee80=0t, 7feeb0=1tc, 90bde0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_41c410(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x41c410;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x41c410:
        R.push((R.esi >>> 0)); // 41c410: push esi
        R.push((R.edi >>> 0)); // 41c411: push edi
        R.ecx = (0xb74450) | 0; // 41c412: mov ecx, 0xb74450
        R.call(0x7fee80, { n: 0, thisEcx: true, calleeClean: false }); // 41c417: call 0x7fee80
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x5c, 8); // 41c41c: cmp byte ptr [eax], 0x5c
        if (R.zf) { pc = 0x41c435; continue; } // 41c41f: je 0x41c435
        pc = 0x41c421; continue;
      case 0x41c421:
        R.ecx = (0xb74450) | 0; // 41c421: mov ecx, 0xb74450
        R.call(0x7fee80, { n: 0, thisEcx: true, calleeClean: false }); // 41c426: call 0x7fee80
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 41c42b: cmp byte ptr [eax], 0
        if (R.zf) { pc = 0x41c435; continue; } // 41c42e: je 0x41c435
        pc = 0x41c430; continue;
      case 0x41c430:
        R.edi = (R.pop()) | 0; // 41c430: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 41c431: xor eax, eax
        R.esi = (R.pop()) | 0; // 41c433: pop esi
        return R.ret(0); // 41c434: ret 
      case 0x41c435:
        R.eax = (R.m.u32(((0x989858) | 0) >>> 0)) | 0; // 41c435: mov eax, dword ptr [0x989858]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41c43a: test eax, eax
        if (!R.zf) { pc = 0x41c455; continue; } // 41c43c: jne 0x41c455
        pc = 0x41c43e; continue;
      case 0x41c43e:
        R.push(0x989adc); // 41c43e: push 0x989adc
        R.ecx = (0xb74450) | 0; // 41c443: mov ecx, 0xb74450
        R.call(0x7feeb0, { n: 1, thisEcx: true, calleeClean: true }); // 41c448: call 0x7feeb0
        R.edi = (R.pop()) | 0; // 41c44d: pop edi
        R.eax = (0x1) | 0; // 41c44e: mov eax, 1
        R.esi = (R.pop()) | 0; // 41c453: pop esi
        return R.ret(0); // 41c454: ret 
      case 0x41c455:
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 41c455: mov edi, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 41c459: mov esi, dword ptr [esp + 0x10]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 41c45d: test edi, edi
        if (R.zf) { pc = 0x41c515; continue; } // 41c45f: je 0x41c515
        pc = 0x41c465; continue;
      case 0x41c465:
        R.push((R.esi >>> 0)); // 41c465: push esi
        R.push((R.edi >>> 0)); // 41c466: push edi
        R.call(0x41cbd0, { n: 2, thisEcx: false, calleeClean: false }); // 41c467: call 0x41cbd0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 41c46c: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41c46f: test eax, eax
        if (R.zf) { pc = 0x41c494; continue; } // 41c471: je 0x41c494
        pc = 0x41c473; continue;
      case 0x41c473:
        R.push((R.eax >>> 0)); // 41c473: push eax
        R.push(0x9899e0); // 41c474: push 0x9899e0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 41c479: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 41c47e: add esp, 8
        R.ecx = (0xb74450) | 0; // 41c481: mov ecx, 0xb74450
        R.push((R.eax >>> 0)); // 41c486: push eax
        R.call(0x7feeb0, { n: 1, thisEcx: true, calleeClean: true }); // 41c487: call 0x7feeb0
        R.edi = (R.pop()) | 0; // 41c48c: pop edi
        R.eax = (0x1) | 0; // 41c48d: mov eax, 1
        R.esi = (R.pop()) | 0; // 41c492: pop esi
        return R.ret(0); // 41c493: ret 
      case 0x41c494:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 41c494: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41c498: test eax, eax
        if (R.zf) { pc = 0x41c4a1; continue; } // 41c49a: je 0x41c4a1
        pc = 0x41c49c; continue;
      case 0x41c49c:
        R.edi = (R.pop()) | 0; // 41c49c: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 41c49d: xor eax, eax
        R.esi = (R.pop()) | 0; // 41c49f: pop esi
        return R.ret(0); // 41c4a0: ret 
      case 0x41c4a1:
        R.push(0x0); // 41c4a1: push 0
        R.push((R.edi >>> 0)); // 41c4a3: push edi
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 41c4a4: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 41c4a9: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41c4ac: test eax, eax
        if (R.zf) { pc = 0x41c4df; continue; } // 41c4ae: je 0x41c4df
        pc = 0x41c4b0; continue;
      case 0x41c4b0:
        R.push((R.esi >>> 0)); // 41c4b0: push esi
        R.push((R.eax >>> 0)); // 41c4b1: push eax
        R.call(0x41cad0, { n: 2, thisEcx: false, calleeClean: false }); // 41c4b2: call 0x41cad0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 41c4b7: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41c4ba: test eax, eax
        if (R.zf) { pc = 0x41c4df; continue; } // 41c4bc: je 0x41c4df
        pc = 0x41c4be; continue;
      case 0x41c4be:
        R.push((R.eax >>> 0)); // 41c4be: push eax
        R.push(0x9899e0); // 41c4bf: push 0x9899e0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 41c4c4: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 41c4c9: add esp, 8
        R.ecx = (0xb74450) | 0; // 41c4cc: mov ecx, 0xb74450
        R.push((R.eax >>> 0)); // 41c4d1: push eax
        R.call(0x7feeb0, { n: 1, thisEcx: true, calleeClean: true }); // 41c4d2: call 0x7feeb0
        R.edi = (R.pop()) | 0; // 41c4d7: pop edi
        R.eax = (0x1) | 0; // 41c4d8: mov eax, 1
        R.esi = (R.pop()) | 0; // 41c4dd: pop esi
        return R.ret(0); // 41c4de: ret 
      case 0x41c4df:
        R.edi = (R.m.u32(((R.edi + 0x5d) | 0) >>> 0)) | 0; // 41c4df: mov edi, dword ptr [edi + 0x5d]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 41c4e2: test edi, edi
        if (R.zf) { pc = 0x41c522; continue; } // 41c4e4: je 0x41c522
        pc = 0x41c4e6; continue;
      case 0x41c4e6:
        R.push((R.esi >>> 0)); // 41c4e6: push esi
        R.push((R.edi >>> 0)); // 41c4e7: push edi
        R.call(0x41c9d0, { n: 2, thisEcx: false, calleeClean: false }); // 41c4e8: call 0x41c9d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 41c4ed: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41c4f0: test eax, eax
        if (R.zf) { pc = 0x41c522; continue; } // 41c4f2: je 0x41c522
        pc = 0x41c4f4; continue;
      case 0x41c4f4:
        R.push((R.eax >>> 0)); // 41c4f4: push eax
        R.push(0x9899e0); // 41c4f5: push 0x9899e0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 41c4fa: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 41c4ff: add esp, 8
        R.ecx = (0xb74450) | 0; // 41c502: mov ecx, 0xb74450
        R.push((R.eax >>> 0)); // 41c507: push eax
        R.call(0x7feeb0, { n: 1, thisEcx: true, calleeClean: true }); // 41c508: call 0x7feeb0
        R.edi = (R.pop()) | 0; // 41c50d: pop edi
        R.eax = (0x1) | 0; // 41c50e: mov eax, 1
        R.esi = (R.pop()) | 0; // 41c513: pop esi
        return R.ret(0); // 41c514: ret 
      case 0x41c515:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 41c515: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41c519: test eax, eax
        if (R.zf) { pc = 0x41c522; continue; } // 41c51b: je 0x41c522
        pc = 0x41c51d; continue;
      case 0x41c51d:
        R.edi = (R.pop()) | 0; // 41c51d: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 41c51e: xor eax, eax
        R.esi = (R.pop()) | 0; // 41c520: pop esi
        return R.ret(0); // 41c521: ret 
      case 0x41c522:
        R.push((R.esi >>> 0)); // 41c522: push esi
        R.push(0x0); // 41c523: push 0
        R.call(0x41cbd0, { n: 2, thisEcx: false, calleeClean: false }); // 41c525: call 0x41cbd0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 41c52a: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41c52d: test eax, eax
        if (R.zf) { pc = 0x41c552; continue; } // 41c52f: je 0x41c552
        pc = 0x41c531; continue;
      case 0x41c531:
        R.push((R.eax >>> 0)); // 41c531: push eax
        R.push(0x9899e0); // 41c532: push 0x9899e0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 41c537: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 41c53c: add esp, 8
        R.ecx = (0xb74450) | 0; // 41c53f: mov ecx, 0xb74450
        R.push((R.eax >>> 0)); // 41c544: push eax
        R.call(0x7feeb0, { n: 1, thisEcx: true, calleeClean: true }); // 41c545: call 0x7feeb0
        R.edi = (R.pop()) | 0; // 41c54a: pop edi
        R.eax = (0x1) | 0; // 41c54b: mov eax, 1
        R.esi = (R.pop()) | 0; // 41c550: pop esi
        return R.ret(0); // 41c551: ret 
      case 0x41c552:
        R.call(0x41bfb0, { n: 0, thisEcx: true, calleeClean: false }); // 41c552: call 0x41bfb0
        R.edi = (R.pop()) | 0; // 41c557: pop edi
        R.eax = (0x1) | 0; // 41c558: mov eax, 1
        R.esi = (R.pop()) | 0; // 41c55d: pop esi
        return R.ret(0); // 41c55e: ret 
      default: throw new Error(`f_41c410: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
