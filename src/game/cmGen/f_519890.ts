// 0x519890 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5c6710=1tc, 669470=1t, 86a800=3tc, 86b0b0=3tc, 86b710=3tc, 86bdd0=5tc, 86c000=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_519890(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x519890;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x519890:
        R.push((R.ebx >>> 0)); // 519890: push ebx
        R.push((R.esi >>> 0)); // 519891: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 519892: mov esi, ecx
        R.push((R.edi >>> 0)); // 519894: push edi
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 519895: mov ecx, dword ptr [esp + 0x20]
        R.sub(R.m.u8(((R.ecx + 0x3a) | 0) >>> 0), 0x1, 8); // 519899: cmp byte ptr [ecx + 0x3a], 1
        if (R.zf) { pc = 0x519a7a; continue; } // 51989d: je 0x519a7a
        pc = 0x5198a3; continue;
      case 0x5198a3:
        R.eax = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 5198a3: mov eax, dword ptr [esi + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5198a6: test eax, eax
        if (!R.zf) { pc = 0x519a7a; continue; } // 5198a8: jne 0x519a7a
        pc = 0x5198ae; continue;
      case 0x5198ae:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xff, 8); // 5198ae: cmp byte ptr [esi + 0x44], 0xff
        if (!R.zf) { pc = 0x519a7a; continue; } // 5198b2: jne 0x519a7a
        pc = 0x5198b8; continue;
      case 0x5198b8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5198b8: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5198bc: cmp al, 1
        if (!R.zf) { pc = 0x519990; continue; } // 5198be: jne 0x519990
        pc = 0x5198c4; continue;
      case 0x5198c4:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5198c4: mov eax, dword ptr [esp + 0x24]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5198c8: mov edi, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 5198cc: push eax
        R.push((R.ecx >>> 0)); // 5198cd: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 5198ce: mov ecx, dword ptr [0xdd7f00]
        R.push((R.edi >>> 0)); // 5198d4: push edi
        R.call(0x86a800, { n: 3, thisEcx: true, calleeClean: true }); // 5198d5: call 0x86a800
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5198da: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0x9cf750) | 0) >>> 0)) | 0; // 5198dd: mov edx, dword ptr [0x9cf750]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5198e3: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5198e5: cmp ecx, edx
        if (R.zf) { pc = 0x519974; continue; } // 5198e7: je 0x519974
        pc = 0x5198ed; continue;
      case 0x5198ed:
        R.ecx = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 5198ed: mov ecx, dword ptr [eax + 0x5d]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5198f0: test ecx, ecx
        if (R.zf) { pc = 0x519a7a; continue; } // 5198f2: je 0x519a7a
        pc = 0x5198f8; continue;
      case 0x5198f8:
        R.ecx = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 5198f8: mov ecx, dword ptr [ecx + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5198fb: test ecx, ecx
        if (R.zf) { pc = 0x519a7a; continue; } // 5198fd: je 0x519a7a
        pc = 0x519903; continue;
      case 0x519903:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 519903: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 519905: mov ecx, dword ptr [0x9cfa10]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 51990b: cmp edx, ecx
        if (!R.zf) { pc = 0x519a7a; continue; } // 51990d: jne 0x519a7a
        pc = 0x519913; continue;
      case 0x519913:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 519913: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 519919: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 51991a: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51991f: test eax, eax
        if (!R.zf) { pc = 0x519a7a; continue; } // 519921: jne 0x519a7a
        pc = 0x519927; continue;
      case 0x519927:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 519927: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 519929: mov ecx, dword ptr [0xae2d14]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51992f: lea eax, [eax + eax*2]
        R.sub(R.m.u32(((R.ecx + R.eax * 2) | 0) >>> 0), 0xffffffff, 32); // 519932: cmp dword ptr [ecx + eax*2], -1
        if (!R.zf) { pc = 0x519a7a; continue; } // 519936: jne 0x519a7a
        pc = 0x51993c; continue;
      case 0x51993c:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 51993c: mov edx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 51993f: push edx
        R.call(0x669470, { n: 1, thisEcx: true, calleeClean: false }); // 519940: call 0x669470
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 519945: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 519948: cmp al, 0xff
        if (R.zf) { pc = 0x519a7a; continue; } // 51994a: je 0x519a7a
        pc = 0x519950; continue;
      case 0x519950:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 519950: mov eax, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 519953: push eax
        R.call(0x669470, { n: 1, thisEcx: true, calleeClean: false }); // 519954: call 0x669470
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 519959: movsx eax, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51995c: add esp, 4
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 51995f: lea ecx, [eax + eax*8]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 519962: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx * 8 + 0xb63d7e) | 0) >>> 0)) | 0; // 519965: mov edx, dword ptr [ecx*8 + 0xb63d7e]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 51996c: cmp edx, eax
        if (!R.zf) { pc = 0x519a7a; continue; } // 51996e: jne 0x519a7a
        pc = 0x519974; continue;
      case 0x519974:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 519974: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 519976: mov ecx, dword ptr [0xae2d14]
        R.edx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 51997c: mov edx, dword ptr [0x9cf6f0]
        R.edi = (R.pop()) | 0; // 519982: pop edi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 519983: lea eax, [eax + eax*2]
        R.esi = (R.pop()) | 0; // 519986: pop esi
        R.ebx = (R.pop()) | 0; // 519987: pop ebx
        R.m.w32(((R.ecx + R.eax * 2) | 0) >>> 0, (R.edx >>> 0)); // 519988: mov dword ptr [ecx + eax*2], edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51998b: xor eax, eax
        return R.ret(6); // 51998d: ret 0x18
      case 0x519990:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 519990: cmp al, 2
        if (!R.zf) { pc = 0x5199b2; continue; } // 519992: jne 0x5199b2
        pc = 0x519994; continue;
      case 0x519994:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 519994: mov eax, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 519998: push eax
        R.push((R.ecx >>> 0)); // 519999: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51999a: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 51999e: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 51999f: mov ecx, dword ptr [0xdd7f00]
        R.call(0x86b0b0, { n: 3, thisEcx: true, calleeClean: true }); // 5199a5: call 0x86b0b0
        R.edi = (R.pop()) | 0; // 5199aa: pop edi
        R.esi = (R.pop()) | 0; // 5199ab: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5199ac: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5199ae: pop ebx
        return R.ret(6); // 5199af: ret 0x18
      case 0x5199b2:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 5199b2: cmp al, 3
        if (!R.zf) { pc = 0x5199d4; continue; } // 5199b4: jne 0x5199d4
        pc = 0x5199b6; continue;
      case 0x5199b6:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5199b6: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5199ba: mov eax, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 5199be: push edx
        R.push((R.ecx >>> 0)); // 5199bf: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 5199c0: mov ecx, dword ptr [0xdd7f00]
        R.push((R.eax >>> 0)); // 5199c6: push eax
        R.call(0x86b710, { n: 3, thisEcx: true, calleeClean: true }); // 5199c7: call 0x86b710
        R.edi = (R.pop()) | 0; // 5199cc: pop edi
        R.esi = (R.pop()) | 0; // 5199cd: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5199ce: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5199d0: pop ebx
        return R.ret(6); // 5199d1: ret 0x18
      case 0x5199d4:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5199d4: test al, al
        if (!R.zf) { pc = 0x519a40; continue; } // 5199d6: jne 0x519a40
        pc = 0x5199d8; continue;
      case 0x5199d8:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5199d8: mov dx, word ptr [ecx + 0x34]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5199dc: mov bx, word ptr [esi + 0x3c]
        R.eax = (((R.edx + 0x1) | 0)) | 0; // 5199e0: lea eax, [edx + 1]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 5199e3: cmp ax, bx
        if (!R.cL) { pc = 0x519a7a; continue; } // 5199e6: jge 0x519a7a
        pc = 0x5199ec; continue;
      case 0x5199ec:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5199ec: movsx eax, ax
        R.edi = (((R.eax + R.eax * 2) | 0)) | 0; // 5199ef: lea edi, [eax + eax*2]
        R.eax = (((R.eax + R.edi * 4) | 0)) | 0; // 5199f2: lea eax, [eax + edi*4]
        R.edi = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5199f5: mov edi, dword ptr [esi + 0xa3]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edi + R.eax * 8 + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5199fb: mov di, word ptr [edi + eax*8 + 7]
        R.sub(((R.edi >>> 0) & 0xffff), 0x8c, 16); // 519a00: cmp di, 0x8c
        if (R.zf) { pc = 0x519a7a; continue; } // 519a05: je 0x519a7a
        pc = 0x519a07; continue;
      case 0x519a07:
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 519a07: movsx edx, dx
        R.eax = ((R.edx >>> 0)) | 0; // 519a0a: mov eax, edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 519a0c: mov cx, word ptr [ecx + 0x32]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 519a10: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 519a13: add eax, edx
        R.ebx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 519a15: movsx ebx, bx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 519a18: lea eax, [eax + eax*2]
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 519a1b: dec ebx
        R.edx = R.eax < 0 ? -1 : 0; // 519a1c: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 519a1d: idiv ebx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 519a1f: mov edx, dword ptr [esi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 519a22: inc al
        R.push((R.eax >>> 0)); // 519a24: push eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 519a25: mov eax, dword ptr [esp + 0x14]
        R.push((R.edi >>> 0)); // 519a29: push edi
        R.push((R.ecx >>> 0)); // 519a2a: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 519a2b: mov ecx, dword ptr [0xdd7f00]
        R.push((R.edx >>> 0)); // 519a31: push edx
        R.push((R.eax >>> 0)); // 519a32: push eax
        R.call(0x86bdd0, { n: 5, thisEcx: true, calleeClean: true }); // 519a33: call 0x86bdd0
        R.edi = (R.pop()) | 0; // 519a38: pop edi
        R.esi = (R.pop()) | 0; // 519a39: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 519a3a: xor eax, eax
        R.ebx = (R.pop()) | 0; // 519a3c: pop ebx
        return R.ret(6); // 519a3d: ret 0x18
      case 0x519a40:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 519a40: cmp al, 0xff
        if (!R.zf) { pc = 0x519a7a; continue; } // 519a42: jne 0x519a7a
        pc = 0x519a44; continue;
      case 0x519a44:
        R.edx = (((R.m.u16(((R.ecx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 519a44: movsx edx, word ptr [ecx + 0x34]
        R.eax = ((R.edx >>> 0)) | 0; // 519a48: mov eax, edx
        R.edi = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 519a4a: movsx edi, word ptr [esi + 0x3c]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 519a4e: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 519a51: add eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 519a53: lea eax, [eax + eax*2]
        R.edx = R.eax < 0 ? -1 : 0; // 519a56: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 519a57: idiv edi
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 519a59: mov dx, word ptr [ecx + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 519a5d: inc al
        R.push((R.eax >>> 0)); // 519a5f: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 519a60: mov ax, word ptr [ecx + 0x32]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 519a64: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 519a67: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 519a68: mov edx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 519a6c: push eax
        R.push((R.ecx >>> 0)); // 519a6d: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 519a6e: mov ecx, dword ptr [0xdd7f00]
        R.push((R.edx >>> 0)); // 519a74: push edx
        R.call(0x86c000, { n: 5, thisEcx: true, calleeClean: true }); // 519a75: call 0x86c000
        pc = 0x519a7a; continue;
      case 0x519a7a:
        R.edi = (R.pop()) | 0; // 519a7a: pop edi
        R.esi = (R.pop()) | 0; // 519a7b: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 519a7c: xor eax, eax
        R.ebx = (R.pop()) | 0; // 519a7e: pop ebx
        return R.ret(6); // 519a7f: ret 0x18
      default: throw new Error(`f_519890: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
