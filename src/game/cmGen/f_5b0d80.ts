// 0x5b0d80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b0d80=8tc, 5b1a00=2tc, 5b1ba0=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b0d80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b0d80;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5b0d80:
        R.esp = (R.sub((R.esp >>> 0), 0x50, 32)) | 0; // 5b0d80: sub esp, 0x50
        R.push((R.ebp >>> 0)); // 5b0d83: push ebp
        R.push((R.edi >>> 0)); // 5b0d84: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5b0d85: mov edi, ecx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edi >>> 0)); // 5b0d87: mov dword ptr [esp + 0x54], edi
        R.ebp = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5b0d8b: mov ebp, dword ptr [edi]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ebp >>> 0)); // 5b0d8d: mov dword ptr [esp + 0x4c], ebp
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), 0x0, 32); // 5b0d91: cmp dword ptr [ebp], 0
        if (!R.zf) { pc = 0x5b0da1; continue; } // 5b0d95: jne 0x5b0da1
        pc = 0x5b0d97; continue;
      case 0x5b0d97:
        R.edi = (R.pop()) | 0; // 5b0d97: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b0d98: xor eax, eax
        R.ebp = (R.pop()) | 0; // 5b0d9a: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 5b0d9b: add esp, 0x50
        return R.ret(8); // 5b0d9e: ret 0x20
      case 0x5b0da1:
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 5b0da1: mov eax, dword ptr [esp + 0x68]
        R.push((R.ebx >>> 0)); // 5b0da5: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 5b0da6: mov ebx, dword ptr [esp + 0x68]
        R.push((R.esi >>> 0)); // 5b0daa: push esi
        R.esi = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 5b0dab: mov esi, dword ptr [esp + 0x68]
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 5b0daf: test al, 0x80
        if (R.zf) { pc = 0x5b0ddd; continue; } // 5b0db1: je 0x5b0ddd
        pc = 0x5b0db3; continue;
      case 0x5b0db3:
        R.ecx = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 5b0db3: mov ecx, dword ptr [esp + 0x7c]
        R.edx = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 5b0db7: mov edx, dword ptr [esp + 0x74]
        R.eax = (R.logic((R.eax >>> 0) & 0xff7f, 32)) | 0; // 5b0dbb: and eax, 0xff7f
        R.push(0x0); // 5b0dc0: push 0
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 5b0dc2: mov dword ptr [esp + 0x74], eax
        R.push((R.ecx >>> 0)); // 5b0dc6: push ecx
        R.push(0x0); // 5b0dc7: push 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x50, 8)) & 0xff) << 0)) | 0; // 5b0dc9: or al, 0x50
        R.push((R.edx >>> 0)); // 5b0dcb: push edx
        R.push((R.eax >>> 0)); // 5b0dcc: push eax
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 5b0dcd: mov eax, dword ptr [esp + 0x78]
        R.push((R.ebx >>> 0)); // 5b0dd1: push ebx
        R.push((R.esi >>> 0)); // 5b0dd2: push esi
        R.push((R.eax >>> 0)); // 5b0dd3: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5b0dd4: mov ecx, edi
        R.call(0x5b0d80, { n: 8, thisEcx: true, calleeClean: true }); // 5b0dd6: call 0x5b0d80
        pc = 0x5b0dea; continue; // 5b0ddb: jmp 0x5b0dea
      case 0x5b0ddd:
        R.ecx = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 5b0ddd: mov ecx, dword ptr [esp + 0x74]
        R.push((R.ecx >>> 0)); // 5b0de1: push ecx
        R.push((R.eax >>> 0)); // 5b0de2: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5b0de3: mov ecx, edi
        R.call(0x5b1a00, { n: 2, thisEcx: true, calleeClean: true }); // 5b0de5: call 0x5b1a00
        pc = 0x5b0dea; continue;
      case 0x5b0dea:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5b0dea: mov eax, dword ptr [ebp + 0x14]
        R.ebx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b0ded: movsx ebx, bx
        R.ebp = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 5b0df0: mov ebp, dword ptr [eax + 0x38]
        R.ecx = (R.m.u32(((R.eax + 0x30) | 0) >>> 0)) | 0; // 5b0df3: mov ecx, dword ptr [eax + 0x30]
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b0df6: add ebp, ecx
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 5b0df8: mov ecx, dword ptr [esp + 0x70]
        R.esi = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b0dfc: movsx esi, si
        R.eax = ((R.ecx >>> 0)) | 0; // 5b0dff: mov eax, ecx
        R.ebx = (R.shl((R.ebx >>> 0), 0x10, 32)) | 0; // 5b0e01: shl ebx, 0x10
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 5b0e04: and eax, 0x100
        R.ebp = (R.add((R.ebp >>> 0), (R.ebx >>> 0), 32)) | 0; // 5b0e09: add ebp, ebx
        R.esi = (R.shl((R.esi >>> 0), 0x10, 32)) | 0; // 5b0e0b: shl esi, 0x10
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 5b0e0e: neg eax
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 5b0e10: sbb al, al
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.esi >>> 0)); // 5b0e12: mov dword ptr [esp + 0x4c], esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 5b0e16: and al, 0xfe
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebx >>> 0)); // 5b0e18: mov dword ptr [esp + 0x50], ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5b0e1c: inc al
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ebp >>> 0)); // 5b0e1e: mov dword ptr [esp + 0x58], ebp
        R.m.w8(((R.esp + 0x68) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b0e22: mov byte ptr [esp + 0x68], al
        R.eax = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5b0e26: mov eax, dword ptr [0xae316c]
        R.sub((R.eax >>> 0), 0x7e0, 32); // 5b0e2b: cmp eax, 0x7e0
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 5b0e30: mov eax, dword ptr [esp + 0x78]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5b0e34: mov dl, al
        if (!R.zf) { pc = 0x5b0e58; continue; } // 5b0e36: jne 0x5b0e58
        pc = 0x5b0e38; continue;
      case 0x5b0e38:
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5b0e38: shl dl, 3
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b0e3b: mov byte ptr [esp + 0x40], dl
        R.edx = ((R.eax >>> 0)) | 0; // 5b0e3f: mov edx, eax
        R.edx = (R.shr((R.edx >>> 0), 0x3, 32)) | 0; // 5b0e41: shr edx, 3
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfc, 8)) & 0xff) << 0)) | 0; // 5b0e44: and dl, 0xfc
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b0e47: mov byte ptr [esp + 0x3c], dl
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5b0e4b: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 8) & 0xff)) & 0xff) << 0)) | 0; // 5b0e4d: mov dl, ah
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b0e4f: and dl, 0xf8
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b0e52: mov byte ptr [esp + 0x38], dl
        pc = 0x5b0e74; continue; // 5b0e56: jmp 0x5b0e74
      case 0x5b0e58:
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5b0e58: shl dl, 3
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b0e5b: mov byte ptr [esp + 0x40], dl
        R.edx = ((R.eax >>> 0)) | 0; // 5b0e5f: mov edx, eax
        R.edx = (R.shr((R.edx >>> 0), 0x2, 32)) | 0; // 5b0e61: shr edx, 2
        R.eax = (R.shr((R.eax >>> 0), 0x7, 32)) | 0; // 5b0e64: shr eax, 7
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b0e67: and dl, 0xf8
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b0e6a: and al, 0xf8
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b0e6c: mov byte ptr [esp + 0x3c], dl
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b0e70: mov byte ptr [esp + 0x38], al
        pc = 0x5b0e74; continue;
      case 0x5b0e74:
        R.eax = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 5b0e74: mov eax, dword ptr [esp + 0x7c]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x0); // 5b0e78: mov dword ptr [esp + 0x44], 0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b0e80: mov ax, word ptr [eax]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b0e83: test ax, ax
        if (R.zf) { pc = 0x5b1849; continue; } // 5b0e86: je 0x5b1849
        pc = 0x5b0e8c; continue;
      case 0x5b0e8c:
        pc = 0x5b0e9e; continue; // 5b0e8c: jmp 0x5b0e9e
      case 0x5b0e8e:
        R.ebp = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 5b0e8e: mov ebp, dword ptr [esp + 0x58]
        R.edi = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 5b0e92: mov edi, dword ptr [esp + 0x5c]
        R.ebx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 5b0e96: mov ebx, dword ptr [esp + 0x50]
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 5b0e9a: mov ecx, dword ptr [esp + 0x70]
        pc = 0x5b0e9e; continue;
      case 0x5b0e9e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x20, 16); // 5b0e9e: cmp ax, 0x20
        if (!R.cf) { pc = 0x5b0eb1; continue; } // 5b0ea2: jae 0x5b0eb1
        pc = 0x5b0ea4; continue;
      case 0x5b0ea4:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 5b0ea4: mov dword ptr [esp + 0x24], 0
        pc = 0x5b180d; continue; // 5b0eac: jmp 0x5b180d
      case 0x5b0eb1:
        R.logic(((R.ecx >>> 8) & 0xff) & 0x2, 8); // 5b0eb1: test ch, 2
        if (R.zf) { pc = 0x5b0ec1; continue; } // 5b0eb4: je 0x5b0ec1
        pc = 0x5b0eb6; continue;
      case 0x5b0eb6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7c, 16); // 5b0eb6: cmp ax, 0x7c
        if (!R.zf) { pc = 0x5b0ec1; continue; } // 5b0eba: jne 0x5b0ec1
        pc = 0x5b0ebc; continue;
      case 0x5b0ebc:
        R.eax = (0x20) | 0; // 5b0ebc: mov eax, 0x20
        pc = 0x5b0ec1; continue;
      case 0x5b0ec1:
        R.edx = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 5b0ec1: mov edx, dword ptr [esp + 0x74]
        R.push((R.eax >>> 0)); // 5b0ec5: push eax
        R.push((R.edx >>> 0)); // 5b0ec6: push edx
        R.push((R.ecx >>> 0)); // 5b0ec7: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 5b0ec8: mov ecx, edi
        R.call(0x5b1ba0, { n: 3, thisEcx: true, calleeClean: true }); // 5b0eca: call 0x5b1ba0
        R.edi = ((R.eax >>> 0)) | 0; // 5b0ecf: mov edi, eax
        R.eax = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 5b0ed1: mov eax, dword ptr [esp + 0x80]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b0ed8: test eax, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 5b0eda: mov dword ptr [esp + 0x24], edi
        if (R.zf) { pc = 0x5b0f2d; continue; } // 5b0ede: je 0x5b0f2d
        pc = 0x5b0ee0; continue;
      case 0x5b0ee0:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 5b0ee0: mov ecx, dword ptr [esp + 0x54]
        R.eax = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 5b0ee4: mov eax, dword ptr [edi + 0x18]
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 5b0ee7: mov edx, dword ptr [ecx + 0x14]
        R.eax = (((R.eax + R.esi + 0x8000) | 0)) | 0; // 5b0eea: lea eax, [eax + esi + 0x8000]
        R.eax = (R.sar((R.eax >>> 0), 0x10, 32)) | 0; // 5b0ef1: sar eax, 0x10
        R.ecx = (R.m.u32(((R.edx + 0x38) | 0) >>> 0)) | 0; // 5b0ef4: mov ecx, dword ptr [edx + 0x38]
        R.edx = (R.m.u32(((R.edx + 0x30) | 0) >>> 0)) | 0; // 5b0ef7: mov edx, dword ptr [edx + 0x30]
        R.edx = (((R.edx + R.ebx + 0x8000) | 0)) | 0; // 5b0efa: lea edx, [edx + ebx + 0x8000]
        R.ecx = (((R.ecx + R.ebx + 0x8000) | 0)) | 0; // 5b0f01: lea ecx, [ecx + ebx + 0x8000]
        R.edx = (R.sar((R.edx >>> 0), 0x10, 32)) | 0; // 5b0f08: sar edx, 0x10
        R.push((R.edx >>> 0)); // 5b0f0b: push edx
        R.push((R.eax >>> 0)); // 5b0f0c: push eax
        R.eax = (((R.esi + 0x8000) | 0)) | 0; // 5b0f0d: lea eax, [esi + 0x8000]
        R.ecx = (R.sar((R.ecx >>> 0), 0x10, 32)) | 0; // 5b0f13: sar ecx, 0x10
        R.eax = (R.sar((R.eax >>> 0), 0x10, 32)) | 0; // 5b0f16: sar eax, 0x10
        R.push((R.ecx >>> 0)); // 5b0f19: push ecx
        R.push((R.eax >>> 0)); // 5b0f1a: push eax
        R.callInd(R.m.u32(((R.esp + 0x90) | 0) >>> 0)); // 5b0f1b: call dword ptr [esp + 0x90]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5b0f22: add esp, 0x10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b0f25: test eax, eax
        if (!R.zf) { pc = 0x5b180d; continue; } // 5b0f27: jne 0x5b180d
        pc = 0x5b0f2d; continue;
      case 0x5b0f2d:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5b0f2d: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5b0f2f: mov edx, dword ptr [edi + 4]
        R.eax = (0x20) | 0; // 5b0f32: mov eax, 0x20
        R.ecx = (R.add((R.ecx >>> 0), 0x20, 32)) | 0; // 5b0f37: add ecx, 0x20
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5b0f3a: sub eax, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0xa, 32)) | 0; // 5b0f3c: shl ecx, 0xa
        R.eax = (R.shl((R.eax >>> 0), 0xa, 32)) | 0; // 5b0f3f: shl eax, 0xa
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 5b0f42: add ecx, esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b0f44: mov si, word ptr [edi + 8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edi + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b0f48: mov di, word ptr [edi + 0x10]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5b0f4c: add eax, ebp
        R.ebp = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5b0f4e: mov ebp, dword ptr [esp + 0x64]
        R.ecx = (R.sar((R.ecx >>> 0), 0x10, 32)) | 0; // 5b0f52: sar ecx, 0x10
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b0f55: mov dx, word ptr [ebp + 8]
        R.esi = ((R.esi & 0xffff0000) | (((R.add(((R.esi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5b0f59: add si, cx
        R.eax = (R.sar((R.eax >>> 0), 0x10, 32)) | 0; // 5b0f5c: sar eax, 0x10
        R.edi = ((R.edi & 0xffff0000) | (((R.add(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5b0f5f: add di, ax
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 5b0f62: dec esi
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 5b0f63: dec edi
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5b0f64: cmp cx, dx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5b0f67: mov dword ptr [esp + 0x18], ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 5b0f6b: mov ebx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 5b0f6d: mov dword ptr [esp + 0x1c], esi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edi >>> 0)); // 5b0f71: mov dword ptr [esp + 0x48], edi
        if (!R.cL) { pc = 0x5b180d; continue; } // 5b0f75: jge 0x5b180d
        pc = 0x5b0f7b; continue;
      case 0x5b0f7b:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5b0f7b: test si, si
        if (R.cL) { pc = 0x5b180d; continue; } // 5b0f7e: jl 0x5b180d
        pc = 0x5b0f84; continue;
      case 0x5b0f84:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebp + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b0f84: mov bp, word ptr [ebp + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 5b0f88: cmp ax, bp
        if (!R.cL) { pc = 0x5b180d; continue; } // 5b0f8b: jge 0x5b180d
        pc = 0x5b0f91; continue;
      case 0x5b0f91:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 5b0f91: test di, di
        if (R.cL) { pc = 0x5b180d; continue; } // 5b0f94: jl 0x5b180d
        pc = 0x5b0f9a; continue;
      case 0x5b0f9a:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5b0f9a: test cx, cx
        if (!R.cL) { pc = 0x5b0fa7; continue; } // 5b0f9d: jge 0x5b0fa7
        pc = 0x5b0f9f; continue;
      case 0x5b0f9f:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 5b0f9f: mov dword ptr [esp + 0x18], 0
        pc = 0x5b0fa7; continue;
      case 0x5b0fa7:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b0fa7: test ax, ax
        if (!R.cL) { pc = 0x5b0fae; continue; } // 5b0faa: jge 0x5b0fae
        pc = 0x5b0fac; continue;
      case 0x5b0fac:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5b0fac: xor ebx, ebx
        pc = 0x5b0fae; continue;
      case 0x5b0fae:
        R.sub(((R.esi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5b0fae: cmp si, dx
        if (R.cL) { pc = 0x5b0fba; continue; } // 5b0fb1: jl 0x5b0fba
        pc = 0x5b0fb3; continue;
      case 0x5b0fb3:
        R.esi = (((R.edx + -0x1) | 0)) | 0; // 5b0fb3: lea esi, [edx - 1]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 5b0fb6: mov dword ptr [esp + 0x1c], esi
        pc = 0x5b0fba; continue;
      case 0x5b0fba:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 5b0fba: cmp di, bp
        if (R.cL) { pc = 0x5b0fc6; continue; } // 5b0fbd: jl 0x5b0fc6
        pc = 0x5b0fbf; continue;
      case 0x5b0fbf:
        R.edi = (((R.ebp + -0x1) | 0)) | 0; // 5b0fbf: lea edi, [ebp - 1]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edi >>> 0)); // 5b0fc2: mov dword ptr [esp + 0x48], edi
        pc = 0x5b0fc6; continue;
      case 0x5b0fc6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x68) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b0fc6: mov dl, byte ptr [esp + 0x68]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 5b0fca: test dl, dl
        if (R.cLE) { pc = 0x5b0fd8; continue; } // 5b0fcc: jle 0x5b0fd8
        pc = 0x5b0fce; continue;
      case 0x5b0fce:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b0fce: mov edx, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.edx >>> 0)); // 5b0fd2: mov dword ptr [esp + 0x6c], edx
        pc = 0x5b0fdc; continue; // 5b0fd6: jmp 0x5b0fdc
      case 0x5b0fd8:
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.esi >>> 0)); // 5b0fd8: mov dword ptr [esp + 0x6c], esi
        pc = 0x5b0fdc; continue;
      case 0x5b0fdc:
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b0fdc: movsx edx, bx
        R.ebp = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b0fdf: movsx ebp, ax
        R.eax = ((R.edx >>> 0)) | 0; // 5b0fe2: mov eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5b0fe4: sub eax, ebp
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5b0fe6: mov ebp, dword ptr [esp + 0x24]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b0fea: movsx ecx, cx
        { const p = BigInt(((R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5b0fed: imul eax, dword ptr [ebp + 0xc]
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ebp + 0x14) | 0) >>> 0), 32)) | 0; // 5b0ff1: add eax, dword ptr [ebp + 0x14]
        R.ebp = ((R.edx >>> 0)) | 0; // 5b0ff4: mov ebp, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b0ff6: sub eax, ecx
        R.ecx = (((R.m.u16(((R.esp + 0x6c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b0ff8: movsx ecx, word ptr [esp + 0x6c]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b0ffd: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5b0fff: mov ecx, dword ptr [esp + 0x64]
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 5b1003: mov dword ptr [esp + 0x6c], eax
        { const p = BigInt(((R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0)) * BigInt((((R.ebp >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = (Number(BigInt.asIntN(32, p))) | 0; } // 5b1007: imul ebp, dword ptr [ecx + 4]
        R.eax = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b100b: movsx eax, word ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5b1010: mov ecx, dword ptr [ecx]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 5b1012: add ebp, eax
        R.ebp = (((R.ecx + R.ebp * 2) | 0)) | 0; // 5b1014: lea ebp, [ecx + ebp*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x70) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1017: mov cl, byte ptr [esp + 0x70]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x20, 8); // 5b101b: test cl, 0x20
        if (R.zf) { pc = 0x5b1414; continue; } // 5b101e: je 0x5b1414
        pc = 0x5b1024; continue;
      case 0x5b1024:
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5b1024: cmp bx, di
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 5b1027: mov dword ptr [esp + 0x2c], ebx
        if (!R.cLE) { pc = 0x5b180d; continue; } // 5b102b: jg 0x5b180d
        pc = 0x5b1031; continue;
      case 0x5b1031:
        R.edx = (((R.m.u8(((R.esp + 0x68) | 0) >>> 0)) << 24 >> 24)) | 0; // 5b1031: movsx edx, byte ptr [esp + 0x68]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 5b1036: mov dword ptr [esp + 0x20], edx
        pc = 0x5b103a; continue;
      case 0x5b103a:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b103a: mov eax, dword ptr [esp + 0x18]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5b103e: cmp ax, si
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5b1041: mov dword ptr [esp + 0x34], eax
        if (!R.cLE) { pc = 0x5b13c9; continue; } // 5b1045: jg 0x5b13c9
        pc = 0x5b104b; continue;
      case 0x5b104b:
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5b104b: mov ecx, dword ptr [esp + 0x6c]
        pc = 0x5b104f; continue;
      case 0x5b104f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b104f: mov al, byte ptr [ecx]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5b1051: test al, al
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b1053: mov byte ptr [esp + 0x28], al
        if (R.zf) { pc = 0x5b139e; continue; } // 5b1057: je 0x5b139e
        pc = 0x5b105d; continue;
      case 0x5b105d:
        R.eax = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5b105d: mov eax, dword ptr [0xae316c]
        R.sub((R.eax >>> 0), 0x7e0, 32); // 5b1062: cmp eax, 0x7e0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1067: mov al, byte ptr [ebp]
        if (!R.zf) { pc = 0x5b1090; continue; } // 5b106a: jne 0x5b1090
        pc = 0x5b106c; continue;
      case 0x5b106c:
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5b106c: shl al, 3
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b106f: mov byte ptr [esp + 0x14], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1073: mov ax, word ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 5b1077: mov ecx, eax
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5b1079: xor edx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x3, 32)) | 0; // 5b107b: shr ecx, 3
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 8) & 0xff)) & 0xff) << 0)) | 0; // 5b107e: mov dl, ah
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfc, 8)) & 0xff) << 0)) | 0; // 5b1080: and cl, 0xfc
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b1083: and dl, 0xf8
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b1086: mov byte ptr [esp + 0x78], cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b108a: mov byte ptr [esp + 0x10], dl
        pc = 0x5b10b0; continue; // 5b108e: jmp 0x5b10b0
      case 0x5b1090:
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5b1090: shl al, 3
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b1093: mov byte ptr [esp + 0x14], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1097: mov ax, word ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 5b109b: mov ecx, eax
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5b109d: shr ecx, 2
        R.eax = (R.shr((R.eax >>> 0), 0x7, 32)) | 0; // 5b10a0: shr eax, 7
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b10a3: and cl, 0xf8
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b10a6: and al, 0xf8
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b10a8: mov byte ptr [esp + 0x78], cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b10ac: mov byte ptr [esp + 0x10], al
        pc = 0x5b10b0; continue;
      case 0x5b10b0:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b10b0: mov ebx, dword ptr [esp + 0x10]
        R.eax = (0x66666667) | 0; // 5b10b4: mov eax, 0x66666667
        R.ebx = (R.logic((R.ebx >>> 0) & 0xff, 32)) | 0; // 5b10b9: and ebx, 0xff
        R.ecx = (((R.ebx * 8) | 0)) | 0; // 5b10bf: lea ecx, [ebx*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5b10c6: sub ecx, ebx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b10c8: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 5b10ca: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 5b10cc: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b10ce: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b10d1: add edx, eax
        R.sub((R.edx >>> 0), 0xff, 32); // 5b10d3: cmp edx, 0xff
        R.eax = ((R.edx >>> 0)) | 0; // 5b10d9: mov eax, edx
        if (R.cL) { pc = 0x5b10e2; continue; } // 5b10db: jl 0x5b10e2
        pc = 0x5b10dd; continue;
      case 0x5b10dd:
        R.eax = (0xff) | 0; // 5b10dd: mov eax, 0xff
        pc = 0x5b10e2; continue;
      case 0x5b10e2:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5b10e2: mov edi, dword ptr [esp + 0x28]
        R.ecx = (0x7e) | 0; // 5b10e6: mov ecx, 0x7e
        R.edi = (R.logic((R.edi >>> 0) & 0xff, 32)) | 0; // 5b10eb: and edi, 0xff
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5b10f1: sub ecx, edi
        R.edx = ((R.edi >>> 0)) | 0; // 5b10f3: mov edx, edi
        R.esi = ((R.ecx >>> 0)) | 0; // 5b10f5: mov esi, ecx
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b10f7: imul edx, eax
        { const p = BigInt((((R.ebx >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 5b10fa: imul esi, ebx
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 5b10fd: add esi, edx
        R.eax = (0x82082083) | 0; // 5b10ff: mov eax, 0x82082083
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b1104: imul esi
        R.ebx = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 5b1106: mov ebx, dword ptr [esp + 0x78]
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 5b110a: add edx, esi
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 5b110c: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 5b110f: mov eax, edx
        R.ebx = (R.logic((R.ebx >>> 0) & 0xff, 32)) | 0; // 5b1111: and ebx, 0xff
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b1117: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b111a: add edx, eax
        R.eax = (0x66666667) | 0; // 5b111c: mov eax, 0x66666667
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b1121: mov byte ptr [esp + 0x10], dl
        R.edx = (((R.ebx * 8) | 0)) | 0; // 5b1125: lea edx, [ebx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5b112c: sub edx, ebx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b112e: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 5b1130: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 5b1132: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b1134: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b1137: add edx, eax
        R.sub((R.edx >>> 0), 0xff, 32); // 5b1139: cmp edx, 0xff
        if (R.cL) { pc = 0x5b1146; continue; } // 5b113f: jl 0x5b1146
        pc = 0x5b1141; continue;
      case 0x5b1141:
        R.edx = (0xff) | 0; // 5b1141: mov edx, 0xff
        pc = 0x5b1146; continue;
      case 0x5b1146:
        R.esi = ((R.ecx >>> 0)) | 0; // 5b1146: mov esi, ecx
        R.eax = ((R.edi >>> 0)) | 0; // 5b1148: mov eax, edi
        { const p = BigInt((((R.ebx >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 5b114a: imul esi, ebx
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5b114d: imul eax, edx
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5b1150: add esi, eax
        R.eax = (0x82082083) | 0; // 5b1152: mov eax, 0x82082083
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b1157: imul esi
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 5b1159: add edx, esi
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 5b115b: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 5b115e: mov eax, edx
        R.ebx = ((R.edx >>> 0)) | 0; // 5b1160: mov ebx, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b1162: shr eax, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b1165: add ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b1167: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5b116b: and eax, 0xff
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5b1170: mov dword ptr [esp + 0x30], eax
        R.edx = (((R.eax * 8) | 0)) | 0; // 5b1174: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b117b: sub edx, eax
        R.eax = (0x66666667) | 0; // 5b117d: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b1182: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 5b1184: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 5b1186: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b1188: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b118b: add edx, eax
        R.sub((R.edx >>> 0), 0xff, 32); // 5b118d: cmp edx, 0xff
        if (R.cL) { pc = 0x5b119a; continue; } // 5b1193: jl 0x5b119a
        pc = 0x5b1195; continue;
      case 0x5b1195:
        R.edx = (0xff) | 0; // 5b1195: mov edx, 0xff
        pc = 0x5b119a; continue;
      case 0x5b119a:
        R.esi = ((R.ecx >>> 0)) | 0; // 5b119a: mov esi, ecx
        R.eax = ((R.edi >>> 0)) | 0; // 5b119c: mov eax, edi
        { const p = BigInt(((R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 5b119e: imul esi, dword ptr [esp + 0x30]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5b11a3: imul eax, edx
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5b11a6: add esi, eax
        R.eax = (0x82082083) | 0; // 5b11a8: mov eax, 0x82082083
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b11ad: imul esi
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 5b11af: add edx, esi
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 5b11b1: sar edx, 6
        R.esi = ((R.edx >>> 0)) | 0; // 5b11b4: mov esi, edx
        R.eax = ((R.edx >>> 0)) | 0; // 5b11b6: mov eax, edx
        R.edx = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5b11b8: mov edx, dword ptr [0xae316c]
        R.esi = (R.shr((R.esi >>> 0), 0x1f, 32)) | 0; // 5b11be: shr esi, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5b11c1: add eax, esi
        R.sub((R.edx >>> 0), 0x7e0, 32); // 5b11c3: cmp edx, 0x7e0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b11c9: mov dl, byte ptr [esp + 0x10]
        if (!R.zf) { pc = 0x5b11e7; continue; } // 5b11cd: jne 0x5b11e7
        pc = 0x5b11cf; continue;
      case 0x5b11cf:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b11cf: and dl, 0xf8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xfc, 8)) & 0xff) << 0)) | 0; // 5b11d2: and bl, 0xfc
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5b11d5: movzx dx, dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.ebx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5b11d9: movzx si, bl
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 5b11dd: shl edx, 5
        R.edx = (R.logic((R.edx >>> 0) | (R.esi >>> 0), 32)) | 0; // 5b11e0: or edx, esi
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 5b11e2: shl edx, 3
        pc = 0x5b11fd; continue; // 5b11e5: jmp 0x5b11fd
      case 0x5b11e7:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b11e7: and dl, 0xf8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b11ea: and bl, 0xf8
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5b11ed: movzx dx, dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.ebx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5b11f1: movzx si, bl
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 5b11f5: shl edx, 5
        R.edx = (R.logic((R.edx >>> 0) | (R.esi >>> 0), 32)) | 0; // 5b11f8: or edx, esi
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 5b11fa: shl edx, 2
        pc = 0x5b11fd; continue;
      case 0x5b11fd:
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5b11fd: shr al, 3
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5b1200: movzx ax, al
        R.edx = (R.logic((R.edx >>> 0) | (R.eax >>> 0), 32)) | 0; // 5b1204: or edx, eax
        R.sub(R.m.u16(((R.esp + 0x34) | 0) >>> 0), 0x0, 16); // 5b1206: cmp word ptr [esp + 0x34], 0
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5b120c: mov word ptr [ebp], dx
        if (R.zf) { pc = 0x5b139e; continue; } // 5b1210: je 0x5b139e
        pc = 0x5b1216; continue;
      case 0x5b1216:
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 0x0, 16); // 5b1216: cmp word ptr [esp + 0x2c], 0
        if (R.zf) { pc = 0x5b139e; continue; } // 5b121c: je 0x5b139e
        pc = 0x5b1222; continue;
      case 0x5b1222:
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5b1222: mov eax, dword ptr [esp + 0x64]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 5b1226: or edx, 0xffffffff
        R.edx = (R.sub((R.edx >>> 0), R.m.u32(((R.eax + 0x4) | 0) >>> 0), 32)) | 0; // 5b1229: sub edx, dword ptr [eax + 4]
        R.eax = (((R.ebp + R.edx * 2) | 0)) | 0; // 5b122c: lea eax, [ebp + edx*2]
        R.edx = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5b1230: mov edx, dword ptr [0xae316c]
        R.sub((R.edx >>> 0), 0x7e0, 32); // 5b1236: cmp edx, 0x7e0
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5b123c: mov dword ptr [esp + 0x30], eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1240: mov dl, byte ptr [eax]
        if (!R.zf) { pc = 0x5b1267; continue; } // 5b1242: jne 0x5b1267
        pc = 0x5b1244; continue;
      case 0x5b1244:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1244: mov ax, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5b1247: shl dl, 3
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b124a: mov byte ptr [esp + 0x14], dl
        R.edx = ((R.eax >>> 0)) | 0; // 5b124e: mov edx, eax
        R.edx = (R.shr((R.edx >>> 0), 0x3, 32)) | 0; // 5b1250: shr edx, 3
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfc, 8)) & 0xff) << 0)) | 0; // 5b1253: and dl, 0xfc
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b1256: mov byte ptr [esp + 0x78], dl
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5b125a: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 8) & 0xff)) & 0xff) << 0)) | 0; // 5b125c: mov dl, ah
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b125e: and dl, 0xf8
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b1261: mov byte ptr [esp + 0x10], dl
        pc = 0x5b1286; continue; // 5b1265: jmp 0x5b1286
      case 0x5b1267:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1267: mov ax, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5b126a: shl dl, 3
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b126d: mov byte ptr [esp + 0x14], dl
        R.edx = ((R.eax >>> 0)) | 0; // 5b1271: mov edx, eax
        R.edx = (R.shr((R.edx >>> 0), 0x2, 32)) | 0; // 5b1273: shr edx, 2
        R.eax = (R.shr((R.eax >>> 0), 0x7, 32)) | 0; // 5b1276: shr eax, 7
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b1279: and dl, 0xf8
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b127c: and al, 0xf8
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b127e: mov byte ptr [esp + 0x78], dl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b1282: mov byte ptr [esp + 0x10], al
        pc = 0x5b1286; continue;
      case 0x5b1286:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b1286: mov ebp, dword ptr [esp + 0x10]
        R.eax = (0x66666667) | 0; // 5b128a: mov eax, 0x66666667
        R.ebp = (R.logic((R.ebp >>> 0) & 0xff, 32)) | 0; // 5b128f: and ebp, 0xff
        R.edx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 5b1295: lea edx, [ebp + ebp*2]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b1299: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 5b129b: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 5b129d: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b129f: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b12a2: add edx, eax
        R.eax = (0x82082083) | 0; // 5b12a4: mov eax, 0x82082083
        R.esi = ((R.edx >>> 0)) | 0; // 5b12a9: mov esi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 5b12ab: mov edx, ecx
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 5b12ad: imul esi, edi
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b12b0: imul edx, ebp
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 5b12b3: add esi, edx
        R.ebp = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 5b12b5: mov ebp, dword ptr [esp + 0x78]
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b12b9: imul esi
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 5b12bb: add edx, esi
        R.ebp = (R.logic((R.ebp >>> 0) & 0xff, 32)) | 0; // 5b12bd: and ebp, 0xff
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 5b12c3: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 5b12c6: mov eax, edx
        R.ebx = ((R.edx >>> 0)) | 0; // 5b12c8: mov ebx, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b12ca: shr eax, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b12cd: add ebx, eax
        R.edx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 5b12cf: lea edx, [ebp + ebp*2]
        R.eax = (0x66666667) | 0; // 5b12d3: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b12d8: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 5b12da: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 5b12dc: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b12de: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b12e1: add edx, eax
        R.eax = (0x82082083) | 0; // 5b12e3: mov eax, 0x82082083
        R.esi = ((R.edx >>> 0)) | 0; // 5b12e8: mov esi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 5b12ea: mov edx, ecx
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 5b12ec: imul esi, edi
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b12ef: imul edx, ebp
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 5b12f2: add esi, edx
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b12f4: mov ebp, dword ptr [esp + 0x14]
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b12f8: imul esi
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 5b12fa: add edx, esi
        R.ebp = (R.logic((R.ebp >>> 0) & 0xff, 32)) | 0; // 5b12fc: and ebp, 0xff
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 5b1302: sar edx, 6
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b1305: imul ecx, ebp
        R.eax = ((R.edx >>> 0)) | 0; // 5b1308: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b130a: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b130d: add edx, eax
        R.eax = (0x66666667) | 0; // 5b130f: mov eax, 0x66666667
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b1314: mov byte ptr [esp + 0x78], dl
        R.edx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 5b1318: lea edx, [ebp + ebp*2]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b131c: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 5b131e: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 5b1320: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b1322: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b1325: add edx, eax
        R.eax = (0x82082083) | 0; // 5b1327: mov eax, 0x82082083
        R.esi = ((R.edx >>> 0)) | 0; // 5b132c: mov esi, edx
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 5b132e: imul esi, edi
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b1331: add esi, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b1333: imul esi
        R.eax = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5b1335: mov eax, dword ptr [0xae316c]
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 5b133a: add edx, esi
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 5b133c: sar edx, 6
        R.ecx = ((R.edx >>> 0)) | 0; // 5b133f: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5b1341: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b1344: add edx, ecx
        R.sub((R.eax >>> 0), 0x7e0, 32); // 5b1346: cmp eax, 0x7e0
        if (!R.zf) { pc = 0x5b1369; continue; } // 5b134b: jne 0x5b1369
        pc = 0x5b134d; continue;
      case 0x5b134d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x78) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b134d: mov al, byte ptr [esp + 0x78]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b1351: and bl, 0xf8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5b1354: xor cx, cx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfc, 8)) & 0xff) << 0)) | 0; // 5b1357: and al, 0xfc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5b1359: mov cl, bl
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5b135b: movzx ax, al
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5b135f: shl ecx, 5
        R.ecx = (R.logic((R.ecx >>> 0) | (R.eax >>> 0), 32)) | 0; // 5b1362: or ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 5b1364: shl ecx, 3
        pc = 0x5b1383; continue; // 5b1367: jmp 0x5b1383
      case 0x5b1369:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x78) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1369: mov al, byte ptr [esp + 0x78]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b136d: and bl, 0xf8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5b1370: xor cx, cx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b1373: and al, 0xf8
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5b1375: mov cl, bl
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5b1377: movzx ax, al
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5b137b: shl ecx, 5
        R.ecx = (R.logic((R.ecx >>> 0) | (R.eax >>> 0), 32)) | 0; // 5b137e: or ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5b1380: shl ecx, 2
        pc = 0x5b1383; continue;
      case 0x5b1383:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5b1383: mov eax, dword ptr [esp + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5b1387: shr dl, 3
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5b138a: movzx dx, dl
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 5b138e: or ecx, edx
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b1390: mov word ptr [eax], cx
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5b1393: mov ecx, dword ptr [esp + 0x64]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5b1397: mov edx, dword ptr [ecx + 4]
        R.ebp = (((R.eax + R.edx * 2 + 0x2) | 0)) | 0; // 5b139a: lea ebp, [eax + edx*2 + 2]
        pc = 0x5b139e; continue;
      case 0x5b139e:
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5b139e: mov ecx, dword ptr [esp + 0x6c]
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5b13a2: mov esi, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5b13a6: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 5b13aa: add ecx, esi
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5b13ac: mov esi, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5b13b0: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 5b13b1: add ebp, 2
        R.sub(((R.eax >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5b13b4: cmp ax, si
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5b13b7: mov dword ptr [esp + 0x34], eax
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ecx >>> 0)); // 5b13bb: mov dword ptr [esp + 0x6c], ecx
        if (R.cLE) { pc = 0x5b104f; continue; } // 5b13bf: jle 0x5b104f
        pc = 0x5b13c5; continue;
      case 0x5b13c5:
        R.edi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5b13c5: mov edi, dword ptr [esp + 0x48]
        pc = 0x5b13c9; continue;
      case 0x5b13c9:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5b13c9: mov eax, dword ptr [esp + 0x2c]
        R.ebx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5b13cd: mov ebx, dword ptr [esp + 0x64]
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b13d1: movsx ecx, word ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5b13d6: inc eax
        R.edx = ((R.ecx >>> 0)) | 0; // 5b13d7: mov edx, ecx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5b13d9: mov dword ptr [esp + 0x2c], eax
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b13dd: movsx eax, si
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b13e0: sub edx, eax
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b13e2: sub eax, ecx
        R.edx = (R.add((R.edx >>> 0), R.m.u32(((R.ebx + 0x4) | 0) >>> 0), 32)) | 0; // 5b13e4: add edx, dword ptr [ebx + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5b13e7: inc eax
        { const p = BigInt(((R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5b13e8: imul eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5b13ed: mov ecx, dword ptr [esp + 0x24]
        R.ebp = (((R.ebp + R.edx * 2 + -0x2) | 0)) | 0; // 5b13f1: lea ebp, [ebp + edx*2 - 2]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 5b13f5: mov edx, dword ptr [ecx + 0xc]
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5b13f8: mov ecx, dword ptr [esp + 0x6c]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b13fc: sub edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5b13fe: add ecx, edx
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 5b1400: cmp word ptr [esp + 0x2c], di
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ecx >>> 0)); // 5b1405: mov dword ptr [esp + 0x6c], ecx
        if (R.cLE) { pc = 0x5b103a; continue; } // 5b1409: jle 0x5b103a
        pc = 0x5b140f; continue;
      case 0x5b140f:
        pc = 0x5b180d; continue; // 5b140f: jmp 0x5b180d
      case 0x5b1414:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x40, 8); // 5b1414: test cl, 0x40
        if (R.zf) { pc = 0x5b161e; continue; } // 5b1417: je 0x5b161e
        pc = 0x5b141d; continue;
      case 0x5b141d:
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5b141d: cmp bx, di
        if (!R.cLE) { pc = 0x5b180d; continue; } // 5b1420: jg 0x5b180d
        pc = 0x5b1426; continue;
      case 0x5b1426:
        R.ebx = (((R.m.u8(((R.esp + 0x68) | 0) >>> 0)) << 24 >> 24)) | 0; // 5b1426: movsx ebx, byte ptr [esp + 0x68]
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b142b: movsx ecx, di
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5b142e: sub ecx, edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 5b1430: mov dword ptr [esp + 0x20], ebx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5b1434: inc ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5b1435: mov dword ptr [esp + 0x34], ecx
        pc = 0x5b1439; continue;
      case 0x5b1439:
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 5b1439: cmp word ptr [esp + 0x18], si
        if (!R.cLE) { pc = 0x5b15da; continue; } // 5b143e: jg 0x5b15da
        pc = 0x5b1444; continue;
      case 0x5b1444:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b1444: movsx ecx, si
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b1447: sub ecx, eax
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5b1449: inc ecx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 5b144a: mov dword ptr [esp + 0x48], ecx
        pc = 0x5b144e; continue;
      case 0x5b144e:
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5b144e: mov eax, dword ptr [esp + 0x6c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1452: mov al, byte ptr [eax]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5b1454: test al, al
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b1456: mov byte ptr [esp + 0x28], al
        if (R.zf) { pc = 0x5b15ba; continue; } // 5b145a: je 0x5b15ba
        pc = 0x5b1460; continue;
      case 0x5b1460:
        R.sub(R.m.u32(((0xae316c) | 0) >>> 0), 0x7e0, 32); // 5b1460: cmp dword ptr [0xae316c], 0x7e0
        if (!R.zf) { pc = 0x5b1493; continue; } // 5b146a: jne 0x5b1493
        pc = 0x5b146c; continue;
      case 0x5b146c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b146c: mov cl, byte ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b146f: mov ax, word ptr [ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5b1473: shl cl, 3
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b1476: mov byte ptr [esp + 0x14], cl
        R.edx = ((R.eax >>> 0)) | 0; // 5b147a: mov edx, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5b147c: xor ecx, ecx
        R.edx = (R.shr((R.edx >>> 0), 0x3, 32)) | 0; // 5b147e: shr edx, 3
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 8) & 0xff)) & 0xff) << 0)) | 0; // 5b1481: mov cl, ah
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfc, 8)) & 0xff) << 0)) | 0; // 5b1483: and dl, 0xfc
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b1486: and cl, 0xf8
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b1489: mov byte ptr [esp + 0x78], dl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b148d: mov byte ptr [esp + 0x10], cl
        pc = 0x5b14b6; continue; // 5b1491: jmp 0x5b14b6
      case 0x5b1493:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1493: mov ax, word ptr [ebp]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1497: mov dl, byte ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 5b149a: mov ecx, eax
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5b149c: shr ecx, 2
        R.eax = (R.shr((R.eax >>> 0), 0x7, 32)) | 0; // 5b149f: shr eax, 7
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5b14a2: shl dl, 3
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b14a5: and cl, 0xf8
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b14a8: and al, 0xf8
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b14aa: mov byte ptr [esp + 0x14], dl
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b14ae: mov byte ptr [esp + 0x78], cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b14b2: mov byte ptr [esp + 0x10], al
        pc = 0x5b14b6; continue;
      case 0x5b14b6:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b14b6: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5b14ba: mov edi, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5b14be: mov ecx, dword ptr [esp + 0x38]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5b14c2: and eax, 0xff
        R.edi = (R.logic((R.edi >>> 0) & 0xff, 32)) | 0; // 5b14c7: and edi, 0xff
        R.esi = (0x7e) | 0; // 5b14cd: mov esi, 0x7e
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5b14d2: and ecx, 0xff
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 5b14d8: sub esi, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b14da: add ecx, eax
        R.edx = ((R.esi >>> 0)) | 0; // 5b14dc: mov edx, esi
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 5b14de: sar ecx, 1
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b14e0: imul edx, eax
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b14e3: imul ecx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5b14e6: add ecx, edx
        R.eax = (0x82082083) | 0; // 5b14e8: mov eax, 0x82082083
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b14ed: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b14ef: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5b14f1: mov ecx, dword ptr [esp + 0x3c]
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 5b14f5: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 5b14f8: mov eax, edx
        R.ebx = ((R.edx >>> 0)) | 0; // 5b14fa: mov ebx, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b14fc: shr eax, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b14ff: add ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 5b1501: mov eax, dword ptr [esp + 0x78]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5b1505: and eax, 0xff
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5b150a: and ecx, 0xff
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b1510: add ecx, eax
        R.edx = ((R.esi >>> 0)) | 0; // 5b1512: mov edx, esi
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 5b1514: sar ecx, 1
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b1516: imul edx, eax
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b1519: imul ecx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5b151c: add ecx, edx
        R.eax = (0x82082083) | 0; // 5b151e: mov eax, 0x82082083
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b1523: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b1525: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5b1527: mov ecx, dword ptr [esp + 0x40]
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 5b152b: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 5b152e: mov eax, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5b1530: and ecx, 0xff
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b1536: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b1539: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b153b: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5b153f: and eax, 0xff
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b1544: mov byte ptr [esp + 0x78], dl
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b1548: add ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 5b154a: imul esi, eax
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 5b154d: sar ecx, 1
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b154f: imul ecx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 5b1552: add ecx, esi
        R.eax = (0x82082083) | 0; // 5b1554: mov eax, 0x82082083
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b1559: imul ecx
        R.eax = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5b155b: mov eax, dword ptr [0xae316c]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b1560: add edx, ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 5b1562: sar edx, 6
        R.ecx = ((R.edx >>> 0)) | 0; // 5b1565: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5b1567: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b156a: add edx, ecx
        R.sub((R.eax >>> 0), 0x7e0, 32); // 5b156c: cmp eax, 0x7e0
        if (!R.zf) { pc = 0x5b158f; continue; } // 5b1571: jne 0x5b158f
        pc = 0x5b1573; continue;
      case 0x5b1573:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x78) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1573: mov al, byte ptr [esp + 0x78]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b1577: and bl, 0xf8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5b157a: xor cx, cx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfc, 8)) & 0xff) << 0)) | 0; // 5b157d: and al, 0xfc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5b157f: mov cl, bl
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5b1581: movzx ax, al
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5b1585: shl ecx, 5
        R.ecx = (R.logic((R.ecx >>> 0) | (R.eax >>> 0), 32)) | 0; // 5b1588: or ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 5b158a: shl ecx, 3
        pc = 0x5b15a9; continue; // 5b158d: jmp 0x5b15a9
      case 0x5b158f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x78) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b158f: mov al, byte ptr [esp + 0x78]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b1593: and bl, 0xf8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5b1596: xor cx, cx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b1599: and al, 0xf8
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5b159b: mov cl, bl
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5b159d: movzx ax, al
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5b15a1: shl ecx, 5
        R.ecx = (R.logic((R.ecx >>> 0) | (R.eax >>> 0), 32)) | 0; // 5b15a4: or ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5b15a6: shl ecx, 2
        pc = 0x5b15a9; continue;
      case 0x5b15a9:
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5b15a9: shr dl, 3
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5b15ac: mov esi, dword ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5b15b0: movzx dx, dl
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 5b15b4: or ecx, edx
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b15b6: mov word ptr [ebp], cx
        pc = 0x5b15ba; continue;
      case 0x5b15ba:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5b15ba: mov ebx, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5b15be: mov ecx, dword ptr [esp + 0x6c]
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5b15c2: mov eax, dword ptr [esp + 0x48]
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 5b15c6: add ebp, 2
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5b15c9: add ecx, ebx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5b15cb: dec eax
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ecx >>> 0)); // 5b15cc: mov dword ptr [esp + 0x6c], ecx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 5b15d0: mov dword ptr [esp + 0x48], eax
        if (!R.zf) { pc = 0x5b144e; continue; } // 5b15d4: jne 0x5b144e
        pc = 0x5b15da; continue;
      case 0x5b15da:
        R.eax = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b15da: movsx eax, word ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5b15df: mov edi, dword ptr [esp + 0x64]
        R.edx = ((R.eax >>> 0)) | 0; // 5b15e3: mov edx, eax
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b15e5: movsx ecx, si
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b15e8: sub edx, ecx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b15ea: sub ecx, eax
        R.edx = (R.add((R.edx >>> 0), R.m.u32(((R.edi + 0x4) | 0) >>> 0), 32)) | 0; // 5b15ec: add edx, dword ptr [edi + 4]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5b15ef: inc ecx
        { const p = BigInt((((R.ebx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b15f0: imul ecx, ebx
        R.edi = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5b15f3: mov edi, dword ptr [esp + 0x6c]
        R.ebp = (((R.ebp + R.edx * 2 + -0x2) | 0)) | 0; // 5b15f7: lea ebp, [ebp + edx*2 - 2]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5b15fb: mov edx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 5b15ff: mov edx, dword ptr [edx + 0xc]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b1602: sub edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5b1604: mov ecx, dword ptr [esp + 0x34]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 5b1608: add edi, edx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5b160a: dec ecx
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.edi >>> 0)); // 5b160b: mov dword ptr [esp + 0x6c], edi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5b160f: mov dword ptr [esp + 0x34], ecx
        if (!R.zf) { pc = 0x5b1439; continue; } // 5b1613: jne 0x5b1439
        pc = 0x5b1619; continue;
      case 0x5b1619:
        pc = 0x5b180d; continue; // 5b1619: jmp 0x5b180d
      case 0x5b161e:
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5b161e: cmp bx, di
        if (!R.cLE) { pc = 0x5b180d; continue; } // 5b1621: jg 0x5b180d
        pc = 0x5b1627; continue;
      case 0x5b1627:
        R.ebx = (((R.m.u8(((R.esp + 0x68) | 0) >>> 0)) << 24 >> 24)) | 0; // 5b1627: movsx ebx, byte ptr [esp + 0x68]
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b162c: movsx ecx, di
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5b162f: sub ecx, edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 5b1631: mov dword ptr [esp + 0x20], ebx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5b1635: inc ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5b1636: mov dword ptr [esp + 0x34], ecx
        pc = 0x5b163a; continue;
      case 0x5b163a:
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 5b163a: cmp word ptr [esp + 0x18], si
        if (!R.cLE) { pc = 0x5b17ce; continue; } // 5b163f: jg 0x5b17ce
        pc = 0x5b1645; continue;
      case 0x5b1645:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b1645: movsx ecx, si
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b1648: sub ecx, eax
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5b164a: inc ecx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 5b164b: mov dword ptr [esp + 0x48], ecx
        pc = 0x5b164f; continue;
      case 0x5b164f:
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5b164f: mov eax, dword ptr [esp + 0x6c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1653: mov al, byte ptr [eax]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5b1655: test al, al
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b1657: mov byte ptr [esp + 0x28], al
        if (R.zf) { pc = 0x5b17ae; continue; } // 5b165b: je 0x5b17ae
        pc = 0x5b1661; continue;
      case 0x5b1661:
        R.sub(R.m.u32(((0xae316c) | 0) >>> 0), 0x7e0, 32); // 5b1661: cmp dword ptr [0xae316c], 0x7e0
        if (!R.zf) { pc = 0x5b1694; continue; } // 5b166b: jne 0x5b1694
        pc = 0x5b166d; continue;
      case 0x5b166d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b166d: mov cl, byte ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1670: mov ax, word ptr [ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5b1674: shl cl, 3
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b1677: mov byte ptr [esp + 0x14], cl
        R.edx = ((R.eax >>> 0)) | 0; // 5b167b: mov edx, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5b167d: xor ecx, ecx
        R.edx = (R.shr((R.edx >>> 0), 0x3, 32)) | 0; // 5b167f: shr edx, 3
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 8) & 0xff)) & 0xff) << 0)) | 0; // 5b1682: mov cl, ah
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfc, 8)) & 0xff) << 0)) | 0; // 5b1684: and dl, 0xfc
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b1687: and cl, 0xf8
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b168a: mov byte ptr [esp + 0x78], dl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b168e: mov byte ptr [esp + 0x10], cl
        pc = 0x5b16b7; continue; // 5b1692: jmp 0x5b16b7
      case 0x5b1694:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1694: mov ax, word ptr [ebp]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1698: mov dl, byte ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 5b169b: mov ecx, eax
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5b169d: shr ecx, 2
        R.eax = (R.shr((R.eax >>> 0), 0x7, 32)) | 0; // 5b16a0: shr eax, 7
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5b16a3: shl dl, 3
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b16a6: and cl, 0xf8
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b16a9: and al, 0xf8
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b16ab: mov byte ptr [esp + 0x14], dl
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b16af: mov byte ptr [esp + 0x78], cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b16b3: mov byte ptr [esp + 0x10], al
        pc = 0x5b16b7; continue;
      case 0x5b16b7:
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5b16b7: mov esi, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5b16bb: mov ecx, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b16bf: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) & 0xff, 32)) | 0; // 5b16c3: and esi, 0xff
        R.edi = (0x7e) | 0; // 5b16c9: mov edi, 0x7e
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5b16ce: and ecx, 0xff
        R.edi = (R.sub((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 5b16d4: sub edi, esi
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5b16d6: and edx, 0xff
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b16dc: imul ecx, esi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b16df: imul edx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5b16e2: add ecx, edx
        R.eax = (0x82082083) | 0; // 5b16e4: mov eax, 0x82082083
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b16e9: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b16eb: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5b16ed: mov ecx, dword ptr [esp + 0x3c]
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 5b16f1: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 5b16f4: mov eax, edx
        R.ebx = ((R.edx >>> 0)) | 0; // 5b16f6: mov ebx, edx
        R.edx = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 5b16f8: mov edx, dword ptr [esp + 0x78]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5b16fc: and ecx, 0xff
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5b1702: and edx, 0xff
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b1708: imul ecx, esi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b170b: imul edx, edi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b170e: shr eax, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b1711: add ebx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5b1713: add ecx, edx
        R.eax = (0x82082083) | 0; // 5b1715: mov eax, 0x82082083
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b171a: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b171c: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5b171e: mov ecx, dword ptr [esp + 0x40]
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 5b1722: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 5b1725: mov eax, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5b1727: and ecx, 0xff
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b172d: shr eax, 0x1f
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b1730: imul ecx, esi
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b1733: add edx, eax
        R.eax = (0x82082083) | 0; // 5b1735: mov eax, 0x82082083
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b173a: mov byte ptr [esp + 0x78], dl
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b173e: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5b1742: and edx, 0xff
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b1748: imul edx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5b174b: add ecx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b174d: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b174f: add edx, ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 5b1751: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 5b1754: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b1756: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b1759: add edx, eax
        R.eax = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5b175b: mov eax, dword ptr [0xae316c]
        R.sub((R.eax >>> 0), 0x7e0, 32); // 5b1760: cmp eax, 0x7e0
        if (!R.zf) { pc = 0x5b1783; continue; } // 5b1765: jne 0x5b1783
        pc = 0x5b1767; continue;
      case 0x5b1767:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x78) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1767: mov al, byte ptr [esp + 0x78]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b176b: and bl, 0xf8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5b176e: xor cx, cx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfc, 8)) & 0xff) << 0)) | 0; // 5b1771: and al, 0xfc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5b1773: mov cl, bl
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5b1775: movzx ax, al
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5b1779: shl ecx, 5
        R.ecx = (R.logic((R.ecx >>> 0) | (R.eax >>> 0), 32)) | 0; // 5b177c: or ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 5b177e: shl ecx, 3
        pc = 0x5b179d; continue; // 5b1781: jmp 0x5b179d
      case 0x5b1783:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x78) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b1783: mov al, byte ptr [esp + 0x78]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b1787: and bl, 0xf8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5b178a: xor cx, cx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5b178d: and al, 0xf8
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5b178f: mov cl, bl
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5b1791: movzx ax, al
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5b1795: shl ecx, 5
        R.ecx = (R.logic((R.ecx >>> 0) | (R.eax >>> 0), 32)) | 0; // 5b1798: or ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5b179a: shl ecx, 2
        pc = 0x5b179d; continue;
      case 0x5b179d:
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5b179d: shr dl, 3
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5b17a0: mov esi, dword ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5b17a4: movzx dx, dl
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 5b17a8: or ecx, edx
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b17aa: mov word ptr [ebp], cx
        pc = 0x5b17ae; continue;
      case 0x5b17ae:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5b17ae: mov ebx, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5b17b2: mov ecx, dword ptr [esp + 0x6c]
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5b17b6: mov eax, dword ptr [esp + 0x48]
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 5b17ba: add ebp, 2
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5b17bd: add ecx, ebx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5b17bf: dec eax
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ecx >>> 0)); // 5b17c0: mov dword ptr [esp + 0x6c], ecx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 5b17c4: mov dword ptr [esp + 0x48], eax
        if (!R.zf) { pc = 0x5b164f; continue; } // 5b17c8: jne 0x5b164f
        pc = 0x5b17ce; continue;
      case 0x5b17ce:
        R.eax = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b17ce: movsx eax, word ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5b17d3: mov edi, dword ptr [esp + 0x64]
        R.edx = ((R.eax >>> 0)) | 0; // 5b17d7: mov edx, eax
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b17d9: movsx ecx, si
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b17dc: sub edx, ecx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b17de: sub ecx, eax
        R.edx = (R.add((R.edx >>> 0), R.m.u32(((R.edi + 0x4) | 0) >>> 0), 32)) | 0; // 5b17e0: add edx, dword ptr [edi + 4]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5b17e3: inc ecx
        { const p = BigInt((((R.ebx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5b17e4: imul ecx, ebx
        R.edi = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5b17e7: mov edi, dword ptr [esp + 0x6c]
        R.ebp = (((R.ebp + R.edx * 2 + -0x2) | 0)) | 0; // 5b17eb: lea ebp, [ebp + edx*2 - 2]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5b17ef: mov edx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 5b17f3: mov edx, dword ptr [edx + 0xc]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b17f6: sub edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5b17f8: mov ecx, dword ptr [esp + 0x34]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 5b17fc: add edi, edx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5b17fe: dec ecx
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.edi >>> 0)); // 5b17ff: mov dword ptr [esp + 0x6c], edi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5b1803: mov dword ptr [esp + 0x34], ecx
        if (!R.zf) { pc = 0x5b163a; continue; } // 5b1807: jne 0x5b163a
        pc = 0x5b180d; continue;
      case 0x5b180d:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5b180d: mov edx, dword ptr [esp + 0x44]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5b1811: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5b1815: inc edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b1816: test eax, eax
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 5b1818: mov dword ptr [esp + 0x44], edx
        if (R.zf) { pc = 0x5b1823; continue; } // 5b181c: je 0x5b1823
        pc = 0x5b181e; continue;
      case 0x5b181e:
        R.eax = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 5b181e: mov eax, dword ptr [eax + 0x18]
        pc = 0x5b1825; continue; // 5b1821: jmp 0x5b1825
      case 0x5b1823:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b1823: xor eax, eax
        pc = 0x5b1825; continue;
      case 0x5b1825:
        R.esi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5b1825: mov esi, dword ptr [esp + 0x4c]
        R.ecx = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 5b1829: mov ecx, dword ptr [esp + 0x7c]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5b182d: add esi, eax
        R.eax = (((R.m.u16(((R.esp + 0x44) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b182f: movsx eax, word ptr [esp + 0x44]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.esi >>> 0)); // 5b1834: mov dword ptr [esp + 0x4c], esi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b1838: mov ax, word ptr [ecx + eax*2]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b183c: test ax, ax
        if (!R.zf) { pc = 0x5b0e8e; continue; } // 5b183f: jne 0x5b0e8e
        pc = 0x5b1845; continue;
      case 0x5b1845:
        R.ebx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 5b1845: mov ebx, dword ptr [esp + 0x50]
        pc = 0x5b1849; continue;
      case 0x5b1849:
        R.ecx = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 5b1849: mov ecx, dword ptr [esp + 0x80]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5b1850: test ecx, ecx
        if (R.zf) { pc = 0x5b1887; continue; } // 5b1852: je 0x5b1887
        pc = 0x5b1854; continue;
      case 0x5b1854:
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 5b1854: mov edx, dword ptr [esp + 0x54]
        R.esi = (R.add((R.esi >>> 0), 0x8000, 32)) | 0; // 5b1858: add esi, 0x8000
        R.esi = (R.sar((R.esi >>> 0), 0x10, 32)) | 0; // 5b185e: sar esi, 0x10
        R.eax = (R.m.u32(((R.edx + 0x14) | 0) >>> 0)) | 0; // 5b1861: mov eax, dword ptr [edx + 0x14]
        R.edx = (R.m.u32(((R.eax + 0x30) | 0) >>> 0)) | 0; // 5b1864: mov edx, dword ptr [eax + 0x30]
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 5b1867: mov eax, dword ptr [eax + 0x38]
        R.edx = (((R.edx + R.ebx + 0x8000) | 0)) | 0; // 5b186a: lea edx, [edx + ebx + 0x8000]
        R.edx = (R.sar((R.edx >>> 0), 0x10, 32)) | 0; // 5b1871: sar edx, 0x10
        R.push((R.edx >>> 0)); // 5b1874: push edx
        R.edx = (((R.eax + R.ebx + 0x8000) | 0)) | 0; // 5b1875: lea edx, [eax + ebx + 0x8000]
        R.edx = (R.sar((R.edx >>> 0), 0x10, 32)) | 0; // 5b187c: sar edx, 0x10
        R.push((R.esi >>> 0)); // 5b187f: push esi
        R.push((R.edx >>> 0)); // 5b1880: push edx
        R.push((R.esi >>> 0)); // 5b1881: push esi
        R.callInd((R.ecx >>> 0)); // 5b1882: call ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5b1884: add esp, 0x10
        pc = 0x5b1887; continue;
      case 0x5b1887:
        R.esi = (R.pop()) | 0; // 5b1887: pop esi
        R.ebx = (R.pop()) | 0; // 5b1888: pop ebx
        R.edi = (R.pop()) | 0; // 5b1889: pop edi
        R.eax = (0x1) | 0; // 5b188a: mov eax, 1
        R.ebp = (R.pop()) | 0; // 5b188f: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 5b1890: add esp, 0x50
        return R.ret(8); // 5b1893: ret 0x20
      default: throw new Error(`f_5b0d80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
