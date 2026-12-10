// 0x94b003 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94af63=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94b003(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94b003;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94b003:
        R.push((R.ebx >>> 0)); // 94b003: push ebx
        R.push((R.esi >>> 0)); // 94b004: push esi
        R.push((R.edi >>> 0)); // 94b005: push edi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 94b006: xor esi, esi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 94b008: xor ebx, ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 94b00a: xor edi, edi
        R.sub(R.m.u32(((0xde42c0) | 0) >>> 0), (R.esi >>> 0), 32); // 94b00c: cmp dword ptr [0xde42c0], esi
        if (R.cLE) { pc = 0x94b061; continue; } // 94b012: jle 0x94b061
        pc = 0x94b014; continue;
      case 0x94b014:
        R.eax = (R.m.u32(((0xde32bc) | 0) >>> 0)) | 0; // 94b014: mov eax, dword ptr [0xde32bc]
        R.eax = (R.m.u32(((R.eax + R.esi * 4) | 0) >>> 0)) | 0; // 94b019: mov eax, dword ptr [eax + esi*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94b01c: test eax, eax
        if (R.zf) { pc = 0x94b058; continue; } // 94b01e: je 0x94b058
        pc = 0x94b020; continue;
      case 0x94b020:
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 94b020: mov ecx, dword ptr [eax + 0xc]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x83, 8); // 94b023: test cl, 0x83
        if (R.zf) { pc = 0x94b058; continue; } // 94b026: je 0x94b058
        pc = 0x94b028; continue;
      case 0x94b028:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x1, 32); // 94b028: cmp dword ptr [esp + 0x10], 1
        if (!R.zf) { pc = 0x94b03e; continue; } // 94b02d: jne 0x94b03e
        pc = 0x94b02f; continue;
      case 0x94b02f:
        R.push((R.eax >>> 0)); // 94b02f: push eax
        R.call(0x94af63, { n: 0, thisEcx: false, calleeClean: false }); // 94b030: call 0x94af63
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 94b035: cmp eax, -1
        R.ecx = (R.pop()) | 0; // 94b038: pop ecx
        if (R.zf) { pc = 0x94b058; continue; } // 94b039: je 0x94b058
        pc = 0x94b03b; continue;
      case 0x94b03b:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 94b03b: inc ebx
        pc = 0x94b058; continue; // 94b03c: jmp 0x94b058
      case 0x94b03e:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x0, 32); // 94b03e: cmp dword ptr [esp + 0x10], 0
        if (!R.zf) { pc = 0x94b058; continue; } // 94b043: jne 0x94b058
        pc = 0x94b045; continue;
      case 0x94b045:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x2, 8); // 94b045: test cl, 2
        if (R.zf) { pc = 0x94b058; continue; } // 94b048: je 0x94b058
        pc = 0x94b04a; continue;
      case 0x94b04a:
        R.push((R.eax >>> 0)); // 94b04a: push eax
        R.call(0x94af63, { n: 0, thisEcx: false, calleeClean: false }); // 94b04b: call 0x94af63
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 94b050: cmp eax, -1
        R.ecx = (R.pop()) | 0; // 94b053: pop ecx
        if (!R.zf) { pc = 0x94b058; continue; } // 94b054: jne 0x94b058
        pc = 0x94b056; continue;
      case 0x94b056:
        R.edi = (R.logic((R.edi >>> 0) | (R.eax >>> 0), 32)) | 0; // 94b056: or edi, eax
        pc = 0x94b058; continue;
      case 0x94b058:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 94b058: inc esi
        R.sub((R.esi >>> 0), R.m.u32(((0xde42c0) | 0) >>> 0), 32); // 94b059: cmp esi, dword ptr [0xde42c0]
        if (R.cL) { pc = 0x94b014; continue; } // 94b05f: jl 0x94b014
        pc = 0x94b061; continue;
      case 0x94b061:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x1, 32); // 94b061: cmp dword ptr [esp + 0x10], 1
        R.eax = ((R.ebx >>> 0)) | 0; // 94b066: mov eax, ebx
        if (R.zf) { pc = 0x94b06c; continue; } // 94b068: je 0x94b06c
        pc = 0x94b06a; continue;
      case 0x94b06a:
        R.eax = ((R.edi >>> 0)) | 0; // 94b06a: mov eax, edi
        pc = 0x94b06c; continue;
      case 0x94b06c:
        R.edi = (R.pop()) | 0; // 94b06c: pop edi
        R.esi = (R.pop()) | 0; // 94b06d: pop esi
        R.ebx = (R.pop()) | 0; // 94b06e: pop ebx
        return R.ret(0); // 94b06f: ret 
      default: throw new Error(`f_94b003: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
