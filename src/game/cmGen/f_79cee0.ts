// 0x79cee0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b0700=1, 539c60=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79cee0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79cee0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x79cee0:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 79cee0: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 79cee6: push ebx
        R.push((R.esi >>> 0)); // 79cee7: push esi
        R.esi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 79cee8: mov esi, dword ptr [esp + 0x214]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 79ceef: xor bl, bl
        R.push((R.edi >>> 0)); // 79cef1: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 79cef2: mov edi, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 79cef4: test esi, esi
        if (R.zf) { pc = 0x79d17e; continue; } // 79cef6: je 0x79d17e
        pc = 0x79cefc; continue;
      case 0x79cefc:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79cefc: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 79cefe: mov eax, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 79cf03: mov eax, dword ptr [eax + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79cf06: test eax, eax
        if (R.zf) { pc = 0x79d17e; continue; } // 79cf08: je 0x79d17e
        pc = 0x79cf0e; continue;
      case 0x79cf0e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x42) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79cf0e: mov al, byte ptr [eax + 0x42]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 79cf11: cmp al, 4
        if (R.zf) { pc = 0x79d17e; continue; } // 79cf13: je 0x79d17e
        pc = 0x79cf19; continue;
      case 0x79cf19:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 79cf19: cmp al, 2
        if (R.zf) { pc = 0x79d17e; continue; } // 79cf1b: je 0x79d17e
        pc = 0x79cf21; continue;
      case 0x79cf21:
        R.push((R.ecx >>> 0)); // 79cf21: push ecx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 79cf22: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cf27: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79cf2a: test eax, eax
        if (R.zf) { pc = 0x79d17e; continue; } // 79cf2c: je 0x79d17e
        pc = 0x79cf32; continue;
      case 0x79cf32:
        R.eax = (R.m.u32(((R.esi + 0x5d) | 0) >>> 0)) | 0; // 79cf32: mov eax, dword ptr [esi + 0x5d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79cf35: test eax, eax
        if (R.zf) { pc = 0x79cf3d; continue; } // 79cf37: je 0x79cf3d
        pc = 0x79cf39; continue;
      case 0x79cf39:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79cf39: mov eax, dword ptr [eax]
        pc = 0x79cf4c; continue; // 79cf3b: jmp 0x79cf4c
      case 0x79cf3d:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 79cf3d: mov ecx, dword ptr [0xae2350]
        R.push((R.ecx >>> 0)); // 79cf43: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79cf44: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79cf49: add esp, 4
        pc = 0x79cf4c; continue;
      case 0x79cf4c:
        R.edx = ((R.eax >>> 0)) | 0; // 79cf4c: mov edx, eax
        R.push((R.ebp >>> 0)); // 79cf4e: push ebp
        R.edx = (R.shl((R.edx >>> 0), 0x7, 32)) | 0; // 79cf4f: shl edx, 7
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 79cf52: add edx, eax
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 79cf54: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.m.u16(((R.eax + R.edx * 2 + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 79cf57: movsx ecx, word ptr [eax + edx*2 + 0x10]
        R.edx = (((R.eax + R.edx * 2) | 0)) | 0; // 79cf5c: lea edx, [eax + edx*2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 79cf5f: test ecx, ecx
        if (R.cLE) { pc = 0x79cf94; continue; } // 79cf61: jle 0x79cf94
        pc = 0x79cf63; continue;
      case 0x79cf63:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 79cf63: mov ebp, dword ptr [esp + 0x10]
        R.eax = (((R.edx + 0x12) | 0)) | 0; // 79cf67: lea eax, [edx + 0x12]
        pc = 0x79cf6a; continue;
      case 0x79cf6a:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 79cf6a: test bl, bl
        if (!R.zf) { pc = 0x79cf8a; continue; } // 79cf6c: jne 0x79cf8a
        pc = 0x79cf6e; continue;
      case 0x79cf6e:
        R.ebp = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 79cf6e: mov ebp, dword ptr [eax + 0xc]
        R.sub((R.ebp >>> 0), R.m.u32(((R.esi) | 0) >>> 0), 32); // 79cf71: cmp ebp, dword ptr [esi]
        if (!R.zf) { pc = 0x79cf86; continue; } // 79cf73: jne 0x79cf86
        pc = 0x79cf75; continue;
      case 0x79cf75:
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79cf75: mov ebp, dword ptr [eax]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 79cf77: mov bl, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 79cf79: mov dword ptr [esp + 0x14], ebp
        R.ebp = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 79cf7d: mov ebp, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 79cf80: mov dword ptr [esp + 0x10], ebp
        pc = 0x79cf8a; continue; // 79cf84: jmp 0x79cf8a
      case 0x79cf86:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 79cf86: mov ebp, dword ptr [esp + 0x10]
        pc = 0x79cf8a; continue;
      case 0x79cf8a:
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 79cf8a: add eax, 0x10
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 79cf8d: dec ecx
        if (!R.zf) { pc = 0x79cf6a; continue; } // 79cf8e: jne 0x79cf6a
        pc = 0x79cf90; continue;
      case 0x79cf90:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 79cf90: test bl, bl
        if (!R.zf) { pc = 0x79cfa0; continue; } // 79cf92: jne 0x79cfa0
        pc = 0x79cf94; continue;
      case 0x79cf94:
        R.esi = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 79cf94: mov esi, dword ptr [edx + 8]
        R.ebp = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 79cf97: mov ebp, dword ptr [edx + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 79cf9a: mov dword ptr [esp + 0x14], esi
        pc = 0x79cfa4; continue; // 79cf9e: jmp 0x79cfa4
      case 0x79cfa0:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 79cfa0: mov esi, dword ptr [esp + 0x14]
        pc = 0x79cfa4; continue;
      case 0x79cfa4:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 79cfa4: xor ebx, ebx
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 79cfa6: cmp ebp, ebx
        if (R.cLE) { pc = 0x79d16f; continue; } // 79cfa8: jle 0x79d16f
        pc = 0x79cfae; continue;
      case 0x79cfae:
        R.eax = (((R.esi * 8) | 0)) | 0; // 79cfae: lea eax, [esi*8]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 79cfb5: mov dword ptr [esp + 0x10], ebp
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 79cfb9: sub eax, esi
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 79cfbb: lea ecx, [eax + eax*2]
        R.esi = (((R.esi + R.ecx * 2) | 0)) | 0; // 79cfbe: lea esi, [esi + ecx*2]
        pc = 0x79cfc1; continue;
      case 0x79cfc1:
        R.edx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79cfc1: mov edx, dword ptr [0xae23e8]
        R.ecx = (((R.esi + R.edx) | 0)) | 0; // 79cfc7: lea ecx, [esi + edx]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 79cfca: cmp ecx, ebx
        if (!R.zf) { pc = 0x79d02f; continue; } // 79cfcc: jne 0x79d02f
        pc = 0x79cfce; continue;
      case 0x79cfce:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 79cfce: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 79cfd2: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 79cfd9: push eax
        R.push((R.ecx >>> 0)); // 79cfda: push ecx
        R.push((R.ebx >>> 0)); // 79cfdb: push ebx
        R.push((R.ebx >>> 0)); // 79cfdc: push ebx
        R.push(0xa6a22c); // 79cfdd: push 0xa6a22c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 79cfe2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 79cfe7: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 79cfea: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 79cfee: lea eax, [esp + 0x118]
        R.push(0xa61); // 79cff5: push 0xa61
        R.push((R.edx >>> 0)); // 79cffa: push edx
        R.push((R.eax >>> 0)); // 79cffb: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 79cffc: call 0x90d130
        R.push((R.eax >>> 0)); // 79d001: push eax
        R.push(0x9870e8); // 79d002: push 0x9870e8
        R.push(0xae24d0); // 79d007: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 79d00c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 79d011: push ebx
        R.push(0xae24d0); // 79d012: push 0xae24d0
        R.push(0x9870e0); // 79d017: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 79d01c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 79d021: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 79d024: mov dword ptr [0xb67a34], ebx
        pc = 0x79d124; continue; // 79d02a: jmp 0x79d124
      case 0x79d02f:
        R.edx = (((R.m.u16(((R.ecx + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 79d02f: movsx edx, word ptr [ecx + 0xc]
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 79d033: movsx eax, word ptr [0xae2c90]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 79d03a: sub edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xae2c92) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79d03c: mov al, byte ptr [0xae2c92]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 79d041: test edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79d043: mov dl, byte ptr [ecx + 0xe]
        if (R.cLE) { pc = 0x79d04e; continue; } // 79d046: jle 0x79d04e
        pc = 0x79d048; continue;
      case 0x79d048:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 79d048: sub al, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 79d04a: dec al
        pc = 0x79d050; continue; // 79d04c: jmp 0x79d050
      case 0x79d04e:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 79d04e: sub al, dl
        pc = 0x79d050; continue;
      case 0x79d050:
        R.sub(((R.eax >>> 0) & 0xff), 0x2d, 8); // 79d050: cmp al, 0x2d
        if (R.cLE) { pc = 0x79d059; continue; } // 79d052: jle 0x79d059
        pc = 0x79d054; continue;
      case 0x79d054:
        R.eax = (R.m.u32(((R.ecx + 0x16) | 0) >>> 0)) | 0; // 79d054: mov eax, dword ptr [ecx + 0x16]
        pc = 0x79d07d; continue; // 79d057: jmp 0x79d07d
      case 0x79d059:
        R.sub(((R.eax >>> 0) & 0xff), 0x28, 8); // 79d059: cmp al, 0x28
        if (R.cLE) { pc = 0x79d124; continue; } // 79d05b: jle 0x79d124
        pc = 0x79d061; continue;
      case 0x79d061:
        R.push(0x3); // 79d061: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79d063: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79d068: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79d06b: test eax, eax
        if (!R.zf) { pc = 0x79d124; continue; } // 79d06d: jne 0x79d124
        pc = 0x79d073; continue;
      case 0x79d073:
        R.edx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79d073: mov edx, dword ptr [0xae23e8]
        R.eax = (R.m.u32(((R.esi + R.edx + 0x16) | 0) >>> 0)) | 0; // 79d079: mov eax, dword ptr [esi + edx + 0x16]
        pc = 0x79d07d; continue;
      case 0x79d07d:
        R.push((R.eax >>> 0)); // 79d07d: push eax
        R.call(0x539c60, { n: 0, thisEcx: false, calleeClean: false }); // 79d07e: call 0x539c60
        R.ecx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79d083: mov ecx, dword ptr [0xae23e8]
        R.m.w32(((R.esi + R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 79d089: mov dword ptr [esi + ecx + 4], eax
        R.edx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79d08d: mov edx, dword ptr [0xae23e8]
        R.eax = (R.m.u32(((R.esi + R.edx + 0x16) | 0) >>> 0)) | 0; // 79d093: mov eax, dword ptr [esi + edx + 0x16]
        R.push((R.eax >>> 0)); // 79d097: push eax
        R.call(0x539c60, { n: 0, thisEcx: false, calleeClean: false }); // 79d098: call 0x539c60
        R.ecx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79d09d: mov ecx, dword ptr [0xae23e8]
        R.push(0xa); // 79d0a3: push 0xa
        R.m.w32(((R.esi + R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 79d0a5: mov dword ptr [esi + ecx + 8], eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79d0a9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 79d0ae: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79d0b1: test eax, eax
        if (R.zf) { pc = 0x79d0cd; continue; } // 79d0b3: je 0x79d0cd
        pc = 0x79d0b5; continue;
      case 0x79d0b5:
        R.push(0x10); // 79d0b5: push 0x10
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79d0b7: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79d0bc: mov edx, dword ptr [0xae23e8]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79d0c2: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 79d0c5: add al, 5
        R.m.w8(((R.esi + R.edx + 0x25) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79d0c7: mov byte ptr [esi + edx + 0x25], al
        pc = 0x79d0ed; continue; // 79d0cb: jmp 0x79d0ed
      case 0x79d0cd:
        R.push(0xb); // 79d0cd: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79d0cf: call 0x90cfc0
        R.push(0xb); // 79d0d4: push 0xb
        R.ebx = ((R.eax >>> 0)) | 0; // 79d0d6: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79d0d8: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 79d0dd: add bl, al
        R.eax = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79d0df: mov eax, dword ptr [0xae23e8]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 79d0e4: add esp, 8
        R.m.w8(((R.esi + R.eax + 0x25) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79d0e7: mov byte ptr [esi + eax + 0x25], bl
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 79d0eb: xor ebx, ebx
        pc = 0x79d0ed; continue;
      case 0x79d0ed:
        R.push(0x5); // 79d0ed: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79d0ef: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79d0f4: mov cx, word ptr [0xae2c92]
        R.edx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79d0fb: mov edx, dword ptr [0xae23e8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), 0x1b, 16)) & 0xffff) << 0)) | 0; // 79d101: sub cx, 0x1b
        R.push(0x154); // 79d105: push 0x154
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 79d10a: add eax, ecx
        R.m.w16(((R.esi + R.edx + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79d10c: mov word ptr [esi + edx + 0xe], ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79d111: call 0x90cfc0
        R.ecx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79d116: mov ecx, dword ptr [0xae23e8]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 79d11c: add esp, 8
        R.m.w16(((R.esi + R.ecx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79d11f: mov word ptr [esi + ecx + 0xc], ax
        pc = 0x79d124; continue;
      case 0x79d124:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 79d124: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), 0x2b, 32)) | 0; // 79d128: add esi, 0x2b
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 79d12b: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 79d12c: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x79cfc1; continue; } // 79d130: jne 0x79cfc1
        pc = 0x79d136; continue;
      case 0x79d136:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 79d136: mov esi, dword ptr [esp + 0x14]
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 79d13a: cmp ebp, ebx
        if (R.cLE) { pc = 0x79d16f; continue; } // 79d13c: jle 0x79d16f
        pc = 0x79d13e; continue;
      case 0x79d13e:
        R.eax = ((R.esi >>> 0)) | 0; // 79d13e: mov eax, esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 79d140: mov ecx, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 79d142: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 79d145: add eax, esi
        pc = 0x79d147; continue;
      case 0x79d147:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 79d147: mov edx, dword ptr [edi]
        R.eax = (R.add((R.eax >>> 0), 0x11, 32)) | 0; // 79d149: add eax, 0x11
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 79d14c: dec ecx
        R.m.w8(((R.eax + R.edx + -0x2) | 0) >>> 0, 0x0); // 79d14d: mov byte ptr [eax + edx - 2], 0
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 79d152: mov edx, dword ptr [edi]
        R.m.w16(((R.eax + R.edx + -0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79d154: mov word ptr [eax + edx - 9], bx
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 79d159: mov edx, dword ptr [edi]
        R.m.w16(((R.eax + R.edx + -0x7) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79d15b: mov word ptr [eax + edx - 7], bx
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 79d160: mov edx, dword ptr [edi]
        R.m.w16(((R.eax + R.edx + -0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79d162: mov word ptr [eax + edx - 5], bx
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 79d167: mov edx, dword ptr [edi]
        R.m.w32(((R.eax + R.edx + -0xd) | 0) >>> 0, (R.ebx >>> 0)); // 79d169: mov dword ptr [eax + edx - 0xd], ebx
        if (!R.zf) { pc = 0x79d147; continue; } // 79d16d: jne 0x79d147
        pc = 0x79d16f; continue;
      case 0x79d16f:
        R.ebp = (R.pop()) | 0; // 79d16f: pop ebp
        R.edi = (R.pop()) | 0; // 79d170: pop edi
        R.esi = (R.pop()) | 0; // 79d171: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 79d172: mov al, 1
        R.ebx = (R.pop()) | 0; // 79d174: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 79d175: add esp, 0x208
        return R.ret(1); // 79d17b: ret 4
      case 0x79d17e:
        R.edi = (R.pop()) | 0; // 79d17e: pop edi
        R.esi = (R.pop()) | 0; // 79d17f: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 79d180: xor al, al
        R.ebx = (R.pop()) | 0; // 79d182: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 79d183: add esp, 0x208
        return R.ret(1); // 79d189: ret 4
      default: throw new Error(`f_79cee0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
