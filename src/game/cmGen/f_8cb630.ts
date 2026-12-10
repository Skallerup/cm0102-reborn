// 0x8cb630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cb630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cb630;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cb630:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8cb630: mov edx, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 8cb634: push ebx
        R.push((R.esi >>> 0)); // 8cb635: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8cb636: mov esi, ecx
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8cb638: mov eax, dword ptr [edx]
        R.push((R.edi >>> 0)); // 8cb63a: push edi
        R.ecx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8cb63b: mov ecx, dword ptr [esi + 0x86e]
        R.ecx = (((R.ecx + R.eax * 8) | 0)) | 0; // 8cb641: lea ecx, [ecx + eax*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cb644: mov al, byte ptr [ecx]
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 8cb646: test al, 4
        if (R.zf) { pc = 0x8cb64e; continue; } // 8cb648: je 0x8cb64e
        pc = 0x8cb64a; continue;
      case 0x8cb64a:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8cb64a: sub al, 4
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8cb64c: mov byte ptr [ecx], al
        pc = 0x8cb64e; continue;
      case 0x8cb64e:
        R.edi = (R.m.u32(((R.esi + 0x8a0) | 0) >>> 0)) | 0; // 8cb64e: mov edi, dword ptr [esi + 0x8a0]
        R.eax = (R.m.u32(((R.esi + 0x898) | 0) >>> 0)) | 0; // 8cb654: mov eax, dword ptr [esi + 0x898]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8cb65a: xor ecx, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8cb65c: test edi, edi
        if (R.cLE) { pc = 0x8cb6bc; continue; } // 8cb65e: jle 0x8cb6bc
        pc = 0x8cb660; continue;
      case 0x8cb660:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8cb660: mov edx, dword ptr [edx]
        pc = 0x8cb662; continue;
      case 0x8cb662:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edx >>> 0), 32); // 8cb662: cmp dword ptr [eax], edx
        if (R.zf) { pc = 0x8cb674; continue; } // 8cb664: je 0x8cb674
        pc = 0x8cb666; continue;
      case 0x8cb666:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 8cb666: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0xd, 32)) | 0; // 8cb667: add eax, 0xd
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 8cb66a: cmp ecx, edi
        if (R.cL) { pc = 0x8cb662; continue; } // 8cb66c: jl 0x8cb662
        pc = 0x8cb66e; continue;
      case 0x8cb66e:
        R.edi = (R.pop()) | 0; // 8cb66e: pop edi
        R.esi = (R.pop()) | 0; // 8cb66f: pop esi
        R.ebx = (R.pop()) | 0; // 8cb670: pop ebx
        return R.ret(1); // 8cb671: ret 4
      case 0x8cb674:
        R.edx = (((R.ecx + 0x1) | 0)) | 0; // 8cb674: lea edx, [ecx + 1]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 8cb677: cmp edx, edi
        if (!R.cL) { pc = 0x8cb6b6; continue; } // 8cb679: jge 0x8cb6b6
        pc = 0x8cb67b; continue;
      case 0x8cb67b:
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 8cb67b: lea ecx, [edx + edx*2]
        R.push((R.ebp >>> 0)); // 8cb67e: push ebp
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cb67f: lea edi, [edx + ecx*4]
        pc = 0x8cb682; continue;
      case 0x8cb682:
        R.ebx = (R.m.u32(((R.esi + 0x898) | 0) >>> 0)) | 0; // 8cb682: mov ebx, dword ptr [esi + 0x898]
        R.ecx = ((R.edi >>> 0)) | 0; // 8cb688: mov ecx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 8cb68a: add ecx, ebx
        R.ebx = ((R.eax >>> 0)) | 0; // 8cb68c: mov ebx, eax
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 8cb68e: inc edx
        R.edi = (R.add((R.edi >>> 0), 0xd, 32)) | 0; // 8cb68f: add edi, 0xd
        R.ebp = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8cb692: mov ebp, dword ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), 0xd, 32)) | 0; // 8cb694: add eax, 0xd
        R.m.w32(((R.ebx) | 0) >>> 0, (R.ebp >>> 0)); // 8cb697: mov dword ptr [ebx], ebp
        R.ebp = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 8cb699: mov ebp, dword ptr [ecx + 4]
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 8cb69c: mov dword ptr [ebx + 4], ebp
        R.ebp = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 8cb69f: mov ebp, dword ptr [ecx + 8]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 8cb6a2: mov dword ptr [ebx + 8], ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cb6a5: mov cl, byte ptr [ecx + 0xc]
        R.m.w8(((R.ebx + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8cb6a8: mov byte ptr [ebx + 0xc], cl
        R.ecx = (R.m.u32(((R.esi + 0x8a0) | 0) >>> 0)) | 0; // 8cb6ab: mov ecx, dword ptr [esi + 0x8a0]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8cb6b1: cmp edx, ecx
        if (R.cL) { pc = 0x8cb682; continue; } // 8cb6b3: jl 0x8cb682
        pc = 0x8cb6b5; continue;
      case 0x8cb6b5:
        R.ebp = (R.pop()) | 0; // 8cb6b5: pop ebp
        pc = 0x8cb6b6; continue;
      case 0x8cb6b6:
        R.m.w32(((R.esi + 0x8a0) | 0) >>> 0, R.incdec(R.m.u32(((R.esi + 0x8a0) | 0) >>> 0), -1, 32)); // 8cb6b6: dec dword ptr [esi + 0x8a0]
        pc = 0x8cb6bc; continue;
      case 0x8cb6bc:
        R.edi = (R.pop()) | 0; // 8cb6bc: pop edi
        R.esi = (R.pop()) | 0; // 8cb6bd: pop esi
        R.ebx = (R.pop()) | 0; // 8cb6be: pop ebx
        return R.ret(1); // 8cb6bf: ret 4
      default: throw new Error(`f_8cb630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
