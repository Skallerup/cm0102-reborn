// 0x556e90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54c5b0=2tc, 556d00=2tc, 58e340=3tc, 7e82e0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_556e90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x556e90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x556e90:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 556e90: sub esp, 0x10
        R.eax = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 556e93: movsx eax, byte ptr [esp + 0x18]
        R.push((R.ebx >>> 0)); // 556e98: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 556e99: mov ebx, dword ptr [esp + 0x18]
        R.push((R.ebp >>> 0)); // 556e9d: push ebp
        R.push((R.esi >>> 0)); // 556e9e: push esi
        R.push((R.edi >>> 0)); // 556e9f: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 556ea0: mov edi, ecx
        R.push(0x0); // 556ea2: push 0
        R.push((R.ebx >>> 0)); // 556ea4: push ebx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 556ea5: mov ecx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 556ea7: mov ecx, dword ptr [ecx + eax*4]
        R.call(0x7e82e0, { n: 2, thisEcx: true, calleeClean: true }); // 556eaa: call 0x7e82e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 556eaf: test eax, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 556eb1: mov dword ptr [esp + 0x28], eax
        if (R.zf) { pc = 0x556fe7; continue; } // 556eb5: je 0x556fe7
        pc = 0x556ebb; continue;
      case 0x556ebb:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556ebb: mov ax, word ptr [eax + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 556ebf: cmp ax, 0xffff
        if (R.zf) { pc = 0x556fe7; continue; } // 556ec3: je 0x556fe7
        pc = 0x556ec9; continue;
      case 0x556ec9:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 556ec9: movsx eax, ax
        R.ebp = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 556ecc: mov ebp, dword ptr [0xae2c90]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 556ed2: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 556ed5: mov eax, dword ptr [edi + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556ed8: mov cl, byte ptr [eax + edx*4]
        R.esi = (((R.eax + R.edx * 4) | 0)) | 0; // 556edb: lea esi, [eax + edx*4]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 556ede: cmp cl, 0xff
        if (R.zf) { pc = 0x556f76; continue; } // 556ee1: je 0x556f76
        pc = 0x556ee7; continue;
      case 0x556ee7:
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 556ee7: mov edx, dword ptr [0xae2c94]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556eed: mov ax, word ptr [esi + 6]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 556ef1: mov dword ptr [esp + 0x10], ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 556ef5: mov dword ptr [esp + 0x14], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556ef9: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 556efe: cmp dx, ax
        if (R.cf) { pc = 0x556fe7; continue; } // 556f01: jb 0x556fe7
        pc = 0x556f07; continue;
      case 0x556f07:
        if (!R.cBE) { pc = 0x556f1a; continue; } // 556f07: ja 0x556f1a
        pc = 0x556f09; continue;
      case 0x556f09:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 556f09: xor eax, eax
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esi + 0x4) | 0) >>> 0), 16); // 556f0b: cmp bp, word ptr [esi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 556f0f: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 556f12: test eax, eax
        if (!R.zf) { pc = 0x556fe7; continue; } // 556f14: jne 0x556fe7
        pc = 0x556f1a; continue;
      case 0x556f1a:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 556f1a: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 556f1e: test eax, eax
        if (R.zf) { pc = 0x556fe7; continue; } // 556f20: je 0x556fe7
        pc = 0x556f26; continue;
      case 0x556f26:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556f26: mov dl, byte ptr [esi + 1]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 556f29: inc dl
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 556f2b: mov al, dl
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 556f2d: mov byte ptr [esi + 1], dl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 556f30: cmp cl, al
        if (!R.zf) { pc = 0x556fe7; continue; } // 556f32: jne 0x556fe7
        pc = 0x556f38; continue;
      case 0x556f38:
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 556f38: mov edx, dword ptr [edi + 0x14]
        R.eax = (((R.ebx * 8) | 0)) | 0; // 556f3b: lea eax, [ebx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 556f42: sub eax, ebx
        R.push((R.esi >>> 0)); // 556f44: push esi
        R.ecx = (((R.ebx + R.eax * 4) | 0)) | 0; // 556f45: lea ecx, [ebx + eax*4]
        R.eax = (((R.ecx + R.edx) | 0)) | 0; // 556f48: lea eax, [ecx + edx]
        R.ecx = (((R.eax + 0x18) | 0)) | 0; // 556f4b: lea ecx, [eax + 0x18]
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 556f4e: add eax, 0x14
        R.push((R.ecx >>> 0)); // 556f51: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 556f52: mov ecx, dword ptr [edi + 0x18]
        R.push((R.eax >>> 0)); // 556f55: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 556f56: call 0x58e340
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 556f5b: mov edx, dword ptr [esp + 0x28]
        R.ecx = ((R.edi >>> 0)) | 0; // 556f5f: mov ecx, edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556f61: mov ax, word ptr [edx + 6]
        R.push((R.eax >>> 0)); // 556f65: push eax
        R.push((R.ebx >>> 0)); // 556f66: push ebx
        R.call(0x556d00, { n: 2, thisEcx: true, calleeClean: true }); // 556f67: call 0x556d00
        R.edi = (R.pop()) | 0; // 556f6c: pop edi
        R.esi = (R.pop()) | 0; // 556f6d: pop esi
        R.ebp = (R.pop()) | 0; // 556f6e: pop ebp
        R.ebx = (R.pop()) | 0; // 556f6f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 556f70: add esp, 0x10
        return R.ret(3); // 556f73: ret 0xc
      case 0x556f76:
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 556f76: mov ecx, dword ptr [0xae2c94]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556f7c: mov dx, word ptr [esi + 2]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 556f80: lea eax, [esp + 0x18]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 556f84: mov dword ptr [esp + 0x14], ecx
        R.push((R.edx >>> 0)); // 556f88: push edx
        R.push((R.eax >>> 0)); // 556f89: push eax
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 556f8a: lea ecx, [esi + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 556f8d: mov dword ptr [esp + 0x18], ebp
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 556f91: call 0x54c5b0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556f96: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556f9a: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 556f9f: cmp dx, cx
        if (R.cf) { pc = 0x556fe7; continue; } // 556fa2: jb 0x556fe7
        pc = 0x556fa4; continue;
      case 0x556fa4:
        if (!R.cBE) { pc = 0x556fb4; continue; } // 556fa4: ja 0x556fb4
        pc = 0x556fa6; continue;
      case 0x556fa6:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 556fa6: xor ecx, ecx
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 556fa8: cmp bp, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 556fab: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 556fae: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 556fb0: test eax, eax
        if (!R.zf) { pc = 0x556fe7; continue; } // 556fb2: jne 0x556fe7
        pc = 0x556fb4; continue;
      case 0x556fb4:
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 556fb4: mov ecx, dword ptr [edi + 0x14]
        R.edx = (((R.ebx * 8) | 0)) | 0; // 556fb7: lea edx, [ebx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 556fbe: sub edx, ebx
        R.push((R.esi >>> 0)); // 556fc0: push esi
        R.eax = (((R.ebx + R.edx * 4) | 0)) | 0; // 556fc1: lea eax, [ebx + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 556fc4: add eax, ecx
        R.ecx = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 556fc6: mov ecx, dword ptr [edi + 0x18]
        R.edx = (((R.eax + 0x18) | 0)) | 0; // 556fc9: lea edx, [eax + 0x18]
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 556fcc: add eax, 0x14
        R.push((R.edx >>> 0)); // 556fcf: push edx
        R.push((R.eax >>> 0)); // 556fd0: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 556fd1: call 0x58e340
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 556fd6: mov eax, dword ptr [esp + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556fda: mov cx, word ptr [eax + 6]
        R.push((R.ecx >>> 0)); // 556fde: push ecx
        R.push((R.ebx >>> 0)); // 556fdf: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 556fe0: mov ecx, edi
        R.call(0x556d00, { n: 2, thisEcx: true, calleeClean: true }); // 556fe2: call 0x556d00
        pc = 0x556fe7; continue;
      case 0x556fe7:
        R.edi = (R.pop()) | 0; // 556fe7: pop edi
        R.esi = (R.pop()) | 0; // 556fe8: pop esi
        R.ebp = (R.pop()) | 0; // 556fe9: pop ebp
        R.ebx = (R.pop()) | 0; // 556fea: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 556feb: add esp, 0x10
        return R.ret(3); // 556fee: ret 0xc
      default: throw new Error(`f_556e90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
