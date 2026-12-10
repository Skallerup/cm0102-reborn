// 0x8d7cd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8d7cd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8d7cd0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8d7cd0:
        R.eax = (0) | 0; // 8d7cd0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8d7cd6: push -1
        R.push(0x9643d6); // 8d7cd8: push 0x9643d6
        R.push((R.eax >>> 0)); // 8d7cdd: push eax
        /* fs */ // 8d7cde: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x1c0, 32)) | 0; // 8d7ce5: sub esp, 0x1c0
        R.push((R.ebx >>> 0)); // 8d7ceb: push ebx
        R.push((R.esi >>> 0)); // 8d7cec: push esi
        R.esi = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 8d7ced: mov esi, dword ptr [esp + 0x1d8]
        R.push((R.edi >>> 0)); // 8d7cf4: push edi
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8d7cf5: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d7cf8: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8d7cfb: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d7cfe: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d7d04: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d7d07: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 8d7d0c: lea edi, [eax + edx*2]
        R.push((R.edi >>> 0)); // 8d7d0f: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8d7d10: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d7d15: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d7d1b: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d7d20: test eax, eax
        if (R.zf) { pc = 0x8d7d41; continue; } // 8d7d22: je 0x8d7d41
        pc = 0x8d7d24; continue;
      case 0x8d7d24:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d7d24: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d7d27: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8d7d2a: cmp dl, 5
        if (R.zf) { pc = 0x8d7d41; continue; } // 8d7d2d: je 0x8d7d41
        pc = 0x8d7d2f; continue;
      case 0x8d7d2f:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d7d2f: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d7d32: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d7d35: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d7d38: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8d7d3a: add eax, ecx
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 8d7d3c: lea ebx, [eax + edx*4]
        pc = 0x8d7d43; continue; // 8d7d3f: jmp 0x8d7d43
      case 0x8d7d41:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8d7d41: xor ebx, ebx
        pc = 0x8d7d43; continue;
      case 0x8d7d43:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d7d43: mov eax, dword ptr [esi + 8]
        R.push((R.ebp >>> 0)); // 8d7d46: push ebp
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d7d47: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d7d49: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d7d4c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d7d4f: add edx, eax
        R.ebp = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d7d51: lea ebp, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d7d54: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebp >>> 0)); // 8d7d5a: push ebp
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8d7d5b: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d7d60: test eax, eax
        if (R.zf) { pc = 0x8d7e41; continue; } // 8d7d62: je 0x8d7e41
        pc = 0x8d7d68; continue;
      case 0x8d7d68:
        R.push(0x0); // 8d7d68: push 0
        R.push(0xfac); // 8d7d6a: push 0xfac
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d7d6f: lea ecx, [esp + 0x18]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8d7d73: call 0x77bbe0
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d7d78: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d7d7a: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8d7d7e: push eax
        R.push(0x0); // 8d7d7f: push 0
        R.m.w32(((R.esp + 0x1e0) | 0) >>> 0, 0x0); // 8d7d81: mov dword ptr [esp + 0x1e0], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7d8c: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8d7d91: mov ecx, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d7d94: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d7d97: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8d7d9b: push edx
        R.push(0x1); // 8d7d9c: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7d9e: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8d7da3: mov eax, dword ptr [edi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d7da6: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d7da9: push ecx
        R.push(0x2); // 8d7daa: push 2
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d7dac: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7db0: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8d7db5: mov edx, dword ptr [edi + 0xc]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d7db8: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8d7dbc: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8d7dbf: push eax
        R.push(0x3); // 8d7dc0: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7dc2: call 0x785790
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8d7dc7: test ebx, ebx
        if (R.zf) { pc = 0x8d7dcf; continue; } // 8d7dc9: je 0x8d7dcf
        pc = 0x8d7dcb; continue;
      case 0x8d7dcb:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8d7dcb: mov eax, dword ptr [ebx]
        pc = 0x8d7dd2; continue; // 8d7dcd: jmp 0x8d7dd2
      case 0x8d7dcf:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8d7dcf: or eax, 0xffffffff
        pc = 0x8d7dd2; continue;
      case 0x8d7dd2:
        R.push((R.eax >>> 0)); // 8d7dd2: push eax
        R.push(0x4); // 8d7dd3: push 4
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d7dd5: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7dd9: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d7dde: mov ecx, dword ptr [esi + 8]
        R.push((R.ecx >>> 0)); // 8d7de1: push ecx
        R.push(0x5); // 8d7de2: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d7de4: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7de8: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8d7ded: mov edx, dword ptr [esi + 0x20]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d7df0: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8d7df4: push edx
        R.push(0x7); // 8d7df5: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7df7: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 8d7dfc: mov eax, dword ptr [esi + 0x24]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d7dff: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8d7e03: push eax
        R.push(0x8); // 8d7e04: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7e06: call 0x785790
        R.push(0x0); // 8d7e0b: push 0
        R.push(0x9); // 8d7e0d: push 9
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d7e0f: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7e13: call 0x785790
        R.push(0x0); // 8d7e18: push 0
        R.push(0xa); // 8d7e1a: push 0xa
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d7e1c: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7e20: call 0x785790
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d7e25: lea ecx, [esp + 0x10]
        R.push((R.ebp >>> 0)); // 8d7e29: push ebp
        R.push((R.ecx >>> 0)); // 8d7e2a: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d7e2b: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8d7e31: call 0x7861e0
        R.m.w32(((R.esp + 0x1d8) | 0) >>> 0, 0xffffffff); // 8d7e36: mov dword ptr [esp + 0x1d8], 0xffffffff
        pc = 0x8d7e41; continue;
      case 0x8d7e41:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8d7e41: test ebx, ebx
        R.ebp = (R.pop()) | 0; // 8d7e43: pop ebp
        if (R.zf) { pc = 0x8d7f96; continue; } // 8d7e44: je 0x8d7f96
        pc = 0x8d7e4a; continue;
      case 0x8d7e4a:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d7e4a: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebx >>> 0)); // 8d7e50: push ebx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8d7e51: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d7e56: test eax, eax
        if (R.zf) { pc = 0x8d7f96; continue; } // 8d7e58: je 0x8d7f96
        pc = 0x8d7e5e; continue;
      case 0x8d7e5e:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d7e5e: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d7e61: test eax, eax
        if (R.zf) { pc = 0x8d7f96; continue; } // 8d7e63: je 0x8d7f96
        pc = 0x8d7e69; continue;
      case 0x8d7e69:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8d7e69: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8d7e6c: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d7e6f: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d7e72: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d7e77: test eax, eax
        if (R.zf) { pc = 0x8d7f96; continue; } // 8d7e79: je 0x8d7f96
        pc = 0x8d7e7f; continue;
      case 0x8d7e7f:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d7e7f: mov eax, dword ptr [eax]
        R.push(0x0); // 8d7e81: push 0
        R.push(0xfac); // 8d7e83: push 0xfac
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d7e88: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8d7e8b: lea eax, [eax + ecx*2]
        R.ecx = (((R.esp + 0xf4) | 0)) | 0; // 8d7e8e: lea ecx, [esp + 0xf4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d7e95: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d7e98: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 8d7e9d: lea edi, [eax + edx*2]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8d7ea0: call 0x77bbe0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d7ea5: mov ecx, dword ptr [edi]
        R.m.w32(((R.esp + 0x1d4) | 0) >>> 0, 0x1); // 8d7ea7: mov dword ptr [esp + 0x1d4], 1
        R.push((R.ecx >>> 0)); // 8d7eb2: push ecx
        R.push(0x0); // 8d7eb3: push 0
        R.ecx = (((R.esp + 0xf4) | 0)) | 0; // 8d7eb5: lea ecx, [esp + 0xf4]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7ebc: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8d7ec1: mov edx, dword ptr [edi + 4]
        R.ecx = (((R.esp + 0xec) | 0)) | 0; // 8d7ec4: lea ecx, [esp + 0xec]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8d7ecb: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8d7ece: push eax
        R.push(0x1); // 8d7ecf: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7ed1: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8d7ed6: mov ecx, dword ptr [edi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d7ed9: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xec) | 0)) | 0; // 8d7edc: lea ecx, [esp + 0xec]
        R.push((R.edx >>> 0)); // 8d7ee3: push edx
        R.push(0x2); // 8d7ee4: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7ee6: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8d7eeb: mov eax, dword ptr [edi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d7eee: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d7ef1: push ecx
        R.push(0x3); // 8d7ef2: push 3
        R.ecx = (((R.esp + 0xf4) | 0)) | 0; // 8d7ef4: lea ecx, [esp + 0xf4]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7efb: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d7f00: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.esp + 0xec) | 0)) | 0; // 8d7f03: lea ecx, [esp + 0xec]
        R.push((R.edx >>> 0)); // 8d7f0a: push edx
        R.push(0x4); // 8d7f0b: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7f0d: call 0x785790
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8d7f12: mov eax, dword ptr [ebx]
        R.ecx = (((R.esp + 0xec) | 0)) | 0; // 8d7f14: lea ecx, [esp + 0xec]
        R.push((R.eax >>> 0)); // 8d7f1b: push eax
        R.push(0x5); // 8d7f1c: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7f1e: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8d7f23: mov ecx, dword ptr [esi + 0x20]
        R.push((R.ecx >>> 0)); // 8d7f26: push ecx
        R.push(0x7); // 8d7f27: push 7
        R.ecx = (((R.esp + 0xf4) | 0)) | 0; // 8d7f29: lea ecx, [esp + 0xf4]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7f30: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 8d7f35: mov edx, dword ptr [esi + 0x24]
        R.ecx = (((R.esp + 0xec) | 0)) | 0; // 8d7f38: lea ecx, [esp + 0xec]
        R.push((R.edx >>> 0)); // 8d7f3f: push edx
        R.push(0x8); // 8d7f40: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7f42: call 0x785790
        R.push(0x0); // 8d7f47: push 0
        R.push(0x9); // 8d7f49: push 9
        R.ecx = (((R.esp + 0xf4) | 0)) | 0; // 8d7f4b: lea ecx, [esp + 0xf4]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7f52: call 0x785790
        R.push(0x1); // 8d7f57: push 1
        R.push(0xa); // 8d7f59: push 0xa
        R.ecx = (((R.esp + 0xf4) | 0)) | 0; // 8d7f5b: lea ecx, [esp + 0xf4]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7f62: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d7f67: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0xec) | 0)) | 0; // 8d7f6d: lea eax, [esp + 0xec]
        R.push((R.ebx >>> 0)); // 8d7f74: push ebx
        R.push((R.eax >>> 0)); // 8d7f75: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8d7f76: call 0x7861e0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d7f7b: mov ecx, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x1d4) | 0) >>> 0, 0xffffffff); // 8d7f7e: mov dword ptr [esp + 0x1d4], 0xffffffff
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d7f89: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d7f8e: test eax, eax
        if (!R.zf) { pc = 0x8d7e7f; continue; } // 8d7f90: jne 0x8d7e7f
        pc = 0x8d7f96; continue;
      case 0x8d7f96:
        R.ecx = (R.m.u32(((R.esp + 0x1cc) | 0) >>> 0)) | 0; // 8d7f96: mov ecx, dword ptr [esp + 0x1cc]
        R.edi = (R.pop()) | 0; // 8d7f9d: pop edi
        R.esi = (R.pop()) | 0; // 8d7f9e: pop esi
        R.ebx = (R.pop()) | 0; // 8d7f9f: pop ebx
        /* fs */ // 8d7fa0: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1cc, 32)) | 0; // 8d7fa7: add esp, 0x1cc
        return R.ret(1); // 8d7fad: ret 4
      default: throw new Error(`f_8d7cd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
