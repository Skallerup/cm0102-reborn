// 0x8c6ae0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d020=0t, 68d040=7t, 68d1b0=0t, 8c41c0=4tc, 8c47d0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c6ae0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c6ae0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c6ae0:
        R.push(0xffffffff); // 8c6ae0: push -1
        R.push(0x963d18); // 8c6ae2: push 0x963d18
        R.eax = (0) | 0; // 8c6ae7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c6aed: push eax
        /* fs */ // 8c6aee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 8c6af5: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 8c6af8: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 8c6af9: mov ebx, ecx
        R.push((R.esi >>> 0)); // 8c6afb: push esi
        R.push((R.edi >>> 0)); // 8c6afc: push edi
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8c6afd: lea ecx, [esp + 0xc]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8c6b01: call 0x68d020
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8c6b06: mov edi, dword ptr [esp + 0x2c]
        R.push(0x0); // 8c6b0a: push 0
        R.push(0x0); // 8c6b0c: push 0
        R.push((R.edi >>> 0)); // 8c6b0e: push edi
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8c6b0f: mov eax, dword ptr [edi + 0xc]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 8c6b12: mov dword ptr [esp + 0x30], 0
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6b1a: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c6b1d: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6b20: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c6b23: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c6b28: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c6b2b: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c6b2c: mov ecx, ebx
        R.call(0x8c41c0, { n: 4, thisEcx: true, calleeClean: true }); // 8c6b2e: call 0x8c41c0
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c6b33: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6b36: test eax, eax
        if (R.zf) { pc = 0x8c6b98; continue; } // 8c6b38: je 0x8c6b98
        pc = 0x8c6b3a; continue;
      case 0x8c6b3a:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c6b3a: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c6b3d: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c6b40: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c6b43: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 8c6b48: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c6b4a: test esi, esi
        if (R.zf) { pc = 0x8c6b98; continue; } // 8c6b4c: je 0x8c6b98
        pc = 0x8c6b4e; continue;
      case 0x8c6b4e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c6b4e: mov eax, dword ptr [esi]
        R.push(0x0); // 8c6b50: push 0
        R.push(0x0); // 8c6b52: push 0
        R.push((R.edi >>> 0)); // 8c6b54: push edi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6b55: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c6b58: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6b5b: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c6b5e: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c6b63: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c6b66: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c6b67: mov ecx, ebx
        R.call(0x8c41c0, { n: 4, thisEcx: true, calleeClean: true }); // 8c6b69: call 0x8c41c0
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c6b6e: mov esi, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c6b70: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 8c6b76: lea edx, [esi + esi*4]
        R.eax = (((R.esi + R.edx * 2) | 0)) | 0; // 8c6b79: lea eax, [esi + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6b7c: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c6b7f: lea edx, [ecx + eax*2]
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c6b82: mov ecx, ebx
        R.push((R.edx >>> 0)); // 8c6b84: push edx
        R.call(0x8c47d0, { n: 1, thisEcx: true, calleeClean: true }); // 8c6b85: call 0x8c47d0
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c6b8a: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c6b8d: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 8c6b92: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c6b94: test esi, esi
        if (!R.zf) { pc = 0x8c6b4e; continue; } // 8c6b96: jne 0x8c6b4e
        pc = 0x8c6b98; continue;
      case 0x8c6b98:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8c6b98: lea ecx, [esp + 0xc]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0xffffffff); // 8c6b9c: mov dword ptr [esp + 0x24], 0xffffffff
        R.call(0x68d040, { n: 7, thisEcx: true, calleeClean: false }); // 8c6ba4: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c6ba9: mov ecx, dword ptr [esp + 0x1c]
        R.edi = (R.pop()) | 0; // 8c6bad: pop edi
        R.esi = (R.pop()) | 0; // 8c6bae: pop esi
        R.ebx = (R.pop()) | 0; // 8c6baf: pop ebx
        /* fs */ // 8c6bb0: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8c6bb7: add esp, 0x1c
        return R.ret(1); // 8c6bba: ret 4
      default: throw new Error(`f_8c6ae0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
