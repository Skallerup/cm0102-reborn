// 0x936060 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_936060(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x936060;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x936060:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 936060: sub esp, 0xc
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 936063: mov edx, dword ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 936067: push ebx
        R.push((R.ebp >>> 0)); // 936068: push ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 936069: xor eax, eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 93606b: xor ebp, ebp
        R.sub(R.m.u16(((R.edx + 0x4) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 93606d: cmp word ptr [edx + 4], ax
        R.push((R.esi >>> 0)); // 936071: push esi
        R.push((R.edi >>> 0)); // 936072: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 936073: mov dword ptr [esp + 0x10], ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 936077: mov dword ptr [esp + 0x14], eax
        if (R.cLE) { pc = 0x9361d9; continue; } // 93607b: jle 0x9361d9
        pc = 0x936081; continue;
      case 0x936081:
        R.sub((R.ebp >>> 0), R.m.u32(((R.edx + 0x54) | 0) >>> 0), 32); // 936081: cmp ebp, dword ptr [edx + 0x54]
        if (!R.cL) { pc = 0x9361d9; continue; } // 936084: jge 0x9361d9
        pc = 0x93608a; continue;
      case 0x93608a:
        R.ecx = (R.m.u32(((R.edx + 0xa) | 0) >>> 0)) | 0; // 93608a: mov ecx, dword ptr [edx + 0xa]
        R.esi = (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93608d: movsx esi, word ptr [ecx + eax*2]
        R.ecx = (R.m.u32(((R.edx + 0x6) | 0) >>> 0)) | 0; // 936091: mov ecx, dword ptr [edx + 6]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 936094: mov dword ptr [esp + 0x18], esi
        R.ecx = (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 936098: movsx ecx, word ptr [ecx + eax*2]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 93609c: cmp ecx, esi
        if (!R.cL) { pc = 0x9361c8; continue; } // 93609e: jge 0x9361c8
        pc = 0x9360a4; continue;
      case 0x9360a4:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 9360a4: mov eax, dword ptr [esp + 0x24]
        R.eax = (((R.eax + R.ebp * 8) | 0)) | 0; // 9360a8: lea eax, [eax + ebp*8]
        pc = 0x9360ab; continue;
      case 0x9360ab:
        R.esi = (R.m.u32(((R.edx + 0x34) | 0) >>> 0)) | 0; // 9360ab: mov esi, dword ptr [edx + 0x34]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9360ae: xor ebx, ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 9360b0: mov dword ptr [esp + 0x20], 0
        R.esi = (((R.m.u16(((R.esi + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9360b8: movsx esi, word ptr [esi + ecx*2]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 9360bc: test esi, esi
        if (R.cL) { pc = 0x9360c5; continue; } // 9360be: jl 0x9360c5
        pc = 0x9360c0; continue;
      case 0x9360c0:
        R.ebx = (0x1) | 0; // 9360c0: mov ebx, 1
        pc = 0x9360c5; continue;
      case 0x9360c5:
        R.edi = (R.m.u32(((R.edx + 0x38) | 0) >>> 0)) | 0; // 9360c5: mov edi, dword ptr [edx + 0x38]
        R.edi = (((R.m.u16(((R.edi + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9360c8: movsx edi, word ptr [edi + ecx*2]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 9360cc: test edi, edi
        if (R.cL) { pc = 0x9360da; continue; } // 9360ce: jl 0x9360da
        pc = 0x9360d0; continue;
      case 0x9360d0:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 9360d0: mov dword ptr [esp + 0x20], 1
        pc = 0x9360e2; continue; // 9360d8: jmp 0x9360e2
      case 0x9360da:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 9360da: test ebx, ebx
        if (R.zf) { pc = 0x9361b3; continue; } // 9360dc: je 0x9361b3
        pc = 0x9360e2; continue;
      case 0x9360e2:
        R.ebp = (R.m.u32(((R.edx + 0x28) | 0) >>> 0)) | 0; // 9360e2: mov ebp, dword ptr [edx + 0x28]
        R.logic(R.m.u8(((R.ebp + R.ecx * 2) | 0) >>> 0) & 0x40, 8); // 9360e5: test byte ptr [ebp + ecx*2], 0x40
        if (R.zf) { pc = 0x936107; continue; } // 9360ea: je 0x936107
        pc = 0x9360ec; continue;
      case 0x9360ec:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9360ec: mov ebp, dword ptr [esp + 0x10]
        R.m.w8(((R.eax) | 0) >>> 0, 0x1); // 9360f0: mov byte ptr [eax], 1
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1); // 9360f3: mov byte ptr [eax + 3], 1
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 9360f7: mov word ptr [eax + 4], cx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 9360fb: inc ebp
        R.m.w16(((R.eax + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 9360fc: mov word ptr [eax + 6], cx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 936100: mov dword ptr [esp + 0x10], ebp
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 936104: add eax, 8
        pc = 0x936107; continue;
      case 0x936107:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 936107: test ebx, ebx
        if (R.zf) { pc = 0x936140; continue; } // 936109: je 0x936140
        pc = 0x93610b; continue;
      case 0x93610b:
        R.ebx = (R.m.u32(((R.edx + 0x34) | 0) >>> 0)) | 0; // 93610b: mov ebx, dword ptr [edx + 0x34]
        R.ebx = (((R.m.u16(((R.ebx + R.esi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93610e: movsx ebx, word ptr [ebx + esi*2]
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 936112: cmp ebx, ecx
        if (R.zf) { pc = 0x936121; continue; } // 936114: je 0x936121
        pc = 0x936116; continue;
      case 0x936116:
        R.ebx = (R.m.u32(((R.edx + 0x38) | 0) >>> 0)) | 0; // 936116: mov ebx, dword ptr [edx + 0x38]
        R.ebx = (((R.m.u16(((R.ebx + R.esi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 936119: movsx ebx, word ptr [ebx + esi*2]
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 93611d: cmp ebx, ecx
        if (!R.zf) { pc = 0x936140; continue; } // 93611f: jne 0x936140
        pc = 0x936121; continue;
      case 0x936121:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 936121: mov ebp, dword ptr [esp + 0x10]
        R.m.w8(((R.eax) | 0) >>> 0, 0x3); // 936125: mov byte ptr [eax], 3
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x5); // 936128: mov byte ptr [eax + 3], 5
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x1); // 93612c: mov byte ptr [eax + 2], 1
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 936130: mov word ptr [eax + 4], si
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 936134: inc ebp
        R.m.w16(((R.eax + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 936135: mov word ptr [eax + 6], cx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 936139: mov dword ptr [esp + 0x10], ebp
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 93613d: add eax, 8
        pc = 0x936140; continue;
      case 0x936140:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 936140: mov ebx, dword ptr [esp + 0x20]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 936144: test ebx, ebx
        if (R.zf) { pc = 0x9361b3; continue; } // 936146: je 0x9361b3
        pc = 0x936148; continue;
      case 0x936148:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 936148: cmp edi, esi
        if (!R.zf) { pc = 0x936177; continue; } // 93614a: jne 0x936177
        pc = 0x93614c; continue;
      case 0x93614c:
        R.esi = (R.m.u32(((R.edx + 0x4c) | 0) >>> 0)) | 0; // 93614c: mov esi, dword ptr [edx + 0x4c]
        R.ebx = (R.m.u32(((R.edx + 0x44) | 0) >>> 0)) | 0; // 93614f: mov ebx, dword ptr [edx + 0x44]
        R.ebp = (R.m.u32(((R.edx + 0x40) | 0) >>> 0)) | 0; // 936152: mov ebp, dword ptr [edx + 0x40]
        R.esi = (R.m.u32(((R.esi + R.ecx * 4) | 0) >>> 0)) | 0; // 936155: mov esi, dword ptr [esi + ecx*4]
        { const p = BigInt(((R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 936158: imul esi, dword ptr [ebx + ecx*4]
        R.ebx = (R.m.u32(((R.edx + 0x48) | 0) >>> 0)) | 0; // 93615c: mov ebx, dword ptr [edx + 0x48]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 93615f: mov ebx, dword ptr [ebx + ecx*4]
        { const p = BigInt(((R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0)) * BigInt((((R.ebx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebx = (Number(BigInt.asIntN(32, p))) | 0; } // 936162: imul ebx, dword ptr [ebp + ecx*4]
        R.esi = (R.add((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 936167: add esi, ebx
        R.esi = (R.logic((R.esi >>> 0) & 0xffffc000, 32)) | 0; // 936169: and esi, 0xffffc000
        R.sub((R.esi >>> 0), 0xddb4000, 32); // 93616f: cmp esi, 0xddb4000
        if (!R.cLE) { pc = 0x9361b3; continue; } // 936175: jg 0x9361b3
        pc = 0x936177; continue;
      case 0x936177:
        R.esi = (R.m.u32(((R.edx + 0x34) | 0) >>> 0)) | 0; // 936177: mov esi, dword ptr [edx + 0x34]
        R.esi = (((R.m.u16(((R.esi + R.edi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93617a: movsx esi, word ptr [esi + edi*2]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 93617e: cmp esi, ecx
        if (R.zf) { pc = 0x93618d; continue; } // 936180: je 0x93618d
        pc = 0x936182; continue;
      case 0x936182:
        R.esi = (R.m.u32(((R.edx + 0x38) | 0) >>> 0)) | 0; // 936182: mov esi, dword ptr [edx + 0x38]
        R.esi = (((R.m.u16(((R.esi + R.edi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 936185: movsx esi, word ptr [esi + edi*2]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 936189: cmp esi, ecx
        if (!R.zf) { pc = 0x9361b3; continue; } // 93618b: jne 0x9361b3
        pc = 0x93618d; continue;
      case 0x93618d:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93618d: mov ebp, dword ptr [esp + 0x10]
        R.m.w8(((R.eax) | 0) >>> 0, 0x3); // 936191: mov byte ptr [eax], 3
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x5); // 936194: mov byte ptr [eax + 3], 5
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x0); // 936198: mov byte ptr [eax + 2], 0
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93619c: mov word ptr [eax + 4], di
        R.m.w16(((R.eax + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 9361a0: mov word ptr [eax + 6], cx
        R.esi = (R.m.u32(((R.edx + 0x54) | 0) >>> 0)) | 0; // 9361a4: mov esi, dword ptr [edx + 0x54]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 9361a7: inc ebp
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 9361a8: add eax, 8
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 9361ab: cmp ebp, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 9361ad: mov dword ptr [esp + 0x10], ebp
        if (!R.cL) { pc = 0x9361c4; continue; } // 9361b1: jge 0x9361c4
        pc = 0x9361b3; continue;
      case 0x9361b3:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9361b3: mov esi, dword ptr [esp + 0x18]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 9361b7: inc ecx
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 9361b8: cmp ecx, esi
        if (R.cLE) { pc = 0x9360ab; continue; } // 9361ba: jle 0x9360ab
        pc = 0x9361c0; continue;
      case 0x9361c0:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9361c0: mov ebp, dword ptr [esp + 0x10]
        pc = 0x9361c4; continue;
      case 0x9361c4:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9361c4: mov eax, dword ptr [esp + 0x14]
        pc = 0x9361c8; continue;
      case 0x9361c8:
        R.ecx = (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 9361c8: movsx ecx, word ptr [edx + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 9361cc: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 9361cd: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 9361cf: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x936081; continue; } // 9361d3: jl 0x936081
        pc = 0x9361d9; continue;
      case 0x9361d9:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 9361d9: test ebp, ebp
        if (R.cLE) { pc = 0x936239; continue; } // 9361db: jle 0x936239
        pc = 0x9361dd; continue;
      case 0x9361dd:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 9361dd: mov eax, dword ptr [esp + 0x24]
        R.edi = ((R.ebp >>> 0)) | 0; // 9361e1: mov edi, ebp
        R.esi = (((R.eax + 0x1) | 0)) | 0; // 9361e3: lea esi, [eax + 1]
        pc = 0x9361e6; continue;
      case 0x9361e6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9361e6: mov cl, byte ptr [esi + 1]
        R.eax = (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 9361e9: movsx eax, word ptr [esi + 5]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 9361ed: test cl, cl
        if (R.zf) { pc = 0x9361fc; continue; } // 9361ef: je 0x9361fc
        pc = 0x9361f1; continue;
      case 0x9361f1:
        R.ecx = (R.m.u32(((R.edx + 0x40) | 0) >>> 0)) | 0; // 9361f1: mov ecx, dword ptr [edx + 0x40]
        R.ebx = (R.m.u32(((R.edx + 0x44) | 0) >>> 0)) | 0; // 9361f4: mov ebx, dword ptr [edx + 0x44]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 9361f7: mov ecx, dword ptr [ecx + eax*4]
        pc = 0x936205; continue; // 9361fa: jmp 0x936205
      case 0x9361fc:
        R.ecx = (R.m.u32(((R.edx + 0x48) | 0) >>> 0)) | 0; // 9361fc: mov ecx, dword ptr [edx + 0x48]
        R.ebx = (R.m.u32(((R.edx + 0x4c) | 0) >>> 0)) | 0; // 9361ff: mov ebx, dword ptr [edx + 0x4c]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 936202: mov ecx, dword ptr [ecx + eax*4]
        pc = 0x936205; continue;
      case 0x936205:
        R.eax = (R.m.u32(((R.ebx + R.eax * 4) | 0) >>> 0)) | 0; // 936205: mov eax, dword ptr [ebx + eax*4]
        R.sub((R.ecx >>> 0), 0x3dd2, 32); // 936208: cmp ecx, 0x3dd2
        if (!R.cLE) { pc = 0x936230; continue; } // 93620e: jg 0x936230
        pc = 0x936210; continue;
      case 0x936210:
        R.sub((R.ecx >>> 0), 0xffffc22e, 32); // 936210: cmp ecx, 0xffffc22e
        if (R.cL) { pc = 0x936230; continue; } // 936216: jl 0x936230
        pc = 0x936218; continue;
      case 0x936218:
        R.sub((R.eax >>> 0), 0x3dd2, 32); // 936218: cmp eax, 0x3dd2
        if (!R.cLE) { pc = 0x93622b; continue; } // 93621d: jg 0x93622b
        pc = 0x93621f; continue;
      case 0x93621f:
        R.sub((R.eax >>> 0), 0xffffc22e, 32); // 93621f: cmp eax, 0xffffc22e
        if (R.cL) { pc = 0x93622b; continue; } // 936224: jl 0x93622b
        pc = 0x936226; continue;
      case 0x936226:
        R.m.w8(((R.esi) | 0) >>> 0, 0xff); // 936226: mov byte ptr [esi], 0xff
        pc = 0x936233; continue; // 936229: jmp 0x936233
      case 0x93622b:
        R.m.w8(((R.esi) | 0) >>> 0, 0x1); // 93622b: mov byte ptr [esi], 1
        pc = 0x936233; continue; // 93622e: jmp 0x936233
      case 0x936230:
        R.m.w8(((R.esi) | 0) >>> 0, 0x2); // 936230: mov byte ptr [esi], 2
        pc = 0x936233; continue;
      case 0x936233:
        R.esi = (R.add((R.esi >>> 0), 0x8, 32)) | 0; // 936233: add esi, 8
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 936236: dec edi
        if (!R.zf) { pc = 0x9361e6; continue; } // 936237: jne 0x9361e6
        pc = 0x936239; continue;
      case 0x936239:
        R.ebx = (((R.ebp + -0x1) | 0)) | 0; // 936239: lea ebx, [ebp - 1]
        pc = 0x936242; continue; // 93623c: jmp 0x936242
      case 0x93623e:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93623e: mov ebp, dword ptr [esp + 0x10]
        pc = 0x936242; continue;
      case 0x936242:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 936242: xor esi, esi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 936244: test ebx, ebx
        if (R.cLE) { pc = 0x936293; continue; } // 936246: jle 0x936293
        pc = 0x936248; continue;
      case 0x936248:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 936248: mov edx, dword ptr [esp + 0x24]
        R.edi = ((R.ebx >>> 0)) | 0; // 93624c: mov edi, ebx
        R.eax = (((R.edx + 0x8) | 0)) | 0; // 93624e: lea eax, [edx + 8]
        pc = 0x936251; continue;
      case 0x936251:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + -0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 936251: mov cl, byte ptr [eax - 5]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 936254: mov dl, byte ptr [eax + 3]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 936257: cmp cl, dl
        if (R.cBE) { pc = 0x936276; continue; } // 936259: jbe 0x936276
        pc = 0x93625b; continue;
      case 0x93625b:
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 93625b: mov ebp, dword ptr [eax]
        R.ecx = (R.m.u32(((R.eax + -0x8) | 0) >>> 0)) | 0; // 93625d: mov ecx, dword ptr [eax - 8]
        R.edx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 936260: mov edx, dword ptr [eax - 4]
        R.m.w32(((R.eax + -0x8) | 0) >>> 0, (R.ebp >>> 0)); // 936263: mov dword ptr [eax - 8], ebp
        R.ebp = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 936266: mov ebp, dword ptr [eax + 4]
        R.esi = (0x1) | 0; // 936269: mov esi, 1
        R.m.w32(((R.eax + -0x4) | 0) >>> 0, (R.ebp >>> 0)); // 93626e: mov dword ptr [eax - 4], ebp
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 936271: mov dword ptr [eax], ecx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 936273: mov dword ptr [eax + 4], edx
        pc = 0x936276; continue;
      case 0x936276:
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 936276: add eax, 8
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 936279: dec edi
        if (!R.zf) { pc = 0x936251; continue; } // 93627a: jne 0x936251
        pc = 0x93627c; continue;
      case 0x93627c:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 93627c: test esi, esi
        if (!R.zf) { pc = 0x93623e; continue; } // 93627e: jne 0x93623e
        pc = 0x936280; continue;
      case 0x936280:
        R.edx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 936280: movsx edx, word ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 936285: mov eax, dword ptr [esp + 0x28]
        R.edi = (R.pop()) | 0; // 936289: pop edi
        R.esi = (R.pop()) | 0; // 93628a: pop esi
        R.ebp = (R.pop()) | 0; // 93628b: pop ebp
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 93628c: mov dword ptr [eax], edx
        R.ebx = (R.pop()) | 0; // 93628e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 93628f: add esp, 0xc
        return R.ret(0); // 936292: ret 
      case 0x936293:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 936293: mov edx, dword ptr [esp + 0x28]
        R.edi = (R.pop()) | 0; // 936297: pop edi
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 936298: movsx ecx, bp
        R.esi = (R.pop()) | 0; // 93629b: pop esi
        R.ebp = (R.pop()) | 0; // 93629c: pop ebp
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 93629d: mov dword ptr [edx], ecx
        R.ebx = (R.pop()) | 0; // 93629f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 9362a0: add esp, 0xc
        return R.ret(0); // 9362a3: ret 
      default: throw new Error(`f_936060: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
