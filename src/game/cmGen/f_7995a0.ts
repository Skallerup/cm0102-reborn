// 0x7995a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=129t, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7995a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7995a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7995a0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7995a0: sub esp, 0x204
        R.push((R.esi >>> 0)); // 7995a6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7995a7: mov esi, ecx
        R.push(0xb1); // 7995a9: push 0xb1
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x3); // 7995ae: mov word ptr [esi + 0x3e], 3
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7995b4: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7995b9: add esp, 4
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 7995bc: mov dword ptr [esi + 0xb1], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7995c2: test eax, eax
        if (!R.zf) { pc = 0x799633; continue; } // 7995c4: jne 0x799633
        pc = 0x7995c6; continue;
      case 0x7995c6:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 7995c6: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 7995ca: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 7995d1: push eax
        R.push((R.ecx >>> 0)); // 7995d2: push ecx
        R.push(0x0); // 7995d3: push 0
        R.push(0x0); // 7995d5: push 0
        R.push(0xa6a0ec); // 7995d7: push 0xa6a0ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7995dc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7995e1: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 7995e4: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 7995e8: lea eax, [esp + 0x108]
        R.push(0x246); // 7995ef: push 0x246
        R.push((R.edx >>> 0)); // 7995f4: push edx
        R.push((R.eax >>> 0)); // 7995f5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7995f6: call 0x90d130
        R.push((R.eax >>> 0)); // 7995fb: push eax
        R.push(0x9870e8); // 7995fc: push 0x9870e8
        R.push(0xae24d0); // 799601: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 799606: call 0x944c9f
        R.push(0x0); // 79960b: push 0
        R.push(0xae24d0); // 79960d: push 0xae24d0
        R.push(0x9870e0); // 799612: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 799617: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 79961c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 79961f: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 799629: xor eax, eax
        R.esi = (R.pop()) | 0; // 79962b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 79962c: add esp, 0x204
        return R.ret(0); // 799632: ret 
      case 0x799633:
        R.push((R.ebx >>> 0)); // 799633: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 799634: xor bl, bl
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 0x0, 16); // 799636: cmp word ptr [esi + 0x3e], 0
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79963b: mov byte ptr [esp + 8], bl
        if (R.cLE) { pc = 0x79966e; continue; } // 79963f: jle 0x79966e
        pc = 0x799641; continue;
      case 0x799641:
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 799641: mov edx, dword ptr [esi + 0xee]
        R.push(0x0); // 799647: push 0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 799649: movsx ecx, bl
        R.push(0x0); // 79964c: push 0
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 79964e: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 799651: mov ecx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 799655: push eax
        R.push((R.ecx >>> 0)); // 799656: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 799657: mov ecx, esi
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 799659: call 0x687430
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 79965e: inc bl
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 799660: movsx dx, bl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 799664: cmp dx, word ptr [esi + 0x3e]
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 799668: mov byte ptr [esp + 8], bl
        if (R.cL) { pc = 0x799641; continue; } // 79966c: jl 0x799641
        pc = 0x79966e; continue;
      case 0x79966e:
        R.ecx = ((R.esi >>> 0)) | 0; // 79966e: mov ecx, esi
        R.call(0x684230, { n: 129, thisEcx: true, calleeClean: false }); // 799670: call 0x684230
        R.ebx = (R.pop()) | 0; // 799675: pop ebx
        R.eax = (0x1) | 0; // 799676: mov eax, 1
        R.esi = (R.pop()) | 0; // 79967b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 79967c: add esp, 0x204
        return R.ret(0); // 799682: ret 
      default: throw new Error(`f_7995a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
