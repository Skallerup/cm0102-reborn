// 0x6d5a70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6bcbd0=3tc, 70df20=0t, 70df40=0t, 714d30=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d5a70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d5a70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d5a70:
        R.push((R.ebx >>> 0)); // 6d5a70: push ebx
        R.push((R.esi >>> 0)); // 6d5a71: push esi
        R.push((R.edi >>> 0)); // 6d5a72: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6d5a73: mov edi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d5a75: mov ecx, dword ptr [esp + 0x10]
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6d5a79: call 0x714d30
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d5a7e: movsx ecx, al
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6d5a81: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d5a88: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d5a8a: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d5a8d: sub eax, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d5a8f: xor bl, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d5a91: lea eax, [eax + eax*4]
        R.esi = (((R.edi + R.eax * 8 + 0x4796) | 0)) | 0; // 6d5a94: lea esi, [edi + eax*8 + 0x4796]
        pc = 0x6d5a9b; continue;
      case 0x6d5a9b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d5a9b: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d5a9e: test al, al
        if (R.cL) { pc = 0x6d5acb; continue; } // 6d5aa0: jl 0x6d5acb
        pc = 0x6d5aa2; continue;
      case 0x6d5aa2:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d5aa2: mov ecx, esi
        R.call(0x70df40, { n: 0, thisEcx: true, calleeClean: false }); // 6d5aa4: call 0x70df40
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d5aa9: test al, al
        if (R.zf) { pc = 0x6d5acb; continue; } // 6d5aab: je 0x6d5acb
        pc = 0x6d5aad; continue;
      case 0x6d5aad:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d5aad: mov ecx, esi
        R.call(0x70df20, { n: 0, thisEcx: true, calleeClean: false }); // 6d5aaf: call 0x70df20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d5ab4: test al, al
        if (!R.zf) { pc = 0x6d5acb; continue; } // 6d5ab6: jne 0x6d5acb
        pc = 0x6d5ab8; continue;
      case 0x6d5ab8:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6d5ab8: lea ecx, [esp + 0x10]
        R.push(0x0); // 6d5abc: push 0
        R.push((R.ecx >>> 0)); // 6d5abe: push ecx
        R.push((R.esi >>> 0)); // 6d5abf: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 6d5ac0: mov ecx, edi
        R.call(0x6bcbd0, { n: 3, thisEcx: true, calleeClean: true }); // 6d5ac2: call 0x6bcbd0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d5ac7: test al, al
        if (R.zf) { pc = 0x6d5ae0; continue; } // 6d5ac9: je 0x6d5ae0
        pc = 0x6d5acb; continue;
      case 0x6d5acb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d5acb: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6d5acd: add esi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6d5ad3: cmp bl, 0x14
        if (R.cL) { pc = 0x6d5a9b; continue; } // 6d5ad6: jl 0x6d5a9b
        pc = 0x6d5ad8; continue;
      case 0x6d5ad8:
        R.edi = (R.pop()) | 0; // 6d5ad8: pop edi
        R.esi = (R.pop()) | 0; // 6d5ad9: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d5ada: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6d5adc: pop ebx
        return R.ret(1); // 6d5add: ret 4
      case 0x6d5ae0:
        R.eax = ((R.esi >>> 0)) | 0; // 6d5ae0: mov eax, esi
        R.edi = (R.pop()) | 0; // 6d5ae2: pop edi
        R.esi = (R.pop()) | 0; // 6d5ae3: pop esi
        R.ebx = (R.pop()) | 0; // 6d5ae4: pop ebx
        return R.ret(1); // 6d5ae5: ret 4
      default: throw new Error(`f_6d5a70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
