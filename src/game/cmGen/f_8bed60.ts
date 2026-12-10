// 0x8bed60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cc490=7tc, 85e410=0t, 85e590=6tc, 8be300=2tc, 8e5680=0t, 8e5710=40t, 8e7810=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8bed60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8bed60;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8bed60:
        R.push(0xffffffff); // 8bed60: push -1
        R.push(0x963ac3); // 8bed62: push 0x963ac3
        R.eax = (0) | 0; // 8bed67: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8bed6d: push eax
        /* fs */ // 8bed6e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x94, 32)) | 0; // 8bed75: sub esp, 0x94
        R.push((R.ebx >>> 0)); // 8bed7b: push ebx
        R.push((R.esi >>> 0)); // 8bed7c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8bed7d: mov esi, ecx
        R.push((R.edi >>> 0)); // 8bed7f: push edi
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8bed80: lea ecx, [esp + 0xc]
        R.call(0x8e5680, { n: 0, thisEcx: true, calleeClean: false }); // 8bed84: call 0x8e5680
        R.edi = (R.m.u32(((R.esp + 0xb4) | 0) >>> 0)) | 0; // 8bed89: mov edi, dword ptr [esp + 0xb4]
        R.ebx = (R.m.u32(((R.esp + 0xb0) | 0) >>> 0)) | 0; // 8bed90: mov ebx, dword ptr [esp + 0xb0]
        R.push((R.edi >>> 0)); // 8bed97: push edi
        R.push((R.ebx >>> 0)); // 8bed98: push ebx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8bed99: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0xb0) | 0) >>> 0, 0x0); // 8bed9d: mov dword ptr [esp + 0xb0], 0
        R.call(0x8e7810, { n: 2, thisEcx: true, calleeClean: true }); // 8beda8: call 0x8e7810
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 8bedad: lea ecx, [esp + 0x50]
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 8bedb1: call 0x85e410
        R.eax = (R.m.u32(((R.esp + 0xc4) | 0) >>> 0)) | 0; // 8bedb6: mov eax, dword ptr [esp + 0xc4]
        R.ecx = (R.m.u32(((R.esp + 0xc0) | 0) >>> 0)) | 0; // 8bedbd: mov ecx, dword ptr [esp + 0xc0]
        R.edx = (R.m.u32(((R.esp + 0xbc) | 0) >>> 0)) | 0; // 8bedc4: mov edx, dword ptr [esp + 0xbc]
        R.push((R.eax >>> 0)); // 8bedcb: push eax
        R.eax = (R.m.u32(((R.esp + 0xbc) | 0) >>> 0)) | 0; // 8bedcc: mov eax, dword ptr [esp + 0xbc]
        R.push((R.ecx >>> 0)); // 8bedd3: push ecx
        R.push((R.edx >>> 0)); // 8bedd4: push edx
        R.push((R.eax >>> 0)); // 8bedd5: push eax
        R.push((R.edi >>> 0)); // 8bedd6: push edi
        R.push((R.ebx >>> 0)); // 8bedd7: push ebx
        R.ecx = (((R.esp + 0x68) | 0)) | 0; // 8bedd8: lea ecx, [esp + 0x68]
        R.m.w8(((R.esp + 0xc0) | 0) >>> 0, 0x1); // 8beddc: mov byte ptr [esp + 0xc0], 1
        R.call(0x85e590, { n: 6, thisEcx: true, calleeClean: true }); // 8bede4: call 0x85e590
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 8bede9: lea ecx, [esp + 0x50]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 8beded: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 8bedf1: push ecx
        R.push((R.edx >>> 0)); // 8bedf2: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 8bedf3: mov ecx, esi
        R.call(0x8be300, { n: 2, thisEcx: true, calleeClean: true }); // 8bedf5: call 0x8be300
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8bedfa: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8bedfe: mov ecx, dword ptr [esp + 0x2c]
        R.push(0x0); // 8bee02: push 0
        R.push(0x1); // 8bee04: push 1
        R.push(0x0); // 8bee06: push 0
        R.push(0xb); // 8bee08: push 0xb
        R.push((R.eax >>> 0)); // 8bee0a: push eax
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 8bee0b: lea edx, [esp + 0x64]
        R.push((R.ecx >>> 0)); // 8bee0f: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bee10: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8bee16: push edx
        R.call(0x4cc490, { n: 7, thisEcx: true, calleeClean: true }); // 8bee17: call 0x4cc490
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8bee1c: mov esi, dword ptr [esp + 0x2c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8bee20: lea ecx, [esp + 0xc]
        R.m.w32(((R.esp + 0xa8) | 0) >>> 0, 0xffffffff); // 8bee24: mov dword ptr [esp + 0xa8], 0xffffffff
        R.call(0x8e5710, { n: 40, thisEcx: true, calleeClean: false }); // 8bee2f: call 0x8e5710
        R.ecx = (R.m.u32(((R.esp + 0xa0) | 0) >>> 0)) | 0; // 8bee34: mov ecx, dword ptr [esp + 0xa0]
        R.eax = ((R.esi >>> 0)) | 0; // 8bee3b: mov eax, esi
        R.edi = (R.pop()) | 0; // 8bee3d: pop edi
        R.esi = (R.pop()) | 0; // 8bee3e: pop esi
        R.ebx = (R.pop()) | 0; // 8bee3f: pop ebx
        /* fs */ // 8bee40: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xa0, 32)) | 0; // 8bee47: add esp, 0xa0
        return R.ret(6); // 8bee4d: ret 0x18
      default: throw new Error(`f_8bed60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
