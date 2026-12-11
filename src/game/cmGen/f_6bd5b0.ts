// 0x6bd5b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 714d30=0t, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bd5b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bd5b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bd5b0:
        R.push((R.ebx >>> 0)); // 6bd5b0: push ebx
        R.push((R.esi >>> 0)); // 6bd5b1: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6bd5b2: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 6bd5b6: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6bd5b7: mov edi, ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bd5b9: mov ecx, esi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6bd5bb: call 0x714d30
        R.ecx = ((R.esi >>> 0)) | 0; // 6bd5c0: mov ecx, esi
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bd5c2: mov byte ptr [esp + 0x10], al
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6bd5c6: call 0x714d30
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd5cb: mov cl, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd5cf: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bd5d1: sete al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bd5d4: test cl, cl
        if (!R.zf) { pc = 0x6bd60c; continue; } // 6bd5d6: jne 0x6bd60c
        pc = 0x6bd5d8; continue;
      case 0x6bd5d8:
        R.ecx = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd5d8: movsx ecx, byte ptr [esi + 0x102]
        R.edx = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd5df: movsx edx, byte ptr [esi + 0x103]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6bd5e6: lea ecx, [ecx + ecx*2]
        R.ebx = ((R.edi >>> 0)) | 0; // 6bd5e9: mov ebx, edi
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 6bd5eb: lea ecx, [edx + ecx*4]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bd5ee: movsx edx, al
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6bd5f1: lea ecx, [ecx + ecx*4]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bd5f4: add ebx, edx
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6bd5f6: lea ecx, [ecx + ecx*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + R.ecx * 2 + 0x21b6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd5f9: mov dl, byte ptr [ebx + ecx*2 + 0x21b6]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bd600: test dl, dl
        if (R.zf) { pc = 0x6bd60c; continue; } // 6bd602: je 0x6bd60c
        pc = 0x6bd604; continue;
      case 0x6bd604:
        R.edi = (R.pop()) | 0; // 6bd604: pop edi
        R.esi = (R.pop()) | 0; // 6bd605: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bd606: xor al, al
        R.ebx = (R.pop()) | 0; // 6bd608: pop ebx
        return R.ret(2); // 6bd609: ret 8
      case 0x6bd60c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd60c: mov cl, byte ptr [esi + 0x103]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd612: mov bl, byte ptr [esi + 0x102]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bd618: mov byte ptr [esp + 0x14], cl
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bd61c: movsx ecx, al
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6bd61f: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bd626: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6bd628: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bd62b: sub eax, ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bd62d: lea edx, [eax + eax*4]
        R.esi = (((R.edi + R.edx * 8 + 0x4796) | 0)) | 0; // 6bd630: lea esi, [edi + edx*8 + 0x4796]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6bd637: xor edi, edi
        pc = 0x6bd639; continue;
      case 0x6bd639:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd639: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd63c: test al, al
        if (R.cL) { pc = 0x6bd691; continue; } // 6bd63e: jl 0x6bd691
        pc = 0x6bd640; continue;
      case 0x6bd640:
        R.ecx = ((R.esi >>> 0)) | 0; // 6bd640: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6bd642: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6bd647: cmp ax, 1
        if (R.zf) { pc = 0x6bd691; continue; } // 6bd64b: je 0x6bd691
        pc = 0x6bd64d; continue;
      case 0x6bd64d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd64d: mov al, byte ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6bd651: cmp al, 1
        if (!R.zf) { pc = 0x6bd665; continue; } // 6bd653: jne 0x6bd665
        pc = 0x6bd655; continue;
      case 0x6bd655:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd655: mov al, byte ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd659: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bd65f: cmp al, cl
        if (!R.cLE) { pc = 0x6bd677; continue; } // 6bd661: jg 0x6bd677
        pc = 0x6bd663; continue;
      case 0x6bd663:
        pc = 0x6bd691; continue; // 6bd663: jmp 0x6bd691
      case 0x6bd665:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd665: test al, al
        if (!R.zf) { pc = 0x6bd691; continue; } // 6bd667: jne 0x6bd691
        pc = 0x6bd669; continue;
      case 0x6bd669:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd669: mov cl, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd66d: mov al, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6bd673: cmp cl, al
        if (!R.cL) { pc = 0x6bd691; continue; } // 6bd675: jge 0x6bd691
        pc = 0x6bd677; continue;
      case 0x6bd677:
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd677: movsx eax, byte ptr [esi + 0x102]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bd67e: movsx ecx, bl
        R.edx = (((R.ecx + 0x1) | 0)) | 0; // 6bd681: lea edx, [ecx + 1]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6bd684: cmp edx, eax
        if (R.cLE) { pc = 0x6bd691; continue; } // 6bd686: jle 0x6bd691
        pc = 0x6bd688; continue;
      case 0x6bd688:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6bd688: dec ecx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6bd689: cmp ecx, eax
        if (R.cL) { pc = 0x6bd604; continue; } // 6bd68b: jl 0x6bd604
        pc = 0x6bd691; continue;
      case 0x6bd691:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6bd691: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6bd692: add esi, 0x1be
        R.sub((R.edi >>> 0), 0x14, 32); // 6bd698: cmp edi, 0x14
        if (R.cL) { pc = 0x6bd639; continue; } // 6bd69b: jl 0x6bd639
        pc = 0x6bd69d; continue;
      case 0x6bd69d:
        R.edi = (R.pop()) | 0; // 6bd69d: pop edi
        R.esi = (R.pop()) | 0; // 6bd69e: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6bd69f: mov al, 1
        R.ebx = (R.pop()) | 0; // 6bd6a1: pop ebx
        return R.ret(2); // 6bd6a2: ret 8
      default: throw new Error(`f_6bd5b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
