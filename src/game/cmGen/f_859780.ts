// 0x859780 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53d740=2, 53d980=3, 8e8560=5tc, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_859780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x859780;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x859780:
        R.push((R.ecx >>> 0)); // 859780: push ecx
        R.push((R.ebx >>> 0)); // 859781: push ebx
        R.push((R.ebp >>> 0)); // 859782: push ebp
        R.push((R.esi >>> 0)); // 859783: push esi
        R.push((R.edi >>> 0)); // 859784: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 859785: mov edi, ecx
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 859787: lea eax, [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 85978b: mov ecx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 85978f: push eax
        R.push((R.ecx >>> 0)); // 859790: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 859791: mov ecx, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 859793: mov dword ptr [esp + 0x18], 0
        R.ebp = (0x1) | 0; // 85979b: mov ebp, 1
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 8597a0: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8597a5: test eax, eax
        if (R.zf) { pc = 0x859833; continue; } // 8597a7: je 0x859833
        pc = 0x8597ad; continue;
      case 0x8597ad:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8597ad: mov ebx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 8597b1: mov eax, dword ptr [ebx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8597b4: test eax, eax
        if (R.zf) { pc = 0x8597ce; continue; } // 8597b6: je 0x8597ce
        pc = 0x8597b8; continue;
      case 0x8597b8:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8597b8: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf624) | 0) >>> 0)) | 0; // 8597ba: mov ecx, dword ptr [0x9cf624]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8597c0: cmp eax, ecx
        if (R.zf) { pc = 0x8597ce; continue; } // 8597c2: je 0x8597ce
        pc = 0x8597c4; continue;
      case 0x8597c4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf628) | 0) >>> 0), 32); // 8597c4: cmp eax, dword ptr [0x9cf628]
        if (R.zf) { pc = 0x8597ce; continue; } // 8597ca: je 0x8597ce
        pc = 0x8597cc; continue;
      case 0x8597cc:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8597cc: xor ebp, ebp
        pc = 0x8597ce; continue;
      case 0x8597ce:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8597ce: mov esi, dword ptr [esp + 0x1c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8597d2: test esi, esi
        if (R.zf) { pc = 0x859813; continue; } // 8597d4: je 0x859813
        pc = 0x8597d6; continue;
      case 0x8597d6:
        R.edx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 8597d6: mov edx, dword ptr [ebx + 0x53]
        R.push(0x1); // 8597d9: push 1
        R.push((R.edx >>> 0)); // 8597db: push edx
        R.push((R.esi >>> 0)); // 8597dc: push esi
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 8597dd: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8597e2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8597e5: test eax, eax
        if (R.zf) { pc = 0x859813; continue; } // 8597e7: je 0x859813
        pc = 0x8597e9; continue;
      case 0x8597e9:
        R.push(0x0); // 8597e9: push 0
        R.push((R.esi >>> 0)); // 8597eb: push esi
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 8597ec: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8597f1: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8597f4: test eax, eax
        if (!R.zf) { pc = 0x859813; continue; } // 8597f6: jne 0x859813
        pc = 0x8597f8; continue;
      case 0x8597f8:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8597f8: test ebp, ebp
        if (R.zf) { pc = 0x859813; continue; } // 8597fa: je 0x859813
        pc = 0x8597fc; continue;
      case 0x8597fc:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8597fc: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859800: test eax, eax
        if (R.zf) { pc = 0x859840; continue; } // 859802: je 0x859840
        pc = 0x859804; continue;
      case 0x859804:
        R.edi = (R.pop()) | 0; // 859804: pop edi
        R.esi = (R.pop()) | 0; // 859805: pop esi
        R.m.w16(((R.eax) | 0) >>> 0, 0x15); // 859806: mov word ptr [eax], 0x15
        R.ebp = (R.pop()) | 0; // 85980b: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85980c: xor eax, eax
        R.ebx = (R.pop()) | 0; // 85980e: pop ebx
        R.ecx = (R.pop()) | 0; // 85980f: pop ecx
        return R.ret(5); // 859810: ret 0x14
      case 0x859813:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 859813: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 859817: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 85981b: mov edx, dword ptr [esp + 0x20]
        R.push((R.eax >>> 0)); // 85981f: push eax
        R.push((R.ecx >>> 0)); // 859820: push ecx
        R.push((R.edx >>> 0)); // 859821: push edx
        R.push((R.esi >>> 0)); // 859822: push esi
        R.push((R.ebx >>> 0)); // 859823: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 859824: mov ecx, edi
        R.call(0x8e8560, { n: 5, thisEcx: true, calleeClean: true }); // 859826: call 0x8e8560
        R.edi = (R.pop()) | 0; // 85982b: pop edi
        R.esi = (R.pop()) | 0; // 85982c: pop esi
        R.ebp = (R.pop()) | 0; // 85982d: pop ebp
        R.ebx = (R.pop()) | 0; // 85982e: pop ebx
        R.ecx = (R.pop()) | 0; // 85982f: pop ecx
        return R.ret(5); // 859830: ret 0x14
      case 0x859833:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 859833: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859837: test eax, eax
        if (R.zf) { pc = 0x859840; continue; } // 859839: je 0x859840
        pc = 0x85983b; continue;
      case 0x85983b:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 85983b: mov word ptr [eax], 9
        pc = 0x859840; continue;
      case 0x859840:
        R.edi = (R.pop()) | 0; // 859840: pop edi
        R.esi = (R.pop()) | 0; // 859841: pop esi
        R.ebp = (R.pop()) | 0; // 859842: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 859843: xor eax, eax
        R.ebx = (R.pop()) | 0; // 859845: pop ebx
        R.ecx = (R.pop()) | 0; // 859846: pop ecx
        return R.ret(5); // 859847: ret 0x14
      default: throw new Error(`f_859780: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
