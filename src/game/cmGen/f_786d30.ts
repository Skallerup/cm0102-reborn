// 0x786d30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_786d30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x786d30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x786d30:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 786d30: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 786d36: push ebx
        R.push((R.ebp >>> 0)); // 786d37: push ebp
        R.push((R.esi >>> 0)); // 786d38: push esi
        R.push((R.edi >>> 0)); // 786d39: push edi
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 786d3a: mov edi, dword ptr [esp + 0x214]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 786d41: xor ebx, ebx
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 786d43: cmp edi, ebx
        R.esi = ((R.ecx >>> 0)) | 0; // 786d45: mov esi, ecx
        if (!R.zf) { pc = 0x786d7c; continue; } // 786d47: jne 0x786d7c
        pc = 0x786d49; continue;
      case 0x786d49:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 786d49: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 786d4d: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 786d54: push eax
        R.push((R.ecx >>> 0)); // 786d55: push ecx
        R.push((R.ebx >>> 0)); // 786d56: push ebx
        R.push((R.ebx >>> 0)); // 786d57: push ebx
        R.push(0xa693ec); // 786d58: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 786d5d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786d62: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 786d65: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 786d69: lea eax, [esp + 0x110]
        R.push(0x22b1); // 786d70: push 0x22b1
        R.push((R.edx >>> 0)); // 786d75: push edx
        R.push((R.eax >>> 0)); // 786d76: push eax
        pc = 0x786f97; continue; // 786d77: jmp 0x786f97
      case 0x786d7c:
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 786d7c: mov edx, dword ptr [esp + 0x218]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 786d83: cmp edx, ebx
        if (!R.zf) { pc = 0x786db9; continue; } // 786d85: jne 0x786db9
        pc = 0x786d87; continue;
      case 0x786d87:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 786d87: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 786d8e: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 786d92: push ecx
        R.push((R.edx >>> 0)); // 786d93: push edx
        R.push((R.ebx >>> 0)); // 786d94: push ebx
        R.push((R.ebx >>> 0)); // 786d95: push ebx
        R.push(0xa693ec); // 786d96: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 786d9b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786da0: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 786da3: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 786daa: lea ecx, [esp + 0x10]
        R.push(0x22b9); // 786dae: push 0x22b9
        R.push((R.eax >>> 0)); // 786db3: push eax
        pc = 0x786f96; continue; // 786db4: jmp 0x786f96
      case 0x786db9:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 786db9: mov ecx, dword ptr [esp + 0x21c]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 786dc0: cmp ecx, ebx
        if (R.cL) { pc = 0x786f69; continue; } // 786dc2: jl 0x786f69
        pc = 0x786dc8; continue;
      case 0x786dc8:
        R.sub((R.ecx >>> 0), 0x32, 32); // 786dc8: cmp ecx, 0x32
        if (!R.cL) { pc = 0x786f69; continue; } // 786dcb: jge 0x786f69
        pc = 0x786dd1; continue;
      case 0x786dd1:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 786dd1: mov eax, dword ptr [esp + 0x224]
        R.ebp = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 786dd8: mov ebp, dword ptr [esp + 0x220]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 786ddf: cmp eax, ebx
        if (R.zf) { pc = 0x786dff; continue; } // 786de1: je 0x786dff
        pc = 0x786de3; continue;
      case 0x786de3:
        R.sub(R.m.u32(((R.eax + 0xd6) | 0) >>> 0), (R.edx >>> 0), 32); // 786de3: cmp dword ptr [eax + 0xd6], edx
        if (!R.zf) { pc = 0x786ea6; continue; } // 786de9: jne 0x786ea6
        pc = 0x786def; continue;
      case 0x786def:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 786def: cmp cl, bl
        if (R.cL) { pc = 0x786e45; continue; } // 786df1: jl 0x786e45
        pc = 0x786df3; continue;
      case 0x786df3:
        R.sub(((R.ecx >>> 0) & 0xff), 0x32, 8); // 786df3: cmp cl, 0x32
        if (!R.cL) { pc = 0x786e45; continue; } // 786df6: jge 0x786e45
        pc = 0x786df8; continue;
      case 0x786df8:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 786df8: movsx edx, cl
        R.m.w32(((R.eax + R.edx * 4 + 0x5) | 0) >>> 0, (R.ebp >>> 0)); // 786dfb: mov dword ptr [eax + edx*4 + 5], ebp
        pc = 0x786dff; continue;
      case 0x786dff:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 786dff: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 786e01: mov edx, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 786e07: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 786e09: add eax, 0x10
        if (!R.sf) { pc = 0x786ed8; continue; } // 786e0c: jns 0x786ed8
        pc = 0x786e12; continue;
      case 0x786e12:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 786e12: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 786e19: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 786e1d: push edx
        R.push((R.eax >>> 0)); // 786e1e: push eax
        R.push((R.ebx >>> 0)); // 786e1f: push ebx
        R.push((R.ebx >>> 0)); // 786e20: push ebx
        R.push(0xa693ec); // 786e21: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 786e26: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786e2b: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 786e2e: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 786e35: lea edx, [esp + 0x10]
        R.push(0x22dc); // 786e39: push 0x22dc
        R.push((R.ecx >>> 0)); // 786e3e: push ecx
        R.push((R.edx >>> 0)); // 786e3f: push edx
        pc = 0x786f97; continue; // 786e40: jmp 0x786f97
      case 0x786e45:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 786e45: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 786e4c: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 786e50: push eax
        R.push((R.ecx >>> 0)); // 786e51: push ecx
        R.push((R.ebx >>> 0)); // 786e52: push ebx
        R.push((R.ebx >>> 0)); // 786e53: push ebx
        R.push(0xa693ec); // 786e54: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 786e59: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786e5e: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 786e61: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 786e68: lea eax, [esp + 0x10]
        R.push(0x1e5d); // 786e6c: push 0x1e5d
        R.push((R.edx >>> 0)); // 786e71: push edx
        R.push((R.eax >>> 0)); // 786e72: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 786e73: call 0x90d130
        R.push((R.eax >>> 0)); // 786e78: push eax
        R.push(0x9870e8); // 786e79: push 0x9870e8
        R.push(0xae24d0); // 786e7e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 786e83: call 0x944c9f
        R.push((R.ebx >>> 0)); // 786e88: push ebx
        R.push(0xae24d0); // 786e89: push 0xae24d0
        R.push(0x9870e0); // 786e8e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 786e93: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 786e98: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 786e9b: mov dword ptr [0xb67a34], ebx
        pc = 0x786dff; continue; // 786ea1: jmp 0x786dff
      case 0x786ea6:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 786ea6: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 786ead: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 786eb1: push ecx
        R.push((R.edx >>> 0)); // 786eb2: push edx
        R.push((R.ebx >>> 0)); // 786eb3: push ebx
        R.push((R.ebx >>> 0)); // 786eb4: push ebx
        R.push(0xa693ec); // 786eb5: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 786eba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786ebf: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 786ec2: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 786ec9: lea ecx, [esp + 0x10]
        R.push(0x22d0); // 786ecd: push 0x22d0
        R.push((R.eax >>> 0)); // 786ed2: push eax
        pc = 0x786f96; continue; // 786ed3: jmp 0x786f96
      case 0x786ed8:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 786ed8: mov ecx, dword ptr [esi + 8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 786edb: lea eax, [eax + eax*2]
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 786ede: lea eax, [ecx + eax*4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 786ee1: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 786ee3: cmp ecx, -1
        if (R.zf) { pc = 0x786fc5; continue; } // 786ee6: je 0x786fc5
        pc = 0x786eec; continue;
      case 0x786eec:
        R.eax = (((R.ecx * 8) | 0)) | 0; // 786eec: lea eax, [ecx*8]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 786ef3: xor edx, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 786ef5: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 786ef7: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 786efa: sub eax, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 786efc: mov ecx, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 786efe: add eax, ecx
        pc = 0x786f00; continue;
      case 0x786f00:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 786f00: mov ecx, dword ptr [esp + 0x218]
        R.esi = (R.m.u32(((R.eax + 0xd6) | 0) >>> 0)) | 0; // 786f07: mov esi, dword ptr [eax + 0xd6]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 786f0d: cmp esi, ecx
        if (R.zf) { pc = 0x786f4c; continue; } // 786f0f: je 0x786f4c
        pc = 0x786f11; continue;
      case 0x786f11:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 786f11: inc edx
        R.eax = (R.add((R.eax >>> 0), 0xdf, 32)) | 0; // 786f12: add eax, 0xdf
        R.sub((R.edx >>> 0), 0x64, 32); // 786f17: cmp edx, 0x64
        if (R.cL) { pc = 0x786f00; continue; } // 786f1a: jl 0x786f00
        pc = 0x786f1c; continue;
      case 0x786f1c:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 786f1c: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 786f23: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 786f27: push eax
        R.push((R.ecx >>> 0)); // 786f28: push ecx
        R.push((R.ebx >>> 0)); // 786f29: push ebx
        R.push((R.ebx >>> 0)); // 786f2a: push ebx
        R.push(0xa693ec); // 786f2b: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 786f30: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786f35: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 786f38: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 786f3f: lea eax, [esp + 0x10]
        R.push(0x22f7); // 786f43: push 0x22f7
        R.push((R.edx >>> 0)); // 786f48: push edx
        R.push((R.eax >>> 0)); // 786f49: push eax
        pc = 0x786f97; continue; // 786f4a: jmp 0x786f97
      case 0x786f4c:
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 786f4c: mov edx, dword ptr [esp + 0x21c]
        R.edi = (R.pop()) | 0; // 786f53: pop edi
        R.esi = (R.pop()) | 0; // 786f54: pop esi
        R.m.w32(((R.eax + R.edx * 4 + 0x5) | 0) >>> 0, (R.ebp >>> 0)); // 786f55: mov dword ptr [eax + edx*4 + 5], ebp
        R.ebp = (R.pop()) | 0; // 786f59: pop ebp
        R.eax = (0x1) | 0; // 786f5a: mov eax, 1
        R.ebx = (R.pop()) | 0; // 786f5f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 786f60: add esp, 0x200
        return R.ret(5); // 786f66: ret 0x14
      case 0x786f69:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 786f69: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 786f70: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 786f74: push ecx
        R.push((R.edx >>> 0)); // 786f75: push edx
        R.push((R.ebx >>> 0)); // 786f76: push ebx
        R.push((R.ebx >>> 0)); // 786f77: push ebx
        R.push(0xa693ec); // 786f78: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 786f7d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786f82: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 786f85: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 786f8c: lea ecx, [esp + 0x10]
        R.push(0x22c1); // 786f90: push 0x22c1
        R.push((R.eax >>> 0)); // 786f95: push eax
        pc = 0x786f96; continue;
      case 0x786f96:
        R.push((R.ecx >>> 0)); // 786f96: push ecx
        pc = 0x786f97; continue;
      case 0x786f97:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 786f97: call 0x90d130
        R.push((R.eax >>> 0)); // 786f9c: push eax
        R.push(0x9870e8); // 786f9d: push 0x9870e8
        R.push(0xae24d0); // 786fa2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 786fa7: call 0x944c9f
        R.push((R.ebx >>> 0)); // 786fac: push ebx
        R.push(0xae24d0); // 786fad: push 0xae24d0
        R.push(0x9870e0); // 786fb2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 786fb7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 786fbc: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 786fbf: mov dword ptr [0xb67a34], ebx
        pc = 0x786fc5; continue;
      case 0x786fc5:
        R.edi = (R.pop()) | 0; // 786fc5: pop edi
        R.esi = (R.pop()) | 0; // 786fc6: pop esi
        R.ebp = (R.pop()) | 0; // 786fc7: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 786fc8: xor eax, eax
        R.ebx = (R.pop()) | 0; // 786fca: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 786fcb: add esp, 0x200
        return R.ret(5); // 786fd1: ret 0x14
      default: throw new Error(`f_786d30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
