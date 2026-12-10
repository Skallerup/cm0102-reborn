// 0x8df9b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cca70=2tc, 4ccb30=2tc, 4cf5a0=1tc, 68d020=0t, 68d040=125t, 68d080=0t, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c, 8c5cf0=3tc, 8c5e40=2tc, 8c6220=3tc, 8c6db0=1c, 8cbf70=1tc, 8d1da0=4tc, 8e81a0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8df9b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8df9b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8df9b0:
        R.push(0xffffffff); // 8df9b0: push -1
        R.push(0x96465c); // 8df9b2: push 0x96465c
        R.eax = (0) | 0; // 8df9b7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8df9bd: push eax
        /* fs */ // 8df9be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x1e8, 32)) | 0; // 8df9c5: sub esp, 0x1e8
        R.push((R.ebx >>> 0)); // 8df9cb: push ebx
        R.push((R.ebp >>> 0)); // 8df9cc: push ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 8df9cd: mov ebx, ecx
        R.push((R.esi >>> 0)); // 8df9cf: push esi
        R.push((R.edi >>> 0)); // 8df9d0: push edi
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8df9d1: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 8df9d5: mov dword ptr [esp + 0x24], ebx
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8df9d9: call 0x68d020
        R.edi = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 8df9de: mov edi, dword ptr [esp + 0x208]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8df9e5: lea eax, [esp + 0x14]
        R.push(0x0); // 8df9e9: push 0
        R.push((R.eax >>> 0)); // 8df9eb: push eax
        R.push((R.edi >>> 0)); // 8df9ec: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8df9ed: mov ecx, ebx
        R.m.w32(((R.esp + 0x20c) | 0) >>> 0, 0x0); // 8df9ef: mov dword ptr [esp + 0x20c], 0
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, 0x0); // 8df9fa: mov byte ptr [esp + 0x1f], 0
        R.call(0x8c5cf0, { n: 3, thisEcx: true, calleeClean: true }); // 8df9ff: call 0x8c5cf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dfa04: test eax, eax
        if (R.zf) { pc = 0x8dfc73; continue; } // 8dfa06: je 0x8dfc73
        pc = 0x8dfa0c; continue;
      case 0x8dfa0c:
        R.ecx = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 8dfa0c: mov ecx, dword ptr [esp + 0x16]
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.ecx >>> 0)); // 8dfa10: mov dword ptr [esp + 0x1e], ecx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8dfa14: lea ecx, [esp + 0x14]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8dfa18: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dfa1d: test eax, eax
        if (R.zf) { pc = 0x8dfc73; continue; } // 8dfa1f: je 0x8dfc73
        pc = 0x8dfa25; continue;
      case 0x8dfa25:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8dfa25: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8dfa27: mov eax, dword ptr [ebx]
        R.esi = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 8dfa29: mov esi, dword ptr [eax + edx*4]
        R.sub(R.m.u8(((R.esi + 0x2c) | 0) >>> 0), 0x13, 8); // 8dfa2c: cmp byte ptr [esi + 0x2c], 0x13
        if (!R.zf) { pc = 0x8dfa3a; continue; } // 8dfa30: jne 0x8dfa3a
        pc = 0x8dfa32; continue;
      case 0x8dfa32:
        R.push((R.esi >>> 0)); // 8dfa32: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8dfa33: mov ecx, ebx
        R.call(0x8cbf70, { n: 1, thisEcx: true, calleeClean: true }); // 8dfa35: call 0x8cbf70
        pc = 0x8dfa3a; continue;
      case 0x8dfa3a:
        R.push(0x0); // 8dfa3a: push 0
        R.push(0xa); // 8dfa3c: push 0xa
        R.push((R.esi >>> 0)); // 8dfa3e: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8dfa3f: mov ecx, ebx
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x10); // 8dfa41: mov byte ptr [esi + 0x2c], 0x10
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8dfa45: call 0x8c6220
        R.push((R.esi >>> 0)); // 8dfa4a: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8dfa4b: mov ecx, ebx
        R.call(0x8c6db0, { n: 1, thisEcx: false, calleeClean: true }); // 8dfa4d: call 0x8c6db0
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8dfa52: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8dfa55: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dfa5b: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8dfa5d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8dfa60: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dfa63: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8dfa65: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 8dfa68: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8dfa69: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8dfa6c: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8dfa6f: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8dfa72: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8dfa75: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8dfa7a: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8dfa7d: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8dfa7e: mov ecx, dword ptr [0xae1050]
        R.call(0x4cca70, { n: 2, thisEcx: true, calleeClean: true }); // 8dfa84: call 0x4cca70
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8dfa89: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, 0x0); // 8dfa8c: mov byte ptr [esi + 0x10], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dfa90: test eax, eax
        if (R.zf) { pc = 0x8dfade; continue; } // 8dfa92: je 0x8dfade
        pc = 0x8dfa94; continue;
      case 0x8dfa94:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8dfa94: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8dfa97: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8dfa9a: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8dfa9d: call 0x68d1b0
        R.ebp = ((R.eax >>> 0)) | 0; // 8dfaa2: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8dfaa4: test ebp, ebp
        if (R.zf) { pc = 0x8dfade; continue; } // 8dfaa6: je 0x8dfade
        pc = 0x8dfaa8; continue;
      case 0x8dfaa8:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8dfaa8: mov eax, dword ptr [esi + 0x20]
        R.push((R.eax >>> 0)); // 8dfaab: push eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8dfaac: mov eax, dword ptr [ebp]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8dfaaf: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8dfab2: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8dfab5: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8dfab8: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8dfabd: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8dfac0: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8dfac1: mov ecx, dword ptr [0xae1050]
        R.call(0x4ccb30, { n: 2, thisEcx: true, calleeClean: true }); // 8dfac7: call 0x4ccb30
        R.m.w8(((R.ebp + 0x4) | 0) >>> 0, 0x0); // 8dfacc: mov byte ptr [ebp + 4], 0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8dfad0: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8dfad3: call 0x68d1b0
        R.ebp = ((R.eax >>> 0)) | 0; // 8dfad8: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8dfada: test ebp, ebp
        if (!R.zf) { pc = 0x8dfaa8; continue; } // 8dfadc: jne 0x8dfaa8
        pc = 0x8dfade; continue;
      case 0x8dfade:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8dfade: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8dfae1: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dfae7: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8dfae9: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8dfaec: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dfaef: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8dfaf1: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8dfaf4: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 8dfafa: push edx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8dfafb: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dfb00: test eax, eax
        if (R.zf) { pc = 0x8dfc62; continue; } // 8dfb02: je 0x8dfc62
        pc = 0x8dfb08; continue;
      case 0x8dfb08:
        R.push(0x0); // 8dfb08: push 0
        R.push(0xfb1); // 8dfb0a: push 0xfb1
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8dfb0f: lea ecx, [esp + 0x30]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8dfb13: call 0x77bbe0
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8dfb18: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dfb1a: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 8dfb1e: push eax
        R.push(0x0); // 8dfb1f: push 0
        R.m.w8(((R.esp + 0x208) | 0) >>> 0, 0x1); // 8dfb21: mov byte ptr [esp + 0x208], 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfb29: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8dfb2e: mov ecx, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8dfb31: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dfb34: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 8dfb38: push edx
        R.push(0x1); // 8dfb39: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfb3b: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8dfb40: mov eax, dword ptr [edi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8dfb43: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8dfb46: push ecx
        R.push(0x2); // 8dfb47: push 2
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8dfb49: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfb4d: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8dfb52: mov edx, dword ptr [edi + 0xc]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dfb55: lea ecx, [esp + 0x28]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8dfb59: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8dfb5c: push eax
        R.push(0x3); // 8dfb5d: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfb5f: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8dfb64: mov ecx, dword ptr [esi + 8]
        R.push((R.ecx >>> 0)); // 8dfb67: push ecx
        R.push(0x4); // 8dfb68: push 4
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8dfb6a: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfb6e: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8dfb73: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8dfb79: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8dfb7a: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dfb7f: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8dfb81: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8dfbee; continue; } // 8dfb86: je 0x8dfbee
        pc = 0x8dfb88; continue;
      case 0x8dfb88:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dfb88: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8dfb8b: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8dfb8e: cmp dl, 5
        if (R.zf) { pc = 0x8dfbee; continue; } // 8dfb91: je 0x8dfbee
        pc = 0x8dfb93; continue;
      case 0x8dfb93:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8dfb93: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8dfb96: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dfb9c: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8dfb9e: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8dfba1: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dfba4: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8dfba6: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dfba9: test eax, eax
        if (R.zf) { pc = 0x8dfbee; continue; } // 8dfbab: je 0x8dfbee
        pc = 0x8dfbad; continue;
      case 0x8dfbad:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8dfbad: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8dfbb3: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8dfbb4: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dfbb9: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8dfbbb: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8dfbe8; continue; } // 8dfbc0: je 0x8dfbe8
        pc = 0x8dfbc2; continue;
      case 0x8dfbc2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dfbc2: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8dfbc5: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8dfbc8: cmp cl, 5
        if (R.zf) { pc = 0x8dfbe8; continue; } // 8dfbcb: je 0x8dfbe8
        pc = 0x8dfbcd; continue;
      case 0x8dfbcd:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8dfbcd: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8dfbd0: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8dfbd6: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8dfbd9: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dfbdc: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dfbde: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8dfbe0: lea eax, [ecx + edx*4]
        R.eax = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 8dfbe3: mov eax, dword ptr [ecx + edx*4]
        pc = 0x8dfbf0; continue; // 8dfbe6: jmp 0x8dfbf0
      case 0x8dfbe8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8dfbe8: xor eax, eax
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8dfbea: mov eax, dword ptr [eax]
        pc = 0x8dfbf0; continue; // 8dfbec: jmp 0x8dfbf0
      case 0x8dfbee:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8dfbee: xor eax, eax
        pc = 0x8dfbf0; continue;
      case 0x8dfbf0:
        R.push((R.eax >>> 0)); // 8dfbf0: push eax
        R.push(0x5); // 8dfbf1: push 5
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8dfbf3: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfbf7: call 0x785790
        R.push(0x0); // 8dfbfc: push 0
        R.push(0xc); // 8dfbfe: push 0xc
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8dfc00: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfc04: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8dfc09: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8dfc0c: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dfc12: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8dfc14: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8dfc17: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dfc1a: add edx, eax
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 8dfc1c: lea eax, [esp + 0x28]
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8dfc20: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8dfc23: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 8dfc29: push edx
        R.push((R.eax >>> 0)); // 8dfc2a: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8dfc2b: call 0x7861e0
        R.esi = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8dfc30: mov esi, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8dfc33: mov edx, dword ptr [0xae23b4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dfc39: mov al, byte ptr [esp + 0x13]
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 8dfc3d: add edx, esi
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 8dfc3f: lea ecx, [esi + esi*8]
        R.m.w8(((R.esp + 0x200) | 0) >>> 0, 0x0); // 8dfc42: mov byte ptr [esp + 0x200], 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8dfc4a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 8dfc4d: add ecx, esi
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 8dfc4f: lea ecx, [edx + ecx*4]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8dfc52: movsx edx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8dfc55: inc al
        R.m.w32(((R.esp + R.edx * 4 + 0x158) | 0) >>> 0, (R.ecx >>> 0)); // 8dfc57: mov dword ptr [esp + edx*4 + 0x158], ecx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8dfc5e: mov byte ptr [esp + 0x13], al
        pc = 0x8dfc62; continue;
      case 0x8dfc62:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8dfc62: lea ecx, [esp + 0x14]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8dfc66: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dfc6b: test eax, eax
        if (!R.zf) { pc = 0x8dfa25; continue; } // 8dfc6d: jne 0x8dfa25
        pc = 0x8dfc73; continue;
      case 0x8dfc73:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8dfc73: lea ecx, [esp + 0x14]
        R.call(0x68d080, { n: 0, thisEcx: true, calleeClean: false }); // 8dfc77: call 0x68d080
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8dfc7c: lea eax, [esp + 0x14]
        R.ecx = ((R.ebx >>> 0)) | 0; // 8dfc80: mov ecx, ebx
        R.push((R.eax >>> 0)); // 8dfc82: push eax
        R.push((R.edi >>> 0)); // 8dfc83: push edi
        R.call(0x8c5e40, { n: 2, thisEcx: true, calleeClean: true }); // 8dfc84: call 0x8c5e40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dfc89: test eax, eax
        if (R.zf) { pc = 0x8dfe97; continue; } // 8dfc8b: je 0x8dfe97
        pc = 0x8dfc91; continue;
      case 0x8dfc91:
        R.ecx = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 8dfc91: mov ecx, dword ptr [esp + 0x16]
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.ecx >>> 0)); // 8dfc95: mov dword ptr [esp + 0x1e], ecx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8dfc99: lea ecx, [esp + 0x14]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8dfc9d: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dfca2: test eax, eax
        if (R.zf) { pc = 0x8dfe97; continue; } // 8dfca4: je 0x8dfe97
        pc = 0x8dfcaa; continue;
      case 0x8dfcaa:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8dfcaa: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8dfcac: mov eax, dword ptr [ebx]
        R.ebp = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 8dfcae: mov ebp, dword ptr [eax + edx*4]
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8dfcb1: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8dfcb4: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8dfcb7: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8dfcba: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8dfcbd: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8dfcc2: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8dfcc5: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8dfcc6: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8dfccc: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dfcd1: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8dfcd3: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8dfcfd; continue; } // 8dfcd8: je 0x8dfcfd
        pc = 0x8dfcda; continue;
      case 0x8dfcda:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dfcda: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8dfcdd: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8dfce0: cmp dl, 5
        if (R.zf) { pc = 0x8dfcfd; continue; } // 8dfce3: je 0x8dfcfd
        pc = 0x8dfce5; continue;
      case 0x8dfce5:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8dfce5: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8dfce8: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8dfcee: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8dfcf1: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dfcf4: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dfcf6: add edx, eax
        R.ebx = (((R.edx + R.ecx * 4) | 0)) | 0; // 8dfcf8: lea ebx, [edx + ecx*4]
        pc = 0x8dfcff; continue; // 8dfcfb: jmp 0x8dfcff
      case 0x8dfcfd:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8dfcfd: xor ebx, ebx
        pc = 0x8dfcff; continue;
      case 0x8dfcff:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8dfcff: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebx >>> 0)); // 8dfd05: push ebx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8dfd06: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dfd0b: test eax, eax
        if (R.zf) { pc = 0x8dfe7a; continue; } // 8dfd0d: je 0x8dfe7a
        pc = 0x8dfd13; continue;
      case 0x8dfd13:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8dfd13: mov eax, dword ptr [ebp + 0xc]
        R.push(0x0); // 8dfd16: push 0
        R.push(0xfb1); // 8dfd18: push 0xfb1
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8dfd1d: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8dfd20: lea eax, [eax + ecx*2]
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8dfd23: lea ecx, [esp + 0x30]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8dfd27: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8dfd2a: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8dfd2f: lea esi, [eax + edx*2]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8dfd32: call 0x77bbe0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8dfd37: mov ecx, dword ptr [edi]
        R.m.w8(((R.esp + 0x200) | 0) >>> 0, 0x2); // 8dfd39: mov byte ptr [esp + 0x200], 2
        R.push((R.ecx >>> 0)); // 8dfd41: push ecx
        R.push(0x0); // 8dfd42: push 0
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8dfd44: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfd48: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8dfd4d: mov edx, dword ptr [edi + 4]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dfd50: lea ecx, [esp + 0x28]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8dfd54: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8dfd57: push eax
        R.push(0x1); // 8dfd58: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfd5a: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8dfd5f: mov ecx, dword ptr [edi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8dfd62: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dfd65: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 8dfd69: push edx
        R.push(0x2); // 8dfd6a: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfd6c: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8dfd71: mov eax, dword ptr [edi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8dfd74: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8dfd77: push ecx
        R.push(0x3); // 8dfd78: push 3
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8dfd7a: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfd7e: call 0x785790
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8dfd83: mov edx, dword ptr [ebx]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dfd85: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 8dfd89: push edx
        R.push(0x4); // 8dfd8a: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfd8c: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8dfd91: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8dfd97: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8dfd98: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dfd9d: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8dfd9f: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8dfdc9; continue; } // 8dfda4: je 0x8dfdc9
        pc = 0x8dfda6; continue;
      case 0x8dfda6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dfda6: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8dfda9: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8dfdac: cmp cl, 5
        if (R.zf) { pc = 0x8dfdc9; continue; } // 8dfdaf: je 0x8dfdc9
        pc = 0x8dfdb1; continue;
      case 0x8dfdb1:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8dfdb1: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8dfdb4: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8dfdba: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8dfdbd: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dfdc0: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dfdc2: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8dfdc4: lea eax, [ecx + edx*4]
        pc = 0x8dfdcb; continue; // 8dfdc7: jmp 0x8dfdcb
      case 0x8dfdc9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8dfdc9: xor eax, eax
        pc = 0x8dfdcb; continue;
      case 0x8dfdcb:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8dfdcb: mov edx, dword ptr [eax]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dfdcd: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 8dfdd1: push edx
        R.push(0x5); // 8dfdd2: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfdd4: call 0x785790
        R.eax = (R.m.u32(((R.ebp + 0x1b) | 0) >>> 0)) | 0; // 8dfdd9: mov eax, dword ptr [ebp + 0x1b]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dfddc: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 8dfde0: push eax
        R.push(0x6); // 8dfde1: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfde3: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x52) | 0) >>> 0)) | 0; // 8dfde8: mov ecx, dword ptr [edi + 0x52]
        R.eax = (R.m.u32(((R.ebp + 0x1b) | 0) >>> 0)) | 0; // 8dfdeb: mov eax, dword ptr [ebp + 0x1b]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dfdee: add ecx, eax
        R.push((R.ecx >>> 0)); // 8dfdf0: push ecx
        R.push(0x7); // 8dfdf1: push 7
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8dfdf3: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfdf7: call 0x785790
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8dfdfc: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dfdfe: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 8dfe02: push edx
        R.push(0x8); // 8dfe03: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfe05: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8dfe0a: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8dfe0d: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8dfe10: push ecx
        R.push(0x9); // 8dfe11: push 9
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8dfe13: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfe17: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8dfe1c: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dfe1f: lea ecx, [esp + 0x28]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8dfe23: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8dfe26: push eax
        R.push(0xa); // 8dfe27: push 0xa
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfe29: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8dfe2e: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8dfe31: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dfe34: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 8dfe38: push edx
        R.push(0xb); // 8dfe39: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfe3b: call 0x785790
        R.push(0x1); // 8dfe40: push 1
        R.push(0xc); // 8dfe42: push 0xc
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8dfe44: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfe48: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8dfe4d: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 8dfe53: lea eax, [esp + 0x28]
        R.push((R.ebx >>> 0)); // 8dfe57: push ebx
        R.push((R.eax >>> 0)); // 8dfe58: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8dfe59: call 0x7861e0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dfe5e: mov al, byte ptr [esp + 0x13]
        R.m.w8(((R.esp + 0x200) | 0) >>> 0, 0x0); // 8dfe62: mov byte ptr [esp + 0x200], 0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8dfe6a: movsx ecx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8dfe6d: inc al
        R.m.w32(((R.esp + R.ecx * 4 + 0x158) | 0) >>> 0, (R.ebx >>> 0)); // 8dfe6f: mov dword ptr [esp + ecx*4 + 0x158], ebx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8dfe76: mov byte ptr [esp + 0x13], al
        pc = 0x8dfe7a; continue;
      case 0x8dfe7a:
        R.push((R.edi >>> 0)); // 8dfe7a: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8dfe7b: mov ecx, ebp
        R.call(0x8e81a0, { n: 1, thisEcx: true, calleeClean: true }); // 8dfe7d: call 0x8e81a0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8dfe82: lea ecx, [esp + 0x14]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8dfe86: call 0x68d1b0
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8dfe8b: mov ebx, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dfe8f: test eax, eax
        if (!R.zf) { pc = 0x8dfcaa; continue; } // 8dfe91: jne 0x8dfcaa
        pc = 0x8dfe97; continue;
      case 0x8dfe97:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 8dfe97: lea edx, [esp + 0x108]
        R.push(0x14); // 8dfe9e: push 0x14
        R.push((R.edx >>> 0)); // 8dfea0: push edx
        R.push(0xa); // 8dfea1: push 0xa
        R.push((R.edi >>> 0)); // 8dfea3: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8dfea4: mov ecx, ebx
        R.call(0x8d1da0, { n: 4, thisEcx: true, calleeClean: true }); // 8dfea6: call 0x8d1da0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8dfeab: mov bl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8dfead: test bl, bl
        if (R.zf) { pc = 0x8dffab; continue; } // 8dfeaf: je 0x8dffab
        pc = 0x8dfeb5; continue;
      case 0x8dfeb5:
        R.push(0x0); // 8dfeb5: push 0
        R.push(0xfb1); // 8dfeb7: push 0xfb1
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8dfebc: lea ecx, [esp + 0x30]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8dfec0: call 0x77bbe0
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8dfec5: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dfec7: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 8dfecb: push eax
        R.push(0x0); // 8dfecc: push 0
        R.m.w8(((R.esp + 0x208) | 0) >>> 0, 0x3); // 8dfece: mov byte ptr [esp + 0x208], 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfed6: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8dfedb: mov ecx, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8dfede: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dfee1: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 8dfee5: push edx
        R.push(0x1); // 8dfee6: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfee8: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8dfeed: mov eax, dword ptr [edi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8dfef0: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8dfef3: push ecx
        R.push(0x2); // 8dfef4: push 2
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8dfef6: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dfefa: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8dfeff: mov edx, dword ptr [edi + 0xc]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dff02: lea ecx, [esp + 0x28]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8dff06: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8dff09: push eax
        R.push(0x3); // 8dff0a: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dff0c: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8dff11: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8dff17: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8dff18: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dff1d: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8dff1f: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8dff49; continue; } // 8dff24: je 0x8dff49
        pc = 0x8dff26; continue;
      case 0x8dff26:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dff26: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8dff29: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8dff2c: cmp cl, 5
        if (R.zf) { pc = 0x8dff49; continue; } // 8dff2f: je 0x8dff49
        pc = 0x8dff31; continue;
      case 0x8dff31:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8dff31: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8dff34: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8dff3a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8dff3d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dff40: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dff42: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8dff44: lea eax, [ecx + edx*4]
        pc = 0x8dff4b; continue; // 8dff47: jmp 0x8dff4b
      case 0x8dff49:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8dff49: xor eax, eax
        pc = 0x8dff4b; continue;
      case 0x8dff4b:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8dff4b: mov edx, dword ptr [eax]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dff4d: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 8dff51: push edx
        R.push(0x5); // 8dff52: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dff54: call 0x785790
        R.push(0x2); // 8dff59: push 2
        R.push(0xc); // 8dff5b: push 0xc
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8dff5d: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dff61: call 0x785790
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8dff66: test bl, bl
        if (R.cLE) { pc = 0x8dffab; continue; } // 8dff68: jle 0x8dffab
        pc = 0x8dff6a; continue;
      case 0x8dff6a:
        R.esi = (((R.esp + 0x108) | 0)) | 0; // 8dff6a: lea esi, [esp + 0x108]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8dff71: movsx edi, bl
        pc = 0x8dff74; continue;
      case 0x8dff74:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dff74: mov dl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8dff78: xor al, al
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 8dff7a: test dl, dl
        if (R.cLE) { pc = 0x8dff92; continue; } // 8dff7c: jle 0x8dff92
        pc = 0x8dff7e; continue;
      case 0x8dff7e:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8dff7e: mov ecx, dword ptr [esi]
        pc = 0x8dff80; continue;
      case 0x8dff80:
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8dff80: movsx ebx, al
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + R.ebx * 4 + 0x158) | 0) >>> 0), 32); // 8dff83: cmp ecx, dword ptr [esp + ebx*4 + 0x158]
        if (R.zf) { pc = 0x8dffa5; continue; } // 8dff8a: je 0x8dffa5
        pc = 0x8dff8c; continue;
      case 0x8dff8c:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8dff8c: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 8dff8e: cmp al, dl
        if (R.cL) { pc = 0x8dff80; continue; } // 8dff90: jl 0x8dff80
        pc = 0x8dff92; continue;
      case 0x8dff92:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8dff92: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dff94: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 8dff98: push eax
        R.push((R.ecx >>> 0)); // 8dff99: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8dff9a: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8dffa0: call 0x7861e0
        pc = 0x8dffa5; continue;
      case 0x8dffa5:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8dffa5: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8dffa8: dec edi
        if (!R.zf) { pc = 0x8dff74; continue; } // 8dffa9: jne 0x8dff74
        pc = 0x8dffab; continue;
      case 0x8dffab:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8dffab: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x200) | 0) >>> 0, 0xffffffff); // 8dffaf: mov dword ptr [esp + 0x200], 0xffffffff
        R.call(0x68d040, { n: 125, thisEcx: true, calleeClean: false }); // 8dffba: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x1f8) | 0) >>> 0)) | 0; // 8dffbf: mov ecx, dword ptr [esp + 0x1f8]
        R.edi = (R.pop()) | 0; // 8dffc6: pop edi
        R.esi = (R.pop()) | 0; // 8dffc7: pop esi
        R.ebp = (R.pop()) | 0; // 8dffc8: pop ebp
        R.ebx = (R.pop()) | 0; // 8dffc9: pop ebx
        /* fs */ // 8dffca: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1f4, 32)) | 0; // 8dffd1: add esp, 0x1f4
        return R.ret(1); // 8dffd7: ret 4
      default: throw new Error(`f_8df9b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
