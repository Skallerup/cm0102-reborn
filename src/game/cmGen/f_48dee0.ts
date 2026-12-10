// 0x48dee0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48dee0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48dee0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x48dee0:
        R.push((R.ebx >>> 0)); // 48dee0: push ebx
        R.push((R.esi >>> 0)); // 48dee1: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 48dee2: mov esi, dword ptr [esp + 0xc]
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 48dee6: mov edx, dword ptr [esi + 0x53]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 48dee9: test edx, edx
        if (R.zf) { pc = 0x48df15; continue; } // 48deeb: je 0x48df15
        pc = 0x48deed; continue;
      case 0x48deed:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 48deed: xor cl, cl
        pc = 0x48deef; continue;
      case 0x48deef:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 48deef: movsx eax, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 48def2: lea eax, [eax + eax*8]
        R.eax = (R.m.u32(((R.eax * 8 + 0xb63d60) | 0) >>> 0)) | 0; // 48def5: mov eax, dword ptr [eax*8 + 0xb63d60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48defc: test eax, eax
        if (R.zf) { pc = 0x48df0e; continue; } // 48defe: je 0x48df0e
        pc = 0x48df00; continue;
      case 0x48df00:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48df00: mov bl, byte ptr [eax + 0x11c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 48df06: test bl, bl
        if (R.zf) { pc = 0x48df0e; continue; } // 48df08: je 0x48df0e
        pc = 0x48df0a; continue;
      case 0x48df0a:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 48df0a: cmp eax, edx
        if (R.zf) { pc = 0x48df29; continue; } // 48df0c: je 0x48df29
        pc = 0x48df0e; continue;
      case 0x48df0e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 48df0e: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x23, 8); // 48df10: cmp cl, 0x23
        if (R.cL) { pc = 0x48deef; continue; } // 48df13: jl 0x48deef
        pc = 0x48df15; continue;
      case 0x48df15:
        R.push((R.esi >>> 0)); // 48df15: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 48df16: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48df1b: add esp, 4
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 48df1e: neg eax
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 48df20: sbb al, al
        R.esi = (R.pop()) | 0; // 48df22: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 48df23: and al, 0xfd
        R.ebx = (R.pop()) | 0; // 48df25: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 48df26: add al, 3
        return R.ret(0); // 48df28: ret 
      case 0x48df29:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 48df29: movsx eax, cl
        R.esi = (R.pop()) | 0; // 48df2c: pop esi
        R.ebx = (R.pop()) | 0; // 48df2d: pop ebx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 48df2e: lea ecx, [eax + eax*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx * 8 + 0xb63d74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48df31: mov al, byte ptr [ecx*8 + 0xb63d74]
        return R.ret(0); // 48df38: ret 
      default: throw new Error(`f_48dee0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
