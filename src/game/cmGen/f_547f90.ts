// 0x547f90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_547f90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x547f90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x547f90:
        R.push((R.esi >>> 0)); // 547f90: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 547f91: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 547f95: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 547f96: xor edi, edi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 547f98: cmp esi, edi
        if (R.zf) { pc = 0x548080; continue; } // 547f9a: je 0x548080
        pc = 0x547fa0; continue;
      case 0x547fa0:
        R.eax = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 547fa0: mov eax, dword ptr [esi + 0x65]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 547fa3: cmp eax, edi
        if (R.zf) { pc = 0x548080; continue; } // 547fa5: je 0x548080
        pc = 0x547fab; continue;
      case 0x547fab:
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 547fab: cmp dword ptr [eax + 0x1c], edi
        if (R.zf) { pc = 0x547fca; continue; } // 547fae: je 0x547fca
        pc = 0x547fb0; continue;
      case 0x547fb0:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 547fb0: movsx eax, byte ptr [esi + 0x59]
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 547fb4: add eax, 0xf
        R.push((R.eax >>> 0)); // 547fb7: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 547fb8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 547fbd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 547fc0: test eax, eax
        if (!R.zf) { pc = 0x547fca; continue; } // 547fc2: jne 0x547fca
        pc = 0x547fc4; continue;
      case 0x547fc4:
        R.ecx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 547fc4: mov ecx, dword ptr [esi + 0x65]
        R.m.w32(((R.ecx + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 547fc7: mov dword ptr [ecx + 0x1c], edi
        pc = 0x547fca; continue;
      case 0x547fca:
        R.edx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 547fca: mov edx, dword ptr [esi + 0x65]
        R.sub(R.m.u32(((R.edx + 0x20) | 0) >>> 0), (R.edi >>> 0), 32); // 547fcd: cmp dword ptr [edx + 0x20], edi
        if (R.zf) { pc = 0x547fec; continue; } // 547fd0: je 0x547fec
        pc = 0x547fd2; continue;
      case 0x547fd2:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 547fd2: movsx eax, byte ptr [esi + 0x59]
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 547fd6: add eax, 0xf
        R.push((R.eax >>> 0)); // 547fd9: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 547fda: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 547fdf: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 547fe2: test eax, eax
        if (!R.zf) { pc = 0x547fec; continue; } // 547fe4: jne 0x547fec
        pc = 0x547fe6; continue;
      case 0x547fe6:
        R.ecx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 547fe6: mov ecx, dword ptr [esi + 0x65]
        R.m.w32(((R.ecx + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 547fe9: mov dword ptr [ecx + 0x20], edi
        pc = 0x547fec; continue;
      case 0x547fec:
        R.edx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 547fec: mov edx, dword ptr [esi + 0x65]
        R.sub(R.m.u32(((R.edx + 0x24) | 0) >>> 0), (R.edi >>> 0), 32); // 547fef: cmp dword ptr [edx + 0x24], edi
        if (R.zf) { pc = 0x54800e; continue; } // 547ff2: je 0x54800e
        pc = 0x547ff4; continue;
      case 0x547ff4:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 547ff4: movsx eax, byte ptr [esi + 0x59]
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 547ff8: add eax, 0xf
        R.push((R.eax >>> 0)); // 547ffb: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 547ffc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 548001: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548004: test eax, eax
        if (!R.zf) { pc = 0x54800e; continue; } // 548006: jne 0x54800e
        pc = 0x548008; continue;
      case 0x548008:
        R.ecx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 548008: mov ecx, dword ptr [esi + 0x65]
        R.m.w32(((R.ecx + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 54800b: mov dword ptr [ecx + 0x24], edi
        pc = 0x54800e; continue;
      case 0x54800e:
        R.edx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 54800e: mov edx, dword ptr [esi + 0x65]
        R.sub(R.m.u32(((R.edx + 0x28) | 0) >>> 0), (R.edi >>> 0), 32); // 548011: cmp dword ptr [edx + 0x28], edi
        if (R.zf) { pc = 0x548034; continue; } // 548014: je 0x548034
        pc = 0x548016; continue;
      case 0x548016:
        R.eax = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 548016: movsx eax, byte ptr [esi + 0x5d]
        R.ecx = (0x23) | 0; // 54801a: mov ecx, 0x23
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54801f: sub ecx, eax
        R.push((R.ecx >>> 0)); // 548021: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 548022: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 548027: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 54802a: test eax, eax
        if (!R.zf) { pc = 0x548034; continue; } // 54802c: jne 0x548034
        pc = 0x54802e; continue;
      case 0x54802e:
        R.edx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 54802e: mov edx, dword ptr [esi + 0x65]
        R.m.w32(((R.edx + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 548031: mov dword ptr [edx + 0x28], edi
        pc = 0x548034; continue;
      case 0x548034:
        R.eax = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 548034: mov eax, dword ptr [esi + 0x65]
        R.sub(R.m.u32(((R.eax + 0x2c) | 0) >>> 0), (R.edi >>> 0), 32); // 548037: cmp dword ptr [eax + 0x2c], edi
        if (R.zf) { pc = 0x54805a; continue; } // 54803a: je 0x54805a
        pc = 0x54803c; continue;
      case 0x54803c:
        R.ecx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 54803c: movsx ecx, byte ptr [esi + 0x5d]
        R.edx = (0x23) | 0; // 548040: mov edx, 0x23
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 548045: sub edx, ecx
        R.push((R.edx >>> 0)); // 548047: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 548048: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 54804d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548050: test eax, eax
        if (!R.zf) { pc = 0x54805a; continue; } // 548052: jne 0x54805a
        pc = 0x548054; continue;
      case 0x548054:
        R.eax = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 548054: mov eax, dword ptr [esi + 0x65]
        R.m.w32(((R.eax + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 548057: mov dword ptr [eax + 0x2c], edi
        pc = 0x54805a; continue;
      case 0x54805a:
        R.ecx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 54805a: mov ecx, dword ptr [esi + 0x65]
        R.sub(R.m.u32(((R.ecx + 0x30) | 0) >>> 0), (R.edi >>> 0), 32); // 54805d: cmp dword ptr [ecx + 0x30], edi
        if (R.zf) { pc = 0x548080; continue; } // 548060: je 0x548080
        pc = 0x548062; continue;
      case 0x548062:
        R.edx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 548062: movsx edx, byte ptr [esi + 0x5d]
        R.eax = (0x23) | 0; // 548066: mov eax, 0x23
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 54806b: sub eax, edx
        R.push((R.eax >>> 0)); // 54806d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 54806e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 548073: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548076: test eax, eax
        if (!R.zf) { pc = 0x548080; continue; } // 548078: jne 0x548080
        pc = 0x54807a; continue;
      case 0x54807a:
        R.ecx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 54807a: mov ecx, dword ptr [esi + 0x65]
        R.m.w32(((R.ecx + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 54807d: mov dword ptr [ecx + 0x30], edi
        pc = 0x548080; continue;
      case 0x548080:
        R.edi = (R.pop()) | 0; // 548080: pop edi
        R.esi = (R.pop()) | 0; // 548081: pop esi
        return R.ret(0); // 548082: ret 
      default: throw new Error(`f_547f90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
