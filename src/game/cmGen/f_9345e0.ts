// 0x9345e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9446e0=2, 944840=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9345e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9345e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9345e0:
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 9345e0: sub esp, 0x18
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9345e3: mov eax, dword ptr [esp + 0x1c]
        R.push((R.ebx >>> 0)); // 9345e7: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 9345e8: mov ebx, dword ptr [esp + 0x24]
        R.push((R.ebp >>> 0)); // 9345ec: push ebp
        R.ebp = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 9345ed: mov ebp, dword ptr [eax + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 9345f0: mov ecx, dword ptr [eax + 0x28]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 9345f3: xor edx, edx
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 9345f5: mov dword ptr [esp + 8], ebp
        R.sub(R.m.u16(((R.ebx) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 9345f9: cmp word ptr [ebx], dx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 9345fc: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 934600: mov dword ptr [esp + 0x18], edx
        if (R.cLE) { pc = 0x93478f; continue; } // 934604: jle 0x93478f
        pc = 0x93460a; continue;
      case 0x93460a:
        R.push((R.esi >>> 0)); // 93460a: push esi
        R.push((R.edi >>> 0)); // 93460b: push edi
        pc = 0x93460c; continue;
      case 0x93460c:
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 93460c: mov eax, dword ptr [ebx + 8]
        R.edi = (((R.m.u16(((R.eax + R.edx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93460f: movsx edi, word ptr [eax + edx*2]
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 934613: mov eax, dword ptr [ebx + 4]
        R.esi = (((R.m.u16(((R.eax + R.edx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 934616: movsx esi, word ptr [eax + edx*2]
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 93461a: cmp edi, esi
        if (R.cLE) { pc = 0x93477d; continue; } // 93461c: jle 0x93477d
        pc = 0x934622; continue;
      case 0x934622:
        R.logic(R.m.u8(((R.ecx + R.esi * 2) | 0) >>> 0) & 0x10, 8); // 934622: test byte ptr [ecx + esi*2], 0x10
        R.eax = (((R.ecx + R.esi * 2) | 0)) | 0; // 934626: lea eax, [ecx + esi*2]
        if (!R.zf) { pc = 0x93463c; continue; } // 934629: jne 0x93463c
        pc = 0x93462b; continue;
      case 0x93462b:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 93462b: cmp esi, edi
        if (!R.cLE) { pc = 0x93477d; continue; } // 93462d: jg 0x93477d
        pc = 0x934633; continue;
      case 0x934633:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 934633: add eax, 2
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 934636: inc esi
        R.logic(R.m.u8(((R.eax) | 0) >>> 0) & 0x10, 8); // 934637: test byte ptr [eax], 0x10
        if (R.zf) { pc = 0x93462b; continue; } // 93463a: je 0x93462b
        pc = 0x93463c; continue;
      case 0x93463c:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 93463c: cmp esi, edi
        if (!R.cLE) { pc = 0x93477d; continue; } // 93463e: jg 0x93477d
        pc = 0x934644; continue;
      case 0x934644:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 934644: mov dword ptr [esp + 0x24], esi
        pc = 0x934648; continue;
      case 0x934648:
        R.edx = (((R.ebp + R.esi * 2) | 0)) | 0; // 934648: lea edx, [ebp + esi*2]
        R.edi = ((R.esi >>> 0)) | 0; // 93464c: mov edi, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 93464e: mov dword ptr [esp + 0x18], edx
        R.esi = (((R.m.u16(((R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 934652: movsx esi, word ptr [edx]
        R.eax = (((R.esi + R.esi) | 0)) | 0; // 934655: lea eax, [esi + esi]
        R.logic(R.m.u8(((R.eax + R.ecx) | 0) >>> 0) & 0x10, 8); // 934658: test byte ptr [eax + ecx], 0x10
        if (!R.zf) { pc = 0x93466b; continue; } // 93465c: jne 0x93466b
        pc = 0x93465e; continue;
      case 0x93465e:
        R.esi = (((R.m.u16(((R.eax + R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 93465e: movsx esi, word ptr [eax + ebp]
        R.eax = (((R.esi + R.esi) | 0)) | 0; // 934662: lea eax, [esi + esi]
        R.logic(R.m.u8(((R.eax + R.ecx) | 0) >>> 0) & 0x10, 8); // 934665: test byte ptr [eax + ecx], 0x10
        if (R.zf) { pc = 0x93465e; continue; } // 934669: je 0x93465e
        pc = 0x93466b; continue;
      case 0x93466b:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93466b: mov ecx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.ecx + 0x3c8) | 0) >>> 0)) | 0; // 93466f: mov eax, dword ptr [ecx + 0x3c8]
        R.ecx = (R.m.u32(((R.ebx + 0x18) | 0) >>> 0)) | 0; // 934675: mov ecx, dword ptr [ebx + 0x18]
        R.ebp = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 934678: mov ebp, dword ptr [eax + edi*4]
        R.ebx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 93467b: mov ebx, dword ptr [ecx + edi*4]
        R.edi = ((R.ebp >>> 0)) | 0; // 93467e: mov edi, ebp
        R.edi = (R.sub((R.edi >>> 0), R.m.u32(((R.eax + R.esi * 4) | 0) >>> 0), 32)) | 0; // 934680: sub edi, dword ptr [eax + esi*4]
        if (!R.zf) { pc = 0x9346b4; continue; } // 934683: jne 0x9346b4
        pc = 0x934685; continue;
      case 0x934685:
        R.eax = (((R.m.u16(((R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 934685: movsx eax, word ptr [edx]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 934688: sub ebx, ebp
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 93468a: cmp eax, esi
        if (R.zf) { pc = 0x934761; continue; } // 93468c: je 0x934761
        pc = 0x934692; continue;
      case 0x934692:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 934692: mov edx, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.edx + 0x18) | 0) >>> 0)) | 0; // 934696: mov ecx, dword ptr [edx + 0x18]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 934699: mov edx, dword ptr [ecx + eax*4]
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 93469c: add edx, ebx
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 93469e: lea ecx, [ecx + eax*4]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 9346a1: mov dword ptr [ecx], edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9346a3: mov edx, dword ptr [esp + 0x10]
        R.eax = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9346a7: movsx eax, word ptr [edx + eax*2]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 9346ab: cmp eax, esi
        if (!R.zf) { pc = 0x934692; continue; } // 9346ad: jne 0x934692
        pc = 0x9346af; continue;
      case 0x9346af:
        pc = 0x934761; continue; // 9346af: jmp 0x934761
      case 0x9346b4:
        R.eax = (R.m.u32(((R.ecx + R.esi * 4) | 0) >>> 0)) | 0; // 9346b4: mov eax, dword ptr [ecx + esi*4]
        R.edx = ((R.ebx >>> 0)) | 0; // 9346b7: mov edx, ebx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 9346b9: sub edx, eax
        R.sub((R.edx >>> 0), 0x2000, 32); // 9346bb: cmp edx, 0x2000
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 9346c1: mov dword ptr [esp + 0x14], edx
        if (!R.cLE) { pc = 0x934713; continue; } // 9346c5: jg 0x934713
        pc = 0x9346c7; continue;
      case 0x9346c7:
        R.sub((R.edx >>> 0), 0xffffe000, 32); // 9346c7: cmp edx, 0xffffe000
        if (R.cL) { pc = 0x934713; continue; } // 9346cd: jl 0x934713
        pc = 0x9346cf; continue;
      case 0x9346cf:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9346cf: mov eax, dword ptr [esp + 0x18]
        R.ecx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 9346d3: movsx ecx, word ptr [eax]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 9346d6: cmp ecx, esi
        if (R.zf) { pc = 0x934761; continue; } // 9346d8: je 0x934761
        pc = 0x9346de; continue;
      case 0x9346de:
        pc = 0x9346e4; continue; // 9346de: jmp 0x9346e4
      case 0x9346e0:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9346e0: mov edx, dword ptr [esp + 0x14]
        pc = 0x9346e4; continue;
      case 0x9346e4:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 9346e4: mov eax, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.eax + 0x3c8) | 0) >>> 0)) | 0; // 9346e8: mov eax, dword ptr [eax + 0x3c8]
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 9346ee: mov eax, dword ptr [eax + ecx*4]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 9346f1: sub eax, ebp
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 9346f3: imul eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 9346f6: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 9346f7: idiv edi
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 9346f9: mov edx, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.edx + 0x18) | 0) >>> 0)) | 0; // 9346fd: mov edx, dword ptr [edx + 0x18]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 934700: add eax, ebx
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 934702: mov dword ptr [edx + ecx*4], eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 934705: mov eax, dword ptr [esp + 0x10]
        R.ecx = (((R.m.u16(((R.eax + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 934709: movsx ecx, word ptr [eax + ecx*2]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 93470d: cmp ecx, esi
        if (!R.zf) { pc = 0x9346e0; continue; } // 93470f: jne 0x9346e0
        pc = 0x934711; continue;
      case 0x934711:
        pc = 0x934761; continue; // 934711: jmp 0x934761
      case 0x934713:
        R.push((R.edi >>> 0)); // 934713: push edi
        R.push((R.edx >>> 0)); // 934714: push edx
        R.call(0x944840, { n: 2, thisEcx: false, calleeClean: false }); // 934715: call 0x944840
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93471a: mov ecx, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93471e: add esp, 8
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 934721: mov dword ptr [esp + 0x14], eax
        R.edi = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 934725: movsx edi, word ptr [ecx]
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 934728: cmp edi, esi
        if (R.zf) { pc = 0x934761; continue; } // 93472a: je 0x934761
        pc = 0x93472c; continue;
      case 0x93472c:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93472c: mov eax, dword ptr [esp + 0x2c]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 934730: mov edx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 934734: push edx
        R.ecx = (R.m.u32(((R.eax + 0x3c8) | 0) >>> 0)) | 0; // 934735: mov ecx, dword ptr [eax + 0x3c8]
        R.edx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 93473b: mov edx, dword ptr [ecx + edi*4]
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 93473e: sub edx, ebp
        R.push((R.edx >>> 0)); // 934740: push edx
        R.call(0x9446e0, { n: 2, thisEcx: false, calleeClean: false }); // 934741: call 0x9446e0
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 934746: mov ecx, dword ptr [esp + 0x38]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 93474a: add eax, ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93474c: add esp, 8
        R.edx = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 93474f: mov edx, dword ptr [ecx + 0x18]
        R.m.w32(((R.edx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 934752: mov dword ptr [edx + edi*4], eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 934755: mov eax, dword ptr [esp + 0x10]
        R.edi = (((R.m.u16(((R.eax + R.edi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 934759: movsx edi, word ptr [eax + edi*2]
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 93475d: cmp edi, esi
        if (!R.zf) { pc = 0x93472c; continue; } // 93475f: jne 0x93472c
        pc = 0x934761; continue;
      case 0x934761:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 934761: mov eax, dword ptr [esp + 0x24]
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 934765: mov ebx, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 934769: mov ecx, dword ptr [esp + 0x1c]
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93476d: mov ebp, dword ptr [esp + 0x10]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 934771: cmp esi, eax
        if (!R.zf) { pc = 0x934648; continue; } // 934773: jne 0x934648
        pc = 0x934779; continue;
      case 0x934779:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 934779: mov edx, dword ptr [esp + 0x20]
        pc = 0x93477d; continue;
      case 0x93477d:
        R.eax = (((R.m.u16(((R.ebx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93477d: movsx eax, word ptr [ebx]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 934780: inc edx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 934781: cmp edx, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 934783: mov dword ptr [esp + 0x20], edx
        if (R.cL) { pc = 0x93460c; continue; } // 934787: jl 0x93460c
        pc = 0x93478d; continue;
      case 0x93478d:
        R.edi = (R.pop()) | 0; // 93478d: pop edi
        R.esi = (R.pop()) | 0; // 93478e: pop esi
        pc = 0x93478f; continue;
      case 0x93478f:
        R.ebp = (R.pop()) | 0; // 93478f: pop ebp
        R.ebx = (R.pop()) | 0; // 934790: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 934791: add esp, 0x18
        return R.ret(0); // 934794: ret 
      default: throw new Error(`f_9345e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
