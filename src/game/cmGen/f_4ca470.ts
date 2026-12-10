// 0x4ca470 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ca470(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ca470;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4ca470:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4ca470: mov edx, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 4ca474: push ebx
        R.push((R.esi >>> 0)); // 4ca475: push esi
        R.push((R.edi >>> 0)); // 4ca476: push edi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4ca477: test edx, edx
        if (R.zf) { pc = 0x4ca69e; continue; } // 4ca479: je 0x4ca69e
        pc = 0x4ca47f; continue;
      case 0x4ca47f:
        R.edi = (R.m.u32(((R.edx + 0x61) | 0) >>> 0)) | 0; // 4ca47f: mov edi, dword ptr [edx + 0x61]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4ca482: test edi, edi
        if (R.zf) { pc = 0x4ca69e; continue; } // 4ca484: je 0x4ca69e
        pc = 0x4ca48a; continue;
      case 0x4ca48a:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4ca48a: mov ecx, dword ptr [esp + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4ca48e: test ecx, ecx
        if (!R.zf) { pc = 0x4ca49a; continue; } // 4ca490: jne 0x4ca49a
        pc = 0x4ca492; continue;
      case 0x4ca492:
        R.edi = (R.pop()) | 0; // 4ca492: pop edi
        R.esi = (R.pop()) | 0; // 4ca493: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 4ca494: mov al, 4
        R.ebx = (R.pop()) | 0; // 4ca496: pop ebx
        return R.ret(2); // 4ca497: ret 8
      case 0x4ca49a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca49a: mov bl, byte ptr [ecx + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 4ca49d: mov al, 5
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4ca49f: and bl, 0x3f
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 4ca4a2: cmp bl, al
        if (!R.zf) { pc = 0x4ca4ae; continue; } // 4ca4a4: jne 0x4ca4ae
        pc = 0x4ca4a6; continue;
      case 0x4ca4a6:
        R.edi = (R.pop()) | 0; // 4ca4a6: pop edi
        R.esi = (R.pop()) | 0; // 4ca4a7: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 4ca4a8: mov al, 8
        R.ebx = (R.pop()) | 0; // 4ca4aa: pop ebx
        return R.ret(2); // 4ca4ab: ret 8
      case 0x4ca4ae:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca4ae: mov bl, byte ptr [ecx + 0x4f]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.shr(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4ca4b1: shr bl, 4
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4ca4b4: movsx esi, bl
        R.sub((R.esi >>> 0), 0x6, 32); // 4ca4b7: cmp esi, 6
        if (!R.cBE) { pc = 0x4ca69e; continue; } // 4ca4ba: ja 0x4ca69e
        pc = 0x4ca4c0; continue;
      case 0x4ca4c0:
        pc = [0x4ca652, 0x4ca4c7, 0x4ca4e6, 0x4ca543, 0x4ca560, 0x4ca59f, 0x4ca5fb][R.esi >>> 0]; continue; // 4ca4c0: jmp dword ptr [esi*4 + 0x4ca6a8]
      case 0x4ca4c7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca4c7: mov cl, byte ptr [ecx + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2d, 8); // 4ca4ca: cmp cl, 0x2d
        if (R.cLE) { pc = 0x4ca4d7; continue; } // 4ca4cd: jle 0x4ca4d7
        pc = 0x4ca4cf; continue;
      case 0x4ca4cf:
        R.edi = (R.pop()) | 0; // 4ca4cf: pop edi
        R.esi = (R.pop()) | 0; // 4ca4d0: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 4ca4d1: mov al, 1
        R.ebx = (R.pop()) | 0; // 4ca4d3: pop ebx
        return R.ret(2); // 4ca4d4: ret 8
      case 0x4ca4d7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x19, 8); // 4ca4d7: cmp cl, 0x19
        R.edi = (R.pop()) | 0; // 4ca4da: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4ca4db: setle al
        R.esi = (R.pop()) | 0; // 4ca4de: pop esi
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 4ca4df: add eax, 2
        R.ebx = (R.pop()) | 0; // 4ca4e2: pop ebx
        return R.ret(2); // 4ca4e3: ret 8
      case 0x4ca4e6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca4e6: mov cl, byte ptr [ecx + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x4b, 8); // 4ca4e9: cmp cl, 0x4b
        if (R.cLE) { pc = 0x4ca528; continue; } // 4ca4ec: jle 0x4ca528
        pc = 0x4ca4ee; continue;
      case 0x4ca4ee:
        R.eax = (((R.m.u8(((R.edx + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 4ca4ee: movsx eax, byte ptr [edx + 0x57]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4ca4f2: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4ca4f5: lea eax, [eax + eax*4]
        R.esi = ((R.eax >>> 0)) | 0; // 4ca4f8: mov esi, eax
        R.eax = (((R.m.u8(((R.edx + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 4ca4fa: movsx eax, byte ptr [edx + 0x59]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4ca4fe: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 4ca501: shl eax, 1
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 4ca503: sub esi, eax
        R.eax = (((R.m.u16(((R.edi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 4ca505: movsx eax, word ptr [edi + 0xd]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 4ca509: add esi, eax
        R.sub((R.esi >>> 0), 0x186a, 32); // 4ca50b: cmp esi, 0x186a
        if (R.cLE) { pc = 0x4ca528; continue; } // 4ca511: jle 0x4ca528
        pc = 0x4ca513; continue;
      case 0x4ca513:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca513: mov dl, byte ptr [edx + 0x18]
        R.sub(((R.edx >>> 0) & 0xff), 0x17, 8); // 4ca516: cmp dl, 0x17
        if (R.cLE) { pc = 0x4ca528; continue; } // 4ca519: jle 0x4ca528
        pc = 0x4ca51b; continue;
      case 0x4ca51b:
        R.sub(((R.edx >>> 0) & 0xff), 0x22, 8); // 4ca51b: cmp dl, 0x22
        if (!R.cL) { pc = 0x4ca528; continue; } // 4ca51e: jge 0x4ca528
        pc = 0x4ca520; continue;
      case 0x4ca520:
        R.edi = (R.pop()) | 0; // 4ca520: pop edi
        R.esi = (R.pop()) | 0; // 4ca521: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 4ca522: mov al, 1
        R.ebx = (R.pop()) | 0; // 4ca524: pop ebx
        return R.ret(2); // 4ca525: ret 8
      case 0x4ca528:
        R.sub(((R.ecx >>> 0) & 0xff), 0x19, 8); // 4ca528: cmp cl, 0x19
        if (R.cLE) { pc = 0x4ca535; continue; } // 4ca52b: jle 0x4ca535
        pc = 0x4ca52d; continue;
      case 0x4ca52d:
        R.edi = (R.pop()) | 0; // 4ca52d: pop edi
        R.esi = (R.pop()) | 0; // 4ca52e: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 4ca52f: mov al, 2
        R.ebx = (R.pop()) | 0; // 4ca531: pop ebx
        return R.ret(2); // 4ca532: ret 8
      case 0x4ca535:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4ca535: test cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4ca537: setle al
        R.edi = (R.pop()) | 0; // 4ca53a: pop edi
        R.esi = (R.pop()) | 0; // 4ca53b: pop esi
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 4ca53c: add eax, 3
        R.ebx = (R.pop()) | 0; // 4ca53f: pop ebx
        return R.ret(2); // 4ca540: ret 8
      case 0x4ca543:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca543: mov cl, byte ptr [ecx + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x37, 8); // 4ca546: cmp cl, 0x37
        if (R.cLE) { pc = 0x4ca535; continue; } // 4ca549: jle 0x4ca535
        pc = 0x4ca54b; continue;
      case 0x4ca54b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca54b: mov dl, byte ptr [edx + 0x18]
        R.sub(((R.edx >>> 0) & 0xff), 0x17, 8); // 4ca54e: cmp dl, 0x17
        if (R.cLE) { pc = 0x4ca535; continue; } // 4ca551: jle 0x4ca535
        pc = 0x4ca553; continue;
      case 0x4ca553:
        R.sub(((R.edx >>> 0) & 0xff), 0x22, 8); // 4ca553: cmp dl, 0x22
        if (!R.cL) { pc = 0x4ca535; continue; } // 4ca556: jge 0x4ca535
        pc = 0x4ca558; continue;
      case 0x4ca558:
        R.edi = (R.pop()) | 0; // 4ca558: pop edi
        R.esi = (R.pop()) | 0; // 4ca559: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 4ca55a: mov al, 2
        R.ebx = (R.pop()) | 0; // 4ca55c: pop ebx
        return R.ret(2); // 4ca55d: ret 8
      case 0x4ca560:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca560: mov cl, byte ptr [ecx + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x41, 8); // 4ca563: cmp cl, 0x41
        if (R.cLE) { pc = 0x4ca57d; continue; } // 4ca566: jle 0x4ca57d
        pc = 0x4ca568; continue;
      case 0x4ca568:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca568: mov al, byte ptr [edx + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x17, 8); // 4ca56b: cmp al, 0x17
        if (R.cLE) { pc = 0x4ca57d; continue; } // 4ca56d: jle 0x4ca57d
        pc = 0x4ca56f; continue;
      case 0x4ca56f:
        R.sub(((R.eax >>> 0) & 0xff), 0x22, 8); // 4ca56f: cmp al, 0x22
        R.edi = (R.pop()) | 0; // 4ca571: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 4ca572: setl al
        R.esi = (R.pop()) | 0; // 4ca575: pop esi
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 4ca576: add eax, 2
        R.ebx = (R.pop()) | 0; // 4ca579: pop ebx
        return R.ret(2); // 4ca57a: ret 8
      case 0x4ca57d:
        R.sub(((R.ecx >>> 0) & 0xff), 0xe2, 8); // 4ca57d: cmp cl, 0xe2
        if (R.cLE) { pc = 0x4ca58a; continue; } // 4ca580: jle 0x4ca58a
        pc = 0x4ca582; continue;
      case 0x4ca582:
        R.edi = (R.pop()) | 0; // 4ca582: pop edi
        R.esi = (R.pop()) | 0; // 4ca583: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 4ca584: mov al, 4
        R.ebx = (R.pop()) | 0; // 4ca586: pop ebx
        return R.ret(2); // 4ca587: ret 8
      case 0x4ca58a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca58a: mov bl, byte ptr [edx + 0x18]
        R.edi = (R.pop()) | 0; // 4ca58d: pop edi
        R.sub(((R.ebx >>> 0) & 0xff), 0x18, 8); // 4ca58e: cmp bl, 0x18
        R.esi = (R.pop()) | 0; // 4ca591: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 4ca592: setge al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4ca595: dec eax
        R.ebx = (R.pop()) | 0; // 4ca596: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 4ca597: and al, 0xfe
        R.eax = (R.add((R.eax >>> 0), 0x7, 32)) | 0; // 4ca599: add eax, 7
        return R.ret(2); // 4ca59c: ret 8
      case 0x4ca59f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca59f: mov bl, byte ptr [edx + 0x18]
        R.sub(((R.ebx >>> 0) & 0xff), 0x18, 8); // 4ca5a2: cmp bl, 0x18
        if (R.cLE) { pc = 0x4ca5e2; continue; } // 4ca5a5: jle 0x4ca5e2
        pc = 0x4ca5a7; continue;
      case 0x4ca5a7:
        R.sub(((R.ebx >>> 0) & 0xff), 0x22, 8); // 4ca5a7: cmp bl, 0x22
        if (R.cLE) { pc = 0x4ca5b4; continue; } // 4ca5aa: jle 0x4ca5b4
        pc = 0x4ca5ac; continue;
      case 0x4ca5ac:
        R.edi = (R.pop()) | 0; // 4ca5ac: pop edi
        R.esi = (R.pop()) | 0; // 4ca5ad: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 4ca5ae: mov al, 4
        R.ebx = (R.pop()) | 0; // 4ca5b0: pop ebx
        return R.ret(2); // 4ca5b1: ret 8
      case 0x4ca5b4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca5b4: mov cl, byte ptr [ecx + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x4b, 8); // 4ca5b7: cmp cl, 0x4b
        if (R.cLE) { pc = 0x4ca5c4; continue; } // 4ca5ba: jle 0x4ca5c4
        pc = 0x4ca5bc; continue;
      case 0x4ca5bc:
        R.edi = (R.pop()) | 0; // 4ca5bc: pop edi
        R.esi = (R.pop()) | 0; // 4ca5bd: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 4ca5be: mov al, 2
        R.ebx = (R.pop()) | 0; // 4ca5c0: pop ebx
        return R.ret(2); // 4ca5c1: ret 8
      case 0x4ca5c4:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4ca5c4: test cl, cl
        if (R.cLE) { pc = 0x4ca5d0; continue; } // 4ca5c6: jle 0x4ca5d0
        pc = 0x4ca5c8; continue;
      case 0x4ca5c8:
        R.edi = (R.pop()) | 0; // 4ca5c8: pop edi
        R.esi = (R.pop()) | 0; // 4ca5c9: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 4ca5ca: mov al, 3
        R.ebx = (R.pop()) | 0; // 4ca5cc: pop ebx
        return R.ret(2); // 4ca5cd: ret 8
      case 0x4ca5d0:
        R.sub(((R.ecx >>> 0) & 0xff), 0xe2, 8); // 4ca5d0: cmp cl, 0xe2
        R.edi = (R.pop()) | 0; // 4ca5d3: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4ca5d4: setle al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4ca5d7: dec eax
        R.esi = (R.pop()) | 0; // 4ca5d8: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 4ca5d9: and al, 0xfd
        R.ebx = (R.pop()) | 0; // 4ca5db: pop ebx
        R.eax = (R.add((R.eax >>> 0), 0x7, 32)) | 0; // 4ca5dc: add eax, 7
        return R.ret(2); // 4ca5df: ret 8
      case 0x4ca5e2:
        R.sub(R.m.u8(((R.edx + 0x57) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 4ca5e2: cmp byte ptr [edx + 0x57], al
        if (R.cLE) { pc = 0x4ca5f3; continue; } // 4ca5e5: jle 0x4ca5f3
        pc = 0x4ca5e7; continue;
      case 0x4ca5e7:
        R.sub(R.m.u16(((R.edi + 0xb) | 0) >>> 0), 0x4e2, 16); // 4ca5e7: cmp word ptr [edi + 0xb], 0x4e2
        if (!R.cLE) { pc = 0x4ca6a0; continue; } // 4ca5ed: jg 0x4ca6a0
        pc = 0x4ca5f3; continue;
      case 0x4ca5f3:
        R.edi = (R.pop()) | 0; // 4ca5f3: pop edi
        R.esi = (R.pop()) | 0; // 4ca5f4: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 4ca5f5: mov al, 6
        R.ebx = (R.pop()) | 0; // 4ca5f7: pop ebx
        return R.ret(2); // 4ca5f8: ret 8
      case 0x4ca5fb:
        R.sub(R.m.u8(((R.edx + 0x18) | 0) >>> 0), 0x17, 8); // 4ca5fb: cmp byte ptr [edx + 0x18], 0x17
        if (R.cLE) { pc = 0x4ca63c; continue; } // 4ca5ff: jle 0x4ca63c
        pc = 0x4ca601; continue;
      case 0x4ca601:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca601: mov cl, byte ptr [ecx + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x4b, 8); // 4ca604: cmp cl, 0x4b
        if (R.cLE) { pc = 0x4ca611; continue; } // 4ca607: jle 0x4ca611
        pc = 0x4ca609; continue;
      case 0x4ca609:
        R.edi = (R.pop()) | 0; // 4ca609: pop edi
        R.esi = (R.pop()) | 0; // 4ca60a: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 4ca60b: mov al, 1
        R.ebx = (R.pop()) | 0; // 4ca60d: pop ebx
        return R.ret(2); // 4ca60e: ret 8
      case 0x4ca611:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1e, 8); // 4ca611: cmp cl, 0x1e
        if (R.cLE) { pc = 0x4ca61e; continue; } // 4ca614: jle 0x4ca61e
        pc = 0x4ca616; continue;
      case 0x4ca616:
        R.edi = (R.pop()) | 0; // 4ca616: pop edi
        R.esi = (R.pop()) | 0; // 4ca617: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 4ca618: mov al, 2
        R.ebx = (R.pop()) | 0; // 4ca61a: pop ebx
        return R.ret(2); // 4ca61b: ret 8
      case 0x4ca61e:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4ca61e: test cl, cl
        if (R.cLE) { pc = 0x4ca62a; continue; } // 4ca620: jle 0x4ca62a
        pc = 0x4ca622; continue;
      case 0x4ca622:
        R.edi = (R.pop()) | 0; // 4ca622: pop edi
        R.esi = (R.pop()) | 0; // 4ca623: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 4ca624: mov al, 3
        R.ebx = (R.pop()) | 0; // 4ca626: pop ebx
        return R.ret(2); // 4ca627: ret 8
      case 0x4ca62a:
        R.sub(((R.ecx >>> 0) & 0xff), 0xce, 8); // 4ca62a: cmp cl, 0xce
        R.edi = (R.pop()) | 0; // 4ca62d: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4ca62e: setle al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4ca631: dec eax
        R.esi = (R.pop()) | 0; // 4ca632: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 4ca633: and al, 0xfd
        R.ebx = (R.pop()) | 0; // 4ca635: pop ebx
        R.eax = (R.add((R.eax >>> 0), 0x7, 32)) | 0; // 4ca636: add eax, 7
        return R.ret(2); // 4ca639: ret 8
      case 0x4ca63c:
        R.sub(R.m.u16(((R.edi + 0xb) | 0) >>> 0), 0x4e2, 16); // 4ca63c: cmp word ptr [edi + 0xb], 0x4e2
        if (R.cLE) { pc = 0x4ca64a; continue; } // 4ca642: jle 0x4ca64a
        pc = 0x4ca644; continue;
      case 0x4ca644:
        R.sub(R.m.u8(((R.edx + 0x57) | 0) >>> 0), 0xf, 8); // 4ca644: cmp byte ptr [edx + 0x57], 0xf
        if (!R.cLE) { pc = 0x4ca6a0; continue; } // 4ca648: jg 0x4ca6a0
        pc = 0x4ca64a; continue;
      case 0x4ca64a:
        R.edi = (R.pop()) | 0; // 4ca64a: pop edi
        R.esi = (R.pop()) | 0; // 4ca64b: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 4ca64c: mov al, 6
        R.ebx = (R.pop()) | 0; // 4ca64e: pop ebx
        return R.ret(2); // 4ca64f: ret 8
      case 0x4ca652:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca652: mov bl, byte ptr [edx + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca655: mov cl, byte ptr [ecx + 0x3d]
        R.sub(((R.ebx >>> 0) & 0xff), 0x15, 8); // 4ca658: cmp bl, 0x15
        if (R.cLE) { pc = 0x4ca688; continue; } // 4ca65b: jle 0x4ca688
        pc = 0x4ca65d; continue;
      case 0x4ca65d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4b, 8); // 4ca65d: cmp cl, 0x4b
        if (R.cLE) { pc = 0x4ca66a; continue; } // 4ca660: jle 0x4ca66a
        pc = 0x4ca662; continue;
      case 0x4ca662:
        R.edi = (R.pop()) | 0; // 4ca662: pop edi
        R.esi = (R.pop()) | 0; // 4ca663: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 4ca664: mov al, 1
        R.ebx = (R.pop()) | 0; // 4ca666: pop ebx
        return R.ret(2); // 4ca667: ret 8
      case 0x4ca66a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x28, 8); // 4ca66a: cmp cl, 0x28
        if (R.cL) { pc = 0x4ca677; continue; } // 4ca66d: jl 0x4ca677
        pc = 0x4ca66f; continue;
      case 0x4ca66f:
        R.edi = (R.pop()) | 0; // 4ca66f: pop edi
        R.esi = (R.pop()) | 0; // 4ca670: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 4ca671: mov al, 2
        R.ebx = (R.pop()) | 0; // 4ca673: pop ebx
        return R.ret(2); // 4ca674: ret 8
      case 0x4ca677:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 4ca677: cmp cl, 0xa
        if (R.cL) { pc = 0x4ca5d0; continue; } // 4ca67a: jl 0x4ca5d0
        pc = 0x4ca680; continue;
      case 0x4ca680:
        R.edi = (R.pop()) | 0; // 4ca680: pop edi
        R.esi = (R.pop()) | 0; // 4ca681: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 4ca682: mov al, 3
        R.ebx = (R.pop()) | 0; // 4ca684: pop ebx
        return R.ret(2); // 4ca685: ret 8
      case 0x4ca688:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4ca688: test cl, cl
        if (!R.cLE) { pc = 0x4ca6a0; continue; } // 4ca68a: jg 0x4ca6a0
        pc = 0x4ca68c; continue;
      case 0x4ca68c:
        R.sub(((R.ecx >>> 0) & 0xff), 0xe2, 8); // 4ca68c: cmp cl, 0xe2
        if (!R.cLE) { pc = 0x4ca696; continue; } // 4ca68f: jg 0x4ca696
        pc = 0x4ca691; continue;
      case 0x4ca691:
        R.sub(R.m.u8(((R.edx + 0x57) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 4ca691: cmp byte ptr [edx + 0x57], al
        if (R.cLE) { pc = 0x4ca69e; continue; } // 4ca694: jle 0x4ca69e
        pc = 0x4ca696; continue;
      case 0x4ca696:
        R.edi = (R.pop()) | 0; // 4ca696: pop edi
        R.esi = (R.pop()) | 0; // 4ca697: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 4ca698: mov al, 6
        R.ebx = (R.pop()) | 0; // 4ca69a: pop ebx
        return R.ret(2); // 4ca69b: ret 8
      case 0x4ca69e:
        R.eax = ((R.eax & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 4ca69e: mov al, 7
        pc = 0x4ca6a0; continue;
      case 0x4ca6a0:
        R.edi = (R.pop()) | 0; // 4ca6a0: pop edi
        R.esi = (R.pop()) | 0; // 4ca6a1: pop esi
        R.ebx = (R.pop()) | 0; // 4ca6a2: pop ebx
        return R.ret(2); // 4ca6a3: ret 8
      default: throw new Error(`f_4ca470: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
