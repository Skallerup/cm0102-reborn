// 0x59b630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_59b630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x59b630;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x59b630:
        R.push((R.ebx >>> 0)); // 59b630: push ebx
        R.push((R.esi >>> 0)); // 59b631: push esi
        R.push((R.edi >>> 0)); // 59b632: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 59b633: mov edi, dword ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59b637: mov dl, byte ptr [edi + 0x7f]
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59b63a: movsx eax, dl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b63d: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b640: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b643: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b646: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b649: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59b64c: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), 0x124f8, 32)) | 0; // 59b64f: add eax, 0x124f8
        R.sub(((R.edx >>> 0) & 0xff), 0x13, 8); // 59b654: cmp dl, 0x13
        if (!R.cL) { pc = 0x59b65e; continue; } // 59b657: jge 0x59b65e
        pc = 0x59b659; continue;
      case 0x59b659:
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 59b659: add dl, 2
        pc = 0x59b660; continue; // 59b65c: jmp 0x59b660
      case 0x59b65e:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 59b65e: inc dl
        pc = 0x59b660; continue;
      case 0x59b660:
        R.m.w8(((R.edi + 0x7f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 59b660: mov byte ptr [edi + 0x7f], dl
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59b663: mov edx, dword ptr [edi]
        R.esi = (((R.edx + R.edx * 4) | 0)) | 0; // 59b665: lea esi, [edx + edx*4]
        R.esi = (((R.esi + R.esi * 8) | 0)) | 0; // 59b668: lea esi, [esi + esi*8]
        R.esi = (R.shl((R.esi >>> 0), 0x3, 32)) | 0; // 59b66b: shl esi, 3
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 59b66e: sub esi, edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 59b670: mov edx, dword ptr [ecx]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 59b672: add esi, edx
        R.edx = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 59b674: mov edx, dword ptr [esi + 0x12c]
        R.ebx = (R.m.u32(((R.esi + 0x8c) | 0) >>> 0)) | 0; // 59b67a: mov ebx, dword ptr [esi + 0x8c]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59b680: add edx, eax
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 59b682: add ebx, eax
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.edx >>> 0)); // 59b684: mov dword ptr [esi + 0x12c], edx
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.ebx >>> 0)); // 59b68a: mov dword ptr [esi + 0x8c], ebx
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59b690: mov ebx, dword ptr [esi]
        R.edx = R.eax < 0 ? -1 : 0; // 59b692: cdq 
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 59b693: sub ebx, eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 59b695: mov dword ptr [esi], ebx
        R.ebx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59b697: mov ebx, dword ptr [esi + 4]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59b69a: sbb ebx, edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 59b69c: mov dword ptr [esi + 4], ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59b69f: mov dl, byte ptr [edi + 0x7f]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x14) & 0xff) << 0)) | 0; // 59b6a2: mov bl, 0x14
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 59b6a4: cmp dl, bl
        if (!R.cL) { pc = 0x59b6e6; continue; } // 59b6a6: jge 0x59b6e6
        pc = 0x59b6a8; continue;
      case 0x59b6a8:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x203a, 16); // 59b6a8: cmp word ptr [edi + 0x80], 0x203a
        if (R.cLE) { pc = 0x59b6e6; continue; } // 59b6b1: jle 0x59b6e6
        pc = 0x59b6b3; continue;
      case 0x59b6b3:
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59b6b3: movsx edx, dl
        R.eax = (0x16) | 0; // 59b6b6: mov eax, 0x16
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 59b6bb: sub eax, edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b6bd: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b6c0: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b6c3: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b6c6: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b6c9: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b6cc: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59b6cf: shl eax, 4
        R.sub((R.eax >>> 0), 0x1e8480, 32); // 59b6d2: cmp eax, 0x1e8480
        if (!R.cL) { pc = 0x59b6de; continue; } // 59b6d7: jge 0x59b6de
        pc = 0x59b6d9; continue;
      case 0x59b6d9:
        R.eax = (0x1e8480) | 0; // 59b6d9: mov eax, 0x1e8480
        pc = 0x59b6de; continue;
      case 0x59b6de:
        R.m.w8(((R.edi + 0x7f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 59b6de: mov byte ptr [edi + 0x7f], bl
        pc = 0x59b78c; continue; // 59b6e1: jmp 0x59b78c
      case 0x59b6e6:
        R.sub(((R.edx >>> 0) & 0xff), 0xe, 8); // 59b6e6: cmp dl, 0xe
        if (!R.cL) { pc = 0x59b734; continue; } // 59b6e9: jge 0x59b734
        pc = 0x59b6eb; continue;
      case 0x59b6eb:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x1482, 16); // 59b6eb: cmp word ptr [edi + 0x80], 0x1482
        if (R.cLE) { pc = 0x59b734; continue; } // 59b6f4: jle 0x59b734
        pc = 0x59b6f6; continue;
      case 0x59b6f6:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59b6f6: movsx eax, dl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 59b6f9: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b6fc: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b6ff: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b702: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b705: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b708: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59b70b: shl eax, 4
        R.esi = ((R.eax >>> 0)) | 0; // 59b70e: mov esi, eax
        R.eax = (0x3567e0) | 0; // 59b710: mov eax, 0x3567e0
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 59b715: sub eax, esi
        R.sub((R.eax >>> 0), 0xf4240, 32); // 59b717: cmp eax, 0xf4240
        if (!R.cL) { pc = 0x59b723; continue; } // 59b71c: jge 0x59b723
        pc = 0x59b71e; continue;
      case 0x59b71e:
        R.eax = (0xf4240) | 0; // 59b71e: mov eax, 0xf4240
        pc = 0x59b723; continue;
      case 0x59b723:
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 59b723: add dl, 4
        R.sub(((R.edx >>> 0) & 0xff), 0x10, 8); // 59b726: cmp dl, 0x10
        R.m.w8(((R.edi + 0x7f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 59b729: mov byte ptr [edi + 0x7f], dl
        if (!R.cL) { pc = 0x59b78c; continue; } // 59b72c: jge 0x59b78c
        pc = 0x59b72e; continue;
      case 0x59b72e:
        R.m.w8(((R.edi + 0x7f) | 0) >>> 0, 0x10); // 59b72e: mov byte ptr [edi + 0x7f], 0x10
        pc = 0x59b78c; continue; // 59b732: jmp 0x59b78c
      case 0x59b734:
        R.sub(((R.edx >>> 0) & 0xff), 0x10, 8); // 59b734: cmp dl, 0x10
        if (!R.cL) { pc = 0x59b746; continue; } // 59b737: jge 0x59b746
        pc = 0x59b739; continue;
      case 0x59b739:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59b739: mov ax, word ptr [edi + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 59b740: cmp ax, 0x109a
        if (!R.cLE) { pc = 0x59b757; continue; } // 59b744: jg 0x59b757
        pc = 0x59b746; continue;
      case 0x59b746:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 59b746: cmp dl, bl
        if (!R.cL) { pc = 0x59b7c8; continue; } // 59b748: jge 0x59b7c8
        pc = 0x59b74a; continue;
      case 0x59b74a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59b74a: mov ax, word ptr [edi + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1c52, 16); // 59b751: cmp ax, 0x1c52
        if (R.cLE) { pc = 0x59b7c8; continue; } // 59b755: jle 0x59b7c8
        pc = 0x59b757; continue;
      case 0x59b757:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1c52, 16); // 59b757: cmp ax, 0x1c52
        if (R.cLE) { pc = 0x59b762; continue; } // 59b75b: jle 0x59b762
        pc = 0x59b75d; continue;
      case 0x59b75d:
        R.m.w8(((R.edi + 0x7f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 59b75d: mov byte ptr [edi + 0x7f], bl
        pc = 0x59b771; continue; // 59b760: jmp 0x59b771
      case 0x59b762:
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 59b762: add dl, 2
        R.sub(((R.edx >>> 0) & 0xff), 0xc, 8); // 59b765: cmp dl, 0xc
        R.m.w8(((R.edi + 0x7f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 59b768: mov byte ptr [edi + 0x7f], dl
        if (!R.cL) { pc = 0x59b771; continue; } // 59b76b: jge 0x59b771
        pc = 0x59b76d; continue;
      case 0x59b76d:
        R.m.w8(((R.edi + 0x7f) | 0) >>> 0, 0xc); // 59b76d: mov byte ptr [edi + 0x7f], 0xc
        pc = 0x59b771; continue;
      case 0x59b771:
        R.eax = (((R.m.u8(((R.edi + 0x7f) | 0) >>> 0)) << 24 >> 24)) | 0; // 59b771: movsx eax, byte ptr [edi + 0x7f]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b775: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b778: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b77b: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b77e: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59b781: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59b784: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), 0x124f8, 32)) | 0; // 59b787: add eax, 0x124f8
        pc = 0x59b78c; continue;
      case 0x59b78c:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59b78c: mov edx, dword ptr [edi]
        R.esi = (((R.edx + R.edx * 4) | 0)) | 0; // 59b78e: lea esi, [edx + edx*4]
        R.esi = (((R.esi + R.esi * 8) | 0)) | 0; // 59b791: lea esi, [esi + esi*8]
        R.esi = (R.shl((R.esi >>> 0), 0x3, 32)) | 0; // 59b794: shl esi, 3
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 59b797: sub esi, edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 59b799: mov edx, dword ptr [ecx]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 59b79b: add esi, edx
        R.ecx = (R.m.u32(((R.esi + 0x8c) | 0) >>> 0)) | 0; // 59b79d: mov ecx, dword ptr [esi + 0x8c]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59b7a3: add ecx, eax
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.ecx >>> 0)); // 59b7a5: mov dword ptr [esi + 0x8c], ecx
        R.edx = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 59b7ab: mov edx, dword ptr [esi + 0x12c]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59b7b1: add edx, eax
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.edx >>> 0)); // 59b7b3: mov dword ptr [esi + 0x12c], edx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59b7b9: mov ecx, dword ptr [esi]
        R.edx = R.eax < 0 ? -1 : 0; // 59b7bb: cdq 
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59b7bc: sub ecx, eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 59b7be: mov dword ptr [esi], ecx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59b7c0: mov eax, dword ptr [esi + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59b7c3: sbb eax, edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59b7c5: mov dword ptr [esi + 4], eax
        pc = 0x59b7c8; continue;
      case 0x59b7c8:
        R.sub(R.m.u8(((R.edi + 0x7f) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 59b7c8: cmp byte ptr [edi + 0x7f], bl
        if (R.cLE) { pc = 0x59b7d0; continue; } // 59b7cb: jle 0x59b7d0
        pc = 0x59b7cd; continue;
      case 0x59b7cd:
        R.m.w8(((R.edi + 0x7f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 59b7cd: mov byte ptr [edi + 0x7f], bl
        pc = 0x59b7d0; continue;
      case 0x59b7d0:
        R.edi = (R.pop()) | 0; // 59b7d0: pop edi
        R.esi = (R.pop()) | 0; // 59b7d1: pop esi
        R.ebx = (R.pop()) | 0; // 59b7d2: pop ebx
        return R.ret(1); // 59b7d3: ret 4
      default: throw new Error(`f_59b630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
