// 0x51e870 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_51e870(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x51e870;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x51e870:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 51e870: mov eax, dword ptr [esp + 8]
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 51e874: sub esp, 8
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 51e877: cmp ax, 0xffff
        R.push((R.ebx >>> 0)); // 51e87b: push ebx
        R.push((R.ebp >>> 0)); // 51e87c: push ebp
        R.push((R.esi >>> 0)); // 51e87d: push esi
        R.push((R.edi >>> 0)); // 51e87e: push edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e87f: mov di, word ptr [esp + 0x1c]
        R.esi = ((R.ecx >>> 0)) | 0; // 51e884: mov esi, ecx
        if (R.zf) { pc = 0x51e88d; continue; } // 51e886: je 0x51e88d
        pc = 0x51e888; continue;
      case 0x51e888:
        R.edx = (((R.eax + 0x1) | 0)) | 0; // 51e888: lea edx, [eax + 1]
        pc = 0x51e8a3; continue; // 51e88b: jmp 0x51e8a3
      case 0x51e88d:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e88d: movsx ecx, di
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51e890: xor eax, eax
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51e892: lea edx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 51e895: lea ecx, [ecx + edx*4]
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51e898: mov edx, dword ptr [esi + 0xa3]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx * 8 + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e89e: mov dx, word ptr [edx + ecx*8 + 0x1a]
        pc = 0x51e8a3; continue;
      case 0x51e8a3:
        R.edi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e8a3: movsx edi, di
        R.ebx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51e8a6: mov ebx, dword ptr [esi + 0xa3]
        R.ecx = (((R.edi + R.edi * 2) | 0)) | 0; // 51e8ac: lea ecx, [edi + edi*2]
        R.ecx = (((R.edi + R.ecx * 4) | 0)) | 0; // 51e8af: lea ecx, [edi + ecx*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + R.ecx * 8 + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e8b2: mov cx, word ptr [ebx + ecx*8 + 0xb]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x1, 8); // 51e8b7: test cl, 1
        if (R.zf) { pc = 0x51e9c7; continue; } // 51e8ba: je 0x51e9c7
        pc = 0x51e8c0; continue;
      case 0x51e8c0:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 51e8c0: cmp ax, dx
        if (!R.cL) { pc = 0x51ebae; continue; } // 51e8c3: jge 0x51ebae
        pc = 0x51e8c9; continue;
      case 0x51e8c9:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e8c9: movsx eax, ax
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e8cc: movsx ecx, dx
        R.ebx = (((R.eax + R.eax * 2) | 0)) | 0; // 51e8cf: lea ebx, [eax + eax*2]
        R.ebx = (((R.ebx + R.ebx * 8) | 0)) | 0; // 51e8d2: lea ebx, [ebx + ebx*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 51e8d5: shl ebx, 1
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e8d7: sub ebx, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e8d9: sub ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 51e8db: mov dword ptr [esp + 0x1c], ecx
        pc = 0x51e8df; continue;
      case 0x51e8df:
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e8df: mov edx, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 51e8e5: mov eax, dword ptr [edx + edi*4]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 51e8e8: add eax, ebx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e8ea: mov cx, word ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 51e8ed: cmp cx, -1
        if (R.zf) { pc = 0x51e9ab; continue; } // 51e8f1: je 0x51e9ab
        pc = 0x51e8f7; continue;
      case 0x51e8f7:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e8f7: mov bp, word ptr [eax + 2]
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 51e8fb: cmp bp, -1
        if (R.zf) { pc = 0x51e9ab; continue; } // 51e8ff: je 0x51e9ab
        pc = 0x51e905; continue;
      case 0x51e905:
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51e905: mov eax, dword ptr [esi + 0xa7]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e90b: movsx ecx, cx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51e90e: lea ecx, [ecx + ecx*2]
        R.edx = (R.m.u32(((R.eax + R.ecx * 2) | 0) >>> 0)) | 0; // 51e911: mov edx, dword ptr [eax + ecx*2]
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e914: movsx ecx, bp
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51e917: lea ecx, [ecx + ecx*2]
        R.ebp = (R.m.u32(((R.eax + R.ecx * 2) | 0) >>> 0)) | 0; // 51e91a: mov ebp, dword ptr [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 51e91d: mov eax, dword ptr [esi]
        R.push((R.ebp >>> 0)); // 51e91f: push ebp
        R.push((R.edx >>> 0)); // 51e920: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 51e921: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x90) | 0) >>> 0)); // 51e923: call dword ptr [eax + 0x90]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51e929: test eax, eax
        if (R.zf) { pc = 0x51e9ab; continue; } // 51e92b: je 0x51e9ab
        pc = 0x51e92d; continue;
      case 0x51e92d:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 51e92d: cmp eax, ebp
        if (!R.zf) { pc = 0x51e9ab; continue; } // 51e92f: jne 0x51e9ab
        pc = 0x51e931; continue;
      case 0x51e931:
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e931: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 51e937: mov edx, dword ptr [ecx + edi*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e93a: mov cx, word ptr [edx + ebx]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edx + R.ebx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e93e: mov bp, word ptr [edx + ebx + 0xa]
        R.eax = (((R.edx + R.ebx) | 0)) | 0; // 51e943: lea eax, [edx + ebx]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 51e946: mov word ptr [esp + 0x14], bp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e94b: mov bp, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e94f: mov dx, word ptr [eax + 0xe]
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 51e953: mov word ptr [eax], bp
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e956: mov eax, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 51e95c: mov eax, dword ptr [eax + edi*4]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 51e95f: add eax, ebx
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e961: mov bp, word ptr [eax + 0x10]
        R.m.w16(((R.eax + 0xe) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 51e965: mov word ptr [eax + 0xe], bp
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e969: mov eax, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 51e96f: mov eax, dword ptr [eax + edi*4]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 51e972: add eax, ebx
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e974: mov bp, word ptr [eax + 0xc]
        R.m.w16(((R.eax + 0xa) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 51e978: mov word ptr [eax + 0xa], bp
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e97c: mov eax, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 51e982: mov eax, dword ptr [eax + edi*4]
        R.m.w16(((R.eax + R.ebx + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51e985: mov word ptr [eax + ebx + 2], cx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e98a: mov ecx, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 51e990: mov eax, dword ptr [ecx + edi*4]
        R.m.w16(((R.eax + R.ebx + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51e993: mov word ptr [eax + ebx + 0x10], dx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e998: mov ecx, dword ptr [esi + 0xad]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e99e: mov ax, word ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 51e9a3: mov edx, dword ptr [ecx + edi*4]
        R.m.w16(((R.edx + R.ebx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51e9a6: mov word ptr [edx + ebx + 0xc], ax
        pc = 0x51e9ab; continue;
      case 0x51e9ab:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51e9ab: mov eax, dword ptr [esp + 0x1c]
        R.ebx = (R.add((R.ebx >>> 0), 0x35, 32)) | 0; // 51e9af: add ebx, 0x35
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 51e9b2: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 51e9b3: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x51e8df; continue; } // 51e9b7: jne 0x51e8df
        pc = 0x51e9bd; continue;
      case 0x51e9bd:
        R.edi = (R.pop()) | 0; // 51e9bd: pop edi
        R.esi = (R.pop()) | 0; // 51e9be: pop esi
        R.ebp = (R.pop()) | 0; // 51e9bf: pop ebp
        R.ebx = (R.pop()) | 0; // 51e9c0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 51e9c1: add esp, 8
        return R.ret(2); // 51e9c4: ret 8
      case 0x51e9c7:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x8, 8); // 51e9c7: test cl, 8
        if (R.zf) { pc = 0x51eac3; continue; } // 51e9ca: je 0x51eac3
        pc = 0x51e9d0; continue;
      case 0x51e9d0:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 51e9d0: cmp ax, dx
        if (!R.cL) { pc = 0x51ebae; continue; } // 51e9d3: jge 0x51ebae
        pc = 0x51e9d9; continue;
      case 0x51e9d9:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e9d9: movsx ecx, ax
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e9dc: movsx edx, dx
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51e9df: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 51e9e2: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51e9e5: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51e9e7: sub eax, ecx
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 51e9e9: sub edx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 51e9eb: mov dword ptr [esp + 0x1c], edx
        pc = 0x51e9ef; continue;
      case 0x51e9ef:
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e9ef: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 51e9f5: mov edx, dword ptr [ecx + edi*4]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e9f8: mov bx, word ptr [edx + eax]
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 51e9fc: lea ecx, [edx + eax]
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 51e9ff: cmp bx, -1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 51ea03: mov dword ptr [esp + 0x10], ebx
        if (R.zf) { pc = 0x51eaa7; continue; } // 51ea07: je 0x51eaa7
        pc = 0x51ea0d; continue;
      case 0x51ea0d:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ea0d: mov dx, word ptr [ecx + 2]
        R.sub(((R.edx >>> 0) & 0xffff), 0xffff, 16); // 51ea11: cmp dx, -1
        if (R.zf) { pc = 0x51eaa7; continue; } // 51ea15: je 0x51eaa7
        pc = 0x51ea1b; continue;
      case 0x51ea1b:
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51ea1b: movsx edx, dx
        R.ebp = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51ea1e: mov ebp, dword ptr [esi + 0xa7]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 51ea24: lea edx, [edx + edx*2]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 51ea27: mov dword ptr [esp + 0x20], edx
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51ea2b: movsx edx, bx
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 51ea2e: mov ebx, dword ptr [esp + 0x20]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 51ea32: lea edx, [edx + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + R.edx * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ea35: mov dl, byte ptr [ebp + edx*2 + 4]
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.ebp + R.ebx * 2 + 0x4) | 0) >>> 0), 8); // 51ea39: cmp dl, byte ptr [ebp + ebx*2 + 4]
        if (!R.cL) { pc = 0x51eaa7; continue; } // 51ea3d: jge 0x51eaa7
        pc = 0x51ea3f; continue;
      case 0x51ea3f:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ea3f: mov dx, word ptr [ecx + 2]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.ecx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ea43: mov bx, word ptr [ecx + 0xe]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ecx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ea47: mov bp, word ptr [ecx + 0xa]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51ea4b: mov word ptr [ecx], dx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51ea4e: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 51ea54: mov edx, dword ptr [ecx + edi*4]
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 51ea57: lea ecx, [edx + eax]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ea5a: mov dx, word ptr [edx + eax + 0x10]
        R.m.w16(((R.ecx + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51ea5f: mov word ptr [ecx + 0xe], dx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51ea63: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 51ea69: mov edx, dword ptr [ecx + edi*4]
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 51ea6c: lea ecx, [edx + eax]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ea6f: mov dx, word ptr [edx + eax + 0xc]
        R.m.w16(((R.ecx + 0xa) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51ea74: mov word ptr [ecx + 0xa], dx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51ea78: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 51ea7e: mov edx, dword ptr [ecx + edi*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ea81: mov cx, word ptr [esp + 0x10]
        R.m.w16(((R.edx + R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51ea86: mov word ptr [edx + eax + 2], cx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51ea8b: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 51ea91: mov ecx, dword ptr [edx + edi*4]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 51ea94: mov word ptr [ecx + eax + 0x10], bx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51ea99: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 51ea9f: mov ecx, dword ptr [edx + edi*4]
        R.m.w16(((R.ecx + R.eax + 0xc) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 51eaa2: mov word ptr [ecx + eax + 0xc], bp
        pc = 0x51eaa7; continue;
      case 0x51eaa7:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51eaa7: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.add((R.eax >>> 0), 0x35, 32)) | 0; // 51eaab: add eax, 0x35
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 51eaae: dec ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 51eaaf: mov dword ptr [esp + 0x1c], ecx
        if (!R.zf) { pc = 0x51e9ef; continue; } // 51eab3: jne 0x51e9ef
        pc = 0x51eab9; continue;
      case 0x51eab9:
        R.edi = (R.pop()) | 0; // 51eab9: pop edi
        R.esi = (R.pop()) | 0; // 51eaba: pop esi
        R.ebp = (R.pop()) | 0; // 51eabb: pop ebp
        R.ebx = (R.pop()) | 0; // 51eabc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 51eabd: add esp, 8
        return R.ret(2); // 51eac0: ret 8
      case 0x51eac3:
        R.sub(R.m.u32(((R.esi + 0x24) | 0) >>> 0), 0xffffffff, 32); // 51eac3: cmp dword ptr [esi + 0x24], -1
        if (R.zf) { pc = 0x51ebae; continue; } // 51eac7: je 0x51ebae
        pc = 0x51eacd; continue;
      case 0x51eacd:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 51eacd: cmp ax, dx
        if (!R.cL) { pc = 0x51ebae; continue; } // 51ead0: jge 0x51ebae
        pc = 0x51ead6; continue;
      case 0x51ead6:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51ead6: movsx ecx, ax
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51ead9: movsx edx, dx
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51eadc: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 51eadf: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51eae2: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51eae4: sub eax, ecx
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 51eae6: sub edx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 51eae8: mov dword ptr [esp + 0x1c], edx
        pc = 0x51eaec; continue;
      case 0x51eaec:
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51eaec: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 51eaf2: mov ecx, dword ptr [edx + edi*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51eaf5: mov dx, word ptr [ecx + eax]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51eaf9: add ecx, eax
        R.sub(((R.edx >>> 0) & 0xffff), 0xffff, 16); // 51eafb: cmp dx, -1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 51eaff: mov dword ptr [esp + 0x20], edx
        if (R.zf) { pc = 0x51eb9c; continue; } // 51eb03: je 0x51eb9c
        pc = 0x51eb09; continue;
      case 0x51eb09:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51eb09: mov bp, word ptr [ecx + 2]
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 51eb0d: cmp bp, -1
        if (R.zf) { pc = 0x51eb9c; continue; } // 51eb11: je 0x51eb9c
        pc = 0x51eb17; continue;
      case 0x51eb17:
        R.ebx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51eb17: mov ebx, dword ptr [esi + 0xa7]
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51eb1d: movsx edx, bp
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 51eb20: lea edx, [edx + edx*2]
        R.edx = (((R.ebx + R.edx * 2) | 0)) | 0; // 51eb23: lea edx, [ebx + edx*2]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 51eb26: mov edx, dword ptr [edx]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 51eb28: test edx, edx
        if (R.zf) { pc = 0x51eb9c; continue; } // 51eb2a: je 0x51eb9c
        pc = 0x51eb2c; continue;
      case 0x51eb2c:
        R.edx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 51eb2c: mov edx, dword ptr [edx + 0x69]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 51eb2f: test edx, edx
        if (R.zf) { pc = 0x51eb9c; continue; } // 51eb31: je 0x51eb9c
        pc = 0x51eb33; continue;
      case 0x51eb33:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 51eb33: mov edx, dword ptr [edx]
        R.ebx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 51eb35: mov ebx, dword ptr [esi + 0x24]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 51eb38: cmp edx, ebx
        if (!R.zf) { pc = 0x51eb9c; continue; } // 51eb3a: jne 0x51eb9c
        pc = 0x51eb3c; continue;
      case 0x51eb3c:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51eb3c: mov dx, word ptr [ecx + 0xe]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.ecx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51eb40: mov bx, word ptr [ecx + 0xa]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 51eb44: mov word ptr [ecx], bp
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51eb47: mov ecx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 51eb4d: mov ecx, dword ptr [ecx + edi*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51eb50: add ecx, eax
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ecx + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51eb52: mov bp, word ptr [ecx + 0x10]
        R.m.w16(((R.ecx + 0xe) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 51eb56: mov word ptr [ecx + 0xe], bp
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51eb5a: mov ecx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 51eb60: mov ecx, dword ptr [ecx + edi*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51eb63: add ecx, eax
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ecx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51eb65: mov bp, word ptr [ecx + 0xc]
        R.m.w16(((R.ecx + 0xa) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 51eb69: mov word ptr [ecx + 0xa], bp
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51eb6d: mov ecx, dword ptr [esi + 0xad]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51eb73: mov bp, word ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 51eb78: mov ecx, dword ptr [ecx + edi*4]
        R.m.w16(((R.ecx + R.eax + 0x2) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 51eb7b: mov word ptr [ecx + eax + 2], bp
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51eb80: mov ecx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 51eb86: mov ecx, dword ptr [ecx + edi*4]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51eb89: mov word ptr [ecx + eax + 0x10], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51eb8e: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 51eb94: mov ecx, dword ptr [edx + edi*4]
        R.m.w16(((R.ecx + R.eax + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 51eb97: mov word ptr [ecx + eax + 0xc], bx
        pc = 0x51eb9c; continue;
      case 0x51eb9c:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51eb9c: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.add((R.eax >>> 0), 0x35, 32)) | 0; // 51eba0: add eax, 0x35
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 51eba3: dec ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 51eba4: mov dword ptr [esp + 0x1c], ecx
        if (!R.zf) { pc = 0x51eaec; continue; } // 51eba8: jne 0x51eaec
        pc = 0x51ebae; continue;
      case 0x51ebae:
        R.edi = (R.pop()) | 0; // 51ebae: pop edi
        R.esi = (R.pop()) | 0; // 51ebaf: pop esi
        R.ebp = (R.pop()) | 0; // 51ebb0: pop ebp
        R.ebx = (R.pop()) | 0; // 51ebb1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 51ebb2: add esp, 8
        return R.ret(2); // 51ebb5: ret 8
      default: throw new Error(`f_51e870: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
