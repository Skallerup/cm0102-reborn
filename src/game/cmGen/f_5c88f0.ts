// 0x5c88f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a7f20=2tc, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c88f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c88f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c88f0:
        R.push((R.ebx >>> 0)); // 5c88f0: push ebx
        R.push((R.ebp >>> 0)); // 5c88f1: push ebp
        R.push((R.esi >>> 0)); // 5c88f2: push esi
        R.push((R.edi >>> 0)); // 5c88f3: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5c88f4: mov edi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5c88f6: xor ebx, ebx
        R.eax = (R.m.u32(((R.edi + 0x34c8) | 0) >>> 0)) | 0; // 5c88f8: mov eax, dword ptr [edi + 0x34c8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c88fe: test eax, eax
        if (!R.zf) { pc = 0x5c8909; continue; } // 5c8900: jne 0x5c8909
        pc = 0x5c8902; continue;
      case 0x5c8902:
        R.edi = (R.pop()) | 0; // 5c8902: pop edi
        R.esi = (R.pop()) | 0; // 5c8903: pop esi
        R.ebp = (R.pop()) | 0; // 5c8904: pop ebp
        R.ebx = (R.pop()) | 0; // 5c8905: pop ebx
        return R.ret(2); // 5c8906: ret 8
      case 0x5c8909:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c8909: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5c890c: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x34c8) | 0) >>> 0)) | 0; // 5c890f: mov ecx, dword ptr [edi + 0x34c8]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c8915: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5c891a: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c891c: test esi, esi
        if (R.zf) { pc = 0x5c898d; continue; } // 5c891e: je 0x5c898d
        pc = 0x5c8920; continue;
      case 0x5c8920:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c8920: mov ebp, dword ptr [esp + 0x14]
        pc = 0x5c8924; continue;
      case 0x5c8924:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5c8924: test ebp, ebp
        if (R.zf) { pc = 0x5c895c; continue; } // 5c8926: je 0x5c895c
        pc = 0x5c8928; continue;
      case 0x5c8928:
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5c8928: mov edx, dword ptr [ebp + 4]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c892b: mov eax, dword ptr [ebp]
        R.push((R.edx >>> 0)); // 5c892e: push edx
        R.push((R.eax >>> 0)); // 5c892f: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 5c8930: mov ecx, esi
        R.call(0x4a7f20, { n: 2, thisEcx: true, calleeClean: true }); // 5c8932: call 0x4a7f20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c8937: test eax, eax
        if (R.zf) { pc = 0x5c897c; continue; } // 5c8939: je 0x5c897c
        pc = 0x5c893b; continue;
      case 0x5c893b:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c893b: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5c893f: mov eax, dword ptr [esi + 0xc]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5c8942: cmp eax, ecx
        if (!R.zf) { pc = 0x5c897c; continue; } // 5c8944: jne 0x5c897c
        pc = 0x5c8946; continue;
      case 0x5c8946:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5c8946: test ebx, ebx
        if (!R.zf) { pc = 0x5c8996; continue; } // 5c8948: jne 0x5c8996
        pc = 0x5c894a; continue;
      case 0x5c894a:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5c894a: mov eax, dword ptr [esi + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c894d: test eax, eax
        if (R.zf) { pc = 0x5c8958; continue; } // 5c894f: je 0x5c8958
        pc = 0x5c8951; continue;
      case 0x5c8951:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5c8951: mov eax, dword ptr [esi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c8954: test eax, eax
        if (!R.zf) { pc = 0x5c8996; continue; } // 5c8956: jne 0x5c8996
        pc = 0x5c8958; continue;
      case 0x5c8958:
        R.ebx = ((R.esi >>> 0)) | 0; // 5c8958: mov ebx, esi
        pc = 0x5c897c; continue; // 5c895a: jmp 0x5c897c
      case 0x5c895c:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c895c: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5c8960: mov eax, dword ptr [esi + 0xc]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5c8963: cmp eax, edx
        if (!R.zf) { pc = 0x5c897c; continue; } // 5c8965: jne 0x5c897c
        pc = 0x5c8967; continue;
      case 0x5c8967:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5c8967: mov eax, dword ptr [esi + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c896a: test eax, eax
        if (R.zf) { pc = 0x5c8975; continue; } // 5c896c: je 0x5c8975
        pc = 0x5c896e; continue;
      case 0x5c896e:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5c896e: mov eax, dword ptr [esi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c8971: test eax, eax
        if (!R.zf) { pc = 0x5c897c; continue; } // 5c8973: jne 0x5c897c
        pc = 0x5c8975; continue;
      case 0x5c8975:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 5c8975: mov eax, dword ptr [esi + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c8978: test eax, eax
        if (!R.zf) { pc = 0x5c8996; continue; } // 5c897a: jne 0x5c8996
        pc = 0x5c897c; continue;
      case 0x5c897c:
        R.ecx = (R.m.u32(((R.edi + 0x34c8) | 0) >>> 0)) | 0; // 5c897c: mov ecx, dword ptr [edi + 0x34c8]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c8982: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5c8987: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c8989: test esi, esi
        if (!R.zf) { pc = 0x5c8924; continue; } // 5c898b: jne 0x5c8924
        pc = 0x5c898d; continue;
      case 0x5c898d:
        R.edi = (R.pop()) | 0; // 5c898d: pop edi
        R.esi = (R.pop()) | 0; // 5c898e: pop esi
        R.eax = ((R.ebx >>> 0)) | 0; // 5c898f: mov eax, ebx
        R.ebp = (R.pop()) | 0; // 5c8991: pop ebp
        R.ebx = (R.pop()) | 0; // 5c8992: pop ebx
        return R.ret(2); // 5c8993: ret 8
      case 0x5c8996:
        R.eax = ((R.esi >>> 0)) | 0; // 5c8996: mov eax, esi
        R.edi = (R.pop()) | 0; // 5c8998: pop edi
        R.esi = (R.pop()) | 0; // 5c8999: pop esi
        R.ebp = (R.pop()) | 0; // 5c899a: pop ebp
        R.ebx = (R.pop()) | 0; // 5c899b: pop ebx
        return R.ret(2); // 5c899c: ret 8
      default: throw new Error(`f_5c88f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
