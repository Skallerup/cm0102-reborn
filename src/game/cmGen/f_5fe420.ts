// 0x5fe420 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 5fe290=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fe420(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fe420;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5fe420:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5fe420: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 5fe426: push ebx
        R.push((R.esi >>> 0)); // 5fe427: push esi
        R.push((R.edi >>> 0)); // 5fe428: push edi
        R.edi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 5fe429: mov edi, dword ptr [esp + 0x210]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5fe430: test edi, edi
        R.esi = ((R.ecx >>> 0)) | 0; // 5fe432: mov esi, ecx
        if (!R.zf) { pc = 0x5fe4a0; continue; } // 5fe434: jne 0x5fe4a0
        pc = 0x5fe436; continue;
      case 0x5fe436:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5fe436: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 5fe43a: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 5fe441: push eax
        R.push((R.ecx >>> 0)); // 5fe442: push ecx
        R.push((R.edi >>> 0)); // 5fe443: push edi
        R.push((R.edi >>> 0)); // 5fe444: push edi
        R.push(0x9cf11c); // 5fe445: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fe44a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fe44f: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5fe452: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5fe456: lea eax, [esp + 0x10c]
        R.push(0x6a5); // 5fe45d: push 0x6a5
        R.push((R.edx >>> 0)); // 5fe462: push edx
        R.push((R.eax >>> 0)); // 5fe463: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5fe464: call 0x90d130
        R.push((R.eax >>> 0)); // 5fe469: push eax
        R.push(0x9870e8); // 5fe46a: push 0x9870e8
        R.push(0xae24d0); // 5fe46f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5fe474: call 0x944c9f
        R.push((R.edi >>> 0)); // 5fe479: push edi
        R.push(0xae24d0); // 5fe47a: push 0xae24d0
        R.push(0x9870e0); // 5fe47f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5fe484: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5fe489: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5fe48c: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fe492: xor eax, eax
        R.edi = (R.pop()) | 0; // 5fe494: pop edi
        R.esi = (R.pop()) | 0; // 5fe495: pop esi
        R.ebx = (R.pop()) | 0; // 5fe496: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fe497: add esp, 0x200
        return R.ret(1); // 5fe49d: ret 4
      case 0x5fe4a0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5fe4a0: xor bl, bl
        pc = 0x5fe4a2; continue;
      case 0x5fe4a2:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5fe4a2: mov edx, dword ptr [0xae2364]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5fe4a8: movsx ecx, bl
        R.eax = (((R.ecx + R.edx + -0x10) | 0)) | 0; // 5fe4ab: lea eax, [ecx + edx - 0x10]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5fe4af: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 5fe4b2: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5fe4b5: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5fe4b8: mov eax, dword ptr [0xae23bc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fe4bd: mov cl, byte ptr [eax + edx*2 + 0x5f]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 5fe4c1: lea eax, [eax + edx*2]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5fe4c4: test cl, cl
        if (R.zf) { pc = 0x5fe4d5; continue; } // 5fe4c6: je 0x5fe4d5
        pc = 0x5fe4c8; continue;
      case 0x5fe4c8:
        R.push((R.eax >>> 0)); // 5fe4c8: push eax
        R.push((R.edi >>> 0)); // 5fe4c9: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 5fe4ca: mov ecx, esi
        R.call(0x5fe290, { n: 2, thisEcx: false, calleeClean: true }); // 5fe4cc: call 0x5fe290
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fe4d1: test eax, eax
        if (!R.zf) { pc = 0x5fe4ea; continue; } // 5fe4d3: jne 0x5fe4ea
        pc = 0x5fe4d5; continue;
      case 0x5fe4d5:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5fe4d5: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x10, 8); // 5fe4d7: cmp bl, 0x10
        if (R.cL) { pc = 0x5fe4a2; continue; } // 5fe4da: jl 0x5fe4a2
        pc = 0x5fe4dc; continue;
      case 0x5fe4dc:
        R.edi = (R.pop()) | 0; // 5fe4dc: pop edi
        R.esi = (R.pop()) | 0; // 5fe4dd: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fe4de: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5fe4e0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fe4e1: add esp, 0x200
        return R.ret(1); // 5fe4e7: ret 4
      case 0x5fe4ea:
        R.edi = (R.pop()) | 0; // 5fe4ea: pop edi
        R.esi = (R.pop()) | 0; // 5fe4eb: pop esi
        R.eax = (0x1) | 0; // 5fe4ec: mov eax, 1
        R.ebx = (R.pop()) | 0; // 5fe4f1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fe4f2: add esp, 0x200
        return R.ret(1); // 5fe4f8: ret 4
      default: throw new Error(`f_5fe420: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
