// 0x859e20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 540a50=3, 541f90=3, 7875e0=1c, 859fe0=2tc, 85a760=2c, 85a850=3c, 85aec0=1c, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_859e20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x859e20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x859e20:
        R.esp = (R.sub((R.esp >>> 0), 0xd8, 32)) | 0; // 859e20: sub esp, 0xd8
        R.sub(R.m.u16(((0xae2c92) | 0) >>> 0), 0x7ce, 16); // 859e26: cmp word ptr [0xae2c92], 0x7ce
        R.push((R.ebp >>> 0)); // 859e2f: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 859e30: mov ebp, ecx
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 859e32: mov dword ptr [esp + 8], ebp
        if (!R.zf) { pc = 0x859e43; continue; } // 859e36: jne 0x859e43
        pc = 0x859e38; continue;
      case 0x859e38:
        R.m.w32(((R.esp + 0xe4) | 0) >>> 0, 0x1); // 859e38: mov dword ptr [esp + 0xe4], 1
        pc = 0x859e43; continue;
      case 0x859e43:
        R.ecx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 859e43: mov ecx, dword ptr [esp + 0xe0]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 859e4a: lea edx, [esp + 4]
        R.push(0x0); // 859e4e: push 0
        R.push((R.edx >>> 0)); // 859e50: push edx
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 859e51: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x58) | 0) >>> 0)); // 859e53: call dword ptr [eax + 0x58]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 859e56: test ax, ax
        if (R.cLE) { pc = 0x859fb6; continue; } // 859e59: jle 0x859fb6
        pc = 0x859e5f; continue;
      case 0x859e5f:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 859e5f: movsx eax, ax
        R.push((R.ebx >>> 0)); // 859e62: push ebx
        R.push((R.esi >>> 0)); // 859e63: push esi
        R.push((R.edi >>> 0)); // 859e64: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 859e65: xor edi, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 859e67: mov dword ptr [esp + 0x18], eax
        pc = 0x859e6b; continue;
      case 0x859e6b:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 859e6b: mov edx, dword ptr [esp + 0x10]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 859e6f: lea ecx, [esp + 0x1c]
        R.push(0x1); // 859e73: push 1
        R.push((R.ecx >>> 0)); // 859e75: push ecx
        R.eax = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 859e76: mov eax, dword ptr [edi + edx]
        R.push((R.eax >>> 0)); // 859e79: push eax
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 859e7a: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 859e7f: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859e82: test eax, eax
        if (R.zf) { pc = 0x859e92; continue; } // 859e84: je 0x859e92
        pc = 0x859e86; continue;
      case 0x859e86:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 859e86: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859e8a: test eax, eax
        if (R.zf) { pc = 0x859fa1; continue; } // 859e8c: je 0x859fa1
        pc = 0x859e92; continue;
      case 0x859e92:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 859e92: mov edx, dword ptr [esp + 0x10]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 859e96: lea ecx, [esp + 0x20]
        R.push(0x0); // 859e9a: push 0
        R.push((R.ecx >>> 0)); // 859e9c: push ecx
        R.eax = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 859e9d: mov eax, dword ptr [edi + edx]
        R.push((R.eax >>> 0)); // 859ea0: push eax
        R.call(0x541f90, { n: 3, thisEcx: false, calleeClean: false }); // 859ea1: call 0x541f90
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 859ea6: mov ecx, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 859eaa: add esp, 0xc
        R.edx = (R.m.u32(((R.edi + R.ecx) | 0) >>> 0)) | 0; // 859ead: mov edx, dword ptr [edi + ecx]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 859eb0: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 859eb6: push edx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 859eb7: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859ebc: test eax, eax
        if (R.zf) { pc = 0x859f34; continue; } // 859ebe: je 0x859f34
        pc = 0x859ec0; continue;
      case 0x859ec0:
        R.eax = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 859ec0: mov eax, dword ptr [esp + 0xf4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859ec7: test eax, eax
        if (!R.zf) { pc = 0x859f34; continue; } // 859ec9: jne 0x859f34
        pc = 0x859ecb; continue;
      case 0x859ecb:
        R.ebx = (((R.esp + 0x20) | 0)) | 0; // 859ecb: lea ebx, [esp + 0x20]
        R.ebp = (0x32) | 0; // 859ecf: mov ebp, 0x32
        pc = 0x859ed4; continue;
      case 0x859ed4:
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 859ed4: mov esi, dword ptr [ebx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 859ed6: test esi, esi
        if (R.zf) { pc = 0x859f17; continue; } // 859ed8: je 0x859f17
        pc = 0x859eda; continue;
      case 0x859eda:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 859eda: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 859ede: mov ecx, dword ptr [edi + eax]
        R.push((R.ecx >>> 0)); // 859ee1: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 859ee2: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 859ee6: push esi
        R.call(0x85a760, { n: 2, thisEcx: false, calleeClean: true }); // 859ee7: call 0x85a760
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 859eec: test al, al
        if (!R.cL) { pc = 0x859f17; continue; } // 859eee: jge 0x859f17
        pc = 0x859ef0; continue;
      case 0x859ef0:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 859ef0: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 859ef4: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 859ef8: mov eax, dword ptr [edi + edx]
        R.push((R.eax >>> 0)); // 859efb: push eax
        R.push((R.esi >>> 0)); // 859efc: push esi
        R.call(0x85a760, { n: 2, thisEcx: false, calleeClean: true }); // 859efd: call 0x85a760
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 859f02: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 859f06: neg al
        R.edx = (R.m.u32(((R.edi + R.ecx) | 0) >>> 0)) | 0; // 859f08: mov edx, dword ptr [edi + ecx]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 859f0b: mov ecx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 859f0f: push eax
        R.push((R.edx >>> 0)); // 859f10: push edx
        R.push((R.esi >>> 0)); // 859f11: push esi
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 859f12: call 0x85a850
        pc = 0x859f17; continue;
      case 0x859f17:
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 859f17: add ebx, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 859f1a: dec ebp
        if (!R.zf) { pc = 0x859ed4; continue; } // 859f1b: jne 0x859ed4
        pc = 0x859f1d; continue;
      case 0x859f1d:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 859f1d: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 859f21: mov ecx, dword ptr [edi + eax]
        R.push((R.ecx >>> 0)); // 859f24: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 859f25: mov ecx, dword ptr [esp + 0x18]
        R.call(0x85aec0, { n: 1, thisEcx: false, calleeClean: true }); // 859f29: call 0x85aec0
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 859f2e: mov ebp, dword ptr [esp + 0x14]
        pc = 0x859fa1; continue; // 859f32: jmp 0x859fa1
      case 0x859f34:
        R.eax = (R.m.u32(((R.esp + 0xf0) | 0) >>> 0)) | 0; // 859f34: mov eax, dword ptr [esp + 0xf0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859f3b: test eax, eax
        if (R.zf) { pc = 0x859f90; continue; } // 859f3d: je 0x859f90
        pc = 0x859f3f; continue;
      case 0x859f3f:
        R.esi = (((R.esp + 0x20) | 0)) | 0; // 859f3f: lea esi, [esp + 0x20]
        R.ebx = (0x32) | 0; // 859f43: mov ebx, 0x32
        pc = 0x859f48; continue;
      case 0x859f48:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 859f48: mov ecx, dword ptr [esi]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 859f4a: test ecx, ecx
        if (R.zf) { pc = 0x859f8a; continue; } // 859f4c: je 0x859f8a
        pc = 0x859f4e; continue;
      case 0x859f4e:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 859f4e: mov edx, dword ptr [ecx]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 859f50: mov eax, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 859f55: cmp edx, eax
        if (!R.cL) { pc = 0x859f8a; continue; } // 859f57: jge 0x859f8a
        pc = 0x859f59; continue;
      case 0x859f59:
        R.eax = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 859f59: mov eax, dword ptr [ecx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859f5c: test eax, eax
        if (R.zf) { pc = 0x859f8a; continue; } // 859f5e: je 0x859f8a
        pc = 0x859f60; continue;
      case 0x859f60:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 859f60: mov al, byte ptr [eax + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 859f63: test al, al
        if (!R.cL) { pc = 0x859f6b; continue; } // 859f65: jge 0x859f6b
        pc = 0x859f67; continue;
      case 0x859f67:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 859f67: xor eax, eax
        pc = 0x859f79; continue; // 859f69: jmp 0x859f79
      case 0x859f6b:
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 859f6b: cmp al, 0x32
        if (R.cLE) { pc = 0x859f76; continue; } // 859f6d: jle 0x859f76
        pc = 0x859f6f; continue;
      case 0x859f6f:
        R.eax = (0x32) | 0; // 859f6f: mov eax, 0x32
        pc = 0x859f79; continue; // 859f74: jmp 0x859f79
      case 0x859f76:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 859f76: movsx eax, al
        pc = 0x859f79; continue;
      case 0x859f79:
        R.push((R.eax >>> 0)); // 859f79: push eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 859f7a: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 859f7e: mov edx, dword ptr [edi + eax]
        R.push((R.edx >>> 0)); // 859f81: push edx
        R.push((R.ecx >>> 0)); // 859f82: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 859f83: mov ecx, ebp
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 859f85: call 0x85a850
        pc = 0x859f8a; continue;
      case 0x859f8a:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 859f8a: add esi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 859f8d: dec ebx
        if (!R.zf) { pc = 0x859f48; continue; } // 859f8e: jne 0x859f48
        pc = 0x859f90; continue;
      case 0x859f90:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 859f90: mov eax, dword ptr [esp + 0x10]
        R.push(0x1); // 859f94: push 1
        R.ecx = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 859f96: mov ecx, dword ptr [edi + eax]
        R.push((R.ecx >>> 0)); // 859f99: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 859f9a: mov ecx, ebp
        R.call(0x859fe0, { n: 2, thisEcx: true, calleeClean: true }); // 859f9c: call 0x859fe0
        pc = 0x859fa1; continue;
      case 0x859fa1:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 859fa1: mov eax, dword ptr [esp + 0x18]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 859fa5: add edi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 859fa8: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 859fa9: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x859e6b; continue; } // 859fad: jne 0x859e6b
        pc = 0x859fb3; continue;
      case 0x859fb3:
        R.edi = (R.pop()) | 0; // 859fb3: pop edi
        R.esi = (R.pop()) | 0; // 859fb4: pop esi
        R.ebx = (R.pop()) | 0; // 859fb5: pop ebx
        pc = 0x859fb6; continue;
      case 0x859fb6:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 859fb6: mov eax, dword ptr [esp + 4]
        R.ebp = (R.pop()) | 0; // 859fba: pop ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859fbb: test eax, eax
        if (R.zf) { pc = 0x859fc8; continue; } // 859fbd: je 0x859fc8
        pc = 0x859fbf; continue;
      case 0x859fbf:
        R.push((R.eax >>> 0)); // 859fbf: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 859fc0: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 859fc5: add esp, 4
        pc = 0x859fc8; continue;
      case 0x859fc8:
        R.esp = (R.add((R.esp >>> 0), 0xd8, 32)) | 0; // 859fc8: add esp, 0xd8
        return R.ret(3); // 859fce: ret 0xc
      default: throw new Error(`f_859e20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
