// 0x786640 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 785d40=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_786640(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x786640;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x786640:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 786640: sub esp, 0x204
        R.push((R.esi >>> 0)); // 786646: push esi
        R.push((R.edi >>> 0)); // 786647: push edi
        R.edi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 786648: mov edi, dword ptr [esp + 0x210]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 78664f: mov dword ptr [esp + 8], ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 786653: test edi, edi
        if (!R.zf) { pc = 0x786687; continue; } // 786655: jne 0x786687
        pc = 0x786657; continue;
      case 0x786657:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 786657: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 78665b: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 786662: push eax
        R.push((R.ecx >>> 0)); // 786663: push ecx
        R.push((R.edi >>> 0)); // 786664: push edi
        R.push((R.edi >>> 0)); // 786665: push edi
        R.push(0xa693ec); // 786666: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 78666b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786670: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 786673: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 786677: lea eax, [esp + 0x10c]
        R.push(0x2125); // 78667e: push 0x2125
        R.push((R.edx >>> 0)); // 786683: push edx
        R.push((R.eax >>> 0)); // 786684: push eax
        pc = 0x7866c2; continue; // 786685: jmp 0x7866c2
      case 0x786687:
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 786687: mov edx, dword ptr [esp + 0x214]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 78668e: test edx, edx
        if (!R.zf) { pc = 0x786702; continue; } // 786690: jne 0x786702
        pc = 0x786692; continue;
      case 0x786692:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 786692: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 786699: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 78669d: push ecx
        R.push((R.edx >>> 0)); // 78669e: push edx
        R.push(0x0); // 78669f: push 0
        R.push(0x0); // 7866a1: push 0
        R.push(0xa693ec); // 7866a3: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7866a8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7866ad: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7866b0: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7866b7: lea ecx, [esp + 0xc]
        R.push(0x212d); // 7866bb: push 0x212d
        R.push((R.eax >>> 0)); // 7866c0: push eax
        R.push((R.ecx >>> 0)); // 7866c1: push ecx
        pc = 0x7866c2; continue;
      case 0x7866c2:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7866c2: call 0x90d130
        R.push((R.eax >>> 0)); // 7866c7: push eax
        R.push(0x9870e8); // 7866c8: push 0x9870e8
        R.push(0xae24d0); // 7866cd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7866d2: call 0x944c9f
        R.push(0x0); // 7866d7: push 0
        R.push(0xae24d0); // 7866d9: push 0xae24d0
        R.push(0x9870e0); // 7866de: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7866e3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7866e8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7866eb: mov dword ptr [0xb67a34], 0
        pc = 0x7866f5; continue;
      case 0x7866f5:
        R.edi = (R.pop()) | 0; // 7866f5: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7866f6: xor eax, eax
        R.esi = (R.pop()) | 0; // 7866f8: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7866f9: add esp, 0x204
        return R.ret(2); // 7866ff: ret 8
      case 0x786702:
        R.m.w8(((R.edi + 0xde) | 0) >>> 0, 0x3); // 786702: mov byte ptr [edi + 0xde], 3
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 786709: xor esi, esi
        pc = 0x78670b; continue;
      case 0x78670b:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 78670b: mov eax, dword ptr [0xae2364]
        R.eax = (((R.eax + R.esi + -0x10) | 0)) | 0; // 786710: lea eax, [eax + esi - 0x10]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 786714: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 786717: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 78671a: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 786720: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 786723: lea eax, [ecx + eax*2]
        R.sub(R.m.u8(((R.eax + 0x5f) | 0) >>> 0), 0x1, 8); // 786726: cmp byte ptr [eax + 0x5f], 1
        if (!R.zf) { pc = 0x786763; continue; } // 78672a: jne 0x786763
        pc = 0x78672c; continue;
      case 0x78672c:
        R.ecx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 78672c: mov ecx, dword ptr [eax + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 78672f: test ecx, ecx
        if (R.zf) { pc = 0x78673f; continue; } // 786731: je 0x78673f
        pc = 0x786733; continue;
      case 0x786733:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 786733: mov ecx, dword ptr [ecx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 786736: test ecx, ecx
        if (R.zf) { pc = 0x78673f; continue; } // 786738: je 0x78673f
        pc = 0x78673a; continue;
      case 0x78673a:
        R.sub(R.m.u32(((R.ecx + 0x71) | 0) >>> 0), (R.edx >>> 0), 32); // 78673a: cmp dword ptr [ecx + 0x71], edx
        if (R.zf) { pc = 0x78674b; continue; } // 78673d: je 0x78674b
        pc = 0x78673f; continue;
      case 0x78673f:
        R.ecx = (R.m.u32(((R.eax + 0x1a) | 0) >>> 0)) | 0; // 78673f: mov ecx, dword ptr [eax + 0x1a]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 786742: test ecx, ecx
        if (R.zf) { pc = 0x786763; continue; } // 786744: je 0x786763
        pc = 0x786746; continue;
      case 0x786746:
        R.sub(R.m.u32(((R.ecx + 0x71) | 0) >>> 0), (R.edx >>> 0), 32); // 786746: cmp dword ptr [ecx + 0x71], edx
        if (!R.zf) { pc = 0x786763; continue; } // 786749: jne 0x786763
        pc = 0x78674b; continue;
      case 0x78674b:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 78674b: mov ecx, dword ptr [esp + 8]
        R.push(0x0); // 78674f: push 0
        R.push((R.eax >>> 0)); // 786751: push eax
        R.push((R.edi >>> 0)); // 786752: push edi
        R.call(0x785d40, { n: 3, thisEcx: true, calleeClean: true }); // 786753: call 0x785d40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 786758: test eax, eax
        if (R.zf) { pc = 0x7866f5; continue; } // 78675a: je 0x7866f5
        pc = 0x78675c; continue;
      case 0x78675c:
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 78675c: mov edx, dword ptr [esp + 0x214]
        pc = 0x786763; continue;
      case 0x786763:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 786763: inc esi
        R.sub((R.esi >>> 0), 0x10, 32); // 786764: cmp esi, 0x10
        if (R.cL) { pc = 0x78670b; continue; } // 786767: jl 0x78670b
        pc = 0x786769; continue;
      case 0x786769:
        R.edi = (R.pop()) | 0; // 786769: pop edi
        R.eax = (0x1) | 0; // 78676a: mov eax, 1
        R.esi = (R.pop()) | 0; // 78676f: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 786770: add esp, 0x204
        return R.ret(2); // 786776: ret 8
      default: throw new Error(`f_786640: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
