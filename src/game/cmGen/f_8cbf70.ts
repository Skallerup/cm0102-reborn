// 0x8cbf70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t, 8cbf40=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cbf70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cbf70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cbf70:
        R.push((R.ebx >>> 0)); // 8cbf70: push ebx
        R.push((R.esi >>> 0)); // 8cbf71: push esi
        R.push((R.edi >>> 0)); // 8cbf72: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cbf73: mov edi, dword ptr [esp + 0x10]
        R.esi = ((R.ecx >>> 0)) | 0; // 8cbf77: mov esi, ecx
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8cbf79: mov eax, dword ptr [edi + 0xc]
        R.ecx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8cbf7c: mov ecx, dword ptr [esi + 0x86e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cbf82: mov dl, byte ptr [ecx + eax*8]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 8cbf85: lea eax, [ecx + eax*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xef, 8)) & 0xff) << 0)) | 0; // 8cbf88: and dl, 0xef
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8cbf8b: mov byte ptr [eax], dl
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8cbf8d: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cbf90: test eax, eax
        if (R.zf) { pc = 0x8cbfc5; continue; } // 8cbf92: je 0x8cbfc5
        pc = 0x8cbf94; continue;
      case 0x8cbf94:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8cbf94: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8cbf97: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8cbf9a: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8cbf9d: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cbfa2: test eax, eax
        if (R.zf) { pc = 0x8cbfc5; continue; } // 8cbfa4: je 0x8cbfc5
        pc = 0x8cbfa6; continue;
      case 0x8cbfa6:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8cbfa6: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8cbfa8: mov ecx, dword ptr [esi + 0x86e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cbfae: mov dl, byte ptr [ecx + eax*8]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 8cbfb1: lea eax, [ecx + eax*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xef, 8)) & 0xff) << 0)) | 0; // 8cbfb4: and dl, 0xef
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8cbfb7: mov byte ptr [eax], dl
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8cbfb9: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8cbfbc: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cbfc1: test eax, eax
        if (!R.zf) { pc = 0x8cbfa6; continue; } // 8cbfc3: jne 0x8cbfa6
        pc = 0x8cbfc5; continue;
      case 0x8cbfc5:
        R.edx = (R.m.u32(((R.esi + 0x928) | 0) >>> 0)) | 0; // 8cbfc5: mov edx, dword ptr [esi + 0x928]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cbfcb: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8cbfcd: test edx, edx
        if (R.cLE) { pc = 0x8cc024; continue; } // 8cbfcf: jle 0x8cc024
        pc = 0x8cbfd1; continue;
      case 0x8cbfd1:
        R.ecx = (R.m.u32(((R.esi + 0x920) | 0) >>> 0)) | 0; // 8cbfd1: mov ecx, dword ptr [esi + 0x920]
        R.edi = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 8cbfd7: mov edi, dword ptr [edi + 0x20]
        R.ecx = (R.add((R.ecx >>> 0), 0x8, 32)) | 0; // 8cbfda: add ecx, 8
        pc = 0x8cbfdd; continue;
      case 0x8cbfdd:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.edi >>> 0), 32); // 8cbfdd: cmp dword ptr [ecx], edi
        if (R.zf) { pc = 0x8cbfef; continue; } // 8cbfdf: je 0x8cbfef
        pc = 0x8cbfe1; continue;
      case 0x8cbfe1:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8cbfe1: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0xc, 32)) | 0; // 8cbfe2: add ecx, 0xc
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8cbfe5: cmp eax, edx
        if (R.cL) { pc = 0x8cbfdd; continue; } // 8cbfe7: jl 0x8cbfdd
        pc = 0x8cbfe9; continue;
      case 0x8cbfe9:
        R.edi = (R.pop()) | 0; // 8cbfe9: pop edi
        R.esi = (R.pop()) | 0; // 8cbfea: pop esi
        R.ebx = (R.pop()) | 0; // 8cbfeb: pop ebx
        return R.ret(1); // 8cbfec: ret 4
      case 0x8cbfef:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 8cbfef: dec edx
        R.ebx = ((R.eax >>> 0)) | 0; // 8cbff0: mov ebx, eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8cbff2: cmp eax, edx
        if (!R.cL) { pc = 0x8cc01e; continue; } // 8cbff4: jge 0x8cc01e
        pc = 0x8cbff6; continue;
      case 0x8cbff6:
        R.edi = (((R.eax + R.eax * 2) | 0)) | 0; // 8cbff6: lea edi, [eax + eax*2]
        R.edi = (R.shl((R.edi >>> 0), 0x2, 32)) | 0; // 8cbff9: shl edi, 2
        pc = 0x8cbffc; continue;
      case 0x8cbffc:
        R.eax = (R.m.u32(((R.esi + 0x920) | 0) >>> 0)) | 0; // 8cbffc: mov eax, dword ptr [esi + 0x920]
        R.edx = (((R.edi + R.eax + 0xc) | 0)) | 0; // 8cc002: lea edx, [edi + eax + 0xc]
        R.ecx = (((R.edi + R.eax) | 0)) | 0; // 8cc006: lea ecx, [edi + eax]
        R.push((R.edx >>> 0)); // 8cc009: push edx
        R.call(0x8cbf40, { n: 1, thisEcx: true, calleeClean: true }); // 8cc00a: call 0x8cbf40
        R.eax = (R.m.u32(((R.esi + 0x928) | 0) >>> 0)) | 0; // 8cc00f: mov eax, dword ptr [esi + 0x928]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 8cc015: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0xc, 32)) | 0; // 8cc016: add edi, 0xc
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8cc019: dec eax
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 8cc01a: cmp ebx, eax
        if (R.cL) { pc = 0x8cbffc; continue; } // 8cc01c: jl 0x8cbffc
        pc = 0x8cc01e; continue;
      case 0x8cc01e:
        R.m.w32(((R.esi + 0x928) | 0) >>> 0, R.incdec(R.m.u32(((R.esi + 0x928) | 0) >>> 0), -1, 32)); // 8cc01e: dec dword ptr [esi + 0x928]
        pc = 0x8cc024; continue;
      case 0x8cc024:
        R.edi = (R.pop()) | 0; // 8cc024: pop edi
        R.esi = (R.pop()) | 0; // 8cc025: pop esi
        R.ebx = (R.pop()) | 0; // 8cc026: pop ebx
        return R.ret(1); // 8cc027: ret 4
      default: throw new Error(`f_8cbf70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
