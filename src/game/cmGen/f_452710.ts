// 0x452710 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 452fe0=1, 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_452710(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x452710;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x452710:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 452710: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 452714: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 45271a: test eax, eax
        R.push((R.esi >>> 0)); // 45271c: push esi
        R.push((R.edi >>> 0)); // 45271d: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 45271e: mov esi, ecx
        if (!R.zf) { pc = 0x452792; continue; } // 452720: jne 0x452792
        pc = 0x452722; continue;
      case 0x452722:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 452722: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 452726: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 45272d: push eax
        R.push((R.ecx >>> 0)); // 45272e: push ecx
        R.push(0x0); // 45272f: push 0
        R.push(0x0); // 452731: push 0
        R.push(0x98b6a0); // 452733: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 452738: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 45273d: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 452740: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 452744: lea eax, [esp + 0x108]
        R.push(0x1680); // 45274b: push 0x1680
        R.push((R.edx >>> 0)); // 452750: push edx
        R.push((R.eax >>> 0)); // 452751: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 452752: call 0x90d130
        R.push((R.eax >>> 0)); // 452757: push eax
        R.push(0x9870e8); // 452758: push 0x9870e8
        R.push(0xae24d0); // 45275d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 452762: call 0x944c9f
        R.push(0x0); // 452767: push 0
        R.push(0xae24d0); // 452769: push 0xae24d0
        R.push(0x9870e0); // 45276e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 452773: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 452778: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 45277b: mov dword ptr [0xb67a34], 0
        pc = 0x452785; continue;
      case 0x452785:
        R.edi = (R.pop()) | 0; // 452785: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 452786: xor eax, eax
        R.esi = (R.pop()) | 0; // 452788: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 452789: add esp, 0x200
        return R.ret(2); // 45278f: ret 8
      case 0x452792:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 452792: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 452794: mov edx, dword ptr [esi + 0x1c]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 452797: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 45279a: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 45279d: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 45279f: sub ecx, eax
        R.eax = (R.m.u32(((R.edx + R.ecx * 2) | 0) >>> 0)) | 0; // 4527a1: mov eax, dword ptr [edx + ecx*2]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4527a4: cmp eax, -1
        R.edi = (((R.edx + R.ecx * 2) | 0)) | 0; // 4527a7: lea edi, [edx + ecx*2]
        if (!R.zf) { pc = 0x45289b; continue; } // 4527aa: jne 0x45289b
        pc = 0x4527b0; continue;
      case 0x4527b0:
        R.eax = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 4527b0: mov eax, dword ptr [esp + 0x210]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4527b7: test eax, eax
        if (R.zf) { pc = 0x45289b; continue; } // 4527b9: je 0x45289b
        pc = 0x4527bf; continue;
      case 0x4527bf:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4527bf: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4527c2: mov ecx, dword ptr [esi + 0xc]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4527c5: cmp ecx, eax
        if (!R.zf) { pc = 0x45286d; continue; } // 4527c7: jne 0x45286d
        pc = 0x4527cd; continue;
      case 0x4527cd:
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 4527cd: add eax, 0x32
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4527d0: mov dword ptr [esi + 8], eax
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 4527d3: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4527d6: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4527d9: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 4527dc: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 4527df: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4527e2: mov ecx, dword ptr [esi + 4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 4527e5: lea eax, [eax + edx*2]
        R.push((R.eax >>> 0)); // 4527e8: push eax
        R.push((R.ecx >>> 0)); // 4527e9: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 4527ea: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4527ef: add esp, 8
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4527f2: mov dword ptr [esi + 4], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4527f5: test eax, eax
        if (!R.zf) { pc = 0x45286d; continue; } // 4527f7: jne 0x45286d
        pc = 0x4527f9; continue;
      case 0x4527f9:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 4527f9: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 452800: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 452804: push edx
        R.push((R.eax >>> 0)); // 452805: push eax
        R.push(0x0); // 452806: push 0
        R.push(0x0); // 452808: push 0
        R.push(0x98b6a0); // 45280a: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 45280f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 452814: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 452817: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 45281e: lea edx, [esp + 8]
        R.push(0x1694); // 452822: push 0x1694
        R.push((R.ecx >>> 0)); // 452827: push ecx
        R.push((R.edx >>> 0)); // 452828: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 452829: call 0x90d130
        R.push((R.eax >>> 0)); // 45282e: push eax
        R.push(0x9870e8); // 45282f: push 0x9870e8
        R.push(0xae24d0); // 452834: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 452839: call 0x944c9f
        R.push(0x0); // 45283e: push 0
        R.push(0xae24d0); // 452840: push 0xae24d0
        R.push(0x9870e0); // 452845: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 45284a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 45284f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 452852: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 45285c: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 452861: call 0x5a8f60
        R.push(0xffffffff); // 452866: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 452868: call 0x945934
        pc = 0x45286d; continue;
      case 0x45286d:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 45286d: mov eax, dword ptr [esi + 0xc]
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 452870: mov dword ptr [edi], eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 452872: mov eax, dword ptr [esi + 0xc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 452875: inc eax
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 452876: mov dword ptr [esi + 0xc], eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 452879: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 45287b: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 45287e: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 452881: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 452884: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 452887: lea edx, [ecx + ecx*2]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 45288a: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 45288d: mov edx, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 452890: add eax, edx
        R.push((R.eax >>> 0)); // 452892: push eax
        R.call(0x452fe0, { n: 1, thisEcx: false, calleeClean: false }); // 452893: call 0x452fe0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 452898: add esp, 4
        pc = 0x45289b; continue;
      case 0x45289b:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 45289b: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 45289d: cmp eax, -1
        if (R.cLE) { pc = 0x452785; continue; } // 4528a0: jle 0x452785
        pc = 0x4528a6; continue;
      case 0x4528a6:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 4528a6: lea ecx, [eax + eax*2]
        R.edi = (R.pop()) | 0; // 4528a9: pop edi
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4528aa: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4528ad: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 4528b0: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 4528b3: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4528b6: mov ecx, dword ptr [esi + 4]
        R.esi = (R.pop()) | 0; // 4528b9: pop esi
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 4528ba: lea eax, [eax + edx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4528bd: add eax, ecx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4528bf: add esp, 0x200
        return R.ret(2); // 4528c5: ret 8
      default: throw new Error(`f_452710: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
