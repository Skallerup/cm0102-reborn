// 0x8caaf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=6, 66f4e0=0, 90d130=0, 944c9f=7, 944cff=5t, 944e46=1, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8caaf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8caaf0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8caaf0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8caaf0: sub esp, 0x200
        R.push((R.esi >>> 0)); // 8caaf6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8caaf7: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x884) | 0) >>> 0)) | 0; // 8caaf9: mov eax, dword ptr [esi + 0x884]
        R.ecx = (R.m.u32(((R.esi + 0x888) | 0) >>> 0)) | 0; // 8caaff: mov ecx, dword ptr [esi + 0x888]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8cab05: cmp ecx, eax
        if (!R.zf) { pc = 0x8cabe0; continue; } // 8cab07: jne 0x8cabe0
        pc = 0x8cab0d; continue;
      case 0x8cab0d:
        R.ecx = (R.m.u32(((R.esi + 0x880) | 0) >>> 0)) | 0; // 8cab0d: mov ecx, dword ptr [esi + 0x880]
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 8cab13: add eax, 0x32
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8cab16: test ecx, ecx
        R.m.w32(((R.esi + 0x884) | 0) >>> 0, (R.eax >>> 0)); // 8cab18: mov dword ptr [esi + 0x884], eax
        if (!R.zf) { pc = 0x8cab31; continue; } // 8cab1e: jne 0x8cab31
        pc = 0x8cab20; continue;
      case 0x8cab20:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 8cab20: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 8cab23: lea edx, [eax + ecx*4]
        R.push((R.edx >>> 0)); // 8cab26: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 8cab27: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cab2c: add esp, 4
        pc = 0x8cab41; continue; // 8cab2f: jmp 0x8cab41
      case 0x8cab31:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8cab31: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 8cab34: lea eax, [eax + edx*4]
        R.push((R.eax >>> 0)); // 8cab37: push eax
        R.push((R.ecx >>> 0)); // 8cab38: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 8cab39: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cab3e: add esp, 8
        pc = 0x8cab41; continue;
      case 0x8cab41:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cab41: test eax, eax
        R.m.w32(((R.esi + 0x880) | 0) >>> 0, (R.eax >>> 0)); // 8cab43: mov dword ptr [esi + 0x880], eax
        if (!R.zf) { pc = 0x8cabe0; continue; } // 8cab49: jne 0x8cabe0
        pc = 0x8cab4f; continue;
      case 0x8cab4f:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 8cab4f: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 8cab53: lea edx, [esp + 0x104]
        R.push((R.ecx >>> 0)); // 8cab5a: push ecx
        R.push((R.edx >>> 0)); // 8cab5b: push edx
        R.push(0x0); // 8cab5c: push 0
        R.push(0x0); // 8cab5e: push 0
        R.push(0xa8d514); // 8cab60: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8cab65: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cab6a: add esp, 0x14
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 8cab6d: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 8cab71: lea ecx, [esp + 0x104]
        R.push(0xa8eb50); // 8cab78: push 0xa8eb50
        R.push(0x2553); // 8cab7d: push 0x2553
        R.push((R.eax >>> 0)); // 8cab82: push eax
        R.push((R.ecx >>> 0)); // 8cab83: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8cab84: call 0x90d130
        R.push((R.eax >>> 0)); // 8cab89: push eax
        R.push(0x9a8120); // 8cab8a: push 0x9a8120
        R.push(0xae24d0); // 8cab8f: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 8cab94: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8cab99: add esp, 0x1c
        R.push(0x9a8108); // 8cab9c: push 0x9a8108
        R.push(0xae28bc); // 8caba1: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8caba6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cabab: add esp, 8
        R.push(0xae24d0); // 8cabae: push 0xae24d0
        R.push(0x9a7ff8); // 8cabb3: push 0x9a7ff8
        R.push(0xae26c4); // 8cabb8: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8cabbd: call 0x66f4e0
        R.push(0x0); // 8cabc2: push 0
        R.push(0xae26c4); // 8cabc4: push 0xae26c4
        R.push(0xae28bc); // 8cabc9: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 8cabce: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8cabd3: add esp, 0x18
        R.esi = (R.pop()) | 0; // 8cabd6: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8cabd7: add esp, 0x200
        return R.ret(1); // 8cabdd: ret 4
      case 0x8cabe0:
        R.eax = (R.m.u32(((R.esi + 0x888) | 0) >>> 0)) | 0; // 8cabe0: mov eax, dword ptr [esi + 0x888]
        R.ecx = (R.m.u32(((R.esi + 0x880) | 0) >>> 0)) | 0; // 8cabe6: mov ecx, dword ptr [esi + 0x880]
        R.push(0x8e54d0); // 8cabec: push 0x8e54d0
        R.push(0xd); // 8cabf1: push 0xd
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8cabf3: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 8cabf6: lea eax, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8cabf9: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 8cabfb: mov ecx, dword ptr [esp + 0x210]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8cac02: mov edx, dword ptr [ecx]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 8cac04: mov dword ptr [eax], edx
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 8cac06: mov edx, dword ptr [ecx + 4]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 8cac09: mov dword ptr [eax + 4], edx
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 8cac0c: mov edx, dword ptr [ecx + 8]
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 8cac0f: mov dword ptr [eax + 8], edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cac12: mov cl, byte ptr [ecx + 0xc]
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8cac15: mov byte ptr [eax + 0xc], cl
        R.eax = (R.m.u32(((R.esi + 0x888) | 0) >>> 0)) | 0; // 8cac18: mov eax, dword ptr [esi + 0x888]
        R.edx = (R.m.u32(((R.esi + 0x880) | 0) >>> 0)) | 0; // 8cac1e: mov edx, dword ptr [esi + 0x880]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8cac24: inc eax
        R.push((R.eax >>> 0)); // 8cac25: push eax
        R.push((R.edx >>> 0)); // 8cac26: push edx
        R.m.w32(((R.esi + 0x888) | 0) >>> 0, (R.eax >>> 0)); // 8cac27: mov dword ptr [esi + 0x888], eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 8cac2d: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8cac32: add esp, 0x10
        R.esi = (R.pop()) | 0; // 8cac35: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8cac36: add esp, 0x200
        return R.ret(1); // 8cac3c: ret 4
      default: throw new Error(`f_8caaf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
