// 0x7f8ee0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 945333=4, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7f8ee0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7f8ee0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7f8ee0:
        R.esp = (R.sub((R.esp >>> 0), 0x1c, 32)) | 0; // 7f8ee0: sub esp, 0x1c
        R.push((R.ebx >>> 0)); // 7f8ee3: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 7f8ee4: mov ebx, ecx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7f8ee6: lea ecx, [esp + 0x14]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7f8eea: call 0x54a110
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7f8eef: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f8ef3: test eax, eax
        if (!R.zf) { pc = 0x7f8f1d; continue; } // 7f8ef5: jne 0x7f8f1d
        pc = 0x7f8ef7; continue;
      case 0x7f8ef7:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7f8ef7: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7f8efe: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7f8f01: shl eax, 8
        R.eax = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 7f8f04: mov eax, dword ptr [eax + 0xb74c26]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f8f0a: test eax, eax
        if (R.zf) { pc = 0x7f8fe1; continue; } // 7f8f0c: je 0x7f8fe1
        pc = 0x7f8f12; continue;
      case 0x7f8f12:
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7f8f12: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f8f15: test eax, eax
        if (R.zf) { pc = 0x7f8fe1; continue; } // 7f8f17: je 0x7f8fe1
        pc = 0x7f8f1d; continue;
      case 0x7f8f1d:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7f8f1d: mov ecx, dword ptr [esp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7f8f21: test ecx, ecx
        if (R.zf) { pc = 0x7f8fe1; continue; } // 7f8f23: je 0x7f8fe1
        pc = 0x7f8f29; continue;
      case 0x7f8f29:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7f8f29: mov ecx, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f8f2b: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7f8f2d: mov dword ptr [esp + 0x10], ecx
        if (R.zf) { pc = 0x7f8f3b; continue; } // 7f8f31: je 0x7f8f3b
        pc = 0x7f8f33; continue;
      case 0x7f8f33:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7f8f33: mov edx, dword ptr [eax]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 7f8f35: mov dword ptr [esp + 0xc], edx
        pc = 0x7f8f43; continue; // 7f8f39: jmp 0x7f8f43
      case 0x7f8f3b:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0xffffffff); // 7f8f3b: mov dword ptr [esp + 0xc], 0xffffffff
        pc = 0x7f8f43; continue;
      case 0x7f8f43:
        R.eax = (R.m.u32(((R.ebx + 0x64) | 0) >>> 0)) | 0; // 7f8f43: mov eax, dword ptr [ebx + 0x64]
        R.ecx = (R.m.u32(((R.ebx + 0x5c) | 0) >>> 0)) | 0; // 7f8f46: mov ecx, dword ptr [ebx + 0x5c]
        R.push(0x7fc270); // 7f8f49: push 0x7fc270
        R.push(0x11); // 7f8f4e: push 0x11
        R.push((R.eax >>> 0)); // 7f8f50: push eax
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 7f8f51: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 7f8f55: push ecx
        R.push((R.edx >>> 0)); // 7f8f56: push edx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 7f8f57: call 0x946464
        R.ecx = ((R.eax >>> 0)) | 0; // 7f8f5c: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7f8f5e: add esp, 0x14
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7f8f61: test ecx, ecx
        if (R.zf) { pc = 0x7f8fe1; continue; } // 7f8f63: je 0x7f8fe1
        pc = 0x7f8f65; continue;
      case 0x7f8f65:
        R.push((R.ebp >>> 0)); // 7f8f65: push ebp
        R.push((R.edi >>> 0)); // 7f8f66: push edi
        R.edi = (R.m.u32(((R.ebx + 0x5c) | 0) >>> 0)) | 0; // 7f8f67: mov edi, dword ptr [ebx + 0x5c]
        R.eax = (0xf0f0f0f1) | 0; // 7f8f6a: mov eax, 0xf0f0f0f1
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 7f8f6f: sub ecx, edi
        { const p = BigInt(R.eax >>> 0) * BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 7f8f71: mul ecx
        R.eax = (R.m.u32(((R.ebx + 0x64) | 0) >>> 0)) | 0; // 7f8f73: mov eax, dword ptr [ebx + 0x64]
        R.ebp = ((R.edx >>> 0)) | 0; // 7f8f76: mov ebp, edx
        R.ebp = (R.shr((R.ebp >>> 0), 0x4, 32)) | 0; // 7f8f78: shr ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7f8f7b: dec eax
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 7f8f7c: cmp ebp, eax
        if (!R.cL) { pc = 0x7f8fc2; continue; } // 7f8f7e: jge 0x7f8fc2
        pc = 0x7f8f80; continue;
      case 0x7f8f80:
        R.push((R.esi >>> 0)); // 7f8f80: push esi
        R.esi = ((R.ebp >>> 0)) | 0; // 7f8f81: mov esi, ebp
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 7f8f83: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 7f8f86: add esi, ebp
        pc = 0x7f8f88; continue;
      case 0x7f8f88:
        R.edi = (R.m.u32(((R.ebx + 0x5c) | 0) >>> 0)) | 0; // 7f8f88: mov edi, dword ptr [ebx + 0x5c]
        R.ecx = (R.m.u32(((R.esi + R.edi + 0x11) | 0) >>> 0)) | 0; // 7f8f8b: mov ecx, dword ptr [esi + edi + 0x11]
        R.eax = (((R.esi + R.edi + 0x19) | 0)) | 0; // 7f8f8f: lea eax, [esi + edi + 0x19]
        R.m.w32(((R.esi + R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 7f8f93: mov dword ptr [esi + edi], ecx
        R.edx = (R.m.u32(((R.esi + R.edi + 0x15) | 0) >>> 0)) | 0; // 7f8f96: mov edx, dword ptr [esi + edi + 0x15]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7f8f9a: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7f8f9e: push eax
        R.push((R.ecx >>> 0)); // 7f8f9f: push ecx
        R.ecx = (((R.esi + R.edi + 0x8) | 0)) | 0; // 7f8fa0: lea ecx, [esi + edi + 8]
        R.m.w32(((R.esi + R.edi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 7f8fa4: mov dword ptr [esi + edi + 4], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7f8fa8: call 0x417c10
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.edi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f8fad: mov dl, byte ptr [esi + edi + 0x21]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 7f8fb1: inc ebp
        R.m.w8(((R.esi + R.edi + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7f8fb2: mov byte ptr [esi + edi + 0x10], dl
        R.eax = (R.m.u32(((R.ebx + 0x64) | 0) >>> 0)) | 0; // 7f8fb6: mov eax, dword ptr [ebx + 0x64]
        R.esi = (R.add((R.esi >>> 0), 0x11, 32)) | 0; // 7f8fb9: add esi, 0x11
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7f8fbc: dec eax
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 7f8fbd: cmp ebp, eax
        if (R.cL) { pc = 0x7f8f88; continue; } // 7f8fbf: jl 0x7f8f88
        pc = 0x7f8fc1; continue;
      case 0x7f8fc1:
        R.esi = (R.pop()) | 0; // 7f8fc1: pop esi
        pc = 0x7f8fc2; continue;
      case 0x7f8fc2:
        R.eax = (R.m.u32(((R.ebx + 0x64) | 0) >>> 0)) | 0; // 7f8fc2: mov eax, dword ptr [ebx + 0x64]
        R.edi = (R.pop()) | 0; // 7f8fc5: pop edi
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7f8fc6: dec eax
        R.ebp = (R.pop()) | 0; // 7f8fc7: pop ebp
        R.m.w32(((R.ebx + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 7f8fc8: mov dword ptr [ebx + 0x64], eax
        if (R.zf) { pc = 0x7f8fe1; continue; } // 7f8fcb: je 0x7f8fe1
        pc = 0x7f8fcd; continue;
      case 0x7f8fcd:
        R.ecx = (R.m.u32(((R.ebx + 0x5c) | 0) >>> 0)) | 0; // 7f8fcd: mov ecx, dword ptr [ebx + 0x5c]
        R.push(0x7fc270); // 7f8fd0: push 0x7fc270
        R.push(0x11); // 7f8fd5: push 0x11
        R.push((R.eax >>> 0)); // 7f8fd7: push eax
        R.push((R.ecx >>> 0)); // 7f8fd8: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 7f8fd9: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7f8fde: add esp, 0x10
        pc = 0x7f8fe1; continue;
      case 0x7f8fe1:
        R.ebx = (R.pop()) | 0; // 7f8fe1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 7f8fe2: add esp, 0x1c
        return R.ret(2); // 7f8fe5: ret 8
      default: throw new Error(`f_7f8ee0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
