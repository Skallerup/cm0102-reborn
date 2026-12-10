// 0x682b30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 6834f0=2, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t, 945333=4, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_682b30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x682b30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x682b30:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 682b30: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 682b36: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 682b37: mov ebx, ecx
        R.push((R.esi >>> 0)); // 682b39: push esi
        R.push(0x3b); // 682b3a: push 0x3b
        R.eax = (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 682b3c: movsx eax, word ptr [ebx + 0x3e]
        R.push((R.eax >>> 0)); // 682b40: push eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 682b41: mov dword ptr [esp + 0x18], ebx
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 682b45: call 0x945501
        R.esi = ((R.eax >>> 0)) | 0; // 682b4a: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 682b4c: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 682b4f: test esi, esi
        if (!R.zf) { pc = 0x682bba; continue; } // 682b51: jne 0x682bba
        pc = 0x682b53; continue;
      case 0x682b53:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 682b53: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 682b57: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 682b5e: push ecx
        R.push((R.edx >>> 0)); // 682b5f: push edx
        R.push((R.eax >>> 0)); // 682b60: push eax
        R.push((R.eax >>> 0)); // 682b61: push eax
        R.push(0x9f15f4); // 682b62: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 682b67: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 682b6c: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 682b6f: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 682b73: lea ecx, [esp + 0x118]
        R.push(0x17d); // 682b7a: push 0x17d
        R.push((R.eax >>> 0)); // 682b7f: push eax
        R.push((R.ecx >>> 0)); // 682b80: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 682b81: call 0x90d130
        R.push((R.eax >>> 0)); // 682b86: push eax
        R.push(0x9870e8); // 682b87: push 0x9870e8
        R.push(0xae24d0); // 682b8c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 682b91: call 0x944c9f
        R.push((R.esi >>> 0)); // 682b96: push esi
        R.push(0xae24d0); // 682b97: push 0xae24d0
        R.push(0x9870e0); // 682b9c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 682ba1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 682ba6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 682ba9: mov dword ptr [0xb67a34], esi
        R.esi = (R.pop()) | 0; // 682baf: pop esi
        R.ebx = (R.pop()) | 0; // 682bb0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 682bb1: add esp, 0x210
        return R.ret(1); // 682bb7: ret 4
      case 0x682bba:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 682bba: xor edx, edx
        R.push((R.ebp >>> 0)); // 682bbc: push ebp
        R.sub(R.m.u16(((R.ebx + 0x3e) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 682bbd: cmp word ptr [ebx + 0x3e], dx
        R.ebp = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 682bc1: mov ebp, dword ptr [esp + 0x220]
        R.push((R.edi >>> 0)); // 682bc8: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 682bc9: mov dword ptr [esp + 0x10], edx
        if (R.cLE) { pc = 0x682d1a; continue; } // 682bcd: jle 0x682d1a
        pc = 0x682bd3; continue;
      case 0x682bd3:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682bd3: movsx eax, dx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 682bd6: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 682bdd: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 682bdf: lea ecx, [eax + ecx*4]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 682be2: lea ecx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.ecx + R.ebp) | 0) >>> 0)) | 0; // 682be5: mov eax, dword ptr [ecx + ebp]
        R.m.w32(((R.ecx + R.esi) | 0) >>> 0, (R.eax >>> 0)); // 682be8: mov dword ptr [ecx + esi], eax
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 682beb: mov di, word ptr [ebx + 0x3e]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 682bef: xor eax, eax
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 682bf1: test di, di
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 682bf4: mov dword ptr [esp + 0x14], eax
        if (R.cLE) { pc = 0x682d0b; continue; } // 682bf8: jle 0x682d0b
        pc = 0x682bfe; continue;
      case 0x682bfe:
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 682bfe: cmp dx, ax
        if (R.zf) { pc = 0x682ced; continue; } // 682c01: je 0x682ced
        pc = 0x682c07; continue;
      case 0x682c07:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682c07: movsx eax, ax
        R.edx = (((R.eax * 8) | 0)) | 0; // 682c0a: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 682c11: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 682c13: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 682c16: add eax, ebp
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 682c18: lea ebx, [eax + edx*2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.ebp + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 682c1b: mov dx, word ptr [ecx + ebp + 0x19]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x19) | 0) >>> 0), 16); // 682c20: cmp dx, word ptr [ebx + 0x19]
        if (!R.zf) { pc = 0x682ced; continue; } // 682c24: jne 0x682ced
        pc = 0x682c2a; continue;
      case 0x682c2a:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682c2a: movsx eax, di
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 682c2d: xor edx, edx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 682c2f: dec eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 682c30: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 682c32: mov dword ptr [esp + 0x1c], eax
        if (R.cLE) { pc = 0x682ced; continue; } // 682c36: jle 0x682ced
        pc = 0x682c3c; continue;
      case 0x682c3c:
        R.edi = (R.m.u32(((R.ecx + R.ebp + 0x5) | 0) >>> 0)) | 0; // 682c3c: mov edi, dword ptr [ecx + ebp + 5]
        R.ebx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 682c40: mov ebx, dword ptr [ebx]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 682c42: xor eax, eax
        pc = 0x682c44; continue;
      case 0x682c44:
        R.ebp = (((R.eax * 8) | 0)) | 0; // 682c44: lea ebp, [eax*8]
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 682c4b: sub ebp, eax
        R.sub(R.m.u32(((R.edi + R.ebp * 2) | 0) >>> 0), (R.ebx >>> 0), 32); // 682c4d: cmp dword ptr [edi + ebp*2], ebx
        if (R.zf) { pc = 0x682c6a; continue; } // 682c50: je 0x682c6a
        pc = 0x682c52; continue;
      case 0x682c52:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 682c52: mov ebp, dword ptr [esp + 0x1c]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 682c56: inc edx
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682c57: movsx eax, dx
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 682c5a: cmp eax, ebp
        if (R.cL) { pc = 0x682c44; continue; } // 682c5c: jl 0x682c44
        pc = 0x682c5e; continue;
      case 0x682c5e:
        R.ebp = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 682c5e: mov ebp, dword ptr [esp + 0x224]
        pc = 0x682ced; continue; // 682c65: jmp 0x682ced
      case 0x682c6a:
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682c6a: movsx edx, dx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682c6d: mov bl, byte ptr [ecx + esi + 0x11]
        R.ebp = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 682c71: mov ebp, dword ptr [esp + 0x224]
        R.eax = (((R.edx * 8) | 0)) | 0; // 682c78: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 682c7f: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 682c81: shl eax, 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682c83: mov dl, byte ptr [edi + eax + 4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 682c87: add bl, dl
        R.m.w8(((R.ecx + R.esi + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 682c89: mov byte ptr [ecx + esi + 0x11], bl
        R.edx = (R.m.u32(((R.ecx + R.ebp + 0x5) | 0) >>> 0)) | 0; // 682c8d: mov edx, dword ptr [ecx + ebp + 5]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682c91: mov bl, byte ptr [ecx + esi + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682c95: mov dl, byte ptr [eax + edx + 5]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 682c99: add bl, dl
        R.m.w8(((R.ecx + R.esi + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 682c9b: mov byte ptr [ecx + esi + 0x12], bl
        R.edx = (R.m.u32(((R.ecx + R.ebp + 0x5) | 0) >>> 0)) | 0; // 682c9f: mov edx, dword ptr [ecx + ebp + 5]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682ca3: mov bl, byte ptr [ecx + esi + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682ca7: mov dl, byte ptr [eax + edx + 6]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 682cab: add bl, dl
        R.m.w8(((R.ecx + R.esi + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 682cad: mov byte ptr [ecx + esi + 0x13], bl
        R.edx = (R.m.u32(((R.ecx + R.ebp + 0x5) | 0) >>> 0)) | 0; // 682cb1: mov edx, dword ptr [ecx + ebp + 5]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682cb5: mov bl, byte ptr [ecx + esi + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682cb9: mov dl, byte ptr [eax + edx + 7]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 682cbd: add bl, dl
        R.m.w8(((R.ecx + R.esi + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 682cbf: mov byte ptr [ecx + esi + 0x14], bl
        R.edx = (R.m.u32(((R.ecx + R.ebp + 0x5) | 0) >>> 0)) | 0; // 682cc3: mov edx, dword ptr [ecx + ebp + 5]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 682cc7: mov dx, word ptr [eax + edx + 8]
        R.m.w16(((R.ecx + R.esi + 0x15) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.esi + 0x15) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 682ccc: add word ptr [ecx + esi + 0x15], dx
        R.edx = (R.m.u32(((R.ecx + R.ebp + 0x5) | 0) >>> 0)) | 0; // 682cd1: mov edx, dword ptr [ecx + ebp + 5]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 682cd5: mov dx, word ptr [eax + edx + 0xa]
        R.m.w16(((R.ecx + R.esi + 0x17) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.esi + 0x17) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 682cda: add word ptr [ecx + esi + 0x17], dx
        R.edx = (R.m.u32(((R.ecx + R.ebp + 0x5) | 0) >>> 0)) | 0; // 682cdf: mov edx, dword ptr [ecx + ebp + 5]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 682ce3: mov ax, word ptr [eax + edx + 0xc]
        R.m.w16(((R.ecx + R.esi + 0x19) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.esi + 0x19) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 682ce8: add word ptr [ecx + esi + 0x19], ax
        pc = 0x682ced; continue;
      case 0x682ced:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 682ced: mov ebx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 682cf1: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 682cf5: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 682cf9: inc eax
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 682cfa: mov di, word ptr [ebx + 0x3e]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 682cfe: mov dword ptr [esp + 0x14], eax
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 682d02: cmp ax, di
        if (R.cL) { pc = 0x682bfe; continue; } // 682d05: jl 0x682bfe
        pc = 0x682d0b; continue;
      case 0x682d0b:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 682d0b: inc edx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x3e) | 0) >>> 0), 16); // 682d0c: cmp dx, word ptr [ebx + 0x3e]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 682d10: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x682bd3; continue; } // 682d14: jl 0x682bd3
        pc = 0x682d1a; continue;
      case 0x682d1a:
        R.ecx = (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 682d1a: movsx ecx, word ptr [ebx + 0x3e]
        R.push(0x6834f0); // 682d1e: push 0x6834f0
        R.push(0x3b); // 682d23: push 0x3b
        R.push((R.ecx >>> 0)); // 682d25: push ecx
        R.push((R.esi >>> 0)); // 682d26: push esi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 682d27: call 0x945333
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 682d2c: mov dx, word ptr [ebx + 0x3e]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 682d30: add esp, 0x10
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 682d33: xor edi, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 682d35: mov dword ptr [esp + 0x14], edx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 682d39: test dx, dx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 682d3c: mov dword ptr [esp + 0x10], edi
        if (R.cLE) { pc = 0x682df4; continue; } // 682d40: jle 0x682df4
        pc = 0x682d46; continue;
      case 0x682d46:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 682d46: xor ecx, ecx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 682d48: test dx, dx
        if (R.cLE) { pc = 0x682d9c; continue; } // 682d4b: jle 0x682d9c
        pc = 0x682d4d; continue;
      case 0x682d4d:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682d4d: movsx eax, di
        R.edi = (((R.eax * 8) | 0)) | 0; // 682d50: lea edi, [eax*8]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 682d57: sub edi, eax
        R.edi = (((R.eax + R.edi * 4) | 0)) | 0; // 682d59: lea edi, [eax + edi*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 682d5c: add eax, esi
        R.edi = (R.m.u32(((R.eax + R.edi * 2) | 0) >>> 0)) | 0; // 682d5e: mov edi, dword ptr [eax + edi*2]
        pc = 0x682d61; continue;
      case 0x682d61:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682d61: movsx eax, cx
        R.ebx = (((R.eax * 8) | 0)) | 0; // 682d64: lea ebx, [eax*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 682d6b: sub ebx, eax
        R.ebx = (((R.eax + R.ebx * 4) | 0)) | 0; // 682d6d: lea ebx, [eax + ebx*4]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 682d70: add eax, ebp
        R.sub((R.edi >>> 0), R.m.u32(((R.eax + R.ebx * 2) | 0) >>> 0), 32); // 682d72: cmp edi, dword ptr [eax + ebx*2]
        if (R.zf) { pc = 0x682d7f; continue; } // 682d75: je 0x682d7f
        pc = 0x682d77; continue;
      case 0x682d77:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 682d77: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 682d78: cmp cx, dx
        if (R.cL) { pc = 0x682d61; continue; } // 682d7b: jl 0x682d61
        pc = 0x682d7d; continue;
      case 0x682d7d:
        pc = 0x682d98; continue; // 682d7d: jmp 0x682d98
      case 0x682d7f:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682d7f: movsx eax, cx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 682d82: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 682d89: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 682d8b: lea edx, [eax + ecx*4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682d8e: mov cl, byte ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 682d92: add eax, ebp
        R.m.w8(((R.eax + R.edx * 2 + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 682d94: mov byte ptr [eax + edx*2 + 4], cl
        pc = 0x682d98; continue;
      case 0x682d98:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 682d98: mov edi, dword ptr [esp + 0x10]
        pc = 0x682d9c; continue;
      case 0x682d9c:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 682d9c: mov ebx, dword ptr [esp + 0x18]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682da0: movsx eax, di
        R.edx = (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 682da3: movsx edx, word ptr [ebx + 0x3e]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 682da7: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 682daa: cmp ecx, edx
        if (!R.cL) { pc = 0x682de2; continue; } // 682dac: jge 0x682de2
        pc = 0x682dae; continue;
      case 0x682dae:
        R.edx = (((R.ecx * 8) | 0)) | 0; // 682dae: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 682db5: sub edx, ecx
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 682db7: lea edx, [ecx + edx*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 682dba: add ecx, esi
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 682dbc: lea edx, [ecx + edx*2]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 682dbf: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 682dc6: sub ecx, eax
        R.push((R.edx >>> 0)); // 682dc8: push edx
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 682dc9: lea edx, [eax + ecx*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 682dcc: add eax, esi
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 682dce: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 682dd1: push ecx
        R.call(0x6834f0, { n: 2, thisEcx: false, calleeClean: false }); // 682dd2: call 0x6834f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 682dd7: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 682dda: test eax, eax
        if (R.zf) { pc = 0x682de2; continue; } // 682ddc: je 0x682de2
        pc = 0x682dde; continue;
      case 0x682dde:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x14) | 0) >>> 0), -1, 32)); // 682dde: dec dword ptr [esp + 0x14]
        pc = 0x682de2; continue;
      case 0x682de2:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 682de2: mov dx, word ptr [ebx + 0x3e]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 682de6: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 682de7: cmp di, dx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 682dea: mov dword ptr [esp + 0x10], edi
        if (R.cL) { pc = 0x682d46; continue; } // 682dee: jl 0x682d46
        pc = 0x682df4; continue;
      case 0x682df4:
        R.push((R.esi >>> 0)); // 682df4: push esi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 682df5: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 682dfa: add esp, 4
        R.edi = (R.pop()) | 0; // 682dfd: pop edi
        R.ebp = (R.pop()) | 0; // 682dfe: pop ebp
        R.esi = (R.pop()) | 0; // 682dff: pop esi
        R.ebx = (R.pop()) | 0; // 682e00: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 682e01: add esp, 0x210
        return R.ret(1); // 682e07: ret 4
      default: throw new Error(`f_682b30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
