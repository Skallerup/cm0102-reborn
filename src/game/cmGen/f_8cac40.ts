// 0x8cac40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=6, 66f4e0=0, 90d130=0, 944c9f=7, 944cff=5t, 944e46=1, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cac40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cac40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cac40:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8cac40: sub esp, 0x200
        R.push((R.esi >>> 0)); // 8cac46: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8cac47: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x890) | 0) >>> 0)) | 0; // 8cac49: mov eax, dword ptr [esi + 0x890]
        R.ecx = (R.m.u32(((R.esi + 0x894) | 0) >>> 0)) | 0; // 8cac4f: mov ecx, dword ptr [esi + 0x894]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8cac55: cmp ecx, eax
        if (!R.zf) { pc = 0x8cad30; continue; } // 8cac57: jne 0x8cad30
        pc = 0x8cac5d; continue;
      case 0x8cac5d:
        R.ecx = (R.m.u32(((R.esi + 0x88c) | 0) >>> 0)) | 0; // 8cac5d: mov ecx, dword ptr [esi + 0x88c]
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 8cac63: add eax, 0x32
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8cac66: test ecx, ecx
        R.m.w32(((R.esi + 0x890) | 0) >>> 0, (R.eax >>> 0)); // 8cac68: mov dword ptr [esi + 0x890], eax
        if (!R.zf) { pc = 0x8cac81; continue; } // 8cac6e: jne 0x8cac81
        pc = 0x8cac70; continue;
      case 0x8cac70:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 8cac70: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 8cac73: lea edx, [eax + ecx*4]
        R.push((R.edx >>> 0)); // 8cac76: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 8cac77: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cac7c: add esp, 4
        pc = 0x8cac91; continue; // 8cac7f: jmp 0x8cac91
      case 0x8cac81:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8cac81: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 8cac84: lea eax, [eax + edx*4]
        R.push((R.eax >>> 0)); // 8cac87: push eax
        R.push((R.ecx >>> 0)); // 8cac88: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 8cac89: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cac8e: add esp, 8
        pc = 0x8cac91; continue;
      case 0x8cac91:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cac91: test eax, eax
        R.m.w32(((R.esi + 0x88c) | 0) >>> 0, (R.eax >>> 0)); // 8cac93: mov dword ptr [esi + 0x88c], eax
        if (!R.zf) { pc = 0x8cad30; continue; } // 8cac99: jne 0x8cad30
        pc = 0x8cac9f; continue;
      case 0x8cac9f:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 8cac9f: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 8caca3: lea edx, [esp + 0x104]
        R.push((R.ecx >>> 0)); // 8cacaa: push ecx
        R.push((R.edx >>> 0)); // 8cacab: push edx
        R.push(0x0); // 8cacac: push 0
        R.push(0x0); // 8cacae: push 0
        R.push(0xa8d514); // 8cacb0: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8cacb5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cacba: add esp, 0x14
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 8cacbd: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 8cacc1: lea ecx, [esp + 0x104]
        R.push(0xa8eb94); // 8cacc8: push 0xa8eb94
        R.push(0x2581); // 8caccd: push 0x2581
        R.push((R.eax >>> 0)); // 8cacd2: push eax
        R.push((R.ecx >>> 0)); // 8cacd3: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8cacd4: call 0x90d130
        R.push((R.eax >>> 0)); // 8cacd9: push eax
        R.push(0x9a8120); // 8cacda: push 0x9a8120
        R.push(0xae24d0); // 8cacdf: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 8cace4: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8cace9: add esp, 0x1c
        R.push(0x9a8108); // 8cacec: push 0x9a8108
        R.push(0xae28bc); // 8cacf1: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8cacf6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cacfb: add esp, 8
        R.push(0xae24d0); // 8cacfe: push 0xae24d0
        R.push(0x9a7ff8); // 8cad03: push 0x9a7ff8
        R.push(0xae26c4); // 8cad08: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8cad0d: call 0x66f4e0
        R.push(0x0); // 8cad12: push 0
        R.push(0xae26c4); // 8cad14: push 0xae26c4
        R.push(0xae28bc); // 8cad19: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 8cad1e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8cad23: add esp, 0x18
        R.esi = (R.pop()) | 0; // 8cad26: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8cad27: add esp, 0x200
        return R.ret(1); // 8cad2d: ret 4
      case 0x8cad30:
        R.eax = (R.m.u32(((R.esi + 0x894) | 0) >>> 0)) | 0; // 8cad30: mov eax, dword ptr [esi + 0x894]
        R.ecx = (R.m.u32(((R.esi + 0x88c) | 0) >>> 0)) | 0; // 8cad36: mov ecx, dword ptr [esi + 0x88c]
        R.push(0x8b4e00); // 8cad3c: push 0x8b4e00
        R.push(0xd); // 8cad41: push 0xd
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8cad43: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 8cad46: lea eax, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8cad49: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 8cad4b: mov ecx, dword ptr [esp + 0x210]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8cad52: mov edx, dword ptr [ecx]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 8cad54: mov dword ptr [eax], edx
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 8cad56: mov edx, dword ptr [ecx + 4]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 8cad59: mov dword ptr [eax + 4], edx
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 8cad5c: mov edx, dword ptr [ecx + 8]
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 8cad5f: mov dword ptr [eax + 8], edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cad62: mov cl, byte ptr [ecx + 0xc]
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8cad65: mov byte ptr [eax + 0xc], cl
        R.eax = (R.m.u32(((R.esi + 0x894) | 0) >>> 0)) | 0; // 8cad68: mov eax, dword ptr [esi + 0x894]
        R.edx = (R.m.u32(((R.esi + 0x88c) | 0) >>> 0)) | 0; // 8cad6e: mov edx, dword ptr [esi + 0x88c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8cad74: inc eax
        R.push((R.eax >>> 0)); // 8cad75: push eax
        R.push((R.edx >>> 0)); // 8cad76: push edx
        R.m.w32(((R.esi + 0x894) | 0) >>> 0, (R.eax >>> 0)); // 8cad77: mov dword ptr [esi + 0x894], eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 8cad7d: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8cad82: add esp, 0x10
        R.esi = (R.pop()) | 0; // 8cad85: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8cad86: add esp, 0x200
        return R.ret(1); // 8cad8c: ret 4
      default: throw new Error(`f_8cac40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
