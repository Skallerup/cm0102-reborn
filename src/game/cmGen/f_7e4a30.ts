// 0x7e4a30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e4a30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e4a30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e4a30:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7e4a30: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7e4a34: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e4a3a: test eax, eax
        R.push((R.ebx >>> 0)); // 7e4a3c: push ebx
        if (R.zf) { pc = 0x7e4a92; continue; } // 7e4a3d: je 0x7e4a92
        pc = 0x7e4a3f; continue;
      case 0x7e4a3f:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 7e4a3f: mov ecx, dword ptr [esp + 0x20c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7e4a46: test ecx, ecx
        if (R.zf) { pc = 0x7e4a92; continue; } // 7e4a48: je 0x7e4a92
        pc = 0x7e4a4a; continue;
      case 0x7e4a4a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4a4a: mov bl, byte ptr [eax + 0x19]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4a4d: mov al, byte ptr [eax + 0x1a]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 7e4a50: cmp bl, al
        if (R.cLE) { pc = 0x7e4af5; continue; } // 7e4a52: jle 0x7e4af5
        pc = 0x7e4a58; continue;
      case 0x7e4a58:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7e4a58: movsx edx, al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7e4a5b: movsx eax, bl
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7e4a5e: sub eax, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4a60: mov dl, byte ptr [ecx + 0x19]
        R.push((R.esi >>> 0)); // 7e4a63: push esi
        R.esi = (((R.m.u8(((R.ecx + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 7e4a64: movsx esi, byte ptr [ecx + 0x1a]
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7e4a68: movsx ecx, dl
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 7e4a6b: sub ecx, esi
        R.esi = (R.pop()) | 0; // 7e4a6d: pop esi
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7e4a6e: cmp eax, ecx
        if (R.cLE) { pc = 0x7e4a7f; continue; } // 7e4a70: jle 0x7e4a7f
        pc = 0x7e4a72; continue;
      case 0x7e4a72:
        R.eax = (0x1) | 0; // 7e4a72: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7e4a77: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e4a78: add esp, 0x200
        return R.ret(0); // 7e4a7e: ret 
      case 0x7e4a7f:
        if (!R.zf) { pc = 0x7e4af5; continue; } // 7e4a7f: jne 0x7e4af5
        pc = 0x7e4a81; continue;
      case 0x7e4a81:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 7e4a81: cmp bl, dl
        if (R.cLE) { pc = 0x7e4af5; continue; } // 7e4a83: jle 0x7e4af5
        pc = 0x7e4a85; continue;
      case 0x7e4a85:
        R.eax = (0x1) | 0; // 7e4a85: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7e4a8a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e4a8b: add esp, 0x200
        return R.ret(0); // 7e4a91: ret 
      case 0x7e4a92:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 7e4a92: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 7e4a96: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 7e4a9d: push eax
        R.push((R.ecx >>> 0)); // 7e4a9e: push ecx
        R.push(0x0); // 7e4a9f: push 0
        R.push(0x0); // 7e4aa1: push 0
        R.push(0xa7a088); // 7e4aa3: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e4aa8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e4aad: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 7e4ab0: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 7e4ab4: lea eax, [esp + 0x104]
        R.push(0xa9); // 7e4abb: push 0xa9
        R.push((R.edx >>> 0)); // 7e4ac0: push edx
        R.push((R.eax >>> 0)); // 7e4ac1: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7e4ac2: call 0x90d130
        R.push((R.eax >>> 0)); // 7e4ac7: push eax
        R.push(0x9870e8); // 7e4ac8: push 0x9870e8
        R.push(0xae24d0); // 7e4acd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e4ad2: call 0x944c9f
        R.push(0x0); // 7e4ad7: push 0
        R.push(0xae24d0); // 7e4ad9: push 0xae24d0
        R.push(0x9870e0); // 7e4ade: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7e4ae3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7e4ae8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7e4aeb: mov dword ptr [0xb67a34], 0
        pc = 0x7e4af5; continue;
      case 0x7e4af5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e4af5: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7e4af7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e4af8: add esp, 0x200
        return R.ret(0); // 7e4afe: ret 
      default: throw new Error(`f_7e4a30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
