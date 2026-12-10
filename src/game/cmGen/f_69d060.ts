// 0x69d060 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53ca90=1, 540a50=3, 544820=1, 5e8290=9, 68d1b0=0t, 69ba50=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_69d060(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x69d060;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x69d060:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 69d060: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 69d066: push ebx
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 69d067: mov ebx, dword ptr [0xae23b4]
        R.push((R.ebp >>> 0)); // 69d06d: push ebp
        R.push((R.esi >>> 0)); // 69d06e: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 69d06f: mov esi, ecx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 69d071: xor eax, eax
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 69d073: mov ecx, dword ptr [0xae235c]
        R.push((R.edi >>> 0)); // 69d079: push edi
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69d07a: cmp ecx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 69d07c: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 69d080: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x69d1a1; continue; } // 69d084: jle 0x69d1a1
        pc = 0x69d08a; continue;
      case 0x69d08a:
        R.ebp = (((R.ebx + 0x4) | 0)) | 0; // 69d08a: lea ebp, [ebx + 4]
        pc = 0x69d08d; continue;
      case 0x69d08d:
        R.push((R.ebx >>> 0)); // 69d08d: push ebx
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 69d08e: call 0x53ca90
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69d093: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69d096: test eax, eax
        if (!R.zf) { pc = 0x69d110; continue; } // 69d098: jne 0x69d110
        pc = 0x69d09a; continue;
      case 0x69d09a:
        R.push((R.ebx >>> 0)); // 69d09a: push ebx
        R.call(0x544820, { n: 1, thisEcx: false, calleeClean: false }); // 69d09b: call 0x544820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69d0a0: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69d0a3: test al, al
        if (R.zf) { pc = 0x69d110; continue; } // 69d0a5: je 0x69d110
        pc = 0x69d0a7; continue;
      case 0x69d0a7:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 69d0a7: lea eax, [esp + 0x14]
        R.push(0x1); // 69d0ab: push 1
        R.push((R.eax >>> 0)); // 69d0ad: push eax
        R.push((R.ebx >>> 0)); // 69d0ae: push ebx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 69d0af: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 69d0b4: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69d0b7: test eax, eax
        if (R.zf) { pc = 0x69d0c3; continue; } // 69d0b9: je 0x69d0c3
        pc = 0x69d0bb; continue;
      case 0x69d0bb:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 69d0bb: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69d0bf: test eax, eax
        if (R.zf) { pc = 0x69d110; continue; } // 69d0c1: je 0x69d110
        pc = 0x69d0c3; continue;
      case 0x69d0c3:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 69d0c3: mov eax, dword ptr [esi + 8]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 69d0c6: xor edi, edi
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 69d0c8: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 69d0cb: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 69d0ce: mov ecx, dword ptr [esi + 8]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 69d0d1: cmp word ptr [ecx], di
        if (R.cLE) { pc = 0x69d0f3; continue; } // 69d0d4: jle 0x69d0f3
        pc = 0x69d0d6; continue;
      case 0x69d0d6:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 69d0d6: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69d0db: test eax, eax
        if (R.zf) { pc = 0x69d13e; continue; } // 69d0dd: je 0x69d13e
        pc = 0x69d0df; continue;
      case 0x69d0df:
        R.edx = (R.m.u32(((R.eax + 0xe) | 0) >>> 0)) | 0; // 69d0df: mov edx, dword ptr [eax + 0xe]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69d0e2: mov eax, dword ptr [ebx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 69d0e4: cmp edx, eax
        if (R.zf) { pc = 0x69d110; continue; } // 69d0e6: je 0x69d110
        pc = 0x69d0e8; continue;
      case 0x69d0e8:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 69d0e8: mov ecx, dword ptr [esi + 8]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 69d0eb: inc edi
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 69d0ec: movsx eax, word ptr [ecx]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 69d0ef: cmp edi, eax
        if (R.cL) { pc = 0x69d0d6; continue; } // 69d0f1: jl 0x69d0d6
        pc = 0x69d0f3; continue;
      case 0x69d0f3:
        R.push((R.ebp >>> 0)); // 69d0f3: push ebp
        R.push(0xa05298); // 69d0f4: push 0xa05298
        R.push(0xde1f64); // 69d0f9: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 69d0fe: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 69d103: add esp, 0xc
        R.ecx = ((R.esi >>> 0)) | 0; // 69d106: mov ecx, esi
        R.push(0x0); // 69d108: push 0
        R.push((R.ebx >>> 0)); // 69d10a: push ebx
        R.call(0x69ba50, { n: 2, thisEcx: true, calleeClean: true }); // 69d10b: call 0x69ba50
        pc = 0x69d110; continue;
      case 0x69d110:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69d110: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 69d114: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 69d11a: inc eax
        R.ebx = (R.add((R.ebx >>> 0), 0x245, 32)) | 0; // 69d11b: add ebx, 0x245
        R.ebp = (R.add((R.ebp >>> 0), 0x245, 32)) | 0; // 69d121: add ebp, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69d127: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 69d129: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x69d08d; continue; } // 69d12d: jl 0x69d08d
        pc = 0x69d133; continue;
      case 0x69d133:
        R.edi = (R.pop()) | 0; // 69d133: pop edi
        R.esi = (R.pop()) | 0; // 69d134: pop esi
        R.ebp = (R.pop()) | 0; // 69d135: pop ebp
        R.ebx = (R.pop()) | 0; // 69d136: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 69d137: add esp, 0x208
        return R.ret(0); // 69d13d: ret 
      case 0x69d13e:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 69d13e: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 69d142: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 69d149: push ecx
        R.push((R.edx >>> 0)); // 69d14a: push edx
        R.push(0x0); // 69d14b: push 0
        R.push(0x0); // 69d14d: push 0
        R.push(0x9f18a4); // 69d14f: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69d154: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69d159: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 69d15c: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 69d160: lea ecx, [esp + 0x118]
        R.push(0x311e); // 69d167: push 0x311e
        R.push((R.eax >>> 0)); // 69d16c: push eax
        R.push((R.ecx >>> 0)); // 69d16d: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69d16e: call 0x90d130
        R.push((R.eax >>> 0)); // 69d173: push eax
        R.push(0x9870e8); // 69d174: push 0x9870e8
        R.push(0xae24d0); // 69d179: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69d17e: call 0x944c9f
        R.push(0x0); // 69d183: push 0
        R.push(0xae24d0); // 69d185: push 0xae24d0
        R.push(0x9870e0); // 69d18a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69d18f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69d194: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69d197: mov dword ptr [0xb67a34], 0
        pc = 0x69d1a1; continue;
      case 0x69d1a1:
        R.edi = (R.pop()) | 0; // 69d1a1: pop edi
        R.esi = (R.pop()) | 0; // 69d1a2: pop esi
        R.ebp = (R.pop()) | 0; // 69d1a3: pop ebp
        R.ebx = (R.pop()) | 0; // 69d1a4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 69d1a5: add esp, 0x208
        return R.ret(0); // 69d1ab: ret 
      default: throw new Error(`f_69d060: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
