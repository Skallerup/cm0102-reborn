// 0x94b1e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944e46=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94b1e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94b1e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94b1e0:
        R.edx = (R.m.u32(((0xde42c0) | 0) >>> 0)) | 0; // 94b1e0: mov edx, dword ptr [0xde42c0]
        R.push((R.ebx >>> 0)); // 94b1e6: push ebx
        R.push((R.ebp >>> 0)); // 94b1e7: push ebp
        R.push((R.esi >>> 0)); // 94b1e8: push esi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 94b1e9: xor ebp, ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 94b1eb: xor esi, esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94b1ed: xor eax, eax
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 94b1ef: cmp edx, ebp
        R.push((R.edi >>> 0)); // 94b1f1: push edi
        if (R.cLE) { pc = 0x94b251; continue; } // 94b1f2: jle 0x94b251
        pc = 0x94b1f4; continue;
      case 0x94b1f4:
        R.ebx = (R.m.u32(((0xde32bc) | 0) >>> 0)) | 0; // 94b1f4: mov ebx, dword ptr [0xde32bc]
        R.edi = ((R.ebx >>> 0)) | 0; // 94b1fa: mov edi, ebx
        pc = 0x94b1fc; continue;
      case 0x94b1fc:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 94b1fc: mov ecx, dword ptr [edi]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 94b1fe: cmp ecx, ebp
        if (R.zf) { pc = 0x94b217; continue; } // 94b200: je 0x94b217
        pc = 0x94b202; continue;
      case 0x94b202:
        R.logic(R.m.u8(((R.ecx + 0xc) | 0) >>> 0) & 0x83, 8); // 94b202: test byte ptr [ecx + 0xc], 0x83
        if (R.zf) { pc = 0x94b212; continue; } // 94b206: je 0x94b212
        pc = 0x94b208; continue;
      case 0x94b208:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 94b208: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 94b209: add edi, 4
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 94b20c: cmp eax, edx
        if (R.cL) { pc = 0x94b1fc; continue; } // 94b20e: jl 0x94b1fc
        pc = 0x94b210; continue;
      case 0x94b210:
        pc = 0x94b251; continue; // 94b210: jmp 0x94b251
      case 0x94b212:
        R.esi = (R.m.u32(((R.ebx + R.eax * 4) | 0) >>> 0)) | 0; // 94b212: mov esi, dword ptr [ebx + eax*4]
        pc = 0x94b23b; continue; // 94b215: jmp 0x94b23b
      case 0x94b217:
        R.edi = ((R.eax >>> 0)) | 0; // 94b217: mov edi, eax
        R.push(0x20); // 94b219: push 0x20
        R.edi = (R.shl((R.edi >>> 0), 0x2, 32)) | 0; // 94b21b: shl edi, 2
        R.call(0x944e46, { n: 0, thisEcx: false, calleeClean: false }); // 94b21e: call 0x944e46
        R.ecx = (R.pop()) | 0; // 94b223: pop ecx
        R.ecx = (R.m.u32(((0xde32bc) | 0) >>> 0)) | 0; // 94b224: mov ecx, dword ptr [0xde32bc]
        R.m.w32(((R.edi + R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 94b22a: mov dword ptr [edi + ecx], eax
        R.eax = (R.m.u32(((0xde32bc) | 0) >>> 0)) | 0; // 94b22d: mov eax, dword ptr [0xde32bc]
        R.edi = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 94b232: mov edi, dword ptr [edi + eax]
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 94b235: cmp edi, ebp
        if (R.zf) { pc = 0x94b251; continue; } // 94b237: je 0x94b251
        pc = 0x94b239; continue;
      case 0x94b239:
        R.esi = ((R.edi >>> 0)) | 0; // 94b239: mov esi, edi
        pc = 0x94b23b; continue;
      case 0x94b23b:
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 94b23b: cmp esi, ebp
        if (R.zf) { pc = 0x94b251; continue; } // 94b23d: je 0x94b251
        pc = 0x94b23f; continue;
      case 0x94b23f:
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, R.logic(R.m.u32(((R.esi + 0x10) | 0) >>> 0) | 0xffffffff, 32)); // 94b23f: or dword ptr [esi + 0x10], 0xffffffff
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 94b243: mov dword ptr [esi + 4], ebp
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 94b246: mov dword ptr [esi + 0xc], ebp
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 94b249: mov dword ptr [esi + 8], ebp
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebp >>> 0)); // 94b24c: mov dword ptr [esi], ebp
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 94b24e: mov dword ptr [esi + 0x1c], ebp
        pc = 0x94b251; continue;
      case 0x94b251:
        R.eax = ((R.esi >>> 0)) | 0; // 94b251: mov eax, esi
        R.edi = (R.pop()) | 0; // 94b253: pop edi
        R.esi = (R.pop()) | 0; // 94b254: pop esi
        R.ebp = (R.pop()) | 0; // 94b255: pop ebp
        R.ebx = (R.pop()) | 0; // 94b256: pop ebx
        return R.ret(0); // 94b257: ret 
      default: throw new Error(`f_94b1e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
