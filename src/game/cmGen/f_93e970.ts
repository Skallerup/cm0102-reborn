// 0x93e970 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 936510=7, 93c200=5, 93c5e0=1, 93e5b0=1, 93e7d0=2, 93e970=7, 93f9a0=8, 93fd10=0t, 9409b0=15, 941480=1, 941f10=10, 942350=5, 942a40=2, 942f50=7, 944180=2, 9445d0=2, 9446e0=8, 944840=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93e970(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93e970;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93e970:
        R.esp = (R.sub((R.esp >>> 0), 0x84, 32)) | 0; // 93e970: sub esp, 0x84
        R.push((R.ebx >>> 0)); // 93e976: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xa4) | 0) >>> 0)) | 0; // 93e977: mov ebx, dword ptr [esp + 0xa4]
        R.push((R.ebp >>> 0)); // 93e97e: push ebp
        R.push((R.esi >>> 0)); // 93e97f: push esi
        R.esi = (R.m.u32(((R.esp + 0x94) | 0) >>> 0)) | 0; // 93e980: mov esi, dword ptr [esp + 0x94]
        R.push((R.edi >>> 0)); // 93e987: push edi
        R.edi = ((R.ebx >>> 0)) | 0; // 93e988: mov edi, ebx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 93e98a: xor ebp, ebp
        R.edi = (R.logic((R.edi >>> 0) & 0x80, 32)) | 0; // 93e98c: and edi, 0x80
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 93e992: mov dword ptr [esp + 0x1c], ebp
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 93e996: mov dword ptr [esp + 0x28], edi
        if (R.zf) { pc = 0x93e9fc; continue; } // 93e99a: je 0x93e9fc
        pc = 0x93e99c; continue;
      case 0x93e99c:
        R.eax = (R.m.u32(((R.esi + 0x139) | 0) >>> 0)) | 0; // 93e99c: mov eax, dword ptr [esi + 0x139]
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 93e9a2: mov eax, dword ptr [eax + 0xc]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 93e9a5: cmp eax, ebp
        if (R.zf) { pc = 0x93e9ec; continue; } // 93e9a7: je 0x93e9ec
        pc = 0x93e9a9; continue;
      case 0x93e9a9:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93e9a9: mov cx, word ptr [eax + 0x38]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x7d0, 16); // 93e9ad: cmp cx, 0x7d0
        if (R.zf) { pc = 0x93e9ec; continue; } // 93e9b2: je 0x93e9ec
        pc = 0x93e9b4; continue;
      case 0x93e9b4:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x7d1, 16); // 93e9b4: cmp cx, 0x7d1
        if (R.zf) { pc = 0x93e9ec; continue; } // 93e9b9: je 0x93e9ec
        pc = 0x93e9bb; continue;
      case 0x93e9bb:
        R.eax = (((R.m.u16(((R.eax + 0x32) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e9bb: movsx eax, word ptr [eax + 0x32]
        R.ecx = (R.m.u32(((R.esi + 0xe6) | 0) >>> 0)) | 0; // 93e9bf: mov ecx, dword ptr [esi + 0xe6]
        R.ebx = (R.logic((R.ebx >>> 0) & 0xfffe, 32)) | 0; // 93e9c5: and ebx, 0xfffe
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 93e9cb: cmp ecx, eax
        R.m.w32(((R.esp + 0xb0) | 0) >>> 0, (R.ebx >>> 0)); // 93e9cd: mov dword ptr [esp + 0xb0], ebx
        if (R.cL) { pc = 0x93e9de; continue; } // 93e9d4: jl 0x93e9de
        pc = 0x93e9d6; continue;
      case 0x93e9d6:
        R.sub(R.m.u32(((R.esi + 0xea) | 0) >>> 0), (R.eax >>> 0), 32); // 93e9d6: cmp dword ptr [esi + 0xea], eax
        if (!R.cL) { pc = 0x93ea0c; continue; } // 93e9dc: jge 0x93ea0c
        pc = 0x93e9de; continue;
      case 0x93e9de:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93e9de: xor edi, edi
        R.ebx = (R.logic((R.ebx >>> 0) & 0xff7f, 32)) | 0; // 93e9e0: and ebx, 0xff7f
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 93e9e6: mov dword ptr [esp + 0x28], edi
        pc = 0x93e9f5; continue; // 93e9ea: jmp 0x93e9f5
      case 0x93e9ec:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93e9ec: xor edi, edi
        R.ebx = (R.logic((R.ebx >>> 0) | 0x1, 32)) | 0; // 93e9ee: or ebx, 1
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 93e9f1: mov dword ptr [esp + 0x28], edi
        pc = 0x93e9f5; continue;
      case 0x93e9f5:
        R.m.w32(((R.esp + 0xb0) | 0) >>> 0, (R.ebx >>> 0)); // 93e9f5: mov dword ptr [esp + 0xb0], ebx
        pc = 0x93e9fc; continue;
      case 0x93e9fc:
        R.logic((R.ebx >>> 0) & 0x281, 32); // 93e9fc: test ebx, 0x281
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x1); // 93ea02: mov dword ptr [esp + 0x34], 1
        if (!R.zf) { pc = 0x93ea10; continue; } // 93ea0a: jne 0x93ea10
        pc = 0x93ea0c; continue;
      case 0x93ea0c:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebp >>> 0)); // 93ea0c: mov dword ptr [esp + 0x34], ebp
        pc = 0x93ea10; continue;
      case 0x93ea10:
        R.eax = ((R.ebx >>> 0)) | 0; // 93ea10: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 93ea12: and eax, 0x200
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 93ea17: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 93ea19: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0x3, 32)) | 0; // 93ea1b: and eax, 3
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 93ea1e: mov dword ptr [esp + 0x2c], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93ea22: mov al, byte ptr [esp + 0xac]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 93ea29: cmp al, 5
        if (R.cBE) { pc = 0x93ea3e; continue; } // 93ea2b: jbe 0x93ea3e
        pc = 0x93ea2d; continue;
      case 0x93ea2d:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93ea2d: mov ecx, dword ptr [esi + 4]
        R.push(0x2713); // 93ea30: push 0x2713
        R.push((R.ecx >>> 0)); // 93ea35: push ecx
        R.call(0x944180, { n: 2, thisEcx: false, calleeClean: false }); // 93ea36: call 0x944180
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93ea3b: add esp, 8
        pc = 0x93ea3e; continue;
      case 0x93ea3e:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x137) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93ea3e: mov dx, word ptr [esi + 0x137]
        R.push(0x1); // 93ea45: push 1
        R.push((R.esi >>> 0)); // 93ea47: push esi
        R.m.w16(((R.esp + 0x44) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93ea48: mov word ptr [esp + 0x44], dx
        R.call(0x93e7d0, { n: 2, thisEcx: false, calleeClean: false }); // 93ea4d: call 0x93e7d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93ea52: add esp, 8
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 93ea55: test bl, 8
        if (R.zf) { pc = 0x93eab2; continue; } // 93ea58: je 0x93eab2
        pc = 0x93ea5a; continue;
      case 0x93ea5a:
        R.edx = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 93ea5a: mov edx, dword ptr [esp + 0x9c]
        R.eax = (((R.esp + 0x54) | 0)) | 0; // 93ea61: lea eax, [esp + 0x54]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 93ea65: lea ecx, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 93ea69: push eax
        R.eax = (R.m.u32(((R.esi + 0x139) | 0) >>> 0)) | 0; // 93ea6a: mov eax, dword ptr [esi + 0x139]
        R.push((R.ecx >>> 0)); // 93ea70: push ecx
        R.push((R.edi >>> 0)); // 93ea71: push edi
        R.push((R.edx >>> 0)); // 93ea72: push edx
        R.push((R.eax >>> 0)); // 93ea73: push eax
        R.call(0x942350, { n: 0, thisEcx: false, calleeClean: false }); // 93ea74: call 0x942350
        R.ecx = (R.m.u32(((R.esp + 0xb0) | 0) >>> 0)) | 0; // 93ea79: mov ecx, dword ptr [esp + 0xb0]
        R.edx = (R.m.u32(((R.esi + 0x139) | 0) >>> 0)) | 0; // 93ea80: mov edx, dword ptr [esi + 0x139]
        R.push((R.ecx >>> 0)); // 93ea86: push ecx
        R.push((R.edx >>> 0)); // 93ea87: push edx
        R.edi = ((R.eax >>> 0)) | 0; // 93ea88: mov edi, eax
        R.call(0x942f50, { n: 7, thisEcx: false, calleeClean: false }); // 93ea8a: call 0x942f50
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 93ea8f: mov dword ptr [esp + 0x38], eax
        R.eax = (R.m.u32(((R.esp + 0xbc) | 0) >>> 0)) | 0; // 93ea93: mov eax, dword ptr [esp + 0xbc]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 93ea9a: add esp, 0x1c
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 93ea9d: cmp eax, ebp
        if (!R.zf) { pc = 0x93eb1a; continue; } // 93ea9f: jne 0x93eb1a
        pc = 0x93eaa1; continue;
      case 0x93eaa1:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x9c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93eaa1: mov ax, word ptr [esp + 0x9c]
        R.m.w16(((R.esi + 0xcc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93eaa9: mov word ptr [esi + 0xcc], ax
        pc = 0x93eb1a; continue; // 93eab0: jmp 0x93eb1a
      case 0x93eab2:
        R.eax = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 93eab2: mov eax, dword ptr [esp + 0x9c]
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 93eab9: lea ecx, [esp + 0x54]
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 93eabd: lea edx, [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 93eac1: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x139) | 0) >>> 0)) | 0; // 93eac2: mov ecx, dword ptr [esi + 0x139]
        R.push((R.edx >>> 0)); // 93eac8: push edx
        R.push((R.edi >>> 0)); // 93eac9: push edi
        R.push((R.eax >>> 0)); // 93eaca: push eax
        R.push((R.ecx >>> 0)); // 93eacb: push ecx
        R.call(0x942a40, { n: 2, thisEcx: false, calleeClean: false }); // 93eacc: call 0x942a40
        R.edx = (R.m.u32(((R.esi + 0x139) | 0) >>> 0)) | 0; // 93ead1: mov edx, dword ptr [esi + 0x139]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93ead7: add esp, 8
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 93eada: and eax, 0xffff
        R.push((R.eax >>> 0)); // 93eadf: push eax
        R.push((R.edx >>> 0)); // 93eae0: push edx
        R.call(0x942350, { n: 5, thisEcx: false, calleeClean: false }); // 93eae1: call 0x942350
        R.edi = ((R.eax >>> 0)) | 0; // 93eae6: mov edi, eax
        R.eax = (R.m.u32(((R.esp + 0xb4) | 0) >>> 0)) | 0; // 93eae8: mov eax, dword ptr [esp + 0xb4]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 93eaef: add esp, 0x14
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 93eaf2: cmp eax, ebp
        if (!R.zf) { pc = 0x93eb01; continue; } // 93eaf4: jne 0x93eb01
        pc = 0x93eaf6; continue;
      case 0x93eaf6:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x71) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93eaf6: mov ax, word ptr [edi + 0x71]
        R.m.w16(((R.esi + 0xcc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93eafa: mov word ptr [esi + 0xcc], ax
        pc = 0x93eb01; continue;
      case 0x93eb01:
        R.eax = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 93eb01: mov eax, dword ptr [esp + 0x9c]
        R.sub((R.eax >>> 0), 0x30, 32); // 93eb08: cmp eax, 0x30
        if (R.cL) { pc = 0x93eb1a; continue; } // 93eb0b: jl 0x93eb1a
        pc = 0x93eb0d; continue;
      case 0x93eb0d:
        R.sub((R.eax >>> 0), 0x39, 32); // 93eb0d: cmp eax, 0x39
        if (!R.cLE) { pc = 0x93eb1a; continue; } // 93eb10: jg 0x93eb1a
        pc = 0x93eb12; continue;
      case 0x93eb12:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 93eb12: mov dword ptr [esp + 0x1c], 1
        pc = 0x93eb1a; continue;
      case 0x93eb1a:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 93eb1a: cmp edi, ebp
        if (!R.zf) { pc = 0x93eb2f; continue; } // 93eb1c: jne 0x93eb2f
        pc = 0x93eb1e; continue;
      case 0x93eb1e:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93eb1e: mov ecx, dword ptr [esi + 4]
        R.push(0x2715); // 93eb21: push 0x2715
        R.push((R.ecx >>> 0)); // 93eb26: push ecx
        R.call(0x944180, { n: 2, thisEcx: false, calleeClean: false }); // 93eb27: call 0x944180
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93eb2c: add esp, 8
        pc = 0x93eb2f; continue;
      case 0x93eb2f:
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.edi >>> 0)); // 93eb2f: mov dword ptr [esi + 0xc8], edi
        R.sub(R.m.u16(((R.edi + 0x34) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 93eb35: cmp word ptr [edi + 0x34], bp
        if (!R.cL) { pc = 0x93f0b3; continue; } // 93eb39: jge 0x93f0b3
        pc = 0x93eb3f; continue;
      case 0x93eb3f:
        R.edx = (R.m.u32(((R.edi + 0x60) | 0) >>> 0)) | 0; // 93eb3f: mov edx, dword ptr [edi + 0x60]
        R.eax = (R.m.u32(((R.edi + 0x54) | 0) >>> 0)) | 0; // 93eb42: mov eax, dword ptr [edi + 0x54]
        R.ecx = (R.m.u32(((R.edi + 0x64) | 0) >>> 0)) | 0; // 93eb45: mov ecx, dword ptr [edi + 0x64]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.edx >>> 0)); // 93eb48: mov dword ptr [esp + 0x58], edx
        R.m.w32(((R.edi + 0x54) | 0) >>> 0, (R.ebp >>> 0)); // 93eb4c: mov dword ptr [edi + 0x54], ebp
        R.m.w32(((R.edi + 0x60) | 0) >>> 0, (R.ebp >>> 0)); // 93eb4f: mov dword ptr [edi + 0x60], ebp
        R.m.w32(((R.edi + 0x64) | 0) >>> 0, (R.ebp >>> 0)); // 93eb52: mov dword ptr [edi + 0x64], ebp
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 93eb55: mov edx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 93eb58: mov dword ptr [esp + 0x44], ecx
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 93eb5c: mov ecx, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.edx >>> 0)); // 93eb5f: mov dword ptr [esp + 0x5c], edx
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 93eb63: mov edx, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ecx >>> 0)); // 93eb66: mov dword ptr [esp + 0x60], ecx
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 93eb6a: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.edx >>> 0)); // 93eb6d: mov dword ptr [esp + 0x64], edx
        R.edx = (R.m.u32(((R.esi + 0xe6) | 0) >>> 0)) | 0; // 93eb71: mov edx, dword ptr [esi + 0xe6]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.ecx >>> 0)); // 93eb77: mov dword ptr [esp + 0x68], ecx
        R.ecx = (R.m.u32(((R.esi + 0xea) | 0) >>> 0)) | 0; // 93eb7b: mov ecx, dword ptr [esi + 0xea]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0x9d, 8)) & 0xff) << 0)) | 0; // 93eb81: and bl, 0x9d
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 93eb84: mov dword ptr [esp + 0x38], edx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 93eb88: mov dword ptr [esp + 0x40], ecx
        R.ecx = (R.m.u32(((R.esi + 0x12f) | 0) >>> 0)) | 0; // 93eb8c: mov ecx, dword ptr [esi + 0x12f]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xc, 8)) & 0xff) << 0)) | 0; // 93eb92: or bl, 0xc
        R.edx = ((R.edx & 0xffff0000) | (((R.logic(((R.edx >>> 0) & 0xffff) ^ ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 93eb95: xor dx, dx
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 93eb98: mov dl, bl
        R.sub((R.ecx >>> 0), 0x2, 32); // 93eb9a: cmp ecx, 2
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebp >>> 0)); // 93eb9d: mov dword ptr [esp + 0x50], ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 93eba1: mov dword ptr [esp + 0x24], ebp
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 93eba5: mov dword ptr [esp + 0x48], eax
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93eba9: mov word ptr [esp + 0x14], dx
        if (R.zf) { pc = 0x93ebb8; continue; } // 93ebae: je 0x93ebb8
        pc = 0x93ebb0; continue;
      case 0x93ebb0:
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 0x3, 16); // 93ebb0: cmp word ptr [esp + 0x2c], 3
        if (!R.zf) { pc = 0x93ebc0; continue; } // 93ebb6: jne 0x93ebc0
        pc = 0x93ebb8; continue;
      case 0x93ebb8:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.logic(R.m.u32(((R.esp + 0x14) | 0) >>> 0) & 0xfdfe, 32)); // 93ebb8: and dword ptr [esp + 0x14], 0xfdfe
        pc = 0x93ebc0; continue;
      case 0x93ebc0:
        R.ebp = ((R.eax >>> 0)) | 0; // 93ebc0: mov ebp, eax
        pc = 0x93ebc2; continue;
      case 0x93ebc2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93ebc2: mov ax, word ptr [ebp]
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93ebc6: mov edi, dword ptr [esp + 0x24]
        R.edi = (R.logic((R.edi >>> 0) | (R.eax >>> 0), 32)) | 0; // 93ebca: or edi, eax
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 93ebcc: add ebp, 2
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 93ebcf: mov dword ptr [esp + 0x24], edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93ebd3: xor edi, edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93ebd5: mov di, word ptr [ebp]
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 93ebd9: add ebp, 2
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 93ebdc: test al, 1
        R.ecx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ebde: movsx ecx, word ptr [ebp]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 93ebe2: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 93ebe6: mov dword ptr [esp + 0x30], edi
        if (R.zf) { pc = 0x93ec00; continue; } // 93ebea: je 0x93ec00
        pc = 0x93ebec; continue;
      case 0x93ebec:
        R.edx = (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ebec: movsx edx, word ptr [ebp + 2]
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 93ebf0: add ebp, 2
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 93ebf3: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 93ebf7: mov dword ptr [esp + 0x20], edx
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 93ebfb: add ebp, 2
        pc = 0x93ec2b; continue; // 93ebfe: jmp 0x93ec2b
      case 0x93ec00:
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 93ec00: add ebp, 2
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 93ec03: test al, 2
        if (R.zf) { pc = 0x93ec17; continue; } // 93ec05: je 0x93ec17
        pc = 0x93ec07; continue;
      case 0x93ec07:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 93ec07: movsx edx, cl
        R.ecx = (R.sar((R.ecx >>> 0), 0x8, 32)) | 0; // 93ec0a: sar ecx, 8
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 93ec0d: mov dword ptr [esp + 0x20], edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 93ec11: mov dword ptr [esp + 0x10], ecx
        pc = 0x93ec2b; continue; // 93ec15: jmp 0x93ec2b
      case 0x93ec17:
        R.edx = ((R.ecx >>> 0)) | 0; // 93ec17: mov edx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 93ec19: and edx, 0xff
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 93ec1f: mov dword ptr [esp + 0x20], edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93ec23: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 8) & 0xff)) & 0xff) << 0)) | 0; // 93ec25: mov dl, ch
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 93ec27: mov dword ptr [esp + 0x10], edx
        pc = 0x93ec2b; continue;
      case 0x93ec2b:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 93ec2b: xor ebx, ebx
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 93ec2d: test al, 2
        if (R.zf) { pc = 0x93ec86; continue; } // 93ec2f: je 0x93ec86
        pc = 0x93ec31; continue;
      case 0x93ec31:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93ec31: mov edx, dword ptr [esp + 0x10]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x137) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93ec35: mov di, word ptr [esi + 0x137]
        { const p = BigInt(((R.m.u32(((R.esi + 0xe6) | 0) >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 93ec3c: imul edx, dword ptr [esi + 0xe6]
        R.ecx = ((R.edi >>> 0)) | 0; // 93ec43: mov ecx, edi
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 93ec45: and ecx, 0xffff
        R.eax = ((R.ecx >>> 0)) | 0; // 93ec4b: mov eax, ecx
        R.eax = (R.shr((R.eax >>> 0), 0x1, 32)) | 0; // 93ec4d: shr eax, 1
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 93ec4f: shl edx, 6
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93ec52: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 93ec54: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 93ec55: idiv ecx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93ec57: mov edx, dword ptr [esp + 0x20]
        R.ecx = ((R.edi >>> 0)) | 0; // 93ec5b: mov ecx, edi
        { const p = BigInt(((R.m.u32(((R.esi + 0xea) | 0) >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 93ec5d: imul edx, dword ptr [esi + 0xea]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 93ec64: and ecx, 0xffff
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 93ec6a: mov edi, dword ptr [esp + 0x30]
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 93ec6e: shl edx, 6
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 93ec71: mov dword ptr [esp + 0x10], eax
        R.eax = ((R.ecx >>> 0)) | 0; // 93ec75: mov eax, ecx
        R.eax = (R.shr((R.eax >>> 0), 0x1, 32)) | 0; // 93ec77: shr eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93ec79: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 93ec7b: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 93ec7c: idiv ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 93ec7e: mov dword ptr [esp + 0x20], eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93ec82: mov eax, dword ptr [esp + 0x18]
        pc = 0x93ec86; continue;
      case 0x93ec86:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 93ec86: test al, 8
        if (R.zf) { pc = 0x93ec99; continue; } // 93ec88: je 0x93ec99
        pc = 0x93ec8a; continue;
      case 0x93ec8a:
        R.eax = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ec8a: movsx eax, word ptr [ebp]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 93ec8e: shl eax, 2
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93ec91: xor edx, edx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93ec93: xor edi, edi
        R.ecx = ((R.eax >>> 0)) | 0; // 93ec95: mov ecx, eax
        pc = 0x93ecd6; continue; // 93ec97: jmp 0x93ecd6
      case 0x93ec99:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 93ec99: test al, 0x40
        if (R.zf) { pc = 0x93ecad; continue; } // 93ec9b: je 0x93ecad
        pc = 0x93ec9d; continue;
      case 0x93ec9d:
        R.eax = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ec9d: movsx eax, word ptr [ebp]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 93eca1: shl eax, 2
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 93eca4: add ebp, 2
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93eca7: xor edx, edx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93eca9: xor edi, edi
        pc = 0x93eccf; continue; // 93ecab: jmp 0x93eccf
      case 0x93ecad:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 93ecad: test al, 0x80
        if (R.zf) { pc = 0x93ed0a; continue; } // 93ecaf: je 0x93ed0a
        pc = 0x93ecb1; continue;
      case 0x93ecb1:
        R.eax = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ecb1: movsx eax, word ptr [ebp]
        R.edx = (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ecb5: movsx edx, word ptr [ebp + 2]
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 93ecb9: add ebp, 2
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 93ecbc: add ebp, 2
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 93ecbf: shl eax, 2
        R.edi = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ecc2: movsx edi, word ptr [ebp]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 93ecc6: shl edx, 2
        R.edi = (R.shl((R.edi >>> 0), 0x2, 32)) | 0; // 93ecc9: shl edi, 2
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 93eccc: add ebp, 2
        pc = 0x93eccf; continue;
      case 0x93eccf:
        R.ecx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 93eccf: movsx ecx, word ptr [ebp]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 93ecd3: shl ecx, 2
        pc = 0x93ecd6; continue;
      case 0x93ecd6:
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 93ecd6: add ebp, 2
        R.sub((R.eax >>> 0), 0x10000, 32); // 93ecd9: cmp eax, 0x10000
        R.ebx = (0x1) | 0; // 93ecde: mov ebx, 1
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 93ece3: mov dword ptr [esi + 8], eax
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 93ece6: mov dword ptr [esi + 0xc], edx
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 93ece9: mov dword ptr [esi + 0x10], edi
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 93ecec: mov dword ptr [esi + 0x14], ecx
        if (!R.zf) { pc = 0x93ed01; continue; } // 93ecef: jne 0x93ed01
        pc = 0x93ecf1; continue;
      case 0x93ecf1:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 93ecf1: test edx, edx
        if (!R.zf) { pc = 0x93ed01; continue; } // 93ecf3: jne 0x93ed01
        pc = 0x93ecf5; continue;
      case 0x93ecf5:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 93ecf5: test edi, edi
        if (!R.zf) { pc = 0x93ed01; continue; } // 93ecf7: jne 0x93ed01
        pc = 0x93ecf9; continue;
      case 0x93ecf9:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 93ecf9: cmp ecx, eax
        if (!R.zf) { pc = 0x93ed01; continue; } // 93ecfb: jne 0x93ed01
        pc = 0x93ecfd; continue;
      case 0x93ecfd:
        R.eax = ((R.ebx >>> 0)) | 0; // 93ecfd: mov eax, ebx
        pc = 0x93ed03; continue; // 93ecff: jmp 0x93ed03
      case 0x93ed01:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93ed01: xor eax, eax
        pc = 0x93ed03; continue;
      case 0x93ed03:
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 93ed03: mov edi, dword ptr [esp + 0x30]
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 93ed07: mov dword ptr [esi + 0x1c], eax
        pc = 0x93ed0a; continue;
      case 0x93ed0a:
        R.ecx = (R.m.u32(((R.esp + 0xa0) | 0) >>> 0)) | 0; // 93ed0a: mov ecx, dword ptr [esp + 0xa0]
        R.edx = (R.m.u32(((R.esp + 0xa8) | 0) >>> 0)) | 0; // 93ed11: mov edx, dword ptr [esp + 0xa8]
        R.eax = ((R.ecx >>> 0)) | 0; // 93ed18: mov eax, ecx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 93ed1a: inc ecx
        R.m.w32(((R.esp + 0xa0) | 0) >>> 0, (R.ecx >>> 0)); // 93ed1b: mov dword ptr [esp + 0xa0], ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93ed22: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 93ed26: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xa8) | 0) >>> 0)) | 0; // 93ed27: mov ecx, dword ptr [esp + 0xa8]
        R.push(0x0); // 93ed2e: push 0
        R.push((R.edx >>> 0)); // 93ed30: push edx
        R.push((R.ecx >>> 0)); // 93ed31: push ecx
        R.push((R.eax >>> 0)); // 93ed32: push eax
        R.push((R.edi >>> 0)); // 93ed33: push edi
        R.push((R.esi >>> 0)); // 93ed34: push esi
        R.call(0x93e970, { n: 7, thisEcx: false, calleeClean: false }); // 93ed35: call 0x93e970
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 93ed3a: add esp, 0x1c
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 93ed3d: test ebx, ebx
        if (R.zf) { pc = 0x93ed90; continue; } // 93ed3f: je 0x93ed90
        pc = 0x93ed41; continue;
      case 0x93ed41:
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 93ed41: mov eax, dword ptr [esp + 0x5c]
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 93ed45: mov ecx, dword ptr [esp + 0x60]
        R.edx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 93ed49: mov edx, dword ptr [esp + 0x64]
        R.edi = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 93ed4d: mov edi, dword ptr [esp + 0x68]
        R.sub((R.eax >>> 0), 0x10000, 32); // 93ed51: cmp eax, 0x10000
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 93ed56: mov dword ptr [esi + 8], eax
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 93ed59: mov dword ptr [esi + 0xc], ecx
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 93ed5c: mov dword ptr [esi + 0x10], edx
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 93ed5f: mov dword ptr [esi + 0x14], edi
        if (!R.zf) { pc = 0x93ed77; continue; } // 93ed62: jne 0x93ed77
        pc = 0x93ed64; continue;
      case 0x93ed64:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93ed64: test ecx, ecx
        if (!R.zf) { pc = 0x93ed77; continue; } // 93ed66: jne 0x93ed77
        pc = 0x93ed68; continue;
      case 0x93ed68:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 93ed68: test edx, edx
        if (!R.zf) { pc = 0x93ed77; continue; } // 93ed6a: jne 0x93ed77
        pc = 0x93ed6c; continue;
      case 0x93ed6c:
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 93ed6c: cmp edi, eax
        if (!R.zf) { pc = 0x93ed77; continue; } // 93ed6e: jne 0x93ed77
        pc = 0x93ed70; continue;
      case 0x93ed70:
        R.eax = (0x1) | 0; // 93ed70: mov eax, 1
        pc = 0x93ed79; continue; // 93ed75: jmp 0x93ed79
      case 0x93ed77:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93ed77: xor eax, eax
        pc = 0x93ed79; continue;
      case 0x93ed79:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93ed79: mov edx, dword ptr [esp + 0x38]
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 93ed7d: mov dword ptr [esi + 0x1c], eax
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93ed80: mov eax, dword ptr [esp + 0x40]
        R.m.w32(((R.esi + 0xe6) | 0) >>> 0, (R.edx >>> 0)); // 93ed84: mov dword ptr [esi + 0xe6], edx
        R.m.w32(((R.esi + 0xea) | 0) >>> 0, (R.eax >>> 0)); // 93ed8a: mov dword ptr [esi + 0xea], eax
        pc = 0x93ed90; continue;
      case 0x93ed90:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93ed90: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93ed94: mov edx, dword ptr [esp + 0x10]
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93ed98: mov ebx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esi + 0xc8) | 0) >>> 0)) | 0; // 93ed9c: mov eax, dword ptr [esi + 0xc8]
        R.push((R.ecx >>> 0)); // 93eda2: push ecx
        R.push((R.edx >>> 0)); // 93eda3: push edx
        R.push((R.ebx >>> 0)); // 93eda4: push ebx
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 93eda5: lea ecx, [esp + 0x5c]
        R.push((R.eax >>> 0)); // 93eda9: push eax
        R.push((R.ecx >>> 0)); // 93edaa: push ecx
        R.call(0x93c200, { n: 5, thisEcx: false, calleeClean: false }); // 93edab: call 0x93c200
        R.eax = (R.m.u32(((R.esi + 0xc8) | 0) >>> 0)) | 0; // 93edb0: mov eax, dword ptr [esi + 0xc8]
        R.edi = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 93edb6: mov edi, dword ptr [esp + 0x64]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 93edba: add esp, 0x14
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 93edbd: cmp edi, eax
        if (R.zf) { pc = 0x93edce; continue; } // 93edbf: je 0x93edce
        pc = 0x93edc1; continue;
      case 0x93edc1:
        R.push((R.eax >>> 0)); // 93edc1: push eax
        R.call(0x93c5e0, { n: 1, thisEcx: false, calleeClean: false }); // 93edc2: call 0x93c5e0
        R.edi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 93edc7: mov edi, dword ptr [esp + 0x54]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93edcb: add esp, 4
        pc = 0x93edce; continue;
      case 0x93edce:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 93edce: test bl, 0x20
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, 0x0); // 93edd1: mov dword ptr [esi + 0xc8], 0
        if (!R.zf) { pc = 0x93ebc2; continue; } // 93eddb: jne 0x93ebc2
        pc = 0x93ede1; continue;
      case 0x93ede1:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93ede1: mov eax, dword ptr [esi + 4]
        R.ebx = (((R.edi + 0x60) | 0)) | 0; // 93ede4: lea ebx, [edi + 0x60]
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.edi >>> 0)); // 93ede7: mov dword ptr [esi + 0xc8], edi
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 93eded: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((R.eax + 0x5c) | 0) >>> 0)) | 0; // 93edef: mov edx, dword ptr [eax + 0x5c]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 93edf2: cmp ecx, edx
        if (!R.zf) { pc = 0x93ee02; continue; } // 93edf4: jne 0x93ee02
        pc = 0x93edf6; continue;
      case 0x93edf6:
        R.m.w32(((R.eax + 0x8c) | 0) >>> 0, 0x1); // 93edf6: mov dword ptr [eax + 0x8c], 1
        pc = 0x93ee0c; continue; // 93ee00: jmp 0x93ee0c
      case 0x93ee02:
        R.push((R.ecx >>> 0)); // 93ee02: push ecx
        R.push((R.eax >>> 0)); // 93ee03: push eax
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 93ee04: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93ee09: add esp, 8
        pc = 0x93ee0c; continue;
      case 0x93ee0c:
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 93ee0c: mov edx, dword ptr [esp + 0x58]
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93ee10: mov eax, dword ptr [esp + 0x44]
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 93ee14: mov ecx, dword ptr [esp + 0x48]
        R.m.w32(((R.ebx) | 0) >>> 0, (R.edx >>> 0)); // 93ee18: mov dword ptr [ebx], edx
        R.m.w32(((R.edi + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 93ee1a: mov dword ptr [edi + 0x64], eax
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93ee1d: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 93ee20: push ecx
        R.push((R.edx >>> 0)); // 93ee21: push edx
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 93ee22: call 0x9445d0
        R.eax = (R.m.u32(((R.edi + 0x50) | 0) >>> 0)) | 0; // 93ee27: mov eax, dword ptr [edi + 0x50]
        R.ebx = (R.m.u32(((R.edi + 0x4c) | 0) >>> 0)) | 0; // 93ee2a: mov ebx, dword ptr [edi + 0x4c]
        R.ebp = (((R.m.u16(((R.edi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ee2d: movsx ebp, word ptr [edi + 0x36]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 93ee31: mov dword ptr [esp + 0x1c], eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93ee35: mov eax, dword ptr [esp + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93ee39: add esp, 8
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 93ee3c: mov dword ptr [esp + 0x20], ebx
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 93ee40: test ah, 2
        if (!R.zf) { pc = 0x93eee9; continue; } // 93ee43: jne 0x93eee9
        pc = 0x93ee49; continue;
      case 0x93ee49:
        R.ecx = (R.m.u32(((R.edi + 0x40) | 0) >>> 0)) | 0; // 93ee49: mov ecx, dword ptr [edi + 0x40]
        R.m.w16(((R.ecx + R.ebp * 2) | 0) >>> 0, 0x0); // 93ee4c: mov word ptr [ecx + ebp*2], 0
        R.edx = (R.m.u32(((R.esi + 0xc8) | 0) >>> 0)) | 0; // 93ee52: mov edx, dword ptr [esi + 0xc8]
        R.eax = (R.m.u32(((R.edi + 0x40) | 0) >>> 0)) | 0; // 93ee58: mov eax, dword ptr [edi + 0x40]
        R.ecx = (((R.m.u16(((R.edx + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ee5b: movsx ecx, word ptr [edx + 0x36]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93ee5f: mov dx, word ptr [eax + ecx*2]
        R.ecx = (((R.m.u16(((R.edi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ee63: movsx ecx, word ptr [edi + 0x36]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x4c) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 93ee67: add dx, word ptr [esp + 0x4c]
        R.m.w16(((R.eax + R.ecx * 2 + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93ee6c: mov word ptr [eax + ecx*2 + 2], dx
        R.edx = (R.m.u32(((R.edi + 0x40) | 0) >>> 0)) | 0; // 93ee71: mov edx, dword ptr [edi + 0x40]
        R.eax = (((R.m.u16(((R.edi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ee74: movsx eax, word ptr [edi + 0x36]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x137) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93ee78: mov cx, word ptr [esi + 0x137]
        R.eax = (((R.m.u16(((R.edx + R.eax * 2 + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ee7f: movsx eax, word ptr [edx + eax*2 + 2]
        { const p = BigInt(((R.m.u32(((R.esi + 0xe6) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 93ee84: imul eax, dword ptr [esi + 0xe6]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 93ee8b: and ecx, 0xffff
        R.edx = ((R.ecx >>> 0)) | 0; // 93ee91: mov edx, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 93ee93: shl eax, 6
        R.edx = (R.shr((R.edx >>> 0), 0x1, 32)) | 0; // 93ee96: shr edx, 1
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93ee98: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 93ee9a: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 93ee9b: idiv ecx
        R.ecx = (((R.m.u16(((R.edi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ee9d: movsx ecx, word ptr [edi + 0x36]
        R.edx = (R.m.u32(((R.edi + 0x4c) | 0) >>> 0)) | 0; // 93eea1: mov edx, dword ptr [edi + 0x4c]
        R.m.w32(((R.edx + R.ecx * 4 + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 93eea4: mov dword ptr [edx + ecx*4 + 4], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93eea8: mov al, byte ptr [esp + 0xb0]
        R.logic(((R.eax >>> 0) & 0xff) & 0x81, 8); // 93eeaf: test al, 0x81
        if (R.zf) { pc = 0x93eedb; continue; } // 93eeb1: je 0x93eedb
        pc = 0x93eeb3; continue;
      case 0x93eeb3:
        R.eax = (((R.m.u16(((R.edi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93eeb3: movsx eax, word ptr [edi + 0x36]
        R.ecx = (R.m.u32(((R.edi + 0x4c) | 0) >>> 0)) | 0; // 93eeb7: mov ecx, dword ptr [edi + 0x4c]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4 + 0x4) | 0) >>> 0)) | 0; // 93eeba: mov edx, dword ptr [ecx + eax*4 + 4]
        R.eax = (((R.ecx + R.eax * 4 + 0x4) | 0)) | 0; // 93eebe: lea eax, [ecx + eax*4 + 4]
        R.edx = (R.add((R.edx >>> 0), 0x20, 32)) | 0; // 93eec2: add edx, 0x20
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 93eec5: mov dword ptr [eax], edx
        R.eax = (R.m.u32(((R.edi + 0x4c) | 0) >>> 0)) | 0; // 93eec7: mov eax, dword ptr [edi + 0x4c]
        R.edx = (((R.m.u16(((R.edi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93eeca: movsx edx, word ptr [edi + 0x36]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4 + 0x4) | 0) >>> 0)) | 0; // 93eece: mov ecx, dword ptr [eax + edx*4 + 4]
        R.eax = (((R.eax + R.edx * 4 + 0x4) | 0)) | 0; // 93eed2: lea eax, [eax + edx*4 + 4]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffffffc0, 32)) | 0; // 93eed6: and ecx, 0xffffffc0
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 93eed9: mov dword ptr [eax], ecx
        pc = 0x93eedb; continue;
      case 0x93eedb:
        R.ecx = (((R.m.u16(((R.edi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93eedb: movsx ecx, word ptr [edi + 0x36]
        R.edx = (R.m.u32(((R.edi + 0x4c) | 0) >>> 0)) | 0; // 93eedf: mov edx, dword ptr [edi + 0x4c]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, 0x0); // 93eee2: mov dword ptr [edx + ecx*4], 0
        pc = 0x93eee9; continue;
      case 0x93eee9:
        R.logic(R.m.u8(((R.esp + 0xb0) | 0) >>> 0) & 0x80, 8); // 93eee9: test byte ptr [esp + 0xb0], 0x80
        if (!R.zf) { pc = 0x93ef14; continue; } // 93eef1: jne 0x93ef14
        pc = 0x93eef3; continue;
      case 0x93eef3:
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 0x3, 16); // 93eef3: cmp word ptr [esp + 0x2c], 3
        if (R.zf) { pc = 0x93ef14; continue; } // 93eef9: je 0x93ef14
        pc = 0x93eefb; continue;
      case 0x93eefb:
        R.sub(R.m.u32(((R.esi + 0x12f) | 0) >>> 0), 0x2, 32); // 93eefb: cmp dword ptr [esi + 0x12f], 2
        if (!R.zf) { pc = 0x93f2d0; continue; } // 93ef02: jne 0x93f2d0
        pc = 0x93ef08; continue;
      case 0x93ef08:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93ef08: mov eax, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93ef0c: test eax, eax
        if (R.zf) { pc = 0x93f2d0; continue; } // 93ef0e: je 0x93f2d0
        pc = 0x93ef14; continue;
      case 0x93ef14:
        R.eax = (R.m.u32(((R.esi + 0xe6) | 0) >>> 0)) | 0; // 93ef14: mov eax, dword ptr [esi + 0xe6]
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93ef1a: mov ebp, dword ptr [esp + 0x3c]
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 93ef1e: shl eax, 6
        R.ebp = (R.logic((R.ebp >>> 0) & 0xffff, 32)) | 0; // 93ef21: and ebp, 0xffff
        R.push((R.eax >>> 0)); // 93ef27: push eax
        R.push((R.ebp >>> 0)); // 93ef28: push ebp
        R.call(0x944840, { n: 0, thisEcx: false, calleeClean: false }); // 93ef29: call 0x944840
        R.ecx = (R.m.u32(((R.esi + 0xea) | 0) >>> 0)) | 0; // 93ef2e: mov ecx, dword ptr [esi + 0xea]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 93ef34: mov dword ptr [esp + 0x44], eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 93ef38: shl ecx, 6
        R.push((R.ecx >>> 0)); // 93ef3b: push ecx
        R.push((R.ebp >>> 0)); // 93ef3c: push ebp
        R.call(0x944840, { n: 4, thisEcx: false, calleeClean: false }); // 93ef3d: call 0x944840
        R.ebp = (((R.m.u16(((R.edi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ef42: movsx ebp, word ptr [edi + 0x36]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 93ef46: mov dword ptr [esp + 0x58], eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93ef4a: add esp, 0x10
        R.eax = (((R.ebp + 0x4) | 0)) | 0; // 93ef4d: lea eax, [ebp + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 93ef50: mov dword ptr [esp + 0x18], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93ef58: test eax, eax
        if (R.cLE) { pc = 0x93efd5; continue; } // 93ef5a: jle 0x93efd5
        pc = 0x93ef5c; continue;
      case 0x93ef5c:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93ef5c: mov eax, dword ptr [esp + 0x14]
        R.ecx = ((R.ebx >>> 0)) | 0; // 93ef60: mov ecx, ebx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 93ef62: sub ecx, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 93ef64: mov dword ptr [esp + 0x30], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 93ef68: mov dword ptr [esp + 0x10], ecx
        pc = 0x93ef6c; continue;
      case 0x93ef6c:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93ef6c: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 93ef70: mov ecx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.edx + R.ecx) | 0) >>> 0)) | 0; // 93ef74: mov eax, dword ptr [edx + ecx]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93ef77: mov edx, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 93ef7b: mov ecx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 93ef7d: push edx
        R.push((R.eax >>> 0)); // 93ef7e: push eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 93ef7f: mov dword ptr [esp + 0x2c], ecx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93ef83: call 0x9446e0
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93ef88: mov ecx, dword ptr [esp + 0x2c]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 93ef8c: mov dword ptr [esp + 0x4c], eax
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 93ef90: mov eax, dword ptr [esp + 0x50]
        R.push((R.eax >>> 0)); // 93ef94: push eax
        R.push((R.ecx >>> 0)); // 93ef95: push ecx
        R.call(0x9446e0, { n: 4, thisEcx: false, calleeClean: false }); // 93ef96: call 0x9446e0
        R.edx = (R.m.u32(((R.edi + 0x40) | 0) >>> 0)) | 0; // 93ef9b: mov edx, dword ptr [edi + 0x40]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x54) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93ef9e: mov cx, word ptr [esp + 0x54]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 93efa3: mov dword ptr [esp + 0x34], eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 93efa7: mov eax, dword ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93efab: add esp, 0x10
        R.m.w16(((R.edx + R.eax * 2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93efae: mov word ptr [edx + eax*2], cx
        R.edx = (R.m.u32(((R.edi + 0x44) | 0) >>> 0)) | 0; // 93efb2: mov edx, dword ptr [edi + 0x44]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93efb5: mov cx, word ptr [esp + 0x24]
        R.m.w16(((R.edx + R.eax * 2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93efba: mov word ptr [edx + eax*2], cx
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 93efbe: mov ecx, dword ptr [esp + 0x30]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 93efc2: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93efc5: inc eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 93efc6: mov dword ptr [esp + 0x30], ecx
        R.ecx = (((R.ebp + 0x4) | 0)) | 0; // 93efca: lea ecx, [ebp + 4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 93efcd: cmp eax, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 93efcf: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x93ef6c; continue; } // 93efd3: jl 0x93ef6c
        pc = 0x93efd5; continue;
      case 0x93efd5:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 93efd5: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93efd9: test eax, eax
        if (R.zf) { pc = 0x93eff0; continue; } // 93efdb: je 0x93eff0
        pc = 0x93efdd; continue;
      case 0x93efdd:
        R.edx = (R.m.u32(((R.esi + 0x139) | 0) >>> 0)) | 0; // 93efdd: mov edx, dword ptr [esi + 0x139]
        R.push((R.edi >>> 0)); // 93efe3: push edi
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 93efe4: mov eax, dword ptr [edx + 4]
        R.push((R.eax >>> 0)); // 93efe7: push eax
        R.call(0x941f10, { n: 2, thisEcx: false, calleeClean: false }); // 93efe8: call 0x941f10
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93efed: add esp, 8
        pc = 0x93eff0; continue;
      case 0x93eff0:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93eff0: mov eax, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93eff4: test eax, eax
        if (R.zf) { pc = 0x93f2d0; continue; } // 93eff6: je 0x93f2d0
        pc = 0x93effc; continue;
      case 0x93effc:
        R.push((R.esi >>> 0)); // 93effc: push esi
        R.call(0x93e5b0, { n: 1, thisEcx: false, calleeClean: false }); // 93effd: call 0x93e5b0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93f002: mov cx, word ptr [edi + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93f006: add esp, 4
        R.sub((R.ebp >>> 0), 0x7d00, 32); // 93f009: cmp ebp, 0x7d00
        R.m.w16(((R.esp + 0x6c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93f00f: mov word ptr [esp + 0x6c], cx
        if (R.cLE) { pc = 0x93f027; continue; } // 93f014: jle 0x93f027
        pc = 0x93f016; continue;
      case 0x93f016:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93f016: mov edx, dword ptr [esi + 4]
        R.push(0x2716); // 93f019: push 0x2716
        R.push((R.edx >>> 0)); // 93f01e: push edx
        R.call(0x944180, { n: 2, thisEcx: false, calleeClean: false }); // 93f01f: call 0x944180
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93f024: add esp, 8
        pc = 0x93f027; continue;
      case 0x93f027:
        R.eax = (R.m.u32(((R.edi + 0x38) | 0) >>> 0)) | 0; // 93f027: mov eax, dword ptr [edi + 0x38]
        R.ecx = (R.m.u32(((R.edi + 0x3c) | 0) >>> 0)) | 0; // 93f02a: mov ecx, dword ptr [edi + 0x3c]
        R.edx = (R.m.u32(((R.edi + 0x40) | 0) >>> 0)) | 0; // 93f02d: mov edx, dword ptr [edi + 0x40]
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 93f030: mov dword ptr [esp + 0x70], eax
        R.eax = (R.m.u32(((R.edi + 0x44) | 0) >>> 0)) | 0; // 93f034: mov eax, dword ptr [edi + 0x44]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ecx >>> 0)); // 93f037: mov dword ptr [esp + 0x74], ecx
        R.ecx = (R.m.u32(((R.edi + 0x48) | 0) >>> 0)) | 0; // 93f03b: mov ecx, dword ptr [edi + 0x48]
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, (R.eax >>> 0)); // 93f03e: mov dword ptr [esp + 0x7c], eax
        R.m.w32(((R.esp + 0x80) | 0) >>> 0, (R.ecx >>> 0)); // 93f042: mov dword ptr [esp + 0x80], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93f049: mov cl, byte ptr [esp + 0xac]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 93f050: xor al, al
        R.m.w32(((R.esp + 0x78) | 0) >>> 0, (R.edx >>> 0)); // 93f052: mov dword ptr [esp + 0x78], edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93f056: mov edx, dword ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 93f05a: cmp al, cl
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93f05c: mov eax, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x88) | 0) >>> 0, (R.edx >>> 0)); // 93f060: mov dword ptr [esp + 0x88], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93f067: mov dx, word ptr [edi + 0x32]
        R.push(0x4); // 93f06b: push 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.ecx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 93f06d: sbb ecx, ecx
        R.m.w16(((R.esp + 0x72) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 93f06f: mov word ptr [esp + 0x72], bp
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 93f074: neg ecx
        R.push((R.ecx >>> 0)); // 93f076: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93f077: mov ecx, dword ptr [esp + 0x34]
        R.push((R.edx >>> 0)); // 93f07b: push edx
        R.push((R.eax >>> 0)); // 93f07c: push eax
        R.eax = (R.m.u32(((R.esi + 0x13d) | 0) >>> 0)) | 0; // 93f07d: mov eax, dword ptr [esi + 0x13d]
        R.edx = (((R.esp + 0x7c) | 0)) | 0; // 93f083: lea edx, [esp + 0x7c]
        R.push((R.ecx >>> 0)); // 93f087: push ecx
        R.push((R.edx >>> 0)); // 93f088: push edx
        R.push((R.eax >>> 0)); // 93f089: push eax
        R.m.w32(((R.esp + 0xa0) | 0) >>> 0, (R.ebx >>> 0)); // 93f08a: mov dword ptr [esp + 0xa0], ebx
        R.call(0x936510, { n: 7, thisEcx: false, calleeClean: false }); // 93f091: call 0x936510
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 93f096: add esp, 0x1c
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93f099: test eax, eax
        if (R.zf) { pc = 0x93f2d0; continue; } // 93f09b: je 0x93f2d0
        pc = 0x93f0a1; continue;
      case 0x93f0a1:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93f0a1: mov ecx, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 93f0a4: push eax
        R.push((R.ecx >>> 0)); // 93f0a5: push ecx
        R.call(0x944180, { n: 2, thisEcx: false, calleeClean: false }); // 93f0a6: call 0x944180
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93f0ab: add esp, 8
        pc = 0x93f2d0; continue; // 93f0ae: jmp 0x93f2d0
      case 0x93f0b3:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 93f0b3: mov eax, dword ptr [esp + 0x28]
        R.ebx = (R.m.u32(((R.edi + 0x4c) | 0) >>> 0)) | 0; // 93f0b7: mov ebx, dword ptr [edi + 0x4c]
        R.edx = (R.m.u32(((R.edi + 0x50) | 0) >>> 0)) | 0; // 93f0ba: mov edx, dword ptr [edi + 0x50]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 93f0bd: mov dword ptr [esp + 0x20], ebx
        R.ebp = (((R.m.u16(((R.edi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93f0c1: movsx ebp, word ptr [edi + 0x36]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93f0c5: test eax, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 93f0c7: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x93f0d9; continue; } // 93f0cb: jne 0x93f0d9
        pc = 0x93f0cd; continue;
      case 0x93f0cd:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93f0cd: mov ecx, dword ptr [esp + 0x34]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93f0d1: test ecx, ecx
        if (R.zf) { pc = 0x93f256; continue; } // 93f0d3: je 0x93f256
        pc = 0x93f0d9; continue;
      case 0x93f0d9:
        R.logic(R.m.u8(((R.esp + 0xb0) | 0) >>> 0) & 0x10, 8); // 93f0d9: test byte ptr [esp + 0xb0], 0x10
        if (!R.zf) { pc = 0x93f256; continue; } // 93f0e1: jne 0x93f256
        pc = 0x93f0e7; continue;
      case 0x93f0e7:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 93f0e7: test ebp, ebp
        if (R.cLE) { pc = 0x93f256; continue; } // 93f0e9: jle 0x93f256
        pc = 0x93f0ef; continue;
      case 0x93f0ef:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93f0ef: test eax, eax
        if (R.zf) { pc = 0x93f134; continue; } // 93f0f1: je 0x93f134
        pc = 0x93f0f3; continue;
      case 0x93f0f3:
        R.ecx = (R.m.u32(((R.edi + 0x40) | 0) >>> 0)) | 0; // 93f0f3: mov ecx, dword ptr [edi + 0x40]
        R.eax = (((R.esi + 0xfe) | 0)) | 0; // 93f0f6: lea eax, [esi + 0xfe]
        R.push((R.eax >>> 0)); // 93f0fc: push eax
        R.eax = (((R.ebp + 0x4) | 0)) | 0; // 93f0fd: lea eax, [ebp + 4]
        R.push((R.eax >>> 0)); // 93f100: push eax
        R.push((R.ebx >>> 0)); // 93f101: push ebx
        R.push((R.ecx >>> 0)); // 93f102: push ecx
        R.call(0x93f9a0, { n: 0, thisEcx: false, calleeClean: false }); // 93f103: call 0x93f9a0
        R.ecx = (R.m.u32(((R.edi + 0x44) | 0) >>> 0)) | 0; // 93f108: mov ecx, dword ptr [edi + 0x44]
        R.edx = (((R.esi + 0x110) | 0)) | 0; // 93f10b: lea edx, [esi + 0x110]
        R.eax = (((R.ebp + 0x4) | 0)) | 0; // 93f111: lea eax, [ebp + 4]
        R.push((R.edx >>> 0)); // 93f114: push edx
        R.push((R.eax >>> 0)); // 93f115: push eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93f116: mov eax, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 93f11a: push eax
        R.push((R.ecx >>> 0)); // 93f11b: push ecx
        R.call(0x93f9a0, { n: 0, thisEcx: false, calleeClean: false }); // 93f11c: call 0x93f9a0
        R.edx = (R.m.u32(((R.esi + 0x139) | 0) >>> 0)) | 0; // 93f121: mov edx, dword ptr [esi + 0x139]
        R.push((R.edi >>> 0)); // 93f127: push edi
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 93f128: mov eax, dword ptr [edx + 4]
        R.push((R.eax >>> 0)); // 93f12b: push eax
        R.call(0x941f10, { n: 10, thisEcx: false, calleeClean: false }); // 93f12c: call 0x941f10
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 93f131: add esp, 0x28
        pc = 0x93f134; continue;
      case 0x93f134:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93f134: mov eax, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93f138: test eax, eax
        if (R.zf) { pc = 0x93f2d0; continue; } // 93f13a: je 0x93f2d0
        pc = 0x93f140; continue;
      case 0x93f140:
        R.push((R.esi >>> 0)); // 93f140: push esi
        R.call(0x93e5b0, { n: 1, thisEcx: false, calleeClean: false }); // 93f141: call 0x93e5b0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93f146: mov cx, word ptr [edi + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93f14a: add esp, 4
        R.sub((R.ebp >>> 0), 0x7d00, 32); // 93f14d: cmp ebp, 0x7d00
        R.m.w16(((R.esp + 0x6c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93f153: mov word ptr [esp + 0x6c], cx
        if (R.cLE) { pc = 0x93f16b; continue; } // 93f158: jle 0x93f16b
        pc = 0x93f15a; continue;
      case 0x93f15a:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93f15a: mov edx, dword ptr [esi + 4]
        R.push(0x2716); // 93f15d: push 0x2716
        R.push((R.edx >>> 0)); // 93f162: push edx
        R.call(0x944180, { n: 2, thisEcx: false, calleeClean: false }); // 93f163: call 0x944180
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93f168: add esp, 8
        pc = 0x93f16b; continue;
      case 0x93f16b:
        R.ecx = (R.m.u32(((R.edi + 0x3c) | 0) >>> 0)) | 0; // 93f16b: mov ecx, dword ptr [edi + 0x3c]
        R.eax = (R.m.u32(((R.edi + 0x38) | 0) >>> 0)) | 0; // 93f16e: mov eax, dword ptr [edi + 0x38]
        R.edx = (R.m.u32(((R.edi + 0x44) | 0) >>> 0)) | 0; // 93f171: mov edx, dword ptr [edi + 0x44]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ecx >>> 0)); // 93f174: mov dword ptr [esp + 0x74], ecx
        R.ecx = (R.m.u32(((R.edi + 0x48) | 0) >>> 0)) | 0; // 93f178: mov ecx, dword ptr [edi + 0x48]
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 93f17b: mov dword ptr [esp + 0x70], eax
        R.eax = (R.m.u32(((R.edi + 0x40) | 0) >>> 0)) | 0; // 93f17f: mov eax, dword ptr [edi + 0x40]
        R.m.w32(((R.esp + 0x80) | 0) >>> 0, (R.ecx >>> 0)); // 93f182: mov dword ptr [esp + 0x80], ecx
        R.ecx = (((R.esi + 0xfe) | 0)) | 0; // 93f189: lea ecx, [esi + 0xfe]
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, (R.edx >>> 0)); // 93f18f: mov dword ptr [esp + 0x7c], edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93f193: mov edx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 93f197: push ecx
        R.ecx = (((R.ebp + 0x4) | 0)) | 0; // 93f198: lea ecx, [ebp + 4]
        R.m.w16(((R.esp + 0x72) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 93f19b: mov word ptr [esp + 0x72], bp
        R.push((R.ecx >>> 0)); // 93f1a0: push ecx
        R.push((R.ebx >>> 0)); // 93f1a1: push ebx
        R.push((R.eax >>> 0)); // 93f1a2: push eax
        R.m.w32(((R.esp + 0x88) | 0) >>> 0, (R.eax >>> 0)); // 93f1a3: mov dword ptr [esp + 0x88], eax
        R.m.w32(((R.esp + 0x94) | 0) >>> 0, (R.ebx >>> 0)); // 93f1aa: mov dword ptr [esp + 0x94], ebx
        R.m.w32(((R.esp + 0x98) | 0) >>> 0, (R.edx >>> 0)); // 93f1b1: mov dword ptr [esp + 0x98], edx
        R.call(0x93f9a0, { n: 4, thisEcx: false, calleeClean: false }); // 93f1b8: call 0x93f9a0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93f1bd: add esp, 0x10
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 0x3, 16); // 93f1c0: cmp word ptr [esp + 0x2c], 3
        if (R.zf) { pc = 0x93f1e4; continue; } // 93f1c6: je 0x93f1e4
        pc = 0x93f1c8; continue;
      case 0x93f1c8:
        R.ecx = (R.m.u32(((R.edi + 0x44) | 0) >>> 0)) | 0; // 93f1c8: mov ecx, dword ptr [edi + 0x44]
        R.edx = (((R.esi + 0x110) | 0)) | 0; // 93f1cb: lea edx, [esi + 0x110]
        R.eax = (((R.ebp + 0x4) | 0)) | 0; // 93f1d1: lea eax, [ebp + 4]
        R.push((R.edx >>> 0)); // 93f1d4: push edx
        R.push((R.eax >>> 0)); // 93f1d5: push eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93f1d6: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 93f1da: push eax
        R.push((R.ecx >>> 0)); // 93f1db: push ecx
        R.call(0x93f9a0, { n: 4, thisEcx: false, calleeClean: false }); // 93f1dc: call 0x93f9a0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93f1e1: add esp, 0x10
        pc = 0x93f1e4; continue;
      case 0x93f1e4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93f1e4: mov al, byte ptr [esp + 0xac]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93f1eb: mov cx, word ptr [edi + 0x32]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 93f1ef: xor dl, dl
        R.push(0x4); // 93f1f1: push 4
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 93f1f3: cmp dl, al
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93f1f5: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 93f1f9: sbb eax, eax
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 93f1fb: neg eax
        R.push((R.eax >>> 0)); // 93f1fd: push eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93f1fe: mov eax, dword ptr [esp + 0x34]
        R.push((R.ecx >>> 0)); // 93f202: push ecx
        R.push((R.edx >>> 0)); // 93f203: push edx
        R.edx = (R.m.u32(((R.esi + 0x13d) | 0) >>> 0)) | 0; // 93f204: mov edx, dword ptr [esi + 0x13d]
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 93f20a: lea ecx, [esp + 0x7c]
        R.push((R.eax >>> 0)); // 93f20e: push eax
        R.push((R.ecx >>> 0)); // 93f20f: push ecx
        R.push((R.edx >>> 0)); // 93f210: push edx
        R.call(0x936510, { n: 7, thisEcx: false, calleeClean: false }); // 93f211: call 0x936510
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 93f216: add esp, 0x1c
        R.sub((R.eax >>> 0), 0xffffff9c, 32); // 93f219: cmp eax, -0x64
        if (!R.zf) { pc = 0x93f23f; continue; } // 93f21c: jne 0x93f23f
        pc = 0x93f21e; continue;
      case 0x93f21e:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93f21e: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.edi + 0x44) | 0) >>> 0)) | 0; // 93f222: mov edx, dword ptr [edi + 0x44]
        R.eax = (((R.esi + 0x110) | 0)) | 0; // 93f225: lea eax, [esi + 0x110]
        R.push((R.eax >>> 0)); // 93f22b: push eax
        R.eax = (((R.ebp + 0x4) | 0)) | 0; // 93f22c: lea eax, [ebp + 4]
        R.push((R.eax >>> 0)); // 93f22f: push eax
        R.push((R.ecx >>> 0)); // 93f230: push ecx
        R.push((R.edx >>> 0)); // 93f231: push edx
        R.call(0x93f9a0, { n: 4, thisEcx: false, calleeClean: false }); // 93f232: call 0x93f9a0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93f237: add esp, 0x10
        pc = 0x93f2d0; continue; // 93f23a: jmp 0x93f2d0
      case 0x93f23f:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93f23f: test eax, eax
        if (R.zf) { pc = 0x93f2d0; continue; } // 93f241: je 0x93f2d0
        pc = 0x93f247; continue;
      case 0x93f247:
        R.push((R.eax >>> 0)); // 93f247: push eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93f248: mov eax, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 93f24b: push eax
        R.call(0x944180, { n: 2, thisEcx: false, calleeClean: false }); // 93f24c: call 0x944180
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93f251: add esp, 8
        pc = 0x93f2d0; continue; // 93f254: jmp 0x93f2d0
      case 0x93f256:
        R.edx = (R.m.u32(((R.edi + 0x40) | 0) >>> 0)) | 0; // 93f256: mov edx, dword ptr [edi + 0x40]
        R.ecx = (((R.esi + 0xfe) | 0)) | 0; // 93f259: lea ecx, [esi + 0xfe]
        R.eax = (((R.ebp + 0x4) | 0)) | 0; // 93f25f: lea eax, [ebp + 4]
        R.push((R.ecx >>> 0)); // 93f262: push ecx
        R.push((R.eax >>> 0)); // 93f263: push eax
        R.push((R.ebx >>> 0)); // 93f264: push ebx
        R.push((R.edx >>> 0)); // 93f265: push edx
        R.call(0x93f9a0, { n: 0, thisEcx: false, calleeClean: false }); // 93f266: call 0x93f9a0
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93f26b: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.edi + 0x44) | 0) >>> 0)) | 0; // 93f26f: mov edx, dword ptr [edi + 0x44]
        R.eax = (((R.esi + 0x110) | 0)) | 0; // 93f272: lea eax, [esi + 0x110]
        R.push((R.eax >>> 0)); // 93f278: push eax
        R.eax = (((R.ebp + 0x4) | 0)) | 0; // 93f279: lea eax, [ebp + 4]
        R.push((R.eax >>> 0)); // 93f27c: push eax
        R.push((R.ecx >>> 0)); // 93f27d: push ecx
        R.push((R.edx >>> 0)); // 93f27e: push edx
        R.call(0x93f9a0, { n: 8, thisEcx: false, calleeClean: false }); // 93f27f: call 0x93f9a0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xd0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93f284: mov al, byte ptr [esp + 0xd0]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 93f28b: add esp, 0x20
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 93f28e: test al, 0x10
        if (R.zf) { pc = 0x93f2d0; continue; } // 93f290: je 0x93f2d0
        pc = 0x93f292; continue;
      case 0x93f292:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xa4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93f292: mov al, byte ptr [esp + 0xa4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 93f299: test al, al
        if (R.zf) { pc = 0x93f2b0; continue; } // 93f29b: je 0x93f2b0
        pc = 0x93f29d; continue;
      case 0x93f29d:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 93f29d: test ebp, ebp
        if (R.cLE) { pc = 0x93f2b0; continue; } // 93f29f: jle 0x93f2b0
        pc = 0x93f2a1; continue;
      case 0x93f2a1:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 93f2a1: movsx edx, al
        R.eax = ((R.ebx >>> 0)) | 0; // 93f2a4: mov eax, ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 93f2a6: mov ecx, ebp
        pc = 0x93f2a8; continue;
      case 0x93f2a8:
        R.m.w32(((R.eax) | 0) >>> 0, R.add(R.m.u32(((R.eax) | 0) >>> 0), (R.edx >>> 0), 32)); // 93f2a8: add dword ptr [eax], edx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 93f2aa: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 93f2ad: dec ecx
        if (!R.zf) { pc = 0x93f2a8; continue; } // 93f2ae: jne 0x93f2a8
        pc = 0x93f2b0; continue;
      case 0x93f2b0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xa8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93f2b0: mov al, byte ptr [esp + 0xa8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 93f2b7: test al, al
        if (R.zf) { pc = 0x93f2d0; continue; } // 93f2b9: je 0x93f2d0
        pc = 0x93f2bb; continue;
      case 0x93f2bb:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 93f2bb: test ebp, ebp
        if (R.cLE) { pc = 0x93f2d0; continue; } // 93f2bd: jle 0x93f2d0
        pc = 0x93f2bf; continue;
      case 0x93f2bf:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 93f2bf: movsx edx, al
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93f2c2: mov eax, dword ptr [esp + 0x14]
        R.ecx = ((R.ebp >>> 0)) | 0; // 93f2c6: mov ecx, ebp
        pc = 0x93f2c8; continue;
      case 0x93f2c8:
        R.m.w32(((R.eax) | 0) >>> 0, R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edx >>> 0), 32)); // 93f2c8: sub dword ptr [eax], edx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 93f2ca: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 93f2cd: dec ecx
        if (!R.zf) { pc = 0x93f2c8; continue; } // 93f2ce: jne 0x93f2c8
        pc = 0x93f2d0; continue;
      case 0x93f2d0:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 93f2d0: mov eax, dword ptr [esp + 0x4c]
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 93f2d4: mov ecx, dword ptr [esp + 0x54]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 93f2d8: and eax, 0xffff
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 93f2dd: and ecx, 0xffff
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 93f2e3: shl eax, 0x10
        R.m.w32(((R.esi + 0x9c) | 0) >>> 0, (R.eax >>> 0)); // 93f2e6: mov dword ptr [esi + 0x9c], eax
        R.eax = (R.m.u32(((R.esp + 0xa0) | 0) >>> 0)) | 0; // 93f2ec: mov eax, dword ptr [esp + 0xa0]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93f2f3: xor edx, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x10, 32)) | 0; // 93f2f5: shl ecx, 0x10
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 93f2f8: cmp eax, edx
        R.m.w32(((R.esi + 0xa0) | 0) >>> 0, (R.edx >>> 0)); // 93f2fa: mov dword ptr [esi + 0xa0], edx
        R.m.w32(((R.esi + 0xb8) | 0) >>> 0, (R.edx >>> 0)); // 93f300: mov dword ptr [esi + 0xb8], edx
        R.m.w32(((R.esi + 0xbc) | 0) >>> 0, (R.ecx >>> 0)); // 93f306: mov dword ptr [esi + 0xbc], ecx
        if (!R.zf) { pc = 0x93f3b1; continue; } // 93f30c: jne 0x93f3b1
        pc = 0x93f312; continue;
      case 0x93f312:
        R.eax = (R.m.u32(((R.esp + 0xb0) | 0) >>> 0)) | 0; // 93f312: mov eax, dword ptr [esp + 0xb0]
        R.ecx = (R.m.u32(((R.ebx + R.ebp * 4) | 0) >>> 0)) | 0; // 93f319: mov ecx, dword ptr [ebx + ebp*4]
        R.eax = (R.logic((R.eax >>> 0) & 0x140, 32)) | 0; // 93f31c: and eax, 0x140
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 93f321: cmp ecx, edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 93f323: mov dword ptr [esp + 0x3c], eax
        if (R.zf) { pc = 0x93f33a; continue; } // 93f327: je 0x93f33a
        pc = 0x93f329; continue;
      case 0x93f329:
        R.edx = (((R.ebp + 0x4) | 0)) | 0; // 93f329: lea edx, [ebp + 4]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 93f32c: test edx, edx
        if (R.cLE) { pc = 0x93f33a; continue; } // 93f32e: jle 0x93f33a
        pc = 0x93f330; continue;
      case 0x93f330:
        R.eax = ((R.ebx >>> 0)) | 0; // 93f330: mov eax, ebx
        pc = 0x93f332; continue;
      case 0x93f332:
        R.m.w32(((R.eax) | 0) >>> 0, R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32)); // 93f332: sub dword ptr [eax], ecx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 93f334: add eax, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 93f337: dec edx
        if (!R.zf) { pc = 0x93f332; continue; } // 93f338: jne 0x93f332
        pc = 0x93f33a; continue;
      case 0x93f33a:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93f33a: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0)) | 0; // 93f33e: mov ecx, dword ptr [eax + ebp*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93f341: test ecx, ecx
        if (R.zf) { pc = 0x93f354; continue; } // 93f343: je 0x93f354
        pc = 0x93f345; continue;
      case 0x93f345:
        R.edx = (((R.ebp + 0x4) | 0)) | 0; // 93f345: lea edx, [ebp + 4]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 93f348: test edx, edx
        if (R.cLE) { pc = 0x93f354; continue; } // 93f34a: jle 0x93f354
        pc = 0x93f34c; continue;
      case 0x93f34c:
        R.m.w32(((R.eax) | 0) >>> 0, R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32)); // 93f34c: sub dword ptr [eax], ecx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 93f34e: add eax, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 93f351: dec edx
        if (!R.zf) { pc = 0x93f34c; continue; } // 93f352: jne 0x93f34c
        pc = 0x93f354; continue;
      case 0x93f354:
        R.logic(R.m.u8(((R.esp + 0xb0) | 0) >>> 0) & 0x10, 8); // 93f354: test byte ptr [esp + 0xb0], 0x10
        if (!R.zf) { pc = 0x93f3b1; continue; } // 93f35c: jne 0x93f3b1
        pc = 0x93f35e; continue;
      case 0x93f35e:
        R.eax = (R.m.u32(((R.ebx + R.ebp * 4 + 0x4) | 0) >>> 0)) | 0; // 93f35e: mov eax, dword ptr [ebx + ebp*4 + 4]
        R.edx = (R.m.u32(((R.ebx + R.ebp * 4) | 0) >>> 0)) | 0; // 93f362: mov edx, dword ptr [ebx + ebp*4]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 93f365: mov dword ptr [esp + 0x48], eax
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93f369: sub eax, edx
        R.ecx = (((R.edx + 0x20) | 0)) | 0; // 93f36b: lea ecx, [edx + 0x20]
        R.eax = (R.add((R.eax >>> 0), 0x20, 32)) | 0; // 93f36e: add eax, 0x20
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 93f371: mov dword ptr [esp + 0x44], edx
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93f375: mov edx, dword ptr [esp + 0x3c]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffffffc0, 32)) | 0; // 93f379: and ecx, 0xffffffc0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc0, 8)) & 0xff) << 0)) | 0; // 93f37c: and al, 0xc0
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 93f37e: add eax, ecx
        R.m.w32(((R.ebx + R.ebp * 4) | 0) >>> 0, (R.ecx >>> 0)); // 93f380: mov dword ptr [ebx + ebp*4], ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 93f383: test edx, edx
        R.m.w32(((R.ebx + R.ebp * 4 + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 93f385: mov dword ptr [ebx + ebp*4 + 4], eax
        if (R.zf) { pc = 0x93f3b1; continue; } // 93f389: je 0x93f3b1
        pc = 0x93f38b; continue;
      case 0x93f38b:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 93f38b: test ebp, ebp
        if (R.cLE) { pc = 0x93f3b1; continue; } // 93f38d: jle 0x93f3b1
        pc = 0x93f38f; continue;
      case 0x93f38f:
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 93f38f: mov edx, dword ptr [esp + 0x48]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93f393: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93f395: mov edx, dword ptr [esp + 0x44]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93f399: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 93f39b: add eax, ecx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 93f39d: sar eax, 1
        if (R.zf) { pc = 0x93f3b1; continue; } // 93f39f: je 0x93f3b1
        pc = 0x93f3a1; continue;
      case 0x93f3a1:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 93f3a1: test ebp, ebp
        if (R.cLE) { pc = 0x93f3b1; continue; } // 93f3a3: jle 0x93f3b1
        pc = 0x93f3a5; continue;
      case 0x93f3a5:
        R.ecx = ((R.ebx >>> 0)) | 0; // 93f3a5: mov ecx, ebx
        R.edx = ((R.ebp >>> 0)) | 0; // 93f3a7: mov edx, ebp
        pc = 0x93f3a9; continue;
      case 0x93f3a9:
        R.m.w32(((R.ecx) | 0) >>> 0, R.add(R.m.u32(((R.ecx) | 0) >>> 0), (R.eax >>> 0), 32)); // 93f3a9: add dword ptr [ecx], eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 93f3ab: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 93f3ae: dec edx
        if (!R.zf) { pc = 0x93f3a9; continue; } // 93f3af: jne 0x93f3a9
        pc = 0x93f3b1; continue;
      case 0x93f3b1:
        R.edx = (R.m.u32(((R.esi + 0xf6) | 0) >>> 0)) | 0; // 93f3b1: mov edx, dword ptr [esi + 0xf6]
        R.eax = (R.m.u32(((R.esi + 0x9c) | 0) >>> 0)) | 0; // 93f3b7: mov eax, dword ptr [esi + 0x9c]
        R.push((R.edx >>> 0)); // 93f3bd: push edx
        R.push((R.eax >>> 0)); // 93f3be: push eax
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93f3bf: call 0x9446e0
        R.ecx = (R.m.u32(((R.esi + 0xfa) | 0) >>> 0)) | 0; // 93f3c4: mov ecx, dword ptr [esi + 0xfa]
        R.edx = (R.m.u32(((R.esi + 0xbc) | 0) >>> 0)) | 0; // 93f3ca: mov edx, dword ptr [esi + 0xbc]
        R.push((R.ecx >>> 0)); // 93f3d0: push ecx
        R.push((R.edx >>> 0)); // 93f3d1: push edx
        R.m.w32(((R.esi + 0x9c) | 0) >>> 0, (R.eax >>> 0)); // 93f3d2: mov dword ptr [esi + 0x9c], eax
        R.call(0x9446e0, { n: 4, thisEcx: false, calleeClean: false }); // 93f3d8: call 0x9446e0
        R.m.w32(((R.esi + 0xbc) | 0) >>> 0, (R.eax >>> 0)); // 93f3dd: mov dword ptr [esi + 0xbc], eax
        R.edx = (R.m.u32(((R.ebx + R.ebp * 4) | 0) >>> 0)) | 0; // 93f3e3: mov edx, dword ptr [ebx + ebp*4]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93f3e6: mov eax, dword ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93f3ea: add esp, 0x10
        R.edx = (R.shl((R.edx >>> 0), 0xa, 32)) | 0; // 93f3ed: shl edx, 0xa
        R.m.w32(((R.ebx + R.ebp * 4) | 0) >>> 0, (R.edx >>> 0)); // 93f3f0: mov dword ptr [ebx + ebp*4], edx
        R.ecx = (R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0)) | 0; // 93f3f3: mov ecx, dword ptr [eax + ebp*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0xa, 32)) | 0; // 93f3f6: shl ecx, 0xa
        R.m.w32(((R.eax + R.ebp * 4) | 0) >>> 0, (R.ecx >>> 0)); // 93f3f9: mov dword ptr [eax + ebp*4], ecx
        R.edx = (R.m.u32(((R.ebx + R.ebp * 4 + 0x4) | 0) >>> 0)) | 0; // 93f3fc: mov edx, dword ptr [ebx + ebp*4 + 4]
        R.edx = (R.shl((R.edx >>> 0), 0xa, 32)) | 0; // 93f400: shl edx, 0xa
        R.m.w32(((R.ebx + R.ebp * 4 + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 93f403: mov dword ptr [ebx + ebp*4 + 4], edx
        R.ecx = (R.m.u32(((R.eax + R.ebp * 4 + 0x4) | 0) >>> 0)) | 0; // 93f407: mov ecx, dword ptr [eax + ebp*4 + 4]
        R.ecx = (R.shl((R.ecx >>> 0), 0xa, 32)) | 0; // 93f40b: shl ecx, 0xa
        R.m.w32(((R.eax + R.ebp * 4 + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 93f40e: mov dword ptr [eax + ebp*4 + 4], ecx
        R.edx = (R.m.u32(((R.ebx + R.ebp * 4 + 0x8) | 0) >>> 0)) | 0; // 93f412: mov edx, dword ptr [ebx + ebp*4 + 8]
        R.edx = (R.shl((R.edx >>> 0), 0xa, 32)) | 0; // 93f416: shl edx, 0xa
        R.m.w32(((R.ebx + R.ebp * 4 + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 93f419: mov dword ptr [ebx + ebp*4 + 8], edx
        R.ecx = (R.m.u32(((R.eax + R.ebp * 4 + 0x8) | 0) >>> 0)) | 0; // 93f41d: mov ecx, dword ptr [eax + ebp*4 + 8]
        R.ecx = (R.shl((R.ecx >>> 0), 0xa, 32)) | 0; // 93f421: shl ecx, 0xa
        R.m.w32(((R.eax + R.ebp * 4 + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 93f424: mov dword ptr [eax + ebp*4 + 8], ecx
        R.edx = (R.m.u32(((R.ebx + R.ebp * 4 + 0xc) | 0) >>> 0)) | 0; // 93f428: mov edx, dword ptr [ebx + ebp*4 + 0xc]
        R.edx = (R.shl((R.edx >>> 0), 0xa, 32)) | 0; // 93f42c: shl edx, 0xa
        R.m.w32(((R.ebx + R.ebp * 4 + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 93f42f: mov dword ptr [ebx + ebp*4 + 0xc], edx
        R.ecx = (R.m.u32(((R.eax + R.ebp * 4 + 0xc) | 0) >>> 0)) | 0; // 93f433: mov ecx, dword ptr [eax + ebp*4 + 0xc]
        R.ecx = (R.shl((R.ecx >>> 0), 0xa, 32)) | 0; // 93f437: shl ecx, 0xa
        R.m.w32(((R.eax + R.ebp * 4 + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 93f43a: mov dword ptr [eax + ebp*4 + 0xc], ecx
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93f43e: mov eax, dword ptr [esi + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93f441: test eax, eax
        if (!R.zf) { pc = 0x93f5e3; continue; } // 93f443: jne 0x93f5e3
        pc = 0x93f449; continue;
      case 0x93f449:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 93f449: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 93f44c: mov ecx, dword ptr [esi + 0x10]
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 93f44f: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 93f452: mov dword ptr [esp + 0x24], eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 93f456: mov eax, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 93f459: mov dword ptr [esp + 0x40], ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93f45d: test eax, eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 93f45f: mov dword ptr [esp + 0x38], eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 93f463: mov dword ptr [esp + 0x34], edx
        if (!R.zf) { pc = 0x93f4e2; continue; } // 93f467: jne 0x93f4e2
        pc = 0x93f469; continue;
      case 0x93f469:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93f469: test ecx, ecx
        if (!R.zf) { pc = 0x93f4e2; continue; } // 93f46b: jne 0x93f4e2
        pc = 0x93f46d; continue;
      case 0x93f46d:
        R.eax = (((R.ebp + 0x4) | 0)) | 0; // 93f46d: lea eax, [ebp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93f470: test eax, eax
        if (R.cLE) { pc = 0x93f580; continue; } // 93f472: jle 0x93f580
        pc = 0x93f478; continue;
      case 0x93f478:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93f478: mov edx, dword ptr [esp + 0x14]
        R.ecx = ((R.ebx >>> 0)) | 0; // 93f47c: mov ecx, ebx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 93f47e: sub ecx, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 93f480: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 93f484: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 93f488: mov dword ptr [esp + 0x18], eax
        pc = 0x93f48c; continue;
      case 0x93f48c:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93f48c: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93f490: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93f494: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.ecx + R.eax) | 0) >>> 0)) | 0; // 93f498: mov eax, dword ptr [ecx + eax]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 93f49b: mov ecx, dword ptr [ecx]
        R.push((R.eax >>> 0)); // 93f49d: push eax
        R.push((R.edx >>> 0)); // 93f49e: push edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 93f49f: mov dword ptr [esp + 0x34], ecx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93f4a3: call 0x9446e0
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93f4a8: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93f4ac: mov edx, dword ptr [esp + 0x18]
        R.m.w32(((R.ecx + R.edx) | 0) >>> 0, (R.eax >>> 0)); // 93f4b0: mov dword ptr [ecx + edx], eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93f4b3: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93f4b7: mov ecx, dword ptr [esp + 0x3c]
        R.push((R.eax >>> 0)); // 93f4bb: push eax
        R.push((R.ecx >>> 0)); // 93f4bc: push ecx
        R.call(0x9446e0, { n: 4, thisEcx: false, calleeClean: false }); // 93f4bd: call 0x9446e0
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93f4c2: mov ecx, dword ptr [esp + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93f4c6: add esp, 0x10
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 93f4c9: mov dword ptr [ecx], eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93f4cb: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 93f4cf: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 93f4d2: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 93f4d3: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 93f4d7: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x93f48c; continue; } // 93f4db: jne 0x93f48c
        pc = 0x93f4dd; continue;
      case 0x93f4dd:
        pc = 0x93f580; continue; // 93f4dd: jmp 0x93f580
      case 0x93f4e2:
        R.ecx = (((R.ebp + 0x4) | 0)) | 0; // 93f4e2: lea ecx, [ebp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93f4e5: test ecx, ecx
        if (R.cLE) { pc = 0x93f580; continue; } // 93f4e7: jle 0x93f580
        pc = 0x93f4ed; continue;
      case 0x93f4ed:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93f4ed: mov eax, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 93f4f1: mov dword ptr [esp + 0x18], ecx
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 93f4f5: sub ebx, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 93f4f7: mov dword ptr [esp + 0x30], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 93f4fb: mov dword ptr [esp + 0x10], ebx
        pc = 0x93f505; continue; // 93f4ff: jmp 0x93f505
      case 0x93f501:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93f501: mov ebx, dword ptr [esp + 0x10]
        pc = 0x93f505; continue;
      case 0x93f505:
        R.ebx = (R.m.u32(((R.eax + R.ebx) | 0) >>> 0)) | 0; // 93f505: mov ebx, dword ptr [eax + ebx]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 93f508: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93f50a: mov edx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 93f50e: push eax
        R.push((R.edx >>> 0)); // 93f50f: push edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 93f510: mov dword ptr [esp + 0x24], ebx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 93f514: mov dword ptr [esp + 0x34], eax
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93f518: call 0x9446e0
        R.edx = ((R.eax >>> 0)) | 0; // 93f51d: mov edx, eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93f51f: mov eax, dword ptr [esp + 0x2c]
        R.push((R.ebx >>> 0)); // 93f523: push ebx
        R.push((R.eax >>> 0)); // 93f524: push eax
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 93f525: mov dword ptr [esp + 0x4c], edx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93f529: call 0x9446e0
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 93f52e: mov ecx, dword ptr [esp + 0x4c]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93f532: mov edx, dword ptr [esp + 0x40]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 93f536: add ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93f538: mov eax, dword ptr [esp + 0x20]
        R.m.w32(((R.edx + R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 93f53c: mov dword ptr [edx + eax], ecx
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93f53f: mov ecx, dword ptr [esp + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93f543: mov edx, dword ptr [esp + 0x44]
        R.push((R.ecx >>> 0)); // 93f547: push ecx
        R.push((R.edx >>> 0)); // 93f548: push edx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93f549: call 0x9446e0
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 93f54e: mov ecx, dword ptr [esp + 0x58]
        R.ebx = ((R.eax >>> 0)) | 0; // 93f552: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93f554: mov eax, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 93f558: push eax
        R.push((R.ecx >>> 0)); // 93f559: push ecx
        R.call(0x9446e0, { n: 8, thisEcx: false, calleeClean: false }); // 93f55a: call 0x9446e0
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93f55f: mov ecx, dword ptr [esp + 0x38]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 93f563: add ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 93f565: mov eax, dword ptr [esp + 0x50]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 93f569: add esp, 0x20
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 93f56c: mov dword ptr [eax], ebx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 93f56e: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 93f571: dec ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 93f572: mov dword ptr [esp + 0x30], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 93f576: mov dword ptr [esp + 0x18], ecx
        if (!R.zf) { pc = 0x93f501; continue; } // 93f57a: jne 0x93f501
        pc = 0x93f57c; continue;
      case 0x93f57c:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93f57c: mov ebx, dword ptr [esp + 0x20]
        pc = 0x93f580; continue;
      case 0x93f580:
        R.eax = (R.m.u32(((R.esi + 0x9c) | 0) >>> 0)) | 0; // 93f580: mov eax, dword ptr [esi + 0x9c]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93f586: mov edx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 93f58a: push eax
        R.push((R.edx >>> 0)); // 93f58b: push edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 93f58c: mov dword ptr [esp + 0x24], eax
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93f590: call 0x9446e0
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 93f595: mov ecx, dword ptr [esp + 0x48]
        R.m.w32(((R.esi + 0x9c) | 0) >>> 0, (R.eax >>> 0)); // 93f599: mov dword ptr [esi + 0x9c], eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93f59f: mov eax, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 93f5a3: push eax
        R.push((R.ecx >>> 0)); // 93f5a4: push ecx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93f5a5: call 0x9446e0
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 93f5aa: mov edx, dword ptr [esp + 0x48]
        R.m.w32(((R.esi + 0xa0) | 0) >>> 0, (R.eax >>> 0)); // 93f5ae: mov dword ptr [esi + 0xa0], eax
        R.eax = (R.m.u32(((R.esi + 0xbc) | 0) >>> 0)) | 0; // 93f5b4: mov eax, dword ptr [esi + 0xbc]
        R.push((R.eax >>> 0)); // 93f5ba: push eax
        R.push((R.edx >>> 0)); // 93f5bb: push edx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 93f5bc: mov dword ptr [esp + 0x44], eax
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93f5c0: call 0x9446e0
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 93f5c5: mov ecx, dword ptr [esp + 0x4c]
        R.m.w32(((R.esi + 0xb8) | 0) >>> 0, (R.eax >>> 0)); // 93f5c9: mov dword ptr [esi + 0xb8], eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93f5cf: mov eax, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 93f5d3: push eax
        R.push((R.ecx >>> 0)); // 93f5d4: push ecx
        R.call(0x9446e0, { n: 8, thisEcx: false, calleeClean: false }); // 93f5d5: call 0x9446e0
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 93f5da: add esp, 0x20
        R.m.w32(((R.esi + 0xbc) | 0) >>> 0, (R.eax >>> 0)); // 93f5dd: mov dword ptr [esi + 0xbc], eax
        pc = 0x93f5e3; continue;
      case 0x93f5e3:
        R.edx = (R.m.u32(((R.ebx + R.ebp * 4 + 0x4) | 0) >>> 0)) | 0; // 93f5e3: mov edx, dword ptr [ebx + ebp*4 + 4]
        R.eax = (R.m.u32(((R.ebx + R.ebp * 4) | 0) >>> 0)) | 0; // 93f5e7: mov eax, dword ptr [ebx + ebp*4]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 93f5ea: sub edx, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93f5ec: mov eax, dword ptr [esp + 0x14]
        R.m.w32(((R.esi + 0x94) | 0) >>> 0, (R.edx >>> 0)); // 93f5f0: mov dword ptr [esi + 0x94], edx
        R.ecx = (R.m.u32(((R.eax + R.ebp * 4 + 0x4) | 0) >>> 0)) | 0; // 93f5f6: mov ecx, dword ptr [eax + ebp*4 + 4]
        R.edx = (R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0)) | 0; // 93f5fa: mov edx, dword ptr [eax + ebp*4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 93f5fd: sub ecx, edx
        R.m.w32(((R.esi + 0x98) | 0) >>> 0, (R.ecx >>> 0)); // 93f5ff: mov dword ptr [esi + 0x98], ecx
        R.edx = (R.m.u32(((R.ebx + R.ebp * 4 + 0x8) | 0) >>> 0)) | 0; // 93f605: mov edx, dword ptr [ebx + ebp*4 + 8]
        R.edx = (R.sub((R.edx >>> 0), R.m.u32(((R.ebx + R.ebp * 4 + 0xc) | 0) >>> 0), 32)) | 0; // 93f609: sub edx, dword ptr [ebx + ebp*4 + 0xc]
        R.m.w32(((R.esi + 0xb0) | 0) >>> 0, (R.edx >>> 0)); // 93f60d: mov dword ptr [esi + 0xb0], edx
        R.ecx = (R.m.u32(((R.eax + R.ebp * 4 + 0x8) | 0) >>> 0)) | 0; // 93f613: mov ecx, dword ptr [eax + ebp*4 + 8]
        R.ecx = (R.sub((R.ecx >>> 0), R.m.u32(((R.eax + R.ebp * 4 + 0xc) | 0) >>> 0), 32)) | 0; // 93f617: sub ecx, dword ptr [eax + ebp*4 + 0xc]
        R.m.w32(((R.esi + 0xb4) | 0) >>> 0, (R.ecx >>> 0)); // 93f61b: mov dword ptr [esi + 0xb4], ecx
        R.ecx = (R.m.u32(((R.ebx + R.ebp * 4) | 0) >>> 0)) | 0; // 93f621: mov ecx, dword ptr [ebx + ebp*4]
        R.ecx = (R.sar((R.ecx >>> 0), 0xa, 32)) | 0; // 93f624: sar ecx, 0xa
        R.m.w32(((R.ebx + R.ebp * 4) | 0) >>> 0, (R.ecx >>> 0)); // 93f627: mov dword ptr [ebx + ebp*4], ecx
        R.edx = (R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0)) | 0; // 93f62a: mov edx, dword ptr [eax + ebp*4]
        R.edx = (R.sar((R.edx >>> 0), 0xa, 32)) | 0; // 93f62d: sar edx, 0xa
        R.m.w32(((R.eax + R.ebp * 4) | 0) >>> 0, (R.edx >>> 0)); // 93f630: mov dword ptr [eax + ebp*4], edx
        R.ecx = (R.m.u32(((R.ebx + R.ebp * 4 + 0x4) | 0) >>> 0)) | 0; // 93f633: mov ecx, dword ptr [ebx + ebp*4 + 4]
        R.ecx = (R.sar((R.ecx >>> 0), 0xa, 32)) | 0; // 93f637: sar ecx, 0xa
        R.m.w32(((R.ebx + R.ebp * 4 + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 93f63a: mov dword ptr [ebx + ebp*4 + 4], ecx
        R.edx = (R.m.u32(((R.eax + R.ebp * 4 + 0x4) | 0) >>> 0)) | 0; // 93f63e: mov edx, dword ptr [eax + ebp*4 + 4]
        R.edx = (R.sar((R.edx >>> 0), 0xa, 32)) | 0; // 93f642: sar edx, 0xa
        R.m.w32(((R.eax + R.ebp * 4 + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 93f645: mov dword ptr [eax + ebp*4 + 4], edx
        R.ecx = (R.m.u32(((R.ebx + R.ebp * 4 + 0x8) | 0) >>> 0)) | 0; // 93f649: mov ecx, dword ptr [ebx + ebp*4 + 8]
        R.ecx = (R.sar((R.ecx >>> 0), 0xa, 32)) | 0; // 93f64d: sar ecx, 0xa
        R.m.w32(((R.ebx + R.ebp * 4 + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 93f650: mov dword ptr [ebx + ebp*4 + 8], ecx
        R.edx = (R.m.u32(((R.eax + R.ebp * 4 + 0x8) | 0) >>> 0)) | 0; // 93f654: mov edx, dword ptr [eax + ebp*4 + 8]
        R.edx = (R.sar((R.edx >>> 0), 0xa, 32)) | 0; // 93f658: sar edx, 0xa
        R.m.w32(((R.eax + R.ebp * 4 + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 93f65b: mov dword ptr [eax + ebp*4 + 8], edx
        R.ecx = (R.m.u32(((R.ebx + R.ebp * 4 + 0xc) | 0) >>> 0)) | 0; // 93f65f: mov ecx, dword ptr [ebx + ebp*4 + 0xc]
        R.ecx = (R.sar((R.ecx >>> 0), 0xa, 32)) | 0; // 93f663: sar ecx, 0xa
        R.m.w32(((R.ebx + R.ebp * 4 + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 93f666: mov dword ptr [ebx + ebp*4 + 0xc], ecx
        R.edx = (R.m.u32(((R.eax + R.ebp * 4 + 0xc) | 0) >>> 0)) | 0; // 93f66a: mov edx, dword ptr [eax + ebp*4 + 0xc]
        R.edx = (R.sar((R.edx >>> 0), 0xa, 32)) | 0; // 93f66e: sar edx, 0xa
        R.m.w32(((R.eax + R.ebp * 4 + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 93f671: mov dword ptr [eax + ebp*4 + 0xc], edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93f675: xor eax, eax
        R.m.w32(((R.esi + 0xde) | 0) >>> 0, (R.eax >>> 0)); // 93f677: mov dword ptr [esi + 0xde], eax
        R.m.w32(((R.esi + 0xda) | 0) >>> 0, (R.eax >>> 0)); // 93f67d: mov dword ptr [esi + 0xda], eax
        R.m.w32(((R.esi + 0xd6) | 0) >>> 0, (R.eax >>> 0)); // 93f683: mov dword ptr [esi + 0xd6], eax
        R.m.w32(((R.esi + 0xce) | 0) >>> 0, (R.eax >>> 0)); // 93f689: mov dword ptr [esi + 0xce], eax
        R.m.w32(((R.esi + 0xd2) | 0) >>> 0, (R.eax >>> 0)); // 93f68f: mov dword ptr [esi + 0xd2], eax
        R.m.w32(((R.esi + 0xa4) | 0) >>> 0, (R.eax >>> 0)); // 93f695: mov dword ptr [esi + 0xa4], eax
        R.m.w32(((R.esi + 0xa8) | 0) >>> 0, (R.eax >>> 0)); // 93f69b: mov dword ptr [esi + 0xa8], eax
        R.m.w32(((R.esi + 0xc0) | 0) >>> 0, (R.eax >>> 0)); // 93f6a1: mov dword ptr [esi + 0xc0], eax
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.eax >>> 0)); // 93f6a7: mov dword ptr [esi + 0xc4], eax
        R.m.w8(((R.edi + 0x70) | 0) >>> 0, 0x1); // 93f6ad: mov byte ptr [edi + 0x70], 1
        R.sub(R.m.u32(((R.esi + 0x1c) | 0) >>> 0), (R.eax >>> 0), 32); // 93f6b1: cmp dword ptr [esi + 0x1c], eax
        if (R.zf) { pc = 0x93f6e3; continue; } // 93f6b4: je 0x93f6e3
        pc = 0x93f6b6; continue;
      case 0x93f6b6:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 93f6b6: mov ecx, dword ptr [esp + 0x28]
        R.edx = (0xff) | 0; // 93f6ba: mov edx, 0xff
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 93f6bf: cmp ecx, eax
        if (R.zf) { pc = 0x93f6d7; continue; } // 93f6c1: je 0x93f6d7
        pc = 0x93f6c3; continue;
      case 0x93f6c3:
        R.ecx = (R.m.u32(((R.esi + 0x139) | 0) >>> 0)) | 0; // 93f6c3: mov ecx, dword ptr [esi + 0x139]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 93f6c9: mov ecx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((R.ecx + 0x7c) | 0) >>> 0)) | 0; // 93f6cc: mov ecx, dword ptr [ecx + 0x7c]
        R.ecx = (R.logic((R.ecx >>> 0) & (R.edx >>> 0), 32)) | 0; // 93f6cf: and ecx, edx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 93f6d1: cmp ecx, edx
        if (R.zf) { pc = 0x93f6d7; continue; } // 93f6d3: je 0x93f6d7
        pc = 0x93f6d5; continue;
      case 0x93f6d5:
        R.edx = ((R.ecx >>> 0)) | 0; // 93f6d5: mov edx, ecx
        pc = 0x93f6d7; continue;
      case 0x93f6d7:
        R.sub(R.m.u32(((R.esi + 0xe6) | 0) >>> 0), (R.edx >>> 0), 32); // 93f6d7: cmp dword ptr [esi + 0xe6], edx
        if (R.cLE) { pc = 0x93f6e3; continue; } // 93f6dd: jle 0x93f6e3
        pc = 0x93f6df; continue;
      case 0x93f6df:
        R.m.w8(((R.edi + 0x70) | 0) >>> 0, 0x0); // 93f6df: mov byte ptr [edi + 0x70], 0
        pc = 0x93f6e3; continue;
      case 0x93f6e3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93f6e3: mov cl, byte ptr [esp + 0xb0]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x2, 8); // 93f6ea: test cl, 2
        if (R.zf) { pc = 0x93f978; continue; } // 93f6ed: je 0x93f978
        pc = 0x93f6f3; continue;
      case 0x93f6f3:
        R.sub(R.m.u16(((R.edi + 0x36) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 93f6f3: cmp word ptr [edi + 0x36], ax
        if (R.cLE) { pc = 0x93f978; continue; } // 93f6f7: jle 0x93f978
        pc = 0x93f6fd; continue;
      case 0x93f6fd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x12e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93f6fd: mov dl, byte ptr [esi + 0x12e]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 93f703: mov dword ptr [esp + 0x10], eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 93f707: test dl, dl
        if (R.zf) { pc = 0x93f720; continue; } // 93f709: je 0x93f720
        pc = 0x93f70b; continue;
      case 0x93f70b:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x1, 8); // 93f70b: test cl, 1
        if (R.zf) { pc = 0x93f720; continue; } // 93f70e: je 0x93f720
        pc = 0x93f710; continue;
      case 0x93f710:
        R.ecx = (R.m.u32(((R.esi + 0x126) | 0) >>> 0)) | 0; // 93f710: mov ecx, dword ptr [esi + 0x126]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1); // 93f716: mov byte ptr [esp + 0x18], 1
        R.sub((R.ecx >>> 0), 0x18, 32); // 93f71b: cmp ecx, 0x18
        if (R.cLE) { pc = 0x93f725; continue; } // 93f71e: jle 0x93f725
        pc = 0x93f720; continue;
      case 0x93f720:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 93f720: mov byte ptr [esp + 0x18], 0
        pc = 0x93f725; continue;
      case 0x93f725:
        R.sub(R.m.u32(((R.edi + 0xa) | 0) >>> 0), (R.eax >>> 0), 32); // 93f725: cmp dword ptr [edi + 0xa], eax
        if (!R.cLE) { pc = 0x93f8e2; continue; } // 93f728: jg 0x93f8e2
        pc = 0x93f72e; continue;
      case 0x93f72e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93f72e: mov dl, byte ptr [esp + 0xac]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xcc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93f735: mov cx, word ptr [esi + 0xcc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x70) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93f73c: mov al, byte ptr [edi + 0x70]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 93f73f: mov dword ptr [esp + 0x28], ecx
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 93f743: test dl, dl
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 93f745: mov byte ptr [esp + 0x38], al
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 93f749: mov byte ptr [esp + 0x40], al
        if (!R.zf) { pc = 0x93f7be; continue; } // 93f74d: jne 0x93f7be
        pc = 0x93f74f; continue;
      case 0x93f74f:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93f74f: mov edx, dword ptr [esi + 0x1c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 93f752: test edx, edx
        if (R.zf) { pc = 0x93f7be; continue; } // 93f754: je 0x93f7be
        pc = 0x93f756; continue;
      case 0x93f756:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 93f756: test al, al
        if (R.zf) { pc = 0x93f7be; continue; } // 93f758: je 0x93f7be
        pc = 0x93f75a; continue;
      case 0x93f75a:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x800, 16); // 93f75a: cmp cx, 0x800
        if (!R.cf) { pc = 0x93f789; continue; } // 93f75f: jae 0x93f789
        pc = 0x93f761; continue;
      case 0x93f761:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 93f761: mov eax, dword ptr [esi + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 93f764: and ecx, 0xffff
        R.edx = ((R.ecx >>> 0)) | 0; // 93f76a: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x7, 32)) | 0; // 93f76c: and ecx, 7
        R.eax = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 93f76f: mov eax, dword ptr [eax + 0x10]
        R.ebx = (0x1) | 0; // 93f772: mov ebx, 1
        R.edx = (R.shr((R.edx >>> 0), 0x3, 32)) | 0; // 93f777: shr edx, 3
        R.ebx = (R.shl((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 93f77a: shl ebx, cl
        R.logic(R.m.u8(((R.edx + R.eax) | 0) >>> 0) & ((R.ebx >>> 0) & 0xff), 8); // 93f77c: test byte ptr [edx + eax], bl
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 93f77f: mov ecx, dword ptr [esp + 0x28]
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93f783: mov ebx, dword ptr [esp + 0x20]
        if (R.zf) { pc = 0x93f78e; continue; } // 93f787: je 0x93f78e
        pc = 0x93f789; continue;
      case 0x93f789:
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x0); // 93f789: mov byte ptr [esp + 0x40], 0
        pc = 0x93f78e; continue;
      case 0x93f78e:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x800, 16); // 93f78e: cmp cx, 0x800
        if (!R.cf) { pc = 0x93f7b9; continue; } // 93f793: jae 0x93f7b9
        pc = 0x93f795; continue;
      case 0x93f795:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 93f795: mov eax, dword ptr [esi + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 93f798: and ecx, 0xffff
        R.edx = ((R.ecx >>> 0)) | 0; // 93f79e: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x7, 32)) | 0; // 93f7a0: and ecx, 7
        R.eax = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 93f7a3: mov eax, dword ptr [eax + 0x10]
        R.ebx = (0x1) | 0; // 93f7a6: mov ebx, 1
        R.edx = (R.shr((R.edx >>> 0), 0x3, 32)) | 0; // 93f7ab: shr edx, 3
        R.ebx = (R.shl((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 93f7ae: shl ebx, cl
        R.logic(R.m.u8(((R.edx + R.eax) | 0) >>> 0) & ((R.ebx >>> 0) & 0xff), 8); // 93f7b0: test byte ptr [edx + eax], bl
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93f7b3: mov ebx, dword ptr [esp + 0x20]
        if (R.zf) { pc = 0x93f7be; continue; } // 93f7b7: je 0x93f7be
        pc = 0x93f7b9; continue;
      case 0x93f7b9:
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x0); // 93f7b9: mov byte ptr [esp + 0x38], 0
        pc = 0x93f7be; continue;
      case 0x93f7be:
        R.ecx = (R.m.u32(((R.esi + 0x122) | 0) >>> 0)) | 0; // 93f7be: mov ecx, dword ptr [esi + 0x122]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93f7c4: mov edx, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93f7c8: mov eax, dword ptr [esp + 0x40]
        R.push((R.ecx >>> 0)); // 93f7cc: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93f7cd: mov cl, byte ptr [edi + 0x32]
        R.push((R.edx >>> 0)); // 93f7d0: push edx
        R.edx = (R.m.u32(((R.esp + 0xb4) | 0) >>> 0)) | 0; // 93f7d1: mov edx, dword ptr [esp + 0xb4]
        R.push((R.eax >>> 0)); // 93f7d8: push eax
        R.eax = (R.m.u32(((R.edi + 0x48) | 0) >>> 0)) | 0; // 93f7d9: mov eax, dword ptr [edi + 0x48]
        R.push((R.ecx >>> 0)); // 93f7dc: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93f7dd: mov ecx, dword ptr [esp + 0x24]
        R.push((R.edx >>> 0)); // 93f7e1: push edx
        R.edx = (R.m.u32(((R.edi + 0x3c) | 0) >>> 0)) | 0; // 93f7e2: mov edx, dword ptr [edi + 0x3c]
        R.push((R.eax >>> 0)); // 93f7e5: push eax
        R.eax = (R.m.u32(((R.edi + 0x38) | 0) >>> 0)) | 0; // 93f7e6: mov eax, dword ptr [edi + 0x38]
        R.push((R.ecx >>> 0)); // 93f7e9: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93f7ea: mov cx, word ptr [edi + 0x34]
        R.push((R.ebx >>> 0)); // 93f7ee: push ebx
        R.push((R.edx >>> 0)); // 93f7ef: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93f7f0: mov edx, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 93f7f3: push eax
        R.push((R.ecx >>> 0)); // 93f7f4: push ecx
        R.push((R.edx >>> 0)); // 93f7f5: push edx
        R.call(0x93fd10, { n: 0, thisEcx: true, calleeClean: false }); // 93f7f6: call 0x93fd10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xe0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93f7fb: mov cl, byte ptr [esp + 0xe0]
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 93f802: mov edx, dword ptr [esp + 0x48]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x20, 8)) & 0xff) << 0)) | 0; // 93f806: and cl, 0x20
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 93f809: mov dword ptr [esp + 0x40], eax
        R.push((R.ecx >>> 0)); // 93f80d: push ecx
        R.push((R.edx >>> 0)); // 93f80e: push edx
        R.push((R.eax >>> 0)); // 93f80f: push eax
        R.call(0x9409b0, { n: 15, thisEcx: false, calleeClean: false }); // 93f810: call 0x9409b0
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 93f815: mov eax, dword ptr [esp + 0x4c]
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 93f819: add esp, 0x3c
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 93f81c: mov ecx, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 93f81f: mov edx, dword ptr [eax]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 93f821: sub ecx, edx
        R.m.w32(((R.esi + 0xce) | 0) >>> 0, (R.ecx >>> 0)); // 93f823: mov dword ptr [esi + 0xce], ecx
        R.edx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 93f829: mov edx, dword ptr [eax + 0xc]
        R.edx = (R.sub((R.edx >>> 0), R.m.u32(((R.eax + 0x8) | 0) >>> 0), 32)) | 0; // 93f82c: sub edx, dword ptr [eax + 8]
        R.m.w32(((R.esi + 0xd2) | 0) >>> 0, (R.edx >>> 0)); // 93f82f: mov dword ptr [esi + 0xd2], edx
        R.ecx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 93f835: mov ecx, dword ptr [eax + 0x10]
        R.m.w32(((R.esi + 0xa4) | 0) >>> 0, (R.ecx >>> 0)); // 93f838: mov dword ptr [esi + 0xa4], ecx
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 93f83e: mov edx, dword ptr [eax + 0x14]
        R.m.w32(((R.esi + 0xa8) | 0) >>> 0, (R.edx >>> 0)); // 93f841: mov dword ptr [esi + 0xa8], edx
        R.ecx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 93f847: mov ecx, dword ptr [eax + 0x10]
        R.m.w32(((R.esi + 0xc0) | 0) >>> 0, (R.ecx >>> 0)); // 93f84a: mov dword ptr [esi + 0xc0], ecx
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 93f850: mov edx, dword ptr [eax + 0x14]
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.edx >>> 0)); // 93f853: mov dword ptr [esi + 0xc4], edx
        R.eax = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 93f859: mov eax, dword ptr [eax + 0x18]
        R.m.w32(((R.esi + 0xd6) | 0) >>> 0, (R.eax >>> 0)); // 93f85c: mov dword ptr [esi + 0xd6], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93f862: mov al, byte ptr [esp + 0xac]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 93f869: test al, al
        if (!R.zf) { pc = 0x93f8e2; continue; } // 93f86b: jne 0x93f8e2
        pc = 0x93f86d; continue;
      case 0x93f86d:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93f86d: mov eax, dword ptr [esi + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93f870: test eax, eax
        if (R.zf) { pc = 0x93f8e2; continue; } // 93f872: je 0x93f8e2
        pc = 0x93f874; continue;
      case 0x93f874:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93f874: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.ecx + 0x2204) | 0) >>> 0)) | 0; // 93f878: mov eax, dword ptr [ecx + 0x2204]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 93f87e: mov ecx, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93f882: test eax, eax
        if (!R.zf) { pc = 0x93f8b1; continue; } // 93f884: jne 0x93f8b1
        pc = 0x93f886; continue;
      case 0x93f886:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x800, 16); // 93f886: cmp cx, 0x800
        if (!R.cf) { pc = 0x93f8b1; continue; } // 93f88b: jae 0x93f8b1
        pc = 0x93f88d; continue;
      case 0x93f88d:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 93f88d: mov eax, dword ptr [esi + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 93f890: and ecx, 0xffff
        R.edx = ((R.ecx >>> 0)) | 0; // 93f896: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x7, 32)) | 0; // 93f898: and ecx, 7
        R.eax = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 93f89b: mov eax, dword ptr [eax + 0x10]
        R.edx = (R.shr((R.edx >>> 0), 0x3, 32)) | 0; // 93f89e: shr edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93f8a1: add eax, edx
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 93f8a3: mov dl, 1
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 93f8a5: shl dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93f8a7: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 93f8a9: or cl, dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 93f8ab: mov byte ptr [eax], cl
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 93f8ad: mov ecx, dword ptr [esp + 0x28]
        pc = 0x93f8b1; continue;
      case 0x93f8b1:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93f8b1: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.eax + 0x2208) | 0) >>> 0)) | 0; // 93f8b5: mov edx, dword ptr [eax + 0x2208]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 93f8bb: test edx, edx
        if (!R.zf) { pc = 0x93f8e2; continue; } // 93f8bd: jne 0x93f8e2
        pc = 0x93f8bf; continue;
      case 0x93f8bf:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x800, 16); // 93f8bf: cmp cx, 0x800
        if (!R.cf) { pc = 0x93f8e2; continue; } // 93f8c4: jae 0x93f8e2
        pc = 0x93f8c6; continue;
      case 0x93f8c6:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 93f8c6: mov eax, dword ptr [esi + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 93f8c9: and ecx, 0xffff
        R.edx = ((R.ecx >>> 0)) | 0; // 93f8cf: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x7, 32)) | 0; // 93f8d1: and ecx, 7
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 93f8d4: mov eax, dword ptr [eax + 0x14]
        R.edx = (R.shr((R.edx >>> 0), 0x3, 32)) | 0; // 93f8d7: shr edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93f8da: add eax, edx
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 93f8dc: mov dl, 1
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 93f8de: shl dl, cl
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) | ((R.edx >>> 0) & 0xff), 8)); // 93f8e0: or byte ptr [eax], dl
        pc = 0x93f8e2; continue;
      case 0x93f8e2:
        R.eax = (R.m.u32(((R.ebx + R.ebp * 4 + 0x8) | 0) >>> 0)) | 0; // 93f8e2: mov eax, dword ptr [ebx + ebp*4 + 8]
        R.ecx = (R.m.u32(((R.esi + 0xc4) | 0) >>> 0)) | 0; // 93f8e6: mov ecx, dword ptr [esi + 0xc4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 93f8ec: sub ecx, eax
        R.eax = (R.m.u32(((R.esi + 0xc0) | 0) >>> 0)) | 0; // 93f8ee: mov eax, dword ptr [esi + 0xc0]
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ecx >>> 0)); // 93f8f4: mov dword ptr [esi + 0xc4], ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93f8fa: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4 + 0x8) | 0) >>> 0)) | 0; // 93f8fe: mov edx, dword ptr [ecx + ebp*4 + 8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93f902: sub eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93f904: xor edx, edx
        R.m.w32(((R.esi + 0xc0) | 0) >>> 0, (R.eax >>> 0)); // 93f906: mov dword ptr [esi + 0xc0], eax
        R.eax = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 93f90c: mov eax, dword ptr [edi + 0xa]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 93f90f: cmp eax, edx
        if (!R.cLE) { pc = 0x93f929; continue; } // 93f911: jg 0x93f929
        pc = 0x93f913; continue;
      case 0x93f913:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93f913: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 93f917: mov edi, dword ptr [eax + 0x1c]
        R.m.w32(((R.esi + 0xda) | 0) >>> 0, (R.edi >>> 0)); // 93f91a: mov dword ptr [esi + 0xda], edi
        R.m.w32(((R.eax + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 93f920: mov dword ptr [eax + 0x1c], edx
        R.m.w32(((R.esi + 0xde) | 0) >>> 0, (R.edx >>> 0)); // 93f923: mov dword ptr [esi + 0xde], edx
        pc = 0x93f929; continue;
      case 0x93f929:
        R.ebx = (R.m.u32(((R.ebx + R.ebp * 4) | 0) >>> 0)) | 0; // 93f929: mov ebx, dword ptr [ebx + ebp*4]
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 93f92c: cmp ebx, edx
        if (R.zf) { pc = 0x93f936; continue; } // 93f92e: je 0x93f936
        pc = 0x93f930; continue;
      case 0x93f930:
        R.m.w32(((R.esi + 0xa8) | 0) >>> 0, R.sub(R.m.u32(((R.esi + 0xa8) | 0) >>> 0), (R.ebx >>> 0), 32)); // 93f930: sub dword ptr [esi + 0xa8], ebx
        pc = 0x93f936; continue;
      case 0x93f936:
        R.ebp = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 93f936: mov ebp, dword ptr [ecx + ebp*4]
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 93f939: cmp ebp, edx
        if (R.zf) { pc = 0x93f943; continue; } // 93f93b: je 0x93f943
        pc = 0x93f93d; continue;
      case 0x93f93d:
        R.m.w32(((R.esi + 0xa4) | 0) >>> 0, R.sub(R.m.u32(((R.esi + 0xa4) | 0) >>> 0), (R.ebp >>> 0), 32)); // 93f93d: sub dword ptr [esi + 0xa4], ebp
        pc = 0x93f943; continue;
      case 0x93f943:
        R.edi = (R.m.u32(((R.esi + 0xa8) | 0) >>> 0)) | 0; // 93f943: mov edi, dword ptr [esi + 0xa8]
        R.edx = (R.m.u32(((R.esi + 0xa4) | 0) >>> 0)) | 0; // 93f949: mov edx, dword ptr [esi + 0xa4]
        R.eax = (0xffffffc0) | 0; // 93f94f: mov eax, 0xffffffc0
        R.edi = (R.logic((R.edi >>> 0) & (R.eax >>> 0), 32)) | 0; // 93f954: and edi, eax
        R.edx = (R.logic((R.edx >>> 0) & (R.eax >>> 0), 32)) | 0; // 93f956: and edx, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93f958: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.esi + 0xa8) | 0) >>> 0, (R.edi >>> 0)); // 93f95c: mov dword ptr [esi + 0xa8], edi
        R.push((R.eax >>> 0)); // 93f962: push eax
        R.m.w32(((R.esi + 0xa4) | 0) >>> 0, (R.edx >>> 0)); // 93f963: mov dword ptr [esi + 0xa4], edx
        R.call(0x941480, { n: 1, thisEcx: false, calleeClean: false }); // 93f969: call 0x941480
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xb4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93f96e: mov cl, byte ptr [esp + 0xb4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93f975: add esp, 4
        pc = 0x93f978; continue;
      case 0x93f978:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x4, 8); // 93f978: test cl, 4
        if (!R.zf) { pc = 0x93f988; continue; } // 93f97b: jne 0x93f988
        pc = 0x93f97d; continue;
      case 0x93f97d:
        R.push(0x0); // 93f97d: push 0
        R.push((R.esi >>> 0)); // 93f97f: push esi
        R.call(0x93e7d0, { n: 2, thisEcx: false, calleeClean: false }); // 93f980: call 0x93e7d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93f985: add esp, 8
        pc = 0x93f988; continue;
      case 0x93f988:
        R.edi = (R.pop()) | 0; // 93f988: pop edi
        R.esi = (R.pop()) | 0; // 93f989: pop esi
        R.ebp = (R.pop()) | 0; // 93f98a: pop ebp
        R.ebx = (R.pop()) | 0; // 93f98b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x84, 32)) | 0; // 93f98c: add esp, 0x84
        return R.ret(0); // 93f992: ret 
      default: throw new Error(`f_93e970: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
