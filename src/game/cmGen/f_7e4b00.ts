// 0x7e4b00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e4b00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e4b00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e4b00:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7e4b00: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7e4b04: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e4b0a: test eax, eax
        R.push((R.ebx >>> 0)); // 7e4b0c: push ebx
        R.push((R.esi >>> 0)); // 7e4b0d: push esi
        if (R.zf) { pc = 0x7e4b63; continue; } // 7e4b0e: je 0x7e4b63
        pc = 0x7e4b10; continue;
      case 0x7e4b10:
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 7e4b10: mov esi, dword ptr [esp + 0x210]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7e4b17: test esi, esi
        if (R.zf) { pc = 0x7e4b63; continue; } // 7e4b19: je 0x7e4b63
        pc = 0x7e4b1b; continue;
      case 0x7e4b1b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4b1b: mov cl, byte ptr [eax + 0x19]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4b1e: mov bl, byte ptr [eax + 0x1a]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7e4b21: cmp cl, bl
        if (!R.cL) { pc = 0x7e4bc6; continue; } // 7e4b23: jge 0x7e4bc6
        pc = 0x7e4b29; continue;
      case 0x7e4b29:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4b29: mov dl, byte ptr [esi + 0x1a]
        R.esi = (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 7e4b2c: movsx esi, byte ptr [esi + 0x19]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7e4b30: movsx eax, bl
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7e4b33: movsx ecx, cl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7e4b36: sub eax, ecx
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7e4b38: movsx ecx, dl
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 7e4b3b: sub ecx, esi
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7e4b3d: cmp eax, ecx
        if (R.cLE) { pc = 0x7e4b4f; continue; } // 7e4b3f: jle 0x7e4b4f
        pc = 0x7e4b41; continue;
      case 0x7e4b41:
        R.esi = (R.pop()) | 0; // 7e4b41: pop esi
        R.eax = (0x1) | 0; // 7e4b42: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7e4b47: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e4b48: add esp, 0x200
        return R.ret(0); // 7e4b4e: ret 
      case 0x7e4b4f:
        if (!R.zf) { pc = 0x7e4bc6; continue; } // 7e4b4f: jne 0x7e4bc6
        pc = 0x7e4b51; continue;
      case 0x7e4b51:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 7e4b51: cmp bl, dl
        if (R.cLE) { pc = 0x7e4bc6; continue; } // 7e4b53: jle 0x7e4bc6
        pc = 0x7e4b55; continue;
      case 0x7e4b55:
        R.esi = (R.pop()) | 0; // 7e4b55: pop esi
        R.eax = (0x1) | 0; // 7e4b56: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7e4b5b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e4b5c: add esp, 0x200
        return R.ret(0); // 7e4b62: ret 
      case 0x7e4b63:
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 7e4b63: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 7e4b67: lea eax, [esp + 0x108]
        R.push((R.edx >>> 0)); // 7e4b6e: push edx
        R.push((R.eax >>> 0)); // 7e4b6f: push eax
        R.push(0x0); // 7e4b70: push 0
        R.push(0x0); // 7e4b72: push 0
        R.push(0xa7a088); // 7e4b74: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e4b79: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e4b7e: add esp, 0x14
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 7e4b81: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 7e4b85: lea edx, [esp + 0x108]
        R.push(0xd8); // 7e4b8c: push 0xd8
        R.push((R.ecx >>> 0)); // 7e4b91: push ecx
        R.push((R.edx >>> 0)); // 7e4b92: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7e4b93: call 0x90d130
        R.push((R.eax >>> 0)); // 7e4b98: push eax
        R.push(0x9870e8); // 7e4b99: push 0x9870e8
        R.push(0xae24d0); // 7e4b9e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e4ba3: call 0x944c9f
        R.push(0x0); // 7e4ba8: push 0
        R.push(0xae24d0); // 7e4baa: push 0xae24d0
        R.push(0x9870e0); // 7e4baf: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7e4bb4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7e4bb9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7e4bbc: mov dword ptr [0xb67a34], 0
        pc = 0x7e4bc6; continue;
      case 0x7e4bc6:
        R.esi = (R.pop()) | 0; // 7e4bc6: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e4bc7: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7e4bc9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e4bca: add esp, 0x200
        return R.ret(0); // 7e4bd0: ret 
      default: throw new Error(`f_7e4b00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
