// 0x8cad90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=6, 66f4e0=0, 90d130=0, 944c9f=7, 944cff=5t, 944e46=1, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cad90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cad90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cad90:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8cad90: sub esp, 0x200
        R.push((R.esi >>> 0)); // 8cad96: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8cad97: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x89c) | 0) >>> 0)) | 0; // 8cad99: mov eax, dword ptr [esi + 0x89c]
        R.ecx = (R.m.u32(((R.esi + 0x8a0) | 0) >>> 0)) | 0; // 8cad9f: mov ecx, dword ptr [esi + 0x8a0]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8cada5: cmp ecx, eax
        if (!R.zf) { pc = 0x8cae80; continue; } // 8cada7: jne 0x8cae80
        pc = 0x8cadad; continue;
      case 0x8cadad:
        R.ecx = (R.m.u32(((R.esi + 0x898) | 0) >>> 0)) | 0; // 8cadad: mov ecx, dword ptr [esi + 0x898]
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 8cadb3: add eax, 0x32
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8cadb6: test ecx, ecx
        R.m.w32(((R.esi + 0x89c) | 0) >>> 0, (R.eax >>> 0)); // 8cadb8: mov dword ptr [esi + 0x89c], eax
        if (!R.zf) { pc = 0x8cadd1; continue; } // 8cadbe: jne 0x8cadd1
        pc = 0x8cadc0; continue;
      case 0x8cadc0:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 8cadc0: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 8cadc3: lea edx, [eax + ecx*4]
        R.push((R.edx >>> 0)); // 8cadc6: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 8cadc7: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cadcc: add esp, 4
        pc = 0x8cade1; continue; // 8cadcf: jmp 0x8cade1
      case 0x8cadd1:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8cadd1: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 8cadd4: lea eax, [eax + edx*4]
        R.push((R.eax >>> 0)); // 8cadd7: push eax
        R.push((R.ecx >>> 0)); // 8cadd8: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 8cadd9: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cadde: add esp, 8
        pc = 0x8cade1; continue;
      case 0x8cade1:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cade1: test eax, eax
        R.m.w32(((R.esi + 0x898) | 0) >>> 0, (R.eax >>> 0)); // 8cade3: mov dword ptr [esi + 0x898], eax
        if (!R.zf) { pc = 0x8cae80; continue; } // 8cade9: jne 0x8cae80
        pc = 0x8cadef; continue;
      case 0x8cadef:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 8cadef: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 8cadf3: lea edx, [esp + 0x104]
        R.push((R.ecx >>> 0)); // 8cadfa: push ecx
        R.push((R.edx >>> 0)); // 8cadfb: push edx
        R.push(0x0); // 8cadfc: push 0
        R.push(0x0); // 8cadfe: push 0
        R.push(0xa8d514); // 8cae00: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8cae05: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cae0a: add esp, 0x14
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 8cae0d: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 8cae11: lea ecx, [esp + 0x104]
        R.push(0xa8ebe0); // 8cae18: push 0xa8ebe0
        R.push(0x25af); // 8cae1d: push 0x25af
        R.push((R.eax >>> 0)); // 8cae22: push eax
        R.push((R.ecx >>> 0)); // 8cae23: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8cae24: call 0x90d130
        R.push((R.eax >>> 0)); // 8cae29: push eax
        R.push(0x9a8120); // 8cae2a: push 0x9a8120
        R.push(0xae24d0); // 8cae2f: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 8cae34: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8cae39: add esp, 0x1c
        R.push(0x9a8108); // 8cae3c: push 0x9a8108
        R.push(0xae28bc); // 8cae41: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8cae46: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cae4b: add esp, 8
        R.push(0xae24d0); // 8cae4e: push 0xae24d0
        R.push(0x9a7ff8); // 8cae53: push 0x9a7ff8
        R.push(0xae26c4); // 8cae58: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8cae5d: call 0x66f4e0
        R.push(0x0); // 8cae62: push 0
        R.push(0xae26c4); // 8cae64: push 0xae26c4
        R.push(0xae28bc); // 8cae69: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 8cae6e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8cae73: add esp, 0x18
        R.esi = (R.pop()) | 0; // 8cae76: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8cae77: add esp, 0x200
        return R.ret(1); // 8cae7d: ret 4
      case 0x8cae80:
        R.eax = (R.m.u32(((R.esi + 0x8a0) | 0) >>> 0)) | 0; // 8cae80: mov eax, dword ptr [esi + 0x8a0]
        R.ecx = (R.m.u32(((R.esi + 0x898) | 0) >>> 0)) | 0; // 8cae86: mov ecx, dword ptr [esi + 0x898]
        R.push(0x8b4e00); // 8cae8c: push 0x8b4e00
        R.push(0xd); // 8cae91: push 0xd
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8cae93: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 8cae96: lea eax, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8cae99: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 8cae9b: mov ecx, dword ptr [esp + 0x210]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8caea2: mov edx, dword ptr [ecx]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 8caea4: mov dword ptr [eax], edx
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 8caea6: mov edx, dword ptr [ecx + 4]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 8caea9: mov dword ptr [eax + 4], edx
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 8caeac: mov edx, dword ptr [ecx + 8]
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 8caeaf: mov dword ptr [eax + 8], edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8caeb2: mov cl, byte ptr [ecx + 0xc]
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8caeb5: mov byte ptr [eax + 0xc], cl
        R.eax = (R.m.u32(((R.esi + 0x8a0) | 0) >>> 0)) | 0; // 8caeb8: mov eax, dword ptr [esi + 0x8a0]
        R.edx = (R.m.u32(((R.esi + 0x898) | 0) >>> 0)) | 0; // 8caebe: mov edx, dword ptr [esi + 0x898]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8caec4: inc eax
        R.push((R.eax >>> 0)); // 8caec5: push eax
        R.push((R.edx >>> 0)); // 8caec6: push edx
        R.m.w32(((R.esi + 0x8a0) | 0) >>> 0, (R.eax >>> 0)); // 8caec7: mov dword ptr [esi + 0x8a0], eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 8caecd: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8caed2: add esp, 0x10
        R.esi = (R.pop()) | 0; // 8caed5: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8caed6: add esp, 0x200
        return R.ret(1); // 8caedc: ret 4
      default: throw new Error(`f_8cad90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
