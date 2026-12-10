// 0x4dade0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4dade0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4dade0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4dade0:
        R.eax = (0) | 0; // 4dade0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 4dade6: push -1
        R.push(0x95700b); // 4dade8: push 0x95700b
        R.push((R.eax >>> 0)); // 4daded: push eax
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4dadee: mov ecx, dword ptr [0xb7431c]
        /* fs */ // 4dadf4: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 4dadfb: sub esp, 0xe0
        R.push((R.edi >>> 0)); // 4dae01: push edi
        R.edi = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 4dae02: mov edi, dword ptr [esp + 0xf8]
        R.push((R.edi >>> 0)); // 4dae09: push edi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 4dae0a: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4dae0f: test eax, eax
        if (R.zf) { pc = 0x4dae9e; continue; } // 4dae11: je 0x4dae9e
        pc = 0x4dae17; continue;
      case 0x4dae17:
        R.push((R.esi >>> 0)); // 4dae17: push esi
        R.push(0x0); // 4dae18: push 0
        R.push(0xbbc); // 4dae1a: push 0xbbc
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4dae1f: lea ecx, [esp + 0x10]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 4dae23: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 4dae28: mov esi, dword ptr [esp + 0xf8]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4dae2f: lea ecx, [esp + 8]
        R.m.w32(((R.esp + 0xf0) | 0) >>> 0, 0x0); // 4dae33: mov dword ptr [esp + 0xf0], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4dae3e: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 4dae40: push eax
        R.push(0x0); // 4dae41: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4dae43: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4dae48: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 4dae4b: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4dae4e: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 4dae52: push edx
        R.push(0x1); // 4dae53: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4dae55: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4dae5a: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 4dae5d: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 4dae60: push ecx
        R.push(0x2); // 4dae61: push 2
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4dae63: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4dae67: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4dae6c: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4dae6f: lea ecx, [esp + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 4dae73: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 4dae76: push eax
        R.push(0x3); // 4dae77: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4dae79: call 0x785790
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4dae7e: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 4dae80: push ecx
        R.push(0x4); // 4dae81: push 4
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4dae83: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4dae87: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4dae8c: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 4dae92: lea edx, [esp + 8]
        R.push((R.edi >>> 0)); // 4dae96: push edi
        R.push((R.edx >>> 0)); // 4dae97: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 4dae98: call 0x7861e0
        R.esi = (R.pop()) | 0; // 4dae9d: pop esi
        pc = 0x4dae9e; continue;
      case 0x4dae9e:
        R.ecx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 4dae9e: mov ecx, dword ptr [esp + 0xe4]
        R.edi = (R.pop()) | 0; // 4daea5: pop edi
        /* fs */ // 4daea6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 4daead: add esp, 0xec
        return R.ret(2); // 4daeb3: ret 8
      default: throw new Error(`f_4dade0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
