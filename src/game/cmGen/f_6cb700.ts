// 0x6cb700 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cb700(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cb700;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cb700:
        R.push((R.ecx >>> 0)); // 6cb700: push ecx
        R.push((R.ebx >>> 0)); // 6cb701: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb702: mov bl, byte ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 6cb706: push esi
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, 0x0); // 6cb707: mov byte ptr [esp + 0xb], 0
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cb70c: movsx esi, bl
        R.edx = (((R.esi * 8) | 0)) | 0; // 6cb70f: lea edx, [esi*8]
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 6cb716: sub edx, esi
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6cb718: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 6cb71b: sub edx, esi
        R.esi = (0x14) | 0; // 6cb71d: mov esi, 0x14
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 6cb722: lea eax, [edx + edx*4]
        R.edx = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6cb725: lea edx, [ecx + eax*8 + 0x4796]
        pc = 0x6cb72c; continue;
      case 0x6cb72c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb72c: mov al, byte ptr [edx + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb72f: test al, al
        if (R.cL) { pc = 0x6cb76a; continue; } // 6cb731: jl 0x6cb76a
        pc = 0x6cb733; continue;
      case 0x6cb733:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb733: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb737: test al, al
        if (R.zf) { pc = 0x6cb743; continue; } // 6cb739: je 0x6cb743
        pc = 0x6cb73b; continue;
      case 0x6cb73b:
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx + 0xf582) | 0) >>> 0), 32); // 6cb73b: cmp edx, dword ptr [ecx + 0xf582]
        if (R.zf) { pc = 0x6cb76a; continue; } // 6cb741: je 0x6cb76a
        pc = 0x6cb743; continue;
      case 0x6cb743:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6cb743: cmp bl, 1
        if (!R.zf) { pc = 0x6cb756; continue; } // 6cb746: jne 0x6cb756
        pc = 0x6cb748; continue;
      case 0x6cb748:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb748: mov al, byte ptr [esp + 0x10]
        R.sub(R.m.u8(((R.edx + 0x103) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6cb74c: cmp byte ptr [edx + 0x103], al
        if (R.cL) { pc = 0x6cb766; continue; } // 6cb752: jl 0x6cb766
        pc = 0x6cb754; continue;
      case 0x6cb754:
        pc = 0x6cb76a; continue; // 6cb754: jmp 0x6cb76a
      case 0x6cb756:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cb756: test bl, bl
        if (!R.zf) { pc = 0x6cb76a; continue; } // 6cb758: jne 0x6cb76a
        pc = 0x6cb75a; continue;
      case 0x6cb75a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb75a: mov al, byte ptr [esp + 0x10]
        R.sub(R.m.u8(((R.edx + 0x103) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6cb75e: cmp byte ptr [edx + 0x103], al
        if (R.cLE) { pc = 0x6cb76a; continue; } // 6cb764: jle 0x6cb76a
        pc = 0x6cb766; continue;
      case 0x6cb766:
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0xb) | 0) >>> 0), 1, 8)); // 6cb766: inc byte ptr [esp + 0xb]
        pc = 0x6cb76a; continue;
      case 0x6cb76a:
        R.edx = (R.add((R.edx >>> 0), 0x1be, 32)) | 0; // 6cb76a: add edx, 0x1be
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 6cb770: dec esi
        if (!R.zf) { pc = 0x6cb72c; continue; } // 6cb771: jne 0x6cb72c
        pc = 0x6cb773; continue;
      case 0x6cb773:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb773: mov al, byte ptr [esp + 0xb]
        R.esi = (R.pop()) | 0; // 6cb777: pop esi
        R.ebx = (R.pop()) | 0; // 6cb778: pop ebx
        R.ecx = (R.pop()) | 0; // 6cb779: pop ecx
        return R.ret(3); // 6cb77a: ret 0xc
      default: throw new Error(`f_6cb700: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
