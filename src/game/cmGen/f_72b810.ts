// 0x72b810 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 547840=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_72b810(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x72b810;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x72b810:
        R.push((R.ecx >>> 0)); // 72b810: push ecx
        R.push((R.ebx >>> 0)); // 72b811: push ebx
        R.push((R.ebp >>> 0)); // 72b812: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 72b813: mov ebp, dword ptr [esp + 0x14]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 72b817: xor ebx, ebx
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 72b819: test ebp, ebp
        if (!R.zf) { pc = 0x72b82d; continue; } // 72b81b: jne 0x72b82d
        pc = 0x72b81d; continue;
      case 0x72b81d:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 72b81d: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b821: test eax, eax
        if (!R.zf) { pc = 0x72b82d; continue; } // 72b823: jne 0x72b82d
        pc = 0x72b825; continue;
      case 0x72b825:
        R.ebp = (R.pop()) | 0; // 72b825: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 72b826: xor eax, eax
        R.ebx = (R.pop()) | 0; // 72b828: pop ebx
        R.ecx = (R.pop()) | 0; // 72b829: pop ecx
        return R.ret(2); // 72b82a: ret 8
      case 0x72b82d:
        R.push((R.esi >>> 0)); // 72b82d: push esi
        R.push((R.edi >>> 0)); // 72b82e: push edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x96); // 72b82f: mov dword ptr [esp + 0x1c], 0x96
        pc = 0x72b837; continue;
      case 0x72b837:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 72b837: xor edi, edi
        pc = 0x72b839; continue;
      case 0x72b839:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 72b839: mov eax, dword ptr [0xae2364]
        R.push((R.eax >>> 0)); // 72b83e: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72b83f: call 0x90cfc0
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 72b844: lea ecx, [eax + eax*4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72b847: add esp, 4
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 72b84a: inc edi
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 72b84b: lea eax, [eax + ecx*2]
        R.sub((R.edi >>> 0), 0x64, 32); // 72b84e: cmp edi, 0x64
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 72b851: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 72b854: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 72b859: lea esi, [eax + edx*2]
        if (!R.cL) { pc = 0x72b91b; continue; } // 72b85c: jge 0x72b91b
        pc = 0x72b862; continue;
      case 0x72b862:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x25, 8); // 72b862: cmp byte ptr [esi + 0x18], 0x25
        if (R.cL) { pc = 0x72b839; continue; } // 72b866: jl 0x72b839
        pc = 0x72b868; continue;
      case 0x72b868:
        R.sub(R.m.u8(((R.esi + 0x22) | 0) >>> 0), 0x32, 8); // 72b868: cmp byte ptr [esi + 0x22], 0x32
        if (R.cf) { pc = 0x72b839; continue; } // 72b86c: jb 0x72b839
        pc = 0x72b86e; continue;
      case 0x72b86e:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 72b86e: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b871: test eax, eax
        if (R.zf) { pc = 0x72b839; continue; } // 72b873: je 0x72b839
        pc = 0x72b875; continue;
      case 0x72b875:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 72b875: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b878: test eax, eax
        if (R.zf) { pc = 0x72b883; continue; } // 72b87a: je 0x72b883
        pc = 0x72b87c; continue;
      case 0x72b87c:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 72b87c: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b87f: test eax, eax
        if (!R.zf) { pc = 0x72b839; continue; } // 72b881: jne 0x72b839
        pc = 0x72b883; continue;
      case 0x72b883:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72b883: mov ecx, dword ptr [esp + 0x18]
        R.sub(R.m.u32(((R.ecx + 0xcf) | 0) >>> 0), (R.esi >>> 0), 32); // 72b887: cmp dword ptr [ecx + 0xcf], esi
        if (R.zf) { pc = 0x72b839; continue; } // 72b88d: je 0x72b839
        pc = 0x72b88f; continue;
      case 0x72b88f:
        R.sub((R.edi >>> 0), 0x64, 32); // 72b88f: cmp edi, 0x64
        if (!R.cL) { pc = 0x72b91b; continue; } // 72b892: jge 0x72b91b
        pc = 0x72b898; continue;
      case 0x72b898:
        R.edx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 72b898: mov edx, dword ptr [esi + 0x1a]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 72b89b: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72b89d: mov cl, byte ptr [esi + 0x22]
        R.eax = (((R.m.u16(((R.edx + 0x8e) | 0) >>> 0)) << 16 >> 16)) | 0; // 72b8a0: movsx eax, word ptr [edx + 0x8e]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 72b8a7: imul eax, ecx
        R.push((R.eax >>> 0)); // 72b8aa: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72b8ab: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72b8b0: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 72b8b3: mov edi, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 72b8b5: test ebp, ebp
        if (!R.zf) { pc = 0x72b8c7; continue; } // 72b8b7: jne 0x72b8c7
        pc = 0x72b8b9; continue;
      case 0x72b8b9:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72b8b9: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 72b8bd: mov edx, dword ptr [esi + 0x1a]
        R.sub((R.edx >>> 0), R.m.u32(((R.eax + 0x53) | 0) >>> 0), 32); // 72b8c0: cmp edx, dword ptr [eax + 0x53]
        if (R.zf) { pc = 0x72b8d1; continue; } // 72b8c3: je 0x72b8d1
        pc = 0x72b8c5; continue;
      case 0x72b8c5:
        pc = 0x72b91b; continue; // 72b8c5: jmp 0x72b91b
      case 0x72b8c7:
        R.ecx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 72b8c7: mov ecx, dword ptr [esi + 0x1a]
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 72b8ca: mov eax, dword ptr [ebp + 0x1a]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 72b8cd: cmp ecx, eax
        if (!R.zf) { pc = 0x72b8d5; continue; } // 72b8cf: jne 0x72b8d5
        pc = 0x72b8d1; continue;
      case 0x72b8d1:
        R.edi = (R.add((R.edi >>> 0), (R.edi >>> 0), 32)) | 0; // 72b8d1: add edi, edi
        pc = 0x72b90b; continue; // 72b8d3: jmp 0x72b90b
      case 0x72b8d5:
        R.push(0x64); // 72b8d5: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72b8d7: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 72b8dc: mov edx, dword ptr [esi + 0x1a]
        R.eax = (R.add((R.eax >>> 0), 0x1964, 32)) | 0; // 72b8df: add eax, 0x1964
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72b8e4: add esp, 4
        R.ecx = (((R.m.u16(((R.edx + 0x8e) | 0) >>> 0)) << 16 >> 16)) | 0; // 72b8e7: movsx ecx, word ptr [edx + 0x8e]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 72b8ee: cmp ecx, eax
        if (R.cL) { pc = 0x72b91b; continue; } // 72b8f0: jl 0x72b91b
        pc = 0x72b8f2; continue;
      case 0x72b8f2:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 72b8f2: mov edx, dword ptr [esi + 0x69]
        R.sub(R.m.u16(((R.edx + 0xc) | 0) >>> 0), 0x1770, 16); // 72b8f5: cmp word ptr [edx + 0xc], 0x1770
        if (R.cL) { pc = 0x72b91b; continue; } // 72b8fb: jl 0x72b91b
        pc = 0x72b8fd; continue;
      case 0x72b8fd:
        R.push((R.esi >>> 0)); // 72b8fd: push esi
        R.push((R.ebp >>> 0)); // 72b8fe: push ebp
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 72b8ff: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 72b904: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b907: test eax, eax
        if (!R.zf) { pc = 0x72b91b; continue; } // 72b909: jne 0x72b91b
        pc = 0x72b90b; continue;
      case 0x72b90b:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 72b90b: test ebx, ebx
        if (R.zf) { pc = 0x72b915; continue; } // 72b90d: je 0x72b915
        pc = 0x72b90f; continue;
      case 0x72b90f:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 72b90f: cmp edi, dword ptr [esp + 0x10]
        if (R.cLE) { pc = 0x72b91b; continue; } // 72b913: jle 0x72b91b
        pc = 0x72b915; continue;
      case 0x72b915:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 72b915: mov dword ptr [esp + 0x10], edi
        R.ebx = ((R.esi >>> 0)) | 0; // 72b919: mov ebx, esi
        pc = 0x72b91b; continue;
      case 0x72b91b:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 72b91b: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 72b91f: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 72b920: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x72b837; continue; } // 72b924: jne 0x72b837
        pc = 0x72b92a; continue;
      case 0x72b92a:
        R.edi = (R.pop()) | 0; // 72b92a: pop edi
        R.esi = (R.pop()) | 0; // 72b92b: pop esi
        R.eax = ((R.ebx >>> 0)) | 0; // 72b92c: mov eax, ebx
        R.ebp = (R.pop()) | 0; // 72b92e: pop ebp
        R.ebx = (R.pop()) | 0; // 72b92f: pop ebx
        R.ecx = (R.pop()) | 0; // 72b930: pop ecx
        return R.ret(2); // 72b931: ret 8
      default: throw new Error(`f_72b810: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
