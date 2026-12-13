// 0x7abac0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4d0b50=1tc, 4d0bd0=1tc, 538bc0=2, 538ec0=0, 539c60=0, 53a1b0=0t, 53a5b0=3, 53ab90=3, 547a10=3, 549ea0=1, 556830=1tc, 55e1d0=1c, 56a090=1tc, 5afd00=1tc, 5fff30=1tc, 62bfa0=1tc, 631f90=1c, 775ba0=1tc, 7875e0=1c, 7a6f10=2c, 7a8470=1tc, 7a8ba0=2c, 7ad0e0=1tc, 7ad590=1tc, 7c6650=1c, 7c6930=2c, 7c6a30=4tc, 7c6bf0=2tc, 86fb80=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7abac0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7abac0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7abac0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7abac0: sub esp, 8
        R.push((R.esi >>> 0)); // 7abac3: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7abac4: mov esi, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7abac8: mov edx, dword ptr [0xae2d0c]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 7abace: mov dword ptr [esp + 4], ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7abad2: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7abad4: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7abad7: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7abada: sub ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7abadc: mov al, byte ptr [ecx + edx + 0xb]
        R.logic(((R.eax >>> 0) & 0xff) & 0x30, 8); // 7abae0: test al, 0x30
        R.ecx = (((R.ecx + R.edx + 0xb) | 0)) | 0; // 7abae2: lea ecx, [ecx + edx + 0xb]
        if (R.zf) { pc = 0x7acfb0; continue; } // 7abae6: je 0x7acfb0
        pc = 0x7abaec; continue;
      case 0x7abaec:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7abaec: mov edx, dword ptr [esi + 0x39]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7abaef: test edx, edx
        if (!R.zf) { pc = 0x7acfb0; continue; } // 7abaf1: jne 0x7acfb0
        pc = 0x7abaf7; continue;
      case 0x7abaf7:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 7abaf7: mov ecx, dword ptr [0xb74318]
        R.push((R.ebx >>> 0)); // 7abafd: push ebx
        R.push((R.ebp >>> 0)); // 7abafe: push ebp
        R.push((R.edi >>> 0)); // 7abaff: push edi
        R.push((R.esi >>> 0)); // 7abb00: push esi
        R.call(0x775ba0, { n: 1, thisEcx: true, calleeClean: true }); // 7abb01: call 0x775ba0
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7abb06: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7abb0a: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 7abb0e: mov eax, dword ptr [eax + 0x3c]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7abb11: mov edi, dword ptr [eax]
        R.ebx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7abb13: mov ebx, dword ptr [eax + 4]
        R.ebp = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 7abb16: mov ebp, dword ptr [eax + 8]
        R.push((R.edi >>> 0)); // 7abb19: push edi
        R.call(0x7a8470, { n: 1, thisEcx: true, calleeClean: true }); // 7abb1a: call 0x7a8470
        R.edx = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 7abb1f: mov edx, dword ptr [0xae23c4]
        R.eax = (((R.edi * 8) | 0)) | 0; // 7abb25: lea eax, [edi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 7abb2c: sub eax, edi
        R.m.w8(((R.esi + 0x5f) | 0) >>> 0, 0x2); // 7abb2e: mov byte ptr [esi + 0x5f], 2
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7abb32: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 7abb35: lea eax, [edx + ecx*2]
        R.m.w32(((R.esi + 0x61) | 0) >>> 0, (R.eax >>> 0)); // 7abb38: mov dword ptr [esi + 0x61], eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7abb3b: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7abb3d: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7abb43: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7abb46: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7abb49: sub ecx, eax
        R.eax = (((R.ecx + R.edx + 0xb) | 0)) | 0; // 7abb4b: lea eax, [ecx + edx + 0xb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7abb4f: mov cl, byte ptr [ecx + edx + 0xb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x40, 8)) & 0xff) << 0)) | 0; // 7abb53: or cl, 0x40
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7abb56: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7abb58: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7abb5a: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7abb60: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7abb63: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7abb66: sub ecx, eax
        R.m.w8(((R.ecx + R.edx + 0xd) | 0) >>> 0, 0x0); // 7abb68: mov byte ptr [ecx + edx + 0xd], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7abb6d: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7abb6f: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7abb75: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7abb78: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7abb7b: sub ecx, eax
        R.eax = (((R.ecx + R.edx + 0xc) | 0)) | 0; // 7abb7d: lea eax, [ecx + edx + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7abb81: mov cl, byte ptr [ecx + edx + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 7abb85: and cl, 0xfd
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7abb88: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7abb8a: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7abb8c: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7abb92: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7abb95: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7abb98: sub ecx, eax
        R.eax = (((R.ecx + R.edx + 0xb) | 0)) | 0; // 7abb9a: lea eax, [ecx + edx + 0xb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7abb9e: mov cl, byte ptr [ecx + edx + 0xb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 7abba2: and cl, 0x7f
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7abba5: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7abba7: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7abba9: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7abbaf: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7abbb2: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7abbb5: sub ecx, eax
        R.eax = (((R.ecx + R.edx + 0xc) | 0)) | 0; // 7abbb7: lea eax, [ecx + edx + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7abbbb: mov cl, byte ptr [ecx + edx + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 7abbbf: and cl, 0xfe
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7abbc2: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7abbc4: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7abbc6: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7abbcc: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7abbcf: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7abbd2: sub ecx, eax
        R.m.w8(((R.ecx + R.edx + 0x9) | 0) >>> 0, 0x9c); // 7abbd4: mov byte ptr [ecx + edx + 9], 0x9c
        R.ecx = (R.m.u32(((0xae2a60) | 0) >>> 0)) | 0; // 7abbd9: mov ecx, dword ptr [0xae2a60]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7abbdf: test ecx, ecx
        if (R.zf) { pc = 0x7abbf2; continue; } // 7abbe1: je 0x7abbf2
        pc = 0x7abbe3; continue;
      case 0x7abbe3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cc270) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7abbe3: mov al, byte ptr [0x9cc270]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7abbe8: test al, al
        if (R.zf) { pc = 0x7abbf2; continue; } // 7abbea: je 0x7abbf2
        pc = 0x7abbec; continue;
      case 0x7abbec:
        R.push((R.esi >>> 0)); // 7abbec: push esi
        R.call(0x5afd00, { n: 1, thisEcx: true, calleeClean: true }); // 7abbed: call 0x5afd00
        pc = 0x7abbf2; continue;
      case 0x7abbf2:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 7abbf2: mov ecx, dword ptr [0xb74350]
        R.push((R.esi >>> 0)); // 7abbf8: push esi
        R.call(0x7c6650, { n: 1, thisEcx: false, calleeClean: true }); // 7abbf9: call 0x7c6650
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 7abbfe: mov ecx, dword ptr [0xdd7f00]
        R.push((R.esi >>> 0)); // 7abc04: push esi
        R.call(0x86fb80, { n: 1, thisEcx: false, calleeClean: true }); // 7abc05: call 0x86fb80
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7abc0a: mov ecx, dword ptr [0xae28f0]
        R.push((R.esi >>> 0)); // 7abc10: push esi
        R.call(0x55e1d0, { n: 1, thisEcx: false, calleeClean: true }); // 7abc11: call 0x55e1d0
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 7abc16: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 7abc1c: push esi
        R.call(0x631f90, { n: 1, thisEcx: false, calleeClean: true }); // 7abc1d: call 0x631f90
        R.ecx = (R.m.u32(((0xae2a30) | 0) >>> 0)) | 0; // 7abc22: mov ecx, dword ptr [0xae2a30]
        R.push((R.esi >>> 0)); // 7abc28: push esi
        R.call(0x56a090, { n: 1, thisEcx: true, calleeClean: true }); // 7abc29: call 0x56a090
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7abc2e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7abc30: mov ecx, dword ptr [0xae28f0]
        R.push((R.eax >>> 0)); // 7abc36: push eax
        R.call(0x556830, { n: 1, thisEcx: true, calleeClean: true }); // 7abc37: call 0x556830
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7abc3c: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 7abc3e: push ecx
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 7abc3f: mov ecx, dword ptr [0xb63d28]
        R.call(0x62bfa0, { n: 1, thisEcx: true, calleeClean: true }); // 7abc45: call 0x62bfa0
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7abc4a: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 7abc50: push esi
        R.call(0x4d0b50, { n: 1, thisEcx: true, calleeClean: true }); // 7abc51: call 0x4d0b50
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7abc56: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 7abc5c: push esi
        R.call(0x4d0bd0, { n: 1, thisEcx: true, calleeClean: true }); // 7abc5d: call 0x4d0bd0
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7abc62: mov eax, dword ptr [esi + 0x69]
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x0); // 7abc65: mov byte ptr [esi + 0x22], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7abc69: test eax, eax
        R.m.w8(((R.esi + 0x23) | 0) >>> 0, 0x0); // 7abc6b: mov byte ptr [esi + 0x23], 0
        if (R.zf) { pc = 0x7abc78; continue; } // 7abc6f: je 0x7abc78
        pc = 0x7abc71; continue;
      case 0x7abc71:
        R.m.w32(((R.esi + 0x69) | 0) >>> 0, 0x0); // 7abc71: mov dword ptr [esi + 0x69], 0
        pc = 0x7abc78; continue;
      case 0x7abc78:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7abc78: mov eax, dword ptr [esi]
        R.edi = (0x64) | 0; // 7abc7a: mov edi, 0x64
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7abc7f: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7abc82: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7abc85: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7abc87: mov eax, dword ptr [0xae2d0c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7abc8c: mov cl, byte ptr [edx + eax + 0xb]
        R.eax = (((R.edx + R.eax + 0xb) | 0)) | 0; // 7abc90: lea eax, [edx + eax + 0xb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 7abc94: and cl, 0xf0
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7abc97: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7abc99: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7abc9b: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7abca1: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7abca4: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7abca7: sub ecx, eax
        R.m.w8(((R.ecx + R.edx + 0x8) | 0) >>> 0, 0x0); // 7abca9: mov byte ptr [ecx + edx + 8], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7abcae: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7abcb0: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7abcb6: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7abcb9: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7abcbc: sub ecx, eax
        R.eax = (((R.ebx + R.ebx * 8) | 0)) | 0; // 7abcbe: lea eax, [ebx + ebx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7abcc1: shl eax, 4
        R.m.w8(((R.ecx + R.edx + 0x9) | 0) >>> 0, 0x9c); // 7abcc4: mov byte ptr [ecx + edx + 9], 0x9c
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7abcc9: mov ecx, dword ptr [0xae23a8]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 7abccf: add eax, ebx
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 7abcd1: lea eax, [ecx + eax*2]
        R.m.w32(((R.esi + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 7abcd4: mov dword ptr [esi + 0x1a], eax
        R.sub(R.m.u32(((R.eax + 0x88) | 0) >>> 0), (R.edi >>> 0), 32); // 7abcd7: cmp dword ptr [eax + 0x88], edi
        if (!R.cL) { pc = 0x7abd20; continue; } // 7abcdd: jge 0x7abd20
        pc = 0x7abcdf; continue;
      case 0x7abcdf:
        R.push(0x4); // 7abcdf: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7abce1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7abce6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7abce9: test eax, eax
        if (!R.zf) { pc = 0x7abd20; continue; } // 7abceb: jne 0x7abd20
        pc = 0x7abced; continue;
      case 0x7abced:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7abced: mov edx, dword ptr [0xae2350]
        R.push((R.edx >>> 0)); // 7abcf3: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7abcf4: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7abcf9: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7abcff: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7abd02: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7abd05: add ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7abd07: add esp, 4
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 7abd0a: lea eax, [edx + ecx*2]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 2 + 0x71) | 0) >>> 0)) | 0; // 7abd0d: mov ecx, dword ptr [edx + ecx*2 + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7abd11: test ecx, ecx
        if (R.zf) { pc = 0x7abd20; continue; } // 7abd13: je 0x7abd20
        pc = 0x7abd15; continue;
      case 0x7abd15:
        R.sub(R.m.u32(((R.eax + 0x88) | 0) >>> 0), (R.edi >>> 0), 32); // 7abd15: cmp dword ptr [eax + 0x88], edi
        if (!R.cL) { pc = 0x7abd20; continue; } // 7abd1b: jge 0x7abd20
        pc = 0x7abd1d; continue;
      case 0x7abd1d:
        R.m.w32(((R.esi + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 7abd1d: mov dword ptr [esi + 0x1a], eax
        pc = 0x7abd20; continue;
      case 0x7abd20:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7abd20: test ebp, ebp
        if (R.cLE) { pc = 0x7abd6e; continue; } // 7abd22: jle 0x7abd6e
        pc = 0x7abd24; continue;
      case 0x7abd24:
        R.sub((R.ebp >>> 0), R.m.u32(((0xae2350) | 0) >>> 0), 32); // 7abd24: cmp ebp, dword ptr [0xae2350]
        if (!R.cL) { pc = 0x7abd6e; continue; } // 7abd2a: jge 0x7abd6e
        pc = 0x7abd2c; continue;
      case 0x7abd2c:
        R.sub((R.ebx >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 7abd2c: cmp ebx, dword ptr [0x9cf488]
        if (!R.zf) { pc = 0x7abd41; continue; } // 7abd32: jne 0x7abd41
        pc = 0x7abd34; continue;
      case 0x7abd34:
        R.push((R.edi >>> 0)); // 7abd34: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7abd35: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7abd3a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7abd3d: test eax, eax
        if (R.zf) { pc = 0x7abd75; continue; } // 7abd3f: je 0x7abd75
        pc = 0x7abd41; continue;
      case 0x7abd41:
        R.sub((R.ebp >>> 0), R.m.u32(((0x9cf424) | 0) >>> 0), 32); // 7abd41: cmp ebp, dword ptr [0x9cf424]
        if (R.zf) { pc = 0x7abd57; continue; } // 7abd47: je 0x7abd57
        pc = 0x7abd49; continue;
      case 0x7abd49:
        R.push(0x3); // 7abd49: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7abd4b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7abd50: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7abd53: test eax, eax
        if (!R.zf) { pc = 0x7abd6e; continue; } // 7abd55: jne 0x7abd6e
        pc = 0x7abd57; continue;
      case 0x7abd57:
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7abd57: mov ecx, dword ptr [0xae23a8]
        R.eax = (((R.ebp + R.ebp * 8) | 0)) | 0; // 7abd5d: lea eax, [ebp + ebp*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7abd61: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 7abd64: add eax, ebp
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 7abd66: lea edx, [ecx + eax*2]
        R.m.w32(((R.esi + 0x1e) | 0) >>> 0, (R.edx >>> 0)); // 7abd69: mov dword ptr [esi + 0x1e], edx
        pc = 0x7abd75; continue; // 7abd6c: jmp 0x7abd75
      case 0x7abd6e:
        R.m.w32(((R.esi + 0x1e) | 0) >>> 0, 0x0); // 7abd6e: mov dword ptr [esi + 0x1e], 0
        pc = 0x7abd75; continue;
      case 0x7abd75:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 7abd75: mov eax, dword ptr [esi + 0x1a]
        R.push((R.eax >>> 0)); // 7abd78: push eax
        R.call(0x539c60, { n: 0, thisEcx: false, calleeClean: false }); // 7abd79: call 0x539c60
        R.ecx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 7abd7e: mov ecx, dword ptr [esi + 0x1a]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7abd81: mov dword ptr [esi + 4], eax
        R.push((R.ecx >>> 0)); // 7abd84: push ecx
        R.call(0x53a1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7abd85: call 0x53a1b0
        R.edx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 7abd8a: mov edx, dword ptr [esi + 0x1a]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7abd8d: mov dword ptr [esi + 8], eax
        R.push((R.edx >>> 0)); // 7abd90: push edx
        R.call(0x53a5b0, { n: 3, thisEcx: false, calleeClean: false }); // 7abd91: call 0x53a5b0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7abd96: add esp, 0xc
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 7abd99: mov dword ptr [esi + 0xc], eax
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 7abd9c: mov ecx, dword ptr [0xb63c98]
        R.push((R.esi >>> 0)); // 7abda2: push esi
        R.call(0x5fff30, { n: 1, thisEcx: true, calleeClean: true }); // 7abda3: call 0x5fff30
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7abda8: mov ax, word ptr [0xae2c92]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7abdae: mov bl, 1
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7abdb0: mov word ptr [esi + 0x40], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c90) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7abdb4: mov cx, word ptr [0xae2c90]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7abdbb: xor eax, eax
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7abdbd: mov word ptr [esi + 0x3e], cx
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.eax >>> 0)); // 7abdc1: mov dword ptr [esi + 0x39], eax
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7abdc4: mov dword ptr [esi + 0x24], eax
        R.m.w32(((R.esi + 0x4e) | 0) >>> 0, (R.eax >>> 0)); // 7abdc7: mov dword ptr [esi + 0x4e], eax
        R.m.w32(((R.esi + 0x52) | 0) >>> 0, (R.eax >>> 0)); // 7abdca: mov dword ptr [esi + 0x52], eax
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7abdcd: mov byte ptr [esp + 0x1c], bl
        pc = 0x7abdd1; continue;
      case 0x7abdd1:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7abdd1: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 7abdd5: mov ecx, dword ptr [0xb74350]
        R.push((R.edx >>> 0)); // 7abddb: push edx
        R.push((R.esi >>> 0)); // 7abddc: push esi
        R.call(0x7c6bf0, { n: 2, thisEcx: true, calleeClean: true }); // 7abddd: call 0x7c6bf0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7abde2: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x40, 8); // 7abde4: cmp bl, 0x40
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7abde7: mov byte ptr [esp + 0x1c], bl
        if (R.cLE) { pc = 0x7abdd1; continue; } // 7abdeb: jle 0x7abdd1
        pc = 0x7abded; continue;
      case 0x7abded:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x56) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7abded: movsx cx, byte ptr [esi + 0x56]
        R.eax = (0x14) | 0; // 7abdf2: mov eax, 0x14
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7abdf7: mov bl, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7abdf9: sub eax, ecx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7abdfb: mov byte ptr [esp + 0x1c], bl
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 7abdff: lea edi, [eax + eax*4]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 7abe02: shl edi, 1
        pc = 0x7abe04; continue;
      case 0x7abe04:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7abe04: mov ebp, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 7abe08: mov ecx, dword ptr [0xb74350]
        R.push((R.ebp >>> 0)); // 7abe0e: push ebp
        R.push((R.esi >>> 0)); // 7abe0f: push esi
        R.call(0x7c6930, { n: 2, thisEcx: false, calleeClean: true }); // 7abe10: call 0x7c6930
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7abe15: test ax, ax
        if (R.zf) { pc = 0x7abe5a; continue; } // 7abe18: je 0x7abe5a
        pc = 0x7abe1a; continue;
      case 0x7abe1a:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 7abe1a: cmp ax, di
        if (R.cL) { pc = 0x7abe5a; continue; } // 7abe1d: jl 0x7abe5a
        pc = 0x7abe1f; continue;
      case 0x7abe1f:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7abe1f: movsx ecx, ax
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7abe22: movsx edx, di
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 7abe25: sub ecx, edx
        R.eax = (0x1b4e81b5) | 0; // 7abe27: mov eax, 0x1b4e81b5
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7abe2c: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 7abe2e: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 7abe31: mov eax, edx
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0xa); // 7abe33: mov byte ptr [esp + 0x14], 0xa
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7abe38: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7abe3b: add edx, eax
        R.sub((R.edx >>> 0), 0xa, 32); // 7abe3d: cmp edx, 0xa
        if (!R.cLE) { pc = 0x7abe46; continue; } // 7abe40: jg 0x7abe46
        pc = 0x7abe42; continue;
      case 0x7abe42:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7abe42: mov byte ptr [esp + 0x14], dl
        pc = 0x7abe46; continue;
      case 0x7abe46:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7abe46: mov ecx, dword ptr [esp + 0x14]
        R.push(0x1); // 7abe4a: push 1
        R.push((R.ecx >>> 0)); // 7abe4c: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 7abe4d: mov ecx, dword ptr [0xb74350]
        R.push((R.ebp >>> 0)); // 7abe53: push ebp
        R.push((R.esi >>> 0)); // 7abe54: push esi
        R.call(0x7c6a30, { n: 4, thisEcx: true, calleeClean: true }); // 7abe55: call 0x7c6a30
        pc = 0x7abe5a; continue;
      case 0x7abe5a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7abe5a: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x40, 8); // 7abe5c: cmp bl, 0x40
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7abe5f: mov byte ptr [esp + 0x1c], bl
        if (R.cLE) { pc = 0x7abe04; continue; } // 7abe63: jle 0x7abe04
        pc = 0x7abe65; continue;
      case 0x7abe65:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7abe65: mov eax, dword ptr [esi]
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0xb); // 7abe67: mov byte ptr [esi + 0x3d], 0xb
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0xb); // 7abe6b: mov byte ptr [esi + 0x28], 0xb
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7abe6f: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7abe72: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7abe75: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7abe77: mov eax, dword ptr [0xae2d0c]
        R.eax = (((R.edx + R.eax + 0xb) | 0)) | 0; // 7abe7c: lea eax, [edx + eax + 0xb]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7abe80: mov dl, byte ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xcf, 8)) & 0xff) << 0)) | 0; // 7abe82: and dl, 0xcf
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7abe85: mov byte ptr [eax], dl
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 7abe87: mov eax, dword ptr [esi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7abe8a: test eax, eax
        if (R.zf) { pc = 0x7ac3dd; continue; } // 7abe8c: je 0x7ac3dd
        pc = 0x7abe92; continue;
      case 0x7abe92:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7abe92: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7abe98: test cl, cl
        if (!R.zf) { pc = 0x7ac3dd; continue; } // 7abe9a: jne 0x7ac3dd
        pc = 0x7abea0; continue;
      case 0x7abea0:
        R.eax = (R.m.u32(((R.eax + 0x88) | 0) >>> 0)) | 0; // 7abea0: mov eax, dword ptr [eax + 0x88]
        R.sub((R.eax >>> 0), 0x15e, 32); // 7abea6: cmp eax, 0x15e
        if (!R.cL) { pc = 0x7ac3dd; continue; } // 7abeab: jge 0x7ac3dd
        pc = 0x7abeb1; continue;
      case 0x7abeb1:
        R.push((R.eax >>> 0)); // 7abeb1: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7abeb2: call 0x90cfc0
        R.push(0x3e8); // 7abeb7: push 0x3e8
        R.edi = ((R.eax >>> 0)) | 0; // 7abebc: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7abebe: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7abec3: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7abec6: cmp edi, eax
        if (!R.cL) { pc = 0x7abedb; continue; } // 7abec8: jge 0x7abedb
        pc = 0x7abeca; continue;
      case 0x7abeca:
        R.push(0x5); // 7abeca: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7abecc: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 7abed1: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7abed3: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x17, 8)) & 0xff) << 0)) | 0; // 7abed6: add bl, 0x17
        pc = 0x7abeea; continue; // 7abed9: jmp 0x7abeea
      case 0x7abedb:
        R.push(0x7); // 7abedb: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7abedd: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 7abee2: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7abee4: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x11, 8)) & 0xff) << 0)) | 0; // 7abee7: add bl, 0x11
        pc = 0x7abeea; continue;
      case 0x7abeea:
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 7abeea: cmp bl, 0x14
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7abeed: mov byte ptr [esp + 0x1c], bl
        if (R.cLE) { pc = 0x7abf31; continue; } // 7abef1: jle 0x7abf31
        pc = 0x7abef3; continue;
      case 0x7abef3:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7abef3: mov edi, dword ptr [esi + 0x61]
        R.ecx = ((R.edi >>> 0)) | 0; // 7abef6: mov ecx, edi
        R.edx = (((R.m.u16(((R.ecx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7abef8: movsx edx, word ptr [ecx + 7]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7abefc: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7abf00: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.55; // 7abf04: fmul qword ptr [0x96a5d8]
        R.ftol(); // 7abf0a: call 0x945640
        R.push((R.eax >>> 0)); // 7abf0f: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7abf10: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7abf15: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7abf19: add esp, 4
        R.eax = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7abf1c: movsx eax, word ptr [edi + 7]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7abf20: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7abf24: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7abf28: fild dword ptr [esp + 0x14]
        pc = 0x7abfed; continue; // 7abf2c: jmp 0x7abfed
      case 0x7abf31:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1a, 8); // 7abf31: cmp bl, 0x1a
        if (R.cLE) { pc = 0x7abf77; continue; } // 7abf34: jle 0x7abf77
        pc = 0x7abf36; continue;
      case 0x7abf36:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7abf36: mov edi, dword ptr [esi + 0x61]
        R.ecx = ((R.edi >>> 0)) | 0; // 7abf39: mov ecx, edi
        R.edx = (((R.m.u16(((R.ecx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7abf3b: movsx edx, word ptr [ecx + 7]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7abf3f: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7abf43: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.2; // 7abf47: fmul qword ptr [0x968918]
        R.ftol(); // 7abf4d: call 0x945640
        R.push((R.eax >>> 0)); // 7abf52: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7abf53: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7abf58: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7abf5c: add esp, 4
        R.eax = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7abf5f: movsx eax, word ptr [edi + 7]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7abf63: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7abf67: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7abf6b: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.6; // 7abf6f: fmul qword ptr [0x968e48]
        pc = 0x7abff3; continue; // 7abf75: jmp 0x7abff3
      case 0x7abf77:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7abf77: mov edi, dword ptr [esi + 0x61]
        R.sub(((R.ebx >>> 0) & 0xff), 0x17, 8); // 7abf7a: cmp bl, 0x17
        R.ecx = ((R.edi >>> 0)) | 0; // 7abf7d: mov ecx, edi
        R.edx = (((R.m.u16(((R.ecx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7abf7f: movsx edx, word ptr [ecx + 7]
        if (R.cLE) { pc = 0x7abfbd; continue; } // 7abf83: jle 0x7abfbd
        pc = 0x7abf85; continue;
      case 0x7abf85:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7abf85: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7abf89: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.375; // 7abf8d: fmul qword ptr [0x968fb0]
        R.ftol(); // 7abf93: call 0x945640
        R.push((R.eax >>> 0)); // 7abf98: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7abf99: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7abf9e: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7abfa2: add esp, 4
        R.eax = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7abfa5: movsx eax, word ptr [edi + 7]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7abfa9: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7abfad: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7abfb1: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.425; // 7abfb5: fmul qword ptr [0x96a688]
        pc = 0x7abff3; continue; // 7abfbb: jmp 0x7abff3
      case 0x7abfbd:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7abfbd: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7abfc1: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.6; // 7abfc5: fmul qword ptr [0x968e48]
        R.ftol(); // 7abfcb: call 0x945640
        R.push((R.eax >>> 0)); // 7abfd0: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7abfd1: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7abfd6: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7abfda: add esp, 4
        R.eax = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7abfdd: movsx eax, word ptr [edi + 7]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7abfe1: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7abfe5: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7abfe9: fild dword ptr [esp + 0x14]
        pc = 0x7abfed; continue;
      case 0x7abfed:
        R.st[0] = R.st[0] * 0.25; // 7abfed: fmul qword ptr [0x9689e0]
        pc = 0x7abff3; continue;
      case 0x7abff3:
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 7abff3: faddp st(1)
        R.ftol(); // 7abff5: call 0x945640
        R.m.w16(((R.edi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7abffa: mov word ptr [edi + 5], ax
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7abffe: mov edi, dword ptr [esi + 0x61]
        R.push(0x2ee); // 7ac001: push 0x2ee
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac006: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac00b: mov cx, word ptr [edi + 5]
        R.ebp = (0x8c) | 0; // 7ac00f: mov ebp, 0x8c
        { const p = BigInt(((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(30); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = ((R.ecx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 7ac014: imul cx, cx, 0x1e
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac018: add esp, 4
        R.edx = (((R.eax + R.ecx + 0xfa) | 0)) | 0; // 7ac01b: lea edx, [eax + ecx + 0xfa]
        R.m.w16(((R.edi + 0x9) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7ac022: mov word ptr [edi + 9], dx
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac026: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0x7) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 7ac029: cmp word ptr [eax + 7], bp
        if (R.cLE) { pc = 0x7ac078; continue; } // 7ac02d: jle 0x7ac078
        pc = 0x7ac02f; continue;
      case 0x7ac02f:
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), 0x64, 16); // 7ac02f: cmp word ptr [eax + 5], 0x64
        if (R.cLE) { pc = 0x7ac078; continue; } // 7ac034: jle 0x7ac078
        pc = 0x7ac036; continue;
      case 0x7ac036:
        R.sub(R.m.u16(((R.eax + 0x9) | 0) >>> 0), 0x1964, 16); // 7ac036: cmp word ptr [eax + 9], 0x1964
        if (!R.cL) { pc = 0x7ac078; continue; } // 7ac03c: jge 0x7ac078
        pc = 0x7ac03e; continue;
      case 0x7ac03e:
        R.sub(((R.ebx >>> 0) & 0xff), 0x12, 8); // 7ac03e: cmp bl, 0x12
        if (R.cLE) { pc = 0x7ac121; continue; } // 7ac041: jle 0x7ac121
        pc = 0x7ac047; continue;
      case 0x7ac047:
        R.sub(((R.ebx >>> 0) & 0xff), 0x16, 8); // 7ac047: cmp bl, 0x16
        if (!R.cL) { pc = 0x7ac078; continue; } // 7ac04a: jge 0x7ac078
        pc = 0x7ac04c; continue;
      case 0x7ac04c:
        R.push(0x4); // 7ac04c: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac04e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac053: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac056: test eax, eax
        if (R.zf) { pc = 0x7ac078; continue; } // 7ac058: je 0x7ac078
        pc = 0x7ac05a; continue;
      case 0x7ac05a:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac05a: mov edi, dword ptr [esi + 0x61]
        R.eax = (((R.m.u16(((R.edi + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac05d: movsx eax, word ptr [edi + 9]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7ac061: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7ac065: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.2; // 7ac069: fmul qword ptr [0x968978]
        R.ftol(); // 7ac06f: call 0x945640
        R.m.w16(((R.edi + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac074: mov word ptr [edi + 9], ax
        pc = 0x7ac078; continue;
      case 0x7ac078:
        R.sub(((R.ebx >>> 0) & 0xff), 0x12, 8); // 7ac078: cmp bl, 0x12
        if (R.cLE) { pc = 0x7ac121; continue; } // 7ac07b: jle 0x7ac121
        pc = 0x7ac081; continue;
      case 0x7ac081:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac081: mov ecx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac084: mov ax, word ptr [ecx + 5]
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 7ac088: cmp ax, 0x78
        if (!R.cL) { pc = 0x7ac0b2; continue; } // 7ac08c: jge 0x7ac0b2
        pc = 0x7ac08e; continue;
      case 0x7ac08e:
        R.push(0xc8); // 7ac08e: push 0xc8
        R.edi = ((R.ecx >>> 0)) | 0; // 7ac093: mov edi, ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac095: call 0x90cfc0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac09a: mov dx, word ptr [edi + 5]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac09e: add esp, 4
        { const p = BigInt(((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(15); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = ((R.edx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 7ac0a1: imul dx, dx, 0xf
        R.eax = (((R.eax + R.edx + 0x1) | 0)) | 0; // 7ac0a5: lea eax, [eax + edx + 1]
        R.m.w16(((R.edi + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac0a9: mov word ptr [edi + 0xd], ax
        pc = 0x7ac161; continue; // 7ac0ad: jmp 0x7ac161
      case 0x7ac0b2:
        R.sub(((R.ebx >>> 0) & 0xff), 0x15, 8); // 7ac0b2: cmp bl, 0x15
        if (R.cLE) { pc = 0x7ac0e5; continue; } // 7ac0b5: jle 0x7ac0e5
        pc = 0x7ac0b7; continue;
      case 0x7ac0b7:
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 7ac0b7: cmp ax, 0x78
        if (R.cLE) { pc = 0x7ac0e5; continue; } // 7ac0bb: jle 0x7ac0e5
        pc = 0x7ac0bd; continue;
      case 0x7ac0bd:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac0bd: mov edi, dword ptr [esi + 0x61]
        R.push(0xc8); // 7ac0c0: push 0xc8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac0c5: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 7ac0ca: mov ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac0cc: mov ax, word ptr [edi + 5]
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), 0xa, 16)) & 0xffff) << 0)) | 0; // 7ac0d0: add ax, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac0d4: add esp, 4
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7ac0d7: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7ac0da: lea edx, [eax + eax*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 7ac0dd: add ecx, edx
        R.m.w16(((R.edi + 0xd) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7ac0df: mov word ptr [edi + 0xd], cx
        pc = 0x7ac161; continue; // 7ac0e3: jmp 0x7ac161
      case 0x7ac0e5:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac0e5: mov edi, dword ptr [esi + 0x61]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 7ac0e8: cmp ax, bp
        R.push(0xc8); // 7ac0eb: push 0xc8
        if (!R.cL) { pc = 0x7ac108; continue; } // 7ac0f0: jge 0x7ac108
        pc = 0x7ac0f2; continue;
      case 0x7ac0f2:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac0f2: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac0f7: mov cx, word ptr [edi + 5]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac0fb: add esp, 4
        { const p = BigInt(((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(20); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = ((R.ecx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 7ac0fe: imul cx, cx, 0x14
        R.edx = (((R.eax + R.ecx + 0x1) | 0)) | 0; // 7ac102: lea edx, [eax + ecx + 1]
        pc = 0x7ac15d; continue; // 7ac106: jmp 0x7ac15d
      case 0x7ac108:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac108: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac10d: mov cx, word ptr [edi + 5]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac111: add esp, 4
        { const p = BigInt(((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(20); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = ((R.ecx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 7ac114: imul cx, cx, 0x14
        R.edx = (((R.eax + R.ecx + 0xfa) | 0)) | 0; // 7ac118: lea edx, [eax + ecx + 0xfa]
        pc = 0x7ac15d; continue; // 7ac11f: jmp 0x7ac15d
      case 0x7ac121:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac121: mov eax, dword ptr [esi + 0x61]
        R.push(0xc8); // 7ac124: push 0xc8
        R.edi = ((R.eax >>> 0)) | 0; // 7ac129: mov edi, eax
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 7ac12b: cmp word ptr [eax + 5], bp
        if (!R.cL) { pc = 0x7ac147; continue; } // 7ac12f: jge 0x7ac147
        pc = 0x7ac131; continue;
      case 0x7ac131:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac131: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac136: mov cx, word ptr [edi + 5]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac13a: add esp, 4
        { const p = BigInt(((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(5); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = ((R.ecx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 7ac13d: imul cx, cx, 5
        R.edx = (((R.eax + R.ecx + 0x1) | 0)) | 0; // 7ac141: lea edx, [eax + ecx + 1]
        pc = 0x7ac15d; continue; // 7ac145: jmp 0x7ac15d
      case 0x7ac147:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac147: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac14c: mov cx, word ptr [edi + 5]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac150: add esp, 4
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), 0x19, 16)) & 0xffff) << 0)) | 0; // 7ac153: add cx, 0x19
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7ac157: lea ecx, [ecx + ecx*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 7ac15a: lea edx, [eax + ecx*2]
        pc = 0x7ac15d; continue;
      case 0x7ac15d:
        R.m.w16(((R.edi + 0xd) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7ac15d: mov word ptr [edi + 0xd], dx
        pc = 0x7ac161; continue;
      case 0x7ac161:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac161: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0x9) | 0) >>> 0), 0x8ca, 16); // 7ac164: cmp word ptr [eax + 9], 0x8ca
        if (!R.cL) { pc = 0x7ac17e; continue; } // 7ac16a: jge 0x7ac17e
        pc = 0x7ac16c; continue;
      case 0x7ac16c:
        R.push(0x5); // 7ac16c: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac16e: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac173: mov ecx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac176: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7ac179: inc eax
        R.m.w16(((R.ecx + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac17a: mov word ptr [ecx + 0xd], ax
        pc = 0x7ac17e; continue;
      case 0x7ac17e:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac17e: mov eax, dword ptr [esi + 0x61]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac181: mov cx, word ptr [eax + 0xd]
        R.sub(R.m.u16(((R.eax + 0x9) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 7ac185: cmp word ptr [eax + 9], cx
        if (!R.cL) { pc = 0x7ac19b; continue; } // 7ac189: jge 0x7ac19b
        pc = 0x7ac18b; continue;
      case 0x7ac18b:
        R.ecx = (R.add((R.ecx >>> 0), 0xa, 32)) | 0; // 7ac18b: add ecx, 0xa
        R.m.w16(((R.eax + 0x9) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7ac18e: mov word ptr [eax + 9], cx
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac192: mov edx, dword ptr [esi + 0x61]
        R.m.w16(((R.edx + 0xd) | 0) >>> 0, 0x1); // 7ac195: mov word ptr [edx + 0xd], 1
        pc = 0x7ac19b; continue;
      case 0x7ac19b:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac19b: mov edi, dword ptr [esi + 0x61]
        R.push(0x32); // 7ac19e: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac1a0: call 0x90cfc0
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x9) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 7ac1a5: add ax, word ptr [edi + 9]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac1a9: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), 0x17, 8); // 7ac1ac: cmp bl, 0x17
        R.m.w16(((R.edi + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac1af: mov word ptr [edi + 0xb], ax
        if (R.cLE) { pc = 0x7ac262; continue; } // 7ac1b3: jle 0x7ac262
        pc = 0x7ac1b9; continue;
      case 0x7ac1b9:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac1b9: mov edi, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac1bc: mov ax, word ptr [edi + 9]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1770, 16); // 7ac1c0: cmp ax, 0x1770
        if (!R.cL) { pc = 0x7ac1e0; continue; } // 7ac1c4: jge 0x7ac1e0
        pc = 0x7ac1c6; continue;
      case 0x7ac1c6:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ac1c6: movsx eax, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7ac1c9: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7ac1cd: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.35; // 7ac1d1: fmul qword ptr [0x969588]
        R.ftol(); // 7ac1d7: call 0x945640
        R.m.w16(((R.edi + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac1dc: mov word ptr [edi + 9], ax
        pc = 0x7ac1e0; continue;
      case 0x7ac1e0:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac1e0: mov edi, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac1e3: mov ax, word ptr [edi + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1770, 16); // 7ac1e7: cmp ax, 0x1770
        if (!R.cL) { pc = 0x7ac207; continue; } // 7ac1eb: jge 0x7ac207
        pc = 0x7ac1ed; continue;
      case 0x7ac1ed:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ac1ed: movsx ecx, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7ac1f0: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7ac1f4: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.35; // 7ac1f8: fmul qword ptr [0x969588]
        R.ftol(); // 7ac1fe: call 0x945640
        R.m.w16(((R.edi + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac203: mov word ptr [edi + 0xb], ax
        pc = 0x7ac207; continue;
      case 0x7ac207:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac207: mov edx, dword ptr [esi + 0x61]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edx + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac20a: mov di, word ptr [edx + 5]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ac20e: movsx eax, di
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7ac211: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7ac215: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.65; // 7ac219: fmul qword ptr [0x96a5d0]
        R.ftol(); // 7ac21f: call 0x945640
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 7ac224: cmp di, ax
        if (!R.cL) { pc = 0x7ac6f6; continue; } // 7ac227: jge 0x7ac6f6
        pc = 0x7ac22d; continue;
      case 0x7ac22d:
        R.push(0x4); // 7ac22d: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac22f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac234: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac237: test eax, eax
        if (R.zf) { pc = 0x7ac6f6; continue; } // 7ac239: je 0x7ac6f6
        pc = 0x7ac23f; continue;
      case 0x7ac23f:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac23f: mov edi, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac242: movsx ecx, word ptr [edi + 5]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7ac246: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7ac24a: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.65; // 7ac24e: fmul qword ptr [0x96a5d0]
        R.ftol(); // 7ac254: call 0x945640
        R.m.w16(((R.edi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac259: mov word ptr [edi + 5], ax
        pc = 0x7ac6f6; continue; // 7ac25d: jmp 0x7ac6f6
      case 0x7ac262:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac262: mov edi, dword ptr [esi + 0x61]
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 7ac265: cmp bl, 0x14
        if (!R.cL) { pc = 0x7ac31b; continue; } // 7ac268: jge 0x7ac31b
        pc = 0x7ac26e; continue;
      case 0x7ac26e:
        R.edx = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac26e: movsx edx, word ptr [edi + 7]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7ac272: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7ac276: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5; // 7ac27a: fmul qword ptr [0x968968]
        R.ftol(); // 7ac280: call 0x945640
        R.sub(R.m.u16(((R.edi + 0x5) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 7ac285: cmp word ptr [edi + 5], ax
        if (!R.cL) { pc = 0x7ac2b7; continue; } // 7ac289: jge 0x7ac2b7
        pc = 0x7ac28b; continue;
      case 0x7ac28b:
        R.push(0x4); // 7ac28b: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac28d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac292: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac295: test eax, eax
        if (R.zf) { pc = 0x7ac2b7; continue; } // 7ac297: je 0x7ac2b7
        pc = 0x7ac299; continue;
      case 0x7ac299:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac299: mov edi, dword ptr [esi + 0x61]
        R.eax = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac29c: movsx eax, word ptr [edi + 7]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7ac2a0: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7ac2a4: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5; // 7ac2a8: fmul qword ptr [0x968968]
        R.ftol(); // 7ac2ae: call 0x945640
        R.m.w16(((R.edi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac2b3: mov word ptr [edi + 5], ax
        pc = 0x7ac2b7; continue;
      case 0x7ac2b7:
        R.sub(((R.ebx >>> 0) & 0xff), 0x12, 8); // 7ac2b7: cmp bl, 0x12
        if (!R.cL) { pc = 0x7ac2ed; continue; } // 7ac2ba: jge 0x7ac2ed
        pc = 0x7ac2bc; continue;
      case 0x7ac2bc:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac2bc: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0x5) | 0) >>> 0), 0x78, 16); // 7ac2bf: cmp word ptr [ecx + 5], 0x78
        if (R.cLE) { pc = 0x7ac6f6; continue; } // 7ac2c4: jle 0x7ac6f6
        pc = 0x7ac2ca; continue;
      case 0x7ac2ca:
        R.push(0x96); // 7ac2ca: push 0x96
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac2cf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac2d4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac2d7: test eax, eax
        if (R.zf) { pc = 0x7ac6f6; continue; } // 7ac2d9: je 0x7ac6f6
        pc = 0x7ac2df; continue;
      case 0x7ac2df:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac2df: mov edx, dword ptr [esi + 0x61]
        R.m.w16(((R.edx + 0x5) | 0) >>> 0, 0x78); // 7ac2e2: mov word ptr [edx + 5], 0x78
        pc = 0x7ac6f6; continue; // 7ac2e8: jmp 0x7ac6f6
      case 0x7ac2ed:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac2ed: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), 0x78, 16); // 7ac2f0: cmp word ptr [eax + 5], 0x78
        if (R.cLE) { pc = 0x7ac6f6; continue; } // 7ac2f5: jle 0x7ac6f6
        pc = 0x7ac2fb; continue;
      case 0x7ac2fb:
        R.push(0x32); // 7ac2fb: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac2fd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac302: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac305: test eax, eax
        if (R.zf) { pc = 0x7ac6f6; continue; } // 7ac307: je 0x7ac6f6
        pc = 0x7ac30d; continue;
      case 0x7ac30d:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac30d: mov ecx, dword ptr [esi + 0x61]
        R.m.w16(((R.ecx + 0x5) | 0) >>> 0, 0x78); // 7ac310: mov word ptr [ecx + 5], 0x78
        pc = 0x7ac6f6; continue; // 7ac316: jmp 0x7ac6f6
      case 0x7ac31b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac31b: mov ax, word ptr [edi + 9]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 7ac31f: cmp ax, 0x1676
        if (!R.cL) { pc = 0x7ac33f; continue; } // 7ac323: jge 0x7ac33f
        pc = 0x7ac325; continue;
      case 0x7ac325:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ac325: movsx edx, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7ac328: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7ac32c: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.25; // 7ac330: fmul qword ptr [0x968928]
        R.ftol(); // 7ac336: call 0x945640
        R.m.w16(((R.edi + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac33b: mov word ptr [edi + 9], ax
        pc = 0x7ac33f; continue;
      case 0x7ac33f:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac33f: mov edi, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac342: mov ax, word ptr [edi + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 7ac346: cmp ax, 0x1676
        if (!R.cL) { pc = 0x7ac366; continue; } // 7ac34a: jge 0x7ac366
        pc = 0x7ac34c; continue;
      case 0x7ac34c:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ac34c: movsx eax, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7ac34f: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7ac353: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.25; // 7ac357: fmul qword ptr [0x968928]
        R.ftol(); // 7ac35d: call 0x945640
        R.m.w16(((R.edi + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac362: mov word ptr [edi + 0xb], ax
        pc = 0x7ac366; continue;
      case 0x7ac366:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac366: mov edi, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac369: movsx ecx, word ptr [edi + 7]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7ac36d: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7ac371: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.6; // 7ac375: fmul qword ptr [0x968e48]
        R.ftol(); // 7ac37b: call 0x945640
        R.sub(R.m.u16(((R.edi + 0x5) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 7ac380: cmp word ptr [edi + 5], ax
        if (!R.cL) { pc = 0x7ac3b2; continue; } // 7ac384: jge 0x7ac3b2
        pc = 0x7ac386; continue;
      case 0x7ac386:
        R.push(0x4); // 7ac386: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac388: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac38d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac390: test eax, eax
        if (R.zf) { pc = 0x7ac3b2; continue; } // 7ac392: je 0x7ac3b2
        pc = 0x7ac394; continue;
      case 0x7ac394:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac394: mov edi, dword ptr [esi + 0x61]
        R.edx = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac397: movsx edx, word ptr [edi + 7]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7ac39b: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7ac39f: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.6; // 7ac3a3: fmul qword ptr [0x968e48]
        R.ftol(); // 7ac3a9: call 0x945640
        R.m.w16(((R.edi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac3ae: mov word ptr [edi + 5], ax
        pc = 0x7ac3b2; continue;
      case 0x7ac3b2:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac3b2: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 7ac3b5: cmp word ptr [eax + 5], bp
        if (R.cLE) { pc = 0x7ac6f6; continue; } // 7ac3b9: jle 0x7ac6f6
        pc = 0x7ac3bf; continue;
      case 0x7ac3bf:
        R.push(0x32); // 7ac3bf: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac3c1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac3c6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac3c9: test eax, eax
        if (R.zf) { pc = 0x7ac6f6; continue; } // 7ac3cb: je 0x7ac6f6
        pc = 0x7ac3d1; continue;
      case 0x7ac3d1:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac3d1: mov ecx, dword ptr [esi + 0x61]
        R.m.w16(((R.ecx + 0x5) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 7ac3d4: mov word ptr [ecx + 5], bp
        pc = 0x7ac6f6; continue; // 7ac3d8: jmp 0x7ac6f6
      case 0x7ac3dd:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac3dd: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0x14, 8); // 7ac3e0: cmp byte ptr [eax + 0x15], 0x14
        if (!R.zf) { pc = 0x7ac427; continue; } // 7ac3e4: jne 0x7ac427
        pc = 0x7ac3e6; continue;
      case 0x7ac3e6:
        R.edi = ((R.eax >>> 0)) | 0; // 7ac3e6: mov edi, eax
        R.edx = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac3e8: movsx edx, word ptr [edi + 7]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 7ac3ec: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7ac3f0: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.6; // 7ac3f4: fmul qword ptr [0x968e48]
        R.ftol(); // 7ac3fa: call 0x945640
        R.push((R.eax >>> 0)); // 7ac3ff: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac400: call 0x90cfc0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7ac405: mov dword ptr [esp + 0x20], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac409: add esp, 4
        R.eax = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac40c: movsx eax, word ptr [edi + 7]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7ac410: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7ac414: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7ac418: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.3; // 7ac41c: fmul qword ptr [0x968e80]
        pc = 0x7ac4e7; continue; // 7ac422: jmp 0x7ac4e7
      case 0x7ac427:
        R.sub(R.m.u8(((R.eax + 0x11) | 0) >>> 0), 0x14, 8); // 7ac427: cmp byte ptr [eax + 0x11], 0x14
        if (R.zf) { pc = 0x7ac4aa; continue; } // 7ac42b: je 0x7ac4aa
        pc = 0x7ac42d; continue;
      case 0x7ac42d:
        R.sub(R.m.u8(((R.eax + 0x10) | 0) >>> 0), 0x14, 8); // 7ac42d: cmp byte ptr [eax + 0x10], 0x14
        if (R.zf) { pc = 0x7ac4aa; continue; } // 7ac431: je 0x7ac4aa
        pc = 0x7ac433; continue;
      case 0x7ac433:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ac433: mov cl, byte ptr [eax + 0xf]
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac436: mov edi, dword ptr [esi + 0x61]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 7ac439: cmp cl, 0x14
        if (!R.zf) { pc = 0x7ac474; continue; } // 7ac43c: jne 0x7ac474
        pc = 0x7ac43e; continue;
      case 0x7ac43e:
        R.ecx = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac43e: movsx ecx, word ptr [edi + 7]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7ac442: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7ac446: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.5; // 7ac44a: fmul qword ptr [0x968968]
        R.ftol(); // 7ac450: call 0x945640
        R.push((R.eax >>> 0)); // 7ac455: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac456: call 0x90cfc0
        R.edx = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac45b: movsx edx, word ptr [edi + 7]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7ac45f: mov dword ptr [esp + 0x20], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac463: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7ac466: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 7ac46a: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7ac46e: fild dword ptr [esp + 0x1c]
        pc = 0x7ac4e1; continue; // 7ac472: jmp 0x7ac4e1
      case 0x7ac474:
        R.eax = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac474: movsx eax, word ptr [edi + 7]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7ac478: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7ac47c: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.6; // 7ac480: fmul qword ptr [0x968e48]
        R.ftol(); // 7ac486: call 0x945640
        R.push((R.eax >>> 0)); // 7ac48b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac48c: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac491: movsx ecx, word ptr [edi + 7]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7ac495: mov dword ptr [esp + 0x20], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac499: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7ac49c: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7ac4a0: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7ac4a4: fild dword ptr [esp + 0x1c]
        pc = 0x7ac4e1; continue; // 7ac4a8: jmp 0x7ac4e1
      case 0x7ac4aa:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac4aa: mov edi, dword ptr [esi + 0x61]
        R.edx = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac4ad: movsx edx, word ptr [edi + 7]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 7ac4b1: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7ac4b5: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.55; // 7ac4b9: fmul qword ptr [0x96a5d8]
        R.ftol(); // 7ac4bf: call 0x945640
        R.push((R.eax >>> 0)); // 7ac4c4: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac4c5: call 0x90cfc0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7ac4ca: mov dword ptr [esp + 0x20], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac4ce: add esp, 4
        R.eax = (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac4d1: movsx eax, word ptr [edi + 7]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7ac4d5: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7ac4d9: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7ac4dd: fild dword ptr [esp + 0x1c]
        pc = 0x7ac4e1; continue;
      case 0x7ac4e1:
        R.st[0] = R.st[0] * 0.25; // 7ac4e1: fmul qword ptr [0x9689e0]
        pc = 0x7ac4e7; continue;
      case 0x7ac4e7:
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 7ac4e7: faddp st(1)
        R.ftol(); // 7ac4e9: call 0x945640
        R.push(0xfa); // 7ac4ee: push 0xfa
        R.m.w16(((R.edi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac4f3: mov word ptr [edi + 5], ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac4f7: call 0x90cfc0
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac4fc: mov edi, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac4ff: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac502: test eax, eax
        R.push(0x2ee); // 7ac504: push 0x2ee
        if (R.zf) { pc = 0x7ac542; continue; } // 7ac509: je 0x7ac542
        pc = 0x7ac50b; continue;
      case 0x7ac50b:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac50b: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac510: mov cx, word ptr [edi + 5]
        R.push(0x14); // 7ac514: push 0x14
        { const p = BigInt(((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(20); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = ((R.ecx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 7ac516: imul cx, cx, 0x14
        R.edx = (((R.eax + R.ecx + 0xfa) | 0)) | 0; // 7ac51a: lea edx, [eax + ecx + 0xfa]
        R.m.w16(((R.edi + 0x9) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7ac521: mov word ptr [edi + 9], dx
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac525: mov edi, dword ptr [esi + 0x61]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac528: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac52d: mov cx, word ptr [edi + 5]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7ac531: add esp, 8
        { const p = BigInt(((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(5); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = ((R.ecx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 7ac534: imul cx, cx, 5
        R.edx = (((R.eax + R.ecx + 0x1) | 0)) | 0; // 7ac538: lea edx, [eax + ecx + 1]
        R.m.w16(((R.edi + 0xd) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7ac53c: mov word ptr [edi + 0xd], dx
        pc = 0x7ac563; continue; // 7ac540: jmp 0x7ac563
      case 0x7ac542:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac542: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac547: mov cx, word ptr [edi + 5]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac54b: add esp, 4
        { const p = BigInt(((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(15); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = ((R.ecx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 7ac54e: imul cx, cx, 0xf
        R.edx = (((R.eax + R.ecx + 0x7d) | 0)) | 0; // 7ac552: lea edx, [eax + ecx + 0x7d]
        R.m.w16(((R.edi + 0x9) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7ac556: mov word ptr [edi + 9], dx
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac55a: mov eax, dword ptr [esi + 0x61]
        R.m.w16(((R.eax + 0xd) | 0) >>> 0, 0x1); // 7ac55d: mov word ptr [eax + 0xd], 1
        pc = 0x7ac563; continue;
      case 0x7ac563:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac563: mov eax, dword ptr [esi + 0x61]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac566: mov cx, word ptr [eax + 0xd]
        R.sub(R.m.u16(((R.eax + 0x9) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 7ac56a: cmp word ptr [eax + 9], cx
        if (!R.cL) { pc = 0x7ac580; continue; } // 7ac56e: jge 0x7ac580
        pc = 0x7ac570; continue;
      case 0x7ac570:
        R.ecx = (R.add((R.ecx >>> 0), 0xa, 32)) | 0; // 7ac570: add ecx, 0xa
        R.m.w16(((R.eax + 0x9) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7ac573: mov word ptr [eax + 9], cx
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac577: mov ecx, dword ptr [esi + 0x61]
        R.m.w16(((R.ecx + 0xd) | 0) >>> 0, 0x1); // 7ac57a: mov word ptr [ecx + 0xd], 1
        pc = 0x7ac580; continue;
      case 0x7ac580:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac580: mov edi, dword ptr [esi + 0x61]
        R.push(0x32); // 7ac583: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac585: call 0x90cfc0
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x9) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 7ac58a: add ax, word ptr [edi + 9]
        R.push(0x2710); // 7ac58e: push 0x2710
        R.m.w16(((R.edi + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac593: mov word ptr [edi + 0xb], ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac597: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7ac59c: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac59f: test eax, eax
        if (!R.zf) { pc = 0x7ac621; continue; } // 7ac5a1: jne 0x7ac621
        pc = 0x7ac5a3; continue;
      case 0x7ac5a3:
        R.push(0x4); // 7ac5a3: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac5a5: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 7ac5aa: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac5ac: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 7ac5af: add bl, 0xf
        R.sub(((R.ebx >>> 0) & 0xff), 0xf, 8); // 7ac5b2: cmp bl, 0xf
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7ac5b5: mov byte ptr [esp + 0x1c], bl
        if (!R.zf) { pc = 0x7ac5ee; continue; } // 7ac5b9: jne 0x7ac5ee
        pc = 0x7ac5bb; continue;
      case 0x7ac5bb:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac5bb: mov edx, dword ptr [esi + 0x61]
        R.edi = (0x50) | 0; // 7ac5be: mov edi, 0x50
        R.sub(R.m.u16(((R.edx + 0x5) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 7ac5c3: cmp word ptr [edx + 5], di
        if (R.cLE) { pc = 0x7ac6f6; continue; } // 7ac5c7: jle 0x7ac6f6
        pc = 0x7ac5cd; continue;
      case 0x7ac5cd:
        R.push(0xfa); // 7ac5cd: push 0xfa
        pc = 0x7ac5d2; continue;
      case 0x7ac5d2:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac5d2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac5d7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac5da: test eax, eax
        if (R.zf) { pc = 0x7ac6f6; continue; } // 7ac5dc: je 0x7ac6f6
        pc = 0x7ac5e2; continue;
      case 0x7ac5e2:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac5e2: mov eax, dword ptr [esi + 0x61]
        R.m.w16(((R.eax + 0x5) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7ac5e5: mov word ptr [eax + 5], di
        pc = 0x7ac6f6; continue; // 7ac5e9: jmp 0x7ac6f6
      case 0x7ac5ee:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac5ee: mov ecx, dword ptr [esi + 0x61]
        R.edi = (0x64) | 0; // 7ac5f1: mov edi, 0x64
        R.sub(R.m.u16(((R.ecx + 0x5) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 7ac5f6: cmp word ptr [ecx + 5], di
        if (R.cLE) { pc = 0x7ac6f6; continue; } // 7ac5fa: jle 0x7ac6f6
        pc = 0x7ac600; continue;
      case 0x7ac600:
        R.push(0x96); // 7ac600: push 0x96
        pc = 0x7ac605; continue;
      case 0x7ac605:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac605: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac60a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac60d: test eax, eax
        if (R.zf) { pc = 0x7ac6f6; continue; } // 7ac60f: je 0x7ac6f6
        pc = 0x7ac615; continue;
      case 0x7ac615:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac615: mov edx, dword ptr [esi + 0x61]
        R.m.w16(((R.edx + 0x5) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7ac618: mov word ptr [edx + 5], di
        pc = 0x7ac6f6; continue; // 7ac61c: jmp 0x7ac6f6
      case 0x7ac621:
        R.sub((R.eax >>> 0), 0x1388, 32); // 7ac621: cmp eax, 0x1388
        if (!R.cL) { pc = 0x7ac684; continue; } // 7ac626: jge 0x7ac684
        pc = 0x7ac628; continue;
      case 0x7ac628:
        R.push(0x3); // 7ac628: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac62a: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 7ac62f: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac631: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 7ac634: add bl, 0x10
        R.sub(((R.ebx >>> 0) & 0xff), 0x12, 8); // 7ac637: cmp bl, 0x12
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7ac63a: mov byte ptr [esp + 0x1c], bl
        if (!R.cL) { pc = 0x7ac66c; continue; } // 7ac63e: jge 0x7ac66c
        pc = 0x7ac640; continue;
      case 0x7ac640:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac640: mov eax, dword ptr [esi + 0x61]
        R.edi = (0x50) | 0; // 7ac643: mov edi, 0x50
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 7ac648: cmp word ptr [eax + 5], di
        if (R.cLE) { pc = 0x7ac6f6; continue; } // 7ac64c: jle 0x7ac6f6
        pc = 0x7ac652; continue;
      case 0x7ac652:
        R.push(0xfa); // 7ac652: push 0xfa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac657: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac65c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac65f: test eax, eax
        if (R.zf) { pc = 0x7ac6f6; continue; } // 7ac661: je 0x7ac6f6
        pc = 0x7ac667; continue;
      case 0x7ac667:
        pc = 0x7ac6ef; continue; // 7ac667: jmp 0x7ac6ef
      case 0x7ac66c:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac66c: mov edx, dword ptr [esi + 0x61]
        R.edi = (0x64) | 0; // 7ac66f: mov edi, 0x64
        R.sub(R.m.u16(((R.edx + 0x5) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 7ac674: cmp word ptr [edx + 5], di
        if (R.cLE) { pc = 0x7ac6f6; continue; } // 7ac678: jle 0x7ac6f6
        pc = 0x7ac67a; continue;
      case 0x7ac67a:
        R.push(0x96); // 7ac67a: push 0x96
        pc = 0x7ac5d2; continue; // 7ac67f: jmp 0x7ac5d2
      case 0x7ac684:
        R.sub((R.eax >>> 0), 0x26f7, 32); // 7ac684: cmp eax, 0x26f7
        if (R.cLE) { pc = 0x7ac6a0; continue; } // 7ac689: jle 0x7ac6a0
        pc = 0x7ac68b; continue;
      case 0x7ac68b:
        R.push(0x6); // 7ac68b: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac68d: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 7ac692: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac694: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x15, 8)) & 0xff) << 0)) | 0; // 7ac697: add bl, 0x15
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7ac69a: mov byte ptr [esp + 0x1c], bl
        pc = 0x7ac6f6; continue; // 7ac69e: jmp 0x7ac6f6
      case 0x7ac6a0:
        R.push(0x4); // 7ac6a0: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac6a2: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 7ac6a7: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac6a9: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x11, 8)) & 0xff) << 0)) | 0; // 7ac6ac: add bl, 0x11
        R.sub(((R.ebx >>> 0) & 0xff), 0x11, 8); // 7ac6af: cmp bl, 0x11
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7ac6b2: mov byte ptr [esp + 0x1c], bl
        if (!R.zf) { pc = 0x7ac6d0; continue; } // 7ac6b6: jne 0x7ac6d0
        pc = 0x7ac6b8; continue;
      case 0x7ac6b8:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac6b8: mov ecx, dword ptr [esi + 0x61]
        R.edi = (0x5a) | 0; // 7ac6bb: mov edi, 0x5a
        R.sub(R.m.u16(((R.ecx + 0x5) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 7ac6c0: cmp word ptr [ecx + 5], di
        if (R.cLE) { pc = 0x7ac6f6; continue; } // 7ac6c4: jle 0x7ac6f6
        pc = 0x7ac6c6; continue;
      case 0x7ac6c6:
        R.push(0xfa); // 7ac6c6: push 0xfa
        pc = 0x7ac605; continue; // 7ac6cb: jmp 0x7ac605
      case 0x7ac6d0:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac6d0: mov eax, dword ptr [esi + 0x61]
        R.edi = (0x6e) | 0; // 7ac6d3: mov edi, 0x6e
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 7ac6d8: cmp word ptr [eax + 5], di
        if (R.cLE) { pc = 0x7ac6f6; continue; } // 7ac6dc: jle 0x7ac6f6
        pc = 0x7ac6de; continue;
      case 0x7ac6de:
        R.push(0x96); // 7ac6de: push 0x96
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac6e3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac6e8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac6eb: test eax, eax
        if (R.zf) { pc = 0x7ac6f6; continue; } // 7ac6ed: je 0x7ac6f6
        pc = 0x7ac6ef; continue;
      case 0x7ac6ef:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac6ef: mov ecx, dword ptr [esi + 0x61]
        R.m.w16(((R.ecx + 0x5) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7ac6f2: mov word ptr [ecx + 5], di
        pc = 0x7ac6f6; continue;
      case 0x7ac6f6:
        R.edx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 7ac6f6: mov edx, dword ptr [esi + 0x1a]
        R.push((R.edx >>> 0)); // 7ac6f9: push edx
        R.call(0x549ea0, { n: 1, thisEcx: false, calleeClean: false }); // 7ac6fa: call 0x549ea0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac6ff: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7ac702: test al, al
        if (!R.zf) { pc = 0x7ac73b; continue; } // 7ac704: jne 0x7ac73b
        pc = 0x7ac706; continue;
      case 0x7ac706:
        R.sub(((R.ebx >>> 0) & 0xff), 0x19, 8); // 7ac706: cmp bl, 0x19
        if (!R.cL) { pc = 0x7ac71d; continue; } // 7ac709: jge 0x7ac71d
        pc = 0x7ac70b; continue;
      case 0x7ac70b:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac70b: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), 0x78, 16); // 7ac70e: cmp word ptr [eax + 5], 0x78
        if (!R.cL) { pc = 0x7ac71d; continue; } // 7ac713: jge 0x7ac71d
        pc = 0x7ac715; continue;
      case 0x7ac715:
        R.m.w16(((R.eax + 0xd) | 0) >>> 0, 0x1); // 7ac715: mov word ptr [eax + 0xd], 1
        pc = 0x7ac73b; continue; // 7ac71b: jmp 0x7ac73b
      case 0x7ac71d:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac71d: mov edi, dword ptr [esi + 0x61]
        R.eax = (((R.m.u16(((R.edi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac720: movsx eax, word ptr [edi + 0xd]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7ac724: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7ac728: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.65; // 7ac72c: fmul qword ptr [0x96a5d0]
        R.ftol(); // 7ac732: call 0x945640
        R.m.w16(((R.edi + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac737: mov word ptr [edi + 0xd], ax
        pc = 0x7ac73b; continue;
      case 0x7ac73b:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ac73b: mov dx, word ptr [0xae2c92]
        R.push(0x16d); // 7ac742: push 0x16d
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7ac747: movsx cx, bl
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 7ac74b: sub dx, cx
        R.m.w16(((R.esi + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7ac74e: mov word ptr [esi + 0x12], dx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac752: call 0x90cfc0
        R.push(0xae2c90); // 7ac757: push 0xae2c90
        R.push((R.esi >>> 0)); // 7ac75c: push esi
        R.m.w16(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac75d: mov word ptr [esi + 0x10], ax
        R.call(0x53ab90, { n: 3, thisEcx: false, calleeClean: false }); // 7ac761: call 0x53ab90
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7ac766: movsx ax, al
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ac76a: mov word ptr [esi + 0x18], ax
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac76e: mov eax, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7ac771: add esp, 0xc
        R.sub(R.m.u16(((R.eax + 0x7) | 0) >>> 0), 0x64, 16); // 7ac774: cmp word ptr [eax + 7], 0x64
        if (R.cLE) { pc = 0x7ac7c5; continue; } // 7ac779: jle 0x7ac7c5
        pc = 0x7ac77b; continue;
      case 0x7ac77b:
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0xf, 8); // 7ac77b: cmp byte ptr [eax + 0x15], 0xf
        if (!R.cL) { pc = 0x7ac787; continue; } // 7ac77f: jge 0x7ac787
        pc = 0x7ac781; continue;
      case 0x7ac781:
        R.sub(R.m.u8(((R.eax + 0x14) | 0) >>> 0), 0xf, 8); // 7ac781: cmp byte ptr [eax + 0x14], 0xf
        if (R.cL) { pc = 0x7ac7c5; continue; } // 7ac785: jl 0x7ac7c5
        pc = 0x7ac787; continue;
      case 0x7ac787:
        R.push(0x3); // 7ac787: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac789: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac78e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac791: test eax, eax
        if (R.zf) { pc = 0x7ac7a3; continue; } // 7ac793: je 0x7ac7a3
        pc = 0x7ac795; continue;
      case 0x7ac795:
        R.push(0xb); // 7ac795: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac797: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac79c: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 7ac79f: add al, 0xa
        pc = 0x7ac7f3; continue; // 7ac7a1: jmp 0x7ac7f3
      case 0x7ac7a3:
        R.push(0x3); // 7ac7a3: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac7a5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac7aa: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac7ad: test eax, eax
        if (!R.zf) { pc = 0x7ac7e7; continue; } // 7ac7af: jne 0x7ac7e7
        pc = 0x7ac7b1; continue;
      case 0x7ac7b1:
        R.push(0x7); // 7ac7b1: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac7b3: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac7b8: mov edx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac7bb: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xe, 8)) & 0xff) << 0)) | 0; // 7ac7be: add al, 0xe
        R.m.w8(((R.edx + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ac7c0: mov byte ptr [edx + 0x1b], al
        pc = 0x7ac7f9; continue; // 7ac7c3: jmp 0x7ac7f9
      case 0x7ac7c5:
        R.push(0x4); // 7ac7c5: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac7c7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac7cc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac7cf: test eax, eax
        if (R.zf) { pc = 0x7ac7e7; continue; } // 7ac7d1: je 0x7ac7e7
        pc = 0x7ac7d3; continue;
      case 0x7ac7d3:
        R.push(0xa); // 7ac7d3: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac7d5: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac7da: mov edx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac7dd: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x8, 8)) & 0xff) << 0)) | 0; // 7ac7e0: add al, 8
        R.m.w8(((R.edx + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ac7e2: mov byte ptr [edx + 0x1b], al
        pc = 0x7ac7f9; continue; // 7ac7e5: jmp 0x7ac7f9
      case 0x7ac7e7:
        R.push(0x10); // 7ac7e7: push 0x10
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac7e9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac7ee: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 7ac7f1: add al, 5
        pc = 0x7ac7f3; continue;
      case 0x7ac7f3:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac7f3: mov ecx, dword ptr [esi + 0x61]
        R.m.w8(((R.ecx + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ac7f6: mov byte ptr [ecx + 0x1b], al
        pc = 0x7ac7f9; continue;
      case 0x7ac7f9:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac7f9: mov edx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ac7fc: mov al, byte ptr [edx + 0x1b]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7ac7ff: cmp al, 0xf
        if (R.cLE) { pc = 0x7ac816; continue; } // 7ac801: jle 0x7ac816
        pc = 0x7ac803; continue;
      case 0x7ac803:
        R.push(0x5); // 7ac803: push 5
        R.edi = ((R.edx >>> 0)) | 0; // 7ac805: mov edi, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac807: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ac80c: mov cl, byte ptr [edi + 0x1b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac80f: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7ac812: sub cl, al
        pc = 0x7ac837; continue; // 7ac814: jmp 0x7ac837
      case 0x7ac816:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7ac816: cmp al, 5
        if (!R.cL) { pc = 0x7ac821; continue; } // 7ac818: jge 0x7ac821
        pc = 0x7ac81a; continue;
      case 0x7ac81a:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac81a: mov edi, dword ptr [esi + 0x61]
        R.push(0xa); // 7ac81d: push 0xa
        pc = 0x7ac82a; continue; // 7ac81f: jmp 0x7ac82a
      case 0x7ac821:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7ac821: cmp al, 0xa
        if (!R.cL) { pc = 0x7ac83a; continue; } // 7ac823: jge 0x7ac83a
        pc = 0x7ac825; continue;
      case 0x7ac825:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac825: mov edi, dword ptr [esi + 0x61]
        R.push(0x8); // 7ac828: push 8
        pc = 0x7ac82a; continue;
      case 0x7ac82a:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac82a: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ac82f: mov cl, byte ptr [edi + 0x1b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac832: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7ac835: add cl, al
        pc = 0x7ac837; continue;
      case 0x7ac837:
        R.m.w8(((R.edi + 0x1b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7ac837: mov byte ptr [edi + 0x1b], cl
        pc = 0x7ac83a; continue;
      case 0x7ac83a:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac83a: mov eax, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ac83d: mov al, byte ptr [eax + 0x1b]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7ac840: cmp al, 0xf
        if (R.cLE) { pc = 0x7ac852; continue; } // 7ac842: jle 0x7ac852
        pc = 0x7ac844; continue;
      case 0x7ac844:
        R.push(0xb); // 7ac844: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac846: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac84b: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 7ac84e: add al, 0xa
        pc = 0x7ac8aa; continue; // 7ac850: jmp 0x7ac8aa
      case 0x7ac852:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7ac852: cmp al, 0xa
        if (R.cLE) { pc = 0x7ac86a; continue; } // 7ac854: jle 0x7ac86a
        pc = 0x7ac856; continue;
      case 0x7ac856:
        R.push(0xa); // 7ac856: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac858: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac85d: mov edx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac860: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x8, 8)) & 0xff) << 0)) | 0; // 7ac863: add al, 8
        R.m.w8(((R.edx + 0x36) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ac865: mov byte ptr [edx + 0x36], al
        pc = 0x7ac8b0; continue; // 7ac868: jmp 0x7ac8b0
      case 0x7ac86a:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7ac86a: cmp al, 5
        if (!R.cL) { pc = 0x7ac87c; continue; } // 7ac86c: jge 0x7ac87c
        pc = 0x7ac86e; continue;
      case 0x7ac86e:
        R.push(0xa); // 7ac86e: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac870: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac875: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7ac878: inc al
        pc = 0x7ac8aa; continue; // 7ac87a: jmp 0x7ac8aa
      case 0x7ac87c:
        R.push(0x4); // 7ac87c: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac87e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac883: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac886: test eax, eax
        if (R.zf) { pc = 0x7ac89e; continue; } // 7ac888: je 0x7ac89e
        pc = 0x7ac88a; continue;
      case 0x7ac88a:
        R.push(0x10); // 7ac88a: push 0x10
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac88c: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac891: mov edx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac894: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 7ac897: add al, 5
        R.m.w8(((R.edx + 0x36) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ac899: mov byte ptr [edx + 0x36], al
        pc = 0x7ac8b0; continue; // 7ac89c: jmp 0x7ac8b0
      case 0x7ac89e:
        R.push(0xa); // 7ac89e: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac8a0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac8a5: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 7ac8a8: add al, 5
        pc = 0x7ac8aa; continue;
      case 0x7ac8aa:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac8aa: mov ecx, dword ptr [esi + 0x61]
        R.m.w8(((R.ecx + 0x36) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ac8ad: mov byte ptr [ecx + 0x36], al
        pc = 0x7ac8b0; continue;
      case 0x7ac8b0:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac8b0: mov edx, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.edx + 0xf) | 0) >>> 0), 0x14, 8); // 7ac8b3: cmp byte ptr [edx + 0xf], 0x14
        if (!R.zf) { pc = 0x7ac907; continue; } // 7ac8b7: jne 0x7ac907
        pc = 0x7ac8b9; continue;
      case 0x7ac8b9:
        R.push(0x5); // 7ac8b9: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac8bb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac8c0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ac8c3: test eax, eax
        if (R.zf) { pc = 0x7ac907; continue; } // 7ac8c5: je 0x7ac907
        pc = 0x7ac8c7; continue;
      case 0x7ac8c7:
        R.push(0x14); // 7ac8c7: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac8c9: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac8ce: mov ecx, dword ptr [esi + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 7ac8d1: add eax, 0x64
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac8d4: add esp, 4
        R.edx = (((R.m.u16(((R.ecx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ac8d7: movsx edx, word ptr [ecx + 7]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7ac8db: cmp edx, eax
        if (R.cLE) { pc = 0x7ac8f3; continue; } // 7ac8dd: jle 0x7ac8f3
        pc = 0x7ac8df; continue;
      case 0x7ac8df:
        R.push(0xb); // 7ac8df: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac8e1: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac8e6: mov ecx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac8e9: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 7ac8ec: add al, 0xa
        R.m.w8(((R.ecx + 0x1d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ac8ee: mov byte ptr [ecx + 0x1d], al
        pc = 0x7ac94f; continue; // 7ac8f1: jmp 0x7ac94f
      case 0x7ac8f3:
        R.push(0x10); // 7ac8f3: push 0x10
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac8f5: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac8fa: mov edx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac8fd: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 7ac900: add al, 5
        R.m.w8(((R.edx + 0x1d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ac902: mov byte ptr [edx + 0x1d], al
        pc = 0x7ac94f; continue; // 7ac905: jmp 0x7ac94f
      case 0x7ac907:
        R.push(0x14); // 7ac907: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac909: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac90e: mov ecx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac911: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7ac914: inc al
        R.m.w8(((R.ecx + 0x1d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ac916: mov byte ptr [ecx + 0x1d], al
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac919: mov edx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ac91c: mov al, byte ptr [edx + 0x1d]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7ac91f: cmp al, 0xf
        if (R.cLE) { pc = 0x7ac936; continue; } // 7ac921: jle 0x7ac936
        pc = 0x7ac923; continue;
      case 0x7ac923:
        R.push(0x6); // 7ac923: push 6
        R.edi = ((R.edx >>> 0)) | 0; // 7ac925: mov edi, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac927: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ac92c: mov cl, byte ptr [edi + 0x1d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac92f: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7ac932: sub cl, al
        pc = 0x7ac94c; continue; // 7ac934: jmp 0x7ac94c
      case 0x7ac936:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7ac936: cmp al, 5
        if (!R.cL) { pc = 0x7ac94f; continue; } // 7ac938: jge 0x7ac94f
        pc = 0x7ac93a; continue;
      case 0x7ac93a:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac93a: mov edi, dword ptr [esi + 0x61]
        R.push(0x6); // 7ac93d: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac93f: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ac944: mov cl, byte ptr [edi + 0x1d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac947: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7ac94a: add cl, al
        pc = 0x7ac94c; continue;
      case 0x7ac94c:
        R.m.w8(((R.edi + 0x1d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7ac94c: mov byte ptr [edi + 0x1d], cl
        pc = 0x7ac94f; continue;
      case 0x7ac94f:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac94f: mov eax, dword ptr [esi + 0x61]
        R.ecx = ((R.ecx & 0xffffff00) | (((0xfb) & 0xff) << 0)) | 0; // 7ac952: mov cl, 0xfb
        R.sub(R.m.u8(((R.eax + 0x11) | 0) >>> 0), 0xf, 8); // 7ac954: cmp byte ptr [eax + 0x11], 0xf
        if (R.cL) { pc = 0x7ac968; continue; } // 7ac958: jl 0x7ac968
        pc = 0x7ac95a; continue;
      case 0x7ac95a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ac95a: mov dl, byte ptr [eax + 0x19]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7ac95d: xor cl, cl
        R.sub(((R.edx >>> 0) & 0xff), 0xf, 8); // 7ac95f: cmp dl, 0xf
        if (R.cL) { pc = 0x7ac988; continue; } // 7ac962: jl 0x7ac988
        pc = 0x7ac964; continue;
      case 0x7ac964:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 7ac964: mov cl, 5
        pc = 0x7ac988; continue; // 7ac966: jmp 0x7ac988
      case 0x7ac968:
        R.sub(R.m.u8(((R.eax + 0x13) | 0) >>> 0), 0xf, 8); // 7ac968: cmp byte ptr [eax + 0x13], 0xf
        if (!R.cL) { pc = 0x7ac974; continue; } // 7ac96c: jge 0x7ac974
        pc = 0x7ac96e; continue;
      case 0x7ac96e:
        R.sub(R.m.u8(((R.eax + 0x12) | 0) >>> 0), 0xf, 8); // 7ac96e: cmp byte ptr [eax + 0x12], 0xf
        if (R.cL) { pc = 0x7ac97a; continue; } // 7ac972: jl 0x7ac97a
        pc = 0x7ac974; continue;
      case 0x7ac974:
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), 0xf, 8); // 7ac974: cmp byte ptr [eax + 0x19], 0xf
        if (!R.cL) { pc = 0x7ac986; continue; } // 7ac978: jge 0x7ac986
        pc = 0x7ac97a; continue;
      case 0x7ac97a:
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0xf, 8); // 7ac97a: cmp byte ptr [eax + 0xf], 0xf
        if (!R.cL) { pc = 0x7ac986; continue; } // 7ac97e: jge 0x7ac986
        pc = 0x7ac980; continue;
      case 0x7ac980:
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0xf, 8); // 7ac980: cmp byte ptr [eax + 0x15], 0xf
        if (R.cL) { pc = 0x7ac988; continue; } // 7ac984: jl 0x7ac988
        pc = 0x7ac986; continue;
      case 0x7ac986:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7ac986: xor cl, cl
        pc = 0x7ac988; continue;
      case 0x7ac988:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7ac988: movsx eax, cl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7ac98b: lea eax, [eax + eax*2]
        R.push((R.eax >>> 0)); // 7ac98e: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac98f: call 0x90cfc0
        R.push(0x14); // 7ac994: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 7ac996: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac998: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac99d: mov ecx, dword ptr [esi + 0x61]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7ac9a0: add bl, al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7ac9a2: add esp, 8
        R.m.w8(((R.ecx + 0x2e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7ac9a5: mov byte ptr [ecx + 0x2e], bl
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac9a8: mov ecx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ac9ab: mov al, byte ptr [ecx + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7ac9ae: cmp al, 1
        if (!R.cL) { pc = 0x7ac9b9; continue; } // 7ac9b0: jge 0x7ac9b9
        pc = 0x7ac9b2; continue;
      case 0x7ac9b2:
        R.eax = (0x1) | 0; // 7ac9b2: mov eax, 1
        pc = 0x7ac9c7; continue; // 7ac9b7: jmp 0x7ac9c7
      case 0x7ac9b9:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 7ac9b9: cmp al, 0x14
        if (R.cLE) { pc = 0x7ac9c4; continue; } // 7ac9bb: jle 0x7ac9c4
        pc = 0x7ac9bd; continue;
      case 0x7ac9bd:
        R.eax = (0x14) | 0; // 7ac9bd: mov eax, 0x14
        pc = 0x7ac9c7; continue; // 7ac9c2: jmp 0x7ac9c7
      case 0x7ac9c4:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7ac9c4: movsx eax, al
        pc = 0x7ac9c7; continue;
      case 0x7ac9c7:
        R.push(0x14); // 7ac9c7: push 0x14
        R.m.w8(((R.ecx + 0x2e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ac9c9: mov byte ptr [ecx + 0x2e], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac9cc: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac9d1: mov edx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac9d4: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7ac9d7: inc al
        R.m.w8(((R.edx + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ac9d9: mov byte ptr [edx + 0x34], al
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac9dc: mov eax, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ac9df: mov al, byte ptr [eax + 0x34]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7ac9e2: cmp al, 0xf
        if (R.cLE) { pc = 0x7ac9fa; continue; } // 7ac9e4: jle 0x7ac9fa
        pc = 0x7ac9e6; continue;
      case 0x7ac9e6:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac9e6: mov edi, dword ptr [esi + 0x61]
        R.push(0x6); // 7ac9e9: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ac9eb: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ac9f0: mov cl, byte ptr [edi + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ac9f3: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7ac9f6: sub cl, al
        pc = 0x7aca10; continue; // 7ac9f8: jmp 0x7aca10
      case 0x7ac9fa:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 7ac9fa: cmp al, 8
        if (!R.cL) { pc = 0x7aca13; continue; } // 7ac9fc: jge 0x7aca13
        pc = 0x7ac9fe; continue;
      case 0x7ac9fe:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ac9fe: mov edi, dword ptr [esi + 0x61]
        R.push(0xa); // 7aca01: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7aca03: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7aca08: mov cl, byte ptr [edi + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7aca0b: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7aca0e: add cl, al
        pc = 0x7aca10; continue;
      case 0x7aca10:
        R.m.w8(((R.edi + 0x34) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7aca10: mov byte ptr [edi + 0x34], cl
        pc = 0x7aca13; continue;
      case 0x7aca13:
        R.push(0x14); // 7aca13: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7aca15: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7aca1a: mov ecx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7aca1d: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7aca20: inc al
        R.m.w8(((R.ecx + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7aca22: mov byte ptr [ecx + 0x44], al
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7aca25: mov edx, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.edx + 0x44) | 0) >>> 0), 0xf, 8); // 7aca28: cmp byte ptr [edx + 0x44], 0xf
        if (R.cLE) { pc = 0x7aca54; continue; } // 7aca2c: jle 0x7aca54
        pc = 0x7aca2e; continue;
      case 0x7aca2e:
        R.push(0x3); // 7aca2e: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7aca30: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7aca35: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7aca38: test eax, eax
        if (R.zf) { pc = 0x7aca54; continue; } // 7aca3a: je 0x7aca54
        pc = 0x7aca3c; continue;
      case 0x7aca3c:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7aca3c: mov edi, dword ptr [esi + 0x61]
        R.ebx = (0x5) | 0; // 7aca3f: mov ebx, 5
        R.push((R.ebx >>> 0)); // 7aca44: push ebx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7aca45: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7aca4a: mov cl, byte ptr [edi + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7aca4d: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7aca50: sub cl, al
        pc = 0x7aca7f; continue; // 7aca52: jmp 0x7aca7f
      case 0x7aca54:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7aca54: mov eax, dword ptr [esi + 0x61]
        R.ebx = (0x5) | 0; // 7aca57: mov ebx, 5
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7aca5c: mov al, byte ptr [eax + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7aca5f: cmp al, bl
        if (!R.cL) { pc = 0x7aca6a; continue; } // 7aca61: jge 0x7aca6a
        pc = 0x7aca63; continue;
      case 0x7aca63:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7aca63: mov edi, dword ptr [esi + 0x61]
        R.push(0xa); // 7aca66: push 0xa
        pc = 0x7aca72; continue; // 7aca68: jmp 0x7aca72
      case 0x7aca6a:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7aca6a: cmp al, 0xa
        if (!R.cL) { pc = 0x7aca82; continue; } // 7aca6c: jge 0x7aca82
        pc = 0x7aca6e; continue;
      case 0x7aca6e:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7aca6e: mov edi, dword ptr [esi + 0x61]
        R.push((R.ebx >>> 0)); // 7aca71: push ebx
        pc = 0x7aca72; continue;
      case 0x7aca72:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7aca72: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7aca77: mov cl, byte ptr [edi + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7aca7a: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7aca7d: add cl, al
        pc = 0x7aca7f; continue;
      case 0x7aca7f:
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7aca7f: mov byte ptr [edi + 0x44], cl
        pc = 0x7aca82; continue;
      case 0x7aca82:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7aca82: mov al, byte ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 7aca86: cmp al, 0x12
        if (!R.cL) { pc = 0x7acad3; continue; } // 7aca88: jge 0x7acad3
        pc = 0x7aca8a; continue;
      case 0x7aca8a:
        R.push(0x14); // 7aca8a: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7aca8c: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7aca91: mov ecx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7aca94: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7aca97: inc al
        R.m.w8(((R.ecx + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7aca99: mov byte ptr [ecx + 0x3c], al
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7aca9c: mov edx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7aca9f: mov al, byte ptr [edx + 0x3c]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7acaa2: cmp al, 0xf
        if (R.cLE) { pc = 0x7acabc; continue; } // 7acaa4: jle 0x7acabc
        pc = 0x7acaa6; continue;
      case 0x7acaa6:
        R.push(0x8); // 7acaa6: push 8
        R.edi = ((R.edx >>> 0)) | 0; // 7acaa8: mov edi, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acaaa: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acaaf: mov cl, byte ptr [edi + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acab2: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acab5: sub cl, al
        pc = 0x7acb5f; continue; // 7acab7: jmp 0x7acb5f
      case 0x7acabc:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7acabc: cmp al, bl
        if (R.cL) { pc = 0x7acb4d; continue; } // 7acabe: jl 0x7acb4d
        pc = 0x7acac4; continue;
      case 0x7acac4:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7acac4: cmp al, 0xa
        if (!R.cL) { pc = 0x7acb62; continue; } // 7acac6: jge 0x7acb62
        pc = 0x7acacc; continue;
      case 0x7acacc:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acacc: mov edi, dword ptr [esi + 0x61]
        R.push(0x6); // 7acacf: push 6
        pc = 0x7acb52; continue; // 7acad1: jmp 0x7acb52
      case 0x7acad3:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 7acad3: cmp al, 0x18
        if (!R.cL) { pc = 0x7acb1a; continue; } // 7acad5: jge 0x7acb1a
        pc = 0x7acad7; continue;
      case 0x7acad7:
        R.push(0x12); // 7acad7: push 0x12
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acad9: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acade: mov ecx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 7acae1: add al, 3
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acae3: add esp, 4
        R.m.w8(((R.ecx + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7acae6: mov byte ptr [ecx + 0x3c], al
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acae9: mov edx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acaec: mov al, byte ptr [edx + 0x3c]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7acaef: cmp al, 0xf
        if (R.cLE) { pc = 0x7acb05; continue; } // 7acaf1: jle 0x7acb05
        pc = 0x7acaf3; continue;
      case 0x7acaf3:
        R.push((R.ebx >>> 0)); // 7acaf3: push ebx
        R.edi = ((R.edx >>> 0)) | 0; // 7acaf4: mov edi, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acaf6: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acafb: mov cl, byte ptr [edi + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acafe: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acb01: sub cl, al
        pc = 0x7acb5f; continue; // 7acb03: jmp 0x7acb5f
      case 0x7acb05:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7acb05: cmp al, bl
        if (!R.cL) { pc = 0x7acb10; continue; } // 7acb07: jge 0x7acb10
        pc = 0x7acb09; continue;
      case 0x7acb09:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acb09: mov edi, dword ptr [esi + 0x61]
        R.push(0xa); // 7acb0c: push 0xa
        pc = 0x7acb52; continue; // 7acb0e: jmp 0x7acb52
      case 0x7acb10:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7acb10: cmp al, 0xa
        if (!R.cL) { pc = 0x7acb62; continue; } // 7acb12: jge 0x7acb62
        pc = 0x7acb14; continue;
      case 0x7acb14:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acb14: mov edi, dword ptr [esi + 0x61]
        R.push((R.ebx >>> 0)); // 7acb17: push ebx
        pc = 0x7acb52; continue; // 7acb18: jmp 0x7acb52
      case 0x7acb1a:
        R.push(0xf); // 7acb1a: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acb1c: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acb21: mov ecx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x6, 8)) & 0xff) << 0)) | 0; // 7acb24: add al, 6
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acb26: add esp, 4
        R.m.w8(((R.ecx + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7acb29: mov byte ptr [ecx + 0x3c], al
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acb2c: mov edx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acb2f: mov al, byte ptr [edx + 0x3c]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7acb32: cmp al, 0xf
        if (R.cLE) { pc = 0x7acb49; continue; } // 7acb34: jle 0x7acb49
        pc = 0x7acb36; continue;
      case 0x7acb36:
        R.push(0x3); // 7acb36: push 3
        R.edi = ((R.edx >>> 0)) | 0; // 7acb38: mov edi, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acb3a: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acb3f: mov cl, byte ptr [edi + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acb42: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acb45: sub cl, al
        pc = 0x7acb5f; continue; // 7acb47: jmp 0x7acb5f
      case 0x7acb49:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7acb49: cmp al, 0xa
        if (!R.cL) { pc = 0x7acb62; continue; } // 7acb4b: jge 0x7acb62
        pc = 0x7acb4d; continue;
      case 0x7acb4d:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acb4d: mov edi, dword ptr [esi + 0x61]
        R.push(0x8); // 7acb50: push 8
        pc = 0x7acb52; continue;
      case 0x7acb52:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acb52: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acb57: mov cl, byte ptr [edi + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acb5a: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acb5d: add cl, al
        pc = 0x7acb5f; continue;
      case 0x7acb5f:
        R.m.w8(((R.edi + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7acb5f: mov byte ptr [edi + 0x3c], cl
        pc = 0x7acb62; continue;
      case 0x7acb62:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acb62: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.eax + 0x3c) | 0) >>> 0), 0xa, 8); // 7acb65: cmp byte ptr [eax + 0x3c], 0xa
        if (!R.cL) { pc = 0x7acb84; continue; } // 7acb69: jge 0x7acb84
        pc = 0x7acb6b; continue;
      case 0x7acb6b:
        R.sub(R.m.u8(((R.eax + 0x44) | 0) >>> 0), 0xf, 8); // 7acb6b: cmp byte ptr [eax + 0x44], 0xf
        if (R.cLE) { pc = 0x7acb84; continue; } // 7acb6f: jle 0x7acb84
        pc = 0x7acb71; continue;
      case 0x7acb71:
        R.push((R.ebx >>> 0)); // 7acb71: push ebx
        R.edi = ((R.eax >>> 0)) | 0; // 7acb72: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acb74: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acb79: mov cl, byte ptr [edi + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acb7c: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acb7f: add cl, al
        R.m.w8(((R.edi + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7acb81: mov byte ptr [edi + 0x3c], cl
        pc = 0x7acb84; continue;
      case 0x7acb84:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acb84: mov al, byte ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 7acb88: cmp al, 0x12
        if (!R.cL) { pc = 0x7acbcd; continue; } // 7acb8a: jge 0x7acbcd
        pc = 0x7acb8c; continue;
      case 0x7acb8c:
        R.push(0x14); // 7acb8c: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acb8e: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acb93: mov ecx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acb96: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7acb99: inc al
        R.m.w8(((R.ecx + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7acb9b: mov byte ptr [ecx + 0x3d], al
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acb9e: mov edx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acba1: mov al, byte ptr [edx + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7acba4: cmp al, 0xf
        if (R.cLE) { pc = 0x7acbbe; continue; } // 7acba6: jle 0x7acbbe
        pc = 0x7acba8; continue;
      case 0x7acba8:
        R.push(0xa); // 7acba8: push 0xa
        R.edi = ((R.edx >>> 0)) | 0; // 7acbaa: mov edi, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acbac: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acbb1: mov cl, byte ptr [edi + 0x3d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acbb4: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acbb7: sub cl, al
        pc = 0x7acc4d; continue; // 7acbb9: jmp 0x7acc4d
      case 0x7acbbe:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7acbbe: cmp al, bl
        if (!R.cL) { pc = 0x7acc50; continue; } // 7acbc0: jge 0x7acc50
        pc = 0x7acbc6; continue;
      case 0x7acbc6:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acbc6: mov edi, dword ptr [esi + 0x61]
        R.push(0x6); // 7acbc9: push 6
        pc = 0x7acc40; continue; // 7acbcb: jmp 0x7acc40
      case 0x7acbcd:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 7acbcd: cmp al, 0x18
        R.push(0x14); // 7acbcf: push 0x14
        if (!R.cL) { pc = 0x7acc0b; continue; } // 7acbd1: jge 0x7acc0b
        pc = 0x7acbd3; continue;
      case 0x7acbd3:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acbd3: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acbd8: mov ecx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acbdb: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7acbde: inc al
        R.m.w8(((R.ecx + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7acbe0: mov byte ptr [ecx + 0x3d], al
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acbe3: mov edx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acbe6: mov al, byte ptr [edx + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7acbe9: cmp al, 0xf
        if (R.cLE) { pc = 0x7acc00; continue; } // 7acbeb: jle 0x7acc00
        pc = 0x7acbed; continue;
      case 0x7acbed:
        R.push(0x8); // 7acbed: push 8
        R.edi = ((R.edx >>> 0)) | 0; // 7acbef: mov edi, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acbf1: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acbf6: mov cl, byte ptr [edi + 0x3d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acbf9: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acbfc: sub cl, al
        pc = 0x7acc4d; continue; // 7acbfe: jmp 0x7acc4d
      case 0x7acc00:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7acc00: cmp al, bl
        if (!R.cL) { pc = 0x7acc50; continue; } // 7acc02: jge 0x7acc50
        pc = 0x7acc04; continue;
      case 0x7acc04:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acc04: mov edi, dword ptr [esi + 0x61]
        R.push(0x8); // 7acc07: push 8
        pc = 0x7acc40; continue; // 7acc09: jmp 0x7acc40
      case 0x7acc0b:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acc0b: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acc10: mov ecx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acc13: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7acc16: inc al
        R.m.w8(((R.ecx + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7acc18: mov byte ptr [ecx + 0x3d], al
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acc1b: mov edx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acc1e: mov al, byte ptr [edx + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7acc21: cmp al, 0xf
        if (R.cLE) { pc = 0x7acc37; continue; } // 7acc23: jle 0x7acc37
        pc = 0x7acc25; continue;
      case 0x7acc25:
        R.push((R.ebx >>> 0)); // 7acc25: push ebx
        R.edi = ((R.edx >>> 0)) | 0; // 7acc26: mov edi, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acc28: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acc2d: mov cl, byte ptr [edi + 0x3d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acc30: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acc33: sub cl, al
        pc = 0x7acc4d; continue; // 7acc35: jmp 0x7acc4d
      case 0x7acc37:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7acc37: cmp al, bl
        if (!R.cL) { pc = 0x7acc50; continue; } // 7acc39: jge 0x7acc50
        pc = 0x7acc3b; continue;
      case 0x7acc3b:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acc3b: mov edi, dword ptr [esi + 0x61]
        R.push(0xa); // 7acc3e: push 0xa
        pc = 0x7acc40; continue;
      case 0x7acc40:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acc40: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acc45: mov cl, byte ptr [edi + 0x3d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acc48: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acc4b: add cl, al
        pc = 0x7acc4d; continue;
      case 0x7acc4d:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7acc4d: mov byte ptr [edi + 0x3d], cl
        pc = 0x7acc50; continue;
      case 0x7acc50:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acc50: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.eax + 0x11) | 0) >>> 0), 0x14, 8); // 7acc53: cmp byte ptr [eax + 0x11], 0x14
        if (R.zf) { pc = 0x7acc5f; continue; } // 7acc57: je 0x7acc5f
        pc = 0x7acc59; continue;
      case 0x7acc59:
        R.sub(R.m.u8(((R.eax + 0x12) | 0) >>> 0), 0x14, 8); // 7acc59: cmp byte ptr [eax + 0x12], 0x14
        if (!R.zf) { pc = 0x7acc79; continue; } // 7acc5d: jne 0x7acc79
        pc = 0x7acc5f; continue;
      case 0x7acc5f:
        R.sub(R.m.u8(((R.eax + 0x3d) | 0) >>> 0), 0xa, 8); // 7acc5f: cmp byte ptr [eax + 0x3d], 0xa
        if (!R.cL) { pc = 0x7acc79; continue; } // 7acc63: jge 0x7acc79
        pc = 0x7acc65; continue;
      case 0x7acc65:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acc65: mov edi, dword ptr [esi + 0x61]
        R.push((R.ebx >>> 0)); // 7acc68: push ebx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acc69: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acc6e: mov cl, byte ptr [edi + 0x3d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acc71: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acc74: add cl, al
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7acc76: mov byte ptr [edi + 0x3d], cl
        pc = 0x7acc79; continue;
      case 0x7acc79:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acc79: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.eax + 0x2e) | 0) >>> 0), 0xf, 8); // 7acc7c: cmp byte ptr [eax + 0x2e], 0xf
        if (R.cLE) { pc = 0x7acc9b; continue; } // 7acc80: jle 0x7acc9b
        pc = 0x7acc82; continue;
      case 0x7acc82:
        R.sub(R.m.u8(((R.eax + 0x3d) | 0) >>> 0), 0xa, 8); // 7acc82: cmp byte ptr [eax + 0x3d], 0xa
        if (!R.cL) { pc = 0x7acc9b; continue; } // 7acc86: jge 0x7acc9b
        pc = 0x7acc88; continue;
      case 0x7acc88:
        R.push((R.ebx >>> 0)); // 7acc88: push ebx
        R.edi = ((R.eax >>> 0)) | 0; // 7acc89: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acc8b: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acc90: mov cl, byte ptr [edi + 0x3d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acc93: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acc96: add cl, al
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7acc98: mov byte ptr [edi + 0x3d], cl
        pc = 0x7acc9b; continue;
      case 0x7acc9b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acc9b: mov al, byte ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 7acc9f: cmp al, 0x18
        if (!R.cL) { pc = 0x7acd95; continue; } // 7acca1: jge 0x7acd95
        pc = 0x7acca7; continue;
      case 0x7acca7:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acca7: mov edi, dword ptr [esi + 0x61]
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 7accaa: cmp al, 0x12
        if (!R.cL) { pc = 0x7acd16; continue; } // 7accac: jge 0x7acd16
        pc = 0x7accae; continue;
      case 0x7accae:
        R.push(0x28); // 7accae: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7accb0: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7accb5: mov cl, byte ptr [edi + 0x1e]
        R.push(0x28); // 7accb8: push 0x28
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7accba: sub cl, al
        R.m.w8(((R.edi + 0x1e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7accbc: mov byte ptr [edi + 0x1e], cl
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7accbf: mov edi, dword ptr [esi + 0x61]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7accc2: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7accc7: mov dl, byte ptr [edi + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7accca: add esp, 8
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acccd: sub dl, al
        R.m.w8(((R.edi + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7acccf: mov byte ptr [edi + 0x24], dl
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7accd2: mov eax, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7accd5: mov al, byte ptr [eax + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7accd8: cmp al, 0xf
        if (R.cLE) { pc = 0x7acce3; continue; } // 7accda: jle 0x7acce3
        pc = 0x7accdc; continue;
      case 0x7accdc:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7accdc: mov edi, dword ptr [esi + 0x61]
        R.push(0x8); // 7accdf: push 8
        pc = 0x7acceb; continue; // 7acce1: jmp 0x7acceb
      case 0x7acce3:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7acce3: cmp al, 0xa
        if (R.cLE) { pc = 0x7accfb; continue; } // 7acce5: jle 0x7accfb
        pc = 0x7acce7; continue;
      case 0x7acce7:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acce7: mov edi, dword ptr [esi + 0x61]
        R.push((R.ebx >>> 0)); // 7accea: push ebx
        pc = 0x7acceb; continue;
      case 0x7acceb:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acceb: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7accf0: mov cl, byte ptr [edi + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7accf3: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7accf6: sub cl, al
        R.m.w8(((R.edi + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7accf8: mov byte ptr [edi + 0x2c], cl
        pc = 0x7accfb; continue;
      case 0x7accfb:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7accfb: mov ecx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7accfe: mov al, byte ptr [ecx + 0x2f]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7acd01: cmp al, 0xf
        if (R.cLE) { pc = 0x7acd0b; continue; } // 7acd03: jle 0x7acd0b
        pc = 0x7acd05; continue;
      case 0x7acd05:
        R.edi = ((R.ecx >>> 0)) | 0; // 7acd05: mov edi, ecx
        R.push(0xa); // 7acd07: push 0xa
        pc = 0x7acd6f; continue; // 7acd09: jmp 0x7acd6f
      case 0x7acd0b:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7acd0b: cmp al, 0xa
        if (R.cLE) { pc = 0x7acd7f; continue; } // 7acd0d: jle 0x7acd7f
        pc = 0x7acd0f; continue;
      case 0x7acd0f:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acd0f: mov edi, dword ptr [esi + 0x61]
        R.push(0x8); // 7acd12: push 8
        pc = 0x7acd6f; continue; // 7acd14: jmp 0x7acd6f
      case 0x7acd16:
        R.push(0x14); // 7acd16: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acd18: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acd1d: mov cl, byte ptr [edi + 0x1e]
        R.push(0x14); // 7acd20: push 0x14
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acd22: sub cl, al
        R.m.w8(((R.edi + 0x1e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7acd24: mov byte ptr [edi + 0x1e], cl
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acd27: mov edi, dword ptr [esi + 0x61]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acd2a: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acd2f: mov cl, byte ptr [edi + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7acd32: add esp, 8
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acd35: sub cl, al
        R.m.w8(((R.edi + 0x24) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7acd37: mov byte ptr [edi + 0x24], cl
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acd3a: mov edx, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.edx + 0x2c) | 0) >>> 0), 0xf, 8); // 7acd3d: cmp byte ptr [edx + 0x2c], 0xf
        if (R.cLE) { pc = 0x7acd56; continue; } // 7acd41: jle 0x7acd56
        pc = 0x7acd43; continue;
      case 0x7acd43:
        R.push((R.ebx >>> 0)); // 7acd43: push ebx
        R.edi = ((R.edx >>> 0)) | 0; // 7acd44: mov edi, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acd46: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acd4b: mov cl, byte ptr [edi + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acd4e: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acd51: sub cl, al
        R.m.w8(((R.edi + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7acd53: mov byte ptr [edi + 0x2c], cl
        pc = 0x7acd56; continue;
      case 0x7acd56:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acd56: mov eax, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acd59: mov al, byte ptr [eax + 0x2f]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7acd5c: cmp al, 0xf
        if (R.cLE) { pc = 0x7acd67; continue; } // 7acd5e: jle 0x7acd67
        pc = 0x7acd60; continue;
      case 0x7acd60:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acd60: mov edi, dword ptr [esi + 0x61]
        R.push(0x8); // 7acd63: push 8
        pc = 0x7acd6f; continue; // 7acd65: jmp 0x7acd6f
      case 0x7acd67:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7acd67: cmp al, 0xa
        if (R.cLE) { pc = 0x7acd7f; continue; } // 7acd69: jle 0x7acd7f
        pc = 0x7acd6b; continue;
      case 0x7acd6b:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acd6b: mov edi, dword ptr [esi + 0x61]
        R.push((R.ebx >>> 0)); // 7acd6e: push ebx
        pc = 0x7acd6f; continue;
      case 0x7acd6f:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acd6f: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acd74: mov cl, byte ptr [edi + 0x2f]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acd77: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acd7a: sub cl, al
        R.m.w8(((R.edi + 0x2f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7acd7c: mov byte ptr [edi + 0x2f], cl
        pc = 0x7acd7f; continue;
      case 0x7acd7f:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acd7f: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.ecx + 0x2f) | 0) >>> 0), 0xf, 8); // 7acd82: cmp byte ptr [ecx + 0x2f], 0xf
        if (R.cLE) { pc = 0x7ace65; continue; } // 7acd86: jle 0x7ace65
        pc = 0x7acd8c; continue;
      case 0x7acd8c:
        R.edi = ((R.ecx >>> 0)) | 0; // 7acd8c: mov edi, ecx
        R.push(0x8); // 7acd8e: push 8
        pc = 0x7ace55; continue; // 7acd90: jmp 0x7ace55
      case 0x7acd95:
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 7acd95: cmp al, 0x19
        if (R.cLE) { pc = 0x7ace65; continue; } // 7acd97: jle 0x7ace65
        pc = 0x7acd9d; continue;
      case 0x7acd9d:
        R.sub(((R.eax >>> 0) & 0xff), 0x1d, 8); // 7acd9d: cmp al, 0x1d
        if (!R.cL) { pc = 0x7ace65; continue; } // 7acd9f: jge 0x7ace65
        pc = 0x7acda5; continue;
      case 0x7acda5:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acda5: mov edx, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.edx + 0x3d) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 7acda8: cmp byte ptr [edx + 0x3d], bl
        if (!R.cL) { pc = 0x7acdc1; continue; } // 7acdab: jge 0x7acdc1
        pc = 0x7acdad; continue;
      case 0x7acdad:
        R.push(0x8); // 7acdad: push 8
        R.edi = ((R.edx >>> 0)) | 0; // 7acdaf: mov edi, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acdb1: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acdb6: mov cl, byte ptr [edi + 0x3d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acdb9: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acdbc: add cl, al
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7acdbe: mov byte ptr [edi + 0x3d], cl
        pc = 0x7acdc1; continue;
      case 0x7acdc1:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acdc1: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.eax + 0x21) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 7acdc4: cmp byte ptr [eax + 0x21], bl
        if (!R.cL) { pc = 0x7acddd; continue; } // 7acdc7: jge 0x7acddd
        pc = 0x7acdc9; continue;
      case 0x7acdc9:
        R.push(0x8); // 7acdc9: push 8
        R.edi = ((R.eax >>> 0)) | 0; // 7acdcb: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acdcd: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acdd2: mov cl, byte ptr [edi + 0x21]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acdd5: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acdd8: add cl, al
        R.m.w8(((R.edi + 0x21) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7acdda: mov byte ptr [edi + 0x21], cl
        pc = 0x7acddd; continue;
      case 0x7acddd:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acddd: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.ecx + 0x3c) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 7acde0: cmp byte ptr [ecx + 0x3c], bl
        if (!R.cL) { pc = 0x7acdf9; continue; } // 7acde3: jge 0x7acdf9
        pc = 0x7acde5; continue;
      case 0x7acde5:
        R.push(0x8); // 7acde5: push 8
        R.edi = ((R.ecx >>> 0)) | 0; // 7acde7: mov edi, ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acde9: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acdee: mov cl, byte ptr [edi + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acdf1: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7acdf4: add cl, al
        R.m.w8(((R.edi + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7acdf6: mov byte ptr [edi + 0x3c], cl
        pc = 0x7acdf9; continue;
      case 0x7acdf9:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acdf9: mov edi, dword ptr [esi + 0x61]
        R.push(0xa); // 7acdfc: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acdfe: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ace03: mov cl, byte ptr [edi + 0x1e]
        R.push(0xa); // 7ace06: push 0xa
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7ace08: sub cl, al
        R.m.w8(((R.edi + 0x1e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7ace0a: mov byte ptr [edi + 0x1e], cl
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ace0d: mov edi, dword ptr [esi + 0x61]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ace10: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ace15: mov cl, byte ptr [edi + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7ace18: add esp, 8
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7ace1b: sub cl, al
        R.m.w8(((R.edi + 0x24) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7ace1d: mov byte ptr [edi + 0x24], cl
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ace20: mov edx, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.edx + 0x2c) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 7ace23: cmp byte ptr [edx + 0x2c], bl
        if (!R.cL) { pc = 0x7ace3c; continue; } // 7ace26: jge 0x7ace3c
        pc = 0x7ace28; continue;
      case 0x7ace28:
        R.push(0x8); // 7ace28: push 8
        R.edi = ((R.edx >>> 0)) | 0; // 7ace2a: mov edi, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ace2c: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ace31: mov cl, byte ptr [edi + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ace34: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7ace37: add cl, al
        R.m.w8(((R.edi + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7ace39: mov byte ptr [edi + 0x2c], cl
        pc = 0x7ace3c; continue;
      case 0x7ace3c:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ace3c: mov eax, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ace3f: mov al, byte ptr [eax + 0x2f]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7ace42: cmp al, 0xf
        if (R.cLE) { pc = 0x7ace4c; continue; } // 7ace44: jle 0x7ace4c
        pc = 0x7ace46; continue;
      case 0x7ace46:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ace46: mov edi, dword ptr [esi + 0x61]
        R.push((R.ebx >>> 0)); // 7ace49: push ebx
        pc = 0x7ace55; continue; // 7ace4a: jmp 0x7ace55
      case 0x7ace4c:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7ace4c: cmp al, 0xa
        if (R.cLE) { pc = 0x7ace65; continue; } // 7ace4e: jle 0x7ace65
        pc = 0x7ace50; continue;
      case 0x7ace50:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7ace50: mov edi, dword ptr [esi + 0x61]
        R.push(0x3); // 7ace53: push 3
        pc = 0x7ace55; continue;
      case 0x7ace55:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ace55: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ace5a: mov cl, byte ptr [edi + 0x2f]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ace5d: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7ace60: sub cl, al
        R.m.w8(((R.edi + 0x2f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7ace62: mov byte ptr [edi + 0x2f], cl
        pc = 0x7ace65; continue;
      case 0x7ace65:
        R.sub(R.m.u8(((R.esp + 0x1c) | 0) >>> 0), 0x13, 8); // 7ace65: cmp byte ptr [esp + 0x1c], 0x13
        if (!R.cL) { pc = 0x7acf1b; continue; } // 7ace6a: jge 0x7acf1b
        pc = 0x7ace70; continue;
      case 0x7ace70:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 7ace70: mov eax, dword ptr [esi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ace73: test eax, eax
        if (R.zf) { pc = 0x7acf1b; continue; } // 7ace75: je 0x7acf1b
        pc = 0x7ace7b; continue;
      case 0x7ace7b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ace7b: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7ace81: test cl, cl
        if (R.zf) { pc = 0x7acf1b; continue; } // 7ace83: je 0x7acf1b
        pc = 0x7ace89; continue;
      case 0x7ace89:
        R.push(0x4); // 7ace89: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ace8b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ace90: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ace93: test eax, eax
        if (R.zf) { pc = 0x7acf1b; continue; } // 7ace95: je 0x7acf1b
        pc = 0x7ace9b; continue;
      case 0x7ace9b:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7ace9b: mov ebp, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 7ace9f: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 7acea0: mov ecx, ebp
        R.call(0x7ad0e0, { n: 1, thisEcx: true, calleeClean: true }); // 7acea2: call 0x7ad0e0
        R.edi = ((R.eax >>> 0)) | 0; // 7acea7: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7acea9: test edi, edi
        if (R.zf) { pc = 0x7acf61; continue; } // 7aceab: je 0x7acf61
        pc = 0x7aceb1; continue;
      case 0x7aceb1:
        R.push((R.edi >>> 0)); // 7aceb1: push edi
        R.push((R.esi >>> 0)); // 7aceb2: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 7aceb3: mov ecx, ebp
        R.call(0x7a6f10, { n: 2, thisEcx: false, calleeClean: true }); // 7aceb5: call 0x7a6f10
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7aceba: test al, al
        if (R.zf) { pc = 0x7acf61; continue; } // 7acebc: je 0x7acf61
        pc = 0x7acec2; continue;
      case 0x7acec2:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7acec2: mov ecx, dword ptr [0xb7431c]
        R.push((R.edi >>> 0)); // 7acec8: push edi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 7acec9: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7acece: test eax, eax
        if (R.zf) { pc = 0x7acedb; continue; } // 7aced0: je 0x7acedb
        pc = 0x7aced2; continue;
      case 0x7aced2:
        R.push((R.edi >>> 0)); // 7aced2: push edi
        R.push((R.esi >>> 0)); // 7aced3: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 7aced4: mov ecx, ebp
        R.call(0x7a8ba0, { n: 2, thisEcx: false, calleeClean: true }); // 7aced6: call 0x7a8ba0
        pc = 0x7acedb; continue;
      case 0x7acedb:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acedb: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0x7) | 0) >>> 0), 0x50, 16); // 7acede: cmp word ptr [ecx + 7], 0x50
        if (R.cLE) { pc = 0x7acf61; continue; } // 7acee3: jle 0x7acf61
        pc = 0x7acee5; continue;
      case 0x7acee5:
        R.eax = (R.m.u32(((R.edi + 0xbf) | 0) >>> 0)) | 0; // 7acee5: mov eax, dword ptr [edi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7aceeb: test eax, eax
        if (R.zf) { pc = 0x7acf61; continue; } // 7aceed: je 0x7acf61
        pc = 0x7aceef; continue;
      case 0x7aceef:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 7aceef: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7acef2: test ecx, ecx
        if (R.zf) { pc = 0x7acf61; continue; } // 7acef4: je 0x7acf61
        pc = 0x7acef6; continue;
      case 0x7acef6:
        R.push(0x64); // 7acef6: push 0x64
        R.edi = ((R.eax >>> 0)) | 0; // 7acef8: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acefa: call 0x90cfc0
        R.edx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 7aceff: mov edx, dword ptr [edi + 0x69]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acf02: add esp, 4
        R.ecx = (((R.m.u8(((R.edx + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 7acf05: movsx ecx, byte ptr [edx + 0x16]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7acf09: cmp ecx, eax
        if (R.cLE) { pc = 0x7acf61; continue; } // 7acf0b: jle 0x7acf61
        pc = 0x7acf0d; continue;
      case 0x7acf0d:
        R.push(0x0); // 7acf0d: push 0
        R.push((R.esi >>> 0)); // 7acf0f: push esi
        R.push((R.edi >>> 0)); // 7acf10: push edi
        R.call(0x547a10, { n: 3, thisEcx: false, calleeClean: false }); // 7acf11: call 0x547a10
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7acf16: add esp, 0xc
        pc = 0x7acf61; continue; // 7acf19: jmp 0x7acf61
      case 0x7acf1b:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 7acf1b: mov eax, dword ptr [esi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7acf1e: test eax, eax
        if (R.zf) { pc = 0x7acf3a; continue; } // 7acf20: je 0x7acf3a
        pc = 0x7acf22; continue;
      case 0x7acf22:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7acf22: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7acf28: test cl, cl
        if (!R.zf) { pc = 0x7acf3a; continue; } // 7acf2a: jne 0x7acf3a
        pc = 0x7acf2c; continue;
      case 0x7acf2c:
        R.push(0xf); // 7acf2c: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acf2e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acf33: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7acf36: test eax, eax
        if (!R.zf) { pc = 0x7acf48; continue; } // 7acf38: jne 0x7acf48
        pc = 0x7acf3a; continue;
      case 0x7acf3a:
        R.push(0xa); // 7acf3a: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7acf3c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acf41: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7acf44: test eax, eax
        if (!R.zf) { pc = 0x7acf61; continue; } // 7acf46: jne 0x7acf61
        pc = 0x7acf48; continue;
      case 0x7acf48:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7acf48: mov edi, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 7acf4c: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 7acf4d: mov ecx, edi
        R.call(0x7ad590, { n: 1, thisEcx: true, calleeClean: true }); // 7acf4f: call 0x7ad590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7acf54: test eax, eax
        if (R.zf) { pc = 0x7acf61; continue; } // 7acf56: je 0x7acf61
        pc = 0x7acf58; continue;
      case 0x7acf58:
        R.push((R.eax >>> 0)); // 7acf58: push eax
        R.push((R.esi >>> 0)); // 7acf59: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 7acf5a: mov ecx, edi
        R.call(0x7a6f10, { n: 2, thisEcx: false, calleeClean: true }); // 7acf5c: call 0x7a6f10
        pc = 0x7acf61; continue;
      case 0x7acf61:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7acf61: mov eax, dword ptr [esi + 0x39]
        R.edi = (R.pop()) | 0; // 7acf64: pop edi
        R.ebp = (R.pop()) | 0; // 7acf65: pop ebp
        R.ebx = (R.pop()) | 0; // 7acf66: pop ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7acf67: test eax, eax
        if (!R.zf) { pc = 0x7acf9a; continue; } // 7acf69: jne 0x7acf9a
        pc = 0x7acf6b; continue;
      case 0x7acf6b:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0x14, 8); // 7acf6b: cmp byte ptr [esp + 0x10], 0x14
        if (!R.cL) { pc = 0x7acf9a; continue; } // 7acf70: jge 0x7acf9a
        pc = 0x7acf72; continue;
      case 0x7acf72:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acf72: mov eax, dword ptr [esi + 0x61]
        R.ecx = (0x4e2) | 0; // 7acf75: mov ecx, 0x4e2
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 7acf7a: cmp word ptr [eax + 0xb], cx
        if (R.cLE) { pc = 0x7acf84; continue; } // 7acf7e: jle 0x7acf84
        pc = 0x7acf80; continue;
      case 0x7acf80:
        R.m.w16(((R.eax + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7acf80: mov word ptr [eax + 0xb], cx
        pc = 0x7acf84; continue;
      case 0x7acf84:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acf84: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0x9) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 7acf87: cmp word ptr [eax + 9], cx
        if (R.cLE) { pc = 0x7acf91; continue; } // 7acf8b: jle 0x7acf91
        pc = 0x7acf8d; continue;
      case 0x7acf8d:
        R.m.w16(((R.eax + 0x9) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7acf8d: mov word ptr [eax + 9], cx
        pc = 0x7acf91; continue;
      case 0x7acf91:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7acf91: mov edx, dword ptr [esi + 0x61]
        R.m.w16(((R.edx + 0xd) | 0) >>> 0, 0x1); // 7acf94: mov word ptr [edx + 0xd], 1
        pc = 0x7acf9a; continue;
      case 0x7acf9a:
        R.push((R.esi >>> 0)); // 7acf9a: push esi
        R.call(0x538ec0, { n: 0, thisEcx: false, calleeClean: false }); // 7acf9b: call 0x538ec0
        R.push((R.esi >>> 0)); // 7acfa0: push esi
        R.call(0x538bc0, { n: 2, thisEcx: false, calleeClean: false }); // 7acfa1: call 0x538bc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7acfa6: add esp, 8
        R.esi = (R.pop()) | 0; // 7acfa9: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7acfaa: add esp, 8
        return R.ret(1); // 7acfad: ret 4
      case 0x7acfb0:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xcf, 8)) & 0xff) << 0)) | 0; // 7acfb0: and al, 0xcf
        R.esi = (R.pop()) | 0; // 7acfb2: pop esi
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7acfb3: mov byte ptr [ecx], al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7acfb5: add esp, 8
        return R.ret(1); // 7acfb8: ret 4
      default: throw new Error(`f_7abac0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
