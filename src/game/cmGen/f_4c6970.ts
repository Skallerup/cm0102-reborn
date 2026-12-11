// 0x4c6970 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90bde0=2, 90d130=0, 944c9f=0, 944cff=5t, 945a09=1, 945b00=2, 945bfe=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4c6970(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4c6970;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4c6970:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4c6970: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 4c6976: push ebx
        R.push((R.ebp >>> 0)); // 4c6977: push ebp
        R.push((R.esi >>> 0)); // 4c6978: push esi
        R.push((R.edi >>> 0)); // 4c6979: push edi
        R.push(0x98f928); // 4c697a: push 0x98f928
        R.push(0x9a7f10); // 4c697f: push 0x9a7f10
        R.edi = ((R.ecx >>> 0)) | 0; // 4c6984: mov edi, ecx
        R.push(0x987da0); // 4c6986: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 4c698b: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c6990: add esp, 8
        R.push((R.eax >>> 0)); // 4c6993: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 4c6994: call 0x945b00
        R.ebp = ((R.eax >>> 0)) | 0; // 4c6999: mov ebp, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4c699b: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c699d: add esp, 8
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 4c69a0: cmp ebp, ebx
        if (R.zf) { pc = 0x4c6b58; continue; } // 4c69a2: je 0x4c6b58
        pc = 0x4c69a8; continue;
      case 0x4c69a8:
        R.push((R.ebp >>> 0)); // 4c69a8: push ebp
        R.esi = (((R.edi + 0x6e) | 0)) | 0; // 4c69a9: lea esi, [edi + 0x6e]
        R.push(0x1); // 4c69ac: push 1
        R.push(0x1); // 4c69ae: push 1
        R.push((R.esi >>> 0)); // 4c69b0: push esi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 4c69b1: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4c69b6: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 4c69b9: cmp eax, 1
        if (R.zf) { pc = 0x4c69f1; continue; } // 4c69bc: je 0x4c69f1
        pc = 0x4c69be; continue;
      case 0x4c69be:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4c69be: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 4c69c2: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 4c69c9: push eax
        R.push((R.ecx >>> 0)); // 4c69ca: push ecx
        R.push((R.ebx >>> 0)); // 4c69cb: push ebx
        R.push((R.ebx >>> 0)); // 4c69cc: push ebx
        R.push(0x9a7ed8); // 4c69cd: push 0x9a7ed8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4c69d2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c69d7: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4c69da: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 4c69de: lea eax, [esp + 0x110]
        R.push(0x2aa); // 4c69e5: push 0x2aa
        R.push((R.edx >>> 0)); // 4c69ea: push edx
        R.push((R.eax >>> 0)); // 4c69eb: push eax
        pc = 0x4c6b2a; continue; // 4c69ec: jmp 0x4c6b2a
      case 0x4c69f1:
        R.ecx = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 4c69f1: movsx ecx, byte ptr [esi]
        R.push((R.ebp >>> 0)); // 4c69f4: push ebp
        R.push((R.ecx >>> 0)); // 4c69f5: push ecx
        R.push(0xa); // 4c69f6: push 0xa
        R.push((R.edi >>> 0)); // 4c69f8: push edi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 4c69f9: call 0x945bfe
        R.edx = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 4c69fe: movsx edx, byte ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4c6a01: add esp, 0x10
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4c6a04: cmp eax, edx
        if (R.zf) { pc = 0x4c6a3b; continue; } // 4c6a06: je 0x4c6a3b
        pc = 0x4c6a08; continue;
      case 0x4c6a08:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 4c6a08: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4c6a0f: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 4c6a13: push eax
        R.push((R.ecx >>> 0)); // 4c6a14: push ecx
        R.push((R.ebx >>> 0)); // 4c6a15: push ebx
        R.push((R.ebx >>> 0)); // 4c6a16: push ebx
        R.push(0x9a7ed8); // 4c6a17: push 0x9a7ed8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4c6a1c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c6a21: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 4c6a24: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4c6a2b: lea eax, [esp + 0x10]
        R.push(0x2b3); // 4c6a2f: push 0x2b3
        R.push((R.edx >>> 0)); // 4c6a34: push edx
        R.push((R.eax >>> 0)); // 4c6a35: push eax
        pc = 0x4c6b2a; continue; // 4c6a36: jmp 0x4c6b2a
      case 0x4c6a3b:
        R.push((R.ebp >>> 0)); // 4c6a3b: push ebp
        R.push(0x1); // 4c6a3c: push 1
        R.ecx = (((R.edi + 0x6f) | 0)) | 0; // 4c6a3e: lea ecx, [edi + 0x6f]
        R.push(0x2); // 4c6a41: push 2
        R.push((R.ecx >>> 0)); // 4c6a43: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 4c6a44: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4c6a49: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 4c6a4c: cmp eax, 1
        if (R.zf) { pc = 0x4c6a84; continue; } // 4c6a4f: je 0x4c6a84
        pc = 0x4c6a51; continue;
      case 0x4c6a51:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 4c6a51: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4c6a58: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 4c6a5c: push edx
        R.push((R.eax >>> 0)); // 4c6a5d: push eax
        R.push((R.ebx >>> 0)); // 4c6a5e: push ebx
        R.push((R.ebx >>> 0)); // 4c6a5f: push ebx
        R.push(0x9a7ed8); // 4c6a60: push 0x9a7ed8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4c6a65: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c6a6a: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 4c6a6d: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4c6a74: lea edx, [esp + 0x10]
        R.push(0x2bb); // 4c6a78: push 0x2bb
        R.push((R.ecx >>> 0)); // 4c6a7d: push ecx
        R.push((R.edx >>> 0)); // 4c6a7e: push edx
        pc = 0x4c6b2a; continue; // 4c6a7f: jmp 0x4c6b2a
      case 0x4c6a84:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c6a84: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4c6a86: xor cl, cl
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 4c6a88: cmp al, bl
        if (R.cLE) { pc = 0x4c6ab5; continue; } // 4c6a8a: jle 0x4c6ab5
        pc = 0x4c6a8c; continue;
      case 0x4c6a8c:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c6a8c: movsx eax, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4c6a8f: lea eax, [eax + eax*4]
        R.edx = (((R.edi + R.eax * 2) | 0)) | 0; // 4c6a92: lea edx, [edi + eax*2]
        R.eax = (R.m.u32(((R.edi + R.eax * 2) | 0) >>> 0)) | 0; // 4c6a95: mov eax, dword ptr [edi + eax*2]
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c6a98: lea ebx, [eax + eax*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 4c6a9b: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c6a9e: add ebx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 4c6aa0: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4c6aa5: inc cl
        R.eax = (((R.eax + R.ebx * 2) | 0)) | 0; // 4c6aa7: lea eax, [eax + ebx*2]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4c6aaa: mov dword ptr [edx + 4], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c6aad: mov al, byte ptr [esi]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 4c6aaf: cmp cl, al
        if (R.cL) { pc = 0x4c6a8c; continue; } // 4c6ab1: jl 0x4c6a8c
        pc = 0x4c6ab3; continue;
      case 0x4c6ab3:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4c6ab3: xor ebx, ebx
        pc = 0x4c6ab5; continue;
      case 0x4c6ab5:
        R.eax = (R.m.u32(((0xdd7110) | 0) >>> 0)) | 0; // 4c6ab5: mov eax, dword ptr [0xdd7110]
        R.edx = R.eax < 0 ? -1 : 0; // 4c6aba: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4c6abb: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4c6abd: sub eax, edx
        R.sub((R.eax >>> 0), 0x3e010, 32); // 4c6abf: cmp eax, 0x3e010
        if (!R.cL) { pc = 0x4c6ae6; continue; } // 4c6ac4: jge 0x4c6ae6
        pc = 0x4c6ac6; continue;
      case 0x4c6ac6:
        R.m.w32(((R.edi + 0x71) | 0) >>> 0, 0xffffffff); // 4c6ac6: mov dword ptr [edi + 0x71], 0xffffffff
        pc = 0x4c6acd; continue;
      case 0x4c6acd:
        R.push((R.ebp >>> 0)); // 4c6acd: push ebp
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 4c6ace: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c6ad3: add esp, 4
        R.eax = (0x1) | 0; // 4c6ad6: mov eax, 1
        R.edi = (R.pop()) | 0; // 4c6adb: pop edi
        R.esi = (R.pop()) | 0; // 4c6adc: pop esi
        R.ebp = (R.pop()) | 0; // 4c6add: pop ebp
        R.ebx = (R.pop()) | 0; // 4c6ade: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4c6adf: add esp, 0x200
        return R.ret(0); // 4c6ae5: ret 
      case 0x4c6ae6:
        R.push((R.ebp >>> 0)); // 4c6ae6: push ebp
        R.push(0x1); // 4c6ae7: push 1
        R.edi = (R.add((R.edi >>> 0), 0x71, 32)) | 0; // 4c6ae9: add edi, 0x71
        R.push(0x4); // 4c6aec: push 4
        R.push((R.edi >>> 0)); // 4c6aee: push edi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 4c6aef: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4c6af4: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 4c6af7: cmp eax, 1
        if (R.zf) { pc = 0x4c6acd; continue; } // 4c6afa: je 0x4c6acd
        pc = 0x4c6afc; continue;
      case 0x4c6afc:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 4c6afc: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4c6b03: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 4c6b07: push ecx
        R.push((R.edx >>> 0)); // 4c6b08: push edx
        R.push((R.ebx >>> 0)); // 4c6b09: push ebx
        R.push((R.ebx >>> 0)); // 4c6b0a: push ebx
        R.push(0x9a7ed8); // 4c6b0b: push 0x9a7ed8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4c6b10: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c6b15: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 4c6b18: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4c6b1f: lea ecx, [esp + 0x10]
        R.push(0x2d2); // 4c6b23: push 0x2d2
        R.push((R.eax >>> 0)); // 4c6b28: push eax
        R.push((R.ecx >>> 0)); // 4c6b29: push ecx
        pc = 0x4c6b2a; continue;
      case 0x4c6b2a:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4c6b2a: call 0x90d130
        R.push((R.eax >>> 0)); // 4c6b2f: push eax
        R.push(0x9870e8); // 4c6b30: push 0x9870e8
        R.push(0xae24d0); // 4c6b35: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4c6b3a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 4c6b3f: push ebx
        R.push(0xae24d0); // 4c6b40: push 0xae24d0
        R.push(0x9870e0); // 4c6b45: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4c6b4a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4c6b4f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 4c6b52: mov dword ptr [0xb67a34], ebx
        pc = 0x4c6b58; continue;
      case 0x4c6b58:
        R.edi = (R.pop()) | 0; // 4c6b58: pop edi
        R.esi = (R.pop()) | 0; // 4c6b59: pop esi
        R.ebp = (R.pop()) | 0; // 4c6b5a: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c6b5b: xor eax, eax
        R.ebx = (R.pop()) | 0; // 4c6b5d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4c6b5e: add esp, 0x200
        return R.ret(0); // 4c6b64: ret 
      default: throw new Error(`f_4c6970: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
