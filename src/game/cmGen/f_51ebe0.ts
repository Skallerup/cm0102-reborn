// 0x51ebe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 54a110=0t, 54a2d0=2tc, 5aa680=2tc, 5abc30=1tc, 5abd90=7tc, 5e8290=9, 68d020=0t, 68d040=216t, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c, 85c260=3tc, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_51ebe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x51ebe0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x51ebe0:
        R.push(0xffffffff); // 51ebe0: push -1
        R.push(0x95775a); // 51ebe2: push 0x95775a
        R.eax = (0) | 0; // 51ebe7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 51ebed: push eax
        /* fs */ // 51ebee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x354, 32)) | 0; // 51ebf5: sub esp, 0x354
        R.push((R.ebx >>> 0)); // 51ebfb: push ebx
        R.push((R.ebp >>> 0)); // 51ebfc: push ebp
        R.push((R.esi >>> 0)); // 51ebfd: push esi
        R.push((R.edi >>> 0)); // 51ebfe: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 51ebff: mov ebp, ecx
        R.push(0x0); // 51ec01: push 0
        R.push(0x14); // 51ec03: push 0x14
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 51ec05: lea ecx, [esp + 0x8c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 51ec0c: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0x378) | 0) >>> 0)) | 0; // 51ec11: mov esi, dword ptr [esp + 0x378]
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 51ec18: mov eax, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x36c) | 0) >>> 0, 0x0); // 51ec1b: mov dword ptr [esp + 0x36c], 0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51ec26: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51ec28: mov eax, dword ptr [ebp + 0xa3]
        R.edx = (((R.esi + R.esi * 2) | 0)) | 0; // 51ec2e: lea edx, [esi + esi*2]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 51ec31: mov dword ptr [esp + 0x30], ecx
        R.ebx = (((R.esi + R.edx * 4) | 0)) | 0; // 51ec35: lea ebx, [esi + edx*4]
        R.ebx = (R.shl((R.ebx >>> 0), 0x3, 32)) | 0; // 51ec38: shl ebx, 3
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 51ec3b: add eax, ebx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ec3d: mov cx, word ptr [eax + 0xd]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x100, 32)) | 0; // 51ec41: and ecx, 0x100
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 51ec47: test cx, cx
        if (R.zf) { pc = 0x51f2c9; continue; } // 51ec4a: je 0x51f2c9
        pc = 0x51ec50; continue;
      case 0x51ec50:
        R.sub(R.m.u8(((R.eax + 0x29) | 0) >>> 0), 0xff, 8); // 51ec50: cmp byte ptr [eax + 0x29], 0xff
        if (R.zf) { pc = 0x51f2c9; continue; } // 51ec54: je 0x51f2c9
        pc = 0x51ec5a; continue;
      case 0x51ec5a:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51ec5a: lea ecx, [esp + 0x20]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 51ec5e: call 0x68d020
        R.eax = (R.m.u32(((R.esp + 0x374) | 0) >>> 0)) | 0; // 51ec63: mov eax, dword ptr [esp + 0x374]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 51ec6a: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 51ec6e: push edx
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 51ec6f: mov edx, dword ptr [ebp + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ec72: mov cx, word ptr [eax]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ec75: mov di, word ptr [eax + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ec79: mov al, byte ptr [ebp + 0x44]
        R.m.w8(((R.esp + 0x370) | 0) >>> 0, 0x1); // 51ec7c: mov byte ptr [esp + 0x370], 1
        R.push((R.eax >>> 0)); // 51ec84: push eax
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 51ec85: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51ec87: mov edx, dword ptr [ebp + 0xa3]
        R.push((R.esi >>> 0)); // 51ec8d: push esi
        R.push((R.eax >>> 0)); // 51ec8e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + R.edx + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ec8f: mov al, byte ptr [ebx + edx + 6]
        R.push((R.eax >>> 0)); // 51ec93: push eax
        R.push((R.ecx >>> 0)); // 51ec94: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 51ec95: mov ecx, dword ptr [0xae2a58]
        R.push((R.edi >>> 0)); // 51ec9b: push edi
        R.call(0x5abd90, { n: 7, thisEcx: true, calleeClean: true }); // 51ec9c: call 0x5abd90
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 51eca1: and eax, 0xffff
        if (R.zf) { pc = 0x51f2b8; continue; } // 51eca6: je 0x51f2b8
        pc = 0x51ecac; continue;
      case 0x51ecac:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 51ecac: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 51ecae: cmp eax, edi
        if (!R.cL) { pc = 0x51ed19; continue; } // 51ecb0: jge 0x51ed19
        pc = 0x51ecb2; continue;
      case 0x51ecb2:
        R.ecx = (((R.esp + 0x164) | 0)) | 0; // 51ecb2: lea ecx, [esp + 0x164]
        R.edx = (((R.esp + 0x264) | 0)) | 0; // 51ecb9: lea edx, [esp + 0x264]
        R.push((R.ecx >>> 0)); // 51ecc0: push ecx
        R.push((R.edx >>> 0)); // 51ecc1: push edx
        R.push((R.edi >>> 0)); // 51ecc2: push edi
        R.push((R.edi >>> 0)); // 51ecc3: push edi
        R.push(0x9b55ac); // 51ecc4: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51ecc9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51ecce: add esp, 0x14
        R.eax = (((R.esp + 0x164) | 0)) | 0; // 51ecd1: lea eax, [esp + 0x164]
        R.ecx = (((R.esp + 0x264) | 0)) | 0; // 51ecd8: lea ecx, [esp + 0x264]
        R.push(0x1018); // 51ecdf: push 0x1018
        R.push((R.eax >>> 0)); // 51ece4: push eax
        R.push((R.ecx >>> 0)); // 51ece5: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51ece6: call 0x90d130
        R.push((R.eax >>> 0)); // 51eceb: push eax
        R.push(0x9870e8); // 51ecec: push 0x9870e8
        R.push(0xae24d0); // 51ecf1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51ecf6: call 0x944c9f
        R.push((R.edi >>> 0)); // 51ecfb: push edi
        R.push(0xae24d0); // 51ecfc: push 0xae24d0
        R.push(0x9870e0); // 51ed01: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 51ed06: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51ed0b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 51ed0e: mov dword ptr [0xb67a34], edi
        pc = 0x51f2b8; continue; // 51ed14: jmp 0x51f2b8
      case 0x51ed19:
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 51ed19: mov edx, dword ptr [ebp + 4]
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 51ed1c: lea ecx, [esp + 0x84]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 51ed23: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 51ed25: push eax
        R.push((R.edi >>> 0)); // 51ed26: push edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51ed27: call 0x785790
        R.ecx = (((R.m.u16(((R.ebp + 0x3a) | 0) >>> 0)) << 16 >> 16)) | 0; // 51ed2c: movsx ecx, word ptr [ebp + 0x3a]
        R.push((R.ecx >>> 0)); // 51ed30: push ecx
        R.push(0x1); // 51ed31: push 1
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 51ed33: lea ecx, [esp + 0x8c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51ed3a: call 0x785790
        R.edx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51ed3f: mov edx, dword ptr [ebp + 0xa3]
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 51ed45: lea ecx, [esp + 0x84]
        R.eax = (((R.m.u16(((R.ebx + R.edx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 51ed4c: movsx eax, word ptr [ebx + edx + 7]
        R.push((R.eax >>> 0)); // 51ed51: push eax
        R.push(0x2); // 51ed52: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51ed54: call 0x785790
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51ed59: mov ecx, dword ptr [ebp + 0xa3]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 51ed5f: xor edx, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + R.ecx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ed61: mov al, byte ptr [ebx + ecx + 0x21]
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 51ed65: lea ecx, [esp + 0x84]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 51ed6c: cmp al, 2
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 51ed6e: sete dl
        R.push((R.edx >>> 0)); // 51ed71: push edx
        R.push(0x5); // 51ed72: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51ed74: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x22) | 0) >>> 0)) | 0; // 51ed79: mov eax, dword ptr [esp + 0x22]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51ed7d: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x2a) | 0) >>> 0, (R.eax >>> 0)); // 51ed81: mov dword ptr [esp + 0x2a], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 51ed85: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 51ed8a: mov esi, eax
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 51ed8c: cmp esi, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 51ed8e: mov dword ptr [esp + 0x10], esi
        if (R.zf) { pc = 0x51f2b8; continue; } // 51ed92: je 0x51f2b8
        pc = 0x51ed98; continue;
      case 0x51ed98:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 51ed98: mov dword ptr [esp + 0x14], edi
        pc = 0x51eda2; continue; // 51ed9c: jmp 0x51eda2
      case 0x51ed9e:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51ed9e: mov esi, dword ptr [esp + 0x10]
        pc = 0x51eda2; continue;
      case 0x51eda2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51eda2: mov dl, byte ptr [ebp + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x42) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51eda5: mov al, byte ptr [esi + 0x42]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 51eda8: cmp dl, al
        if (!R.zf) { pc = 0x51f2a3; continue; } // 51edaa: jne 0x51f2a3
        pc = 0x51edb0; continue;
      case 0x51edb0:
        R.sub((R.edi >>> 0), 0x38, 32); // 51edb0: cmp edi, 0x38
        if (!R.cL) { pc = 0x51f1c0; continue; } // 51edb3: jge 0x51f1c0
        pc = 0x51edb9; continue;
      case 0x51edb9:
        R.eax = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51edb9: mov eax, dword ptr [ebp + 0xa3]
        R.ecx = (((R.edi + R.eax) | 0)) | 0; // 51edbf: lea ecx, [edi + eax]
        R.sub(R.m.u8(((R.ecx + R.ebx + 0x29) | 0) >>> 0), 0xff, 8); // 51edc2: cmp byte ptr [ecx + ebx + 0x29], 0xff
        if (R.zf) { pc = 0x51f1c0; continue; } // 51edc7: je 0x51f1c0
        pc = 0x51edcd; continue;
      case 0x51edcd:
        R.ecx = (0x13) | 0; // 51edcd: mov ecx, 0x13
        R.edi = (((R.esp + 0x34) | 0)) | 0; // 51edd2: lea edi, [esp + 0x34]
        R.str('rep movsd'); // 51edd6: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 51edd8: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 51edda: movsb byte ptr es:[edi], byte ptr [esi]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51eddb: mov esi, dword ptr [esp + 0x10]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 51eddf: xor edi, edi
        R.ecx = (((R.m.u16(((R.eax + R.ebx + 0x3) | 0) >>> 0)) << 16 >> 16)) | 0; // 51ede1: movsx ecx, word ptr [eax + ebx + 3]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ede6: mov di, word ptr [esi + 0x2a]
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 51edea: cmp edi, ecx
        if (!R.zf) { pc = 0x51f0ba; continue; } // 51edec: jne 0x51f0ba
        pc = 0x51edf2; continue;
      case 0x51edf2:
        R.ecx = (((R.m.u8(((R.eax + R.ebx + 0x5) | 0) >>> 0)) << 24 >> 24)) | 0; // 51edf2: movsx ecx, byte ptr [eax + ebx + 5]
        R.edi = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 51edf7: movsx edi, word ptr [ebp + 0x40]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 51edfb: add ecx, edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 51edfd: xor edi, edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51edff: mov di, word ptr [esi + 0x28]
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 51ee03: cmp edi, ecx
        if (!R.zf) { pc = 0x51f0ba; continue; } // 51ee05: jne 0x51f0ba
        pc = 0x51ee0b; continue;
      case 0x51ee0b:
        R.eax = (((R.m.u8(((R.eax + R.ebx + 0x6) | 0) >>> 0)) << 24 >> 24)) | 0; // 51ee0b: movsx eax, byte ptr [eax + ebx + 6]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 51ee10: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ee12: mov cl, byte ptr [esi + 0x3f]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 51ee15: cmp ecx, eax
        if (!R.zf) { pc = 0x51f0ba; continue; } // 51ee17: jne 0x51f0ba
        pc = 0x51ee1d; continue;
      case 0x51ee1d:
        R.sub(R.m.u8(((R.esi + 0x42) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 51ee1d: cmp byte ptr [esi + 0x42], dl
        if (!R.zf) { pc = 0x51f0ba; continue; } // 51ee20: jne 0x51f0ba
        pc = 0x51ee26; continue;
      case 0x51ee26:
        R.push(0x8); // 51ee26: push 8
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 51ee28: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51ee2d: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 51ee30: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51ee34: test eax, eax
        R.m.w8(((R.esp + 0x36c) | 0) >>> 0, 0x2); // 51ee36: mov byte ptr [esp + 0x36c], 2
        if (R.zf) { pc = 0x51ee57; continue; } // 51ee3e: je 0x51ee57
        pc = 0x51ee40; continue;
      case 0x51ee40:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ee40: mov dx, word ptr [esi + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ee44: mov cx, word ptr [esi + 0x2a]
        R.push((R.edx >>> 0)); // 51ee48: push edx
        R.push((R.ecx >>> 0)); // 51ee49: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 51ee4a: mov ecx, eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51ee4c: call 0x549ef0
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 51ee51: mov dword ptr [esp + 0x10], eax
        pc = 0x51ee5f; continue; // 51ee55: jmp 0x51ee5f
      case 0x51ee57:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 51ee57: mov dword ptr [esp + 0x10], 0
        pc = 0x51ee5f; continue;
      case 0x51ee5f:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 51ee5f: lea ecx, [esp + 0x18]
        R.m.w8(((R.esp + 0x36c) | 0) >>> 0, 0x1); // 51ee63: mov byte ptr [esp + 0x36c], 1
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 51ee6b: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 51ee70: mov esi, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51ee74: mov ecx, dword ptr [ebp + 0xa3]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 51ee7a: lea edx, [esp + 0x18]
        R.m.w8(((R.esp + 0x36c) | 0) >>> 0, 0x3); // 51ee7e: mov byte ptr [esp + 0x36c], 3
        R.eax = (((R.esi + R.ebx) | 0)) | 0; // 51ee86: lea eax, [esi + ebx]
        R.push((R.edx >>> 0)); // 51ee89: push edx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + R.ecx + 0x27) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51ee8a: movsx dx, byte ptr [eax + ecx + 0x27]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 51ee90: mov ecx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 51ee94: push edx
        R.call(0x54a2d0, { n: 2, thisEcx: true, calleeClean: true }); // 51ee95: call 0x54a2d0
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51ee9a: mov ecx, dword ptr [ebp + 0xa3]
        R.eax = (((R.esi + R.ebx) | 0)) | 0; // 51eea0: lea eax, [esi + ebx]
        R.sub(R.m.u8(((R.eax + R.ecx + 0x29) | 0) >>> 0), 0x3, 8); // 51eea3: cmp byte ptr [eax + ecx + 0x29], 3
        if (R.zf) { pc = 0x51f010; continue; } // 51eea8: je 0x51f010
        pc = 0x51eeae; continue;
      case 0x51eeae:
        R.push(0x0); // 51eeae: push 0
        R.push(0x3); // 51eeb0: push 3
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 51eeb2: lea ecx, [esp + 0x16c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 51eeb9: call 0x77bbe0
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 51eebe: mov edx, dword ptr [esp + 0x40]
        R.ecx = (((R.esp + 0x164) | 0)) | 0; // 51eec2: lea ecx, [esp + 0x164]
        R.push((R.edx >>> 0)); // 51eec9: push edx
        R.push(0x0); // 51eeca: push 0
        R.m.w8(((R.esp + 0x374) | 0) >>> 0, 0x4); // 51eecc: mov byte ptr [esp + 0x374], 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51eed4: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 51eed9: mov eax, dword ptr [esp + 0x44]
        R.ecx = (((R.esp + 0x164) | 0)) | 0; // 51eedd: lea ecx, [esp + 0x164]
        R.push((R.eax >>> 0)); // 51eee4: push eax
        R.push(0x1); // 51eee5: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51eee7: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 51eeec: mov ecx, dword ptr [esp + 0x34]
        R.push((R.ecx >>> 0)); // 51eef0: push ecx
        R.push(0x2); // 51eef1: push 2
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 51eef3: lea ecx, [esp + 0x16c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51eefa: call 0x785790
        R.edx = (((R.m.u16(((R.esp + 0x66) | 0) >>> 0)) << 16 >> 16)) | 0; // 51eeff: movsx edx, word ptr [esp + 0x66]
        R.push((R.edx >>> 0)); // 51ef04: push edx
        R.push(0x3); // 51ef05: push 3
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 51ef07: lea ecx, [esp + 0x16c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51ef0e: call 0x785790
        R.eax = (((R.m.u16(((R.esp + 0x64) | 0) >>> 0)) << 16 >> 16)) | 0; // 51ef13: movsx eax, word ptr [esp + 0x64]
        R.push((R.eax >>> 0)); // 51ef18: push eax
        R.push(0x4); // 51ef19: push 4
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 51ef1b: lea ecx, [esp + 0x16c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51ef22: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x5e) | 0) >>> 0)) | 0; // 51ef27: mov ecx, dword ptr [esp + 0x5e]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 51ef2b: and ecx, 0xffff
        R.push((R.ecx >>> 0)); // 51ef31: push ecx
        R.push(0x5); // 51ef32: push 5
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 51ef34: lea ecx, [esp + 0x16c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51ef3b: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 51ef40: mov edx, dword ptr [esp + 0x5c]
        R.ecx = (((R.esp + 0x164) | 0)) | 0; // 51ef44: lea ecx, [esp + 0x164]
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 51ef4b: and edx, 0xffff
        R.push((R.edx >>> 0)); // 51ef51: push edx
        R.push(0x6); // 51ef52: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51ef54: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x73) | 0) >>> 0)) | 0; // 51ef59: mov eax, dword ptr [esp + 0x73]
        R.ecx = (((R.esp + 0x164) | 0)) | 0; // 51ef5d: lea ecx, [esp + 0x164]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 51ef64: and eax, 0xff
        R.push((R.eax >>> 0)); // 51ef69: push eax
        R.push(0x7); // 51ef6a: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51ef6c: call 0x785790
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 51ef71: movsx ecx, word ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 51ef76: push ecx
        R.push(0x8); // 51ef77: push 8
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 51ef79: lea ecx, [esp + 0x16c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51ef80: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x1a) | 0) >>> 0)) | 0; // 51ef85: mov edx, dword ptr [esp + 0x1a]
        R.ecx = (((R.esp + 0x164) | 0)) | 0; // 51ef89: lea ecx, [esp + 0x164]
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 51ef90: and edx, 0xffff
        R.push((R.edx >>> 0)); // 51ef96: push edx
        R.push(0x9); // 51ef97: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51ef99: call 0x785790
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51ef9e: mov ecx, dword ptr [ebp + 0xa3]
        R.eax = (((R.esi + R.ebx) | 0)) | 0; // 51efa4: lea eax, [esi + ebx]
        R.edx = (((R.m.u8(((R.eax + R.ecx + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 51efa7: movsx edx, byte ptr [eax + ecx + 0x28]
        R.push((R.edx >>> 0)); // 51efac: push edx
        R.push(0xa); // 51efad: push 0xa
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 51efaf: lea ecx, [esp + 0x16c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51efb6: call 0x785790
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51efbb: mov ecx, dword ptr [ebp + 0xa3]
        R.eax = (((R.esi + R.ebx) | 0)) | 0; // 51efc1: lea eax, [esi + ebx]
        R.edx = (((R.m.u8(((R.eax + R.ecx + 0x29) | 0) >>> 0)) << 24 >> 24)) | 0; // 51efc4: movsx edx, byte ptr [eax + ecx + 0x29]
        R.push((R.edx >>> 0)); // 51efc9: push edx
        R.push(0xb); // 51efca: push 0xb
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 51efcc: lea ecx, [esp + 0x16c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51efd3: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 51efd8: mov eax, dword ptr [esp + 0x50]
        R.ecx = (((R.esp + 0x164) | 0)) | 0; // 51efdc: lea ecx, [esp + 0x164]
        R.push((R.eax >>> 0)); // 51efe3: push eax
        R.push((R.ecx >>> 0)); // 51efe4: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51efe5: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 51efeb: call 0x7861e0
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 51eff0: mov edx, dword ptr [esp + 0x54]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51eff4: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x164) | 0)) | 0; // 51effa: lea eax, [esp + 0x164]
        R.push((R.edx >>> 0)); // 51f001: push edx
        R.push((R.eax >>> 0)); // 51f002: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 51f003: call 0x7861e0
        R.m.w8(((R.esp + 0x36c) | 0) >>> 0, 0x3); // 51f008: mov byte ptr [esp + 0x36c], 3
        pc = 0x51f010; continue;
      case 0x51f010:
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 51f010: lea ecx, [esp + 0x34]
        R.push((R.ecx >>> 0)); // 51f014: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 51f015: mov ecx, dword ptr [0xae2a58]
        R.call(0x5abc30, { n: 1, thisEcx: true, calleeClean: true }); // 51f01b: call 0x5abc30
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51f020: mov ax, word ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51f025: mov dx, word ptr [esp + 0x1a]
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51f02a: mov word ptr [esp + 0x5e], ax
        R.eax = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51f02f: mov eax, dword ptr [ebp + 0xa3]
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51f035: mov word ptr [esp + 0x5c], dx
        R.ecx = (((R.esi + R.eax) | 0)) | 0; // 51f03a: lea ecx, [esi + eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.ebx + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f03d: mov dl, byte ptr [ecx + ebx + 0x28]
        R.edi = (((R.ecx + R.ebx) | 0)) | 0; // 51f041: lea edi, [ecx + ebx]
        R.m.w8(((R.esp + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51f044: mov byte ptr [esp + 0x73], dl
        R.edx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 51f048: mov edx, dword ptr [ebp + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x29) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f04b: mov cl, byte ptr [edi + 0x29]
        R.push((R.edx >>> 0)); // 51f04e: push edx
        R.edx = (((R.esi + R.eax) | 0)) | 0; // 51f04f: lea edx, [esi + eax]
        R.m.w8(((R.esp + 0x73) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51f052: mov byte ptr [esp + 0x73], cl
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 51f056: lea ecx, [esp + 0x38]
        R.eax = (R.m.u32(((R.edx + R.ebx + 0x23) | 0) >>> 0)) | 0; // 51f05a: mov eax, dword ptr [edx + ebx + 0x23]
        R.push((R.ecx >>> 0)); // 51f05e: push ecx
        R.ecx = (R.m.u32(((0xdd7ef4) | 0) >>> 0)) | 0; // 51f05f: mov ecx, dword ptr [0xdd7ef4]
        R.push((R.eax >>> 0)); // 51f065: push eax
        R.call(0x85c260, { n: 3, thisEcx: true, calleeClean: true }); // 51f066: call 0x85c260
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 51f06b: lea ecx, [esp + 0x34]
        R.push(0x1); // 51f06f: push 1
        R.push((R.ecx >>> 0)); // 51f071: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 51f072: mov ecx, dword ptr [0xae2a58]
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 51f078: call 0x5aa680
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51f07d: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51f081: test eax, eax
        if (R.zf) { pc = 0x51f08e; continue; } // 51f083: je 0x51f08e
        pc = 0x51f085; continue;
      case 0x51f085:
        R.push((R.eax >>> 0)); // 51f085: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 51f086: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51f08b: add esp, 4
        pc = 0x51f08e; continue;
      case 0x51f08e:
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 51f08e: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 51f094: mov eax, dword ptr [esp + 0x30]
        R.sub(R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 51f098: cmp dword ptr [edx + eax*4], 0
        if (R.zf) { pc = 0x51f2b8; continue; } // 51f09c: je 0x51f2b8
        pc = 0x51f0a2; continue;
      case 0x51f0a2:
        R.edx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51f0a2: mov edx, dword ptr [ebp + 0xa3]
        R.ecx = (((R.esi + R.ebx) | 0)) | 0; // 51f0a8: lea ecx, [esi + ebx]
        R.m.w8(((R.esp + 0x36c) | 0) >>> 0, 0x1); // 51f0ab: mov byte ptr [esp + 0x36c], 1
        R.m.w8(((R.ecx + R.edx + 0x29) | 0) >>> 0, 0xff); // 51f0b3: mov byte ptr [ecx + edx + 0x29], 0xff
        pc = 0x51f0be; continue; // 51f0b8: jmp 0x51f0be
      case 0x51f0ba:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 51f0ba: mov esi, dword ptr [esp + 0x14]
        pc = 0x51f0be; continue;
      case 0x51f0be:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 51f0be: mov eax, dword ptr [esp + 0x50]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51f0c2: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 51f0c8: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 51f0c9: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51f0ce: test eax, eax
        if (!R.zf) { pc = 0x51f0ea; continue; } // 51f0d0: jne 0x51f0ea
        pc = 0x51f0d2; continue;
      case 0x51f0d2:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 51f0d2: mov ecx, dword ptr [esp + 0x54]
        R.push((R.ecx >>> 0)); // 51f0d6: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51f0d7: mov ecx, dword ptr [0xb7431c]
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 51f0dd: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51f0e2: test eax, eax
        if (R.zf) { pc = 0x51f1b2; continue; } // 51f0e4: je 0x51f1b2
        pc = 0x51f0ea; continue;
      case 0x51f0ea:
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 51f0ea: mov edx, dword ptr [esp + 0x50]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51f0ee: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 51f0f4: push edx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 51f0f5: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51f0fa: test eax, eax
        if (R.zf) { pc = 0x51f118; continue; } // 51f0fc: je 0x51f118
        pc = 0x51f0fe; continue;
      case 0x51f0fe:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 51f0fe: mov eax, dword ptr [esp + 0x40]
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 51f102: lea ecx, [esp + 0x84]
        R.push((R.eax >>> 0)); // 51f109: push eax
        R.push(0x3); // 51f10a: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51f10c: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 51f111: mov ecx, dword ptr [esp + 0x44]
        R.push((R.ecx >>> 0)); // 51f115: push ecx
        pc = 0x51f130; continue; // 51f116: jmp 0x51f130
      case 0x51f118:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 51f118: mov edx, dword ptr [esp + 0x44]
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 51f11c: lea ecx, [esp + 0x84]
        R.push((R.edx >>> 0)); // 51f123: push edx
        R.push(0x3); // 51f124: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51f126: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 51f12b: mov eax, dword ptr [esp + 0x40]
        R.push((R.eax >>> 0)); // 51f12f: push eax
        pc = 0x51f130; continue;
      case 0x51f130:
        R.push(0x4); // 51f130: push 4
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 51f132: lea ecx, [esp + 0x8c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51f139: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 51f13e: mov ecx, dword ptr [esp + 0x38]
        R.push((R.ecx >>> 0)); // 51f142: push ecx
        R.push(0x6); // 51f143: push 6
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 51f145: lea ecx, [esp + 0x8c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51f14c: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x5e) | 0) >>> 0)) | 0; // 51f151: mov edx, dword ptr [esp + 0x5e]
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 51f155: lea ecx, [esp + 0x84]
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 51f15c: and edx, 0xffff
        R.push((R.edx >>> 0)); // 51f162: push edx
        R.push(0x7); // 51f163: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51f165: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 51f16a: mov eax, dword ptr [esp + 0x5c]
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 51f16e: lea ecx, [esp + 0x84]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 51f175: and eax, 0xffff
        R.push((R.eax >>> 0)); // 51f17a: push eax
        R.push(0x8); // 51f17b: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51f17d: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 51f182: mov ecx, dword ptr [esp + 0x50]
        R.edx = (((R.esp + 0x84) | 0)) | 0; // 51f186: lea edx, [esp + 0x84]
        R.push((R.ecx >>> 0)); // 51f18d: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51f18e: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 51f194: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 51f195: call 0x7861e0
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 51f19a: mov eax, dword ptr [esp + 0x54]
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 51f19e: lea ecx, [esp + 0x84]
        R.push((R.eax >>> 0)); // 51f1a5: push eax
        R.push((R.ecx >>> 0)); // 51f1a6: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51f1a7: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 51f1ad: call 0x7861e0
        pc = 0x51f1b2; continue;
      case 0x51f1b2:
        R.esi = (R.add((R.esi >>> 0), 0x7, 32)) | 0; // 51f1b2: add esi, 7
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 51f1b5: mov dword ptr [esp + 0x14], esi
        R.edi = ((R.esi >>> 0)) | 0; // 51f1b9: mov edi, esi
        pc = 0x51f2a3; continue; // 51f1bb: jmp 0x51f2a3
      case 0x51f1c0:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 51f1c0: mov edx, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51f1c3: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 51f1c9: push edx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 51f1ca: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51f1cf: test eax, eax
        if (!R.zf) { pc = 0x51f1ea; continue; } // 51f1d1: jne 0x51f1ea
        pc = 0x51f1d3; continue;
      case 0x51f1d3:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 51f1d3: mov eax, dword ptr [esi + 0x20]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51f1d6: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 51f1dc: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 51f1dd: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51f1e2: test eax, eax
        if (R.zf) { pc = 0x51f2a3; continue; } // 51f1e4: je 0x51f2a3
        pc = 0x51f1ea; continue;
      case 0x51f1ea:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 51f1ea: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.ecx >>> 0)); // 51f1ed: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51f1ee: mov ecx, dword ptr [0xb7431c]
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 51f1f4: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51f1f9: test eax, eax
        if (R.zf) { pc = 0x51f215; continue; } // 51f1fb: je 0x51f215
        pc = 0x51f1fd; continue;
      case 0x51f1fd:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 51f1fd: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 51f200: lea ecx, [esp + 0x84]
        R.push((R.edx >>> 0)); // 51f207: push edx
        R.push(0x3); // 51f208: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51f20a: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 51f20f: mov eax, dword ptr [esi + 0x10]
        R.push((R.eax >>> 0)); // 51f212: push eax
        pc = 0x51f22b; continue; // 51f213: jmp 0x51f22b
      case 0x51f215:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 51f215: mov ecx, dword ptr [esi + 0x10]
        R.push((R.ecx >>> 0)); // 51f218: push ecx
        R.push(0x3); // 51f219: push 3
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 51f21b: lea ecx, [esp + 0x8c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51f222: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 51f227: mov edx, dword ptr [esi + 0xc]
        R.push((R.edx >>> 0)); // 51f22a: push edx
        pc = 0x51f22b; continue;
      case 0x51f22b:
        R.push(0x4); // 51f22b: push 4
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 51f22d: lea ecx, [esp + 0x8c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51f234: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 51f239: mov eax, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 51f23c: lea ecx, [esp + 0x84]
        R.push((R.eax >>> 0)); // 51f243: push eax
        R.push(0x6); // 51f244: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51f246: call 0x785790
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 51f24b: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51f24d: mov cx, word ptr [esi + 0x2a]
        R.push((R.ecx >>> 0)); // 51f251: push ecx
        R.push(0x7); // 51f252: push 7
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 51f254: lea ecx, [esp + 0x8c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51f25b: call 0x785790
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 51f260: xor edx, edx
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 51f262: lea ecx, [esp + 0x84]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51f269: mov dx, word ptr [esi + 0x28]
        R.push((R.edx >>> 0)); // 51f26d: push edx
        R.push(0x8); // 51f26e: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51f270: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 51f275: mov eax, dword ptr [esi + 0x1c]
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 51f278: lea ecx, [esp + 0x84]
        R.push((R.eax >>> 0)); // 51f27f: push eax
        R.push((R.ecx >>> 0)); // 51f280: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51f281: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 51f287: call 0x7861e0
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 51f28c: mov edx, dword ptr [esi + 0x20]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51f28f: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x84) | 0)) | 0; // 51f295: lea eax, [esp + 0x84]
        R.push((R.edx >>> 0)); // 51f29c: push edx
        R.push((R.eax >>> 0)); // 51f29d: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 51f29e: call 0x7861e0
        pc = 0x51f2a3; continue;
      case 0x51f2a3:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51f2a3: lea ecx, [esp + 0x20]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 51f2a7: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51f2ac: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 51f2ae: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x51ed9e; continue; } // 51f2b2: jne 0x51ed9e
        pc = 0x51f2b8; continue;
      case 0x51f2b8:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51f2b8: lea ecx, [esp + 0x20]
        R.m.w8(((R.esp + 0x36c) | 0) >>> 0, 0x0); // 51f2bc: mov byte ptr [esp + 0x36c], 0
        R.call(0x68d040, { n: 216, thisEcx: true, calleeClean: false }); // 51f2c4: call 0x68d040
        pc = 0x51f2c9; continue;
      case 0x51f2c9:
        R.ecx = (R.m.u32(((R.esp + 0x364) | 0) >>> 0)) | 0; // 51f2c9: mov ecx, dword ptr [esp + 0x364]
        R.edi = (R.pop()) | 0; // 51f2d0: pop edi
        R.esi = (R.pop()) | 0; // 51f2d1: pop esi
        R.ebp = (R.pop()) | 0; // 51f2d2: pop ebp
        R.ebx = (R.pop()) | 0; // 51f2d3: pop ebx
        /* fs */ // 51f2d4: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x360, 32)) | 0; // 51f2db: add esp, 0x360
        return R.ret(2); // 51f2e1: ret 8
      default: throw new Error(`f_51ebe0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
