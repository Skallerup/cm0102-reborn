// 0x8984d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8982b0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8984d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8984d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8984d0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8984d0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8984d4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8984da: test eax, eax
        R.push((R.esi >>> 0)); // 8984dc: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8984dd: mov esi, ecx
        if (!R.zf) { pc = 0x898550; continue; } // 8984df: jne 0x898550
        pc = 0x8984e1; continue;
      case 0x8984e1:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 8984e1: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 8984e5: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 8984ec: push eax
        R.push((R.ecx >>> 0)); // 8984ed: push ecx
        R.push(0x0); // 8984ee: push 0
        R.push(0x0); // 8984f0: push 0
        R.push(0xa8b908); // 8984f2: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8984f7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8984fc: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 8984ff: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 898503: lea eax, [esp + 0x104]
        R.push(0x79d); // 89850a: push 0x79d
        R.push((R.edx >>> 0)); // 89850f: push edx
        R.push((R.eax >>> 0)); // 898510: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 898511: call 0x90d130
        R.push((R.eax >>> 0)); // 898516: push eax
        R.push(0x9870e8); // 898517: push 0x9870e8
        R.push(0xae24d0); // 89851c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 898521: call 0x944c9f
        R.push(0x0); // 898526: push 0
        R.push(0xae24d0); // 898528: push 0xae24d0
        R.push(0x9870e0); // 89852d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 898532: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 898537: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 89853a: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 898544: xor eax, eax
        R.esi = (R.pop()) | 0; // 898546: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 898547: add esp, 0x200
        return R.ret(3); // 89854d: ret 0xc
      case 0x898550:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 898550: mov ecx, dword ptr [esp + 0x210]
        R.push((R.ecx >>> 0)); // 898557: push ecx
        R.push((R.eax >>> 0)); // 898558: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 898559: mov ecx, esi
        R.call(0x8982b0, { n: 2, thisEcx: false, calleeClean: true }); // 89855b: call 0x8982b0
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 898560: cmp eax, -1
        if (!R.zf) { pc = 0x898571; continue; } // 898563: jne 0x898571
        pc = 0x898565; continue;
      case 0x898565:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 898565: xor eax, eax
        R.esi = (R.pop()) | 0; // 898567: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 898568: add esp, 0x200
        return R.ret(3); // 89856e: ret 0xc
      case 0x898571:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0x605) | 0) >>> 0), 32); // 898571: cmp eax, dword ptr [esi + 0x605]
        if (R.cL) { pc = 0x898585; continue; } // 898577: jl 0x898585
        pc = 0x898579; continue;
      case 0x898579:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 898579: xor eax, eax
        R.esi = (R.pop()) | 0; // 89857b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 89857c: add esp, 0x200
        return R.ret(3); // 898582: ret 0xc
      case 0x898585:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 898585: lea edx, [eax + eax*8]
        R.push((R.edi >>> 0)); // 898588: push edi
        R.edi = (R.m.u32(((R.esi + 0x601) | 0) >>> 0)) | 0; // 898589: mov edi, dword ptr [esi + 0x601]
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 89858f: mov esi, dword ptr [esp + 0x210]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 898596: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 898599: add edx, eax
        R.ecx = (0x24) | 0; // 89859b: mov ecx, 0x24
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 8985a0: add edi, edx
        R.eax = (0x1) | 0; // 8985a2: mov eax, 1
        R.str('rep movsd'); // 8985a7: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsb'); // 8985a9: movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 8985aa: pop edi
        R.esi = (R.pop()) | 0; // 8985ab: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8985ac: add esp, 0x200
        return R.ret(3); // 8985b2: ret 0xc
      default: throw new Error(`f_8984d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
