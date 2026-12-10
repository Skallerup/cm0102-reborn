// 0x7c25b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 7c2750=7tc, 7c3920=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c25b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c25b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7c25b0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7c25b0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 7c25b6: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 7c25b7: mov ebx, dword ptr [esp + 0x214]
        R.push((R.ebp >>> 0)); // 7c25be: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 7c25bf: mov ebp, ecx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7c25c1: test ebx, ebx
        if (R.zf) { pc = 0x7c26d7; continue; } // 7c25c3: je 0x7c26d7
        pc = 0x7c25c9; continue;
      case 0x7c25c9:
        R.sub(R.m.u32(((R.esp + 0x21c) | 0) >>> 0), 0x33, 32); // 7c25c9: cmp dword ptr [esp + 0x21c], 0x33
        if (R.cL) { pc = 0x7c26d7; continue; } // 7c25d1: jl 0x7c26d7
        pc = 0x7c25d7; continue;
      case 0x7c25d7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x214) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c25d7: mov al, byte ptr [esp + 0x214]
        R.push((R.esi >>> 0)); // 7c25de: push esi
        R.sub(((R.eax >>> 0) & 0xff), 0x11, 8); // 7c25df: cmp al, 0x11
        R.push((R.edi >>> 0)); // 7c25e1: push edi
        if (R.zf) { pc = 0x7c2603; continue; } // 7c25e2: je 0x7c2603
        pc = 0x7c25e4; continue;
      case 0x7c25e4:
        R.edi = (0x98ba0c) | 0; // 7c25e4: mov edi, 0x98ba0c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7c25e9: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c25ec: xor eax, eax
        R.str('repne scasb'); // 7c25ee: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7c25f0: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c25f2: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 7c25f4: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7c25f6: mov esi, edi
        R.edi = ((R.ebx >>> 0)) | 0; // 7c25f8: mov edi, ebx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7c25fa: shr ecx, 2
        R.str('rep movsd'); // 7c25fd: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 7c25ff: mov ecx, eax
        pc = 0x7c2620; continue; // 7c2601: jmp 0x7c2620
      case 0x7c2603:
        R.edi = (0x99cc4c) | 0; // 7c2603: mov edi, 0x99cc4c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7c2608: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c260b: xor eax, eax
        R.str('repne scasb'); // 7c260d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7c260f: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c2611: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 7c2613: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7c2615: mov esi, edi
        R.edi = ((R.ebx >>> 0)) | 0; // 7c2617: mov edi, ebx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7c2619: shr ecx, 2
        R.str('rep movsd'); // 7c261c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7c261e: mov ecx, edx
        pc = 0x7c2620; continue;
      case 0x7c2620:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 7c2620: mov eax, dword ptr [esp + 0x214]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7c2627: and ecx, 3
        R.str('rep movsb'); // 7c262a: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 7c262c: pop edi
        R.esi = (R.pop()) | 0; // 7c262d: pop esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c262e: test eax, eax
        if (!R.zf) { pc = 0x7c2667; continue; } // 7c2630: jne 0x7c2667
        pc = 0x7c2632; continue;
      case 0x7c2632:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 7c2632: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 7c2636: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 7c263d: push eax
        R.push((R.ecx >>> 0)); // 7c263e: push ecx
        R.push(0x0); // 7c263f: push 0
        R.push(0x0); // 7c2641: push 0
        R.push(0xa78310); // 7c2643: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c2648: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c264d: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 7c2650: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 7c2654: lea eax, [esp + 0x108]
        R.push(0x7d7); // 7c265b: push 0x7d7
        R.push((R.edx >>> 0)); // 7c2660: push edx
        R.push((R.eax >>> 0)); // 7c2661: push eax
        pc = 0x7c2707; continue; // 7c2662: jmp 0x7c2707
      case 0x7c2667:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c2667: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 7c2669: mov edx, dword ptr [0xae236c]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7c266f: cmp ecx, edx
        if (R.cL) { pc = 0x7c2683; continue; } // 7c2671: jl 0x7c2683
        pc = 0x7c2673; continue;
      case 0x7c2673:
        R.ebp = (R.pop()) | 0; // 7c2673: pop ebp
        R.eax = (0x1) | 0; // 7c2674: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7c2679: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c267a: add esp, 0x200
        return R.ret(8); // 7c2680: ret 0x20
      case 0x7c2683:
        R.edx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 7c2683: mov edx, dword ptr [esp + 0x210]
        R.ecx = ((R.ebp >>> 0)) | 0; // 7c268a: mov ecx, ebp
        R.push((R.edx >>> 0)); // 7c268c: push edx
        R.push((R.eax >>> 0)); // 7c268d: push eax
        R.call(0x7c3920, { n: 2, thisEcx: false, calleeClean: true }); // 7c268e: call 0x7c3920
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c2693: test eax, eax
        if (R.zf) { pc = 0x7c273a; continue; } // 7c2695: je 0x7c273a
        pc = 0x7c269b; continue;
      case 0x7c269b:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 7c269b: mov ecx, dword ptr [esp + 0x228]
        R.edx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7c26a2: mov edx, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 7c26a9: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7c26aa: mov ecx, dword ptr [esp + 0x224]
        R.push((R.edx >>> 0)); // 7c26b1: push edx
        R.edx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7c26b2: mov edx, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 7c26b9: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 7c26ba: mov ecx, dword ptr [esp + 0x220]
        R.push((R.edx >>> 0)); // 7c26c1: push edx
        R.push((R.ebx >>> 0)); // 7c26c2: push ebx
        R.push((R.ecx >>> 0)); // 7c26c3: push ecx
        R.push((R.eax >>> 0)); // 7c26c4: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 7c26c5: mov ecx, ebp
        R.call(0x7c2750, { n: 7, thisEcx: true, calleeClean: true }); // 7c26c7: call 0x7c2750
        R.ebp = (R.pop()) | 0; // 7c26cc: pop ebp
        R.ebx = (R.pop()) | 0; // 7c26cd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c26ce: add esp, 0x200
        return R.ret(8); // 7c26d4: ret 0x20
      case 0x7c26d7:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 7c26d7: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 7c26de: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 7c26e2: push edx
        R.push((R.eax >>> 0)); // 7c26e3: push eax
        R.push(0x0); // 7c26e4: push 0
        R.push(0x0); // 7c26e6: push 0
        R.push(0xa78310); // 7c26e8: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c26ed: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c26f2: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 7c26f5: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 7c26fc: lea edx, [esp + 8]
        R.push(0x7c5); // 7c2700: push 0x7c5
        R.push((R.ecx >>> 0)); // 7c2705: push ecx
        R.push((R.edx >>> 0)); // 7c2706: push edx
        pc = 0x7c2707; continue;
      case 0x7c2707:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c2707: call 0x90d130
        R.push((R.eax >>> 0)); // 7c270c: push eax
        R.push(0x9870e8); // 7c270d: push 0x9870e8
        R.push(0xae24d0); // 7c2712: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c2717: call 0x944c9f
        R.push(0x0); // 7c271c: push 0
        R.push(0xae24d0); // 7c271e: push 0xae24d0
        R.push(0x9870e0); // 7c2723: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c2728: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c272d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7c2730: mov dword ptr [0xb67a34], 0
        pc = 0x7c273a; continue;
      case 0x7c273a:
        R.ebp = (R.pop()) | 0; // 7c273a: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c273b: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7c273d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c273e: add esp, 0x200
        return R.ret(8); // 7c2744: ret 0x20
      default: throw new Error(`f_7c25b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
