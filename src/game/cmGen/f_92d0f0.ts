// 0x92d0f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=129t, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92d0f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92d0f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92d0f0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 92d0f0: sub esp, 0x204
        R.push((R.esi >>> 0)); // 92d0f6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 92d0f7: mov esi, ecx
        R.push(0xec); // 92d0f9: push 0xec
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x4); // 92d0fe: mov word ptr [esi + 0x3e], 4
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 92d104: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92d109: add esp, 4
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 92d10c: mov dword ptr [esi + 0xb1], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92d112: test eax, eax
        if (!R.zf) { pc = 0x92d185; continue; } // 92d114: jne 0x92d185
        pc = 0x92d116; continue;
      case 0x92d116:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 92d116: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 92d11a: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 92d121: push eax
        R.push((R.ecx >>> 0)); // 92d122: push ecx
        R.push(0x0); // 92d123: push 0
        R.push(0x0); // 92d125: push 0
        R.push(0xad5888); // 92d127: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92d12c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92d131: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 92d134: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 92d138: lea eax, [esp + 0x108]
        R.push(0x2b1); // 92d13f: push 0x2b1
        R.push((R.edx >>> 0)); // 92d144: push edx
        R.push((R.eax >>> 0)); // 92d145: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92d146: call 0x90d130
        R.push((R.eax >>> 0)); // 92d14b: push eax
        R.push(0x9870e8); // 92d14c: push 0x9870e8
        R.push(0xae24d0); // 92d151: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92d156: call 0x944c9f
        R.push(0x0); // 92d15b: push 0
        R.push(0xae24d0); // 92d15d: push 0xae24d0
        R.push(0x9870e0); // 92d162: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92d167: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92d16c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 92d16f: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92d179: xor eax, eax
        R.esi = (R.pop()) | 0; // 92d17b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 92d17c: add esp, 0x204
        return R.ret(1); // 92d182: ret 4
      case 0x92d185:
        R.push((R.ebx >>> 0)); // 92d185: push ebx
        R.push((R.ebp >>> 0)); // 92d186: push ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 92d187: xor cl, cl
        R.push((R.edi >>> 0)); // 92d189: push edi
        R.edi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 92d18a: mov edi, dword ptr [esp + 0x218]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 92d191: mov byte ptr [esp + 0x13], cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 92d195: xor bl, bl
        pc = 0x92d197; continue;
      case 0x92d197:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 92d197: cmp bl, 4
        if (!R.cL) { pc = 0x92d1e0; continue; } // 92d19a: jge 0x92d1e0
        pc = 0x92d19c; continue;
      case 0x92d19c:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 92d19c: movsx eax, cl
        R.edx = (((R.edi + R.eax * 4) | 0)) | 0; // 92d19f: lea edx, [edi + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 92d1a2: add eax, edx
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x1, 8); // 92d1a4: cmp byte ptr [eax + 4], 1
        if (!R.zf) { pc = 0x92d1d5; continue; } // 92d1a8: jne 0x92d1d5
        pc = 0x92d1aa; continue;
      case 0x92d1aa:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92d1aa: mov eax, dword ptr [eax]
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 92d1ac: mov ebp, dword ptr [0xae23b4]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 92d1b2: add ebp, eax
        R.push(0x0); // 92d1b4: push 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92d1b6: lea edx, [eax + eax*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 92d1b9: mov cl, bl
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92d1bb: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92d1be: add edx, eax
        R.push(0x0); // 92d1c0: push 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 92d1c2: inc bl
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 92d1c4: lea eax, [ebp + edx*4]
        R.push((R.eax >>> 0)); // 92d1c8: push eax
        R.push((R.ecx >>> 0)); // 92d1c9: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 92d1ca: mov ecx, esi
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 92d1cc: call 0x687430
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92d1d1: mov cl, byte ptr [esp + 0x13]
        pc = 0x92d1d5; continue;
      case 0x92d1d5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 92d1d5: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x20, 8); // 92d1d7: cmp cl, 0x20
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 92d1da: mov byte ptr [esp + 0x13], cl
        if (R.cL) { pc = 0x92d197; continue; } // 92d1de: jl 0x92d197
        pc = 0x92d1e0; continue;
      case 0x92d1e0:
        R.ecx = ((R.esi >>> 0)) | 0; // 92d1e0: mov ecx, esi
        R.call(0x684230, { n: 129, thisEcx: true, calleeClean: false }); // 92d1e2: call 0x684230
        R.edi = (R.pop()) | 0; // 92d1e7: pop edi
        R.ebp = (R.pop()) | 0; // 92d1e8: pop ebp
        R.ebx = (R.pop()) | 0; // 92d1e9: pop ebx
        R.eax = (0x1) | 0; // 92d1ea: mov eax, 1
        R.esi = (R.pop()) | 0; // 92d1ef: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 92d1f0: add esp, 0x204
        return R.ret(1); // 92d1f6: ret 4
      default: throw new Error(`f_92d0f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
