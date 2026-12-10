// 0x69ba50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf6d0=1tc, 53b900=1, 53ca90=1, 5409b0=1, 544820=1, 547e70=3, 54a110=0t, 54cdb0=2tc, 5fd210=1c, 5fea50=2c, 600a50=5, 68d0d0=2tc, 69ca00=2tc, 69d1b0=4c, 69f810=4c, 69fc60=1tc, 6a0540=2c, 944c9f=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_69ba50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x69ba50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x69ba50:
        R.push(0xffffffff); // 69ba50: push -1
        R.push(0x95cca0); // 69ba52: push 0x95cca0
        R.eax = (0) | 0; // 69ba57: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 69ba5d: push eax
        /* fs */ // 69ba5e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x34, 32)) | 0; // 69ba65: sub esp, 0x34
        R.push((R.ebx >>> 0)); // 69ba68: push ebx
        R.push((R.ebp >>> 0)); // 69ba69: push ebp
        R.push((R.esi >>> 0)); // 69ba6a: push esi
        R.push((R.edi >>> 0)); // 69ba6b: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 69ba6c: mov edi, ecx
        R.ecx = (((R.esp + 0x32) | 0)) | 0; // 69ba6e: lea ecx, [esp + 0x32]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 69ba72: call 0x54a110
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 69ba77: xor ebx, ebx
        R.ecx = (((R.esp + 0x3a) | 0)) | 0; // 69ba79: lea ecx, [esp + 0x3a]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 69ba7d: mov dword ptr [esp + 0x4c], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 69ba81: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 69ba86: mov esi, dword ptr [esp + 0x54]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x1); // 69ba8a: mov dword ptr [esp + 0x4c], 1
        R.push((R.esi >>> 0)); // 69ba92: push esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xfff0bdc0); // 69ba93: mov dword ptr [esp + 0x14], 0xfff0bdc0
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69ba9b: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69baa0: add esp, 4
        R.ebp = (0x1388) | 0; // 69baa3: mov ebp, 0x1388
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69baa8: test eax, eax
        if (!R.zf) { pc = 0x69babe; continue; } // 69baaa: jne 0x69babe
        pc = 0x69baac; continue;
      case 0x69baac:
        R.sub(R.m.u32(((R.esi + 0x57) | 0) >>> 0), (R.ebx >>> 0), 32); // 69baac: cmp dword ptr [esi + 0x57], ebx
        if (!R.zf) { pc = 0x69babe; continue; } // 69baaf: jne 0x69babe
        pc = 0x69bab1; continue;
      case 0x69bab1:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 69bab1: cmp word ptr [esi + 0x80], bp
        if (R.cL) { pc = 0x69c525; continue; } // 69bab8: jl 0x69c525
        pc = 0x69babe; continue;
      case 0x69babe:
        R.push((R.esi >>> 0)); // 69babe: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69babf: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69bac4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69bac7: test eax, eax
        if (R.zf) { pc = 0x69bb08; continue; } // 69bac9: je 0x69bb08
        pc = 0x69bacb; continue;
      case 0x69bacb:
        R.push((R.esi >>> 0)); // 69bacb: push esi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 69bacc: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69bad1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69bad4: test eax, eax
        if (R.zf) { pc = 0x69baeb; continue; } // 69bad6: je 0x69baeb
        pc = 0x69bad8; continue;
      case 0x69bad8:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 69bad8: mov eax, dword ptr [esi + 0x53]
        R.sub(R.m.u32(((R.eax + 0x88) | 0) >>> 0), 0x3e8, 32); // 69badb: cmp dword ptr [eax + 0x88], 0x3e8
        if (R.cLE) { pc = 0x69c525; continue; } // 69bae5: jle 0x69c525
        pc = 0x69baeb; continue;
      case 0x69baeb:
        R.push((R.esi >>> 0)); // 69baeb: push esi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 69baec: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69baf1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69baf4: test eax, eax
        if (!R.zf) { pc = 0x69bb08; continue; } // 69baf6: jne 0x69bb08
        pc = 0x69baf8; continue;
      case 0x69baf8:
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 69baf8: mov ecx, dword ptr [esi + 0x53]
        R.sub(R.m.u32(((R.ecx + 0x88) | 0) >>> 0), 0x64, 32); // 69bafb: cmp dword ptr [ecx + 0x88], 0x64
        if (R.cLE) { pc = 0x69c525; continue; } // 69bb02: jle 0x69c525
        pc = 0x69bb08; continue;
      case 0x69bb08:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bb08: mov eax, dword ptr [esi]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 69bb0a: or edx, 0xffffffff
        R.m.w32(((R.esp + 0x2a) | 0) >>> 0, (R.eax >>> 0)); // 69bb0d: mov dword ptr [esp + 0x2a], eax
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, (R.edx >>> 0)); // 69bb11: mov dword ptr [esp + 0x22], edx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bb15: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bb18: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bb1b: mov ecx, dword ptr [edi]
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 69bb1d: mov word ptr [eax + ecx + 6], bp
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bb22: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bb24: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bb27: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bb2a: mov ecx, dword ptr [edi]
        R.m.w16(((R.eax + R.ecx + 0x8) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 69bb2c: mov word ptr [eax + ecx + 8], bp
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bb31: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bb33: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bb36: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bb39: mov ecx, dword ptr [edi]
        R.m.w16(((R.eax + R.ecx + 0xa) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 69bb3b: mov word ptr [eax + ecx + 0xa], bp
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bb40: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bb42: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bb45: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bb48: mov ecx, dword ptr [edi]
        R.m.w16(((R.eax + R.ecx + 0xc) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 69bb4a: mov word ptr [eax + ecx + 0xc], bp
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bb4f: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bb51: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bb54: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bb57: mov ecx, dword ptr [edi]
        R.m.w8(((R.eax + R.ecx) | 0) >>> 0, 0x0); // 69bb59: mov byte ptr [eax + ecx], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bb5d: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bb5f: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bb62: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bb65: mov ecx, dword ptr [edi]
        R.m.w16(((R.eax + R.ecx + 0xe) | 0) >>> 0, 0x10); // 69bb67: mov word ptr [eax + ecx + 0xe], 0x10
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bb6e: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bb70: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bb73: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bb76: mov ecx, dword ptr [edi]
        R.m.w16(((R.eax + R.ecx + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 69bb78: mov word ptr [eax + ecx + 0x10], bx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bb7d: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bb7f: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bb82: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bb85: mov ecx, dword ptr [edi]
        R.m.w16(((R.eax + R.ecx + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 69bb87: mov word ptr [eax + ecx + 0x12], bx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bb8c: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bb8e: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bb91: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bb94: mov ecx, dword ptr [edi]
        R.m.w16(((R.eax + R.ecx + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 69bb96: mov word ptr [eax + ecx + 0x14], bx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bb9b: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bb9d: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bba0: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bba3: mov ecx, dword ptr [edi]
        R.m.w16(((R.eax + R.ecx + 0x16) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 69bba5: mov word ptr [eax + ecx + 0x16], bx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bbaa: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bbac: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bbaf: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bbb2: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 69bbb4: lea eax, [eax + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69bbb8: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 69bbba: and cl, 0xfe
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 69bbbd: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bbbf: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bbc1: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bbc4: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bbc7: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 69bbc9: lea eax, [eax + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69bbcd: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 69bbcf: and cl, 0xfd
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 69bbd2: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bbd4: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bbd6: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bbd9: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bbdc: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 69bbde: lea eax, [eax + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69bbe2: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfb, 8)) & 0xff) << 0)) | 0; // 69bbe4: and cl, 0xfb
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 69bbe7: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bbe9: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bbeb: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bbee: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bbf1: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 69bbf3: lea eax, [eax + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69bbf7: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf7, 8)) & 0xff) << 0)) | 0; // 69bbf9: and cl, 0xf7
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 69bbfc: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bbfe: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bc00: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bc03: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bc06: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 69bc08: lea eax, [eax + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69bc0c: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xef, 8)) & 0xff) << 0)) | 0; // 69bc0e: and cl, 0xef
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 69bc11: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bc13: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bc15: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bc18: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bc1b: mov ecx, dword ptr [edi]
        R.m.w8(((R.eax + R.ecx + 0x4) | 0) >>> 0, 0x0); // 69bc1d: mov byte ptr [eax + ecx + 4], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bc22: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bc24: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bc27: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bc2a: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.ecx + 0x3) | 0)) | 0; // 69bc2c: lea eax, [eax + ecx + 3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69bc30: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xe1, 8)) & 0xff) << 0)) | 0; // 69bc32: and cl, 0xe1
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 69bc35: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bc37: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bc39: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bc3c: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bc3f: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 69bc41: lea eax, [eax + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69bc45: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xdf, 8)) & 0xff) << 0)) | 0; // 69bc47: and cl, 0xdf
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 69bc4a: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bc4c: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bc4e: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bc51: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bc54: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 69bc56: lea eax, [eax + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69bc5a: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xbf, 8)) & 0xff) << 0)) | 0; // 69bc5c: and cl, 0xbf
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 69bc5f: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bc61: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bc63: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bc66: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bc69: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 69bc6b: lea eax, [eax + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69bc6f: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 69bc71: and cl, 0x7f
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 69bc74: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bc76: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bc78: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bc7b: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bc7e: mov ecx, dword ptr [edi]
        R.m.w32(((R.eax + R.ecx + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 69bc80: mov dword ptr [eax + ecx + 0x28], ebx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bc84: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bc86: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bc89: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bc8c: mov ecx, dword ptr [edi]
        R.m.w8(((R.eax + R.ecx + 0x5) | 0) >>> 0, 0x0); // 69bc8e: mov byte ptr [eax + ecx + 5], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bc93: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bc95: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bc98: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bc9b: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.ecx + 0x3) | 0)) | 0; // 69bc9d: lea eax, [eax + ecx + 3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69bca1: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 69bca3: and cl, 0xfe
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 69bca6: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69bca8: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69bcaa: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69bcad: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69bcb0: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.ecx + 0x40) | 0)) | 0; // 69bcb2: lea eax, [eax + ecx + 0x40]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69bcb6: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 69bcb8: and cl, 7
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 69bcbb: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 69bcbd: mov eax, dword ptr [esp + 0x58]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 69bcc1: cmp eax, ebx
        if (R.zf) { pc = 0x69bccd; continue; } // 69bcc3: je 0x69bccd
        pc = 0x69bcc5; continue;
      case 0x69bcc5:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69bcc5: mov eax, dword ptr [eax]
        R.m.w32(((R.esp + 0x26) | 0) >>> 0, (R.eax >>> 0)); // 69bcc7: mov dword ptr [esp + 0x26], eax
        pc = 0x69bcd1; continue; // 69bccb: jmp 0x69bcd1
      case 0x69bccd:
        R.m.w32(((R.esp + 0x26) | 0) >>> 0, (R.edx >>> 0)); // 69bccd: mov dword ptr [esp + 0x26], edx
        pc = 0x69bcd1; continue;
      case 0x69bcd1:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69bcd1: mov ecx, dword ptr [0xae2364]
        R.ebp = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 69bcd7: mov ebp, dword ptr [0xae23bc]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 69bcdd: cmp ecx, ebx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ebx >>> 0)); // 69bcdf: mov dword ptr [esp + 0x54], ebx
        if (R.cLE) { pc = 0x69be9c; continue; } // 69bce3: jle 0x69be9c
        pc = 0x69bce9; continue;
      case 0x69bce9:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 69bce9: mov dword ptr [esp + 0x14], ebx
        pc = 0x69bced; continue;
      case 0x69bced:
        R.sub(R.m.u32(((R.ebp + 0x69) | 0) >>> 0), (R.ebx >>> 0), 32); // 69bced: cmp dword ptr [ebp + 0x69], ebx
        if (R.zf) { pc = 0x69be74; continue; } // 69bcf0: je 0x69be74
        pc = 0x69bcf6; continue;
      case 0x69bcf6:
        R.eax = (((R.ecx + -0x10) | 0)) | 0; // 69bcf6: lea eax, [ecx - 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 69bcf9: mov ecx, dword ptr [esp + 0x54]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69bcfd: cmp ecx, eax
        if (R.cL) { pc = 0x69bd0c; continue; } // 69bcff: jl 0x69bd0c
        pc = 0x69bd01; continue;
      case 0x69bd01:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69bd01: mov cl, byte ptr [ebp + 0x5f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 69bd04: test cl, cl
        if (R.zf) { pc = 0x69be74; continue; } // 69bd06: je 0x69be74
        pc = 0x69bd0c; continue;
      case 0x69bd0c:
        R.sub(R.m.u32(((R.esp + 0x58) | 0) >>> 0), (R.ebp >>> 0), 32); // 69bd0c: cmp dword ptr [esp + 0x58], ebp
        if (R.zf) { pc = 0x69be74; continue; } // 69bd10: je 0x69be74
        pc = 0x69bd16; continue;
      case 0x69bd16:
        R.sub(R.m.u32(((R.esp + 0x54) | 0) >>> 0), (R.eax >>> 0), 32); // 69bd16: cmp dword ptr [esp + 0x54], eax
        if (R.cL) { pc = 0x69bd42; continue; } // 69bd1a: jl 0x69bd42
        pc = 0x69bd1c; continue;
      case 0x69bd1c:
        R.push((R.esi >>> 0)); // 69bd1c: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69bd1d: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69bd22: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69bd25: test eax, eax
        if (R.zf) { pc = 0x69bd42; continue; } // 69bd27: je 0x69bd42
        pc = 0x69bd29; continue;
      case 0x69bd29:
        R.ecx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 69bd29: mov ecx, dword ptr [ebp + 0x1a]
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 69bd2c: mov eax, dword ptr [esi + 0x53]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69bd2f: cmp ecx, eax
        if (R.zf) { pc = 0x69bd42; continue; } // 69bd31: je 0x69bd42
        pc = 0x69bd33; continue;
      case 0x69bd33:
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 69bd33: mov edx, dword ptr [ebp + 0x69]
        R.sub(R.m.u16(((R.edx + 0xc) | 0) >>> 0), 0xfa0, 16); // 69bd36: cmp word ptr [edx + 0xc], 0xfa0
        if (R.cL) { pc = 0x69be74; continue; } // 69bd3c: jl 0x69be74
        pc = 0x69bd42; continue;
      case 0x69bd42:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69bd42: mov eax, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 69bd47: mov ecx, dword ptr [esp + 0x54]
        R.eax = (R.add((R.eax >>> 0), 0xfffffff0, 32)) | 0; // 69bd4b: add eax, -0x10
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69bd4e: cmp ecx, eax
        if (R.cL) { pc = 0x69bd63; continue; } // 69bd50: jl 0x69bd63
        pc = 0x69bd52; continue;
      case 0x69bd52:
        R.push((R.esi >>> 0)); // 69bd52: push esi
        R.call(0x544820, { n: 1, thisEcx: false, calleeClean: false }); // 69bd53: call 0x544820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69bd58: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69bd5b: test al, al
        if (R.zf) { pc = 0x69be74; continue; } // 69bd5d: je 0x69be74
        pc = 0x69bd63; continue;
      case 0x69bd63:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 69bd63: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 69bd67: mov edx, dword ptr [0xae2d0c]
        R.logic(R.m.u8(((R.ecx + R.edx + 0xb) | 0) >>> 0) & 0x30, 8); // 69bd6d: test byte ptr [ecx + edx + 0xb], 0x30
        if (!R.zf) { pc = 0x69be74; continue; } // 69bd72: jne 0x69be74
        pc = 0x69bd78; continue;
      case 0x69bd78:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69bd78: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 69bd7e: push ebp
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 69bd7f: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69bd84: test eax, eax
        if (!R.zf) { pc = 0x69be74; continue; } // 69bd86: jne 0x69be74
        pc = 0x69bd8c; continue;
      case 0x69bd8c:
        R.push((R.ebp >>> 0)); // 69bd8c: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 69bd8d: mov ecx, edi
        R.call(0x69fc60, { n: 1, thisEcx: true, calleeClean: true }); // 69bd8f: call 0x69fc60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69bd94: test al, al
        if (!R.zf) { pc = 0x69be74; continue; } // 69bd96: jne 0x69be74
        pc = 0x69bd9c; continue;
      case 0x69bd9c:
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 69bd9c: mov ecx, dword ptr [esi + 0x53]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 69bd9f: cmp ecx, ebx
        if (R.zf) { pc = 0x69be74; continue; } // 69bda1: je 0x69be74
        pc = 0x69bda7; continue;
      case 0x69bda7:
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 69bda7: mov eax, dword ptr [ebp + 0x1a]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 69bdaa: cmp eax, ebx
        if (R.zf) { pc = 0x69be74; continue; } // 69bdac: je 0x69be74
        pc = 0x69bdb2; continue;
      case 0x69bdb2:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69bdb2: cmp ecx, eax
        if (R.zf) { pc = 0x69bdc5; continue; } // 69bdb4: je 0x69bdc5
        pc = 0x69bdb6; continue;
      case 0x69bdb6:
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 69bdb6: mov edx, dword ptr [ebp + 0x69]
        R.sub(R.m.u16(((R.edx + 0xa) | 0) >>> 0), 0xea6, 16); // 69bdb9: cmp word ptr [edx + 0xa], 0xea6
        if (R.cL) { pc = 0x69be74; continue; } // 69bdbf: jl 0x69be74
        pc = 0x69bdc5; continue;
      case 0x69bdc5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69bdc5: mov cl, byte ptr [ecx + 0x75]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69bdc8: mov dl, byte ptr [eax + 0x75]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 69bdcb: cmp cl, dl
        if (R.zf) { pc = 0x69bded; continue; } // 69bdcd: je 0x69bded
        pc = 0x69bdcf; continue;
      case 0x69bdcf:
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 69bdcf: mov edx, dword ptr [ebp + 0x69]
        R.sub(R.m.u16(((R.edx + 0xc) | 0) >>> 0), 0x109a, 16); // 69bdd2: cmp word ptr [edx + 0xc], 0x109a
        if (R.cL) { pc = 0x69be74; continue; } // 69bdd8: jl 0x69be74
        pc = 0x69bdde; continue;
      case 0x69bdde:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x128e, 16); // 69bdde: cmp word ptr [esi + 0x80], 0x128e
        if (R.cL) { pc = 0x69be74; continue; } // 69bde7: jl 0x69be74
        pc = 0x69bded; continue;
      case 0x69bded:
        R.push(0x400c0000); // 69bded: push 0x400c0000
        R.push((R.ebx >>> 0)); // 69bdf2: push ebx
        R.push((R.esi >>> 0)); // 69bdf3: push esi
        R.push((R.ebp >>> 0)); // 69bdf4: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 69bdf5: mov ecx, edi
        R.call(0x69f810, { n: 4, thisEcx: false, calleeClean: true }); // 69bdf7: call 0x69f810
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69bdfc: test al, al
        if (R.zf) { pc = 0x69be74; continue; } // 69bdfe: je 0x69be74
        pc = 0x69be00; continue;
      case 0x69be00:
        R.sub(R.m.u32(((R.ebp + 0x61) | 0) >>> 0), (R.ebx >>> 0), 32); // 69be00: cmp dword ptr [ebp + 0x61], ebx
        if (R.zf) { pc = 0x69be3b; continue; } // 69be03: je 0x69be3b
        pc = 0x69be05; continue;
      case 0x69be05:
        R.sub(R.m.u32(((R.ebp + 0x39) | 0) >>> 0), (R.ebx >>> 0), 32); // 69be05: cmp dword ptr [ebp + 0x39], ebx
        if (R.zf) { pc = 0x69be3b; continue; } // 69be08: je 0x69be3b
        pc = 0x69be0a; continue;
      case 0x69be0a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69be0a: mov al, byte ptr [ebp + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 69be0d: cmp al, 0xb
        if (R.zf) { pc = 0x69be1d; continue; } // 69be0f: je 0x69be1d
        pc = 0x69be11; continue;
      case 0x69be11:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 69be11: cmp al, 0xc
        if (R.zf) { pc = 0x69be1d; continue; } // 69be13: je 0x69be1d
        pc = 0x69be15; continue;
      case 0x69be15:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 69be15: cmp al, 0xd
        if (R.zf) { pc = 0x69be1d; continue; } // 69be17: je 0x69be1d
        pc = 0x69be19; continue;
      case 0x69be19:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 69be19: cmp al, 0xf
        if (!R.zf) { pc = 0x69be3b; continue; } // 69be1b: jne 0x69be3b
        pc = 0x69be1d; continue;
      case 0x69be1d:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69be1d: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 69be23: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 69be24: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 69be29: cmp eax, ebx
        if (R.zf) { pc = 0x69be3b; continue; } // 69be2b: je 0x69be3b
        pc = 0x69be2d; continue;
      case 0x69be2d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69be2d: mov cl, byte ptr [eax + 0x49]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 69be30: test cl, cl
        if (!R.zf) { pc = 0x69be74; continue; } // 69be32: jne 0x69be74
        pc = 0x69be34; continue;
      case 0x69be34:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69be34: mov cl, byte ptr [eax + 0x20]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 69be37: test cl, cl
        if (R.zf) { pc = 0x69be74; continue; } // 69be39: je 0x69be74
        pc = 0x69be3b; continue;
      case 0x69be3b:
        R.push((R.esi >>> 0)); // 69be3b: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69be3c: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69be41: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69be44: test eax, eax
        if (R.zf) { pc = 0x69be4e; continue; } // 69be46: je 0x69be4e
        pc = 0x69be48; continue;
      case 0x69be48:
        R.sub(R.m.u8(((R.ebp + 0x3d) | 0) >>> 0), 0x5, 8); // 69be48: cmp byte ptr [ebp + 0x3d], 5
        if (!R.zf) { pc = 0x69be74; continue; } // 69be4c: jne 0x69be74
        pc = 0x69be4e; continue;
      case 0x69be4e:
        R.push(0x5); // 69be4e: push 5
        R.push((R.ebx >>> 0)); // 69be50: push ebx
        R.push((R.esi >>> 0)); // 69be51: push esi
        R.push((R.ebp >>> 0)); // 69be52: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 69be53: mov ecx, edi
        R.call(0x69d1b0, { n: 4, thisEcx: false, calleeClean: true }); // 69be55: call 0x69d1b0
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 69be5a: cmp eax, dword ptr [esp + 0x10]
        if (R.cLE) { pc = 0x69be74; continue; } // 69be5e: jle 0x69be74
        pc = 0x69be60; continue;
      case 0x69be60:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 69be60: mov ecx, dword ptr [esp + 0x54]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69be64: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, (R.ecx >>> 0)); // 69be68: mov dword ptr [esp + 0x22], ecx
        R.m.w32(((R.esp + 0x2e) | 0) >>> 0, (R.edx >>> 0)); // 69be6c: mov dword ptr [esp + 0x2e], edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 69be70: mov dword ptr [esp + 0x10], eax
        pc = 0x69be74; continue;
      case 0x69be74:
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 69be74: mov eax, dword ptr [esp + 0x54]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 69be78: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69be7c: mov ecx, dword ptr [0xae2364]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 69be82: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x4f, 32)) | 0; // 69be83: add edx, 0x4f
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 69be86: add ebp, 0x6e
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69be89: cmp eax, ecx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 69be8b: mov dword ptr [esp + 0x54], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 69be8f: mov dword ptr [esp + 0x14], edx
        if (R.cL) { pc = 0x69bced; continue; } // 69be93: jl 0x69bced
        pc = 0x69be99; continue;
      case 0x69be99:
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 69be99: or edx, 0xffffffff
        pc = 0x69be9c; continue;
      case 0x69be9c:
        R.sub(R.m.u32(((R.esp + 0x22) | 0) >>> 0), (R.edx >>> 0), 32); // 69be9c: cmp dword ptr [esp + 0x22], edx
        if (!R.zf) { pc = 0x69bebb; continue; } // 69bea0: jne 0x69bebb
        pc = 0x69bea2; continue;
      case 0x69bea2:
        R.eax = (R.m.u32(((R.esi + 0xd3) | 0) >>> 0)) | 0; // 69bea2: mov eax, dword ptr [esi + 0xd3]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, 0x1); // 69bea8: mov byte ptr [esp + 0x54], 1
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 69bead: cmp eax, ebx
        if (R.zf) { pc = 0x69c116; continue; } // 69beaf: je 0x69c116
        pc = 0x69beb5; continue;
      case 0x69beb5:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69beb5: mov eax, dword ptr [eax]
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, (R.eax >>> 0)); // 69beb7: mov dword ptr [esp + 0x22], eax
        pc = 0x69bebb; continue;
      case 0x69bebb:
        R.push((R.esi >>> 0)); // 69bebb: push esi
        R.m.w8(((R.esp + 0x21) | 0) >>> 0, 0x0); // 69bebc: mov byte ptr [esp + 0x21], 0
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 69bec1: mov byte ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, 0xffffffff); // 69bec6: mov dword ptr [esp + 0x22], 0xffffffff
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69bece: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69bed3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69bed6: test eax, eax
        if (!R.zf) { pc = 0x69bf0a; continue; } // 69bed8: jne 0x69bf0a
        pc = 0x69beda; continue;
      case 0x69beda:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x1194, 16); // 69beda: cmp word ptr [esi + 0x80], 0x1194
        if (R.cLE) { pc = 0x69bfff; continue; } // 69bee3: jle 0x69bfff
        pc = 0x69bee9; continue;
      case 0x69bee9:
        R.push(0x7d0); // 69bee9: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69beee: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 69bef3: movsx ecx, word ptr [esi + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x1194, 32)) | 0; // 69befa: add eax, 0x1194
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69beff: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69bf02: cmp ecx, eax
        if (R.cLE) { pc = 0x69bfff; continue; } // 69bf04: jle 0x69bfff
        pc = 0x69bf0a; continue;
      case 0x69bf0a:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69bf0a: mov ecx, dword ptr [0xae2364]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 69bf10: xor eax, eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69bf12: cmp ecx, eax
        R.ebx = (0xfff0bdc0) | 0; // 69bf14: mov ebx, 0xfff0bdc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 69bf19: mov dword ptr [esp + 0x14], eax
        if (R.cLE) { pc = 0x69bffd; continue; } // 69bf1d: jle 0x69bffd
        pc = 0x69bf23; continue;
      case 0x69bf23:
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 69bf23: mov dword ptr [esp + 0x54], eax
        pc = 0x69bf27; continue;
      case 0x69bf27:
        R.push((R.ecx >>> 0)); // 69bf27: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69bf28: call 0x90cfc0
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 69bf2d: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 69bf33: lea edx, [eax + eax*4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69bf36: add esp, 4
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 69bf39: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 69bf3c: lea eax, [eax + eax*4]
        R.ebp = (((R.ecx + R.eax * 2) | 0)) | 0; // 69bf3f: lea ebp, [ecx + eax*2]
        R.eax = (R.m.u32(((R.ecx + R.eax * 2 + 0x69) | 0) >>> 0)) | 0; // 69bf42: mov eax, dword ptr [ecx + eax*2 + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69bf46: test eax, eax
        if (R.zf) { pc = 0x69bfdb; continue; } // 69bf48: je 0x69bfdb
        pc = 0x69bf4e; continue;
      case 0x69bf4e:
        R.sub(R.m.u32(((R.esp + 0x58) | 0) >>> 0), (R.ebp >>> 0), 32); // 69bf4e: cmp dword ptr [esp + 0x58], ebp
        if (R.zf) { pc = 0x69bfdb; continue; } // 69bf52: je 0x69bfdb
        pc = 0x69bf58; continue;
      case 0x69bf58:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 69bf58: mov edx, dword ptr [0xae2d0c]
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 69bf5e: mov eax, dword ptr [esp + 0x54]
        R.logic(R.m.u8(((R.eax + R.edx + 0xb) | 0) >>> 0) & 0x30, 8); // 69bf62: test byte ptr [eax + edx + 0xb], 0x30
        if (!R.zf) { pc = 0x69bfdb; continue; } // 69bf67: jne 0x69bfdb
        pc = 0x69bf69; continue;
      case 0x69bf69:
        R.push(0x40093333); // 69bf69: push 0x40093333
        R.push(0x33333333); // 69bf6e: push 0x33333333
        R.push((R.esi >>> 0)); // 69bf73: push esi
        R.push((R.ebp >>> 0)); // 69bf74: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 69bf75: mov ecx, edi
        R.call(0x69f810, { n: 4, thisEcx: false, calleeClean: true }); // 69bf77: call 0x69f810
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69bf7c: test al, al
        if (R.zf) { pc = 0x69bfdb; continue; } // 69bf7e: je 0x69bfdb
        pc = 0x69bf80; continue;
      case 0x69bf80:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69bf80: mov ecx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69bf86: mov eax, dword ptr [ebp]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff0, 32)) | 0; // 69bf89: add ecx, -0x10
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69bf8c: cmp eax, ecx
        if (R.cL) { pc = 0x69bf97; continue; } // 69bf8e: jl 0x69bf97
        pc = 0x69bf90; continue;
      case 0x69bf90:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69bf90: mov al, byte ptr [ebp + 0x5f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69bf93: test al, al
        if (R.zf) { pc = 0x69bfdb; continue; } // 69bf95: je 0x69bfdb
        pc = 0x69bf97; continue;
      case 0x69bf97:
        R.edx = (R.m.u32(((R.ebp + 0x42) | 0) >>> 0)) | 0; // 69bf97: mov edx, dword ptr [ebp + 0x42]
        R.eax = (R.m.u32(((R.ebp + 0x3e) | 0) >>> 0)) | 0; // 69bf9a: mov eax, dword ptr [ebp + 0x3e]
        R.push((R.edx >>> 0)); // 69bf9d: push edx
        R.push((R.eax >>> 0)); // 69bf9e: push eax
        R.ecx = (0xae2c90) | 0; // 69bf9f: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 69bfa4: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x96, 32); // 69bfa9: cmp eax, 0x96
        if (R.cL) { pc = 0x69bfdb; continue; } // 69bfae: jl 0x69bfdb
        pc = 0x69bfb0; continue;
      case 0x69bfb0:
        R.push((R.ebp >>> 0)); // 69bfb0: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 69bfb1: mov ecx, edi
        R.call(0x69fc60, { n: 1, thisEcx: true, calleeClean: true }); // 69bfb3: call 0x69fc60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69bfb8: test al, al
        if (!R.zf) { pc = 0x69bfdb; continue; } // 69bfba: jne 0x69bfdb
        pc = 0x69bfbc; continue;
      case 0x69bfbc:
        R.push(0x5); // 69bfbc: push 5
        R.push(0x0); // 69bfbe: push 0
        R.push((R.esi >>> 0)); // 69bfc0: push esi
        R.push((R.ebp >>> 0)); // 69bfc1: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 69bfc2: mov ecx, edi
        R.call(0x69d1b0, { n: 4, thisEcx: false, calleeClean: true }); // 69bfc4: call 0x69d1b0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 69bfc9: cmp eax, ebx
        if (R.cLE) { pc = 0x69bfdb; continue; } // 69bfcb: jle 0x69bfdb
        pc = 0x69bfcd; continue;
      case 0x69bfcd:
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 69bfcd: mov byte ptr [esp + 0x1c], 1
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69bfd2: mov ecx, dword ptr [ebp]
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.ecx >>> 0)); // 69bfd5: mov dword ptr [esp + 0x1e], ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 69bfd9: mov ebx, eax
        pc = 0x69bfdb; continue;
      case 0x69bfdb:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 69bfdb: mov eax, dword ptr [esp + 0x14]
        R.ebp = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 69bfdf: mov ebp, dword ptr [esp + 0x54]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69bfe3: mov ecx, dword ptr [0xae2364]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 69bfe9: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x4f, 32)) | 0; // 69bfea: add ebp, 0x4f
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69bfed: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 69bfef: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ebp >>> 0)); // 69bff3: mov dword ptr [esp + 0x54], ebp
        if (R.cL) { pc = 0x69bf27; continue; } // 69bff7: jl 0x69bf27
        pc = 0x69bffd; continue;
      case 0x69bffd:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 69bffd: xor ebx, ebx
        pc = 0x69bfff; continue;
      case 0x69bfff:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69bfff: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esp + 0x22) | 0) >>> 0)) | 0; // 69c005: mov eax, dword ptr [esp + 0x22]
        R.ecx = (((R.edx + -0x10) | 0)) | 0; // 69c009: lea ecx, [edx - 0x10]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 69c00c: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 69c00f: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 69c012: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 69c018: lea eax, [eax + eax*4]
        R.sub(R.m.u32(((R.edx + R.eax * 2) | 0) >>> 0), (R.ecx >>> 0), 32); // 69c01b: cmp dword ptr [edx + eax*2], ecx
        if (R.cL) { pc = 0x69c038; continue; } // 69c01e: jl 0x69c038
        pc = 0x69c020; continue;
      case 0x69c020:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 69c020: mov eax, dword ptr [esp + 0x58]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 69c024: cmp eax, ebx
        if (R.zf) { pc = 0x69c038; continue; } // 69c026: je 0x69c038
        pc = 0x69c028; continue;
      case 0x69c028:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 69c028: cmp dword ptr [eax], ecx
        if (!R.cL) { pc = 0x69c038; continue; } // 69c02a: jge 0x69c038
        pc = 0x69c02c; continue;
      case 0x69c02c:
        R.push(0x1); // 69c02c: push 1
        R.push((R.esi >>> 0)); // 69c02e: push esi
        R.push((R.eax >>> 0)); // 69c02f: push eax
        R.call(0x547e70, { n: 3, thisEcx: false, calleeClean: false }); // 69c030: call 0x547e70
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 69c035: add esp, 0xc
        pc = 0x69c038; continue;
      case 0x69c038:
        R.ecx = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 69c038: mov ecx, dword ptr [0xdd6ec8]
        R.eax = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 69c03e: mov eax, dword ptr [0xdd6ecc]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 69c043: mov dword ptr [esp + 0x14], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69c047: mov dx, word ptr [esp + 0x16]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 69c04c: mov dword ptr [esp + 0x18], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69c050: mov ax, word ptr [0xae2c92]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 69c056: cmp dx, ax
        if (!R.cBE) { pc = 0x69c077; continue; } // 69c059: ja 0x69c077
        pc = 0x69c05b; continue;
      case 0x69c05b:
        if (R.cf) { pc = 0x69c321; continue; } // 69c05b: jb 0x69c321
        pc = 0x69c061; continue;
      case 0x69c061:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 69c061: xor edx, edx
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 69c063: cmp cx, word ptr [0xae2c90]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 69c06a: setg dl
        R.ecx = ((R.edx >>> 0)) | 0; // 69c06d: mov ecx, edx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 69c06f: cmp ecx, ebx
        if (R.zf) { pc = 0x69c321; continue; } // 69c071: je 0x69c321
        pc = 0x69c077; continue;
      case 0x69c077:
        R.push((R.esi >>> 0)); // 69c077: push esi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 69c078: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c07d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69c080: test eax, eax
        if (!R.zf) { pc = 0x69c31b; continue; } // 69c082: jne 0x69c31b
        pc = 0x69c088; continue;
      case 0x69c088:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xdd6eca) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69c088: mov ax, word ptr [0xdd6eca]
        R.push(0x7); // 69c08e: push 7
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69c090: mov word ptr [esp + 0x40], ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69c095: call 0x90cfc0
        R.ecx = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 69c09a: mov ecx, dword ptr [0xdd6ec8]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c0a0: add esp, 4
        R.eax = (((R.eax + R.ecx + 0x1) | 0)) | 0; // 69c0a3: lea eax, [eax + ecx + 1]
        R.sub(((R.eax >>> 0) & 0xffff), 0x16c, 16); // 69c0a7: cmp ax, 0x16c
        R.m.w16(((R.esp + 0x3a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69c0ab: mov word ptr [esp + 0x3a], ax
        if (R.cLE) { pc = 0x69c0c6; continue; } // 69c0b0: jle 0x69c0c6
        pc = 0x69c0b2; continue;
      case 0x69c0b2:
        R.push(0x5); // 69c0b2: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69c0b4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c0b9: add esp, 4
        R.m.w16(((R.esp + 0x3c) | 0) >>> 0, R.incdec(R.m.u16(((R.esp + 0x3c) | 0) >>> 0), 1, 16)); // 69c0bc: inc word ptr [esp + 0x3c]
        R.m.w16(((R.esp + 0x3a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69c0c1: mov word ptr [esp + 0x3a], ax
        pc = 0x69c0c6; continue;
      case 0x69c0c6:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69c0c6: mov dx, word ptr [esp + 0x3c]
        R.push(0x7); // 69c0cb: push 7
        R.m.w16(((R.esp + 0x38) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 69c0cd: mov word ptr [esp + 0x38], dx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69c0d2: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x3e) | 0) >>> 0)) | 0; // 69c0d7: mov ecx, dword ptr [esp + 0x3e]
        R.push(0xc8); // 69c0db: push 0xc8
        R.edx = (((R.eax + R.ecx + 0x1) | 0)) | 0; // 69c0e0: lea edx, [eax + ecx + 1]
        R.m.w16(((R.esp + 0x3a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 69c0e4: mov word ptr [esp + 0x3a], dx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69c0e9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69c0ee: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69c0f1: test eax, eax
        if (!R.zf) { pc = 0x69c104; continue; } // 69c0f3: jne 0x69c104
        pc = 0x69c0f5; continue;
      case 0x69c0f5:
        R.push(0x14); // 69c0f5: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69c0f7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c0fc: add esp, 4
        R.m.w16(((R.esp + 0x32) | 0) >>> 0, R.add(R.m.u16(((R.esp + 0x32) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 69c0ff: add word ptr [esp + 0x32], ax
        pc = 0x69c104; continue;
      case 0x69c104:
        R.sub(R.m.u16(((R.esp + 0x32) | 0) >>> 0), 0x16c, 16); // 69c104: cmp word ptr [esp + 0x32], 0x16c
        if (R.cLE) { pc = 0x69c454; continue; } // 69c10b: jle 0x69c454
        pc = 0x69c111; continue;
      case 0x69c111:
        pc = 0x69c43d; continue; // 69c111: jmp 0x69c43d
      case 0x69c116:
        R.eax = (R.m.u32(((R.esi + 0x19f) | 0) >>> 0)) | 0; // 69c116: mov eax, dword ptr [esi + 0x19f]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 69c11c: cmp eax, ebx
        if (R.zf) { pc = 0x69c12b; continue; } // 69c11e: je 0x69c12b
        pc = 0x69c120; continue;
      case 0x69c120:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69c120: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, (R.ecx >>> 0)); // 69c122: mov dword ptr [esp + 0x22], ecx
        pc = 0x69bebb; continue; // 69c126: jmp 0x69bebb
      case 0x69c12b:
        R.ebp = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 69c12b: mov ebp, dword ptr [esp + 0x58]
        pc = 0x69c12f; continue;
      case 0x69c12f:
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 69c12f: or ebx, 0xffffffff
        pc = 0x69c132; continue;
      case 0x69c132:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69c132: mov al, byte ptr [esp + 0x54]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69c136: test al, al
        if (R.zf) { pc = 0x69c152; continue; } // 69c138: je 0x69c152
        pc = 0x69c13a; continue;
      case 0x69c13a:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69c13a: mov edx, dword ptr [0xae2364]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, 0x0); // 69c140: mov byte ptr [esp + 0x54], 0
        R.ebp = (((R.edx + -0x11) | 0)) | 0; // 69c145: lea ebp, [edx - 0x11]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 69c148: mov dword ptr [esp + 0x14], ebp
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, (R.ebp >>> 0)); // 69c14c: mov dword ptr [esp + 0x22], ebp
        pc = 0x69c16b; continue; // 69c150: jmp 0x69c16b
      case 0x69c152:
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 69c152: dec ebp
        if (!R.sf) { pc = 0x69c15d; continue; } // 69c153: jns 0x69c15d
        pc = 0x69c155; continue;
      case 0x69c155:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69c155: mov eax, dword ptr [0xae2364]
        R.ebp = (((R.eax + -0x10) | 0)) | 0; // 69c15a: lea ebp, [eax - 0x10]
        pc = 0x69c15d; continue;
      case 0x69c15d:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 69c15d: cmp ebp, dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x69c2d8; continue; } // 69c161: je 0x69c2d8
        pc = 0x69c167; continue;
      case 0x69c167:
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, (R.ebp >>> 0)); // 69c167: mov dword ptr [esp + 0x22], ebp
        pc = 0x69c16b; continue;
      case 0x69c16b:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 69c16b: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 69c171: lea ecx, [ebp + ebp*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 69c175: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 69c178: sub ecx, ebp
        R.logic(R.m.u8(((R.ecx + R.edx + 0xb) | 0) >>> 0) & 0x30, 8); // 69c17a: test byte ptr [ecx + edx + 0xb], 0x30
        if (R.zf) { pc = 0x69c187; continue; } // 69c17f: je 0x69c187
        pc = 0x69c181; continue;
      case 0x69c181:
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, (R.ebx >>> 0)); // 69c181: mov dword ptr [esp + 0x22], ebx
        pc = 0x69c132; continue; // 69c185: jmp 0x69c132
      case 0x69c187:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69c187: mov eax, dword ptr [0xae2364]
        R.eax = (R.add((R.eax >>> 0), 0xfffffff0, 32)) | 0; // 69c18c: add eax, -0x10
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 69c18f: cmp ebp, eax
        if (R.cL) { pc = 0x69c199; continue; } // 69c191: jl 0x69c199
        pc = 0x69c193; continue;
      case 0x69c193:
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, (R.ebx >>> 0)); // 69c193: mov dword ptr [esp + 0x22], ebx
        pc = 0x69c132; continue; // 69c197: jmp 0x69c132
      case 0x69c199:
        R.ecx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 69c199: lea ecx, [ebp + ebp*4]
        R.eax = (((R.ebp + R.ecx * 2) | 0)) | 0; // 69c19d: lea eax, [ebp + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 69c1a1: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 69c1a4: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 69c1a9: lea ecx, [eax + edx*2]
        R.eax = (R.m.u32(((R.eax + R.edx * 2 + 0x69) | 0) >>> 0)) | 0; // 69c1ac: mov eax, dword ptr [eax + edx*2 + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69c1b0: test eax, eax
        if (R.zf) { pc = 0x69c241; continue; } // 69c1b2: je 0x69c241
        pc = 0x69c1b8; continue;
      case 0x69c1b8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69c1b8: mov al, byte ptr [ecx + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69c1bb: test al, al
        if (R.zf) { pc = 0x69c1db; continue; } // 69c1bd: je 0x69c1db
        pc = 0x69c1bf; continue;
      case 0x69c1bf:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 69c1bf: cmp al, 0xb
        if (R.zf) { pc = 0x69c1db; continue; } // 69c1c1: je 0x69c1db
        pc = 0x69c1c3; continue;
      case 0x69c1c3:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 69c1c3: cmp al, 0xc
        if (R.zf) { pc = 0x69c1db; continue; } // 69c1c5: je 0x69c1db
        pc = 0x69c1c7; continue;
      case 0x69c1c7:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 69c1c7: cmp al, 5
        if (R.zf) { pc = 0x69c1db; continue; } // 69c1c9: je 0x69c1db
        pc = 0x69c1cb; continue;
      case 0x69c1cb:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 69c1cb: cmp al, 8
        if (R.zf) { pc = 0x69c1db; continue; } // 69c1cd: je 0x69c1db
        pc = 0x69c1cf; continue;
      case 0x69c1cf:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 69c1cf: cmp al, 0xf
        if (R.zf) { pc = 0x69c1db; continue; } // 69c1d1: je 0x69c1db
        pc = 0x69c1d3; continue;
      case 0x69c1d3:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 69c1d3: cmp al, 7
        if (R.zf) { pc = 0x69c1db; continue; } // 69c1d5: je 0x69c1db
        pc = 0x69c1d7; continue;
      case 0x69c1d7:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 69c1d7: cmp al, 6
        if (!R.zf) { pc = 0x69c241; continue; } // 69c1d9: jne 0x69c241
        pc = 0x69c1db; continue;
      case 0x69c1db:
        R.push((R.ecx >>> 0)); // 69c1db: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69c1dc: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 69c1e2: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69c1e7: test eax, eax
        if (R.zf) { pc = 0x69c1f4; continue; } // 69c1e9: je 0x69c1f4
        pc = 0x69c1eb; continue;
      case 0x69c1eb:
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, (R.ebx >>> 0)); // 69c1eb: mov dword ptr [esp + 0x22], ebx
        pc = 0x69c132; continue; // 69c1ef: jmp 0x69c132
      case 0x69c1f4:
        R.eax = (R.m.u32(((R.esp + 0x22) | 0) >>> 0)) | 0; // 69c1f4: mov eax, dword ptr [esp + 0x22]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 69c1f8: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 69c1fb: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 69c1fe: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 69c201: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 69c206: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 69c209: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 69c20a: mov ecx, edi
        R.call(0x69fc60, { n: 1, thisEcx: true, calleeClean: true }); // 69c20c: call 0x69fc60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69c211: test al, al
        if (R.zf) { pc = 0x69c21e; continue; } // 69c213: je 0x69c21e
        pc = 0x69c215; continue;
      case 0x69c215:
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, (R.ebx >>> 0)); // 69c215: mov dword ptr [esp + 0x22], ebx
        pc = 0x69c132; continue; // 69c219: jmp 0x69c132
      case 0x69c21e:
        R.eax = (R.m.u32(((R.esp + 0x22) | 0) >>> 0)) | 0; // 69c21e: mov eax, dword ptr [esp + 0x22]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 69c222: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 69c228: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 69c22b: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 69c22e: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 69c231: lea eax, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 69c234: mov ecx, dword ptr [eax + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69c237: test ecx, ecx
        if (R.zf) { pc = 0x69c24a; continue; } // 69c239: je 0x69c24a
        pc = 0x69c23b; continue;
      case 0x69c23b:
        R.sub(R.m.u8(((R.eax + 0x28) | 0) >>> 0), 0x5, 8); // 69c23b: cmp byte ptr [eax + 0x28], 5
        if (!R.zf) { pc = 0x69c24a; continue; } // 69c23f: jne 0x69c24a
        pc = 0x69c241; continue;
      case 0x69c241:
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, (R.ebx >>> 0)); // 69c241: mov dword ptr [esp + 0x22], ebx
        pc = 0x69c132; continue; // 69c245: jmp 0x69c132
      case 0x69c24a:
        R.push((R.esi >>> 0)); // 69c24a: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69c24b: call 0x53b900
        R.ecx = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 69c250: mov ecx, dword ptr [esp + 0x26]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c254: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69c257: test eax, eax
        if (!R.zf) { pc = 0x69c2c0; continue; } // 69c259: jne 0x69c2c0
        pc = 0x69c25b; continue;
      case 0x69c25b:
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 69c25b: lea edx, [ecx + ecx*4]
        R.eax = (((R.ecx + R.edx * 2) | 0)) | 0; // 69c25e: lea eax, [ecx + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 69c261: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 69c267: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 69c26a: lea eax, [edx + eax*2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 69c26d: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 69c271: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69c274: test eax, eax
        if (R.zf) { pc = 0x69c2c0; continue; } // 69c276: je 0x69c2c0
        pc = 0x69c278; continue;
      case 0x69c278:
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 69c278: mov edx, dword ptr [eax + 0x53]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 69c27b: test edx, edx
        if (R.zf) { pc = 0x69c29e; continue; } // 69c27d: je 0x69c29e
        pc = 0x69c27f; continue;
      case 0x69c27f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69c27f: mov bl, byte ptr [edx + 0x11c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 69c285: test bl, bl
        if (R.zf) { pc = 0x69c29e; continue; } // 69c287: je 0x69c29e
        pc = 0x69c289; continue;
      case 0x69c289:
        R.edx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 69c289: mov edx, dword ptr [eax + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 69c28c: test edx, edx
        if (R.zf) { pc = 0x69c29e; continue; } // 69c28e: je 0x69c29e
        pc = 0x69c290; continue;
      case 0x69c290:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69c290: mov edx, dword ptr [edx]
        R.ebx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 69c292: mov ebx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0), 0x0, 32); // 69c298: cmp dword ptr [ebx + edx*4], 0
        if (!R.zf) { pc = 0x69c2a9; continue; } // 69c29c: jne 0x69c2a9
        pc = 0x69c29e; continue;
      case 0x69c29e:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x1964, 16); // 69c29e: cmp word ptr [eax + 0x80], 0x1964
        if (R.cLE) { pc = 0x69c2c0; continue; } // 69c2a7: jle 0x69c2c0
        pc = 0x69c2a9; continue;
      case 0x69c2a9:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69c2a9: mov eax, dword ptr [esp + 0x10]
        R.sub(R.m.u8(((R.eax + 0x3d) | 0) >>> 0), 0x5, 8); // 69c2ad: cmp byte ptr [eax + 0x3d], 5
        if (!R.zf) { pc = 0x69c2c0; continue; } // 69c2b1: jne 0x69c2c0
        pc = 0x69c2b3; continue;
      case 0x69c2b3:
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, 0xffffffff); // 69c2b3: mov dword ptr [esp + 0x22], 0xffffffff
        pc = 0x69c12f; continue; // 69c2bb: jmp 0x69c12f
      case 0x69c2c0:
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 69c2c0: cmp ecx, -1
        R.m.w32(((R.esp + 0x2e) | 0) >>> 0, 0x64); // 69c2c3: mov dword ptr [esp + 0x2e], 0x64
        if (R.zf) { pc = 0x69c12f; continue; } // 69c2cb: je 0x69c12f
        pc = 0x69c2d1; continue;
      case 0x69c2d1:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 69c2d1: xor ebx, ebx
        pc = 0x69bebb; continue; // 69c2d3: jmp 0x69bebb
      case 0x69c2d8:
        R.push((R.esi >>> 0)); // 69c2d8: push esi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 69c2d9: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c2de: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69c2e1: test eax, eax
        if (R.zf) { pc = 0x69c300; continue; } // 69c2e3: je 0x69c300
        pc = 0x69c2e5; continue;
      case 0x69c2e5:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 69c2e5: add esi, 4
        R.push((R.esi >>> 0)); // 69c2e8: push esi
        R.push(0xa04d8c); // 69c2e9: push 0xa04d8c
        R.push(0xde1f64); // 69c2ee: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 69c2f3: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 69c2f8: add esp, 0xc
        pc = 0x69c525; continue; // 69c2fb: jmp 0x69c525
      case 0x69c300:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 69c300: add esi, 4
        R.push((R.esi >>> 0)); // 69c303: push esi
        R.push(0xa04d28); // 69c304: push 0xa04d28
        R.push(0xde1f64); // 69c309: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 69c30e: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 69c313: add esp, 0xc
        pc = 0x69c525; continue; // 69c316: jmp 0x69c525
      case 0x69c31b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69c31b: mov ax, word ptr [0xae2c92]
        pc = 0x69c321; continue;
      case 0x69c321:
        R.push(0x3); // 69c321: push 3
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69c323: mov word ptr [esp + 0x40], ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69c328: call 0x90cfc0
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 69c32d: mov ecx, dword ptr [0xae2c90]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c333: add esp, 4
        R.eax = (((R.eax + R.ecx + 0x1) | 0)) | 0; // 69c336: lea eax, [eax + ecx + 1]
        R.sub(((R.eax >>> 0) & 0xffff), 0x16c, 16); // 69c33a: cmp ax, 0x16c
        R.m.w16(((R.esp + 0x3a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69c33e: mov word ptr [esp + 0x3a], ax
        if (R.cLE) { pc = 0x69c359; continue; } // 69c343: jle 0x69c359
        pc = 0x69c345; continue;
      case 0x69c345:
        R.push(0x5); // 69c345: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69c347: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c34c: add esp, 4
        R.m.w16(((R.esp + 0x3c) | 0) >>> 0, R.incdec(R.m.u16(((R.esp + 0x3c) | 0) >>> 0), 1, 16)); // 69c34f: inc word ptr [esp + 0x3c]
        R.m.w16(((R.esp + 0x3a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69c354: mov word ptr [esp + 0x3a], ax
        pc = 0x69c359; continue;
      case 0x69c359:
        R.eax = (R.m.u32(((R.esp + 0x22) | 0) >>> 0)) | 0; // 69c359: mov eax, dword ptr [esp + 0x22]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69c35d: mov dx, word ptr [esp + 0x3c]
        R.m.w16(((R.esp + 0x34) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 69c362: mov word ptr [esp + 0x34], dx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 69c367: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 69c36a: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 69c36d: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 69c370: mov eax, dword ptr [0xae23bc]
        R.eax = (R.m.u32(((R.eax + R.edx * 2 + 0x39) | 0) >>> 0)) | 0; // 69c375: mov eax, dword ptr [eax + edx*2 + 0x39]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 69c379: cmp eax, ebx
        if (R.zf) { pc = 0x69c3cd; continue; } // 69c37b: je 0x69c3cd
        pc = 0x69c37d; continue;
      case 0x69c37d:
        R.push((R.ebx >>> 0)); // 69c37d: push ebx
        R.push((R.ebx >>> 0)); // 69c37e: push ebx
        R.push(0x1); // 69c37f: push 1
        R.push((R.ebx >>> 0)); // 69c381: push ebx
        R.push((R.eax >>> 0)); // 69c382: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 69c383: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69c388: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69c38b: test eax, eax
        if (R.zf) { pc = 0x69c3cd; continue; } // 69c38d: je 0x69c3cd
        pc = 0x69c38f; continue;
      case 0x69c38f:
        R.eax = (R.m.u32(((R.esp + 0x22) | 0) >>> 0)) | 0; // 69c38f: mov eax, dword ptr [esp + 0x22]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 69c393: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 69c396: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 69c399: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 69c39c: mov eax, dword ptr [0xae23bc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69c3a1: mov cl, byte ptr [eax + edx*2 + 0x3d]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 69c3a5: lea eax, [eax + edx*2]
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 69c3a8: cmp cl, 5
        if (R.zf) { pc = 0x69c3cd; continue; } // 69c3ab: je 0x69c3cd
        pc = 0x69c3ad; continue;
      case 0x69c3ad:
        R.push((R.esi >>> 0)); // 69c3ad: push esi
        R.push((R.eax >>> 0)); // 69c3ae: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 69c3af: mov ecx, edi
        R.call(0x6a0540, { n: 2, thisEcx: false, calleeClean: true }); // 69c3b1: call 0x6a0540
        R.push(0x5); // 69c3b6: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69c3b8: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x3e) | 0) >>> 0)) | 0; // 69c3bd: mov ecx, dword ptr [esp + 0x3e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c3c1: add esp, 4
        R.edx = (((R.eax + R.ecx + 0xa) | 0)) | 0; // 69c3c4: lea edx, [eax + ecx + 0xa]
        R.m.w16(((R.esp + 0x32) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 69c3c8: mov word ptr [esp + 0x32], dx
        pc = 0x69c3cd; continue;
      case 0x69c3cd:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 69c3cd: mov eax, dword ptr [esp + 0x58]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 69c3d1: cmp eax, ebx
        if (R.zf) { pc = 0x69c3fd; continue; } // 69c3d3: je 0x69c3fd
        pc = 0x69c3d5; continue;
      case 0x69c3d5:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69c3d5: mov ecx, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69c3db: mov edx, dword ptr [eax]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff0, 32)) | 0; // 69c3dd: add ecx, -0x10
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 69c3e0: cmp edx, ecx
        if (R.cL) { pc = 0x69c3fd; continue; } // 69c3e2: jl 0x69c3fd
        pc = 0x69c3e4; continue;
      case 0x69c3e4:
        R.push(0x5); // 69c3e4: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69c3e6: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x3e) | 0) >>> 0)) | 0; // 69c3eb: mov edx, dword ptr [esp + 0x3e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c3ef: add esp, 4
        R.eax = (((R.eax + R.edx + 0x7) | 0)) | 0; // 69c3f2: lea eax, [eax + edx + 7]
        R.m.w16(((R.esp + 0x32) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69c3f6: mov word ptr [esp + 0x32], ax
        pc = 0x69c414; continue; // 69c3fb: jmp 0x69c414
      case 0x69c3fd:
        R.push(0x5); // 69c3fd: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69c3ff: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x3e) | 0) >>> 0)) | 0; // 69c404: mov ecx, dword ptr [esp + 0x3e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c408: add esp, 4
        R.edx = (((R.eax + R.ecx + 0x4) | 0)) | 0; // 69c40b: lea edx, [eax + ecx + 4]
        R.m.w16(((R.esp + 0x32) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 69c40f: mov word ptr [esp + 0x32], dx
        pc = 0x69c414; continue;
      case 0x69c414:
        R.push(0x1f4); // 69c414: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69c419: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c41e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69c421: test eax, eax
        if (!R.zf) { pc = 0x69c434; continue; } // 69c423: jne 0x69c434
        pc = 0x69c425; continue;
      case 0x69c425:
        R.push(0x14); // 69c425: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69c427: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c42c: add esp, 4
        R.m.w16(((R.esp + 0x32) | 0) >>> 0, R.add(R.m.u16(((R.esp + 0x32) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 69c42f: add word ptr [esp + 0x32], ax
        pc = 0x69c434; continue;
      case 0x69c434:
        R.sub(R.m.u16(((R.esp + 0x32) | 0) >>> 0), 0x16c, 16); // 69c434: cmp word ptr [esp + 0x32], 0x16c
        if (R.cLE) { pc = 0x69c454; continue; } // 69c43b: jle 0x69c454
        pc = 0x69c43d; continue;
      case 0x69c43d:
        R.push(0x5); // 69c43d: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69c43f: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 69c444: add eax, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c447: add esp, 4
        R.m.w16(((R.esp + 0x34) | 0) >>> 0, R.incdec(R.m.u16(((R.esp + 0x34) | 0) >>> 0), 1, 16)); // 69c44a: inc word ptr [esp + 0x34]
        R.m.w16(((R.esp + 0x32) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69c44f: mov word ptr [esp + 0x32], ax
        pc = 0x69c454; continue;
      case 0x69c454:
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 69c454: mov ecx, dword ptr [edi + 8]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 69c457: lea eax, [esp + 0x1c]
        R.push(0x26); // 69c45b: push 0x26
        R.push((R.eax >>> 0)); // 69c45d: push eax
        R.ebx = (R.m.u32(((R.ecx + 0xa) | 0) >>> 0)) | 0; // 69c45e: mov ebx, dword ptr [ecx + 0xa]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 69c461: call 0x68d0d0
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 69c466: mov ecx, dword ptr [edi + 8]
        R.push((R.esi >>> 0)); // 69c469: push esi
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.ebx >>> 0)); // 69c46a: mov dword ptr [ecx + 0xa], ebx
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 69c46d: call 0x53ca90
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c472: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69c475: test eax, eax
        if (!R.zf) { pc = 0x69c525; continue; } // 69c477: jne 0x69c525
        pc = 0x69c47d; continue;
      case 0x69c47d:
        R.push((R.esi >>> 0)); // 69c47d: push esi
        R.call(0x544820, { n: 1, thisEcx: false, calleeClean: false }); // 69c47e: call 0x544820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c483: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69c486: test al, al
        if (R.zf) { pc = 0x69c525; continue; } // 69c488: je 0x69c525
        pc = 0x69c48e; continue;
      case 0x69c48e:
        R.push((R.esi >>> 0)); // 69c48e: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69c48f: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69c494: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69c497: test eax, eax
        if (!R.zf) { pc = 0x69c525; continue; } // 69c499: jne 0x69c525
        pc = 0x69c49f; continue;
      case 0x69c49f:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69c49f: mov eax, dword ptr [0xae2364]
        R.ebx = (((R.eax + -0x10) | 0)) | 0; // 69c4a4: lea ebx, [eax - 0x10]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 69c4a7: cmp ebx, eax
        if (!R.cL) { pc = 0x69c525; continue; } // 69c4a9: jge 0x69c525
        pc = 0x69c4ab; continue;
      case 0x69c4ab:
        R.edx = (((R.ebx + R.ebx * 4) | 0)) | 0; // 69c4ab: lea edx, [ebx + ebx*4]
        R.eax = (((R.ebx + R.edx * 2) | 0)) | 0; // 69c4ae: lea eax, [ebx + edx*2]
        R.ebp = (((R.eax + R.eax * 4) | 0)) | 0; // 69c4b1: lea ebp, [eax + eax*4]
        R.ebp = (R.shl((R.ebp >>> 0), 0x1, 32)) | 0; // 69c4b4: shl ebp, 1
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ebp >>> 0)); // 69c4b6: mov dword ptr [esp + 0x58], ebp
        pc = 0x69c4c0; continue; // 69c4ba: jmp 0x69c4c0
      case 0x69c4bc:
        R.ebp = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 69c4bc: mov ebp, dword ptr [esp + 0x58]
        pc = 0x69c4c0; continue;
      case 0x69c4c0:
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 69c4c0: mov eax, dword ptr [0xae23bc]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 69c4c5: add ebp, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69c4c7: mov al, byte ptr [ebp + 0x5f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69c4ca: test al, al
        if (R.zf) { pc = 0x69c510; continue; } // 69c4cc: je 0x69c510
        pc = 0x69c4ce; continue;
      case 0x69c4ce:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 69c4ce: mov ecx, dword ptr [0xb63c98]
        R.push((R.ebp >>> 0)); // 69c4d4: push ebp
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 69c4d5: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69c4da: test eax, eax
        if (R.zf) { pc = 0x69c510; continue; } // 69c4dc: je 0x69c510
        pc = 0x69c4de; continue;
      case 0x69c4de:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 69c4de: mov ecx, dword ptr [0xb63c98]
        R.push((R.ebp >>> 0)); // 69c4e4: push ebp
        R.push(0x1); // 69c4e5: push 1
        R.call(0x5fea50, { n: 2, thisEcx: false, calleeClean: true }); // 69c4e7: call 0x5fea50
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69c4ec: test al, al
        if (R.zf) { pc = 0x69c510; continue; } // 69c4ee: je 0x69c510
        pc = 0x69c4f0; continue;
      case 0x69c4f0:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 69c4f0: mov eax, dword ptr [ebp + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69c4f3: test eax, eax
        if (R.zf) { pc = 0x69c507; continue; } // 69c4f5: je 0x69c507
        pc = 0x69c4f7; continue;
      case 0x69c4f7:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69c4f7: mov cx, word ptr [eax + 0x80]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x80) | 0) >>> 0), 16); // 69c4fe: cmp cx, word ptr [esi + 0x80]
        if (!R.cL) { pc = 0x69c510; continue; } // 69c505: jge 0x69c510
        pc = 0x69c507; continue;
      case 0x69c507:
        R.push((R.ebp >>> 0)); // 69c507: push ebp
        R.push((R.esi >>> 0)); // 69c508: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 69c509: mov ecx, edi
        R.call(0x69ca00, { n: 2, thisEcx: true, calleeClean: true }); // 69c50b: call 0x69ca00
        pc = 0x69c510; continue;
      case 0x69c510:
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 69c510: mov ecx, dword ptr [esp + 0x58]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69c514: mov eax, dword ptr [0xae2364]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 69c519: inc ebx
        R.ecx = (R.add((R.ecx >>> 0), 0x6e, 32)) | 0; // 69c51a: add ecx, 0x6e
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 69c51d: cmp ebx, eax
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ecx >>> 0)); // 69c51f: mov dword ptr [esp + 0x58], ecx
        if (R.cL) { pc = 0x69c4bc; continue; } // 69c523: jl 0x69c4bc
        pc = 0x69c525; continue;
      case 0x69c525:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 69c525: mov ecx, dword ptr [esp + 0x44]
        R.edi = (R.pop()) | 0; // 69c529: pop edi
        R.esi = (R.pop()) | 0; // 69c52a: pop esi
        R.ebp = (R.pop()) | 0; // 69c52b: pop ebp
        R.ebx = (R.pop()) | 0; // 69c52c: pop ebx
        /* fs */ // 69c52d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 69c534: add esp, 0x40
        return R.ret(2); // 69c537: ret 8
      default: throw new Error(`f_69ba50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
