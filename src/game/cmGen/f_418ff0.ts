// 0x418ff0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4197c0=1tc, 4cf5a0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_418ff0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x418ff0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x418ff0:
        R.push((R.esi >>> 0)); // 418ff0: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 418ff1: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 418ff5: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 418ff6: mov edi, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 418ff8: test esi, esi
        if (!R.zf) { pc = 0x419003; continue; } // 418ffa: jne 0x419003
        pc = 0x418ffc; continue;
      case 0x418ffc:
        R.edi = (R.pop()) | 0; // 418ffc: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 418ffd: xor al, al
        R.esi = (R.pop()) | 0; // 418fff: pop esi
        return R.ret(1); // 419000: ret 4
      case 0x419003:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 419003: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 419005: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 41900b: cmp eax, ecx
        if (R.cL) { pc = 0x419016; continue; } // 41900d: jl 0x419016
        pc = 0x41900f; continue;
      case 0x41900f:
        R.edi = (R.pop()) | 0; // 41900f: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 419010: xor al, al
        R.esi = (R.pop()) | 0; // 419012: pop esi
        return R.ret(1); // 419013: ret 4
      case 0x419016:
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 419016: mov ecx, dword ptr [edi + 0xc]
        R.logic(R.m.u8(((R.ecx + R.eax) | 0) >>> 0) & 0x2, 8); // 419019: test byte ptr [ecx + eax], 2
        if (R.zf) { pc = 0x419056; continue; } // 41901d: je 0x419056
        pc = 0x41901f; continue;
      case 0x41901f:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 41901f: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 419025: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 419026: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41902b: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 41902d: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x41904e; continue; } // 419032: je 0x41904e
        pc = 0x419034; continue;
      case 0x419034:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 419034: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 419037: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 41903d: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 41903f: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 419042: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 419045: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 419047: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41904a: test eax, eax
        if (!R.zf) { pc = 0x419056; continue; } // 41904c: jne 0x419056
        pc = 0x41904e; continue;
      case 0x41904e:
        R.push((R.esi >>> 0)); // 41904e: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 41904f: mov ecx, edi
        R.call(0x4197c0, { n: 1, thisEcx: true, calleeClean: true }); // 419051: call 0x4197c0
        pc = 0x419056; continue;
      case 0x419056:
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 419056: mov edx, dword ptr [edi + 0xc]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 419059: mov eax, dword ptr [esi]
        R.edi = (R.pop()) | 0; // 41905b: pop edi
        R.esi = (R.pop()) | 0; // 41905c: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 41905d: mov al, byte ptr [edx + eax]
        R.eax = (R.logic((R.eax >>> 0) & 0x2, 32)) | 0; // 419060: and eax, 2
        return R.ret(1); // 419063: ret 4
      default: throw new Error(`f_418ff0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
