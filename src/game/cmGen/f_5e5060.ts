// 0x5e5060 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 946fd8=3, 947063=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e5060(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e5060;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e5060:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 5e5060: sub esp, 8
        R.push((R.ebp >>> 0)); // 5e5063: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e5064: mov ebp, dword ptr [esp + 0x14]
        R.push((R.esi >>> 0)); // 5e5068: push esi
        R.push((R.edi >>> 0)); // 5e5069: push edi
        R.edi = ((R.ebp >>> 0)) | 0; // 5e506a: mov edi, ebp
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5e506c: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e506f: xor eax, eax
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e5071: xor edx, edx
        R.str('repne scasb'); // 5e5073: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5e5075: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5e5077: dec ecx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5e5078: xor esi, esi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e507a: test ecx, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 5e507c: mov dword ptr [esp + 0xc], edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 5e5080: mov dword ptr [esp + 0x1c], ecx
        if (R.cLE) { pc = 0x5e5148; continue; } // 5e5084: jle 0x5e5148
        pc = 0x5e508a; continue;
      case 0x5e508a:
        R.push((R.ebx >>> 0)); // 5e508a: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e508b: mov ebx, dword ptr [esp + 0x1c]
        R.edi = ((R.ebp >>> 0)) | 0; // 5e508f: mov edi, ebp
        pc = 0x5e5091; continue;
      case 0x5e5091:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e5091: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e5093: mov al, byte ptr [edi]
        R.sub((R.eax >>> 0), 0x23, 32); // 5e5095: cmp eax, 0x23
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e5098: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x5e5116; continue; } // 5e509c: jne 0x5e5116
        pc = 0x5e509e; continue;
      case 0x5e509e:
        R.eax = (((R.ecx + -0x5) | 0)) | 0; // 5e509e: lea eax, [ecx - 5]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5e50a1: cmp esi, eax
        if (!R.cL) { pc = 0x5e5116; continue; } // 5e50a3: jge 0x5e5116
        pc = 0x5e50a5; continue;
      case 0x5e50a5:
        R.sub(R.m.u8(((R.esi + R.ebp + 0x5) | 0) >>> 0), 0x23, 8); // 5e50a5: cmp byte ptr [esi + ebp + 5], 0x23
        if (!R.zf) { pc = 0x5e5116; continue; } // 5e50aa: jne 0x5e5116
        pc = 0x5e50ac; continue;
      case 0x5e50ac:
        R.ecx = (((R.m.u8(((R.esi + R.ebp + 0x1) | 0) >>> 0)) << 24 >> 24)) | 0; // 5e50ac: movsx ecx, byte ptr [esi + ebp + 1]
        R.push((R.ecx >>> 0)); // 5e50b1: push ecx
        R.call(0x947063, { n: 1, thisEcx: false, calleeClean: false }); // 5e50b2: call 0x947063
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e50b7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e50ba: test eax, eax
        if (R.zf) { pc = 0x5e5112; continue; } // 5e50bc: je 0x5e5112
        pc = 0x5e50be; continue;
      case 0x5e50be:
        R.edx = (((R.m.u8(((R.esi + R.ebp + 0x2) | 0) >>> 0)) << 24 >> 24)) | 0; // 5e50be: movsx edx, byte ptr [esi + ebp + 2]
        R.push((R.edx >>> 0)); // 5e50c3: push edx
        R.call(0x947063, { n: 1, thisEcx: false, calleeClean: false }); // 5e50c4: call 0x947063
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e50c9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e50cc: test eax, eax
        if (R.zf) { pc = 0x5e5112; continue; } // 5e50ce: je 0x5e5112
        pc = 0x5e50d0; continue;
      case 0x5e50d0:
        R.eax = (((R.m.u8(((R.esi + R.ebp + 0x3) | 0) >>> 0)) << 24 >> 24)) | 0; // 5e50d0: movsx eax, byte ptr [esi + ebp + 3]
        R.push((R.eax >>> 0)); // 5e50d5: push eax
        R.call(0x947063, { n: 1, thisEcx: false, calleeClean: false }); // 5e50d6: call 0x947063
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e50db: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e50de: test eax, eax
        if (R.zf) { pc = 0x5e5112; continue; } // 5e50e0: je 0x5e5112
        pc = 0x5e50e2; continue;
      case 0x5e50e2:
        R.ecx = (((R.m.u8(((R.esi + R.ebp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 5e50e2: movsx ecx, byte ptr [esi + ebp + 4]
        R.push((R.ecx >>> 0)); // 5e50e7: push ecx
        R.call(0x947063, { n: 1, thisEcx: false, calleeClean: false }); // 5e50e8: call 0x947063
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e50ed: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e50f0: test eax, eax
        if (R.zf) { pc = 0x5e5112; continue; } // 5e50f2: je 0x5e5112
        pc = 0x5e50f4; continue;
      case 0x5e50f4:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 5e50f4: lea edx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 5e50f8: push edx
        R.push(0x9cda78); // 5e50f9: push 0x9cda78
        R.push((R.edi >>> 0)); // 5e50fe: push edi
        R.call(0x946fd8, { n: 3, thisEcx: false, calleeClean: false }); // 5e50ff: call 0x946fd8
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5e5104: add esp, 0xc
        R.sub((R.eax >>> 0), 0x1, 32); // 5e5107: cmp eax, 1
        if (!R.zf) { pc = 0x5e5112; continue; } // 5e510a: jne 0x5e5112
        pc = 0x5e510c; continue;
      case 0x5e510c:
        R.esi = (R.add((R.esi >>> 0), 0x5, 32)) | 0; // 5e510c: add esi, 5
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 5e510f: add edi, 5
        pc = 0x5e5112; continue;
      case 0x5e5112:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e5112: mov ecx, dword ptr [esp + 0x20]
        pc = 0x5e5116; continue;
      case 0x5e5116:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e5116: mov ax, word ptr [esp + 0x14]
        R.m.w16(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5e511b: mov word ptr [ebx], ax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e511e: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e5122: inc eax
        R.ebx = (R.add((R.ebx >>> 0), 0x2, 32)) | 0; // 5e5123: add ebx, 2
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5e5126: inc esi
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5e5127: inc edi
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 5e5128: cmp esi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5e512a: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x5e5091; continue; } // 5e512e: jl 0x5e5091
        pc = 0x5e5134; continue;
      case 0x5e5134:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e5134: mov ecx, dword ptr [esp + 0x1c]
        R.edx = ((R.eax >>> 0)) | 0; // 5e5138: mov edx, eax
        R.ebx = (R.pop()) | 0; // 5e513a: pop ebx
        R.edi = (R.pop()) | 0; // 5e513b: pop edi
        R.esi = (R.pop()) | 0; // 5e513c: pop esi
        R.m.w16(((R.ecx + R.edx * 2) | 0) >>> 0, 0x0); // 5e513d: mov word ptr [ecx + edx*2], 0
        R.ebp = (R.pop()) | 0; // 5e5143: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e5144: add esp, 8
        return R.ret(0); // 5e5147: ret 
      case 0x5e5148:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e5148: mov eax, dword ptr [esp + 0x18]
        R.edi = (R.pop()) | 0; // 5e514c: pop edi
        R.esi = (R.pop()) | 0; // 5e514d: pop esi
        R.ebp = (R.pop()) | 0; // 5e514e: pop ebp
        R.m.w16(((R.eax + R.edx * 2) | 0) >>> 0, 0x0); // 5e514f: mov word ptr [eax + edx*2], 0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e5155: add esp, 8
        return R.ret(0); // 5e5158: ret 
      default: throw new Error(`f_5e5060: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
