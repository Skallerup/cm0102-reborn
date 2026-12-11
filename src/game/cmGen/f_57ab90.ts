// 0x57ab90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=21, 521eb0=9, 521f10=0, 5e8290=9, 68a160=0, 68a1c0=21, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57ab90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57ab90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57ab90:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 57ab90: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 57ab96: push ebx
        R.push((R.esi >>> 0)); // 57ab97: push esi
        R.push((R.edi >>> 0)); // 57ab98: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 57ab99: mov edi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57ab9b: mov cl, byte ptr [esp + 0x210]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 57aba2: cmp cl, 3
        if (!R.cL) { pc = 0x57aec3; continue; } // 57aba5: jge 0x57aec3
        pc = 0x57abab; continue;
      case 0x57abab:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 57abab: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57abb2: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57abb4: cmp eax, ebx
        if (R.zf) { pc = 0x57abbe; continue; } // 57abb6: je 0x57abbe
        pc = 0x57abb8; continue;
      case 0x57abb8:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 57abb8: mov dword ptr [eax], 1
        pc = 0x57abbe; continue;
      case 0x57abbe:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 57abbe: mov eax, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 57abc5: mov edx, dword ptr [esp + 0x218]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 57abcc: movsx cx, cl
        R.ecx = (R.add((R.ecx >>> 0), 0x3e9, 32)) | 0; // 57abd0: add ecx, 0x3e9
        R.m.w16(((R.eax) | 0) >>> 0, 0x3); // 57abd6: mov word ptr [eax], 3
        R.push(0xc3); // 57abdb: push 0xc3
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 57abe0: mov word ptr [edx], cx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57abe3: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 57abe8: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57abea: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 57abed: cmp esi, ebx
        if (!R.zf) { pc = 0x57ac23; continue; } // 57abef: jne 0x57ac23
        pc = 0x57abf1; continue;
      case 0x57abf1:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 57abf1: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 57abf5: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 57abfc: push eax
        R.push((R.ecx >>> 0)); // 57abfd: push ecx
        R.push((R.ebx >>> 0)); // 57abfe: push ebx
        R.push((R.ebx >>> 0)); // 57abff: push ebx
        R.push(0x9c4638); // 57ac00: push 0x9c4638
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57ac05: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57ac0a: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 57ac0d: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 57ac11: lea eax, [esp + 0x10c]
        R.push(0xb4); // 57ac18: push 0xb4
        R.push((R.edx >>> 0)); // 57ac1d: push edx
        pc = 0x57af2e; continue; // 57ac1e: jmp 0x57af2e
      case 0x57ac23:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57ac23: mov cx, word ptr [edi + 0x40]
        R.push(0x1); // 57ac27: push 1
        R.push((R.ecx >>> 0)); // 57ac29: push ecx
        R.push(0x1); // 57ac2a: push 1
        R.push(0x6); // 57ac2c: push 6
        R.push((R.ebx >>> 0)); // 57ac2e: push ebx
        R.push(0x5); // 57ac2f: push 5
        R.push(0x9); // 57ac31: push 9
        R.push((R.ebx >>> 0)); // 57ac33: push ebx
        R.push((R.esi >>> 0)); // 57ac34: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57ac35: call 0x68a160
        R.push((R.ebx >>> 0)); // 57ac3a: push ebx
        R.push(0xffffffff); // 57ac3b: push -1
        R.push(0xffffffff); // 57ac3d: push -1
        R.push(0xffffffff); // 57ac3f: push -1
        R.push(0x2); // 57ac41: push 2
        R.push((R.ebx >>> 0)); // 57ac43: push ebx
        R.push((R.esi >>> 0)); // 57ac44: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57ac45: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57ac4a: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57ac4e: add esp, 0x40
        R.push(0x1); // 57ac51: push 1
        R.push((R.edx >>> 0)); // 57ac53: push edx
        R.push(0x1); // 57ac54: push 1
        R.push(0x5); // 57ac56: push 5
        R.push((R.ebx >>> 0)); // 57ac58: push ebx
        R.push(0x5); // 57ac59: push 5
        R.push(0xf); // 57ac5b: push 0xf
        R.push(0x1); // 57ac5d: push 1
        R.push((R.esi >>> 0)); // 57ac5f: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57ac60: call 0x68a160
        R.push((R.ebx >>> 0)); // 57ac65: push ebx
        R.push(0xffffffff); // 57ac66: push -1
        R.push(0xffffffff); // 57ac68: push -1
        R.push(0xffffffff); // 57ac6a: push -1
        R.push(0x2); // 57ac6c: push 2
        R.push(0x1); // 57ac6e: push 1
        R.push((R.esi >>> 0)); // 57ac70: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57ac71: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57ac76: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57ac7a: add esp, 0x40
        R.push(0x1); // 57ac7d: push 1
        R.push((R.eax >>> 0)); // 57ac7f: push eax
        R.push(0x1); // 57ac80: push 1
        R.push(0x2); // 57ac82: push 2
        R.push((R.ebx >>> 0)); // 57ac84: push ebx
        R.push(0x5); // 57ac85: push 5
        R.push(0x13); // 57ac87: push 0x13
        R.push(0x2); // 57ac89: push 2
        R.push((R.esi >>> 0)); // 57ac8b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57ac8c: call 0x68a160
        R.push((R.ebx >>> 0)); // 57ac91: push ebx
        R.push(0xffffffff); // 57ac92: push -1
        R.push(0xffffffff); // 57ac94: push -1
        R.push(0xffffffff); // 57ac96: push -1
        R.push(0x2); // 57ac98: push 2
        R.push(0x2); // 57ac9a: push 2
        R.push((R.esi >>> 0)); // 57ac9c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57ac9d: call 0x68a1c0
        R.eax = (((R.m.u8(((R.esp + 0x250) | 0) >>> 0)) << 24 >> 24)) | 0; // 57aca2: movsx eax, byte ptr [esp + 0x250]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57acaa: add esp, 0x40
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 57acad: inc eax
        R.sub((R.eax >>> 0), 0x3, 32); // 57acae: cmp eax, 3
        if (!R.cBE) { pc = 0x57aeb5; continue; } // 57acb1: ja 0x57aeb5
        pc = 0x57acb7; continue;
      case 0x57acb7:
        pc = [0x57acbe, 0x57ad41, 0x57adc4, 0x57ae36][R.eax >>> 0]; continue; // 57acb7: jmp dword ptr [eax*4 + 0x57b1bc]
      case 0x57acbe:
        R.push(0x4); // 57acbe: push 4
        R.push(0x3); // 57acc0: push 3
        R.push(0x2); // 57acc2: push 2
        R.push(0x5); // 57acc4: push 5
        R.push((R.ebx >>> 0)); // 57acc6: push ebx
        R.push((R.ebx >>> 0)); // 57acc7: push ebx
        R.push((R.esi >>> 0)); // 57acc8: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57acc9: call 0x68a1c0
        R.push(0x80); // 57acce: push 0x80
        R.push(0x3); // 57acd3: push 3
        R.push(0x2); // 57acd5: push 2
        R.push((R.ebx >>> 0)); // 57acd7: push ebx
        R.push(0x1); // 57acd8: push 1
        R.push((R.ebx >>> 0)); // 57acda: push ebx
        R.push((R.esi >>> 0)); // 57acdb: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57acdc: call 0x68a1c0
        R.push(0x4); // 57ace1: push 4
        R.push(0x3); // 57ace3: push 3
        R.push(0x2); // 57ace5: push 2
        R.push(0x3); // 57ace7: push 3
        R.push((R.ebx >>> 0)); // 57ace9: push ebx
        R.push(0x1); // 57acea: push 1
        R.push((R.esi >>> 0)); // 57acec: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 57aced: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 57acf2: add esp, 0x54
        R.push(0x80); // 57acf5: push 0x80
        R.push(0x3); // 57acfa: push 3
        R.push(0x1); // 57acfc: push 1
        R.push(0x5); // 57acfe: push 5
        R.push(0x1); // 57ad00: push 1
        R.push(0x1); // 57ad02: push 1
        R.push((R.esi >>> 0)); // 57ad04: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57ad05: call 0x68a1c0
        R.push(0x4); // 57ad0a: push 4
        R.push(0x3); // 57ad0c: push 3
        R.push(0x1); // 57ad0e: push 1
        R.push(0x1); // 57ad10: push 1
        R.push((R.ebx >>> 0)); // 57ad12: push ebx
        R.push(0x2); // 57ad13: push 2
        R.push((R.esi >>> 0)); // 57ad15: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57ad16: call 0x68a1c0
        R.push(0x80); // 57ad1b: push 0x80
        R.push(0x3); // 57ad20: push 3
        R.push(0x1); // 57ad22: push 1
        R.push(0x1); // 57ad24: push 1
        R.push(0x1); // 57ad26: push 1
        R.push(0x2); // 57ad28: push 2
        R.push((R.esi >>> 0)); // 57ad2a: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 57ad2b: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 57ad30: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 57ad33: mov eax, esi
        R.edi = (R.pop()) | 0; // 57ad35: pop edi
        R.esi = (R.pop()) | 0; // 57ad36: pop esi
        R.ebx = (R.pop()) | 0; // 57ad37: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57ad38: add esp, 0x200
        return R.ret(4); // 57ad3e: ret 0x10
      case 0x57ad41:
        R.push(0x40); // 57ad41: push 0x40
        R.push(0x3); // 57ad43: push 3
        R.push(0x1); // 57ad45: push 1
        R.push(0x6); // 57ad47: push 6
        R.push((R.ebx >>> 0)); // 57ad49: push ebx
        R.push((R.ebx >>> 0)); // 57ad4a: push ebx
        R.push((R.esi >>> 0)); // 57ad4b: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57ad4c: call 0x68a1c0
        R.push(0x1000); // 57ad51: push 0x1000
        R.push(0x3); // 57ad56: push 3
        R.push(0x1); // 57ad58: push 1
        R.push((R.ebx >>> 0)); // 57ad5a: push ebx
        R.push(0x1); // 57ad5b: push 1
        R.push((R.ebx >>> 0)); // 57ad5d: push ebx
        R.push((R.esi >>> 0)); // 57ad5e: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57ad5f: call 0x68a1c0
        R.push(0x40); // 57ad64: push 0x40
        R.push(0x3); // 57ad66: push 3
        R.push(0x1); // 57ad68: push 1
        R.push(0x3); // 57ad6a: push 3
        R.push((R.ebx >>> 0)); // 57ad6c: push ebx
        R.push(0x1); // 57ad6d: push 1
        R.push((R.esi >>> 0)); // 57ad6f: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 57ad70: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 57ad75: add esp, 0x54
        R.push(0x1000); // 57ad78: push 0x1000
        R.push(0x3); // 57ad7d: push 3
        R.push(0x2); // 57ad7f: push 2
        R.push(0x5); // 57ad81: push 5
        R.push(0x1); // 57ad83: push 1
        R.push(0x1); // 57ad85: push 1
        R.push((R.esi >>> 0)); // 57ad87: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57ad88: call 0x68a1c0
        R.push(0x1000); // 57ad8d: push 0x1000
        R.push(0x3); // 57ad92: push 3
        R.push(0x2); // 57ad94: push 2
        R.push(0x1); // 57ad96: push 1
        R.push((R.ebx >>> 0)); // 57ad98: push ebx
        R.push(0x2); // 57ad99: push 2
        R.push((R.esi >>> 0)); // 57ad9b: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57ad9c: call 0x68a1c0
        R.push(0x40); // 57ada1: push 0x40
        R.push(0x3); // 57ada3: push 3
        R.push(0x2); // 57ada5: push 2
        R.push(0x1); // 57ada7: push 1
        R.push(0x1); // 57ada9: push 1
        R.push(0x2); // 57adab: push 2
        R.push((R.esi >>> 0)); // 57adad: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 57adae: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 57adb3: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 57adb6: mov eax, esi
        R.edi = (R.pop()) | 0; // 57adb8: pop edi
        R.esi = (R.pop()) | 0; // 57adb9: pop esi
        R.ebx = (R.pop()) | 0; // 57adba: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57adbb: add esp, 0x200
        return R.ret(4); // 57adc1: ret 0x10
      case 0x57adc4:
        R.push(0x100); // 57adc4: push 0x100
        R.push(0x3); // 57adc9: push 3
        R.push(0x2); // 57adcb: push 2
        R.push(0x6); // 57adcd: push 6
        R.push((R.ebx >>> 0)); // 57adcf: push ebx
        R.push((R.ebx >>> 0)); // 57add0: push ebx
        R.push((R.esi >>> 0)); // 57add1: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57add2: call 0x68a1c0
        R.push(0x400); // 57add7: push 0x400
        R.push(0x3); // 57addc: push 3
        R.push(0x1); // 57adde: push 1
        R.push(0x1); // 57ade0: push 1
        R.push(0x1); // 57ade2: push 1
        R.push((R.ebx >>> 0)); // 57ade4: push ebx
        R.push((R.esi >>> 0)); // 57ade5: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57ade6: call 0x68a1c0
        R.push(0x100); // 57adeb: push 0x100
        R.push(0x3); // 57adf0: push 3
        R.push(0x1); // 57adf2: push 1
        R.push(0x4); // 57adf4: push 4
        R.push((R.ebx >>> 0)); // 57adf6: push ebx
        R.push(0x1); // 57adf7: push 1
        R.push((R.esi >>> 0)); // 57adf9: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 57adfa: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 57adff: add esp, 0x54
        R.push(0x400); // 57ae02: push 0x400
        R.push(0x3); // 57ae07: push 3
        R.push(0x1); // 57ae09: push 1
        R.push(0x6); // 57ae0b: push 6
        R.push(0x1); // 57ae0d: push 1
        R.push(0x1); // 57ae0f: push 1
        R.push((R.esi >>> 0)); // 57ae11: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57ae12: call 0x68a1c0
        R.push(0x400); // 57ae17: push 0x400
        R.push(0x3); // 57ae1c: push 3
        R.push(0x2); // 57ae1e: push 2
        R.push(0x2); // 57ae20: push 2
        R.push((R.ebx >>> 0)); // 57ae22: push ebx
        R.push(0x2); // 57ae23: push 2
        R.push((R.esi >>> 0)); // 57ae25: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57ae26: call 0x68a1c0
        R.push(0x100); // 57ae2b: push 0x100
        R.push(0x3); // 57ae30: push 3
        R.push(0x2); // 57ae32: push 2
        pc = 0x57aea6; continue; // 57ae34: jmp 0x57aea6
      case 0x57ae36:
        R.push(0x200); // 57ae36: push 0x200
        R.push(0x3); // 57ae3b: push 3
        R.push(0x1); // 57ae3d: push 1
        R.push(0x6); // 57ae3f: push 6
        R.push((R.ebx >>> 0)); // 57ae41: push ebx
        R.push((R.ebx >>> 0)); // 57ae42: push ebx
        R.push((R.esi >>> 0)); // 57ae43: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57ae44: call 0x68a1c0
        R.push(0x800); // 57ae49: push 0x800
        R.push(0x3); // 57ae4e: push 3
        R.push(0x2); // 57ae50: push 2
        R.push(0x1); // 57ae52: push 1
        R.push(0x1); // 57ae54: push 1
        R.push((R.ebx >>> 0)); // 57ae56: push ebx
        R.push((R.esi >>> 0)); // 57ae57: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57ae58: call 0x68a1c0
        R.push(0x200); // 57ae5d: push 0x200
        R.push(0x3); // 57ae62: push 3
        R.push(0x2); // 57ae64: push 2
        R.push(0x4); // 57ae66: push 4
        R.push((R.ebx >>> 0)); // 57ae68: push ebx
        R.push(0x1); // 57ae69: push 1
        R.push((R.esi >>> 0)); // 57ae6b: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 57ae6c: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 57ae71: add esp, 0x54
        R.push(0x800); // 57ae74: push 0x800
        R.push(0x3); // 57ae79: push 3
        R.push(0x2); // 57ae7b: push 2
        R.push(0x6); // 57ae7d: push 6
        R.push(0x1); // 57ae7f: push 1
        R.push(0x1); // 57ae81: push 1
        R.push((R.esi >>> 0)); // 57ae83: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57ae84: call 0x68a1c0
        R.push(0x200); // 57ae89: push 0x200
        R.push(0x3); // 57ae8e: push 3
        R.push(0x1); // 57ae90: push 1
        R.push(0x2); // 57ae92: push 2
        R.push((R.ebx >>> 0)); // 57ae94: push ebx
        R.push(0x2); // 57ae95: push 2
        R.push((R.esi >>> 0)); // 57ae97: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57ae98: call 0x68a1c0
        R.push(0x800); // 57ae9d: push 0x800
        R.push(0x3); // 57aea2: push 3
        R.push(0x1); // 57aea4: push 1
        pc = 0x57aea6; continue;
      case 0x57aea6:
        R.push(0x2); // 57aea6: push 2
        R.push(0x1); // 57aea8: push 1
        R.push(0x2); // 57aeaa: push 2
        R.push((R.esi >>> 0)); // 57aeac: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 57aead: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 57aeb2: add esp, 0x54
        pc = 0x57aeb5; continue;
      case 0x57aeb5:
        R.eax = ((R.esi >>> 0)) | 0; // 57aeb5: mov eax, esi
        R.edi = (R.pop()) | 0; // 57aeb7: pop edi
        R.esi = (R.pop()) | 0; // 57aeb8: pop esi
        R.ebx = (R.pop()) | 0; // 57aeb9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57aeba: add esp, 0x200
        return R.ret(4); // 57aec0: ret 0x10
      case 0x57aec3:
        if (!R.zf) { pc = 0x57af5d; continue; } // 57aec3: jne 0x57af5d
        pc = 0x57aec9; continue;
      case 0x57aec9:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 57aec9: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57aed0: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57aed2: cmp eax, ebx
        if (R.zf) { pc = 0x57aed8; continue; } // 57aed4: je 0x57aed8
        pc = 0x57aed6; continue;
      case 0x57aed6:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 57aed6: mov dword ptr [eax], ebx
        pc = 0x57aed8; continue;
      case 0x57aed8:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 57aed8: mov ecx, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 57aedf: mov edx, dword ptr [esp + 0x218]
        R.push(0x138); // 57aee6: push 0x138
        R.m.w16(((R.ecx) | 0) >>> 0, 0x3); // 57aeeb: mov word ptr [ecx], 3
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57aef0: mov word ptr [edx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57aef3: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 57aef8: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57aefa: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 57aefd: cmp esi, ebx
        if (!R.zf) { pc = 0x57af6b; continue; } // 57aeff: jne 0x57af6b
        pc = 0x57af01; continue;
      case 0x57af01:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 57af01: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 57af08: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 57af0c: push eax
        R.push((R.ecx >>> 0)); // 57af0d: push ecx
        R.push((R.ebx >>> 0)); // 57af0e: push ebx
        R.push((R.ebx >>> 0)); // 57af0f: push ebx
        R.push(0x9c4638); // 57af10: push 0x9c4638
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57af15: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57af1a: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 57af1d: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 57af24: lea eax, [esp + 0xc]
        R.push(0xf6); // 57af28: push 0xf6
        R.push((R.edx >>> 0)); // 57af2d: push edx
        pc = 0x57af2e; continue;
      case 0x57af2e:
        R.push((R.eax >>> 0)); // 57af2e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57af2f: call 0x90d130
        R.push((R.eax >>> 0)); // 57af34: push eax
        R.push(0x9870e8); // 57af35: push 0x9870e8
        R.push(0xae24d0); // 57af3a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57af3f: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57af44: push ebx
        R.push(0xae24d0); // 57af45: push 0xae24d0
        R.push(0x9870e0); // 57af4a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57af4f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57af54: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 57af57: mov dword ptr [0xb67a34], ebx
        pc = 0x57af5d; continue;
      case 0x57af5d:
        R.edi = (R.pop()) | 0; // 57af5d: pop edi
        R.esi = (R.pop()) | 0; // 57af5e: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57af5f: xor eax, eax
        R.ebx = (R.pop()) | 0; // 57af61: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57af62: add esp, 0x200
        return R.ret(4); // 57af68: ret 0x10
      case 0x57af6b:
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57af6b: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 57af6f: push ecx
        R.push(0x3); // 57af70: push 3
        R.push((R.ebx >>> 0)); // 57af72: push ebx
        R.push(0x5); // 57af73: push 5
        R.push(0x14); // 57af75: push 0x14
        R.push((R.ebx >>> 0)); // 57af77: push ebx
        R.push((R.esi >>> 0)); // 57af78: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 57af79: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57af7e: movsx edx, word ptr [edi + 0x40]
        R.push(0x1); // 57af82: push 1
        R.push((R.edx >>> 0)); // 57af84: push edx
        R.push(0x1); // 57af85: push 1
        R.push(0x5); // 57af87: push 5
        R.push((R.ebx >>> 0)); // 57af89: push ebx
        R.push(0x5); // 57af8a: push 5
        R.push(0x16); // 57af8c: push 0x16
        R.push((R.ebx >>> 0)); // 57af8e: push ebx
        R.push((R.esi >>> 0)); // 57af8f: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 57af90: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57af95: add esp, 0x40
        R.push(0x40); // 57af98: push 0x40
        R.push(0x3); // 57af9a: push 3
        R.push(0x1); // 57af9c: push 1
        R.push(0x5); // 57af9e: push 5
        R.push((R.ebx >>> 0)); // 57afa0: push ebx
        R.push((R.ebx >>> 0)); // 57afa1: push ebx
        R.push((R.esi >>> 0)); // 57afa2: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 57afa3: call 0x521f10
        R.push(0x4); // 57afa8: push 4
        R.push(0x3); // 57afaa: push 3
        R.push(0x2); // 57afac: push 2
        R.push(0x5); // 57afae: push 5
        R.push(0x1); // 57afb0: push 1
        R.push((R.ebx >>> 0)); // 57afb2: push ebx
        R.push((R.esi >>> 0)); // 57afb3: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 57afb4: call 0x521f10
        R.push(0x80); // 57afb9: push 0x80
        R.push(0x3); // 57afbe: push 3
        R.push(0x2); // 57afc0: push 2
        R.push(0x6); // 57afc2: push 6
        R.push(0x2); // 57afc4: push 2
        R.push((R.ebx >>> 0)); // 57afc6: push ebx
        R.push((R.esi >>> 0)); // 57afc7: push esi
        R.call(0x521f10, { n: 21, thisEcx: false, calleeClean: false }); // 57afc8: call 0x521f10
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 57afcd: add esp, 0x54
        R.push(0x100); // 57afd0: push 0x100
        R.push(0x3); // 57afd5: push 3
        R.push(0x1); // 57afd7: push 1
        R.push(0x6); // 57afd9: push 6
        R.push(0x3); // 57afdb: push 3
        R.push((R.ebx >>> 0)); // 57afdd: push ebx
        R.push((R.esi >>> 0)); // 57afde: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 57afdf: call 0x521f10
        R.push((R.ebx >>> 0)); // 57afe4: push ebx
        R.push(0xffffffff); // 57afe5: push -1
        R.push(0xffffffff); // 57afe7: push -1
        R.push(0xffffffff); // 57afe9: push -1
        R.push(0x4); // 57afeb: push 4
        R.push((R.ebx >>> 0)); // 57afed: push ebx
        R.push((R.esi >>> 0)); // 57afee: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 57afef: call 0x521f10
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x78); // 57aff4: mov word ptr [esi + 7], 0x78
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57affa: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57affe: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x383); // 57b002: mov word ptr [esi + 0xd], 0x383
        R.eax = (0x8) | 0; // 57b008: mov eax, 8
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 57b00d: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 57b011: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x4); // 57b015: mov word ptr [esi + 0x1a], 4
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 57b01b: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57b01f: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57b023: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57b027: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 57b02a: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57b02e: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 57b031: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 57b034: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 57b037: mov dword ptr [esi + 0x64], ebx
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57b03a: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 57b03e: push eax
        R.push((R.ebx >>> 0)); // 57b03f: push ebx
        R.push((R.ebx >>> 0)); // 57b040: push ebx
        R.push(0x5); // 57b041: push 5
        R.push(0x18); // 57b043: push 0x18
        R.push(0x1); // 57b045: push 1
        R.push((R.esi >>> 0)); // 57b047: push esi
        R.call(0x521e60, { n: 21, thisEcx: false, calleeClean: false }); // 57b048: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57b04d: movsx ecx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 57b051: add esp, 0x54
        R.push(0x1); // 57b054: push 1
        R.push((R.ecx >>> 0)); // 57b056: push ecx
        R.push(0x1); // 57b057: push 1
        R.push(0x2); // 57b059: push 2
        R.push((R.ebx >>> 0)); // 57b05b: push ebx
        R.push(0x5); // 57b05c: push 5
        R.push(0x1a); // 57b05e: push 0x1a
        R.push(0x1); // 57b060: push 1
        R.push((R.esi >>> 0)); // 57b062: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 57b063: call 0x521eb0
        R.push(0x40); // 57b068: push 0x40
        R.push(0x3); // 57b06a: push 3
        R.push(0x2); // 57b06c: push 2
        R.push(0x2); // 57b06e: push 2
        R.push((R.ebx >>> 0)); // 57b070: push ebx
        R.push(0x1); // 57b071: push 1
        R.push((R.esi >>> 0)); // 57b073: push esi
        R.call(0x521f10, { n: 16, thisEcx: false, calleeClean: false }); // 57b074: call 0x521f10
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57b079: add esp, 0x40
        R.push(0x80); // 57b07c: push 0x80
        R.push(0x3); // 57b081: push 3
        R.push(0x1); // 57b083: push 1
        R.push(0x2); // 57b085: push 2
        R.push(0x1); // 57b087: push 1
        R.push(0x1); // 57b089: push 1
        R.push((R.esi >>> 0)); // 57b08b: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 57b08c: call 0x521f10
        R.push((R.ebx >>> 0)); // 57b091: push ebx
        R.push(0xffffffff); // 57b092: push -1
        R.push(0xffffffff); // 57b094: push -1
        R.push(0xffffffff); // 57b096: push -1
        R.push(0x2); // 57b098: push 2
        R.push(0x1); // 57b09a: push 1
        R.push((R.esi >>> 0)); // 57b09c: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 57b09d: call 0x521f10
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x82); // 57b0a2: mov word ptr [esi + 0x6f], 0x82
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, 0x1); // 57b0a8: mov word ptr [esi + 0x71], 1
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57b0ae: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x383); // 57b0b2: mov word ptr [esi + 0x75], 0x383
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0xa); // 57b0b8: mov byte ptr [esi + 0x7f], 0xa
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x4); // 57b0bc: mov word ptr [esi + 0x80], 4
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, 0x2); // 57b0c5: mov word ptr [esi + 0x82], 2
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57b0ce: mov word ptr [esi + 0x84], bx
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57b0d5: mov word ptr [esi + 0x77], bx
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57b0d9: mov word ptr [esi + 0x86], bx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57b0e0: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x1); // 57b0e6: mov byte ptr [esi + 0x89], 1
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57b0ed: mov byte ptr [esi + 0x8a], bl
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 57b0f3: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 57b0f9: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 57b0ff: mov dword ptr [esi + 0xcc], ebx
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57b105: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 57b109: push edx
        R.push(0x3); // 57b10a: push 3
        R.push((R.ebx >>> 0)); // 57b10c: push ebx
        R.push(0x5); // 57b10d: push 5
        R.push(0x1b); // 57b10f: push 0x1b
        R.push(0x2); // 57b111: push 2
        R.push((R.esi >>> 0)); // 57b113: push esi
        R.call(0x521e60, { n: 21, thisEcx: false, calleeClean: false }); // 57b114: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57b119: movsx eax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 57b11d: add esp, 0x54
        R.push(0x4); // 57b120: push 4
        R.push((R.eax >>> 0)); // 57b122: push eax
        R.push(0x1); // 57b123: push 1
        R.push(0x6); // 57b125: push 6
        R.push((R.ebx >>> 0)); // 57b127: push ebx
        R.push(0x5); // 57b128: push 5
        R.push(0x1e); // 57b12a: push 0x1e
        R.push(0x2); // 57b12c: push 2
        R.push((R.esi >>> 0)); // 57b12e: push esi
        R.call(0x521eb0, { n: 9, thisEcx: false, calleeClean: false }); // 57b12f: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57b134: add esp, 0x24
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x96); // 57b137: mov word ptr [esi + 0xd7], 0x96
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x2); // 57b140: mov word ptr [esi + 0xd9], 2
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57b149: mov word ptr [esi + 0xdb], bx
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, 0x283); // 57b150: mov word ptr [esi + 0xdd], 0x283
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0xa); // 57b159: mov byte ptr [esi + 0xe7], 0xa
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, 0x2); // 57b160: mov word ptr [esi + 0xe8], 2
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, 0x1); // 57b169: mov word ptr [esi + 0xea], 1
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57b172: mov word ptr [esi + 0xec], bx
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57b179: mov word ptr [esi + 0xdf], bx
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57b180: mov word ptr [esi + 0xee], bx
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57b187: mov byte ptr [esi + 0xf0], bl
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x1); // 57b18d: mov byte ptr [esi + 0xf1], 1
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57b194: mov byte ptr [esi + 0xf2], bl
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 57b19a: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, (R.ebx >>> 0)); // 57b1a0: mov dword ptr [esi + 0x130], ebx
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 57b1a6: mov dword ptr [esi + 0x134], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 57b1ac: mov eax, esi
        R.edi = (R.pop()) | 0; // 57b1ae: pop edi
        R.esi = (R.pop()) | 0; // 57b1af: pop esi
        R.ebx = (R.pop()) | 0; // 57b1b0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57b1b1: add esp, 0x200
        return R.ret(4); // 57b1b7: ret 0x10
      default: throw new Error(`f_57ab90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
