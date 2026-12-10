// 0x682200 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48c580=0t, 54a110=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_682200(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x682200;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x682200:
        R.push(0xffffffff); // 682200: push -1
        R.push(0x95c926); // 682202: push 0x95c926
        R.eax = (0) | 0; // 682207: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 68220d: push eax
        /* fs */ // 68220e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 682215: push ecx
        R.push((R.ebx >>> 0)); // 682216: push ebx
        R.push((R.esi >>> 0)); // 682217: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 682218: mov esi, ecx
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 68221a: mov dword ptr [esp + 8], esi
        R.call(0x48c580, { n: 0, thisEcx: true, calleeClean: false }); // 68221e: call 0x48c580
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 682223: xor ebx, ebx
        R.ecx = (((R.esi + 0xc9) | 0)) | 0; // 682225: lea ecx, [esi + 0xc9]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 68222b: mov dword ptr [esp + 0x14], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 68222f: call 0x54a110
        R.ecx = (((R.esi + 0xd1) | 0)) | 0; // 682234: lea ecx, [esi + 0xd1]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x1); // 68223a: mov byte ptr [esp + 0x14], 1
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 68223f: call 0x54a110
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 682244: mov al, 2
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 682246: mov ecx, dword ptr [esp + 0xc]
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 68224a: mov byte ptr [esi + 0x43], al
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 68224d: mov byte ptr [esi + 0xc4], al
        R.m.w8(((R.esi + 0xe1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 682253: mov byte ptr [esi + 0xe1], al
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 682259: or eax, 0xffffffff
        R.m.w16(((R.esi + 0xb6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68225c: mov word ptr [esi + 0xb6], ax
        R.m.w16(((R.esi + 0xa7) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 682263: mov word ptr [esi + 0xa7], ax
        R.m.w16(((R.esi + 0xe2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68226a: mov word ptr [esi + 0xe2], ax
        R.m.w16(((R.esi + 0xe4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 682271: mov word ptr [esi + 0xe4], ax
        R.eax = (((R.esi + 0xc5) | 0)) | 0; // 682278: lea eax, [esi + 0xc5]
        R.m.w32(((R.esi) | 0) >>> 0, 0x96d020); // 68227e: mov dword ptr [esi], 0x96d020
        R.m.w16(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 682284: mov word ptr [esi + 0xab], bx
        R.m.w32(((R.esi + 0xad) | 0) >>> 0, (R.ebx >>> 0)); // 68228b: mov dword ptr [esi + 0xad], ebx
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 682291: mov dword ptr [esi + 0xc], ebx
        R.m.w8(((R.esi + 0xb5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 682294: mov byte ptr [esi + 0xb5], bl
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.ebx >>> 0)); // 68229a: mov dword ptr [esi + 0xb1], ebx
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6822a0: mov word ptr [esi + 0xdb], bx
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x3); // 6822a7: mov word ptr [esi + 0xd9], 3
        R.m.w32(((R.esi + 0xe6) | 0) >>> 0, (R.ebx >>> 0)); // 6822b0: mov dword ptr [esi + 0xe6], ebx
        R.m.w32(((R.esi + 0xea) | 0) >>> 0, (R.ebx >>> 0)); // 6822b6: mov dword ptr [esi + 0xea], ebx
        R.m.w16(((R.esi + 0xb8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6822bc: mov word ptr [esi + 0xb8], bx
        R.m.w32(((R.esi + 0xdd) | 0) >>> 0, (R.ebx >>> 0)); // 6822c3: mov dword ptr [esi + 0xdd], ebx
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 6822c9: mov dword ptr [eax], ebx
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.ebx >>> 0)); // 6822cb: mov dword ptr [esi + 0xa3], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 6822d1: mov eax, esi
        R.esi = (R.pop()) | 0; // 6822d3: pop esi
        R.ebx = (R.pop()) | 0; // 6822d4: pop ebx
        /* fs */ // 6822d5: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6822dc: add esp, 0x10
        return R.ret(0); // 6822df: ret 
      default: throw new Error(`f_682200: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
