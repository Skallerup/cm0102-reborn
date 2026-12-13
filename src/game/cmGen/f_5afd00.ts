// 0x5afd00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5afd00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5afd00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5afd00:
        R.push((R.ebp >>> 0)); // 5afd00: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5afd01: mov ebp, dword ptr [esp + 8]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5afd05: test ebp, ebp
        if (R.zf) { pc = 0x5afd5d; continue; } // 5afd07: je 0x5afd5d
        pc = 0x5afd09; continue;
      case 0x5afd09:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5afd09: mov eax, dword ptr [ebp]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5afd0c: mov edx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5afd12: cmp eax, edx
        if (!R.cL) { pc = 0x5afd5d; continue; } // 5afd14: jge 0x5afd5d
        pc = 0x5afd16; continue;
      case 0x5afd16:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cc270) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5afd16: mov al, byte ptr [0x9cc270]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5afd1b: test al, al
        if (R.zf) { pc = 0x5afd5d; continue; } // 5afd1d: je 0x5afd5d
        pc = 0x5afd1f; continue;
      case 0x5afd1f:
        R.push((R.esi >>> 0)); // 5afd1f: push esi
        R.push((R.edi >>> 0)); // 5afd20: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 5afd21: mov esi, ecx
        R.edi = (0x10) | 0; // 5afd23: mov edi, 0x10
        pc = 0x5afd28; continue;
      case 0x5afd28:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5afd28: mov ecx, dword ptr [esi]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5afd2a: test ecx, ecx
        if (R.zf) { pc = 0x5afd55; continue; } // 5afd2c: je 0x5afd55
        pc = 0x5afd2e; continue;
      case 0x5afd2e:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5afd2e: mov eax, dword ptr [ecx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5afd31: test eax, eax
        if (R.zf) { pc = 0x5afd55; continue; } // 5afd33: je 0x5afd55
        pc = 0x5afd35; continue;
      case 0x5afd35:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5afd35: mov eax, dword ptr [ebp]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5afd38: mov edx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5afd3e: cmp eax, edx
        if (!R.cL) { pc = 0x5afd55; continue; } // 5afd40: jge 0x5afd55
        pc = 0x5afd42; continue;
      case 0x5afd42:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((0x9cc270) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5afd42: mov dl, byte ptr [0x9cc270]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 5afd48: test dl, dl
        if (R.zf) { pc = 0x5afd55; continue; } // 5afd4a: je 0x5afd55
        pc = 0x5afd4c; continue;
      case 0x5afd4c:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5afd4c: lea edx, [eax + eax*8]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5afd4f: mov eax, dword ptr [ecx]
        R.m.w8(((R.edx + R.eax) | 0) >>> 0, 0x0); // 5afd51: mov byte ptr [edx + eax], 0
        pc = 0x5afd55; continue;
      case 0x5afd55:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5afd55: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 5afd58: dec edi
        if (!R.zf) { pc = 0x5afd28; continue; } // 5afd59: jne 0x5afd28
        pc = 0x5afd5b; continue;
      case 0x5afd5b:
        R.edi = (R.pop()) | 0; // 5afd5b: pop edi
        R.esi = (R.pop()) | 0; // 5afd5c: pop esi
        pc = 0x5afd5d; continue;
      case 0x5afd5d:
        R.ebp = (R.pop()) | 0; // 5afd5d: pop ebp
        return R.ret(1); // 5afd5e: ret 4
      default: throw new Error(`f_5afd00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
