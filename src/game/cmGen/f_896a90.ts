// 0x896a90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8982b0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_896a90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x896a90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x896a90:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 896a90: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 896a96: push ebx
        R.push((R.ebp >>> 0)); // 896a97: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 896a98: mov ebp, dword ptr [esp + 0x20c]
        R.push((R.esi >>> 0)); // 896a9f: push esi
        R.push((R.edi >>> 0)); // 896aa0: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 896aa1: xor edi, edi
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 896aa3: cmp ebp, edi
        R.esi = ((R.ecx >>> 0)) | 0; // 896aa5: mov esi, ecx
        if (!R.zf) { pc = 0x896adb; continue; } // 896aa7: jne 0x896adb
        pc = 0x896aa9; continue;
      case 0x896aa9:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 896aa9: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 896aad: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 896ab4: push eax
        R.push((R.ecx >>> 0)); // 896ab5: push ecx
        R.push((R.edi >>> 0)); // 896ab6: push edi
        R.push((R.edi >>> 0)); // 896ab7: push edi
        R.push(0xa8b908); // 896ab8: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 896abd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 896ac2: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 896ac5: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 896ac9: lea eax, [esp + 0x110]
        R.push(0x315); // 896ad0: push 0x315
        R.push((R.edx >>> 0)); // 896ad5: push edx
        pc = 0x896c1f; continue; // 896ad6: jmp 0x896c1f
      case 0x896adb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x218) | 0) >>> 0)) & 0xff) << 0)) | 0; // 896adb: mov bl, byte ptr [esp + 0x218]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 896ae2: test bl, bl
        if (R.cL) { pc = 0x896bf2; continue; } // 896ae4: jl 0x896bf2
        pc = 0x896aea; continue;
      case 0x896aea:
        R.sub(((R.ebx >>> 0) & 0xff), 0x13, 8); // 896aea: cmp bl, 0x13
        if (!R.cLE) { pc = 0x896bf2; continue; } // 896aed: jg 0x896bf2
        pc = 0x896af3; continue;
      case 0x896af3:
        R.edi = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 896af3: mov edi, dword ptr [esp + 0x21c]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 896afa: test edi, edi
        if (!R.zf) { pc = 0x896b69; continue; } // 896afc: jne 0x896b69
        pc = 0x896afe; continue;
      case 0x896afe:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 896afe: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 896b05: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 896b09: push ecx
        R.push((R.edx >>> 0)); // 896b0a: push edx
        R.push((R.edi >>> 0)); // 896b0b: push edi
        R.push((R.edi >>> 0)); // 896b0c: push edi
        R.push(0xa8b908); // 896b0d: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 896b12: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 896b17: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 896b1a: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 896b21: lea ecx, [esp + 0x10]
        R.push(0x325); // 896b25: push 0x325
        R.push((R.eax >>> 0)); // 896b2a: push eax
        R.push((R.ecx >>> 0)); // 896b2b: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 896b2c: call 0x90d130
        R.push((R.eax >>> 0)); // 896b31: push eax
        R.push(0x9870e8); // 896b32: push 0x9870e8
        R.push(0xae24d0); // 896b37: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 896b3c: call 0x944c9f
        R.push((R.edi >>> 0)); // 896b41: push edi
        R.push(0xae24d0); // 896b42: push 0xae24d0
        R.push(0x9870e0); // 896b47: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 896b4c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 896b51: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 896b54: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 896b5a: xor eax, eax
        R.edi = (R.pop()) | 0; // 896b5c: pop edi
        R.esi = (R.pop()) | 0; // 896b5d: pop esi
        R.ebp = (R.pop()) | 0; // 896b5e: pop ebp
        R.ebx = (R.pop()) | 0; // 896b5f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 896b60: add esp, 0x200
        return R.ret(4); // 896b66: ret 0x10
      case 0x896b69:
        R.edx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 896b69: mov edx, dword ptr [esp + 0x220]
        R.ecx = ((R.esi >>> 0)) | 0; // 896b70: mov ecx, esi
        R.push((R.edx >>> 0)); // 896b72: push edx
        R.push((R.ebp >>> 0)); // 896b73: push ebp
        R.call(0x8982b0, { n: 2, thisEcx: false, calleeClean: true }); // 896b74: call 0x8982b0
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 896b79: cmp eax, -1
        if (R.zf) { pc = 0x896c4e; continue; } // 896b7c: je 0x896c4e
        pc = 0x896b82; continue;
      case 0x896b82:
        R.edx = (R.m.u32(((R.esi + 0x601) | 0) >>> 0)) | 0; // 896b82: mov edx, dword ptr [esi + 0x601]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 896b88: movsx ecx, bl
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 896b8b: lea ecx, [edx + ecx*4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 896b8e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 896b91: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 896b94: add edx, eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 896b96: mov eax, dword ptr [edi]
        R.m.w32(((R.ecx + R.edx + 0x2) | 0) >>> 0, (R.eax >>> 0)); // 896b98: mov dword ptr [ecx + edx + 2], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5f0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 896b9c: mov al, byte ptr [esi + 0x5f0]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 896ba2: test al, al
        if (R.zf) { pc = 0x896be0; continue; } // 896ba4: je 0x896be0
        pc = 0x896ba6; continue;
      case 0x896ba6:
        R.eax = (((R.esi + 0x38) | 0)) | 0; // 896ba6: lea eax, [esi + 0x38]
        R.ecx = (0x10) | 0; // 896ba9: mov ecx, 0x10
        pc = 0x896bae; continue;
      case 0x896bae:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 896bae: cmp dword ptr [eax], 0
        if (R.zf) { pc = 0x896bda; continue; } // 896bb1: je 0x896bda
        pc = 0x896bb3; continue;
      case 0x896bb3:
        R.sub(R.m.u32(((R.eax + -0x8) | 0) >>> 0), (R.ebp >>> 0), 32); // 896bb3: cmp dword ptr [eax - 8], ebp
        if (!R.zf) { pc = 0x896bda; continue; } // 896bb6: jne 0x896bda
        pc = 0x896bb8; continue;
      case 0x896bb8:
        R.edx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 896bb8: mov edx, dword ptr [esp + 0x220]
        R.edi = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 896bbf: mov edi, dword ptr [eax - 4]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 896bc2: cmp edi, edx
        if (!R.zf) { pc = 0x896bda; continue; } // 896bc4: jne 0x896bda
        pc = 0x896bc6; continue;
      case 0x896bc6:
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 896bc6: mov dword ptr [eax], 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5f0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 896bcc: mov dl, byte ptr [esi + 0x5f0]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 896bd2: dec dl
        R.m.w8(((R.esi + 0x5f0) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 896bd4: mov byte ptr [esi + 0x5f0], dl
        pc = 0x896bda; continue;
      case 0x896bda:
        R.eax = (R.add((R.eax >>> 0), 0x5c, 32)) | 0; // 896bda: add eax, 0x5c
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 896bdd: dec ecx
        if (!R.zf) { pc = 0x896bae; continue; } // 896bde: jne 0x896bae
        pc = 0x896be0; continue;
      case 0x896be0:
        R.edi = (R.pop()) | 0; // 896be0: pop edi
        R.esi = (R.pop()) | 0; // 896be1: pop esi
        R.ebp = (R.pop()) | 0; // 896be2: pop ebp
        R.eax = (0x1) | 0; // 896be3: mov eax, 1
        R.ebx = (R.pop()) | 0; // 896be8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 896be9: add esp, 0x200
        return R.ret(4); // 896bef: ret 0x10
      case 0x896bf2:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 896bf2: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 896bf9: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 896bfd: push eax
        R.push((R.ecx >>> 0)); // 896bfe: push ecx
        R.push((R.edi >>> 0)); // 896bff: push edi
        R.push((R.edi >>> 0)); // 896c00: push edi
        R.push(0xa8b908); // 896c01: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 896c06: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 896c0b: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 896c0e: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 896c15: lea eax, [esp + 0x10]
        R.push(0x31d); // 896c19: push 0x31d
        R.push((R.edx >>> 0)); // 896c1e: push edx
        pc = 0x896c1f; continue;
      case 0x896c1f:
        R.push((R.eax >>> 0)); // 896c1f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 896c20: call 0x90d130
        R.push((R.eax >>> 0)); // 896c25: push eax
        R.push(0x9870e8); // 896c26: push 0x9870e8
        R.push(0xae24d0); // 896c2b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 896c30: call 0x944c9f
        R.push((R.edi >>> 0)); // 896c35: push edi
        R.push(0xae24d0); // 896c36: push 0xae24d0
        R.push(0x9870e0); // 896c3b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 896c40: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 896c45: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 896c48: mov dword ptr [0xb67a34], edi
        pc = 0x896c4e; continue;
      case 0x896c4e:
        R.edi = (R.pop()) | 0; // 896c4e: pop edi
        R.esi = (R.pop()) | 0; // 896c4f: pop esi
        R.ebp = (R.pop()) | 0; // 896c50: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 896c51: xor eax, eax
        R.ebx = (R.pop()) | 0; // 896c53: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 896c54: add esp, 0x200
        return R.ret(4); // 896c5a: ret 0x10
      default: throw new Error(`f_896a90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
