// 0x917320 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=273t, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_917320(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x917320;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x917320:
        R.push(0xffffffff); // 917320: push -1
        R.push(0x9658fa); // 917322: push 0x9658fa
        R.eax = (0) | 0; // 917327: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 91732d: push eax
        /* fs */ // 91732e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x438, 32)) | 0; // 917335: sub esp, 0x438
        R.push((R.ebx >>> 0)); // 91733b: push ebx
        R.push((R.ebp >>> 0)); // 91733c: push ebp
        R.push((R.esi >>> 0)); // 91733d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 91733e: mov esi, ecx
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x1); // 917340: mov byte ptr [esp + 0x14], 1
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x2); // 917345: mov byte ptr [esp + 0x15], 2
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91734a: mov eax, dword ptr [esi + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91734d: mov cl, byte ptr [esi + 0x30]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x3); // 917350: mov byte ptr [esp + 0x16], 3
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x0); // 917355: mov byte ptr [esp + 0x17], 0
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x2); // 91735a: mov byte ptr [esp + 0x10], 2
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 91735f: mov byte ptr [esp + 0x11], 0
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 917364: mov byte ptr [esp + 0x12], 0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 917369: mov byte ptr [esp + 0x13], 0
        R.ebp = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 91736e: mov ebp, dword ptr [eax + 8]
        R.push((R.edi >>> 0)); // 917371: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 917372: xor bl, bl
        R.push(0x10); // 917374: push 0x10
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 917376: mov byte ptr [esp + 0x17], bl
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 91737a: mov dword ptr [esp + 0x20], ebp
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 91737e: mov byte ptr [esp + 0x2c], cl
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 917382: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 917387: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 917389: add esp, 4
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 91738c: test edi, edi
        if (!R.zf) { pc = 0x9173c3; continue; } // 91738e: jne 0x9173c3
        pc = 0x917390; continue;
      case 0x917390:
        R.edx = (((R.esp + 0x148) | 0)) | 0; // 917390: lea edx, [esp + 0x148]
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 917397: lea eax, [esp + 0x48]
        R.push((R.edx >>> 0)); // 91739b: push edx
        R.push((R.eax >>> 0)); // 91739c: push eax
        R.push((R.edi >>> 0)); // 91739d: push edi
        R.push((R.edi >>> 0)); // 91739e: push edi
        R.push(0xad4850); // 91739f: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9173a4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9173a9: add esp, 0x14
        R.ecx = (((R.esp + 0x148) | 0)) | 0; // 9173ac: lea ecx, [esp + 0x148]
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 9173b3: lea edx, [esp + 0x48]
        R.push(0x65a); // 9173b7: push 0x65a
        R.push((R.ecx >>> 0)); // 9173bc: push ecx
        R.push((R.edx >>> 0)); // 9173bd: push edx
        pc = 0x9177cf; continue; // 9173be: jmp 0x9177cf
      case 0x9173c3:
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 9173c3: movsx ecx, word ptr [esi + 0x3e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9173c7: test ecx, ecx
        if (R.cLE) { pc = 0x9173f1; continue; } // 9173c9: jle 0x9173f1
        pc = 0x9173cb; continue;
      case 0x9173cb:
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 9173cb: mov eax, dword ptr [esi + 0xa7]
        pc = 0x9173d1; continue;
      case 0x9173d1:
        R.sub(R.m.u8(((R.eax + 0x5) | 0) >>> 0), 0x1, 8); // 9173d1: cmp byte ptr [eax + 5], 1
        if (!R.zf) { pc = 0x9173e7; continue; } // 9173d5: jne 0x9173e7
        pc = 0x9173d7; continue;
      case 0x9173d7:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 9173d7: cmp bl, 3
        if (!R.cL) { pc = 0x9173e7; continue; } // 9173da: jge 0x9173e7
        pc = 0x9173dc; continue;
      case 0x9173dc:
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 9173dc: mov ebp, dword ptr [eax]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 9173de: movsx edx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 9173e1: inc bl
        R.m.w32(((R.esp + R.edx * 4 + 0x30) | 0) >>> 0, (R.ebp >>> 0)); // 9173e3: mov dword ptr [esp + edx*4 + 0x30], ebp
        pc = 0x9173e7; continue;
      case 0x9173e7:
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 9173e7: add eax, 6
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 9173ea: dec ecx
        if (!R.zf) { pc = 0x9173d1; continue; } // 9173eb: jne 0x9173d1
        pc = 0x9173ed; continue;
      case 0x9173ed:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9173ed: mov ebp, dword ptr [esp + 0x1c]
        pc = 0x9173f1; continue;
      case 0x9173f1:
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 9173f1: movsx ecx, word ptr [ebp + 0x3e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9173f5: test ecx, ecx
        if (R.cLE) { pc = 0x917425; continue; } // 9173f7: jle 0x917425
        pc = 0x9173f9; continue;
      case 0x9173f9:
        R.eax = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 9173f9: mov eax, dword ptr [ebp + 0xa7]
        R.edx = ((R.ecx >>> 0)) | 0; // 9173ff: mov edx, ecx
        pc = 0x917401; continue;
      case 0x917401:
        R.sub(R.m.u8(((R.eax + 0x5) | 0) >>> 0), 0x1, 8); // 917401: cmp byte ptr [eax + 5], 1
        if (!R.zf) { pc = 0x91741f; continue; } // 917405: jne 0x91741f
        pc = 0x917407; continue;
      case 0x917407:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 917407: mov cl, byte ptr [esp + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 91740b: cmp cl, 3
        if (!R.cL) { pc = 0x91741f; continue; } // 91740e: jge 0x91741f
        pc = 0x917410; continue;
      case 0x917410:
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 917410: mov ebp, dword ptr [eax]
        R.ebx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 917412: movsx ebx, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 917415: inc cl
        R.m.w32(((R.esp + R.ebx * 4 + 0x3c) | 0) >>> 0, (R.ebp >>> 0)); // 917417: mov dword ptr [esp + ebx*4 + 0x3c], ebp
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 91741b: mov byte ptr [esp + 0x13], cl
        pc = 0x91741f; continue;
      case 0x91741f:
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 91741f: add eax, 6
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 917422: dec edx
        if (!R.zf) { pc = 0x917401; continue; } // 917423: jne 0x917401
        pc = 0x917425; continue;
      case 0x917425:
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 917425: mov edx, dword ptr [esi + 0xb2]
        R.eax = (0x19) | 0; // 91742b: mov eax, 0x19
        R.ecx = (((R.edx + 0x64) | 0)) | 0; // 917430: lea ecx, [edx + 0x64]
        pc = 0x917433; continue;
      case 0x917433:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 917433: cmp dword ptr [ecx], 0
        if (!R.zf) { pc = 0x917443; continue; } // 917436: jne 0x917443
        pc = 0x917438; continue;
      case 0x917438:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 917438: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 917439: add ecx, 4
        R.sub((R.eax >>> 0), 0x23, 32); // 91743c: cmp eax, 0x23
        if (R.cL) { pc = 0x917433; continue; } // 91743f: jl 0x917433
        pc = 0x917441; continue;
      case 0x917441:
        pc = 0x917455; continue; // 917441: jmp 0x917455
      case 0x917443:
        R.ecx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 917443: mov ecx, dword ptr [edx + eax*4]
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 917446: mov dword ptr [edi], ecx
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 917448: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + R.eax * 4) | 0) >>> 0, 0x0); // 91744e: mov dword ptr [edx + eax*4], 0
        pc = 0x917455; continue;
      case 0x917455:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 917455: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 917459: mov ecx, dword ptr [esp + 0x3c]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 91745d: mov dword ptr [edi + 4], eax
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 917460: mov dword ptr [edi + 8], ecx
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 917463: mov edx, dword ptr [esi + 0xc]
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 917466: mov ebp, dword ptr [esp + 0x28]
        R.push(0x0); // 91746a: push 0
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 91746c: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.eax + 0xb1) | 0) >>> 0)) | 0; // 91746e: mov ecx, dword ptr [eax + 0xb1]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 917474: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 917476: lea ecx, [esp + 0x24]
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 91747a: mov dword ptr [edi + 0xc], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 91747d: mov eax, dword ptr [esi]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 91747f: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 917483: push ecx
        R.push((R.edx >>> 0)); // 917484: push edx
        R.push((R.ebp >>> 0)); // 917485: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 917486: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 917488: call dword ptr [eax + 0x3c]
        R.push(0xee); // 91748b: push 0xee
        R.ebx = ((R.eax >>> 0)) | 0; // 917490: mov ebx, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 917492: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 917497: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 91749a: mov dword ptr [esp + 0x1c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91749e: test eax, eax
        R.m.w32(((R.esp + 0x450) | 0) >>> 0, 0x0); // 9174a0: mov dword ptr [esp + 0x450], 0
        if (R.zf) { pc = 0x9174ef; continue; } // 9174ab: je 0x9174ef
        pc = 0x9174ad; continue;
      case 0x9174ad:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 9174ad: mov ecx, dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9174b1: mov dx, word ptr [esi + 0x40]
        R.push(0x2); // 9174b5: push 2
        R.push(0x0); // 9174b7: push 0
        R.push(0xffffffff); // 9174b9: push -1
        R.push(0x28); // 9174bb: push 0x28
        R.push(0x0); // 9174bd: push 0
        R.push(0x4); // 9174bf: push 4
        R.push(0xf); // 9174c1: push 0xf
        R.push((R.ecx >>> 0)); // 9174c3: push ecx
        R.push((R.ebp >>> 0)); // 9174c4: push ebp
        R.push((R.edx >>> 0)); // 9174c5: push edx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 9174c6: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 9174ca: lea edx, [esp + 0x40]
        R.push((R.ecx >>> 0)); // 9174ce: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 9174cf: mov ecx, dword ptr [esp + 0x50]
        R.push((R.edx >>> 0)); // 9174d3: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 9174d4: mov edx, dword ptr [esi + 4]
        R.push(0xa); // 9174d7: push 0xa
        R.push(0x1); // 9174d9: push 1
        R.push(0x3); // 9174db: push 3
        R.push((R.ecx >>> 0)); // 9174dd: push ecx
        R.push((R.ebx >>> 0)); // 9174de: push ebx
        R.push((R.edx >>> 0)); // 9174df: push edx
        R.push(0x2); // 9174e0: push 2
        R.push((R.edi >>> 0)); // 9174e2: push edi
        R.push(0x4); // 9174e3: push 4
        R.push((R.esi >>> 0)); // 9174e5: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 9174e6: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 9174e8: call 0x68b100
        pc = 0x9174f1; continue; // 9174ed: jmp 0x9174f1
      case 0x9174ef:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9174ef: xor eax, eax
        pc = 0x9174f1; continue;
      case 0x9174f1:
        R.ebp = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 9174f1: movsx ebp, byte ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 9174f6: mov ecx, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x450) | 0) >>> 0, 0xffffffff); // 9174f9: mov dword ptr [esp + 0x450], 0xffffffff
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 917504: mov dword ptr [esp + 0x1c], ebp
        R.m.w32(((R.ecx + R.ebp * 4) | 0) >>> 0, (R.eax >>> 0)); // 917508: mov dword ptr [ecx + ebp*4], eax
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91750b: mov edx, dword ptr [esi + 0xc]
        R.sub(R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0), 0x0, 32); // 91750e: cmp dword ptr [edx + ebp*4], 0
        if (!R.zf) { pc = 0x917549; continue; } // 917512: jne 0x917549
        pc = 0x917514; continue;
      case 0x917514:
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 917514: lea eax, [esp + 0x48]
        R.ecx = (((R.esp + 0x148) | 0)) | 0; // 917518: lea ecx, [esp + 0x148]
        R.push((R.eax >>> 0)); // 91751f: push eax
        R.push((R.ecx >>> 0)); // 917520: push ecx
        R.push(0x0); // 917521: push 0
        R.push(0x0); // 917523: push 0
        R.push(0xad4850); // 917525: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91752a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91752f: add esp, 0x14
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 917532: lea edx, [esp + 0x48]
        R.eax = (((R.esp + 0x148) | 0)) | 0; // 917536: lea eax, [esp + 0x148]
        R.push(0x698); // 91753d: push 0x698
        R.push((R.edx >>> 0)); // 917542: push edx
        R.push((R.eax >>> 0)); // 917543: push eax
        pc = 0x9177cf; continue; // 917544: jmp 0x9177cf
      case 0x917549:
        R.push((R.ebx >>> 0)); // 917549: push ebx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 91754a: call 0x9452ca
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91754f: mov ecx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 917552: add esp, 4
        R.ecx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 917555: mov ecx, dword ptr [ecx + ebp*4]
        R.call(0x684230, { n: 0, thisEcx: true, calleeClean: false }); // 917558: call 0x684230
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 91755d: mov edx, dword ptr [esi + 0xb2]
        R.eax = (0x19) | 0; // 917563: mov eax, 0x19
        R.ecx = (((R.edx + 0x64) | 0)) | 0; // 917568: lea ecx, [edx + 0x64]
        pc = 0x91756b; continue;
      case 0x91756b:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 91756b: cmp dword ptr [ecx], 0
        if (!R.zf) { pc = 0x91757b; continue; } // 91756e: jne 0x91757b
        pc = 0x917570; continue;
      case 0x917570:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 917570: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 917571: add ecx, 4
        R.sub((R.eax >>> 0), 0x23, 32); // 917574: cmp eax, 0x23
        if (R.cL) { pc = 0x91756b; continue; } // 917577: jl 0x91756b
        pc = 0x917579; continue;
      case 0x917579:
        pc = 0x91758d; continue; // 917579: jmp 0x91758d
      case 0x91757b:
        R.edx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 91757b: mov edx, dword ptr [edx + eax*4]
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 91757e: mov dword ptr [edi], edx
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 917580: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, 0x0); // 917586: mov dword ptr [ecx + eax*4], 0
        pc = 0x91758d; continue;
      case 0x91758d:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 91758d: mov edx, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 917591: mov eax, dword ptr [esp + 0x40]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 917595: mov dword ptr [edi + 4], edx
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 917598: mov dword ptr [edi + 8], eax
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 91759b: movsx ecx, word ptr [esi + 0x3e]
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 91759f: mov edx, dword ptr [esi + 0xb2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9175a5: mov bl, byte ptr [esp + 0x28]
        R.push(0x0); // 9175a9: push 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 9175ab: inc bl
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 9175ad: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 9175b0: lea ecx, [esp + 0x28]
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 9175b4: mov dword ptr [edi + 0xc], eax
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9175b7: mov edx, dword ptr [esi]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 9175b9: lea eax, [esp + 0x24]
        R.push((R.eax >>> 0)); // 9175bd: push eax
        R.push((R.ecx >>> 0)); // 9175be: push ecx
        R.push((R.ebx >>> 0)); // 9175bf: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 9175c0: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 9175c2: call dword ptr [edx + 0x3c]
        R.push(0xee); // 9175c5: push 0xee
        R.ebp = ((R.eax >>> 0)) | 0; // 9175ca: mov ebp, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 9175cc: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9175d1: add esp, 4
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 9175d4: mov dword ptr [esp + 0x2c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9175d8: test eax, eax
        R.m.w32(((R.esp + 0x450) | 0) >>> 0, 0x1); // 9175da: mov dword ptr [esp + 0x450], 1
        if (R.zf) { pc = 0x917629; continue; } // 9175e5: je 0x917629
        pc = 0x9175e7; continue;
      case 0x9175e7:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 9175e7: mov edx, dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9175eb: mov cx, word ptr [esi + 0x40]
        R.push(0x2); // 9175ef: push 2
        R.push(0x0); // 9175f1: push 0
        R.push(0xffffffff); // 9175f3: push -1
        R.push(0x28); // 9175f5: push 0x28
        R.push(0x0); // 9175f7: push 0
        R.push(0x4); // 9175f9: push 4
        R.push(0xf); // 9175fb: push 0xf
        R.push((R.edx >>> 0)); // 9175fd: push edx
        R.push((R.ebx >>> 0)); // 9175fe: push ebx
        R.push((R.ecx >>> 0)); // 9175ff: push ecx
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 917600: lea edx, [esp + 0x3c]
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 917604: lea ecx, [esp + 0x40]
        R.push((R.edx >>> 0)); // 917608: push edx
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 917609: mov edx, dword ptr [esp + 0x50]
        R.push((R.ecx >>> 0)); // 91760d: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 91760e: mov ecx, dword ptr [esi + 4]
        R.push(0xa); // 917611: push 0xa
        R.push(0x1); // 917613: push 1
        R.push(0x3); // 917615: push 3
        R.push((R.edx >>> 0)); // 917617: push edx
        R.push((R.ebp >>> 0)); // 917618: push ebp
        R.push((R.ecx >>> 0)); // 917619: push ecx
        R.push(0x2); // 91761a: push 2
        R.push((R.edi >>> 0)); // 91761c: push edi
        R.push(0x4); // 91761d: push 4
        R.push((R.esi >>> 0)); // 91761f: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 917620: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 917622: call 0x68b100
        pc = 0x91762b; continue; // 917627: jmp 0x91762b
      case 0x917629:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 917629: xor eax, eax
        pc = 0x91762b; continue;
      case 0x91762b:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91762b: mov edx, dword ptr [esi + 0xc]
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 91762e: mov ebx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x450) | 0) >>> 0, 0xffffffff); // 917632: mov dword ptr [esp + 0x450], 0xffffffff
        R.m.w32(((R.edx + R.ebx * 4 + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 91763d: mov dword ptr [edx + ebx*4 + 4], eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 917641: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + R.ebx * 4 + 0x4) | 0) >>> 0)) | 0; // 917644: mov ecx, dword ptr [eax + ebx*4 + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 917648: test ecx, ecx
        if (!R.zf) { pc = 0x917680; continue; } // 91764a: jne 0x917680
        pc = 0x91764c; continue;
      case 0x91764c:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 91764c: lea ecx, [esp + 0x48]
        R.edx = (((R.esp + 0x148) | 0)) | 0; // 917650: lea edx, [esp + 0x148]
        R.push((R.ecx >>> 0)); // 917657: push ecx
        R.push((R.edx >>> 0)); // 917658: push edx
        R.push(0x0); // 917659: push 0
        R.push(0x0); // 91765b: push 0
        R.push(0xad4850); // 91765d: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 917662: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 917667: add esp, 0x14
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 91766a: lea eax, [esp + 0x48]
        R.ecx = (((R.esp + 0x148) | 0)) | 0; // 91766e: lea ecx, [esp + 0x148]
        R.push(0x6c4); // 917675: push 0x6c4
        R.push((R.eax >>> 0)); // 91767a: push eax
        pc = 0x9177ce; continue; // 91767b: jmp 0x9177ce
      case 0x917680:
        R.push((R.ebp >>> 0)); // 917680: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 917681: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 917686: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 917689: add esp, 4
        R.ecx = (R.m.u32(((R.edx + R.ebx * 4 + 0x4) | 0) >>> 0)) | 0; // 91768c: mov ecx, dword ptr [edx + ebx*4 + 4]
        R.call(0x684230, { n: 0, thisEcx: true, calleeClean: false }); // 917690: call 0x684230
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 917695: mov edx, dword ptr [esi + 0xb2]
        R.eax = (0x19) | 0; // 91769b: mov eax, 0x19
        R.ecx = (((R.edx + 0x64) | 0)) | 0; // 9176a0: lea ecx, [edx + 0x64]
        pc = 0x9176a3; continue;
      case 0x9176a3:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 9176a3: cmp dword ptr [ecx], 0
        if (!R.zf) { pc = 0x9176b3; continue; } // 9176a6: jne 0x9176b3
        pc = 0x9176a8; continue;
      case 0x9176a8:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 9176a8: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 9176a9: add ecx, 4
        R.sub((R.eax >>> 0), 0x23, 32); // 9176ac: cmp eax, 0x23
        if (R.cL) { pc = 0x9176a3; continue; } // 9176af: jl 0x9176a3
        pc = 0x9176b1; continue;
      case 0x9176b1:
        pc = 0x9176c5; continue; // 9176b1: jmp 0x9176c5
      case 0x9176b3:
        R.ecx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 9176b3: mov ecx, dword ptr [edx + eax*4]
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 9176b6: mov dword ptr [edi], ecx
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9176b8: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + R.eax * 4) | 0) >>> 0, 0x0); // 9176be: mov dword ptr [edx + eax*4], 0
        pc = 0x9176c5; continue;
      case 0x9176c5:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 9176c5: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 9176c9: mov ecx, dword ptr [esp + 0x44]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 9176cd: mov dword ptr [edi + 4], eax
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 9176d0: mov dword ptr [edi + 8], ecx
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 9176d3: mov edx, dword ptr [esi + 0xc]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9176d6: mov bl, byte ptr [esp + 0x28]
        R.push(0x0); // 9176da: push 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 9176dc: add bl, 2
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 9176df: mov eax, dword ptr [edx + 4]
        R.ecx = (R.m.u32(((R.eax + 0xb1) | 0) >>> 0)) | 0; // 9176e2: mov ecx, dword ptr [eax + 0xb1]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 9176e8: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 9176ea: lea ecx, [esp + 0x24]
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 9176ee: mov dword ptr [edi + 0xc], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9176f1: mov eax, dword ptr [esi]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 9176f3: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 9176f7: push ecx
        R.push((R.edx >>> 0)); // 9176f8: push edx
        R.push((R.ebx >>> 0)); // 9176f9: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 9176fa: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 9176fc: call dword ptr [eax + 0x3c]
        R.push(0xee); // 9176ff: push 0xee
        R.ebp = ((R.eax >>> 0)) | 0; // 917704: mov ebp, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 917706: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91770b: add esp, 4
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 91770e: mov dword ptr [esp + 0x2c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 917712: test eax, eax
        R.m.w32(((R.esp + 0x450) | 0) >>> 0, 0x2); // 917714: mov dword ptr [esp + 0x450], 2
        if (R.zf) { pc = 0x917763; continue; } // 91771f: je 0x917763
        pc = 0x917721; continue;
      case 0x917721:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 917721: mov ecx, dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 917725: mov dx, word ptr [esi + 0x40]
        R.push(0x2); // 917729: push 2
        R.push(0x0); // 91772b: push 0
        R.push(0xffffffff); // 91772d: push -1
        R.push(0x28); // 91772f: push 0x28
        R.push(0x0); // 917731: push 0
        R.push(0x4); // 917733: push 4
        R.push(0xf); // 917735: push 0xf
        R.push((R.ecx >>> 0)); // 917737: push ecx
        R.push((R.ebx >>> 0)); // 917738: push ebx
        R.push((R.edx >>> 0)); // 917739: push edx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 91773a: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 91773e: lea edx, [esp + 0x40]
        R.push((R.ecx >>> 0)); // 917742: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 917743: mov ecx, dword ptr [esp + 0x50]
        R.push((R.edx >>> 0)); // 917747: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 917748: mov edx, dword ptr [esi + 4]
        R.push(0xa); // 91774b: push 0xa
        R.push(0x1); // 91774d: push 1
        R.push(0x3); // 91774f: push 3
        R.push((R.ecx >>> 0)); // 917751: push ecx
        R.push((R.ebp >>> 0)); // 917752: push ebp
        R.push((R.edx >>> 0)); // 917753: push edx
        R.push(0x2); // 917754: push 2
        R.push((R.edi >>> 0)); // 917756: push edi
        R.push(0x4); // 917757: push 4
        R.push((R.esi >>> 0)); // 917759: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 91775a: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 91775c: call 0x68b100
        pc = 0x917765; continue; // 917761: jmp 0x917765
      case 0x917763:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 917763: xor eax, eax
        pc = 0x917765; continue;
      case 0x917765:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 917765: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 917769: mov edx, dword ptr [esi + 0xc]
        R.push((R.edi >>> 0)); // 91776c: push edi
        R.m.w32(((R.esp + 0x454) | 0) >>> 0, 0xffffffff); // 91776d: mov dword ptr [esp + 0x454], 0xffffffff
        R.ebx = (((R.ecx + 0x2) | 0)) | 0; // 917778: lea ebx, [ecx + 2]
        R.m.w32(((R.edx + R.ebx * 4) | 0) >>> 0, (R.eax >>> 0)); // 91777b: mov dword ptr [edx + ebx*4], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 91777e: call 0x9452ca
        R.push((R.ebp >>> 0)); // 917783: push ebp
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 917784: call 0x9452ca
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 917789: mov eax, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 91778c: add esp, 8
        R.ecx = (R.m.u32(((R.eax + R.ebx * 4) | 0) >>> 0)) | 0; // 91778f: mov ecx, dword ptr [eax + ebx*4]
        R.eax = (((R.eax + R.ebx * 4) | 0)) | 0; // 917792: lea eax, [eax + ebx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 917795: test ecx, ecx
        if (!R.zf) { pc = 0x917804; continue; } // 917797: jne 0x917804
        pc = 0x917799; continue;
      case 0x917799:
        R.ecx = (((R.esp + 0x248) | 0)) | 0; // 917799: lea ecx, [esp + 0x248]
        R.edx = (((R.esp + 0x348) | 0)) | 0; // 9177a0: lea edx, [esp + 0x348]
        R.push((R.ecx >>> 0)); // 9177a7: push ecx
        R.push((R.edx >>> 0)); // 9177a8: push edx
        R.push(0x0); // 9177a9: push 0
        R.push(0x0); // 9177ab: push 0
        R.push(0xad4850); // 9177ad: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9177b2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9177b7: add esp, 0x14
        R.eax = (((R.esp + 0x248) | 0)) | 0; // 9177ba: lea eax, [esp + 0x248]
        R.ecx = (((R.esp + 0x348) | 0)) | 0; // 9177c1: lea ecx, [esp + 0x348]
        R.push(0x6f3); // 9177c8: push 0x6f3
        R.push((R.eax >>> 0)); // 9177cd: push eax
        pc = 0x9177ce; continue;
      case 0x9177ce:
        R.push((R.ecx >>> 0)); // 9177ce: push ecx
        pc = 0x9177cf; continue;
      case 0x9177cf:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9177cf: call 0x90d130
        R.push((R.eax >>> 0)); // 9177d4: push eax
        R.push(0x9870e8); // 9177d5: push 0x9870e8
        R.push(0xae24d0); // 9177da: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9177df: call 0x944c9f
        R.push(0x0); // 9177e4: push 0
        R.push(0xae24d0); // 9177e6: push 0xae24d0
        R.push(0x9870e0); // 9177eb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9177f0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9177f5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 9177f8: mov dword ptr [0xb67a34], 0
        pc = 0x91780e; continue; // 917802: jmp 0x91780e
      case 0x917804:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 917804: mov dword ptr [esi + 0x30], ebx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 917807: mov ecx, dword ptr [eax]
        R.call(0x684230, { n: 273, thisEcx: true, calleeClean: false }); // 917809: call 0x684230
        pc = 0x91780e; continue;
      case 0x91780e:
        R.ecx = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 91780e: mov ecx, dword ptr [esp + 0x448]
        R.edi = (R.pop()) | 0; // 917815: pop edi
        R.esi = (R.pop()) | 0; // 917816: pop esi
        R.ebp = (R.pop()) | 0; // 917817: pop ebp
        R.ebx = (R.pop()) | 0; // 917818: pop ebx
        /* fs */ // 917819: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x444, 32)) | 0; // 917820: add esp, 0x444
        return R.ret(0); // 917826: ret 
      default: throw new Error(`f_917320: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
