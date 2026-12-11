// 0x56caf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 51f890=2tc, 56ccc0=0t, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56caf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56caf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56caf0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 56caf0: sub esp, 0x200
        R.push((R.ebp >>> 0)); // 56caf6: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 56caf7: mov ebp, dword ptr [esp + 0x20c]
        R.push((R.esi >>> 0)); // 56cafe: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 56caff: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 56cb01: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56cb04: test eax, eax
        if (!R.zf) { pc = 0x56cc9e; continue; } // 56cb06: jne 0x56cc9e
        pc = 0x56cb0c; continue;
      case 0x56cb0c:
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 56cb0c: mov ecx, dword ptr [0xde1f58]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56cb12: xor eax, eax
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56cb14: movsx edx, word ptr [esi + 0x40]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x439) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56cb18: mov ax, word ptr [ecx + 0x439]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 56cb1f: cmp eax, edx
        if (!R.zf) { pc = 0x56cc9e; continue; } // 56cb21: jne 0x56cc9e
        pc = 0x56cb27; continue;
      case 0x56cb27:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 56cb27: test ebp, ebp
        if (R.zf) { pc = 0x56cc9e; continue; } // 56cb29: je 0x56cc9e
        pc = 0x56cb2f; continue;
      case 0x56cb2f:
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56cb2f: mov eax, dword ptr [esi + 0xa7]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56cb35: test eax, eax
        if (R.zf) { pc = 0x56cb42; continue; } // 56cb37: je 0x56cb42
        pc = 0x56cb39; continue;
      case 0x56cb39:
        R.push((R.eax >>> 0)); // 56cb39: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56cb3a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56cb3f: add esp, 4
        pc = 0x56cb42; continue;
      case 0x56cb42:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 56cb42: mov eax, dword ptr [esi + 0xa3]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56cb48: test eax, eax
        if (R.zf) { pc = 0x56cb55; continue; } // 56cb4a: je 0x56cb55
        pc = 0x56cb4c; continue;
      case 0x56cb4c:
        R.push((R.eax >>> 0)); // 56cb4c: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56cb4d: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56cb52: add esp, 4
        pc = 0x56cb55; continue;
      case 0x56cb55:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 56cb55: mov eax, dword ptr [esi + 0xad]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56cb5b: test eax, eax
        if (R.zf) { pc = 0x56cb97; continue; } // 56cb5d: je 0x56cb97
        pc = 0x56cb5f; continue;
      case 0x56cb5f:
        R.push((R.edi >>> 0)); // 56cb5f: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 56cb60: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 56cb62: cmp word ptr [esi + 0x3c], di
        if (R.cLE) { pc = 0x56cb87; continue; } // 56cb66: jle 0x56cb87
        pc = 0x56cb68; continue;
      case 0x56cb68:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 56cb68: mov eax, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 56cb6e: mov eax, dword ptr [eax + edi*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56cb71: test eax, eax
        if (R.zf) { pc = 0x56cb7e; continue; } // 56cb73: je 0x56cb7e
        pc = 0x56cb75; continue;
      case 0x56cb75:
        R.push((R.eax >>> 0)); // 56cb75: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56cb76: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56cb7b: add esp, 4
        pc = 0x56cb7e; continue;
      case 0x56cb7e:
        R.ecx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 56cb7e: movsx ecx, word ptr [esi + 0x3c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 56cb82: inc edi
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 56cb83: cmp edi, ecx
        if (R.cL) { pc = 0x56cb68; continue; } // 56cb85: jl 0x56cb68
        pc = 0x56cb87; continue;
      case 0x56cb87:
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 56cb87: mov edx, dword ptr [esi + 0xad]
        R.push((R.edx >>> 0)); // 56cb8d: push edx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56cb8e: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56cb93: add esp, 4
        R.edi = (R.pop()) | 0; // 56cb96: pop edi
        pc = 0x56cb97; continue;
      case 0x56cb97:
        R.ecx = ((R.esi >>> 0)) | 0; // 56cb97: mov ecx, esi
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 56cb99: mov dword ptr [esi + 0x45], 1
        R.call(0x56ccc0, { n: 0, thisEcx: true, calleeClean: false }); // 56cba0: call 0x56ccc0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56cba5: test eax, eax
        if (!R.cL) { pc = 0x56cbda; continue; } // 56cba7: jge 0x56cbda
        pc = 0x56cba9; continue;
      case 0x56cba9:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 56cba9: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 56cbad: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 56cbb4: push eax
        R.push((R.ecx >>> 0)); // 56cbb5: push ecx
        R.push(0x0); // 56cbb6: push 0
        R.push(0x0); // 56cbb8: push 0
        R.push(0x9c4224); // 56cbba: push 0x9c4224
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56cbbf: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56cbc4: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 56cbc7: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56cbcb: lea eax, [esp + 0x108]
        R.push(0x161); // 56cbd2: push 0x161
        R.push((R.edx >>> 0)); // 56cbd7: push edx
        pc = 0x56cc56; continue; // 56cbd8: jmp 0x56cc56
      case 0x56cbda:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56cbda: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 56cbdc: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x8c) | 0) >>> 0)); // 56cbde: call dword ptr [edx + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56cbe4: test eax, eax
        if (!R.cL) { pc = 0x56cc19; continue; } // 56cbe6: jge 0x56cc19
        pc = 0x56cbe8; continue;
      case 0x56cbe8:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56cbe8: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56cbef: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 56cbf3: push eax
        R.push((R.ecx >>> 0)); // 56cbf4: push ecx
        R.push(0x0); // 56cbf5: push 0
        R.push(0x0); // 56cbf7: push 0
        R.push(0x9c4224); // 56cbf9: push 0x9c4224
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56cbfe: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56cc03: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 56cc06: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 56cc0d: lea eax, [esp + 8]
        R.push(0x168); // 56cc11: push 0x168
        R.push((R.edx >>> 0)); // 56cc16: push edx
        pc = 0x56cc56; continue; // 56cc17: jmp 0x56cc56
      case 0x56cc19:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56cc19: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 56cc1b: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x94) | 0) >>> 0)); // 56cc1d: call dword ptr [edx + 0x94]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56cc23: test eax, eax
        if (!R.cL) { pc = 0x56cc97; continue; } // 56cc25: jge 0x56cc97
        pc = 0x56cc27; continue;
      case 0x56cc27:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56cc27: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56cc2e: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 56cc32: push eax
        R.push((R.ecx >>> 0)); // 56cc33: push ecx
        R.push(0x0); // 56cc34: push 0
        R.push(0x0); // 56cc36: push 0
        R.push(0x9c4224); // 56cc38: push 0x9c4224
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56cc3d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56cc42: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 56cc45: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 56cc4c: lea eax, [esp + 8]
        R.push(0x16f); // 56cc50: push 0x16f
        R.push((R.edx >>> 0)); // 56cc55: push edx
        pc = 0x56cc56; continue;
      case 0x56cc56:
        R.push((R.eax >>> 0)); // 56cc56: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56cc57: call 0x90d130
        R.push((R.eax >>> 0)); // 56cc5c: push eax
        R.push(0x9870e8); // 56cc5d: push 0x9870e8
        R.push(0xae24d0); // 56cc62: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56cc67: call 0x944c9f
        R.push(0x0); // 56cc6c: push 0
        R.push(0xae24d0); // 56cc6e: push 0xae24d0
        R.push(0x9870e0); // 56cc73: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56cc78: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56cc7d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 56cc80: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 56cc8a: xor al, al
        R.esi = (R.pop()) | 0; // 56cc8c: pop esi
        R.ebp = (R.pop()) | 0; // 56cc8d: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56cc8e: add esp, 0x200
        return R.ret(2); // 56cc94: ret 8
      case 0x56cc97:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56cc97: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 56cc99: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 56cc9b: call dword ptr [edx + 0x5c]
        pc = 0x56cc9e; continue;
      case 0x56cc9e:
        R.eax = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 56cc9e: mov eax, dword ptr [esp + 0x20c]
        R.push((R.ebp >>> 0)); // 56cca5: push ebp
        R.push((R.eax >>> 0)); // 56cca6: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 56cca7: mov ecx, esi
        R.call(0x51f890, { n: 2, thisEcx: true, calleeClean: true }); // 56cca9: call 0x51f890
        R.esi = (R.pop()) | 0; // 56ccae: pop esi
        R.ebp = (R.pop()) | 0; // 56ccaf: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56ccb0: add esp, 0x200
        return R.ret(2); // 56ccb6: ret 8
      default: throw new Error(`f_56caf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
