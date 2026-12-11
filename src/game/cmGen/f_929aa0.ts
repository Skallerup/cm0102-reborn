// 0x929aa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=129t, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_929aa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x929aa0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x929aa0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 929aa0: sub esp, 0x204
        R.push((R.esi >>> 0)); // 929aa6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 929aa7: mov esi, ecx
        R.push(0xec); // 929aa9: push 0xec
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x4); // 929aae: mov word ptr [esi + 0x3e], 4
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 929ab4: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 929ab9: add esp, 4
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 929abc: mov dword ptr [esi + 0xb1], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 929ac2: test eax, eax
        if (!R.zf) { pc = 0x929b33; continue; } // 929ac4: jne 0x929b33
        pc = 0x929ac6; continue;
      case 0x929ac6:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 929ac6: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 929aca: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 929ad1: push eax
        R.push((R.ecx >>> 0)); // 929ad2: push ecx
        R.push(0x0); // 929ad3: push 0
        R.push(0x0); // 929ad5: push 0
        R.push(0xad5764); // 929ad7: push 0xad5764
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 929adc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 929ae1: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 929ae4: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 929ae8: lea eax, [esp + 0x108]
        R.push(0x220); // 929aef: push 0x220
        R.push((R.edx >>> 0)); // 929af4: push edx
        R.push((R.eax >>> 0)); // 929af5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 929af6: call 0x90d130
        R.push((R.eax >>> 0)); // 929afb: push eax
        R.push(0x9870e8); // 929afc: push 0x9870e8
        R.push(0xae24d0); // 929b01: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 929b06: call 0x944c9f
        R.push(0x0); // 929b0b: push 0
        R.push(0xae24d0); // 929b0d: push 0xae24d0
        R.push(0x9870e0); // 929b12: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 929b17: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 929b1c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 929b1f: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 929b29: xor eax, eax
        R.esi = (R.pop()) | 0; // 929b2b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 929b2c: add esp, 0x204
        return R.ret(0); // 929b32: ret 
      case 0x929b33:
        R.ecx = (R.m.u32(((R.esi + 0xf2) | 0) >>> 0)) | 0; // 929b33: mov ecx, dword ptr [esi + 0xf2]
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 929b39: mov edx, dword ptr [esi + 0xee]
        R.push((R.ebx >>> 0)); // 929b3f: push ebx
        R.push(0x92b400); // 929b40: push 0x92b400
        R.push(0x4); // 929b45: push 4
        R.push((R.ecx >>> 0)); // 929b47: push ecx
        R.push((R.edx >>> 0)); // 929b48: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 929b49: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 929b4e: add esp, 0x10
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 929b51: xor bl, bl
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 0x0, 16); // 929b53: cmp word ptr [esi + 0x3e], 0
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 929b58: mov byte ptr [esp + 8], bl
        if (R.cLE) { pc = 0x929b8e; continue; } // 929b5c: jle 0x929b8e
        pc = 0x929b5e; continue;
      case 0x929b5e:
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 929b5e: mov ecx, dword ptr [esi + 0xee]
        R.push(0x0); // 929b64: push 0
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 929b66: movsx eax, bl
        R.push(0x0); // 929b69: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 929b6b: lea eax, [eax + eax*2]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 929b6e: mov edx, dword ptr [ecx + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 929b71: mov eax, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 929b75: push edx
        R.push((R.eax >>> 0)); // 929b76: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 929b77: mov ecx, esi
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 929b79: call 0x687430
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 929b7e: inc bl
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 929b80: movsx cx, bl
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 929b84: cmp cx, word ptr [esi + 0x3e]
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 929b88: mov byte ptr [esp + 8], bl
        if (R.cL) { pc = 0x929b5e; continue; } // 929b8c: jl 0x929b5e
        pc = 0x929b8e; continue;
      case 0x929b8e:
        R.ecx = ((R.esi >>> 0)) | 0; // 929b8e: mov ecx, esi
        R.call(0x684230, { n: 129, thisEcx: true, calleeClean: false }); // 929b90: call 0x684230
        R.ebx = (R.pop()) | 0; // 929b95: pop ebx
        R.eax = (0x1) | 0; // 929b96: mov eax, 1
        R.esi = (R.pop()) | 0; // 929b9b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 929b9c: add esp, 0x204
        return R.ret(0); // 929ba2: ret 
      default: throw new Error(`f_929aa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
