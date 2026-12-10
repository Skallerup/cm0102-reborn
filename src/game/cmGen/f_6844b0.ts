// 0x6844b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6844b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6844b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6844b0:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6844b0: mov ecx, dword ptr [esp + 8]
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 6844b4: sub esp, 0x10
        R.sub((R.ecx >>> 0), 0x1, 32); // 6844b7: cmp ecx, 1
        R.push((R.ebx >>> 0)); // 6844ba: push ebx
        R.push((R.ebp >>> 0)); // 6844bb: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6844bc: mov ebp, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 6844c0: push esi
        R.push((R.edi >>> 0)); // 6844c1: push edi
        if (R.cL) { pc = 0x6844e7; continue; } // 6844c2: jl 0x6844e7
        pc = 0x6844c4; continue;
      case 0x6844c4:
        R.edx = (((R.ebp + 0x4) | 0)) | 0; // 6844c4: lea edx, [ebp + 4]
        R.esi = ((R.ecx >>> 0)) | 0; // 6844c7: mov esi, ecx
        pc = 0x6844c9; continue;
      case 0x6844c9:
        R.eax = (0x1) | 0; // 6844c9: mov eax, 1
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6844ce: cmp ecx, eax
        if (R.cLE) { pc = 0x6844e1; continue; } // 6844d0: jle 0x6844e1
        pc = 0x6844d2; continue;
      case 0x6844d2:
        R.edi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6844d2: mov edi, dword ptr [edx]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6844d4: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6844d5: cmp eax, ecx
        R.m.w32(((R.edi + R.eax * 4 + -0x4) | 0) >>> 0, 0x0); // 6844d7: mov dword ptr [edi + eax*4 - 4], 0
        if (R.cL) { pc = 0x6844d2; continue; } // 6844df: jl 0x6844d2
        pc = 0x6844e1; continue;
      case 0x6844e1:
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6844e1: add edx, 4
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 6844e4: dec esi
        if (!R.zf) { pc = 0x6844c9; continue; } // 6844e5: jne 0x6844c9
        pc = 0x6844e7; continue;
      case 0x6844e7:
        R.edi = (0x1) | 0; // 6844e7: mov edi, 1
        R.esi = (((R.ecx + -0x1) | 0)) | 0; // 6844ec: lea esi, [ecx - 1]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 6844ef: cmp ecx, edi
        if (R.cLE) { pc = 0x68455b; continue; } // 6844f1: jle 0x68455b
        pc = 0x6844f3; continue;
      case 0x6844f3:
        R.eax = ((R.ecx >>> 0)) | 0; // 6844f3: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6844f5: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6844f6: sub eax, edx
        R.edx = (((R.ebp + 0x4) | 0)) | 0; // 6844f8: lea edx, [ebp + 4]
        R.ebx = ((R.eax >>> 0)) | 0; // 6844fb: mov ebx, eax
        R.ebx = (R.sar((R.ebx >>> 0), 0x1, 32)) | 0; // 6844fd: sar ebx, 1
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 6844ff: mov dword ptr [esp + 0x28], ebx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 684503: or eax, 0xffffffff
        pc = 0x68450c; continue; // 684506: jmp 0x68450c
      case 0x684508:
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 684508: mov ebx, dword ptr [esp + 0x28]
        pc = 0x68450c; continue;
      case 0x68450c:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 68450c: cmp edi, ebx
        if (!R.cLE) { pc = 0x68451e; continue; } // 68450e: jg 0x68451e
        pc = 0x684510; continue;
      case 0x684510:
        R.ebx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 684510: mov ebx, dword ptr [edx]
        R.m.w32(((R.ebx + R.esi * 4) | 0) >>> 0, (R.ecx >>> 0)); // 684512: mov dword ptr [ebx + esi*4], ecx
        R.ebx = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 684515: mov ebx, dword ptr [ebp + ecx*4]
        R.m.w32(((R.ebx + R.esi * 4) | 0) >>> 0, (R.eax >>> 0)); // 684519: mov dword ptr [ebx + esi*4], eax
        pc = 0x684533; continue; // 68451c: jmp 0x684533
      case 0x68451e:
        R.ebp = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 68451e: mov ebp, dword ptr [edx]
        R.ebx = ((R.ecx >>> 0)) | 0; // 684520: mov ebx, ecx
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 684522: neg ebx
        R.m.w32(((R.ebp + R.esi * 4) | 0) >>> 0, (R.ebx >>> 0)); // 684524: mov dword ptr [ebp + esi*4], ebx
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 684528: mov ebp, dword ptr [esp + 0x24]
        R.ebx = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 68452c: mov ebx, dword ptr [ebp + ecx*4]
        R.m.w32(((R.ebx + R.esi * 4) | 0) >>> 0, (R.edi >>> 0)); // 684530: mov dword ptr [ebx + esi*4], edi
        pc = 0x684533; continue;
      case 0x684533:
        R.ebx = (((R.ecx + -0x2) | 0)) | 0; // 684533: lea ebx, [ecx - 2]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 684536: cmp esi, ebx
        if (!R.zf) { pc = 0x684541; continue; } // 684538: jne 0x684541
        pc = 0x68453a; continue;
      case 0x68453a:
        R.esi = (0x1) | 0; // 68453a: mov esi, 1
        pc = 0x684552; continue; // 68453f: jmp 0x684552
      case 0x684541:
        R.ebx = (((R.ecx + -0x1) | 0)) | 0; // 684541: lea ebx, [ecx - 1]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 684544: cmp esi, ebx
        if (!R.zf) { pc = 0x68454f; continue; } // 684546: jne 0x68454f
        pc = 0x684548; continue;
      case 0x684548:
        R.esi = (0x2) | 0; // 684548: mov esi, 2
        pc = 0x684552; continue; // 68454d: jmp 0x684552
      case 0x68454f:
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 68454f: add esi, 2
        pc = 0x684552; continue;
      case 0x684552:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 684552: inc edi
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 684553: dec eax
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 684554: add edx, 4
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 684557: cmp edi, ecx
        if (R.cL) { pc = 0x684508; continue; } // 684559: jl 0x684508
        pc = 0x68455b; continue;
      case 0x68455b:
        R.edx = (((R.ecx + -0x1) | 0)) | 0; // 68455b: lea edx, [ecx - 1]
        R.ebx = ((R.edx >>> 0)) | 0; // 68455e: mov ebx, edx
        R.sub((R.ebx >>> 0), 0x2, 32); // 684560: cmp ebx, 2
        if (R.cL) { pc = 0x684630; continue; } // 684563: jl 0x684630
        pc = 0x684569; continue;
      case 0x684569:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 684569: mov eax, dword ptr [esp + 0x24]
        R.ebp = ((R.edx >>> 0)) | 0; // 68456d: mov ebp, edx
        R.ebp = (R.neg((R.ebp >>> 0), 32)) | 0; // 68456f: neg ebp
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 684571: lea eax, [eax + edx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 684574: mov dword ptr [esp + 0x18], ebp
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 684578: mov dword ptr [esp + 0x28], eax
        pc = 0x68457c; continue;
      case 0x68457c:
        R.edi = (((R.edx + R.ebp) | 0)) | 0; // 68457c: lea edi, [edx + ebp]
        R.eax = (((R.ebx + -0x1) | 0)) | 0; // 68457f: lea eax, [ebx - 1]
        R.edi = (R.logic((R.edi >>> 0) & 0x80000001, 32)) | 0; // 684582: and edi, 0x80000001
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 684588: mov dword ptr [esp + 0x1c], eax
        if (!R.sf) { pc = 0x684593; continue; } // 68458c: jns 0x684593
        pc = 0x68458e; continue;
      case 0x68458e:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 68458e: dec edi
        R.edi = (R.logic((R.edi >>> 0) | 0xfffffffe, 32)) | 0; // 68458f: or edi, 0xfffffffe
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 684592: inc edi
        pc = 0x684593; continue;
      case 0x684593:
        R.esi = (0x1) | 0; // 684593: mov esi, 1
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 684598: cmp ecx, esi
        if (R.cL) { pc = 0x684613; continue; } // 68459a: jl 0x684613
        pc = 0x68459c; continue;
      case 0x68459c:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 68459c: mov edx, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0xffffffff); // 6845a0: mov dword ptr [esp + 0x10], 0xffffffff
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6845a8: add edx, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6845ab: mov dword ptr [esp + 0x14], edx
        pc = 0x6845af; continue;
      case 0x6845af:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6845af: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6845b3: mov edx, dword ptr [edx]
        R.sub(R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 6845b5: cmp dword ptr [edx + eax*4], 0
        R.edx = (((R.edx + R.eax * 4) | 0)) | 0; // 6845b9: lea edx, [edx + eax*4]
        if (!R.zf) { pc = 0x6845e7; continue; } // 6845bc: jne 0x6845e7
        pc = 0x6845be; continue;
      case 0x6845be:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6845be: test edi, edi
        if (R.zf) { pc = 0x6845d3; continue; } // 6845c0: je 0x6845d3
        pc = 0x6845c2; continue;
      case 0x6845c2:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6845c2: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ebx >>> 0)); // 6845c6: mov dword ptr [edx], ebx
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6845c8: mov edx, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6845cc: mov edx, dword ptr [edx]
        R.m.w32(((R.edx + R.eax * 4) | 0) >>> 0, (R.ebp >>> 0)); // 6845ce: mov dword ptr [edx + eax*4], ebp
        pc = 0x6845de; continue; // 6845d1: jmp 0x6845de
      case 0x6845d3:
        R.m.w32(((R.edx) | 0) >>> 0, (R.ebp >>> 0)); // 6845d3: mov dword ptr [edx], ebp
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6845d5: mov edx, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6845d9: mov edx, dword ptr [edx]
        R.m.w32(((R.edx + R.eax * 4) | 0) >>> 0, (R.esi >>> 0)); // 6845db: mov dword ptr [edx + eax*4], esi
        pc = 0x6845de; continue;
      case 0x6845de:
        R.edx = (0x1) | 0; // 6845de: mov edx, 1
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6845e3: sub edx, edi
        R.edi = ((R.edx >>> 0)) | 0; // 6845e5: mov edi, edx
        pc = 0x6845e7; continue;
      case 0x6845e7:
        R.edx = (((R.ecx + -0x1) | 0)) | 0; // 6845e7: lea edx, [ecx - 1]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6845ea: cmp eax, edx
        if (!R.zf) { pc = 0x6845f5; continue; } // 6845ec: jne 0x6845f5
        pc = 0x6845ee; continue;
      case 0x6845ee:
        R.eax = (0x1) | 0; // 6845ee: mov eax, 1
        pc = 0x6845f6; continue; // 6845f3: jmp 0x6845f6
      case 0x6845f5:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6845f5: inc eax
        pc = 0x6845f6; continue;
      case 0x6845f6:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6845f6: mov ebp, dword ptr [esp + 0x10]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6845fa: inc esi
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6845fb: dec ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 6845fc: mov dword ptr [esp + 0x10], ebp
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 684600: mov ebp, dword ptr [esp + 0x14]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 684604: add ebp, 4
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 684607: cmp esi, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 684609: mov dword ptr [esp + 0x14], ebp
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68460d: mov ebp, dword ptr [esp + 0x18]
        if (R.cLE) { pc = 0x6845af; continue; } // 684611: jle 0x6845af
        pc = 0x684613; continue;
      case 0x684613:
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 684613: mov esi, dword ptr [esp + 0x28]
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 684617: mov ebx, dword ptr [esp + 0x1c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 68461b: inc ebp
        R.esi = (R.sub((R.esi >>> 0), 0x4, 32)) | 0; // 68461c: sub esi, 4
        R.sub((R.ebx >>> 0), 0x2, 32); // 68461f: cmp ebx, 2
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 684622: mov dword ptr [esp + 0x18], ebp
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 684626: mov dword ptr [esp + 0x28], esi
        if (!R.cL) { pc = 0x68457c; continue; } // 68462a: jge 0x68457c
        pc = 0x684630; continue;
      case 0x684630:
        R.edi = (R.pop()) | 0; // 684630: pop edi
        R.esi = (R.pop()) | 0; // 684631: pop esi
        R.ebp = (R.pop()) | 0; // 684632: pop ebp
        R.eax = (0x1) | 0; // 684633: mov eax, 1
        R.ebx = (R.pop()) | 0; // 684638: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 684639: add esp, 0x10
        return R.ret(2); // 68463c: ret 8
      default: throw new Error(`f_6844b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
