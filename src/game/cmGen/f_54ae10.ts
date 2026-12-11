// 0x54ae10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54d210=1, 5e8290=9, 66f4e0=7, 90c310=2, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_54ae10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x54ae10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x54ae10:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 54ae10: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 54ae14: sub esp, 0x208
        R.push((R.ebp >>> 0)); // 54ae1a: push ebp
        R.push((R.edi >>> 0)); // 54ae1b: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 54ae1c: xor edi, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 54ae1e: mov ebp, ecx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 54ae20: cmp eax, edi
        if (!R.zf) { pc = 0x54ae54; continue; } // 54ae22: jne 0x54ae54
        pc = 0x54ae24; continue;
      case 0x54ae24:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 54ae24: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 54ae28: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 54ae2f: push eax
        R.push((R.ecx >>> 0)); // 54ae30: push ecx
        R.push((R.edi >>> 0)); // 54ae31: push edi
        R.push((R.edi >>> 0)); // 54ae32: push edi
        R.push(0x9b8478); // 54ae33: push 0x9b8478
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 54ae38: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 54ae3d: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 54ae40: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 54ae44: lea eax, [esp + 0x110]
        R.push(0x1bf); // 54ae4b: push 0x1bf
        R.push((R.edx >>> 0)); // 54ae50: push edx
        R.push((R.eax >>> 0)); // 54ae51: push eax
        pc = 0x54ae8d; continue; // 54ae52: jmp 0x54ae8d
      case 0x54ae54:
        R.sub(R.m.u16(((R.esp + 0x218) | 0) >>> 0), 0x12, 16); // 54ae54: cmp word ptr [esp + 0x218], 0x12
        if (!R.cL) { pc = 0x54aec8; continue; } // 54ae5d: jge 0x54aec8
        pc = 0x54ae5f; continue;
      case 0x54ae5f:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 54ae5f: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 54ae66: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 54ae6a: push ecx
        R.push((R.edx >>> 0)); // 54ae6b: push edx
        R.push((R.edi >>> 0)); // 54ae6c: push edi
        R.push((R.edi >>> 0)); // 54ae6d: push edi
        R.push(0x9b8478); // 54ae6e: push 0x9b8478
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 54ae73: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 54ae78: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 54ae7b: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 54ae82: lea ecx, [esp + 0x10]
        R.push(0x1c6); // 54ae86: push 0x1c6
        R.push((R.eax >>> 0)); // 54ae8b: push eax
        R.push((R.ecx >>> 0)); // 54ae8c: push ecx
        pc = 0x54ae8d; continue;
      case 0x54ae8d:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 54ae8d: call 0x90d130
        R.push((R.eax >>> 0)); // 54ae92: push eax
        R.push(0x9870e8); // 54ae93: push 0x9870e8
        R.push(0xae24d0); // 54ae98: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 54ae9d: call 0x944c9f
        R.push((R.edi >>> 0)); // 54aea2: push edi
        R.push(0xae24d0); // 54aea3: push 0xae24d0
        R.push(0x9870e0); // 54aea8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 54aead: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 54aeb2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 54aeb5: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54aebb: xor eax, eax
        R.edi = (R.pop()) | 0; // 54aebd: pop edi
        R.ebp = (R.pop()) | 0; // 54aebe: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 54aebf: add esp, 0x208
        return R.ret(3); // 54aec5: ret 0xc
      case 0x54aec8:
        R.push((R.ebx >>> 0)); // 54aec8: push ebx
        R.ebx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 54aec9: mov ebx, dword ptr [ebp + 4]
        R.push((R.esi >>> 0)); // 54aecc: push esi
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 54aecd: cmp ebx, edi
        R.esi = (0x9b8460) | 0; // 54aecf: mov esi, 0x9b8460
        if (!R.zf) { pc = 0x54aedb; continue; } // 54aed4: jne 0x54aedb
        pc = 0x54aed6; continue;
      case 0x54aed6:
        R.esi = (0x9b8448) | 0; // 54aed6: mov esi, 0x9b8448
        pc = 0x54aedb; continue;
      case 0x54aedb:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54aedb: mov di, word ptr [ebp]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54aedf: mov dl, byte ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54aee3: xor eax, eax
        R.ecx = ((R.esi >>> 0)) | 0; // 54aee5: mov ecx, esi
        pc = 0x54aee7; continue;
      case 0x54aee7:
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 54aee7: cmp word ptr [ecx], di
        if (!R.cL) { pc = 0x54aeee; continue; } // 54aeea: jge 0x54aeee
        pc = 0x54aeec; continue;
      case 0x54aeec:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 54aeec: mov dl, al
        pc = 0x54aeee; continue;
      case 0x54aeee:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 54aeee: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 54aeef: add ecx, 2
        R.sub((R.eax >>> 0), 0xc, 32); // 54aef2: cmp eax, 0xc
        if (R.cf) { pc = 0x54aee7; continue; } // 54aef5: jb 0x54aee7
        pc = 0x54aef7; continue;
      case 0x54aef7:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 54aef7: mov byte ptr [esp + 0x10], dl
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 54aefb: mov ax, di
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 54aefe: movsx edx, dl
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + R.edx * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 54af01: sub ax, word ptr [esi + edx*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 54af05: mov dword ptr [esp + 0x14], eax
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 54af09: mov eax, dword ptr [esp + 0x224]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 54af10: test al, al
        if (R.zf) { pc = 0x54b0b1; continue; } // 54af12: je 0x54b0b1
        pc = 0x54af18; continue;
      case 0x54af18:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 54af18: cmp al, 1
        if (R.zf) { pc = 0x54b0b1; continue; } // 54af1a: je 0x54b0b1
        pc = 0x54af20; continue;
      case 0x54af20:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 54af20: cmp al, 2
        if (R.zf) { pc = 0x54b0b1; continue; } // 54af22: je 0x54b0b1
        pc = 0x54af28; continue;
      case 0x54af28:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 54af28: xor esi, esi
        R.eax = (0x51eb851f) | 0; // 54af2a: mov eax, 0x51eb851f
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54af2f: mov si, word ptr [ebp + 2]
        R.esi = (R.sub((R.esi >>> 0), 0x640, 32)) | 0; // 54af33: sub esi, 0x640
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 54af39: imul esi
        R.ecx = ((R.edx >>> 0)) | 0; // 54af3b: mov ecx, edx
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 54af3d: lea edx, [esi + esi*8]
        R.ecx = (R.sar((R.ecx >>> 0), 0x7, 32)) | 0; // 54af40: sar ecx, 7
        R.eax = ((R.ecx >>> 0)) | 0; // 54af43: mov eax, ecx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 54af45: shr eax, 0x1f
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54af48: add ecx, eax
        R.eax = (((R.esi + R.edx * 8) | 0)) | 0; // 54af4a: lea eax, [esi + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 54af4d: lea eax, [eax + eax*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54af50: add ecx, eax
        R.eax = (0x51eb851f) | 0; // 54af52: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 54af57: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 54af59: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 54af5c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 54af5e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 54af61: add edx, eax
        R.eax = ((R.esi >>> 0)) | 0; // 54af63: mov eax, esi
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54af65: sub ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 54af67: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 54af68: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 54af6b: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 54af6d: sar eax, 2
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54af70: movsx edx, di
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54af73: add ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54af75: add ecx, edx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 54af77: test ebx, ebx
        R.eax = ((R.ecx >>> 0)) | 0; // 54af79: mov eax, ecx
        if (R.zf) { pc = 0x54af7e; continue; } // 54af7b: je 0x54af7e
        pc = 0x54af7d; continue;
      case 0x54af7d:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54af7d: dec eax
        pc = 0x54af7e; continue;
      case 0x54af7e:
        R.edx = R.eax < 0 ? -1 : 0; // 54af7e: cdq 
        R.ecx = (0x7) | 0; // 54af7f: mov ecx, 7
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54af84: idiv ecx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 54af86: test dx, dx
        if (R.cLE) { pc = 0x54af8e; continue; } // 54af89: jle 0x54af8e
        pc = 0x54af8b; continue;
      case 0x54af8b:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 54af8b: dec edx
        pc = 0x54af95; continue; // 54af8c: jmp 0x54af95
      case 0x54af8e:
        if (!R.zf) { pc = 0x54af95; continue; } // 54af8e: jne 0x54af95
        pc = 0x54af90; continue;
      case 0x54af90:
        R.edx = (0x6) | 0; // 54af90: mov edx, 6
        pc = 0x54af95; continue;
      case 0x54af95:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54af95: movsx eax, dx
        R.sub((R.eax >>> 0), 0x6, 32); // 54af98: cmp eax, 6
        if (!R.cBE) { pc = 0x54b03a; continue; } // 54af9b: ja 0x54b03a
        pc = 0x54afa1; continue;
      case 0x54afa1:
        pc = [0x54afbf, 0x54afd6, 0x54afea, 0x54affe, 0x54b012, 0x54b026, 0x54afa8][R.eax >>> 0]; continue; // 54afa1: jmp dword ptr [eax*4 + 0x54b2ac]
      case 0x54afa8:
        R.push(0x9b8894); // 54afa8: push 0x9b8894
        R.push(0xae2478); // 54afad: push 0xae2478
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54afb2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54afb7: add esp, 8
        pc = 0x54b05f; continue; // 54afba: jmp 0x54b05f
      case 0x54afbf:
        R.push(0x9b8890); // 54afbf: push 0x9b8890
        R.push(0xae2478); // 54afc4: push 0xae2478
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54afc9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54afce: add esp, 8
        pc = 0x54b05f; continue; // 54afd1: jmp 0x54b05f
      case 0x54afd6:
        R.push(0x9b888c); // 54afd6: push 0x9b888c
        R.push(0xae2478); // 54afdb: push 0xae2478
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54afe0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54afe5: add esp, 8
        pc = 0x54b05f; continue; // 54afe8: jmp 0x54b05f
      case 0x54afea:
        R.push(0x9b8888); // 54afea: push 0x9b8888
        R.push(0xae2478); // 54afef: push 0xae2478
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54aff4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54aff9: add esp, 8
        pc = 0x54b05f; continue; // 54affc: jmp 0x54b05f
      case 0x54affe:
        R.push(0x9b8884); // 54affe: push 0x9b8884
        R.push(0xae2478); // 54b003: push 0xae2478
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54b008: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54b00d: add esp, 8
        pc = 0x54b05f; continue; // 54b010: jmp 0x54b05f
      case 0x54b012:
        R.push(0x9b8880); // 54b012: push 0x9b8880
        R.push(0xae2478); // 54b017: push 0xae2478
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54b01c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54b021: add esp, 8
        pc = 0x54b05f; continue; // 54b024: jmp 0x54b05f
      case 0x54b026:
        R.push(0x9b887c); // 54b026: push 0x9b887c
        R.push(0xae2478); // 54b02b: push 0xae2478
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54b030: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54b035: add esp, 8
        pc = 0x54b05f; continue; // 54b038: jmp 0x54b05f
      case 0x54b03a:
        R.edi = (0xad9c64) | 0; // 54b03a: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 54b03f: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54b042: xor eax, eax
        R.str('repne scasb'); // 54b044: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 54b046: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 54b048: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 54b04a: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 54b04c: mov esi, edi
        R.edi = (0xae2478) | 0; // 54b04e: mov edi, 0xae2478
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 54b053: shr ecx, 2
        R.str('rep movsd'); // 54b056: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 54b058: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 54b05a: and ecx, 3
        R.str('rep movsb'); // 54b05d: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x54b05f; continue;
      case 0x54b05f:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 54b05f: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54b063: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54b065: mov ax, word ptr [ebp + 2]
        R.push((R.eax >>> 0)); // 54b069: push eax
        R.push((R.ecx >>> 0)); // 54b06a: push ecx
        R.call(0x54d210, { n: 1, thisEcx: false, calleeClean: false }); // 54b06b: call 0x54d210
        R.edx = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 54b070: movsx edx, word ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 54b075: add esp, 4
        R.push((R.eax >>> 0)); // 54b078: push eax
        R.push(0x1); // 54b079: push 1
        R.push((R.edx >>> 0)); // 54b07b: push edx
        R.call(0x90c310, { n: 2, thisEcx: false, calleeClean: false }); // 54b07c: call 0x90c310
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54b081: add esp, 8
        R.push((R.eax >>> 0)); // 54b084: push eax
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 54b085: mov eax, dword ptr [esp + 0x228]
        R.push(0xae2478); // 54b08c: push 0xae2478
        R.push(0x9b881c); // 54b091: push 0x9b881c
        R.push((R.eax >>> 0)); // 54b096: push eax
        R.call(0x66f4e0, { n: 6, thisEcx: false, calleeClean: false }); // 54b097: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 54b09c: add esp, 0x18
        R.eax = (0x1) | 0; // 54b09f: mov eax, 1
        R.esi = (R.pop()) | 0; // 54b0a4: pop esi
        R.ebx = (R.pop()) | 0; // 54b0a5: pop ebx
        R.edi = (R.pop()) | 0; // 54b0a6: pop edi
        R.ebp = (R.pop()) | 0; // 54b0a7: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 54b0a8: add esp, 0x208
        return R.ret(3); // 54b0ae: ret 0xc
      case 0x54b0b1:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 54b0b1: and eax, 0xff
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 54b0b6: sub eax, 0
        if (R.zf) { pc = 0x54b100; continue; } // 54b0b9: je 0x54b100
        pc = 0x54b0bb; continue;
      case 0x54b0bb:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54b0bb: dec eax
        if (R.zf) { pc = 0x54b0f4; continue; } // 54b0bc: je 0x54b0f4
        pc = 0x54b0be; continue;
      case 0x54b0be:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54b0be: dec eax
        if (R.zf) { pc = 0x54b0e8; continue; } // 54b0bf: je 0x54b0e8
        pc = 0x54b0c1; continue;
      case 0x54b0c1:
        R.edi = (0xad9c64) | 0; // 54b0c1: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 54b0c6: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54b0c9: xor eax, eax
        R.str('repne scasb'); // 54b0cb: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 54b0cd: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 54b0cf: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 54b0d1: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 54b0d3: mov esi, edi
        R.edi = (0xae24ac) | 0; // 54b0d5: mov edi, 0xae24ac
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 54b0da: shr ecx, 2
        R.str('rep movsd'); // 54b0dd: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 54b0df: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 54b0e1: and ecx, 3
        R.str('rep movsb'); // 54b0e4: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x54b117; continue; // 54b0e6: jmp 0x54b117
      case 0x54b0e8:
        R.push(0xad9c64); // 54b0e8: push 0xad9c64
        R.push(0x9b8544); // 54b0ed: push 0x9b8544
        pc = 0x54b10a; continue; // 54b0f2: jmp 0x54b10a
      case 0x54b0f4:
        R.push(0xad9c64); // 54b0f4: push 0xad9c64
        R.push(0x9b8524); // 54b0f9: push 0x9b8524
        pc = 0x54b10a; continue; // 54b0fe: jmp 0x54b10a
      case 0x54b100:
        R.push(0xad9c64); // 54b100: push 0xad9c64
        R.push(0x9b8508); // 54b105: push 0x9b8508
        pc = 0x54b10a; continue;
      case 0x54b10a:
        R.push(0xae24ac); // 54b10a: push 0xae24ac
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 54b10f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 54b114: add esp, 0xc
        pc = 0x54b117; continue;
      case 0x54b117:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 54b117: xor esi, esi
        R.eax = (0x51eb851f) | 0; // 54b119: mov eax, 0x51eb851f
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54b11e: mov si, word ptr [ebp + 2]
        R.esi = (R.sub((R.esi >>> 0), 0x640, 32)) | 0; // 54b122: sub esi, 0x640
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 54b128: imul esi
        R.ecx = ((R.edx >>> 0)) | 0; // 54b12a: mov ecx, edx
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 54b12c: lea edx, [esi + esi*8]
        R.ecx = (R.sar((R.ecx >>> 0), 0x7, 32)) | 0; // 54b12f: sar ecx, 7
        R.eax = ((R.ecx >>> 0)) | 0; // 54b132: mov eax, ecx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 54b134: shr eax, 0x1f
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54b137: add ecx, eax
        R.eax = (((R.esi + R.edx * 8) | 0)) | 0; // 54b139: lea eax, [esi + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 54b13c: lea eax, [eax + eax*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54b13f: add ecx, eax
        R.eax = (0x51eb851f) | 0; // 54b141: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 54b146: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 54b148: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 54b14b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 54b14d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 54b150: add edx, eax
        R.eax = ((R.esi >>> 0)) | 0; // 54b152: mov eax, esi
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54b154: sub ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 54b156: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 54b157: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 54b15a: add eax, edx
        R.edx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 54b15c: movsx edx, word ptr [ebp]
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 54b160: sar eax, 2
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54b163: add ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54b165: add ecx, edx
        R.eax = ((R.ecx >>> 0)) | 0; // 54b167: mov eax, ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 54b169: mov ecx, dword ptr [ebp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 54b16c: test ecx, ecx
        if (R.zf) { pc = 0x54b171; continue; } // 54b16e: je 0x54b171
        pc = 0x54b170; continue;
      case 0x54b170:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54b170: dec eax
        pc = 0x54b171; continue;
      case 0x54b171:
        R.edx = R.eax < 0 ? -1 : 0; // 54b171: cdq 
        R.ecx = (0x7) | 0; // 54b172: mov ecx, 7
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54b177: idiv ecx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 54b179: test dx, dx
        if (R.cLE) { pc = 0x54b181; continue; } // 54b17c: jle 0x54b181
        pc = 0x54b17e; continue;
      case 0x54b17e:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 54b17e: dec edx
        pc = 0x54b188; continue; // 54b17f: jmp 0x54b188
      case 0x54b181:
        if (!R.zf) { pc = 0x54b188; continue; } // 54b181: jne 0x54b188
        pc = 0x54b183; continue;
      case 0x54b183:
        R.edx = (0x6) | 0; // 54b183: mov edx, 6
        pc = 0x54b188; continue;
      case 0x54b188:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54b188: movsx eax, dx
        R.sub((R.eax >>> 0), 0x6, 32); // 54b18b: cmp eax, 6
        if (!R.cBE) { pc = 0x54b22d; continue; } // 54b18e: ja 0x54b22d
        pc = 0x54b194; continue;
      case 0x54b194:
        pc = [0x54b1b2, 0x54b1c9, 0x54b1dd, 0x54b1f1, 0x54b205, 0x54b219, 0x54b19b][R.eax >>> 0]; continue; // 54b194: jmp dword ptr [eax*4 + 0x54b2c8]
      case 0x54b19b:
        R.push(0x9b8894); // 54b19b: push 0x9b8894
        R.push(0xae2478); // 54b1a0: push 0xae2478
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54b1a5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54b1aa: add esp, 8
        pc = 0x54b252; continue; // 54b1ad: jmp 0x54b252
      case 0x54b1b2:
        R.push(0x9b8890); // 54b1b2: push 0x9b8890
        R.push(0xae2478); // 54b1b7: push 0xae2478
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54b1bc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54b1c1: add esp, 8
        pc = 0x54b252; continue; // 54b1c4: jmp 0x54b252
      case 0x54b1c9:
        R.push(0x9b888c); // 54b1c9: push 0x9b888c
        R.push(0xae2478); // 54b1ce: push 0xae2478
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54b1d3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54b1d8: add esp, 8
        pc = 0x54b252; continue; // 54b1db: jmp 0x54b252
      case 0x54b1dd:
        R.push(0x9b8888); // 54b1dd: push 0x9b8888
        R.push(0xae2478); // 54b1e2: push 0xae2478
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54b1e7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54b1ec: add esp, 8
        pc = 0x54b252; continue; // 54b1ef: jmp 0x54b252
      case 0x54b1f1:
        R.push(0x9b8884); // 54b1f1: push 0x9b8884
        R.push(0xae2478); // 54b1f6: push 0xae2478
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54b1fb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54b200: add esp, 8
        pc = 0x54b252; continue; // 54b203: jmp 0x54b252
      case 0x54b205:
        R.push(0x9b8880); // 54b205: push 0x9b8880
        R.push(0xae2478); // 54b20a: push 0xae2478
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54b20f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54b214: add esp, 8
        pc = 0x54b252; continue; // 54b217: jmp 0x54b252
      case 0x54b219:
        R.push(0x9b887c); // 54b219: push 0x9b887c
        R.push(0xae2478); // 54b21e: push 0xae2478
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54b223: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54b228: add esp, 8
        pc = 0x54b252; continue; // 54b22b: jmp 0x54b252
      case 0x54b22d:
        R.edi = (0xad9c64) | 0; // 54b22d: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 54b232: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54b235: xor eax, eax
        R.str('repne scasb'); // 54b237: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 54b239: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 54b23b: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 54b23d: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 54b23f: mov esi, edi
        R.edi = (0xae2478) | 0; // 54b241: mov edi, 0xae2478
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 54b246: shr ecx, 2
        R.str('rep movsd'); // 54b249: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 54b24b: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 54b24d: and ecx, 3
        R.str('rep movsb'); // 54b250: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x54b252; continue;
      case 0x54b252:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 54b252: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54b256: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54b258: mov ax, word ptr [ebp + 2]
        R.push(0xae24ac); // 54b25c: push 0xae24ac
        R.push((R.eax >>> 0)); // 54b261: push eax
        R.push((R.ecx >>> 0)); // 54b262: push ecx
        R.call(0x54d210, { n: 1, thisEcx: false, calleeClean: false }); // 54b263: call 0x54d210
        R.edx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 54b268: movsx edx, word ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 54b26d: add esp, 4
        R.push((R.eax >>> 0)); // 54b270: push eax
        R.push(0x1); // 54b271: push 1
        R.push((R.edx >>> 0)); // 54b273: push edx
        R.call(0x90c310, { n: 2, thisEcx: false, calleeClean: false }); // 54b274: call 0x90c310
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54b279: add esp, 8
        R.push((R.eax >>> 0)); // 54b27c: push eax
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 54b27d: mov eax, dword ptr [esp + 0x22c]
        R.push(0xae2478); // 54b284: push 0xae2478
        R.push(0x9b87a0); // 54b289: push 0x9b87a0
        R.push((R.eax >>> 0)); // 54b28e: push eax
        R.call(0x66f4e0, { n: 7, thisEcx: false, calleeClean: false }); // 54b28f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 54b294: add esp, 0x1c
        R.eax = (0x1) | 0; // 54b297: mov eax, 1
        R.esi = (R.pop()) | 0; // 54b29c: pop esi
        R.ebx = (R.pop()) | 0; // 54b29d: pop ebx
        R.edi = (R.pop()) | 0; // 54b29e: pop edi
        R.ebp = (R.pop()) | 0; // 54b29f: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 54b2a0: add esp, 0x208
        return R.ret(3); // 54b2a6: ret 0xc
      default: throw new Error(`f_54ae10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
