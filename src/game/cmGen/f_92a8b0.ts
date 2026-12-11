// 0x92a8b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=0, 5fa730=5tc, 90d130=0, 92ae60=5c, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92a8b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92a8b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92a8b0:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 92a8b0: sub esp, 0x208
        R.push((R.esi >>> 0)); // 92a8b6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 92a8b7: mov esi, ecx
        R.push(0x30); // 92a8b9: push 0x30
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, 0xc); // 92a8bb: mov dword ptr [esi + 0xf2], 0xc
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 92a8c5: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92a8ca: add esp, 4
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.eax >>> 0)); // 92a8cd: mov dword ptr [esi + 0xee], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92a8d3: test eax, eax
        if (!R.zf) { pc = 0x92a944; continue; } // 92a8d5: jne 0x92a944
        pc = 0x92a8d7; continue;
      case 0x92a8d7:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 92a8d7: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 92a8db: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 92a8e2: push eax
        R.push((R.ecx >>> 0)); // 92a8e3: push ecx
        R.push(0x0); // 92a8e4: push 0
        R.push(0x0); // 92a8e6: push 0
        R.push(0xad5764); // 92a8e8: push 0xad5764
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92a8ed: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92a8f2: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 92a8f5: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 92a8f9: lea eax, [esp + 0x10c]
        R.push(0x3fb); // 92a900: push 0x3fb
        R.push((R.edx >>> 0)); // 92a905: push edx
        R.push((R.eax >>> 0)); // 92a906: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92a907: call 0x90d130
        R.push((R.eax >>> 0)); // 92a90c: push eax
        R.push(0x9870e8); // 92a90d: push 0x9870e8
        R.push(0xae24d0); // 92a912: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92a917: call 0x944c9f
        R.push(0x0); // 92a91c: push 0
        R.push(0xae24d0); // 92a91e: push 0xae24d0
        R.push(0x9870e0); // 92a923: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92a928: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92a92d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 92a930: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92a93a: xor eax, eax
        R.esi = (R.pop()) | 0; // 92a93c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 92a93d: add esp, 0x208
        return R.ret(0); // 92a943: ret 
      case 0x92a944:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92a944: mov ax, word ptr [esi + 0x40]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 92a948: lea ecx, [esp + 8]
        R.push(0x1); // 92a94c: push 1
        R.push((R.ecx >>> 0)); // 92a94e: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 92a94f: mov ecx, dword ptr [esi + 4]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 92a952: lea edx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 92a956: push edx
        R.push((R.eax >>> 0)); // 92a957: push eax
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 92a958: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 92a95a: mov ecx, dword ptr [0xb5e134]
        R.push((R.edx >>> 0)); // 92a960: push edx
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 92a961: call 0x5fa730
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 92a966: test al, al
        if (!R.zf) { pc = 0x92a9dd; continue; } // 92a968: jne 0x92a9dd
        pc = 0x92a96a; continue;
      case 0x92a96a:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 92a96a: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 92a971: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 92a975: push eax
        R.push((R.ecx >>> 0)); // 92a976: push ecx
        R.push(0x0); // 92a977: push 0
        R.push(0x0); // 92a979: push 0
        R.push(0xad5764); // 92a97b: push 0xad5764
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92a980: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92a985: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 92a988: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 92a98f: lea eax, [esp + 0xc]
        R.push(0x402); // 92a993: push 0x402
        R.push((R.edx >>> 0)); // 92a998: push edx
        R.push((R.eax >>> 0)); // 92a999: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92a99a: call 0x90d130
        R.push((R.eax >>> 0)); // 92a99f: push eax
        R.push(0x9870e8); // 92a9a0: push 0x9870e8
        R.push(0xae24d0); // 92a9a5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92a9aa: call 0x944c9f
        R.push(0x0); // 92a9af: push 0
        R.push(0xae24d0); // 92a9b1: push 0xae24d0
        R.push(0x9870e0); // 92a9b6: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 92a9bb: call 0x5e8290
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 92a9c0: mov ecx, dword ptr [0xae2350]
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 92a9c6: mov dword ptr [0xb67a34], 0
        R.push((R.ecx >>> 0)); // 92a9d0: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 92a9d1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 92a9d6: add esp, 0x28
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 92a9d9: mov dword ptr [esp + 4], eax
        pc = 0x92a9dd; continue;
      case 0x92a9dd:
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92a9dd: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 92a9e3: mov eax, dword ptr [0x9cfa08]
        R.push(0xffffffff); // 92a9e8: push -1
        R.push(0x0); // 92a9ea: push 0
        R.push((R.edx >>> 0)); // 92a9ec: push edx
        R.push(0xffffffff); // 92a9ed: push -1
        R.push((R.eax >>> 0)); // 92a9ef: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 92a9f0: mov ecx, esi
        R.call(0x92ae60, { n: 5, thisEcx: false, calleeClean: true }); // 92a9f2: call 0x92ae60
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92a9f7: mov ecx, dword ptr [esi + 0xee]
        R.push(0xffffffff); // 92a9fd: push -1
        R.push(0x1); // 92a9ff: push 1
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 92aa01: mov dword ptr [ecx], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92aa03: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 92aa09: mov eax, dword ptr [0x9cfa08]
        R.push((R.edx >>> 0)); // 92aa0e: push edx
        R.push(0xffffffff); // 92aa0f: push -1
        R.push((R.eax >>> 0)); // 92aa11: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 92aa12: mov ecx, esi
        R.call(0x92ae60, { n: 5, thisEcx: false, calleeClean: true }); // 92aa14: call 0x92ae60
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92aa19: mov ecx, dword ptr [esi + 0xee]
        R.push(0xffffffff); // 92aa1f: push -1
        R.push(0x2); // 92aa21: push 2
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 92aa23: mov dword ptr [ecx + 4], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92aa26: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((0x9cfa0c) | 0) >>> 0)) | 0; // 92aa2c: mov eax, dword ptr [0x9cfa0c]
        R.push((R.edx >>> 0)); // 92aa31: push edx
        R.push(0xffffffff); // 92aa32: push -1
        R.push((R.eax >>> 0)); // 92aa34: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 92aa35: mov ecx, esi
        R.call(0x92ae60, { n: 5, thisEcx: false, calleeClean: true }); // 92aa37: call 0x92ae60
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92aa3c: mov ecx, dword ptr [esi + 0xee]
        R.push(0xffffffff); // 92aa42: push -1
        R.push(0x3); // 92aa44: push 3
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 92aa46: mov dword ptr [ecx + 8], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92aa49: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((0x9cfa0c) | 0) >>> 0)) | 0; // 92aa4f: mov eax, dword ptr [0x9cfa0c]
        R.push((R.edx >>> 0)); // 92aa54: push edx
        R.push(0xffffffff); // 92aa55: push -1
        R.push((R.eax >>> 0)); // 92aa57: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 92aa58: mov ecx, esi
        R.call(0x92ae60, { n: 5, thisEcx: false, calleeClean: true }); // 92aa5a: call 0x92ae60
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92aa5f: mov ecx, dword ptr [esi + 0xee]
        R.push(0xffffffff); // 92aa65: push -1
        R.push(0x4); // 92aa67: push 4
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 92aa69: mov dword ptr [ecx + 0xc], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92aa6c: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 92aa72: mov eax, dword ptr [0x9cfa10]
        R.push((R.edx >>> 0)); // 92aa77: push edx
        R.push(0xffffffff); // 92aa78: push -1
        R.push((R.eax >>> 0)); // 92aa7a: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 92aa7b: mov ecx, esi
        R.call(0x92ae60, { n: 5, thisEcx: false, calleeClean: true }); // 92aa7d: call 0x92ae60
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92aa82: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 92aa88: mov dword ptr [ecx + 0x10], eax
        R.edx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 92aa8b: mov edx, dword ptr [0x9cf6f0]
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92aa91: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 92aa97: mov ecx, dword ptr [0x9cfa10]
        R.push((R.edx >>> 0)); // 92aa9d: push edx
        R.push(0x5); // 92aa9e: push 5
        R.push((R.eax >>> 0)); // 92aaa0: push eax
        R.push(0xffffffff); // 92aaa1: push -1
        R.push((R.ecx >>> 0)); // 92aaa3: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 92aaa4: mov ecx, esi
        R.call(0x92ae60, { n: 5, thisEcx: false, calleeClean: true }); // 92aaa6: call 0x92ae60
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92aaab: mov edx, dword ptr [esi + 0xee]
        R.push(0xffffffff); // 92aab1: push -1
        R.push(0x6); // 92aab3: push 6
        R.m.w32(((R.edx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 92aab5: mov dword ptr [edx + 0x14], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92aab8: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 92aabe: mov ecx, dword ptr [0x9cfa14]
        R.push((R.eax >>> 0)); // 92aac4: push eax
        R.push(0xffffffff); // 92aac5: push -1
        R.push((R.ecx >>> 0)); // 92aac7: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 92aac8: mov ecx, esi
        R.call(0x92ae60, { n: 5, thisEcx: false, calleeClean: true }); // 92aaca: call 0x92ae60
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92aacf: mov edx, dword ptr [esi + 0xee]
        R.push(0xffffffff); // 92aad5: push -1
        R.push(0x7); // 92aad7: push 7
        R.m.w32(((R.edx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 92aad9: mov dword ptr [edx + 0x18], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92aadc: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 92aae2: mov ecx, dword ptr [0x9cfa14]
        R.push((R.eax >>> 0)); // 92aae8: push eax
        R.push(0xffffffff); // 92aae9: push -1
        R.push((R.ecx >>> 0)); // 92aaeb: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 92aaec: mov ecx, esi
        R.call(0x92ae60, { n: 5, thisEcx: false, calleeClean: true }); // 92aaee: call 0x92ae60
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92aaf3: mov edx, dword ptr [esi + 0xee]
        R.push(0xffffffff); // 92aaf9: push -1
        R.push(0x8); // 92aafb: push 8
        R.m.w32(((R.edx + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 92aafd: mov dword ptr [edx + 0x1c], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92ab00: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 92ab06: mov ecx, dword ptr [0x9cfa18]
        R.push((R.eax >>> 0)); // 92ab0c: push eax
        R.push(0xffffffff); // 92ab0d: push -1
        R.push((R.ecx >>> 0)); // 92ab0f: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 92ab10: mov ecx, esi
        R.call(0x92ae60, { n: 5, thisEcx: false, calleeClean: true }); // 92ab12: call 0x92ae60
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92ab17: mov edx, dword ptr [esi + 0xee]
        R.push(0xffffffff); // 92ab1d: push -1
        R.push(0x9); // 92ab1f: push 9
        R.m.w32(((R.edx + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 92ab21: mov dword ptr [edx + 0x20], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92ab24: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 92ab2a: mov ecx, dword ptr [0x9cfa1c]
        R.push((R.eax >>> 0)); // 92ab30: push eax
        R.push(0xffffffff); // 92ab31: push -1
        R.push((R.ecx >>> 0)); // 92ab33: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 92ab34: mov ecx, esi
        R.call(0x92ae60, { n: 5, thisEcx: false, calleeClean: true }); // 92ab36: call 0x92ae60
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92ab3b: mov edx, dword ptr [esi + 0xee]
        R.push(0xffffffff); // 92ab41: push -1
        R.push(0xa); // 92ab43: push 0xa
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 92ab45: mov dword ptr [edx + 0x24], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92ab48: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 92ab4e: mov ecx, dword ptr [0x9cfa1c]
        R.push((R.eax >>> 0)); // 92ab54: push eax
        R.push(0xffffffff); // 92ab55: push -1
        R.push((R.ecx >>> 0)); // 92ab57: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 92ab58: mov ecx, esi
        R.call(0x92ae60, { n: 5, thisEcx: false, calleeClean: true }); // 92ab5a: call 0x92ae60
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92ab5f: mov edx, dword ptr [esi + 0xee]
        R.push(0xffffffff); // 92ab65: push -1
        R.push(0xb); // 92ab67: push 0xb
        R.m.w32(((R.edx + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 92ab69: mov dword ptr [edx + 0x28], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92ab6c: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 92ab72: mov ecx, dword ptr [esp + 0xc]
        R.push((R.eax >>> 0)); // 92ab76: push eax
        R.push((R.ecx >>> 0)); // 92ab77: push ecx
        R.push(0xffffffff); // 92ab78: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 92ab7a: mov ecx, esi
        R.call(0x92ae60, { n: 5, thisEcx: false, calleeClean: true }); // 92ab7c: call 0x92ae60
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92ab81: mov edx, dword ptr [esi + 0xee]
        R.esi = (R.pop()) | 0; // 92ab87: pop esi
        R.m.w32(((R.edx + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 92ab88: mov dword ptr [edx + 0x2c], eax
        R.eax = (0x1) | 0; // 92ab8b: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 92ab90: add esp, 0x208
        return R.ret(0); // 92ab96: ret 
      default: throw new Error(`f_92a8b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
