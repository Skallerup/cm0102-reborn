// 0x85add0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85add0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85add0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x85add0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 85add0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 85add4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85adda: test eax, eax
        if (!R.zf) { pc = 0x85ae4c; continue; } // 85addc: jne 0x85ae4c
        pc = 0x85adde; continue;
      case 0x85adde:
        R.eax = (((R.esp) | 0)) | 0; // 85adde: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 85ade2: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 85ade9: push eax
        R.push((R.ecx >>> 0)); // 85adea: push ecx
        R.push(0x0); // 85adeb: push 0
        R.push(0x0); // 85aded: push 0
        R.push(0xa82b88); // 85adef: push 0xa82b88
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85adf4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85adf9: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 85adfc: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 85ae00: lea eax, [esp + 0x100]
        R.push(0x4b0); // 85ae07: push 0x4b0
        R.push((R.edx >>> 0)); // 85ae0c: push edx
        R.push((R.eax >>> 0)); // 85ae0d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 85ae0e: call 0x90d130
        R.push((R.eax >>> 0)); // 85ae13: push eax
        R.push(0x9870e8); // 85ae14: push 0x9870e8
        R.push(0xae24d0); // 85ae19: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 85ae1e: call 0x944c9f
        R.push(0x0); // 85ae23: push 0
        R.push(0xae24d0); // 85ae25: push 0xae24d0
        R.push(0x9870e0); // 85ae2a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 85ae2f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 85ae34: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 85ae37: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85ae41: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 85ae43: add esp, 0x200
        return R.ret(2); // 85ae49: ret 8
      case 0x85ae4c:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 85ae4c: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ae4f: test eax, eax
        if (!R.zf) { pc = 0x85ae5c; continue; } // 85ae51: jne 0x85ae5c
        pc = 0x85ae53; continue;
      case 0x85ae53:
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 85ae53: add esp, 0x200
        return R.ret(2); // 85ae59: ret 8
      case 0x85ae5c:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85ae5c: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 85ae5e: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 85ae64: mov eax, dword ptr [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ae67: test eax, eax
        if (!R.zf) { pc = 0x85ae74; continue; } // 85ae69: jne 0x85ae74
        pc = 0x85ae6b; continue;
      case 0x85ae6b:
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 85ae6b: add esp, 0x200
        return R.ret(2); // 85ae71: ret 8
      case 0x85ae74:
        R.push((R.ebx >>> 0)); // 85ae74: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x52) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ae75: mov bl, byte ptr [eax + 0x52]
        R.edx = ((R.edx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 85ae78: mov dl, 2
        R.logic(((R.edx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 85ae7a: test dl, bl
        R.ebx = (R.pop()) | 0; // 85ae7c: pop ebx
        if (!R.zf) { pc = 0x85ae8a; continue; } // 85ae7d: jne 0x85ae8a
        pc = 0x85ae7f; continue;
      case 0x85ae7f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85ae7f: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 85ae81: add esp, 0x200
        return R.ret(2); // 85ae87: ret 8
      case 0x85ae8a:
        R.eax = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 85ae8a: mov eax, dword ptr [esp + 0x208]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ae91: test eax, eax
        if (R.zf) { pc = 0x85aeaa; continue; } // 85ae93: je 0x85aeaa
        pc = 0x85ae95; continue;
      case 0x85ae95:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85ae95: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 85ae97: mov ecx, dword ptr [ecx + eax*4]
        R.logic(R.m.u8(((R.ecx + 0x52) | 0) >>> 0) & ((R.edx >>> 0) & 0xff), 8); // 85ae9a: test byte ptr [ecx + 0x52], dl
        if (!R.zf) { pc = 0x85aeaa; continue; } // 85ae9d: jne 0x85aeaa
        pc = 0x85ae9f; continue;
      case 0x85ae9f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85ae9f: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 85aea1: add esp, 0x200
        return R.ret(2); // 85aea7: ret 8
      case 0x85aeaa:
        R.eax = (0x1) | 0; // 85aeaa: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 85aeaf: add esp, 0x200
        return R.ret(2); // 85aeb5: ret 8
      default: throw new Error(`f_85add0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
