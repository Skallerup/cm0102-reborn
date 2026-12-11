// 0x916cd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=265t, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_916cd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x916cd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x916cd0:
        R.push(0xffffffff); // 916cd0: push -1
        R.push(0x96589c); // 916cd2: push 0x96589c
        R.eax = (0) | 0; // 916cd7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 916cdd: push eax
        /* fs */ // 916cde: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x418, 32)) | 0; // 916ce5: sub esp, 0x418
        R.push((R.ebx >>> 0)); // 916ceb: push ebx
        R.push((R.ebp >>> 0)); // 916cec: push ebp
        R.push((R.esi >>> 0)); // 916ced: push esi
        R.push((R.edi >>> 0)); // 916cee: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 916cef: xor ebx, ebx
        R.esi = ((R.ecx >>> 0)) | 0; // 916cf1: mov esi, ecx
        R.push(0xc); // 916cf3: push 0xc
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1); // 916cf5: mov byte ptr [esp + 0x18], 1
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, 0x2); // 916cfa: mov byte ptr [esp + 0x19], 2
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, 0x3); // 916cff: mov byte ptr [esp + 0x1a], 3
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 916d04: mov byte ptr [esp + 0x1b], bl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x1); // 916d08: mov byte ptr [esp + 0x14], 1
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x1); // 916d0d: mov byte ptr [esp + 0x15], 1
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 916d12: mov byte ptr [esp + 0x16], bl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 916d16: mov byte ptr [esp + 0x17], bl
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 916d1a: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 916d1f: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 916d21: add esp, 4
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 916d24: cmp edi, ebx
        if (!R.zf) { pc = 0x916d5b; continue; } // 916d26: jne 0x916d5b
        pc = 0x916d28; continue;
      case 0x916d28:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 916d28: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 916d2c: lea ecx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 916d33: push eax
        R.push((R.ecx >>> 0)); // 916d34: push ecx
        R.push((R.ebx >>> 0)); // 916d35: push ebx
        R.push((R.ebx >>> 0)); // 916d36: push ebx
        R.push(0xad4850); // 916d37: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 916d3c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 916d41: add esp, 0x14
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 916d44: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 916d48: lea eax, [esp + 0x128]
        R.push(0x572); // 916d4f: push 0x572
        R.push((R.edx >>> 0)); // 916d54: push edx
        R.push((R.eax >>> 0)); // 916d55: push eax
        pc = 0x916ff8; continue; // 916d56: jmp 0x916ff8
      case 0x916d5b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 916d5b: mov cl, byte ptr [esi + 0xbc]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 916d61: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 916d63: cmp cl, 2
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916d66: mov ecx, dword ptr [esi + 0xb2]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 916d6c: setl al
        R.edx = (R.m.u32(((R.ecx + 0x64) | 0) >>> 0)) | 0; // 916d6f: mov edx, dword ptr [ecx + 0x64]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 916d72: add eax, 2
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 916d75: mov dword ptr [edi], edx
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916d77: mov ecx, dword ptr [esi + 0xb2]
        R.sub(((R.eax >>> 0) & 0xffff), 0x3, 16); // 916d7d: cmp ax, 3
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 916d81: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.ecx + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 916d85: mov dword ptr [ecx + 0x64], ebx
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916d88: mov edx, dword ptr [esi + 0xb2]
        R.ecx = (R.m.u32(((R.edx + 0x6c) | 0) >>> 0)) | 0; // 916d8e: mov ecx, dword ptr [edx + 0x6c]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 916d91: mov dword ptr [edi + 4], ecx
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916d94: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x6c) | 0) >>> 0, (R.ebx >>> 0)); // 916d9a: mov dword ptr [edx + 0x6c], ebx
        if (!R.zf) { pc = 0x916db4; continue; } // 916d9d: jne 0x916db4
        pc = 0x916d9f; continue;
      case 0x916d9f:
        R.eax = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916d9f: mov eax, dword ptr [esi + 0xb2]
        R.ecx = (R.m.u32(((R.eax + 0x74) | 0) >>> 0)) | 0; // 916da5: mov ecx, dword ptr [eax + 0x74]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 916da8: mov dword ptr [edi + 8], ecx
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916dab: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x74) | 0) >>> 0, (R.ebx >>> 0)); // 916db1: mov dword ptr [edx + 0x74], ebx
        pc = 0x916db4; continue;
      case 0x916db4:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 916db4: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 916db6: lea ecx, [esp + 0x1c]
        R.push((R.ebx >>> 0)); // 916dba: push ebx
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 916dbb: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 916dbf: push ecx
        R.push((R.edx >>> 0)); // 916dc0: push edx
        R.push((R.ebx >>> 0)); // 916dc1: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 916dc2: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 916dc4: call dword ptr [eax + 0x3c]
        R.push(0xee); // 916dc7: push 0xee
        R.ebp = ((R.eax >>> 0)) | 0; // 916dcc: mov ebp, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 916dce: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 916dd3: add esp, 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 916dd6: mov dword ptr [esp + 0x24], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 916dda: cmp eax, ebx
        R.m.w32(((R.esp + 0x430) | 0) >>> 0, (R.ebx >>> 0)); // 916ddc: mov dword ptr [esp + 0x430], ebx
        if (R.zf) { pc = 0x916e28; continue; } // 916de3: je 0x916e28
        pc = 0x916de5; continue;
      case 0x916de5:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 916de5: mov ecx, dword ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 916de9: mov dx, word ptr [esi + 0x40]
        R.push(0x2); // 916ded: push 2
        R.push((R.ebx >>> 0)); // 916def: push ebx
        R.push(0xffffffff); // 916df0: push -1
        R.push(0x28); // 916df2: push 0x28
        R.push((R.ebx >>> 0)); // 916df4: push ebx
        R.push(0x4); // 916df5: push 4
        R.push(0xf); // 916df7: push 0xf
        R.push((R.ecx >>> 0)); // 916df9: push ecx
        R.push((R.ebx >>> 0)); // 916dfa: push ebx
        R.push((R.edx >>> 0)); // 916dfb: push edx
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 916dfc: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 916e00: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 916e04: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 916e05: mov ecx, dword ptr [esp + 0x4c]
        R.push((R.edx >>> 0)); // 916e09: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 916e0a: mov edx, dword ptr [esi + 4]
        R.push(0xa); // 916e0d: push 0xa
        R.push(0x1); // 916e0f: push 1
        R.push(0x3); // 916e11: push 3
        R.push((R.ecx >>> 0)); // 916e13: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 916e14: mov ecx, dword ptr [esp + 0x58]
        R.push((R.ebp >>> 0)); // 916e18: push ebp
        R.push((R.edx >>> 0)); // 916e19: push edx
        R.push(0x2); // 916e1a: push 2
        R.push((R.edi >>> 0)); // 916e1c: push edi
        R.push((R.ecx >>> 0)); // 916e1d: push ecx
        R.push((R.esi >>> 0)); // 916e1e: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 916e1f: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 916e21: call 0x68b100
        pc = 0x916e2a; continue; // 916e26: jmp 0x916e2a
      case 0x916e28:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 916e28: xor eax, eax
        pc = 0x916e2a; continue;
      case 0x916e2a:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 916e2a: mov edx, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x430) | 0) >>> 0, 0xffffffff); // 916e2d: mov dword ptr [esp + 0x430], 0xffffffff
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 916e38: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 916e3a: mov eax, dword ptr [esi + 0xc]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebx >>> 0), 32); // 916e3d: cmp dword ptr [eax], ebx
        if (!R.zf) { pc = 0x916e73; continue; } // 916e3f: jne 0x916e73
        pc = 0x916e41; continue;
      case 0x916e41:
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 916e41: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 916e48: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 916e4c: push ecx
        R.push((R.edx >>> 0)); // 916e4d: push edx
        R.push((R.ebx >>> 0)); // 916e4e: push ebx
        R.push((R.ebx >>> 0)); // 916e4f: push ebx
        R.push(0xad4850); // 916e50: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 916e55: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 916e5a: add esp, 0x14
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 916e5d: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 916e64: lea ecx, [esp + 0x28]
        R.push(0x591); // 916e68: push 0x591
        R.push((R.eax >>> 0)); // 916e6d: push eax
        pc = 0x916ff7; continue; // 916e6e: jmp 0x916ff7
      case 0x916e73:
        R.push((R.ebp >>> 0)); // 916e73: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 916e74: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 916e79: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 916e7c: add esp, 4
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 916e7f: mov ecx, dword ptr [edx]
        R.call(0x684230, { n: 0, thisEcx: true, calleeClean: false }); // 916e81: call 0x684230
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 916e86: mov dl, byte ptr [esi + 0xbc]
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916e8c: mov ecx, dword ptr [esi + 0xb2]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 916e92: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 916e94: cmp dl, 1
        R.edx = (R.m.u32(((R.ecx + 0x68) | 0) >>> 0)) | 0; // 916e97: mov edx, dword ptr [ecx + 0x68]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 916e9a: setl al
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 916e9d: add eax, 2
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 916ea0: mov dword ptr [edi], edx
        R.ebp = ((R.eax >>> 0)) | 0; // 916ea2: mov ebp, eax
        R.eax = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916ea4: mov eax, dword ptr [esi + 0xb2]
        R.sub(((R.ebp >>> 0) & 0xffff), 0x3, 16); // 916eaa: cmp bp, 3
        R.m.w32(((R.eax + 0x68) | 0) >>> 0, (R.ebx >>> 0)); // 916eae: mov dword ptr [eax + 0x68], ebx
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916eb1: mov ecx, dword ptr [esi + 0xb2]
        R.edx = (R.m.u32(((R.ecx + 0x70) | 0) >>> 0)) | 0; // 916eb7: mov edx, dword ptr [ecx + 0x70]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 916eba: mov dword ptr [edi + 4], edx
        R.eax = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916ebd: mov eax, dword ptr [esi + 0xb2]
        R.m.w32(((R.eax + 0x70) | 0) >>> 0, (R.ebx >>> 0)); // 916ec3: mov dword ptr [eax + 0x70], ebx
        if (!R.zf) { pc = 0x916edd; continue; } // 916ec6: jne 0x916edd
        pc = 0x916ec8; continue;
      case 0x916ec8:
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916ec8: mov ecx, dword ptr [esi + 0xb2]
        R.edx = (R.m.u32(((R.ecx + 0x78) | 0) >>> 0)) | 0; // 916ece: mov edx, dword ptr [ecx + 0x78]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 916ed1: mov dword ptr [edi + 8], edx
        R.eax = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916ed4: mov eax, dword ptr [esi + 0xb2]
        R.m.w32(((R.eax + 0x78) | 0) >>> 0, (R.ebx >>> 0)); // 916eda: mov dword ptr [eax + 0x78], ebx
        pc = 0x916edd; continue;
      case 0x916edd:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 916edd: mov edx, dword ptr [esi]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 916edf: lea eax, [esp + 0x1c]
        R.push((R.ebx >>> 0)); // 916ee3: push ebx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 916ee4: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 916ee8: push eax
        R.push((R.ecx >>> 0)); // 916ee9: push ecx
        R.push(0x1); // 916eea: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 916eec: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 916eee: call dword ptr [edx + 0x3c]
        R.push(0xee); // 916ef1: push 0xee
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 916ef6: mov dword ptr [esp + 0x1c], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 916efa: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 916eff: add esp, 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 916f02: mov dword ptr [esp + 0x24], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 916f06: cmp eax, ebx
        R.m.w32(((R.esp + 0x430) | 0) >>> 0, 0x1); // 916f08: mov dword ptr [esp + 0x430], 1
        if (R.zf) { pc = 0x916f59; continue; } // 916f13: je 0x916f59
        pc = 0x916f15; continue;
      case 0x916f15:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 916f15: mov edx, dword ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 916f19: mov cx, word ptr [esi + 0x40]
        R.push(0x2); // 916f1d: push 2
        R.push((R.ebx >>> 0)); // 916f1f: push ebx
        R.push(0xffffffff); // 916f20: push -1
        R.push(0x28); // 916f22: push 0x28
        R.push((R.ebx >>> 0)); // 916f24: push ebx
        R.push(0x4); // 916f25: push 4
        R.push(0xf); // 916f27: push 0xf
        R.push((R.edx >>> 0)); // 916f29: push edx
        R.push(0x1); // 916f2a: push 1
        R.push((R.ecx >>> 0)); // 916f2c: push ecx
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 916f2d: lea edx, [esp + 0x38]
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 916f31: lea ecx, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 916f35: push edx
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 916f36: mov edx, dword ptr [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 916f3a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 916f3b: mov ecx, dword ptr [esp + 0x48]
        R.push(0xa); // 916f3f: push 0xa
        R.push(0x1); // 916f41: push 1
        R.push(0x3); // 916f43: push 3
        R.push((R.edx >>> 0)); // 916f45: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 916f46: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 916f49: push ecx
        R.push((R.edx >>> 0)); // 916f4a: push edx
        R.push(0x2); // 916f4b: push 2
        R.push((R.edi >>> 0)); // 916f4d: push edi
        R.push((R.ebp >>> 0)); // 916f4e: push ebp
        R.push((R.esi >>> 0)); // 916f4f: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 916f50: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 916f52: call 0x68b100
        pc = 0x916f5b; continue; // 916f57: jmp 0x916f5b
      case 0x916f59:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 916f59: xor eax, eax
        pc = 0x916f5b; continue;
      case 0x916f5b:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 916f5b: mov ecx, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x430) | 0) >>> 0, 0xffffffff); // 916f5e: mov dword ptr [esp + 0x430], 0xffffffff
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 916f69: mov dword ptr [ecx + 4], eax
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 916f6c: mov edx, dword ptr [esi + 0xc]
        R.sub(R.m.u32(((R.edx + 0x4) | 0) >>> 0), (R.ebx >>> 0), 32); // 916f6f: cmp dword ptr [edx + 4], ebx
        if (!R.zf) { pc = 0x916fa4; continue; } // 916f72: jne 0x916fa4
        pc = 0x916f74; continue;
      case 0x916f74:
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 916f74: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 916f7b: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 916f7f: push eax
        R.push((R.ecx >>> 0)); // 916f80: push ecx
        R.push((R.ebx >>> 0)); // 916f81: push ebx
        R.push((R.ebx >>> 0)); // 916f82: push ebx
        R.push(0xad4850); // 916f83: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 916f88: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 916f8d: add esp, 0x14
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 916f90: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 916f97: lea eax, [esp + 0x28]
        R.push(0x5b3); // 916f9b: push 0x5b3
        R.push((R.edx >>> 0)); // 916fa0: push edx
        R.push((R.eax >>> 0)); // 916fa1: push eax
        pc = 0x916ff8; continue; // 916fa2: jmp 0x916ff8
      case 0x916fa4:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 916fa4: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 916fa8: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 916fa9: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 916fae: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 916fb1: add esp, 4
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 916fb4: mov ecx, dword ptr [edx + 4]
        R.call(0x684230, { n: 0, thisEcx: true, calleeClean: false }); // 916fb7: call 0x684230
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 916fbc: mov eax, dword ptr [esi + 0xc]
        R.sub(R.m.u32(((R.eax + 0x4) | 0) >>> 0), (R.ebx >>> 0), 32); // 916fbf: cmp dword ptr [eax + 4], ebx
        if (!R.zf) { pc = 0x917028; continue; } // 916fc2: jne 0x917028
        pc = 0x916fc4; continue;
      case 0x916fc4:
        R.ecx = (((R.esp + 0x228) | 0)) | 0; // 916fc4: lea ecx, [esp + 0x228]
        R.edx = (((R.esp + 0x328) | 0)) | 0; // 916fcb: lea edx, [esp + 0x328]
        R.push((R.ecx >>> 0)); // 916fd2: push ecx
        R.push((R.edx >>> 0)); // 916fd3: push edx
        R.push((R.ebx >>> 0)); // 916fd4: push ebx
        R.push((R.ebx >>> 0)); // 916fd5: push ebx
        R.push(0xad4850); // 916fd6: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 916fdb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 916fe0: add esp, 0x14
        R.eax = (((R.esp + 0x228) | 0)) | 0; // 916fe3: lea eax, [esp + 0x228]
        R.ecx = (((R.esp + 0x328) | 0)) | 0; // 916fea: lea ecx, [esp + 0x328]
        R.push(0x5bc); // 916ff1: push 0x5bc
        R.push((R.eax >>> 0)); // 916ff6: push eax
        pc = 0x916ff7; continue;
      case 0x916ff7:
        R.push((R.ecx >>> 0)); // 916ff7: push ecx
        pc = 0x916ff8; continue;
      case 0x916ff8:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 916ff8: call 0x90d130
        R.push((R.eax >>> 0)); // 916ffd: push eax
        R.push(0x9870e8); // 916ffe: push 0x9870e8
        R.push(0xae24d0); // 917003: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 917008: call 0x944c9f
        R.push((R.ebx >>> 0)); // 91700d: push ebx
        R.push(0xae24d0); // 91700e: push 0xae24d0
        R.push(0x9870e0); // 917013: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 917018: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91701d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 917020: mov dword ptr [0xb67a34], ebx
        pc = 0x917043; continue; // 917026: jmp 0x917043
      case 0x917028:
        R.push((R.edi >>> 0)); // 917028: push edi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 917029: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91702e: mov edx, dword ptr [esi + 0xc]
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0x1); // 917031: mov dword ptr [esi + 0x30], 1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 917038: add esp, 4
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 91703b: mov ecx, dword ptr [edx + 4]
        R.call(0x684230, { n: 265, thisEcx: true, calleeClean: false }); // 91703e: call 0x684230
        pc = 0x917043; continue;
      case 0x917043:
        R.ecx = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 917043: mov ecx, dword ptr [esp + 0x428]
        R.edi = (R.pop()) | 0; // 91704a: pop edi
        R.esi = (R.pop()) | 0; // 91704b: pop esi
        R.ebp = (R.pop()) | 0; // 91704c: pop ebp
        R.ebx = (R.pop()) | 0; // 91704d: pop ebx
        /* fs */ // 91704e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x424, 32)) | 0; // 917055: add esp, 0x424
        return R.ret(0); // 91705b: ret 
      default: throw new Error(`f_916cd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
