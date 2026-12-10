// 0x547e70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_547e70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x547e70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x547e70:
        R.push((R.esi >>> 0)); // 547e70: push esi
        R.push((R.edi >>> 0)); // 547e71: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 547e72: mov edi, dword ptr [esp + 0xc]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 547e76: test edi, edi
        if (R.zf) { pc = 0x547f42; continue; } // 547e78: je 0x547f42
        pc = 0x547e7e; continue;
      case 0x547e7e:
        R.eax = (R.m.u32(((R.edi + 0x65) | 0) >>> 0)) | 0; // 547e7e: mov eax, dword ptr [edi + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 547e81: test eax, eax
        if (R.zf) { pc = 0x547f42; continue; } // 547e83: je 0x547f42
        pc = 0x547e89; continue;
      case 0x547e89:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 547e89: mov esi, dword ptr [esp + 0x10]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 547e8d: test esi, esi
        if (R.zf) { pc = 0x547f42; continue; } // 547e8f: je 0x547f42
        pc = 0x547e95; continue;
      case 0x547e95:
        R.sub(R.m.u32(((R.esi + 0xa7) | 0) >>> 0), (R.edi >>> 0), 32); // 547e95: cmp dword ptr [esi + 0xa7], edi
        if (R.zf) { pc = 0x547f42; continue; } // 547e9b: je 0x547f42
        pc = 0x547ea1; continue;
      case 0x547ea1:
        R.sub(R.m.u32(((R.esi + 0xab) | 0) >>> 0), (R.edi >>> 0), 32); // 547ea1: cmp dword ptr [esi + 0xab], edi
        if (R.zf) { pc = 0x547f42; continue; } // 547ea7: je 0x547f42
        pc = 0x547ead; continue;
      case 0x547ead:
        R.sub(R.m.u32(((R.esi + 0xaf) | 0) >>> 0), (R.edi >>> 0), 32); // 547ead: cmp dword ptr [esi + 0xaf], edi
        if (R.zf) { pc = 0x547f42; continue; } // 547eb3: je 0x547f42
        pc = 0x547eb9; continue;
      case 0x547eb9:
        R.sub(R.m.u32(((R.eax + 0x4) | 0) >>> 0), (R.esi >>> 0), 32); // 547eb9: cmp dword ptr [eax + 4], esi
        if (!R.zf) { pc = 0x547ec8; continue; } // 547ebc: jne 0x547ec8
        pc = 0x547ebe; continue;
      case 0x547ebe:
        R.edi = (R.pop()) | 0; // 547ebe: pop edi
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, 0x0); // 547ebf: mov dword ptr [eax + 4], 0
        R.esi = (R.pop()) | 0; // 547ec6: pop esi
        return R.ret(0); // 547ec7: ret 
      case 0x547ec8:
        R.sub(R.m.u32(((R.eax + 0x8) | 0) >>> 0), (R.esi >>> 0), 32); // 547ec8: cmp dword ptr [eax + 8], esi
        if (!R.zf) { pc = 0x547ed7; continue; } // 547ecb: jne 0x547ed7
        pc = 0x547ecd; continue;
      case 0x547ecd:
        R.edi = (R.pop()) | 0; // 547ecd: pop edi
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, 0x0); // 547ece: mov dword ptr [eax + 8], 0
        R.esi = (R.pop()) | 0; // 547ed5: pop esi
        return R.ret(0); // 547ed6: ret 
      case 0x547ed7:
        R.sub(R.m.u32(((R.eax + 0xc) | 0) >>> 0), (R.esi >>> 0), 32); // 547ed7: cmp dword ptr [eax + 0xc], esi
        if (!R.zf) { pc = 0x547ee6; continue; } // 547eda: jne 0x547ee6
        pc = 0x547edc; continue;
      case 0x547edc:
        R.edi = (R.pop()) | 0; // 547edc: pop edi
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, 0x0); // 547edd: mov dword ptr [eax + 0xc], 0
        R.esi = (R.pop()) | 0; // 547ee4: pop esi
        return R.ret(0); // 547ee5: ret 
      case 0x547ee6:
        R.ecx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 547ee6: mov ecx, dword ptr [eax + 0x10]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 547ee9: test ecx, ecx
        if (!R.zf) { pc = 0x547ef3; continue; } // 547eeb: jne 0x547ef3
        pc = 0x547eed; continue;
      case 0x547eed:
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 547eed: mov dword ptr [eax + 0x10], esi
        R.edi = (R.pop()) | 0; // 547ef0: pop edi
        R.esi = (R.pop()) | 0; // 547ef1: pop esi
        return R.ret(0); // 547ef2: ret 
      case 0x547ef3:
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 547ef3: mov ecx, dword ptr [eax + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 547ef6: test ecx, ecx
        if (!R.zf) { pc = 0x547f00; continue; } // 547ef8: jne 0x547f00
        pc = 0x547efa; continue;
      case 0x547efa:
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 547efa: mov dword ptr [eax + 0x14], esi
        R.edi = (R.pop()) | 0; // 547efd: pop edi
        R.esi = (R.pop()) | 0; // 547efe: pop esi
        return R.ret(0); // 547eff: ret 
      case 0x547f00:
        R.ecx = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 547f00: mov ecx, dword ptr [eax + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 547f03: test ecx, ecx
        if (!R.zf) { pc = 0x547f0d; continue; } // 547f05: jne 0x547f0d
        pc = 0x547f07; continue;
      case 0x547f07:
        R.m.w32(((R.eax + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 547f07: mov dword ptr [eax + 0x18], esi
        R.edi = (R.pop()) | 0; // 547f0a: pop edi
        R.esi = (R.pop()) | 0; // 547f0b: pop esi
        return R.ret(0); // 547f0c: ret 
      case 0x547f0d:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 547f0d: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 547f11: test eax, eax
        if (R.zf) { pc = 0x547f42; continue; } // 547f13: je 0x547f42
        pc = 0x547f15; continue;
      case 0x547f15:
        R.push(0x3); // 547f15: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 547f17: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 547f1c: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 547f1f: sub eax, 0
        if (R.zf) { pc = 0x547f3c; continue; } // 547f22: je 0x547f3c
        pc = 0x547f24; continue;
      case 0x547f24:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 547f24: dec eax
        if (R.zf) { pc = 0x547f33; continue; } // 547f25: je 0x547f33
        pc = 0x547f27; continue;
      case 0x547f27:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 547f27: dec eax
        if (!R.zf) { pc = 0x547f42; continue; } // 547f28: jne 0x547f42
        pc = 0x547f2a; continue;
      case 0x547f2a:
        R.eax = (R.m.u32(((R.edi + 0x65) | 0) >>> 0)) | 0; // 547f2a: mov eax, dword ptr [edi + 0x65]
        R.edi = (R.pop()) | 0; // 547f2d: pop edi
        R.m.w32(((R.eax + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 547f2e: mov dword ptr [eax + 0x18], esi
        R.esi = (R.pop()) | 0; // 547f31: pop esi
        return R.ret(0); // 547f32: ret 
      case 0x547f33:
        R.ecx = (R.m.u32(((R.edi + 0x65) | 0) >>> 0)) | 0; // 547f33: mov ecx, dword ptr [edi + 0x65]
        R.edi = (R.pop()) | 0; // 547f36: pop edi
        R.m.w32(((R.ecx + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 547f37: mov dword ptr [ecx + 0x14], esi
        R.esi = (R.pop()) | 0; // 547f3a: pop esi
        return R.ret(0); // 547f3b: ret 
      case 0x547f3c:
        R.edx = (R.m.u32(((R.edi + 0x65) | 0) >>> 0)) | 0; // 547f3c: mov edx, dword ptr [edi + 0x65]
        R.m.w32(((R.edx + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 547f3f: mov dword ptr [edx + 0x10], esi
        pc = 0x547f42; continue;
      case 0x547f42:
        R.edi = (R.pop()) | 0; // 547f42: pop edi
        R.esi = (R.pop()) | 0; // 547f43: pop esi
        return R.ret(0); // 547f44: ret 
      default: throw new Error(`f_547e70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
