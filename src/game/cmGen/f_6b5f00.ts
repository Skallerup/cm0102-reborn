// 0x6b5f00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4134c0=2tc, 444930=2tc, 4a4850=1tc, 4ca6d0=2tc, 55ca00=2tc, 59a5d0=2tc, 5aa680=2tc, 5ab510=1tc, 5e8290=9, 600a50=5, 62c080=2tc, 6951e0=2tc, 6b6cc0=0, 6b74a0=3, 6b79a0=10, 76b600=2tc, 7c0d70=2tc, 7f8c00=2tc, 868830=2tc, 8c39f0=2tc, 90d130=0, 924050=2c, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b5f00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b5f00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b5f00:
        R.esp = (R.sub((R.esp >>> 0), 0x258, 32)) | 0; // 6b5f00: sub esp, 0x258
        R.eax = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 6b5f06: mov eax, dword ptr [esp + 0x25c]
        R.push((R.ebx >>> 0)); // 6b5f0d: push ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b5f0e: test eax, eax
        R.push((R.ebp >>> 0)); // 6b5f10: push ebp
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x0); // 6b5f11: mov byte ptr [esp + 8], 0
        R.m.w8(((R.esp + 0x9) | 0) >>> 0, 0x0); // 6b5f16: mov byte ptr [esp + 9], 0
        if (!R.zf) { pc = 0x6b5f8d; continue; } // 6b5f1b: jne 0x6b5f8d
        pc = 0x6b5f1d; continue;
      case 0x6b5f1d:
        R.eax = (((R.esp + 0x60) | 0)) | 0; // 6b5f1d: lea eax, [esp + 0x60]
        R.ecx = (((R.esp + 0x160) | 0)) | 0; // 6b5f21: lea ecx, [esp + 0x160]
        R.push((R.eax >>> 0)); // 6b5f28: push eax
        R.push((R.ecx >>> 0)); // 6b5f29: push ecx
        R.push(0x0); // 6b5f2a: push 0
        R.push(0x0); // 6b5f2c: push 0
        R.push(0xa15708); // 6b5f2e: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b5f33: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b5f38: add esp, 0x14
        R.edx = (((R.esp + 0x60) | 0)) | 0; // 6b5f3b: lea edx, [esp + 0x60]
        R.eax = (((R.esp + 0x160) | 0)) | 0; // 6b5f3f: lea eax, [esp + 0x160]
        R.push(0x73f); // 6b5f46: push 0x73f
        R.push((R.edx >>> 0)); // 6b5f4b: push edx
        R.push((R.eax >>> 0)); // 6b5f4c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6b5f4d: call 0x90d130
        R.push((R.eax >>> 0)); // 6b5f52: push eax
        R.push(0x9870e8); // 6b5f53: push 0x9870e8
        R.push(0xae24d0); // 6b5f58: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6b5f5d: call 0x944c9f
        R.push(0x0); // 6b5f62: push 0
        R.push(0xae24d0); // 6b5f64: push 0xae24d0
        R.push(0x9870e0); // 6b5f69: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6b5f6e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6b5f73: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6b5f76: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b5f80: xor eax, eax
        R.ebp = (R.pop()) | 0; // 6b5f82: pop ebp
        R.ebx = (R.pop()) | 0; // 6b5f83: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x258, 32)) | 0; // 6b5f84: add esp, 0x258
        return R.ret(1); // 6b5f8a: ret 4
      case 0x6b5f8d:
        R.push((R.esi >>> 0)); // 6b5f8d: push esi
        R.push((R.edi >>> 0)); // 6b5f8e: push edi
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6b5f8f: mov edi, dword ptr [eax]
        R.esi = (((R.eax + 0x4) | 0)) | 0; // 6b5f91: lea esi, [eax + 4]
        R.ecx = (0x13) | 0; // 6b5f94: mov ecx, 0x13
        R.str('rep movsd'); // 6b5f99: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 6b5f9b: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 6b5f9d: movsb byte ptr es:[edi], byte ptr [esi]
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6b5f9e: mov ebp, dword ptr [eax]
        R.ebx = (R.m.u32(((R.eax + 0x5f) | 0) >>> 0)) | 0; // 6b5fa0: mov ebx, dword ptr [eax + 0x5f]
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6b5fa3: mov eax, dword ptr [ebp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b5fa6: test eax, eax
        if (R.zf) { pc = 0x6b60b0; continue; } // 6b5fa8: je 0x6b60b0
        pc = 0x6b5fae; continue;
      case 0x6b5fae:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6b5fae: xor edi, edi
        pc = 0x6b5fb0; continue;
      case 0x6b5fb0:
        R.esi = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 6b5fb0: mov esi, dword ptr [ebp + 0x20]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6b5fb3: test edi, edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6b5fb5: test esi, esi
        if (R.zf) { pc = 0x6b6014; continue; } // 6b5fb7: je 0x6b6014
        pc = 0x6b5fb9; continue;
      case 0x6b5fb9:
        R.push(0x0); // 6b5fb9: push 0
        R.push(0x0); // 6b5fbb: push 0
        R.push(0x1); // 6b5fbd: push 1
        R.push(0x0); // 6b5fbf: push 0
        R.push((R.esi >>> 0)); // 6b5fc1: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b5fc2: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b5fc7: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b5fca: test eax, eax
        if (R.zf) { pc = 0x6b6014; continue; } // 6b5fcc: je 0x6b6014
        pc = 0x6b5fce; continue;
      case 0x6b5fce:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b5fce: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b5fd1: test eax, eax
        if (R.zf) { pc = 0x6b6014; continue; } // 6b5fd3: je 0x6b6014
        pc = 0x6b5fd5; continue;
      case 0x6b5fd5:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6b5fd5: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6b5fd7: mov eax, dword ptr [ebp]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6b5fda: cmp ecx, eax
        if (!R.zf) { pc = 0x6b6014; continue; } // 6b5fdc: jne 0x6b6014
        pc = 0x6b5fde; continue;
      case 0x6b5fde:
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6b5fde: mov edx, dword ptr [ebp + 0x14]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6b5fe1: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6b5fe3: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 6b5fe9: mov eax, dword ptr [edx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b5fec: test eax, eax
        if (R.zf) { pc = 0x6b6014; continue; } // 6b5fee: je 0x6b6014
        pc = 0x6b5ff0; continue;
      case 0x6b5ff0:
        R.sub(R.m.u32(((R.eax + 0x8) | 0) >>> 0), 0x0, 32); // 6b5ff0: cmp dword ptr [eax + 8], 0
        if (R.zf) { pc = 0x6b6014; continue; } // 6b5ff4: je 0x6b6014
        pc = 0x6b5ff6; continue;
      case 0x6b5ff6:
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6b5ff6: mov ecx, dword ptr [edx + ecx*4]
        R.push((R.esi >>> 0)); // 6b5ff9: push esi
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 6b5ffa: mov ecx, dword ptr [ecx + 8]
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 6b5ffd: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b6002: test eax, eax
        if (R.zf) { pc = 0x6b6014; continue; } // 6b6004: je 0x6b6014
        pc = 0x6b6006; continue;
      case 0x6b6006:
        R.ecx = (R.m.u32(((R.eax + 0x2d) | 0) >>> 0)) | 0; // 6b6006: mov ecx, dword ptr [eax + 0x2d]
        R.sub((R.ecx >>> 0), 0x1, 32); // 6b6009: cmp ecx, 1
        if (R.cLE) { pc = 0x6b6014; continue; } // 6b600c: jle 0x6b6014
        pc = 0x6b600e; continue;
      case 0x6b600e:
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6b600e: mov dl, cl
        R.m.w8(((R.esp + R.edi + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6b6010: mov byte ptr [esp + edi + 0x10], dl
        pc = 0x6b6014; continue;
      case 0x6b6014:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6b6014: inc edi
        R.sub((R.edi >>> 0), 0x2, 32); // 6b6015: cmp edi, 2
        if (R.cL) { pc = 0x6b5fb0; continue; } // 6b6018: jl 0x6b5fb0
        pc = 0x6b601a; continue;
      case 0x6b601a:
        R.edx = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 6b601a: mov edx, dword ptr [esp + 0x26c]
        R.sub(R.m.u8(((R.edx + 0x47) | 0) >>> 0), 0xfd, 8); // 6b6021: cmp byte ptr [edx + 0x47], 0xfd
        if (!R.zf) { pc = 0x6b609d; continue; } // 6b6025: jne 0x6b609d
        pc = 0x6b6027; continue;
      case 0x6b6027:
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6b6027: add edx, 4
        R.ecx = (0x13) | 0; // 6b602a: mov ecx, 0x13
        R.esi = ((R.edx >>> 0)) | 0; // 6b602f: mov esi, edx
        R.edi = (((R.esp + 0x18) | 0)) | 0; // 6b6031: lea edi, [esp + 0x18]
        R.str('rep movsd'); // 6b6035: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 6b6037: movsw word ptr es:[edi], word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 6b6039: or al, 0xff
        R.ecx = (R.m.u32(((0xde2f74) | 0) >>> 0)) | 0; // 6b603b: mov ecx, dword ptr [0xde2f74]
        R.str('movsb'); // 6b6041: movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w8(((R.esp + 0x5b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b6042: mov byte ptr [esp + 0x5b], al
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b6046: mov byte ptr [esp + 0x5c], al
        R.m.w8(((R.esp + 0x5d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b604a: mov byte ptr [esp + 0x5d], al
        R.m.w8(((R.esp + 0x5e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b604e: mov byte ptr [esp + 0x5e], al
        R.m.w8(((R.esp + 0x61) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b6052: mov byte ptr [esp + 0x61], al
        R.m.w8(((R.esp + 0x62) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b6056: mov byte ptr [esp + 0x62], al
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b605a: mov byte ptr [esp + 0x60], al
        R.m.w8(((R.esp + 0x5f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b605e: mov byte ptr [esp + 0x5f], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b6062: mov ax, word ptr [ebp + 0x4d]
        R.m.w16(((R.esp + 0x65) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x65) | 0) >>> 0) & 0xcfff, 16)); // 6b6066: and word ptr [esp + 0x65], 0xcfff
        R.eax = (R.shr((R.eax >>> 0), 0xc, 32)) | 0; // 6b606d: shr eax, 0xc
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3, 8)) & 0xff) << 0)) | 0; // 6b6070: and al, 3
        R.push((R.eax >>> 0)); // 6b6072: push eax
        R.push((R.edx >>> 0)); // 6b6073: push edx
        R.call(0x924050, { n: 2, thisEcx: false, calleeClean: true }); // 6b6074: call 0x924050
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6b6079: lea ecx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6b607d: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 6b607e: mov ecx, dword ptr [0xae2a58]
        R.call(0x5ab510, { n: 1, thisEcx: true, calleeClean: true }); // 6b6084: call 0x5ab510
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 6b6089: mov ecx, dword ptr [0xae2a58]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6b608f: lea edx, [esp + 0x18]
        R.push(0x1); // 6b6093: push 1
        R.push((R.edx >>> 0)); // 6b6095: push edx
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 6b6096: call 0x5aa680
        pc = 0x6b60b0; continue; // 6b609b: jmp 0x6b60b0
      case 0x6b609d:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6b609d: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6b60a0: mov ecx, dword ptr [0xadadfc]
        R.push((R.ebx >>> 0)); // 6b60a6: push ebx
        R.push((R.ebp >>> 0)); // 6b60a7: push ebp
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6b60a8: mov ecx, dword ptr [ecx + eax*4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6b60ab: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x4) | 0) >>> 0)); // 6b60ad: call dword ptr [edx + 4]
        pc = 0x6b60b0; continue;
      case 0x6b60b0:
        R.push((R.ebx >>> 0)); // 6b60b0: push ebx
        R.push((R.ebp >>> 0)); // 6b60b1: push ebp
        R.m.w32(((0xa801bc) | 0) >>> 0, 0x1); // 6b60b2: mov dword ptr [0xa801bc], 1
        R.call(0x6b6cc0, { n: 0, thisEcx: false, calleeClean: false }); // 6b60bc: call 0x6b6cc0
        R.push((R.ebp >>> 0)); // 6b60c1: push ebp
        R.call(0x6b74a0, { n: 3, thisEcx: false, calleeClean: false }); // 6b60c2: call 0x6b74a0
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6b60c7: mov ecx, dword ptr [0xae1050]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6b60cd: add esp, 0xc
        R.push((R.ebx >>> 0)); // 6b60d0: push ebx
        R.push((R.ebp >>> 0)); // 6b60d1: push ebp
        R.call(0x4ca6d0, { n: 2, thisEcx: true, calleeClean: true }); // 6b60d2: call 0x4ca6d0
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 6b60d7: mov ecx, dword ptr [0xae28f0]
        R.push((R.ebx >>> 0)); // 6b60dd: push ebx
        R.push((R.ebp >>> 0)); // 6b60de: push ebp
        R.call(0x55ca00, { n: 2, thisEcx: true, calleeClean: true }); // 6b60df: call 0x55ca00
        R.esi = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 6b60e4: mov esi, dword ptr [esp + 0x26c]
        R.sub(R.m.u8(((R.esi + 0x47) | 0) >>> 0), 0xfd, 8); // 6b60eb: cmp byte ptr [esi + 0x47], 0xfd
        if (R.zf) { pc = 0x6b60fe; continue; } // 6b60ef: je 0x6b60fe
        pc = 0x6b60f1; continue;
      case 0x6b60f1:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 6b60f1: mov ecx, dword ptr [0xb74318]
        R.push((R.ebx >>> 0)); // 6b60f7: push ebx
        R.push((R.ebp >>> 0)); // 6b60f8: push ebp
        R.call(0x76b600, { n: 2, thisEcx: true, calleeClean: true }); // 6b60f9: call 0x76b600
        pc = 0x6b60fe; continue;
      case 0x6b60fe:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6b60fe: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebx >>> 0)); // 6b6104: push ebx
        R.push((R.ebp >>> 0)); // 6b6105: push ebp
        R.call(0x62c080, { n: 2, thisEcx: true, calleeClean: true }); // 6b6106: call 0x62c080
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b610b: mov al, byte ptr [esi + 0x47]
        R.edi = (R.pop()) | 0; // 6b610e: pop edi
        R.sub(((R.eax >>> 0) & 0xff), 0xfd, 8); // 6b610f: cmp al, 0xfd
        R.esi = (R.pop()) | 0; // 6b6111: pop esi
        if (R.zf) { pc = 0x6b61c5; continue; } // 6b6112: je 0x6b61c5
        pc = 0x6b6118; continue;
      case 0x6b6118:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6b6118: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 6b611b: mov ecx, dword ptr [0x9cf684]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6b6121: cmp eax, ecx
        if (R.zf) { pc = 0x6b6132; continue; } // 6b6123: je 0x6b6132
        pc = 0x6b6125; continue;
      case 0x6b6125:
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 6b6125: mov ecx, dword ptr [0xb74434]
        R.push((R.ebx >>> 0)); // 6b612b: push ebx
        R.push((R.ebp >>> 0)); // 6b612c: push ebp
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6b612d: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x4) | 0) >>> 0)); // 6b612f: call dword ptr [edx + 4]
        pc = 0x6b6132; continue;
      case 0x6b6132:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6b6132: mov ecx, dword ptr [0xb74350]
        R.push((R.ebx >>> 0)); // 6b6138: push ebx
        R.push((R.ebp >>> 0)); // 6b6139: push ebp
        R.call(0x7c0d70, { n: 2, thisEcx: true, calleeClean: true }); // 6b613a: call 0x7c0d70
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 6b613f: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 6b6145: push ebx
        R.push((R.ebp >>> 0)); // 6b6146: push ebp
        R.call(0x8c39f0, { n: 2, thisEcx: true, calleeClean: true }); // 6b6147: call 0x8c39f0
        R.ecx = (R.m.u32(((0xad9dac) | 0) >>> 0)) | 0; // 6b614c: mov ecx, dword ptr [0xad9dac]
        R.push((R.ebx >>> 0)); // 6b6152: push ebx
        R.push((R.ebp >>> 0)); // 6b6153: push ebp
        R.call(0x444930, { n: 2, thisEcx: true, calleeClean: true }); // 6b6154: call 0x444930
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 6b6159: mov ecx, dword ptr [0xdd7f00]
        R.push((R.ebx >>> 0)); // 6b615f: push ebx
        R.push((R.ebp >>> 0)); // 6b6160: push ebp
        R.call(0x868830, { n: 2, thisEcx: true, calleeClean: true }); // 6b6161: call 0x868830
        R.ecx = (R.m.u32(((0xad9c60) | 0) >>> 0)) | 0; // 6b6166: mov ecx, dword ptr [0xad9c60]
        R.push((R.ebx >>> 0)); // 6b616c: push ebx
        R.push((R.ebp >>> 0)); // 6b616d: push ebp
        R.call(0x4134c0, { n: 2, thisEcx: true, calleeClean: true }); // 6b616e: call 0x4134c0
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 6b6173: mov ecx, dword ptr [0xb67a44]
        R.push((R.ebx >>> 0)); // 6b6179: push ebx
        R.push((R.ebp >>> 0)); // 6b617a: push ebp
        R.call(0x6951e0, { n: 2, thisEcx: true, calleeClean: true }); // 6b617b: call 0x6951e0
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 6b6180: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 6b6186: push ebx
        R.push((R.ebp >>> 0)); // 6b6187: push ebp
        R.call(0x59a5d0, { n: 2, thisEcx: true, calleeClean: true }); // 6b6188: call 0x59a5d0
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 6b618d: mov ecx, dword ptr [0xb74448]
        R.push((R.ebx >>> 0)); // 6b6193: push ebx
        R.push((R.ebp >>> 0)); // 6b6194: push ebp
        R.call(0x7f8c00, { n: 2, thisEcx: true, calleeClean: true }); // 6b6195: call 0x7f8c00
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6b619a: mov eax, dword ptr [esp + 8]
        R.ecx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 6b619e: mov ecx, dword ptr [ebp + 0x20]
        R.edx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 6b61a1: mov edx, dword ptr [ebp + 0x1c]
        R.push((R.ebx >>> 0)); // 6b61a4: push ebx
        R.push((R.eax >>> 0)); // 6b61a5: push eax
        R.push((R.ebp >>> 0)); // 6b61a6: push ebp
        R.push((R.ecx >>> 0)); // 6b61a7: push ecx
        R.push((R.edx >>> 0)); // 6b61a8: push edx
        R.call(0x6b79a0, { n: 0, thisEcx: false, calleeClean: false }); // 6b61a9: call 0x6b79a0
        R.eax = (R.m.u32(((R.esp + 0x1d) | 0) >>> 0)) | 0; // 6b61ae: mov eax, dword ptr [esp + 0x1d]
        R.ecx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 6b61b2: mov ecx, dword ptr [ebp + 0x1c]
        R.edx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 6b61b5: mov edx, dword ptr [ebp + 0x20]
        R.push((R.ebx >>> 0)); // 6b61b8: push ebx
        R.push((R.eax >>> 0)); // 6b61b9: push eax
        R.push((R.ebp >>> 0)); // 6b61ba: push ebp
        R.push((R.ecx >>> 0)); // 6b61bb: push ecx
        R.push((R.edx >>> 0)); // 6b61bc: push edx
        R.call(0x6b79a0, { n: 10, thisEcx: false, calleeClean: false }); // 6b61bd: call 0x6b79a0
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 6b61c2: add esp, 0x28
        pc = 0x6b61c5; continue;
      case 0x6b61c5:
        R.ebp = (R.pop()) | 0; // 6b61c5: pop ebp
        R.eax = (0x1) | 0; // 6b61c6: mov eax, 1
        R.ebx = (R.pop()) | 0; // 6b61cb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x258, 32)) | 0; // 6b61cc: add esp, 0x258
        return R.ret(1); // 6b61d2: ret 4
      default: throw new Error(`f_6b5f00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
