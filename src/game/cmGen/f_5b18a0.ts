// 0x5b18a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b1a00=2tc, 5b1ba0=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b18a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b18a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5b18a0:
        R.push((R.ecx >>> 0)); // 5b18a0: push ecx
        R.push((R.ebx >>> 0)); // 5b18a1: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 5b18a2: mov ebx, ecx
        R.push((R.esi >>> 0)); // 5b18a4: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5b18a5: xor esi, esi
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5b18a7: mov eax, dword ptr [ebx]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 5b18a9: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x5b18b6; continue; } // 5b18ab: jne 0x5b18b6
        pc = 0x5b18ad; continue;
      case 0x5b18ad:
        R.esi = (R.pop()) | 0; // 5b18ad: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5b18ae: xor ax, ax
        R.ebx = (R.pop()) | 0; // 5b18b1: pop ebx
        R.ecx = (R.pop()) | 0; // 5b18b2: pop ecx
        return R.ret(3); // 5b18b3: ret 0xc
      case 0x5b18b6:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b18b6: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b18ba: mov edx, dword ptr [esp + 0x10]
        R.push((R.ebp >>> 0)); // 5b18be: push ebp
        R.push((R.edi >>> 0)); // 5b18bf: push edi
        R.push((R.ecx >>> 0)); // 5b18c0: push ecx
        R.push((R.edx >>> 0)); // 5b18c1: push edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 5b18c2: mov ecx, ebx
        R.call(0x5b1a00, { n: 2, thisEcx: true, calleeClean: true }); // 5b18c4: call 0x5b1a00
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5b18c9: mov edi, dword ptr [esp + 0x20]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5b18cd: xor ebp, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5b18cf: mov dword ptr [esp + 0x10], esi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b18d3: mov ax, word ptr [edi]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5b18d6: cmp ax, si
        if (R.zf) { pc = 0x5b1926; continue; } // 5b18d9: je 0x5b1926
        pc = 0x5b18db; continue;
      case 0x5b18db:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b18db: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 5b18df: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5b18e0: mov eax, dword ptr [esp + 0x20]
        R.push((R.eax >>> 0)); // 5b18e4: push eax
        R.push((R.ecx >>> 0)); // 5b18e5: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 5b18e6: mov ecx, ebx
        R.call(0x5b1ba0, { n: 3, thisEcx: true, calleeClean: true }); // 5b18e8: call 0x5b1ba0
        R.sub(R.m.u16(((R.edi + R.esi * 2 + 0x2) | 0) >>> 0), 0x0, 16); // 5b18ed: cmp word ptr [edi + esi*2 + 2], 0
        if (R.zf) { pc = 0x5b1900; continue; } // 5b18f3: je 0x5b1900
        pc = 0x5b18f5; continue;
      case 0x5b18f5:
        R.edx = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 5b18f5: mov edx, dword ptr [eax + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b18f8: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5b18fc: add eax, edx
        pc = 0x5b1915; continue; // 5b18fe: jmp 0x5b1915
      case 0x5b1900:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 5b1900: mov ecx, dword ptr [eax + 8]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5b1903: mov edx, dword ptr [eax]
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 5b1905: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5b1908: add ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b190a: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.shl((R.ecx >>> 0), 0xa, 32)) | 0; // 5b190e: shl ecx, 0xa
        R.eax = (((R.edx + R.ecx + -0x1) | 0)) | 0; // 5b1911: lea eax, [edx + ecx - 1]
        pc = 0x5b1915; continue;
      case 0x5b1915:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5b1915: inc ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5b1916: mov dword ptr [esp + 0x10], eax
        R.esi = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b191a: movsx esi, bp
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.esi * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b191d: mov ax, word ptr [edi + esi*2]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b1921: test ax, ax
        if (!R.zf) { pc = 0x5b18db; continue; } // 5b1924: jne 0x5b18db
        pc = 0x5b1926; continue;
      case 0x5b1926:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b1926: mov ecx, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 5b192a: pop edi
        R.ebp = (R.pop()) | 0; // 5b192b: pop ebp
        R.esi = (R.pop()) | 0; // 5b192c: pop esi
        R.eax = (((R.ecx + 0x8000) | 0)) | 0; // 5b192d: lea eax, [ecx + 0x8000]
        R.ebx = (R.pop()) | 0; // 5b1933: pop ebx
        R.eax = (R.sar((R.eax >>> 0), 0x10, 32)) | 0; // 5b1934: sar eax, 0x10
        R.ecx = (R.pop()) | 0; // 5b1937: pop ecx
        return R.ret(3); // 5b1938: ret 0xc
      default: throw new Error(`f_5b18a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
