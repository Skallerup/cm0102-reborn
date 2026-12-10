// 0x729500 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_729500(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x729500;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x729500:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 729500: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 729504: sub esp, 0x200
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 72950a: cmp eax, -1
        R.push((R.esi >>> 0)); // 72950d: push esi
        if (R.cL) { pc = 0x729586; continue; } // 72950e: jl 0x729586
        pc = 0x729510; continue;
      case 0x729510:
        R.edx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 729510: mov edx, dword ptr [ecx + 0x1c]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 729513: dec edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 729514: cmp eax, edx
        if (!R.cLE) { pc = 0x729586; continue; } // 729516: jg 0x729586
        pc = 0x729518; continue;
      case 0x729518:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 729518: cmp eax, -1
        if (R.zf) { pc = 0x7295e9; continue; } // 72951b: je 0x7295e9
        pc = 0x729521; continue;
      case 0x729521:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 729521: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 729523: mov edx, dword ptr [esp + 0x20c]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 72952a: lea eax, [eax + eax*2]
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 72952d: mov esi, dword ptr [esp + 0x210]
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 729534: lea eax, [ecx + eax*4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 729537: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 729539: cmp ecx, edx
        if (!R.zf) { pc = 0x729546; continue; } // 72953b: jne 0x729546
        pc = 0x72953d; continue;
      case 0x72953d:
        R.push((R.edi >>> 0)); // 72953d: push edi
        R.edi = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 72953e: mov edi, dword ptr [eax + 4]
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 729541: cmp edi, esi
        R.edi = (R.pop()) | 0; // 729543: pop edi
        if (R.zf) { pc = 0x729557; continue; } // 729544: je 0x729557
        pc = 0x729546; continue;
      case 0x729546:
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 729546: cmp ecx, esi
        if (!R.zf) { pc = 0x7295e9; continue; } // 729548: jne 0x7295e9
        pc = 0x72954e; continue;
      case 0x72954e:
        R.sub(R.m.u32(((R.eax + 0x4) | 0) >>> 0), (R.edx >>> 0), 32); // 72954e: cmp dword ptr [eax + 4], edx
        if (!R.zf) { pc = 0x7295e9; continue; } // 729551: jne 0x7295e9
        pc = 0x729557; continue;
      case 0x729557:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 729557: mov dx, word ptr [eax + 8]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x214) | 0) >>> 0), 16); // 72955b: cmp dx, word ptr [esp + 0x214]
        if (!R.zf) { pc = 0x7295e9; continue; } // 729563: jne 0x7295e9
        pc = 0x729569; continue;
      case 0x729569:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 729569: mov ax, word ptr [eax + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x218) | 0) >>> 0), 16); // 72956d: cmp ax, word ptr [esp + 0x218]
        if (!R.zf) { pc = 0x7295e9; continue; } // 729575: jne 0x7295e9
        pc = 0x729577; continue;
      case 0x729577:
        R.eax = (0x1) | 0; // 729577: mov eax, 1
        R.esi = (R.pop()) | 0; // 72957c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 72957d: add esp, 0x200
        return R.ret(5); // 729583: ret 0x14
      case 0x729586:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 729586: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 72958a: lea edx, [esp + 0x104]
        R.push((R.ecx >>> 0)); // 729591: push ecx
        R.push((R.edx >>> 0)); // 729592: push edx
        R.push(0x0); // 729593: push 0
        R.push(0x0); // 729595: push 0
        R.push(0xa17ba0); // 729597: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 72959c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7295a1: add esp, 0x14
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 7295a4: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 7295a8: lea ecx, [esp + 0x104]
        R.push(0xea); // 7295af: push 0xea
        R.push((R.eax >>> 0)); // 7295b4: push eax
        R.push((R.ecx >>> 0)); // 7295b5: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7295b6: call 0x90d130
        R.push((R.eax >>> 0)); // 7295bb: push eax
        R.push(0x9870e8); // 7295bc: push 0x9870e8
        R.push(0xae24d0); // 7295c1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7295c6: call 0x944c9f
        R.push(0x0); // 7295cb: push 0
        R.push(0xae24d0); // 7295cd: push 0xae24d0
        R.push(0x9870e0); // 7295d2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7295d7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7295dc: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7295df: mov dword ptr [0xb67a34], 0
        pc = 0x7295e9; continue;
      case 0x7295e9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7295e9: xor eax, eax
        R.esi = (R.pop()) | 0; // 7295eb: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7295ec: add esp, 0x200
        return R.ret(5); // 7295f2: ret 0x14
      default: throw new Error(`f_729500: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
