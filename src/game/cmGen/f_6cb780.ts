// 0x6cb780 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6f09b0=2tcf, 6f4650=0t, 6fa1e0=0tf, 70dfa0=0t, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cb780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cb780;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cb780:
        R.push((R.ebx >>> 0)); // 6cb780: push ebx
        R.push((R.ebp >>> 0)); // 6cb781: push ebp
        R.push((R.esi >>> 0)); // 6cb782: push esi
        R.push((R.edi >>> 0)); // 6cb783: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cb784: mov edi, dword ptr [esp + 0x14]
        R.ebp = ((R.ecx >>> 0)) | 0; // 6cb788: mov ebp, ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6cb78a: mov ecx, edi
        R.call(0x70dfa0, { n: 0, thisEcx: true, calleeClean: false }); // 6cb78c: call 0x70dfa0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb791: test al, al
        if (!R.zf) { pc = 0x6cb902; continue; } // 6cb793: jne 0x6cb902
        pc = 0x6cb799; continue;
      case 0x6cb799:
        R.eax = (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cb799: movsx eax, byte ptr [edi + 0x102]
        R.ecx = (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cb7a0: movsx ecx, byte ptr [edi + 0x103]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6cb7a7: lea eax, [eax + eax*2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb7aa: mov bl, byte ptr [edi + 0x27]
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 6cb7ad: lea eax, [ecx + eax*4]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6cb7b0: mov ecx, ebp
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6cb7b2: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6cb7b5: lea edx, [eax + eax*8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6cb7b8: xor eax, eax
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cb7ba: test bl, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cb7bc: sete al
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6cb7bf: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 2 + 0x21b6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb7c1: mov al, byte ptr [ecx + edx*2 + 0x21b6]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb7c8: test al, al
        if (!R.zf) { pc = 0x6cb902; continue; } // 6cb7ca: jne 0x6cb902
        pc = 0x6cb7d0; continue;
      case 0x6cb7d0:
        R.ecx = ((R.edi >>> 0)) | 0; // 6cb7d0: mov ecx, edi
        R.call(0x6fa1e0, { n: 0, thisEcx: true, calleeClean: false, float: true }); // 6cb7d2: call 0x6fa1e0
        R.st[0] = R.st[0] + 0.5; // 6cb7d7: fadd qword ptr [0x968968]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6cb7dd: fstp dword ptr [esp + 0x14]
        R.ecx = ((R.edi >>> 0)) | 0; // 6cb7e1: mov ecx, edi
        R.call(0x6f4650, { n: 0, thisEcx: true, calleeClean: false }); // 6cb7e3: call 0x6f4650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb7e8: test al, al
        if (!R.zf) { pc = 0x6cb7fa; continue; } // 6cb7ea: jne 0x6cb7fa
        pc = 0x6cb7ec; continue;
      case 0x6cb7ec:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6cb7ec: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] + 1.0; // 6cb7f0: fadd qword ptr [0x967890]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6cb7f6: fstp dword ptr [esp + 0x14]
        pc = 0x6cb7fa; continue;
      case 0x6cb7fa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb7fa: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cb7fd: xor ecx, ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb7ff: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cb801: sete cl
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6cb804: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cb80b: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6cb80d: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cb810: sub eax, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cb812: xor bl, bl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6cb814: lea edx, [eax + eax*4]
        R.esi = (((R.ebp + R.edx * 8 + 0x4796) | 0)) | 0; // 6cb817: lea esi, [ebp + edx*8 + 0x4796]
        pc = 0x6cb81e; continue;
      case 0x6cb81e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb81e: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb821: test al, al
        if (R.cL) { pc = 0x6cb86f; continue; } // 6cb823: jl 0x6cb86f
        pc = 0x6cb825; continue;
      case 0x6cb825:
        R.ecx = ((R.esi >>> 0)) | 0; // 6cb825: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cb827: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6cb82c: cmp ax, 1
        if (R.zf) { pc = 0x6cb86f; continue; } // 6cb830: je 0x6cb86f
        pc = 0x6cb832; continue;
      case 0x6cb832:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb832: mov al, byte ptr [edi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb835: test al, al
        if (!R.zf) { pc = 0x6cb855; continue; } // 6cb837: jne 0x6cb855
        pc = 0x6cb839; continue;
      case 0x6cb839:
        R.push(0xb); // 6cb839: push 0xb
        R.push(0x4); // 6cb83b: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6cb83d: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6cb83f: call 0x6f09b0
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); R.fpop(); // 6cb844: fcomp dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6cb848: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6cb84a: test ah, 0x41
        if (!R.zf) { pc = 0x6cb902; continue; } // 6cb84d: jne 0x6cb902
        pc = 0x6cb853; continue;
      case 0x6cb853:
        pc = 0x6cb86f; continue; // 6cb853: jmp 0x6cb86f
      case 0x6cb855:
        R.push(0x0); // 6cb855: push 0
        R.push(0x4); // 6cb857: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6cb859: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6cb85b: call 0x6f09b0
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); R.fpop(); // 6cb860: fcomp dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6cb864: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6cb866: test ah, 0x41
        if (!R.zf) { pc = 0x6cb902; continue; } // 6cb869: jne 0x6cb902
        pc = 0x6cb86f; continue;
      case 0x6cb86f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cb86f: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6cb871: add esi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6cb877: cmp bl, 0x14
        if (R.cL) { pc = 0x6cb81e; continue; } // 6cb87a: jl 0x6cb81e
        pc = 0x6cb87c; continue;
      case 0x6cb87c:
        R.ecx = (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cb87c: movsx ecx, byte ptr [edi + 0x27]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6cb880: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cb887: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6cb889: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cb88c: sub eax, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cb88e: xor bl, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6cb890: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 8 + 0x4796) | 0)) | 0; // 6cb893: lea esi, [ebp + eax*8 + 0x4796]
        pc = 0x6cb89a; continue;
      case 0x6cb89a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb89a: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb89d: test al, al
        if (R.cL) { pc = 0x6cb8e3; continue; } // 6cb89f: jl 0x6cb8e3
        pc = 0x6cb8a1; continue;
      case 0x6cb8a1:
        R.ecx = ((R.esi >>> 0)) | 0; // 6cb8a1: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cb8a3: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6cb8a8: cmp ax, 1
        if (R.zf) { pc = 0x6cb8e3; continue; } // 6cb8ac: je 0x6cb8e3
        pc = 0x6cb8ae; continue;
      case 0x6cb8ae:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb8ae: mov al, byte ptr [edi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb8b1: test al, al
        if (!R.zf) { pc = 0x6cb8cd; continue; } // 6cb8b3: jne 0x6cb8cd
        pc = 0x6cb8b5; continue;
      case 0x6cb8b5:
        R.push(0xb); // 6cb8b5: push 0xb
        R.push(0x4); // 6cb8b7: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6cb8b9: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6cb8bb: call 0x6f09b0
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); R.fpop(); // 6cb8c0: fcomp dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6cb8c4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6cb8c6: test ah, 1
        if (!R.zf) { pc = 0x6cb8f9; continue; } // 6cb8c9: jne 0x6cb8f9
        pc = 0x6cb8cb; continue;
      case 0x6cb8cb:
        pc = 0x6cb8e3; continue; // 6cb8cb: jmp 0x6cb8e3
      case 0x6cb8cd:
        R.push(0x0); // 6cb8cd: push 0
        R.push(0x4); // 6cb8cf: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6cb8d1: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6cb8d3: call 0x6f09b0
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); R.fpop(); // 6cb8d8: fcomp dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6cb8dc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6cb8de: test ah, 1
        if (!R.zf) { pc = 0x6cb8f9; continue; } // 6cb8e1: jne 0x6cb8f9
        pc = 0x6cb8e3; continue;
      case 0x6cb8e3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cb8e3: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6cb8e5: add esi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6cb8eb: cmp bl, 0x14
        if (R.cL) { pc = 0x6cb89a; continue; } // 6cb8ee: jl 0x6cb89a
        pc = 0x6cb8f0; continue;
      case 0x6cb8f0:
        R.edi = (R.pop()) | 0; // 6cb8f0: pop edi
        R.esi = (R.pop()) | 0; // 6cb8f1: pop esi
        R.ebp = (R.pop()) | 0; // 6cb8f2: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cb8f3: mov al, 1
        R.ebx = (R.pop()) | 0; // 6cb8f5: pop ebx
        return R.ret(1); // 6cb8f6: ret 4
      case 0x6cb8f9:
        R.edi = (R.pop()) | 0; // 6cb8f9: pop edi
        R.esi = (R.pop()) | 0; // 6cb8fa: pop esi
        R.ebp = (R.pop()) | 0; // 6cb8fb: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6cb8fc: mov al, 2
        R.ebx = (R.pop()) | 0; // 6cb8fe: pop ebx
        return R.ret(1); // 6cb8ff: ret 4
      case 0x6cb902:
        R.edi = (R.pop()) | 0; // 6cb902: pop edi
        R.esi = (R.pop()) | 0; // 6cb903: pop esi
        R.ebp = (R.pop()) | 0; // 6cb904: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cb905: xor al, al
        R.ebx = (R.pop()) | 0; // 6cb907: pop ebx
        return R.ret(1); // 6cb908: ret 4
      default: throw new Error(`f_6cb780: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
