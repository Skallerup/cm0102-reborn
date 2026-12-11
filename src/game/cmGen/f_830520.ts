// 0x830520 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_830520(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x830520;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x830520:
        R.edx = (R.m.u32(((0xae2d08) | 0) >>> 0)) | 0; // 830520: mov edx, dword ptr [0xae2d08]
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 830526: sub esp, 0x10
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 830529: xor ecx, ecx
        R.eax = (0xb63d60) | 0; // 83052b: mov eax, 0xb63d60
        R.push((R.esi >>> 0)); // 830530: push esi
        pc = 0x830531; continue;
      case 0x830531:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 830531: mov esi, dword ptr [eax]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 830533: test esi, esi
        if (R.zf) { pc = 0x83054c; continue; } // 830535: je 0x83054c
        pc = 0x830537; continue;
      case 0x830537:
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 830537: cmp esi, edx
        if (R.zf) { pc = 0x83055e; continue; } // 830539: je 0x83055e
        pc = 0x83053b; continue;
      case 0x83053b:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 83053b: test edx, edx
        if (!R.zf) { pc = 0x83054c; continue; } // 83053d: jne 0x83054c
        pc = 0x83053f; continue;
      case 0x83053f:
        R.logic(R.m.u8(((R.esi + 0x11c) | 0) >>> 0) & 0x2, 8); // 83053f: test byte ptr [esi + 0x11c], 2
        if (!R.zf) { pc = 0x8305f4; continue; } // 830546: jne 0x8305f4
        pc = 0x83054c; continue;
      case 0x83054c:
        R.eax = (R.add((R.eax >>> 0), 0x48, 32)) | 0; // 83054c: add eax, 0x48
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 83054f: inc ecx
        R.sub((R.eax >>> 0), 0xb64738, 32); // 830550: cmp eax, 0xb64738
        if (R.cL) { pc = 0x830531; continue; } // 830555: jl 0x830531
        pc = 0x830557; continue;
      case 0x830557:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 830557: xor eax, eax
        R.esi = (R.pop()) | 0; // 830559: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 83055a: add esp, 0x10
        return R.ret(0); // 83055d: ret 
      case 0x83055e:
        R.eax = (((R.ecx + R.ecx * 8) | 0)) | 0; // 83055e: lea eax, [ecx + ecx*8]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 830561: lea edx, [esp + 4]
        R.ecx = (((R.eax * 8 + 0xb63d8a) | 0)) | 0; // 830565: lea ecx, [eax*8 + 0xb63d8a]
        R.push((R.ecx >>> 0)); // 83056c: push ecx
        R.push((R.edx >>> 0)); // 83056d: push edx
        R.ecx = (0xdd6ec8) | 0; // 83056e: mov ecx, 0xdd6ec8
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 830573: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x71) | 0) >>> 0)) | 0; // 830578: mov eax, dword ptr [esi + 0x71]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83057b: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 83057d: mov eax, dword ptr [0x9cfa10]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 830582: cmp ecx, eax
        if (!R.zf) { pc = 0x83060e; continue; } // 830584: jne 0x83060e
        pc = 0x83058a; continue;
      case 0x83058a:
        R.sub(R.m.u16(((0xdd6eca) | 0) >>> 0), 0x7d1, 16); // 83058a: cmp word ptr [0xdd6eca], 0x7d1
        if (!R.zf) { pc = 0x83060e; continue; } // 830593: jne 0x83060e
        pc = 0x830595; continue;
      case 0x830595:
        R.push(0xffffffff); // 830595: push -1
        R.push(0x7d1); // 830597: push 0x7d1
        R.push(0x8); // 83059c: push 8
        R.push(0x1); // 83059e: push 1
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8305a0: lea ecx, [esp + 0x1c]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 8305a4: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8305a9: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8305ab: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 8305ae: mov dword ptr [esp + 4], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8305b2: mov ax, word ptr [esp + 6]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 8305b7: mov dword ptr [esp + 8], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xdd6eca) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8305bb: mov dx, word ptr [0xdd6eca]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 8305c2: cmp ax, dx
        if (R.cf) { pc = 0x8305d9; continue; } // 8305c5: jb 0x8305d9
        pc = 0x8305c7; continue;
      case 0x8305c7:
        if (!R.cBE) { pc = 0x83060e; continue; } // 8305c7: ja 0x83060e
        pc = 0x8305c9; continue;
      case 0x8305c9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8305c9: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((0xdd6ec8) | 0) >>> 0), 16); // 8305cb: cmp cx, word ptr [0xdd6ec8]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 8305d2: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8305d5: test eax, eax
        if (R.zf) { pc = 0x83060e; continue; } // 8305d7: je 0x83060e
        pc = 0x8305d9; continue;
      case 0x8305d9:
        R.push(0xffffffff); // 8305d9: push -1
        R.push(0x7d1); // 8305db: push 0x7d1
        R.push(0x8); // 8305e0: push 8
        R.push(0x1); // 8305e2: push 1
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8305e4: lea ecx, [esp + 0x1c]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 8305e8: call 0x549f70
        R.push((R.eax >>> 0)); // 8305ed: push eax
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 8305ee: lea eax, [esp + 8]
        pc = 0x830603; continue; // 8305f2: jmp 0x830603
      case 0x8305f4:
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 8305f4: lea ecx, [ecx + ecx*8]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8305f7: lea eax, [esp + 0xc]
        R.edx = (((R.ecx * 8 + 0xb63d8a) | 0)) | 0; // 8305fb: lea edx, [ecx*8 + 0xb63d8a]
        R.push((R.edx >>> 0)); // 830602: push edx
        pc = 0x830603; continue;
      case 0x830603:
        R.push((R.eax >>> 0)); // 830603: push eax
        R.ecx = (0xdd6ec8) | 0; // 830604: mov ecx, 0xdd6ec8
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 830609: call 0x417c10
        pc = 0x83060e; continue;
      case 0x83060e:
        R.eax = (0x1) | 0; // 83060e: mov eax, 1
        R.esi = (R.pop()) | 0; // 830613: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 830614: add esp, 0x10
        return R.ret(0); // 830617: ret 
      default: throw new Error(`f_830520: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
