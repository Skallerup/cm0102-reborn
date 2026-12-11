// 0x413540 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 931aa0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_413540(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x413540;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x413540:
        R.push((R.ebx >>> 0)); // 413540: push ebx
        R.push((R.ebp >>> 0)); // 413541: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 413542: mov ebp, dword ptr [esp + 0xc]
        R.ebx = ((R.ecx >>> 0)) | 0; // 413546: mov ebx, ecx
        R.push((R.esi >>> 0)); // 413548: push esi
        R.push((R.edi >>> 0)); // 413549: push edi
        R.esi = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 41354a: mov esi, dword ptr [ebx + 8]
        R.edi = (0x1e) | 0; // 41354d: mov edi, 0x1e
        pc = 0x413552; continue;
      case 0x413552:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 413552: mov ecx, dword ptr [esi]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 413554: test ecx, ecx
        if (R.zf) { pc = 0x41355e; continue; } // 413556: je 0x41355e
        pc = 0x413558; continue;
      case 0x413558:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 413558: mov eax, dword ptr [ecx]
        R.push((R.ebp >>> 0)); // 41355a: push ebp
        R.callInd(R.m.u32(((R.eax + 0x4) | 0) >>> 0)); // 41355b: call dword ptr [eax + 4]
        pc = 0x41355e; continue;
      case 0x41355e:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 41355e: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 413561: dec edi
        if (!R.zf) { pc = 0x413552; continue; } // 413562: jne 0x413552
        pc = 0x413564; continue;
      case 0x413564:
        R.eax = (R.m.u32(((R.ebx + 0xdc) | 0) >>> 0)) | 0; // 413564: mov eax, dword ptr [ebx + 0xdc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41356a: test eax, eax
        if (R.zf) { pc = 0x413580; continue; } // 41356c: je 0x413580
        pc = 0x41356e; continue;
      case 0x41356e:
        R.ecx = (0x30) | 0; // 41356e: mov ecx, 0x30
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413573: xor eax, eax
        R.edi = (((R.ebx + 0x1c) | 0)) | 0; // 413575: lea edi, [ebx + 0x1c]
        R.str('rep stosd'); // 413578: rep stosd dword ptr es:[edi], eax
        R.m.w32(((R.ebx + 0xdc) | 0) >>> 0, (R.eax >>> 0)); // 41357a: mov dword ptr [ebx + 0xdc], eax
        pc = 0x413580; continue;
      case 0x413580:
        R.ecx = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 413580: mov ecx, dword ptr [ebx + 0x10]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 413583: test ecx, ecx
        if (R.zf) { pc = 0x41358d; continue; } // 413585: je 0x41358d
        pc = 0x413587; continue;
      case 0x413587:
        R.push((R.ebp >>> 0)); // 413587: push ebp
        R.call(0x931aa0, { n: 1, thisEcx: true, calleeClean: true }); // 413588: call 0x931aa0
        pc = 0x41358d; continue;
      case 0x41358d:
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 41358d: mov ecx, dword ptr [ebx + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 413590: test ecx, ecx
        if (R.zf) { pc = 0x41359a; continue; } // 413592: je 0x41359a
        pc = 0x413594; continue;
      case 0x413594:
        R.push((R.ebp >>> 0)); // 413594: push ebp
        R.call(0x931aa0, { n: 1, thisEcx: true, calleeClean: true }); // 413595: call 0x931aa0
        pc = 0x41359a; continue;
      case 0x41359a:
        R.edi = (R.pop()) | 0; // 41359a: pop edi
        R.esi = (R.pop()) | 0; // 41359b: pop esi
        R.ebp = (R.pop()) | 0; // 41359c: pop ebp
        R.ebx = (R.pop()) | 0; // 41359d: pop ebx
        return R.ret(1); // 41359e: ret 4
      default: throw new Error(`f_413540: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
