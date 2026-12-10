// 0x8c2f50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 600a50=5, 68d1b0=0t, 7875e0=1c, 84aeb0=2tc, 8bfcb0=3tc, 8c3310=2tc, 8c36b0=3tc, 8c6220=3tc, 8c7470=1tc, 8cfc90=4tc, 8da5e0=1tc, 8e2a00=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c2f50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c2f50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c2f50:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 8c2f50: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 8c2f53: push ebx
        R.push((R.ebp >>> 0)); // 8c2f54: push ebp
        R.push((R.esi >>> 0)); // 8c2f55: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8c2f56: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c2f58: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 8c2f5c: push edi
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c2f5d: mov edi, dword ptr [0xae23b4]
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 8c2f63: mov eax, dword ptr [ecx + 8]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2f66: add edi, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c2f68: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c2f6b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2f6e: add edx, eax
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 8c2f70: mov eax, dword ptr [ecx + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c2f73: lea ecx, [eax + eax*4]
        R.ebp = (((R.edi + R.edx * 4) | 0)) | 0; // 8c2f76: lea ebp, [edi + edx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 8c2f79: mov dword ptr [esp + 0x18], ebp
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c2f7d: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c2f80: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c2f83: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c2f88: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c2f8b: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c2f8c: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c2f92: call 0x4cf5a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c2f97: xor ebx, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c2f99: mov dword ptr [0xae1080], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c2f9e: cmp eax, ebx
        if (R.zf) { pc = 0x8c2fc9; continue; } // 8c2fa0: je 0x8c2fc9
        pc = 0x8c2fa2; continue;
      case 0x8c2fa2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2fa2: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c2fa5: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8c2fa8: cmp dl, 5
        if (R.zf) { pc = 0x8c2fc9; continue; } // 8c2fab: je 0x8c2fc9
        pc = 0x8c2fad; continue;
      case 0x8c2fad:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c2fad: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c2fb0: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c2fb6: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c2fb9: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2fbc: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2fbe: add edx, eax
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c2fc0: lea edi, [edx + ecx*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 8c2fc3: mov dword ptr [esp + 0x10], edi
        pc = 0x8c2fcf; continue; // 8c2fc7: jmp 0x8c2fcf
      case 0x8c2fc9:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 8c2fc9: mov dword ptr [esp + 0x10], ebx
        R.edi = ((R.ebx >>> 0)) | 0; // 8c2fcd: mov edi, ebx
        pc = 0x8c2fcf; continue;
      case 0x8c2fcf:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c2fcf: mov eax, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 8c2fd3: mov eax, dword ptr [eax + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c2fd6: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c2fd9: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c2fdc: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c2fdf: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c2fe4: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c2fe7: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c2fe8: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c2fee: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c2ff3: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c2ff5: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c3014; continue; } // 8c2ffa: je 0x8c3014
        pc = 0x8c2ffc; continue;
      case 0x8c2ffc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2ffc: mov dl, byte ptr [eax + 0x35]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c2fff: xor eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c3001: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8c3004: cmp dl, 5
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c3007: sete al
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c300a: cmp eax, ebx
        if (R.zf) { pc = 0x8c3014; continue; } // 8c300c: je 0x8c3014
        pc = 0x8c300e; continue;
      case 0x8c300e:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 8c300e: mov dword ptr [esp + 0x10], ebx
        R.edi = ((R.ebx >>> 0)) | 0; // 8c3012: mov edi, ebx
        pc = 0x8c3014; continue;
      case 0x8c3014:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c3014: mov eax, dword ptr [esp + 0x20]
        R.sub(R.m.u8(((R.eax + 0x2c) | 0) >>> 0), 0xa, 8); // 8c3018: cmp byte ptr [eax + 0x2c], 0xa
        if (R.zf) { pc = 0x8c31e7; continue; } // 8c301c: je 0x8c31e7
        pc = 0x8c3022; continue;
      case 0x8c3022:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3022: mov cl, byte ptr [eax + 0x10]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 8c3025: mov bl, 2
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8c3027: cmp cl, bl
        if (!R.zf) { pc = 0x8c3298; continue; } // 8c3029: jne 0x8c3298
        pc = 0x8c302f; continue;
      case 0x8c302f:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c302f: mov ecx, dword ptr [eax + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c3032: test ecx, ecx
        if (R.zf) { pc = 0x8c3069; continue; } // 8c3034: je 0x8c3069
        pc = 0x8c3036; continue;
      case 0x8c3036:
        R.eax = (R.m.u32(((R.ecx + 0x2) | 0) >>> 0)) | 0; // 8c3036: mov eax, dword ptr [ecx + 2]
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 8c3039: mov dword ptr [ecx + 0xa], eax
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c303c: mov ecx, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 8c3040: mov ecx, dword ptr [ecx + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c3043: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3048: test eax, eax
        if (R.zf) { pc = 0x8c3065; continue; } // 8c304a: je 0x8c3065
        pc = 0x8c304c; continue;
      case 0x8c304c:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 8c304c: cmp byte ptr [eax + 4], bl
        if (!R.zf) { pc = 0x8c3298; continue; } // 8c304f: jne 0x8c3298
        pc = 0x8c3055; continue;
      case 0x8c3055:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c3055: mov edx, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 8c3059: mov ecx, dword ptr [edx + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c305c: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3061: test eax, eax
        if (!R.zf) { pc = 0x8c304c; continue; } // 8c3063: jne 0x8c304c
        pc = 0x8c3065; continue;
      case 0x8c3065:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c3065: mov eax, dword ptr [esp + 0x20]
        pc = 0x8c3069; continue;
      case 0x8c3069:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c3069: mov ecx, dword ptr [eax]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c306b: test ecx, ecx
        if (R.zf) { pc = 0x8c319b; continue; } // 8c306d: je 0x8c319b
        pc = 0x8c3073; continue;
      case 0x8c3073:
        R.eax = (R.m.u32(((R.ecx + 0x2) | 0) >>> 0)) | 0; // 8c3073: mov eax, dword ptr [ecx + 2]
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 8c3076: mov dword ptr [ecx + 0xa], eax
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c3079: mov ecx, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c307d: mov ecx, dword ptr [ecx]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c307f: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c3084: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c3086: test edi, edi
        if (R.zf) { pc = 0x8c3193; continue; } // 8c3088: je 0x8c3193
        pc = 0x8c308e; continue;
      case 0x8c308e:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c308e: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c3090: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 8c3092: mov eax, dword ptr [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3095: test eax, eax
        if (R.zf) { pc = 0x8c317e; continue; } // 8c3097: je 0x8c317e
        pc = 0x8c309d; continue;
      case 0x8c309d:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c309d: mov edx, dword ptr [esp + 0x20]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx + 0x20) | 0) >>> 0), 32); // 8c30a1: cmp ecx, dword ptr [edx + 0x20]
        if (R.zf) { pc = 0x8c317e; continue; } // 8c30a4: je 0x8c317e
        pc = 0x8c30aa; continue;
      case 0x8c30aa:
        R.m.w8(((R.eax + 0x2c) | 0) >>> 0, 0xf); // 8c30aa: mov byte ptr [eax + 0x2c], 0xf
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c30ae: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c30b0: mov ecx, dword ptr [esi]
        R.push(0x0); // 8c30b2: push 0
        R.push(0x14); // 8c30b4: push 0x14
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8c30b6: mov edx, dword ptr [ecx + eax*4]
        R.m.w8(((R.edx + 0x2e) | 0) >>> 0, 0x3); // 8c30b9: mov byte ptr [edx + 0x2e], 3
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c30bd: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c30bf: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8c30c1: mov edx, dword ptr [ecx + eax*4]
        R.ecx = ((R.esi >>> 0)) | 0; // 8c30c4: mov ecx, esi
        R.push((R.edx >>> 0)); // 8c30c6: push edx
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c30c7: call 0x8c6220
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c30cc: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c30ce: mov ecx, dword ptr [esi]
        R.edi = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8c30d0: mov edi, dword ptr [ecx + eax*4]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c30d3: mov ecx, dword ptr [0xae23bc]
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8c30d9: mov eax, dword ptr [edi + 0xc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c30dc: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c30df: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c30e2: lea eax, [eax + eax*4]
        R.ebp = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c30e5: lea ebp, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c30e8: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8c30ee: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c30ef: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c30f4: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c30fa: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c30ff: test eax, eax
        if (R.zf) { pc = 0x8c3115; continue; } // 8c3101: je 0x8c3115
        pc = 0x8c3103; continue;
      case 0x8c3103:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c3103: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c3106: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c3109: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c310c: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c310e: add eax, ecx
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 8c3110: lea ebx, [eax + edx*4]
        pc = 0x8c3117; continue; // 8c3113: jmp 0x8c3117
      case 0x8c3115:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c3115: xor ebx, ebx
        pc = 0x8c3117; continue;
      case 0x8c3117:
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8c3117: mov eax, dword ptr [edi + 8]
        R.push((R.ebp >>> 0)); // 8c311a: push ebp
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c311b: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c311d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c3120: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c3123: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c3125: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.esi + 0x856) | 0) >>> 0)) | 0; // 8c3128: mov ecx, dword ptr [esi + 0x856]
        R.push((R.eax >>> 0)); // 8c312e: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c312f: call 0x84aeb0
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c3134: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3137: test eax, eax
        if (R.zf) { pc = 0x8c317a; continue; } // 8c3139: je 0x8c317a
        pc = 0x8c313b; continue;
      case 0x8c313b:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c313b: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c313e: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c3141: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c3144: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3149: test eax, eax
        if (R.zf) { pc = 0x8c317a; continue; } // 8c314b: je 0x8c317a
        pc = 0x8c314d; continue;
      case 0x8c314d:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c314d: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c314f: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c3155: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c3158: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c315b: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c315e: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.esi + 0x856) | 0) >>> 0)) | 0; // 8c3161: mov ecx, dword ptr [esi + 0x856]
        R.push((R.edx >>> 0)); // 8c3167: push edx
        R.push((R.ebx >>> 0)); // 8c3168: push ebx
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c3169: call 0x84aeb0
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c316e: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c3171: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3176: test eax, eax
        if (!R.zf) { pc = 0x8c314d; continue; } // 8c3178: jne 0x8c314d
        pc = 0x8c317a; continue;
      case 0x8c317a:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c317a: mov ebp, dword ptr [esp + 0x18]
        pc = 0x8c317e; continue;
      case 0x8c317e:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c317e: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c3182: mov ecx, dword ptr [eax]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c3184: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c3189: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c318b: test edi, edi
        if (!R.zf) { pc = 0x8c308e; continue; } // 8c318d: jne 0x8c308e
        pc = 0x8c3193; continue;
      case 0x8c3193:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c3193: mov eax, dword ptr [esp + 0x20]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c3197: mov edi, dword ptr [esp + 0x10]
        pc = 0x8c319b; continue;
      case 0x8c319b:
        R.logic(R.m.u8(((R.eax + 0x30) | 0) >>> 0) & 0xf, 8); // 8c319b: test byte ptr [eax + 0x30], 0xf
        if (!R.zf) { pc = 0x8c31e7; continue; } // 8c319f: jne 0x8c31e7
        pc = 0x8c31a1; continue;
      case 0x8c31a1:
        R.push((R.eax >>> 0)); // 8c31a1: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8c31a2: mov ecx, esi
        R.call(0x8c7470, { n: 1, thisEcx: true, calleeClean: true }); // 8c31a4: call 0x8c7470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c31a9: test eax, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c31ab: mov eax, dword ptr [esp + 0x20]
        if (R.zf) { pc = 0x8c31e7; continue; } // 8c31af: je 0x8c31e7
        pc = 0x8c31b1; continue;
      case 0x8c31b1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c31b1: mov cl, byte ptr [eax + 0x2e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8c31b4: test cl, cl
        if (!R.zf) { pc = 0x8c31e7; continue; } // 8c31b6: jne 0x8c31e7
        pc = 0x8c31b8; continue;
      case 0x8c31b8:
        R.push((R.eax >>> 0)); // 8c31b8: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8c31b9: mov ecx, esi
        R.edi = ((R.eax >>> 0)) | 0; // 8c31bb: mov edi, eax
        R.call(0x8e2a00, { n: 1, thisEcx: true, calleeClean: true }); // 8c31bd: call 0x8e2a00
        R.push(0x0); // 8c31c2: push 0
        R.push(0x7); // 8c31c4: push 7
        R.m.w8(((R.edi + 0x2c) | 0) >>> 0, 0xa); // 8c31c6: mov byte ptr [edi + 0x2c], 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8c31ca: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c31cf: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x12, 8)) & 0xff) << 0)) | 0; // 8c31d2: add al, 0x12
        R.ecx = ((R.esi >>> 0)) | 0; // 8c31d4: mov ecx, esi
        R.push((R.eax >>> 0)); // 8c31d6: push eax
        R.push((R.edi >>> 0)); // 8c31d7: push edi
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c31d8: call 0x8c6220
        R.edi = (R.pop()) | 0; // 8c31dd: pop edi
        R.esi = (R.pop()) | 0; // 8c31de: pop esi
        R.ebp = (R.pop()) | 0; // 8c31df: pop ebp
        R.ebx = (R.pop()) | 0; // 8c31e0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c31e1: add esp, 0xc
        return R.ret(1); // 8c31e4: ret 4
      case 0x8c31e7:
        R.m.w8(((R.eax + 0x2c) | 0) >>> 0, 0xb); // 8c31e7: mov byte ptr [eax + 0x2c], 0xb
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8c31eb: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebp >>> 0)); // 8c31f1: push ebp
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8c31f2: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c31f7: test eax, eax
        if (!R.zf) { pc = 0x8c320f; continue; } // 8c31f9: jne 0x8c320f
        pc = 0x8c31fb; continue;
      case 0x8c31fb:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c31fb: test edi, edi
        if (R.zf) { pc = 0x8c321b; continue; } // 8c31fd: je 0x8c321b
        pc = 0x8c31ff; continue;
      case 0x8c31ff:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8c31ff: mov ecx, dword ptr [0xb7431c]
        R.push((R.edi >>> 0)); // 8c3205: push edi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8c3206: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c320b: test eax, eax
        if (R.zf) { pc = 0x8c321b; continue; } // 8c320d: je 0x8c321b
        pc = 0x8c320f; continue;
      case 0x8c320f:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c320f: mov ecx, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 8c3213: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 8c3214: mov ecx, esi
        R.call(0x8da5e0, { n: 1, thisEcx: true, calleeClean: true }); // 8c3216: call 0x8da5e0
        pc = 0x8c321b; continue;
      case 0x8c321b:
        R.push(0x0); // 8c321b: push 0
        R.push(0x0); // 8c321d: push 0
        R.push(0x1); // 8c321f: push 1
        R.push(0x0); // 8c3221: push 0
        R.push((R.ebp >>> 0)); // 8c3223: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c3224: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c3229: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c322c: test eax, eax
        if (!R.zf) { pc = 0x8c3284; continue; } // 8c322e: jne 0x8c3284
        pc = 0x8c3230; continue;
      case 0x8c3230:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c3230: mov eax, dword ptr [esp + 0x20]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8c3234: lea edx, [esp + 0x14]
        R.push(0x1); // 8c3238: push 1
        R.push((R.edx >>> 0)); // 8c323a: push edx
        R.push((R.ebp >>> 0)); // 8c323b: push ebp
        R.push((R.eax >>> 0)); // 8c323c: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8c323d: mov ecx, esi
        R.call(0x8cfc90, { n: 4, thisEcx: true, calleeClean: true }); // 8c323f: call 0x8cfc90
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8c3244: cmp al, 1
        if (!R.zf) { pc = 0x8c3277; continue; } // 8c3246: jne 0x8c3277
        pc = 0x8c3248; continue;
      case 0x8c3248:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c3248: mov eax, dword ptr [esp + 0x20]
        R.sub(R.m.u8(((R.eax + 0x2e) | 0) >>> 0), 0x3, 8); // 8c324c: cmp byte ptr [eax + 0x2e], 3
        if (!R.cf) { pc = 0x8c3262; continue; } // 8c3250: jae 0x8c3262
        pc = 0x8c3252; continue;
      case 0x8c3252:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c3252: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 8c3256: push ecx
        R.push((R.ebp >>> 0)); // 8c3257: push ebp
        R.push((R.eax >>> 0)); // 8c3258: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8c3259: mov ecx, esi
        R.call(0x8c36b0, { n: 3, thisEcx: true, calleeClean: true }); // 8c325b: call 0x8c36b0
        pc = 0x8c3284; continue; // 8c3260: jmp 0x8c3284
      case 0x8c3262:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c3262: mov edx, dword ptr [esp + 0x14]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 8c3266: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 8c326a: push edx
        R.push(0x0); // 8c326b: push 0
        R.push((R.eax >>> 0)); // 8c326d: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8c326e: mov ecx, esi
        R.call(0x8bfcb0, { n: 3, thisEcx: true, calleeClean: true }); // 8c3270: call 0x8bfcb0
        pc = 0x8c3284; continue; // 8c3275: jmp 0x8c3284
      case 0x8c3277:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c3277: mov ecx, dword ptr [esp + 0x20]
        R.push((R.ebp >>> 0)); // 8c327b: push ebp
        R.push((R.ecx >>> 0)); // 8c327c: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 8c327d: mov ecx, esi
        R.call(0x8c3310, { n: 2, thisEcx: true, calleeClean: true }); // 8c327f: call 0x8c3310
        pc = 0x8c3284; continue;
      case 0x8c3284:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c3284: mov eax, dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3288: mov cl, byte ptr [eax + 0x2f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8c328b: test cl, cl
        if (R.zf) { pc = 0x8c32a2; continue; } // 8c328d: je 0x8c32a2
        pc = 0x8c328f; continue;
      case 0x8c328f:
        R.push((R.edi >>> 0)); // 8c328f: push edi
        pc = 0x8c3290; continue;
      case 0x8c3290:
        R.push((R.eax >>> 0)); // 8c3290: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8c3291: mov ecx, esi
        R.call(0x8c3310, { n: 2, thisEcx: true, calleeClean: true }); // 8c3293: call 0x8c3310
        pc = 0x8c3298; continue;
      case 0x8c3298:
        R.edi = (R.pop()) | 0; // 8c3298: pop edi
        R.esi = (R.pop()) | 0; // 8c3299: pop esi
        R.ebp = (R.pop()) | 0; // 8c329a: pop ebp
        R.ebx = (R.pop()) | 0; // 8c329b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c329c: add esp, 0xc
        return R.ret(1); // 8c329f: ret 4
      case 0x8c32a2:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c32a2: test edi, edi
        R.push(0x0); // 8c32a4: push 0
        if (R.zf) { pc = 0x8c3290; continue; } // 8c32a6: je 0x8c3290
        pc = 0x8c32a8; continue;
      case 0x8c32a8:
        R.push(0x0); // 8c32a8: push 0
        R.push(0x1); // 8c32aa: push 1
        R.push(0x0); // 8c32ac: push 0
        R.push((R.edi >>> 0)); // 8c32ae: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c32af: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c32b4: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c32b7: test eax, eax
        if (!R.zf) { pc = 0x8c3298; continue; } // 8c32b9: jne 0x8c3298
        pc = 0x8c32bb; continue;
      case 0x8c32bb:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c32bb: mov eax, dword ptr [esp + 0x20]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8c32bf: lea edx, [esp + 0x14]
        R.push(0x1); // 8c32c3: push 1
        R.push((R.edx >>> 0)); // 8c32c5: push edx
        R.push((R.edi >>> 0)); // 8c32c6: push edi
        R.push((R.eax >>> 0)); // 8c32c7: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8c32c8: mov ecx, esi
        R.call(0x8cfc90, { n: 4, thisEcx: true, calleeClean: true }); // 8c32ca: call 0x8cfc90
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8c32cf: cmp al, 1
        if (!R.zf) { pc = 0x8c32ec; continue; } // 8c32d1: jne 0x8c32ec
        pc = 0x8c32d3; continue;
      case 0x8c32d3:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c32d3: mov ecx, dword ptr [esp + 0x20]
        R.push(0x0); // 8c32d7: push 0
        R.push((R.edi >>> 0)); // 8c32d9: push edi
        R.push((R.ecx >>> 0)); // 8c32da: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 8c32db: mov ecx, esi
        R.call(0x8c36b0, { n: 3, thisEcx: true, calleeClean: true }); // 8c32dd: call 0x8c36b0
        R.edi = (R.pop()) | 0; // 8c32e2: pop edi
        R.esi = (R.pop()) | 0; // 8c32e3: pop esi
        R.ebp = (R.pop()) | 0; // 8c32e4: pop ebp
        R.ebx = (R.pop()) | 0; // 8c32e5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c32e6: add esp, 0xc
        return R.ret(1); // 8c32e9: ret 4
      case 0x8c32ec:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c32ec: mov edx, dword ptr [esp + 0x20]
        R.push((R.edi >>> 0)); // 8c32f0: push edi
        R.push((R.edx >>> 0)); // 8c32f1: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 8c32f2: mov ecx, esi
        R.call(0x8c3310, { n: 2, thisEcx: true, calleeClean: true }); // 8c32f4: call 0x8c3310
        R.edi = (R.pop()) | 0; // 8c32f9: pop edi
        R.esi = (R.pop()) | 0; // 8c32fa: pop esi
        R.ebp = (R.pop()) | 0; // 8c32fb: pop ebp
        R.ebx = (R.pop()) | 0; // 8c32fc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c32fd: add esp, 0xc
        return R.ret(1); // 8c3300: ret 4
      default: throw new Error(`f_8c2f50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
