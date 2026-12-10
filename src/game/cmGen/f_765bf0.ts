// 0x765bf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 49ee70=1tc, 518640=0t, 518790=0t, 54a110=0t, 5e8290=9, 766290=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_765bf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x765bf0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x765bf0:
        R.push(0xffffffff); // 765bf0: push -1
        R.push(0x95da5a); // 765bf2: push 0x95da5a
        R.eax = (0) | 0; // 765bf7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 765bfd: push eax
        /* fs */ // 765bfe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 765c05: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 765c0b: push ebx
        R.push((R.ebp >>> 0)); // 765c0c: push ebp
        R.push((R.esi >>> 0)); // 765c0d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 765c0e: mov esi, ecx
        R.push((R.edi >>> 0)); // 765c10: push edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 765c11: mov dword ptr [esp + 0x18], esi
        R.call(0x518640, { n: 0, thisEcx: true, calleeClean: false }); // 765c15: call 0x518640
        R.edi = (((R.esi + 0xb2) | 0)) | 0; // 765c1a: lea edi, [esi + 0xb2]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 765c20: xor ebx, ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 765c22: mov ecx, edi
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, (R.ebx >>> 0)); // 765c24: mov dword ptr [esp + 0x224], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 765c2b: call 0x54a110
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x238) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 765c30: mov ax, word ptr [esp + 0x238]
        R.ecx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 765c38: mov ecx, dword ptr [esp + 0x230]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x23c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 765c3f: mov dl, byte ptr [esp + 0x23c]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 765c46: mov word ptr [esi + 0x40], ax
        R.eax = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 765c4a: mov eax, dword ptr [esp + 0x234]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 765c51: mov dword ptr [esi + 4], ecx
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 765c54: lea ecx, [esp + 0x10]
        R.ebp = (((R.esi + 0x3a) | 0)) | 0; // 765c58: lea ebp, [esi + 0x3a]
        R.push((R.eax >>> 0)); // 765c5b: push eax
        R.push((R.ecx >>> 0)); // 765c5c: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 765c5d: mov ecx, edi
        R.m.w8(((R.esp + 0x22c) | 0) >>> 0, 0x1); // 765c5f: mov byte ptr [esp + 0x22c], 1
        R.m.w32(((R.esi) | 0) >>> 0, 0x96d8ac); // 765c67: mov dword ptr [esi], 0x96d8ac
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 765c6d: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 765c74: mov dword ptr [esi + 0x2c], ebx
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 765c77: mov byte ptr [esi + 0x44], 0xff
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x1); // 765c7b: mov byte ptr [esi + 0x43], 1
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 765c7f: mov byte ptr [esi + 0xb1], bl
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 765c85: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 765c8b: mov byte ptr [esi + 0x42], dl
        R.m.w16(((R.ebp) | 0) >>> 0, 0xffff); // 765c8e: mov word ptr [ebp], 0xffff
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 765c94: call 0x417c10
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x240) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 765c99: mov dx, word ptr [esp + 0x240]
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 765ca1: mov ecx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 765ca8: mov al, 9
        R.m.w16(((R.esi + 0xba) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 765caa: mov word ptr [esi + 0xba], dx
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 765cb1: mov byte ptr [esi + 0x49], al
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 765cb4: mov byte ptr [esi + 0x4a], al
        R.m.w8(((R.esi + 0xac) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 765cb7: mov byte ptr [esi + 0xac], bl
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 765cbd: mov eax, dword ptr [ecx]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 765cbf: mov eax, dword ptr [eax + 0x69]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 765cc2: cmp eax, ebx
        if (R.zf) { pc = 0x765ccd; continue; } // 765cc4: je 0x765ccd
        pc = 0x765cc6; continue;
      case 0x765cc6:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 765cc6: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 765cc8: mov dword ptr [esi + 0x24], edx
        pc = 0x765cd4; continue; // 765ccb: jmp 0x765cd4
      case 0x765ccd:
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, 0xffffffff); // 765ccd: mov dword ptr [esi + 0x24], 0xffffffff
        pc = 0x765cd4; continue;
      case 0x765cd4:
        R.push((R.ecx >>> 0)); // 765cd4: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 765cd5: mov ecx, esi
        R.call(0x766290, { n: 1, thisEcx: true, calleeClean: true }); // 765cd7: call 0x766290
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 765cdc: test eax, eax
        if (!R.zf) { pc = 0x765d10; continue; } // 765cde: jne 0x765d10
        pc = 0x765ce0; continue;
      case 0x765ce0:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 765ce0: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 765ce4: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 765ceb: push eax
        R.push((R.ecx >>> 0)); // 765cec: push ecx
        R.push((R.ebx >>> 0)); // 765ced: push ebx
        R.push((R.ebx >>> 0)); // 765cee: push ebx
        R.push(0xa5ab00); // 765cef: push 0xa5ab00
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 765cf4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 765cf9: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 765cfc: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 765d00: lea eax, [esp + 0x11c]
        R.push(0x3c); // 765d07: push 0x3c
        R.push((R.edx >>> 0)); // 765d09: push edx
        R.push((R.eax >>> 0)); // 765d0a: push eax
        pc = 0x765dbf; continue; // 765d0b: jmp 0x765dbf
      case 0x765d10:
        R.push(0x5ce); // 765d10: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 765d15: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 765d1a: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 765d1d: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 765d21: cmp eax, ebx
        R.m.w8(((R.esp + 0x224) | 0) >>> 0, 0x2); // 765d23: mov byte ptr [esp + 0x224], 2
        if (R.zf) { pc = 0x765d37; continue; } // 765d2b: je 0x765d37
        pc = 0x765d2d; continue;
      case 0x765d2d:
        R.push((R.esi >>> 0)); // 765d2d: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 765d2e: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 765d30: call 0x49ee70
        pc = 0x765d39; continue; // 765d35: jmp 0x765d39
      case 0x765d37:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 765d37: xor eax, eax
        pc = 0x765d39; continue;
      case 0x765d39:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 765d39: cmp eax, ebx
        R.m.w8(((R.esp + 0x224) | 0) >>> 0, 0x1); // 765d3b: mov byte ptr [esp + 0x224], 1
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 765d43: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x765d74; continue; } // 765d46: jne 0x765d74
        pc = 0x765d48; continue;
      case 0x765d48:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 765d48: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 765d4f: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 765d53: push ecx
        R.push((R.edx >>> 0)); // 765d54: push edx
        R.push((R.ebx >>> 0)); // 765d55: push ebx
        R.push((R.ebx >>> 0)); // 765d56: push ebx
        R.push(0xa5ab00); // 765d57: push 0xa5ab00
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 765d5c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 765d61: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 765d64: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 765d6b: lea ecx, [esp + 0x1c]
        R.push(0x44); // 765d6f: push 0x44
        R.push((R.eax >>> 0)); // 765d71: push eax
        pc = 0x765dbe; continue; // 765d72: jmp 0x765dbe
      case 0x765d74:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 765d74: mov edx, dword ptr [esi]
        R.push((R.ebx >>> 0)); // 765d76: push ebx
        R.eax = (((R.esi + 0x3c) | 0)) | 0; // 765d77: lea eax, [esi + 0x3c]
        R.push((R.ebp >>> 0)); // 765d7a: push ebp
        R.push((R.eax >>> 0)); // 765d7b: push eax
        R.push(0xffffffff); // 765d7c: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 765d7e: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 765d80: call dword ptr [edx + 0x3c]
        R.ecx = ((R.esi >>> 0)) | 0; // 765d83: mov ecx, esi
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 765d85: mov dword ptr [esi + 0xa3], eax
        R.call(0x518790, { n: 0, thisEcx: true, calleeClean: false }); // 765d8b: call 0x518790
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 765d90: test eax, eax
        if (!R.cL) { pc = 0x765ded; continue; } // 765d92: jge 0x765ded
        pc = 0x765d94; continue;
      case 0x765d94:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 765d94: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 765d9b: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 765d9f: push ecx
        R.push((R.edx >>> 0)); // 765da0: push edx
        R.push((R.ebx >>> 0)); // 765da1: push ebx
        R.push((R.ebx >>> 0)); // 765da2: push ebx
        R.push(0xa5ab00); // 765da3: push 0xa5ab00
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 765da8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 765dad: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 765db0: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 765db7: lea ecx, [esp + 0x1c]
        R.push(0x4e); // 765dbb: push 0x4e
        R.push((R.eax >>> 0)); // 765dbd: push eax
        pc = 0x765dbe; continue;
      case 0x765dbe:
        R.push((R.ecx >>> 0)); // 765dbe: push ecx
        pc = 0x765dbf; continue;
      case 0x765dbf:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 765dbf: call 0x90d130
        R.push((R.eax >>> 0)); // 765dc4: push eax
        R.push(0x9870e8); // 765dc5: push 0x9870e8
        R.push(0xae24d0); // 765dca: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 765dcf: call 0x944c9f
        R.push((R.ebx >>> 0)); // 765dd4: push ebx
        R.push(0xae24d0); // 765dd5: push 0xae24d0
        R.push(0x9870e0); // 765dda: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 765ddf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 765de4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 765de7: mov dword ptr [0xb67a34], ebx
        pc = 0x765ded; continue;
      case 0x765ded:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 765ded: mov ecx, dword ptr [esp + 0x21c]
        R.eax = ((R.esi >>> 0)) | 0; // 765df4: mov eax, esi
        R.edi = (R.pop()) | 0; // 765df6: pop edi
        R.esi = (R.pop()) | 0; // 765df7: pop esi
        R.ebp = (R.pop()) | 0; // 765df8: pop ebp
        R.ebx = (R.pop()) | 0; // 765df9: pop ebx
        /* fs */ // 765dfa: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 765e01: add esp, 0x218
        return R.ret(6); // 765e07: ret 0x18
      default: throw new Error(`f_765bf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
