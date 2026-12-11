// 0x839a80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549ef0=2tc, 5a8f60=0, 5cc7d0=0, 5e8290=9, 839e60=1tc, 83a9d0=1tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_839a80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x839a80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x839a80:
        R.eax = (0) | 0; // 839a80: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 839a86: push -1
        R.push(0x96245b); // 839a88: push 0x96245b
        R.push((R.eax >>> 0)); // 839a8d: push eax
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 839a8e: mov eax, dword ptr [0xae235c]
        /* fs */ // 839a93: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 839a9a: sub esp, 0x218
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 839aa0: lea eax, [eax + eax*8]
        R.push((R.ebx >>> 0)); // 839aa3: push ebx
        R.push((R.ebp >>> 0)); // 839aa4: push ebp
        R.push((R.esi >>> 0)); // 839aa5: push esi
        R.push((R.edi >>> 0)); // 839aa6: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 839aa7: mov ebp, ecx
        R.push((R.eax >>> 0)); // 839aa9: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 839aaa: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 839aaf: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 839ab1: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 839ab4: cmp eax, ebx
        R.m.w32(((R.ebp + 0xdc) | 0) >>> 0, (R.eax >>> 0)); // 839ab6: mov dword ptr [ebp + 0xdc], eax
        if (!R.zf) { pc = 0x839b28; continue; } // 839abc: jne 0x839b28
        pc = 0x839abe; continue;
      case 0x839abe:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 839abe: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 839ac2: lea edx, [esp + 0x128]
        R.push((R.ecx >>> 0)); // 839ac9: push ecx
        R.push((R.edx >>> 0)); // 839aca: push edx
        R.push((R.ebx >>> 0)); // 839acb: push ebx
        R.push((R.ebx >>> 0)); // 839acc: push ebx
        R.push(0xa825a4); // 839acd: push 0xa825a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 839ad2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 839ad7: add esp, 0x14
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 839ada: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 839ade: lea ecx, [esp + 0x128]
        R.push(0x54); // 839ae5: push 0x54
        R.push((R.eax >>> 0)); // 839ae7: push eax
        R.push((R.ecx >>> 0)); // 839ae8: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 839ae9: call 0x90d130
        R.push((R.eax >>> 0)); // 839aee: push eax
        R.push(0x9870e8); // 839aef: push 0x9870e8
        R.push(0xae24d0); // 839af4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 839af9: call 0x944c9f
        R.push((R.ebx >>> 0)); // 839afe: push ebx
        R.push(0xae24d0); // 839aff: push 0xae24d0
        R.push(0x9870e0); // 839b04: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 839b09: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 839b0e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 839b11: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 839b17: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 839b1c: call 0x5a8f60
        R.push(0xffffffff); // 839b21: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 839b23: call 0x945934
        pc = 0x839b28; continue;
      case 0x839b28:
        R.edi = (((R.ebp + 0x18) | 0)) | 0; // 839b28: lea edi, [ebp + 0x18]
        R.ecx = (0x20) | 0; // 839b2b: mov ecx, 0x20
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 839b30: xor eax, eax
        R.str('rep stosd'); // 839b32: rep stosd dword ptr es:[edi], eax
        R.eax = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 839b34: mov eax, dword ptr [esp + 0x238]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 839b3b: cmp eax, ebx
        if (R.zf) { pc = 0x839b4c; continue; } // 839b3d: je 0x839b4c
        pc = 0x839b3f; continue;
      case 0x839b3f:
        R.push((R.eax >>> 0)); // 839b3f: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 839b40: mov ecx, ebp
        R.call(0x83a9d0, { n: 1, thisEcx: true, calleeClean: true }); // 839b42: call 0x83a9d0
        pc = 0x839cfd; continue; // 839b47: jmp 0x839cfd
      case 0x839b4c:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 839b4c: mov eax, dword ptr [0xae235c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 839b51: mov dword ptr [esp + 0x14], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 839b55: cmp eax, ebx
        if (R.cLE) { pc = 0x839ce2; continue; } // 839b57: jle 0x839ce2
        pc = 0x839b5d; continue;
      case 0x839b5d:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 839b5d: xor edi, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 839b5f: mov dword ptr [esp + 0x10], ebx
        pc = 0x839b63; continue;
      case 0x839b63:
        R.push(0x5c8); // 839b63: push 0x5c8
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 839b68: call 0x944e46
        R.edx = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839b6d: mov edx, dword ptr [ebp + 0xdc]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 839b73: add esp, 4
        R.m.w32(((R.edi + R.edx) | 0) >>> 0, (R.eax >>> 0)); // 839b76: mov dword ptr [edi + edx], eax
        R.eax = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839b79: mov eax, dword ptr [ebp + 0xdc]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 839b7f: add eax, edi
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebx >>> 0), 32); // 839b81: cmp dword ptr [eax], ebx
        if (R.zf) { pc = 0x839d1a; continue; } // 839b83: je 0x839d1a
        pc = 0x839b89; continue;
      case 0x839b89:
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 839b89: mov byte ptr [eax + 4], bl
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 839b8c: mov edx, dword ptr [0xae23b4]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 839b92: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839b96: mov ecx, dword ptr [ebp + 0xdc]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 839b9c: xor esi, esi
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 839b9e: mov dx, word ptr [eax + edx + 0x80]
        R.m.w16(((R.edi + R.ecx + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 839ba6: mov word ptr [edi + ecx + 5], dx
        R.eax = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839bab: mov eax, dword ptr [ebp + 0xdc]
        R.m.w8(((R.edi + R.eax + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 839bb1: mov byte ptr [edi + eax + 8], bl
        pc = 0x839bb5; continue;
      case 0x839bb5:
        R.ecx = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839bb5: mov ecx, dword ptr [ebp + 0xdc]
        R.push(0x7cd); // 839bbb: push 0x7cd
        R.push(0x1); // 839bc0: push 1
        R.edx = (R.m.u32(((R.edi + R.ecx) | 0) >>> 0)) | 0; // 839bc2: mov edx, dword ptr [edi + ecx]
        R.m.w8(((R.edx + R.esi) | 0) >>> 0, 0xb); // 839bc5: mov byte ptr [edx + esi], 0xb
        R.eax = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839bc9: mov eax, dword ptr [ebp + 0xdc]
        R.ecx = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 839bcf: mov ecx, dword ptr [edi + eax]
        R.m.w16(((R.ecx + R.esi + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 839bd2: mov word ptr [ecx + esi + 1], bx
        R.edx = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839bd7: mov edx, dword ptr [ebp + 0xdc]
        R.eax = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 839bdd: mov eax, dword ptr [edi + edx]
        R.m.w32(((R.eax + R.esi + 0x3) | 0) >>> 0, (R.ebx >>> 0)); // 839be0: mov dword ptr [eax + esi + 3], ebx
        R.ecx = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839be4: mov ecx, dword ptr [ebp + 0xdc]
        R.edx = (R.m.u32(((R.edi + R.ecx) | 0) >>> 0)) | 0; // 839bea: mov edx, dword ptr [edi + ecx]
        R.m.w32(((R.edx + R.esi + 0x7) | 0) >>> 0, (R.ebx >>> 0)); // 839bed: mov dword ptr [edx + esi + 7], ebx
        R.eax = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839bf1: mov eax, dword ptr [ebp + 0xdc]
        R.ecx = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 839bf7: mov ecx, dword ptr [edi + eax]
        R.m.w32(((R.ecx + R.esi + 0xb) | 0) >>> 0, (R.ebx >>> 0)); // 839bfa: mov dword ptr [ecx + esi + 0xb], ebx
        R.edx = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839bfe: mov edx, dword ptr [ebp + 0xdc]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 839c04: or ecx, 0xffffffff
        R.eax = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 839c07: mov eax, dword ptr [edi + edx]
        R.m.w32(((R.eax + R.esi + 0xf) | 0) >>> 0, (R.ecx >>> 0)); // 839c0a: mov dword ptr [eax + esi + 0xf], ecx
        R.edx = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839c0e: mov edx, dword ptr [ebp + 0xdc]
        R.eax = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 839c14: mov eax, dword ptr [edi + edx]
        R.m.w32(((R.eax + R.esi + 0x13) | 0) >>> 0, (R.ecx >>> 0)); // 839c17: mov dword ptr [eax + esi + 0x13], ecx
        R.edx = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839c1b: mov edx, dword ptr [ebp + 0xdc]
        R.eax = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 839c21: mov eax, dword ptr [edi + edx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 839c24: mov dl, byte ptr [eax + esi + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x1e, 8)) & 0xff) << 0)) | 0; // 839c28: or dl, 0x1e
        R.eax = (((R.eax + R.esi + 0x24) | 0)) | 0; // 839c2b: lea eax, [eax + esi + 0x24]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 839c2f: mov byte ptr [eax], dl
        R.edx = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839c31: mov edx, dword ptr [ebp + 0xdc]
        R.eax = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 839c37: mov eax, dword ptr [edi + edx]
        R.m.w32(((R.eax + R.esi + 0x17) | 0) >>> 0, (R.ecx >>> 0)); // 839c3a: mov dword ptr [eax + esi + 0x17], ecx
        R.ecx = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839c3e: mov ecx, dword ptr [ebp + 0xdc]
        R.edx = (R.m.u32(((R.edi + R.ecx) | 0) >>> 0)) | 0; // 839c44: mov edx, dword ptr [edi + ecx]
        R.eax = (((R.edx + R.esi + 0x24) | 0)) | 0; // 839c47: lea eax, [edx + esi + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 839c4b: mov dl, byte ptr [edx + esi + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 839c4f: and dl, 0xfe
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 839c52: mov byte ptr [eax], dl
        R.eax = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839c54: mov eax, dword ptr [ebp + 0xdc]
        R.ecx = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 839c5a: mov ecx, dword ptr [edi + eax]
        R.m.w8(((R.ecx + R.esi + 0x23) | 0) >>> 0, 0xff); // 839c5d: mov byte ptr [ecx + esi + 0x23], 0xff
        R.edx = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839c62: mov edx, dword ptr [ebp + 0xdc]
        R.eax = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 839c68: mov eax, dword ptr [edi + edx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 839c6b: mov cl, byte ptr [eax + esi + 0x24]
        R.eax = (((R.eax + R.esi + 0x24) | 0)) | 0; // 839c6f: lea eax, [eax + esi + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xdf, 8)) & 0xff) << 0)) | 0; // 839c73: and cl, 0xdf
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 839c76: mov byte ptr [eax], cl
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 839c78: lea ecx, [esp + 0x20]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 839c7c: call 0x549ef0
        R.edx = (R.m.u32(((R.ebp + 0xdc) | 0) >>> 0)) | 0; // 839c81: mov edx, dword ptr [ebp + 0xdc]
        R.push((R.eax >>> 0)); // 839c87: push eax
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 839c88: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x234) | 0) >>> 0, (R.ebx >>> 0)); // 839c8c: mov dword ptr [esp + 0x234], ebx
        R.eax = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 839c93: mov eax, dword ptr [edi + edx]
        R.push((R.ecx >>> 0)); // 839c96: push ecx
        R.ecx = (((R.eax + R.esi + 0x1b) | 0)) | 0; // 839c97: lea ecx, [eax + esi + 0x1b]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 839c9b: call 0x417c10
        R.esi = (R.add((R.esi >>> 0), 0x25, 32)) | 0; // 839ca0: add esi, 0x25
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, 0xffffffff); // 839ca3: mov dword ptr [esp + 0x230], 0xffffffff
        R.sub((R.esi >>> 0), 0x5c8, 32); // 839cae: cmp esi, 0x5c8
        if (R.cL) { pc = 0x839bb5; continue; } // 839cb4: jl 0x839bb5
        pc = 0x839cba; continue;
      case 0x839cba:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 839cba: mov eax, dword ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 839cbe: mov esi, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 839cc2: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 839cc8: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 839cc9: add esi, 0x245
        R.edi = (R.add((R.edi >>> 0), 0x9, 32)) | 0; // 839ccf: add edi, 9
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 839cd2: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 839cd4: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 839cd8: mov dword ptr [esp + 0x10], esi
        if (R.cL) { pc = 0x839b63; continue; } // 839cdc: jl 0x839b63
        pc = 0x839ce2; continue;
      case 0x839ce2:
        R.push(0x1); // 839ce2: push 1
        R.ecx = ((R.ebp >>> 0)) | 0; // 839ce4: mov ecx, ebp
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 839ce6: mov dword ptr [ebp + 8], ebx
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 839ce9: mov dword ptr [ebp + 0xc], ebx
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 839cec: mov dword ptr [ebp + 0x10], ebx
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 839cef: mov dword ptr [ebp + 0x14], ebx
        R.m.w32(((R.ebp) | 0) >>> 0, (R.ebx >>> 0)); // 839cf2: mov dword ptr [ebp], ebx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 839cf5: mov dword ptr [ebp + 4], ebx
        R.call(0x839e60, { n: 1, thisEcx: true, calleeClean: true }); // 839cf8: call 0x839e60
        pc = 0x839cfd; continue;
      case 0x839cfd:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 839cfd: mov ecx, dword ptr [esp + 0x228]
        R.edi = (R.pop()) | 0; // 839d04: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 839d05: mov eax, ebp
        R.esi = (R.pop()) | 0; // 839d07: pop esi
        R.ebp = (R.pop()) | 0; // 839d08: pop ebp
        R.ebx = (R.pop()) | 0; // 839d09: pop ebx
        /* fs */ // 839d0a: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 839d11: add esp, 0x224
        return R.ret(1); // 839d17: ret 4
      case 0x839d1a:
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 839d1a: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 839d21: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 839d25: push ecx
        R.push((R.edx >>> 0)); // 839d26: push edx
        R.push((R.ebx >>> 0)); // 839d27: push ebx
        R.push((R.ebx >>> 0)); // 839d28: push ebx
        R.push(0xa825a4); // 839d29: push 0xa825a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 839d2e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 839d33: add esp, 0x14
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 839d36: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 839d3d: lea ecx, [esp + 0x28]
        R.push(0x6f); // 839d41: push 0x6f
        R.push((R.eax >>> 0)); // 839d43: push eax
        R.push((R.ecx >>> 0)); // 839d44: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 839d45: call 0x90d130
        R.push((R.eax >>> 0)); // 839d4a: push eax
        R.push(0x9870e8); // 839d4b: push 0x9870e8
        R.push(0xae24d0); // 839d50: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 839d55: call 0x944c9f
        R.push((R.ebx >>> 0)); // 839d5a: push ebx
        R.push(0xae24d0); // 839d5b: push 0xae24d0
        R.push(0x9870e0); // 839d60: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 839d65: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 839d6a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 839d6d: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 839d73: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 839d78: call 0x5a8f60
        R.push(0xffffffff); // 839d7d: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 839d7f: call 0x945934
      default: throw new Error(`f_839a80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
