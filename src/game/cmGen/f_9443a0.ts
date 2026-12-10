// 0x9443a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9443a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9443a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9443a0:
        R.push((R.ebx >>> 0)); // 9443a0: push ebx
        R.push((R.esi >>> 0)); // 9443a1: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 9443a2: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 9443a6: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 9443a7: test esi, esi
        if (!R.zf) { pc = 0x9443c1; continue; } // 9443a9: jne 0x9443c1
        pc = 0x9443ab; continue;
      case 0x9443ab:
        R.push(0x271b); // 9443ab: push 0x271b
        R.push(0x10); // 9443b0: push 0x10
        R.m.w32(((0x9c) | 0) >>> 0, 0x5500aaff); // 9443b2: mov dword ptr [0x9c], 0x5500aaff
        throw new Error('C++-undtagelse (0x94791c)'); // 9443bc: call 0x94791c
        pc = 0x9443c1; continue;
      case 0x9443c1:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9443c1: mov ebx, dword ptr [esp + 0x14]
        R.eax = (((R.ebx + 0x12) | 0)) | 0; // 9443c5: lea eax, [ebx + 0x12]
        R.push((R.eax >>> 0)); // 9443c8: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 9443c9: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 9443ce: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9443d0: add esp, 4
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 9443d3: test edi, edi
        if (!R.zf) { pc = 0x9443ef; continue; } // 9443d5: jne 0x9443ef
        pc = 0x9443d7; continue;
      case 0x9443d7:
        R.m.w32(((R.esi + 0x9c) | 0) >>> 0, 0x5500aaff); // 9443d7: mov dword ptr [esi + 0x9c], 0x5500aaff
        R.esi = (R.add((R.esi >>> 0), 0x10, 32)) | 0; // 9443e1: add esi, 0x10
        R.push(0x2718); // 9443e4: push 0x2718
        R.push((R.esi >>> 0)); // 9443e9: push esi
        throw new Error('C++-undtagelse (0x94791c)'); // 9443ea: call 0x94791c
        pc = 0x9443ef; continue;
      case 0x9443ef:
        R.m.w32(((R.edi) | 0) >>> 0, 0xaa53c5aa); // 9443ef: mov dword ptr [edi], 0xaa53c5aa
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 9443f5: mov dword ptr [edi + 4], ebx
        R.m.w8(((R.edi + R.ebx + 0x10) | 0) >>> 0, 0x5a); // 9443f8: mov byte ptr [edi + ebx + 0x10], 0x5a
        R.m.w8(((R.edi + R.ebx + 0x11) | 0) >>> 0, 0xf0); // 9443fd: mov byte ptr [edi + ebx + 0x11], 0xf0
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 944402: mov ecx, dword ptr [esi + 8]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 944405: mov eax, dword ptr [esi + 4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 944408: cmp eax, ecx
        if (R.cL) { pc = 0x944424; continue; } // 94440a: jl 0x944424
        pc = 0x94440c; continue;
      case 0x94440c:
        R.m.w32(((R.esi + 0x9c) | 0) >>> 0, 0x5500aaff); // 94440c: mov dword ptr [esi + 0x9c], 0x5500aaff
        R.esi = (R.add((R.esi >>> 0), 0x10, 32)) | 0; // 944416: add esi, 0x10
        R.push(0x271c); // 944419: push 0x271c
        R.push((R.esi >>> 0)); // 94441e: push esi
        throw new Error('C++-undtagelse (0x94791c)'); // 94441f: call 0x94791c
        pc = 0x944424; continue;
      case 0x944424:
        R.edx = (R.m.u32(((R.esi + 0x98) | 0) >>> 0)) | 0; // 944424: mov edx, dword ptr [esi + 0x98]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 94442a: xor ebx, ebx
        R.push((R.ebp >>> 0)); // 94442c: push ebp
        R.ebp = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 94442d: mov ebp, dword ptr [esi + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 944430: test ecx, ecx
        if (R.cLE) { pc = 0x944453; continue; } // 944432: jle 0x944453
        pc = 0x944434; continue;
      case 0x944434:
        R.sub(R.m.u32(((R.ebp + R.edx * 4) | 0) >>> 0), 0x0, 32); // 944434: cmp dword ptr [ebp + edx*4], 0
        if (R.zf) { pc = 0x944449; continue; } // 944439: je 0x944449
        pc = 0x94443b; continue;
      case 0x94443b:
        R.eax = (((R.edx + 0x1) | 0)) | 0; // 94443b: lea eax, [edx + 1]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 94443e: xor edx, edx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 944440: div ecx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 944442: inc ebx
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 944443: cmp ebx, ecx
        if (R.cL) { pc = 0x944434; continue; } // 944445: jl 0x944434
        pc = 0x944447; continue;
      case 0x944447:
        pc = 0x944453; continue; // 944447: jmp 0x944453
      case 0x944449:
        R.m.w32(((R.ebp + R.edx * 4) | 0) >>> 0, (R.edi >>> 0)); // 944449: mov dword ptr [ebp + edx*4], edi
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 94444d: mov dword ptr [edi + 8], edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, R.incdec(R.m.u32(((R.esi + 0x4) | 0) >>> 0), 1, 32)); // 944450: inc dword ptr [esi + 4]
        pc = 0x944453; continue;
      case 0x944453:
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 944453: cmp ebx, ecx
        R.m.w32(((R.esi + 0x98) | 0) >>> 0, (R.edx >>> 0)); // 944455: mov dword ptr [esi + 0x98], edx
        R.ebp = (R.pop()) | 0; // 94445b: pop ebp
        if (R.cL) { pc = 0x944476; continue; } // 94445c: jl 0x944476
        pc = 0x94445e; continue;
      case 0x94445e:
        R.m.w32(((R.esi + 0x9c) | 0) >>> 0, 0x5500aaff); // 94445e: mov dword ptr [esi + 0x9c], 0x5500aaff
        R.esi = (R.add((R.esi >>> 0), 0x10, 32)) | 0; // 944468: add esi, 0x10
        R.push(0x2721); // 94446b: push 0x2721
        R.push((R.esi >>> 0)); // 944470: push esi
        throw new Error('C++-undtagelse (0x94791c)'); // 944471: call 0x94791c
        pc = 0x944476; continue;
      case 0x944476:
        R.eax = (((R.edi + 0x10) | 0)) | 0; // 944476: lea eax, [edi + 0x10]
        R.edi = (R.pop()) | 0; // 944479: pop edi
        R.esi = (R.pop()) | 0; // 94447a: pop esi
        R.ebx = (R.pop()) | 0; // 94447b: pop ebx
        return R.ret(0); // 94447c: ret 
      default: throw new Error(`f_9443a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
