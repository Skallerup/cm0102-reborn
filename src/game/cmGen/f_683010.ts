// 0x683010 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48ea40=2tc, 5987c0=1tc, 5a0590=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_683010(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x683010;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x683010:
        R.eax = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 683010: mov eax, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 683015: push ebx
        R.push((R.esi >>> 0)); // 683016: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 683017: mov esi, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 683019: test eax, eax
        if (R.zf) { pc = 0x6830a1; continue; } // 68301b: je 0x6830a1
        pc = 0x683021; continue;
      case 0x683021:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 683021: xor ebx, ebx
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 683023: cmp word ptr [esi + 0x3e], bx
        if (R.cLE) { pc = 0x6830a1; continue; } // 683027: jle 0x6830a1
        pc = 0x683029; continue;
      case 0x683029:
        R.push((R.ebp >>> 0)); // 683029: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68302a: mov ebp, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 68302e: push edi
        pc = 0x68302f; continue;
      case 0x68302f:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68302f: mov ecx, dword ptr [esp + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 683033: test ecx, ecx
        if (R.zf) { pc = 0x683057; continue; } // 683035: je 0x683057
        pc = 0x683037; continue;
      case 0x683037:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 683037: movsx eax, bx
        R.edx = (((R.eax * 8) | 0)) | 0; // 68303a: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 683041: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 683043: lea edx, [eax + edx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 683046: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 683049: mov edx, dword ptr [esi + 0xb1]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 68304f: mov eax, dword ptr [eax + edx]
        R.sub(R.m.u32(((R.eax + 0x5b) | 0) >>> 0), (R.ecx >>> 0), 32); // 683052: cmp dword ptr [eax + 0x5b], ecx
        if (!R.zf) { pc = 0x683098; continue; } // 683055: jne 0x683098
        pc = 0x683057; continue;
      case 0x683057:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 683057: movsx eax, bx
        R.push((R.ebp >>> 0)); // 68305a: push ebp
        R.ecx = (((R.eax * 8) | 0)) | 0; // 68305b: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 683062: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 683064: lea edx, [eax + ecx*4]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 683067: lea edi, [eax + edx*2]
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 68306a: mov eax, dword ptr [esi + 0xb1]
        R.ecx = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 683070: mov ecx, dword ptr [edi + eax]
        R.push((R.ecx >>> 0)); // 683073: push ecx
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 683074: mov ecx, dword ptr [0xae2a38]
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 68307a: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 68307f: mov ecx, eax
        R.call(0x5987c0, { n: 1, thisEcx: true, calleeClean: true }); // 683081: call 0x5987c0
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 683086: mov edx, dword ptr [esi + 0xb1]
        R.push((R.ebp >>> 0)); // 68308c: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 68308d: mov ecx, esi
        R.eax = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 68308f: mov eax, dword ptr [edi + edx]
        R.push((R.eax >>> 0)); // 683092: push eax
        R.call(0x48ea40, { n: 2, thisEcx: true, calleeClean: true }); // 683093: call 0x48ea40
        pc = 0x683098; continue;
      case 0x683098:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 683098: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 683099: cmp bx, word ptr [esi + 0x3e]
        if (R.cL) { pc = 0x68302f; continue; } // 68309d: jl 0x68302f
        pc = 0x68309f; continue;
      case 0x68309f:
        R.edi = (R.pop()) | 0; // 68309f: pop edi
        R.ebp = (R.pop()) | 0; // 6830a0: pop ebp
        pc = 0x6830a1; continue;
      case 0x6830a1:
        R.esi = (R.pop()) | 0; // 6830a1: pop esi
        R.ebx = (R.pop()) | 0; // 6830a2: pop ebx
        return R.ret(2); // 6830a3: ret 8
      default: throw new Error(`f_683010: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
