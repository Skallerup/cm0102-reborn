// 0x57bd80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=14, 5e8290=9, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57bd80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57bd80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57bd80:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 57bd80: sub esp, 0x208
        R.push((R.esi >>> 0)); // 57bd86: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57bd87: mov esi, ecx
        R.push(0x6); // 57bd89: push 6
        R.push(0x10); // 57bd8b: push 0x10
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, 0x0); // 57bd8d: mov word ptr [esi + 0x36], 0
        R.m.w16(((R.esi + 0x38) | 0) >>> 0, 0x10); // 57bd93: mov word ptr [esi + 0x38], 0x10
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 57bd99: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 57bd9e: add esp, 8
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 57bda1: mov dword ptr [esi + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57bda4: test eax, eax
        if (!R.zf) { pc = 0x57be15; continue; } // 57bda6: jne 0x57be15
        pc = 0x57bda8; continue;
      case 0x57bda8:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 57bda8: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 57bdac: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 57bdb3: push eax
        R.push((R.ecx >>> 0)); // 57bdb4: push ecx
        R.push(0x0); // 57bdb5: push 0
        R.push(0x0); // 57bdb7: push 0
        R.push(0x9c4638); // 57bdb9: push 0x9c4638
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57bdbe: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57bdc3: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 57bdc6: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 57bdca: lea eax, [esp + 0x10c]
        R.push(0x32d); // 57bdd1: push 0x32d
        R.push((R.edx >>> 0)); // 57bdd6: push edx
        R.push((R.eax >>> 0)); // 57bdd7: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57bdd8: call 0x90d130
        R.push((R.eax >>> 0)); // 57bddd: push eax
        R.push(0x9870e8); // 57bdde: push 0x9870e8
        R.push(0xae24d0); // 57bde3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57bde8: call 0x944c9f
        R.push(0x0); // 57bded: push 0
        R.push(0xae24d0); // 57bdef: push 0xae24d0
        R.push(0x9870e0); // 57bdf4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57bdf9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57bdfe: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 57be01: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57be0b: xor eax, eax
        R.esi = (R.pop()) | 0; // 57be0d: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 57be0e: add esp, 0x208
        return R.ret(0); // 57be14: ret 
      case 0x57be15:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57be15: mov ax, word ptr [esi + 0x40]
        R.push((R.ebx >>> 0)); // 57be19: push ebx
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 57be1a: lea ecx, [esp + 8]
        R.push(0x1); // 57be1e: push 1
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 57be20: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 57be24: push ecx
        R.ecx = (R.m.u32(((0x9cf7a4) | 0) >>> 0)) | 0; // 57be25: mov ecx, dword ptr [0x9cf7a4]
        R.push((R.edx >>> 0)); // 57be2b: push edx
        R.push((R.eax >>> 0)); // 57be2c: push eax
        R.push((R.ecx >>> 0)); // 57be2d: push ecx
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 57be2e: mov ecx, dword ptr [0xb5e134]
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 57be34: call 0x5fa730
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 57be39: mov bl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 57be3b: test bl, bl
        if (R.cLE) { pc = 0x57becc; continue; } // 57be3d: jle 0x57becc
        pc = 0x57be43; continue;
      case 0x57be43:
        R.eax = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 57be43: movsx eax, word ptr [esi + 0x36]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 57be47: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57be4a: mov eax, dword ptr [esi + 0x14]
        R.m.w8(((R.eax + R.edx * 2 + 0x4) | 0) >>> 0, 0x1); // 57be4d: mov byte ptr [eax + edx*2 + 4], 1
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 57be52: mov eax, dword ptr [esp + 0xc]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57be56: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57be5c: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57be5f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57be62: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57be64: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57be67: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 57be68: call 0x53b3d0
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 57be6d: movsx ecx, word ptr [esi + 0x36]
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57be71: mov edx, dword ptr [esi + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57be74: add esp, 4
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 57be77: lea ecx, [ecx + ecx*2]
        R.m.w32(((R.edx + R.ecx * 2) | 0) >>> 0, (R.eax >>> 0)); // 57be7a: mov dword ptr [edx + ecx*2], eax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 57be7d: inc word ptr [esi + 0x36]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57be81: mov ax, word ptr [esi + 0x36]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 57be85: cmp bl, 1
        if (R.cLE) { pc = 0x57bf2f; continue; } // 57be88: jle 0x57bf2f
        pc = 0x57be8e; continue;
      case 0x57be8e:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57be8e: mov ecx, dword ptr [esi + 0x14]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57be91: movsx eax, ax
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 57be94: lea eax, [eax + eax*2]
        R.m.w8(((R.ecx + R.eax * 2 + 0x4) | 0) >>> 0, 0x1); // 57be97: mov byte ptr [ecx + eax*2 + 4], 1
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 57be9c: mov eax, dword ptr [esp + 8]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57bea0: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57bea3: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57bea6: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57bea8: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57bead: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57beb0: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 57beb1: call 0x53b3d0
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 57beb6: movsx ecx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57beba: add esp, 4
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 57bebd: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57bec0: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + R.edx * 2) | 0) >>> 0, (R.eax >>> 0)); // 57bec3: mov dword ptr [ecx + edx*2], eax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 57bec6: inc word ptr [esi + 0x36]
        pc = 0x57bf2f; continue; // 57beca: jmp 0x57bf2f
      case 0x57becc:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 57becc: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 57bed3: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 57bed7: push edx
        R.push((R.eax >>> 0)); // 57bed8: push eax
        R.push(0x0); // 57bed9: push 0
        R.push(0x0); // 57bedb: push 0
        R.push(0x9c4638); // 57bedd: push 0x9c4638
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57bee2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57bee7: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 57beea: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 57bef1: lea edx, [esp + 0x10]
        R.push(0x345); // 57bef5: push 0x345
        R.push((R.ecx >>> 0)); // 57befa: push ecx
        R.push((R.edx >>> 0)); // 57befb: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57befc: call 0x90d130
        R.push((R.eax >>> 0)); // 57bf01: push eax
        R.push(0x9870e8); // 57bf02: push 0x9870e8
        R.push(0xae24d0); // 57bf07: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57bf0c: call 0x944c9f
        R.push(0x0); // 57bf11: push 0
        R.push(0xae24d0); // 57bf13: push 0xae24d0
        R.push(0x9870e0); // 57bf18: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57bf1d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57bf22: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 57bf25: mov dword ptr [0xb67a34], 0
        pc = 0x57bf2f; continue;
      case 0x57bf2f:
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 57bf2f: mov eax, dword ptr [0x9cf360]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57bf34: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57bf3a: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57bf3d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57bf40: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57bf42: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57bf45: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57bf46: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57bf4b: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 57bf4e: mov dword ptr [ecx + 0xc], eax
        R.eax = (R.m.u32(((0x9cf2fc) | 0) >>> 0)) | 0; // 57bf51: mov eax, dword ptr [0x9cf2fc]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57bf56: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57bf59: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57bf5c: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57bf5e: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57bf63: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57bf66: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57bf67: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57bf6c: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x12) | 0) >>> 0, (R.eax >>> 0)); // 57bf6f: mov dword ptr [edx + 0x12], eax
        R.eax = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 57bf72: mov eax, dword ptr [0x9cf488]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57bf77: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57bf7d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57bf80: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57bf83: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57bf85: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57bf88: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57bf89: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57bf8e: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 57bf91: mov dword ptr [ecx + 0x18], eax
        R.eax = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 57bf94: mov eax, dword ptr [0x9cf45c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57bf99: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57bf9c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57bf9f: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57bfa1: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57bfa6: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57bfa9: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57bfaa: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57bfaf: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x1e) | 0) >>> 0, (R.eax >>> 0)); // 57bfb2: mov dword ptr [edx + 0x1e], eax
        R.eax = (R.m.u32(((0x9cf444) | 0) >>> 0)) | 0; // 57bfb5: mov eax, dword ptr [0x9cf444]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57bfba: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57bfc0: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57bfc3: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57bfc6: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57bfc8: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57bfcb: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57bfcc: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57bfd1: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 57bfd4: mov dword ptr [ecx + 0x24], eax
        R.eax = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 57bfd7: mov eax, dword ptr [0x9cf314]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57bfdc: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57bfdf: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57bfe2: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57bfe4: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57bfe9: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57bfec: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57bfed: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57bff2: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x2a) | 0) >>> 0, (R.eax >>> 0)); // 57bff5: mov dword ptr [edx + 0x2a], eax
        R.eax = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 57bff8: mov eax, dword ptr [0x9cf300]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57bffd: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57c003: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57c006: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57c009: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57c00b: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57c00e: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57c00f: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57c014: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 57c017: mov dword ptr [ecx + 0x30], eax
        R.eax = (R.m.u32(((0x9cf510) | 0) >>> 0)) | 0; // 57c01a: mov eax, dword ptr [0x9cf510]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57c01f: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57c022: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57c025: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57c027: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57c02c: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57c02f: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57c030: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57c035: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x36) | 0) >>> 0, (R.eax >>> 0)); // 57c038: mov dword ptr [edx + 0x36], eax
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 57c03b: mov eax, dword ptr [0x9cf2e4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57c040: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57c046: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57c049: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57c04c: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57c04e: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57c051: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57c052: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57c057: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 57c05a: mov dword ptr [ecx + 0x3c], eax
        R.eax = (R.m.u32(((0x9cf2c0) | 0) >>> 0)) | 0; // 57c05d: mov eax, dword ptr [0x9cf2c0]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57c062: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57c065: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57c068: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57c06a: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57c06f: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57c072: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57c073: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57c078: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x42) | 0) >>> 0, (R.eax >>> 0)); // 57c07b: mov dword ptr [edx + 0x42], eax
        R.eax = (R.m.u32(((0x9cf228) | 0) >>> 0)) | 0; // 57c07e: mov eax, dword ptr [0x9cf228]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57c083: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57c089: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57c08c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57c08f: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57c091: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57c094: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57c095: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57c09a: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 57c09d: mov dword ptr [ecx + 0x48], eax
        R.eax = (R.m.u32(((0x9cf2ac) | 0) >>> 0)) | 0; // 57c0a0: mov eax, dword ptr [0x9cf2ac]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57c0a5: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57c0a8: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57c0ab: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57c0ad: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57c0b2: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57c0b5: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57c0b6: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57c0bb: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x4e) | 0) >>> 0, (R.eax >>> 0)); // 57c0be: mov dword ptr [edx + 0x4e], eax
        R.eax = (R.m.u32(((0x9cf268) | 0) >>> 0)) | 0; // 57c0c1: mov eax, dword ptr [0x9cf268]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57c0c6: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57c0cc: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57c0cf: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57c0d2: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57c0d4: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57c0d7: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57c0d8: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57c0dd: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 57c0e0: mov dword ptr [ecx + 0x54], eax
        R.eax = (R.m.u32(((0x9cf408) | 0) >>> 0)) | 0; // 57c0e3: mov eax, dword ptr [0x9cf408]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57c0e8: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57c0eb: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57c0ee: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57c0f0: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57c0f5: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57c0f8: push ecx
        R.call(0x53b3d0, { n: 14, thisEcx: false, calleeClean: false }); // 57c0f9: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57c0fe: mov edx, dword ptr [esi + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x38, 32)) | 0; // 57c101: add esp, 0x38
        R.m.w32(((R.edx + 0x5a) | 0) >>> 0, (R.eax >>> 0)); // 57c104: mov dword ptr [edx + 0x5a], eax
        R.ebx = (R.pop()) | 0; // 57c107: pop ebx
        R.eax = (0x1) | 0; // 57c108: mov eax, 1
        R.esi = (R.pop()) | 0; // 57c10d: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 57c10e: add esp, 0x208
        return R.ret(0); // 57c114: ret 
      default: throw new Error(`f_57bd80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
