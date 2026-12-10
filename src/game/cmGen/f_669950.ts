// 0x669950 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 669360=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_669950(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x669950;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x669950:
        R.push((R.ecx >>> 0)); // 669950: push ecx
        R.push((R.esi >>> 0)); // 669951: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 669952: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 669956: push edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 669957: mov di, word ptr [0xae2c92]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 66995e: test esi, esi
        R.m.w16(((R.esp + 0x8) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 669960: mov word ptr [esp + 8], di
        if (R.zf) { pc = 0x6699be; continue; } // 669965: je 0x6699be
        pc = 0x669967; continue;
      case 0x669967:
        R.push((R.esi >>> 0)); // 669967: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 669968: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66996d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 669970: test eax, eax
        if (!R.zf) { pc = 0x6699be; continue; } // 669972: jne 0x6699be
        pc = 0x669974; continue;
      case 0x669974:
        R.push((R.esi >>> 0)); // 669974: push esi
        R.call(0x669360, { n: 1, thisEcx: false, calleeClean: false }); // 669975: call 0x669360
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 66997a: movsx eax, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66997d: add esp, 4
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 669980: lea eax, [eax + eax*8]
        R.ecx = (R.m.u32(((R.eax * 8 + 0xb63d77) | 0) >>> 0)) | 0; // 669983: mov ecx, dword ptr [eax*8 + 0xb63d77]
        R.eax = (((R.eax * 8 + 0xb63d60) | 0)) | 0; // 66998a: lea eax, [eax*8 + 0xb63d60]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 669991: test ecx, ecx
        if (!R.zf) { pc = 0x66999c; continue; } // 669993: jne 0x66999c
        pc = 0x669995; continue;
      case 0x669995:
        R.sub(R.m.u16(((R.eax + 0x15) | 0) >>> 0), 0x3c, 16); // 669995: cmp word ptr [eax + 0x15], 0x3c
        if (!R.cf) { pc = 0x6699be; continue; } // 66999a: jae 0x6699be
        pc = 0x66999c; continue;
      case 0x66999c:
        R.edx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 66999c: movsx edx, word ptr [0xae2c90]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6699a3: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x15) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6699a5: mov cx, word ptr [eax + 0x15]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6699a9: cmp edx, ecx
        if (!R.cL) { pc = 0x6699be; continue; } // 6699ab: jge 0x6699be
        pc = 0x6699ad; continue;
      case 0x6699ad:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6699ad: mov eax, dword ptr [esp + 8]
        R.edi = (R.pop()) | 0; // 6699b1: pop edi
        R.eax = (R.add((R.eax >>> 0), 0xffff, 32)) | 0; // 6699b2: add eax, 0xffff
        R.esi = (R.pop()) | 0; // 6699b7: pop esi
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 6699b8: mov dword ptr [esp], eax
        R.ecx = (R.pop()) | 0; // 6699bc: pop ecx
        return R.ret(0); // 6699bd: ret 
      case 0x6699be:
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6699be: mov ax, di
        R.edi = (R.pop()) | 0; // 6699c1: pop edi
        R.esi = (R.pop()) | 0; // 6699c2: pop esi
        R.ecx = (R.pop()) | 0; // 6699c3: pop ecx
        return R.ret(0); // 6699c4: ret 
      default: throw new Error(`f_669950: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
