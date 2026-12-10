// 0x5aee90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90bde0=2, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945a09=1, 945b00=2, 945bfe=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5aee90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5aee90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5aee90:
        R.eax = (R.m.u32(((0xae2a5c) | 0) >>> 0)) | 0; // 5aee90: mov eax, dword ptr [0xae2a5c]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5aee95: sub esp, 0x200
        R.push((R.esi >>> 0)); // 5aee9b: push esi
        R.push((R.edi >>> 0)); // 5aee9c: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5aee9d: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5aee9f: cmp eax, edi
        if (R.zf) { pc = 0x5aeed2; continue; } // 5aeea1: je 0x5aeed2
        pc = 0x5aeea3; continue;
      case 0x5aeea3:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5aeea3: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 5aeea7: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 5aeeae: push eax
        R.push((R.ecx >>> 0)); // 5aeeaf: push ecx
        R.push((R.edi >>> 0)); // 5aeeb0: push edi
        R.push((R.edi >>> 0)); // 5aeeb1: push edi
        R.push(0x9cc208); // 5aeeb2: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5aeeb7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5aeebc: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5aeebf: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5aeec3: lea eax, [esp + 0x108]
        R.push(0xfe4); // 5aeeca: push 0xfe4
        R.push((R.edx >>> 0)); // 5aeecf: push edx
        pc = 0x5aef1a; continue; // 5aeed0: jmp 0x5aef1a
      case 0x5aeed2:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5aeed2: mov ecx, dword ptr [0xae235c]
        R.edx = (((R.ecx + R.ecx) | 0)) | 0; // 5aeed8: lea edx, [ecx + ecx]
        R.push((R.edx >>> 0)); // 5aeedb: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5aeedc: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aeee1: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5aeee4: cmp eax, edi
        R.m.w32(((0xae2a5c) | 0) >>> 0, (R.eax >>> 0)); // 5aeee6: mov dword ptr [0xae2a5c], eax
        if (!R.zf) { pc = 0x5aef52; continue; } // 5aeeeb: jne 0x5aef52
        pc = 0x5aeeed; continue;
      case 0x5aeeed:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5aeeed: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5aeef4: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 5aeef8: push eax
        R.push((R.ecx >>> 0)); // 5aeef9: push ecx
        R.push((R.edi >>> 0)); // 5aeefa: push edi
        R.push((R.edi >>> 0)); // 5aeefb: push edi
        R.push(0x9cc208); // 5aeefc: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5aef01: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5aef06: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 5aef09: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5aef10: lea eax, [esp + 8]
        R.push(0xfec); // 5aef14: push 0xfec
        R.push((R.edx >>> 0)); // 5aef19: push edx
        pc = 0x5aef1a; continue;
      case 0x5aef1a:
        R.push((R.eax >>> 0)); // 5aef1a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5aef1b: call 0x90d130
        R.push((R.eax >>> 0)); // 5aef20: push eax
        R.push(0x9870e8); // 5aef21: push 0x9870e8
        R.push(0xae24d0); // 5aef26: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5aef2b: call 0x944c9f
        R.push((R.edi >>> 0)); // 5aef30: push edi
        R.push(0xae24d0); // 5aef31: push 0xae24d0
        R.push(0x9870e0); // 5aef36: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5aef3b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5aef40: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5aef43: mov dword ptr [0xb67a34], edi
        R.edi = (R.pop()) | 0; // 5aef49: pop edi
        R.esi = (R.pop()) | 0; // 5aef4a: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5aef4b: add esp, 0x200
        return R.ret(0); // 5aef51: ret 
      case 0x5aef52:
        R.push(0x98f928); // 5aef52: push 0x98f928
        R.push(0x9cc248); // 5aef57: push 0x9cc248
        R.push(0x987da0); // 5aef5c: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 5aef61: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5aef66: add esp, 8
        R.push((R.eax >>> 0)); // 5aef69: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 5aef6a: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 5aef6f: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5aef71: add esp, 8
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5aef74: cmp esi, edi
        if (R.zf) { pc = 0x5af00d; continue; } // 5aef76: je 0x5af00d
        pc = 0x5aef7c; continue;
      case 0x5aef7c:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5aef7c: mov ecx, dword ptr [0xae235c]
        R.edx = (R.m.u32(((0xae2a5c) | 0) >>> 0)) | 0; // 5aef82: mov edx, dword ptr [0xae2a5c]
        R.push((R.esi >>> 0)); // 5aef88: push esi
        R.push((R.ecx >>> 0)); // 5aef89: push ecx
        R.push(0x2); // 5aef8a: push 2
        R.push((R.edx >>> 0)); // 5aef8c: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5aef8d: call 0x945bfe
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5aef92: mov ecx, dword ptr [0xae235c]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5aef98: add esp, 0x10
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5aef9b: cmp eax, ecx
        if (R.zf) { pc = 0x5aeffb; continue; } // 5aef9d: je 0x5aeffb
        pc = 0x5aef9f; continue;
      case 0x5aef9f:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5aef9f: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5aefa6: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 5aefaa: push eax
        R.push((R.ecx >>> 0)); // 5aefab: push ecx
        R.push((R.edi >>> 0)); // 5aefac: push edi
        R.push((R.edi >>> 0)); // 5aefad: push edi
        R.push(0x9cc208); // 5aefae: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5aefb3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5aefb8: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 5aefbb: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5aefc2: lea eax, [esp + 8]
        R.push(0xff6); // 5aefc6: push 0xff6
        R.push((R.edx >>> 0)); // 5aefcb: push edx
        R.push((R.eax >>> 0)); // 5aefcc: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5aefcd: call 0x90d130
        R.push((R.eax >>> 0)); // 5aefd2: push eax
        R.push(0x9870e8); // 5aefd3: push 0x9870e8
        R.push(0xae24d0); // 5aefd8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5aefdd: call 0x944c9f
        R.push((R.edi >>> 0)); // 5aefe2: push edi
        R.push(0xae24d0); // 5aefe3: push 0xae24d0
        R.push(0x9870e0); // 5aefe8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5aefed: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5aeff2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5aeff5: mov dword ptr [0xb67a34], edi
        pc = 0x5aeffb; continue;
      case 0x5aeffb:
        R.push((R.esi >>> 0)); // 5aeffb: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5aeffc: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5af001: add esp, 4
        R.edi = (R.pop()) | 0; // 5af004: pop edi
        R.esi = (R.pop()) | 0; // 5af005: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5af006: add esp, 0x200
        return R.ret(0); // 5af00c: ret 
      case 0x5af00d:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5af00d: mov ecx, dword ptr [0xae235c]
        R.edi = (R.m.u32(((0xae2a5c) | 0) >>> 0)) | 0; // 5af013: mov edi, dword ptr [0xae2a5c]
        R.ecx = (R.add((R.ecx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5af019: add ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5af01b: xor eax, eax
        R.edx = ((R.ecx >>> 0)) | 0; // 5af01d: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5af01f: shr ecx, 2
        R.str('rep stosd'); // 5af022: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.edx >>> 0)) | 0; // 5af024: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5af026: and ecx, 3
        R.str('rep stosb'); // 5af029: rep stosb byte ptr es:[edi], al
        R.edi = (R.pop()) | 0; // 5af02b: pop edi
        R.esi = (R.pop()) | 0; // 5af02c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5af02d: add esp, 0x200
        return R.ret(0); // 5af033: ret 
      default: throw new Error(`f_5aee90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
