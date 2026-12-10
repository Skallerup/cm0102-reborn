// 0x41bad0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_41bad0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x41bad0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x41bad0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 41bad0: sub esp, 8
        R.push((R.ebx >>> 0)); // 41bad3: push ebx
        R.push((R.ebp >>> 0)); // 41bad4: push ebp
        R.push((R.esi >>> 0)); // 41bad5: push esi
        R.push((R.edi >>> 0)); // 41bad6: push edi
        R.edi = (0x989866) | 0; // 41bad7: mov edi, 0x989866
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xb); // 41badc: mov dword ptr [esp + 0x14], 0xb
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 41bae4: xor ebp, ebp
        pc = 0x41bae6; continue;
      case 0x41bae6:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), (R.ebp >>> 0), 32); // 41bae6: cmp dword ptr [edi], ebp
        if (R.zf) { pc = 0x41bbfb; continue; } // 41bae8: je 0x41bbfb
        pc = 0x41baee; continue;
      case 0x41baee:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 41baee: xor eax, eax
        R.sub(R.m.u16(((R.edi + -0x2) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 41baf0: cmp word ptr [edi - 2], bp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 41baf4: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x41bbea; continue; } // 41baf8: jle 0x41bbea
        pc = 0x41bafe; continue;
      case 0x41bafe:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41bafe: movsx esi, ax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41bb01: mov eax, dword ptr [edi]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 41bb03: shl esi, 4
        R.ecx = (((R.eax + R.esi) | 0)) | 0; // 41bb06: lea ecx, [eax + esi]
        R.eax = (R.m.u32(((R.eax + R.esi + 0x8) | 0) >>> 0)) | 0; // 41bb09: mov eax, dword ptr [eax + esi + 8]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 41bb0d: cmp eax, ebp
        if (R.zf) { pc = 0x41bb62; continue; } // 41bb0f: je 0x41bb62
        pc = 0x41bb11; continue;
      case 0x41bb11:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 41bb11: xor ebx, ebx
        R.sub(R.m.u16(((R.ecx + 0x4) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 41bb13: cmp word ptr [ecx + 4], bp
        if (R.cLE) { pc = 0x41bb46; continue; } // 41bb17: jle 0x41bb46
        pc = 0x41bb19; continue;
      case 0x41bb19:
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 41bb19: mov ecx, dword ptr [ecx + 8]
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41bb1c: movsx eax, bx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 41bb1f: shl eax, 2
        R.sub(R.m.u32(((R.ecx + R.eax) | 0) >>> 0), (R.ebp >>> 0), 32); // 41bb22: cmp dword ptr [ecx + eax], ebp
        if (R.zf) { pc = 0x41bb39; continue; } // 41bb25: je 0x41bb39
        pc = 0x41bb27; continue;
      case 0x41bb27:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41bb27: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.esi + 0x8) | 0) >>> 0)) | 0; // 41bb29: mov ecx, dword ptr [edx + esi + 8]
        R.edx = (R.m.u32(((R.ecx + R.eax) | 0) >>> 0)) | 0; // 41bb2d: mov edx, dword ptr [ecx + eax]
        R.push((R.edx >>> 0)); // 41bb30: push edx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 41bb31: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41bb36: add esp, 4
        pc = 0x41bb39; continue;
      case 0x41bb39:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41bb39: mov eax, dword ptr [edi]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 41bb3b: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.eax + R.esi + 0x4) | 0) >>> 0), 16); // 41bb3c: cmp bx, word ptr [eax + esi + 4]
        R.ecx = (((R.eax + R.esi) | 0)) | 0; // 41bb41: lea ecx, [eax + esi]
        if (R.cL) { pc = 0x41bb19; continue; } // 41bb44: jl 0x41bb19
        pc = 0x41bb46; continue;
      case 0x41bb46:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41bb46: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.ecx + R.esi + 0x8) | 0) >>> 0)) | 0; // 41bb48: mov edx, dword ptr [ecx + esi + 8]
        R.push((R.edx >>> 0)); // 41bb4c: push edx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 41bb4d: call 0x9452ca
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41bb52: mov eax, dword ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41bb54: add esp, 4
        R.m.w32(((R.eax + R.esi + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 41bb57: mov dword ptr [eax + esi + 8], ebp
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41bb5b: mov ecx, dword ptr [edi]
        R.m.w16(((R.ecx + R.esi + 0x4) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 41bb5d: mov word ptr [ecx + esi + 4], bp
        pc = 0x41bb62; continue;
      case 0x41bb62:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41bb62: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.edx + R.esi + 0xc) | 0) >>> 0)) | 0; // 41bb64: mov eax, dword ptr [edx + esi + 0xc]
        R.ecx = (((R.edx + R.esi) | 0)) | 0; // 41bb68: lea ecx, [edx + esi]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 41bb6b: cmp eax, ebp
        if (R.zf) { pc = 0x41bbc0; continue; } // 41bb6d: je 0x41bbc0
        pc = 0x41bb6f; continue;
      case 0x41bb6f:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 41bb6f: xor ebx, ebx
        R.sub(R.m.u16(((R.ecx + 0x6) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 41bb71: cmp word ptr [ecx + 6], bp
        if (R.cLE) { pc = 0x41bba4; continue; } // 41bb75: jle 0x41bba4
        pc = 0x41bb77; continue;
      case 0x41bb77:
        R.ecx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 41bb77: mov ecx, dword ptr [ecx + 0xc]
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41bb7a: movsx eax, bx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 41bb7d: shl eax, 2
        R.sub(R.m.u32(((R.ecx + R.eax) | 0) >>> 0), (R.ebp >>> 0), 32); // 41bb80: cmp dword ptr [ecx + eax], ebp
        if (R.zf) { pc = 0x41bb97; continue; } // 41bb83: je 0x41bb97
        pc = 0x41bb85; continue;
      case 0x41bb85:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41bb85: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.esi + 0xc) | 0) >>> 0)) | 0; // 41bb87: mov ecx, dword ptr [edx + esi + 0xc]
        R.edx = (R.m.u32(((R.ecx + R.eax) | 0) >>> 0)) | 0; // 41bb8b: mov edx, dword ptr [ecx + eax]
        R.push((R.edx >>> 0)); // 41bb8e: push edx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 41bb8f: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41bb94: add esp, 4
        pc = 0x41bb97; continue;
      case 0x41bb97:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41bb97: mov eax, dword ptr [edi]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 41bb99: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.eax + R.esi + 0x6) | 0) >>> 0), 16); // 41bb9a: cmp bx, word ptr [eax + esi + 6]
        R.ecx = (((R.eax + R.esi) | 0)) | 0; // 41bb9f: lea ecx, [eax + esi]
        if (R.cL) { pc = 0x41bb77; continue; } // 41bba2: jl 0x41bb77
        pc = 0x41bba4; continue;
      case 0x41bba4:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41bba4: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.ecx + R.esi + 0xc) | 0) >>> 0)) | 0; // 41bba6: mov edx, dword ptr [ecx + esi + 0xc]
        R.push((R.edx >>> 0)); // 41bbaa: push edx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 41bbab: call 0x9452ca
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41bbb0: mov eax, dword ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41bbb2: add esp, 4
        R.m.w32(((R.eax + R.esi + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 41bbb5: mov dword ptr [eax + esi + 0xc], ebp
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41bbb9: mov ecx, dword ptr [edi]
        R.m.w16(((R.ecx + R.esi + 0x6) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 41bbbb: mov word ptr [ecx + esi + 6], bp
        pc = 0x41bbc0; continue;
      case 0x41bbc0:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41bbc0: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.esi) | 0) >>> 0)) | 0; // 41bbc2: mov ecx, dword ptr [edx + esi]
        R.eax = (((R.edx + R.esi) | 0)) | 0; // 41bbc5: lea eax, [edx + esi]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 41bbc8: cmp ecx, ebp
        if (R.zf) { pc = 0x41bbd7; continue; } // 41bbca: je 0x41bbd7
        pc = 0x41bbcc; continue;
      case 0x41bbcc:
        R.eax = ((R.ecx >>> 0)) | 0; // 41bbcc: mov eax, ecx
        R.push((R.eax >>> 0)); // 41bbce: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 41bbcf: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41bbd4: add esp, 4
        pc = 0x41bbd7; continue;
      case 0x41bbd7:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 41bbd7: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 41bbdb: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + -0x2) | 0) >>> 0), 16); // 41bbdc: cmp ax, word ptr [edi - 2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 41bbe0: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x41bafe; continue; } // 41bbe4: jl 0x41bafe
        pc = 0x41bbea; continue;
      case 0x41bbea:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41bbea: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 41bbec: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 41bbed: call 0x9452ca
        R.m.w32(((R.edi) | 0) >>> 0, (R.ebp >>> 0)); // 41bbf2: mov dword ptr [edi], ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41bbf4: add esp, 4
        R.m.w16(((R.edi + -0x2) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 41bbf7: mov word ptr [edi - 2], bp
        pc = 0x41bbfb; continue;
      case 0x41bbfb:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 41bbfb: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), 0xa, 32)) | 0; // 41bbff: add edi, 0xa
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 41bc02: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 41bc03: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x41bae6; continue; } // 41bc07: jne 0x41bae6
        pc = 0x41bc0d; continue;
      case 0x41bc0d:
        R.edi = (R.pop()) | 0; // 41bc0d: pop edi
        R.esi = (R.pop()) | 0; // 41bc0e: pop esi
        R.ebp = (R.pop()) | 0; // 41bc0f: pop ebp
        R.ebx = (R.pop()) | 0; // 41bc10: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 41bc11: add esp, 8
        return R.ret(0); // 41bc14: ret 
      default: throw new Error(`f_41bad0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
