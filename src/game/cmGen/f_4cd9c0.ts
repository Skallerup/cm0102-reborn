// 0x4cd9c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456740=2tc, 4a7f20=2tc, 4ce4e0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cd9c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cd9c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cd9c0:
        R.push((R.ebx >>> 0)); // 4cd9c0: push ebx
        R.push((R.ebp >>> 0)); // 4cd9c1: push ebp
        R.push((R.esi >>> 0)); // 4cd9c2: push esi
        R.push((R.edi >>> 0)); // 4cd9c3: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 4cd9c4: mov edi, ecx
        R.eax = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 4cd9c6: mov eax, dword ptr [edi + 0x18]
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 4cd9c9: mov ecx, dword ptr [edi + 0x14]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4cd9cc: cmp eax, ecx
        if (R.zf) { pc = 0x4cda65; continue; } // 4cd9ce: je 0x4cda65
        pc = 0x4cd9d4; continue;
      case 0x4cd9d4:
        if (!R.cL) { pc = 0x4cda65; continue; } // 4cd9d4: jge 0x4cda65
        pc = 0x4cd9da; continue;
      case 0x4cd9da:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4cd9da: mov ebx, dword ptr [esp + 0x14]
        pc = 0x4cd9de; continue;
      case 0x4cd9de:
        R.eax = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 4cd9de: mov eax, dword ptr [edi + 0x18]
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 4cd9e1: mov edx, dword ptr [edi + 0xc]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4cd9e4: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd9eb: sub ecx, eax
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 4cd9ed: mov eax, dword ptr [ebx + 4]
        R.push((R.eax >>> 0)); // 4cd9f0: push eax
        R.esi = (((R.edx + R.ecx * 2) | 0)) | 0; // 4cd9f1: lea esi, [edx + ecx*2]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4cd9f4: mov ecx, dword ptr [ebx]
        R.push((R.ecx >>> 0)); // 4cd9f6: push ecx
        R.ebp = (((R.esi + 0x4) | 0)) | 0; // 4cd9f7: lea ebp, [esi + 4]
        R.ecx = ((R.ebp >>> 0)) | 0; // 4cd9fa: mov ecx, ebp
        R.call(0x456740, { n: 2, thisEcx: true, calleeClean: true }); // 4cd9fc: call 0x456740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cda01: test eax, eax
        if (!R.zf) { pc = 0x4cda65; continue; } // 4cda03: jne 0x4cda65
        pc = 0x4cda05; continue;
      case 0x4cda05:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 4cda05: mov edx, dword ptr [ebx + 4]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4cda08: mov eax, dword ptr [ebx]
        R.push((R.edx >>> 0)); // 4cda0a: push edx
        R.push((R.eax >>> 0)); // 4cda0b: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 4cda0c: mov ecx, ebp
        R.call(0x4a7f20, { n: 2, thisEcx: true, calleeClean: true }); // 4cda0e: call 0x4a7f20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cda13: test eax, eax
        if (R.zf) { pc = 0x4cda22; continue; } // 4cda15: je 0x4cda22
        pc = 0x4cda17; continue;
      case 0x4cda17:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cda17: mov cl, byte ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cda1b: mov al, byte ptr [esi + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 4cda1e: cmp al, cl
        if (!R.cLE) { pc = 0x4cda65; continue; } // 4cda20: jg 0x4cda65
        pc = 0x4cda22; continue;
      case 0x4cda22:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cda22: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4cda24: cmp eax, -1
        if (R.zf) { pc = 0x4cda51; continue; } // 4cda27: je 0x4cda51
        pc = 0x4cda29; continue;
      case 0x4cda29:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4cda29: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cda2f: lea edx, [eax + eax*4]
        R.m.w32(((R.esi) | 0) >>> 0, 0xffffffff); // 4cda32: mov dword ptr [esi], 0xffffffff
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 4cda38: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cda3b: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 4cda3e: lea eax, [ecx + eax*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cda41: mov cl, byte ptr [esi + 0xd]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 4cda44: cmp cl, 3
        if (!R.zf) { pc = 0x4cda51; continue; } // 4cda47: jne 0x4cda51
        pc = 0x4cda49; continue;
      case 0x4cda49:
        R.push((R.eax >>> 0)); // 4cda49: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4cda4a: mov ecx, edi
        R.call(0x4ce4e0, { n: 1, thisEcx: true, calleeClean: true }); // 4cda4c: call 0x4ce4e0
        pc = 0x4cda51; continue;
      case 0x4cda51:
        R.edx = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 4cda51: mov edx, dword ptr [edi + 0x18]
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 4cda54: mov ecx, dword ptr [edi + 0x14]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 4cda57: inc edx
        R.eax = ((R.edx >>> 0)) | 0; // 4cda58: mov eax, edx
        R.m.w32(((R.edi + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 4cda5a: mov dword ptr [edi + 0x18], edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4cda5d: cmp eax, ecx
        if (R.cL) { pc = 0x4cd9de; continue; } // 4cda5f: jl 0x4cd9de
        pc = 0x4cda65; continue;
      case 0x4cda65:
        R.edi = (R.pop()) | 0; // 4cda65: pop edi
        R.esi = (R.pop()) | 0; // 4cda66: pop esi
        R.ebp = (R.pop()) | 0; // 4cda67: pop ebp
        R.ebx = (R.pop()) | 0; // 4cda68: pop ebx
        return R.ret(2); // 4cda69: ret 8
      default: throw new Error(`f_4cd9c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
