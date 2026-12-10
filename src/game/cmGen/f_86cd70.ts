// 0x86cd70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cf5a0=1tc, 53b620=1, 54a110=0t, 58e340=3tc, 5e8290=9, 68d1b0=0t, 86f5b0=2tc, 8e7a70=4tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86cd70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86cd70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x86cd70:
        R.push(0xffffffff); // 86cd70: push -1
        R.push(0x962d5b); // 86cd72: push 0x962d5b
        R.eax = (0) | 0; // 86cd77: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 86cd7d: push eax
        /* fs */ // 86cd7e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x254, 32)) | 0; // 86cd85: sub esp, 0x254
        R.push((R.ebx >>> 0)); // 86cd8b: push ebx
        R.push((R.ebp >>> 0)); // 86cd8c: push ebp
        R.push((R.esi >>> 0)); // 86cd8d: push esi
        R.push((R.edi >>> 0)); // 86cd8e: push edi
        R.edi = (R.m.u32(((R.esp + 0x274) | 0) >>> 0)) | 0; // 86cd8f: mov edi, dword ptr [esp + 0x274]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 86cd96: mov dword ptr [esp + 0x14], ecx
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 86cd9a: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 86cd9d: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 86cda0: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 86cda3: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86cda9: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 86cdac: mov eax, dword ptr [0xae23bc]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 86cdb1: lea ebx, [eax + edx*2]
        R.push((R.ebx >>> 0)); // 86cdb4: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 86cdb5: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 86cdba: mov ecx, dword ptr [0xae23b4]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 86cdc0: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86cdc2: cmp eax, ebp
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 86cdc4: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x86cdec; continue; } // 86cdc9: je 0x86cdec
        pc = 0x86cdcb; continue;
      case 0x86cdcb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86cdcb: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 86cdce: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 86cdd1: cmp dl, 5
        if (R.zf) { pc = 0x86cdec; continue; } // 86cdd4: je 0x86cdec
        pc = 0x86cdd6; continue;
      case 0x86cdd6:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 86cdd6: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 86cdd9: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 86cddc: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86cddf: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 86cde1: add eax, ecx
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 86cde3: lea edx, [eax + edx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 86cde6: mov dword ptr [esp + 0x18], edx
        pc = 0x86cdf0; continue; // 86cdea: jmp 0x86cdf0
      case 0x86cdec:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 86cdec: mov dword ptr [esp + 0x18], ebp
        pc = 0x86cdf0; continue;
      case 0x86cdf0:
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 86cdf0: mov eax, dword ptr [edi + 8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86cdf3: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 86cdf5: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 86cdf8: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86cdfb: add edx, eax
        R.esi = (((R.ecx + R.edx * 4) | 0)) | 0; // 86cdfd: lea esi, [ecx + edx*4]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86ce00: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 86ce04: mov dword ptr [esp + 0x20], esi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86ce08: call 0x54a110
        R.push(0x1); // 86ce0d: push 1
        R.push((R.ebp >>> 0)); // 86ce0f: push ebp
        R.push((R.ebp >>> 0)); // 86ce10: push ebp
        R.push(0x1); // 86ce11: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 86ce13: mov ecx, edi
        R.m.w32(((R.esp + 0x27c) | 0) >>> 0, (R.ebp >>> 0)); // 86ce15: mov dword ptr [esp + 0x27c], ebp
        R.call(0x8e7a70, { n: 4, thisEcx: true, calleeClean: true }); // 86ce1c: call 0x8e7a70
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 86ce21: cmp esi, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 86ce23: mov dword ptr [esp + 0x10], eax
        if (R.zf) { pc = 0x86d182; continue; } // 86ce27: je 0x86d182
        pc = 0x86ce2d; continue;
      case 0x86ce2d:
        R.esi = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86ce2d: mov esi, dword ptr [esi + 0xcf]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 86ce33: cmp esi, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 86ce35: mov dword ptr [esp + 0x1c], esi
        if (R.zf) { pc = 0x86d17e; continue; } // 86ce39: je 0x86d17e
        pc = 0x86ce3f; continue;
      case 0x86ce3f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86ce3f: mov al, byte ptr [edi + 0x11]
        R.push((R.eax >>> 0)); // 86ce42: push eax
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 86ce43: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86ce48: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86ce4b: test eax, eax
        if (R.zf) { pc = 0x86cf62; continue; } // 86ce4d: je 0x86cf62
        pc = 0x86ce53; continue;
      case 0x86ce53:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86ce53: mov ecx, dword ptr [esp + 0x14]
        R.push(0x1); // 86ce57: push 1
        R.push((R.esi >>> 0)); // 86ce59: push esi
        R.call(0x86f5b0, { n: 2, thisEcx: true, calleeClean: true }); // 86ce5a: call 0x86f5b0
        R.esi = ((R.eax >>> 0)) | 0; // 86ce5f: mov esi, eax
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 86ce61: cmp esi, ebp
        if (R.zf) { pc = 0x86cf5e; continue; } // 86ce63: je 0x86cf5e
        pc = 0x86ce69; continue;
      case 0x86ce69:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86ce69: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 86ce6d: mov eax, dword ptr [esi + 0x18]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 86ce70: cmp ecx, eax
        if (R.cLE) { pc = 0x86ced2; continue; } // 86ce72: jle 0x86ced2
        pc = 0x86ce74; continue;
      case 0x86ce74:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86ce74: mov edx, dword ptr [ebx]
        R.push(0xae2c90); // 86ce76: push 0xae2c90
        R.m.w32(((R.esi) | 0) >>> 0, (R.edx >>> 0)); // 86ce7b: mov dword ptr [esi], edx
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 86ce7d: mov eax, dword ptr [ebx + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 86ce80: mov ecx, dword ptr [eax + 0x33]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 86ce83: mov dword ptr [esi + 4], ecx
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 86ce86: mov edx, dword ptr [ebx + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 86ce89: mov eax, dword ptr [edx + 0x33]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 86ce8c: mov dword ptr [esi + 8], eax
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 86ce8f: mov ecx, dword ptr [ebx + 0xc]
        R.eax = (((R.esp + 0x60) | 0)) | 0; // 86ce92: lea eax, [esp + 0x60]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 86ce96: mov edx, dword ptr [ecx + 0x33]
        R.push((R.eax >>> 0)); // 86ce99: push eax
        R.ecx = (((R.esi + 0x10) | 0)) | 0; // 86ce9a: lea ecx, [esi + 0x10]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 86ce9d: mov dword ptr [esi + 0xc], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86cea0: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86cea5: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86cea9: mov eax, dword ptr [esp + 0x18]
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 86cead: mov dword ptr [esi + 0x18], ecx
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86ceb0: mov edx, dword ptr [edi + 4]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 86ceb3: cmp edx, ebp
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86ceb5: setne dl
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86ceb8: cmp eax, ebp
        R.m.w8(((R.esi + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 86ceba: mov byte ptr [esi + 0x1c], dl
        if (R.zf) { pc = 0x86cec3; continue; } // 86cebd: je 0x86cec3
        pc = 0x86cebf; continue;
      case 0x86cebf:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86cebf: mov eax, dword ptr [eax]
        pc = 0x86cec6; continue; // 86cec1: jmp 0x86cec6
      case 0x86cec3:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 86cec3: or eax, 0xffffffff
        pc = 0x86cec6; continue;
      case 0x86cec6:
        R.m.w32(((R.esi + 0x1d) | 0) >>> 0, (R.eax >>> 0)); // 86cec6: mov dword ptr [esi + 0x1d], eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 86cec9: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86cecd: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x21) | 0) >>> 0, (R.ecx >>> 0)); // 86cecf: mov dword ptr [esi + 0x21], ecx
        pc = 0x86ced2; continue;
      case 0x86ced2:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86ced2: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0xa4) | 0) >>> 0)) | 0; // 86ced6: mov ecx, dword ptr [esi + 0xa4]
        R.m.w16(((R.esi + 0xa0) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0xa0) | 0) >>> 0), 1, 16)); // 86cedc: inc word ptr [esi + 0xa0]
        R.edx = R.eax < 0 ? -1 : 0; // 86cee3: cdq 
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86cee4: add ecx, eax
        R.m.w32(((R.esi + 0xa4) | 0) >>> 0, (R.ecx >>> 0)); // 86cee6: mov dword ptr [esi + 0xa4], ecx
        R.eax = (R.m.u32(((R.esi + 0xa8) | 0) >>> 0)) | 0; // 86ceec: mov eax, dword ptr [esi + 0xa8]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 86cef2: adc eax, edx
        R.m.w32(((R.esi + 0xa8) | 0) >>> 0, (R.eax >>> 0)); // 86cef4: mov dword ptr [esi + 0xa8], eax
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86cefa: mov eax, dword ptr [edi + 4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86cefd: cmp eax, ebp
        if (R.zf) { pc = 0x86cf5e; continue; } // 86ceff: je 0x86cf5e
        pc = 0x86cf01; continue;
      case 0x86cf01:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86cf01: mov dx, word ptr [eax]
        R.m.w16(((R.esi + 0xa2) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0xa2) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 86cf04: add word ptr [esi + 0xa2], dx
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86cf0b: mov eax, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 86cf0e: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 86cf11: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86cf14: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 86cf17: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86cf1c: cmp eax, ebp
        if (R.zf) { pc = 0x86cf5e; continue; } // 86cf1e: je 0x86cf5e
        pc = 0x86cf20; continue;
      case 0x86cf20:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86cf20: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 86cf22: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86cf28: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 86cf2b: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86cf2e: lea eax, [eax + eax*4]
        R.eax = (R.m.u32(((R.ecx + R.eax * 2 + 0x52) | 0) >>> 0)) | 0; // 86cf31: mov eax, dword ptr [ecx + eax*2 + 0x52]
        R.ecx = (R.m.u32(((R.esi + 0xac) | 0) >>> 0)) | 0; // 86cf35: mov ecx, dword ptr [esi + 0xac]
        R.edx = R.eax < 0 ? -1 : 0; // 86cf3b: cdq 
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86cf3c: add ecx, eax
        R.m.w32(((R.esi + 0xac) | 0) >>> 0, (R.ecx >>> 0)); // 86cf3e: mov dword ptr [esi + 0xac], ecx
        R.eax = (R.m.u32(((R.esi + 0xb0) | 0) >>> 0)) | 0; // 86cf44: mov eax, dword ptr [esi + 0xb0]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 86cf4a: adc eax, edx
        R.m.w32(((R.esi + 0xb0) | 0) >>> 0, (R.eax >>> 0)); // 86cf4c: mov dword ptr [esi + 0xb0], eax
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86cf52: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 86cf55: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86cf5a: cmp eax, ebp
        if (!R.zf) { pc = 0x86cf20; continue; } // 86cf5c: jne 0x86cf20
        pc = 0x86cf5e; continue;
      case 0x86cf5e:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 86cf5e: mov esi, dword ptr [esp + 0x1c]
        pc = 0x86cf62; continue;
      case 0x86cf62:
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 86cf62: lea edx, [esp + 0x5c]
        R.push(0xae2c90); // 86cf66: push 0xae2c90
        R.push((R.edx >>> 0)); // 86cf6b: push edx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 86cf6c: lea ecx, [esp + 0x2c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86cf70: call 0x417c10
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x64); // 86cf75: mov byte ptr [esp + 0x30], 0x64
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 86cf7a: mov eax, dword ptr [esi + 0x39]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86cf7d: cmp eax, ebp
        if (R.zf) { pc = 0x86cf89; continue; } // 86cf7f: je 0x86cf89
        pc = 0x86cf81; continue;
      case 0x86cf81:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86cf81: mov eax, dword ptr [eax]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 86cf83: mov dword ptr [esp + 0x2c], eax
        pc = 0x86cf91; continue; // 86cf87: jmp 0x86cf91
      case 0x86cf89:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xffffffff); // 86cf89: mov dword ptr [esp + 0x2c], 0xffffffff
        pc = 0x86cf91; continue;
      case 0x86cf91:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86cf91: mov ecx, dword ptr [ebx]
        R.m.w32(((R.esp + 0x31) | 0) >>> 0, (R.ecx >>> 0)); // 86cf93: mov dword ptr [esp + 0x31], ecx
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 86cf97: mov edx, dword ptr [ebx + 4]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 86cf9a: mov eax, dword ptr [edx + 0x33]
        R.m.w32(((R.esp + 0x35) | 0) >>> 0, (R.eax >>> 0)); // 86cf9d: mov dword ptr [esp + 0x35], eax
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 86cfa1: mov ecx, dword ptr [ebx + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 86cfa4: mov edx, dword ptr [ecx + 0x33]
        R.m.w32(((R.esp + 0x39) | 0) >>> 0, (R.edx >>> 0)); // 86cfa7: mov dword ptr [esp + 0x39], edx
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 86cfab: mov eax, dword ptr [ebx + 0xc]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86cfae: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 86cfb2: mov ecx, dword ptr [eax + 0x33]
        R.m.w32(((R.esp + 0x41) | 0) >>> 0, (R.edx >>> 0)); // 86cfb5: mov dword ptr [esp + 0x41], edx
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86cfb9: mov edx, dword ptr [edi + 4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86cfbc: xor eax, eax
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 86cfbe: cmp edx, ebp
        R.m.w32(((R.esp + 0x3d) | 0) >>> 0, (R.ecx >>> 0)); // 86cfc0: mov dword ptr [esp + 0x3d], ecx
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86cfc4: setne al
        R.m.w32(((R.esp + 0x45) | 0) >>> 0, (R.eax >>> 0)); // 86cfc7: mov dword ptr [esp + 0x45], eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86cfcb: mov eax, dword ptr [esp + 0x18]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86cfcf: cmp eax, ebp
        if (R.zf) { pc = 0x86cfdb; continue; } // 86cfd1: je 0x86cfdb
        pc = 0x86cfd3; continue;
      case 0x86cfd3:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86cfd3: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x49) | 0) >>> 0, (R.ecx >>> 0)); // 86cfd5: mov dword ptr [esp + 0x49], ecx
        pc = 0x86cfe3; continue; // 86cfd9: jmp 0x86cfe3
      case 0x86cfdb:
        R.m.w32(((R.esp + 0x49) | 0) >>> 0, 0xffffffff); // 86cfdb: mov dword ptr [esp + 0x49], 0xffffffff
        pc = 0x86cfe3; continue;
      case 0x86cfe3:
        R.edx = (((R.m.u8(((R.edi + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 86cfe3: movsx edx, byte ptr [edi + 0x11]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 86cfe7: lea eax, [esp + 0x24]
        R.m.w32(((R.esp + 0x4d) | 0) >>> 0, (R.edx >>> 0)); // 86cfeb: mov dword ptr [esp + 0x4d], edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86cfef: test eax, eax
        if (R.zf) { pc = 0x86d012; continue; } // 86cff1: je 0x86d012
        pc = 0x86cff3; continue;
      case 0x86cff3:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86cff3: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86cff7: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 86cff9: mov eax, dword ptr [ecx + 0xc]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86cffc: mov ecx, dword ptr [ecx]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86cffe: lea eax, [eax + edx*8]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86d001: lea edx, [esp + 0x24]
        R.push((R.edx >>> 0)); // 86d005: push edx
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86d006: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86d009: push edx
        R.push((R.eax >>> 0)); // 86d00a: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86d00b: call 0x58e340
        pc = 0x86d06e; continue; // 86d010: jmp 0x86d06e
      case 0x86d012:
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 86d012: lea eax, [esp + 0x64]
        R.ecx = (((R.esp + 0x164) | 0)) | 0; // 86d016: lea ecx, [esp + 0x164]
        R.push((R.eax >>> 0)); // 86d01d: push eax
        R.push((R.ecx >>> 0)); // 86d01e: push ecx
        R.push((R.ebp >>> 0)); // 86d01f: push ebp
        R.push((R.ebp >>> 0)); // 86d020: push ebp
        R.push(0xa83b78); // 86d021: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86d026: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86d02b: add esp, 0x14
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 86d02e: lea edx, [esp + 0x64]
        R.eax = (((R.esp + 0x164) | 0)) | 0; // 86d032: lea eax, [esp + 0x164]
        R.push(0x1010); // 86d039: push 0x1010
        R.push((R.edx >>> 0)); // 86d03e: push edx
        R.push((R.eax >>> 0)); // 86d03f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86d040: call 0x90d130
        R.push((R.eax >>> 0)); // 86d045: push eax
        R.push(0x9870e8); // 86d046: push 0x9870e8
        R.push(0xae24d0); // 86d04b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86d050: call 0x944c9f
        R.push((R.ebp >>> 0)); // 86d055: push ebp
        R.push(0xae24d0); // 86d056: push 0xae24d0
        R.push(0x9870e0); // 86d05b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86d060: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86d065: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 86d068: mov dword ptr [0xb67a34], ebp
        pc = 0x86d06e; continue;
      case 0x86d06e:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d06e: mov eax, dword ptr [edi + 4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d071: cmp eax, ebp
        if (R.zf) { pc = 0x86d17e; continue; } // 86d073: je 0x86d17e
        pc = 0x86d079; continue;
      case 0x86d079:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 86d079: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 86d07c: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d07f: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 86d082: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d087: cmp eax, ebp
        if (R.zf) { pc = 0x86d17e; continue; } // 86d089: je 0x86d17e
        pc = 0x86d08f; continue;
      case 0x86d08f:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86d08f: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 86d091: mov ecx, dword ptr [0xae23bc]
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x65); // 86d097: mov byte ptr [esp + 0x30], 0x65
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86d09c: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 86d09f: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86d0a2: lea eax, [eax + eax*4]
        R.edx = (R.m.u32(((R.ecx + R.eax * 2) | 0) >>> 0)) | 0; // 86d0a5: mov edx, dword ptr [ecx + eax*2]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 86d0a8: lea eax, [ecx + eax*2]
        R.m.w32(((R.esp + 0x31) | 0) >>> 0, (R.edx >>> 0)); // 86d0ab: mov dword ptr [esp + 0x31], edx
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 86d0af: mov ecx, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 86d0b2: mov edx, dword ptr [ecx + 0x33]
        R.m.w32(((R.esp + 0x35) | 0) >>> 0, (R.edx >>> 0)); // 86d0b5: mov dword ptr [esp + 0x35], edx
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 86d0b9: mov ecx, dword ptr [eax + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 86d0bc: mov edx, dword ptr [ecx + 0x33]
        R.m.w32(((R.esp + 0x39) | 0) >>> 0, (R.edx >>> 0)); // 86d0bf: mov dword ptr [esp + 0x39], edx
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 86d0c3: mov eax, dword ptr [eax + 0xc]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86d0c6: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 86d0ca: mov ecx, dword ptr [eax + 0x33]
        R.m.w32(((R.esp + 0x41) | 0) >>> 0, (R.ebp >>> 0)); // 86d0cd: mov dword ptr [esp + 0x41], ebp
        R.m.w32(((R.esp + 0x3d) | 0) >>> 0, (R.ecx >>> 0)); // 86d0d1: mov dword ptr [esp + 0x3d], ecx
        R.m.w32(((R.esp + 0x45) | 0) >>> 0, 0x1); // 86d0d5: mov dword ptr [esp + 0x45], 1
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 86d0dd: mov eax, dword ptr [edx]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86d0df: lea edx, [esp + 0x24]
        R.ecx = (((R.m.u8(((R.edi + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 86d0e3: movsx ecx, byte ptr [edi + 0x11]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 86d0e7: test edx, edx
        R.m.w32(((R.esp + 0x49) | 0) >>> 0, (R.eax >>> 0)); // 86d0e9: mov dword ptr [esp + 0x49], eax
        R.m.w32(((R.esp + 0x4d) | 0) >>> 0, (R.ecx >>> 0)); // 86d0ed: mov dword ptr [esp + 0x4d], ecx
        if (R.zf) { pc = 0x86d112; continue; } // 86d0f1: je 0x86d112
        pc = 0x86d0f3; continue;
      case 0x86d0f3:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86d0f3: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86d0f7: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 86d0f9: mov edx, dword ptr [ecx + 0xc]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86d0fc: mov ecx, dword ptr [ecx]
        R.eax = (((R.edx + R.eax * 8) | 0)) | 0; // 86d0fe: lea eax, [edx + eax*8]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86d101: lea edx, [esp + 0x24]
        R.push((R.edx >>> 0)); // 86d105: push edx
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86d106: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86d109: push edx
        R.push((R.eax >>> 0)); // 86d10a: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86d10b: call 0x58e340
        pc = 0x86d16e; continue; // 86d110: jmp 0x86d16e
      case 0x86d112:
        R.eax = (((R.esp + 0x164) | 0)) | 0; // 86d112: lea eax, [esp + 0x164]
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 86d119: lea ecx, [esp + 0x64]
        R.push((R.eax >>> 0)); // 86d11d: push eax
        R.push((R.ecx >>> 0)); // 86d11e: push ecx
        R.push((R.ebp >>> 0)); // 86d11f: push ebp
        R.push((R.ebp >>> 0)); // 86d120: push ebp
        R.push(0xa83b78); // 86d121: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86d126: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86d12b: add esp, 0x14
        R.edx = (((R.esp + 0x164) | 0)) | 0; // 86d12e: lea edx, [esp + 0x164]
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 86d135: lea eax, [esp + 0x64]
        R.push(0x1010); // 86d139: push 0x1010
        R.push((R.edx >>> 0)); // 86d13e: push edx
        R.push((R.eax >>> 0)); // 86d13f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86d140: call 0x90d130
        R.push((R.eax >>> 0)); // 86d145: push eax
        R.push(0x9870e8); // 86d146: push 0x9870e8
        R.push(0xae24d0); // 86d14b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86d150: call 0x944c9f
        R.push((R.ebp >>> 0)); // 86d155: push ebp
        R.push(0xae24d0); // 86d156: push 0xae24d0
        R.push(0x9870e0); // 86d15b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86d160: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86d165: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 86d168: mov dword ptr [0xb67a34], ebp
        pc = 0x86d16e; continue;
      case 0x86d16e:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d16e: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 86d171: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d176: cmp eax, ebp
        if (!R.zf) { pc = 0x86d08f; continue; } // 86d178: jne 0x86d08f
        pc = 0x86d17e; continue;
      case 0x86d17e:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 86d17e: mov esi, dword ptr [esp + 0x20]
        pc = 0x86d182; continue;
      case 0x86d182:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86d182: mov eax, dword ptr [esp + 0x18]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d186: cmp eax, ebp
        if (R.zf) { pc = 0x86d4e3; continue; } // 86d188: je 0x86d4e3
        pc = 0x86d18e; continue;
      case 0x86d18e:
        R.eax = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 86d18e: mov eax, dword ptr [eax + 0xcf]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d194: cmp eax, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 86d196: mov dword ptr [esp + 0x1c], eax
        if (R.zf) { pc = 0x86d4e3; continue; } // 86d19a: je 0x86d4e3
        pc = 0x86d1a0; continue;
      case 0x86d1a0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86d1a0: mov cl, byte ptr [ebx + 0x3d]
        R.push((R.ecx >>> 0)); // 86d1a3: push ecx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 86d1a4: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86d1a9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86d1ac: test eax, eax
        if (R.zf) { pc = 0x86d2c7; continue; } // 86d1ae: je 0x86d2c7
        pc = 0x86d1b4; continue;
      case 0x86d1b4:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 86d1b4: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86d1b8: mov ecx, dword ptr [esp + 0x14]
        R.push(0x1); // 86d1bc: push 1
        R.push((R.edx >>> 0)); // 86d1be: push edx
        R.call(0x86f5b0, { n: 2, thisEcx: true, calleeClean: true }); // 86d1bf: call 0x86f5b0
        R.esi = ((R.eax >>> 0)) | 0; // 86d1c4: mov esi, eax
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 86d1c6: cmp esi, ebp
        if (R.zf) { pc = 0x86d2c3; continue; } // 86d1c8: je 0x86d2c3
        pc = 0x86d1ce; continue;
      case 0x86d1ce:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86d1ce: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0x3d) | 0) >>> 0)) | 0; // 86d1d2: mov ecx, dword ptr [esi + 0x3d]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 86d1d5: cmp eax, ecx
        if (R.cLE) { pc = 0x86d238; continue; } // 86d1d7: jle 0x86d238
        pc = 0x86d1d9; continue;
      case 0x86d1d9:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86d1d9: mov ecx, dword ptr [ebx]
        R.push(0xae2c90); // 86d1db: push 0xae2c90
        R.m.w32(((R.esi + 0x25) | 0) >>> 0, (R.ecx >>> 0)); // 86d1e0: mov dword ptr [esi + 0x25], ecx
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 86d1e3: mov edx, dword ptr [ebx + 4]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 86d1e6: mov eax, dword ptr [edx + 0x33]
        R.m.w32(((R.esi + 0x29) | 0) >>> 0, (R.eax >>> 0)); // 86d1e9: mov dword ptr [esi + 0x29], eax
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 86d1ec: mov ecx, dword ptr [ebx + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 86d1ef: mov edx, dword ptr [ecx + 0x33]
        R.m.w32(((R.esi + 0x2d) | 0) >>> 0, (R.edx >>> 0)); // 86d1f2: mov dword ptr [esi + 0x2d], edx
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 86d1f5: mov eax, dword ptr [ebx + 0xc]
        R.edx = (((R.esp + 0x60) | 0)) | 0; // 86d1f8: lea edx, [esp + 0x60]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 86d1fc: mov ecx, dword ptr [eax + 0x33]
        R.push((R.edx >>> 0)); // 86d1ff: push edx
        R.m.w32(((R.esi + 0x31) | 0) >>> 0, (R.ecx >>> 0)); // 86d200: mov dword ptr [esi + 0x31], ecx
        R.ecx = (((R.esi + 0x35) | 0)) | 0; // 86d203: lea ecx, [esi + 0x35]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86d206: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86d20b: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.esi + 0x3d) | 0) >>> 0, (R.eax >>> 0)); // 86d20f: mov dword ptr [esi + 0x3d], eax
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d212: mov edx, dword ptr [edi + 4]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 86d215: cmp edx, ebp
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86d217: mov edx, dword ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86d21b: setne cl
        R.m.w8(((R.esi + 0x41) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 86d21e: mov byte ptr [esi + 0x41], cl
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 86d221: mov eax, dword ptr [edx]
        R.m.w32(((R.esi + 0x42) | 0) >>> 0, (R.eax >>> 0)); // 86d223: mov dword ptr [esi + 0x42], eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 86d226: mov eax, dword ptr [esp + 0x20]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d22a: cmp eax, ebp
        if (R.zf) { pc = 0x86d232; continue; } // 86d22c: je 0x86d232
        pc = 0x86d22e; continue;
      case 0x86d22e:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86d22e: mov eax, dword ptr [eax]
        pc = 0x86d235; continue; // 86d230: jmp 0x86d235
      case 0x86d232:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 86d232: or eax, 0xffffffff
        pc = 0x86d235; continue;
      case 0x86d235:
        R.m.w32(((R.esi + 0x46) | 0) >>> 0, (R.eax >>> 0)); // 86d235: mov dword ptr [esi + 0x46], eax
        pc = 0x86d238; continue;
      case 0x86d238:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86d238: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0xac) | 0) >>> 0)) | 0; // 86d23c: mov ecx, dword ptr [esi + 0xac]
        R.m.w16(((R.esi + 0xa2) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0xa2) | 0) >>> 0), 1, 16)); // 86d242: inc word ptr [esi + 0xa2]
        R.edx = R.eax < 0 ? -1 : 0; // 86d249: cdq 
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86d24a: add ecx, eax
        R.m.w32(((R.esi + 0xac) | 0) >>> 0, (R.ecx >>> 0)); // 86d24c: mov dword ptr [esi + 0xac], ecx
        R.eax = (R.m.u32(((R.esi + 0xb0) | 0) >>> 0)) | 0; // 86d252: mov eax, dword ptr [esi + 0xb0]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 86d258: adc eax, edx
        R.m.w32(((R.esi + 0xb0) | 0) >>> 0, (R.eax >>> 0)); // 86d25a: mov dword ptr [esi + 0xb0], eax
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d260: mov eax, dword ptr [edi + 4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d263: cmp eax, ebp
        if (R.zf) { pc = 0x86d2c3; continue; } // 86d265: je 0x86d2c3
        pc = 0x86d267; continue;
      case 0x86d267:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86d267: mov cx, word ptr [eax]
        R.m.w16(((R.esi + 0xa0) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0xa0) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 86d26a: add word ptr [esi + 0xa0], cx
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d271: mov eax, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 86d274: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 86d277: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d27a: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 86d27d: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d282: cmp eax, ebp
        if (R.zf) { pc = 0x86d2c3; continue; } // 86d284: je 0x86d2c3
        pc = 0x86d286; continue;
      case 0x86d286:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86d286: mov eax, dword ptr [eax]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 86d288: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 86d28b: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0xa4) | 0) >>> 0)) | 0; // 86d28e: mov ecx, dword ptr [esi + 0xa4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86d294: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 86d297: mov eax, dword ptr [0xae23bc]
        R.eax = (R.m.u32(((R.eax + R.edx * 2 + 0x52) | 0) >>> 0)) | 0; // 86d29c: mov eax, dword ptr [eax + edx*2 + 0x52]
        R.edx = R.eax < 0 ? -1 : 0; // 86d2a0: cdq 
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86d2a1: add ecx, eax
        R.m.w32(((R.esi + 0xa4) | 0) >>> 0, (R.ecx >>> 0)); // 86d2a3: mov dword ptr [esi + 0xa4], ecx
        R.eax = (R.m.u32(((R.esi + 0xa8) | 0) >>> 0)) | 0; // 86d2a9: mov eax, dword ptr [esi + 0xa8]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 86d2af: adc eax, edx
        R.m.w32(((R.esi + 0xa8) | 0) >>> 0, (R.eax >>> 0)); // 86d2b1: mov dword ptr [esi + 0xa8], eax
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d2b7: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 86d2ba: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d2bf: cmp eax, ebp
        if (!R.zf) { pc = 0x86d286; continue; } // 86d2c1: jne 0x86d286
        pc = 0x86d2c3; continue;
      case 0x86d2c3:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 86d2c3: mov esi, dword ptr [esp + 0x20]
        pc = 0x86d2c7; continue;
      case 0x86d2c7:
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 86d2c7: lea ecx, [esp + 0x5c]
        R.push(0xae2c90); // 86d2cb: push 0xae2c90
        R.push((R.ecx >>> 0)); // 86d2d0: push ecx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 86d2d1: lea ecx, [esp + 0x2c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86d2d5: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 86d2da: mov ecx, dword ptr [esp + 0x1c]
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x65); // 86d2de: mov byte ptr [esp + 0x30], 0x65
        R.eax = (R.m.u32(((R.ecx + 0x39) | 0) >>> 0)) | 0; // 86d2e3: mov eax, dword ptr [ecx + 0x39]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d2e6: cmp eax, ebp
        if (R.zf) { pc = 0x86d2f2; continue; } // 86d2e8: je 0x86d2f2
        pc = 0x86d2ea; continue;
      case 0x86d2ea:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86d2ea: mov edx, dword ptr [eax]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 86d2ec: mov dword ptr [esp + 0x2c], edx
        pc = 0x86d2fa; continue; // 86d2f0: jmp 0x86d2fa
      case 0x86d2f2:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xffffffff); // 86d2f2: mov dword ptr [esp + 0x2c], 0xffffffff
        pc = 0x86d2fa; continue;
      case 0x86d2fa:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86d2fa: mov eax, dword ptr [ebx]
        R.m.w32(((R.esp + 0x31) | 0) >>> 0, (R.eax >>> 0)); // 86d2fc: mov dword ptr [esp + 0x31], eax
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 86d300: mov edx, dword ptr [ebx + 4]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 86d303: mov eax, dword ptr [edx + 0x33]
        R.m.w32(((R.esp + 0x35) | 0) >>> 0, (R.eax >>> 0)); // 86d306: mov dword ptr [esp + 0x35], eax
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 86d30a: mov edx, dword ptr [ebx + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 86d30d: mov eax, dword ptr [edx + 0x33]
        R.m.w32(((R.esp + 0x39) | 0) >>> 0, (R.eax >>> 0)); // 86d310: mov dword ptr [esp + 0x39], eax
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 86d314: mov edx, dword ptr [ebx + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 86d317: mov eax, dword ptr [edx + 0x33]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86d31a: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x41) | 0) >>> 0, (R.edx >>> 0)); // 86d31e: mov dword ptr [esp + 0x41], edx
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d322: mov edx, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0x3d) | 0) >>> 0, (R.eax >>> 0)); // 86d325: mov dword ptr [esp + 0x3d], eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86d329: xor eax, eax
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 86d32b: cmp edx, ebp
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86d32d: setne al
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 86d330: cmp esi, ebp
        R.m.w32(((R.esp + 0x45) | 0) >>> 0, (R.eax >>> 0)); // 86d332: mov dword ptr [esp + 0x45], eax
        if (R.zf) { pc = 0x86d340; continue; } // 86d336: je 0x86d340
        pc = 0x86d338; continue;
      case 0x86d338:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86d338: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x49) | 0) >>> 0, (R.edx >>> 0)); // 86d33a: mov dword ptr [esp + 0x49], edx
        pc = 0x86d348; continue; // 86d33e: jmp 0x86d348
      case 0x86d340:
        R.m.w32(((R.esp + 0x49) | 0) >>> 0, 0xffffffff); // 86d340: mov dword ptr [esp + 0x49], 0xffffffff
        pc = 0x86d348; continue;
      case 0x86d348:
        R.eax = (((R.m.u8(((R.edi + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 86d348: movsx eax, byte ptr [edi + 0x11]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86d34c: lea edx, [esp + 0x24]
        R.m.w32(((R.esp + 0x4d) | 0) >>> 0, (R.eax >>> 0)); // 86d350: mov dword ptr [esp + 0x4d], eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 86d354: test edx, edx
        if (R.zf) { pc = 0x86d377; continue; } // 86d356: je 0x86d377
        pc = 0x86d358; continue;
      case 0x86d358:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86d358: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86d35a: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 86d35e: mov edx, dword ptr [ecx + 0xc]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86d361: mov ecx, dword ptr [ecx]
        R.eax = (((R.edx + R.eax * 8) | 0)) | 0; // 86d363: lea eax, [edx + eax*8]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86d366: lea edx, [esp + 0x24]
        R.push((R.edx >>> 0)); // 86d36a: push edx
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86d36b: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86d36e: push edx
        R.push((R.eax >>> 0)); // 86d36f: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86d370: call 0x58e340
        pc = 0x86d3d3; continue; // 86d375: jmp 0x86d3d3
      case 0x86d377:
        R.eax = (((R.esp + 0x164) | 0)) | 0; // 86d377: lea eax, [esp + 0x164]
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 86d37e: lea ecx, [esp + 0x64]
        R.push((R.eax >>> 0)); // 86d382: push eax
        R.push((R.ecx >>> 0)); // 86d383: push ecx
        R.push((R.ebp >>> 0)); // 86d384: push ebp
        R.push((R.ebp >>> 0)); // 86d385: push ebp
        R.push(0xa83b78); // 86d386: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86d38b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86d390: add esp, 0x14
        R.edx = (((R.esp + 0x164) | 0)) | 0; // 86d393: lea edx, [esp + 0x164]
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 86d39a: lea eax, [esp + 0x64]
        R.push(0x1010); // 86d39e: push 0x1010
        R.push((R.edx >>> 0)); // 86d3a3: push edx
        R.push((R.eax >>> 0)); // 86d3a4: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86d3a5: call 0x90d130
        R.push((R.eax >>> 0)); // 86d3aa: push eax
        R.push(0x9870e8); // 86d3ab: push 0x9870e8
        R.push(0xae24d0); // 86d3b0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86d3b5: call 0x944c9f
        R.push((R.ebp >>> 0)); // 86d3ba: push ebp
        R.push(0xae24d0); // 86d3bb: push 0xae24d0
        R.push(0x9870e0); // 86d3c0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86d3c5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86d3ca: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 86d3cd: mov dword ptr [0xb67a34], ebp
        pc = 0x86d3d3; continue;
      case 0x86d3d3:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d3d3: mov eax, dword ptr [edi + 4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d3d6: cmp eax, ebp
        if (R.zf) { pc = 0x86d4e3; continue; } // 86d3d8: je 0x86d4e3
        pc = 0x86d3de; continue;
      case 0x86d3de:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 86d3de: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 86d3e1: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d3e4: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 86d3e7: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d3ec: cmp eax, ebp
        if (R.zf) { pc = 0x86d4e3; continue; } // 86d3ee: je 0x86d4e3
        pc = 0x86d3f4; continue;
      case 0x86d3f4:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86d3f4: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 86d3f6: mov ecx, dword ptr [0xae23bc]
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x64); // 86d3fc: mov byte ptr [esp + 0x30], 0x64
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86d401: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 86d404: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86d407: lea eax, [eax + eax*4]
        R.edx = (R.m.u32(((R.ecx + R.eax * 2) | 0) >>> 0)) | 0; // 86d40a: mov edx, dword ptr [ecx + eax*2]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 86d40d: lea eax, [ecx + eax*2]
        R.m.w32(((R.esp + 0x31) | 0) >>> 0, (R.edx >>> 0)); // 86d410: mov dword ptr [esp + 0x31], edx
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 86d414: mov ecx, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 86d417: mov edx, dword ptr [ecx + 0x33]
        R.m.w32(((R.esp + 0x35) | 0) >>> 0, (R.edx >>> 0)); // 86d41a: mov dword ptr [esp + 0x35], edx
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 86d41e: mov ecx, dword ptr [eax + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 86d421: mov edx, dword ptr [ecx + 0x33]
        R.m.w32(((R.esp + 0x39) | 0) >>> 0, (R.edx >>> 0)); // 86d424: mov dword ptr [esp + 0x39], edx
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 86d428: mov eax, dword ptr [eax + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 86d42b: mov ecx, dword ptr [eax + 0x33]
        R.m.w32(((R.esp + 0x41) | 0) >>> 0, (R.ebp >>> 0)); // 86d42e: mov dword ptr [esp + 0x41], ebp
        R.m.w32(((R.esp + 0x3d) | 0) >>> 0, (R.ecx >>> 0)); // 86d432: mov dword ptr [esp + 0x3d], ecx
        R.m.w32(((R.esp + 0x45) | 0) >>> 0, 0x1); // 86d436: mov dword ptr [esp + 0x45], 1
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86d43e: mov edx, dword ptr [esi]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 86d440: lea eax, [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86d444: test eax, eax
        R.m.w32(((R.esp + 0x49) | 0) >>> 0, (R.edx >>> 0)); // 86d446: mov dword ptr [esp + 0x49], edx
        R.m.w32(((R.esp + 0x4d) | 0) >>> 0, 0xb); // 86d44a: mov dword ptr [esp + 0x4d], 0xb
        if (R.zf) { pc = 0x86d477; continue; } // 86d452: je 0x86d477
        pc = 0x86d454; continue;
      case 0x86d454:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 86d454: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86d458: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86d45a: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 86d45e: mov eax, dword ptr [ecx + 0xc]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86d461: mov ecx, dword ptr [ecx]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86d463: lea eax, [eax + edx*8]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86d466: lea edx, [esp + 0x24]
        R.push((R.edx >>> 0)); // 86d46a: push edx
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86d46b: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86d46e: push edx
        R.push((R.eax >>> 0)); // 86d46f: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86d470: call 0x58e340
        pc = 0x86d4d3; continue; // 86d475: jmp 0x86d4d3
      case 0x86d477:
        R.eax = (((R.esp + 0x164) | 0)) | 0; // 86d477: lea eax, [esp + 0x164]
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 86d47e: lea ecx, [esp + 0x64]
        R.push((R.eax >>> 0)); // 86d482: push eax
        R.push((R.ecx >>> 0)); // 86d483: push ecx
        R.push((R.ebp >>> 0)); // 86d484: push ebp
        R.push((R.ebp >>> 0)); // 86d485: push ebp
        R.push(0xa83b78); // 86d486: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86d48b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86d490: add esp, 0x14
        R.edx = (((R.esp + 0x164) | 0)) | 0; // 86d493: lea edx, [esp + 0x164]
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 86d49a: lea eax, [esp + 0x64]
        R.push(0x1010); // 86d49e: push 0x1010
        R.push((R.edx >>> 0)); // 86d4a3: push edx
        R.push((R.eax >>> 0)); // 86d4a4: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86d4a5: call 0x90d130
        R.push((R.eax >>> 0)); // 86d4aa: push eax
        R.push(0x9870e8); // 86d4ab: push 0x9870e8
        R.push(0xae24d0); // 86d4b0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86d4b5: call 0x944c9f
        R.push((R.ebp >>> 0)); // 86d4ba: push ebp
        R.push(0xae24d0); // 86d4bb: push 0xae24d0
        R.push(0x9870e0); // 86d4c0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86d4c5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86d4ca: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 86d4cd: mov dword ptr [0xb67a34], ebp
        pc = 0x86d4d3; continue;
      case 0x86d4d3:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d4d3: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 86d4d6: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d4db: cmp eax, ebp
        if (!R.zf) { pc = 0x86d3f4; continue; } // 86d4dd: jne 0x86d3f4
        pc = 0x86d4e3; continue;
      case 0x86d4e3:
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 86d4e3: lea ecx, [esp + 0x5c]
        R.push(0xae2c90); // 86d4e7: push 0xae2c90
        R.push((R.ecx >>> 0)); // 86d4ec: push ecx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 86d4ed: lea ecx, [esp + 0x2c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86d4f1: call 0x417c10
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x66); // 86d4f6: mov byte ptr [esp + 0x30], 0x66
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 86d4fb: mov eax, dword ptr [ebx + 0x39]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d4fe: cmp eax, ebp
        if (R.zf) { pc = 0x86d50a; continue; } // 86d500: je 0x86d50a
        pc = 0x86d502; continue;
      case 0x86d502:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86d502: mov edx, dword ptr [eax]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 86d504: mov dword ptr [esp + 0x2c], edx
        pc = 0x86d512; continue; // 86d508: jmp 0x86d512
      case 0x86d50a:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xffffffff); // 86d50a: mov dword ptr [esp + 0x2c], 0xffffffff
        pc = 0x86d512; continue;
      case 0x86d512:
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 86d512: cmp esi, ebp
        if (R.zf) { pc = 0x86d51e; continue; } // 86d514: je 0x86d51e
        pc = 0x86d516; continue;
      case 0x86d516:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86d516: mov eax, dword ptr [esi]
        R.m.w32(((R.esp + 0x31) | 0) >>> 0, (R.eax >>> 0)); // 86d518: mov dword ptr [esp + 0x31], eax
        pc = 0x86d526; continue; // 86d51c: jmp 0x86d526
      case 0x86d51e:
        R.m.w32(((R.esp + 0x31) | 0) >>> 0, 0xffffffff); // 86d51e: mov dword ptr [esp + 0x31], 0xffffffff
        pc = 0x86d526; continue;
      case 0x86d526:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86d526: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 86d52a: xor edx, edx
        R.eax = (((R.m.u8(((R.edi + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 86d52c: movsx eax, byte ptr [edi + 0x11]
        R.m.w32(((R.esp + 0x35) | 0) >>> 0, (R.ecx >>> 0)); // 86d530: mov dword ptr [esp + 0x35], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d534: mov ecx, dword ptr [edi + 4]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 86d537: cmp ecx, ebp
        R.m.w32(((R.esp + 0x3d) | 0) >>> 0, (R.eax >>> 0)); // 86d539: mov dword ptr [esp + 0x3d], eax
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86d53d: setne dl
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 86d540: cmp ebx, ebp
        R.m.w32(((R.esp + 0x39) | 0) >>> 0, (R.edx >>> 0)); // 86d542: mov dword ptr [esp + 0x39], edx
        if (R.zf) { pc = 0x86d56f; continue; } // 86d546: je 0x86d56f
        pc = 0x86d548; continue;
      case 0x86d548:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86d548: lea ecx, [esp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86d54c: test ecx, ecx
        if (R.zf) { pc = 0x86d56f; continue; } // 86d54e: je 0x86d56f
        pc = 0x86d550; continue;
      case 0x86d550:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86d550: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86d554: mov edx, dword ptr [ebx]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86d556: lea ecx, [esp + 0x24]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 86d55a: mov eax, dword ptr [esi + 0xc]
        R.push((R.ecx >>> 0)); // 86d55d: push ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86d55e: mov ecx, dword ptr [esi]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86d560: lea eax, [eax + edx*8]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86d563: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86d566: push edx
        R.push((R.eax >>> 0)); // 86d567: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86d568: call 0x58e340
        pc = 0x86d5cf; continue; // 86d56d: jmp 0x86d5cf
      case 0x86d56f:
        R.eax = (((R.esp + 0x164) | 0)) | 0; // 86d56f: lea eax, [esp + 0x164]
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 86d576: lea ecx, [esp + 0x64]
        R.push((R.eax >>> 0)); // 86d57a: push eax
        R.push((R.ecx >>> 0)); // 86d57b: push ecx
        R.push((R.ebp >>> 0)); // 86d57c: push ebp
        R.push((R.ebp >>> 0)); // 86d57d: push ebp
        R.push(0xa83b78); // 86d57e: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86d583: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86d588: add esp, 0x14
        R.edx = (((R.esp + 0x164) | 0)) | 0; // 86d58b: lea edx, [esp + 0x164]
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 86d592: lea eax, [esp + 0x64]
        R.push(0x1010); // 86d596: push 0x1010
        R.push((R.edx >>> 0)); // 86d59b: push edx
        R.push((R.eax >>> 0)); // 86d59c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86d59d: call 0x90d130
        R.push((R.eax >>> 0)); // 86d5a2: push eax
        R.push(0x9870e8); // 86d5a3: push 0x9870e8
        R.push(0xae24d0); // 86d5a8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86d5ad: call 0x944c9f
        R.push((R.ebp >>> 0)); // 86d5b2: push ebp
        R.push(0xae24d0); // 86d5b3: push 0xae24d0
        R.push(0x9870e0); // 86d5b8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86d5bd: call 0x5e8290
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 86d5c2: mov esi, dword ptr [esp + 0x38]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86d5c6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 86d5c9: mov dword ptr [0xb67a34], ebp
        pc = 0x86d5cf; continue;
      case 0x86d5cf:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d5cf: mov eax, dword ptr [edi + 4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d5d2: cmp eax, ebp
        if (R.zf) { pc = 0x86d6be; continue; } // 86d5d4: je 0x86d6be
        pc = 0x86d5da; continue;
      case 0x86d5da:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 86d5da: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 86d5dd: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d5e0: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 86d5e3: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d5e8: cmp eax, ebp
        if (R.zf) { pc = 0x86d6be; continue; } // 86d5ea: je 0x86d6be
        pc = 0x86d5f0; continue;
      case 0x86d5f0:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86d5f0: mov ecx, dword ptr [eax]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 86d5f2: lea edx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.edx * 2) | 0)) | 0; // 86d5f5: lea ecx, [ecx + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 86d5f8: mov edx, dword ptr [0xae23bc]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 86d5fe: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.edx + R.ecx * 2) | 0)) | 0; // 86d601: lea ecx, [edx + ecx*2]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 86d604: cmp ecx, ebp
        R.edx = (R.m.u32(((R.ecx + 0x39) | 0) >>> 0)) | 0; // 86d606: mov edx, dword ptr [ecx + 0x39]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 86d609: mov edx, dword ptr [edx]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 86d60b: mov dword ptr [esp + 0x2c], edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86d60f: mov edx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 86d613: mov edx, dword ptr [edx]
        R.m.w32(((R.esp + 0x35) | 0) >>> 0, (R.ebp >>> 0)); // 86d615: mov dword ptr [esp + 0x35], ebp
        R.m.w32(((R.esp + 0x31) | 0) >>> 0, (R.edx >>> 0)); // 86d619: mov dword ptr [esp + 0x31], edx
        R.m.w32(((R.esp + 0x39) | 0) >>> 0, 0x1); // 86d61d: mov dword ptr [esp + 0x39], 1
        R.eax = (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) << 24 >> 24)) | 0; // 86d625: movsx eax, byte ptr [eax + 6]
        R.m.w32(((R.esp + 0x3d) | 0) >>> 0, (R.eax >>> 0)); // 86d629: mov dword ptr [esp + 0x3d], eax
        if (R.zf) { pc = 0x86d652; continue; } // 86d62d: je 0x86d652
        pc = 0x86d62f; continue;
      case 0x86d62f:
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86d62f: lea edx, [esp + 0x24]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 86d633: test edx, edx
        if (R.zf) { pc = 0x86d652; continue; } // 86d635: je 0x86d652
        pc = 0x86d637; continue;
      case 0x86d637:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86d637: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 86d639: mov ecx, dword ptr [esi + 0xc]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86d63c: lea edx, [esp + 0x24]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 86d640: lea eax, [ecx + eax*8]
        R.push((R.edx >>> 0)); // 86d643: push edx
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 86d644: lea ecx, [eax + 4]
        R.push((R.ecx >>> 0)); // 86d647: push ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86d648: mov ecx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 86d64a: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86d64b: call 0x58e340
        pc = 0x86d6ae; continue; // 86d650: jmp 0x86d6ae
      case 0x86d652:
        R.edx = (((R.esp + 0x164) | 0)) | 0; // 86d652: lea edx, [esp + 0x164]
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 86d659: lea eax, [esp + 0x64]
        R.push((R.edx >>> 0)); // 86d65d: push edx
        R.push((R.eax >>> 0)); // 86d65e: push eax
        R.push((R.ebp >>> 0)); // 86d65f: push ebp
        R.push((R.ebp >>> 0)); // 86d660: push ebp
        R.push(0xa83b78); // 86d661: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86d666: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86d66b: add esp, 0x14
        R.ecx = (((R.esp + 0x164) | 0)) | 0; // 86d66e: lea ecx, [esp + 0x164]
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 86d675: lea edx, [esp + 0x64]
        R.push(0x1010); // 86d679: push 0x1010
        R.push((R.ecx >>> 0)); // 86d67e: push ecx
        R.push((R.edx >>> 0)); // 86d67f: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86d680: call 0x90d130
        R.push((R.eax >>> 0)); // 86d685: push eax
        R.push(0x9870e8); // 86d686: push 0x9870e8
        R.push(0xae24d0); // 86d68b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86d690: call 0x944c9f
        R.push((R.ebp >>> 0)); // 86d695: push ebp
        R.push(0xae24d0); // 86d696: push 0xae24d0
        R.push(0x9870e0); // 86d69b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86d6a0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86d6a5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 86d6a8: mov dword ptr [0xb67a34], ebp
        pc = 0x86d6ae; continue;
      case 0x86d6ae:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86d6ae: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 86d6b1: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86d6b6: cmp eax, ebp
        if (!R.zf) { pc = 0x86d5f0; continue; } // 86d6b8: jne 0x86d5f0
        pc = 0x86d6be; continue;
      case 0x86d6be:
        R.ecx = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 86d6be: mov ecx, dword ptr [esp + 0x264]
        R.edi = (R.pop()) | 0; // 86d6c5: pop edi
        R.esi = (R.pop()) | 0; // 86d6c6: pop esi
        R.ebp = (R.pop()) | 0; // 86d6c7: pop ebp
        R.ebx = (R.pop()) | 0; // 86d6c8: pop ebx
        /* fs */ // 86d6c9: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x260, 32)) | 0; // 86d6d0: add esp, 0x260
        return R.ret(1); // 86d6d6: ret 4
      default: throw new Error(`f_86cd70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
