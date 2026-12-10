// 0x8bfa30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cca70=2tc, 4ccb30=2tc, 4cf5a0=1tc, 68d1b0=0t, 843e10=4tc, 849ce0=4tc, 84aeb0=2tc, 8c6220=3tc, 8d5170=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8bfa30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8bfa30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8bfa30:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8bfa30: mov eax, dword ptr [esp + 4]
        R.push((R.ebp >>> 0)); // 8bfa34: push ebp
        R.push((R.esi >>> 0)); // 8bfa35: push esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 8bfa36: mov ebp, ecx
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8bfa38: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8bfa3a: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfa3e: test eax, eax
        if (R.zf) { pc = 0x8bfa46; continue; } // 8bfa40: je 0x8bfa46
        pc = 0x8bfa42; continue;
      case 0x8bfa42:
        R.m.w8(((R.esi + 0x2d) | 0) >>> 0, 0x1); // 8bfa42: mov byte ptr [esi + 0x2d], 1
        pc = 0x8bfa46; continue;
      case 0x8bfa46:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bfa46: mov eax, dword ptr [esi + 0xc]
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x2); // 8bfa49: mov byte ptr [esi + 0x2c], 2
        R.push((R.ebx >>> 0)); // 8bfa4d: push ebx
        R.push((R.edi >>> 0)); // 8bfa4e: push edi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfa4f: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bfa52: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bfa55: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfa5b: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bfa5e: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 8bfa63: lea edi, [eax + edx*2]
        R.push((R.edi >>> 0)); // 8bfa66: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8bfa67: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8bfa6c: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8bfa72: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfa77: test eax, eax
        if (R.zf) { pc = 0x8bfa8d; continue; } // 8bfa79: je 0x8bfa8d
        pc = 0x8bfa7b; continue;
      case 0x8bfa7b:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8bfa7b: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bfa7e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8bfa81: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfa84: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8bfa86: add eax, ecx
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 8bfa88: lea ebx, [eax + edx*4]
        pc = 0x8bfa8f; continue; // 8bfa8b: jmp 0x8bfa8f
      case 0x8bfa8d:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8bfa8d: xor ebx, ebx
        pc = 0x8bfa8f; continue;
      case 0x8bfa8f:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8bfa8f: mov eax, dword ptr [esi + 8]
        R.push((R.edi >>> 0)); // 8bfa92: push edi
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfa93: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bfa95: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8bfa98: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfa9b: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8bfa9d: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8bfaa0: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.eax >>> 0)); // 8bfaa6: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8bfaa7: call 0x84aeb0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bfaac: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfaaf: test eax, eax
        if (R.zf) { pc = 0x8bfaf2; continue; } // 8bfab1: je 0x8bfaf2
        pc = 0x8bfab3; continue;
      case 0x8bfab3:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8bfab3: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8bfab6: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bfab9: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bfabc: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfac1: test eax, eax
        if (R.zf) { pc = 0x8bfaf2; continue; } // 8bfac3: je 0x8bfaf2
        pc = 0x8bfac5; continue;
      case 0x8bfac5:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8bfac5: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bfac7: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfacd: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8bfad0: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfad3: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8bfad6: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8bfad9: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.edx >>> 0)); // 8bfadf: push edx
        R.push((R.ebx >>> 0)); // 8bfae0: push ebx
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8bfae1: call 0x84aeb0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bfae6: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bfae9: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfaee: test eax, eax
        if (!R.zf) { pc = 0x8bfac5; continue; } // 8bfaf0: jne 0x8bfac5
        pc = 0x8bfaf2; continue;
      case 0x8bfaf2:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8bfaf2: mov eax, dword ptr [esp + 0x1c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 8bfaf6: mov ecx, ebp
        R.push((R.eax >>> 0)); // 8bfaf8: push eax
        R.push((R.esi >>> 0)); // 8bfaf9: push esi
        R.call(0x8d5170, { n: 2, thisEcx: true, calleeClean: true }); // 8bfafa: call 0x8d5170
        R.push(0x0); // 8bfaff: push 0
        R.push(0xa); // 8bfb01: push 0xa
        R.push((R.esi >>> 0)); // 8bfb03: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8bfb04: mov ecx, ebp
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8bfb06: call 0x8c6220
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bfb0b: mov al, byte ptr [esi + 0x2c]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 8bfb0e: mov bl, 3
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8bfb10: cmp al, 2
        if (R.zf) { pc = 0x8bfb28; continue; } // 8bfb12: je 0x8bfb28
        pc = 0x8bfb14; continue;
      case 0x8bfb14:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8bfb14: cmp al, bl
        if (R.zf) { pc = 0x8bfb28; continue; } // 8bfb16: je 0x8bfb28
        pc = 0x8bfb18; continue;
      case 0x8bfb18:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8bfb18: cmp al, 0x14
        if (R.zf) { pc = 0x8bfb28; continue; } // 8bfb1a: je 0x8bfb28
        pc = 0x8bfb1c; continue;
      case 0x8bfb1c:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8bfb1c: cmp al, 0xf
        if (R.zf) { pc = 0x8bfb2c; continue; } // 8bfb1e: je 0x8bfb2c
        pc = 0x8bfb20; continue;
      case 0x8bfb20:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8bfb20: cmp al, 0x10
        if (R.zf) { pc = 0x8bfb28; continue; } // 8bfb22: je 0x8bfb28
        pc = 0x8bfb24; continue;
      case 0x8bfb24:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8bfb24: cmp al, 4
        if (!R.zf) { pc = 0x8bfb96; continue; } // 8bfb26: jne 0x8bfb96
        pc = 0x8bfb28; continue;
      case 0x8bfb28:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8bfb28: cmp al, 0xf
        if (!R.zf) { pc = 0x8bfb31; continue; } // 8bfb2a: jne 0x8bfb31
        pc = 0x8bfb2c; continue;
      case 0x8bfb2c:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 8bfb2c: cmp byte ptr [esi + 0x2e], bl
        if (R.cf) { pc = 0x8bfb96; continue; } // 8bfb2f: jb 0x8bfb96
        pc = 0x8bfb31; continue;
      case 0x8bfb31:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8bfb31: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfb33: test eax, eax
        if (R.zf) { pc = 0x8bfb7f; continue; } // 8bfb35: je 0x8bfb7f
        pc = 0x8bfb37; continue;
      case 0x8bfb37:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8bfb37: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8bfb3a: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8bfb3d: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bfb3f: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfb44: test eax, eax
        if (R.zf) { pc = 0x8bfb7f; continue; } // 8bfb46: je 0x8bfb7f
        pc = 0x8bfb48; continue;
      case 0x8bfb48:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8bfb48: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8bfb4a: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 8bfb4d: mov ecx, dword ptr [eax + edx*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bfb50: mov al, byte ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8bfb53: cmp al, 2
        if (R.zf) { pc = 0x8bfb6b; continue; } // 8bfb55: je 0x8bfb6b
        pc = 0x8bfb57; continue;
      case 0x8bfb57:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8bfb57: cmp al, bl
        if (R.zf) { pc = 0x8bfb6b; continue; } // 8bfb59: je 0x8bfb6b
        pc = 0x8bfb5b; continue;
      case 0x8bfb5b:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8bfb5b: cmp al, 0x14
        if (R.zf) { pc = 0x8bfb6b; continue; } // 8bfb5d: je 0x8bfb6b
        pc = 0x8bfb5f; continue;
      case 0x8bfb5f:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8bfb5f: cmp al, 0xf
        if (R.zf) { pc = 0x8bfb6f; continue; } // 8bfb61: je 0x8bfb6f
        pc = 0x8bfb63; continue;
      case 0x8bfb63:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8bfb63: cmp al, 0x10
        if (R.zf) { pc = 0x8bfb6b; continue; } // 8bfb65: je 0x8bfb6b
        pc = 0x8bfb67; continue;
      case 0x8bfb67:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8bfb67: cmp al, 4
        if (!R.zf) { pc = 0x8bfb96; continue; } // 8bfb69: jne 0x8bfb96
        pc = 0x8bfb6b; continue;
      case 0x8bfb6b:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8bfb6b: cmp al, 0xf
        if (!R.zf) { pc = 0x8bfb74; continue; } // 8bfb6d: jne 0x8bfb74
        pc = 0x8bfb6f; continue;
      case 0x8bfb6f:
        R.sub(R.m.u8(((R.ecx + 0x2e) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 8bfb6f: cmp byte ptr [ecx + 0x2e], bl
        if (R.cf) { pc = 0x8bfb96; continue; } // 8bfb72: jb 0x8bfb96
        pc = 0x8bfb74; continue;
      case 0x8bfb74:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8bfb74: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bfb76: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfb7b: test eax, eax
        if (!R.zf) { pc = 0x8bfb48; continue; } // 8bfb7d: jne 0x8bfb48
        pc = 0x8bfb7f; continue;
      case 0x8bfb7f:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bfb7f: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ebp + 0x86e) | 0) >>> 0)) | 0; // 8bfb82: mov edx, dword ptr [ebp + 0x86e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bfb88: mov al, byte ptr [edx + ecx*8]
        R.ecx = (((R.edx + R.ecx * 8) | 0)) | 0; // 8bfb8b: lea ecx, [edx + ecx*8]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 8bfb8e: test al, 1
        if (R.zf) { pc = 0x8bfb96; continue; } // 8bfb90: je 0x8bfb96
        pc = 0x8bfb92; continue;
      case 0x8bfb92:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 8bfb92: and al, 0xfe
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8bfb94: mov byte ptr [ecx], al
        pc = 0x8bfb96; continue;
      case 0x8bfb96:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8bfb96: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8bfb99: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfb9f: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bfba1: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8bfba4: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfba7: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8bfba9: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 8bfbac: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bfbad: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfbb0: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bfbb3: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfbb6: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bfbb9: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bfbbe: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8bfbc1: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bfbc2: mov ecx, dword ptr [0xae1050]
        R.call(0x4cca70, { n: 2, thisEcx: true, calleeClean: true }); // 8bfbc8: call 0x4cca70
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bfbcd: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, 0x0); // 8bfbd0: mov byte ptr [esi + 0x10], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfbd4: test eax, eax
        if (R.zf) { pc = 0x8bfc21; continue; } // 8bfbd6: je 0x8bfc21
        pc = 0x8bfbd8; continue;
      case 0x8bfbd8:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8bfbd8: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8bfbdb: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bfbde: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bfbe1: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8bfbe6: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8bfbe8: test edi, edi
        if (R.zf) { pc = 0x8bfc21; continue; } // 8bfbea: je 0x8bfc21
        pc = 0x8bfbec; continue;
      case 0x8bfbec:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8bfbec: mov eax, dword ptr [esi + 0x20]
        R.push((R.eax >>> 0)); // 8bfbef: push eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8bfbf0: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfbf2: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bfbf5: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfbf8: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bfbfb: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bfc00: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8bfc03: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bfc04: mov ecx, dword ptr [0xae1050]
        R.call(0x4ccb30, { n: 2, thisEcx: true, calleeClean: true }); // 8bfc0a: call 0x4ccb30
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, 0x0); // 8bfc0f: mov byte ptr [edi + 4], 0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bfc13: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bfc16: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8bfc1b: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8bfc1d: test edi, edi
        if (!R.zf) { pc = 0x8bfbec; continue; } // 8bfc1f: jne 0x8bfbec
        pc = 0x8bfc21; continue;
      case 0x8bfc21:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bfc21: mov eax, dword ptr [esi + 0xc]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bfc24: mov bl, byte ptr [esi + 0x11]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8bfc27: xor edx, edx
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 8bfc29: cmp bl, 0xb
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfc2c: lea ecx, [eax + eax*4]
        R.push(0x0); // 8bfc2f: push 0
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8bfc31: setne dl
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bfc34: lea eax, [eax + ecx*2]
        R.push((R.edx >>> 0)); // 8bfc37: push edx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfc38: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bfc3b: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bfc40: lea ecx, [eax + edx*2]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8bfc43: mov eax, dword ptr [esi + 8]
        R.push((R.ecx >>> 0)); // 8bfc46: push ecx
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8bfc47: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bfc4d: lea edx, [eax + eax*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfc50: add ecx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8bfc52: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfc55: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8bfc57: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8bfc5a: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.edx >>> 0)); // 8bfc60: push edx
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 8bfc61: call 0x849ce0
        R.edi = (R.pop()) | 0; // 8bfc66: pop edi
        R.ebx = (R.pop()) | 0; // 8bfc67: pop ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfc68: test eax, eax
        if (R.zf) { pc = 0x8bfca7; continue; } // 8bfc6a: je 0x8bfca7
        pc = 0x8bfc6c; continue;
      case 0x8bfc6c:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8bfc6c: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8bfc6f: mov edx, dword ptr [0xae23b4]
        R.esi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bfc75: mov esi, dword ptr [esi + 0xc]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfc78: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bfc7a: lea ecx, [eax + eax*8]
        R.push(0x0); // 8bfc7d: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8bfc7f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfc82: add ecx, eax
        R.push(0x1); // 8bfc84: push 1
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8bfc86: lea eax, [edx + ecx*4]
        R.ecx = (((R.esi + R.esi * 4) | 0)) | 0; // 8bfc89: lea ecx, [esi + esi*4]
        R.push((R.eax >>> 0)); // 8bfc8c: push eax
        R.eax = (((R.esi + R.ecx * 2) | 0)) | 0; // 8bfc8d: lea eax, [esi + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfc90: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bfc93: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bfc98: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8bfc9b: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8bfc9c: mov ecx, dword ptr [ebp + 0x856]
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8bfca2: call 0x843e10
        pc = 0x8bfca7; continue;
      case 0x8bfca7:
        R.esi = (R.pop()) | 0; // 8bfca7: pop esi
        R.ebp = (R.pop()) | 0; // 8bfca8: pop ebp
        return R.ret(3); // 8bfca9: ret 0xc
      default: throw new Error(`f_8bfa30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
