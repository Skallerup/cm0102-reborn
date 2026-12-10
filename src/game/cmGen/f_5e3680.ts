// 0x5e3680 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e3680(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e3680;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e3680:
        R.push((R.ecx >>> 0)); // 5e3680: push ecx
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e3681: mov eax, dword ptr [0xaebe0c]
        R.m.w32(((R.esp) | 0) >>> 0, 0x1); // 5e3686: mov dword ptr [esp], 1
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e368e: test eax, eax
        if (R.zf) { pc = 0x5e3696; continue; } // 5e3690: je 0x5e3696
        pc = 0x5e3692; continue;
      case 0x5e3692:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e3692: xor eax, eax
        R.ecx = (R.pop()) | 0; // 5e3694: pop ecx
        return R.ret(0); // 5e3695: ret 
      case 0x5e3696:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e3696: mov ecx, dword ptr [esp + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e369a: test ecx, ecx
        if (!R.zf) { pc = 0x5e36a2; continue; } // 5e369c: jne 0x5e36a2
        pc = 0x5e369e; continue;
      case 0x5e369e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e369e: xor eax, eax
        R.ecx = (R.pop()) | 0; // 5e36a0: pop ecx
        return R.ret(0); // 5e36a1: ret 
      case 0x5e36a2:
        R.push((R.ebx >>> 0)); // 5e36a2: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e36a3: mov ebx, dword ptr [esp + 0x14]
        R.push((R.ebp >>> 0)); // 5e36a7: push ebp
        R.push((R.edi >>> 0)); // 5e36a8: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e36a9: mov edi, dword ptr [esp + 0x14]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 5e36ad: cmp edi, ebx
        R.ebp = ((R.edi >>> 0)) | 0; // 5e36af: mov ebp, edi
        if (R.cL) { pc = 0x5e36b5; continue; } // 5e36b1: jl 0x5e36b5
        pc = 0x5e36b3; continue;
      case 0x5e36b3:
        R.ebp = ((R.ebx >>> 0)) | 0; // 5e36b3: mov ebp, ebx
        pc = 0x5e36b5; continue;
      case 0x5e36b5:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e36b5: mov edx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 5e36b9: push esi
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e36ba: mov esi, dword ptr [esp + 0x24]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebp >>> 0)); // 5e36be: mov dword ptr [ecx], ebp
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 5e36c0: cmp edx, esi
        R.eax = ((R.edx >>> 0)) | 0; // 5e36c2: mov eax, edx
        if (R.cL) { pc = 0x5e36c8; continue; } // 5e36c4: jl 0x5e36c8
        pc = 0x5e36c6; continue;
      case 0x5e36c6:
        R.eax = ((R.esi >>> 0)) | 0; // 5e36c6: mov eax, esi
        pc = 0x5e36c8; continue;
      case 0x5e36c8:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 5e36c8: cmp edi, ebx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5e36ca: mov dword ptr [ecx + 4], eax
        if (!R.cLE) { pc = 0x5e36d1; continue; } // 5e36cd: jg 0x5e36d1
        pc = 0x5e36cf; continue;
      case 0x5e36cf:
        R.edi = ((R.ebx >>> 0)) | 0; // 5e36cf: mov edi, ebx
        pc = 0x5e36d1; continue;
      case 0x5e36d1:
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 5e36d1: cmp edx, esi
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 5e36d3: mov dword ptr [ecx + 8], edi
        if (R.cLE) { pc = 0x5e36da; continue; } // 5e36d6: jle 0x5e36da
        pc = 0x5e36d8; continue;
      case 0x5e36d8:
        R.esi = ((R.edx >>> 0)) | 0; // 5e36d8: mov esi, edx
        pc = 0x5e36da; continue;
      case 0x5e36da:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5e36da: test ebp, ebp
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 5e36dc: mov dword ptr [ecx + 0xc], esi
        if (!R.cL) { pc = 0x5e36eb; continue; } // 5e36df: jge 0x5e36eb
        pc = 0x5e36e1; continue;
      case 0x5e36e1:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x0); // 5e36e1: mov dword ptr [ecx], 0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5e36e7: xor ebx, ebx
        pc = 0x5e36ef; continue; // 5e36e9: jmp 0x5e36ef
      case 0x5e36eb:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e36eb: mov ebx, dword ptr [esp + 0x10]
        pc = 0x5e36ef; continue;
      case 0x5e36ef:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e36ef: test eax, eax
        if (!R.cL) { pc = 0x5e36fc; continue; } // 5e36f1: jge 0x5e36fc
        pc = 0x5e36f3; continue;
      case 0x5e36f3:
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, 0x0); // 5e36f3: mov dword ptr [ecx + 4], 0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5e36fa: xor ebx, ebx
        pc = 0x5e36fc; continue;
      case 0x5e36fc:
        R.eax = (R.m.u32(((0xaebe08) | 0) >>> 0)) | 0; // 5e36fc: mov eax, dword ptr [0xaebe08]
        R.edx = (((R.eax + -0x1) | 0)) | 0; // 5e3701: lea edx, [eax - 1]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 5e3704: cmp edi, edx
        if (R.cLE) { pc = 0x5e370d; continue; } // 5e3706: jle 0x5e370d
        pc = 0x5e3708; continue;
      case 0x5e3708:
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 5e3708: mov dword ptr [ecx + 8], edx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5e370b: xor ebx, ebx
        pc = 0x5e370d; continue;
      case 0x5e370d:
        R.edx = (R.m.u32(((0xaebdd0) | 0) >>> 0)) | 0; // 5e370d: mov edx, dword ptr [0xaebdd0]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e3713: dec edx
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 5e3714: cmp esi, edx
        R.esi = (R.pop()) | 0; // 5e3716: pop esi
        if (R.cLE) { pc = 0x5e371e; continue; } // 5e3717: jle 0x5e371e
        pc = 0x5e3719; continue;
      case 0x5e3719:
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 5e3719: mov dword ptr [ecx + 0xc], edx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5e371c: xor ebx, ebx
        pc = 0x5e371e; continue;
      case 0x5e371e:
        R.edi = (R.pop()) | 0; // 5e371e: pop edi
        R.eax = ((R.ebx >>> 0)) | 0; // 5e371f: mov eax, ebx
        R.ebp = (R.pop()) | 0; // 5e3721: pop ebp
        R.ebx = (R.pop()) | 0; // 5e3722: pop ebx
        R.ecx = (R.pop()) | 0; // 5e3723: pop ecx
        return R.ret(0); // 5e3724: ret 
      default: throw new Error(`f_5e3680: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
