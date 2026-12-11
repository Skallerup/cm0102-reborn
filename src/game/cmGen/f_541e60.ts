// 0x541e60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53c190=5, 540a50=3, 541f90=0, 945333=7
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_541e60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x541e60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x541e60:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 541e60: mov eax, dword ptr [0xae235c]
        R.esp = (R.sub((R.esp >>> 0), 0x198, 32)) | 0; // 541e65: sub esp, 0x198
        R.push((R.ebp >>> 0)); // 541e6b: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 541e6c: xor ebp, ebp
        R.push((R.edi >>> 0)); // 541e6e: push edi
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 541e6f: mov edi, dword ptr [0xae23b4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 541e75: test eax, eax
        if (R.cLE) { pc = 0x541f82; continue; } // 541e77: jle 0x541f82
        pc = 0x541e7d; continue;
      case 0x541e7d:
        R.push((R.ebx >>> 0)); // 541e7d: push ebx
        R.push((R.esi >>> 0)); // 541e7e: push esi
        pc = 0x541e7f; continue;
      case 0x541e7f:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 541e7f: lea eax, [esp + 0x14]
        R.push(0x0); // 541e83: push 0
        R.push((R.eax >>> 0)); // 541e85: push eax
        R.push((R.edi >>> 0)); // 541e86: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 541e87: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 541e8c: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 541e8f: test eax, eax
        if (R.zf) { pc = 0x541f65; continue; } // 541e91: je 0x541f65
        pc = 0x541e97; continue;
      case 0x541e97:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 541e97: mov ecx, dword ptr [eax + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 541e9a: test ecx, ecx
        if (R.zf) { pc = 0x541f65; continue; } // 541e9c: je 0x541f65
        pc = 0x541ea2; continue;
      case 0x541ea2:
        R.m.w8(((R.edi + 0x244) | 0) >>> 0, 0x1); // 541ea2: mov byte ptr [edi + 0x244], 1
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 541ea9: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 541ead: test eax, eax
        if (R.zf) { pc = 0x541f6c; continue; } // 541eaf: je 0x541f6c
        pc = 0x541eb5; continue;
      case 0x541eb5:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 541eb5: lea ecx, [esp + 0x18]
        R.push(0x1); // 541eb9: push 1
        R.push((R.ecx >>> 0)); // 541ebb: push ecx
        R.push((R.edi >>> 0)); // 541ebc: push edi
        R.call(0x541f90, { n: 0, thisEcx: false, calleeClean: false }); // 541ebd: call 0x541f90
        R.push(0x5402f0); // 541ec2: push 0x5402f0
        R.push(0x4); // 541ec7: push 4
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 541ec9: lea edx, [esp + 0x2c]
        R.push(0x64); // 541ecd: push 0x64
        R.push((R.edx >>> 0)); // 541ecf: push edx
        R.call(0x945333, { n: 7, thisEcx: false, calleeClean: false }); // 541ed0: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 541ed5: add esp, 0x1c
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 541ed8: xor bl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 541eda: xor dl, dl
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 541edc: lea ecx, [esp + 0x18]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 541ee0: mov byte ptr [esp + 0x13], dl
        R.esi = (0x64) | 0; // 541ee4: mov esi, 0x64
        pc = 0x541ee9; continue;
      case 0x541ee9:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 541ee9: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 541eeb: test eax, eax
        if (R.zf) { pc = 0x541f00; continue; } // 541eed: je 0x541f00
        pc = 0x541eef; continue;
      case 0x541eef:
        R.eax = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 541eef: mov eax, dword ptr [eax + 0x61]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 541ef2: inc bl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 541ef4: test eax, eax
        if (R.zf) { pc = 0x541f00; continue; } // 541ef6: je 0x541f00
        pc = 0x541ef8; continue;
      case 0x541ef8:
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0xf, 8); // 541ef8: cmp byte ptr [eax + 0xf], 0xf
        if (R.cL) { pc = 0x541f00; continue; } // 541efc: jl 0x541f00
        pc = 0x541efe; continue;
      case 0x541efe:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 541efe: inc dl
        pc = 0x541f00; continue;
      case 0x541f00:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 541f00: add ecx, 4
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 541f03: dec esi
        if (!R.zf) { pc = 0x541ee9; continue; } // 541f04: jne 0x541ee9
        pc = 0x541f06; continue;
      case 0x541f06:
        R.sub(((R.ebx >>> 0) & 0xff), 0x30, 8); // 541f06: cmp bl, 0x30
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 541f09: mov byte ptr [esp + 0x13], dl
        if (R.cLE) { pc = 0x541f6c; continue; } // 541f0d: jle 0x541f6c
        pc = 0x541f0f; continue;
      case 0x541f0f:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x63); // 541f0f: mov byte ptr [esp + 0x12], 0x63
        pc = 0x541f14; continue;
      case 0x541f14:
        R.sub(((R.ebx >>> 0) & 0xff), 0x30, 8); // 541f14: cmp bl, 0x30
        if (R.cLE) { pc = 0x541f6c; continue; } // 541f17: jle 0x541f6c
        pc = 0x541f19; continue;
      case 0x541f19:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 541f19: movsx eax, byte ptr [esp + 0x12]
        R.eax = (R.m.u32(((R.esp + R.eax * 4 + 0x18) | 0) >>> 0)) | 0; // 541f1e: mov eax, dword ptr [esp + eax*4 + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 541f22: test eax, eax
        if (R.zf) { pc = 0x541f57; continue; } // 541f24: je 0x541f57
        pc = 0x541f26; continue;
      case 0x541f26:
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 541f26: mov ecx, dword ptr [eax + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 541f29: test ecx, ecx
        if (R.zf) { pc = 0x541f3e; continue; } // 541f2b: je 0x541f3e
        pc = 0x541f2d; continue;
      case 0x541f2d:
        R.sub(R.m.u8(((R.ecx + 0xf) | 0) >>> 0), 0xf, 8); // 541f2d: cmp byte ptr [ecx + 0xf], 0xf
        if (R.cL) { pc = 0x541f3e; continue; } // 541f31: jl 0x541f3e
        pc = 0x541f33; continue;
      case 0x541f33:
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 541f33: cmp dl, 3
        if (R.cL) { pc = 0x541f57; continue; } // 541f36: jl 0x541f57
        pc = 0x541f38; continue;
      case 0x541f38:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 541f38: dec dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 541f3a: mov byte ptr [esp + 0x13], dl
        pc = 0x541f3e; continue;
      case 0x541f3e:
        R.ecx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 541f3e: mov ecx, dword ptr [eax + 0x39]
        R.push(0x0); // 541f41: push 0
        R.push(0x1); // 541f43: push 1
        R.push(0x0); // 541f45: push 0
        R.push((R.eax >>> 0)); // 541f47: push eax
        R.push((R.ecx >>> 0)); // 541f48: push ecx
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 541f49: call 0x53c190
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 541f4e: mov dl, byte ptr [esp + 0x27]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 541f52: add esp, 0x14
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 541f55: dec bl
        pc = 0x541f57; continue;
      case 0x541f57:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 541f57: mov al, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 541f5b: dec al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 541f5d: mov byte ptr [esp + 0x12], al
        if (!R.sf) { pc = 0x541f14; continue; } // 541f61: jns 0x541f14
        pc = 0x541f63; continue;
      case 0x541f63:
        pc = 0x541f6c; continue; // 541f63: jmp 0x541f6c
      case 0x541f65:
        R.m.w8(((R.edi + 0x244) | 0) >>> 0, 0x0); // 541f65: mov byte ptr [edi + 0x244], 0
        pc = 0x541f6c; continue;
      case 0x541f6c:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 541f6c: mov eax, dword ptr [0xae235c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 541f71: inc ebp
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 541f72: add edi, 0x245
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 541f78: cmp ebp, eax
        if (R.cL) { pc = 0x541e7f; continue; } // 541f7a: jl 0x541e7f
        pc = 0x541f80; continue;
      case 0x541f80:
        R.esi = (R.pop()) | 0; // 541f80: pop esi
        R.ebx = (R.pop()) | 0; // 541f81: pop ebx
        pc = 0x541f82; continue;
      case 0x541f82:
        R.edi = (R.pop()) | 0; // 541f82: pop edi
        R.ebp = (R.pop()) | 0; // 541f83: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x198, 32)) | 0; // 541f84: add esp, 0x198
        return R.ret(0); // 541f8a: ret 
      default: throw new Error(`f_541e60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
