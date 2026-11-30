// 0x7c1950 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c1950(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c1950;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7c1950:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7c1950: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7c1954: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c195a: test eax, eax
        if (!R.zf) { pc = 0x7c19cc; continue; } // 7c195c: jne 0x7c19cc
        pc = 0x7c195e; continue;
      case 0x7c195e:
        R.eax = (((R.esp) | 0)) | 0; // 7c195e: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 7c1962: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 7c1969: push eax
        R.push((R.ecx >>> 0)); // 7c196a: push ecx
        R.push(0x0); // 7c196b: push 0
        R.push(0x0); // 7c196d: push 0
        R.push(0xa78310); // 7c196f: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c1974: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c1979: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 7c197c: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 7c1980: lea eax, [esp + 0x100]
        R.push(0x475); // 7c1987: push 0x475
        R.push((R.edx >>> 0)); // 7c198c: push edx
        R.push((R.eax >>> 0)); // 7c198d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c198e: call 0x90d130
        R.push((R.eax >>> 0)); // 7c1993: push eax
        R.push(0x9870e8); // 7c1994: push 0x9870e8
        R.push(0xae24d0); // 7c1999: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c199e: call 0x944c9f
        R.push(0x0); // 7c19a3: push 0
        R.push(0xae24d0); // 7c19a5: push 0xae24d0
        R.push(0x9870e0); // 7c19aa: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c19af: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c19b4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7c19b7: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c19c1: xor al, al
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c19c3: add esp, 0x200
        return R.ret(1); // 7c19c9: ret 4
      case 0x7c19cc:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c19cc: mov edx, dword ptr [eax]
        R.push((R.ebx >>> 0)); // 7c19ce: push ebx
        R.ebx = (R.m.u32(((R.ecx + 0x30) | 0) >>> 0)) | 0; // 7c19cf: mov ebx, dword ptr [ecx + 0x30]
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 7c19d2: lea eax, [edx + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 7c19d5: shl eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7c19d8: sub eax, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebx + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c19da: mov dl, byte ptr [eax + ebx + 0x24]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 7c19de: add eax, ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c19e0: mov cl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 7c19e2: and cl, 0xf
        if (R.zf) { pc = 0x7c19f0; continue; } // 7c19e5: je 0x7c19f0
        pc = 0x7c19e7; continue;
      case 0x7c19e7:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 7c19e7: movzx cx, cl
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 7c19eb: shl ecx, 2
        pc = 0x7c19f5; continue; // 7c19ee: jmp 0x7c19f5
      case 0x7c19f0:
        R.ecx = (0x1b) | 0; // 7c19f0: mov ecx, 0x1b
        pc = 0x7c19f5; continue;
      case 0x7c19f5:
        R.logic(((R.edx >>> 0) & 0xff) & 0xf0, 8); // 7c19f5: test dl, 0xf0
        if (R.zf) { pc = 0x7c1a06; continue; } // 7c19f8: je 0x7c1a06
        pc = 0x7c19fa; continue;
      case 0x7c19fa:
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 7c19fa: shr dl, 4
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 7c19fd: movzx dx, dl
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 7c1a01: lea ecx, [ecx + edx*4]
        pc = 0x7c1a09; continue; // 7c1a04: jmp 0x7c1a09
      case 0x7c1a06:
        R.ecx = (R.add((R.ecx >>> 0), 0x1b, 32)) | 0; // 7c1a06: add ecx, 0x1b
        pc = 0x7c1a09; continue;
      case 0x7c1a09:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1a09: mov dl, byte ptr [eax + 0x25]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c1a0c: mov bl, dl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 7c1a0e: and bl, 0xf
        if (R.zf) { pc = 0x7c1a1e; continue; } // 7c1a11: je 0x7c1a1e
        pc = 0x7c1a13; continue;
      case 0x7c1a13:
        R.push((R.esi >>> 0)); // 7c1a13: push esi
        R.esi = ((R.esi & 0xffff0000) | (((((R.ebx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 7c1a14: movzx si, bl
        R.ecx = (((R.ecx + R.esi * 4) | 0)) | 0; // 7c1a18: lea ecx, [ecx + esi*4]
        R.esi = (R.pop()) | 0; // 7c1a1b: pop esi
        pc = 0x7c1a21; continue; // 7c1a1c: jmp 0x7c1a21
      case 0x7c1a1e:
        R.ecx = (R.add((R.ecx >>> 0), 0x1b, 32)) | 0; // 7c1a1e: add ecx, 0x1b
        pc = 0x7c1a21; continue;
      case 0x7c1a21:
        R.logic(((R.edx >>> 0) & 0xff) & 0xf0, 8); // 7c1a21: test dl, 0xf0
        R.ebx = (R.pop()) | 0; // 7c1a24: pop ebx
        if (R.zf) { pc = 0x7c1a33; continue; } // 7c1a25: je 0x7c1a33
        pc = 0x7c1a27; continue;
      case 0x7c1a27:
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 7c1a27: shr dl, 4
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 7c1a2a: movzx dx, dl
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 7c1a2e: lea ecx, [ecx + edx*4]
        pc = 0x7c1a36; continue; // 7c1a31: jmp 0x7c1a36
      case 0x7c1a33:
        R.ecx = (R.add((R.ecx >>> 0), 0x1b, 32)) | 0; // 7c1a33: add ecx, 0x1b
        pc = 0x7c1a36; continue;
      case 0x7c1a36:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1a36: mov al, byte ptr [eax + 0x26]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 7c1a39: and al, 0xf
        if (R.zf) { pc = 0x7c1a46; continue; } // 7c1a3b: je 0x7c1a46
        pc = 0x7c1a3d; continue;
      case 0x7c1a3d:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 7c1a3d: movzx ax, al
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 7c1a41: lea ecx, [ecx + eax*4]
        pc = 0x7c1a49; continue; // 7c1a44: jmp 0x7c1a49
      case 0x7c1a46:
        R.ecx = (R.add((R.ecx >>> 0), 0x1b, 32)) | 0; // 7c1a46: add ecx, 0x1b
        pc = 0x7c1a49; continue;
      case 0x7c1a49:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7c1a49: movsx eax, cx
        R.edx = R.eax < 0 ? -1 : 0; // 7c1a4c: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 7c1a4d: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7c1a50: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 7c1a52: sar eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c1a55: add esp, 0x200
        return R.ret(1); // 7c1a5b: ret 4
      default: throw new Error(`f_7c1950: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
