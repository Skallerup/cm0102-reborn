// 0x7e7d50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 556940=2tc, 556e90=3tc, 557280=3c, 68d1b0=0t, 68d1f0=1tc, 7e82e0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e7d50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e7d50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e7d50:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 7e7d50: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 7e7d53: push ebx
        R.push((R.ebp >>> 0)); // 7e7d54: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 7e7d55: mov ebp, ecx
        R.push((R.esi >>> 0)); // 7e7d57: push esi
        R.push((R.edi >>> 0)); // 7e7d58: push edi
        R.eax = (R.m.u32(((R.ebp + 0x7) | 0) >>> 0)) | 0; // 7e7d59: mov eax, dword ptr [ebp + 7]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e7d5c: test eax, eax
        if (R.zf) { pc = 0x7e7ec1; continue; } // 7e7d5e: je 0x7e7ec1
        pc = 0x7e7d64; continue;
      case 0x7e7d64:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 7e7d64: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 7e7d67: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x7) | 0) >>> 0)) | 0; // 7e7d6a: mov ecx, dword ptr [ebp + 7]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7e7d6d: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 7e7d72: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7e7d74: test esi, esi
        if (R.zf) { pc = 0x7e7ec1; continue; } // 7e7d76: je 0x7e7ec1
        pc = 0x7e7d7c; continue;
      case 0x7e7d7c:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7e7d7c: mov ebx, dword ptr [esp + 0x24]
        pc = 0x7e7d80; continue;
      case 0x7e7d80:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7e7d80: mov eax, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7e7d83: mov edx, dword ptr [ebx]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e7d85: mov cx, word ptr [esi + 0x16]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7e7d89: mov dword ptr [esp + 0x14], eax
        R.eax = (((R.esi + 0x14) | 0)) | 0; // 7e7d8d: lea eax, [esi + 0x14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7e7d90: mov dword ptr [esp + 0x10], edx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e7d94: mov di, word ptr [esp + 0x12]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 7e7d99: cmp di, cx
        if (R.cf) { pc = 0x7e7ec1; continue; } // 7e7d9c: jb 0x7e7ec1
        pc = 0x7e7da2; continue;
      case 0x7e7da2:
        if (!R.cBE) { pc = 0x7e7db4; continue; } // 7e7da2: ja 0x7e7db4
        pc = 0x7e7da4; continue;
      case 0x7e7da4:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7e7da4: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 7e7da6: cmp dx, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 7e7da9: setl cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7e7dac: test ecx, ecx
        if (!R.zf) { pc = 0x7e7ec1; continue; } // 7e7dae: jne 0x7e7ec1
        pc = 0x7e7db4; continue;
      case 0x7e7db4:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7e7db4: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 7e7db8: push eax
        R.push((R.ecx >>> 0)); // 7e7db9: push ecx
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 7e7dba: lea ecx, [esi + 4]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7e7dbd: call 0x417c10
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e7dc2: mov edx, dword ptr [esi + 0x1c]
        R.push(0x0); // 7e7dc5: push 0
        R.push((R.edx >>> 0)); // 7e7dc7: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 7e7dc8: mov ecx, ebp
        R.call(0x7e82e0, { n: 2, thisEcx: true, calleeClean: true }); // 7e7dca: call 0x7e82e0
        R.edi = ((R.eax >>> 0)) | 0; // 7e7dcf: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7e7dd1: test edi, edi
        if (!R.zf) { pc = 0x7e7dec; continue; } // 7e7dd3: jne 0x7e7dec
        pc = 0x7e7dd5; continue;
      case 0x7e7dd5:
        R.ecx = (R.m.u32(((R.ebp + 0x7) | 0) >>> 0)) | 0; // 7e7dd5: mov ecx, dword ptr [ebp + 7]
        R.push((R.esi >>> 0)); // 7e7dd8: push esi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 7e7dd9: call 0x68d1f0
        R.eax = (R.m.u32(((R.ebp + 0x7) | 0) >>> 0)) | 0; // 7e7dde: mov eax, dword ptr [ebp + 7]
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 7e7de1: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 7e7de4: mov dword ptr [eax + 0xa], ecx
        pc = 0x7e7eaf; continue; // 7e7de7: jmp 0x7e7eaf
      case 0x7e7dec:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e7dec: mov dl, byte ptr [ebp + 5]
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e7def: mov eax, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e7df2: mov ecx, dword ptr [0xae28f0]
        R.push(0x0); // 7e7df8: push 0
        R.push((R.edx >>> 0)); // 7e7dfa: push edx
        R.push((R.eax >>> 0)); // 7e7dfb: push eax
        R.call(0x556e90, { n: 3, thisEcx: true, calleeClean: true }); // 7e7dfc: call 0x556e90
        R.sub(R.m.u16(((R.edi + 0x6) | 0) >>> 0), 0xffff, 16); // 7e7e01: cmp word ptr [edi + 6], -1
        if (!R.zf) { pc = 0x7e7e27; continue; } // 7e7e06: jne 0x7e7e27
        pc = 0x7e7e08; continue;
      case 0x7e7e08:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e7e08: mov dl, byte ptr [esi + 0x13]
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e7e0b: mov ecx, dword ptr [esi + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 7e7e0e: and dl, 0xfe
        R.push((R.esi >>> 0)); // 7e7e11: push esi
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e7e12: mov byte ptr [esi + 0x13], dl
        R.m.w8(((R.esi + 0x6f) | 0) >>> 0, 0x1); // 7e7e15: mov byte ptr [esi + 0x6f], 1
        R.push((R.ecx >>> 0)); // 7e7e19: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e7e1a: mov ecx, dword ptr [0xae28f0]
        R.call(0x556940, { n: 2, thisEcx: true, calleeClean: true }); // 7e7e20: call 0x556940
        pc = 0x7e7e78; continue; // 7e7e25: jmp 0x7e7e78
      case 0x7e7e27:
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, R.logic(R.m.u8(((R.esi + 0x13) | 0) >>> 0) | 0x1, 8)); // 7e7e27: or byte ptr [esi + 0x13], 1
        R.eax = (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 7e7e2b: movsx eax, word ptr [edi + 6]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7e7e2f: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e7e32: mov eax, dword ptr [0xae28f0]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7e7e37: mov ecx, dword ptr [eax + 4]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 7e7e3a: lea eax, [ecx + edx*4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e7e3d: mov cl, byte ptr [esi]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 7e7e3f: cmp cl, 0xff
        if (R.zf) { pc = 0x7e7e55; continue; } // 7e7e42: je 0x7e7e55
        pc = 0x7e7e44; continue;
      case 0x7e7e44:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e7e44: mov dl, byte ptr [eax]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 7e7e46: cmp dl, 0xff
        if (R.zf) { pc = 0x7e7e51; continue; } // 7e7e49: je 0x7e7e51
        pc = 0x7e7e4b; continue;
      case 0x7e7e4b:
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7e7e4b: add dl, cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e7e4d: mov byte ptr [eax], dl
        pc = 0x7e7e74; continue; // 7e7e4f: jmp 0x7e7e74
      case 0x7e7e51:
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e7e51: mov byte ptr [eax], cl
        pc = 0x7e7e74; continue; // 7e7e53: jmp 0x7e7e74
      case 0x7e7e55:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e7e55: mov cx, word ptr [eax + 2]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 7e7e59: cmp cx, -1
        if (R.zf) { pc = 0x7e7e6c; continue; } // 7e7e5d: je 0x7e7e6c
        pc = 0x7e7e5f; continue;
      case 0x7e7e5f:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e7e5f: mov dx, word ptr [esi + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 7e7e63: add dx, cx
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7e7e66: mov word ptr [eax + 2], dx
        pc = 0x7e7e74; continue; // 7e7e6a: jmp 0x7e7e74
      case 0x7e7e6c:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e7e6c: mov cx, word ptr [esi + 2]
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7e7e70: mov word ptr [eax + 2], cx
        pc = 0x7e7e74; continue;
      case 0x7e7e74:
        R.m.w8(((R.eax + 0x13) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0x13) | 0) >>> 0) | 0x4, 8)); // 7e7e74: or byte ptr [eax + 0x13], 4
        pc = 0x7e7e78; continue;
      case 0x7e7e78:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e7e78: mov eax, dword ptr [esi + 0x1c]
        R.edx = (((R.esi + 0x20) | 0)) | 0; // 7e7e7b: lea edx, [esi + 0x20]
        R.push((R.edx >>> 0)); // 7e7e7e: push edx
        R.push((R.esi >>> 0)); // 7e7e7f: push esi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7e7e80: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7e7e83: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7e7e86: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7e7e89: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7e7e8e: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7e7e91: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e7e92: mov ecx, dword ptr [0xae28f0]
        R.call(0x557280, { n: 3, thisEcx: false, calleeClean: true }); // 7e7e98: call 0x557280
        R.ecx = (R.m.u32(((R.ebp + 0x7) | 0) >>> 0)) | 0; // 7e7e9d: mov ecx, dword ptr [ebp + 7]
        R.push((R.esi >>> 0)); // 7e7ea0: push esi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 7e7ea1: call 0x68d1f0
        R.eax = (R.m.u32(((R.ebp + 0x7) | 0) >>> 0)) | 0; // 7e7ea6: mov eax, dword ptr [ebp + 7]
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 7e7ea9: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 7e7eac: mov dword ptr [eax + 0xa], edx
        pc = 0x7e7eaf; continue;
      case 0x7e7eaf:
        R.ecx = (R.m.u32(((R.ebp + 0x7) | 0) >>> 0)) | 0; // 7e7eaf: mov ecx, dword ptr [ebp + 7]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7e7eb2: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 7e7eb7: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7e7eb9: test esi, esi
        if (!R.zf) { pc = 0x7e7d80; continue; } // 7e7ebb: jne 0x7e7d80
        pc = 0x7e7ec1; continue;
      case 0x7e7ec1:
        R.edi = (R.pop()) | 0; // 7e7ec1: pop edi
        R.esi = (R.pop()) | 0; // 7e7ec2: pop esi
        R.ebp = (R.pop()) | 0; // 7e7ec3: pop ebp
        R.ebx = (R.pop()) | 0; // 7e7ec4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7e7ec5: add esp, 0x10
        return R.ret(1); // 7e7ec8: ret 4
      default: throw new Error(`f_7e7d50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
