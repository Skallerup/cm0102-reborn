// 0x8cb9a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cf5a0=1tc, 5e8290=6, 66f4e0=0, 68d1b0=0t, 842b00=2tc, 90d130=0, 944c9f=7, 944cff=5t, 944e46=1, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cb9a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cb9a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cb9a0:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 8cb9a0: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 8cb9a6: push ebx
        R.push((R.esi >>> 0)); // 8cb9a7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8cb9a8: mov esi, ecx
        R.push((R.edi >>> 0)); // 8cb9aa: push edi
        R.eax = (R.m.u32(((R.esi + 0x924) | 0) >>> 0)) | 0; // 8cb9ab: mov eax, dword ptr [esi + 0x924]
        R.ecx = (R.m.u32(((R.esi + 0x928) | 0) >>> 0)) | 0; // 8cb9b1: mov ecx, dword ptr [esi + 0x928]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8cb9b7: cmp ecx, eax
        if (!R.zf) { pc = 0x8cba94; continue; } // 8cb9b9: jne 0x8cba94
        pc = 0x8cb9bf; continue;
      case 0x8cb9bf:
        R.ecx = (R.m.u32(((R.esi + 0x920) | 0) >>> 0)) | 0; // 8cb9bf: mov ecx, dword ptr [esi + 0x920]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 8cb9c5: add eax, 0xa
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8cb9c8: test ecx, ecx
        R.m.w32(((R.esi + 0x924) | 0) >>> 0, (R.eax >>> 0)); // 8cb9ca: mov dword ptr [esi + 0x924], eax
        if (R.zf) { pc = 0x8cb9e4; continue; } // 8cb9d0: je 0x8cb9e4
        pc = 0x8cb9d2; continue;
      case 0x8cb9d2:
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8cb9d2: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 8cb9d5: shl eax, 2
        R.push((R.eax >>> 0)); // 8cb9d8: push eax
        R.push((R.ecx >>> 0)); // 8cb9d9: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 8cb9da: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cb9df: add esp, 8
        pc = 0x8cb9f3; continue; // 8cb9e2: jmp 0x8cb9f3
      case 0x8cb9e4:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 8cb9e4: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 8cb9e7: shl ecx, 2
        R.push((R.ecx >>> 0)); // 8cb9ea: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 8cb9eb: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cb9f0: add esp, 4
        pc = 0x8cb9f3; continue;
      case 0x8cb9f3:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb9f3: test eax, eax
        R.m.w32(((R.esi + 0x920) | 0) >>> 0, (R.eax >>> 0)); // 8cb9f5: mov dword ptr [esi + 0x920], eax
        if (!R.zf) { pc = 0x8cba94; continue; } // 8cb9fb: jne 0x8cba94
        pc = 0x8cba01; continue;
      case 0x8cba01:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8cba01: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 8cba05: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 8cba0c: push edx
        R.push((R.eax >>> 0)); // 8cba0d: push eax
        R.push(0x0); // 8cba0e: push 0
        R.push(0x0); // 8cba10: push 0
        R.push(0xa8d514); // 8cba12: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8cba17: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cba1c: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8cba1f: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 8cba23: lea edx, [esp + 0x114]
        R.push(0xa8ec74); // 8cba2a: push 0xa8ec74
        R.push(0x27c3); // 8cba2f: push 0x27c3
        R.push((R.ecx >>> 0)); // 8cba34: push ecx
        R.push((R.edx >>> 0)); // 8cba35: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8cba36: call 0x90d130
        R.push((R.eax >>> 0)); // 8cba3b: push eax
        R.push(0x9a8120); // 8cba3c: push 0x9a8120
        R.push(0xae24d0); // 8cba41: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 8cba46: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8cba4b: add esp, 0x1c
        R.push(0x9a8108); // 8cba4e: push 0x9a8108
        R.push(0xae28bc); // 8cba53: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8cba58: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cba5d: add esp, 8
        R.push(0xae24d0); // 8cba60: push 0xae24d0
        R.push(0x9a7ff8); // 8cba65: push 0x9a7ff8
        R.push(0xae26c4); // 8cba6a: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8cba6f: call 0x66f4e0
        R.push(0x0); // 8cba74: push 0
        R.push(0xae26c4); // 8cba76: push 0xae26c4
        R.push(0xae28bc); // 8cba7b: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 8cba80: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8cba85: add esp, 0x18
        R.edi = (R.pop()) | 0; // 8cba88: pop edi
        R.esi = (R.pop()) | 0; // 8cba89: pop esi
        R.ebx = (R.pop()) | 0; // 8cba8a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 8cba8b: add esp, 0x208
        return R.ret(2); // 8cba91: ret 8
      case 0x8cba94:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 8cba94: mov eax, dword ptr [esp + 0x21c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8cba9b: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 8cba9f: push eax
        R.eax = (R.m.u32(((R.esi + 0x928) | 0) >>> 0)) | 0; // 8cbaa0: mov eax, dword ptr [esi + 0x928]
        R.push((R.ecx >>> 0)); // 8cbaa6: push ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8cbaa7: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + 0x920) | 0) >>> 0)) | 0; // 8cbaaa: mov eax, dword ptr [esi + 0x920]
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 8cbab0: lea ecx, [eax + edx*4]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8cbab3: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x928) | 0) >>> 0)) | 0; // 8cbab8: mov eax, dword ptr [esi + 0x928]
        R.edi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 8cbabe: mov edi, dword ptr [esp + 0x218]
        R.edx = (R.m.u32(((R.esi + 0x920) | 0) >>> 0)) | 0; // 8cbac5: mov edx, dword ptr [esi + 0x920]
        R.push(0x778e90); // 8cbacb: push 0x778e90
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 8cbad0: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 8cbad3: mov eax, dword ptr [edi + 0x20]
        R.push(0xc); // 8cbad6: push 0xc
        R.m.w32(((R.edx + R.ecx * 4 + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 8cbad8: mov dword ptr [edx + ecx*4 + 8], eax
        R.ebx = (R.m.u32(((R.esi + 0x928) | 0) >>> 0)) | 0; // 8cbadc: mov ebx, dword ptr [esi + 0x928]
        R.ecx = (R.m.u32(((R.esi + 0x920) | 0) >>> 0)) | 0; // 8cbae2: mov ecx, dword ptr [esi + 0x920]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 8cbae8: inc ebx
        R.eax = ((R.ebx >>> 0)) | 0; // 8cbae9: mov eax, ebx
        R.m.w32(((R.esi + 0x928) | 0) >>> 0, (R.ebx >>> 0)); // 8cbaeb: mov dword ptr [esi + 0x928], ebx
        R.push((R.eax >>> 0)); // 8cbaf1: push eax
        R.push((R.ecx >>> 0)); // 8cbaf2: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 8cbaf3: call 0x945333
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8cbaf8: mov eax, dword ptr [edi + 0xc]
        R.m.w8(((R.edi + 0x2d) | 0) >>> 0, 0x1); // 8cbafb: mov byte ptr [edi + 0x2d], 1
        R.m.w8(((R.edi + 0x2c) | 0) >>> 0, 0x13); // 8cbaff: mov byte ptr [edi + 0x2c], 0x13
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8cbb03: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cbb09: lea edx, [eax + eax*4]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8cbb0c: add esp, 0x10
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8cbb0f: lea eax, [eax + edx*2]
        R.push(0x0); // 8cbb12: push 0
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8cbb14: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8cbb17: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.esi + 0x856) | 0) >>> 0)) | 0; // 8cbb1a: mov ecx, dword ptr [esi + 0x856]
        R.push((R.edx >>> 0)); // 8cbb20: push edx
        R.call(0x842b00, { n: 2, thisEcx: true, calleeClean: true }); // 8cbb21: call 0x842b00
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8cbb26: mov eax, dword ptr [edi + 0xc]
        R.ecx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8cbb29: mov ecx, dword ptr [esi + 0x86e]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 8cbb2f: lea eax, [ecx + eax*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cbb32: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x10, 8)) & 0xff) << 0)) | 0; // 8cbb34: or cl, 0x10
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8cbb37: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8cbb39: mov eax, dword ptr [edi + 0xc]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8cbb3c: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cbb42: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8cbb45: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8cbb48: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8cbb4b: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cbb4e: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8cbb54: push edx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cbb55: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cbb5a: test eax, eax
        if (R.zf) { pc = 0x8cbb6b; continue; } // 8cbb5c: je 0x8cbb6b
        pc = 0x8cbb5e; continue;
      case 0x8cbb5e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cbb5e: mov cl, byte ptr [eax + 0x49]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8cbb61: test cl, cl
        if (R.zf) { pc = 0x8cbb6b; continue; } // 8cbb63: je 0x8cbb6b
        pc = 0x8cbb65; continue;
      case 0x8cbb65:
        R.ecx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 8cbb65: mov ecx, dword ptr [edi + 0x20]
        R.m.w32(((R.eax + 0x4a) | 0) >>> 0, (R.ecx >>> 0)); // 8cbb68: mov dword ptr [eax + 0x4a], ecx
        pc = 0x8cbb6b; continue;
      case 0x8cbb6b:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8cbb6b: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cbb6e: test eax, eax
        if (R.zf) { pc = 0x8cbbc8; continue; } // 8cbb70: je 0x8cbbc8
        pc = 0x8cbb72; continue;
      case 0x8cbb72:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8cbb72: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8cbb75: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8cbb78: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8cbb7b: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 8cbb80: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8cbb82: test ebx, ebx
        if (R.zf) { pc = 0x8cbbc8; continue; } // 8cbb84: je 0x8cbbc8
        pc = 0x8cbb86; continue;
      case 0x8cbb86:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8cbb86: mov eax, dword ptr [ebx]
        R.push(0x0); // 8cbb88: push 0
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cbb8a: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8cbb8d: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cbb90: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8cbb93: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8cbb98: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8cbb9b: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x856) | 0) >>> 0)) | 0; // 8cbb9c: mov ecx, dword ptr [esi + 0x856]
        R.call(0x842b00, { n: 2, thisEcx: true, calleeClean: true }); // 8cbba2: call 0x842b00
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8cbba7: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8cbba9: mov eax, dword ptr [esi + 0x86e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cbbaf: mov cl, byte ptr [eax + edx*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 8cbbb2: lea eax, [eax + edx*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x10, 8)) & 0xff) << 0)) | 0; // 8cbbb5: or cl, 0x10
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8cbbb8: mov byte ptr [eax], cl
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8cbbba: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8cbbbd: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 8cbbc2: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8cbbc4: test ebx, ebx
        if (!R.zf) { pc = 0x8cbb86; continue; } // 8cbbc6: jne 0x8cbb86
        pc = 0x8cbbc8; continue;
      case 0x8cbbc8:
        R.edi = (R.pop()) | 0; // 8cbbc8: pop edi
        R.esi = (R.pop()) | 0; // 8cbbc9: pop esi
        R.ebx = (R.pop()) | 0; // 8cbbca: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 8cbbcb: add esp, 0x208
        return R.ret(2); // 8cbbd1: ret 8
      default: throw new Error(`f_8cb9a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
