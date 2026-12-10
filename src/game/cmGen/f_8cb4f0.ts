// 0x8cb4f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cb4f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cb4f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cb4f0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8cb4f0: mov edx, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 8cb4f4: push ebx
        R.push((R.esi >>> 0)); // 8cb4f5: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8cb4f6: mov esi, ecx
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8cb4f8: mov eax, dword ptr [edx]
        R.push((R.edi >>> 0)); // 8cb4fa: push edi
        R.ecx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8cb4fb: mov ecx, dword ptr [esi + 0x86e]
        R.ecx = (((R.ecx + R.eax * 8) | 0)) | 0; // 8cb501: lea ecx, [ecx + eax*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cb504: mov al, byte ptr [ecx]
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 8cb506: test al, 8
        if (R.zf) { pc = 0x8cb50e; continue; } // 8cb508: je 0x8cb50e
        pc = 0x8cb50a; continue;
      case 0x8cb50a:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x8, 8)) & 0xff) << 0)) | 0; // 8cb50a: sub al, 8
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8cb50c: mov byte ptr [ecx], al
        pc = 0x8cb50e; continue;
      case 0x8cb50e:
        R.edi = (R.m.u32(((R.esi + 0x888) | 0) >>> 0)) | 0; // 8cb50e: mov edi, dword ptr [esi + 0x888]
        R.eax = (R.m.u32(((R.esi + 0x880) | 0) >>> 0)) | 0; // 8cb514: mov eax, dword ptr [esi + 0x880]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8cb51a: xor ecx, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8cb51c: test edi, edi
        if (R.cLE) { pc = 0x8cb57d; continue; } // 8cb51e: jle 0x8cb57d
        pc = 0x8cb520; continue;
      case 0x8cb520:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8cb520: mov edx, dword ptr [edx]
        pc = 0x8cb522; continue;
      case 0x8cb522:
        R.sub(R.m.u32(((R.eax + 0x9) | 0) >>> 0), (R.edx >>> 0), 32); // 8cb522: cmp dword ptr [eax + 9], edx
        if (R.zf) { pc = 0x8cb535; continue; } // 8cb525: je 0x8cb535
        pc = 0x8cb527; continue;
      case 0x8cb527:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 8cb527: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0xd, 32)) | 0; // 8cb528: add eax, 0xd
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 8cb52b: cmp ecx, edi
        if (R.cL) { pc = 0x8cb522; continue; } // 8cb52d: jl 0x8cb522
        pc = 0x8cb52f; continue;
      case 0x8cb52f:
        R.edi = (R.pop()) | 0; // 8cb52f: pop edi
        R.esi = (R.pop()) | 0; // 8cb530: pop esi
        R.ebx = (R.pop()) | 0; // 8cb531: pop ebx
        return R.ret(1); // 8cb532: ret 4
      case 0x8cb535:
        R.edx = (((R.ecx + 0x1) | 0)) | 0; // 8cb535: lea edx, [ecx + 1]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 8cb538: cmp edx, edi
        if (!R.cL) { pc = 0x8cb577; continue; } // 8cb53a: jge 0x8cb577
        pc = 0x8cb53c; continue;
      case 0x8cb53c:
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 8cb53c: lea ecx, [edx + edx*2]
        R.push((R.ebp >>> 0)); // 8cb53f: push ebp
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cb540: lea edi, [edx + ecx*4]
        pc = 0x8cb543; continue;
      case 0x8cb543:
        R.ebx = (R.m.u32(((R.esi + 0x880) | 0) >>> 0)) | 0; // 8cb543: mov ebx, dword ptr [esi + 0x880]
        R.ecx = ((R.edi >>> 0)) | 0; // 8cb549: mov ecx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 8cb54b: add ecx, ebx
        R.ebx = ((R.eax >>> 0)) | 0; // 8cb54d: mov ebx, eax
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 8cb54f: inc edx
        R.edi = (R.add((R.edi >>> 0), 0xd, 32)) | 0; // 8cb550: add edi, 0xd
        R.ebp = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8cb553: mov ebp, dword ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), 0xd, 32)) | 0; // 8cb555: add eax, 0xd
        R.m.w32(((R.ebx) | 0) >>> 0, (R.ebp >>> 0)); // 8cb558: mov dword ptr [ebx], ebp
        R.ebp = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 8cb55a: mov ebp, dword ptr [ecx + 4]
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 8cb55d: mov dword ptr [ebx + 4], ebp
        R.ebp = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 8cb560: mov ebp, dword ptr [ecx + 8]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 8cb563: mov dword ptr [ebx + 8], ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cb566: mov cl, byte ptr [ecx + 0xc]
        R.m.w8(((R.ebx + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8cb569: mov byte ptr [ebx + 0xc], cl
        R.ecx = (R.m.u32(((R.esi + 0x888) | 0) >>> 0)) | 0; // 8cb56c: mov ecx, dword ptr [esi + 0x888]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8cb572: cmp edx, ecx
        if (R.cL) { pc = 0x8cb543; continue; } // 8cb574: jl 0x8cb543
        pc = 0x8cb576; continue;
      case 0x8cb576:
        R.ebp = (R.pop()) | 0; // 8cb576: pop ebp
        pc = 0x8cb577; continue;
      case 0x8cb577:
        R.m.w32(((R.esi + 0x888) | 0) >>> 0, R.incdec(R.m.u32(((R.esi + 0x888) | 0) >>> 0), -1, 32)); // 8cb577: dec dword ptr [esi + 0x888]
        pc = 0x8cb57d; continue;
      case 0x8cb57d:
        R.edi = (R.pop()) | 0; // 8cb57d: pop edi
        R.esi = (R.pop()) | 0; // 8cb57e: pop esi
        R.ebx = (R.pop()) | 0; // 8cb57f: pop ebx
        return R.ret(1); // 8cb580: ret 4
      default: throw new Error(`f_8cb4f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
