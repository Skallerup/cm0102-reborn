// 0x914de0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 5e8290=9, 68a160=0, 68a1c0=16, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_914de0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x914de0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x914de0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 914de0: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 914de4: sub esp, 0x200
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 914dea: cmp al, 0xff
        R.push((R.ebx >>> 0)); // 914dec: push ebx
        R.push((R.ebp >>> 0)); // 914ded: push ebp
        R.push((R.esi >>> 0)); // 914dee: push esi
        R.push((R.edi >>> 0)); // 914def: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 914df0: mov edi, ecx
        if (!R.zf) { pc = 0x91508b; continue; } // 914df2: jne 0x91508b
        pc = 0x914df8; continue;
      case 0x914df8:
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 914df8: mov eax, dword ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 914dff: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 914e01: cmp eax, ebx
        if (R.zf) { pc = 0x914e07; continue; } // 914e03: je 0x914e07
        pc = 0x914e05; continue;
      case 0x914e05:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 914e05: mov dword ptr [eax], ebx
        pc = 0x914e07; continue;
      case 0x914e07:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 914e07: mov eax, dword ptr [esp + 0x218]
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 914e0e: mov ecx, dword ptr [esp + 0x21c]
        R.ebp = (0x3) | 0; // 914e15: mov ebp, 3
        R.push(0x138); // 914e1a: push 0x138
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 914e1f: mov word ptr [eax], bp
        R.m.w16(((R.ecx) | 0) >>> 0, 0x40f); // 914e22: mov word ptr [ecx], 0x40f
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 914e27: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 914e2c: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 914e2e: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 914e31: cmp esi, ebx
        if (!R.zf) { pc = 0x914e67; continue; } // 914e33: jne 0x914e67
        pc = 0x914e35; continue;
      case 0x914e35:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 914e35: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 914e39: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 914e40: push edx
        R.push((R.eax >>> 0)); // 914e41: push eax
        R.push((R.ebx >>> 0)); // 914e42: push ebx
        R.push((R.ebx >>> 0)); // 914e43: push ebx
        R.push(0xad4850); // 914e44: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 914e49: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 914e4e: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 914e51: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 914e55: lea edx, [esp + 0x110]
        R.push(0xd4); // 914e5c: push 0xd4
        R.push((R.ecx >>> 0)); // 914e61: push ecx
        pc = 0x91550b; continue; // 914e62: jmp 0x91550b
      case 0x914e67:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 914e67: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 914e6b: push eax
        R.push(0x4); // 914e6c: push 4
        R.push((R.ebx >>> 0)); // 914e6e: push ebx
        R.push(0x1); // 914e6f: push 1
        R.push(0xa); // 914e71: push 0xa
        R.push((R.ebx >>> 0)); // 914e73: push ebx
        R.push((R.esi >>> 0)); // 914e74: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 914e75: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 914e7a: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 914e7e: push ebx
        R.push((R.ecx >>> 0)); // 914e7f: push ecx
        R.push(0x1); // 914e80: push 1
        R.push(0x5); // 914e82: push 5
        R.push((R.ebx >>> 0)); // 914e84: push ebx
        R.push(0x2); // 914e85: push 2
        R.push(0x4); // 914e87: push 4
        R.push((R.ebx >>> 0)); // 914e89: push ebx
        R.push((R.esi >>> 0)); // 914e8a: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 914e8b: call 0x521eb0
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0xa); // 914e90: mov word ptr [esi + 7], 0xa
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 914e96: mov word ptr [esi + 9], bx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 914e9a: add esp, 0x40
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 914e9d: mov word ptr [esi + 0xb], bx
        R.sub(R.m.u16(((R.edi + 0x40) | 0) >>> 0), 0x7d0, 16); // 914ea1: cmp word ptr [edi + 0x40], 0x7d0
        if (!R.zf) { pc = 0x914eb1; continue; } // 914ea7: jne 0x914eb1
        pc = 0x914ea9; continue;
      case 0x914ea9:
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x200); // 914ea9: mov word ptr [esi + 0xd], 0x200
        pc = 0x914eb5; continue; // 914eaf: jmp 0x914eb5
      case 0x914eb1:
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 914eb1: mov word ptr [esi + 0xd], bx
        pc = 0x914eb5; continue;
      case 0x914eb5:
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 914eb5: mov byte ptr [esi + 0x17], 0xa
        R.eax = (0xc) | 0; // 914eb9: mov eax, 0xc
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xbb) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 914ebe: movsx dx, byte ptr [edi + 0xbb]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 914ec6: sub eax, edx
        R.edx = (0xc) | 0; // 914ec8: mov edx, 0xc
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 914ecd: shl eax, 1
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 914ecf: mov word ptr [esi + 0x18], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xbb) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 914ed3: movsx cx, byte ptr [edi + 0xbb]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 914edb: sub edx, ecx
        R.ecx = (0xc) | 0; // 914edd: mov ecx, 0xc
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 914ee2: mov word ptr [esi + 0x1a], dx
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0xbb) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 914ee6: movsx ax, byte ptr [edi + 0xbb]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 914eee: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 914ef0: shl ecx, 1
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 914ef2: mov word ptr [esi + 0x1c], cx
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 914ef6: mov word ptr [esi + 0xf], bp
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 914efa: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 914efe: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x2); // 914f01: mov byte ptr [esi + 0x21], 2
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0xe); // 914f05: mov byte ptr [esi + 0x22], 0xe
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 914f09: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 914f0c: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 914f0f: mov dword ptr [esi + 0x64], ebx
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 914f12: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 914f16: push edx
        R.push(0x6); // 914f17: push 6
        R.push((R.ebx >>> 0)); // 914f19: push ebx
        R.push(0x2); // 914f1a: push 2
        R.push(0x13); // 914f1c: push 0x13
        R.push(0x1); // 914f1e: push 1
        R.push((R.esi >>> 0)); // 914f20: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 914f21: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 914f26: movsx eax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 914f2a: push ebx
        R.push((R.eax >>> 0)); // 914f2b: push eax
        R.push(0x1); // 914f2c: push 1
        R.push(0x5); // 914f2e: push 5
        R.push((R.ebx >>> 0)); // 914f30: push ebx
        R.push((R.ebp >>> 0)); // 914f31: push ebp
        R.push(0x2); // 914f32: push 2
        R.push(0x1); // 914f34: push 1
        R.push((R.esi >>> 0)); // 914f36: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 914f37: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 914f3c: add esp, 0x40
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x14); // 914f3f: mov word ptr [esi + 0x6f], 0x14
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, 0x1); // 914f45: mov word ptr [esi + 0x71], 1
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 914f4b: mov word ptr [esi + 0x73], bx
        R.sub(R.m.u16(((R.edi + 0x40) | 0) >>> 0), 0x7d0, 16); // 914f4f: cmp word ptr [edi + 0x40], 0x7d0
        if (!R.zf) { pc = 0x914f5f; continue; } // 914f55: jne 0x914f5f
        pc = 0x914f57; continue;
      case 0x914f57:
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x200); // 914f57: mov word ptr [esi + 0x75], 0x200
        pc = 0x914f63; continue; // 914f5d: jmp 0x914f63
      case 0x914f5f:
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 914f5f: mov word ptr [esi + 0x75], bx
        pc = 0x914f63; continue;
      case 0x914f63:
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 914f63: mov word ptr [esi + 0x77], bp
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0xa); // 914f67: mov byte ptr [esi + 0x7f], 0xa
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0xc); // 914f6b: mov word ptr [esi + 0x80], 0xc
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, 0x6); // 914f74: mov word ptr [esi + 0x82], 6
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xbb) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 914f7d: movsx cx, byte ptr [edi + 0xbb]
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 914f85: mov word ptr [esi + 0x84], cx
        R.eax = (0xc) | 0; // 914f8c: mov eax, 0xc
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xbb) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 914f91: movsx dx, byte ptr [edi + 0xbb]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 914f99: sub eax, edx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 914f9b: mov byte ptr [esi + 0x88], bl
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 914fa1: shl eax, 1
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 914fa3: mov word ptr [esi + 0x86], ax
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x2); // 914faa: mov byte ptr [esi + 0x89], 2
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, 0xe); // 914fb1: mov byte ptr [esi + 0x8a], 0xe
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 914fb8: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 914fbe: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 914fc4: mov dword ptr [esi + 0xcc], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 914fca: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 914fce: push ecx
        R.push(0x6); // 914fcf: push 6
        R.push((R.ebx >>> 0)); // 914fd1: push ebx
        R.push((R.ebp >>> 0)); // 914fd2: push ebp
        R.push(0x11); // 914fd3: push 0x11
        R.push(0x2); // 914fd5: push 2
        R.push((R.esi >>> 0)); // 914fd7: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 914fd8: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 914fdd: movsx edx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 914fe1: push ebx
        R.push((R.edx >>> 0)); // 914fe2: push edx
        R.push(0x1); // 914fe3: push 1
        R.push(0x6); // 914fe5: push 6
        R.push((R.ebx >>> 0)); // 914fe7: push ebx
        R.push(0x4); // 914fe8: push 4
        R.push(0x7); // 914fea: push 7
        R.push(0x2); // 914fec: push 2
        R.push((R.esi >>> 0)); // 914fee: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 914fef: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 914ff4: add esp, 0x40
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x1e); // 914ff7: mov word ptr [esi + 0xd7], 0x1e
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x2); // 915000: mov word ptr [esi + 0xd9], 2
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 915009: mov word ptr [esi + 0xdb], bx
        R.sub(R.m.u16(((R.edi + 0x40) | 0) >>> 0), 0x7d0, 16); // 915010: cmp word ptr [edi + 0x40], 0x7d0
        if (!R.zf) { pc = 0x915023; continue; } // 915016: jne 0x915023
        pc = 0x915018; continue;
      case 0x915018:
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, 0x200); // 915018: mov word ptr [esi + 0xdd], 0x200
        pc = 0x91502a; continue; // 915021: jmp 0x91502a
      case 0x915023:
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 915023: mov word ptr [esi + 0xdd], bx
        pc = 0x91502a; continue;
      case 0x91502a:
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 91502a: mov word ptr [esi + 0xdf], bp
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0xa); // 915031: mov byte ptr [esi + 0xe7], 0xa
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, 0x6); // 915038: mov word ptr [esi + 0xe8], 6
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 915041: mov word ptr [esi + 0xea], bp
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 915048: mov word ptr [esi + 0xec], bx
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 91504f: mov word ptr [esi + 0xee], bx
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 915056: mov byte ptr [esi + 0xf0], bl
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x2); // 91505c: mov byte ptr [esi + 0xf1], 2
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, 0xe); // 915063: mov byte ptr [esi + 0xf2], 0xe
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 91506a: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, (R.ebx >>> 0)); // 915070: mov dword ptr [esi + 0x130], ebx
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 915076: mov dword ptr [esi + 0x134], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 91507c: mov eax, esi
        R.edi = (R.pop()) | 0; // 91507e: pop edi
        R.esi = (R.pop()) | 0; // 91507f: pop esi
        R.ebp = (R.pop()) | 0; // 915080: pop ebp
        R.ebx = (R.pop()) | 0; // 915081: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 915082: add esp, 0x200
        return R.ret(4); // 915088: ret 0x10
      case 0x91508b:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 91508b: cmp al, 2
        if (!R.cL) { pc = 0x915221; continue; } // 91508d: jge 0x915221
        pc = 0x915093; continue;
      case 0x915093:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xbc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 915093: mov cl, byte ptr [edi + 0xbc]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 915099: cmp cl, 1
        if (!R.zf) { pc = 0x9150a2; continue; } // 91509c: jne 0x9150a2
        pc = 0x91509e; continue;
      case 0x91509e:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 91509e: cmp al, cl
        if (R.zf) { pc = 0x9150a7; continue; } // 9150a0: je 0x9150a7
        pc = 0x9150a2; continue;
      case 0x9150a2:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 9150a2: cmp cl, 2
        if (!R.zf) { pc = 0x9150ae; continue; } // 9150a5: jne 0x9150ae
        pc = 0x9150a7; continue;
      case 0x9150a7:
        R.ebp = (0x2) | 0; // 9150a7: mov ebp, 2
        pc = 0x9150b3; continue; // 9150ac: jmp 0x9150b3
      case 0x9150ae:
        R.ebp = (0x6) | 0; // 9150ae: mov ebp, 6
        pc = 0x9150b3; continue;
      case 0x9150b3:
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 9150b3: mov ecx, dword ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9150ba: xor ebx, ebx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 9150bc: cmp ecx, ebx
        if (R.zf) { pc = 0x9150c6; continue; } // 9150be: je 0x9150c6
        pc = 0x9150c0; continue;
      case 0x9150c0:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x1); // 9150c0: mov dword ptr [ecx], 1
        pc = 0x9150c6; continue;
      case 0x9150c6:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 9150c6: mov ecx, dword ptr [esp + 0x218]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 9150cd: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 9150cf: cmp al, bl
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 9150d1: mov eax, dword ptr [esp + 0x21c]
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 9150d8: setne dl
        R.edx = (R.add((R.edx >>> 0), 0x473, 32)) | 0; // 9150db: add edx, 0x473
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 9150e1: mov word ptr [ecx], bp
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 9150e4: mov word ptr [eax], dx
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9150e7: movsx eax, bp
        R.ecx = ((R.eax >>> 0)) | 0; // 9150ea: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 9150ec: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 9150ef: add ecx, eax
        R.push((R.ecx >>> 0)); // 9150f1: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 9150f2: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 9150f7: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9150f9: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 9150fc: cmp esi, ebx
        if (!R.zf) { pc = 0x915132; continue; } // 9150fe: jne 0x915132
        pc = 0x915100; continue;
      case 0x915100:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 915100: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 915107: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 91510b: push edx
        R.push((R.eax >>> 0)); // 91510c: push eax
        R.push((R.ebx >>> 0)); // 91510d: push ebx
        R.push((R.ebx >>> 0)); // 91510e: push ebx
        R.push(0xad4850); // 91510f: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 915114: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 915119: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 91511c: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 915123: lea edx, [esp + 0x10]
        R.push(0x136); // 915127: push 0x136
        R.push((R.ecx >>> 0)); // 91512c: push ecx
        pc = 0x91550b; continue; // 91512d: jmp 0x91550b
      case 0x915132:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 915132: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 915136: push ebx
        R.push((R.eax >>> 0)); // 915137: push eax
        R.push(0x1); // 915138: push 1
        R.push(0x6); // 91513a: push 6
        R.push((R.ebx >>> 0)); // 91513c: push ebx
        R.push(0x2); // 91513d: push 2
        R.push(0x5); // 91513f: push 5
        R.push((R.ebx >>> 0)); // 915141: push ebx
        R.push((R.esi >>> 0)); // 915142: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 915143: call 0x68a160
        R.push((R.ebx >>> 0)); // 915148: push ebx
        R.push(0xffffffff); // 915149: push -1
        R.push(0xffffffff); // 91514b: push -1
        R.push(0xffffffff); // 91514d: push -1
        R.push((R.ebx >>> 0)); // 91514f: push ebx
        R.push((R.ebx >>> 0)); // 915150: push ebx
        R.push((R.esi >>> 0)); // 915151: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 915152: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 915157: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91515b: add esp, 0x40
        R.push((R.ebx >>> 0)); // 91515e: push ebx
        R.push((R.ecx >>> 0)); // 91515f: push ecx
        R.push(0x1); // 915160: push 1
        R.push(0x6); // 915162: push 6
        R.push((R.ebx >>> 0)); // 915164: push ebx
        R.push(0x2); // 915165: push 2
        R.push(0x13); // 915167: push 0x13
        R.push(0x1); // 915169: push 1
        R.push((R.esi >>> 0)); // 91516b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 91516c: call 0x68a160
        R.push((R.ebx >>> 0)); // 915171: push ebx
        R.push(0xffffffff); // 915172: push -1
        R.push(0xffffffff); // 915174: push -1
        R.push(0xffffffff); // 915176: push -1
        R.push((R.ebx >>> 0)); // 915178: push ebx
        R.push(0x1); // 915179: push 1
        R.push((R.esi >>> 0)); // 91517b: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 91517c: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 915181: add esp, 0x40
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2, 16); // 915184: cmp bp, 2
        if (R.cLE) { pc = 0x91548b; continue; } // 915188: jle 0x91548b
        pc = 0x91518e; continue;
      case 0x91518e:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91518e: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 915192: push ebx
        R.push((R.edx >>> 0)); // 915193: push edx
        R.push(0x1); // 915194: push 1
        R.push(0x6); // 915196: push 6
        R.ebp = (0x3) | 0; // 915198: mov ebp, 3
        R.push((R.ebx >>> 0)); // 91519d: push ebx
        R.push((R.ebp >>> 0)); // 91519e: push ebp
        R.push(0x2); // 91519f: push 2
        R.push(0x2); // 9151a1: push 2
        R.push((R.esi >>> 0)); // 9151a3: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9151a4: call 0x68a160
        R.push((R.ebx >>> 0)); // 9151a9: push ebx
        R.push(0xffffffff); // 9151aa: push -1
        R.push(0xffffffff); // 9151ac: push -1
        R.push(0xffffffff); // 9151ae: push -1
        R.push((R.ebx >>> 0)); // 9151b0: push ebx
        R.push(0x2); // 9151b1: push 2
        R.push((R.esi >>> 0)); // 9151b3: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9151b4: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9151b9: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9151bd: add esp, 0x40
        R.push((R.ebx >>> 0)); // 9151c0: push ebx
        R.push((R.eax >>> 0)); // 9151c1: push eax
        R.push(0x1); // 9151c2: push 1
        R.push(0x6); // 9151c4: push 6
        R.push((R.ebx >>> 0)); // 9151c6: push ebx
        R.push((R.ebp >>> 0)); // 9151c7: push ebp
        R.push(0x10); // 9151c8: push 0x10
        R.push((R.ebp >>> 0)); // 9151ca: push ebp
        R.push((R.esi >>> 0)); // 9151cb: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9151cc: call 0x68a160
        R.push((R.ebx >>> 0)); // 9151d1: push ebx
        R.push(0xffffffff); // 9151d2: push -1
        R.push(0xffffffff); // 9151d4: push -1
        R.push(0xffffffff); // 9151d6: push -1
        R.push((R.ebx >>> 0)); // 9151d8: push ebx
        R.push((R.ebp >>> 0)); // 9151d9: push ebp
        R.push((R.esi >>> 0)); // 9151da: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9151db: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9151e0: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9151e4: add esp, 0x40
        R.push((R.ebx >>> 0)); // 9151e7: push ebx
        R.push((R.ecx >>> 0)); // 9151e8: push ecx
        R.push(0x1); // 9151e9: push 1
        R.push(0x6); // 9151eb: push 6
        R.push((R.ebx >>> 0)); // 9151ed: push ebx
        R.push(0x4); // 9151ee: push 4
        R.push(0x7); // 9151f0: push 7
        R.push(0x4); // 9151f2: push 4
        R.push((R.esi >>> 0)); // 9151f4: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9151f5: call 0x68a160
        R.push((R.ebx >>> 0)); // 9151fa: push ebx
        R.push(0xffffffff); // 9151fb: push -1
        R.push(0xffffffff); // 9151fd: push -1
        R.push(0xffffffff); // 9151ff: push -1
        R.push((R.ebx >>> 0)); // 915201: push ebx
        R.push(0x4); // 915202: push 4
        R.push((R.esi >>> 0)); // 915204: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 915205: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91520a: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91520e: add esp, 0x40
        R.push((R.ebx >>> 0)); // 915211: push ebx
        R.push((R.edx >>> 0)); // 915212: push edx
        R.push(0x1); // 915213: push 1
        R.push(0x6); // 915215: push 6
        R.push((R.ebx >>> 0)); // 915217: push ebx
        R.push(0x4); // 915218: push 4
        R.push(0x13); // 91521a: push 0x13
        pc = 0x915470; continue; // 91521c: jmp 0x915470
      case 0x915221:
        if (!R.zf) { pc = 0x91530f; continue; } // 915221: jne 0x91530f
        pc = 0x915227; continue;
      case 0x915227:
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 915227: mov eax, dword ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 91522e: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 915230: cmp eax, ebx
        if (R.zf) { pc = 0x915236; continue; } // 915232: je 0x915236
        pc = 0x915234; continue;
      case 0x915234:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 915234: mov dword ptr [eax], ebx
        pc = 0x915236; continue;
      case 0x915236:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 915236: mov eax, dword ptr [esp + 0x218]
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 91523d: mov ecx, dword ptr [esp + 0x21c]
        R.push(0x68); // 915244: push 0x68
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 915246: mov word ptr [eax], 1
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 91524b: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91524e: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 915253: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 915255: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 915258: cmp esi, ebx
        if (!R.zf) { pc = 0x91528e; continue; } // 91525a: jne 0x91528e
        pc = 0x91525c; continue;
      case 0x91525c:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 91525c: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 915263: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 915267: push edx
        R.push((R.eax >>> 0)); // 915268: push eax
        R.push((R.ebx >>> 0)); // 915269: push ebx
        R.push((R.ebx >>> 0)); // 91526a: push ebx
        R.push(0xad4850); // 91526b: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 915270: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 915275: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 915278: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 91527f: lea edx, [esp + 0x10]
        R.push(0x162); // 915283: push 0x162
        R.push((R.ecx >>> 0)); // 915288: push ecx
        pc = 0x91550b; continue; // 915289: jmp 0x91550b
      case 0x91528e:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 91528e: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 915292: push eax
        R.push((R.ebx >>> 0)); // 915293: push ebx
        R.push((R.ebx >>> 0)); // 915294: push ebx
        R.push(0x4); // 915295: push 4
        R.push(0x14); // 915297: push 0x14
        R.push((R.ebx >>> 0)); // 915299: push ebx
        R.push((R.esi >>> 0)); // 91529a: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 91529b: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 9152a0: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 9152a4: push ebx
        R.push((R.ecx >>> 0)); // 9152a5: push ecx
        R.push(0x1); // 9152a6: push 1
        R.push(0x5); // 9152a8: push 5
        R.push((R.ebx >>> 0)); // 9152aa: push ebx
        R.ebp = (0x3) | 0; // 9152ab: mov ebp, 3
        R.push(0x5); // 9152b0: push 5
        R.push((R.ebp >>> 0)); // 9152b2: push ebp
        R.push((R.ebx >>> 0)); // 9152b3: push ebx
        R.push((R.esi >>> 0)); // 9152b4: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 9152b5: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9152ba: add esp, 0x40
        R.eax = (0x6) | 0; // 9152bd: mov eax, 6
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9152c2: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9152c6: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x172); // 9152ca: mov word ptr [esi + 7], 0x172
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9152d0: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9152d4: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9152d8: mov word ptr [esi + 0xd], bx
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 9152dc: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 9152e0: mov word ptr [esi + 0x1a], bp
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 9152e4: mov word ptr [esi + 0xf], bp
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9152e8: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9152ec: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x2); // 9152ef: mov byte ptr [esi + 0x21], 2
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0xe); // 9152f3: mov byte ptr [esi + 0x22], 0xe
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 9152f7: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 9152fa: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 9152fd: mov dword ptr [esi + 0x64], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 915300: mov eax, esi
        R.edi = (R.pop()) | 0; // 915302: pop edi
        R.esi = (R.pop()) | 0; // 915303: pop esi
        R.ebp = (R.pop()) | 0; // 915304: pop ebp
        R.ebx = (R.pop()) | 0; // 915305: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 915306: add esp, 0x200
        return R.ret(4); // 91530c: ret 0x10
      case 0x91530f:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 91530f: cmp al, 6
        if (!R.cL) { pc = 0x91549a; continue; } // 915311: jge 0x91549a
        pc = 0x915317; continue;
      case 0x915317:
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 915317: mov ecx, dword ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 91531e: xor ebx, ebx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 915320: cmp ecx, ebx
        if (R.zf) { pc = 0x91532a; continue; } // 915322: je 0x91532a
        pc = 0x915324; continue;
      case 0x915324:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x1); // 915324: mov dword ptr [ecx], 1
        pc = 0x91532a; continue;
      case 0x91532a:
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 91532a: mov edx, dword ptr [esp + 0x218]
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 915331: mov ecx, dword ptr [esp + 0x21c]
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 915338: movsx ax, al
        R.eax = (R.add((R.eax >>> 0), 0x409, 32)) | 0; // 91533c: add eax, 0x409
        R.m.w16(((R.edx) | 0) >>> 0, 0x6); // 915341: mov word ptr [edx], 6
        R.push(0x186); // 915346: push 0x186
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 91534b: mov word ptr [ecx], ax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91534e: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 915353: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 915355: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 915358: cmp esi, ebx
        if (!R.zf) { pc = 0x91538e; continue; } // 91535a: jne 0x91538e
        pc = 0x91535c; continue;
      case 0x91535c:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 91535c: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 915363: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 915367: push edx
        R.push((R.eax >>> 0)); // 915368: push eax
        R.push((R.ebx >>> 0)); // 915369: push ebx
        R.push((R.ebx >>> 0)); // 91536a: push ebx
        R.push(0xad4850); // 91536b: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 915370: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 915375: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 915378: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 91537f: lea edx, [esp + 0x10]
        R.push(0x18c); // 915383: push 0x18c
        R.push((R.ecx >>> 0)); // 915388: push ecx
        pc = 0x91550b; continue; // 915389: jmp 0x91550b
      case 0x91538e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91538e: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 915392: push ebx
        R.push((R.eax >>> 0)); // 915393: push eax
        R.push(0x2); // 915394: push 2
        R.push(0x2); // 915396: push 2
        R.push((R.ebx >>> 0)); // 915398: push ebx
        R.push(0x6); // 915399: push 6
        R.push(0xc); // 91539b: push 0xc
        R.push((R.ebx >>> 0)); // 91539d: push ebx
        R.push((R.esi >>> 0)); // 91539e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 91539f: call 0x68a160
        R.push((R.ebx >>> 0)); // 9153a4: push ebx
        R.push(0xffffffff); // 9153a5: push -1
        R.push(0xffffffff); // 9153a7: push -1
        R.push(0xffffffff); // 9153a9: push -1
        R.push((R.ebx >>> 0)); // 9153ab: push ebx
        R.push((R.ebx >>> 0)); // 9153ac: push ebx
        R.push((R.esi >>> 0)); // 9153ad: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9153ae: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9153b3: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9153b7: add esp, 0x40
        R.push((R.ebx >>> 0)); // 9153ba: push ebx
        R.push((R.ecx >>> 0)); // 9153bb: push ecx
        R.push(0x2); // 9153bc: push 2
        R.push(0x2); // 9153be: push 2
        R.push((R.ebx >>> 0)); // 9153c0: push ebx
        R.push(0x6); // 9153c1: push 6
        R.push(0x1a); // 9153c3: push 0x1a
        R.push(0x1); // 9153c5: push 1
        R.push((R.esi >>> 0)); // 9153c7: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9153c8: call 0x68a160
        R.push((R.ebx >>> 0)); // 9153cd: push ebx
        R.push(0xffffffff); // 9153ce: push -1
        R.push(0xffffffff); // 9153d0: push -1
        R.push(0xffffffff); // 9153d2: push -1
        R.push((R.ebx >>> 0)); // 9153d4: push ebx
        R.push(0x1); // 9153d5: push 1
        R.push((R.esi >>> 0)); // 9153d7: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9153d8: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9153dd: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9153e1: add esp, 0x40
        R.push((R.ebx >>> 0)); // 9153e4: push ebx
        R.push((R.edx >>> 0)); // 9153e5: push edx
        R.push(0x2); // 9153e6: push 2
        R.push(0x2); // 9153e8: push 2
        R.push((R.ebx >>> 0)); // 9153ea: push ebx
        R.push(0x7); // 9153eb: push 7
        R.push(0x10); // 9153ed: push 0x10
        R.push(0x2); // 9153ef: push 2
        R.push((R.esi >>> 0)); // 9153f1: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9153f2: call 0x68a160
        R.push((R.ebx >>> 0)); // 9153f7: push ebx
        R.push(0xffffffff); // 9153f8: push -1
        R.push(0xffffffff); // 9153fa: push -1
        R.push(0xffffffff); // 9153fc: push -1
        R.push((R.ebx >>> 0)); // 9153fe: push ebx
        R.push(0x2); // 9153ff: push 2
        R.push((R.esi >>> 0)); // 915401: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 915402: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 915407: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91540b: add esp, 0x40
        R.ebp = (0x3) | 0; // 91540e: mov ebp, 3
        R.push((R.ebx >>> 0)); // 915413: push ebx
        R.push((R.eax >>> 0)); // 915414: push eax
        R.push(0x1); // 915415: push 1
        R.push(0x5); // 915417: push 5
        R.push((R.ebx >>> 0)); // 915419: push ebx
        R.push(0x8); // 91541a: push 8
        R.push(0x2); // 91541c: push 2
        R.push((R.ebp >>> 0)); // 91541e: push ebp
        R.push((R.esi >>> 0)); // 91541f: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 915420: call 0x68a160
        R.push((R.ebx >>> 0)); // 915425: push ebx
        R.push(0xffffffff); // 915426: push -1
        R.push(0xffffffff); // 915428: push -1
        R.push(0xffffffff); // 91542a: push -1
        R.push((R.ebx >>> 0)); // 91542c: push ebx
        R.push((R.ebp >>> 0)); // 91542d: push ebp
        R.push((R.esi >>> 0)); // 91542e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 91542f: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 915434: add esp, 0x40
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 915437: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 91543b: push ebx
        R.push((R.ecx >>> 0)); // 91543c: push ecx
        R.push(0x2); // 91543d: push 2
        R.push(0x2); // 91543f: push 2
        R.push((R.ebx >>> 0)); // 915441: push ebx
        R.push(0x9); // 915442: push 9
        R.push(0xb); // 915444: push 0xb
        R.push(0x4); // 915446: push 4
        R.push((R.esi >>> 0)); // 915448: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 915449: call 0x68a160
        R.push((R.ebx >>> 0)); // 91544e: push ebx
        R.push(0xffffffff); // 91544f: push -1
        R.push(0xffffffff); // 915451: push -1
        R.push(0xffffffff); // 915453: push -1
        R.push((R.ebx >>> 0)); // 915455: push ebx
        R.push(0x4); // 915456: push 4
        R.push((R.esi >>> 0)); // 915458: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 915459: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91545e: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 915462: add esp, 0x40
        R.push((R.ebx >>> 0)); // 915465: push ebx
        R.push((R.edx >>> 0)); // 915466: push edx
        R.push(0x2); // 915467: push 2
        R.push(0x2); // 915469: push 2
        R.push((R.ebx >>> 0)); // 91546b: push ebx
        R.push(0xa); // 91546c: push 0xa
        R.push(0xf); // 91546e: push 0xf
        pc = 0x915470; continue;
      case 0x915470:
        R.push(0x5); // 915470: push 5
        R.push((R.esi >>> 0)); // 915472: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 915473: call 0x68a160
        R.push((R.ebx >>> 0)); // 915478: push ebx
        R.push(0xffffffff); // 915479: push -1
        R.push(0xffffffff); // 91547b: push -1
        R.push(0xffffffff); // 91547d: push -1
        R.push((R.ebx >>> 0)); // 91547f: push ebx
        R.push(0x5); // 915480: push 5
        R.push((R.esi >>> 0)); // 915482: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 915483: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 915488: add esp, 0x40
        pc = 0x91548b; continue;
      case 0x91548b:
        R.eax = ((R.esi >>> 0)) | 0; // 91548b: mov eax, esi
        R.edi = (R.pop()) | 0; // 91548d: pop edi
        R.esi = (R.pop()) | 0; // 91548e: pop esi
        R.ebp = (R.pop()) | 0; // 91548f: pop ebp
        R.ebx = (R.pop()) | 0; // 915490: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 915491: add esp, 0x200
        return R.ret(4); // 915497: ret 0x10
      case 0x91549a:
        if (!R.zf) { pc = 0x91553a; continue; } // 91549a: jne 0x91553a
        pc = 0x9154a0; continue;
      case 0x9154a0:
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 9154a0: mov eax, dword ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9154a7: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 9154a9: cmp eax, ebx
        if (R.zf) { pc = 0x9154b3; continue; } // 9154ab: je 0x9154b3
        pc = 0x9154ad; continue;
      case 0x9154ad:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 9154ad: mov dword ptr [eax], 1
        pc = 0x9154b3; continue;
      case 0x9154b3:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 9154b3: mov eax, dword ptr [esp + 0x218]
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 9154ba: mov ecx, dword ptr [esp + 0x21c]
        R.push(0x28a); // 9154c1: push 0x28a
        R.m.w16(((R.eax) | 0) >>> 0, 0xa); // 9154c6: mov word ptr [eax], 0xa
        R.m.w16(((R.ecx) | 0) >>> 0, 0x96); // 9154cb: mov word ptr [ecx], 0x96
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 9154d0: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 9154d5: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9154d7: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 9154da: cmp esi, ebx
        if (!R.zf) { pc = 0x915549; continue; } // 9154dc: jne 0x915549
        pc = 0x9154de; continue;
      case 0x9154de:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 9154de: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 9154e5: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 9154e9: push edx
        R.push((R.eax >>> 0)); // 9154ea: push eax
        R.push((R.ebx >>> 0)); // 9154eb: push ebx
        R.push((R.ebx >>> 0)); // 9154ec: push ebx
        R.push(0xad4850); // 9154ed: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9154f2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9154f7: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 9154fa: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 915501: lea edx, [esp + 0x10]
        R.push(0x1b5); // 915505: push 0x1b5
        R.push((R.ecx >>> 0)); // 91550a: push ecx
        pc = 0x91550b; continue;
      case 0x91550b:
        R.push((R.edx >>> 0)); // 91550b: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91550c: call 0x90d130
        R.push((R.eax >>> 0)); // 915511: push eax
        R.push(0x9870e8); // 915512: push 0x9870e8
        R.push(0xae24d0); // 915517: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91551c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 915521: push ebx
        R.push(0xae24d0); // 915522: push 0xae24d0
        R.push(0x9870e0); // 915527: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91552c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 915531: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 915534: mov dword ptr [0xb67a34], ebx
        pc = 0x91553a; continue;
      case 0x91553a:
        R.edi = (R.pop()) | 0; // 91553a: pop edi
        R.esi = (R.pop()) | 0; // 91553b: pop esi
        R.ebp = (R.pop()) | 0; // 91553c: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91553d: xor eax, eax
        R.ebx = (R.pop()) | 0; // 91553f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 915540: add esp, 0x200
        return R.ret(4); // 915546: ret 0x10
      case 0x915549:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 915549: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 91554d: push ebx
        R.push((R.eax >>> 0)); // 91554e: push eax
        R.push(0x1); // 91554f: push 1
        R.push(0x6); // 915551: push 6
        R.push(0x1); // 915553: push 1
        R.push(0x2); // 915555: push 2
        R.push(0x2); // 915557: push 2
        R.push((R.ebx >>> 0)); // 915559: push ebx
        R.push((R.esi >>> 0)); // 91555a: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 91555b: call 0x68a160
        R.push((R.ebx >>> 0)); // 915560: push ebx
        R.push(0xffffffff); // 915561: push -1
        R.push(0xffffffff); // 915563: push -1
        R.push(0xffffffff); // 915565: push -1
        R.push((R.ebx >>> 0)); // 915567: push ebx
        R.push((R.ebx >>> 0)); // 915568: push ebx
        R.push((R.esi >>> 0)); // 915569: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 91556a: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91556f: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 915573: add esp, 0x40
        R.push((R.ebx >>> 0)); // 915576: push ebx
        R.push((R.ecx >>> 0)); // 915577: push ecx
        R.push(0x1); // 915578: push 1
        R.push(0x6); // 91557a: push 6
        R.push(0x1); // 91557c: push 1
        R.push(0x2); // 91557e: push 2
        R.push(0x10); // 915580: push 0x10
        R.push(0x1); // 915582: push 1
        R.push((R.esi >>> 0)); // 915584: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 915585: call 0x68a160
        R.push((R.ebx >>> 0)); // 91558a: push ebx
        R.push(0xffffffff); // 91558b: push -1
        R.push(0xffffffff); // 91558d: push -1
        R.push(0xffffffff); // 91558f: push -1
        R.push((R.ebx >>> 0)); // 915591: push ebx
        R.push(0x1); // 915592: push 1
        R.push((R.esi >>> 0)); // 915594: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 915595: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91559a: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91559e: add esp, 0x40
        R.push((R.ebx >>> 0)); // 9155a1: push ebx
        R.push((R.edx >>> 0)); // 9155a2: push edx
        R.push(0x1); // 9155a3: push 1
        R.push(0x6); // 9155a5: push 6
        R.push(0x1); // 9155a7: push 1
        R.push(0x2); // 9155a9: push 2
        R.push(0x17); // 9155ab: push 0x17
        R.push(0x2); // 9155ad: push 2
        R.push((R.esi >>> 0)); // 9155af: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9155b0: call 0x68a160
        R.push((R.ebx >>> 0)); // 9155b5: push ebx
        R.push(0xffffffff); // 9155b6: push -1
        R.push(0xffffffff); // 9155b8: push -1
        R.push(0xffffffff); // 9155ba: push -1
        R.push((R.ebx >>> 0)); // 9155bc: push ebx
        R.push(0x2); // 9155bd: push 2
        R.push((R.esi >>> 0)); // 9155bf: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9155c0: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9155c5: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9155c9: add esp, 0x40
        R.ebp = (0x3) | 0; // 9155cc: mov ebp, 3
        R.push((R.ebx >>> 0)); // 9155d1: push ebx
        R.push((R.eax >>> 0)); // 9155d2: push eax
        R.push(0x1); // 9155d3: push 1
        R.push(0x6); // 9155d5: push 6
        R.push(0x1); // 9155d7: push 1
        R.push((R.ebp >>> 0)); // 9155d9: push ebp
        R.push(0x14); // 9155da: push 0x14
        R.push((R.ebp >>> 0)); // 9155dc: push ebp
        R.push((R.esi >>> 0)); // 9155dd: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9155de: call 0x68a160
        R.push((R.ebx >>> 0)); // 9155e3: push ebx
        R.push(0xffffffff); // 9155e4: push -1
        R.push(0xffffffff); // 9155e6: push -1
        R.push(0xffffffff); // 9155e8: push -1
        R.push((R.ebx >>> 0)); // 9155ea: push ebx
        R.push((R.ebp >>> 0)); // 9155eb: push ebp
        R.push((R.esi >>> 0)); // 9155ec: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9155ed: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9155f2: add esp, 0x40
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9155f5: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 9155f9: push ebx
        R.push((R.ecx >>> 0)); // 9155fa: push ecx
        R.push(0x1); // 9155fb: push 1
        R.push(0x6); // 9155fd: push 6
        R.push(0x1); // 9155ff: push 1
        R.push(0x5); // 915601: push 5
        R.push(0x1d); // 915603: push 0x1d
        R.push(0x4); // 915605: push 4
        R.push((R.esi >>> 0)); // 915607: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 915608: call 0x68a160
        R.push((R.ebx >>> 0)); // 91560d: push ebx
        R.push(0xffffffff); // 91560e: push -1
        R.push(0xffffffff); // 915610: push -1
        R.push(0xffffffff); // 915612: push -1
        R.push((R.ebx >>> 0)); // 915614: push ebx
        R.push(0x4); // 915615: push 4
        R.push((R.esi >>> 0)); // 915617: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 915618: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91561d: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 915621: add esp, 0x40
        R.push((R.ebx >>> 0)); // 915624: push ebx
        R.push((R.edx >>> 0)); // 915625: push edx
        R.push(0x1); // 915626: push 1
        R.push(0x2); // 915628: push 2
        R.push(0x1); // 91562a: push 1
        R.push(0x8); // 91562c: push 8
        R.push(0x9); // 91562e: push 9
        R.push(0x5); // 915630: push 5
        R.push((R.esi >>> 0)); // 915632: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 915633: call 0x68a160
        R.push((R.ebx >>> 0)); // 915638: push ebx
        R.push(0xffffffff); // 915639: push -1
        R.push(0xffffffff); // 91563b: push -1
        R.push(0xffffffff); // 91563d: push -1
        R.push((R.ebx >>> 0)); // 91563f: push ebx
        R.push(0x5); // 915640: push 5
        R.push((R.esi >>> 0)); // 915642: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 915643: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 915648: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91564c: add esp, 0x40
        R.push((R.ebx >>> 0)); // 91564f: push ebx
        R.push((R.eax >>> 0)); // 915650: push eax
        R.push(0x2); // 915651: push 2
        R.push(0x2); // 915653: push 2
        R.push(0x1); // 915655: push 1
        R.push(0x9); // 915657: push 9
        R.push(0x1); // 915659: push 1
        R.push(0x6); // 91565b: push 6
        R.push((R.esi >>> 0)); // 91565d: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 91565e: call 0x68a160
        R.push((R.ebx >>> 0)); // 915663: push ebx
        R.push(0xffffffff); // 915664: push -1
        R.push(0xffffffff); // 915666: push -1
        R.push(0xffffffff); // 915668: push -1
        R.push((R.ebx >>> 0)); // 91566a: push ebx
        R.push(0x6); // 91566b: push 6
        R.push((R.esi >>> 0)); // 91566d: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 91566e: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 915673: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 915677: add esp, 0x40
        R.push((R.ebx >>> 0)); // 91567a: push ebx
        R.push((R.ecx >>> 0)); // 91567b: push ecx
        R.push(0x1); // 91567c: push 1
        R.push(0x6); // 91567e: push 6
        R.push(0x1); // 915680: push 1
        R.push(0xa); // 915682: push 0xa
        R.push(0x2); // 915684: push 2
        R.push(0x7); // 915686: push 7
        R.push((R.esi >>> 0)); // 915688: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 915689: call 0x68a160
        R.push((R.ebx >>> 0)); // 91568e: push ebx
        R.push(0xffffffff); // 91568f: push -1
        R.push(0xffffffff); // 915691: push -1
        R.push(0xffffffff); // 915693: push -1
        R.push((R.ebx >>> 0)); // 915695: push ebx
        R.push(0x7); // 915696: push 7
        R.push((R.esi >>> 0)); // 915698: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 915699: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91569e: add esp, 0x40
        R.push((R.ebx >>> 0)); // 9156a1: push ebx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9156a2: mov dx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 9156a6: push edx
        R.push(0x1); // 9156a7: push 1
        R.push(0x6); // 9156a9: push 6
        R.push(0x1); // 9156ab: push 1
        R.push(0xa); // 9156ad: push 0xa
        R.push(0x9); // 9156af: push 9
        R.push(0x8); // 9156b1: push 8
        R.push((R.esi >>> 0)); // 9156b3: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9156b4: call 0x68a160
        R.push((R.ebx >>> 0)); // 9156b9: push ebx
        R.push(0xffffffff); // 9156ba: push -1
        R.push(0xffffffff); // 9156bc: push -1
        R.push(0xffffffff); // 9156be: push -1
        R.push((R.ebx >>> 0)); // 9156c0: push ebx
        R.push(0x8); // 9156c1: push 8
        R.push((R.esi >>> 0)); // 9156c3: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9156c4: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9156c9: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9156cd: add esp, 0x40
        R.push((R.ebx >>> 0)); // 9156d0: push ebx
        R.push((R.eax >>> 0)); // 9156d1: push eax
        R.push(0x1); // 9156d2: push 1
        R.push(0x6); // 9156d4: push 6
        R.push(0x1); // 9156d6: push 1
        R.push(0xa); // 9156d8: push 0xa
        R.push(0x10); // 9156da: push 0x10
        R.push(0x9); // 9156dc: push 9
        R.push((R.esi >>> 0)); // 9156de: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9156df: call 0x68a160
        R.push((R.ebx >>> 0)); // 9156e4: push ebx
        R.push(0xffffffff); // 9156e5: push -1
        R.push(0xffffffff); // 9156e7: push -1
        R.push(0xffffffff); // 9156e9: push -1
        R.push((R.ebx >>> 0)); // 9156eb: push ebx
        R.push(0x9); // 9156ec: push 9
        R.push((R.esi >>> 0)); // 9156ee: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9156ef: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9156f4: add esp, 0x40
        R.eax = ((R.esi >>> 0)) | 0; // 9156f7: mov eax, esi
        R.edi = (R.pop()) | 0; // 9156f9: pop edi
        R.esi = (R.pop()) | 0; // 9156fa: pop esi
        R.ebp = (R.pop()) | 0; // 9156fb: pop ebp
        R.ebx = (R.pop()) | 0; // 9156fc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 9156fd: add esp, 0x200
        return R.ret(4); // 915703: ret 0x10
      default: throw new Error(`f_914de0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
