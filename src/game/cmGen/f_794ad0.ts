// 0x794ad0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d020=0t, 794be0=1tc, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_794ad0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x794ad0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x794ad0:
        R.push(0xffffffff); // 794ad0: push -1
        R.push(0x95e98b); // 794ad2: push 0x95e98b
        R.eax = (0) | 0; // 794ad7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 794add: push eax
        /* fs */ // 794ade: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 794ae5: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 794ae8: push ebx
        R.push((R.ebp >>> 0)); // 794ae9: push ebp
        R.push((R.esi >>> 0)); // 794aea: push esi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 794aeb: xor ebp, ebp
        R.push((R.edi >>> 0)); // 794aed: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 794aee: mov dword ptr [esp + 0x10], ecx
        R.esi = ((R.ecx >>> 0)) | 0; // 794af2: mov esi, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x10); // 794af4: mov dword ptr [esp + 0x14], 0x10
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 794afc: or ebx, 0xffffffff
        pc = 0x794aff; continue;
      case 0x794aff:
        R.edi = (0x2) | 0; // 794aff: mov edi, 2
        pc = 0x794b04; continue;
      case 0x794b04:
        R.push(0xe); // 794b04: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 794b06: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 794b0b: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 794b0e: mov dword ptr [esp + 0x18], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 794b12: cmp eax, ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 794b14: mov dword ptr [esp + 0x24], ebp
        if (R.zf) { pc = 0x794b23; continue; } // 794b18: je 0x794b23
        pc = 0x794b1a; continue;
      case 0x794b1a:
        R.ecx = ((R.eax >>> 0)) | 0; // 794b1a: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 794b1c: call 0x68d020
        pc = 0x794b25; continue; // 794b21: jmp 0x794b25
      case 0x794b23:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 794b23: xor eax, eax
        pc = 0x794b25; continue;
      case 0x794b25:
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 794b25: mov dword ptr [esi], eax
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 794b27: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 794b2a: dec edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 794b2b: mov dword ptr [esp + 0x24], ebx
        if (!R.zf) { pc = 0x794b04; continue; } // 794b2f: jne 0x794b04
        pc = 0x794b31; continue;
      case 0x794b31:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 794b31: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 794b35: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 794b36: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x794aff; continue; } // 794b3a: jne 0x794aff
        pc = 0x794b3c; continue;
      case 0x794b3c:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 794b3c: mov ecx, dword ptr [esp + 0x2c]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 794b40: cmp ecx, ebp
        if (R.zf) { pc = 0x794b78; continue; } // 794b42: je 0x794b78
        pc = 0x794b44; continue;
      case 0x794b44:
        R.eax = (R.m.u32(((0xdd7110) | 0) >>> 0)) | 0; // 794b44: mov eax, dword ptr [0xdd7110]
        R.edx = R.eax < 0 ? -1 : 0; // 794b49: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 794b4a: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 794b4c: sub eax, edx
        R.sub((R.eax >>> 0), 0x3e032, 32); // 794b4e: cmp eax, 0x3e032
        if (R.cLE) { pc = 0x794b78; continue; } // 794b53: jle 0x794b78
        pc = 0x794b55; continue;
      case 0x794b55:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 794b55: mov esi, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 794b59: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 794b5a: mov ecx, esi
        R.call(0x794be0, { n: 1, thisEcx: true, calleeClean: true }); // 794b5c: call 0x794be0
        R.eax = ((R.esi >>> 0)) | 0; // 794b61: mov eax, esi
        R.edi = (R.pop()) | 0; // 794b63: pop edi
        R.esi = (R.pop()) | 0; // 794b64: pop esi
        R.ebp = (R.pop()) | 0; // 794b65: pop ebp
        R.ebx = (R.pop()) | 0; // 794b66: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 794b67: mov ecx, dword ptr [esp + 0xc]
        /* fs */ // 794b6b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 794b72: add esp, 0x18
        return R.ret(1); // 794b75: ret 4
      case 0x794b78:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 794b78: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 794b7c: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 794b80: pop edi
        R.esi = (R.pop()) | 0; // 794b81: pop esi
        R.ebp = (R.pop()) | 0; // 794b82: pop ebp
        R.ebx = (R.pop()) | 0; // 794b83: pop ebx
        /* fs */ // 794b84: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 794b8b: add esp, 0x18
        return R.ret(1); // 794b8e: ret 4
      default: throw new Error(`f_794ad0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
