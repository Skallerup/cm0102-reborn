// 0x786780 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 785d40=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_786780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x786780;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x786780:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 786780: sub esp, 0x200
        R.push((R.ebp >>> 0)); // 786786: push ebp
        R.push((R.esi >>> 0)); // 786787: push esi
        R.push((R.edi >>> 0)); // 786788: push edi
        R.edi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 786789: mov edi, dword ptr [esp + 0x210]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 786790: xor esi, esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 786792: mov ebp, ecx
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 786794: cmp edi, esi
        if (!R.zf) { pc = 0x786802; continue; } // 786796: jne 0x786802
        pc = 0x786798; continue;
      case 0x786798:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 786798: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 78679c: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 7867a3: push eax
        R.push((R.ecx >>> 0)); // 7867a4: push ecx
        R.push((R.esi >>> 0)); // 7867a5: push esi
        R.push((R.esi >>> 0)); // 7867a6: push esi
        R.push(0xa693ec); // 7867a7: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7867ac: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7867b1: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7867b4: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7867b8: lea eax, [esp + 0x10c]
        R.push(0x219b); // 7867bf: push 0x219b
        R.push((R.edx >>> 0)); // 7867c4: push edx
        R.push((R.eax >>> 0)); // 7867c5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7867c6: call 0x90d130
        R.push((R.eax >>> 0)); // 7867cb: push eax
        R.push(0x9870e8); // 7867cc: push 0x9870e8
        R.push(0xae24d0); // 7867d1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7867d6: call 0x944c9f
        R.push((R.esi >>> 0)); // 7867db: push esi
        R.push(0xae24d0); // 7867dc: push 0xae24d0
        R.push(0x9870e0); // 7867e1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7867e6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7867eb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 7867ee: mov dword ptr [0xb67a34], esi
        pc = 0x7867f4; continue;
      case 0x7867f4:
        R.edi = (R.pop()) | 0; // 7867f4: pop edi
        R.esi = (R.pop()) | 0; // 7867f5: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7867f6: xor eax, eax
        R.ebp = (R.pop()) | 0; // 7867f8: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7867f9: add esp, 0x200
        return R.ret(1); // 7867ff: ret 4
      case 0x786802:
        R.m.w8(((R.edi + 0xde) | 0) >>> 0, 0x4); // 786802: mov byte ptr [edi + 0xde], 4
        pc = 0x786809; continue;
      case 0x786809:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 786809: mov ecx, dword ptr [0xae2364]
        R.eax = (((R.ecx + R.esi + -0x10) | 0)) | 0; // 78680f: lea eax, [ecx + esi - 0x10]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 786813: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 786819: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 78681c: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 78681f: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 786822: lea eax, [ecx + eax*2]
        R.sub(R.m.u8(((R.eax + 0x5f) | 0) >>> 0), 0x1, 8); // 786825: cmp byte ptr [eax + 0x5f], 1
        if (!R.zf) { pc = 0x78683a; continue; } // 786829: jne 0x78683a
        pc = 0x78682b; continue;
      case 0x78682b:
        R.push(0x0); // 78682b: push 0
        R.push((R.eax >>> 0)); // 78682d: push eax
        R.push((R.edi >>> 0)); // 78682e: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 78682f: mov ecx, ebp
        R.call(0x785d40, { n: 3, thisEcx: true, calleeClean: true }); // 786831: call 0x785d40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 786836: test eax, eax
        if (R.zf) { pc = 0x7867f4; continue; } // 786838: je 0x7867f4
        pc = 0x78683a; continue;
      case 0x78683a:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 78683a: inc esi
        R.sub((R.esi >>> 0), 0x10, 32); // 78683b: cmp esi, 0x10
        if (R.cL) { pc = 0x786809; continue; } // 78683e: jl 0x786809
        pc = 0x786840; continue;
      case 0x786840:
        R.edi = (R.pop()) | 0; // 786840: pop edi
        R.esi = (R.pop()) | 0; // 786841: pop esi
        R.eax = (0x1) | 0; // 786842: mov eax, 1
        R.ebp = (R.pop()) | 0; // 786847: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 786848: add esp, 0x200
        return R.ret(1); // 78684e: ret 4
      default: throw new Error(`f_786780: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
