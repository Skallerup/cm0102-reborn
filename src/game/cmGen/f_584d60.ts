// 0x584d60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a1c50=1tc, 584990=0t, 584fa0=0t, 5e8290=9, 9035a0=1tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_584d60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x584d60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x584d60:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 584d60: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 584d66: push ebx
        R.push((R.esi >>> 0)); // 584d67: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 584d68: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 584d6a: xor ebx, ebx
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 584d6c: mov eax, dword ptr [esi + 0xa7]
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 584d72: mov dword ptr [esi + 0x4c], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 584d75: cmp eax, ebx
        if (R.zf) { pc = 0x584d88; continue; } // 584d77: je 0x584d88
        pc = 0x584d79; continue;
      case 0x584d79:
        R.push((R.eax >>> 0)); // 584d79: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 584d7a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 584d7f: add esp, 4
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.ebx >>> 0)); // 584d82: mov dword ptr [esi + 0xa7], ebx
        pc = 0x584d88; continue;
      case 0x584d88:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 584d88: mov eax, dword ptr [esi + 0x14]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 584d8b: cmp eax, ebx
        if (R.zf) { pc = 0x584d9b; continue; } // 584d8d: je 0x584d9b
        pc = 0x584d8f; continue;
      case 0x584d8f:
        R.push((R.eax >>> 0)); // 584d8f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 584d90: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 584d95: add esp, 4
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 584d98: mov dword ptr [esi + 0x14], ebx
        pc = 0x584d9b; continue;
      case 0x584d9b:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 584d9b: mov eax, dword ptr [esi + 0xa3]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 584da1: cmp eax, ebx
        if (R.zf) { pc = 0x584db4; continue; } // 584da3: je 0x584db4
        pc = 0x584da5; continue;
      case 0x584da5:
        R.push((R.eax >>> 0)); // 584da5: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 584da6: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 584dab: add esp, 4
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.ebx >>> 0)); // 584dae: mov dword ptr [esi + 0xa3], ebx
        pc = 0x584db4; continue;
      case 0x584db4:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 584db4: mov eax, dword ptr [esi + 0xad]
        R.push((R.edi >>> 0)); // 584dba: push edi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 584dbb: cmp eax, ebx
        if (R.zf) { pc = 0x584e04; continue; } // 584dbd: je 0x584e04
        pc = 0x584dbf; continue;
      case 0x584dbf:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 584dbf: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 584dc1: cmp word ptr [esi + 0x3c], bx
        if (R.cLE) { pc = 0x584def; continue; } // 584dc5: jle 0x584def
        pc = 0x584dc7; continue;
      case 0x584dc7:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 584dc7: mov eax, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 584dcd: mov eax, dword ptr [eax + edi*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 584dd0: cmp eax, ebx
        if (R.zf) { pc = 0x584de6; continue; } // 584dd2: je 0x584de6
        pc = 0x584dd4; continue;
      case 0x584dd4:
        R.push((R.eax >>> 0)); // 584dd4: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 584dd5: call 0x9452ca
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 584dda: mov ecx, dword ptr [esi + 0xad]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 584de0: add esp, 4
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.ebx >>> 0)); // 584de3: mov dword ptr [ecx + edi*4], ebx
        pc = 0x584de6; continue;
      case 0x584de6:
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 584de6: movsx edx, word ptr [esi + 0x3c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 584dea: inc edi
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 584deb: cmp edi, edx
        if (R.cL) { pc = 0x584dc7; continue; } // 584ded: jl 0x584dc7
        pc = 0x584def; continue;
      case 0x584def:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 584def: mov eax, dword ptr [esi + 0xad]
        R.push((R.eax >>> 0)); // 584df5: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 584df6: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 584dfb: add esp, 4
        R.m.w32(((R.esi + 0xad) | 0) >>> 0, (R.ebx >>> 0)); // 584dfe: mov dword ptr [esi + 0xad], ebx
        pc = 0x584e04; continue;
      case 0x584e04:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 584e04: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 584e07: xor edi, edi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 584e09: cmp eax, ebx
        if (R.cL) { pc = 0x584e25; continue; } // 584e0b: jl 0x584e25
        pc = 0x584e0d; continue;
      case 0x584e0d:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 584e0d: mov ecx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 584e10: mov ecx, dword ptr [ecx + edi*4]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 584e13: cmp ecx, ebx
        if (R.zf) { pc = 0x584e1d; continue; } // 584e15: je 0x584e1d
        pc = 0x584e17; continue;
      case 0x584e17:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 584e17: mov edx, dword ptr [ecx]
        R.push(0x1); // 584e19: push 1
        R.callInd(R.m.u32(((R.edx) | 0) >>> 0)); // 584e1b: call dword ptr [edx]
        pc = 0x584e1d; continue;
      case 0x584e1d:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 584e1d: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 584e20: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 584e21: cmp edi, eax
        if (R.cLE) { pc = 0x584e0d; continue; } // 584e23: jle 0x584e0d
        pc = 0x584e25; continue;
      case 0x584e25:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 584e25: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 584e28: mov dword ptr [esi + 0x30], 0xffffffff
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 584e2f: cmp ecx, ebx
        R.edi = (R.pop()) | 0; // 584e31: pop edi
        if (R.zf) { pc = 0x584e3b; continue; } // 584e32: je 0x584e3b
        pc = 0x584e34; continue;
      case 0x584e34:
        R.push(0x1); // 584e34: push 1
        R.call(0x4a1c50, { n: 1, thisEcx: true, calleeClean: true }); // 584e36: call 0x4a1c50
        pc = 0x584e3b; continue;
      case 0x584e3b:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 584e3b: inc word ptr [esi + 0x40]
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 584e3f: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 584e45: mov byte ptr [esi + 0xb1], bl
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 584e4b: mov ecx, dword ptr [0xde1f58]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 584e51: cmp ecx, ebx
        if (R.zf) { pc = 0x584e5b; continue; } // 584e53: je 0x584e5b
        pc = 0x584e55; continue;
      case 0x584e55:
        R.push((R.ebx >>> 0)); // 584e55: push ebx
        R.call(0x9035a0, { n: 1, thisEcx: true, calleeClean: true }); // 584e56: call 0x9035a0
        pc = 0x584e5b; continue;
      case 0x584e5b:
        R.ecx = ((R.esi >>> 0)) | 0; // 584e5b: mov ecx, esi
        R.call(0x584fa0, { n: 0, thisEcx: true, calleeClean: false }); // 584e5d: call 0x584fa0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 584e62: test eax, eax
        if (!R.zf) { pc = 0x584e98; continue; } // 584e64: jne 0x584e98
        pc = 0x584e66; continue;
      case 0x584e66:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 584e66: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 584e6a: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 584e71: push eax
        R.push((R.ecx >>> 0)); // 584e72: push ecx
        R.push((R.ebx >>> 0)); // 584e73: push ebx
        R.push((R.ebx >>> 0)); // 584e74: push ebx
        R.push(0x9c4900); // 584e75: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 584e7a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 584e7f: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 584e82: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 584e86: lea eax, [esp + 0x108]
        R.push(0x40c); // 584e8d: push 0x40c
        R.push((R.edx >>> 0)); // 584e92: push edx
        pc = 0x584f4b; continue; // 584e93: jmp 0x584f4b
      case 0x584e98:
        R.ecx = ((R.esi >>> 0)) | 0; // 584e98: mov ecx, esi
        R.call(0x584990, { n: 0, thisEcx: true, calleeClean: false }); // 584e9a: call 0x584990
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 584e9f: test eax, eax
        if (!R.cL) { pc = 0x584ed3; continue; } // 584ea1: jge 0x584ed3
        pc = 0x584ea3; continue;
      case 0x584ea3:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 584ea3: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 584eaa: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 584eae: push ecx
        R.push((R.edx >>> 0)); // 584eaf: push edx
        R.push((R.ebx >>> 0)); // 584eb0: push ebx
        R.push((R.ebx >>> 0)); // 584eb1: push ebx
        R.push(0x9c4900); // 584eb2: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 584eb7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 584ebc: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 584ebf: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 584ec6: lea ecx, [esp + 8]
        R.push(0x413); // 584eca: push 0x413
        R.push((R.eax >>> 0)); // 584ecf: push eax
        R.push((R.ecx >>> 0)); // 584ed0: push ecx
        pc = 0x584f4c; continue; // 584ed1: jmp 0x584f4c
      case 0x584ed3:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 584ed3: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 584ed5: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x8c) | 0) >>> 0)); // 584ed7: call dword ptr [edx + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 584edd: test eax, eax
        if (!R.cL) { pc = 0x584f10; continue; } // 584edf: jge 0x584f10
        pc = 0x584ee1; continue;
      case 0x584ee1:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 584ee1: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 584ee8: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 584eec: push eax
        R.push((R.ecx >>> 0)); // 584eed: push ecx
        R.push((R.ebx >>> 0)); // 584eee: push ebx
        R.push((R.ebx >>> 0)); // 584eef: push ebx
        R.push(0x9c4900); // 584ef0: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 584ef5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 584efa: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 584efd: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 584f04: lea eax, [esp + 8]
        R.push(0x41a); // 584f08: push 0x41a
        R.push((R.edx >>> 0)); // 584f0d: push edx
        pc = 0x584f4b; continue; // 584f0e: jmp 0x584f4b
      case 0x584f10:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 584f10: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 584f12: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x94) | 0) >>> 0)); // 584f14: call dword ptr [edx + 0x94]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 584f1a: test eax, eax
        if (!R.cL) { pc = 0x584f83; continue; } // 584f1c: jge 0x584f83
        pc = 0x584f1e; continue;
      case 0x584f1e:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 584f1e: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 584f25: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 584f29: push eax
        R.push((R.ecx >>> 0)); // 584f2a: push ecx
        R.push((R.ebx >>> 0)); // 584f2b: push ebx
        R.push((R.ebx >>> 0)); // 584f2c: push ebx
        R.push(0x9c4900); // 584f2d: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 584f32: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 584f37: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 584f3a: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 584f41: lea eax, [esp + 8]
        R.push(0x421); // 584f45: push 0x421
        R.push((R.edx >>> 0)); // 584f4a: push edx
        pc = 0x584f4b; continue;
      case 0x584f4b:
        R.push((R.eax >>> 0)); // 584f4b: push eax
        pc = 0x584f4c; continue;
      case 0x584f4c:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 584f4c: call 0x90d130
        R.push((R.eax >>> 0)); // 584f51: push eax
        R.push(0x9870e8); // 584f52: push 0x9870e8
        R.push(0xae24d0); // 584f57: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 584f5c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 584f61: push ebx
        R.push(0xae24d0); // 584f62: push 0xae24d0
        R.push(0x9870e0); // 584f67: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 584f6c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 584f71: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 584f74: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 584f7a: pop esi
        R.ebx = (R.pop()) | 0; // 584f7b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 584f7c: add esp, 0x200
        return R.ret(0); // 584f82: ret 
      case 0x584f83:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 584f83: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 584f85: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 584f87: call dword ptr [edx + 0x5c]
        R.esi = (R.pop()) | 0; // 584f8a: pop esi
        R.ebx = (R.pop()) | 0; // 584f8b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 584f8c: add esp, 0x200
        return R.ret(0); // 584f92: ret 
      default: throw new Error(`f_584d60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
