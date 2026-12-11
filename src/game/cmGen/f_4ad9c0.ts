// 0x4ad9c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 785790=2tc, 7e4de0=6, 7e5160=0, 7e5420=3, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ad9c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ad9c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4ad9c0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 4ad9c0: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 4ad9c6: push ebx
        R.push((R.esi >>> 0)); // 4ad9c7: push esi
        R.push((R.edi >>> 0)); // 4ad9c8: push edi
        R.edi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 4ad9c9: mov edi, dword ptr [esp + 0x218]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4ad9d0: test edi, edi
        if (!R.zf) { pc = 0x4ada06; continue; } // 4ad9d2: jne 0x4ada06
        pc = 0x4ad9d4; continue;
      case 0x4ad9d4:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4ad9d4: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 4ad9d8: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 4ad9df: push eax
        R.push((R.ecx >>> 0)); // 4ad9e0: push ecx
        R.push((R.edi >>> 0)); // 4ad9e1: push edi
        R.push((R.edi >>> 0)); // 4ad9e2: push edi
        R.push(0x99ca94); // 4ad9e3: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ad9e8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ad9ed: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4ad9f0: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 4ad9f4: lea eax, [esp + 0x110]
        R.push(0x1ab7); // 4ad9fb: push 0x1ab7
        R.push((R.edx >>> 0)); // 4ada00: push edx
        pc = 0x4ae25b; continue; // 4ada01: jmp 0x4ae25b
      case 0x4ada06:
        R.esi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 4ada06: mov esi, dword ptr [esp + 0x220]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4ada0d: test esi, esi
        if (!R.zf) { pc = 0x4ada44; continue; } // 4ada0f: jne 0x4ada44
        pc = 0x4ada11; continue;
      case 0x4ada11:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 4ada11: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4ada18: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 4ada1c: push ecx
        R.push((R.edx >>> 0)); // 4ada1d: push edx
        R.push((R.esi >>> 0)); // 4ada1e: push esi
        R.push((R.esi >>> 0)); // 4ada1f: push esi
        R.push(0x99ca94); // 4ada20: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ada25: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ada2a: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 4ada2d: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4ada34: lea ecx, [esp + 0x10]
        R.push(0x1abf); // 4ada38: push 0x1abf
        R.push((R.eax >>> 0)); // 4ada3d: push eax
        R.push((R.ecx >>> 0)); // 4ada3e: push ecx
        pc = 0x4ae25c; continue; // 4ada3f: jmp 0x4ae25c
      case 0x4ada44:
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 4ada44: mov edx, dword ptr [esp + 0x214]
        R.ecx = ((R.esi >>> 0)) | 0; // 4ada4b: mov ecx, esi
        R.push((R.edx >>> 0)); // 4ada4d: push edx
        R.push(0x0); // 4ada4e: push 0
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x1); // 4ada50: mov byte ptr [esp + 0x17], 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ada55: call 0x785790
        R.ebx = (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) << 24 >> 24)) | 0; // 4ada5a: movsx ebx, byte ptr [esp + 0x21c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ada62: mov al, byte ptr [esp + 0xf]
        R.push((R.ebx >>> 0)); // 4ada66: push ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ada67: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ada69: inc al
        R.push((R.ecx >>> 0)); // 4ada6b: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ada6c: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ada6e: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ada72: call 0x785790
        R.eax = (((R.ebx + -0x1) | 0)) | 0; // 4ada77: lea eax, [ebx - 1]
        R.sub((R.eax >>> 0), 0x15, 32); // 4ada7a: cmp eax, 0x15
        if (!R.cBE) { pc = 0x4ae22c; continue; } // 4ada7d: ja 0x4ae22c
        pc = 0x4ada83; continue;
      case 0x4ada83:
        pc = [0x4ada8a, 0x4adac9, 0x4adb24, 0x4adb7f, 0x4adbda, 0x4adc4e, 0x4adc87, 0x4adcc0, 0x4add1a, 0x4add3b, 0x4add5f, 0x4add9e, 0x4adddd, 0x4ade1c, 0x4ade5b, 0x4aded4, 0x4adf26, 0x4adf9f, 0x4ae03e, 0x4ae0b7, 0x4ae14c, 0x4ae1bc][R.eax >>> 0]; continue; // 4ada83: jmp dword ptr [eax*4 + 0x4ae29c]
      case 0x4ada8a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ada8a: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ada8e: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ada90: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ada92: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 4ada96: movsx eax, byte ptr [edi]
        R.push((R.eax >>> 0)); // 4ada99: push eax
        R.push((R.ecx >>> 0)); // 4ada9a: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ada9b: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ada9d: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adaa2: mov al, byte ptr [esp + 0xf]
        R.edx = (R.m.u32(((R.edi + 0x1) | 0) >>> 0)) | 0; // 4adaa6: mov edx, dword ptr [edi + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adaa9: mov cl, al
        R.push((R.edx >>> 0)); // 4adaab: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adaac: inc al
        R.push((R.ecx >>> 0)); // 4adaae: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adaaf: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adab1: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adab5: call 0x785790
        R.edi = (R.pop()) | 0; // 4adaba: pop edi
        R.esi = (R.pop()) | 0; // 4adabb: pop esi
        R.eax = (0x1) | 0; // 4adabc: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4adac1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4adac2: add esp, 0x204
        return R.ret(0); // 4adac8: ret 
      case 0x4adac9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adac9: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adacd: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adacf: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adad1: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 4adad5: movsx eax, word ptr [edi + 5]
        R.push((R.eax >>> 0)); // 4adad9: push eax
        R.push((R.ecx >>> 0)); // 4adada: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adadb: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adadd: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adae2: mov al, byte ptr [esp + 0xf]
        R.edx = (R.m.u32(((R.edi + 0x7) | 0) >>> 0)) | 0; // 4adae6: mov edx, dword ptr [edi + 7]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adae9: mov cl, al
        R.push((R.edx >>> 0)); // 4adaeb: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adaec: inc al
        R.push((R.ecx >>> 0)); // 4adaee: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adaef: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adaf1: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adaf5: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adafa: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adafe: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adb00: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adb02: mov byte ptr [esp + 0xf], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4adb06: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4adb08: mov ax, word ptr [edi + 0xb]
        R.push((R.eax >>> 0)); // 4adb0c: push eax
        R.push((R.ecx >>> 0)); // 4adb0d: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adb0e: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adb10: call 0x785790
        R.edi = (R.pop()) | 0; // 4adb15: pop edi
        R.esi = (R.pop()) | 0; // 4adb16: pop esi
        R.eax = (0x1) | 0; // 4adb17: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4adb1c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4adb1d: add esp, 0x204
        return R.ret(0); // 4adb23: ret 
      case 0x4adb24:
        R.edx = (((R.m.u16(((R.edi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 4adb24: movsx edx, word ptr [edi + 0xd]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adb28: mov al, byte ptr [esp + 0xf]
        R.push((R.edx >>> 0)); // 4adb2c: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adb2d: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adb2f: inc al
        R.push((R.ecx >>> 0)); // 4adb31: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adb32: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adb34: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adb38: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adb3d: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adb41: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adb43: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adb45: mov byte ptr [esp + 0xf], al
        R.eax = (R.m.u32(((R.edi + 0xf) | 0) >>> 0)) | 0; // 4adb49: mov eax, dword ptr [edi + 0xf]
        R.push((R.eax >>> 0)); // 4adb4c: push eax
        R.push((R.ecx >>> 0)); // 4adb4d: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adb4e: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adb50: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adb55: mov al, byte ptr [esp + 0xf]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4adb59: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x13) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4adb5b: mov dx, word ptr [edi + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adb5f: mov cl, al
        R.push((R.edx >>> 0)); // 4adb61: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adb62: inc al
        R.push((R.ecx >>> 0)); // 4adb64: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adb65: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adb67: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adb6b: call 0x785790
        R.edi = (R.pop()) | 0; // 4adb70: pop edi
        R.esi = (R.pop()) | 0; // 4adb71: pop esi
        R.eax = (0x1) | 0; // 4adb72: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4adb77: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4adb78: add esp, 0x204
        return R.ret(0); // 4adb7e: ret 
      case 0x4adb7f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adb7f: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adb83: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adb85: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adb87: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u16(((R.edi + 0x15) | 0) >>> 0)) << 16 >> 16)) | 0; // 4adb8b: movsx eax, word ptr [edi + 0x15]
        R.push((R.eax >>> 0)); // 4adb8f: push eax
        R.push((R.ecx >>> 0)); // 4adb90: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adb91: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adb93: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adb98: mov al, byte ptr [esp + 0xf]
        R.edx = (R.m.u32(((R.edi + 0x17) | 0) >>> 0)) | 0; // 4adb9c: mov edx, dword ptr [edi + 0x17]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adb9f: mov cl, al
        R.push((R.edx >>> 0)); // 4adba1: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adba2: inc al
        R.push((R.ecx >>> 0)); // 4adba4: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adba5: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adba7: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adbab: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adbb0: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adbb4: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adbb6: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adbb8: mov byte ptr [esp + 0xf], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4adbbc: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x1b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4adbbe: mov ax, word ptr [edi + 0x1b]
        R.push((R.eax >>> 0)); // 4adbc2: push eax
        R.push((R.ecx >>> 0)); // 4adbc3: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adbc4: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adbc6: call 0x785790
        R.edi = (R.pop()) | 0; // 4adbcb: pop edi
        R.esi = (R.pop()) | 0; // 4adbcc: pop esi
        R.eax = (0x1) | 0; // 4adbcd: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4adbd2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4adbd3: add esp, 0x204
        return R.ret(0); // 4adbd9: ret 
      case 0x4adbda:
        R.edx = (((R.m.u8(((R.edi + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 4adbda: movsx edx, byte ptr [edi + 0x1d]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adbde: mov al, byte ptr [esp + 0xf]
        R.push((R.edx >>> 0)); // 4adbe2: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adbe3: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adbe5: inc al
        R.push((R.ecx >>> 0)); // 4adbe7: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adbe8: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adbea: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adbee: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adbf3: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adbf7: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adbf9: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adbfb: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u8(((R.edi + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 4adbff: movsx eax, byte ptr [edi + 0x1e]
        R.push((R.eax >>> 0)); // 4adc03: push eax
        R.push((R.ecx >>> 0)); // 4adc04: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adc05: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adc07: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adc0c: mov al, byte ptr [esp + 0xf]
        R.edx = (R.m.u32(((R.edi + 0x1f) | 0) >>> 0)) | 0; // 4adc10: mov edx, dword ptr [edi + 0x1f]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adc13: mov cl, al
        R.push((R.edx >>> 0)); // 4adc15: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adc16: inc al
        R.push((R.ecx >>> 0)); // 4adc18: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adc19: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adc1b: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adc1f: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adc24: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adc28: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adc2a: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adc2c: mov byte ptr [esp + 0xf], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4adc30: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x23) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4adc32: mov ax, word ptr [edi + 0x23]
        R.push((R.eax >>> 0)); // 4adc36: push eax
        R.push((R.ecx >>> 0)); // 4adc37: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adc38: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adc3a: call 0x785790
        R.edi = (R.pop()) | 0; // 4adc3f: pop edi
        R.esi = (R.pop()) | 0; // 4adc40: pop esi
        R.eax = (0x1) | 0; // 4adc41: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4adc46: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4adc47: add esp, 0x204
        return R.ret(0); // 4adc4d: ret 
      case 0x4adc4e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adc4e: mov al, byte ptr [esp + 0xf]
        R.edx = (R.m.u32(((R.edi + 0x25) | 0) >>> 0)) | 0; // 4adc52: mov edx, dword ptr [edi + 0x25]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adc55: mov cl, al
        R.push((R.edx >>> 0)); // 4adc57: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adc58: inc al
        R.push((R.ecx >>> 0)); // 4adc5a: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adc5b: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adc5d: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adc61: call 0x785790
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4adc66: lea eax, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x29, 32)) | 0; // 4adc6a: add edi, 0x29
        R.push((R.eax >>> 0)); // 4adc6d: push eax
        R.push((R.esi >>> 0)); // 4adc6e: push esi
        R.push((R.edi >>> 0)); // 4adc6f: push edi
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 4adc70: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4adc75: add esp, 0xc
        R.eax = (0x1) | 0; // 4adc78: mov eax, 1
        R.edi = (R.pop()) | 0; // 4adc7d: pop edi
        R.esi = (R.pop()) | 0; // 4adc7e: pop esi
        R.ebx = (R.pop()) | 0; // 4adc7f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4adc80: add esp, 0x204
        return R.ret(0); // 4adc86: ret 
      case 0x4adc87:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adc87: mov al, byte ptr [esp + 0xf]
        R.edx = (R.m.u32(((R.edi + 0x48) | 0) >>> 0)) | 0; // 4adc8b: mov edx, dword ptr [edi + 0x48]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adc8e: mov cl, al
        R.push((R.edx >>> 0)); // 4adc90: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adc91: inc al
        R.push((R.ecx >>> 0)); // 4adc93: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adc94: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adc96: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adc9a: call 0x785790
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4adc9f: lea eax, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x4c, 32)) | 0; // 4adca3: add edi, 0x4c
        R.push((R.eax >>> 0)); // 4adca6: push eax
        R.push((R.esi >>> 0)); // 4adca7: push esi
        R.push((R.edi >>> 0)); // 4adca8: push edi
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 4adca9: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4adcae: add esp, 0xc
        R.eax = (0x1) | 0; // 4adcb1: mov eax, 1
        R.edi = (R.pop()) | 0; // 4adcb6: pop edi
        R.esi = (R.pop()) | 0; // 4adcb7: pop esi
        R.ebx = (R.pop()) | 0; // 4adcb8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4adcb9: add esp, 0x204
        return R.ret(0); // 4adcbf: ret 
      case 0x4adcc0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adcc0: mov al, byte ptr [esp + 0xf]
        R.edx = (R.m.u32(((R.edi + 0x6b) | 0) >>> 0)) | 0; // 4adcc4: mov edx, dword ptr [edi + 0x6b]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adcc7: mov cl, al
        R.push((R.edx >>> 0)); // 4adcc9: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adcca: inc al
        R.push((R.ecx >>> 0)); // 4adccc: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adccd: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adccf: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adcd3: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adcd8: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adcdc: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adcde: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adce0: mov byte ptr [esp + 0xf], al
        R.eax = (R.m.u32(((R.edi + 0x6f) | 0) >>> 0)) | 0; // 4adce4: mov eax, dword ptr [edi + 0x6f]
        R.push((R.eax >>> 0)); // 4adce7: push eax
        R.push((R.ecx >>> 0)); // 4adce8: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adce9: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adceb: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adcf0: mov al, byte ptr [esp + 0xf]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4adcf4: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x73) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4adcf6: mov dx, word ptr [edi + 0x73]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adcfa: mov cl, al
        R.push((R.edx >>> 0)); // 4adcfc: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adcfd: inc al
        R.push((R.ecx >>> 0)); // 4adcff: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4add00: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4add02: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4add06: call 0x785790
        R.edi = (R.pop()) | 0; // 4add0b: pop edi
        R.esi = (R.pop()) | 0; // 4add0c: pop esi
        R.eax = (0x1) | 0; // 4add0d: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4add12: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4add13: add esp, 0x204
        return R.ret(0); // 4add19: ret 
      case 0x4add1a:
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4add1a: lea eax, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x75, 32)) | 0; // 4add1e: add edi, 0x75
        R.push((R.eax >>> 0)); // 4add21: push eax
        R.push((R.esi >>> 0)); // 4add22: push esi
        R.push((R.edi >>> 0)); // 4add23: push edi
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 4add24: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4add29: add esp, 0xc
        R.eax = (0x1) | 0; // 4add2c: mov eax, 1
        R.edi = (R.pop()) | 0; // 4add31: pop edi
        R.esi = (R.pop()) | 0; // 4add32: pop esi
        R.ebx = (R.pop()) | 0; // 4add33: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4add34: add esp, 0x204
        return R.ret(0); // 4add3a: ret 
      case 0x4add3b:
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 4add3b: lea ecx, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x94, 32)) | 0; // 4add3f: add edi, 0x94
        R.push((R.ecx >>> 0)); // 4add45: push ecx
        R.push((R.esi >>> 0)); // 4add46: push esi
        R.push((R.edi >>> 0)); // 4add47: push edi
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 4add48: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4add4d: add esp, 0xc
        R.eax = (0x1) | 0; // 4add50: mov eax, 1
        R.edi = (R.pop()) | 0; // 4add55: pop edi
        R.esi = (R.pop()) | 0; // 4add56: pop esi
        R.ebx = (R.pop()) | 0; // 4add57: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4add58: add esp, 0x204
        return R.ret(0); // 4add5e: ret 
      case 0x4add5f:
        R.edx = (((R.esp + 0xf) | 0)) | 0; // 4add5f: lea edx, [esp + 0xf]
        R.eax = (((R.edi + 0xb3) | 0)) | 0; // 4add63: lea eax, [edi + 0xb3]
        R.push((R.edx >>> 0)); // 4add69: push edx
        R.push((R.esi >>> 0)); // 4add6a: push esi
        R.push((R.eax >>> 0)); // 4add6b: push eax
        R.call(0x7e5420, { n: 3, thisEcx: false, calleeClean: false }); // 4add6c: call 0x7e5420
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4add71: mov al, byte ptr [esp + 0x1b]
        R.edx = (R.m.u32(((R.edi + 0xc7) | 0) >>> 0)) | 0; // 4add75: mov edx, dword ptr [edi + 0xc7]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4add7b: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4add7e: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4add80: inc al
        R.push((R.edx >>> 0)); // 4add82: push edx
        R.push((R.ecx >>> 0)); // 4add83: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4add84: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4add86: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4add8a: call 0x785790
        R.edi = (R.pop()) | 0; // 4add8f: pop edi
        R.esi = (R.pop()) | 0; // 4add90: pop esi
        R.eax = (0x1) | 0; // 4add91: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4add96: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4add97: add esp, 0x204
        return R.ret(0); // 4add9d: ret 
      case 0x4add9e:
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4add9e: lea eax, [esp + 0xf]
        R.ecx = (((R.edi + 0xcb) | 0)) | 0; // 4adda2: lea ecx, [edi + 0xcb]
        R.push((R.eax >>> 0)); // 4adda8: push eax
        R.push((R.esi >>> 0)); // 4adda9: push esi
        R.push((R.ecx >>> 0)); // 4addaa: push ecx
        R.call(0x7e5420, { n: 3, thisEcx: false, calleeClean: false }); // 4addab: call 0x7e5420
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4addb0: mov al, byte ptr [esp + 0x1b]
        R.edx = (R.m.u32(((R.edi + 0xdf) | 0) >>> 0)) | 0; // 4addb4: mov edx, dword ptr [edi + 0xdf]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4addba: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4addbd: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4addbf: inc al
        R.push((R.edx >>> 0)); // 4addc1: push edx
        R.push((R.ecx >>> 0)); // 4addc2: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4addc3: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4addc5: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4addc9: call 0x785790
        R.edi = (R.pop()) | 0; // 4addce: pop edi
        R.esi = (R.pop()) | 0; // 4addcf: pop esi
        R.eax = (0x1) | 0; // 4addd0: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4addd5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4addd6: add esp, 0x204
        return R.ret(0); // 4adddc: ret 
      case 0x4adddd:
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4adddd: lea eax, [esp + 0xf]
        R.ecx = (((R.edi + 0xe3) | 0)) | 0; // 4adde1: lea ecx, [edi + 0xe3]
        R.push((R.eax >>> 0)); // 4adde7: push eax
        R.push((R.esi >>> 0)); // 4adde8: push esi
        R.push((R.ecx >>> 0)); // 4adde9: push ecx
        R.call(0x7e5420, { n: 3, thisEcx: false, calleeClean: false }); // 4addea: call 0x7e5420
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4addef: mov al, byte ptr [esp + 0x1b]
        R.edx = (R.m.u32(((R.edi + 0xf7) | 0) >>> 0)) | 0; // 4addf3: mov edx, dword ptr [edi + 0xf7]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4addf9: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4addfc: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4addfe: inc al
        R.push((R.edx >>> 0)); // 4ade00: push edx
        R.push((R.ecx >>> 0)); // 4ade01: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ade02: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ade04: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ade08: call 0x785790
        R.edi = (R.pop()) | 0; // 4ade0d: pop edi
        R.esi = (R.pop()) | 0; // 4ade0e: pop esi
        R.eax = (0x1) | 0; // 4ade0f: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4ade14: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4ade15: add esp, 0x204
        return R.ret(0); // 4ade1b: ret 
      case 0x4ade1c:
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4ade1c: lea eax, [esp + 0xf]
        R.ecx = (((R.edi + 0xfb) | 0)) | 0; // 4ade20: lea ecx, [edi + 0xfb]
        R.push((R.eax >>> 0)); // 4ade26: push eax
        R.push((R.esi >>> 0)); // 4ade27: push esi
        R.push((R.ecx >>> 0)); // 4ade28: push ecx
        R.call(0x7e5420, { n: 3, thisEcx: false, calleeClean: false }); // 4ade29: call 0x7e5420
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ade2e: mov al, byte ptr [esp + 0x1b]
        R.edx = (R.m.u32(((R.edi + 0x10f) | 0) >>> 0)) | 0; // 4ade32: mov edx, dword ptr [edi + 0x10f]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4ade38: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ade3b: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ade3d: inc al
        R.push((R.edx >>> 0)); // 4ade3f: push edx
        R.push((R.ecx >>> 0)); // 4ade40: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ade41: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ade43: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ade47: call 0x785790
        R.edi = (R.pop()) | 0; // 4ade4c: pop edi
        R.esi = (R.pop()) | 0; // 4ade4d: pop esi
        R.eax = (0x1) | 0; // 4ade4e: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4ade53: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4ade54: add esp, 0x204
        return R.ret(0); // 4ade5a: ret 
      case 0x4ade5b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ade5b: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ade5f: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ade61: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ade63: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u8(((R.edi + 0x113) | 0) >>> 0)) << 24 >> 24)) | 0; // 4ade67: movsx eax, byte ptr [edi + 0x113]
        R.push((R.eax >>> 0)); // 4ade6e: push eax
        R.push((R.ecx >>> 0)); // 4ade6f: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ade70: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ade72: call 0x785790
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 4ade77: lea ecx, [esp + 0xf]
        R.edx = (((R.edi + 0x114) | 0)) | 0; // 4ade7b: lea edx, [edi + 0x114]
        R.push((R.ecx >>> 0)); // 4ade81: push ecx
        R.push((R.esi >>> 0)); // 4ade82: push esi
        R.push((R.edx >>> 0)); // 4ade83: push edx
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 4ade84: call 0x7e5160
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ade89: mov al, byte ptr [esp + 0x1b]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4ade8d: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ade90: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ade92: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ade94: mov byte ptr [esp + 0xf], al
        R.eax = (R.m.u32(((R.edi + 0x12c) | 0) >>> 0)) | 0; // 4ade98: mov eax, dword ptr [edi + 0x12c]
        R.push((R.eax >>> 0)); // 4ade9e: push eax
        R.push((R.ecx >>> 0)); // 4ade9f: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adea0: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adea2: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adea7: mov al, byte ptr [esp + 0xf]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4adeab: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x130) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4adead: mov dx, word ptr [edi + 0x130]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adeb4: mov cl, al
        R.push((R.edx >>> 0)); // 4adeb6: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adeb7: inc al
        R.push((R.ecx >>> 0)); // 4adeb9: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adeba: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adebc: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adec0: call 0x785790
        R.edi = (R.pop()) | 0; // 4adec5: pop edi
        R.esi = (R.pop()) | 0; // 4adec6: pop esi
        R.eax = (0x1) | 0; // 4adec7: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4adecc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4adecd: add esp, 0x204
        return R.ret(0); // 4aded3: ret 
      case 0x4aded4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4aded4: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4aded8: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adeda: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adedc: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u8(((R.edi + 0x132) | 0) >>> 0)) << 24 >> 24)) | 0; // 4adee0: movsx eax, byte ptr [edi + 0x132]
        R.push((R.eax >>> 0)); // 4adee7: push eax
        R.push((R.ecx >>> 0)); // 4adee8: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adee9: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adeeb: call 0x785790
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 4adef0: lea ecx, [esp + 0xf]
        R.edx = (((R.edi + 0x133) | 0)) | 0; // 4adef4: lea edx, [edi + 0x133]
        R.push((R.ecx >>> 0)); // 4adefa: push ecx
        R.push((R.esi >>> 0)); // 4adefb: push esi
        R.push((R.edx >>> 0)); // 4adefc: push edx
        R.call(0x7e5160, { n: 0, thisEcx: false, calleeClean: false }); // 4adefd: call 0x7e5160
        R.eax = (((R.esp + 0x1b) | 0)) | 0; // 4adf02: lea eax, [esp + 0x1b]
        R.edi = (R.add((R.edi >>> 0), 0x14b, 32)) | 0; // 4adf06: add edi, 0x14b
        R.push((R.eax >>> 0)); // 4adf0c: push eax
        R.push((R.esi >>> 0)); // 4adf0d: push esi
        R.push((R.edi >>> 0)); // 4adf0e: push edi
        R.call(0x7e4de0, { n: 6, thisEcx: false, calleeClean: false }); // 4adf0f: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4adf14: add esp, 0x18
        R.eax = (0x1) | 0; // 4adf17: mov eax, 1
        R.edi = (R.pop()) | 0; // 4adf1c: pop edi
        R.esi = (R.pop()) | 0; // 4adf1d: pop esi
        R.ebx = (R.pop()) | 0; // 4adf1e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4adf1f: add esp, 0x204
        return R.ret(0); // 4adf25: ret 
      case 0x4adf26:
        R.edx = (((R.m.u8(((R.edi + 0x16a) | 0) >>> 0)) << 24 >> 24)) | 0; // 4adf26: movsx edx, byte ptr [edi + 0x16a]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adf2d: mov al, byte ptr [esp + 0xf]
        R.push((R.edx >>> 0)); // 4adf31: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adf32: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adf34: inc al
        R.push((R.ecx >>> 0)); // 4adf36: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adf37: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adf39: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adf3d: call 0x785790
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4adf42: lea eax, [esp + 0xf]
        R.ecx = (((R.edi + 0x16b) | 0)) | 0; // 4adf46: lea ecx, [edi + 0x16b]
        R.push((R.eax >>> 0)); // 4adf4c: push eax
        R.push((R.esi >>> 0)); // 4adf4d: push esi
        R.push((R.ecx >>> 0)); // 4adf4e: push ecx
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 4adf4f: call 0x7e5160
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adf54: mov al, byte ptr [esp + 0x1b]
        R.edx = (R.m.u32(((R.edi + 0x183) | 0) >>> 0)) | 0; // 4adf58: mov edx, dword ptr [edi + 0x183]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4adf5e: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adf61: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adf63: inc al
        R.push((R.edx >>> 0)); // 4adf65: push edx
        R.push((R.ecx >>> 0)); // 4adf66: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adf67: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adf69: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adf6d: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adf72: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adf76: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adf78: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adf7a: mov byte ptr [esp + 0xf], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4adf7e: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x187) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4adf80: mov ax, word ptr [edi + 0x187]
        R.push((R.eax >>> 0)); // 4adf87: push eax
        R.push((R.ecx >>> 0)); // 4adf88: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adf89: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adf8b: call 0x785790
        R.edi = (R.pop()) | 0; // 4adf90: pop edi
        R.esi = (R.pop()) | 0; // 4adf91: pop esi
        R.eax = (0x1) | 0; // 4adf92: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4adf97: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4adf98: add esp, 0x204
        return R.ret(0); // 4adf9e: ret 
      case 0x4adf9f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adf9f: mov al, byte ptr [esp + 0xf]
        R.fpush(R.f32(((R.edi + 0x189) | 0))); // 4adfa3: fld dword ptr [edi + 0x189]
        R.st[0] = R.st[0] * 100.0; // 4adfa9: fmul dword ptr [0x968960]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adfaf: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adfb1: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adfb3: mov byte ptr [esp + 0xf], al
        R.ftol(); // 4adfb7: call 0x945640
        R.push((R.eax >>> 0)); // 4adfbc: push eax
        R.push((R.ebx >>> 0)); // 4adfbd: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adfbe: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adfc0: call 0x785790
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 4adfc5: lea ecx, [esp + 0xf]
        R.edx = (((R.edi + 0x18d) | 0)) | 0; // 4adfc9: lea edx, [edi + 0x18d]
        R.push((R.ecx >>> 0)); // 4adfcf: push ecx
        R.push((R.esi >>> 0)); // 4adfd0: push esi
        R.push((R.edx >>> 0)); // 4adfd1: push edx
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 4adfd2: call 0x7e5160
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adfd7: mov al, byte ptr [esp + 0x1b]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4adfdb: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4adfde: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4adfe0: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4adfe2: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u8(((R.edi + 0x1a5) | 0) >>> 0)) << 24 >> 24)) | 0; // 4adfe6: movsx eax, byte ptr [edi + 0x1a5]
        R.push((R.eax >>> 0)); // 4adfed: push eax
        R.push((R.ecx >>> 0)); // 4adfee: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4adfef: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4adff1: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4adff6: mov al, byte ptr [esp + 0xf]
        R.edx = (R.m.u32(((R.edi + 0x1a6) | 0) >>> 0)) | 0; // 4adffa: mov edx, dword ptr [edi + 0x1a6]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ae000: mov cl, al
        R.push((R.edx >>> 0)); // 4ae002: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ae003: inc al
        R.push((R.ecx >>> 0)); // 4ae005: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ae006: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ae008: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ae00c: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae011: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ae015: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ae017: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ae019: mov byte ptr [esp + 0xf], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ae01d: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x1aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ae01f: mov ax, word ptr [edi + 0x1aa]
        R.push((R.eax >>> 0)); // 4ae026: push eax
        R.push((R.ecx >>> 0)); // 4ae027: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ae028: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ae02a: call 0x785790
        R.edi = (R.pop()) | 0; // 4ae02f: pop edi
        R.esi = (R.pop()) | 0; // 4ae030: pop esi
        R.eax = (0x1) | 0; // 4ae031: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4ae036: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4ae037: add esp, 0x204
        return R.ret(0); // 4ae03d: ret 
      case 0x4ae03e:
        R.edx = (((R.m.u8(((R.edi + 0x1ac) | 0) >>> 0)) << 24 >> 24)) | 0; // 4ae03e: movsx edx, byte ptr [edi + 0x1ac]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae045: mov al, byte ptr [esp + 0xf]
        R.push((R.edx >>> 0)); // 4ae049: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ae04a: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ae04c: inc al
        R.push((R.ecx >>> 0)); // 4ae04e: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ae04f: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ae051: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ae055: call 0x785790
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4ae05a: lea eax, [esp + 0xf]
        R.ecx = (((R.edi + 0x1ad) | 0)) | 0; // 4ae05e: lea ecx, [edi + 0x1ad]
        R.push((R.eax >>> 0)); // 4ae064: push eax
        R.push((R.esi >>> 0)); // 4ae065: push esi
        R.push((R.ecx >>> 0)); // 4ae066: push ecx
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 4ae067: call 0x7e5160
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae06c: mov al, byte ptr [esp + 0x1b]
        R.edx = (R.m.u32(((R.edi + 0x1c5) | 0) >>> 0)) | 0; // 4ae070: mov edx, dword ptr [edi + 0x1c5]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4ae076: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ae079: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ae07b: inc al
        R.push((R.edx >>> 0)); // 4ae07d: push edx
        R.push((R.ecx >>> 0)); // 4ae07e: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ae07f: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ae081: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ae085: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae08a: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ae08e: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ae090: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ae092: mov byte ptr [esp + 0xf], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ae096: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x1c9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ae098: mov ax, word ptr [edi + 0x1c9]
        R.push((R.eax >>> 0)); // 4ae09f: push eax
        R.push((R.ecx >>> 0)); // 4ae0a0: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ae0a1: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ae0a3: call 0x785790
        R.edi = (R.pop()) | 0; // 4ae0a8: pop edi
        R.esi = (R.pop()) | 0; // 4ae0a9: pop esi
        R.eax = (0x1) | 0; // 4ae0aa: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4ae0af: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4ae0b0: add esp, 0x204
        return R.ret(0); // 4ae0b6: ret 
      case 0x4ae0b7:
        R.edx = (((R.m.u8(((R.edi + 0x1cb) | 0) >>> 0)) << 24 >> 24)) | 0; // 4ae0b7: movsx edx, byte ptr [edi + 0x1cb]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae0be: mov al, byte ptr [esp + 0xf]
        R.push((R.edx >>> 0)); // 4ae0c2: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ae0c3: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ae0c5: inc al
        R.push((R.ecx >>> 0)); // 4ae0c7: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ae0c8: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ae0ca: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ae0ce: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae0d3: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ae0d7: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ae0d9: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ae0db: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u8(((R.edi + 0x1cc) | 0) >>> 0)) << 24 >> 24)) | 0; // 4ae0df: movsx eax, byte ptr [edi + 0x1cc]
        R.push((R.eax >>> 0)); // 4ae0e6: push eax
        R.push((R.ecx >>> 0)); // 4ae0e7: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ae0e8: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ae0ea: call 0x785790
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 4ae0ef: lea ecx, [esp + 0xf]
        R.edx = (((R.edi + 0x1cd) | 0)) | 0; // 4ae0f3: lea edx, [edi + 0x1cd]
        R.push((R.ecx >>> 0)); // 4ae0f9: push ecx
        R.push((R.esi >>> 0)); // 4ae0fa: push esi
        R.push((R.edx >>> 0)); // 4ae0fb: push edx
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 4ae0fc: call 0x7e5160
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae101: mov al, byte ptr [esp + 0x1b]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4ae105: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ae108: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ae10a: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ae10c: mov byte ptr [esp + 0xf], al
        R.eax = (R.m.u32(((R.edi + 0x1e5) | 0) >>> 0)) | 0; // 4ae110: mov eax, dword ptr [edi + 0x1e5]
        R.push((R.eax >>> 0)); // 4ae116: push eax
        R.push((R.ecx >>> 0)); // 4ae117: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ae118: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ae11a: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae11f: mov al, byte ptr [esp + 0xf]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4ae123: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x1e9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ae125: mov dx, word ptr [edi + 0x1e9]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ae12c: mov cl, al
        R.push((R.edx >>> 0)); // 4ae12e: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ae12f: inc al
        R.push((R.ecx >>> 0)); // 4ae131: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ae132: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ae134: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ae138: call 0x785790
        R.edi = (R.pop()) | 0; // 4ae13d: pop edi
        R.esi = (R.pop()) | 0; // 4ae13e: pop esi
        R.eax = (0x1) | 0; // 4ae13f: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4ae144: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4ae145: add esp, 0x204
        return R.ret(0); // 4ae14b: ret 
      case 0x4ae14c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae14c: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ae150: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ae152: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ae154: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u16(((R.edi + 0x1eb) | 0) >>> 0)) << 16 >> 16)) | 0; // 4ae158: movsx eax, word ptr [edi + 0x1eb]
        R.push((R.eax >>> 0)); // 4ae15f: push eax
        R.push((R.ecx >>> 0)); // 4ae160: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ae161: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ae163: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae168: mov al, byte ptr [esp + 0xf]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4ae16c: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x1ed) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ae16e: mov dx, word ptr [edi + 0x1ed]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ae175: mov cl, al
        R.push((R.edx >>> 0)); // 4ae177: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ae178: inc al
        R.push((R.ecx >>> 0)); // 4ae17a: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ae17b: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ae17d: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ae181: call 0x785790
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4ae186: lea eax, [esp + 0xf]
        R.ecx = (((R.edi + 0x1f3) | 0)) | 0; // 4ae18a: lea ecx, [edi + 0x1f3]
        R.push((R.eax >>> 0)); // 4ae190: push eax
        R.push((R.esi >>> 0)); // 4ae191: push esi
        R.push((R.ecx >>> 0)); // 4ae192: push ecx
        R.call(0x7e5160, { n: 0, thisEcx: false, calleeClean: false }); // 4ae193: call 0x7e5160
        R.edx = (((R.esp + 0x1b) | 0)) | 0; // 4ae198: lea edx, [esp + 0x1b]
        R.edi = (R.add((R.edi >>> 0), 0x20b, 32)) | 0; // 4ae19c: add edi, 0x20b
        R.push((R.edx >>> 0)); // 4ae1a2: push edx
        R.push((R.esi >>> 0)); // 4ae1a3: push esi
        R.push((R.edi >>> 0)); // 4ae1a4: push edi
        R.call(0x7e4de0, { n: 6, thisEcx: false, calleeClean: false }); // 4ae1a5: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4ae1aa: add esp, 0x18
        R.eax = (0x1) | 0; // 4ae1ad: mov eax, 1
        R.edi = (R.pop()) | 0; // 4ae1b2: pop edi
        R.esi = (R.pop()) | 0; // 4ae1b3: pop esi
        R.ebx = (R.pop()) | 0; // 4ae1b4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4ae1b5: add esp, 0x204
        return R.ret(0); // 4ae1bb: ret 
      case 0x4ae1bc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae1bc: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ae1c0: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ae1c2: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ae1c4: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u16(((R.edi + 0x22a) | 0) >>> 0)) << 16 >> 16)) | 0; // 4ae1c8: movsx eax, word ptr [edi + 0x22a]
        R.push((R.eax >>> 0)); // 4ae1cf: push eax
        R.push((R.ecx >>> 0)); // 4ae1d0: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ae1d1: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ae1d3: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae1d8: mov al, byte ptr [esp + 0xf]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4ae1dc: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x22c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ae1de: mov dx, word ptr [edi + 0x22c]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ae1e5: mov cl, al
        R.push((R.edx >>> 0)); // 4ae1e7: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4ae1e8: inc al
        R.push((R.ecx >>> 0)); // 4ae1ea: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ae1eb: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ae1ed: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4ae1f1: call 0x785790
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4ae1f6: lea eax, [esp + 0xf]
        R.ecx = (((R.edi + 0x232) | 0)) | 0; // 4ae1fa: lea ecx, [edi + 0x232]
        R.push((R.eax >>> 0)); // 4ae200: push eax
        R.push((R.esi >>> 0)); // 4ae201: push esi
        R.push((R.ecx >>> 0)); // 4ae202: push ecx
        R.call(0x7e5160, { n: 0, thisEcx: false, calleeClean: false }); // 4ae203: call 0x7e5160
        R.edx = (((R.esp + 0x1b) | 0)) | 0; // 4ae208: lea edx, [esp + 0x1b]
        R.edi = (R.add((R.edi >>> 0), 0x24a, 32)) | 0; // 4ae20c: add edi, 0x24a
        R.push((R.edx >>> 0)); // 4ae212: push edx
        R.push((R.esi >>> 0)); // 4ae213: push esi
        R.push((R.edi >>> 0)); // 4ae214: push edi
        R.call(0x7e4de0, { n: 6, thisEcx: false, calleeClean: false }); // 4ae215: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4ae21a: add esp, 0x18
        R.eax = (0x1) | 0; // 4ae21d: mov eax, 1
        R.edi = (R.pop()) | 0; // 4ae222: pop edi
        R.esi = (R.pop()) | 0; // 4ae223: pop esi
        R.ebx = (R.pop()) | 0; // 4ae224: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4ae225: add esp, 0x204
        return R.ret(0); // 4ae22b: ret 
      case 0x4ae22c:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 4ae22c: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4ae233: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 4ae237: push eax
        R.push((R.ecx >>> 0)); // 4ae238: push ecx
        R.push(0x0); // 4ae239: push 0
        R.push(0x0); // 4ae23b: push 0
        R.push(0x99ca94); // 4ae23d: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ae242: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ae247: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 4ae24a: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4ae251: lea eax, [esp + 0x10]
        R.push(0x1bc0); // 4ae255: push 0x1bc0
        R.push((R.edx >>> 0)); // 4ae25a: push edx
        pc = 0x4ae25b; continue;
      case 0x4ae25b:
        R.push((R.eax >>> 0)); // 4ae25b: push eax
        pc = 0x4ae25c; continue;
      case 0x4ae25c:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4ae25c: call 0x90d130
        R.push((R.eax >>> 0)); // 4ae261: push eax
        R.push(0x9870e8); // 4ae262: push 0x9870e8
        R.push(0xae24d0); // 4ae267: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4ae26c: call 0x944c9f
        R.push(0x0); // 4ae271: push 0
        R.push(0xae24d0); // 4ae273: push 0xae24d0
        R.push(0x9870e0); // 4ae278: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4ae27d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4ae282: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4ae285: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ae28f: xor eax, eax
        R.edi = (R.pop()) | 0; // 4ae291: pop edi
        R.esi = (R.pop()) | 0; // 4ae292: pop esi
        R.ebx = (R.pop()) | 0; // 4ae293: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4ae294: add esp, 0x204
        return R.ret(0); // 4ae29a: ret 
      default: throw new Error(`f_4ad9c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
