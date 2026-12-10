// 0x40a860 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8e8560=5tc, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_40a860(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x40a860;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x40a860:
        R.push((R.ecx >>> 0)); // 40a860: push ecx
        R.push((R.esi >>> 0)); // 40a861: push esi
        R.push((R.edi >>> 0)); // 40a862: push edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 40a863: mov edi, dword ptr [esp + 0x1c]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 40a867: lea eax, [esp + 8]
        R.push((R.eax >>> 0)); // 40a86b: push eax
        R.esi = ((R.ecx >>> 0)) | 0; // 40a86c: mov esi, ecx
        R.push((R.edi >>> 0)); // 40a86e: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 40a86f: mov dword ptr [esp + 0x10], 0
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 40a877: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 40a87c: test eax, eax
        if (R.zf) { pc = 0x40a8dd; continue; } // 40a87e: je 0x40a8dd
        pc = 0x40a880; continue;
      case 0x40a880:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 40a880: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40a884: mov al, byte ptr [ecx + 1]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 40a887: cmp al, 1
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 40a889: mov eax, dword ptr [esp + 0x10]
        if (!R.zf) { pc = 0x40a8bf; continue; } // 40a88d: jne 0x40a8bf
        pc = 0x40a88f; continue;
      case 0x40a88f:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 40a88f: mov ecx, dword ptr [0xde1f54]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 40a895: mov edx, dword ptr [eax]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 40a897: shl edx, 4
        R.ecx = (R.m.u32(((R.ecx + 0x91c) | 0) >>> 0)) | 0; // 40a89a: mov ecx, dword ptr [ecx + 0x91c]
        R.push((R.ebx >>> 0)); // 40a8a0: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40a8a1: mov bl, byte ptr [edx + ecx]
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 40a8a4: cmp bl, 2
        R.ebx = (R.pop()) | 0; // 40a8a7: pop ebx
        if (R.cL) { pc = 0x40a8bf; continue; } // 40a8a8: jl 0x40a8bf
        pc = 0x40a8aa; continue;
      case 0x40a8aa:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 40a8aa: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 40a8ae: test eax, eax
        if (R.zf) { pc = 0x40a8ea; continue; } // 40a8b0: je 0x40a8ea
        pc = 0x40a8b2; continue;
      case 0x40a8b2:
        R.m.w16(((R.eax) | 0) >>> 0, 0xe); // 40a8b2: mov word ptr [eax], 0xe
        R.edi = (R.pop()) | 0; // 40a8b7: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 40a8b8: xor eax, eax
        R.esi = (R.pop()) | 0; // 40a8ba: pop esi
        R.ecx = (R.pop()) | 0; // 40a8bb: pop ecx
        return R.ret(5); // 40a8bc: ret 0x14
      case 0x40a8bf:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 40a8bf: mov edx, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 40a8c3: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 40a8c7: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 40a8c8: mov edx, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 40a8cc: push edi
        R.push((R.ecx >>> 0)); // 40a8cd: push ecx
        R.push((R.edx >>> 0)); // 40a8ce: push edx
        R.push((R.eax >>> 0)); // 40a8cf: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 40a8d0: mov ecx, esi
        R.call(0x8e8560, { n: 5, thisEcx: true, calleeClean: true }); // 40a8d2: call 0x8e8560
        R.edi = (R.pop()) | 0; // 40a8d7: pop edi
        R.esi = (R.pop()) | 0; // 40a8d8: pop esi
        R.ecx = (R.pop()) | 0; // 40a8d9: pop ecx
        return R.ret(5); // 40a8da: ret 0x14
      case 0x40a8dd:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 40a8dd: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 40a8e1: test eax, eax
        if (R.zf) { pc = 0x40a8ea; continue; } // 40a8e3: je 0x40a8ea
        pc = 0x40a8e5; continue;
      case 0x40a8e5:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 40a8e5: mov word ptr [eax], 9
        pc = 0x40a8ea; continue;
      case 0x40a8ea:
        R.edi = (R.pop()) | 0; // 40a8ea: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 40a8eb: xor eax, eax
        R.esi = (R.pop()) | 0; // 40a8ed: pop esi
        R.ecx = (R.pop()) | 0; // 40a8ee: pop ecx
        return R.ret(5); // 40a8ef: ret 0x14
      default: throw new Error(`f_40a860: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
