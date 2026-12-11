// 0x7a0140 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=129t, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a0140(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a0140;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a0140:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7a0140: sub esp, 0x204
        R.push((R.esi >>> 0)); // 7a0146: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7a0147: mov esi, ecx
        R.push(0xec); // 7a0149: push 0xec
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x4); // 7a014e: mov word ptr [esi + 0x3e], 4
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7a0154: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a0159: add esp, 4
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 7a015c: mov dword ptr [esi + 0xb1], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a0162: test eax, eax
        if (!R.zf) { pc = 0x7a01d3; continue; } // 7a0164: jne 0x7a01d3
        pc = 0x7a0166; continue;
      case 0x7a0166:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 7a0166: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 7a016a: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 7a0171: push eax
        R.push((R.ecx >>> 0)); // 7a0172: push ecx
        R.push(0x0); // 7a0173: push 0
        R.push(0x0); // 7a0175: push 0
        R.push(0xa6a360); // 7a0177: push 0xa6a360
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a017c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a0181: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 7a0184: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 7a0188: lea eax, [esp + 0x108]
        R.push(0x1e3); // 7a018f: push 0x1e3
        R.push((R.edx >>> 0)); // 7a0194: push edx
        R.push((R.eax >>> 0)); // 7a0195: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7a0196: call 0x90d130
        R.push((R.eax >>> 0)); // 7a019b: push eax
        R.push(0x9870e8); // 7a019c: push 0x9870e8
        R.push(0xae24d0); // 7a01a1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a01a6: call 0x944c9f
        R.push(0x0); // 7a01ab: push 0
        R.push(0xae24d0); // 7a01ad: push 0xae24d0
        R.push(0x9870e0); // 7a01b2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7a01b7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7a01bc: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7a01bf: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a01c9: xor eax, eax
        R.esi = (R.pop()) | 0; // 7a01cb: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7a01cc: add esp, 0x204
        return R.ret(0); // 7a01d2: ret 
      case 0x7a01d3:
        R.push((R.ebx >>> 0)); // 7a01d3: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7a01d4: xor bl, bl
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 0x0, 16); // 7a01d6: cmp word ptr [esi + 0x3e], 0
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a01db: mov byte ptr [esp + 8], bl
        if (R.cLE) { pc = 0x7a020e; continue; } // 7a01df: jle 0x7a020e
        pc = 0x7a01e1; continue;
      case 0x7a01e1:
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a01e1: mov edx, dword ptr [esi + 0xee]
        R.push(0x0); // 7a01e7: push 0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7a01e9: movsx ecx, bl
        R.push(0x0); // 7a01ec: push 0
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 7a01ee: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a01f1: mov ecx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 7a01f5: push eax
        R.push((R.ecx >>> 0)); // 7a01f6: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7a01f7: mov ecx, esi
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 7a01f9: call 0x687430
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7a01fe: inc bl
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7a0200: movsx dx, bl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 7a0204: cmp dx, word ptr [esi + 0x3e]
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a0208: mov byte ptr [esp + 8], bl
        if (R.cL) { pc = 0x7a01e1; continue; } // 7a020c: jl 0x7a01e1
        pc = 0x7a020e; continue;
      case 0x7a020e:
        R.ecx = ((R.esi >>> 0)) | 0; // 7a020e: mov ecx, esi
        R.call(0x684230, { n: 129, thisEcx: true, calleeClean: false }); // 7a0210: call 0x684230
        R.ebx = (R.pop()) | 0; // 7a0215: pop ebx
        R.eax = (0x1) | 0; // 7a0216: mov eax, 1
        R.esi = (R.pop()) | 0; // 7a021b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7a021c: add esp, 0x204
        return R.ret(0); // 7a0222: ret 
      default: throw new Error(`f_7a0140: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
