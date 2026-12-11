// 0x58bcb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=129t, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58bcb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58bcb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58bcb0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 58bcb0: sub esp, 0x204
        R.push((R.esi >>> 0)); // 58bcb6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 58bcb7: mov esi, ecx
        R.push(0xec); // 58bcb9: push 0xec
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x4); // 58bcbe: mov word ptr [esi + 0x3e], 4
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 58bcc4: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58bcc9: add esp, 4
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 58bccc: mov dword ptr [esi + 0xb1], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58bcd2: test eax, eax
        if (!R.zf) { pc = 0x58bd43; continue; } // 58bcd4: jne 0x58bd43
        pc = 0x58bcd6; continue;
      case 0x58bcd6:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 58bcd6: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 58bcda: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 58bce1: push eax
        R.push((R.ecx >>> 0)); // 58bce2: push ecx
        R.push(0x0); // 58bce3: push 0
        R.push(0x0); // 58bce5: push 0
        R.push(0x9c7474); // 58bce7: push 0x9c7474
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58bcec: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58bcf1: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 58bcf4: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 58bcf8: lea eax, [esp + 0x108]
        R.push(0x1c0); // 58bcff: push 0x1c0
        R.push((R.edx >>> 0)); // 58bd04: push edx
        R.push((R.eax >>> 0)); // 58bd05: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58bd06: call 0x90d130
        R.push((R.eax >>> 0)); // 58bd0b: push eax
        R.push(0x9870e8); // 58bd0c: push 0x9870e8
        R.push(0xae24d0); // 58bd11: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 58bd16: call 0x944c9f
        R.push(0x0); // 58bd1b: push 0
        R.push(0xae24d0); // 58bd1d: push 0xae24d0
        R.push(0x9870e0); // 58bd22: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 58bd27: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 58bd2c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 58bd2f: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58bd39: xor eax, eax
        R.esi = (R.pop()) | 0; // 58bd3b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 58bd3c: add esp, 0x204
        return R.ret(0); // 58bd42: ret 
      case 0x58bd43:
        R.ecx = (R.m.u32(((R.esi + 0xf2) | 0) >>> 0)) | 0; // 58bd43: mov ecx, dword ptr [esi + 0xf2]
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58bd49: mov edx, dword ptr [esi + 0xee]
        R.push((R.ebx >>> 0)); // 58bd4f: push ebx
        R.push(0x4b07d0); // 58bd50: push 0x4b07d0
        R.push(0x4); // 58bd55: push 4
        R.push((R.ecx >>> 0)); // 58bd57: push ecx
        R.push((R.edx >>> 0)); // 58bd58: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 58bd59: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 58bd5e: add esp, 0x10
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 58bd61: xor bl, bl
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 0x0, 16); // 58bd63: cmp word ptr [esi + 0x3e], 0
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58bd68: mov byte ptr [esp + 8], bl
        if (R.cLE) { pc = 0x58bd9b; continue; } // 58bd6c: jle 0x58bd9b
        pc = 0x58bd6e; continue;
      case 0x58bd6e:
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58bd6e: mov ecx, dword ptr [esi + 0xee]
        R.push(0x0); // 58bd74: push 0
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 58bd76: movsx eax, bl
        R.push(0x0); // 58bd79: push 0
        R.edx = (R.m.u32(((R.ecx + R.eax * 8) | 0) >>> 0)) | 0; // 58bd7b: mov edx, dword ptr [ecx + eax*8]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 58bd7e: mov eax, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 58bd82: push edx
        R.push((R.eax >>> 0)); // 58bd83: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 58bd84: mov ecx, esi
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 58bd86: call 0x687430
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 58bd8b: inc bl
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 58bd8d: movsx cx, bl
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 58bd91: cmp cx, word ptr [esi + 0x3e]
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58bd95: mov byte ptr [esp + 8], bl
        if (R.cL) { pc = 0x58bd6e; continue; } // 58bd99: jl 0x58bd6e
        pc = 0x58bd9b; continue;
      case 0x58bd9b:
        R.ecx = ((R.esi >>> 0)) | 0; // 58bd9b: mov ecx, esi
        R.call(0x684230, { n: 129, thisEcx: true, calleeClean: false }); // 58bd9d: call 0x684230
        R.ebx = (R.pop()) | 0; // 58bda2: pop ebx
        R.eax = (0x1) | 0; // 58bda3: mov eax, 1
        R.esi = (R.pop()) | 0; // 58bda8: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 58bda9: add esp, 0x204
        return R.ret(0); // 58bdaf: ret 
      default: throw new Error(`f_58bcb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
