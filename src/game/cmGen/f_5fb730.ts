// 0x5fb730 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8e5710=0t, 944c94=1, 9452ca=1t, 9462bb=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fb730(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fb730;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5fb730:
        R.push((R.esi >>> 0)); // 5fb730: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5fb731: mov esi, ecx
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x0, 32); // 5fb733: cmp dword ptr [esi], 0
        if (R.zf) { pc = 0x5fb80c; continue; } // 5fb736: je 0x5fb80c
        pc = 0x5fb73c; continue;
      case 0x5fb73c:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5fb73c: mov eax, dword ptr [esi + 4]
        R.push((R.ebp >>> 0)); // 5fb73f: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5fb740: xor ebp, ebp
        R.push((R.edi >>> 0)); // 5fb742: push edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fb743: test eax, eax
        if (R.cLE) { pc = 0x5fb7d7; continue; } // 5fb745: jle 0x5fb7d7
        pc = 0x5fb74b; continue;
      case 0x5fb74b:
        R.push((R.ebx >>> 0)); // 5fb74b: push ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5fb74c: xor edi, edi
        pc = 0x5fb74e; continue;
      case 0x5fb74e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fb74e: mov eax, dword ptr [esi]
        R.eax = (R.m.u32(((R.edi + R.eax + 0x9a59) | 0) >>> 0)) | 0; // 5fb750: mov eax, dword ptr [edi + eax + 0x9a59]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fb757: test eax, eax
        if (R.zf) { pc = 0x5fb77e; continue; } // 5fb759: je 0x5fb77e
        pc = 0x5fb75b; continue;
      case 0x5fb75b:
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 5fb75b: mov dword ptr [eax], 0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fb761: mov ecx, dword ptr [esi]
        R.ebx = (R.m.u32(((R.edi + R.ecx + 0x9a59) | 0) >>> 0)) | 0; // 5fb763: mov ebx, dword ptr [edi + ecx + 0x9a59]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5fb76a: test ebx, ebx
        if (R.zf) { pc = 0x5fb77e; continue; } // 5fb76c: je 0x5fb77e
        pc = 0x5fb76e; continue;
      case 0x5fb76e:
        R.ecx = ((R.ebx >>> 0)) | 0; // 5fb76e: mov ecx, ebx
        R.call(0x8e5710, { n: 0, thisEcx: true, calleeClean: false }); // 5fb770: call 0x8e5710
        R.push((R.ebx >>> 0)); // 5fb775: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5fb776: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5fb77b: add esp, 4
        pc = 0x5fb77e; continue;
      case 0x5fb77e:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fb77e: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edi + R.edx + 0x9a5d) | 0) >>> 0)) | 0; // 5fb780: mov eax, dword ptr [edi + edx + 0x9a5d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fb787: test eax, eax
        if (R.zf) { pc = 0x5fb7ae; continue; } // 5fb789: je 0x5fb7ae
        pc = 0x5fb78b; continue;
      case 0x5fb78b:
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 5fb78b: mov dword ptr [eax], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fb791: mov eax, dword ptr [esi]
        R.ebx = (R.m.u32(((R.edi + R.eax + 0x9a5d) | 0) >>> 0)) | 0; // 5fb793: mov ebx, dword ptr [edi + eax + 0x9a5d]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5fb79a: test ebx, ebx
        if (R.zf) { pc = 0x5fb7ae; continue; } // 5fb79c: je 0x5fb7ae
        pc = 0x5fb79e; continue;
      case 0x5fb79e:
        R.ecx = ((R.ebx >>> 0)) | 0; // 5fb79e: mov ecx, ebx
        R.call(0x8e5710, { n: 0, thisEcx: true, calleeClean: false }); // 5fb7a0: call 0x8e5710
        R.push((R.ebx >>> 0)); // 5fb7a5: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5fb7a6: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5fb7ab: add esp, 4
        pc = 0x5fb7ae; continue;
      case 0x5fb7ae:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fb7ae: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edi + R.ecx + 0xa6e3) | 0) >>> 0)) | 0; // 5fb7b0: mov eax, dword ptr [edi + ecx + 0xa6e3]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fb7b7: test eax, eax
        if (R.zf) { pc = 0x5fb7c4; continue; } // 5fb7b9: je 0x5fb7c4
        pc = 0x5fb7bb; continue;
      case 0x5fb7bb:
        R.push((R.eax >>> 0)); // 5fb7bb: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5fb7bc: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5fb7c1: add esp, 4
        pc = 0x5fb7c4; continue;
      case 0x5fb7c4:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5fb7c4: mov eax, dword ptr [esi + 4]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5fb7c7: inc ebp
        R.edi = (R.add((R.edi >>> 0), 0xa6ef, 32)) | 0; // 5fb7c8: add edi, 0xa6ef
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5fb7ce: cmp ebp, eax
        if (R.cL) { pc = 0x5fb74e; continue; } // 5fb7d0: jl 0x5fb74e
        pc = 0x5fb7d6; continue;
      case 0x5fb7d6:
        R.ebx = (R.pop()) | 0; // 5fb7d6: pop ebx
        pc = 0x5fb7d7; continue;
      case 0x5fb7d7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fb7d7: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fb7d9: test eax, eax
        if (R.zf) { pc = 0x5fb7fd; continue; } // 5fb7db: je 0x5fb7fd
        pc = 0x5fb7dd; continue;
      case 0x5fb7dd:
        R.edx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 5fb7dd: mov edx, dword ptr [eax - 4]
        R.edi = (((R.eax + -0x4) | 0)) | 0; // 5fb7e0: lea edi, [eax - 4]
        R.push(0x5fb700); // 5fb7e3: push 0x5fb700
        R.push((R.edx >>> 0)); // 5fb7e8: push edx
        R.push(0xa6ef); // 5fb7e9: push 0xa6ef
        R.push((R.eax >>> 0)); // 5fb7ee: push eax
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5fb7ef: call 0x9462bb
        R.push((R.edi >>> 0)); // 5fb7f4: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5fb7f5: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5fb7fa: add esp, 4
        pc = 0x5fb7fd; continue;
      case 0x5fb7fd:
        R.edi = (R.pop()) | 0; // 5fb7fd: pop edi
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 5fb7fe: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 5fb804: mov dword ptr [esi + 4], 0
        R.ebp = (R.pop()) | 0; // 5fb80b: pop ebp
        pc = 0x5fb80c; continue;
      case 0x5fb80c:
        R.esi = (R.pop()) | 0; // 5fb80c: pop esi
        return R.ret(0); // 5fb80d: ret 
      default: throw new Error(`f_5fb730: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
