// 0x5788c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 766e10=12tc, 8af520=10tc, 90d130=0, 92fe80=11tc, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5788c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5788c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5788c0:
        R.push(0xffffffff); // 5788c0: push -1
        R.push(0x9586d0); // 5788c2: push 0x9586d0
        R.eax = (0) | 0; // 5788c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5788cd: push eax
        /* fs */ // 5788ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 5788d5: sub esp, 0x208
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5788db: mov ax, word ptr [0xae2c92]
        R.push((R.ebx >>> 0)); // 5788e1: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 5788e2: mov ebx, ecx
        R.push((R.ebp >>> 0)); // 5788e4: push ebp
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5788e5: mov word ptr [esp + 0xc], ax
        R.push((R.esi >>> 0)); // 5788ea: push esi
        R.ecx = (R.m.u32(((R.ebx + 0xe) | 0) >>> 0)) | 0; // 5788eb: mov ecx, dword ptr [ebx + 0xe]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5788ee: xor esi, esi
        R.push((R.edi >>> 0)); // 5788f0: push edi
        R.edi = (R.m.u32(((R.ebx + 0x13) | 0) >>> 0)) | 0; // 5788f1: mov edi, dword ptr [ebx + 0x13]
        R.logic(R.m.u8(((R.ecx + 0x11c) | 0) >>> 0) & 0x4, 8); // 5788f4: test byte ptr [ecx + 0x11c], 4
        if (R.zf) { pc = 0x578905; continue; } // 5788fb: je 0x578905
        pc = 0x5788fd; continue;
      case 0x5788fd:
        R.m.w16(((R.ebx + 0x8) | 0) >>> 0, 0x20); // 5788fd: mov word ptr [ebx + 8], 0x20
        pc = 0x57890b; continue; // 578903: jmp 0x57890b
      case 0x578905:
        R.m.w16(((R.ebx + 0x8) | 0) >>> 0, 0x1a); // 578905: mov word ptr [ebx + 8], 0x1a
        pc = 0x57890b; continue;
      case 0x57890b:
        R.edx = (((R.m.u16(((R.ebx + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 57890b: movsx edx, word ptr [ebx + 8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 57890f: shl edx, 2
        R.push((R.edx >>> 0)); // 578912: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 578913: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578918: add esp, 4
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 57891b: cmp eax, esi
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 57891d: mov dword ptr [ebx + 4], eax
        if (!R.zf) { pc = 0x578983; continue; } // 578920: jne 0x578983
        pc = 0x578922; continue;
      case 0x578922:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 578922: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 578926: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 57892d: push eax
        R.push((R.ecx >>> 0)); // 57892e: push ecx
        R.push((R.esi >>> 0)); // 57892f: push esi
        R.push((R.esi >>> 0)); // 578930: push esi
        R.push(0x9c4460); // 578931: push 0x9c4460
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 578936: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57893b: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 57893e: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 578942: lea eax, [esp + 0x118]
        R.push(0x95); // 578949: push 0x95
        R.push((R.edx >>> 0)); // 57894e: push edx
        R.push((R.eax >>> 0)); // 57894f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 578950: call 0x90d130
        R.push((R.eax >>> 0)); // 578955: push eax
        R.push(0x9870e8); // 578956: push 0x9870e8
        R.push(0xae24d0); // 57895b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 578960: call 0x944c9f
        R.push((R.esi >>> 0)); // 578965: push esi
        R.push(0xae24d0); // 578966: push 0xae24d0
        R.push(0x9870e0); // 57896b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 578970: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 578975: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 578978: mov dword ptr [0xb67a34], esi
        pc = 0x5795ea; continue; // 57897e: jmp 0x5795ea
      case 0x578983:
        R.push(0x2b); // 578983: push 0x2b
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578985: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57898a: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 57898d: mov dword ptr [esp + 0x10], eax
        R.ebp = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 578991: mov ebp, dword ptr [esp + 0x228]
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x0); // 578998: mov dword ptr [esp + 0x220], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5789a3: test eax, eax
        if (R.zf) { pc = 0x5789d2; continue; } // 5789a5: je 0x5789d2
        pc = 0x5789a7; continue;
      case 0x5789a7:
        R.esi = (0x1) | 0; // 5789a7: mov esi, 1
        R.ecx = (R.m.u32(((0x9cfa34) | 0) >>> 0)) | 0; // 5789ac: mov ecx, dword ptr [0x9cfa34]
        R.push((R.esi >>> 0)); // 5789b2: push esi
        R.push((R.ebp >>> 0)); // 5789b3: push ebp
        R.push(0x0); // 5789b4: push 0
        R.push(0x0); // 5789b6: push 0
        R.push((R.esi >>> 0)); // 5789b8: push esi
        R.push(0xffffffff); // 5789b9: push -1
        R.push(0x1388); // 5789bb: push 0x1388
        R.push(0x1f40); // 5789c0: push 0x1f40
        R.push((R.ecx >>> 0)); // 5789c5: push ecx
        R.push(0x0); // 5789c6: push 0
        R.push((R.edi >>> 0)); // 5789c8: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 5789c9: mov ecx, eax
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 5789cb: call 0x92fe80
        pc = 0x5789d4; continue; // 5789d0: jmp 0x5789d4
      case 0x5789d2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5789d2: xor eax, eax
        pc = 0x5789d4; continue;
      case 0x5789d4:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5789d4: mov edx, dword ptr [ebx + 4]
        R.push(0x2b); // 5789d7: push 0x2b
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 5789d9: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5789e4: mov dword ptr [edx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5789e6: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5789eb: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5789ee: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5789f2: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x1); // 5789f4: mov dword ptr [esp + 0x220], 1
        if (R.zf) { pc = 0x578a2b; continue; } // 5789ff: je 0x578a2b
        pc = 0x578a01; continue;
      case 0x578a01:
        R.edx = (R.m.u32(((0x9cfa38) | 0) >>> 0)) | 0; // 578a01: mov edx, dword ptr [0x9cfa38]
        R.push(0x1); // 578a07: push 1
        R.push((R.ebp >>> 0)); // 578a09: push ebp
        R.push(0x0); // 578a0a: push 0
        R.push(0x0); // 578a0c: push 0
        R.push(0x1); // 578a0e: push 1
        R.push(0xffffffff); // 578a10: push -1
        R.push(0xdac); // 578a12: push 0xdac
        R.ecx = ((R.esi >>> 0)) | 0; // 578a17: mov ecx, esi
        R.push(0x1b58); // 578a19: push 0x1b58
        R.push((R.edx >>> 0)); // 578a1e: push edx
        R.push((R.ecx >>> 0)); // 578a1f: push ecx
        R.push((R.edi >>> 0)); // 578a20: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 578a21: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578a23: inc esi
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 578a24: call 0x92fe80
        pc = 0x578a2d; continue; // 578a29: jmp 0x578a2d
      case 0x578a2b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578a2b: xor eax, eax
        pc = 0x578a2d; continue;
      case 0x578a2d:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 578a2d: mov ecx, dword ptr [ebx + 4]
        R.push(0x25d); // 578a30: push 0x25d
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 578a35: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 578a40: mov dword ptr [ecx + 4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578a43: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578a48: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578a4b: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578a4f: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x2); // 578a51: mov dword ptr [esp + 0x220], 2
        if (R.zf) { pc = 0x578a8b; continue; } // 578a5c: je 0x578a8b
        pc = 0x578a5e; continue;
      case 0x578a5e:
        R.edx = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 578a5e: mov edx, dword ptr [0x9cf5bc]
        R.push(0x1); // 578a64: push 1
        R.push((R.ebp >>> 0)); // 578a66: push ebp
        R.push(0x0); // 578a67: push 0
        R.push(0x1); // 578a69: push 1
        R.push((R.edx >>> 0)); // 578a6b: push edx
        R.edx = (R.m.u32(((0x9cfa6c) | 0) >>> 0)) | 0; // 578a6c: mov edx, dword ptr [0x9cfa6c]
        R.push(0x1f4); // 578a72: push 0x1f4
        R.ecx = ((R.esi >>> 0)) | 0; // 578a77: mov ecx, esi
        R.push(0xfa0); // 578a79: push 0xfa0
        R.push((R.edx >>> 0)); // 578a7e: push edx
        R.push((R.ecx >>> 0)); // 578a7f: push ecx
        R.push((R.edi >>> 0)); // 578a80: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 578a81: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578a83: inc esi
        R.call(0x8af520, { n: 10, thisEcx: true, calleeClean: true }); // 578a84: call 0x8af520
        pc = 0x578a8d; continue; // 578a89: jmp 0x578a8d
      case 0x578a8b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578a8b: xor eax, eax
        pc = 0x578a8d; continue;
      case 0x578a8d:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 578a8d: mov ecx, dword ptr [ebx + 4]
        R.push(0xa2); // 578a90: push 0xa2
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 578a95: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 578aa0: mov dword ptr [ecx + 8], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578aa3: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578aa8: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578aab: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578aaf: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x3); // 578ab1: mov dword ptr [esp + 0x220], 3
        if (R.zf) { pc = 0x578af6; continue; } // 578abc: je 0x578af6
        pc = 0x578abe; continue;
      case 0x578abe:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 578abe: mov edx, dword ptr [esp + 0x14]
        R.ecx = ((R.esi >>> 0)) | 0; // 578ac2: mov ecx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578ac4: inc esi
        R.push(0x0); // 578ac5: push 0
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 578ac7: inc edx
        R.push((R.ebp >>> 0)); // 578ac8: push ebp
        R.push((R.edx >>> 0)); // 578ac9: push edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 578aca: mov edx, dword ptr [esp + 0x20]
        R.push(0x4); // 578ace: push 4
        R.push((R.edx >>> 0)); // 578ad0: push edx
        R.edx = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 578ad1: mov edx, dword ptr [0x9cf5bc]
        R.push(0x7); // 578ad7: push 7
        R.push((R.edx >>> 0)); // 578ad9: push edx
        R.edx = (R.m.u32(((0x9cfbd8) | 0) >>> 0)) | 0; // 578ada: mov edx, dword ptr [0x9cfbd8]
        R.push(0x5dc); // 578ae0: push 0x5dc
        R.push(0x1388); // 578ae5: push 0x1388
        R.push((R.edx >>> 0)); // 578aea: push edx
        R.push((R.ecx >>> 0)); // 578aeb: push ecx
        R.push((R.edi >>> 0)); // 578aec: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 578aed: mov ecx, eax
        R.call(0x766e10, { n: 12, thisEcx: true, calleeClean: true }); // 578aef: call 0x766e10
        pc = 0x578af8; continue; // 578af4: jmp 0x578af8
      case 0x578af6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578af6: xor eax, eax
        pc = 0x578af8; continue;
      case 0x578af8:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 578af8: mov ecx, dword ptr [ebx + 4]
        R.push(0xa2); // 578afb: push 0xa2
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 578b00: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 578b0b: mov dword ptr [ecx + 0xc], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578b0e: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578b13: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578b16: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578b1a: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x4); // 578b1c: mov dword ptr [esp + 0x220], 4
        if (R.zf) { pc = 0x578b61; continue; } // 578b27: je 0x578b61
        pc = 0x578b29; continue;
      case 0x578b29:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 578b29: mov edx, dword ptr [esp + 0x14]
        R.ecx = ((R.esi >>> 0)) | 0; // 578b2d: mov ecx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578b2f: inc esi
        R.push(0x1); // 578b30: push 1
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 578b32: inc edx
        R.push((R.ebp >>> 0)); // 578b33: push ebp
        R.push((R.edx >>> 0)); // 578b34: push edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 578b35: mov edx, dword ptr [esp + 0x20]
        R.push(0x4); // 578b39: push 4
        R.push((R.edx >>> 0)); // 578b3b: push edx
        R.edx = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 578b3c: mov edx, dword ptr [0x9cf5bc]
        R.push(0x7); // 578b42: push 7
        R.push((R.edx >>> 0)); // 578b44: push edx
        R.edx = (R.m.u32(((0x9cfa4c) | 0) >>> 0)) | 0; // 578b45: mov edx, dword ptr [0x9cfa4c]
        R.push(0x5dc); // 578b4b: push 0x5dc
        R.push(0x1388); // 578b50: push 0x1388
        R.push((R.edx >>> 0)); // 578b55: push edx
        R.push((R.ecx >>> 0)); // 578b56: push ecx
        R.push((R.edi >>> 0)); // 578b57: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 578b58: mov ecx, eax
        R.call(0x766e10, { n: 12, thisEcx: true, calleeClean: true }); // 578b5a: call 0x766e10
        pc = 0x578b63; continue; // 578b5f: jmp 0x578b63
      case 0x578b61:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578b61: xor eax, eax
        pc = 0x578b63; continue;
      case 0x578b63:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 578b63: mov ecx, dword ptr [ebx + 4]
        R.push(0xa2); // 578b66: push 0xa2
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 578b6b: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578b76: mov dword ptr [ecx + 0x10], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578b79: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578b7e: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578b81: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578b85: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x5); // 578b87: mov dword ptr [esp + 0x220], 5
        if (R.zf) { pc = 0x578bcc; continue; } // 578b92: je 0x578bcc
        pc = 0x578b94; continue;
      case 0x578b94:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 578b94: mov edx, dword ptr [esp + 0x14]
        R.ecx = ((R.esi >>> 0)) | 0; // 578b98: mov ecx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578b9a: inc esi
        R.push(0x1); // 578b9b: push 1
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 578b9d: inc edx
        R.push((R.ebp >>> 0)); // 578b9e: push ebp
        R.push((R.edx >>> 0)); // 578b9f: push edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 578ba0: mov edx, dword ptr [esp + 0x20]
        R.push(0x4); // 578ba4: push 4
        R.push((R.edx >>> 0)); // 578ba6: push edx
        R.edx = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 578ba7: mov edx, dword ptr [0x9cf5bc]
        R.push(0x7); // 578bad: push 7
        R.push((R.edx >>> 0)); // 578baf: push edx
        R.edx = (R.m.u32(((0x9cfa5c) | 0) >>> 0)) | 0; // 578bb0: mov edx, dword ptr [0x9cfa5c]
        R.push(0x3e8); // 578bb6: push 0x3e8
        R.push(0x1194); // 578bbb: push 0x1194
        R.push((R.edx >>> 0)); // 578bc0: push edx
        R.push((R.ecx >>> 0)); // 578bc1: push ecx
        R.push((R.edi >>> 0)); // 578bc2: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 578bc3: mov ecx, eax
        R.call(0x766e10, { n: 12, thisEcx: true, calleeClean: true }); // 578bc5: call 0x766e10
        pc = 0x578bce; continue; // 578bca: jmp 0x578bce
      case 0x578bcc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578bcc: xor eax, eax
        pc = 0x578bce; continue;
      case 0x578bce:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 578bce: mov ecx, dword ptr [ebx + 4]
        R.push(0x2b); // 578bd1: push 0x2b
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 578bd3: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 578bde: mov dword ptr [ecx + 0x14], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578be1: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578be6: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578be9: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578bed: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x6); // 578bef: mov dword ptr [esp + 0x220], 6
        if (R.zf) { pc = 0x578c2b; continue; } // 578bfa: je 0x578c2b
        pc = 0x578bfc; continue;
      case 0x578bfc:
        R.edx = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 578bfc: mov edx, dword ptr [0x9cf5bc]
        R.push(0x0); // 578c02: push 0
        R.push((R.ebp >>> 0)); // 578c04: push ebp
        R.push(0x0); // 578c05: push 0
        R.push(0x0); // 578c07: push 0
        R.push(0x1); // 578c09: push 1
        R.push((R.edx >>> 0)); // 578c0b: push edx
        R.edx = (R.m.u32(((0x9cfbd4) | 0) >>> 0)) | 0; // 578c0c: mov edx, dword ptr [0x9cfbd4]
        R.push(0xdac); // 578c12: push 0xdac
        R.ecx = ((R.esi >>> 0)) | 0; // 578c17: mov ecx, esi
        R.push(0x1d4c); // 578c19: push 0x1d4c
        R.push((R.edx >>> 0)); // 578c1e: push edx
        R.push((R.ecx >>> 0)); // 578c1f: push ecx
        R.push((R.edi >>> 0)); // 578c20: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 578c21: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578c23: inc esi
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 578c24: call 0x92fe80
        pc = 0x578c2d; continue; // 578c29: jmp 0x578c2d
      case 0x578c2b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578c2b: xor eax, eax
        pc = 0x578c2d; continue;
      case 0x578c2d:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 578c2d: mov ecx, dword ptr [ebx + 4]
        R.push(0x25d); // 578c30: push 0x25d
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 578c35: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 578c40: mov dword ptr [ecx + 0x18], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578c43: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578c48: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578c4b: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578c4f: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x7); // 578c51: mov dword ptr [esp + 0x220], 7
        if (R.zf) { pc = 0x578c8b; continue; } // 578c5c: je 0x578c8b
        pc = 0x578c5e; continue;
      case 0x578c5e:
        R.edx = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 578c5e: mov edx, dword ptr [0x9cf5bc]
        R.push(0x1); // 578c64: push 1
        R.push((R.ebp >>> 0)); // 578c66: push ebp
        R.push(0x0); // 578c67: push 0
        R.push(0x1); // 578c69: push 1
        R.push((R.edx >>> 0)); // 578c6b: push edx
        R.edx = (R.m.u32(((0x9cfa3c) | 0) >>> 0)) | 0; // 578c6c: mov edx, dword ptr [0x9cfa3c]
        R.push(0x9c4); // 578c72: push 0x9c4
        R.ecx = ((R.esi >>> 0)) | 0; // 578c77: mov ecx, esi
        R.push(0x1964); // 578c79: push 0x1964
        R.push((R.edx >>> 0)); // 578c7e: push edx
        R.push((R.ecx >>> 0)); // 578c7f: push ecx
        R.push((R.edi >>> 0)); // 578c80: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 578c81: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578c83: inc esi
        R.call(0x8af520, { n: 10, thisEcx: true, calleeClean: true }); // 578c84: call 0x8af520
        pc = 0x578c8d; continue; // 578c89: jmp 0x578c8d
      case 0x578c8b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578c8b: xor eax, eax
        pc = 0x578c8d; continue;
      case 0x578c8d:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 578c8d: mov ecx, dword ptr [ebx + 4]
        R.push(0x25d); // 578c90: push 0x25d
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 578c95: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 578ca0: mov dword ptr [ecx + 0x1c], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578ca3: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578ca8: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578cab: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578caf: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x8); // 578cb1: mov dword ptr [esp + 0x220], 8
        if (R.zf) { pc = 0x578ceb; continue; } // 578cbc: je 0x578ceb
        pc = 0x578cbe; continue;
      case 0x578cbe:
        R.edx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 578cbe: mov edx, dword ptr [0x9cf5c0]
        R.push(0x1); // 578cc4: push 1
        R.push((R.ebp >>> 0)); // 578cc6: push ebp
        R.push(0x0); // 578cc7: push 0
        R.push(0x1); // 578cc9: push 1
        R.push((R.edx >>> 0)); // 578ccb: push edx
        R.edx = (R.m.u32(((0x9cfa70) | 0) >>> 0)) | 0; // 578ccc: mov edx, dword ptr [0x9cfa70]
        R.push(0x1f4); // 578cd2: push 0x1f4
        R.ecx = ((R.esi >>> 0)) | 0; // 578cd7: mov ecx, esi
        R.push(0xbb8); // 578cd9: push 0xbb8
        R.push((R.edx >>> 0)); // 578cde: push edx
        R.push((R.ecx >>> 0)); // 578cdf: push ecx
        R.push((R.edi >>> 0)); // 578ce0: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 578ce1: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578ce3: inc esi
        R.call(0x8af520, { n: 10, thisEcx: true, calleeClean: true }); // 578ce4: call 0x8af520
        pc = 0x578ced; continue; // 578ce9: jmp 0x578ced
      case 0x578ceb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578ceb: xor eax, eax
        pc = 0x578ced; continue;
      case 0x578ced:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 578ced: mov ecx, dword ptr [ebx + 4]
        R.push(0xa2); // 578cf0: push 0xa2
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 578cf5: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 578d00: mov dword ptr [ecx + 0x20], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578d03: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578d08: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578d0b: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578d0f: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x9); // 578d11: mov dword ptr [esp + 0x220], 9
        if (R.zf) { pc = 0x578d56; continue; } // 578d1c: je 0x578d56
        pc = 0x578d1e; continue;
      case 0x578d1e:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 578d1e: mov ecx, dword ptr [esp + 0x14]
        R.edx = ((R.esi >>> 0)) | 0; // 578d22: mov edx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578d24: inc esi
        R.push(0x0); // 578d25: push 0
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 578d27: inc ecx
        R.push((R.ebp >>> 0)); // 578d28: push ebp
        R.push((R.ecx >>> 0)); // 578d29: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 578d2a: mov ecx, dword ptr [esp + 0x20]
        R.push(0x4); // 578d2e: push 4
        R.push((R.ecx >>> 0)); // 578d30: push ecx
        R.ecx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 578d31: mov ecx, dword ptr [0x9cf5c0]
        R.push(0x7); // 578d37: push 7
        R.push((R.ecx >>> 0)); // 578d39: push ecx
        R.ecx = (R.m.u32(((0x9cfbe0) | 0) >>> 0)) | 0; // 578d3a: mov ecx, dword ptr [0x9cfbe0]
        R.push(0x1f4); // 578d40: push 0x1f4
        R.push(0xbb8); // 578d45: push 0xbb8
        R.push((R.ecx >>> 0)); // 578d4a: push ecx
        R.push((R.edx >>> 0)); // 578d4b: push edx
        R.push((R.edi >>> 0)); // 578d4c: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 578d4d: mov ecx, eax
        R.call(0x766e10, { n: 12, thisEcx: true, calleeClean: true }); // 578d4f: call 0x766e10
        pc = 0x578d58; continue; // 578d54: jmp 0x578d58
      case 0x578d56:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578d56: xor eax, eax
        pc = 0x578d58; continue;
      case 0x578d58:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 578d58: mov edx, dword ptr [ebx + 4]
        R.push(0xa2); // 578d5b: push 0xa2
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 578d60: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 578d6b: mov dword ptr [edx + 0x24], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578d6e: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578d73: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578d76: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578d7a: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0xa); // 578d7c: mov dword ptr [esp + 0x220], 0xa
        if (R.zf) { pc = 0x578dc1; continue; } // 578d87: je 0x578dc1
        pc = 0x578d89; continue;
      case 0x578d89:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 578d89: mov ecx, dword ptr [esp + 0x14]
        R.edx = ((R.esi >>> 0)) | 0; // 578d8d: mov edx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578d8f: inc esi
        R.push(0x1); // 578d90: push 1
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 578d92: inc ecx
        R.push((R.ebp >>> 0)); // 578d93: push ebp
        R.push((R.ecx >>> 0)); // 578d94: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 578d95: mov ecx, dword ptr [esp + 0x20]
        R.push(0x4); // 578d99: push 4
        R.push((R.ecx >>> 0)); // 578d9b: push ecx
        R.ecx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 578d9c: mov ecx, dword ptr [0x9cf5c0]
        R.push(0x7); // 578da2: push 7
        R.push((R.ecx >>> 0)); // 578da4: push ecx
        R.ecx = (R.m.u32(((0x9cfa50) | 0) >>> 0)) | 0; // 578da5: mov ecx, dword ptr [0x9cfa50]
        R.push(0x1f4); // 578dab: push 0x1f4
        R.push(0xdac); // 578db0: push 0xdac
        R.push((R.ecx >>> 0)); // 578db5: push ecx
        R.push((R.edx >>> 0)); // 578db6: push edx
        R.push((R.edi >>> 0)); // 578db7: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 578db8: mov ecx, eax
        R.call(0x766e10, { n: 12, thisEcx: true, calleeClean: true }); // 578dba: call 0x766e10
        pc = 0x578dc3; continue; // 578dbf: jmp 0x578dc3
      case 0x578dc1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578dc1: xor eax, eax
        pc = 0x578dc3; continue;
      case 0x578dc3:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 578dc3: mov edx, dword ptr [ebx + 4]
        R.push(0xa2); // 578dc6: push 0xa2
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 578dcb: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.edx + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 578dd6: mov dword ptr [edx + 0x28], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578dd9: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578dde: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578de1: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578de5: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0xb); // 578de7: mov dword ptr [esp + 0x220], 0xb
        if (R.zf) { pc = 0x578e2c; continue; } // 578df2: je 0x578e2c
        pc = 0x578df4; continue;
      case 0x578df4:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 578df4: mov ecx, dword ptr [esp + 0x14]
        R.edx = ((R.esi >>> 0)) | 0; // 578df8: mov edx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578dfa: inc esi
        R.push(0x1); // 578dfb: push 1
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 578dfd: inc ecx
        R.push((R.ebp >>> 0)); // 578dfe: push ebp
        R.push((R.ecx >>> 0)); // 578dff: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 578e00: mov ecx, dword ptr [esp + 0x20]
        R.push(0x4); // 578e04: push 4
        R.push((R.ecx >>> 0)); // 578e06: push ecx
        R.ecx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 578e07: mov ecx, dword ptr [0x9cf5c0]
        R.push(0x7); // 578e0d: push 7
        R.push((R.ecx >>> 0)); // 578e0f: push ecx
        R.ecx = (R.m.u32(((0x9cfa60) | 0) >>> 0)) | 0; // 578e10: mov ecx, dword ptr [0x9cfa60]
        R.push(0x1f4); // 578e16: push 0x1f4
        R.push(0xbb8); // 578e1b: push 0xbb8
        R.push((R.ecx >>> 0)); // 578e20: push ecx
        R.push((R.edx >>> 0)); // 578e21: push edx
        R.push((R.edi >>> 0)); // 578e22: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 578e23: mov ecx, eax
        R.call(0x766e10, { n: 12, thisEcx: true, calleeClean: true }); // 578e25: call 0x766e10
        pc = 0x578e2e; continue; // 578e2a: jmp 0x578e2e
      case 0x578e2c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578e2c: xor eax, eax
        pc = 0x578e2e; continue;
      case 0x578e2e:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 578e2e: mov edx, dword ptr [ebx + 4]
        R.push(0x2b); // 578e31: push 0x2b
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 578e33: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.edx + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 578e3e: mov dword ptr [edx + 0x2c], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578e41: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578e46: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578e49: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578e4d: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0xc); // 578e4f: mov dword ptr [esp + 0x220], 0xc
        if (R.zf) { pc = 0x578e8b; continue; } // 578e5a: je 0x578e8b
        pc = 0x578e5c; continue;
      case 0x578e5c:
        R.edx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 578e5c: mov edx, dword ptr [0x9cf5c0]
        R.push(0x0); // 578e62: push 0
        R.push((R.ebp >>> 0)); // 578e64: push ebp
        R.push(0x0); // 578e65: push 0
        R.push(0x0); // 578e67: push 0
        R.push(0x1); // 578e69: push 1
        R.push((R.edx >>> 0)); // 578e6b: push edx
        R.edx = (R.m.u32(((0x9cfbdc) | 0) >>> 0)) | 0; // 578e6c: mov edx, dword ptr [0x9cfbdc]
        R.push(0x1f4); // 578e72: push 0x1f4
        R.ecx = ((R.esi >>> 0)) | 0; // 578e77: mov ecx, esi
        R.push(0x1388); // 578e79: push 0x1388
        R.push((R.edx >>> 0)); // 578e7e: push edx
        R.push((R.ecx >>> 0)); // 578e7f: push ecx
        R.push((R.edi >>> 0)); // 578e80: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 578e81: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578e83: inc esi
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 578e84: call 0x92fe80
        pc = 0x578e8d; continue; // 578e89: jmp 0x578e8d
      case 0x578e8b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578e8b: xor eax, eax
        pc = 0x578e8d; continue;
      case 0x578e8d:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 578e8d: mov ecx, dword ptr [ebx + 4]
        R.push(0x25d); // 578e90: push 0x25d
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 578e95: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 578ea0: mov dword ptr [ecx + 0x30], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578ea3: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578ea8: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578eab: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578eaf: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0xd); // 578eb1: mov dword ptr [esp + 0x220], 0xd
        if (R.zf) { pc = 0x578eeb; continue; } // 578ebc: je 0x578eeb
        pc = 0x578ebe; continue;
      case 0x578ebe:
        R.edx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 578ebe: mov edx, dword ptr [0x9cf5c0]
        R.push(0x1); // 578ec4: push 1
        R.push((R.ebp >>> 0)); // 578ec6: push ebp
        R.push(0x0); // 578ec7: push 0
        R.push(0x1); // 578ec9: push 1
        R.push((R.edx >>> 0)); // 578ecb: push edx
        R.edx = (R.m.u32(((0x9cfa40) | 0) >>> 0)) | 0; // 578ecc: mov edx, dword ptr [0x9cfa40]
        R.push(0x1f4); // 578ed2: push 0x1f4
        R.ecx = ((R.esi >>> 0)) | 0; // 578ed7: mov ecx, esi
        R.push(0x1194); // 578ed9: push 0x1194
        R.push((R.edx >>> 0)); // 578ede: push edx
        R.push((R.ecx >>> 0)); // 578edf: push ecx
        R.push((R.edi >>> 0)); // 578ee0: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 578ee1: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578ee3: inc esi
        R.call(0x8af520, { n: 10, thisEcx: true, calleeClean: true }); // 578ee4: call 0x8af520
        pc = 0x578eed; continue; // 578ee9: jmp 0x578eed
      case 0x578eeb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578eeb: xor eax, eax
        pc = 0x578eed; continue;
      case 0x578eed:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 578eed: mov ecx, dword ptr [ebx + 4]
        R.push(0x25d); // 578ef0: push 0x25d
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 578ef5: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 578f00: mov dword ptr [ecx + 0x34], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578f03: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578f08: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578f0b: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578f0f: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0xe); // 578f11: mov dword ptr [esp + 0x220], 0xe
        if (R.zf) { pc = 0x578f48; continue; } // 578f1c: je 0x578f48
        pc = 0x578f1e; continue;
      case 0x578f1e:
        R.edx = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 578f1e: mov edx, dword ptr [0x9cf5c4]
        R.push(0x1); // 578f24: push 1
        R.push((R.ebp >>> 0)); // 578f26: push ebp
        R.push(0x0); // 578f27: push 0
        R.push(0x1); // 578f29: push 1
        R.push((R.edx >>> 0)); // 578f2b: push edx
        R.edx = (R.m.u32(((0x9cfa74) | 0) >>> 0)) | 0; // 578f2c: mov edx, dword ptr [0x9cfa74]
        R.push(0x0); // 578f32: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 578f34: mov ecx, esi
        R.push(0x7d0); // 578f36: push 0x7d0
        R.push((R.edx >>> 0)); // 578f3b: push edx
        R.push((R.ecx >>> 0)); // 578f3c: push ecx
        R.push((R.edi >>> 0)); // 578f3d: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 578f3e: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578f40: inc esi
        R.call(0x8af520, { n: 10, thisEcx: true, calleeClean: true }); // 578f41: call 0x8af520
        pc = 0x578f4a; continue; // 578f46: jmp 0x578f4a
      case 0x578f48:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578f48: xor eax, eax
        pc = 0x578f4a; continue;
      case 0x578f4a:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 578f4a: mov ecx, dword ptr [ebx + 4]
        R.push(0xa2); // 578f4d: push 0xa2
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 578f52: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 578f5d: mov dword ptr [ecx + 0x38], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578f60: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578f65: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578f68: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578f6c: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0xf); // 578f6e: mov dword ptr [esp + 0x220], 0xf
        if (R.zf) { pc = 0x578fb0; continue; } // 578f79: je 0x578fb0
        pc = 0x578f7b; continue;
      case 0x578f7b:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 578f7b: mov ecx, dword ptr [esp + 0x14]
        R.edx = ((R.esi >>> 0)) | 0; // 578f7f: mov edx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578f81: inc esi
        R.push(0x0); // 578f82: push 0
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 578f84: inc ecx
        R.push((R.ebp >>> 0)); // 578f85: push ebp
        R.push((R.ecx >>> 0)); // 578f86: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 578f87: mov ecx, dword ptr [esp + 0x20]
        R.push(0x4); // 578f8b: push 4
        R.push((R.ecx >>> 0)); // 578f8d: push ecx
        R.ecx = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 578f8e: mov ecx, dword ptr [0x9cf5c4]
        R.push(0x7); // 578f94: push 7
        R.push((R.ecx >>> 0)); // 578f96: push ecx
        R.ecx = (R.m.u32(((0x9cfbe8) | 0) >>> 0)) | 0; // 578f97: mov ecx, dword ptr [0x9cfbe8]
        R.push(0x0); // 578f9d: push 0
        R.push(0x7d0); // 578f9f: push 0x7d0
        R.push((R.ecx >>> 0)); // 578fa4: push ecx
        R.push((R.edx >>> 0)); // 578fa5: push edx
        R.push((R.edi >>> 0)); // 578fa6: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 578fa7: mov ecx, eax
        R.call(0x766e10, { n: 12, thisEcx: true, calleeClean: true }); // 578fa9: call 0x766e10
        pc = 0x578fb2; continue; // 578fae: jmp 0x578fb2
      case 0x578fb0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578fb0: xor eax, eax
        pc = 0x578fb2; continue;
      case 0x578fb2:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 578fb2: mov edx, dword ptr [ebx + 4]
        R.push(0xa2); // 578fb5: push 0xa2
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 578fba: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.edx + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 578fc5: mov dword ptr [edx + 0x3c], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 578fc8: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578fcd: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 578fd0: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578fd4: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x10); // 578fd6: mov dword ptr [esp + 0x220], 0x10
        if (R.zf) { pc = 0x579018; continue; } // 578fe1: je 0x579018
        pc = 0x578fe3; continue;
      case 0x578fe3:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 578fe3: mov ecx, dword ptr [esp + 0x14]
        R.edx = ((R.esi >>> 0)) | 0; // 578fe7: mov edx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 578fe9: inc esi
        R.push(0x1); // 578fea: push 1
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 578fec: inc ecx
        R.push((R.ebp >>> 0)); // 578fed: push ebp
        R.push((R.ecx >>> 0)); // 578fee: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 578fef: mov ecx, dword ptr [esp + 0x20]
        R.push(0x4); // 578ff3: push 4
        R.push((R.ecx >>> 0)); // 578ff5: push ecx
        R.ecx = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 578ff6: mov ecx, dword ptr [0x9cf5c4]
        R.push(0x7); // 578ffc: push 7
        R.push((R.ecx >>> 0)); // 578ffe: push ecx
        R.ecx = (R.m.u32(((0x9cfa54) | 0) >>> 0)) | 0; // 578fff: mov ecx, dword ptr [0x9cfa54]
        R.push(0x0); // 579005: push 0
        R.push(0x9c4); // 579007: push 0x9c4
        R.push((R.ecx >>> 0)); // 57900c: push ecx
        R.push((R.edx >>> 0)); // 57900d: push edx
        R.push((R.edi >>> 0)); // 57900e: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 57900f: mov ecx, eax
        R.call(0x766e10, { n: 12, thisEcx: true, calleeClean: true }); // 579011: call 0x766e10
        pc = 0x57901a; continue; // 579016: jmp 0x57901a
      case 0x579018:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 579018: xor eax, eax
        pc = 0x57901a; continue;
      case 0x57901a:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 57901a: mov edx, dword ptr [ebx + 4]
        R.push(0xa2); // 57901d: push 0xa2
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 579022: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.edx + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 57902d: mov dword ptr [edx + 0x40], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 579030: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 579035: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 579038: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57903c: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x11); // 57903e: mov dword ptr [esp + 0x220], 0x11
        if (R.zf) { pc = 0x579080; continue; } // 579049: je 0x579080
        pc = 0x57904b; continue;
      case 0x57904b:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 57904b: mov ecx, dword ptr [esp + 0x14]
        R.edx = ((R.esi >>> 0)) | 0; // 57904f: mov edx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 579051: inc esi
        R.push(0x1); // 579052: push 1
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 579054: inc ecx
        R.push((R.ebp >>> 0)); // 579055: push ebp
        R.push((R.ecx >>> 0)); // 579056: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 579057: mov ecx, dword ptr [esp + 0x20]
        R.push(0x4); // 57905b: push 4
        R.push((R.ecx >>> 0)); // 57905d: push ecx
        R.ecx = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 57905e: mov ecx, dword ptr [0x9cf5c4]
        R.push(0x7); // 579064: push 7
        R.push((R.ecx >>> 0)); // 579066: push ecx
        R.ecx = (R.m.u32(((0x9cfa64) | 0) >>> 0)) | 0; // 579067: mov ecx, dword ptr [0x9cfa64]
        R.push(0x0); // 57906d: push 0
        R.push(0x7d0); // 57906f: push 0x7d0
        R.push((R.ecx >>> 0)); // 579074: push ecx
        R.push((R.edx >>> 0)); // 579075: push edx
        R.push((R.edi >>> 0)); // 579076: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 579077: mov ecx, eax
        R.call(0x766e10, { n: 12, thisEcx: true, calleeClean: true }); // 579079: call 0x766e10
        pc = 0x579082; continue; // 57907e: jmp 0x579082
      case 0x579080:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 579080: xor eax, eax
        pc = 0x579082; continue;
      case 0x579082:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 579082: mov edx, dword ptr [ebx + 4]
        R.push(0x2b); // 579085: push 0x2b
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 579087: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.edx + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 579092: mov dword ptr [edx + 0x44], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 579095: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57909a: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 57909d: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5790a1: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x12); // 5790a3: mov dword ptr [esp + 0x220], 0x12
        if (R.zf) { pc = 0x5790dc; continue; } // 5790ae: je 0x5790dc
        pc = 0x5790b0; continue;
      case 0x5790b0:
        R.edx = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 5790b0: mov edx, dword ptr [0x9cf5c4]
        R.push(0x0); // 5790b6: push 0
        R.push((R.ebp >>> 0)); // 5790b8: push ebp
        R.push(0x0); // 5790b9: push 0
        R.push(0x0); // 5790bb: push 0
        R.push(0x1); // 5790bd: push 1
        R.push((R.edx >>> 0)); // 5790bf: push edx
        R.edx = (R.m.u32(((0x9cfbe4) | 0) >>> 0)) | 0; // 5790c0: mov edx, dword ptr [0x9cfbe4]
        R.push(0x0); // 5790c6: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 5790c8: mov ecx, esi
        R.push(0xbb8); // 5790ca: push 0xbb8
        R.push((R.edx >>> 0)); // 5790cf: push edx
        R.push((R.ecx >>> 0)); // 5790d0: push ecx
        R.push((R.edi >>> 0)); // 5790d1: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 5790d2: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5790d4: inc esi
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 5790d5: call 0x92fe80
        pc = 0x5790de; continue; // 5790da: jmp 0x5790de
      case 0x5790dc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5790dc: xor eax, eax
        pc = 0x5790de; continue;
      case 0x5790de:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5790de: mov ecx, dword ptr [ebx + 4]
        R.push(0x25d); // 5790e1: push 0x25d
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 5790e6: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 5790f1: mov dword ptr [ecx + 0x48], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5790f4: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5790f9: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5790fc: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579100: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x13); // 579102: mov dword ptr [esp + 0x220], 0x13
        if (R.zf) { pc = 0x579139; continue; } // 57910d: je 0x579139
        pc = 0x57910f; continue;
      case 0x57910f:
        R.edx = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 57910f: mov edx, dword ptr [0x9cf5c4]
        R.push(0x1); // 579115: push 1
        R.push((R.ebp >>> 0)); // 579117: push ebp
        R.push(0x0); // 579118: push 0
        R.push(0x1); // 57911a: push 1
        R.push((R.edx >>> 0)); // 57911c: push edx
        R.edx = (R.m.u32(((0x9cfa44) | 0) >>> 0)) | 0; // 57911d: mov edx, dword ptr [0x9cfa44]
        R.push(0x0); // 579123: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 579125: mov ecx, esi
        R.push(0xbb8); // 579127: push 0xbb8
        R.push((R.edx >>> 0)); // 57912c: push edx
        R.push((R.ecx >>> 0)); // 57912d: push ecx
        R.push((R.edi >>> 0)); // 57912e: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 57912f: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 579131: inc esi
        R.call(0x8af520, { n: 10, thisEcx: true, calleeClean: true }); // 579132: call 0x8af520
        pc = 0x57913b; continue; // 579137: jmp 0x57913b
      case 0x579139:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 579139: xor eax, eax
        pc = 0x57913b; continue;
      case 0x57913b:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 57913b: mov ecx, dword ptr [ebx + 4]
        R.push(0x25d); // 57913e: push 0x25d
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 579143: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 57914e: mov dword ptr [ecx + 0x4c], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 579151: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 579156: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 579159: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57915d: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x14); // 57915f: mov dword ptr [esp + 0x220], 0x14
        if (R.zf) { pc = 0x579196; continue; } // 57916a: je 0x579196
        pc = 0x57916c; continue;
      case 0x57916c:
        R.edx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 57916c: mov edx, dword ptr [0x9cf5c8]
        R.push(0x1); // 579172: push 1
        R.push((R.ebp >>> 0)); // 579174: push ebp
        R.push(0x0); // 579175: push 0
        R.push(0x1); // 579177: push 1
        R.push((R.edx >>> 0)); // 579179: push edx
        R.edx = (R.m.u32(((0x9cfa78) | 0) >>> 0)) | 0; // 57917a: mov edx, dword ptr [0x9cfa78]
        R.push(0x0); // 579180: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 579182: mov ecx, esi
        R.push(0x5dc); // 579184: push 0x5dc
        R.push((R.edx >>> 0)); // 579189: push edx
        R.push((R.ecx >>> 0)); // 57918a: push ecx
        R.push((R.edi >>> 0)); // 57918b: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 57918c: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 57918e: inc esi
        R.call(0x8af520, { n: 10, thisEcx: true, calleeClean: true }); // 57918f: call 0x8af520
        pc = 0x579198; continue; // 579194: jmp 0x579198
      case 0x579196:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 579196: xor eax, eax
        pc = 0x579198; continue;
      case 0x579198:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 579198: mov ecx, dword ptr [ebx + 4]
        R.push(0xa2); // 57919b: push 0xa2
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 5791a0: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 5791ab: mov dword ptr [ecx + 0x50], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5791ae: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5791b3: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5791b6: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5791ba: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x15); // 5791bc: mov dword ptr [esp + 0x220], 0x15
        if (R.zf) { pc = 0x5791fe; continue; } // 5791c7: je 0x5791fe
        pc = 0x5791c9; continue;
      case 0x5791c9:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5791c9: mov ecx, dword ptr [esp + 0x14]
        R.edx = ((R.esi >>> 0)) | 0; // 5791cd: mov edx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5791cf: inc esi
        R.push(0x0); // 5791d0: push 0
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5791d2: inc ecx
        R.push((R.ebp >>> 0)); // 5791d3: push ebp
        R.push((R.ecx >>> 0)); // 5791d4: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5791d5: mov ecx, dword ptr [esp + 0x20]
        R.push(0x4); // 5791d9: push 4
        R.push((R.ecx >>> 0)); // 5791db: push ecx
        R.ecx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 5791dc: mov ecx, dword ptr [0x9cf5c8]
        R.push(0x7); // 5791e2: push 7
        R.push((R.ecx >>> 0)); // 5791e4: push ecx
        R.ecx = (R.m.u32(((0x9cfbf0) | 0) >>> 0)) | 0; // 5791e5: mov ecx, dword ptr [0x9cfbf0]
        R.push(0x0); // 5791eb: push 0
        R.push(0x3e8); // 5791ed: push 0x3e8
        R.push((R.ecx >>> 0)); // 5791f2: push ecx
        R.push((R.edx >>> 0)); // 5791f3: push edx
        R.push((R.edi >>> 0)); // 5791f4: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 5791f5: mov ecx, eax
        R.call(0x766e10, { n: 12, thisEcx: true, calleeClean: true }); // 5791f7: call 0x766e10
        pc = 0x579200; continue; // 5791fc: jmp 0x579200
      case 0x5791fe:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5791fe: xor eax, eax
        pc = 0x579200; continue;
      case 0x579200:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 579200: mov edx, dword ptr [ebx + 4]
        R.push(0xa2); // 579203: push 0xa2
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 579208: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.edx + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 579213: mov dword ptr [edx + 0x54], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 579216: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57921b: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 57921e: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579222: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x16); // 579224: mov dword ptr [esp + 0x220], 0x16
        if (R.zf) { pc = 0x579266; continue; } // 57922f: je 0x579266
        pc = 0x579231; continue;
      case 0x579231:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 579231: mov edx, dword ptr [esp + 0x14]
        R.ecx = ((R.esi >>> 0)) | 0; // 579235: mov ecx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 579237: inc esi
        R.push(0x1); // 579238: push 1
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 57923a: inc edx
        R.push((R.ebp >>> 0)); // 57923b: push ebp
        R.push((R.edx >>> 0)); // 57923c: push edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 57923d: mov edx, dword ptr [esp + 0x20]
        R.push(0x4); // 579241: push 4
        R.push((R.edx >>> 0)); // 579243: push edx
        R.edx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 579244: mov edx, dword ptr [0x9cf5c8]
        R.push(0x7); // 57924a: push 7
        R.push((R.edx >>> 0)); // 57924c: push edx
        R.edx = (R.m.u32(((0x9cfa58) | 0) >>> 0)) | 0; // 57924d: mov edx, dword ptr [0x9cfa58]
        R.push(0x0); // 579253: push 0
        R.push(0x6d6); // 579255: push 0x6d6
        R.push((R.edx >>> 0)); // 57925a: push edx
        R.push((R.ecx >>> 0)); // 57925b: push ecx
        R.push((R.edi >>> 0)); // 57925c: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 57925d: mov ecx, eax
        R.call(0x766e10, { n: 12, thisEcx: true, calleeClean: true }); // 57925f: call 0x766e10
        pc = 0x579268; continue; // 579264: jmp 0x579268
      case 0x579266:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 579266: xor eax, eax
        pc = 0x579268; continue;
      case 0x579268:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 579268: mov ecx, dword ptr [ebx + 4]
        R.push(0xa2); // 57926b: push 0xa2
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 579270: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 57927b: mov dword ptr [ecx + 0x58], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 57927e: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 579283: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 579286: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57928a: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x17); // 57928c: mov dword ptr [esp + 0x220], 0x17
        if (R.zf) { pc = 0x5792ce; continue; } // 579297: je 0x5792ce
        pc = 0x579299; continue;
      case 0x579299:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 579299: mov ecx, dword ptr [esp + 0x14]
        R.edx = ((R.esi >>> 0)) | 0; // 57929d: mov edx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 57929f: inc esi
        R.push(0x1); // 5792a0: push 1
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5792a2: inc ecx
        R.push((R.ebp >>> 0)); // 5792a3: push ebp
        R.push((R.ecx >>> 0)); // 5792a4: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5792a5: mov ecx, dword ptr [esp + 0x20]
        R.push(0x4); // 5792a9: push 4
        R.push((R.ecx >>> 0)); // 5792ab: push ecx
        R.ecx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 5792ac: mov ecx, dword ptr [0x9cf5c8]
        R.push(0x7); // 5792b2: push 7
        R.push((R.ecx >>> 0)); // 5792b4: push ecx
        R.ecx = (R.m.u32(((0x9cfa68) | 0) >>> 0)) | 0; // 5792b5: mov ecx, dword ptr [0x9cfa68]
        R.push(0x0); // 5792bb: push 0
        R.push(0x5dc); // 5792bd: push 0x5dc
        R.push((R.ecx >>> 0)); // 5792c2: push ecx
        R.push((R.edx >>> 0)); // 5792c3: push edx
        R.push((R.edi >>> 0)); // 5792c4: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 5792c5: mov ecx, eax
        R.call(0x766e10, { n: 12, thisEcx: true, calleeClean: true }); // 5792c7: call 0x766e10
        pc = 0x5792d0; continue; // 5792cc: jmp 0x5792d0
      case 0x5792ce:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5792ce: xor eax, eax
        pc = 0x5792d0; continue;
      case 0x5792d0:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5792d0: mov edx, dword ptr [ebx + 4]
        R.push(0x2b); // 5792d3: push 0x2b
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 5792d5: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.edx + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 5792e0: mov dword ptr [edx + 0x5c], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5792e3: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5792e8: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5792eb: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5792ef: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x18); // 5792f1: mov dword ptr [esp + 0x220], 0x18
        if (R.zf) { pc = 0x57932a; continue; } // 5792fc: je 0x57932a
        pc = 0x5792fe; continue;
      case 0x5792fe:
        R.edx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 5792fe: mov edx, dword ptr [0x9cf5c8]
        R.push(0x0); // 579304: push 0
        R.push((R.ebp >>> 0)); // 579306: push ebp
        R.push(0x0); // 579307: push 0
        R.push(0x0); // 579309: push 0
        R.push(0x1); // 57930b: push 1
        R.push((R.edx >>> 0)); // 57930d: push edx
        R.edx = (R.m.u32(((0x9cfbec) | 0) >>> 0)) | 0; // 57930e: mov edx, dword ptr [0x9cfbec]
        R.push(0x0); // 579314: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 579316: mov ecx, esi
        R.push(0x7d0); // 579318: push 0x7d0
        R.push((R.edx >>> 0)); // 57931d: push edx
        R.push((R.ecx >>> 0)); // 57931e: push ecx
        R.push((R.edi >>> 0)); // 57931f: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 579320: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 579322: inc esi
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 579323: call 0x92fe80
        pc = 0x57932c; continue; // 579328: jmp 0x57932c
      case 0x57932a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57932a: xor eax, eax
        pc = 0x57932c; continue;
      case 0x57932c:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 57932c: mov ecx, dword ptr [ebx + 4]
        R.push(0x25d); // 57932f: push 0x25d
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 579334: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 57933f: mov dword ptr [ecx + 0x60], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 579342: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 579347: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 57934a: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57934e: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x19); // 579350: mov dword ptr [esp + 0x220], 0x19
        if (R.zf) { pc = 0x579387; continue; } // 57935b: je 0x579387
        pc = 0x57935d; continue;
      case 0x57935d:
        R.edx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 57935d: mov edx, dword ptr [0x9cf5c8]
        R.push(0x1); // 579363: push 1
        R.push((R.ebp >>> 0)); // 579365: push ebp
        R.push(0x0); // 579366: push 0
        R.push(0x1); // 579368: push 1
        R.push((R.edx >>> 0)); // 57936a: push edx
        R.edx = (R.m.u32(((0x9cfa48) | 0) >>> 0)) | 0; // 57936b: mov edx, dword ptr [0x9cfa48]
        R.push(0x0); // 579371: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 579373: mov ecx, esi
        R.push(0x7d0); // 579375: push 0x7d0
        R.push((R.edx >>> 0)); // 57937a: push edx
        R.push((R.ecx >>> 0)); // 57937b: push ecx
        R.push((R.edi >>> 0)); // 57937c: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 57937d: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 57937f: inc esi
        R.call(0x8af520, { n: 10, thisEcx: true, calleeClean: true }); // 579380: call 0x8af520
        pc = 0x579389; continue; // 579385: jmp 0x579389
      case 0x579387:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 579387: xor eax, eax
        pc = 0x579389; continue;
      case 0x579389:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 579389: mov ecx, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0xffffffff); // 57938c: mov dword ptr [esp + 0x220], 0xffffffff
        R.m.w32(((R.ecx + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 579397: mov dword ptr [ecx + 0x64], eax
        R.edx = (R.m.u32(((R.ebx + 0xe) | 0) >>> 0)) | 0; // 57939a: mov edx, dword ptr [ebx + 0xe]
        R.logic(R.m.u8(((R.edx + 0x11c) | 0) >>> 0) & 0x4, 8); // 57939d: test byte ptr [edx + 0x11c], 4
        if (R.zf) { pc = 0x5795ea; continue; } // 5793a4: je 0x5795ea
        pc = 0x5793aa; continue;
      case 0x5793aa:
        R.push(0x25d); // 5793aa: push 0x25d
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5793af: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5793b4: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5793b7: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5793bb: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x1a); // 5793bd: mov dword ptr [esp + 0x220], 0x1a
        if (R.zf) { pc = 0x5793f4; continue; } // 5793c8: je 0x5793f4
        pc = 0x5793ca; continue;
      case 0x5793ca:
        R.ecx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 5793ca: mov ecx, dword ptr [0x9cf69c]
        R.push(0x1); // 5793d0: push 1
        R.push((R.ebp >>> 0)); // 5793d2: push ebp
        R.push(0x0); // 5793d3: push 0
        R.push(0x1); // 5793d5: push 1
        R.push((R.ecx >>> 0)); // 5793d7: push ecx
        R.ecx = (R.m.u32(((0x9cfc94) | 0) >>> 0)) | 0; // 5793d8: mov ecx, dword ptr [0x9cfc94]
        R.push(0x0); // 5793de: push 0
        R.edx = ((R.esi >>> 0)) | 0; // 5793e0: mov edx, esi
        R.push(0x5dc); // 5793e2: push 0x5dc
        R.push((R.ecx >>> 0)); // 5793e7: push ecx
        R.push((R.edx >>> 0)); // 5793e8: push edx
        R.push((R.edi >>> 0)); // 5793e9: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 5793ea: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5793ec: inc esi
        R.call(0x8af520, { n: 10, thisEcx: true, calleeClean: true }); // 5793ed: call 0x8af520
        pc = 0x5793f6; continue; // 5793f2: jmp 0x5793f6
      case 0x5793f4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5793f4: xor eax, eax
        pc = 0x5793f6; continue;
      case 0x5793f6:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5793f6: mov edx, dword ptr [ebx + 4]
        R.push(0xa2); // 5793f9: push 0xa2
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 5793fe: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.edx + 0x68) | 0) >>> 0, (R.eax >>> 0)); // 579409: mov dword ptr [edx + 0x68], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 57940c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 579411: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 579414: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579418: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x1b); // 57941a: mov dword ptr [esp + 0x220], 0x1b
        if (R.zf) { pc = 0x57945c; continue; } // 579425: je 0x57945c
        pc = 0x579427; continue;
      case 0x579427:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 579427: mov ecx, dword ptr [esp + 0x14]
        R.edx = ((R.esi >>> 0)) | 0; // 57942b: mov edx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 57942d: inc esi
        R.push(0x0); // 57942e: push 0
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 579430: inc ecx
        R.push((R.ebp >>> 0)); // 579431: push ebp
        R.push((R.ecx >>> 0)); // 579432: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 579433: mov ecx, dword ptr [esp + 0x20]
        R.push(0x4); // 579437: push 4
        R.push((R.ecx >>> 0)); // 579439: push ecx
        R.ecx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 57943a: mov ecx, dword ptr [0x9cf69c]
        R.push(0x7); // 579440: push 7
        R.push((R.ecx >>> 0)); // 579442: push ecx
        R.ecx = (R.m.u32(((0x9cfc84) | 0) >>> 0)) | 0; // 579443: mov ecx, dword ptr [0x9cfc84]
        R.push(0x0); // 579449: push 0
        R.push(0x3e8); // 57944b: push 0x3e8
        R.push((R.ecx >>> 0)); // 579450: push ecx
        R.push((R.edx >>> 0)); // 579451: push edx
        R.push((R.edi >>> 0)); // 579452: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 579453: mov ecx, eax
        R.call(0x766e10, { n: 12, thisEcx: true, calleeClean: true }); // 579455: call 0x766e10
        pc = 0x57945e; continue; // 57945a: jmp 0x57945e
      case 0x57945c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57945c: xor eax, eax
        pc = 0x57945e; continue;
      case 0x57945e:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 57945e: mov edx, dword ptr [ebx + 4]
        R.push(0xa2); // 579461: push 0xa2
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 579466: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.edx + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 579471: mov dword ptr [edx + 0x6c], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 579474: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 579479: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 57947c: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579480: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x1c); // 579482: mov dword ptr [esp + 0x220], 0x1c
        if (R.zf) { pc = 0x5794c4; continue; } // 57948d: je 0x5794c4
        pc = 0x57948f; continue;
      case 0x57948f:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 57948f: mov ecx, dword ptr [esp + 0x14]
        R.edx = ((R.esi >>> 0)) | 0; // 579493: mov edx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 579495: inc esi
        R.push(0x1); // 579496: push 1
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 579498: inc ecx
        R.push((R.ebp >>> 0)); // 579499: push ebp
        R.push((R.ecx >>> 0)); // 57949a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 57949b: mov ecx, dword ptr [esp + 0x20]
        R.push(0x4); // 57949f: push 4
        R.push((R.ecx >>> 0)); // 5794a1: push ecx
        R.ecx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 5794a2: mov ecx, dword ptr [0x9cf69c]
        R.push(0x7); // 5794a8: push 7
        R.push((R.ecx >>> 0)); // 5794aa: push ecx
        R.ecx = (R.m.u32(((0x9cfc90) | 0) >>> 0)) | 0; // 5794ab: mov ecx, dword ptr [0x9cfc90]
        R.push(0x0); // 5794b1: push 0
        R.push(0x6d6); // 5794b3: push 0x6d6
        R.push((R.ecx >>> 0)); // 5794b8: push ecx
        R.push((R.edx >>> 0)); // 5794b9: push edx
        R.push((R.edi >>> 0)); // 5794ba: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 5794bb: mov ecx, eax
        R.call(0x766e10, { n: 12, thisEcx: true, calleeClean: true }); // 5794bd: call 0x766e10
        pc = 0x5794c6; continue; // 5794c2: jmp 0x5794c6
      case 0x5794c4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5794c4: xor eax, eax
        pc = 0x5794c6; continue;
      case 0x5794c6:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5794c6: mov edx, dword ptr [ebx + 4]
        R.push(0xa2); // 5794c9: push 0xa2
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 5794ce: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.edx + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 5794d9: mov dword ptr [edx + 0x70], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5794dc: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5794e1: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5794e4: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5794e8: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x1d); // 5794ea: mov dword ptr [esp + 0x220], 0x1d
        if (R.zf) { pc = 0x57952c; continue; } // 5794f5: je 0x57952c
        pc = 0x5794f7; continue;
      case 0x5794f7:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5794f7: mov ecx, dword ptr [esp + 0x14]
        R.edx = ((R.esi >>> 0)) | 0; // 5794fb: mov edx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5794fd: inc esi
        R.push(0x1); // 5794fe: push 1
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 579500: inc ecx
        R.push((R.ebp >>> 0)); // 579501: push ebp
        R.push((R.ecx >>> 0)); // 579502: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 579503: mov ecx, dword ptr [esp + 0x20]
        R.push(0x4); // 579507: push 4
        R.push((R.ecx >>> 0)); // 579509: push ecx
        R.ecx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 57950a: mov ecx, dword ptr [0x9cf69c]
        R.push(0x7); // 579510: push 7
        R.push((R.ecx >>> 0)); // 579512: push ecx
        R.ecx = (R.m.u32(((0x9cfc98) | 0) >>> 0)) | 0; // 579513: mov ecx, dword ptr [0x9cfc98]
        R.push(0x0); // 579519: push 0
        R.push(0x5dc); // 57951b: push 0x5dc
        R.push((R.ecx >>> 0)); // 579520: push ecx
        R.push((R.edx >>> 0)); // 579521: push edx
        R.push((R.edi >>> 0)); // 579522: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 579523: mov ecx, eax
        R.call(0x766e10, { n: 12, thisEcx: true, calleeClean: true }); // 579525: call 0x766e10
        pc = 0x57952e; continue; // 57952a: jmp 0x57952e
      case 0x57952c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57952c: xor eax, eax
        pc = 0x57952e; continue;
      case 0x57952e:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 57952e: mov edx, dword ptr [ebx + 4]
        R.push(0x2b); // 579531: push 0x2b
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 579533: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.edx + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 57953e: mov dword ptr [edx + 0x74], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 579541: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 579546: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 579549: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57954d: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x1e); // 57954f: mov dword ptr [esp + 0x220], 0x1e
        if (R.zf) { pc = 0x579588; continue; } // 57955a: je 0x579588
        pc = 0x57955c; continue;
      case 0x57955c:
        R.edx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 57955c: mov edx, dword ptr [0x9cf69c]
        R.push(0x0); // 579562: push 0
        R.push((R.ebp >>> 0)); // 579564: push ebp
        R.push(0x0); // 579565: push 0
        R.push(0x0); // 579567: push 0
        R.push(0x1); // 579569: push 1
        R.push((R.edx >>> 0)); // 57956b: push edx
        R.edx = (R.m.u32(((0x9cfc8c) | 0) >>> 0)) | 0; // 57956c: mov edx, dword ptr [0x9cfc8c]
        R.push(0x0); // 579572: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 579574: mov ecx, esi
        R.push(0x7d0); // 579576: push 0x7d0
        R.push((R.edx >>> 0)); // 57957b: push edx
        R.push((R.ecx >>> 0)); // 57957c: push ecx
        R.push((R.edi >>> 0)); // 57957d: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 57957e: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 579580: inc esi
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 579581: call 0x92fe80
        pc = 0x57958a; continue; // 579586: jmp 0x57958a
      case 0x579588:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 579588: xor eax, eax
        pc = 0x57958a; continue;
      case 0x57958a:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 57958a: mov ecx, dword ptr [ebx + 4]
        R.push(0x25d); // 57958d: push 0x25d
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 579592: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.ecx + 0x78) | 0) >>> 0, (R.eax >>> 0)); // 57959d: mov dword ptr [ecx + 0x78], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5795a0: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5795a5: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5795a8: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5795ac: test eax, eax
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0x1f); // 5795ae: mov dword ptr [esp + 0x220], 0x1f
        if (R.zf) { pc = 0x5795e2; continue; } // 5795b9: je 0x5795e2
        pc = 0x5795bb; continue;
      case 0x5795bb:
        R.edx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 5795bb: mov edx, dword ptr [0x9cf69c]
        R.ecx = (R.m.u32(((0x9cfc88) | 0) >>> 0)) | 0; // 5795c1: mov ecx, dword ptr [0x9cfc88]
        R.push(0x1); // 5795c7: push 1
        R.push((R.ebp >>> 0)); // 5795c9: push ebp
        R.push(0x0); // 5795ca: push 0
        R.push(0x1); // 5795cc: push 1
        R.push((R.edx >>> 0)); // 5795ce: push edx
        R.push(0x0); // 5795cf: push 0
        R.push(0x7d0); // 5795d1: push 0x7d0
        R.push((R.ecx >>> 0)); // 5795d6: push ecx
        R.push((R.esi >>> 0)); // 5795d7: push esi
        R.push((R.edi >>> 0)); // 5795d8: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 5795d9: mov ecx, eax
        R.call(0x8af520, { n: 10, thisEcx: true, calleeClean: true }); // 5795db: call 0x8af520
        pc = 0x5795e4; continue; // 5795e0: jmp 0x5795e4
      case 0x5795e2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5795e2: xor eax, eax
        pc = 0x5795e4; continue;
      case 0x5795e4:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5795e4: mov edx, dword ptr [ebx + 4]
        R.m.w32(((R.edx + 0x7c) | 0) >>> 0, (R.eax >>> 0)); // 5795e7: mov dword ptr [edx + 0x7c], eax
        pc = 0x5795ea; continue;
      case 0x5795ea:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 5795ea: mov ecx, dword ptr [esp + 0x218]
        R.edi = (R.pop()) | 0; // 5795f1: pop edi
        R.esi = (R.pop()) | 0; // 5795f2: pop esi
        R.ebp = (R.pop()) | 0; // 5795f3: pop ebp
        R.ebx = (R.pop()) | 0; // 5795f4: pop ebx
        /* fs */ // 5795f5: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 5795fc: add esp, 0x214
        return R.ret(1); // 579602: ret 4
      default: throw new Error(`f_5788c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
