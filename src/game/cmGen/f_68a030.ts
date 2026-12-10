// 0x68a030 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68a030(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68a030;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x68a030:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 68a030: mov eax, dword ptr [esp + 0xc]
        R.ecx = (R.m.u32(((0x9cf6e8) | 0) >>> 0)) | 0; // 68a034: mov ecx, dword ptr [0x9cf6e8]
        R.push((R.ebx >>> 0)); // 68a03a: push ebx
        R.push((R.esi >>> 0)); // 68a03b: push esi
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 68a03c: cmp eax, ecx
        R.push((R.edi >>> 0)); // 68a03e: push edi
        if (!R.zf) { pc = 0x68a065; continue; } // 68a03f: jne 0x68a065
        pc = 0x68a041; continue;
      case 0x68a041:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68a041: mov eax, dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), 0x2, 32); // 68a045: cmp eax, 2
        if (!R.zf) { pc = 0x68a053; continue; } // 68a048: jne 0x68a053
        pc = 0x68a04a; continue;
      case 0x68a04a:
        R.edi = (R.pop()) | 0; // 68a04a: pop edi
        R.esi = (R.pop()) | 0; // 68a04b: pop esi
        R.eax = (0x4) | 0; // 68a04c: mov eax, 4
        R.ebx = (R.pop()) | 0; // 68a051: pop ebx
        return R.ret(0); // 68a052: ret 
      case 0x68a053:
        R.sub((R.eax >>> 0), 0x5, 32); // 68a053: cmp eax, 5
        if (!R.zf) { pc = 0x68a157; continue; } // 68a056: jne 0x68a157
        pc = 0x68a05c; continue;
      case 0x68a05c:
        R.edi = (R.pop()) | 0; // 68a05c: pop edi
        R.esi = (R.pop()) | 0; // 68a05d: pop esi
        R.eax = (0x3) | 0; // 68a05e: mov eax, 3
        R.ebx = (R.pop()) | 0; // 68a063: pop ebx
        return R.ret(0); // 68a064: ret 
      case 0x68a065:
        R.sub(R.m.u16(((R.esp + 0x20) | 0) >>> 0), 0x2, 16); // 68a065: cmp word ptr [esp + 0x20], 2
        if (R.cL) { pc = 0x68a153; continue; } // 68a06b: jl 0x68a153
        pc = 0x68a071; continue;
      case 0x68a071:
        R.sub(R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 0x8, 16); // 68a071: cmp word ptr [esp + 0x1c], 8
        if (R.cL) { pc = 0x68a153; continue; } // 68a077: jl 0x68a153
        pc = 0x68a07d; continue;
      case 0x68a07d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a07d: mov al, byte ptr [esp + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 68a081: test al, 0x40
        if (R.zf) { pc = 0x68a090; continue; } // 68a083: je 0x68a090
        pc = 0x68a085; continue;
      case 0x68a085:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68a085: mov ecx, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 68a089: pop edi
        R.esi = (R.pop()) | 0; // 68a08a: pop esi
        R.ebx = (R.pop()) | 0; // 68a08b: pop ebx
        R.eax = (((R.ecx + 0x1) | 0)) | 0; // 68a08c: lea eax, [ecx + 1]
        return R.ret(0); // 68a08f: ret 
      case 0x68a090:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 68a090: test al, 0x80
        if (R.zf) { pc = 0x68a0be; continue; } // 68a092: je 0x68a0be
        pc = 0x68a094; continue;
      case 0x68a094:
        R.esi = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a094: movsx esi, word ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68a099: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.esi >>> 0)) | 0; // 68a09d: mov eax, esi
        R.edx = R.eax < 0 ? -1 : 0; // 68a09f: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 68a0a0: sub eax, edx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 68a0a2: inc ecx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 68a0a3: sar eax, 1
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 68a0a5: cmp ecx, eax
        if (!R.zf) { pc = 0x68a0b0; continue; } // 68a0a7: jne 0x68a0b0
        pc = 0x68a0a9; continue;
      case 0x68a0a9:
        R.eax = (((R.esi + -0x1) | 0)) | 0; // 68a0a9: lea eax, [esi - 1]
        R.edi = (R.pop()) | 0; // 68a0ac: pop edi
        R.esi = (R.pop()) | 0; // 68a0ad: pop esi
        R.ebx = (R.pop()) | 0; // 68a0ae: pop ebx
        return R.ret(0); // 68a0af: ret 
      case 0x68a0b0:
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 68a0b0: cmp ecx, esi
        if (R.zf) { pc = 0x68a158; continue; } // 68a0b2: je 0x68a158
        pc = 0x68a0b8; continue;
      case 0x68a0b8:
        R.edi = (R.pop()) | 0; // 68a0b8: pop edi
        R.esi = (R.pop()) | 0; // 68a0b9: pop esi
        R.eax = ((R.ecx >>> 0)) | 0; // 68a0ba: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 68a0bc: pop ebx
        return R.ret(0); // 68a0bd: ret 
      case 0x68a0be:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 68a0be: mov edi, dword ptr [esp + 0x14]
        R.eax = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 68a0c2: movsx eax, byte ptr [edi]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 68a0c5: dec eax
        if (R.zf) { pc = 0x68a13b; continue; } // 68a0c6: je 0x68a13b
        pc = 0x68a0c8; continue;
      case 0x68a0c8:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 68a0c8: dec eax
        if (R.zf) { pc = 0x68a123; continue; } // 68a0c9: je 0x68a123
        pc = 0x68a0cb; continue;
      case 0x68a0cb:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 68a0cb: dec eax
        if (R.zf) { pc = 0x68a10a; continue; } // 68a0cc: je 0x68a10a
        pc = 0x68a0ce; continue;
      case 0x68a0ce:
        R.esi = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a0ce: movsx esi, word ptr [esp + 0x24]
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68a0d3: mov ebx, dword ptr [esp + 0x10]
        R.edx = (((R.esi + -0x5) | 0)) | 0; // 68a0d7: lea edx, [esi - 5]
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 68a0da: cmp ebx, edx
        if (!R.cL) { pc = 0x68a0ed; continue; } // 68a0dc: jge 0x68a0ed
        pc = 0x68a0de; continue;
      case 0x68a0de:
        R.push(0x4); // 68a0de: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68a0e0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68a0e5: add esp, 4
        R.sub((R.eax >>> 0), 0x2, 32); // 68a0e8: cmp eax, 2
        if (!R.cL) { pc = 0x68a0fa; continue; } // 68a0eb: jge 0x68a0fa
        pc = 0x68a0ed; continue;
      case 0x68a0ed:
        R.eax = (((R.ebx + 0x1) | 0)) | 0; // 68a0ed: lea eax, [ebx + 1]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 68a0f0: cmp eax, esi
        if (R.cL) { pc = 0x68a158; continue; } // 68a0f2: jl 0x68a158
        pc = 0x68a0f4; continue;
      case 0x68a0f4:
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 68a0f4: sub eax, esi
        R.edi = (R.pop()) | 0; // 68a0f6: pop edi
        R.esi = (R.pop()) | 0; // 68a0f7: pop esi
        R.ebx = (R.pop()) | 0; // 68a0f8: pop ebx
        return R.ret(0); // 68a0f9: ret 
      case 0x68a0fa:
        R.eax = (((R.ebx + 0x3) | 0)) | 0; // 68a0fa: lea eax, [ebx + 3]
        R.m.w8(((R.edi) | 0) >>> 0, 0x1); // 68a0fd: mov byte ptr [edi], 1
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 68a100: cmp eax, esi
        if (R.cL) { pc = 0x68a158; continue; } // 68a102: jl 0x68a158
        pc = 0x68a104; continue;
      case 0x68a104:
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 68a104: sub eax, esi
        R.edi = (R.pop()) | 0; // 68a106: pop edi
        R.esi = (R.pop()) | 0; // 68a107: pop esi
        R.ebx = (R.pop()) | 0; // 68a108: pop ebx
        return R.ret(0); // 68a109: ret 
      case 0x68a10a:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68a10a: mov eax, dword ptr [esp + 0x10]
        R.m.w8(((R.edi) | 0) >>> 0, 0x0); // 68a10e: mov byte ptr [edi], 0
        R.ecx = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a111: movsx ecx, word ptr [esp + 0x24]
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 68a116: add eax, 3
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 68a119: cmp eax, ecx
        if (R.cL) { pc = 0x68a158; continue; } // 68a11b: jl 0x68a158
        pc = 0x68a11d; continue;
      case 0x68a11d:
        R.edi = (R.pop()) | 0; // 68a11d: pop edi
        R.esi = (R.pop()) | 0; // 68a11e: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 68a11f: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 68a121: pop ebx
        return R.ret(0); // 68a122: ret 
      case 0x68a123:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68a123: mov ecx, dword ptr [esp + 0x10]
        R.m.w8(((R.edi) | 0) >>> 0, 0x3); // 68a127: mov byte ptr [edi], 3
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 68a12a: lea eax, [ecx - 1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68a12d: test eax, eax
        if (!R.cL) { pc = 0x68a158; continue; } // 68a12f: jge 0x68a158
        pc = 0x68a131; continue;
      case 0x68a131:
        R.eax = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a131: movsx eax, word ptr [esp + 0x24]
        R.edi = (R.pop()) | 0; // 68a136: pop edi
        R.esi = (R.pop()) | 0; // 68a137: pop esi
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 68a138: dec eax
        R.ebx = (R.pop()) | 0; // 68a139: pop ebx
        return R.ret(0); // 68a13a: ret 
      case 0x68a13b:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68a13b: mov edx, dword ptr [esp + 0x10]
        R.m.w8(((R.edi) | 0) >>> 0, 0x2); // 68a13f: mov byte ptr [edi], 2
        R.eax = (((R.edx + -0x1) | 0)) | 0; // 68a142: lea eax, [edx - 1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68a145: test eax, eax
        if (!R.cL) { pc = 0x68a158; continue; } // 68a147: jge 0x68a158
        pc = 0x68a149; continue;
      case 0x68a149:
        R.eax = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a149: movsx eax, word ptr [esp + 0x24]
        R.edi = (R.pop()) | 0; // 68a14e: pop edi
        R.esi = (R.pop()) | 0; // 68a14f: pop esi
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 68a150: dec eax
        R.ebx = (R.pop()) | 0; // 68a151: pop ebx
        return R.ret(0); // 68a152: ret 
      case 0x68a153:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68a153: mov eax, dword ptr [esp + 0x10]
        pc = 0x68a157; continue;
      case 0x68a157:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 68a157: inc eax
        pc = 0x68a158; continue;
      case 0x68a158:
        R.edi = (R.pop()) | 0; // 68a158: pop edi
        R.esi = (R.pop()) | 0; // 68a159: pop esi
        R.ebx = (R.pop()) | 0; // 68a15a: pop ebx
        return R.ret(0); // 68a15b: ret 
      default: throw new Error(`f_68a030: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
