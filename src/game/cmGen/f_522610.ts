// 0x522610 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_522610(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x522610;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x522610:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 522610: sub esp, 0x14
        R.push((R.esi >>> 0)); // 522613: push esi
        R.push((R.edi >>> 0)); // 522614: push edi
        R.esi = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 522615: movsx esi, word ptr [esp + 0x20]
        R.edi = (R.m.u32(((R.ecx + 0xa3) | 0) >>> 0)) | 0; // 52261a: mov edi, dword ptr [ecx + 0xa3]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 522620: xor eax, eax
        R.edx = (((R.esi + R.esi * 2) | 0)) | 0; // 522622: lea edx, [esi + esi*2]
        R.edx = (((R.esi + R.edx * 4) | 0)) | 0; // 522625: lea edx, [esi + edx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 522628: shl edx, 3
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 52262b: mov dword ptr [esp + 0x18], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.edi + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 52262f: mov dx, word ptr [edx + edi + 0x1a]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 522634: test dx, dx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 522637: mov dword ptr [esp + 0x20], edx
        if (R.cLE) { pc = 0x5228fb; continue; } // 52263b: jle 0x5228fb
        pc = 0x522641; continue;
      case 0x522641:
        R.push((R.ebx >>> 0)); // 522641: push ebx
        R.push((R.ebp >>> 0)); // 522642: push ebp
        pc = 0x522643; continue;
      case 0x522643:
        R.ebx = (((R.eax + 0x1) | 0)) | 0; // 522643: lea ebx, [eax + 1]
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x28) | 0) >>> 0), 16); // 522646: cmp bx, word ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 52264b: mov dword ptr [esp + 0x1c], ebx
        if (!R.cL) { pc = 0x5228d9; continue; } // 52264f: jge 0x5228d9
        pc = 0x522655; continue;
      case 0x522655:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 522655: movsx eax, ax
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 522658: mov edx, dword ptr [ecx + 0xad]
        R.edi = (((R.eax + R.eax * 2) | 0)) | 0; // 52265e: lea edi, [eax + eax*2]
        R.edx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 522661: mov edx, dword ptr [edx + esi*4]
        R.edi = (((R.edi + R.edi * 8) | 0)) | 0; // 522664: lea edi, [edi + edi*8]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 522667: shl edi, 1
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 522669: sub edi, eax
        R.eax = (((R.edi + R.edx) | 0)) | 0; // 52266b: lea eax, [edi + edx]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 52266e: mov dword ptr [esp + 0x18], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522672: mov ax, word ptr [eax]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 522675: mov word ptr [esp + 0x10], ax
        pc = 0x52267a; continue;
      case 0x52267a:
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0xffff, 16); // 52267a: cmp word ptr [esp + 0x10], -1
        if (R.zf) { pc = 0x5226c7; continue; } // 522680: je 0x5226c7
        pc = 0x522682; continue;
      case 0x522682:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 522682: movsx eax, bx
        R.edi = (((R.eax + R.eax * 2) | 0)) | 0; // 522685: lea edi, [eax + eax*2]
        R.edi = (((R.edi + R.edi * 8) | 0)) | 0; // 522688: lea edi, [edi + edi*8]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 52268b: shl edi, 1
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 52268d: sub edi, eax
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edi + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 52268f: mov bp, word ptr [edi + edx]
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 522693: cmp bp, -1
        if (R.zf) { pc = 0x5226c7; continue; } // 522697: je 0x5226c7
        pc = 0x522699; continue;
      case 0x522699:
        R.edi = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 522699: movsx edi, word ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.ecx + 0xa7) | 0) >>> 0)) | 0; // 52269e: mov eax, dword ptr [ecx + 0xa7]
        R.edi = (((R.edi + R.edi * 2) | 0)) | 0; // 5226a4: lea edi, [edi + edi*2]
        R.edi = (R.m.u32(((R.eax + R.edi * 2) | 0) >>> 0)) | 0; // 5226a7: mov edi, dword ptr [eax + edi*2]
        R.edi = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 5226aa: mov edi, dword ptr [edi + 0x69]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 5226ad: mov dword ptr [esp + 0x14], edi
        R.edi = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5226b1: movsx edi, bp
        R.edi = (((R.edi + R.edi * 2) | 0)) | 0; // 5226b4: lea edi, [edi + edi*2]
        R.edi = (R.m.u32(((R.eax + R.edi * 2) | 0) >>> 0)) | 0; // 5226b7: mov edi, dword ptr [eax + edi*2]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5226ba: mov eax, dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0x69) | 0) >>> 0), 32); // 5226be: cmp eax, dword ptr [edi + 0x69]
        if (!R.zf) { pc = 0x5226c7; continue; } // 5226c1: jne 0x5226c7
        pc = 0x5226c3; continue;
      case 0x5226c3:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5226c3: test eax, eax
        if (!R.zf) { pc = 0x52272f; continue; } // 5226c5: jne 0x52272f
        pc = 0x5226c7; continue;
      case 0x5226c7:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5226c7: mov eax, dword ptr [esp + 0x18]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5226cb: mov di, word ptr [eax + 2]
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 5226cf: cmp di, -1
        if (R.zf) { pc = 0x52271e; continue; } // 5226d3: je 0x52271e
        pc = 0x5226d5; continue;
      case 0x5226d5:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5226d5: movsx eax, bx
        R.ebp = (((R.eax + R.eax * 2) | 0)) | 0; // 5226d8: lea ebp, [eax + eax*2]
        R.ebp = (((R.ebp + R.ebp * 8) | 0)) | 0; // 5226db: lea ebp, [ebp + ebp*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x1, 32)) | 0; // 5226df: shl ebp, 1
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 5226e1: sub ebp, eax
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edx + R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5226e3: mov bp, word ptr [edx + ebp + 2]
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 5226e8: cmp bp, -1
        if (R.zf) { pc = 0x52271e; continue; } // 5226ec: je 0x52271e
        pc = 0x5226ee; continue;
      case 0x5226ee:
        R.eax = (R.m.u32(((R.ecx + 0xa7) | 0) >>> 0)) | 0; // 5226ee: mov eax, dword ptr [ecx + 0xa7]
        R.edi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5226f4: movsx edi, di
        R.edi = (((R.edi + R.edi * 2) | 0)) | 0; // 5226f7: lea edi, [edi + edi*2]
        R.edi = (R.m.u32(((R.eax + R.edi * 2) | 0) >>> 0)) | 0; // 5226fa: mov edi, dword ptr [eax + edi*2]
        R.edi = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 5226fd: mov edi, dword ptr [edi + 0x69]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 522700: mov dword ptr [esp + 0x14], edi
        R.edi = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 522704: movsx edi, bp
        R.edi = (((R.edi + R.edi * 2) | 0)) | 0; // 522707: lea edi, [edi + edi*2]
        R.edi = (R.m.u32(((R.eax + R.edi * 2) | 0) >>> 0)) | 0; // 52270a: mov edi, dword ptr [eax + edi*2]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 52270d: mov eax, dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0x69) | 0) >>> 0), 32); // 522711: cmp eax, dword ptr [edi + 0x69]
        if (!R.zf) { pc = 0x52271e; continue; } // 522714: jne 0x52271e
        pc = 0x522716; continue;
      case 0x522716:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 522716: test eax, eax
        if (!R.zf) { pc = 0x5227fb; continue; } // 522718: jne 0x5227fb
        pc = 0x52271e; continue;
      case 0x52271e:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 52271e: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x28) | 0) >>> 0), 16); // 52271f: cmp bx, word ptr [esp + 0x28]
        if (R.cL) { pc = 0x52267a; continue; } // 522724: jl 0x52267a
        pc = 0x52272a; continue;
      case 0x52272a:
        pc = 0x5228d9; continue; // 52272a: jmp 0x5228d9
      case 0x52272f:
        R.edi = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 52272f: movsx edi, bx
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 522732: lea eax, [edi + edi*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 522735: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 522738: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 52273a: sub eax, edi
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 52273c: mov bp, word ptr [eax + edx + 0xa]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522741: mov di, word ptr [eax + edx]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522745: mov bx, word ptr [eax + edx + 0xe]
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 52274a: mov word ptr [esp + 0x28], bp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 52274f: mov bp, word ptr [eax + edx + 2]
        R.m.w16(((R.eax + R.edx) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 522754: mov word ptr [eax + edx], bp
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 522758: mov edx, dword ptr [ecx + 0xad]
        R.edx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 52275e: mov edx, dword ptr [edx + esi*4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 522761: add edx, eax
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edx + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522763: mov bp, word ptr [edx + 0x10]
        R.m.w16(((R.edx + 0xe) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 522767: mov word ptr [edx + 0xe], bp
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 52276b: mov edx, dword ptr [ecx + 0xad]
        R.edx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 522771: mov edx, dword ptr [edx + esi*4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 522774: add edx, eax
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522776: mov bp, word ptr [edx + 0xc]
        R.m.w16(((R.edx + 0xa) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 52277a: mov word ptr [edx + 0xa], bp
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 52277e: mov edx, dword ptr [ecx + 0xad]
        R.edx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 522784: mov edx, dword ptr [edx + esi*4]
        R.m.w16(((R.edx + R.eax + 0x2) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 522787: mov word ptr [edx + eax + 2], di
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 52278c: mov edx, dword ptr [ecx + 0xad]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522792: mov di, word ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 522797: mov edx, dword ptr [edx + esi*4]
        R.m.w16(((R.edx + R.eax + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 52279a: mov word ptr [edx + eax + 0x10], bx
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 52279f: mov edx, dword ptr [ecx + 0xad]
        R.edx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 5227a5: mov edx, dword ptr [edx + esi*4]
        R.m.w16(((R.edx + R.eax + 0xc) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5227a8: mov word ptr [edx + eax + 0xc], di
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 5227ad: mov edx, dword ptr [ecx + 0xad]
        R.edi = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 5227b3: mov edi, dword ptr [edx + esi*4]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 5227b6: add edi, eax
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.edi + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5227b8: mov bx, word ptr [edi + 0xe]
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 5227bc: cmp bx, -1
        if (R.zf) { pc = 0x5227dd; continue; } // 5227c0: je 0x5227dd
        pc = 0x5227c2; continue;
      case 0x5227c2:
        R.edi = (((R.m.u16(((R.edi + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 5227c2: movsx edi, word ptr [edi + 0xa]
        R.ebp = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5227c6: movsx ebp, bx
        R.ebx = (((R.edi + R.edi * 2) | 0)) | 0; // 5227c9: lea ebx, [edi + edi*2]
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 5227cc: mov edx, dword ptr [edx + ebp*4]
        R.ebx = (((R.ebx + R.ebx * 8) | 0)) | 0; // 5227cf: lea ebx, [ebx + ebx*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 5227d2: shl ebx, 1
        R.ebx = (R.sub((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 5227d4: sub ebx, edi
        R.m.w16(((R.edx + R.ebx + 0x8) | 0) >>> 0, 0x1); // 5227d6: mov word ptr [edx + ebx + 8], 1
        pc = 0x5227dd; continue;
      case 0x5227dd:
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 5227dd: mov edx, dword ptr [ecx + 0xad]
        R.edi = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 5227e3: mov edi, dword ptr [edx + esi*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5227e6: add eax, edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5227e8: mov di, word ptr [eax + 0x10]
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 5227ec: cmp di, -1
        if (R.zf) { pc = 0x5228d9; continue; } // 5227f0: je 0x5228d9
        pc = 0x5227f6; continue;
      case 0x5227f6:
        pc = 0x5228be; continue; // 5227f6: jmp 0x5228be
      case 0x5227fb:
        R.edi = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5227fb: movsx edi, bx
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 5227fe: lea eax, [edi + edi*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 522801: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 522804: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 522806: sub eax, edi
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522808: mov bp, word ptr [eax + edx + 0xa]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 52280d: mov di, word ptr [eax + edx]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522811: mov bx, word ptr [eax + edx + 0xe]
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 522816: mov word ptr [esp + 0x28], bp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 52281b: mov bp, word ptr [eax + edx + 2]
        R.m.w16(((R.eax + R.edx) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 522820: mov word ptr [eax + edx], bp
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 522824: mov edx, dword ptr [ecx + 0xad]
        R.edx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 52282a: mov edx, dword ptr [edx + esi*4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 52282d: add edx, eax
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edx + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 52282f: mov bp, word ptr [edx + 0x10]
        R.m.w16(((R.edx + 0xe) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 522833: mov word ptr [edx + 0xe], bp
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 522837: mov edx, dword ptr [ecx + 0xad]
        R.edx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 52283d: mov edx, dword ptr [edx + esi*4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 522840: add edx, eax
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522842: mov bp, word ptr [edx + 0xc]
        R.m.w16(((R.edx + 0xa) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 522846: mov word ptr [edx + 0xa], bp
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 52284a: mov edx, dword ptr [ecx + 0xad]
        R.edx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 522850: mov edx, dword ptr [edx + esi*4]
        R.m.w16(((R.edx + R.eax + 0x2) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 522853: mov word ptr [edx + eax + 2], di
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 522858: mov edx, dword ptr [ecx + 0xad]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 52285e: mov di, word ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 522863: mov edx, dword ptr [edx + esi*4]
        R.m.w16(((R.edx + R.eax + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 522866: mov word ptr [edx + eax + 0x10], bx
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 52286b: mov edx, dword ptr [ecx + 0xad]
        R.edx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 522871: mov edx, dword ptr [edx + esi*4]
        R.m.w16(((R.edx + R.eax + 0xc) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 522874: mov word ptr [edx + eax + 0xc], di
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 522879: mov edx, dword ptr [ecx + 0xad]
        R.edi = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 52287f: mov edi, dword ptr [edx + esi*4]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 522882: add edi, eax
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.edi + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522884: mov bx, word ptr [edi + 0xe]
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 522888: cmp bx, -1
        if (R.zf) { pc = 0x5228a9; continue; } // 52288c: je 0x5228a9
        pc = 0x52288e; continue;
      case 0x52288e:
        R.edi = (((R.m.u16(((R.edi + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 52288e: movsx edi, word ptr [edi + 0xa]
        R.ebp = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 522892: movsx ebp, bx
        R.ebx = (((R.edi + R.edi * 2) | 0)) | 0; // 522895: lea ebx, [edi + edi*2]
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 522898: mov edx, dword ptr [edx + ebp*4]
        R.ebx = (((R.ebx + R.ebx * 8) | 0)) | 0; // 52289b: lea ebx, [ebx + ebx*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 52289e: shl ebx, 1
        R.ebx = (R.sub((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 5228a0: sub ebx, edi
        R.m.w16(((R.edx + R.ebx + 0x8) | 0) >>> 0, 0x1); // 5228a2: mov word ptr [edx + ebx + 8], 1
        pc = 0x5228a9; continue;
      case 0x5228a9:
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 5228a9: mov edx, dword ptr [ecx + 0xad]
        R.edi = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 5228af: mov edi, dword ptr [edx + esi*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5228b2: add eax, edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5228b4: mov di, word ptr [eax + 0x10]
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 5228b8: cmp di, -1
        if (R.zf) { pc = 0x5228d9; continue; } // 5228bc: je 0x5228d9
        pc = 0x5228be; continue;
      case 0x5228be:
        R.eax = (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 5228be: movsx eax, word ptr [eax + 0xc]
        R.ebx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5228c2: movsx ebx, di
        R.edi = (((R.eax + R.eax * 2) | 0)) | 0; // 5228c5: lea edi, [eax + eax*2]
        R.edi = (((R.edi + R.edi * 8) | 0)) | 0; // 5228c8: lea edi, [edi + edi*8]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 5228cb: shl edi, 1
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 5228cd: sub edi, eax
        R.eax = (R.m.u32(((R.edx + R.ebx * 4) | 0) >>> 0)) | 0; // 5228cf: mov eax, dword ptr [edx + ebx*4]
        R.m.w16(((R.eax + R.edi + 0x8) | 0) >>> 0, 0x0); // 5228d2: mov word ptr [eax + edi + 8], 0
        pc = 0x5228d9; continue;
      case 0x5228d9:
        R.edx = (R.m.u32(((R.ecx + 0xa3) | 0) >>> 0)) | 0; // 5228d9: mov edx, dword ptr [ecx + 0xa3]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5228df: mov edi, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5228e3: mov eax, dword ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + R.edx + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5228e7: mov dx, word ptr [edi + edx + 0x1a]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5228ec: cmp ax, dx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 5228ef: mov dword ptr [esp + 0x28], edx
        if (R.cL) { pc = 0x522643; continue; } // 5228f3: jl 0x522643
        pc = 0x5228f9; continue;
      case 0x5228f9:
        R.ebp = (R.pop()) | 0; // 5228f9: pop ebp
        R.ebx = (R.pop()) | 0; // 5228fa: pop ebx
        pc = 0x5228fb; continue;
      case 0x5228fb:
        R.edi = (R.pop()) | 0; // 5228fb: pop edi
        R.esi = (R.pop()) | 0; // 5228fc: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5228fd: add esp, 0x14
        return R.ret(1); // 522900: ret 4
      default: throw new Error(`f_522610: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
