// 0x41bfb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7fee80=0t, 7feeb0=1tc, 90bde0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_41bfb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x41bfb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x41bfb0:
        R.push((R.ecx >>> 0)); // 41bfb0: push ecx
        R.push((R.ebx >>> 0)); // 41bfb1: push ebx
        R.push((R.ebp >>> 0)); // 41bfb2: push ebp
        R.push((R.esi >>> 0)); // 41bfb3: push esi
        R.push((R.edi >>> 0)); // 41bfb4: push edi
        R.ecx = (0xb74450) | 0; // 41bfb5: mov ecx, 0xb74450
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 41bfba: mov dword ptr [esp + 0x10], 0
        R.call(0x7fee80, { n: 0, thisEcx: true, calleeClean: false }); // 41bfc2: call 0x7fee80
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x5c, 8); // 41bfc7: cmp byte ptr [eax], 0x5c
        if (R.zf) { pc = 0x41bfdf; continue; } // 41bfca: je 0x41bfdf
        pc = 0x41bfcc; continue;
      case 0x41bfcc:
        R.ecx = (0xb74450) | 0; // 41bfcc: mov ecx, 0xb74450
        R.call(0x7fee80, { n: 0, thisEcx: true, calleeClean: false }); // 41bfd1: call 0x7fee80
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 41bfd6: cmp byte ptr [eax], 0
        if (!R.zf) { pc = 0x41c082; continue; } // 41bfd9: jne 0x41c082
        pc = 0x41bfdf; continue;
      case 0x41bfdf:
        R.eax = (R.m.u32(((0x989858) | 0) >>> 0)) | 0; // 41bfdf: mov eax, dword ptr [0x989858]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41bfe4: test eax, eax
        if (R.zf) { pc = 0x41c073; continue; } // 41bfe6: je 0x41c073
        pc = 0x41bfec; continue;
      case 0x41bfec:
        R.push(0x6); // 41bfec: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41bfee: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41bff3: add esp, 4
        R.ebx = ((R.eax >>> 0)) | 0; // 41bff6: mov ebx, eax
        pc = 0x41bff8; continue;
      case 0x41bff8:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41bff8: movsx eax, bx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 41bffb: lea esi, [eax + eax*4]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 41bffe: shl esi, 1
        R.eax = (R.m.u32(((R.esi + 0x989866) | 0) >>> 0)) | 0; // 41c000: mov eax, dword ptr [esi + 0x989866]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41c006: test eax, eax
        if (R.zf) { pc = 0x41c059; continue; } // 41c008: je 0x41c059
        pc = 0x41c00a; continue;
      case 0x41c00a:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2, 16); // 41c00a: cmp bx, 2
        if (R.zf) { pc = 0x41c059; continue; } // 41c00e: je 0x41c059
        pc = 0x41c010; continue;
      case 0x41c010:
        R.eax = (((R.m.u16(((R.esi + 0x989864) | 0) >>> 0)) << 16 >> 16)) | 0; // 41c010: movsx eax, word ptr [esi + 0x989864]
        R.push((R.eax >>> 0)); // 41c017: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41c018: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x989866) | 0) >>> 0)) | 0; // 41c01d: mov ecx, dword ptr [esi + 0x989866]
        R.ebp = ((R.eax >>> 0)) | 0; // 41c023: mov ebp, eax
        R.edi = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41c025: movsx edi, bp
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 41c028: shl edi, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41c02b: add esp, 4
        R.eax = (((R.ecx + R.edi) | 0)) | 0; // 41c02e: lea eax, [ecx + edi]
        R.ecx = (R.m.u32(((R.ecx + R.edi + 0x8) | 0) >>> 0)) | 0; // 41c031: mov ecx, dword ptr [ecx + edi + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 41c035: test ecx, ecx
        if (R.zf) { pc = 0x41c059; continue; } // 41c037: je 0x41c059
        pc = 0x41c039; continue;
      case 0x41c039:
        R.edx = (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 41c039: movsx edx, word ptr [eax + 4]
        R.push((R.edx >>> 0)); // 41c03d: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41c03e: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x989866) | 0) >>> 0)) | 0; // 41c043: mov ecx, dword ptr [esi + 0x989866]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41c049: add esp, 4
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41c04c: movsx edx, ax
        R.ecx = (R.m.u32(((R.ecx + R.edi + 0x8) | 0) >>> 0)) | 0; // 41c04f: mov ecx, dword ptr [ecx + edi + 8]
        R.sub(R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0), 0x0, 32); // 41c053: cmp dword ptr [ecx + edx*4], 0
        if (!R.zf) { pc = 0x41c088; continue; } // 41c057: jne 0x41c088
        pc = 0x41c059; continue;
      case 0x41c059:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 41c059: mov edx, dword ptr [esp + 0x10]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 41c05d: inc edx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 41c05e: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), 0x6, 16); // 41c05f: cmp bx, 6
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 41c063: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x41c06b; continue; } // 41c067: jl 0x41c06b
        pc = 0x41c069; continue;
      case 0x41c069:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 41c069: xor ebx, ebx
        pc = 0x41c06b; continue;
      case 0x41c06b:
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0x6, 16); // 41c06b: cmp word ptr [esp + 0x10], 6
        if (R.cL) { pc = 0x41bff8; continue; } // 41c071: jl 0x41bff8
        pc = 0x41c073; continue;
      case 0x41c073:
        R.push(0x989adc); // 41c073: push 0x989adc
        R.ecx = (0xb74450) | 0; // 41c078: mov ecx, 0xb74450
        R.call(0x7feeb0, { n: 1, thisEcx: true, calleeClean: true }); // 41c07d: call 0x7feeb0
        pc = 0x41c082; continue;
      case 0x41c082:
        R.edi = (R.pop()) | 0; // 41c082: pop edi
        R.esi = (R.pop()) | 0; // 41c083: pop esi
        R.ebp = (R.pop()) | 0; // 41c084: pop ebp
        R.ebx = (R.pop()) | 0; // 41c085: pop ebx
        R.ecx = (R.pop()) | 0; // 41c086: pop ecx
        return R.ret(0); // 41c087: ret 
      case 0x41c088:
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41c088: movsx ecx, bx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41c08b: movsx eax, ax
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 41c08e: lea edx, [ecx + ecx*4]
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41c091: movsx ecx, bp
        R.edx = (R.m.u32(((R.edx * 2 + 0x989866) | 0) >>> 0)) | 0; // 41c094: mov edx, dword ptr [edx*2 + 0x989866]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 41c09b: shl ecx, 4
        R.ecx = (R.m.u32(((R.edx + R.ecx + 0x8) | 0) >>> 0)) | 0; // 41c09e: mov ecx, dword ptr [edx + ecx + 8]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 41c0a2: mov edx, dword ptr [ecx + eax*4]
        R.push((R.edx >>> 0)); // 41c0a5: push edx
        R.push(0x9899e0); // 41c0a6: push 0x9899e0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 41c0ab: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 41c0b0: add esp, 8
        R.ecx = (0xb74450) | 0; // 41c0b3: mov ecx, 0xb74450
        R.push((R.eax >>> 0)); // 41c0b8: push eax
        R.call(0x7feeb0, { n: 1, thisEcx: true, calleeClean: true }); // 41c0b9: call 0x7feeb0
        R.edi = (R.pop()) | 0; // 41c0be: pop edi
        R.esi = (R.pop()) | 0; // 41c0bf: pop esi
        R.ebp = (R.pop()) | 0; // 41c0c0: pop ebp
        R.ebx = (R.pop()) | 0; // 41c0c1: pop ebx
        R.ecx = (R.pop()) | 0; // 41c0c2: pop ecx
        return R.ret(0); // 41c0c3: ret 
      default: throw new Error(`f_41bfb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
