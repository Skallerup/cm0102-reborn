// 0x5b7160 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b7160(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b7160;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b7160:
        R.esp = (R.sub((R.esp >>> 0), 0x48, 32)) | 0; // 5b7160: sub esp, 0x48
        R.push((R.ebx >>> 0)); // 5b7163: push ebx
        R.push((R.ebp >>> 0)); // 5b7164: push ebp
        R.push((R.esi >>> 0)); // 5b7165: push esi
        R.push((R.edi >>> 0)); // 5b7166: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 5b7167: mov ebp, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 5b7169: mov dword ptr [esp + 0x24], 0
        pc = 0x5b7171; continue;
      case 0x5b7171:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 5b7171: mov dword ptr [esp + 0x20], 0
        pc = 0x5b7179; continue;
      case 0x5b7179:
        R.esi = (0x9) | 0; // 5b7179: mov esi, 9
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 5b717e: mov dword ptr [esp + 0x18], 0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 5b7186: mov dword ptr [esp + 0x1c], esi
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x3); // 5b718a: mov dword ptr [esp + 0x44], 3
        pc = 0x5b7198; continue; // 5b7192: jmp 0x5b7198
      case 0x5b7194:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5b7194: mov esi, dword ptr [esp + 0x1c]
        pc = 0x5b7198; continue;
      case 0x5b7198:
        R.ecx = (((R.esi + -0x9) | 0)) | 0; // 5b7198: lea ecx, [esi - 9]
        R.eax = (0x55555556) | 0; // 5b719b: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b71a0: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 5b71a2: mov eax, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 5b71a4: mov dword ptr [esp + 0x14], 0
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b71ac: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b71af: add edx, eax
        R.eax = (0x55555556) | 0; // 5b71b1: mov eax, 0x55555556
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 5b71b6: mov dword ptr [esp + 0x48], edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b71ba: imul esi
        R.ecx = ((R.edx >>> 0)) | 0; // 5b71bc: mov ecx, edx
        R.esi = (0xc) | 0; // 5b71be: mov esi, 0xc
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5b71c3: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b71c6: add edx, ecx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.esi >>> 0)); // 5b71c8: mov dword ptr [esp + 0x3c], esi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 5b71cc: mov dword ptr [esp + 0x38], edx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x4); // 5b71d0: mov dword ptr [esp + 0x40], 4
        pc = 0x5b71d8; continue;
      case 0x5b71d8:
        R.edi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5b71d8: mov edi, dword ptr [esp + 0x48]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5b71dc: mov eax, dword ptr [esp + 0x38]
        R.ebx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b71e0: movsx ebx, di
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5b71e3: cmp ebx, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 5b71e5: mov dword ptr [esp + 0x34], edi
        if (!R.cL) { pc = 0x5b732a; continue; } // 5b71e9: jge 0x5b732a
        pc = 0x5b71ef; continue;
      case 0x5b71ef:
        R.eax = (((R.esi + -0xc) | 0)) | 0; // 5b71ef: lea eax, [esi - 0xc]
        R.edx = R.eax < 0 ? -1 : 0; // 5b71f2: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 5b71f3: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5b71f6: add eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 5b71f8: mov ecx, eax
        R.eax = ((R.esi >>> 0)) | 0; // 5b71fa: mov eax, esi
        R.edx = R.eax < 0 ? -1 : 0; // 5b71fc: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 5b71fd: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5b7200: add eax, edx
        R.ecx = (R.sar((R.ecx >>> 0), 0x2, 32)) | 0; // 5b7202: sar ecx, 2
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 5b7205: sar eax, 2
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ecx >>> 0)); // 5b7208: mov dword ptr [esp + 0x54], ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5b720c: mov dword ptr [esp + 0x30], eax
        pc = 0x5b7210; continue;
      case 0x5b7210:
        R.esi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b7210: movsx esi, cx
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5b7213: cmp esi, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 5b7215: mov dword ptr [esp + 0x2c], ecx
        if (!R.cL) { pc = 0x5b7312; continue; } // 5b7219: jge 0x5b7312
        pc = 0x5b721f; continue;
      case 0x5b721f:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5b721f: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5b7223: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b7227: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5b722b: add eax, edx
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 5b722d: lea edx, [ecx + eax*2]
        R.ecx = ((R.eax >>> 0)) | 0; // 5b7230: mov ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5b7232: add ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b7234: mov edx, dword ptr [esp + 0x14]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5b7238: lea eax, [eax + eax*8]
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 5b723b: lea ecx, [edx + ecx*4]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 5b723e: mov dword ptr [esp + 0x28], ecx
        R.ecx = (((R.eax + R.ebx) | 0)) | 0; // 5b7242: lea ecx, [eax + ebx]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5b7245: sub eax, ebx
        R.edi = (((R.ecx + R.ecx * 2) | 0)) | 0; // 5b7247: lea edi, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5b724a: lea eax, [eax + eax*2]
        R.edi = (R.shl((R.edi >>> 0), 0x2, 32)) | 0; // 5b724d: shl edi, 2
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5b7250: shl eax, 2
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 5b7253: mov dword ptr [esp + 0x4c], edi
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 5b7257: mov dword ptr [esp + 0x50], eax
        pc = 0x5b7261; continue; // 5b725b: jmp 0x5b7261
      case 0x5b725d:
        R.edi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5b725d: mov edi, dword ptr [esp + 0x4c]
        pc = 0x5b7261; continue;
      case 0x5b7261:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5b7261: mov edx, dword ptr [esp + 0x28]
        R.edi = (R.add((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 5b7265: add edi, esi
        R.eax = (((R.m.u16(((R.ebp + R.edx * 4 + 0x164) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b7267: movsx eax, word ptr [ebp + edx*4 + 0x164]
        R.edi = (((R.edi + R.ebp + 0x5eb) | 0)) | 0; // 5b726f: lea edi, [edi + ebp + 0x5eb]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5b7276: lea ecx, [eax + eax*8]
        R.eax = (0x4bda12f7) | 0; // 5b7279: mov eax, 0x4bda12f7
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b727e: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 5b7280: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 5b7283: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b7285: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b7288: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b728a: mov al, byte ptr [edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 5b728c: mov ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5b728e: mov edx, dword ptr [esp + 0x28]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5b7292: mov bl, al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b7294: xor bl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5b7296: and bl, 0xf
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b7299: xor bl, al
        R.eax = (0x38e38e39) | 0; // 5b729b: mov eax, 0x38e38e39
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5b72a0: mov byte ptr [edi], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5b72a2: and bl, 0xf
        R.edx = (((R.m.u16(((R.ebp + R.edx * 4 + 0x166) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b72a5: movsx edx, word ptr [ebp + edx*4 + 0x166]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 5b72ad: lea edx, [edx + edx*2]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 5b72b0: shl edx, 2
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b72b3: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 5b72b5: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 5b72b8: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b72ba: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b72bd: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5b72bf: mov al, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 5b72c1: shl al, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b72c4: or bl, al
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 5b72c6: mov eax, dword ptr [esp + 0x50]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5b72ca: sub eax, esi
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5b72cc: mov byte ptr [edi], bl
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 5b72ce: shl dl, 4
        R.esi = (((R.eax + R.ebp + 0xf9e) | 0)) | 0; // 5b72d1: lea esi, [eax + ebp + 0xf9e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp + 0xf9e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b72d8: mov al, byte ptr [eax + ebp + 0xf9e]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b72df: mov byte ptr [esp + 0x13], al
        R.eax = ((R.eax & 0xffffff00) | (((0xb0) & 0xff) << 0)) | 0; // 5b72e3: mov al, 0xb0
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b72e5: sub al, dl
        R.edx = ((R.edx & 0xffffff00) | (((0xf8) & 0xff) << 0)) | 0; // 5b72e7: mov dl, 0xf8
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b72e9: sub dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5b72eb: and dl, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b72ee: xor al, dl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b72f0: mov byte ptr [esi], al
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5b72f2: mov eax, dword ptr [esp + 0x2c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5b72f6: inc eax
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b72f7: movsx esi, ax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5b72fa: mov dword ptr [esp + 0x2c], eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5b72fe: mov eax, dword ptr [esp + 0x30]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5b7302: cmp esi, eax
        if (R.cL) { pc = 0x5b725d; continue; } // 5b7304: jl 0x5b725d
        pc = 0x5b730a; continue;
      case 0x5b730a:
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5b730a: mov edi, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 5b730e: mov ecx, dword ptr [esp + 0x54]
        pc = 0x5b7312; continue;
      case 0x5b7312:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5b7312: mov edx, dword ptr [esp + 0x38]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5b7316: inc edi
        R.ebx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b7317: movsx ebx, di
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 5b731a: cmp ebx, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 5b731c: mov dword ptr [esp + 0x34], edi
        if (R.cL) { pc = 0x5b7210; continue; } // 5b7320: jl 0x5b7210
        pc = 0x5b7326; continue;
      case 0x5b7326:
        R.esi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5b7326: mov esi, dword ptr [esp + 0x3c]
        pc = 0x5b732a; continue;
      case 0x5b732a:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b732a: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5b732e: mov eax, dword ptr [esp + 0x40]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5b7332: inc edx
        R.esi = (R.add((R.esi >>> 0), 0xc, 32)) | 0; // 5b7333: add esi, 0xc
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5b7336: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5b7337: mov dword ptr [esp + 0x14], edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.esi >>> 0)); // 5b733b: mov dword ptr [esp + 0x3c], esi
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 5b733f: mov dword ptr [esp + 0x40], eax
        if (!R.zf) { pc = 0x5b71d8; continue; } // 5b7343: jne 0x5b71d8
        pc = 0x5b7349; continue;
      case 0x5b7349:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b7349: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5b734d: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5b7351: mov eax, dword ptr [esp + 0x44]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5b7355: inc edx
        R.ecx = (R.add((R.ecx >>> 0), 0x9, 32)) | 0; // 5b7356: add ecx, 9
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5b7359: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 5b735a: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 5b735e: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 5b7362: mov dword ptr [esp + 0x44], eax
        if (!R.zf) { pc = 0x5b7194; continue; } // 5b7366: jne 0x5b7194
        pc = 0x5b736c; continue;
      case 0x5b736c:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5b736c: mov eax, dword ptr [esp + 0x20]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5b7370: inc eax
        R.sub((R.eax >>> 0), 0x2, 32); // 5b7371: cmp eax, 2
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5b7374: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x5b7179; continue; } // 5b7378: jl 0x5b7179
        pc = 0x5b737e; continue;
      case 0x5b737e:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5b737e: mov eax, dword ptr [esp + 0x24]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5b7382: add eax, 2
        R.sub((R.eax >>> 0), 0x16, 32); // 5b7385: cmp eax, 0x16
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5b7388: mov dword ptr [esp + 0x24], eax
        if (R.cL) { pc = 0x5b7171; continue; } // 5b738c: jl 0x5b7171
        pc = 0x5b7392; continue;
      case 0x5b7392:
        R.edi = (R.pop()) | 0; // 5b7392: pop edi
        R.esi = (R.pop()) | 0; // 5b7393: pop esi
        R.ebp = (R.pop()) | 0; // 5b7394: pop ebp
        R.eax = (0x1) | 0; // 5b7395: mov eax, 1
        R.ebx = (R.pop()) | 0; // 5b739a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 5b739b: add esp, 0x48
        return R.ret(0); // 5b739e: ret 
      default: throw new Error(`f_5b7160: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
