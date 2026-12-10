// 0x8cbbe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456740=2tc, 4cf5a0=1tc, 5e8290=9, 8c44e0=4tc, 8c6220=3tc, 8c7690=2tc, 8c9390=1tc, 8cbf40=1tc, 8cfc90=4tc, 8dbef0=1c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cbbe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cbbe0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cbbe0:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 8cbbe0: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 8cbbe6: push ebx
        R.push((R.ebp >>> 0)); // 8cbbe7: push ebp
        R.push((R.esi >>> 0)); // 8cbbe8: push esi
        R.push((R.edi >>> 0)); // 8cbbe9: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8cbbea: mov edi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8cbbec: xor ebx, ebx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8cbbee: xor ebp, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 8cbbf0: mov dword ptr [esp + 0x14], ebx
        R.eax = (R.m.u32(((R.edi + 0x928) | 0) >>> 0)) | 0; // 8cbbf4: mov eax, dword ptr [edi + 0x928]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 8cbbfa: mov dword ptr [esp + 0x10], ebp
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8cbbfe: cmp eax, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 8cbc00: mov dword ptr [esp + 0x18], ebx
        if (R.cLE) { pc = 0x8cbf34; continue; } // 8cbc04: jle 0x8cbf34
        pc = 0x8cbc0a; continue;
      case 0x8cbc0a:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8cbc0a: xor esi, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 8cbc0c: mov dword ptr [esp + 0x10], esi
        pc = 0x8cbc16; continue; // 8cbc10: jmp 0x8cbc16
      case 0x8cbc12:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cbc12: mov esi, dword ptr [esp + 0x10]
        pc = 0x8cbc16; continue;
      case 0x8cbc16:
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 8cbc16: mov eax, dword ptr [0xae2c94]
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 8cbc1b: mov ecx, dword ptr [0xae2c90]
        R.edx = (R.m.u32(((R.edi + 0x920) | 0) >>> 0)) | 0; // 8cbc21: mov edx, dword ptr [edi + 0x920]
        R.push((R.eax >>> 0)); // 8cbc27: push eax
        R.push((R.ecx >>> 0)); // 8cbc28: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 8cbc29: mov ecx, esi
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8cbc2b: add ecx, edx
        R.call(0x456740, { n: 2, thisEcx: true, calleeClean: true }); // 8cbc2d: call 0x456740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cbc32: test eax, eax
        if (!R.zf) { pc = 0x8cbe8d; continue; } // 8cbc34: jne 0x8cbe8d
        pc = 0x8cbc3a; continue;
      case 0x8cbc3a:
        R.edx = (R.m.u32(((R.edi + 0x920) | 0) >>> 0)) | 0; // 8cbc3a: mov edx, dword ptr [edi + 0x920]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8cbc40: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esi + R.edx + 0x8) | 0) >>> 0)) | 0; // 8cbc42: mov eax, dword ptr [esi + edx + 8]
        R.esi = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8cbc46: mov esi, dword ptr [ecx + eax*4]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8cbc49: cmp esi, ebx
        if (!R.zf) { pc = 0x8cbcae; continue; } // 8cbc4b: jne 0x8cbcae
        pc = 0x8cbc4d; continue;
      case 0x8cbc4d:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 8cbc4d: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 8cbc51: lea eax, [esp + 0x11c]
        R.push((R.edx >>> 0)); // 8cbc58: push edx
        R.push((R.eax >>> 0)); // 8cbc59: push eax
        R.push((R.ebx >>> 0)); // 8cbc5a: push ebx
        R.push((R.ebx >>> 0)); // 8cbc5b: push ebx
        R.push(0xa8d514); // 8cbc5c: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8cbc61: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cbc66: add esp, 0x14
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8cbc69: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 8cbc6d: lea edx, [esp + 0x11c]
        R.push(0x2846); // 8cbc74: push 0x2846
        R.push((R.ecx >>> 0)); // 8cbc79: push ecx
        R.push((R.edx >>> 0)); // 8cbc7a: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8cbc7b: call 0x90d130
        R.push((R.eax >>> 0)); // 8cbc80: push eax
        R.push(0x9870e8); // 8cbc81: push 0x9870e8
        R.push(0xae24d0); // 8cbc86: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8cbc8b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 8cbc90: push ebx
        R.push(0xae24d0); // 8cbc91: push 0xae24d0
        R.push(0x9870e0); // 8cbc96: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8cbc9b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8cbca0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 8cbca3: mov dword ptr [0xb67a34], ebx
        pc = 0x8cbe6a; continue; // 8cbca9: jmp 0x8cbe6a
      case 0x8cbcae:
        R.push(0x1); // 8cbcae: push 1
        R.push((R.esi >>> 0)); // 8cbcb0: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8cbcb1: mov ecx, edi
        R.call(0x8c7690, { n: 2, thisEcx: true, calleeClean: true }); // 8cbcb3: call 0x8c7690
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cbcb8: test eax, eax
        if (R.zf) { pc = 0x8cbe6a; continue; } // 8cbcba: je 0x8cbe6a
        pc = 0x8cbcc0; continue;
      case 0x8cbcc0:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8cbcc0: lea eax, [esp + 0x14]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cbcc4: mov edx, dword ptr [0xae23b4]
        R.push((R.ebx >>> 0)); // 8cbcca: push ebx
        R.push((R.eax >>> 0)); // 8cbccb: push eax
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8cbccc: mov eax, dword ptr [esi + 8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cbccf: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cbcd1: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cbcd4: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cbcd7: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cbcd9: lea eax, [edx + ecx*4]
        R.ecx = ((R.edi >>> 0)) | 0; // 8cbcdc: mov ecx, edi
        R.push((R.eax >>> 0)); // 8cbcde: push eax
        R.push((R.esi >>> 0)); // 8cbcdf: push esi
        R.call(0x8cfc90, { n: 4, thisEcx: true, calleeClean: true }); // 8cbce0: call 0x8cfc90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8cbce5: test al, al
        if (R.zf) { pc = 0x8cbd19; continue; } // 8cbce7: je 0x8cbd19
        pc = 0x8cbce9; continue;
      case 0x8cbce9:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8cbce9: mov eax, dword ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xffff), 0x9, 16); // 8cbced: cmp ax, 9
        if (R.zf) { pc = 0x8cbd19; continue; } // 8cbcf1: je 0x8cbd19
        pc = 0x8cbcf3; continue;
      case 0x8cbcf3:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cbcf3: mov edx, dword ptr [0xae23b4]
        R.push((R.ebx >>> 0)); // 8cbcf9: push ebx
        R.push((R.eax >>> 0)); // 8cbcfa: push eax
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8cbcfb: mov eax, dword ptr [esi + 8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cbcfe: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cbd00: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cbd03: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cbd06: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cbd08: lea eax, [edx + ecx*4]
        R.ecx = ((R.edi >>> 0)) | 0; // 8cbd0b: mov ecx, edi
        R.push((R.eax >>> 0)); // 8cbd0d: push eax
        R.push((R.esi >>> 0)); // 8cbd0e: push esi
        R.call(0x8c44e0, { n: 4, thisEcx: true, calleeClean: true }); // 8cbd0f: call 0x8c44e0
        pc = 0x8cbe6a; continue; // 8cbd14: jmp 0x8cbe6a
      case 0x8cbd19:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8cbd19: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cbd1c: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8cbd1f: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cbd22: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8cbd25: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8cbd2a: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8cbd2d: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cbd2e: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cbd34: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8cbd39: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cbd3b: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8cbe4b; continue; } // 8cbd40: je 0x8cbe4b
        pc = 0x8cbd46; continue;
      case 0x8cbd46:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cbd46: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8cbd49: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8cbd4c: cmp dl, 5
        if (R.zf) { pc = 0x8cbe4b; continue; } // 8cbd4f: je 0x8cbe4b
        pc = 0x8cbd55; continue;
      case 0x8cbd55:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cbd55: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cbd58: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cbd5e: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cbd60: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cbd63: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cbd66: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cbd68: lea eax, [edx + ecx*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8cbd6b: cmp eax, ebx
        if (R.zf) { pc = 0x8cbe4b; continue; } // 8cbd6d: je 0x8cbe4b
        pc = 0x8cbd73; continue;
      case 0x8cbd73:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8cbd73: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cbd76: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8cbd79: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cbd7c: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8cbd7f: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8cbd84: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8cbd87: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cbd88: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cbd8e: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8cbd93: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cbd95: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8cbdbf; continue; } // 8cbd9a: je 0x8cbdbf
        pc = 0x8cbd9c; continue;
      case 0x8cbd9c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cbd9c: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8cbd9f: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8cbda2: cmp dl, 5
        if (R.zf) { pc = 0x8cbdbf; continue; } // 8cbda5: je 0x8cbdbf
        pc = 0x8cbda7; continue;
      case 0x8cbda7:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cbda7: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cbdaa: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cbdb0: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cbdb3: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cbdb6: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cbdb8: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cbdba: lea eax, [edx + ecx*4]
        pc = 0x8cbdc1; continue; // 8cbdbd: jmp 0x8cbdc1
      case 0x8cbdbf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cbdbf: xor eax, eax
        pc = 0x8cbdc1; continue;
      case 0x8cbdc1:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8cbdc1: lea ecx, [esp + 0x14]
        R.push((R.ebx >>> 0)); // 8cbdc5: push ebx
        R.push((R.ecx >>> 0)); // 8cbdc6: push ecx
        R.push((R.eax >>> 0)); // 8cbdc7: push eax
        R.push((R.esi >>> 0)); // 8cbdc8: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8cbdc9: mov ecx, edi
        R.call(0x8cfc90, { n: 4, thisEcx: true, calleeClean: true }); // 8cbdcb: call 0x8cfc90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8cbdd0: test al, al
        if (R.zf) { pc = 0x8cbe4b; continue; } // 8cbdd2: je 0x8cbe4b
        pc = 0x8cbdd4; continue;
      case 0x8cbdd4:
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0x9, 16); // 8cbdd4: cmp word ptr [esp + 0x14], 9
        if (R.zf) { pc = 0x8cbe4b; continue; } // 8cbdda: je 0x8cbe4b
        pc = 0x8cbddc; continue;
      case 0x8cbddc:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8cbddc: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8cbddf: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cbde5: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8cbde8: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8cbdeb: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8cbdee: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cbdf1: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8cbdf7: push edx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cbdf8: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8cbdfd: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cbdff: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8cbe38; continue; } // 8cbe04: je 0x8cbe38
        pc = 0x8cbe06; continue;
      case 0x8cbe06:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cbe06: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8cbe09: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8cbe0c: cmp cl, 5
        if (R.zf) { pc = 0x8cbe38; continue; } // 8cbe0f: je 0x8cbe38
        pc = 0x8cbe11; continue;
      case 0x8cbe11:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cbe11: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cbe14: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cbe1a: add ecx, eax
        R.push((R.ebx >>> 0)); // 8cbe1c: push ebx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cbe1d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8cbe20: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cbe23: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8cbe25: lea eax, [ecx + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8cbe28: mov edx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 8cbe2c: push edx
        R.push((R.eax >>> 0)); // 8cbe2d: push eax
        R.push((R.esi >>> 0)); // 8cbe2e: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8cbe2f: mov ecx, edi
        R.call(0x8c44e0, { n: 4, thisEcx: true, calleeClean: true }); // 8cbe31: call 0x8c44e0
        pc = 0x8cbe6a; continue; // 8cbe36: jmp 0x8cbe6a
      case 0x8cbe38:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8cbe38: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cbe3c: xor eax, eax
        R.push((R.ebx >>> 0)); // 8cbe3e: push ebx
        R.push((R.edx >>> 0)); // 8cbe3f: push edx
        R.push((R.eax >>> 0)); // 8cbe40: push eax
        R.push((R.esi >>> 0)); // 8cbe41: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8cbe42: mov ecx, edi
        R.call(0x8c44e0, { n: 4, thisEcx: true, calleeClean: true }); // 8cbe44: call 0x8c44e0
        pc = 0x8cbe6a; continue; // 8cbe49: jmp 0x8cbe6a
      case 0x8cbe4b:
        R.push((R.esi >>> 0)); // 8cbe4b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8cbe4c: mov ecx, edi
        R.call(0x8dbef0, { n: 1, thisEcx: false, calleeClean: true }); // 8cbe4e: call 0x8dbef0
        R.push((R.esi >>> 0)); // 8cbe53: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8cbe54: mov ecx, edi
        R.call(0x8c9390, { n: 1, thisEcx: true, calleeClean: true }); // 8cbe56: call 0x8c9390
        R.push((R.ebx >>> 0)); // 8cbe5b: push ebx
        R.push(0xa); // 8cbe5c: push 0xa
        R.push((R.esi >>> 0)); // 8cbe5e: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8cbe5f: mov ecx, edi
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x14); // 8cbe61: mov byte ptr [esi + 0x2c], 0x14
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8cbe65: call 0x8c6220
        pc = 0x8cbe6a; continue;
      case 0x8cbe6a:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8cbe6a: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cbe6e: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edi + 0x928) | 0) >>> 0)) | 0; // 8cbe72: mov ecx, dword ptr [edi + 0x928]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 8cbe78: inc ebp
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8cbe79: inc eax
        R.edx = (R.add((R.edx >>> 0), 0xc, 32)) | 0; // 8cbe7a: add edx, 0xc
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8cbe7d: cmp eax, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8cbe7f: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 8cbe83: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x8cbc12; continue; } // 8cbe87: jl 0x8cbc12
        pc = 0x8cbe8d; continue;
      case 0x8cbe8d:
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 8cbe8d: cmp ebp, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 8cbe8f: mov dword ptr [esp + 0x10], ebp
        if (!R.cL) { pc = 0x8cbef3; continue; } // 8cbe93: jge 0x8cbef3
        pc = 0x8cbe95; continue;
      case 0x8cbe95:
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 8cbe95: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8cbe9c: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 8cbea0: push eax
        R.push((R.ecx >>> 0)); // 8cbea1: push ecx
        R.push((R.ebx >>> 0)); // 8cbea2: push ebx
        R.push((R.ebx >>> 0)); // 8cbea3: push ebx
        R.push(0xa8d514); // 8cbea4: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8cbea9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cbeae: add esp, 0x14
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 8cbeb1: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 8cbeb8: lea eax, [esp + 0x1c]
        R.push(0x288a); // 8cbebc: push 0x288a
        R.push((R.edx >>> 0)); // 8cbec1: push edx
        R.push((R.eax >>> 0)); // 8cbec2: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8cbec3: call 0x90d130
        R.push((R.eax >>> 0)); // 8cbec8: push eax
        R.push(0x9870e8); // 8cbec9: push 0x9870e8
        R.push(0xae24d0); // 8cbece: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8cbed3: call 0x944c9f
        R.push((R.ebx >>> 0)); // 8cbed8: push ebx
        R.push(0xae24d0); // 8cbed9: push 0xae24d0
        R.push(0x9870e0); // 8cbede: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8cbee3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8cbee8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 8cbeeb: mov dword ptr [0xb67a34], ebx
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 8cbef1: cmp ebp, ebx
        pc = 0x8cbef3; continue;
      case 0x8cbef3:
        if (R.zf) { pc = 0x8cbf34; continue; } // 8cbef3: je 0x8cbf34
        pc = 0x8cbef5; continue;
      case 0x8cbef5:
        R.sub((R.ebp >>> 0), R.m.u32(((R.edi + 0x928) | 0) >>> 0), 32); // 8cbef5: cmp ebp, dword ptr [edi + 0x928]
        if (!R.cL) { pc = 0x8cbf2e; continue; } // 8cbefb: jge 0x8cbf2e
        pc = 0x8cbefd; continue;
      case 0x8cbefd:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cbefd: mov esi, dword ptr [esp + 0x10]
        R.esi = (((R.esi + R.esi * 2) | 0)) | 0; // 8cbf01: lea esi, [esi + esi*2]
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 8cbf04: shl esi, 2
        pc = 0x8cbf07; continue;
      case 0x8cbf07:
        R.eax = (R.m.u32(((R.edi + 0x920) | 0) >>> 0)) | 0; // 8cbf07: mov eax, dword ptr [edi + 0x920]
        R.ecx = (((R.esi + R.eax) | 0)) | 0; // 8cbf0d: lea ecx, [esi + eax]
        R.push((R.ecx >>> 0)); // 8cbf10: push ecx
        R.ecx = (((R.ebx + R.eax) | 0)) | 0; // 8cbf11: lea ecx, [ebx + eax]
        R.call(0x8cbf40, { n: 1, thisEcx: true, calleeClean: true }); // 8cbf14: call 0x8cbf40
        R.eax = (R.m.u32(((R.edi + 0x928) | 0) >>> 0)) | 0; // 8cbf19: mov eax, dword ptr [edi + 0x928]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 8cbf1f: inc ebp
        R.esi = (R.add((R.esi >>> 0), 0xc, 32)) | 0; // 8cbf20: add esi, 0xc
        R.ebx = (R.add((R.ebx >>> 0), 0xc, 32)) | 0; // 8cbf23: add ebx, 0xc
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 8cbf26: cmp ebp, eax
        if (R.cL) { pc = 0x8cbf07; continue; } // 8cbf28: jl 0x8cbf07
        pc = 0x8cbf2a; continue;
      case 0x8cbf2a:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cbf2a: mov ebp, dword ptr [esp + 0x10]
        pc = 0x8cbf2e; continue;
      case 0x8cbf2e:
        R.m.w32(((R.edi + 0x928) | 0) >>> 0, R.sub(R.m.u32(((R.edi + 0x928) | 0) >>> 0), (R.ebp >>> 0), 32)); // 8cbf2e: sub dword ptr [edi + 0x928], ebp
        pc = 0x8cbf34; continue;
      case 0x8cbf34:
        R.edi = (R.pop()) | 0; // 8cbf34: pop edi
        R.esi = (R.pop()) | 0; // 8cbf35: pop esi
        R.ebp = (R.pop()) | 0; // 8cbf36: pop ebp
        R.ebx = (R.pop()) | 0; // 8cbf37: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 8cbf38: add esp, 0x20c
        return R.ret(0); // 8cbf3e: ret 
      default: throw new Error(`f_8cbbe0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
