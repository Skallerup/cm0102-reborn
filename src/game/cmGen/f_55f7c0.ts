// 0x55f7c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4031a0=0t, 5e42b0=1, 5e8290=9, 5eef00=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55f7c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55f7c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x55f7c0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 55f7c0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 55f7c6: push ebx
        R.push((R.ebp >>> 0)); // 55f7c7: push ebp
        R.push((R.esi >>> 0)); // 55f7c8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 55f7c9: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 55f7cb: xor ebx, ebx
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 55f7cd: or ebp, 0xffffffff
        R.eax = (R.m.u32(((R.esi + 0x12f555) | 0) >>> 0)) | 0; // 55f7d0: mov eax, dword ptr [esi + 0x12f555]
        R.push((R.edi >>> 0)); // 55f7d6: push edi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 55f7d7: cmp eax, ebx
        R.m.w16(((R.esi + 0x12f4ff) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 55f7d9: mov word ptr [esi + 0x12f4ff], bp
        R.m.w8(((R.esi + 0x12f4fe) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 55f7e0: mov byte ptr [esi + 0x12f4fe], bl
        if (!R.zf) { pc = 0x55f84f; continue; } // 55f7e6: jne 0x55f84f
        pc = 0x55f7e8; continue;
      case 0x55f7e8:
        R.sub(R.m.u32(((R.esp + 0x214) | 0) >>> 0), (R.ebx >>> 0), 32); // 55f7e8: cmp dword ptr [esp + 0x214], ebx
        if (R.zf) { pc = 0x55f84f; continue; } // 55f7ef: je 0x55f84f
        pc = 0x55f7f1; continue;
      case 0x55f7f1:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 55f7f1: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x12e99e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 55f7f3: cmp word ptr [esi + 0x12e99e], bx
        if (R.cLE) { pc = 0x55f821; continue; } // 55f7fa: jle 0x55f821
        pc = 0x55f7fc; continue;
      case 0x55f7fc:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 55f7fc: movsx eax, di
        R.edx = ((R.esi >>> 0)) | 0; // 55f7ff: mov edx, esi
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 55f801: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 55f804: shl ecx, 6
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55f807: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55f809: shl ecx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 55f80c: add edx, ecx
        R.ecx = (((R.eax + R.edx + 0x4) | 0)) | 0; // 55f80e: lea ecx, [eax + edx + 4]
        R.call(0x4031a0, { n: 0, thisEcx: true, calleeClean: false }); // 55f812: call 0x4031a0
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 55f817: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + 0x12e99e) | 0) >>> 0), 16); // 55f818: cmp di, word ptr [esi + 0x12e99e]
        if (R.cL) { pc = 0x55f7fc; continue; } // 55f81f: jl 0x55f7fc
        pc = 0x55f821; continue;
      case 0x55f821:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 55f821: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x12e9a0) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 55f823: cmp word ptr [esi + 0x12e9a0], bx
        if (R.cLE) { pc = 0x55f84f; continue; } // 55f82a: jle 0x55f84f
        pc = 0x55f82c; continue;
      case 0x55f82c:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 55f82c: movsx ecx, di
        R.eax = ((R.ecx >>> 0)) | 0; // 55f82f: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 55f831: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 55f834: add eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 55f836: lea eax, [eax + eax*2]
        R.ecx = (((R.esi + R.eax * 4 + 0xba95e) | 0)) | 0; // 55f839: lea ecx, [esi + eax*4 + 0xba95e]
        R.call(0x5eef00, { n: 0, thisEcx: true, calleeClean: false }); // 55f840: call 0x5eef00
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 55f845: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + 0x12e9a0) | 0) >>> 0), 16); // 55f846: cmp di, word ptr [esi + 0x12e9a0]
        if (R.cL) { pc = 0x55f82c; continue; } // 55f84d: jl 0x55f82c
        pc = 0x55f84f; continue;
      case 0x55f84f:
        R.eax = (R.m.u32(((0xae2910) | 0) >>> 0)) | 0; // 55f84f: mov eax, dword ptr [0xae2910]
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.ebx >>> 0)); // 55f854: mov dword ptr [0xae28fc], ebx
        R.sub((R.eax >>> 0), 0x1, 32); // 55f85a: cmp eax, 1
        R.m.w32(((0xae290c) | 0) >>> 0, (R.ebx >>> 0)); // 55f85d: mov dword ptr [0xae290c], ebx
        if (!R.cf) { pc = 0x55f8c3; continue; } // 55f863: jae 0x55f8c3
        pc = 0x55f865; continue;
      case 0x55f865:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 55f865: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 55f869: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 55f870: push ecx
        R.push((R.edx >>> 0)); // 55f871: push edx
        R.push((R.ebx >>> 0)); // 55f872: push ebx
        R.push((R.ebx >>> 0)); // 55f873: push ebx
        R.push(0x9c3734); // 55f874: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 55f879: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55f87e: add esp, 0x14
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 55f881: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 55f885: lea ecx, [esp + 0x110]
        R.push(0x85); // 55f88c: push 0x85
        R.push((R.eax >>> 0)); // 55f891: push eax
        R.push((R.ecx >>> 0)); // 55f892: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 55f893: call 0x90d130
        R.push((R.eax >>> 0)); // 55f898: push eax
        R.push(0x9870e8); // 55f899: push 0x9870e8
        R.push(0xae24d0); // 55f89e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 55f8a3: call 0x944c9f
        R.push((R.ebx >>> 0)); // 55f8a8: push ebx
        R.push(0xae24d0); // 55f8a9: push 0xae24d0
        R.push(0x9870e0); // 55f8ae: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 55f8b3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 55f8b8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 55f8bb: mov dword ptr [0xb67a34], ebx
        pc = 0x55f8d7; continue; // 55f8c1: jmp 0x55f8d7
      case 0x55f8c3:
        R.edx = (R.m.u32(((0xae2908) | 0) >>> 0)) | 0; // 55f8c3: mov edx, dword ptr [0xae2908]
        R.m.w8(((R.edx) | 0) >>> 0, 0x2); // 55f8c9: mov byte ptr [edx], 2
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55f8cc: mov eax, dword ptr [0xae290c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 55f8d1: inc eax
        R.m.w32(((0xae290c) | 0) >>> 0, (R.eax >>> 0)); // 55f8d2: mov dword ptr [0xae290c], eax
        pc = 0x55f8d7; continue;
      case 0x55f8d7:
        R.eax = (R.m.u32(((R.esi + 0x12f521) | 0) >>> 0)) | 0; // 55f8d7: mov eax, dword ptr [esi + 0x12f521]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 55f8dd: mov dword ptr [esi], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 55f8df: cmp eax, ebx
        R.m.w16(((R.esi + 0x12f4f6) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 55f8e1: mov word ptr [esi + 0x12f4f6], bx
        R.m.w16(((R.esi + 0x12f4f8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 55f8e8: mov word ptr [esi + 0x12f4f8], bx
        R.m.w16(((R.esi + 0x12e9a0) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 55f8ef: mov word ptr [esi + 0x12e9a0], bx
        R.m.w16(((R.esi + 0x12e99e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 55f8f6: mov word ptr [esi + 0x12e99e], bx
        R.m.w16(((R.esi + 0x12f52d) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 55f8fd: mov word ptr [esi + 0x12f52d], bp
        R.m.w16(((R.esi + 0x12f52f) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 55f904: mov word ptr [esi + 0x12f52f], bp
        R.m.w16(((R.esi + 0x12f531) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 55f90b: mov word ptr [esi + 0x12f531], bp
        R.m.w32(((R.esi + 0x12f545) | 0) >>> 0, (R.ebx >>> 0)); // 55f912: mov dword ptr [esi + 0x12f545], ebx
        R.m.w32(((R.esi + 0x12f509) | 0) >>> 0, (R.ebx >>> 0)); // 55f918: mov dword ptr [esi + 0x12f509], ebx
        R.m.w32(((R.esi + 0x12f50d) | 0) >>> 0, (R.ebx >>> 0)); // 55f91e: mov dword ptr [esi + 0x12f50d], ebx
        R.m.w32(((R.esi + 0x12f511) | 0) >>> 0, (R.ebx >>> 0)); // 55f924: mov dword ptr [esi + 0x12f511], ebx
        R.m.w32(((R.esi + 0x12f515) | 0) >>> 0, (R.ebx >>> 0)); // 55f92a: mov dword ptr [esi + 0x12f515], ebx
        R.m.w32(((R.esi + 0x12f519) | 0) >>> 0, (R.ebx >>> 0)); // 55f930: mov dword ptr [esi + 0x12f519], ebx
        R.m.w32(((R.esi + 0x12f51d) | 0) >>> 0, (R.ebx >>> 0)); // 55f936: mov dword ptr [esi + 0x12f51d], ebx
        R.m.w32(((R.esi + 0x12f549) | 0) >>> 0, (R.ebx >>> 0)); // 55f93c: mov dword ptr [esi + 0x12f549], ebx
        R.m.w32(((R.esi + 0x12f54d) | 0) >>> 0, (R.ebx >>> 0)); // 55f942: mov dword ptr [esi + 0x12f54d], ebx
        R.m.w16(((R.esi + 0x12f533) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 55f948: mov word ptr [esi + 0x12f533], bp
        R.m.w32(((R.esi + 0x12f551) | 0) >>> 0, (R.ebx >>> 0)); // 55f94f: mov dword ptr [esi + 0x12f551], ebx
        R.m.w32(((R.esi + 0x12f555) | 0) >>> 0, (R.ebx >>> 0)); // 55f955: mov dword ptr [esi + 0x12f555], ebx
        R.m.w32(((R.esi + 0x12f4fa) | 0) >>> 0, (R.ebx >>> 0)); // 55f95b: mov dword ptr [esi + 0x12f4fa], ebx
        if (R.zf) { pc = 0x55f972; continue; } // 55f961: je 0x55f972
        pc = 0x55f963; continue;
      case 0x55f963:
        R.push((R.eax >>> 0)); // 55f963: push eax
        R.call(0x5e42b0, { n: 1, thisEcx: false, calleeClean: false }); // 55f964: call 0x5e42b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55f969: add esp, 4
        R.m.w32(((R.esi + 0x12f521) | 0) >>> 0, (R.ebx >>> 0)); // 55f96c: mov dword ptr [esi + 0x12f521], ebx
        pc = 0x55f972; continue;
      case 0x55f972:
        R.m.w32(((R.esi + 0x12f545) | 0) >>> 0, (R.ebx >>> 0)); // 55f972: mov dword ptr [esi + 0x12f545], ebx
        R.edi = (R.pop()) | 0; // 55f978: pop edi
        R.esi = (R.pop()) | 0; // 55f979: pop esi
        R.ebp = (R.pop()) | 0; // 55f97a: pop ebp
        R.ebx = (R.pop()) | 0; // 55f97b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 55f97c: add esp, 0x200
        return R.ret(1); // 55f982: ret 4
      default: throw new Error(`f_55f7c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
