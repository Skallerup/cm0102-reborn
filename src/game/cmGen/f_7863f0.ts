// 0x7863f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 785d40=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7863f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7863f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7863f0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7863f0: sub esp, 0x204
        R.push((R.ebp >>> 0)); // 7863f6: push ebp
        R.push((R.esi >>> 0)); // 7863f7: push esi
        R.push((R.edi >>> 0)); // 7863f8: push edi
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 7863f9: mov edi, dword ptr [esp + 0x214]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 786400: xor esi, esi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 786402: mov dword ptr [esp + 0xc], ecx
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 786406: cmp edi, esi
        if (!R.zf) { pc = 0x786474; continue; } // 786408: jne 0x786474
        pc = 0x78640a; continue;
      case 0x78640a:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 78640a: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 78640e: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 786415: push eax
        R.push((R.ecx >>> 0)); // 786416: push ecx
        R.push((R.esi >>> 0)); // 786417: push esi
        R.push((R.esi >>> 0)); // 786418: push esi
        R.push(0xa693ec); // 786419: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 78641e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786423: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 786426: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 78642a: lea eax, [esp + 0x110]
        R.push(0x209d); // 786431: push 0x209d
        R.push((R.edx >>> 0)); // 786436: push edx
        R.push((R.eax >>> 0)); // 786437: push eax
        pc = 0x786438; continue;
      case 0x786438:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 786438: call 0x90d130
        R.push((R.eax >>> 0)); // 78643d: push eax
        R.push(0x9870e8); // 78643e: push 0x9870e8
        R.push(0xae24d0); // 786443: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 786448: call 0x944c9f
        R.push((R.esi >>> 0)); // 78644d: push esi
        R.push(0xae24d0); // 78644e: push 0xae24d0
        R.push(0x9870e0); // 786453: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 786458: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 78645d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 786460: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 786466: xor eax, eax
        R.edi = (R.pop()) | 0; // 786468: pop edi
        R.esi = (R.pop()) | 0; // 786469: pop esi
        R.ebp = (R.pop()) | 0; // 78646a: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 78646b: add esp, 0x204
        return R.ret(2); // 786471: ret 8
      case 0x786474:
        R.ebp = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 786474: mov ebp, dword ptr [esp + 0x218]
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 78647b: cmp ebp, esi
        if (!R.zf) { pc = 0x7864af; continue; } // 78647d: jne 0x7864af
        pc = 0x78647f; continue;
      case 0x78647f:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 78647f: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 786486: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 78648a: push ecx
        R.push((R.edx >>> 0)); // 78648b: push edx
        R.push((R.esi >>> 0)); // 78648c: push esi
        R.push((R.esi >>> 0)); // 78648d: push esi
        R.push(0xa693ec); // 78648e: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 786493: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786498: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 78649b: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7864a2: lea ecx, [esp + 0x10]
        R.push(0x20a5); // 7864a6: push 0x20a5
        R.push((R.eax >>> 0)); // 7864ab: push eax
        R.push((R.ecx >>> 0)); // 7864ac: push ecx
        pc = 0x786438; continue; // 7864ad: jmp 0x786438
      case 0x7864af:
        R.m.w8(((R.edi + 0xde) | 0) >>> 0, 0x2); // 7864af: mov byte ptr [edi + 0xde], 2
        pc = 0x7864b6; continue;
      case 0x7864b6:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7864b6: mov edx, dword ptr [0xae2364]
        R.eax = (((R.edx + R.esi + -0x10) | 0)) | 0; // 7864bc: lea eax, [edx + esi - 0x10]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7864c0: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7864c3: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7864c6: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7864c9: mov eax, dword ptr [0xae23bc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7864ce: mov cl, byte ptr [eax + edx*2 + 0x5f]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7864d2: lea eax, [eax + edx*2]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 7864d5: cmp cl, 1
        if (!R.zf) { pc = 0x786509; continue; } // 7864d8: jne 0x786509
        pc = 0x7864da; continue;
      case 0x7864da:
        R.ecx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7864da: mov ecx, dword ptr [eax + 0x39]
        R.edx = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 7864dd: mov edx, dword ptr [eax + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7864e0: test ecx, ecx
        if (!R.zf) { pc = 0x7864ea; continue; } // 7864e2: jne 0x7864ea
        pc = 0x7864e4; continue;
      case 0x7864e4:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7864e4: test edx, edx
        if (R.zf) { pc = 0x786509; continue; } // 7864e6: je 0x786509
        pc = 0x7864e8; continue;
      case 0x7864e8:
        pc = 0x7864f3; continue; // 7864e8: jmp 0x7864f3
      case 0x7864ea:
        R.sub(R.m.u32(((R.ecx + 0x53) | 0) >>> 0), (R.ebp >>> 0), 32); // 7864ea: cmp dword ptr [ecx + 0x53], ebp
        if (R.zf) { pc = 0x7864f8; continue; } // 7864ed: je 0x7864f8
        pc = 0x7864ef; continue;
      case 0x7864ef:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7864ef: test edx, edx
        if (R.zf) { pc = 0x786509; continue; } // 7864f1: je 0x786509
        pc = 0x7864f3; continue;
      case 0x7864f3:
        R.sub(R.m.u32(((R.edx + 0x53) | 0) >>> 0), (R.ebp >>> 0), 32); // 7864f3: cmp dword ptr [edx + 0x53], ebp
        if (!R.zf) { pc = 0x786509; continue; } // 7864f6: jne 0x786509
        pc = 0x7864f8; continue;
      case 0x7864f8:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7864f8: mov ecx, dword ptr [esp + 0xc]
        R.push(0x0); // 7864fc: push 0
        R.push((R.eax >>> 0)); // 7864fe: push eax
        R.push((R.edi >>> 0)); // 7864ff: push edi
        R.call(0x785d40, { n: 3, thisEcx: true, calleeClean: true }); // 786500: call 0x785d40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 786505: test eax, eax
        if (R.zf) { pc = 0x78650f; continue; } // 786507: je 0x78650f
        pc = 0x786509; continue;
      case 0x786509:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 786509: inc esi
        R.sub((R.esi >>> 0), 0x10, 32); // 78650a: cmp esi, 0x10
        if (R.cL) { pc = 0x7864b6; continue; } // 78650d: jl 0x7864b6
        pc = 0x78650f; continue;
      case 0x78650f:
        R.edi = (R.pop()) | 0; // 78650f: pop edi
        R.esi = (R.pop()) | 0; // 786510: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 786511: xor eax, eax
        R.ebp = (R.pop()) | 0; // 786513: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 786514: add esp, 0x204
        return R.ret(2); // 78651a: ret 8
      default: throw new Error(`f_7863f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
