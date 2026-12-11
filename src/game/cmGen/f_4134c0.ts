// 0x4134c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9315d0=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4134c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4134c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4134c0:
        R.push((R.ebx >>> 0)); // 4134c0: push ebx
        R.push((R.ebp >>> 0)); // 4134c1: push ebp
        R.push((R.esi >>> 0)); // 4134c2: push esi
        R.push((R.edi >>> 0)); // 4134c3: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4134c4: mov edi, dword ptr [esp + 0x14]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4134c8: xor ebx, ebx
        R.ebp = ((R.ecx >>> 0)) | 0; // 4134ca: mov ebp, ecx
        R.sub(R.m.u8(((R.edi + 0x3a) | 0) >>> 0), 0x1, 8); // 4134cc: cmp byte ptr [edi + 0x3a], 1
        if (R.zf) { pc = 0x413536; continue; } // 4134d0: je 0x413536
        pc = 0x4134d2; continue;
      case 0x4134d2:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4134d2: test edi, edi
        if (R.zf) { pc = 0x4134e6; continue; } // 4134d4: je 0x4134e6
        pc = 0x4134d6; continue;
      case 0x4134d6:
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 4134d6: mov eax, dword ptr [edi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4134d9: test eax, eax
        if (R.zf) { pc = 0x4134e6; continue; } // 4134db: je 0x4134e6
        pc = 0x4134dd; continue;
      case 0x4134dd:
        R.eax = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 4134dd: mov eax, dword ptr [eax + 0x5d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4134e0: test eax, eax
        if (R.zf) { pc = 0x4134e6; continue; } // 4134e2: je 0x4134e6
        pc = 0x4134e4; continue;
      case 0x4134e4:
        R.ebx = ((R.eax >>> 0)) | 0; // 4134e4: mov ebx, eax
        pc = 0x4134e6; continue;
      case 0x4134e6:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4134e6: mov eax, dword ptr [ebp + 8]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4134e9: xor edx, edx
        pc = 0x4134eb; continue;
      case 0x4134eb:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4134eb: mov ecx, dword ptr [eax]
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4134ed: mov esi, dword ptr [esp + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4134f1: test ecx, ecx
        if (R.zf) { pc = 0x4134fa; continue; } // 4134f3: je 0x4134fa
        pc = 0x4134f5; continue;
      case 0x4134f5:
        R.sub((R.ebx >>> 0), R.m.u32(((R.ecx + 0xe) | 0) >>> 0), 32); // 4134f5: cmp ebx, dword ptr [ecx + 0xe]
        if (R.zf) { pc = 0x413505; continue; } // 4134f8: je 0x413505
        pc = 0x4134fa; continue;
      case 0x4134fa:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 4134fa: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4134fb: add eax, 4
        R.sub((R.edx >>> 0), 0x1e, 32); // 4134fe: cmp edx, 0x1e
        if (R.cL) { pc = 0x4134eb; continue; } // 413501: jl 0x4134eb
        pc = 0x413503; continue;
      case 0x413503:
        pc = 0x413510; continue; // 413503: jmp 0x413510
      case 0x413505:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 413505: mov eax, dword ptr [eax]
        R.push((R.esi >>> 0)); // 413507: push esi
        R.push((R.edi >>> 0)); // 413508: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413509: mov ecx, eax
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 41350b: mov edx, dword ptr [eax]
        R.callInd(R.m.u32(((R.edx + 0x8) | 0) >>> 0)); // 41350d: call dword ptr [edx + 8]
        pc = 0x413510; continue;
      case 0x413510:
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 413510: mov ecx, dword ptr [ebp + 0x10]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 413513: test ecx, ecx
        if (R.zf) { pc = 0x413523; continue; } // 413515: je 0x413523
        pc = 0x413517; continue;
      case 0x413517:
        R.push(0x414b20); // 413517: push 0x414b20
        R.push((R.esi >>> 0)); // 41351c: push esi
        R.push((R.edi >>> 0)); // 41351d: push edi
        R.call(0x9315d0, { n: 3, thisEcx: true, calleeClean: true }); // 41351e: call 0x9315d0
        pc = 0x413523; continue;
      case 0x413523:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 413523: mov ecx, dword ptr [ebp + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 413526: test ecx, ecx
        if (R.zf) { pc = 0x413536; continue; } // 413528: je 0x413536
        pc = 0x41352a; continue;
      case 0x41352a:
        R.push(0x414b40); // 41352a: push 0x414b40
        R.push((R.esi >>> 0)); // 41352f: push esi
        R.push((R.edi >>> 0)); // 413530: push edi
        R.call(0x9315d0, { n: 3, thisEcx: true, calleeClean: true }); // 413531: call 0x9315d0
        pc = 0x413536; continue;
      case 0x413536:
        R.edi = (R.pop()) | 0; // 413536: pop edi
        R.esi = (R.pop()) | 0; // 413537: pop esi
        R.ebp = (R.pop()) | 0; // 413538: pop ebp
        R.ebx = (R.pop()) | 0; // 413539: pop ebx
        return R.ret(2); // 41353a: ret 8
      default: throw new Error(`f_4134c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
