// 0x92b8b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afbd0=3, 4afd80=2, 53b900=1, 5e8290=9, 6699d0=1, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92b8b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92b8b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92b8b0:
        R.eax = (0x11a4) | 0; // 92b8b0: mov eax, 0x11a4
        R.esp = (R.esp - R.eax) | 0; // 92b8b5: call 0x945610
        R.push((R.ebx >>> 0)); // 92b8ba: push ebx
        R.push((R.ebp >>> 0)); // 92b8bb: push ebp
        R.push((R.esi >>> 0)); // 92b8bc: push esi
        R.push((R.edi >>> 0)); // 92b8bd: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 92b8be: mov edi, ecx
        R.push(0xc); // 92b8c0: push 0xc
        R.m.w16(((R.edi + 0x3e) | 0) >>> 0, 0x2); // 92b8c2: mov word ptr [edi + 0x3e], 2
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 92b8c8: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 92b8cd: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92b8cf: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92b8d2: cmp eax, ebx
        R.m.w32(((R.edi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 92b8d4: mov dword ptr [edi + 0xa7], eax
        if (!R.zf) { pc = 0x92b946; continue; } // 92b8da: jne 0x92b946
        pc = 0x92b8dc; continue;
      case 0x92b8dc:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 92b8dc: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92b8e0: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 92b8e7: push eax
        R.push((R.ecx >>> 0)); // 92b8e8: push ecx
        R.push((R.ebx >>> 0)); // 92b8e9: push ebx
        R.push((R.ebx >>> 0)); // 92b8ea: push ebx
        R.push(0xad5848); // 92b8eb: push 0xad5848
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92b8f0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92b8f5: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92b8f8: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 92b8fc: lea eax, [esp + 0x114]
        R.push(0xc6); // 92b903: push 0xc6
        R.push((R.edx >>> 0)); // 92b908: push edx
        R.push((R.eax >>> 0)); // 92b909: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92b90a: call 0x90d130
        R.push((R.eax >>> 0)); // 92b90f: push eax
        R.push(0x9870e8); // 92b910: push 0x9870e8
        R.push(0xae24d0); // 92b915: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92b91a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 92b91f: push ebx
        R.push(0xae24d0); // 92b920: push 0xae24d0
        R.push(0x9870e0); // 92b925: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92b92a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92b92f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 92b932: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 92b938: or eax, 0xffffffff
        R.edi = (R.pop()) | 0; // 92b93b: pop edi
        R.esi = (R.pop()) | 0; // 92b93c: pop esi
        R.ebp = (R.pop()) | 0; // 92b93d: pop ebp
        R.ebx = (R.pop()) | 0; // 92b93e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x11a4, 32)) | 0; // 92b93f: add esp, 0x11a4
        return R.ret(0); // 92b945: ret 
      case 0x92b946:
        R.ecx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 92b946: mov ecx, dword ptr [0x9cfa10]
        R.edx = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 92b94c: mov edx, dword ptr [0xae23a4]
        R.eax = ((R.ecx >>> 0)) | 0; // 92b952: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 92b954: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 92b957: add eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 92b959: lea ecx, [eax + eax*2]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92b95c: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92b95f: push eax
        R.call(0x6699d0, { n: 1, thisEcx: false, calleeClean: false }); // 92b960: call 0x6699d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92b965: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92b968: test eax, eax
        if (!R.zf) { pc = 0x92bbd5; continue; } // 92b96a: jne 0x92bbd5
        pc = 0x92b970; continue;
      case 0x92b970:
        R.sub(R.m.u16(((R.edi + 0x40) | 0) >>> 0), 0x7d1, 16); // 92b970: cmp word ptr [edi + 0x40], 0x7d1
        if (R.zf) { pc = 0x92bbd5; continue; } // 92b976: je 0x92bbd5
        pc = 0x92b97c; continue;
      case 0x92b97c:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 92b97c: mov eax, dword ptr [0xae235c]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 92b981: mov esi, dword ptr [0xae23b4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92b987: cmp eax, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 92b989: mov dword ptr [esp + 0x10], ebx
        if (R.cLE) { pc = 0x92b9ef; continue; } // 92b98d: jle 0x92b9ef
        pc = 0x92b98f; continue;
      case 0x92b98f:
        R.ebp = (((R.esp + 0x214) | 0)) | 0; // 92b98f: lea ebp, [esp + 0x214]
        pc = 0x92b996; continue;
      case 0x92b996:
        R.push((R.esi >>> 0)); // 92b996: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 92b997: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92b99c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92b99f: test eax, eax
        if (!R.zf) { pc = 0x92b9e7; continue; } // 92b9a1: jne 0x92b9e7
        pc = 0x92b9a3; continue;
      case 0x92b9a3:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x1388, 16); // 92b9a3: cmp word ptr [esi + 0x80], 0x1388
        if (R.cLE) { pc = 0x92b9ce; continue; } // 92b9ac: jle 0x92b9ce
        pc = 0x92b9ae; continue;
      case 0x92b9ae:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 92b9ae: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92b9b1: test eax, eax
        if (R.zf) { pc = 0x92b9ce; continue; } // 92b9b3: je 0x92b9ce
        pc = 0x92b9b5; continue;
      case 0x92b9b5:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 92b9b5: mov eax, dword ptr [eax + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92b9b8: test eax, eax
        if (R.zf) { pc = 0x92b9ce; continue; } // 92b9ba: je 0x92b9ce
        pc = 0x92b9bc; continue;
      case 0x92b9bc:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92b9bc: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 92b9be: mov eax, dword ptr [0x9cfa10]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 92b9c3: cmp ecx, eax
        if (!R.zf) { pc = 0x92b9ce; continue; } // 92b9c5: jne 0x92b9ce
        pc = 0x92b9c7; continue;
      case 0x92b9c7:
        R.m.w32(((R.ebp) | 0) >>> 0, (R.esi >>> 0)); // 92b9c7: mov dword ptr [ebp], esi
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 92b9ca: inc ebx
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 92b9cb: add ebp, 4
        pc = 0x92b9ce; continue;
      case 0x92b9ce:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 92b9ce: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 92b9d2: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 92b9d8: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 92b9d9: add esi, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 92b9df: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 92b9e1: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x92b996; continue; } // 92b9e5: jl 0x92b996
        pc = 0x92b9e7; continue;
      case 0x92b9e7:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 92b9e7: test ebx, ebx
        if (!R.zf) { pc = 0x92bbac; continue; } // 92b9e9: jne 0x92bbac
        pc = 0x92b9ef; continue;
      case 0x92b9ef:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 92b9ef: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 92b9f6: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 92b9fa: push edx
        R.push((R.eax >>> 0)); // 92b9fb: push eax
        R.push((R.ebx >>> 0)); // 92b9fc: push ebx
        R.push((R.ebx >>> 0)); // 92b9fd: push ebx
        R.push(0xad5848); // 92b9fe: push 0xad5848
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92ba03: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92ba08: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92ba0b: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92ba12: lea edx, [esp + 0x14]
        R.push(0xea); // 92ba16: push 0xea
        R.push((R.ecx >>> 0)); // 92ba1b: push ecx
        R.push((R.edx >>> 0)); // 92ba1c: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92ba1d: call 0x90d130
        R.push((R.eax >>> 0)); // 92ba22: push eax
        R.push(0x9870e8); // 92ba23: push 0x9870e8
        R.push(0xae24d0); // 92ba28: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92ba2d: call 0x944c9f
        R.push((R.ebx >>> 0)); // 92ba32: push ebx
        R.push(0xae24d0); // 92ba33: push 0xae24d0
        R.push(0x9870e0); // 92ba38: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 92ba3d: call 0x5e8290
        R.eax = (R.m.u32(((0x9cf6e8) | 0) >>> 0)) | 0; // 92ba42: mov eax, dword ptr [0x9cf6e8]
        R.esi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 92ba47: mov esi, dword ptr [0xae23d0]
        R.push((R.ebx >>> 0)); // 92ba4d: push ebx
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 92ba4e: mov dword ptr [0xb67a34], ebx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 92ba54: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 92ba57: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 92ba5a: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ba5d: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 92ba5f: add ecx, esi
        R.push((R.ecx >>> 0)); // 92ba61: push ecx
        R.call(0x4afd80, { n: 11, thisEcx: false, calleeClean: false }); // 92ba62: call 0x4afd80
        R.edx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 92ba67: mov edx, dword ptr [edi + 0xa7]
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 92ba6d: add esp, 0x2c
        R.m.w32(((R.edx + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 92ba70: mov dword ptr [edx + 6], eax
        pc = 0x92ba73; continue;
      case 0x92ba73:
        R.ecx = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 92ba73: mov ecx, dword ptr [0x9cfa1c]
        R.eax = ((R.ecx >>> 0)) | 0; // 92ba79: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 92ba7b: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 92ba7e: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 92ba80: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 92ba83: mov eax, dword ptr [0xae23a4]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ba88: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92ba8b: push ecx
        R.call(0x6699d0, { n: 1, thisEcx: false, calleeClean: false }); // 92ba8c: call 0x6699d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92ba91: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92ba94: test eax, eax
        if (!R.zf) { pc = 0x92bc67; continue; } // 92ba96: jne 0x92bc67
        pc = 0x92ba9c; continue;
      case 0x92ba9c:
        R.sub(R.m.u16(((R.edi + 0x40) | 0) >>> 0), 0x7d1, 16); // 92ba9c: cmp word ptr [edi + 0x40], 0x7d1
        if (R.zf) { pc = 0x92bc67; continue; } // 92baa2: je 0x92bc67
        pc = 0x92baa8; continue;
      case 0x92baa8:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 92baa8: mov eax, dword ptr [0xae235c]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 92baad: mov esi, dword ptr [0xae23b4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92bab3: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 92bab5: mov dword ptr [esp + 0x10], ebx
        if (R.cLE) { pc = 0x92bb1b; continue; } // 92bab9: jle 0x92bb1b
        pc = 0x92babb; continue;
      case 0x92babb:
        R.ebp = (((R.esp + 0x214) | 0)) | 0; // 92babb: lea ebp, [esp + 0x214]
        pc = 0x92bac2; continue;
      case 0x92bac2:
        R.push((R.esi >>> 0)); // 92bac2: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 92bac3: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92bac8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92bacb: test eax, eax
        if (!R.zf) { pc = 0x92bb13; continue; } // 92bacd: jne 0x92bb13
        pc = 0x92bacf; continue;
      case 0x92bacf:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x1388, 16); // 92bacf: cmp word ptr [esi + 0x80], 0x1388
        if (R.cLE) { pc = 0x92bafa; continue; } // 92bad8: jle 0x92bafa
        pc = 0x92bada; continue;
      case 0x92bada:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 92bada: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92badd: test eax, eax
        if (R.zf) { pc = 0x92bafa; continue; } // 92badf: je 0x92bafa
        pc = 0x92bae1; continue;
      case 0x92bae1:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 92bae1: mov eax, dword ptr [eax + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92bae4: test eax, eax
        if (R.zf) { pc = 0x92bafa; continue; } // 92bae6: je 0x92bafa
        pc = 0x92bae8; continue;
      case 0x92bae8:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92bae8: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 92baea: mov eax, dword ptr [0x9cfa1c]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 92baef: cmp edx, eax
        if (!R.zf) { pc = 0x92bafa; continue; } // 92baf1: jne 0x92bafa
        pc = 0x92baf3; continue;
      case 0x92baf3:
        R.m.w32(((R.ebp) | 0) >>> 0, (R.esi >>> 0)); // 92baf3: mov dword ptr [ebp], esi
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 92baf6: inc ebx
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 92baf7: add ebp, 4
        pc = 0x92bafa; continue;
      case 0x92bafa:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 92bafa: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 92bafe: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 92bb04: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 92bb05: add esi, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 92bb0b: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 92bb0d: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x92bac2; continue; } // 92bb11: jl 0x92bac2
        pc = 0x92bb13; continue;
      case 0x92bb13:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 92bb13: test ebx, ebx
        if (!R.zf) { pc = 0x92bc3f; continue; } // 92bb15: jne 0x92bc3f
        pc = 0x92bb1b; continue;
      case 0x92bb1b:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 92bb1b: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 92bb22: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 92bb26: push eax
        R.push((R.ecx >>> 0)); // 92bb27: push ecx
        R.push(0x0); // 92bb28: push 0
        R.push(0x0); // 92bb2a: push 0
        R.push(0xad5848); // 92bb2c: push 0xad5848
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92bb31: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92bb36: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 92bb39: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 92bb40: lea eax, [esp + 0x14]
        R.push(0x12a); // 92bb44: push 0x12a
        R.push((R.edx >>> 0)); // 92bb49: push edx
        R.push((R.eax >>> 0)); // 92bb4a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92bb4b: call 0x90d130
        R.push((R.eax >>> 0)); // 92bb50: push eax
        R.push(0x9870e8); // 92bb51: push 0x9870e8
        R.push(0xae24d0); // 92bb56: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92bb5b: call 0x944c9f
        R.push(0x0); // 92bb60: push 0
        R.push(0xae24d0); // 92bb62: push 0xae24d0
        R.push(0x9870e0); // 92bb67: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 92bb6c: call 0x5e8290
        R.eax = (R.m.u32(((0x9cf63c) | 0) >>> 0)) | 0; // 92bb71: mov eax, dword ptr [0x9cf63c]
        R.esi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 92bb76: mov esi, dword ptr [0xae23d0]
        R.push(0x0); // 92bb7c: push 0
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 92bb7e: mov dword ptr [0xb67a34], 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 92bb88: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 92bb8b: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 92bb8e: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92bb91: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 92bb93: add ecx, esi
        R.push((R.ecx >>> 0)); // 92bb95: push ecx
        R.call(0x4afd80, { n: 11, thisEcx: false, calleeClean: false }); // 92bb96: call 0x4afd80
        R.edx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 92bb9b: mov edx, dword ptr [edi + 0xa7]
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 92bba1: add esp, 0x2c
        R.m.w32(((R.edx + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 92bba4: mov dword ptr [edx + 6], eax
        pc = 0x92bd66; continue; // 92bba7: jmp 0x92bd66
      case 0x92bbac:
        R.push(0x1); // 92bbac: push 1
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 92bbae: lea eax, [esp + 0x218]
        R.push((R.ebx >>> 0)); // 92bbb5: push ebx
        R.push((R.eax >>> 0)); // 92bbb6: push eax
        R.call(0x4afbd0, { n: 3, thisEcx: false, calleeClean: false }); // 92bbb7: call 0x4afbd0
        R.ecx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 92bbbc: mov ecx, dword ptr [edi + 0xa7]
        R.edx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 92bbc2: mov edx, dword ptr [esp + 0x220]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 92bbc9: add esp, 0xc
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 92bbcc: xor ebx, ebx
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 92bbce: mov dword ptr [ecx], edx
        pc = 0x92ba73; continue; // 92bbd0: jmp 0x92ba73
      case 0x92bbd5:
        R.eax = (R.m.u32(((0x9cf6e8) | 0) >>> 0)) | 0; // 92bbd5: mov eax, dword ptr [0x9cf6e8]
        R.ebp = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 92bbda: mov ebp, dword ptr [0xae23d0]
        R.push((R.ebx >>> 0)); // 92bbe0: push ebx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 92bbe1: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 92bbe4: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 92bbe7: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92bbea: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 92bbec: add ecx, ebp
        R.push((R.ecx >>> 0)); // 92bbee: push ecx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 92bbef: call 0x4afd80
        R.edx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 92bbf4: mov edx, dword ptr [edi + 0xa7]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 92bbfa: add esp, 8
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 92bbfd: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 92bbff: mov eax, dword ptr [edi + 0xa7]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebx >>> 0), 32); // 92bc05: cmp dword ptr [eax], ebx
        if (!R.zf) { pc = 0x92ba73; continue; } // 92bc07: jne 0x92ba73
        pc = 0x92bc0d; continue;
      case 0x92bc0d:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92bc0d: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92bc14: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 92bc18: push ecx
        R.push((R.edx >>> 0)); // 92bc19: push edx
        R.push((R.ebx >>> 0)); // 92bc1a: push ebx
        R.push((R.ebx >>> 0)); // 92bc1b: push ebx
        R.push(0xad5848); // 92bc1c: push 0xad5848
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92bc21: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92bc26: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 92bc29: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 92bc30: lea ecx, [esp + 0x14]
        R.push(0xd1); // 92bc34: push 0xd1
        R.push((R.eax >>> 0)); // 92bc39: push eax
        pc = 0x92bccc; continue; // 92bc3a: jmp 0x92bccc
      case 0x92bc3f:
        R.push(0x1); // 92bc3f: push 1
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 92bc41: lea eax, [esp + 0x218]
        R.push((R.ebx >>> 0)); // 92bc48: push ebx
        R.push((R.eax >>> 0)); // 92bc49: push eax
        R.call(0x4afbd0, { n: 3, thisEcx: false, calleeClean: false }); // 92bc4a: call 0x4afbd0
        R.ecx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 92bc4f: mov ecx, dword ptr [edi + 0xa7]
        R.edx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 92bc55: mov edx, dword ptr [esp + 0x220]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 92bc5c: add esp, 0xc
        R.m.w32(((R.ecx + 0x6) | 0) >>> 0, (R.edx >>> 0)); // 92bc5f: mov dword ptr [ecx + 6], edx
        pc = 0x92bd66; continue; // 92bc62: jmp 0x92bd66
      case 0x92bc67:
        R.eax = (R.m.u32(((0x9cf63c) | 0) >>> 0)) | 0; // 92bc67: mov eax, dword ptr [0x9cf63c]
        R.ebp = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 92bc6c: mov ebp, dword ptr [0xae23d0]
        R.push((R.ebx >>> 0)); // 92bc72: push ebx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 92bc73: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 92bc76: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 92bc79: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92bc7c: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 92bc7e: add ecx, ebp
        R.push((R.ecx >>> 0)); // 92bc80: push ecx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 92bc81: call 0x4afd80
        R.edx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 92bc86: mov edx, dword ptr [edi + 0xa7]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 92bc8c: add esp, 8
        R.m.w32(((R.edx + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 92bc8f: mov dword ptr [edx + 6], eax
        R.eax = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 92bc92: mov eax, dword ptr [edi + 0xa7]
        R.eax = (R.m.u32(((R.eax + 0x6) | 0) >>> 0)) | 0; // 92bc98: mov eax, dword ptr [eax + 6]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92bc9b: cmp eax, ebx
        if (!R.zf) { pc = 0x92bd08; continue; } // 92bc9d: jne 0x92bd08
        pc = 0x92bc9f; continue;
      case 0x92bc9f:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92bc9f: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92bca6: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 92bcaa: push ecx
        R.push((R.edx >>> 0)); // 92bcab: push edx
        R.push((R.ebx >>> 0)); // 92bcac: push ebx
        R.push((R.ebx >>> 0)); // 92bcad: push ebx
        R.push(0xad5848); // 92bcae: push 0xad5848
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92bcb3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92bcb8: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 92bcbb: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 92bcc2: lea ecx, [esp + 0x14]
        R.push(0xff); // 92bcc6: push 0xff
        R.push((R.eax >>> 0)); // 92bccb: push eax
        pc = 0x92bccc; continue;
      case 0x92bccc:
        R.push((R.ecx >>> 0)); // 92bccc: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92bccd: call 0x90d130
        R.push((R.eax >>> 0)); // 92bcd2: push eax
        R.push(0x9870e8); // 92bcd3: push 0x9870e8
        R.push(0xae24d0); // 92bcd8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92bcdd: call 0x944c9f
        R.push((R.ebx >>> 0)); // 92bce2: push ebx
        R.push(0xae24d0); // 92bce3: push 0xae24d0
        R.push(0x9870e0); // 92bce8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92bced: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92bcf2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 92bcf5: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92bcfb: xor eax, eax
        R.edi = (R.pop()) | 0; // 92bcfd: pop edi
        R.esi = (R.pop()) | 0; // 92bcfe: pop esi
        R.ebp = (R.pop()) | 0; // 92bcff: pop ebp
        R.ebx = (R.pop()) | 0; // 92bd00: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x11a4, 32)) | 0; // 92bd01: add esp, 0x11a4
        return R.ret(0); // 92bd07: ret 
      case 0x92bd08:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 92bd08: mov eax, dword ptr [eax + 0x53]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92bd0b: cmp eax, ebx
        if (R.zf) { pc = 0x92bd66; continue; } // 92bd0d: je 0x92bd66
        pc = 0x92bd0f; continue;
      case 0x92bd0f:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 92bd0f: mov eax, dword ptr [eax + 0x71]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92bd12: cmp eax, ebx
        if (R.zf) { pc = 0x92bd66; continue; } // 92bd14: je 0x92bd66
        pc = 0x92bd16; continue;
      case 0x92bd16:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92bd16: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 92bd18: mov eax, dword ptr [0x9cfa1c]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 92bd1d: cmp edx, eax
        if (!R.zf) { pc = 0x92bd66; continue; } // 92bd1f: jne 0x92bd66
        pc = 0x92bd21; continue;
      case 0x92bd21:
        R.eax = (R.m.u32(((0x9cf63c) | 0) >>> 0)) | 0; // 92bd21: mov eax, dword ptr [0x9cf63c]
        R.push(0x1); // 92bd26: push 1
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 92bd28: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 92bd2b: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 92bd2e: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92bd31: sub ecx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 92bd33: mov eax, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92bd38: add ecx, eax
        R.push((R.ecx >>> 0)); // 92bd3a: push ecx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 92bd3b: call 0x4afd80
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 92bd40: mov ecx, dword ptr [eax + 0x53]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 92bd43: add esp, 8
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 92bd46: cmp ecx, ebx
        if (R.zf) { pc = 0x92bd66; continue; } // 92bd48: je 0x92bd66
        pc = 0x92bd4a; continue;
      case 0x92bd4a:
        R.ecx = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 92bd4a: mov ecx, dword ptr [ecx + 0x71]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 92bd4d: cmp ecx, ebx
        if (R.zf) { pc = 0x92bd66; continue; } // 92bd4f: je 0x92bd66
        pc = 0x92bd51; continue;
      case 0x92bd51:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 92bd51: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 92bd53: mov ecx, dword ptr [0x9cfa1c]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 92bd59: cmp edx, ecx
        if (!R.zf) { pc = 0x92bd66; continue; } // 92bd5b: jne 0x92bd66
        pc = 0x92bd5d; continue;
      case 0x92bd5d:
        R.ecx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 92bd5d: mov ecx, dword ptr [edi + 0xa7]
        R.m.w32(((R.ecx + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 92bd63: mov dword ptr [ecx + 6], eax
        pc = 0x92bd66; continue;
      case 0x92bd66:
        R.edx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 92bd66: mov edx, dword ptr [edi + 0xa7]
        R.m.w8(((R.edx + 0x4) | 0) >>> 0, 0x0); // 92bd6c: mov byte ptr [edx + 4], 0
        R.eax = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 92bd70: mov eax, dword ptr [edi + 0xa7]
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x0); // 92bd76: mov byte ptr [eax + 5], 0
        R.ecx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 92bd7a: mov ecx, dword ptr [edi + 0xa7]
        R.eax = (0x1) | 0; // 92bd80: mov eax, 1
        R.m.w8(((R.ecx + 0xa) | 0) >>> 0, 0x0); // 92bd85: mov byte ptr [ecx + 0xa], 0
        R.edx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 92bd89: mov edx, dword ptr [edi + 0xa7]
        R.edi = (R.pop()) | 0; // 92bd8f: pop edi
        R.esi = (R.pop()) | 0; // 92bd90: pop esi
        R.ebp = (R.pop()) | 0; // 92bd91: pop ebp
        R.m.w8(((R.edx + 0xb) | 0) >>> 0, 0x0); // 92bd92: mov byte ptr [edx + 0xb], 0
        R.ebx = (R.pop()) | 0; // 92bd96: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x11a4, 32)) | 0; // 92bd97: add esp, 0x11a4
        return R.ret(0); // 92bd9d: ret 
      default: throw new Error(`f_92b8b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
