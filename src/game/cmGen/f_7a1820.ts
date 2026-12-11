// 0x7a1820 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a1820(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a1820;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a1820:
        R.esp = (R.sub((R.esp >>> 0), 0x2bc, 32)) | 0; // 7a1820: sub esp, 0x2bc
        R.push((R.esi >>> 0)); // 7a1826: push esi
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 7a1827: lea eax, [esp + 0x2c]
        R.push((R.edi >>> 0)); // 7a182b: push edi
        R.push((R.eax >>> 0)); // 7a182c: push eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x94); // 7a182d: mov dword ptr [esp + 0x34], 0x94
        R.api('kernel32.dll!GetVersionExA'); // 7a1835: call dword ptr [0x9670c8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a183b: test eax, eax
        if (!R.zf) { pc = 0x7a184d; continue; } // 7a183d: jne 0x7a184d
        pc = 0x7a183f; continue;
      case 0x7a183f:
        R.edi = (R.pop()) | 0; // 7a183f: pop edi
        R.eax = (0x96) | 0; // 7a1840: mov eax, 0x96
        R.esi = (R.pop()) | 0; // 7a1845: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x2bc, 32)) | 0; // 7a1846: add esp, 0x2bc
        return R.ret(0); // 7a184c: ret 
      case 0x7a184d:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 7a184d: mov eax, dword ptr [esp + 0x40]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a1851: xor edi, edi
        R.sub((R.eax >>> 0), 0x2, 32); // 7a1853: cmp eax, 2
        if (R.zf) { pc = 0x7a1888; continue; } // 7a1856: je 0x7a1888
        pc = 0x7a1858; continue;
      case 0x7a1858:
        R.sub((R.eax >>> 0), 0x1, 32); // 7a1858: cmp eax, 1
        if (!R.zf) { pc = 0x7a1a5f; continue; } // 7a185b: jne 0x7a1a5f
        pc = 0x7a1861; continue;
      case 0x7a1861:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7a1861: mov eax, dword ptr [esp + 0x34]
        R.sub((R.eax >>> 0), 0x4, 32); // 7a1865: cmp eax, 4
        if (!R.cBE) { pc = 0x7a1888; continue; } // 7a1868: ja 0x7a1888
        pc = 0x7a186a; continue;
      case 0x7a186a:
        if (!R.zf) { pc = 0x7a1872; continue; } // 7a186a: jne 0x7a1872
        pc = 0x7a186c; continue;
      case 0x7a186c:
        R.sub(R.m.u32(((R.esp + 0x38) | 0) >>> 0), (R.edi >>> 0), 32); // 7a186c: cmp dword ptr [esp + 0x38], edi
        if (!R.cBE) { pc = 0x7a1888; continue; } // 7a1870: ja 0x7a1888
        pc = 0x7a1872; continue;
      case 0x7a1872:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 7a1872: mov ecx, dword ptr [esp + 0x3c]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 7a1876: and ecx, 0xffff
        R.sub((R.ecx >>> 0), 0x3e8, 32); // 7a187c: cmp ecx, 0x3e8
        if (R.cBE) { pc = 0x7a1a1b; continue; } // 7a1882: jbe 0x7a1a1b
        pc = 0x7a1888; continue;
      case 0x7a1888:
        R.push(0xa6a3f0); // 7a1888: push 0xa6a3f0
        R.api('kernel32.dll!LoadLibraryA'); // 7a188d: call dword ptr [0x9670b4]
        R.esi = ((R.eax >>> 0)) | 0; // 7a1893: mov esi, eax
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 7a1895: cmp esi, edi
        if (!R.zf) { pc = 0x7a1909; continue; } // 7a1897: jne 0x7a1909
        pc = 0x7a1899; continue;
      case 0x7a1899:
        R.edx = (((R.esp + 0xc4) | 0)) | 0; // 7a1899: lea edx, [esp + 0xc4]
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 7a18a0: lea eax, [esp + 0x1c4]
        R.push((R.edx >>> 0)); // 7a18a7: push edx
        R.push((R.eax >>> 0)); // 7a18a8: push eax
        R.push((R.edi >>> 0)); // 7a18a9: push edi
        R.push((R.edi >>> 0)); // 7a18aa: push edi
        R.push(0xa6a39c); // 7a18ab: push 0xa6a39c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a18b0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a18b5: add esp, 0x14
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 7a18b8: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 7a18bf: lea edx, [esp + 0x1c4]
        R.push(0x13d); // 7a18c6: push 0x13d
        R.push((R.ecx >>> 0)); // 7a18cb: push ecx
        R.push((R.edx >>> 0)); // 7a18cc: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7a18cd: call 0x90d130
        R.push((R.eax >>> 0)); // 7a18d2: push eax
        R.push(0x9870e8); // 7a18d3: push 0x9870e8
        R.push(0xae24d0); // 7a18d8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a18dd: call 0x944c9f
        R.push((R.edi >>> 0)); // 7a18e2: push edi
        R.push(0xae24d0); // 7a18e3: push 0xae24d0
        R.push(0x9870e0); // 7a18e8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7a18ed: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7a18f2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7a18f5: mov dword ptr [0xb67a34], edi
        R.eax = (0x96) | 0; // 7a18fb: mov eax, 0x96
        R.edi = (R.pop()) | 0; // 7a1900: pop edi
        R.esi = (R.pop()) | 0; // 7a1901: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x2bc, 32)) | 0; // 7a1902: add esp, 0x2bc
        return R.ret(0); // 7a1908: ret 
      case 0x7a1909:
        R.push(0xa6a3dc); // 7a1909: push 0xa6a3dc
        R.push((R.esi >>> 0)); // 7a190e: push esi
        R.api('kernel32.dll!GetProcAddress'); // 7a190f: call dword ptr [0x9670b8]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7a1915: cmp eax, edi
        if (!R.zf) { pc = 0x7a1990; continue; } // 7a1917: jne 0x7a1990
        pc = 0x7a1919; continue;
      case 0x7a1919:
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 7a1919: lea eax, [esp + 0x1c4]
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 7a1920: lea ecx, [esp + 0xc4]
        R.push((R.eax >>> 0)); // 7a1927: push eax
        R.push((R.ecx >>> 0)); // 7a1928: push ecx
        R.push((R.edi >>> 0)); // 7a1929: push edi
        R.push((R.edi >>> 0)); // 7a192a: push edi
        R.push(0xa6a39c); // 7a192b: push 0xa6a39c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a1930: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a1935: add esp, 0x14
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 7a1938: lea edx, [esp + 0x1c4]
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 7a193f: lea eax, [esp + 0xc4]
        R.push(0x14b); // 7a1946: push 0x14b
        R.push((R.edx >>> 0)); // 7a194b: push edx
        pc = 0x7a194c; continue;
      case 0x7a194c:
        R.push((R.eax >>> 0)); // 7a194c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7a194d: call 0x90d130
        R.push((R.eax >>> 0)); // 7a1952: push eax
        R.push(0x9870e8); // 7a1953: push 0x9870e8
        R.push(0xae24d0); // 7a1958: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a195d: call 0x944c9f
        R.push((R.edi >>> 0)); // 7a1962: push edi
        R.push(0xae24d0); // 7a1963: push 0xae24d0
        R.push(0x9870e0); // 7a1968: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7a196d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7a1972: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7a1975: mov dword ptr [0xb67a34], edi
        R.push((R.esi >>> 0)); // 7a197b: push esi
        R.api('kernel32.dll!FreeLibrary'); // 7a197c: call dword ptr [0x9670bc]
        pc = 0x7a1982; continue;
      case 0x7a1982:
        R.edi = (R.pop()) | 0; // 7a1982: pop edi
        R.eax = (0x96) | 0; // 7a1983: mov eax, 0x96
        R.esi = (R.pop()) | 0; // 7a1988: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x2bc, 32)) | 0; // 7a1989: add esp, 0x2bc
        return R.ret(0); // 7a198f: ret 
      case 0x7a1990:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a1990: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 7a1994: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 7a1998: push ecx
        R.push((R.edx >>> 0)); // 7a1999: push edx
        R.edx = (R.m.u32(((R.esp + 0x2d0) | 0) >>> 0)) | 0; // 7a199a: mov edx, dword ptr [esp + 0x2d0]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7a19a1: lea ecx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 7a19a5: push ecx
        R.push((R.edx >>> 0)); // 7a19a6: push edx
        R.callInd((R.eax >>> 0)); // 7a19a7: call eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a19a9: test eax, eax
        if (!R.zf) { pc = 0x7a19e5; continue; } // 7a19ab: jne 0x7a19e5
        pc = 0x7a19ad; continue;
      case 0x7a19ad:
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 7a19ad: lea eax, [esp + 0x1c4]
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 7a19b4: lea ecx, [esp + 0xc4]
        R.push((R.eax >>> 0)); // 7a19bb: push eax
        R.push((R.ecx >>> 0)); // 7a19bc: push ecx
        R.push((R.edi >>> 0)); // 7a19bd: push edi
        R.push((R.edi >>> 0)); // 7a19be: push edi
        R.push(0xa6a39c); // 7a19bf: push 0xa6a39c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a19c4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a19c9: add esp, 0x14
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 7a19cc: lea edx, [esp + 0x1c4]
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 7a19d3: lea eax, [esp + 0xc4]
        R.push(0x158); // 7a19da: push 0x158
        R.push((R.edx >>> 0)); // 7a19df: push edx
        pc = 0x7a194c; continue; // 7a19e0: jmp 0x7a194c
      case 0x7a19e5:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), (R.edi >>> 0), 32); // 7a19e5: cmp dword ptr [esp + 0x18], edi
        if (R.zf) { pc = 0x7a1a02; continue; } // 7a19e9: je 0x7a1a02
        pc = 0x7a19eb; continue;
      case 0x7a19eb:
        R.push((R.esi >>> 0)); // 7a19eb: push esi
        R.edi = (0x1000) | 0; // 7a19ec: mov edi, 0x1000
        R.api('kernel32.dll!FreeLibrary'); // 7a19f1: call dword ptr [0x9670bc]
        R.eax = ((R.edi >>> 0)) | 0; // 7a19f7: mov eax, edi
        R.edi = (R.pop()) | 0; // 7a19f9: pop edi
        R.esi = (R.pop()) | 0; // 7a19fa: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x2bc, 32)) | 0; // 7a19fb: add esp, 0x2bc
        return R.ret(0); // 7a1a01: ret 
      case 0x7a1a02:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a1a02: mov edi, dword ptr [esp + 0x14]
        R.push((R.esi >>> 0)); // 7a1a06: push esi
        R.edi = (R.shr((R.edi >>> 0), 0x14, 32)) | 0; // 7a1a07: shr edi, 0x14
        R.api('kernel32.dll!FreeLibrary'); // 7a1a0a: call dword ptr [0x9670bc]
        R.eax = ((R.edi >>> 0)) | 0; // 7a1a10: mov eax, edi
        R.edi = (R.pop()) | 0; // 7a1a12: pop edi
        R.esi = (R.pop()) | 0; // 7a1a13: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x2bc, 32)) | 0; // 7a1a14: add esp, 0x2bc
        return R.ret(0); // 7a1a1a: ret 
      case 0x7a1a1b:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7a1a1b: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7a1a1f: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 7a1a23: push ecx
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 7a1a24: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 7a1a28: push edx
        R.edx = (R.m.u32(((R.esp + 0x2d0) | 0) >>> 0)) | 0; // 7a1a29: mov edx, dword ptr [esp + 0x2d0]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7a1a30: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 7a1a34: push eax
        R.push((R.ecx >>> 0)); // 7a1a35: push ecx
        R.push((R.edx >>> 0)); // 7a1a36: push edx
        R.api('kernel32.dll!GetDiskFreeSpaceA'); // 7a1a37: call dword ptr [0x9670b0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a1a3d: test eax, eax
        if (R.zf) { pc = 0x7a1982; continue; } // 7a1a3f: je 0x7a1982
        pc = 0x7a1a45; continue;
      case 0x7a1a45:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7a1a45: mov eax, dword ptr [esp + 0xc]
        R.edi = (R.pop()) | 0; // 7a1a49: pop edi
        { const p = BigInt(((R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 7a1a4a: imul eax, dword ptr [esp + 4]
        { const p = BigInt(((R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 7a1a4f: imul eax, dword ptr [esp + 0xc]
        R.eax = (R.shr((R.eax >>> 0), 0x14, 32)) | 0; // 7a1a54: shr eax, 0x14
        R.esi = (R.pop()) | 0; // 7a1a57: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x2bc, 32)) | 0; // 7a1a58: add esp, 0x2bc
        return R.ret(0); // 7a1a5e: ret 
      case 0x7a1a5f:
        R.edi = (R.pop()) | 0; // 7a1a5f: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a1a60: xor eax, eax
        R.esi = (R.pop()) | 0; // 7a1a62: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x2bc, 32)) | 0; // 7a1a63: add esp, 0x2bc
        return R.ret(0); // 7a1a69: ret 
      default: throw new Error(`f_7a1820: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
