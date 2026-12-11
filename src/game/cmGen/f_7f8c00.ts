// 0x7f8c00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d020=0t, 68d040=0t, 7ae9c0=5tc, 7b5be0=3tc, 7f6cd0=2c, 7f9890=1tc, 9452ca=1t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7f8c00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7f8c00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7f8c00:
        R.push(0xffffffff); // 7f8c00: push -1
        R.push(0x960fd8); // 7f8c02: push 0x960fd8
        R.eax = (0) | 0; // 7f8c07: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7f8c0d: push eax
        /* fs */ // 7f8c0e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 7f8c15: sub esp, 0x20
        R.push((R.ebx >>> 0)); // 7f8c18: push ebx
        R.push((R.ebp >>> 0)); // 7f8c19: push ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7f8c1a: mov dword ptr [esp + 0x10], ecx
        R.push((R.esi >>> 0)); // 7f8c1e: push esi
        R.push((R.edi >>> 0)); // 7f8c1f: push edi
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7f8c20: lea ecx, [esp + 0x20]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 7f8c24: call 0x68d020
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 7f8c29: mov ebp, dword ptr [esp + 0x40]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7f8c2d: xor eax, eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 7f8c2f: mov dword ptr [esp + 0x38], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7f8c33: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x10); // 7f8c37: mov dword ptr [esp + 0x14], 0x10
        pc = 0x7f8c3f; continue;
      case 0x7f8c3f:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7f8c3f: mov eax, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7f8c44: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7f8c48: sub eax, edx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7f8c4a: dec eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7f8c4b: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7f8c4e: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7f8c51: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7f8c54: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 7f8c59: lea edi, [eax + edx*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f8c5c: mov al, byte ptr [eax + edx*2 + 0x5f]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7f8c60: cmp al, 1
        if (!R.zf) { pc = 0x7f8d12; continue; } // 7f8c62: jne 0x7f8d12
        pc = 0x7f8c68; continue;
      case 0x7f8c68:
        R.push(0x4); // 7f8c68: push 4
        R.push(0xa); // 7f8c6a: push 0xa
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 7f8c6c: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7f8c71: add esp, 8
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 7f8c74: mov dword ptr [esp + 0x40], eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7f8c78: xor bl, bl
        pc = 0x7f8c7a; continue;
      case 0x7f8c7a:
        R.push(0xa); // 7f8c7a: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7f8c7c: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 7f8c81: mov edx, dword ptr [esp + 0x44]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7f8c85: mov byte ptr [esp + 0x20], al
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7f8c89: movsx ecx, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7f8c8c: add esp, 4
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 7f8c8f: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 7f8c92: mov ecx, dword ptr [edx + ecx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7f8c95: test ecx, ecx
        if (!R.zf) { pc = 0x7f8c7a; continue; } // 7f8c97: jne 0x7f8c7a
        pc = 0x7f8c99; continue;
      case 0x7f8c99:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7f8c99: mov ecx, dword ptr [esp + 0x18]
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 7f8c9d: mov dword ptr [eax], 1
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7f8ca3: mov eax, dword ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 7f8ca7: push edi
        R.push((R.eax >>> 0)); // 7f8ca8: push eax
        R.call(0x7f6cd0, { n: 2, thisEcx: false, calleeClean: true }); // 7f8ca9: call 0x7f6cd0
        R.esi = ((R.eax >>> 0)) | 0; // 7f8cae: mov esi, eax
        R.eax = (R.m.u32(((R.esi + 0x19d) | 0) >>> 0)) | 0; // 7f8cb0: mov eax, dword ptr [esi + 0x19d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f8cb6: test eax, eax
        if (R.zf) { pc = 0x7f8ce8; continue; } // 7f8cb8: je 0x7f8ce8
        pc = 0x7f8cba; continue;
      case 0x7f8cba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f8cba: mov al, byte ptr [ebp + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7f8cbd: test al, al
        if (R.zf) { pc = 0x7f8ce8; continue; } // 7f8cbf: je 0x7f8ce8
        pc = 0x7f8cc1; continue;
      case 0x7f8cc1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f8cc1: mov al, byte ptr [ebp + 0x41]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7f8cc4: test al, al
        if (R.zf) { pc = 0x7f8ce8; continue; } // 7f8cc6: je 0x7f8ce8
        pc = 0x7f8cc8; continue;
      case 0x7f8cc8:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 7f8cc8: mov eax, dword ptr [edi + 0x39]
        R.ecx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 7f8ccb: mov ecx, dword ptr [ebp + 0x1c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7f8cce: cmp ecx, eax
        if (R.zf) { pc = 0x7f8cd7; continue; } // 7f8cd0: je 0x7f8cd7
        pc = 0x7f8cd2; continue;
      case 0x7f8cd2:
        R.sub(R.m.u32(((R.ebp + 0x20) | 0) >>> 0), (R.eax >>> 0), 32); // 7f8cd2: cmp dword ptr [ebp + 0x20], eax
        if (!R.zf) { pc = 0x7f8ce8; continue; } // 7f8cd5: jne 0x7f8ce8
        pc = 0x7f8cd7; continue;
      case 0x7f8cd7:
        R.push(0x1); // 7f8cd7: push 1
        R.push(0x0); // 7f8cd9: push 0
        R.push(0xffffffff); // 7f8cdb: push -1
        R.push(0xffffffff); // 7f8cdd: push -1
        R.push(0xffffffff); // 7f8cdf: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 7f8ce1: mov ecx, esi
        R.call(0x7ae9c0, { n: 5, thisEcx: true, calleeClean: true }); // 7f8ce3: call 0x7ae9c0
        pc = 0x7f8ce8; continue;
      case 0x7f8ce8:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 7f8ce8: mov edx, dword ptr [esp + 0x44]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7f8cec: lea ecx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 7f8cf0: push ecx
        R.push((R.edx >>> 0)); // 7f8cf1: push edx
        R.push((R.ebp >>> 0)); // 7f8cf2: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 7f8cf3: mov ecx, esi
        R.call(0x7b5be0, { n: 3, thisEcx: true, calleeClean: true }); // 7f8cf5: call 0x7b5be0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7f8cfa: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 7f8cfc: cmp bl, 0xa
        if (R.cL) { pc = 0x7f8c7a; continue; } // 7f8cff: jl 0x7f8c7a
        pc = 0x7f8d05; continue;
      case 0x7f8d05:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 7f8d05: mov eax, dword ptr [esp + 0x40]
        R.push((R.eax >>> 0)); // 7f8d09: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7f8d0a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7f8d0f: add esp, 4
        pc = 0x7f8d12; continue;
      case 0x7f8d12:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7f8d12: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7f8d16: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7f8d1a: inc ecx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7f8d1b: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7f8d1c: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7f8d20: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x7f8c3f; continue; } // 7f8d24: jne 0x7f8c3f
        pc = 0x7f8d2a; continue;
      case 0x7f8d2a:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7f8d2a: lea ecx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 7f8d2e: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7f8d2f: mov ecx, dword ptr [esp + 0x1c]
        R.call(0x7f9890, { n: 1, thisEcx: true, calleeClean: true }); // 7f8d33: call 0x7f9890
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7f8d38: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0xffffffff); // 7f8d3c: mov dword ptr [esp + 0x38], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7f8d44: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7f8d49: mov ecx, dword ptr [esp + 0x30]
        R.edi = (R.pop()) | 0; // 7f8d4d: pop edi
        R.esi = (R.pop()) | 0; // 7f8d4e: pop esi
        R.ebp = (R.pop()) | 0; // 7f8d4f: pop ebp
        R.eax = (0x1) | 0; // 7f8d50: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7f8d55: pop ebx
        /* fs */ // 7f8d56: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 7f8d5d: add esp, 0x2c
        return R.ret(2); // 7f8d60: ret 8
      default: throw new Error(`f_7f8c00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
