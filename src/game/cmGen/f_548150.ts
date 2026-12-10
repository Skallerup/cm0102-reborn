// 0x548150 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5481a0=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_548150(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x548150;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x548150:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 548150: mov eax, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 548154: push ebx
        R.push((R.ebp >>> 0)); // 548155: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 548156: mov ebp, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 54815a: push esi
        R.push((R.edi >>> 0)); // 54815b: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 54815c: xor bl, bl
        R.esi = (((R.eax + 0xd7) | 0)) | 0; // 54815e: lea esi, [eax + 0xd7]
        R.edi = (0x32) | 0; // 548164: mov edi, 0x32
        pc = 0x548169; continue;
      case 0x548169:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 548169: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 54816b: test eax, eax
        if (R.zf) { pc = 0x548185; continue; } // 54816d: je 0x548185
        pc = 0x54816f; continue;
      case 0x54816f:
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 54816f: mov ecx, dword ptr [eax + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 548172: test ecx, ecx
        if (R.zf) { pc = 0x548185; continue; } // 548174: je 0x548185
        pc = 0x548176; continue;
      case 0x548176:
        R.push((R.eax >>> 0)); // 548176: push eax
        R.call(0x5481a0, { n: 1, thisEcx: true, calleeClean: false }); // 548177: call 0x5481a0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 54817c: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 54817f: cmp eax, ebp
        if (!R.zf) { pc = 0x548185; continue; } // 548181: jne 0x548185
        pc = 0x548183; continue;
      case 0x548183:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 548183: inc bl
        pc = 0x548185; continue;
      case 0x548185:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 548185: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 548188: dec edi
        if (!R.zf) { pc = 0x548169; continue; } // 548189: jne 0x548169
        pc = 0x54818b; continue;
      case 0x54818b:
        R.edi = (R.pop()) | 0; // 54818b: pop edi
        R.esi = (R.pop()) | 0; // 54818c: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 54818d: mov al, bl
        R.ebp = (R.pop()) | 0; // 54818f: pop ebp
        R.ebx = (R.pop()) | 0; // 548190: pop ebx
        return R.ret(0); // 548191: ret 
      default: throw new Error(`f_548150: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
