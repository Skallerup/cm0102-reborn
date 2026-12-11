// 0x68a3e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68a4d0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68a3e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68a3e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68a3e0:
        R.push((R.ecx >>> 0)); // 68a3e0: push ecx
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68a3e1: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 68a3e5: mov edx, dword ptr [esp + 8]
        R.m.w8(((R.eax) | 0) >>> 0, 0xff); // 68a3e9: mov byte ptr [eax], 0xff
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a3ec: mov al, byte ptr [esp + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 68a3f0: test al, al
        if (!R.zf) { pc = 0x68a3f9; continue; } // 68a3f2: jne 0x68a3f9
        pc = 0x68a3f4; continue;
      case 0x68a3f4:
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 68a3f4: mov eax, dword ptr [edx + 0x1c]
        pc = 0x68a3fc; continue; // 68a3f7: jmp 0x68a3fc
      case 0x68a3f9:
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 68a3f9: mov eax, dword ptr [edx + 0x20]
        pc = 0x68a3fc; continue;
      case 0x68a3fc:
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 68a3fc: mov dword ptr [esp], eax
        R.push((R.ebx >>> 0)); // 68a400: push ebx
        R.eax = (((R.m.u8(((R.ecx + 0x51) | 0) >>> 0)) << 24 >> 24)) | 0; // 68a401: movsx eax, byte ptr [ecx + 0x51]
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 68a405: sub eax, 0xa
        R.push((R.ebp >>> 0)); // 68a408: push ebp
        R.edx = R.eax < 0 ? -1 : 0; // 68a409: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 68a40a: and edx, 3
        R.push((R.esi >>> 0)); // 68a40d: push esi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 68a40e: add eax, edx
        R.push((R.edi >>> 0)); // 68a410: push edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68a411: mov di, word ptr [ecx + 0x3e]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 68a415: xor esi, esi
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 68a417: sar eax, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 68a41a: add al, 0xa
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 68a41c: test di, di
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 68a41f: mov byte ptr [esp + 0x1c], al
        if (R.cLE) { pc = 0x68a4ba; continue; } // 68a423: jle 0x68a4ba
        pc = 0x68a429; continue;
      case 0x68a429:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a429: movsx edx, si
        R.ebx = (((R.edx * 8) | 0)) | 0; // 68a42c: lea ebx, [edx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 68a433: sub ebx, edx
        R.ebp = (((R.edx + R.ebx * 4) | 0)) | 0; // 68a435: lea ebp, [edx + ebx*4]
        R.ebx = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 68a438: mov ebx, dword ptr [ecx + 0xb1]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 68a43e: add ebx, edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68a440: mov edx, dword ptr [esp + 0x10]
        R.sub(R.m.u32(((R.ebx + R.ebp * 2) | 0) >>> 0), (R.edx >>> 0), 32); // 68a444: cmp dword ptr [ebx + ebp*2], edx
        if (R.zf) { pc = 0x68a457; continue; } // 68a447: je 0x68a457
        pc = 0x68a449; continue;
      case 0x68a449:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 68a449: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 68a44a: cmp si, di
        if (R.cL) { pc = 0x68a429; continue; } // 68a44d: jl 0x68a429
        pc = 0x68a44f; continue;
      case 0x68a44f:
        R.edi = (R.pop()) | 0; // 68a44f: pop edi
        R.esi = (R.pop()) | 0; // 68a450: pop esi
        R.ebp = (R.pop()) | 0; // 68a451: pop ebp
        R.ebx = (R.pop()) | 0; // 68a452: pop ebx
        R.ecx = (R.pop()) | 0; // 68a453: pop ecx
        return R.ret(3); // 68a454: ret 0xc
      case 0x68a457:
        R.sub(((R.esi >>> 0) & 0xffff), 0xffff, 16); // 68a457: cmp si, -1
        if (R.zf) { pc = 0x68a4ba; continue; } // 68a45b: je 0x68a4ba
        pc = 0x68a45d; continue;
      case 0x68a45d:
        R.sub(R.m.u16(((R.ecx + 0xa9) | 0) >>> 0), 0xa, 16); // 68a45d: cmp word ptr [ecx + 0xa9], 0xa
        if (R.cLE) { pc = 0x68a4ba; continue; } // 68a465: jle 0x68a4ba
        pc = 0x68a467; continue;
      case 0x68a467:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68a467: mov edx, dword ptr [esp + 0x18]
        R.sub(R.m.u16(((R.edx + 0x34) | 0) >>> 0), 0x3, 16); // 68a46b: cmp word ptr [edx + 0x34], 3
        if (!R.cL) { pc = 0x68a47c; continue; } // 68a470: jge 0x68a47c
        pc = 0x68a472; continue;
      case 0x68a472:
        R.edi = (R.pop()) | 0; // 68a472: pop edi
        R.esi = (R.pop()) | 0; // 68a473: pop esi
        R.ebp = (R.pop()) | 0; // 68a474: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 68a475: inc al
        R.ebx = (R.pop()) | 0; // 68a477: pop ebx
        R.ecx = (R.pop()) | 0; // 68a478: pop ecx
        return R.ret(3); // 68a479: ret 0xc
      case 0x68a47c:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a47c: movsx edx, si
        R.esi = (((R.edx * 8) | 0)) | 0; // 68a47f: lea esi, [edx*8]
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 68a486: sub esi, edx
        R.edi = (((R.edx + R.esi * 4) | 0)) | 0; // 68a488: lea edi, [edx + esi*4]
        R.esi = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 68a48b: mov esi, dword ptr [ecx + 0xb1]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 68a491: add esi, edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + R.edi * 2 + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a493: mov bl, byte ptr [esi + edi*2 + 0x37]
        R.edx = (((R.esi + R.edi * 2) | 0)) | 0; // 68a497: lea edx, [esi + edi*2]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 68a49a: cmp bl, 0xff
        if (!R.zf) { pc = 0x68a4ba; continue; } // 68a49d: jne 0x68a4ba
        pc = 0x68a49f; continue;
      case 0x68a49f:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 68a49f: inc al
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 68a4a1: mov byte ptr [esp + 0x1c], al
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 68a4a5: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 68a4a9: push eax
        R.push((R.edx >>> 0)); // 68a4aa: push edx
        R.call(0x68a4d0, { n: 2, thisEcx: true, calleeClean: true }); // 68a4ab: call 0x68a4d0
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 68a4b0: mov ecx, dword ptr [esp + 0x20]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 68a4b4: mov byte ptr [ecx], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a4b6: mov al, byte ptr [esp + 0x1c]
        pc = 0x68a4ba; continue;
      case 0x68a4ba:
        R.edi = (R.pop()) | 0; // 68a4ba: pop edi
        R.esi = (R.pop()) | 0; // 68a4bb: pop esi
        R.ebp = (R.pop()) | 0; // 68a4bc: pop ebp
        R.ebx = (R.pop()) | 0; // 68a4bd: pop ebx
        R.ecx = (R.pop()) | 0; // 68a4be: pop ecx
        return R.ret(3); // 68a4bf: ret 0xc
      default: throw new Error(`f_68a3e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
