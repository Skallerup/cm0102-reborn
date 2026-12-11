// 0x84b8b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53dba0=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_84b8b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x84b8b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x84b8b0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 84b8b0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x1f4, 32)) | 0; // 84b8b4: sub esp, 0x1f4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84b8ba: test eax, eax
        if (!R.zf) { pc = 0x84b8c5; continue; } // 84b8bc: jne 0x84b8c5
        pc = 0x84b8be; continue;
      case 0x84b8be:
        R.esp = (R.add((R.esp >>> 0), 0x1f4, 32)) | 0; // 84b8be: add esp, 0x1f4
        return R.ret(0); // 84b8c4: ret 
      case 0x84b8c5:
        R.push((R.ebx >>> 0)); // 84b8c5: push ebx
        R.push((R.esi >>> 0)); // 84b8c6: push esi
        R.push(0x1); // 84b8c7: push 1
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 84b8c9: lea ecx, [esp + 0xc]
        R.push(0x1f4); // 84b8cd: push 0x1f4
        R.push((R.ecx >>> 0)); // 84b8d2: push ecx
        R.push((R.eax >>> 0)); // 84b8d3: push eax
        R.call(0x53dba0, { n: 4, thisEcx: false, calleeClean: false }); // 84b8d4: call 0x53dba0
        R.esi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 84b8d9: mov esi, dword ptr [esp + 0x214]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 84b8e0: add esp, 0x10
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 84b8e3: lea eax, [esp + 8]
        pc = 0x84b8e7; continue;
      case 0x84b8e7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 84b8e7: mov dl, byte ptr [eax]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 84b8e9: mov bl, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 84b8eb: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 84b8ed: cmp dl, bl
        if (!R.zf) { pc = 0x84b91f; continue; } // 84b8ef: jne 0x84b91f
        pc = 0x84b8f1; continue;
      case 0x84b8f1:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 84b8f1: test cl, cl
        if (R.zf) { pc = 0x84b90b; continue; } // 84b8f3: je 0x84b90b
        pc = 0x84b8f5; continue;
      case 0x84b8f5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 84b8f5: mov dl, byte ptr [eax + 1]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 84b8f8: mov bl, byte ptr [esi + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 84b8fb: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 84b8fd: cmp dl, bl
        if (!R.zf) { pc = 0x84b91f; continue; } // 84b8ff: jne 0x84b91f
        pc = 0x84b901; continue;
      case 0x84b901:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 84b901: add eax, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 84b904: add esi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 84b907: test cl, cl
        if (!R.zf) { pc = 0x84b8e7; continue; } // 84b909: jne 0x84b8e7
        pc = 0x84b90b; continue;
      case 0x84b90b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 84b90b: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 84b90d: xor ecx, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84b90f: test eax, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 84b911: sete cl
        R.esi = (R.pop()) | 0; // 84b914: pop esi
        R.eax = ((R.ecx >>> 0)) | 0; // 84b915: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 84b917: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1f4, 32)) | 0; // 84b918: add esp, 0x1f4
        return R.ret(0); // 84b91e: ret 
      case 0x84b91f:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 84b91f: sbb eax, eax
        R.esi = (R.pop()) | 0; // 84b921: pop esi
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 84b922: sbb eax, -1
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 84b925: xor ecx, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84b927: test eax, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 84b929: sete cl
        R.eax = ((R.ecx >>> 0)) | 0; // 84b92c: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 84b92e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1f4, 32)) | 0; // 84b92f: add esp, 0x1f4
        return R.ret(0); // 84b935: ret 
      default: throw new Error(`f_84b8b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
