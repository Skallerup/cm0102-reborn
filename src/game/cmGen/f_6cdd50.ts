// 0x6cdd50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5a8f60=0, 5cc7d0=0, 5e8290=9, 5fd210=1c, 5fd480=1c, 714c60=1tc, 714ca0=1tc, 717410=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cdd50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cdd50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cdd50:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 6cdd50: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 6cdd56: push ebx
        R.push((R.ebp >>> 0)); // 6cdd57: push ebp
        R.push((R.esi >>> 0)); // 6cdd58: push esi
        R.esi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 6cdd59: mov esi, dword ptr [esp + 0x220]
        R.ebp = ((R.ecx >>> 0)) | 0; // 6cdd60: mov ebp, ecx
        R.push((R.edi >>> 0)); // 6cdd62: push edi
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cdd63: movsx eax, byte ptr [esi + 0x102]
        R.ecx = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cdd6a: movsx ecx, byte ptr [esi + 0x103]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6cdd71: lea eax, [eax + eax*2]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6cdd74: xor edi, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 6cdd76: mov dword ptr [esp + 0x14], ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6cdd7a: mov dword ptr [esp + 0x18], edi
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 6cdd7e: lea eax, [ecx + eax*4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdd81: mov cl, byte ptr [esi + 0x19]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cdd84: test cl, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6cdd86: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xffffd8f0); // 6cdd89: mov dword ptr [esp + 0x1c], 0xffffd8f0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cdd91: mov byte ptr [esp + 0x13], cl
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6cdd95: lea edx, [eax + eax*8]
        R.eax = (((R.ebp + R.edx * 2 + 0x215e) | 0)) | 0; // 6cdd98: lea eax, [ebp + edx*2 + 0x215e]
        if (R.cL) { pc = 0x6ce0d6; continue; } // 6cdd9f: jl 0x6ce0d6
        pc = 0x6cdda5; continue;
      case 0x6cdda5:
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cdda5: movsx ecx, byte ptr [esi + 0x27]
        R.ebx = (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cdda9: movsx ebx, byte ptr [esi + 0x28]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6cddad: lea edx, [ecx + ecx*4]
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 6cddb0: lea edx, [ecx + edx*2]
        R.ecx = (((R.m.u8(((R.ecx + R.eax + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cddb3: movsx ecx, byte ptr [ecx + eax + 0x58]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cddb8: add ecx, edx
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cddba: add ebx, edx
        R.edx = (R.m.u32(((R.eax + R.ecx * 4 + -0x4) | 0) >>> 0)) | 0; // 6cddbc: mov edx, dword ptr [eax + ecx*4 - 4]
        R.m.w32(((R.eax + R.ebx * 4) | 0) >>> 0, (R.edx >>> 0)); // 6cddc0: mov dword ptr [eax + ebx*4], edx
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cddc3: movsx ecx, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cddc7: mov dl, byte ptr [ecx + eax + 0x58]
        R.ecx = (((R.ecx + R.eax + 0x58) | 0)) | 0; // 6cddcb: lea ecx, [ecx + eax + 0x58]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6cddcf: dec dl
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cddd1: mov byte ptr [ecx], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cddd3: mov dl, byte ptr [esi + 0x28]
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cddd6: movsx ecx, byte ptr [esi + 0x27]
        R.ebx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6cddda: lea ebx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ebx * 2) | 0)) | 0; // 6cdddd: lea ecx, [ecx + ebx*2]
        R.ebx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cdde0: movsx ebx, dl
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6cdde3: add ecx, ebx
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 6cdde5: mov eax, dword ptr [eax + ecx*4]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6cdde8: cmp eax, edi
        if (R.zf) { pc = 0x6cddef; continue; } // 6cddea: je 0x6cddef
        pc = 0x6cddec; continue;
      case 0x6cddec:
        R.m.w8(((R.eax + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cddec: mov byte ptr [eax + 0x28], dl
        pc = 0x6cddef; continue;
      case 0x6cddef:
        R.ecx = (R.m.u32(((R.esi + 0x1aa) | 0) >>> 0)) | 0; // 6cddef: mov ecx, dword ptr [esi + 0x1aa]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 6cddf5: cmp ecx, edi
        if (R.zf) { pc = 0x6cde15; continue; } // 6cddf7: je 0x6cde15
        pc = 0x6cddf9; continue;
      case 0x6cddf9:
        R.push((R.esi >>> 0)); // 6cddf9: push esi
        R.call(0x714c60, { n: 1, thisEcx: true, calleeClean: true }); // 6cddfa: call 0x714c60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cddff: test al, al
        if (R.zf) { pc = 0x6cde0f; continue; } // 6cde01: je 0x6cde0f
        pc = 0x6cde03; continue;
      case 0x6cde03:
        R.ecx = (R.m.u32(((R.esi + 0x1aa) | 0) >>> 0)) | 0; // 6cde03: mov ecx, dword ptr [esi + 0x1aa]
        R.push((R.esi >>> 0)); // 6cde09: push esi
        R.call(0x714ca0, { n: 1, thisEcx: true, calleeClean: true }); // 6cde0a: call 0x714ca0
        pc = 0x6cde0f; continue;
      case 0x6cde0f:
        R.m.w32(((R.esi + 0x1aa) | 0) >>> 0, (R.edi >>> 0)); // 6cde0f: mov dword ptr [esi + 0x1aa], edi
        pc = 0x6cde15; continue;
      case 0x6cde15:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cde15: mov al, byte ptr [esi + 0x101]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cde1b: test al, al
        if (R.zf) { pc = 0x6cde50; continue; } // 6cde1d: je 0x6cde50
        pc = 0x6cde1f; continue;
      case 0x6cde1f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cde1f: xor cl, cl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cde21: test al, al
        if (R.cLE) { pc = 0x6cde49; continue; } // 6cde23: jle 0x6cde49
        pc = 0x6cde25; continue;
      case 0x6cde25:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cde25: movsx edx, cl
        R.eax = (R.m.u32(((R.esi + R.edx * 4 + 0x1ae) | 0) >>> 0)) | 0; // 6cde28: mov eax, dword ptr [esi + edx*4 + 0x1ae]
        R.sub(R.m.u32(((R.eax + 0x1aa) | 0) >>> 0), (R.esi >>> 0), 32); // 6cde2f: cmp dword ptr [eax + 0x1aa], esi
        if (!R.zf) { pc = 0x6cde3d; continue; } // 6cde35: jne 0x6cde3d
        pc = 0x6cde37; continue;
      case 0x6cde37:
        R.m.w32(((R.eax + 0x1aa) | 0) >>> 0, (R.edi >>> 0)); // 6cde37: mov dword ptr [eax + 0x1aa], edi
        pc = 0x6cde3d; continue;
      case 0x6cde3d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cde3d: mov al, byte ptr [esi + 0x101]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cde43: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cde45: cmp cl, al
        if (R.cL) { pc = 0x6cde25; continue; } // 6cde47: jl 0x6cde25
        pc = 0x6cde49; continue;
      case 0x6cde49:
        R.m.w8(((R.esi + 0x101) | 0) >>> 0, 0x0); // 6cde49: mov byte ptr [esi + 0x101], 0
        pc = 0x6cde50; continue;
      case 0x6cde50:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cde50: mov al, byte ptr [esp + 0x228]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6cde57: cmp al, 0xff
        if (R.zf) { pc = 0x6ce0d6; continue; } // 6cde59: je 0x6ce0d6
        pc = 0x6cde5f; continue;
      case 0x6cde5f:
        R.sub(((R.eax >>> 0) & 0xff), 0xfd, 8); // 6cde5f: cmp al, 0xfd
        if (R.zf) { pc = 0x6cde77; continue; } // 6cde61: je 0x6cde77
        pc = 0x6cde63; continue;
      case 0x6cde63:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebp + 0xf5a2) | 0) >>> 0), 32); // 6cde63: cmp esi, dword ptr [ebp + 0xf5a2]
        if (R.zf) { pc = 0x6cde77; continue; } // 6cde69: je 0x6cde77
        pc = 0x6cde6b; continue;
      case 0x6cde6b:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebp + 0xf59e) | 0) >>> 0), 32); // 6cde6b: cmp esi, dword ptr [ebp + 0xf59e]
        if (!R.zf) { pc = 0x6ce0d6; continue; } // 6cde71: jne 0x6ce0d6
        pc = 0x6cde77; continue;
      case 0x6cde77:
        R.ecx = ((R.esi >>> 0)) | 0; // 6cde77: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cde79: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6cde7e: test al, 0x40
        if (!R.zf) { pc = 0x6ce0d6; continue; } // 6cde80: jne 0x6ce0d6
        pc = 0x6cde86; continue;
      case 0x6cde86:
        R.ecx = ((R.esi >>> 0)) | 0; // 6cde86: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cde88: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6cde8d: test al, 0x20
        if (!R.zf) { pc = 0x6ce0d6; continue; } // 6cde8f: jne 0x6ce0d6
        pc = 0x6cde95; continue;
      case 0x6cde95:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cde95: mov bl, byte ptr [esi + 0x27]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cde98: movsx eax, bl
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cde9b: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6cde9e: lea edx, [eax + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6cdea1: shl edx, 4
        R.eax = (R.m.u32(((R.edx + R.ebp + 0x904d) | 0) >>> 0)) | 0; // 6cdea4: mov eax, dword ptr [edx + ebp + 0x904d]
        R.edi = (((R.edx + R.ebp) | 0)) | 0; // 6cdeab: lea edi, [edx + ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cdeae: test eax, eax
        if (R.zf) { pc = 0x6cdf3b; continue; } // 6cdeb0: je 0x6cdf3b
        pc = 0x6cdeb6; continue;
      case 0x6cdeb6:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6cdeb6: mov edx, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6cdebc: mov ecx, dword ptr [eax]
        R.ebp = (((R.edx + -0x10) | 0)) | 0; // 6cdebe: lea ebp, [edx - 0x10]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6cdec1: cmp ecx, ebp
        if (R.cL) { pc = 0x6cdf37; continue; } // 6cdec3: jl 0x6cdf37
        pc = 0x6cdec5; continue;
      case 0x6cdec5:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6cdec5: cmp ecx, edx
        if (!R.cL) { pc = 0x6cdf37; continue; } // 6cdec7: jge 0x6cdf37
        pc = 0x6cdec9; continue;
      case 0x6cdec9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdec9: mov cl, byte ptr [eax + 0x5f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cdecc: test cl, cl
        if (R.zf) { pc = 0x6cdf37; continue; } // 6cdece: je 0x6cdf37
        pc = 0x6cded0; continue;
      case 0x6cded0:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6cded0: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6cded6: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6cded7: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cdedc: test eax, eax
        if (!R.zf) { pc = 0x6cdf37; continue; } // 6cdede: jne 0x6cdf37
        pc = 0x6cdee0; continue;
      case 0x6cdee0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x904b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdee0: mov al, byte ptr [edi + 0x904b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cdee6: test al, al
        if (R.zf) { pc = 0x6ce0d6; continue; } // 6cdee8: je 0x6ce0d6
        pc = 0x6cdeee; continue;
      case 0x6cdeee:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cdeee: mov ebp, dword ptr [esp + 0x14]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cdef2: test bl, bl
        if (!R.zf) { pc = 0x6cdf01; continue; } // 6cdef4: jne 0x6cdf01
        pc = 0x6cdef6; continue;
      case 0x6cdef6:
        R.eax = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6cdef6: mov eax, dword ptr [ebp + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6cdefc: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6cdf0a; continue; // 6cdeff: jmp 0x6cdf0a
      case 0x6cdf01:
        R.ecx = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6cdf01: mov ecx, dword ptr [ebp + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6cdf07: mov eax, dword ptr [ecx + 0x20]
        pc = 0x6cdf0a; continue;
      case 0x6cdf0a:
        R.push((R.eax >>> 0)); // 6cdf0a: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6cdf0b: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cdf10: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cdf13: test eax, eax
        if (!R.zf) { pc = 0x6ce0d6; continue; } // 6cdf15: jne 0x6ce0d6
        pc = 0x6cdf1b; continue;
      case 0x6cdf1b:
        R.edi = (R.m.u32(((R.edi + 0x904d) | 0) >>> 0)) | 0; // 6cdf1b: mov edi, dword ptr [edi + 0x904d]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6cdf21: mov ecx, dword ptr [0xb63c98]
        R.push((R.edi >>> 0)); // 6cdf27: push edi
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6cdf28: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cdf2d: test eax, eax
        if (!R.zf) { pc = 0x6ce0d6; continue; } // 6cdf2f: jne 0x6ce0d6
        pc = 0x6cdf35; continue;
      case 0x6cdf35:
        pc = 0x6cdf3b; continue; // 6cdf35: jmp 0x6cdf3b
      case 0x6cdf37:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cdf37: mov ebp, dword ptr [esp + 0x14]
        pc = 0x6cdf3b; continue;
      case 0x6cdf3b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdf3b: mov al, byte ptr [esi + 0x27]
        R.ebx = (0x14) | 0; // 6cdf3e: mov ebx, 0x14
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cdf43: movsx ecx, al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cdf46: mov byte ptr [esp + 0x12], al
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6cdf4a: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cdf51: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6cdf53: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cdf56: sub eax, ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6cdf58: lea edx, [eax + eax*4]
        R.edi = (((R.ebp + R.edx * 8 + 0x4796) | 0)) | 0; // 6cdf5b: lea edi, [ebp + edx*8 + 0x4796]
        pc = 0x6cdf62; continue;
      case 0x6cdf62:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdf62: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cdf65: test al, al
        if (R.cL) { pc = 0x6ce01f; continue; } // 6cdf67: jl 0x6ce01f
        pc = 0x6cdf6d; continue;
      case 0x6cdf6d:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 6cdf6d: cmp esi, edi
        if (R.zf) { pc = 0x6ce01f; continue; } // 6cdf6f: je 0x6ce01f
        pc = 0x6cdf75; continue;
      case 0x6cdf75:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cdf75: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cdf79: test eax, eax
        if (R.zf) { pc = 0x6cdfa6; continue; } // 6cdf7b: je 0x6cdfa6
        pc = 0x6cdf7d; continue;
      case 0x6cdf7d:
        R.ecx = ((R.edi >>> 0)) | 0; // 6cdf7d: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cdf7f: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6cdf84: test al, 1
        if (!R.zf) { pc = 0x6ce01f; continue; } // 6cdf86: jne 0x6ce01f
        pc = 0x6cdf8c; continue;
      case 0x6cdf8c:
        R.ecx = ((R.edi >>> 0)) | 0; // 6cdf8c: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cdf8e: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6cdf93: test al, 4
        if (!R.zf) { pc = 0x6ce01f; continue; } // 6cdf95: jne 0x6ce01f
        pc = 0x6cdf9b; continue;
      case 0x6cdf9b:
        R.ecx = ((R.edi >>> 0)) | 0; // 6cdf9b: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cdf9d: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6cdfa2: test al, 2
        if (!R.zf) { pc = 0x6ce01f; continue; } // 6cdfa4: jne 0x6ce01f
        pc = 0x6cdfa6; continue;
      case 0x6cdfa6:
        R.ecx = ((R.edi >>> 0)) | 0; // 6cdfa6: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cdfa8: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6cdfad: test al, 0x40
        if (R.zf) { pc = 0x6cdfb8; continue; } // 6cdfaf: je 0x6cdfb8
        pc = 0x6cdfb1; continue;
      case 0x6cdfb1:
        R.ebp = (0x11170) | 0; // 6cdfb1: mov ebp, 0x11170
        pc = 0x6cdfe3; continue; // 6cdfb6: jmp 0x6cdfe3
      case 0x6cdfb8:
        R.ecx = ((R.edi >>> 0)) | 0; // 6cdfb8: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cdfba: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6cdfbf: test al, 0x20
        if (R.zf) { pc = 0x6cdfca; continue; } // 6cdfc1: je 0x6cdfca
        pc = 0x6cdfc3; continue;
      case 0x6cdfc3:
        R.ebp = (0xc350) | 0; // 6cdfc3: mov ebp, 0xc350
        pc = 0x6cdfe3; continue; // 6cdfc8: jmp 0x6cdfe3
      case 0x6cdfca:
        R.ecx = ((R.edi >>> 0)) | 0; // 6cdfca: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cdfcc: call 0x717410
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8)) & 0xff) << 0)) | 0; // 6cdfd1: and al, 0x10
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cdfd3: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6cdfd5: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0x4e20, 32)) | 0; // 6cdfd7: and eax, 0x4e20
        R.eax = (R.add((R.eax >>> 0), 0xffffec78, 32)) | 0; // 6cdfdc: add eax, 0xffffec78
        R.ebp = ((R.eax >>> 0)) | 0; // 6cdfe1: mov ebp, eax
        pc = 0x6cdfe3; continue;
      case 0x6cdfe3:
        R.ecx = ((R.edi >>> 0)) | 0; // 6cdfe3: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cdfe5: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6cdfea: test al, 0x80
        if (!R.zf) { pc = 0x6cdfff; continue; } // 6cdfec: jne 0x6cdfff
        pc = 0x6cdfee; continue;
      case 0x6cdfee:
        R.ecx = ((R.edi >>> 0)) | 0; // 6cdfee: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cdff0: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6cdff5: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6cdffa: test ax, ax
        if (R.zf) { pc = 0x6ce005; continue; } // 6cdffd: je 0x6ce005
        pc = 0x6cdfff; continue;
      case 0x6cdfff:
        R.ebp = (R.add((R.ebp >>> 0), 0x1388, 32)) | 0; // 6cdfff: add ebp, 0x1388
        pc = 0x6ce005; continue;
      case 0x6ce005:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 6ce005: cmp ebp, dword ptr [esp + 0x1c]
        if (!R.cLE) { pc = 0x6ce013; continue; } // 6ce009: jg 0x6ce013
        pc = 0x6ce00b; continue;
      case 0x6ce00b:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6ce00b: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ce00f: test eax, eax
        if (!R.zf) { pc = 0x6ce01b; continue; } // 6ce011: jne 0x6ce01b
        pc = 0x6ce013; continue;
      case 0x6ce013:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 6ce013: mov dword ptr [esp + 0x1c], ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6ce017: mov dword ptr [esp + 0x18], edi
        pc = 0x6ce01b; continue;
      case 0x6ce01b:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6ce01b: mov ebp, dword ptr [esp + 0x14]
        pc = 0x6ce01f; continue;
      case 0x6ce01f:
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6ce01f: add edi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6ce025: dec ebx
        if (!R.zf) { pc = 0x6cdf62; continue; } // 6ce026: jne 0x6cdf62
        pc = 0x6ce02c; continue;
      case 0x6ce02c:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6ce02c: mov edi, dword ptr [esp + 0x18]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6ce030: test edi, edi
        if (!R.zf) { pc = 0x6ce0a1; continue; } // 6ce032: jne 0x6ce0a1
        pc = 0x6ce034; continue;
      case 0x6ce034:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 6ce034: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 6ce038: lea ecx, [esp + 0x120]
        R.push((R.eax >>> 0)); // 6ce03f: push eax
        R.push((R.ecx >>> 0)); // 6ce040: push ecx
        R.push((R.edi >>> 0)); // 6ce041: push edi
        R.push((R.edi >>> 0)); // 6ce042: push edi
        R.push(0xa15884); // 6ce043: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6ce048: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ce04d: add esp, 0x14
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6ce050: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 6ce054: lea eax, [esp + 0x120]
        R.push(0x3b0d); // 6ce05b: push 0x3b0d
        R.push((R.edx >>> 0)); // 6ce060: push edx
        R.push((R.eax >>> 0)); // 6ce061: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6ce062: call 0x90d130
        R.push((R.eax >>> 0)); // 6ce067: push eax
        R.push(0x9870e8); // 6ce068: push 0x9870e8
        R.push(0xae24d0); // 6ce06d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6ce072: call 0x944c9f
        R.push((R.edi >>> 0)); // 6ce077: push edi
        R.push(0xae24d0); // 6ce078: push 0xae24d0
        R.push(0x9870e0); // 6ce07d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6ce082: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6ce087: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6ce08a: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6ce090: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6ce095: call 0x5a8f60
        R.push(0xffffffff); // 6ce09a: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6ce09c: call 0x945934
        pc = 0x6ce0a1; continue;
      case 0x6ce0a1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce0a1: mov cl, byte ptr [esp + 0x13]
        R.m.w8(((R.edi + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ce0a5: mov byte ptr [edi + 0x19], cl
        R.ecx = ((R.esi >>> 0)) | 0; // 6ce0a8: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ce0aa: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6ce0af: cmp ax, 1
        if (!R.zf) { pc = 0x6ce0d6; continue; } // 6ce0b3: jne 0x6ce0d6
        pc = 0x6ce0b5; continue;
      case 0x6ce0b5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce0b5: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ce0b9: test al, al
        if (!R.zf) { pc = 0x6ce0d0; continue; } // 6ce0bb: jne 0x6ce0d0
        pc = 0x6ce0bd; continue;
      case 0x6ce0bd:
        R.m.w32(((R.ebp + 0xf59e) | 0) >>> 0, (R.edi >>> 0)); // 6ce0bd: mov dword ptr [ebp + 0xf59e], edi
        R.edi = (R.pop()) | 0; // 6ce0c3: pop edi
        R.esi = (R.pop()) | 0; // 6ce0c4: pop esi
        R.ebp = (R.pop()) | 0; // 6ce0c5: pop ebp
        R.ebx = (R.pop()) | 0; // 6ce0c6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 6ce0c7: add esp, 0x210
        return R.ret(2); // 6ce0cd: ret 8
      case 0x6ce0d0:
        R.m.w32(((R.ebp + 0xf5a2) | 0) >>> 0, (R.edi >>> 0)); // 6ce0d0: mov dword ptr [ebp + 0xf5a2], edi
        pc = 0x6ce0d6; continue;
      case 0x6ce0d6:
        R.edi = (R.pop()) | 0; // 6ce0d6: pop edi
        R.esi = (R.pop()) | 0; // 6ce0d7: pop esi
        R.ebp = (R.pop()) | 0; // 6ce0d8: pop ebp
        R.ebx = (R.pop()) | 0; // 6ce0d9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 6ce0da: add esp, 0x210
        return R.ret(2); // 6ce0e0: ret 8
      default: throw new Error(`f_6cdd50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
