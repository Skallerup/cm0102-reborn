// 0x5aac70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d020=0t, 68d0d0=2tc, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 785830=1tc, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5aac70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5aac70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5aac70:
        R.eax = (0) | 0; // 5aac70: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5aac76: push -1
        R.push(0x959649); // 5aac78: push 0x959649
        R.push((R.eax >>> 0)); // 5aac7d: push eax
        /* fs */ // 5aac7e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe4, 32)) | 0; // 5aac85: sub esp, 0xe4
        R.push((R.ebx >>> 0)); // 5aac8b: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 5aac8c: mov ebx, ecx
        R.push((R.esi >>> 0)); // 5aac8e: push esi
        R.push((R.edi >>> 0)); // 5aac8f: push edi
        R.eax = (R.m.u32(((R.ebx + 0x1128) | 0) >>> 0)) | 0; // 5aac90: mov eax, dword ptr [ebx + 0x1128]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aac96: test eax, eax
        if (!R.zf) { pc = 0x5aacd3; continue; } // 5aac98: jne 0x5aacd3
        pc = 0x5aac9a; continue;
      case 0x5aac9a:
        R.push(0xe); // 5aac9a: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5aac9c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aaca1: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5aaca4: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aaca8: test eax, eax
        R.m.w32(((R.esp + 0xf8) | 0) >>> 0, 0x0); // 5aacaa: mov dword ptr [esp + 0xf8], 0
        if (R.zf) { pc = 0x5aacc0; continue; } // 5aacb5: je 0x5aacc0
        pc = 0x5aacb7; continue;
      case 0x5aacb7:
        R.ecx = ((R.eax >>> 0)) | 0; // 5aacb7: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5aacb9: call 0x68d020
        pc = 0x5aacc2; continue; // 5aacbe: jmp 0x5aacc2
      case 0x5aacc0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aacc0: xor eax, eax
        pc = 0x5aacc2; continue;
      case 0x5aacc2:
        R.m.w32(((R.esp + 0xf8) | 0) >>> 0, 0xffffffff); // 5aacc2: mov dword ptr [esp + 0xf8], 0xffffffff
        R.m.w32(((R.ebx + 0x1128) | 0) >>> 0, (R.eax >>> 0)); // 5aaccd: mov dword ptr [ebx + 0x1128], eax
        pc = 0x5aacd3; continue;
      case 0x5aacd3:
        R.eax = (R.m.u32(((R.ebx + 0x1128) | 0) >>> 0)) | 0; // 5aacd3: mov eax, dword ptr [ebx + 0x1128]
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5aacd9: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5aacdc: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebx + 0x1128) | 0) >>> 0)) | 0; // 5aacdf: mov ecx, dword ptr [ebx + 0x1128]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5aace5: call 0x68d1b0
        R.esi = (R.m.u32(((R.esp + 0x100) | 0) >>> 0)) | 0; // 5aacea: mov esi, dword ptr [esp + 0x100]
        R.edi = ((R.eax >>> 0)) | 0; // 5aacf1: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5aacf3: test edi, edi
        if (R.zf) { pc = 0x5aad57; continue; } // 5aacf5: je 0x5aad57
        pc = 0x5aacf7; continue;
      case 0x5aacf7:
        R.push(0x0); // 5aacf7: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 5aacf9: mov ecx, edi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 5aacfb: call 0x785830
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0xc) | 0) >>> 0), 32); // 5aad00: cmp eax, dword ptr [esi + 0xc]
        if (!R.zf) { pc = 0x5aad46; continue; } // 5aad03: jne 0x5aad46
        pc = 0x5aad05; continue;
      case 0x5aad05:
        R.push(0x1); // 5aad05: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 5aad07: mov ecx, edi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 5aad09: call 0x785830
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0x10) | 0) >>> 0), 32); // 5aad0e: cmp eax, dword ptr [esi + 0x10]
        if (!R.zf) { pc = 0x5aad46; continue; } // 5aad11: jne 0x5aad46
        pc = 0x5aad13; continue;
      case 0x5aad13:
        R.push(0x2); // 5aad13: push 2
        R.ecx = ((R.edi >>> 0)) | 0; // 5aad15: mov ecx, edi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 5aad17: call 0x785830
        R.sub((R.eax >>> 0), R.m.u32(((R.esi) | 0) >>> 0), 32); // 5aad1c: cmp eax, dword ptr [esi]
        if (!R.zf) { pc = 0x5aad46; continue; } // 5aad1e: jne 0x5aad46
        pc = 0x5aad20; continue;
      case 0x5aad20:
        R.push(0xe); // 5aad20: push 0xe
        R.ecx = ((R.edi >>> 0)) | 0; // 5aad22: mov ecx, edi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 5aad24: call 0x785830
        R.edx = (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 5aad29: movsx edx, byte ptr [esi + 0x40]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5aad2d: cmp eax, edx
        if (!R.zf) { pc = 0x5aad46; continue; } // 5aad2f: jne 0x5aad46
        pc = 0x5aad31; continue;
      case 0x5aad31:
        R.push(0xf); // 5aad31: push 0xf
        R.ecx = ((R.edi >>> 0)) | 0; // 5aad33: mov ecx, edi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 5aad35: call 0x785830
        R.ecx = (((R.m.u8(((R.esi + 0x41) | 0) >>> 0)) << 24 >> 24)) | 0; // 5aad3a: movsx ecx, byte ptr [esi + 0x41]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5aad3e: cmp eax, ecx
        if (R.zf) { pc = 0x5aae75; continue; } // 5aad40: je 0x5aae75
        pc = 0x5aad46; continue;
      case 0x5aad46:
        R.ecx = (R.m.u32(((R.ebx + 0x1128) | 0) >>> 0)) | 0; // 5aad46: mov ecx, dword ptr [ebx + 0x1128]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5aad4c: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 5aad51: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5aad53: test edi, edi
        if (!R.zf) { pc = 0x5aacf7; continue; } // 5aad55: jne 0x5aacf7
        pc = 0x5aad57; continue;
      case 0x5aad57:
        R.push(0x0); // 5aad57: push 0
        R.push(0x1); // 5aad59: push 1
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5aad5b: lea ecx, [esp + 0x18]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 5aad5f: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5aad64: mov ecx, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0xf8) | 0) >>> 0, 0x1); // 5aad67: mov dword ptr [esp + 0xf8], 1
        R.push((R.ecx >>> 0)); // 5aad72: push ecx
        R.push(0x0); // 5aad73: push 0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5aad75: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aad79: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5aad7e: mov edx, dword ptr [esi + 0x10]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5aad81: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 5aad85: push edx
        R.push(0x1); // 5aad86: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aad88: call 0x785790
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5aad8d: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5aad8f: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 5aad93: push eax
        R.push(0x2); // 5aad94: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aad96: call 0x785790
        R.ecx = (((R.m.u16(((R.esi + 0x32) | 0) >>> 0)) << 16 >> 16)) | 0; // 5aad9b: movsx ecx, word ptr [esi + 0x32]
        R.push((R.ecx >>> 0)); // 5aad9f: push ecx
        R.push(0x3); // 5aada0: push 3
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5aada2: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aada6: call 0x785790
        R.edx = (((R.m.u16(((R.esi + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 5aadab: movsx edx, word ptr [esi + 0x30]
        R.push((R.edx >>> 0)); // 5aadaf: push edx
        R.push(0x4); // 5aadb0: push 4
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5aadb2: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aadb6: call 0x785790
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aadbb: xor eax, eax
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5aadbd: lea ecx, [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aadc1: mov ax, word ptr [esi + 0x2a]
        R.push((R.eax >>> 0)); // 5aadc5: push eax
        R.push(0x5); // 5aadc6: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aadc8: call 0x785790
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5aadcd: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aadcf: mov cx, word ptr [esi + 0x28]
        R.push((R.ecx >>> 0)); // 5aadd3: push ecx
        R.push(0x6); // 5aadd4: push 6
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5aadd6: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aadda: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 5aaddf: movsx edx, byte ptr [esi + 0x40]
        R.push((R.edx >>> 0)); // 5aade3: push edx
        R.push(0xe); // 5aade4: push 0xe
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5aade6: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aadea: call 0x785790
        R.eax = (((R.m.u8(((R.esi + 0x41) | 0) >>> 0)) << 24 >> 24)) | 0; // 5aadef: movsx eax, byte ptr [esi + 0x41]
        R.push((R.eax >>> 0)); // 5aadf3: push eax
        R.push(0xf); // 5aadf4: push 0xf
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5aadf6: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aadfa: call 0x785790
        R.esi = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 5aadff: mov esi, dword ptr [esp + 0x104]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5aae06: test esi, esi
        if (R.zf) { pc = 0x5aae97; continue; } // 5aae08: je 0x5aae97
        pc = 0x5aae0e; continue;
      case 0x5aae0e:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5aae0e: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ecx >>> 0)); // 5aae11: push ecx
        R.push(0x7); // 5aae12: push 7
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5aae14: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aae18: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5aae1d: mov edx, dword ptr [esi + 0x10]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5aae20: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 5aae24: push edx
        R.push(0x8); // 5aae25: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aae27: call 0x785790
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5aae2c: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5aae2e: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 5aae32: push eax
        R.push(0x9); // 5aae33: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aae35: call 0x785790
        R.ecx = (((R.m.u16(((R.esi + 0x32) | 0) >>> 0)) << 16 >> 16)) | 0; // 5aae3a: movsx ecx, word ptr [esi + 0x32]
        R.push((R.ecx >>> 0)); // 5aae3e: push ecx
        R.push(0xa); // 5aae3f: push 0xa
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5aae41: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aae45: call 0x785790
        R.edx = (((R.m.u16(((R.esi + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 5aae4a: movsx edx, word ptr [esi + 0x30]
        R.push((R.edx >>> 0)); // 5aae4e: push edx
        R.push(0xb); // 5aae4f: push 0xb
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5aae51: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aae55: call 0x785790
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aae5a: xor eax, eax
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5aae5c: lea ecx, [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aae60: mov ax, word ptr [esi + 0x2a]
        R.push((R.eax >>> 0)); // 5aae64: push eax
        R.push(0xc); // 5aae65: push 0xc
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aae67: call 0x785790
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5aae6c: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aae6e: mov cx, word ptr [esi + 0x28]
        R.push((R.ecx >>> 0)); // 5aae72: push ecx
        pc = 0x5aaec1; continue; // 5aae73: jmp 0x5aaec1
      case 0x5aae75:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5aae75: xor edx, edx
        R.ecx = ((R.edi >>> 0)) | 0; // 5aae77: mov ecx, edi
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aae79: mov dx, word ptr [esi + 0x2a]
        R.push((R.edx >>> 0)); // 5aae7d: push edx
        R.push(0x5); // 5aae7e: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aae80: call 0x785790
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aae85: xor eax, eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5aae87: mov ecx, edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aae89: mov ax, word ptr [esi + 0x28]
        R.push((R.eax >>> 0)); // 5aae8d: push eax
        R.push(0x6); // 5aae8e: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aae90: call 0x785790
        pc = 0x5aaee1; continue; // 5aae95: jmp 0x5aaee1
      case 0x5aae97:
        R.push(0xffffffff); // 5aae97: push -1
        R.push(0x7); // 5aae99: push 7
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5aae9b: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aae9f: call 0x785790
        R.esi = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 5aaea4: mov esi, dword ptr [esp + 0x108]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5aaeab: lea ecx, [esp + 0x10]
        R.edx = (((R.m.u16(((R.esi) | 0) >>> 0)) << 16 >> 16)) | 0; // 5aaeaf: movsx edx, word ptr [esi]
        R.push((R.edx >>> 0)); // 5aaeb2: push edx
        R.push(0xc); // 5aaeb3: push 0xc
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aaeb5: call 0x785790
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aaeba: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aaebc: mov ax, word ptr [esi + 2]
        R.push((R.eax >>> 0)); // 5aaec0: push eax
        pc = 0x5aaec1; continue;
      case 0x5aaec1:
        R.push(0xd); // 5aaec1: push 0xd
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5aaec3: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5aaec7: call 0x785790
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5aaecc: lea ecx, [esp + 0x10]
        R.push(0xdf); // 5aaed0: push 0xdf
        R.push((R.ecx >>> 0)); // 5aaed5: push ecx
        R.ecx = (R.m.u32(((R.ebx + 0x1128) | 0) >>> 0)) | 0; // 5aaed6: mov ecx, dword ptr [ebx + 0x1128]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5aaedc: call 0x68d0d0
        pc = 0x5aaee1; continue;
      case 0x5aaee1:
        R.ecx = (R.m.u32(((R.esp + 0xf0) | 0) >>> 0)) | 0; // 5aaee1: mov ecx, dword ptr [esp + 0xf0]
        R.edi = (R.pop()) | 0; // 5aaee8: pop edi
        R.esi = (R.pop()) | 0; // 5aaee9: pop esi
        R.ebx = (R.pop()) | 0; // 5aaeea: pop ebx
        /* fs */ // 5aaeeb: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf0, 32)) | 0; // 5aaef2: add esp, 0xf0
        return R.ret(3); // 5aaef8: ret 0xc
      default: throw new Error(`f_5aac70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
