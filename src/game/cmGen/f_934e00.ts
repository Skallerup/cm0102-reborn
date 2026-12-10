// 0x934e00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 935080=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_934e00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x934e00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x934e00:
        R.esp = (R.sub((R.esp >>> 0), 0x38, 32)) | 0; // 934e00: sub esp, 0x38
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 934e03: mov eax, dword ptr [esp + 0x3c]
        R.push((R.ebx >>> 0)); // 934e07: push ebx
        R.push((R.edi >>> 0)); // 934e08: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 934e09: xor edi, edi
        R.ecx = (R.m.u32(((R.eax + 0xe) | 0) >>> 0)) | 0; // 934e0b: mov ecx, dword ptr [eax + 0xe]
        R.ebx = (R.m.u32(((R.eax + 0x12) | 0) >>> 0)) | 0; // 934e0e: mov ebx, dword ptr [eax + 0x12]
        R.edx = (R.m.u32(((R.eax + 0x16) | 0) >>> 0)) | 0; // 934e11: mov edx, dword ptr [eax + 0x16]
        R.sub(R.m.u16(((R.eax + 0x4) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 934e14: cmp word ptr [eax + 4], di
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 934e18: mov dword ptr [esp + 0x24], ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 934e1c: mov dword ptr [esp + 0x30], ebx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 934e20: mov dword ptr [esp + 0x2c], edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 934e24: mov dword ptr [esp + 0x20], edi
        if (R.cLE) { pc = 0x93506d; continue; } // 934e28: jle 0x93506d
        pc = 0x934e2e; continue;
      case 0x934e2e:
        R.push((R.ebp >>> 0)); // 934e2e: push ebp
        R.push((R.esi >>> 0)); // 934e2f: push esi
        pc = 0x934e30; continue;
      case 0x934e30:
        R.ecx = (R.m.u32(((R.eax + 0xa) | 0) >>> 0)) | 0; // 934e30: mov ecx, dword ptr [eax + 0xa]
        R.esi = (R.m.u32(((R.eax + 0x6) | 0) >>> 0)) | 0; // 934e33: mov esi, dword ptr [eax + 6]
        R.ecx = (((R.m.u16(((R.ecx + R.edi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 934e36: movsx ecx, word ptr [ecx + edi*2]
        R.esi = (((R.m.u16(((R.esi + R.edi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 934e3a: movsx esi, word ptr [esi + edi*2]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 934e3e: cmp esi, ecx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 934e40: mov dword ptr [esp + 0x44], ecx
        if (!R.cL) { pc = 0x93505a; continue; } // 934e44: jge 0x93505a
        pc = 0x934e4a; continue;
      case 0x934e4a:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934e4a: mov bp, word ptr [edx + ecx*2]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebx + R.ecx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934e4e: mov di, word ptr [ebx + ecx*2]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 934e52: mov dword ptr [esp + 0x30], ecx
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 934e56: mov word ptr [esp + 0x10], bp
        if (!R.cLE) { pc = 0x935056; continue; } // 934e5b: jg 0x935056
        pc = 0x934e61; continue;
      case 0x934e61:
        R.ebp = ((R.ebx >>> 0)) | 0; // 934e61: mov ebp, ebx
        R.ebp = (R.sub((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 934e63: sub ebp, edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebp >>> 0)); // 934e65: mov dword ptr [esp + 0x3c], ebp
        pc = 0x934e7b; continue; // 934e69: jmp 0x934e7b
      case 0x934e6b:
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 934e6b: mov ebp, dword ptr [esp + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 934e6f: mov edx, dword ptr [esp + 0x34]
        R.ebx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 934e73: mov ebx, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 934e77: mov eax, dword ptr [esp + 0x4c]
        pc = 0x934e7b; continue;
      case 0x934e7b:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 934e7b: mov eax, dword ptr [eax + 0x1c]
        R.ecx = (((R.edx + R.esi * 2) | 0)) | 0; // 934e7e: lea ecx, [edx + esi*2]
        R.eax = (((R.m.u16(((R.eax + R.esi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 934e81: movsx eax, word ptr [eax + esi*2]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ecx + R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934e85: mov bp, word ptr [ecx + ebp]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934e89: mov cx, word ptr [ecx]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934e8c: mov dx, word ptr [edx + eax*2]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.ebx + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934e90: mov bx, word ptr [ebx + eax*2]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 934e94: mov word ptr [esp + 0x14], dx
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 934e99: mov edx, dword ptr [esp + 0x2c]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 934e9d: mov dword ptr [esp + 0x40], ecx
        R.sub(R.m.u8(((R.esi + R.edx) | 0) >>> 0), 0x0, 8); // 934ea1: cmp byte ptr [esi + edx], 0
        if (R.zf) { pc = 0x934ede; continue; } // 934ea5: je 0x934ede
        pc = 0x934ea7; continue;
      case 0x934ea7:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934ea7: movsx eax, bp
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934eaa: movsx edx, bx
        R.ebx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 934ead: movsx ebx, word ptr [esp + 0x14]
        R.edi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934eb2: movsx edi, di
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 934eb5: sub edx, eax
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 934eb7: sub eax, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 934eb9: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 934ebd: mov dword ptr [esp + 0x20], eax
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 934ec1: movsx eax, word ptr [esp + 0x10]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934ec6: movsx edx, cx
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 934ec9: sub ebx, edx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 934ecb: sub edx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 934ecd: mov dword ptr [esp + 0x1c], ebx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 934ed1: mov dword ptr [esp + 0x24], edx
        R.edi = ((R.ebp >>> 0)) | 0; // 934ed5: mov edi, ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 934ed7: mov ebx, ecx
        pc = 0x934f7f; continue; // 934ed9: jmp 0x934f7f
      case 0x934ede:
        R.sub(R.m.u8(((R.eax + R.edx) | 0) >>> 0), 0x0, 8); // 934ede: cmp byte ptr [eax + edx], 0
        if (!R.zf) { pc = 0x934efa; continue; } // 934ee2: jne 0x934efa
        pc = 0x934ee4; continue;
      case 0x934ee4:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 934ee4: mov eax, dword ptr [esp + 0x14]
        R.ebx = (R.add((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 934ee8: add ebx, ebp
        R.ebx = ((R.ebx & 0xffff0000) | (((R.incdec(((R.ebx >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 934eea: inc bx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 934eec: add eax, ecx
        R.ebx = ((R.ebx & 0xffff0000) | (((R.sar(((R.ebx >>> 0) & 0xffff), 0x1, 16)) & 0xffff) << 0)) | 0; // 934eee: sar bx, 1
        R.eax = ((R.eax & 0xffff0000) | (((R.incdec(((R.eax >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 934ef1: inc ax
        R.eax = ((R.eax & 0xffff0000) | (((R.sar(((R.eax >>> 0) & 0xffff), 0x1, 16)) & 0xffff) << 0)) | 0; // 934ef3: sar ax, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 934ef6: mov dword ptr [esp + 0x14], eax
        pc = 0x934efa; continue;
      case 0x934efa:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 934efa: mov eax, dword ptr [esp + 0x30]
        R.sub(R.m.u8(((R.eax + R.edx) | 0) >>> 0), 0x0, 8); // 934efe: cmp byte ptr [eax + edx], 0
        if (!R.zf) { pc = 0x934f1b; continue; } // 934f02: jne 0x934f1b
        pc = 0x934f04; continue;
      case 0x934f04:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 934f04: mov edx, dword ptr [esp + 0x10]
        R.edi = (R.add((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 934f08: add edi, ebp
        R.edi = ((R.edi & 0xffff0000) | (((R.incdec(((R.edi >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 934f0a: inc di
        R.eax = (((R.ecx + R.edx) | 0)) | 0; // 934f0c: lea eax, [ecx + edx]
        R.edi = ((R.edi & 0xffff0000) | (((R.sar(((R.edi >>> 0) & 0xffff), 0x1, 16)) & 0xffff) << 0)) | 0; // 934f0f: sar di, 1
        R.eax = ((R.eax & 0xffff0000) | (((R.incdec(((R.eax >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 934f12: inc ax
        R.eax = ((R.eax & 0xffff0000) | (((R.sar(((R.eax >>> 0) & 0xffff), 0x1, 16)) & 0xffff) << 0)) | 0; // 934f14: sar ax, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 934f17: mov dword ptr [esp + 0x10], eax
        pc = 0x934f1b; continue;
      case 0x934f1b:
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934f1b: movsx edx, bp
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934f1e: movsx eax, di
        R.ebx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934f21: movsx ebx, bx
        R.eax = (((R.eax + R.edx + 0x1) | 0)) | 0; // 934f24: lea eax, [eax + edx + 1]
        R.edi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934f28: movsx edi, cx
        R.ecx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 934f2b: movsx ecx, word ptr [esp + 0x10]
        R.edx = (((R.ebx + R.edx + 0x1) | 0)) | 0; // 934f30: lea edx, [ebx + edx + 1]
        R.ebx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 934f34: movsx ebx, word ptr [esp + 0x14]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 934f39: sar edx, 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 934f3b: sar eax, 1
        R.ecx = (((R.ecx + R.edi + 0x1) | 0)) | 0; // 934f3d: lea ecx, [ecx + edi + 1]
        R.edi = (((R.ebx + R.edi + 0x1) | 0)) | 0; // 934f41: lea edi, [ebx + edi + 1]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934f45: movsx edx, dx
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934f48: movsx ebx, ax
        R.eax = ((R.edx >>> 0)) | 0; // 934f4b: mov eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 934f4d: sub eax, ebx
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 934f4f: sar edi, 1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 934f51: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 934f55: mov dword ptr [esp + 0x20], eax
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934f59: movsx eax, di
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 934f5c: sar ecx, 1
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 934f5e: mov dword ptr [esp + 0x30], eax
        R.edi = (((R.ebx + R.edx + 0x1) | 0)) | 0; // 934f62: lea edi, [ebx + edx + 1]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 934f66: mov edx, dword ptr [esp + 0x30]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934f6a: movsx ecx, cx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 934f6d: sub eax, ecx
        R.ebx = (((R.ecx + R.edx + 0x1) | 0)) | 0; // 934f6f: lea ebx, [ecx + edx + 1]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 934f73: mov dword ptr [esp + 0x1c], eax
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 934f77: sar edi, 1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 934f79: mov dword ptr [esp + 0x24], eax
        R.ebx = (R.sar((R.ebx >>> 0), 0x1, 32)) | 0; // 934f7d: sar ebx, 1
        pc = 0x934f7f; continue;
      case 0x934f7f:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 934f7f: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 934f83: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 934f87: push eax
        R.push((R.ecx >>> 0)); // 934f88: push ecx
        R.call(0x935080, { n: 2, thisEcx: false, calleeClean: false }); // 934f89: call 0x935080
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 934f8e: mov eax, dword ptr [esp + 0x54]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 934f92: mov ecx, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 934f96: add esp, 8
        R.edx = (R.m.u32(((R.eax + 0x40) | 0) >>> 0)) | 0; // 934f99: mov edx, dword ptr [eax + 0x40]
        R.m.w32(((R.edx + R.esi * 4) | 0) >>> 0, (R.ecx >>> 0)); // 934f9c: mov dword ptr [edx + esi*4], ecx
        R.edx = (R.m.u32(((R.eax + 0x44) | 0) >>> 0)) | 0; // 934f9f: mov edx, dword ptr [eax + 0x44]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 934fa2: mov ecx, dword ptr [esp + 0x1c]
        R.m.w32(((R.edx + R.esi * 4) | 0) >>> 0, (R.ecx >>> 0)); // 934fa6: mov dword ptr [edx + esi*4], ecx
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 934fa9: mov edx, dword ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.esi + R.edx) | 0) >>> 0), 0x0, 8); // 934fad: cmp byte ptr [esi + edx], 0
        if (R.zf) { pc = 0x935003; continue; } // 934fb1: je 0x935003
        pc = 0x934fb3; continue;
      case 0x934fb3:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 934fb3: mov ecx, dword ptr [esp + 0x20]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 934fb7: test ecx, ecx
        if (!R.zf) { pc = 0x934fc3; continue; } // 934fb9: jne 0x934fc3
        pc = 0x934fbb; continue;
      case 0x934fbb:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 934fbb: mov ecx, dword ptr [esp + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 934fbf: test ecx, ecx
        if (R.zf) { pc = 0x935003; continue; } // 934fc1: je 0x935003
        pc = 0x934fc3; continue;
      case 0x934fc3:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 934fc3: mov ecx, dword ptr [esp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 934fc7: test ecx, ecx
        if (!R.zf) { pc = 0x934fd3; continue; } // 934fc9: jne 0x934fd3
        pc = 0x934fcb; continue;
      case 0x934fcb:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 934fcb: mov ecx, dword ptr [esp + 0x1c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 934fcf: test ecx, ecx
        if (R.zf) { pc = 0x935003; continue; } // 934fd1: je 0x935003
        pc = 0x934fd3; continue;
      case 0x934fd3:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 934fd3: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 934fd7: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 934fdb: push eax
        R.push((R.ecx >>> 0)); // 934fdc: push ecx
        R.call(0x935080, { n: 2, thisEcx: false, calleeClean: false }); // 934fdd: call 0x935080
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 934fe2: mov eax, dword ptr [esp + 0x54]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 934fe6: mov ecx, dword ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 934fea: add esp, 8
        R.edx = (R.m.u32(((R.eax + 0x48) | 0) >>> 0)) | 0; // 934fed: mov edx, dword ptr [eax + 0x48]
        R.m.w32(((R.edx + R.esi * 4) | 0) >>> 0, (R.ecx >>> 0)); // 934ff0: mov dword ptr [edx + esi*4], ecx
        R.edx = (R.m.u32(((R.eax + 0x4c) | 0) >>> 0)) | 0; // 934ff3: mov edx, dword ptr [eax + 0x4c]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 934ff6: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.edx + R.esi * 4) | 0) >>> 0, (R.eax >>> 0)); // 934ffa: mov dword ptr [edx + esi*4], eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 934ffd: mov eax, dword ptr [esp + 0x4c]
        pc = 0x93501b; continue; // 935001: jmp 0x93501b
      case 0x935003:
        R.ecx = (R.m.u32(((R.eax + 0x40) | 0) >>> 0)) | 0; // 935003: mov ecx, dword ptr [eax + 0x40]
        R.edx = (R.m.u32(((R.eax + 0x48) | 0) >>> 0)) | 0; // 935006: mov edx, dword ptr [eax + 0x48]
        R.ecx = (R.m.u32(((R.ecx + R.esi * 4) | 0) >>> 0)) | 0; // 935009: mov ecx, dword ptr [ecx + esi*4]
        R.m.w32(((R.edx + R.esi * 4) | 0) >>> 0, (R.ecx >>> 0)); // 93500c: mov dword ptr [edx + esi*4], ecx
        R.edx = (R.m.u32(((R.eax + 0x44) | 0) >>> 0)) | 0; // 93500f: mov edx, dword ptr [eax + 0x44]
        R.ecx = (R.m.u32(((R.eax + 0x4c) | 0) >>> 0)) | 0; // 935012: mov ecx, dword ptr [eax + 0x4c]
        R.edx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 935015: mov edx, dword ptr [edx + esi*4]
        R.m.w32(((R.ecx + R.esi * 4) | 0) >>> 0, (R.edx >>> 0)); // 935018: mov dword ptr [ecx + esi*4], edx
        pc = 0x93501b; continue;
      case 0x93501b:
        R.ecx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 93501b: mov ecx, dword ptr [eax + 0x2c]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 93501e: mov dword ptr [esp + 0x30], esi
        R.m.w16(((R.ecx + R.esi * 2) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 935022: mov word ptr [ecx + esi*2], di
        R.edx = (R.m.u32(((R.eax + 0x30) | 0) >>> 0)) | 0; // 935026: mov edx, dword ptr [eax + 0x30]
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 935029: mov eax, dword ptr [esp + 0x40]
        R.edi = ((R.ebp >>> 0)) | 0; // 93502d: mov edi, ebp
        R.m.w16(((R.edx + R.esi * 2) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 93502f: mov word ptr [edx + esi*2], bx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 935033: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 935037: mov eax, dword ptr [esp + 0x44]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 93503b: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 93503c: cmp esi, eax
        if (R.cLE) { pc = 0x934e6b; continue; } // 93503e: jle 0x934e6b
        pc = 0x935044; continue;
      case 0x935044:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 935044: mov edi, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 935048: mov edx, dword ptr [esp + 0x34]
        R.ebx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93504c: mov ebx, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 935050: mov eax, dword ptr [esp + 0x4c]
        pc = 0x93505a; continue; // 935054: jmp 0x93505a
      case 0x935056:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 935056: mov edi, dword ptr [esp + 0x28]
        pc = 0x93505a; continue;
      case 0x93505a:
        R.ecx = (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 93505a: movsx ecx, word ptr [eax + 4]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 93505e: inc edi
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 93505f: cmp edi, ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 935061: mov dword ptr [esp + 0x28], edi
        if (R.cL) { pc = 0x934e30; continue; } // 935065: jl 0x934e30
        pc = 0x93506b; continue;
      case 0x93506b:
        R.esi = (R.pop()) | 0; // 93506b: pop esi
        R.ebp = (R.pop()) | 0; // 93506c: pop ebp
        pc = 0x93506d; continue;
      case 0x93506d:
        R.edi = (R.pop()) | 0; // 93506d: pop edi
        R.ebx = (R.pop()) | 0; // 93506e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x38, 32)) | 0; // 93506f: add esp, 0x38
        return R.ret(0); // 935072: ret 
      default: throw new Error(`f_934e00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
