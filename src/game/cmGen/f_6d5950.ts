// 0x6d5950 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6ce310=7tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d5950(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d5950;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d5950:
        R.push((R.ecx >>> 0)); // 6d5950: push ecx
        R.eax = (((R.esp + 0x2) | 0)) | 0; // 6d5951: lea eax, [esp + 2]
        R.push(0x0); // 6d5955: push 0
        R.edx = (((R.esp + 0x5) | 0)) | 0; // 6d5957: lea edx, [esp + 5]
        R.push((R.eax >>> 0)); // 6d595b: push eax
        R.push((R.edx >>> 0)); // 6d595c: push edx
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 6d595d: lea eax, [esp + 0xf]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 6d5961: lea edx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 6d5965: push eax
        R.push((R.edx >>> 0)); // 6d5966: push edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6d5967: mov edx, dword ptr [esp + 0x1c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6d596b: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 6d596f: push eax
        R.push((R.edx >>> 0)); // 6d5970: push edx
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 6d5971: call 0x6ce310
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d5976: mov al, byte ptr [esp + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d597a: mov cl, byte ptr [esp]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d597e: cmp al, cl
        if (R.cL) { pc = 0x6d59a4; continue; } // 6d5980: jl 0x6d59a4
        pc = 0x6d5982; continue;
      case 0x6d5982:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d5982: mov dl, byte ptr [esp + 1]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d5986: test dl, dl
        if (R.zf) { pc = 0x6d599e; continue; } // 6d5988: je 0x6d599e
        pc = 0x6d598a; continue;
      case 0x6d598a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d598a: mov dl, byte ptr [esp + 2]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d598e: test dl, dl
        if (!R.zf) { pc = 0x6d599e; continue; } // 6d5990: jne 0x6d599e
        pc = 0x6d5992; continue;
      case 0x6d5992:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d5992: mov dl, byte ptr [esp + 3]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d5996: test dl, dl
        if (!R.zf) { pc = 0x6d599e; continue; } // 6d5998: jne 0x6d599e
        pc = 0x6d599a; continue;
      case 0x6d599a:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d599a: cmp al, cl
        if (R.cLE) { pc = 0x6d59a4; continue; } // 6d599c: jle 0x6d59a4
        pc = 0x6d599e; continue;
      case 0x6d599e:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d599e: xor al, al
        R.ecx = (R.pop()) | 0; // 6d59a0: pop ecx
        return R.ret(1); // 6d59a1: ret 4
      case 0x6d59a4:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6d59a4: mov al, 1
        R.ecx = (R.pop()) | 0; // 6d59a6: pop ecx
        return R.ret(1); // 6d59a7: ret 4
      default: throw new Error(`f_6d5950: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
