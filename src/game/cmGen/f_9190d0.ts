// 0x9190d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=129t, 687430=4tc, 90d130=0, 918dd0=1tc, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9190d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9190d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9190d0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 9190d0: sub esp, 0x204
        R.push((R.esi >>> 0)); // 9190d6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 9190d7: mov esi, ecx
        R.push(0xffffffff); // 9190d9: push -1
        R.call(0x918dd0, { n: 1, thisEcx: true, calleeClean: true }); // 9190db: call 0x918dd0
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9190e0: mov word ptr [esi + 0x3e], ax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9190e4: movsx eax, ax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 9190e7: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 9190ee: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 9190f0: lea edx, [eax + ecx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 9190f3: lea eax, [eax + edx*2]
        R.push((R.eax >>> 0)); // 9190f6: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 9190f7: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9190fc: add esp, 4
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 9190ff: mov dword ptr [esi + 0xb1], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 919105: test eax, eax
        if (!R.zf) { pc = 0x919174; continue; } // 919107: jne 0x919174
        pc = 0x919109; continue;
      case 0x919109:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 919109: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 91910d: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 919114: push ecx
        R.push((R.edx >>> 0)); // 919115: push edx
        R.push((R.eax >>> 0)); // 919116: push eax
        R.push((R.eax >>> 0)); // 919117: push eax
        R.push(0xad4a6c); // 919118: push 0xad4a6c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91911d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 919122: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 919125: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 919129: lea ecx, [esp + 0x108]
        R.push(0x2b2); // 919130: push 0x2b2
        R.push((R.eax >>> 0)); // 919135: push eax
        R.push((R.ecx >>> 0)); // 919136: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 919137: call 0x90d130
        R.push((R.eax >>> 0)); // 91913c: push eax
        R.push(0x9870e8); // 91913d: push 0x9870e8
        R.push(0xae24d0); // 919142: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 919147: call 0x944c9f
        R.push(0x0); // 91914c: push 0
        R.push(0xae24d0); // 91914e: push 0xae24d0
        R.push(0x9870e0); // 919153: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 919158: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91915d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 919160: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91916a: xor eax, eax
        R.esi = (R.pop()) | 0; // 91916c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 91916d: add esp, 0x204
        return R.ret(0); // 919173: ret 
      case 0x919174:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 919174: mov ax, word ptr [esi + 0x3e]
        R.push((R.ebx >>> 0)); // 919178: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 919179: xor bl, bl
        R.edx = (((R.eax + -0x1) | 0)) | 0; // 91917b: lea edx, [eax - 1]
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 91917e: mov byte ptr [esp + 8], bl
        { const p = BigInt(((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) * BigInt(((((R.edx >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = ((R.edx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 919182: imul dx, word ptr [esi + 0x3c]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 919187: test ax, ax
        R.m.w16(((R.esi + 0xa7) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 91918a: mov word ptr [esi + 0xa7], dx
        if (R.cLE) { pc = 0x9191c0; continue; } // 919191: jle 0x9191c0
        pc = 0x919193; continue;
      case 0x919193:
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 919193: mov ecx, dword ptr [esi + 0xf7]
        R.push(0x0); // 919199: push 0
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 91919b: movsx eax, bl
        R.push(0x0); // 91919e: push 0
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 9191a0: mov edx, dword ptr [ecx + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9191a3: mov eax, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 9191a7: push edx
        R.push((R.eax >>> 0)); // 9191a8: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 9191a9: mov ecx, esi
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 9191ab: call 0x687430
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 9191b0: inc bl
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9191b2: movsx cx, bl
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 9191b6: cmp cx, word ptr [esi + 0x3e]
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9191ba: mov byte ptr [esp + 8], bl
        if (R.cL) { pc = 0x919193; continue; } // 9191be: jl 0x919193
        pc = 0x9191c0; continue;
      case 0x9191c0:
        R.ecx = ((R.esi >>> 0)) | 0; // 9191c0: mov ecx, esi
        R.call(0x684230, { n: 129, thisEcx: true, calleeClean: false }); // 9191c2: call 0x684230
        R.ebx = (R.pop()) | 0; // 9191c7: pop ebx
        R.eax = (0x1) | 0; // 9191c8: mov eax, 1
        R.esi = (R.pop()) | 0; // 9191cd: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 9191ce: add esp, 0x204
        return R.ret(0); // 9191d4: ret 
      default: throw new Error(`f_9190d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
