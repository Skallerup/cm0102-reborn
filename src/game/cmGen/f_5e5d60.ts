// 0x5e5d60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e5d60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e5d60;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e5d60:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e5d60: mov cx, word ptr [esp + 4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e5d65: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 5e5d67: cmp cx, -1
        R.push((R.esi >>> 0)); // 5e5d6b: push esi
        if (!R.zf) { pc = 0x5e5d70; continue; } // 5e5d6c: jne 0x5e5d70
        pc = 0x5e5d6e; continue;
      case 0x5e5d6e:
        R.esi = (R.pop()) | 0; // 5e5d6e: pop esi
        return R.ret(0); // 5e5d6f: ret 
      case 0x5e5d70:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e5d70: movsx ecx, cx
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5e5d73: lea edx, [ecx + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 5e5d76: shl edx, 8
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e5d79: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5e5d7b: mov ecx, dword ptr [esp + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e5d7f: test ecx, ecx
        R.esi = (((R.edx * 4 + 0xae1dac) | 0)) | 0; // 5e5d81: lea esi, [edx*4 + 0xae1dac]
        if (!R.zf) { pc = 0x5e5d8e; continue; } // 5e5d88: jne 0x5e5d8e
        pc = 0x5e5d8a; continue;
      case 0x5e5d8a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e5d8a: xor eax, eax
        R.esi = (R.pop()) | 0; // 5e5d8c: pop esi
        return R.ret(0); // 5e5d8d: ret 
      case 0x5e5d8e:
        R.push((R.edi >>> 0)); // 5e5d8e: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e5d8f: mov edi, dword ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edi * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e5d93: mov dx, word ptr [ecx + edi*2]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 5e5d97: test dx, dx
        if (R.zf) { pc = 0x5e5dec; continue; } // 5e5d9a: je 0x5e5dec
        pc = 0x5e5d9c; continue;
      case 0x5e5d9c:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edi * 2 + -0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e5d9c: mov cx, word ptr [ecx + edi*2 - 2]
        R.eax = ((R.edx >>> 0)) | 0; // 5e5da1: mov eax, edx
        R.sub(((R.ecx >>> 0) & 0xffff), 0x7c, 16); // 5e5da3: cmp cx, 0x7c
        if (!R.zf) { pc = 0x5e5dae; continue; } // 5e5da7: jne 0x5e5dae
        pc = 0x5e5da9; continue;
      case 0x5e5da9:
        R.ecx = (0x20) | 0; // 5e5da9: mov ecx, 0x20
        pc = 0x5e5dae; continue;
      case 0x5e5dae:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7c, 16); // 5e5dae: cmp ax, 0x7c
        if (!R.zf) { pc = 0x5e5db9; continue; } // 5e5db2: jne 0x5e5db9
        pc = 0x5e5db4; continue;
      case 0x5e5db4:
        R.eax = (0x20) | 0; // 5e5db4: mov eax, 0x20
        pc = 0x5e5db9; continue;
      case 0x5e5db9:
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5e5db9: and eax, 0xffff
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e5dbe: and ecx, 0xffff
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 5e5dc4: lea edi, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi + 0x284) | 0) >>> 0)) | 0; // 5e5dc7: mov eax, dword ptr [esi + 0x284]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5e5dcd: lea ecx, [ecx + ecx*4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5e5dd0: lea eax, [eax + eax*2]
        R.edx = R.eax < 0 ? -1 : 0; // 5e5dd3: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 5e5dd4: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e5dd7: add eax, edx
        R.edx = (R.m.u32(((R.esi + R.edi * 4 + 0xc) | 0) >>> 0)) | 0; // 5e5dd9: mov edx, dword ptr [esi + edi*4 + 0xc]
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 5e5ddd: sar eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e5de0: sub eax, edx
        R.edx = (R.m.u32(((R.esi + R.ecx * 4 + 0x10) | 0) >>> 0)) | 0; // 5e5de2: mov edx, dword ptr [esi + ecx*4 + 0x10]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e5de6: sub eax, edx
        if (!R.sf) { pc = 0x5e5dec; continue; } // 5e5de8: jns 0x5e5dec
        pc = 0x5e5dea; continue;
      case 0x5e5dea:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e5dea: xor eax, eax
        pc = 0x5e5dec; continue;
      case 0x5e5dec:
        R.edi = (R.pop()) | 0; // 5e5dec: pop edi
        R.esi = (R.pop()) | 0; // 5e5ded: pop esi
        return R.ret(0); // 5e5dee: ret 
      default: throw new Error(`f_5e5d60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
