// 0x7f9690 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d080=0t, 68d0d0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7f9690(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7f9690;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7f9690:
        R.push((R.ecx >>> 0)); // 7f9690: push ecx
        R.push((R.ebx >>> 0)); // 7f9691: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7f9692: mov ebx, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 7f9696: push esi
        R.push((R.edi >>> 0)); // 7f9697: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7f9698: xor edi, edi
        R.esi = ((R.ecx >>> 0)) | 0; // 7f969a: mov esi, ecx
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 7f969c: cmp ebx, edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 7f969e: mov dword ptr [esp + 0xc], edi
        if (R.zf) { pc = 0x7f96ab; continue; } // 7f96a2: je 0x7f96ab
        pc = 0x7f96a4; continue;
      case 0x7f96a4:
        R.ecx = ((R.ebx >>> 0)) | 0; // 7f96a4: mov ecx, ebx
        R.call(0x68d080, { n: 0, thisEcx: true, calleeClean: false }); // 7f96a6: call 0x68d080
        pc = 0x7f96ab; continue;
      case 0x7f96ab:
        R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), (R.edi >>> 0), 32); // 7f96ab: cmp dword ptr [esp + 0x14], edi
        if (!R.zf) { pc = 0x7f96ba; continue; } // 7f96af: jne 0x7f96ba
        pc = 0x7f96b1; continue;
      case 0x7f96b1:
        R.edi = (R.pop()) | 0; // 7f96b1: pop edi
        R.esi = (R.pop()) | 0; // 7f96b2: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7f96b3: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7f96b5: pop ebx
        R.ecx = (R.pop()) | 0; // 7f96b6: pop ecx
        return R.ret(2); // 7f96b7: ret 8
      case 0x7f96ba:
        R.eax = (R.m.u32(((R.esi + 0x64) | 0) >>> 0)) | 0; // 7f96ba: mov eax, dword ptr [esi + 0x64]
        R.push((R.ebp >>> 0)); // 7f96bd: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7f96be: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7f96c0: cmp eax, edi
        if (R.cLE) { pc = 0x7f9708; continue; } // 7f96c2: jle 0x7f9708
        pc = 0x7f96c4; continue;
      case 0x7f96c4:
        R.eax = (R.m.u32(((R.esi + 0x5c) | 0) >>> 0)) | 0; // 7f96c4: mov eax, dword ptr [esi + 0x5c]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7f96c7: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 7f96cb: add eax, edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7f96cd: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 7f96cf: cmp ecx, dword ptr [edx]
        if (!R.zf) { pc = 0x7f96fd; continue; } // 7f96d1: jne 0x7f96fd
        pc = 0x7f96d3; continue;
      case 0x7f96d3:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7f96d3: test ebx, ebx
        if (R.zf) { pc = 0x7f96f5; continue; } // 7f96d5: je 0x7f96f5
        pc = 0x7f96d7; continue;
      case 0x7f96d7:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7f96d7: mov eax, dword ptr [eax + 4]
        R.push(0x6e); // 7f96da: push 0x6e
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7f96dc: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7f96df: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7f96e2: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7f96e5: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7f96ea: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7f96ed: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 7f96ee: mov ecx, ebx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 7f96f0: call 0x68d0d0
        pc = 0x7f96f5; continue;
      case 0x7f96f5:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1); // 7f96f5: mov dword ptr [esp + 0x10], 1
        pc = 0x7f96fd; continue;
      case 0x7f96fd:
        R.eax = (R.m.u32(((R.esi + 0x64) | 0) >>> 0)) | 0; // 7f96fd: mov eax, dword ptr [esi + 0x64]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 7f9700: inc ebp
        R.edi = (R.add((R.edi >>> 0), 0x11, 32)) | 0; // 7f9701: add edi, 0x11
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 7f9704: cmp ebp, eax
        if (R.cL) { pc = 0x7f96c4; continue; } // 7f9706: jl 0x7f96c4
        pc = 0x7f9708; continue;
      case 0x7f9708:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7f9708: mov eax, dword ptr [esp + 0x10]
        R.ebp = (R.pop()) | 0; // 7f970c: pop ebp
        R.edi = (R.pop()) | 0; // 7f970d: pop edi
        R.esi = (R.pop()) | 0; // 7f970e: pop esi
        R.ebx = (R.pop()) | 0; // 7f970f: pop ebx
        R.ecx = (R.pop()) | 0; // 7f9710: pop ecx
        return R.ret(2); // 7f9711: ret 8
      default: throw new Error(`f_7f9690: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
