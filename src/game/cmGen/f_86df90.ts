// 0x86df90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58f120=2tc, 5e8290=9, 68d1b0=0t, 68d1f0=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86df90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86df90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x86df90:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 86df90: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 86df94: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86df9a: test eax, eax
        if (!R.zf) { pc = 0x86e00c; continue; } // 86df9c: jne 0x86e00c
        pc = 0x86df9e; continue;
      case 0x86df9e:
        R.eax = (((R.esp) | 0)) | 0; // 86df9e: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 86dfa2: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 86dfa9: push eax
        R.push((R.ecx >>> 0)); // 86dfaa: push ecx
        R.push(0x0); // 86dfab: push 0
        R.push(0x0); // 86dfad: push 0
        R.push(0xa83b78); // 86dfaf: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86dfb4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86dfb9: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 86dfbc: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 86dfc0: lea eax, [esp + 0x100]
        R.push(0xad7); // 86dfc7: push 0xad7
        R.push((R.edx >>> 0)); // 86dfcc: push edx
        R.push((R.eax >>> 0)); // 86dfcd: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86dfce: call 0x90d130
        R.push((R.eax >>> 0)); // 86dfd3: push eax
        R.push(0x9870e8); // 86dfd4: push 0x9870e8
        R.push(0xae24d0); // 86dfd9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86dfde: call 0x944c9f
        R.push(0x0); // 86dfe3: push 0
        R.push(0xae24d0); // 86dfe5: push 0xae24d0
        R.push(0x9870e0); // 86dfea: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86dfef: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86dff4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86dff7: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86e001: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 86e003: add esp, 0x200
        return R.ret(2); // 86e009: ret 8
      case 0x86e00c:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86e00c: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 86e00e: mov eax, dword ptr [ecx + 0x10]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 86e011: mov ecx, dword ptr [ecx + 4]
        R.push((R.ebx >>> 0)); // 86e014: push ebx
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86e015: lea eax, [eax + edx*8]
        R.push((R.esi >>> 0)); // 86e018: push esi
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 86e019: mov edx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86e01c: mov eax, dword ptr [eax]
        R.push((R.edx >>> 0)); // 86e01e: push edx
        R.push((R.eax >>> 0)); // 86e01f: push eax
        R.call(0x58f120, { n: 2, thisEcx: true, calleeClean: true }); // 86e020: call 0x58f120
        R.ebx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 86e025: mov ebx, dword ptr [esp + 0x210]
        R.esi = ((R.eax >>> 0)) | 0; // 86e02c: mov esi, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 86e02e: test ebx, ebx
        if (R.zf) { pc = 0x86e0a1; continue; } // 86e030: je 0x86e0a1
        pc = 0x86e032; continue;
      case 0x86e032:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 86e032: test esi, esi
        if (R.zf) { pc = 0x86e0a1; continue; } // 86e034: je 0x86e0a1
        pc = 0x86e036; continue;
      case 0x86e036:
        R.ecx = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 86e036: mov ecx, dword ptr [esi + 2]
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 86e039: mov dword ptr [esi + 0xa], ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 86e03c: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 86e03e: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86e043: test eax, eax
        if (R.zf) { pc = 0x86e0a1; continue; } // 86e045: je 0x86e0a1
        pc = 0x86e047; continue;
      case 0x86e047:
        R.push((R.edi >>> 0)); // 86e047: push edi
        R.edi = ((R.ebx >>> 0)) | 0; // 86e048: mov edi, ebx
        R.edi = (R.logic((R.edi >>> 0) & 0x1, 32)) | 0; // 86e04a: and edi, 1
        pc = 0x86e04d; continue;
      case 0x86e04d:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 86e04d: test edi, edi
        if (R.zf) { pc = 0x86e057; continue; } // 86e04f: je 0x86e057
        pc = 0x86e051; continue;
      case 0x86e051:
        R.sub(R.m.u8(((R.eax + 0x8) | 0) >>> 0), 0x31, 8); // 86e051: cmp byte ptr [eax + 8], 0x31
        if (R.cBE) { pc = 0x86e095; continue; } // 86e055: jbe 0x86e095
        pc = 0x86e057; continue;
      case 0x86e057:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 86e057: test bl, 2
        if (R.zf) { pc = 0x86e069; continue; } // 86e05a: je 0x86e069
        pc = 0x86e05c; continue;
      case 0x86e05c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86e05c: mov cl, byte ptr [eax + 8]
        R.sub(((R.ecx >>> 0) & 0xff), 0x32, 8); // 86e05f: cmp cl, 0x32
        if (R.cf) { pc = 0x86e069; continue; } // 86e062: jb 0x86e069
        pc = 0x86e064; continue;
      case 0x86e064:
        R.sub(((R.ecx >>> 0) & 0xff), 0x63, 8); // 86e064: cmp cl, 0x63
        if (R.cBE) { pc = 0x86e095; continue; } // 86e067: jbe 0x86e095
        pc = 0x86e069; continue;
      case 0x86e069:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 86e069: test bl, 4
        if (R.zf) { pc = 0x86e07b; continue; } // 86e06c: je 0x86e07b
        pc = 0x86e06e; continue;
      case 0x86e06e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86e06e: mov cl, byte ptr [eax + 8]
        R.sub(((R.ecx >>> 0) & 0xff), 0x64, 8); // 86e071: cmp cl, 0x64
        if (R.cf) { pc = 0x86e07b; continue; } // 86e074: jb 0x86e07b
        pc = 0x86e076; continue;
      case 0x86e076:
        R.sub(((R.ecx >>> 0) & 0xff), 0x95, 8); // 86e076: cmp cl, 0x95
        if (R.cBE) { pc = 0x86e095; continue; } // 86e079: jbe 0x86e095
        pc = 0x86e07b; continue;
      case 0x86e07b:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 86e07b: test bl, 8
        if (R.zf) { pc = 0x86e08d; continue; } // 86e07e: je 0x86e08d
        pc = 0x86e080; continue;
      case 0x86e080:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86e080: mov cl, byte ptr [eax + 8]
        R.sub(((R.ecx >>> 0) & 0xff), 0x96, 8); // 86e083: cmp cl, 0x96
        if (R.cf) { pc = 0x86e08d; continue; } // 86e086: jb 0x86e08d
        pc = 0x86e088; continue;
      case 0x86e088:
        R.sub(((R.ecx >>> 0) & 0xff), 0xc7, 8); // 86e088: cmp cl, 0xc7
        if (R.cBE) { pc = 0x86e095; continue; } // 86e08b: jbe 0x86e095
        pc = 0x86e08d; continue;
      case 0x86e08d:
        R.push((R.eax >>> 0)); // 86e08d: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 86e08e: mov ecx, esi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 86e090: call 0x68d1f0
        pc = 0x86e095; continue;
      case 0x86e095:
        R.ecx = ((R.esi >>> 0)) | 0; // 86e095: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 86e097: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86e09c: test eax, eax
        if (!R.zf) { pc = 0x86e04d; continue; } // 86e09e: jne 0x86e04d
        pc = 0x86e0a0; continue;
      case 0x86e0a0:
        R.edi = (R.pop()) | 0; // 86e0a0: pop edi
        pc = 0x86e0a1; continue;
      case 0x86e0a1:
        R.eax = ((R.esi >>> 0)) | 0; // 86e0a1: mov eax, esi
        R.esi = (R.pop()) | 0; // 86e0a3: pop esi
        R.ebx = (R.pop()) | 0; // 86e0a4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 86e0a5: add esp, 0x200
        return R.ret(2); // 86e0ab: ret 8
      default: throw new Error(`f_86df90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
