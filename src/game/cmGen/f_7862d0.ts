// 0x7862d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 785d40=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7862d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7862d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7862d0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7862d0: sub esp, 0x200
        R.push((R.ebp >>> 0)); // 7862d6: push ebp
        R.push((R.esi >>> 0)); // 7862d7: push esi
        R.push((R.edi >>> 0)); // 7862d8: push edi
        R.edi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 7862d9: mov edi, dword ptr [esp + 0x210]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7862e0: xor esi, esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 7862e2: mov ebp, ecx
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 7862e4: cmp edi, esi
        if (!R.zf) { pc = 0x786318; continue; } // 7862e6: jne 0x786318
        pc = 0x7862e8; continue;
      case 0x7862e8:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 7862e8: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7862ec: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 7862f3: push eax
        R.push((R.ecx >>> 0)); // 7862f4: push ecx
        R.push((R.esi >>> 0)); // 7862f5: push esi
        R.push((R.esi >>> 0)); // 7862f6: push esi
        R.push(0xa693ec); // 7862f7: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7862fc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786301: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 786304: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 786308: lea eax, [esp + 0x10c]
        R.push(0x205b); // 78630f: push 0x205b
        R.push((R.edx >>> 0)); // 786314: push edx
        R.push((R.eax >>> 0)); // 786315: push eax
        pc = 0x78634f; continue; // 786316: jmp 0x78634f
      case 0x786318:
        R.sub(R.m.u32(((R.esp + 0x214) | 0) >>> 0), (R.esi >>> 0), 32); // 786318: cmp dword ptr [esp + 0x214], esi
        if (!R.zf) { pc = 0x78638b; continue; } // 78631f: jne 0x78638b
        pc = 0x786321; continue;
      case 0x786321:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 786321: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 786328: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 78632c: push ecx
        R.push((R.edx >>> 0)); // 78632d: push edx
        R.push((R.esi >>> 0)); // 78632e: push esi
        R.push((R.esi >>> 0)); // 78632f: push esi
        R.push(0xa693ec); // 786330: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 786335: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 78633a: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 78633d: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 786344: lea ecx, [esp + 0xc]
        R.push(0x2063); // 786348: push 0x2063
        R.push((R.eax >>> 0)); // 78634d: push eax
        R.push((R.ecx >>> 0)); // 78634e: push ecx
        pc = 0x78634f; continue;
      case 0x78634f:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 78634f: call 0x90d130
        R.push((R.eax >>> 0)); // 786354: push eax
        R.push(0x9870e8); // 786355: push 0x9870e8
        R.push(0xae24d0); // 78635a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 78635f: call 0x944c9f
        R.push((R.esi >>> 0)); // 786364: push esi
        R.push(0xae24d0); // 786365: push 0xae24d0
        R.push(0x9870e0); // 78636a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 78636f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 786374: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 786377: mov dword ptr [0xb67a34], esi
        pc = 0x78637d; continue;
      case 0x78637d:
        R.edi = (R.pop()) | 0; // 78637d: pop edi
        R.esi = (R.pop()) | 0; // 78637e: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 78637f: xor eax, eax
        R.ebp = (R.pop()) | 0; // 786381: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 786382: add esp, 0x200
        return R.ret(2); // 786388: ret 8
      case 0x78638b:
        R.m.w8(((R.edi + 0xde) | 0) >>> 0, 0x1); // 78638b: mov byte ptr [edi + 0xde], 1
        pc = 0x786392; continue;
      case 0x786392:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 786392: mov edx, dword ptr [0xae2364]
        R.eax = (((R.edx + R.esi + -0x10) | 0)) | 0; // 786398: lea eax, [edx + esi - 0x10]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 78639c: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 78639f: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7863a2: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7863a5: mov eax, dword ptr [0xae23bc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7863aa: mov cl, byte ptr [eax + edx*2 + 0x5f]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7863ae: lea eax, [eax + edx*2]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 7863b1: cmp cl, 1
        if (!R.zf) { pc = 0x7863d8; continue; } // 7863b4: jne 0x7863d8
        pc = 0x7863b6; continue;
      case 0x7863b6:
        R.ecx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7863b6: mov ecx, dword ptr [eax + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7863b9: test ecx, ecx
        if (R.zf) { pc = 0x7863d8; continue; } // 7863bb: je 0x7863d8
        pc = 0x7863bd; continue;
      case 0x7863bd:
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 7863bd: mov edx, dword ptr [esp + 0x214]
        R.sub(R.m.u32(((R.ecx + 0x57) | 0) >>> 0), (R.edx >>> 0), 32); // 7863c4: cmp dword ptr [ecx + 0x57], edx
        if (!R.zf) { pc = 0x7863d8; continue; } // 7863c7: jne 0x7863d8
        pc = 0x7863c9; continue;
      case 0x7863c9:
        R.push(0x0); // 7863c9: push 0
        R.push((R.eax >>> 0)); // 7863cb: push eax
        R.push((R.edi >>> 0)); // 7863cc: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 7863cd: mov ecx, ebp
        R.call(0x785d40, { n: 3, thisEcx: true, calleeClean: true }); // 7863cf: call 0x785d40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7863d4: test eax, eax
        if (R.zf) { pc = 0x78637d; continue; } // 7863d6: je 0x78637d
        pc = 0x7863d8; continue;
      case 0x7863d8:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7863d8: inc esi
        R.sub((R.esi >>> 0), 0x10, 32); // 7863d9: cmp esi, 0x10
        if (R.cL) { pc = 0x786392; continue; } // 7863dc: jl 0x786392
        pc = 0x7863de; continue;
      case 0x7863de:
        R.edi = (R.pop()) | 0; // 7863de: pop edi
        R.esi = (R.pop()) | 0; // 7863df: pop esi
        R.eax = (0x1) | 0; // 7863e0: mov eax, 1
        R.ebp = (R.pop()) | 0; // 7863e5: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7863e6: add esp, 0x200
        return R.ret(2); // 7863ec: ret 8
      default: throw new Error(`f_7862d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
