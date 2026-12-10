// 0x4cf5f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 540a50=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cf5f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cf5f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cf5f0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4cf5f0: mov eax, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 4cf5f4: push ebx
        R.push((R.ebp >>> 0)); // 4cf5f5: push ebp
        R.push((R.esi >>> 0)); // 4cf5f6: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf5f7: test eax, eax
        R.push((R.edi >>> 0)); // 4cf5f9: push edi
        if (R.zf) { pc = 0x4cf6b8; continue; } // 4cf5fa: je 0x4cf6b8
        pc = 0x4cf600; continue;
      case 0x4cf600:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4cf600: mov ebp, dword ptr [esp + 0x18]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4cf604: test ebp, ebp
        if (R.zf) { pc = 0x4cf6b8; continue; } // 4cf606: je 0x4cf6b8
        pc = 0x4cf60c; continue;
      case 0x4cf60c:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cf60c: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cf60e: mov edx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4cf614: cmp eax, edx
        if (!R.cL) { pc = 0x4cf6b8; continue; } // 4cf616: jge 0x4cf6b8
        pc = 0x4cf61c; continue;
      case 0x4cf61c:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cf61c: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cf61f: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf622: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cf624: mov eax, dword ptr [0xae2d0c]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf629: add edx, eax
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4cf62b: mov eax, dword ptr [edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf62d: test eax, eax
        if (R.cL) { pc = 0x4cf6b8; continue; } // 4cf62f: jl 0x4cf6b8
        pc = 0x4cf635; continue;
      case 0x4cf635:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4cf635: mov ecx, dword ptr [ecx]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 4cf637: lea edi, [eax + eax*4]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 4cf63a: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cf63d: add edi, ecx
        if (R.zf) { pc = 0x4cf6b8; continue; } // 4cf63f: je 0x4cf6b8
        pc = 0x4cf641; continue;
      case 0x4cf641:
        R.ebx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cf641: mov ebx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 4cf644: mov eax, dword ptr [edi + 4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4cf647: cmp eax, ebx
        if (!R.zf) { pc = 0x4cf654; continue; } // 4cf649: jne 0x4cf654
        pc = 0x4cf64b; continue;
      case 0x4cf64b:
        R.eax = ((R.edi >>> 0)) | 0; // 4cf64b: mov eax, edi
        R.edi = (R.pop()) | 0; // 4cf64d: pop edi
        R.esi = (R.pop()) | 0; // 4cf64e: pop esi
        R.ebp = (R.pop()) | 0; // 4cf64f: pop ebp
        R.ebx = (R.pop()) | 0; // 4cf650: pop ebx
        return R.ret(2); // 4cf651: ret 8
      case 0x4cf654:
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 4cf654: mov eax, dword ptr [edx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf657: test eax, eax
        if (!R.cL) { pc = 0x4cf68e; continue; } // 4cf659: jge 0x4cf68e
        pc = 0x4cf65b; continue;
      case 0x4cf65b:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 4cf65b: xor esi, esi
        pc = 0x4cf65d; continue;
      case 0x4cf65d:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4cf65d: lea ecx, [esp + 0x14]
        R.push(0x1); // 4cf661: push 1
        R.push((R.ecx >>> 0)); // 4cf663: push ecx
        R.push((R.ebp >>> 0)); // 4cf664: push ebp
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 4cf665: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4cf66a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf66d: test eax, eax
        if (R.zf) { pc = 0x4cf67b; continue; } // 4cf66f: je 0x4cf67b
        pc = 0x4cf671; continue;
      case 0x4cf671:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4cf671: mov ecx, dword ptr [esp + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4cf675: test ecx, ecx
        if (!R.zf) { pc = 0x4cf67b; continue; } // 4cf677: jne 0x4cf67b
        pc = 0x4cf679; continue;
      case 0x4cf679:
        R.ebp = ((R.eax >>> 0)) | 0; // 4cf679: mov ebp, eax
        pc = 0x4cf67b; continue;
      case 0x4cf67b:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cf67b: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 4cf67e: mov ecx, dword ptr [edi + 4]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4cf681: cmp ecx, eax
        if (!R.zf) { pc = 0x4cf6a6; continue; } // 4cf683: jne 0x4cf6a6
        pc = 0x4cf685; continue;
      case 0x4cf685:
        R.eax = ((R.edi >>> 0)) | 0; // 4cf685: mov eax, edi
        R.edi = (R.pop()) | 0; // 4cf687: pop edi
        R.esi = (R.pop()) | 0; // 4cf688: pop esi
        R.ebp = (R.pop()) | 0; // 4cf689: pop ebp
        R.ebx = (R.pop()) | 0; // 4cf68a: pop ebx
        return R.ret(2); // 4cf68b: ret 8
      case 0x4cf68e:
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 4cf68e: lea esi, [eax + eax*4]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 4cf691: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cf694: add esi, ecx
        if (R.zf) { pc = 0x4cf65d; continue; } // 4cf696: je 0x4cf65d
        pc = 0x4cf698; continue;
      case 0x4cf698:
        R.sub(R.m.u32(((R.esi + 0x4) | 0) >>> 0), (R.ebx >>> 0), 32); // 4cf698: cmp dword ptr [esi + 4], ebx
        if (!R.zf) { pc = 0x4cf65d; continue; } // 4cf69b: jne 0x4cf65d
        pc = 0x4cf69d; continue;
      case 0x4cf69d:
        R.eax = ((R.esi >>> 0)) | 0; // 4cf69d: mov eax, esi
        R.edi = (R.pop()) | 0; // 4cf69f: pop edi
        R.esi = (R.pop()) | 0; // 4cf6a0: pop esi
        R.ebp = (R.pop()) | 0; // 4cf6a1: pop ebp
        R.ebx = (R.pop()) | 0; // 4cf6a2: pop ebx
        return R.ret(2); // 4cf6a3: ret 8
      case 0x4cf6a6:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cf6a6: test esi, esi
        if (R.zf) { pc = 0x4cf6b8; continue; } // 4cf6a8: je 0x4cf6b8
        pc = 0x4cf6aa; continue;
      case 0x4cf6aa:
        R.sub(R.m.u32(((R.esi + 0x4) | 0) >>> 0), (R.eax >>> 0), 32); // 4cf6aa: cmp dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x4cf6b8; continue; } // 4cf6ad: jne 0x4cf6b8
        pc = 0x4cf6af; continue;
      case 0x4cf6af:
        R.eax = ((R.esi >>> 0)) | 0; // 4cf6af: mov eax, esi
        R.edi = (R.pop()) | 0; // 4cf6b1: pop edi
        R.esi = (R.pop()) | 0; // 4cf6b2: pop esi
        R.ebp = (R.pop()) | 0; // 4cf6b3: pop ebp
        R.ebx = (R.pop()) | 0; // 4cf6b4: pop ebx
        return R.ret(2); // 4cf6b5: ret 8
      case 0x4cf6b8:
        R.edi = (R.pop()) | 0; // 4cf6b8: pop edi
        R.esi = (R.pop()) | 0; // 4cf6b9: pop esi
        R.ebp = (R.pop()) | 0; // 4cf6ba: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cf6bb: xor eax, eax
        R.ebx = (R.pop()) | 0; // 4cf6bd: pop ebx
        return R.ret(2); // 4cf6be: ret 8
      default: throw new Error(`f_4cf5f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
