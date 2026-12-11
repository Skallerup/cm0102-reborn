// 0x8e3db0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7a7eb0=1c, 8cca10=2tc, 8d1da0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e3db0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e3db0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8e3db0:
        R.eax = (0) | 0; // 8e3db0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8e3db6: push -1
        R.push(0x96482b); // 8e3db8: push 0x96482b
        R.push((R.eax >>> 0)); // 8e3dbd: push eax
        /* fs */ // 8e3dbe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x130, 32)) | 0; // 8e3dc5: sub esp, 0x130
        R.push((R.ebx >>> 0)); // 8e3dcb: push ebx
        R.push((R.ebp >>> 0)); // 8e3dcc: push ebp
        R.push((R.esi >>> 0)); // 8e3dcd: push esi
        R.esi = (R.m.u32(((R.esp + 0x14c) | 0) >>> 0)) | 0; // 8e3dce: mov esi, dword ptr [esp + 0x14c]
        R.push((R.edi >>> 0)); // 8e3dd5: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8e3dd6: mov edi, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8e3dd8: test esi, esi
        if (R.zf) { pc = 0x8e3f66; continue; } // 8e3dda: je 0x8e3f66
        pc = 0x8e3de0; continue;
      case 0x8e3de0:
        R.ebp = (R.m.u32(((R.esp + 0x154) | 0) >>> 0)) | 0; // 8e3de0: mov ebp, dword ptr [esp + 0x154]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8e3de7: test ebp, ebp
        if (R.zf) { pc = 0x8e3f66; continue; } // 8e3de9: je 0x8e3f66
        pc = 0x8e3def; continue;
      case 0x8e3def:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e3def: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e3df5: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e3df6: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e3dfb: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e3dfd: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e3f66; continue; } // 8e3e02: je 0x8e3f66
        pc = 0x8e3e08; continue;
      case 0x8e3e08:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e3e08: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e3e0b: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e3e11: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e3e13: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8e3e16: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e3e19: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8e3e1b: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e3e1e: test eax, eax
        if (R.zf) { pc = 0x8e3f66; continue; } // 8e3e20: je 0x8e3f66
        pc = 0x8e3e26; continue;
      case 0x8e3e26:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 8e3e26: mov ecx, dword ptr [0xb7434c]
        R.push((R.esi >>> 0)); // 8e3e2c: push esi
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 8e3e2d: call 0x7a7eb0
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8e3e32: cmp al, 1
        if (R.zf) { pc = 0x8e3f66; continue; } // 8e3e34: je 0x8e3f66
        pc = 0x8e3e3a; continue;
      case 0x8e3e3a:
        R.push(0x0); // 8e3e3a: push 0
        R.push((R.esi >>> 0)); // 8e3e3c: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8e3e3d: mov ecx, edi
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 8e3e3f: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e3e44: test eax, eax
        if (!R.zf) { pc = 0x8e3f66; continue; } // 8e3e46: jne 0x8e3f66
        pc = 0x8e3e4c; continue;
      case 0x8e3e4c:
        R.eax = (((R.esp + 0xf0) | 0)) | 0; // 8e3e4c: lea eax, [esp + 0xf0]
        R.push(0x14); // 8e3e53: push 0x14
        R.push((R.eax >>> 0)); // 8e3e55: push eax
        R.push(0xa); // 8e3e56: push 0xa
        R.push((R.esi >>> 0)); // 8e3e58: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8e3e59: mov ecx, edi
        R.call(0x8d1da0, { n: 4, thisEcx: true, calleeClean: true }); // 8e3e5b: call 0x8d1da0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8e3e60: mov bl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e3e62: test bl, bl
        if (R.zf) { pc = 0x8e3f66; continue; } // 8e3e64: je 0x8e3f66
        pc = 0x8e3e6a; continue;
      case 0x8e3e6a:
        R.push(0x0); // 8e3e6a: push 0
        R.push(0xfbf); // 8e3e6c: push 0xfbf
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e3e71: lea ecx, [esp + 0x18]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8e3e75: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e3e7a: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x148) | 0) >>> 0, 0x0); // 8e3e7c: mov dword ptr [esp + 0x148], 0
        R.push((R.ecx >>> 0)); // 8e3e87: push ecx
        R.push(0x0); // 8e3e88: push 0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e3e8a: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e3e8e: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e3e93: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e3e96: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8e3e9a: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8e3e9d: push eax
        R.push(0x1); // 8e3e9e: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e3ea0: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8e3ea5: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e3ea8: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e3eab: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8e3eaf: push edx
        R.push(0x2); // 8e3eb0: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e3eb2: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8e3eb7: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8e3eba: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8e3ebd: push ecx
        R.push(0x3); // 8e3ebe: push 3
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e3ec0: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e3ec4: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e3ec9: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e3ecf: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e3ed0: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e3ed5: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e3ed7: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e3ef6; continue; } // 8e3edc: je 0x8e3ef6
        pc = 0x8e3ede; continue;
      case 0x8e3ede:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e3ede: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e3ee1: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e3ee7: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e3eea: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e3eed: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e3eef: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e3ef1: lea eax, [ecx + edx*4]
        pc = 0x8e3ef8; continue; // 8e3ef4: jmp 0x8e3ef8
      case 0x8e3ef6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e3ef6: xor eax, eax
        pc = 0x8e3ef8; continue;
      case 0x8e3ef8:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e3ef8: mov edx, dword ptr [eax]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e3efa: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8e3efe: push edx
        R.push(0x4); // 8e3eff: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e3f01: call 0x785790
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8e3f06: mov eax, dword ptr [ebp]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e3f09: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8e3f0d: push eax
        R.push(0x5); // 8e3f0e: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e3f10: call 0x785790
        R.ecx = (((R.m.u8(((R.esp + 0x158) | 0) >>> 0)) << 24 >> 24)) | 0; // 8e3f15: movsx ecx, byte ptr [esp + 0x158]
        R.push((R.ecx >>> 0)); // 8e3f1d: push ecx
        R.push(0x6); // 8e3f1e: push 6
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e3f20: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e3f24: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x15c) | 0) >>> 0)) | 0; // 8e3f29: mov edx, dword ptr [esp + 0x15c]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e3f30: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x21) | 0) >>> 0)) | 0; // 8e3f34: mov eax, dword ptr [edx + 0x21]
        R.push((R.eax >>> 0)); // 8e3f37: push eax
        R.push(0x7); // 8e3f38: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e3f3a: call 0x785790
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e3f3f: test bl, bl
        if (R.cLE) { pc = 0x8e3f66; continue; } // 8e3f41: jle 0x8e3f66
        pc = 0x8e3f43; continue;
      case 0x8e3f43:
        R.esi = (((R.esp + 0xf0) | 0)) | 0; // 8e3f43: lea esi, [esp + 0xf0]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e3f4a: movsx edi, bl
        pc = 0x8e3f4d; continue;
      case 0x8e3f4d:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e3f4d: mov ecx, dword ptr [esi]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 8e3f4f: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 8e3f53: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e3f54: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 8e3f5a: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8e3f5b: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8e3f60: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8e3f63: dec edi
        if (!R.zf) { pc = 0x8e3f4d; continue; } // 8e3f64: jne 0x8e3f4d
        pc = 0x8e3f66; continue;
      case 0x8e3f66:
        R.ecx = (R.m.u32(((R.esp + 0x140) | 0) >>> 0)) | 0; // 8e3f66: mov ecx, dword ptr [esp + 0x140]
        R.edi = (R.pop()) | 0; // 8e3f6d: pop edi
        R.esi = (R.pop()) | 0; // 8e3f6e: pop esi
        R.ebp = (R.pop()) | 0; // 8e3f6f: pop ebp
        R.ebx = (R.pop()) | 0; // 8e3f70: pop ebx
        /* fs */ // 8e3f71: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x13c, 32)) | 0; // 8e3f78: add esp, 0x13c
        return R.ret(4); // 8e3f7e: ret 0x10
      default: throw new Error(`f_8e3db0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
