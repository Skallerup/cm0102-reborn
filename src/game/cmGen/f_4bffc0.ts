// 0x4bffc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b4850=4t, 4ba8f0=12, 5e8290=9, 66f4e0=8, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4bffc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4bffc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4bffc0:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4bffc0: mov eax, dword ptr [esp + 0xc]
        R.esp = (R.sub((R.esp >>> 0), 0x2c8, 32)) | 0; // 4bffc4: sub esp, 0x2c8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4bffca: test eax, eax
        R.push((R.ebp >>> 0)); // 4bffcc: push ebp
        R.push((R.esi >>> 0)); // 4bffcd: push esi
        R.push((R.edi >>> 0)); // 4bffce: push edi
        if (R.zf) { pc = 0x4c00cb; continue; } // 4bffcf: je 0x4c00cb
        pc = 0x4bffd5; continue;
      case 0x4bffd5:
        R.edx = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 4bffd5: mov edx, dword ptr [esp + 0x2e4]
        R.sub((R.edx >>> 0), 0xc8, 32); // 4bffdc: cmp edx, 0xc8
        if (R.cL) { pc = 0x4c00cb; continue; } // 4bffe2: jl 0x4c00cb
        pc = 0x4bffe8; continue;
      case 0x4bffe8:
        R.edi = (R.m.u32(((R.esp + 0x2d8) | 0) >>> 0)) | 0; // 4bffe8: mov edi, dword ptr [esp + 0x2d8]
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 4bffef: mov byte ptr [eax], 0
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4bfff2: test edi, edi
        if (R.zf) { pc = 0x4c009a; continue; } // 4bfff4: je 0x4c009a
        pc = 0x4bfffa; continue;
      case 0x4bfffa:
        R.ebp = (R.m.u32(((R.esp + 0x2dc) | 0) >>> 0)) | 0; // 4bfffa: mov ebp, dword ptr [esp + 0x2dc]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4c0001: test ebp, ebp
        if (R.zf) { pc = 0x4c0078; continue; } // 4c0003: je 0x4c0078
        pc = 0x4c0005; continue;
      case 0x4c0005:
        R.esi = (R.m.u32(((R.esp + 0x2e8) | 0) >>> 0)) | 0; // 4c0005: mov esi, dword ptr [esp + 0x2e8]
        R.push((R.ebx >>> 0)); // 4c000c: push ebx
        R.push((R.esi >>> 0)); // 4c000d: push esi
        R.push((R.edi >>> 0)); // 4c000e: push edi
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 4c000f: lea eax, [esp + 0x18]
        R.push(0x64); // 4c0013: push 0x64
        R.push((R.eax >>> 0)); // 4c0015: push eax
        R.call(0x4b4850, { n: 0, thisEcx: true, calleeClean: false }); // 4c0016: call 0x4b4850
        R.push((R.esi >>> 0)); // 4c001b: push esi
        R.push((R.edi >>> 0)); // 4c001c: push edi
        R.call(0x4ba8f0, { n: 0, thisEcx: false, calleeClean: false }); // 4c001d: call 0x4ba8f0
        R.push((R.esi >>> 0)); // 4c0022: push esi
        R.push((R.ebp >>> 0)); // 4c0023: push ebp
        R.ecx = (((R.esp + 0x94) | 0)) | 0; // 4c0024: lea ecx, [esp + 0x94]
        R.push(0x64); // 4c002b: push 0x64
        R.push((R.ecx >>> 0)); // 4c002d: push ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4c002e: mov bl, al
        R.call(0x4b4850, { n: 0, thisEcx: true, calleeClean: false }); // 4c0030: call 0x4b4850
        R.push((R.esi >>> 0)); // 4c0035: push esi
        R.push((R.ebp >>> 0)); // 4c0036: push ebp
        R.call(0x4ba8f0, { n: 12, thisEcx: false, calleeClean: false }); // 4c0037: call 0x4ba8f0
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 4c003c: add esp, 0x30
        R.edx = (((R.esp + 0x74) | 0)) | 0; // 4c003f: lea edx, [esp + 0x74]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c0043: movsx eax, al
        R.push((R.edx >>> 0)); // 4c0046: push edx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4c0047: lea edx, [esp + 0x14]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c004b: movsx ecx, bl
        R.push((R.edx >>> 0)); // 4c004e: push edx
        R.push((R.eax >>> 0)); // 4c004f: push eax
        R.push((R.eax >>> 0)); // 4c0050: push eax
        R.eax = (R.m.u32(((R.esp + 0x2f4) | 0) >>> 0)) | 0; // 4c0051: mov eax, dword ptr [esp + 0x2f4]
        R.push((R.ecx >>> 0)); // 4c0058: push ecx
        R.push((R.ecx >>> 0)); // 4c0059: push ecx
        R.push(0x9a7cfc); // 4c005a: push 0x9a7cfc
        R.push((R.eax >>> 0)); // 4c005f: push eax
        R.call(0x66f4e0, { n: 8, thisEcx: false, calleeClean: false }); // 4c0060: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 4c0065: add esp, 0x20
        R.eax = (0x1) | 0; // 4c0068: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4c006d: pop ebx
        R.edi = (R.pop()) | 0; // 4c006e: pop edi
        R.esi = (R.pop()) | 0; // 4c006f: pop esi
        R.ebp = (R.pop()) | 0; // 4c0070: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x2c8, 32)) | 0; // 4c0071: add esp, 0x2c8
        return R.ret(0); // 4c0077: ret 
      case 0x4c0078:
        R.ecx = (R.m.u32(((R.esp + 0x2e8) | 0) >>> 0)) | 0; // 4c0078: mov ecx, dword ptr [esp + 0x2e8]
        R.push((R.ecx >>> 0)); // 4c007f: push ecx
        R.push((R.edi >>> 0)); // 4c0080: push edi
        R.push((R.edx >>> 0)); // 4c0081: push edx
        R.push((R.eax >>> 0)); // 4c0082: push eax
        R.call(0x4b4850, { n: 4, thisEcx: true, calleeClean: false }); // 4c0083: call 0x4b4850
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4c0088: add esp, 0x10
        R.eax = (0x1) | 0; // 4c008b: mov eax, 1
        R.edi = (R.pop()) | 0; // 4c0090: pop edi
        R.esi = (R.pop()) | 0; // 4c0091: pop esi
        R.ebp = (R.pop()) | 0; // 4c0092: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x2c8, 32)) | 0; // 4c0093: add esp, 0x2c8
        return R.ret(0); // 4c0099: ret 
      case 0x4c009a:
        R.ecx = (R.m.u32(((R.esp + 0x2dc) | 0) >>> 0)) | 0; // 4c009a: mov ecx, dword ptr [esp + 0x2dc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4c00a1: test ecx, ecx
        if (R.zf) { pc = 0x4c0134; continue; } // 4c00a3: je 0x4c0134
        pc = 0x4c00a9; continue;
      case 0x4c00a9:
        R.esi = (R.m.u32(((R.esp + 0x2e8) | 0) >>> 0)) | 0; // 4c00a9: mov esi, dword ptr [esp + 0x2e8]
        R.push((R.esi >>> 0)); // 4c00b0: push esi
        R.push((R.ecx >>> 0)); // 4c00b1: push ecx
        R.push((R.edx >>> 0)); // 4c00b2: push edx
        R.push((R.eax >>> 0)); // 4c00b3: push eax
        R.call(0x4b4850, { n: 4, thisEcx: true, calleeClean: false }); // 4c00b4: call 0x4b4850
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4c00b9: add esp, 0x10
        R.eax = (0x1) | 0; // 4c00bc: mov eax, 1
        R.edi = (R.pop()) | 0; // 4c00c1: pop edi
        R.esi = (R.pop()) | 0; // 4c00c2: pop esi
        R.ebp = (R.pop()) | 0; // 4c00c3: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x2c8, 32)) | 0; // 4c00c4: add esp, 0x2c8
        return R.ret(0); // 4c00ca: ret 
      case 0x4c00cb:
        R.edx = (((R.esp + 0xd4) | 0)) | 0; // 4c00cb: lea edx, [esp + 0xd4]
        R.eax = (((R.esp + 0x1d4) | 0)) | 0; // 4c00d2: lea eax, [esp + 0x1d4]
        R.push((R.edx >>> 0)); // 4c00d9: push edx
        R.push((R.eax >>> 0)); // 4c00da: push eax
        R.push(0x0); // 4c00db: push 0
        R.push(0x0); // 4c00dd: push 0
        R.push(0x99ec20); // 4c00df: push 0x99ec20
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4c00e4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c00e9: add esp, 0x14
        R.ecx = (((R.esp + 0xd4) | 0)) | 0; // 4c00ec: lea ecx, [esp + 0xd4]
        R.edx = (((R.esp + 0x1d4) | 0)) | 0; // 4c00f3: lea edx, [esp + 0x1d4]
        R.push(0x26a1); // 4c00fa: push 0x26a1
        R.push((R.ecx >>> 0)); // 4c00ff: push ecx
        R.push((R.edx >>> 0)); // 4c0100: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4c0101: call 0x90d130
        R.push((R.eax >>> 0)); // 4c0106: push eax
        R.push(0x9870e8); // 4c0107: push 0x9870e8
        R.push(0xae24d0); // 4c010c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4c0111: call 0x944c9f
        R.push(0x0); // 4c0116: push 0
        R.push(0xae24d0); // 4c0118: push 0xae24d0
        R.push(0x9870e0); // 4c011d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4c0122: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4c0127: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4c012a: mov dword ptr [0xb67a34], 0
        pc = 0x4c0134; continue;
      case 0x4c0134:
        R.edi = (R.pop()) | 0; // 4c0134: pop edi
        R.esi = (R.pop()) | 0; // 4c0135: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c0136: xor eax, eax
        R.ebp = (R.pop()) | 0; // 4c0138: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x2c8, 32)) | 0; // 4c0139: add esp, 0x2c8
        return R.ret(0); // 4c013f: ret 
      default: throw new Error(`f_4bffc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
