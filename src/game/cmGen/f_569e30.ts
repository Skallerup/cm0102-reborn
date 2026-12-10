// 0x569e30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 56a090=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_569e30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x569e30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x569e30:
        R.push((R.esi >>> 0)); // 569e30: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 569e31: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 569e35: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 569e36: mov edi, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 569e38: test esi, esi
        if (!R.zf) { pc = 0x569e43; continue; } // 569e3a: jne 0x569e43
        pc = 0x569e3c; continue;
      case 0x569e3c:
        R.edi = (R.pop()) | 0; // 569e3c: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 569e3d: xor al, al
        R.esi = (R.pop()) | 0; // 569e3f: pop esi
        return R.ret(2); // 569e40: ret 8
      case 0x569e43:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 569e43: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 569e45: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 569e4b: cmp eax, ecx
        if (R.cL) { pc = 0x569e56; continue; } // 569e4d: jl 0x569e56
        pc = 0x569e4f; continue;
      case 0x569e4f:
        R.edi = (R.pop()) | 0; // 569e4f: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 569e50: xor al, al
        R.esi = (R.pop()) | 0; // 569e52: pop esi
        return R.ret(2); // 569e53: ret 8
      case 0x569e56:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 569e56: mov ecx, dword ptr [edi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 569e59: mov al, byte ptr [ecx + eax]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 569e5c: test al, al
        if (R.zf) { pc = 0x569e79; continue; } // 569e5e: je 0x569e79
        pc = 0x569e60; continue;
      case 0x569e60:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0xae233c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 569e60: mov cl, byte ptr [0xae233c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 569e66: test cl, cl
        if (!R.zf) { pc = 0x569e79; continue; } // 569e68: jne 0x569e79
        pc = 0x569e6a; continue;
      case 0x569e6a:
        R.push((R.esi >>> 0)); // 569e6a: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 569e6b: mov ecx, edi
        R.call(0x56a090, { n: 1, thisEcx: true, calleeClean: true }); // 569e6d: call 0x56a090
        R.edi = (R.pop()) | 0; // 569e72: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 569e73: xor al, al
        R.esi = (R.pop()) | 0; // 569e75: pop esi
        return R.ret(2); // 569e76: ret 8
      case 0x569e79:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 569e79: mov ecx, dword ptr [esp + 0x10]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 569e7d: test ecx, ecx
        if (!R.zf) { pc = 0x569ecb; continue; } // 569e7f: jne 0x569ecb
        pc = 0x569e81; continue;
      case 0x569e81:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 569e81: test al, al
        if (R.zf) { pc = 0x569ec3; continue; } // 569e83: je 0x569ec3
        pc = 0x569e85; continue;
      case 0x569e85:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 569e85: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 569e8b: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 569e8c: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 569e91: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 569e93: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x569eb4; continue; } // 569e98: je 0x569eb4
        pc = 0x569e9a; continue;
      case 0x569e9a:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 569e9a: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 569e9d: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 569ea3: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 569ea5: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 569ea8: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 569eab: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 569ead: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 569eb0: test eax, eax
        if (!R.zf) { pc = 0x569ec3; continue; } // 569eb2: jne 0x569ec3
        pc = 0x569eb4; continue;
      case 0x569eb4:
        R.push((R.esi >>> 0)); // 569eb4: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 569eb5: mov ecx, edi
        R.call(0x56a090, { n: 1, thisEcx: true, calleeClean: true }); // 569eb7: call 0x56a090
        R.edi = (R.pop()) | 0; // 569ebc: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 569ebd: xor al, al
        R.esi = (R.pop()) | 0; // 569ebf: pop esi
        return R.ret(2); // 569ec0: ret 8
      case 0x569ec3:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 569ec3: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 569ec5: mov eax, dword ptr [edi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 569ec8: mov al, byte ptr [edx + eax]
        pc = 0x569ecb; continue;
      case 0x569ecb:
        R.edi = (R.pop()) | 0; // 569ecb: pop edi
        R.esi = (R.pop()) | 0; // 569ecc: pop esi
        return R.ret(2); // 569ecd: ret 8
      default: throw new Error(`f_569e30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
