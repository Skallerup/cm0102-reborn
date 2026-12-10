// 0x9491ed – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9491ed(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9491ed;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9491ed:
        R.eax = (R.m.u32(((0xde43f4) | 0) >>> 0)) | 0; // 9491ed: mov eax, dword ptr [0xde43f4]
        R.ecx = (R.m.u32(((0xde43e4) | 0) >>> 0)) | 0; // 9491f2: mov ecx, dword ptr [0xde43e4]
        R.push((R.esi >>> 0)); // 9491f8: push esi
        R.push((R.edi >>> 0)); // 9491f9: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 9491fa: xor edi, edi
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 9491fc: cmp eax, ecx
        if (!R.zf) { pc = 0x949230; continue; } // 9491fe: jne 0x949230
        pc = 0x949200; continue;
      case 0x949200:
        R.eax = (((R.ecx + R.ecx * 4 + 0x50) | 0)) | 0; // 949200: lea eax, [ecx + ecx*4 + 0x50]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 949204: shl eax, 2
        R.push((R.eax >>> 0)); // 949207: push eax
        R.push(R.m.u32(((0xde43f8) | 0) >>> 0)); // 949208: push dword ptr [0xde43f8]
        R.push((R.edi >>> 0)); // 94920e: push edi
        R.push(R.m.u32(((0xde4400) | 0) >>> 0)); // 94920f: push dword ptr [0xde4400]
        R.api('kernel32.dll!HeapReAlloc'); // 949215: call dword ptr [0x967160]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 94921b: cmp eax, edi
        if (R.zf) { pc = 0x949280; continue; } // 94921d: je 0x949280
        pc = 0x94921f; continue;
      case 0x94921f:
        R.m.w32(((0xde43e4) | 0) >>> 0, R.add(R.m.u32(((0xde43e4) | 0) >>> 0), 0x10, 32)); // 94921f: add dword ptr [0xde43e4], 0x10
        R.m.w32(((0xde43f8) | 0) >>> 0, (R.eax >>> 0)); // 949226: mov dword ptr [0xde43f8], eax
        R.eax = (R.m.u32(((0xde43f4) | 0) >>> 0)) | 0; // 94922b: mov eax, dword ptr [0xde43f4]
        pc = 0x949230; continue;
      case 0x949230:
        R.ecx = (R.m.u32(((0xde43f8) | 0) >>> 0)) | 0; // 949230: mov ecx, dword ptr [0xde43f8]
        R.push(0x41c4); // 949236: push 0x41c4
        R.push(0x8); // 94923b: push 8
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 94923d: lea eax, [eax + eax*4]
        R.push(R.m.u32(((0xde4400) | 0) >>> 0)); // 949240: push dword ptr [0xde4400]
        R.esi = (((R.ecx + R.eax * 4) | 0)) | 0; // 949246: lea esi, [ecx + eax*4]
        R.api('kernel32.dll!HeapAlloc'); // 949249: call dword ptr [0x967154]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 94924f: cmp eax, edi
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 949251: mov dword ptr [esi + 0x10], eax
        if (R.zf) { pc = 0x949280; continue; } // 949254: je 0x949280
        pc = 0x949256; continue;
      case 0x949256:
        R.push(0x4); // 949256: push 4
        R.push(0x2000); // 949258: push 0x2000
        R.push(0x100000); // 94925d: push 0x100000
        R.push((R.edi >>> 0)); // 949262: push edi
        R.api('kernel32.dll!VirtualAlloc'); // 949263: call dword ptr [0x967108]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 949269: cmp eax, edi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 94926b: mov dword ptr [esi + 0xc], eax
        if (!R.zf) { pc = 0x949284; continue; } // 94926e: jne 0x949284
        pc = 0x949270; continue;
      case 0x949270:
        R.push(R.m.u32(((R.esi + 0x10) | 0) >>> 0)); // 949270: push dword ptr [esi + 0x10]
        R.push((R.edi >>> 0)); // 949273: push edi
        R.push(R.m.u32(((0xde4400) | 0) >>> 0)); // 949274: push dword ptr [0xde4400]
        R.api('kernel32.dll!HeapFree'); // 94927a: call dword ptr [0x96715c]
        pc = 0x949280; continue;
      case 0x949280:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 949280: xor eax, eax
        pc = 0x94929b; continue; // 949282: jmp 0x94929b
      case 0x949284:
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, R.logic(R.m.u32(((R.esi + 0x8) | 0) >>> 0) | 0xffffffff, 32)); // 949284: or dword ptr [esi + 8], 0xffffffff
        R.m.w32(((R.esi) | 0) >>> 0, (R.edi >>> 0)); // 949288: mov dword ptr [esi], edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 94928a: mov dword ptr [esi + 4], edi
        R.m.w32(((0xde43f4) | 0) >>> 0, R.incdec(R.m.u32(((0xde43f4) | 0) >>> 0), 1, 32)); // 94928d: inc dword ptr [0xde43f4]
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 949293: mov eax, dword ptr [esi + 0x10]
        R.m.w32(((R.eax) | 0) >>> 0, R.logic(R.m.u32(((R.eax) | 0) >>> 0) | 0xffffffff, 32)); // 949296: or dword ptr [eax], 0xffffffff
        R.eax = ((R.esi >>> 0)) | 0; // 949299: mov eax, esi
        pc = 0x94929b; continue;
      case 0x94929b:
        R.edi = (R.pop()) | 0; // 94929b: pop edi
        R.esi = (R.pop()) | 0; // 94929c: pop esi
        return R.ret(0); // 94929d: ret 
      default: throw new Error(`f_9491ed: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
