// 0x58cf70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48dd70=2, 58dea0=3tc, 58e190=1tc, 5c6710=1tc, 5e8290=9, 76d940=1c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58cf70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58cf70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58cf70:
        R.esp = (R.sub((R.esp >>> 0), 0x220, 32)) | 0; // 58cf70: sub esp, 0x220
        R.push((R.ebx >>> 0)); // 58cf76: push ebx
        R.push((R.ebp >>> 0)); // 58cf77: push ebp
        R.push((R.esi >>> 0)); // 58cf78: push esi
        R.push((R.edi >>> 0)); // 58cf79: push edi
        R.edi = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 58cf7a: mov edi, dword ptr [esp + 0x234]
        R.ebp = ((R.ecx >>> 0)) | 0; // 58cf81: mov ebp, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 58cf83: mov dword ptr [esp + 0x24], 0
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x3ff00000); // 58cf8b: mov dword ptr [esp + 0x28], 0x3ff00000
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 58cf93: mov eax, dword ptr [edi + 0x1c]
        R.esi = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 58cf96: mov esi, dword ptr [edi + 0x20]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 58cf99: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 58cf9d: mov dword ptr [esp + 0x14], 0
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 58cfa5: mov eax, dword ptr [eax + 0x53]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 58cfa8: mov dword ptr [esp + 0x18], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58cfb0: test eax, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 58cfb2: mov dword ptr [esp + 0x2c], esi
        if (R.zf) { pc = 0x58d436; continue; } // 58cfb6: je 0x58d436
        pc = 0x58cfbc; continue;
      case 0x58cfbc:
        R.edx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 58cfbc: mov edx, dword ptr [eax + 0x71]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 58cfbf: test edx, edx
        if (R.zf) { pc = 0x58d436; continue; } // 58cfc1: je 0x58d436
        pc = 0x58cfc7; continue;
      case 0x58cfc7:
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 58cfc7: mov ecx, dword ptr [esi + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 58cfca: test ecx, ecx
        if (R.zf) { pc = 0x58d436; continue; } // 58cfcc: je 0x58d436
        pc = 0x58cfd2; continue;
      case 0x58cfd2:
        R.ecx = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 58cfd2: mov ecx, dword ptr [ecx + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 58cfd5: test ecx, ecx
        if (R.zf) { pc = 0x58d436; continue; } // 58cfd7: je 0x58d436
        pc = 0x58cfdd; continue;
      case 0x58cfdd:
        R.ebx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 58cfdd: mov ebx, dword ptr [edi + 0x14]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 58cfe0: test ebx, ebx
        if (R.zf) { pc = 0x58d436; continue; } // 58cfe2: je 0x58d436
        pc = 0x58cfe8; continue;
      case 0x58cfe8:
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 58cfe8: cmp edx, ecx
        if (!R.zf) { pc = 0x58d000; continue; } // 58cfea: jne 0x58d000
        pc = 0x58cfec; continue;
      case 0x58cfec:
        R.ecx = (R.m.u32(((R.edx + 0xbe) | 0) >>> 0)) | 0; // 58cfec: mov ecx, dword ptr [edx + 0xbe]
        R.edx = (R.m.u32(((R.edx + 0xc2) | 0) >>> 0)) | 0; // 58cff2: mov edx, dword ptr [edx + 0xc2]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 58cff8: mov dword ptr [esp + 0x24], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 58cffc: mov dword ptr [esp + 0x28], edx
        pc = 0x58d000; continue;
      case 0x58d000:
        R.push((R.eax >>> 0)); // 58d000: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 58d001: mov ecx, ebp
        R.call(0x58e190, { n: 1, thisEcx: true, calleeClean: true }); // 58d003: call 0x58e190
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 58d008: mov bl, al
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 58d00a: mov eax, dword ptr [esi + 0x53]
        R.push((R.eax >>> 0)); // 58d00d: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 58d00e: mov ecx, ebp
        R.call(0x58e190, { n: 1, thisEcx: true, calleeClean: true }); // 58d010: call 0x58e190
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 58d015: movsx ecx, bl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 58d018: movsx edx, al
        R.esi = (((R.ecx + -0x1) | 0)) | 0; // 58d01b: lea esi, [ecx - 1]
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 58d01e: cmp esi, edx
        if (R.cLE) { pc = 0x58d029; continue; } // 58d020: jle 0x58d029
        pc = 0x58d022; continue;
      case 0x58d022:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x2); // 58d022: mov byte ptr [esp + 0x13], 2
        pc = 0x58d048; continue; // 58d027: jmp 0x58d048
      case 0x58d029:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 58d029: dec edx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 58d02a: cmp edx, ecx
        if (R.cLE) { pc = 0x58d035; continue; } // 58d02c: jle 0x58d035
        pc = 0x58d02e; continue;
      case 0x58d02e:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xfe); // 58d02e: mov byte ptr [esp + 0x13], 0xfe
        pc = 0x58d048; continue; // 58d033: jmp 0x58d048
      case 0x58d035:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 58d035: cmp al, bl
        if (!R.cL) { pc = 0x58d040; continue; } // 58d037: jge 0x58d040
        pc = 0x58d039; continue;
      case 0x58d039:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 58d039: mov byte ptr [esp + 0x13], 1
        pc = 0x58d048; continue; // 58d03e: jmp 0x58d048
      case 0x58d040:
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 58d040: setle al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 58d043: dec eax
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 58d044: mov byte ptr [esp + 0x13], al
        pc = 0x58d048; continue;
      case 0x58d048:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58d048: mov cl, byte ptr [edi + 0x47]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 58d04b: cmp cl, 0xff
        if (!R.zf) { pc = 0x58d059; continue; } // 58d04e: jne 0x58d059
        pc = 0x58d050; continue;
      case 0x58d050:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58d050: mov al, byte ptr [edi + 0x43]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 58d053: mov byte ptr [esp + 0x12], al
        pc = 0x58d05f; continue; // 58d057: jmp 0x58d05f
      case 0x58d059:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 58d059: mov byte ptr [esp + 0x12], cl
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 58d05d: mov al, cl
        pc = 0x58d05f; continue;
      case 0x58d05f:
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 58d05f: cmp cl, 0xff
        if (!R.zf) { pc = 0x58d069; continue; } // 58d062: jne 0x58d069
        pc = 0x58d064; continue;
      case 0x58d064:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58d064: mov bl, byte ptr [edi + 0x44]
        pc = 0x58d06c; continue; // 58d067: jmp 0x58d06c
      case 0x58d069:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58d069: mov bl, byte ptr [edi + 0x48]
        pc = 0x58d06c; continue;
      case 0x58d06c:
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 58d06c: mov ecx, dword ptr [edi + 0x14]
        R.esi = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 58d06f: mov esi, dword ptr [0x9cf79c]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 58d075: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 58d077: cmp edx, esi
        if (!R.zf) { pc = 0x58d083; continue; } // 58d079: jne 0x58d083
        pc = 0x58d07b; continue;
      case 0x58d07b:
        R.fpush(1.5); // 58d07b: fld qword ptr [0x968940]
        pc = 0x58d0dd; continue; // 58d081: jmp 0x58d0dd
      case 0x58d083:
        R.push(0x0); // 58d083: push 0
        R.push((R.ecx >>> 0)); // 58d085: push ecx
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 58d086: call 0x48dd70
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58d08b: add esp, 8
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 58d08e: test al, al
        if (!R.zf) { pc = 0x58d09a; continue; } // 58d090: jne 0x58d09a
        pc = 0x58d092; continue;
      case 0x58d092:
        R.fpush(1.25); // 58d092: fld qword ptr [0x968928]
        pc = 0x58d0d9; continue; // 58d098: jmp 0x58d0d9
      case 0x58d09a:
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 58d09a: mov eax, dword ptr [edi + 0x14]
        R.ecx = (R.m.u32(((R.eax + 0x59) | 0) >>> 0)) | 0; // 58d09d: mov ecx, dword ptr [eax + 0x59]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 58d0a0: test ecx, ecx
        if (R.zf) { pc = 0x58d110; continue; } // 58d0a2: je 0x58d110
        pc = 0x58d0a4; continue;
      case 0x58d0a4:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 58d0a4: mov ecx, dword ptr [0xb74318]
        R.push((R.eax >>> 0)); // 58d0aa: push eax
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 58d0ab: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58d0b0: test eax, eax
        if (R.zf) { pc = 0x58d110; continue; } // 58d0b2: je 0x58d110
        pc = 0x58d0b4; continue;
      case 0x58d0b4:
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 58d0b4: mov eax, dword ptr [edi + 0x14]
        R.ecx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 58d0b7: mov ecx, dword ptr [0x9cf79c]
        R.fpush(1.25); // 58d0bd: fld qword ptr [0x968928]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58d0c3: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 58d0c5: cmp eax, ecx
        if (R.zf) { pc = 0x58d0d9; continue; } // 58d0c7: je 0x58d0d9
        pc = 0x58d0c9; continue;
      case 0x58d0c9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a4) | 0) >>> 0), 32); // 58d0c9: cmp eax, dword ptr [0x9cf7a4]
        if (R.zf) { pc = 0x58d0d9; continue; } // 58d0cf: je 0x58d0d9
        pc = 0x58d0d1; continue;
      case 0x58d0d1:
        R.fpop(); // 58d0d1: fstp st(0)
        pc = 0x58d0d3; continue;
      case 0x58d0d3:
        R.fpush(1.1); // 58d0d3: fld qword ptr [0x9689c0]
        pc = 0x58d0d9; continue;
      case 0x58d0d9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58d0d9: mov al, byte ptr [esp + 0x12]
        pc = 0x58d0dd; continue;
      case 0x58d0dd:
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 58d0dd: movsx ecx, byte ptr [esp + 0x13]
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 58d0e2: add ecx, 2
        R.sub((R.ecx >>> 0), 0x4, 32); // 58d0e5: cmp ecx, 4
        if (!R.cBE) { pc = 0x58d29d; continue; } // 58d0e8: ja 0x58d29d
        pc = 0x58d0ee; continue;
      case 0x58d0ee:
        pc = [0x58d239, 0x58d25f, 0x58d223, 0x58d1e7, 0x58d0f5][R.ecx >>> 0]; continue; // 58d0ee: jmp dword ptr [ecx*4 + 0x58d444]
      case 0x58d0f5:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 58d0f5: cmp al, bl
        if (R.cLE) { pc = 0x58d1c7; continue; } // 58d0f7: jle 0x58d1c7
        pc = 0x58d0fd; continue;
      case 0x58d0fd:
        R.fpush(1.0); // 58d0fd: fld dword ptr [0x968e70]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x3f800000); // 58d103: mov dword ptr [esp + 0x14], 0x3f800000
        pc = 0x58d2a1; continue; // 58d10b: jmp 0x58d2a1
      case 0x58d110:
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 58d110: mov ecx, dword ptr [edi + 0x14]
        R.push(0x0); // 58d113: push 0
        R.push((R.ecx >>> 0)); // 58d115: push ecx
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 58d116: call 0x48dd70
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58d11b: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 58d11e: cmp al, 1
        if (R.zf) { pc = 0x58d0d3; continue; } // 58d120: je 0x58d0d3
        pc = 0x58d122; continue;
      case 0x58d122:
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 58d122: mov eax, dword ptr [edi + 0x14]
        R.ecx = (R.m.u32(((R.eax + 0x59) | 0) >>> 0)) | 0; // 58d125: mov ecx, dword ptr [eax + 0x59]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 58d128: test ecx, ecx
        if (!R.zf) { pc = 0x58d13c; continue; } // 58d12a: jne 0x58d13c
        pc = 0x58d12c; continue;
      case 0x58d12c:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 58d12c: mov ecx, dword ptr [0xb74318]
        R.push((R.eax >>> 0)); // 58d132: push eax
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 58d133: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58d138: test eax, eax
        if (!R.zf) { pc = 0x58d0d3; continue; } // 58d13a: jne 0x58d0d3
        pc = 0x58d13c; continue;
      case 0x58d13c:
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 58d13c: mov edx, dword ptr [edi + 0x14]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 58d13f: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 58d145: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 58d146: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58d14b: test eax, eax
        if (R.zf) { pc = 0x58d157; continue; } // 58d14d: je 0x58d157
        pc = 0x58d14f; continue;
      case 0x58d14f:
        R.fpush(1.0); // 58d14f: fld qword ptr [0x967890]
        pc = 0x58d0d9; continue; // 58d155: jmp 0x58d0d9
      case 0x58d157:
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 58d157: lea eax, [esp + 0x30]
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 58d15b: lea ecx, [esp + 0x130]
        R.push((R.eax >>> 0)); // 58d162: push eax
        R.push((R.ecx >>> 0)); // 58d163: push ecx
        R.push(0x0); // 58d164: push 0
        R.push(0x0); // 58d166: push 0
        R.push(0x9c74f4); // 58d168: push 0x9c74f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58d16d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58d172: add esp, 0x14
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 58d175: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 58d179: lea eax, [esp + 0x130]
        R.push(0xde); // 58d180: push 0xde
        R.push((R.edx >>> 0)); // 58d185: push edx
        R.push((R.eax >>> 0)); // 58d186: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58d187: call 0x90d130
        R.push((R.eax >>> 0)); // 58d18c: push eax
        R.push(0x9870e8); // 58d18d: push 0x9870e8
        R.push(0xae24d0); // 58d192: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 58d197: call 0x944c9f
        R.push(0x0); // 58d19c: push 0
        R.push(0xae24d0); // 58d19e: push 0xae24d0
        R.push(0x9870e0); // 58d1a3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 58d1a8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 58d1ad: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 58d1b0: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 58d1ba: pop edi
        R.esi = (R.pop()) | 0; // 58d1bb: pop esi
        R.ebp = (R.pop()) | 0; // 58d1bc: pop ebp
        R.ebx = (R.pop()) | 0; // 58d1bd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 58d1be: add esp, 0x220
        return R.ret(1); // 58d1c4: ret 4
      case 0x58d1c7:
        if (!R.zf) { pc = 0x58d1d4; continue; } // 58d1c7: jne 0x58d1d4
        pc = 0x58d1c9; continue;
      case 0x58d1c9:
        R.fpush(2.0); // 58d1c9: fld dword ptr [0x9689a8]
        pc = 0x58d2a1; continue; // 58d1cf: jmp 0x58d2a1
      case 0x58d1d4:
        R.fpush(3.0); // 58d1d4: fld dword ptr [0x969584]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xbf800000); // 58d1da: mov dword ptr [esp + 0x14], 0xbf800000
        pc = 0x58d2a1; continue; // 58d1e2: jmp 0x58d2a1
      case 0x58d1e7:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 58d1e7: cmp al, bl
        if (R.cLE) { pc = 0x58d1fe; continue; } // 58d1e9: jle 0x58d1fe
        pc = 0x58d1eb; continue;
      case 0x58d1eb:
        R.fpush(0.10000000149011612); // 58d1eb: fld dword ptr [0x96a340]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x3ff33333); // 58d1f1: mov dword ptr [esp + 0x14], 0x3ff33333
        pc = 0x58d2a1; continue; // 58d1f9: jmp 0x58d2a1
      case 0x58d1fe:
        if (!R.zf) { pc = 0x58d213; continue; } // 58d1fe: jne 0x58d213
        pc = 0x58d200; continue;
      case 0x58d200:
        R.fpush(1.100000023841858); // 58d200: fld dword ptr [0x96a33c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x3f666666); // 58d206: mov dword ptr [esp + 0x14], 0x3f666666
        pc = 0x58d2a1; continue; // 58d20e: jmp 0x58d2a1
      case 0x58d213:
        R.fpush(2.0999999046325684); // 58d213: fld dword ptr [0x96a338]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xbdcccccd); // 58d219: mov dword ptr [esp + 0x14], 0xbdcccccd
        pc = 0x58d2a1; continue; // 58d221: jmp 0x58d2a1
      case 0x58d223:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 58d223: cmp al, bl
        if (!R.cLE) { pc = 0x58d295; continue; } // 58d225: jg 0x58d295
        pc = 0x58d227; continue;
      case 0x58d227:
        if (!R.zf) { pc = 0x58d1c9; continue; } // 58d227: jne 0x58d1c9
        pc = 0x58d229; continue;
      case 0x58d229:
        R.fpush(1.0); // 58d229: fld dword ptr [0x968e70]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x3f800000); // 58d22f: mov dword ptr [esp + 0x14], 0x3f800000
        pc = 0x58d2a1; continue; // 58d237: jmp 0x58d2a1
      case 0x58d239:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 58d239: cmp al, bl
        if (!R.cL) { pc = 0x58d24d; continue; } // 58d23b: jge 0x58d24d
        pc = 0x58d23d; continue;
      case 0x58d23d:
        R.fpush(1.0); // 58d23d: fld dword ptr [0x968e70]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x3f800000); // 58d243: mov dword ptr [esp + 0x14], 0x3f800000
        pc = 0x58d2a1; continue; // 58d24b: jmp 0x58d2a1
      case 0x58d24d:
        if (R.zf) { pc = 0x58d295; continue; } // 58d24d: je 0x58d295
        pc = 0x58d24f; continue;
      case 0x58d24f:
        R.fpush(-1.0); // 58d24f: fld dword ptr [0x96a334]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x40400000); // 58d255: mov dword ptr [esp + 0x14], 0x40400000
        pc = 0x58d2a1; continue; // 58d25d: jmp 0x58d2a1
      case 0x58d25f:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 58d25f: cmp al, bl
        if (!R.cL) { pc = 0x58d273; continue; } // 58d261: jge 0x58d273
        pc = 0x58d263; continue;
      case 0x58d263:
        R.fpush(1.899999976158142); // 58d263: fld dword ptr [0x96a330]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x3dcccccd); // 58d269: mov dword ptr [esp + 0x14], 0x3dcccccd
        pc = 0x58d2a1; continue; // 58d271: jmp 0x58d2a1
      case 0x58d273:
        if (!R.zf) { pc = 0x58d285; continue; } // 58d273: jne 0x58d285
        pc = 0x58d275; continue;
      case 0x58d275:
        R.fpush(0.8999999761581421); // 58d275: fld dword ptr [0x96a32c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x3f8ccccd); // 58d27b: mov dword ptr [esp + 0x14], 0x3f8ccccd
        pc = 0x58d2a1; continue; // 58d283: jmp 0x58d2a1
      case 0x58d285:
        R.fpush(-0.10000000149011612); // 58d285: fld dword ptr [0x96a328]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x40066666); // 58d28b: mov dword ptr [esp + 0x14], 0x40066666
        pc = 0x58d2a1; continue; // 58d293: jmp 0x58d2a1
      case 0x58d295:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x40000000); // 58d295: mov dword ptr [esp + 0x14], 0x40000000
        pc = 0x58d29d; continue;
      case 0x58d29d:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 58d29d: fld dword ptr [esp + 0x18]
        pc = 0x58d2a1; continue;
      case 0x58d2a1:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 58d2a1: cmp al, 5
        if (R.cLE) { pc = 0x58d2ae; continue; } // 58d2a3: jle 0x58d2ae
        pc = 0x58d2a5; continue;
      case 0x58d2a5:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x5); // 58d2a5: mov byte ptr [esp + 0x12], 5
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58d2aa: mov al, byte ptr [esp + 0x12]
        pc = 0x58d2ae; continue;
      case 0x58d2ae:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 58d2ae: cmp bl, 5
        if (R.cLE) { pc = 0x58d2b5; continue; } // 58d2b1: jle 0x58d2b5
        pc = 0x58d2b3; continue;
      case 0x58d2b3:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 58d2b3: mov bl, 5
        pc = 0x58d2b5; continue;
      case 0x58d2b5:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 58d2b5: movsx ecx, al
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 58d2b8: mov dword ptr [esp + 0x1c], ecx
        R.eax = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 58d2bc: mov eax, dword ptr [edi + 0x18]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 58d2bf: fild dword ptr [esp + 0x1c]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 58d2c3: movsx edx, bl
        R.st[0] = R.st[0] * 0.2; // 58d2c6: fmul qword ptr [0x968918]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 58d2cc: mov dword ptr [esp + 0x1c], edx
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x14) | 0)); // 58d2d0: fmul dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58d2d4: test eax, eax
        R.st[0] = R.st[0] * 0.3; // 58d2d6: fmul qword ptr [0x968e80]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x14) | 0)); // 58d2dc: fadd dword ptr [esp + 0x14]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 58d2e0: fstp dword ptr [esp + 0x14]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 58d2e4: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.2; // 58d2e8: fmul qword ptr [0x968918]
        R.fpush(R.st[1]); // 58d2ee: fld st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 58d2f0: fmulp st(1)
        R.st[0] = R.st[0] * 0.3; // 58d2f2: fmul qword ptr [0x968e80]
        R.st[0] = R.st[0] + R.st[1]; // 58d2f8: fadd st(1)
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 58d2fa: fstp dword ptr [esp + 0x18]
        R.fpop(); // 58d2fe: fstp st(0)
        if (R.zf) { pc = 0x58d323; continue; } // 58d300: je 0x58d323
        pc = 0x58d302; continue;
      case 0x58d302:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 58d302: mov eax, dword ptr [eax + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58d305: test eax, eax
        if (R.zf) { pc = 0x58d323; continue; } // 58d307: je 0x58d323
        pc = 0x58d309; continue;
      case 0x58d309:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 58d309: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.eax + 0x1f) | 0) >>> 0)) | 0; // 58d30d: mov eax, dword ptr [eax + 0x1f]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x53) | 0) >>> 0), 32); // 58d310: cmp eax, dword ptr [ecx + 0x53]
        if (!R.zf) { pc = 0x58d323; continue; } // 58d313: jne 0x58d323
        pc = 0x58d315; continue;
      case 0x58d315:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 58d315: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + 0.30000001192092896; // 58d319: fadd dword ptr [0x96a324]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 58d31f: fstp dword ptr [esp + 0x18]
        pc = 0x58d323; continue;
      case 0x58d323:
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 58d323: fmul qword ptr [esp + 0x24]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); // 58d327: fst dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x14) | 0)); // 58d32b: fmul dword ptr [esp + 0x14]
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 58d32f: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 58d333: fmul dword ptr [esp + 0x18]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 58d337: fstp dword ptr [esp + 0x18]
        R.fcom(R.st[0], 0.0); // 58d33b: fcom dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 58d341: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 58d343: test ah, 1
        if (R.zf) { pc = 0x58d350; continue; } // 58d346: je 0x58d350
        pc = 0x58d348; continue;
      case 0x58d348:
        R.fpop(); // 58d348: fstp st(0)
        R.fpush(0.0); // 58d34a: fld dword ptr [0x968970]
        pc = 0x58d350; continue;
      case 0x58d350:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 58d350: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 58d354: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 58d35a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 58d35c: test ah, 1
        if (R.zf) { pc = 0x58d369; continue; } // 58d35f: je 0x58d369
        pc = 0x58d361; continue;
      case 0x58d361:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 58d361: mov dword ptr [esp + 0x18], 0
        pc = 0x58d369; continue;
      case 0x58d369:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 58d369: mov edx, dword ptr [esp + 0x20]
        R.esi = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 58d36d: mov esi, dword ptr [edx + 0x53]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x8e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58d370: mov dx, word ptr [esi + 0x8e]
        R.sub(((R.edx >>> 0) & 0xffff), 0xdac, 16); // 58d377: cmp dx, 0xdac
        if (!R.cL) { pc = 0x58d393; continue; } // 58d37c: jge 0x58d393
        pc = 0x58d37e; continue;
      case 0x58d37e:
        R.fcom(R.st[0], 3.0); // 58d37e: fcom dword ptr [0x969584]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 58d384: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 58d386: test ah, 0x41
        if (!R.zf) { pc = 0x58d393; continue; } // 58d389: jne 0x58d393
        pc = 0x58d38b; continue;
      case 0x58d38b:
        R.fpop(); // 58d38b: fstp st(0)
        R.fpush(3.0); // 58d38d: fld dword ptr [0x969584]
        pc = 0x58d393; continue;
      case 0x58d393:
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 58d393: mov ebx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 58d397: mov eax, dword ptr [ebx + 0x53]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x8e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58d39a: mov cx, word ptr [eax + 0x8e]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xdac, 16); // 58d3a1: cmp cx, 0xdac
        if (!R.cL) { pc = 0x58d3dd; continue; } // 58d3a6: jge 0x58d3dd
        pc = 0x58d3a8; continue;
      case 0x58d3a8:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 58d3a8: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 3.0); R.fpop(); // 58d3ac: fcomp dword ptr [0x969584]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 58d3b2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 58d3b4: test ah, 0x41
        if (!R.zf) { pc = 0x58d3c1; continue; } // 58d3b7: jne 0x58d3c1
        pc = 0x58d3b9; continue;
      case 0x58d3b9:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x40400000); // 58d3b9: mov dword ptr [esp + 0x18], 0x40400000
        pc = 0x58d3c1; continue;
      case 0x58d3c1:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xdac, 16); // 58d3c1: cmp cx, 0xdac
        if (!R.cL) { pc = 0x58d3dd; continue; } // 58d3c6: jge 0x58d3dd
        pc = 0x58d3c8; continue;
      case 0x58d3c8:
        R.fcom(R.st[0], 2.5); // 58d3c8: fcom qword ptr [0x968e18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 58d3ce: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 58d3d0: test ah, 0x41
        if (R.zf) { pc = 0x58d3dd; continue; } // 58d3d3: je 0x58d3dd
        pc = 0x58d3d5; continue;
      case 0x58d3d5:
        R.fpop(); // 58d3d5: fstp st(0)
        R.fpush(2.5); // 58d3d7: fld qword ptr [0x968e18]
        pc = 0x58d3dd; continue;
      case 0x58d3dd:
        R.sub(((R.edx >>> 0) & 0xffff), 0xdac, 16); // 58d3dd: cmp dx, 0xdac
        if (!R.cL) { pc = 0x58d405; continue; } // 58d3e2: jge 0x58d405
        pc = 0x58d3e4; continue;
      case 0x58d3e4:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 58d3e4: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 2.5); R.fpop(); // 58d3e8: fcomp qword ptr [0x968e18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 58d3ee: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 58d3f0: test ah, 0x41
        if (!R.zf) { pc = 0x58d3fb; continue; } // 58d3f3: jne 0x58d3fb
        pc = 0x58d3f5; continue;
      case 0x58d3f5:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 58d3f5: fld dword ptr [esp + 0x18]
        pc = 0x58d401; continue; // 58d3f9: jmp 0x58d401
      case 0x58d3fb:
        R.fpush(2.5); // 58d3fb: fld qword ptr [0x968e18]
        pc = 0x58d401; continue;
      case 0x58d401:
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 58d401: fstp dword ptr [esp + 0x18]
        pc = 0x58d405; continue;
      case 0x58d405:
        R.st[0] = R.st[0] * 1000.0; // 58d405: fmul qword ptr [0x968908]
        R.push((R.edi >>> 0)); // 58d40b: push edi
        R.ftol(); // 58d40c: call 0x945640
        R.push((R.eax >>> 0)); // 58d411: push eax
        R.push((R.esi >>> 0)); // 58d412: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 58d413: mov ecx, ebp
        R.call(0x58dea0, { n: 3, thisEcx: true, calleeClean: true }); // 58d415: call 0x58dea0
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 58d41a: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1000.0; // 58d41e: fmul qword ptr [0x968908]
        R.push((R.edi >>> 0)); // 58d424: push edi
        R.ftol(); // 58d425: call 0x945640
        R.ecx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 58d42a: mov ecx, dword ptr [ebx + 0x53]
        R.push((R.eax >>> 0)); // 58d42d: push eax
        R.push((R.ecx >>> 0)); // 58d42e: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 58d42f: mov ecx, ebp
        R.call(0x58dea0, { n: 3, thisEcx: true, calleeClean: true }); // 58d431: call 0x58dea0
        pc = 0x58d436; continue;
      case 0x58d436:
        R.edi = (R.pop()) | 0; // 58d436: pop edi
        R.esi = (R.pop()) | 0; // 58d437: pop esi
        R.ebp = (R.pop()) | 0; // 58d438: pop ebp
        R.ebx = (R.pop()) | 0; // 58d439: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 58d43a: add esp, 0x220
        return R.ret(1); // 58d440: ret 4
      default: throw new Error(`f_58cf70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
