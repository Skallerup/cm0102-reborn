// 0x5c6350 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 53b900=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c6350(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c6350;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c6350:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 5c6350: sub esp, 8
        R.push((R.ebx >>> 0)); // 5c6353: push ebx
        R.push((R.ebp >>> 0)); // 5c6354: push ebp
        R.push((R.esi >>> 0)); // 5c6355: push esi
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c6356: mov esi, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 5c635a: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5c635b: xor edi, edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c635d: mov eax, dword ptr [esi]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 5c635f: mov dword ptr [esp + 0x14], edi
        R.push((R.eax >>> 0)); // 5c6363: push eax
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x0); // 5c6364: mov byte ptr [esp + 0x16], 0
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5c6369: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c636e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c6371: test eax, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c6373: mov eax, dword ptr [esi]
        if (R.zf) { pc = 0x5c6426; continue; } // 5c6375: je 0x5c6426
        pc = 0x5c637b; continue;
      case 0x5c637b:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5c637b: mov ecx, dword ptr [eax + 0x53]
        R.esi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5c637e: mov esi, dword ptr [0xae23a8]
        R.ebp = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 5c6384: mov ebp, dword ptr [ecx + 0x71]
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c6387: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 5c638e: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5c6393: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5c6395: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5c6398: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5c639a: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c639d: add edx, eax
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5c639f: mov eax, dword ptr [0xae2350]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c63a4: inc dl
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c63a6: cmp eax, edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5c63a8: mov byte ptr [esp + 0x13], dl
        if (R.cLE) { pc = 0x5c64d3; continue; } // 5c63ac: jle 0x5c64d3
        pc = 0x5c63b2; continue;
      case 0x5c63b2:
        R.sub(R.m.u32(((R.esi + 0x71) | 0) >>> 0), (R.ebp >>> 0), 32); // 5c63b2: cmp dword ptr [esi + 0x71], ebp
        if (!R.zf) { pc = 0x5c640d; continue; } // 5c63b5: jne 0x5c640d
        pc = 0x5c63b7; continue;
      case 0x5c63b7:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c63b7: movsx cx, dl
        R.sub(R.m.u16(((R.esi + 0x8e) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5c63bb: cmp word ptr [esi + 0x8e], cx
        if (!R.cLE) { pc = 0x5c640d; continue; } // 5c63c2: jg 0x5c640d
        pc = 0x5c63c4; continue;
      case 0x5c63c4:
        R.push(0x5); // 5c63c4: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c63c6: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c63cb: mov dl, byte ptr [esi + 0x8e]
        R.ebx = ((R.eax >>> 0)) | 0; // 5c63d1: mov ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c63d3: mov al, byte ptr [esp + 0x16]
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5c63d7: sub dl, 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c63da: add bl, dl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c63dc: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5c63df: cmp bl, al
        if (R.cLE) { pc = 0x5c63f4; continue; } // 5c63e1: jle 0x5c63f4
        pc = 0x5c63e3; continue;
      case 0x5c63e3:
        R.push((R.esi >>> 0)); // 5c63e3: push esi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 5c63e4: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c63e9: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c63ec: mov dword ptr [esp + 0x14], eax
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c63f0: mov byte ptr [esp + 0x12], bl
        pc = 0x5c63f4; continue;
      case 0x5c63f4:
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c63f4: movsx eax, byte ptr [esp + 0x13]
        R.ecx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c63f9: movsx ecx, byte ptr [esp + 0x12]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 5c63fe: sub eax, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5c6401: cmp ecx, eax
        if (!R.cLE) { pc = 0x5c64be; continue; } // 5c6403: jg 0x5c64be
        pc = 0x5c6409; continue;
      case 0x5c6409:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c6409: mov dl, byte ptr [esp + 0x13]
        pc = 0x5c640d; continue;
      case 0x5c640d:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5c640d: mov ecx, dword ptr [0xae2350]
        R.esi = (R.add((R.esi >>> 0), 0x122, 32)) | 0; // 5c6413: add esi, 0x122
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5c6419: inc edi
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c641a: movsx eax, di
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5c641d: cmp eax, ecx
        if (R.cL) { pc = 0x5c63b2; continue; } // 5c641f: jl 0x5c63b2
        pc = 0x5c6421; continue;
      case 0x5c6421:
        pc = 0x5c64be; continue; // 5c6421: jmp 0x5c64be
      case 0x5c6426:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c6426: movsx ecx, word ptr [eax + 0x80]
        R.ebp = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5c642d: mov ebp, dword ptr [eax + 0x53]
        R.eax = (0x10624dd3) | 0; // 5c6430: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5c6435: imul ecx
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5c6437: mov eax, dword ptr [0xae235c]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c643c: mov esi, dword ptr [0xae23b4]
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5c6442: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 5c6445: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5c6447: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c644a: add edx, ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c644c: inc dl
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c644e: cmp eax, edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5c6450: mov byte ptr [esp + 0x13], dl
        if (R.cLE) { pc = 0x5c64d3; continue; } // 5c6454: jle 0x5c64d3
        pc = 0x5c6456; continue;
      case 0x5c6456:
        R.sub(R.m.u32(((R.esi + 0x53) | 0) >>> 0), (R.ebp >>> 0), 32); // 5c6456: cmp dword ptr [esi + 0x53], ebp
        if (!R.zf) { pc = 0x5c64ab; continue; } // 5c6459: jne 0x5c64ab
        pc = 0x5c645b; continue;
      case 0x5c645b:
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c645b: movsx ecx, word ptr [esi + 0x80]
        R.eax = (0x10624dd3) | 0; // 5c6462: mov eax, 0x10624dd3
        R.push(0x5); // 5c6467: push 5
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5c6469: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5c646b: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5c646e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5c6470: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c6473: add edx, eax
        R.ebx = ((R.edx >>> 0)) | 0; // 5c6475: mov ebx, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c6477: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5c647c: mov cl, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c647e: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5c6481: sub cl, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c6484: add al, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c6486: mov cl, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 5c648a: cmp al, cl
        if (!R.cLE) { pc = 0x5c64ab; continue; } // 5c648c: jg 0x5c64ab
        pc = 0x5c648e; continue;
      case 0x5c648e:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0x12) | 0) >>> 0), 8); // 5c648e: cmp al, byte ptr [esp + 0x12]
        if (R.cLE) { pc = 0x5c649c; continue; } // 5c6492: jle 0x5c649c
        pc = 0x5c6494; continue;
      case 0x5c6494:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 5c6494: mov dword ptr [esp + 0x14], esi
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c6498: mov byte ptr [esp + 0x12], bl
        pc = 0x5c649c; continue;
      case 0x5c649c:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c649c: movsx eax, byte ptr [esp + 0x12]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c64a1: movsx edx, cl
        R.edx = (R.sub((R.edx >>> 0), 0x4, 32)) | 0; // 5c64a4: sub edx, 4
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5c64a7: cmp eax, edx
        if (!R.cLE) { pc = 0x5c64be; continue; } // 5c64a9: jg 0x5c64be
        pc = 0x5c64ab; continue;
      case 0x5c64ab:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5c64ab: mov eax, dword ptr [0xae235c]
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 5c64b0: add esi, 0x245
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5c64b6: inc edi
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c64b7: movsx ecx, di
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5c64ba: cmp ecx, eax
        if (R.cL) { pc = 0x5c6456; continue; } // 5c64bc: jl 0x5c6456
        pc = 0x5c64be; continue;
      case 0x5c64be:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c64be: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c64c2: test eax, eax
        if (R.zf) { pc = 0x5c64d3; continue; } // 5c64c4: je 0x5c64d3
        pc = 0x5c64c6; continue;
      case 0x5c64c6:
        R.edx = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c64c6: movsx edx, byte ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c64cb: mov ecx, dword ptr [esp + 0x1c]
        R.m.w32(((R.ecx + R.edx * 4 + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 5c64cf: mov dword ptr [ecx + edx*4 + 0x15], eax
        pc = 0x5c64d3; continue;
      case 0x5c64d3:
        R.edi = (R.pop()) | 0; // 5c64d3: pop edi
        R.esi = (R.pop()) | 0; // 5c64d4: pop esi
        R.ebp = (R.pop()) | 0; // 5c64d5: pop ebp
        R.ebx = (R.pop()) | 0; // 5c64d6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5c64d7: add esp, 8
        return R.ret(2); // 5c64da: ret 8
      default: throw new Error(`f_5c6350: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
