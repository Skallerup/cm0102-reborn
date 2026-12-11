// 0x40eb00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=16, 521eb0=9, 521f10=0, 5e8290=9, 68a160=0, 68a1c0=21, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_40eb00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x40eb00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x40eb00:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 40eb00: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 40eb06: push ebx
        R.push((R.esi >>> 0)); // 40eb07: push esi
        R.push((R.edi >>> 0)); // 40eb08: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 40eb09: mov edi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40eb0b: mov cl, byte ptr [esp + 0x210]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 40eb12: cmp cl, 2
        if (!R.cL) { pc = 0x40eda2; continue; } // 40eb15: jge 0x40eda2
        pc = 0x40eb1b; continue;
      case 0x40eb1b:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 40eb1b: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 40eb22: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 40eb24: cmp eax, ebx
        if (R.zf) { pc = 0x40eb2e; continue; } // 40eb26: je 0x40eb2e
        pc = 0x40eb28; continue;
      case 0x40eb28:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 40eb28: mov dword ptr [eax], 1
        pc = 0x40eb2e; continue;
      case 0x40eb2e:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 40eb2e: mov eax, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 40eb35: mov edx, dword ptr [esp + 0x218]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 40eb3c: movsx cx, cl
        R.ecx = (R.add((R.ecx >>> 0), 0x420, 32)) | 0; // 40eb40: add ecx, 0x420
        R.m.w16(((R.eax) | 0) >>> 0, 0x3); // 40eb46: mov word ptr [eax], 3
        R.push(0xc3); // 40eb4b: push 0xc3
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 40eb50: mov word ptr [edx], cx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 40eb53: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 40eb58: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 40eb5a: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 40eb5d: cmp esi, ebx
        if (!R.zf) { pc = 0x40eb93; continue; } // 40eb5f: jne 0x40eb93
        pc = 0x40eb61; continue;
      case 0x40eb61:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 40eb61: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 40eb65: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 40eb6c: push eax
        R.push((R.ecx >>> 0)); // 40eb6d: push ecx
        R.push((R.ebx >>> 0)); // 40eb6e: push ebx
        R.push((R.ebx >>> 0)); // 40eb6f: push ebx
        R.push(0x987ba0); // 40eb70: push 0x987ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 40eb75: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 40eb7a: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 40eb7d: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 40eb81: lea eax, [esp + 0x10c]
        R.push(0x99); // 40eb88: push 0x99
        R.push((R.edx >>> 0)); // 40eb8d: push edx
        pc = 0x40ee0d; continue; // 40eb8e: jmp 0x40ee0d
      case 0x40eb93:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 40eb93: mov cx, word ptr [edi + 0x40]
        R.push(0x1); // 40eb97: push 1
        R.push((R.ecx >>> 0)); // 40eb99: push ecx
        R.push(0x1); // 40eb9a: push 1
        R.push(0x4); // 40eb9c: push 4
        R.push((R.ebx >>> 0)); // 40eb9e: push ebx
        R.push(0x9); // 40eb9f: push 9
        R.push(0xd); // 40eba1: push 0xd
        R.push((R.ebx >>> 0)); // 40eba3: push ebx
        R.push((R.esi >>> 0)); // 40eba4: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 40eba5: call 0x68a160
        R.push((R.ebx >>> 0)); // 40ebaa: push ebx
        R.push(0xffffffff); // 40ebab: push -1
        R.push(0xffffffff); // 40ebad: push -1
        R.push(0xffffffff); // 40ebaf: push -1
        R.push(0x2); // 40ebb1: push 2
        R.push((R.ebx >>> 0)); // 40ebb3: push ebx
        R.push((R.esi >>> 0)); // 40ebb4: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 40ebb5: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 40ebba: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 40ebbe: add esp, 0x40
        R.push(0x1); // 40ebc1: push 1
        R.push((R.edx >>> 0)); // 40ebc3: push edx
        R.push(0x1); // 40ebc4: push 1
        R.push((R.ebx >>> 0)); // 40ebc6: push ebx
        R.push((R.ebx >>> 0)); // 40ebc7: push ebx
        R.push(0x9); // 40ebc8: push 9
        R.push(0x10); // 40ebca: push 0x10
        R.push(0x1); // 40ebcc: push 1
        R.push((R.esi >>> 0)); // 40ebce: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 40ebcf: call 0x68a160
        R.push((R.ebx >>> 0)); // 40ebd4: push ebx
        R.push(0xffffffff); // 40ebd5: push -1
        R.push(0xffffffff); // 40ebd7: push -1
        R.push(0xffffffff); // 40ebd9: push -1
        R.push(0x2); // 40ebdb: push 2
        R.push(0x1); // 40ebdd: push 1
        R.push((R.esi >>> 0)); // 40ebdf: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 40ebe0: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 40ebe5: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 40ebe9: add esp, 0x40
        R.push(0x1); // 40ebec: push 1
        R.push((R.eax >>> 0)); // 40ebee: push eax
        R.push(0x1); // 40ebef: push 1
        R.push(0x3); // 40ebf1: push 3
        R.push((R.ebx >>> 0)); // 40ebf3: push ebx
        R.push(0x9); // 40ebf4: push 9
        R.push(0x13); // 40ebf6: push 0x13
        R.push(0x2); // 40ebf8: push 2
        R.push((R.esi >>> 0)); // 40ebfa: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 40ebfb: call 0x68a160
        R.push((R.ebx >>> 0)); // 40ec00: push ebx
        R.push(0xffffffff); // 40ec01: push -1
        R.push(0xffffffff); // 40ec03: push -1
        R.push(0xffffffff); // 40ec05: push -1
        R.push(0x2); // 40ec07: push 2
        R.push(0x2); // 40ec09: push 2
        R.push((R.esi >>> 0)); // 40ec0b: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 40ec0c: call 0x68a1c0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x250) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40ec11: mov al, byte ptr [esp + 0x250]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 40ec18: add esp, 0x40
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 40ec1b: cmp al, 0xff
        if (R.zf) { pc = 0x40ed27; continue; } // 40ec1d: je 0x40ed27
        pc = 0x40ec23; continue;
      case 0x40ec23:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 40ec23: cmp al, bl
        if (R.zf) { pc = 0x40ecae; continue; } // 40ec25: je 0x40ecae
        pc = 0x40ec2b; continue;
      case 0x40ec2b:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 40ec2b: cmp al, 1
        if (!R.zf) { pc = 0x40ed94; continue; } // 40ec2d: jne 0x40ed94
        pc = 0x40ec33; continue;
      case 0x40ec33:
        R.push(0x4); // 40ec33: push 4
        R.push(0x3); // 40ec35: push 3
        R.push(0x1); // 40ec37: push 1
        R.push(0x5); // 40ec39: push 5
        R.push((R.ebx >>> 0)); // 40ec3b: push ebx
        R.push((R.ebx >>> 0)); // 40ec3c: push ebx
        R.push((R.esi >>> 0)); // 40ec3d: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 40ec3e: call 0x68a1c0
        R.push(0x40); // 40ec43: push 0x40
        R.push(0x3); // 40ec45: push 3
        R.push(0x2); // 40ec47: push 2
        R.push(0x5); // 40ec49: push 5
        R.push(0x1); // 40ec4b: push 1
        R.push((R.ebx >>> 0)); // 40ec4d: push ebx
        R.push((R.esi >>> 0)); // 40ec4e: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 40ec4f: call 0x68a1c0
        R.push(0x4); // 40ec54: push 4
        R.push(0x3); // 40ec56: push 3
        R.push(0x1); // 40ec58: push 1
        R.push(0x1); // 40ec5a: push 1
        R.push((R.ebx >>> 0)); // 40ec5c: push ebx
        R.push(0x1); // 40ec5d: push 1
        R.push((R.esi >>> 0)); // 40ec5f: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 40ec60: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 40ec65: add esp, 0x54
        R.push(0x40); // 40ec68: push 0x40
        R.push(0x3); // 40ec6a: push 3
        R.push(0x2); // 40ec6c: push 2
        R.push(0x1); // 40ec6e: push 1
        R.push(0x1); // 40ec70: push 1
        R.push(0x1); // 40ec72: push 1
        R.push((R.esi >>> 0)); // 40ec74: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 40ec75: call 0x68a1c0
        R.push(0x4); // 40ec7a: push 4
        R.push(0x3); // 40ec7c: push 3
        R.push(0x1); // 40ec7e: push 1
        R.push(0x4); // 40ec80: push 4
        R.push((R.ebx >>> 0)); // 40ec82: push ebx
        R.push(0x2); // 40ec83: push 2
        R.push((R.esi >>> 0)); // 40ec85: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 40ec86: call 0x68a1c0
        R.push(0x40); // 40ec8b: push 0x40
        R.push(0x3); // 40ec8d: push 3
        R.push(0x2); // 40ec8f: push 2
        R.push(0x4); // 40ec91: push 4
        R.push(0x1); // 40ec93: push 1
        R.push(0x2); // 40ec95: push 2
        R.push((R.esi >>> 0)); // 40ec97: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 40ec98: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 40ec9d: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 40eca0: mov eax, esi
        R.edi = (R.pop()) | 0; // 40eca2: pop edi
        R.esi = (R.pop()) | 0; // 40eca3: pop esi
        R.ebx = (R.pop()) | 0; // 40eca4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 40eca5: add esp, 0x200
        return R.ret(4); // 40ecab: ret 0x10
      case 0x40ecae:
        R.push(0x4); // 40ecae: push 4
        R.push(0x3); // 40ecb0: push 3
        R.push(0x1); // 40ecb2: push 1
        R.push(0x4); // 40ecb4: push 4
        R.push((R.ebx >>> 0)); // 40ecb6: push ebx
        R.push((R.ebx >>> 0)); // 40ecb7: push ebx
        R.push((R.esi >>> 0)); // 40ecb8: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 40ecb9: call 0x68a1c0
        R.push(0x40); // 40ecbe: push 0x40
        R.push(0x3); // 40ecc0: push 3
        R.push(0x2); // 40ecc2: push 2
        R.push(0x4); // 40ecc4: push 4
        R.push(0x1); // 40ecc6: push 1
        R.push((R.ebx >>> 0)); // 40ecc8: push ebx
        R.push((R.esi >>> 0)); // 40ecc9: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 40ecca: call 0x68a1c0
        R.push(0x4); // 40eccf: push 4
        R.push(0x3); // 40ecd1: push 3
        R.push(0x1); // 40ecd3: push 1
        R.push((R.ebx >>> 0)); // 40ecd5: push ebx
        R.push((R.ebx >>> 0)); // 40ecd6: push ebx
        R.push(0x1); // 40ecd7: push 1
        R.push((R.esi >>> 0)); // 40ecd9: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 40ecda: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 40ecdf: add esp, 0x54
        R.push(0x40); // 40ece2: push 0x40
        R.push(0x3); // 40ece4: push 3
        R.push(0x2); // 40ece6: push 2
        R.push((R.ebx >>> 0)); // 40ece8: push ebx
        R.push(0x1); // 40ece9: push 1
        R.push(0x1); // 40eceb: push 1
        R.push((R.esi >>> 0)); // 40eced: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 40ecee: call 0x68a1c0
        R.push(0x4); // 40ecf3: push 4
        R.push(0x3); // 40ecf5: push 3
        R.push(0x1); // 40ecf7: push 1
        R.push(0x3); // 40ecf9: push 3
        R.push((R.ebx >>> 0)); // 40ecfb: push ebx
        R.push(0x2); // 40ecfc: push 2
        R.push((R.esi >>> 0)); // 40ecfe: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 40ecff: call 0x68a1c0
        R.push(0x40); // 40ed04: push 0x40
        R.push(0x3); // 40ed06: push 3
        R.push(0x2); // 40ed08: push 2
        R.push(0x3); // 40ed0a: push 3
        R.push(0x1); // 40ed0c: push 1
        R.push(0x2); // 40ed0e: push 2
        R.push((R.esi >>> 0)); // 40ed10: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 40ed11: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 40ed16: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 40ed19: mov eax, esi
        R.edi = (R.pop()) | 0; // 40ed1b: pop edi
        R.esi = (R.pop()) | 0; // 40ed1c: pop esi
        R.ebx = (R.pop()) | 0; // 40ed1d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 40ed1e: add esp, 0x200
        return R.ret(4); // 40ed24: ret 0x10
      case 0x40ed27:
        R.push(0x4); // 40ed27: push 4
        R.push(0x3); // 40ed29: push 3
        R.push(0x1); // 40ed2b: push 1
        R.push(0x3); // 40ed2d: push 3
        R.push((R.ebx >>> 0)); // 40ed2f: push ebx
        R.push((R.ebx >>> 0)); // 40ed30: push ebx
        R.push((R.esi >>> 0)); // 40ed31: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 40ed32: call 0x68a1c0
        R.push(0x40); // 40ed37: push 0x40
        R.push(0x3); // 40ed39: push 3
        R.push(0x2); // 40ed3b: push 2
        R.push(0x3); // 40ed3d: push 3
        R.push(0x1); // 40ed3f: push 1
        R.push((R.ebx >>> 0)); // 40ed41: push ebx
        R.push((R.esi >>> 0)); // 40ed42: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 40ed43: call 0x68a1c0
        R.push(0x4); // 40ed48: push 4
        R.push(0x3); // 40ed4a: push 3
        R.push(0x1); // 40ed4c: push 1
        R.push(0x6); // 40ed4e: push 6
        R.push((R.ebx >>> 0)); // 40ed50: push ebx
        R.push(0x1); // 40ed51: push 1
        R.push((R.esi >>> 0)); // 40ed53: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 40ed54: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 40ed59: add esp, 0x54
        R.push(0x40); // 40ed5c: push 0x40
        R.push(0x3); // 40ed5e: push 3
        R.push(0x2); // 40ed60: push 2
        R.push(0x6); // 40ed62: push 6
        R.push(0x1); // 40ed64: push 1
        R.push(0x1); // 40ed66: push 1
        R.push((R.esi >>> 0)); // 40ed68: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 40ed69: call 0x68a1c0
        R.push(0x4); // 40ed6e: push 4
        R.push(0x3); // 40ed70: push 3
        R.push(0x1); // 40ed72: push 1
        R.push(0x2); // 40ed74: push 2
        R.push((R.ebx >>> 0)); // 40ed76: push ebx
        R.push(0x2); // 40ed77: push 2
        R.push((R.esi >>> 0)); // 40ed79: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 40ed7a: call 0x68a1c0
        R.push(0x40); // 40ed7f: push 0x40
        R.push(0x3); // 40ed81: push 3
        R.push(0x2); // 40ed83: push 2
        R.push(0x2); // 40ed85: push 2
        R.push(0x1); // 40ed87: push 1
        R.push(0x2); // 40ed89: push 2
        R.push((R.esi >>> 0)); // 40ed8b: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 40ed8c: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 40ed91: add esp, 0x54
        pc = 0x40ed94; continue;
      case 0x40ed94:
        R.eax = ((R.esi >>> 0)) | 0; // 40ed94: mov eax, esi
        R.edi = (R.pop()) | 0; // 40ed96: pop edi
        R.esi = (R.pop()) | 0; // 40ed97: pop esi
        R.ebx = (R.pop()) | 0; // 40ed98: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 40ed99: add esp, 0x200
        return R.ret(4); // 40ed9f: ret 0x10
      case 0x40eda2:
        if (!R.zf) { pc = 0x40ee3c; continue; } // 40eda2: jne 0x40ee3c
        pc = 0x40eda8; continue;
      case 0x40eda8:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 40eda8: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 40edaf: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 40edb1: cmp eax, ebx
        if (R.zf) { pc = 0x40edb7; continue; } // 40edb3: je 0x40edb7
        pc = 0x40edb5; continue;
      case 0x40edb5:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 40edb5: mov dword ptr [eax], ebx
        pc = 0x40edb7; continue;
      case 0x40edb7:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 40edb7: mov ecx, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 40edbe: mov edx, dword ptr [esp + 0x218]
        R.push(0x1a0); // 40edc5: push 0x1a0
        R.m.w16(((R.ecx) | 0) >>> 0, 0x4); // 40edca: mov word ptr [ecx], 4
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40edcf: mov word ptr [edx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 40edd2: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 40edd7: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 40edd9: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 40eddc: cmp esi, ebx
        if (!R.zf) { pc = 0x40ee4a; continue; } // 40edde: jne 0x40ee4a
        pc = 0x40ede0; continue;
      case 0x40ede0:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 40ede0: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 40ede7: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 40edeb: push eax
        R.push((R.ecx >>> 0)); // 40edec: push ecx
        R.push((R.ebx >>> 0)); // 40eded: push ebx
        R.push((R.ebx >>> 0)); // 40edee: push ebx
        R.push(0x987ba0); // 40edef: push 0x987ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 40edf4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 40edf9: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 40edfc: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 40ee03: lea eax, [esp + 0xc]
        R.push(0xd3); // 40ee07: push 0xd3
        R.push((R.edx >>> 0)); // 40ee0c: push edx
        pc = 0x40ee0d; continue;
      case 0x40ee0d:
        R.push((R.eax >>> 0)); // 40ee0d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 40ee0e: call 0x90d130
        R.push((R.eax >>> 0)); // 40ee13: push eax
        R.push(0x9870e8); // 40ee14: push 0x9870e8
        R.push(0xae24d0); // 40ee19: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 40ee1e: call 0x944c9f
        R.push((R.ebx >>> 0)); // 40ee23: push ebx
        R.push(0xae24d0); // 40ee24: push 0xae24d0
        R.push(0x9870e0); // 40ee29: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 40ee2e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 40ee33: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 40ee36: mov dword ptr [0xb67a34], ebx
        pc = 0x40ee3c; continue;
      case 0x40ee3c:
        R.edi = (R.pop()) | 0; // 40ee3c: pop edi
        R.esi = (R.pop()) | 0; // 40ee3d: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 40ee3e: xor eax, eax
        R.ebx = (R.pop()) | 0; // 40ee40: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 40ee41: add esp, 0x200
        return R.ret(4); // 40ee47: ret 0x10
      case 0x40ee4a:
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 40ee4a: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebp >>> 0)); // 40ee4e: push ebp
        R.push((R.ecx >>> 0)); // 40ee4f: push ecx
        R.push(0x5); // 40ee50: push 5
        R.push((R.ebx >>> 0)); // 40ee52: push ebx
        R.push(0x9); // 40ee53: push 9
        R.push(0x15); // 40ee55: push 0x15
        R.push((R.ebx >>> 0)); // 40ee57: push ebx
        R.push((R.esi >>> 0)); // 40ee58: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 40ee59: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 40ee5e: movsx edx, word ptr [edi + 0x40]
        R.push(0x1); // 40ee62: push 1
        R.push((R.edx >>> 0)); // 40ee64: push edx
        R.push(0x1); // 40ee65: push 1
        R.push((R.ebx >>> 0)); // 40ee67: push ebx
        R.push((R.ebx >>> 0)); // 40ee68: push ebx
        R.push(0x9); // 40ee69: push 9
        R.push(0x17); // 40ee6b: push 0x17
        R.push((R.ebx >>> 0)); // 40ee6d: push ebx
        R.push((R.esi >>> 0)); // 40ee6e: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 40ee6f: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 40ee74: add esp, 0x40
        R.ebp = (0x2) | 0; // 40ee77: mov ebp, 2
        R.push(0x40); // 40ee7c: push 0x40
        R.push(0x3); // 40ee7e: push 3
        R.push((R.ebp >>> 0)); // 40ee80: push ebp
        R.push((R.ebx >>> 0)); // 40ee81: push ebx
        R.push((R.ebx >>> 0)); // 40ee82: push ebx
        R.push((R.ebx >>> 0)); // 40ee83: push ebx
        R.push((R.esi >>> 0)); // 40ee84: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 40ee85: call 0x521f10
        R.push(0x4); // 40ee8a: push 4
        R.push(0x3); // 40ee8c: push 3
        R.push(0x1); // 40ee8e: push 1
        R.push((R.ebx >>> 0)); // 40ee90: push ebx
        R.push(0x1); // 40ee91: push 1
        R.push((R.ebx >>> 0)); // 40ee93: push ebx
        R.push((R.esi >>> 0)); // 40ee94: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 40ee95: call 0x521f10
        R.push(0x40); // 40ee9a: push 0x40
        R.push(0x3); // 40ee9c: push 3
        R.push((R.ebp >>> 0)); // 40ee9e: push ebp
        R.push(0x1); // 40ee9f: push 1
        R.push((R.ebp >>> 0)); // 40eea1: push ebp
        R.push((R.ebx >>> 0)); // 40eea2: push ebx
        R.push((R.esi >>> 0)); // 40eea3: push esi
        R.call(0x521f10, { n: 21, thisEcx: false, calleeClean: false }); // 40eea4: call 0x521f10
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 40eea9: add esp, 0x54
        R.push(0x4); // 40eeac: push 4
        R.push(0x3); // 40eeae: push 3
        R.push(0x1); // 40eeb0: push 1
        R.push(0x1); // 40eeb2: push 1
        R.push(0x3); // 40eeb4: push 3
        R.push((R.ebx >>> 0)); // 40eeb6: push ebx
        R.push((R.esi >>> 0)); // 40eeb7: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 40eeb8: call 0x521f10
        R.push((R.ebx >>> 0)); // 40eebd: push ebx
        R.push(0xffffffff); // 40eebe: push -1
        R.push(0xffffffff); // 40eec0: push -1
        R.push(0xffffffff); // 40eec2: push -1
        R.push(0x4); // 40eec4: push 4
        R.push((R.ebx >>> 0)); // 40eec6: push ebx
        R.push((R.esi >>> 0)); // 40eec7: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 40eec8: call 0x521f10
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x78); // 40eecd: mov word ptr [esi + 7], 0x78
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40eed3: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40eed7: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x303); // 40eedb: mov word ptr [esi + 0xd], 0x303
        R.eax = (0x8) | 0; // 40eee1: mov eax, 8
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 40eee6: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 40eeea: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x4); // 40eeee: mov word ptr [esi + 0x1a], 4
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 40eef4: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40eef8: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40eefc: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40ef00: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 40ef03: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40ef07: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 40ef0a: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 40ef0d: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 40ef10: mov dword ptr [esi + 0x64], ebx
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 40ef13: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 40ef17: push eax
        R.push((R.ebp >>> 0)); // 40ef18: push ebp
        R.push((R.ebx >>> 0)); // 40ef19: push ebx
        R.push(0x9); // 40ef1a: push 9
        R.push(0x19); // 40ef1c: push 0x19
        R.push(0x1); // 40ef1e: push 1
        R.push((R.esi >>> 0)); // 40ef20: push esi
        R.call(0x521e60, { n: 21, thisEcx: false, calleeClean: false }); // 40ef21: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 40ef26: movsx ecx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 40ef2a: add esp, 0x54
        R.push(0x1); // 40ef2d: push 1
        R.push((R.ecx >>> 0)); // 40ef2f: push ecx
        R.push((R.ebp >>> 0)); // 40ef30: push ebp
        R.push(0x3); // 40ef31: push 3
        R.push((R.ebx >>> 0)); // 40ef33: push ebx
        R.push(0x9); // 40ef34: push 9
        R.push(0x1a); // 40ef36: push 0x1a
        R.push(0x1); // 40ef38: push 1
        R.push((R.esi >>> 0)); // 40ef3a: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 40ef3b: call 0x521eb0
        R.push(0x40); // 40ef40: push 0x40
        R.push(0x3); // 40ef42: push 3
        R.push((R.ebp >>> 0)); // 40ef44: push ebp
        R.push(0x3); // 40ef45: push 3
        R.push((R.ebx >>> 0)); // 40ef47: push ebx
        R.push(0x1); // 40ef48: push 1
        R.push((R.esi >>> 0)); // 40ef4a: push esi
        R.call(0x521f10, { n: 16, thisEcx: false, calleeClean: false }); // 40ef4b: call 0x521f10
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 40ef50: add esp, 0x40
        R.push(0x4); // 40ef53: push 4
        R.push(0x3); // 40ef55: push 3
        R.push(0x1); // 40ef57: push 1
        R.push(0x3); // 40ef59: push 3
        R.push(0x1); // 40ef5b: push 1
        R.push(0x1); // 40ef5d: push 1
        R.push((R.esi >>> 0)); // 40ef5f: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 40ef60: call 0x521f10
        R.push((R.ebx >>> 0)); // 40ef65: push ebx
        R.push(0xffffffff); // 40ef66: push -1
        R.push(0xffffffff); // 40ef68: push -1
        R.push(0xffffffff); // 40ef6a: push -1
        R.push((R.ebp >>> 0)); // 40ef6c: push ebp
        R.push(0x1); // 40ef6d: push 1
        R.push((R.esi >>> 0)); // 40ef6f: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 40ef70: call 0x521f10
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x82); // 40ef75: mov word ptr [esi + 0x6f], 0x82
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, 0x1); // 40ef7b: mov word ptr [esi + 0x71], 1
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40ef81: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x3); // 40ef85: mov word ptr [esi + 0x75], 3
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0xa); // 40ef8b: mov byte ptr [esi + 0x7f], 0xa
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x4); // 40ef8f: mov word ptr [esi + 0x80], 4
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 40ef98: mov word ptr [esi + 0x82], bp
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40ef9f: mov word ptr [esi + 0x84], bx
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40efa6: mov word ptr [esi + 0x77], bx
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40efaa: mov word ptr [esi + 0x86], bx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40efb1: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x1); // 40efb7: mov byte ptr [esi + 0x89], 1
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40efbe: mov byte ptr [esi + 0x8a], bl
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 40efc4: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 40efca: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 40efd0: mov dword ptr [esi + 0xcc], ebx
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 40efd6: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 40efda: push edx
        R.push(0x4); // 40efdb: push 4
        R.push((R.ebx >>> 0)); // 40efdd: push ebx
        R.push(0x9); // 40efde: push 9
        R.push(0x1b); // 40efe0: push 0x1b
        R.push((R.ebp >>> 0)); // 40efe2: push ebp
        R.push((R.esi >>> 0)); // 40efe3: push esi
        R.call(0x521e60, { n: 21, thisEcx: false, calleeClean: false }); // 40efe4: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 40efe9: movsx eax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 40efed: add esp, 0x54
        R.push(0x4); // 40eff0: push 4
        R.push((R.eax >>> 0)); // 40eff2: push eax
        R.push((R.ebp >>> 0)); // 40eff3: push ebp
        R.push(0x6); // 40eff4: push 6
        R.push((R.ebx >>> 0)); // 40eff6: push ebx
        R.push(0x9); // 40eff7: push 9
        R.push(0x1d); // 40eff9: push 0x1d
        R.push((R.ebp >>> 0)); // 40effb: push ebp
        R.push((R.esi >>> 0)); // 40effc: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 40effd: call 0x521eb0
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x96); // 40f002: mov word ptr [esi + 0xd7], 0x96
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 40f00b: mov word ptr [esi + 0xd9], bp
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40f012: mov word ptr [esi + 0xdb], bx
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, 0x3); // 40f019: mov word ptr [esi + 0xdd], 3
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0xa); // 40f022: mov byte ptr [esi + 0xe7], 0xa
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 40f029: mov word ptr [esi + 0xe8], bp
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, 0x1); // 40f030: mov word ptr [esi + 0xea], 1
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40f039: mov word ptr [esi + 0xec], bx
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40f040: mov word ptr [esi + 0xdf], bx
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40f047: mov word ptr [esi + 0xee], bx
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40f04e: mov byte ptr [esi + 0xf0], bl
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x1); // 40f054: mov byte ptr [esi + 0xf1], 1
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40f05b: mov byte ptr [esi + 0xf2], bl
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 40f061: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, (R.ebx >>> 0)); // 40f067: mov dword ptr [esi + 0x130], ebx
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 40f06d: mov dword ptr [esi + 0x134], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 40f073: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 40f077: push ecx
        R.push(0x4); // 40f078: push 4
        R.push((R.ebx >>> 0)); // 40f07a: push ebx
        R.push(0x9); // 40f07b: push 9
        R.push(0x1b); // 40f07d: push 0x1b
        R.push(0x3); // 40f07f: push 3
        R.push((R.esi >>> 0)); // 40f081: push esi
        R.call(0x521e60, { n: 16, thisEcx: false, calleeClean: false }); // 40f082: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 40f087: movsx edx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 40f08b: add esp, 0x40
        R.edi = (0x3) | 0; // 40f08e: mov edi, 3
        R.push(0x40); // 40f093: push 0x40
        R.push((R.edx >>> 0)); // 40f095: push edx
        R.push(0x1); // 40f096: push 1
        R.push(0x6); // 40f098: push 6
        R.push((R.ebx >>> 0)); // 40f09a: push ebx
        R.push(0x9); // 40f09b: push 9
        R.push(0x1d); // 40f09d: push 0x1d
        R.push((R.edi >>> 0)); // 40f09f: push edi
        R.push((R.esi >>> 0)); // 40f0a0: push esi
        R.call(0x521eb0, { n: 9, thisEcx: false, calleeClean: false }); // 40f0a1: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 40f0a6: add esp, 0x24
        R.m.w16(((R.esi + 0x150) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 40f0a9: mov word ptr [esi + 0x150], bp
        R.m.w16(((R.esi + 0x141) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 40f0b0: mov word ptr [esi + 0x141], di
        R.m.w16(((R.esi + 0x145) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 40f0b7: mov word ptr [esi + 0x145], di
        R.ebp = (R.pop()) | 0; // 40f0be: pop ebp
        R.m.w16(((R.esi + 0x13f) | 0) >>> 0, 0x8c); // 40f0bf: mov word ptr [esi + 0x13f], 0x8c
        R.m.w16(((R.esi + 0x143) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40f0c8: mov word ptr [esi + 0x143], bx
        R.m.w8(((R.esi + 0x14f) | 0) >>> 0, 0xa); // 40f0cf: mov byte ptr [esi + 0x14f], 0xa
        R.m.w16(((R.esi + 0x152) | 0) >>> 0, 0x1); // 40f0d6: mov word ptr [esi + 0x152], 1
        R.m.w16(((R.esi + 0x154) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40f0df: mov word ptr [esi + 0x154], bx
        R.m.w16(((R.esi + 0x147) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40f0e6: mov word ptr [esi + 0x147], bx
        R.m.w16(((R.esi + 0x156) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40f0ed: mov word ptr [esi + 0x156], bx
        R.m.w8(((R.esi + 0x158) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40f0f4: mov byte ptr [esi + 0x158], bl
        R.m.w8(((R.esi + 0x159) | 0) >>> 0, 0x1); // 40f0fa: mov byte ptr [esi + 0x159], 1
        R.m.w8(((R.esi + 0x15a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40f101: mov byte ptr [esi + 0x15a], bl
        R.m.w32(((R.esi + 0x194) | 0) >>> 0, (R.ebx >>> 0)); // 40f107: mov dword ptr [esi + 0x194], ebx
        R.m.w32(((R.esi + 0x198) | 0) >>> 0, (R.ebx >>> 0)); // 40f10d: mov dword ptr [esi + 0x198], ebx
        R.m.w32(((R.esi + 0x19c) | 0) >>> 0, (R.ebx >>> 0)); // 40f113: mov dword ptr [esi + 0x19c], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 40f119: mov eax, esi
        R.edi = (R.pop()) | 0; // 40f11b: pop edi
        R.esi = (R.pop()) | 0; // 40f11c: pop esi
        R.ebx = (R.pop()) | 0; // 40f11d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 40f11e: add esp, 0x200
        return R.ret(4); // 40f124: ret 0x10
      default: throw new Error(`f_40eb00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
