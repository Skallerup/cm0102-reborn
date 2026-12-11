// 0x6e1a40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6e1cf0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6e1a40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e1a40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6e1a40:
        R.push((R.ecx >>> 0)); // 6e1a40: push ecx
        R.push((R.ebx >>> 0)); // 6e1a41: push ebx
        R.push((R.ebp >>> 0)); // 6e1a42: push ebp
        R.push((R.esi >>> 0)); // 6e1a43: push esi
        R.push((R.edi >>> 0)); // 6e1a44: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6e1a45: mov edi, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6e1a47: xor ebp, ebp
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xff); // 6e1a49: mov byte ptr [esp + 0x13], 0xff
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e1a4e: xor bl, bl
        R.esi = (R.m.u32(((R.edi + 0x23) | 0) >>> 0)) | 0; // 6e1a50: mov esi, dword ptr [edi + 0x23]
        pc = 0x6e1a53; continue;
      case 0x6e1a53:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1a53: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e1a56: test al, al
        if (R.cL) { pc = 0x6e1a7d; continue; } // 6e1a58: jl 0x6e1a7d
        pc = 0x6e1a5a; continue;
      case 0x6e1a5a:
        R.eax = (R.m.u32(((R.edi + 0x2f) | 0) >>> 0)) | 0; // 6e1a5a: mov eax, dword ptr [edi + 0x2f]
        R.push((R.eax >>> 0)); // 6e1a5d: push eax
        R.push((R.esi >>> 0)); // 6e1a5e: push esi
        R.push(0x0); // 6e1a5f: push 0
        R.call(0x6e1cf0, { n: 3, thisEcx: false, calleeClean: false }); // 6e1a61: call 0x6e1cf0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1a66: mov cl, byte ptr [esp + 0x1f]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6e1a6a: add esp, 0xc
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6e1a6d: cmp cl, 0xff
        if (R.zf) { pc = 0x6e1a77; continue; } // 6e1a70: je 0x6e1a77
        pc = 0x6e1a72; continue;
      case 0x6e1a72:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 6e1a72: cmp ax, bp
        if (R.cLE) { pc = 0x6e1a7d; continue; } // 6e1a75: jle 0x6e1a7d
        pc = 0x6e1a77; continue;
      case 0x6e1a77:
        R.ebp = ((R.eax >>> 0)) | 0; // 6e1a77: mov ebp, eax
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6e1a79: mov byte ptr [esp + 0x13], bl
        pc = 0x6e1a7d; continue;
      case 0x6e1a7d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e1a7d: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6e1a7f: add esi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6e1a85: cmp bl, 0x14
        if (R.cL) { pc = 0x6e1a53; continue; } // 6e1a88: jl 0x6e1a53
        pc = 0x6e1a8a; continue;
      case 0x6e1a8a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1a8a: mov al, byte ptr [esp + 0x13]
        R.edi = (R.pop()) | 0; // 6e1a8e: pop edi
        R.esi = (R.pop()) | 0; // 6e1a8f: pop esi
        R.ebp = (R.pop()) | 0; // 6e1a90: pop ebp
        R.ebx = (R.pop()) | 0; // 6e1a91: pop ebx
        R.ecx = (R.pop()) | 0; // 6e1a92: pop ecx
        return R.ret(0); // 6e1a93: ret 
      default: throw new Error(`f_6e1a40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
