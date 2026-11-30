// 0x62c590 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 62c400=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62c590(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62c590;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x62c590:
        R.push((R.esi >>> 0)); // 62c590: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 62c591: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 62c595: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 62c596: mov edi, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 62c598: test esi, esi
        if (!R.zf) { pc = 0x62c5a4; continue; } // 62c59a: jne 0x62c5a4
        pc = 0x62c59c; continue;
      case 0x62c59c:
        R.edi = (R.pop()) | 0; // 62c59c: pop edi
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 62c59d: xor ax, ax
        R.esi = (R.pop()) | 0; // 62c5a0: pop esi
        return R.ret(2); // 62c5a1: ret 8
      case 0x62c5a4:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62c5a4: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62c5a6: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62c5ac: cmp eax, ecx
        if (R.cL) { pc = 0x62c5c7; continue; } // 62c5ae: jl 0x62c5c7
        pc = 0x62c5b0; continue;
      case 0x62c5b0:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62c5b0: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 62c5b4: pop edi
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 62c5b5: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 62c5b7: sbb eax, eax
        R.esi = (R.pop()) | 0; // 62c5b9: pop esi
        R.eax = (R.logic((R.eax >>> 0) & 0xffffd954, 32)) | 0; // 62c5ba: and eax, 0xffffd954
        R.eax = (R.add((R.eax >>> 0), 0x2710, 32)) | 0; // 62c5bf: add eax, 0x2710
        return R.ret(2); // 62c5c4: ret 8
      case 0x62c5c7:
        R.push((R.ebx >>> 0)); // 62c5c7: push ebx
        R.push((R.esi >>> 0)); // 62c5c8: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 62c5c9: mov ecx, edi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 62c5cb: call 0x62c400
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62c5d0: mov edx, dword ptr [edi]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 62c5d2: mov bl, al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62c5d4: mov eax, dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 62c5d6: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62c5d8: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62c5db: sub ecx, eax
        R.eax = (((R.ecx + R.edx) | 0)) | 0; // 62c5dd: lea eax, [ecx + edx]
        R.ecx = (((R.m.u16(((R.ecx + R.edx + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 62c5e0: movsx ecx, word ptr [ecx + edx + 0xa]
        R.eax = (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 62c5e5: movsx eax, word ptr [eax + 8]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 62c5e9: imul ecx, eax
        R.eax = (0x68db8bad) | 0; // 62c5ec: mov eax, 0x68db8bad
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 62c5f1: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xc, 32)) | 0; // 62c5f3: sar edx, 0xc
        R.ecx = ((R.edx >>> 0)) | 0; // 62c5f6: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 62c5f8: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 62c5fb: add edx, ecx
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 62c5fd: cmp bl, 1
        R.ebx = (R.pop()) | 0; // 62c600: pop ebx
        if (!R.zf) { pc = 0x62c613; continue; } // 62c601: jne 0x62c613
        pc = 0x62c603; continue;
      case 0x62c603:
        R.sub(((R.edx >>> 0) & 0xffff), 0x2328, 16); // 62c603: cmp dx, 0x2328
        if (R.cL) { pc = 0x62c613; continue; } // 62c608: jl 0x62c613
        pc = 0x62c60a; continue;
      case 0x62c60a:
        R.edx = (0x2328) | 0; // 62c60a: mov edx, 0x2328
        R.eax = ((R.edx >>> 0)) | 0; // 62c60f: mov eax, edx
        pc = 0x62c622; continue; // 62c611: jmp 0x62c622
      case 0x62c613:
        R.sub(((R.edx >>> 0) & 0xffff), 0x64, 16); // 62c613: cmp dx, 0x64
        if (R.cLE) { pc = 0x62c61d; continue; } // 62c617: jle 0x62c61d
        pc = 0x62c619; continue;
      case 0x62c619:
        R.eax = ((R.edx >>> 0)) | 0; // 62c619: mov eax, edx
        pc = 0x62c622; continue; // 62c61b: jmp 0x62c622
      case 0x62c61d:
        R.eax = (0x64) | 0; // 62c61d: mov eax, 0x64
        pc = 0x62c622; continue;
      case 0x62c622:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62c622: mov ecx, dword ptr [esp + 0x10]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62c626: test ecx, ecx
        if (R.zf) { pc = 0x62c651; continue; } // 62c628: je 0x62c651
        pc = 0x62c62a; continue;
      case 0x62c62a:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62c62a: movsx edx, ax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 62c62d: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 62c631: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.009999999776482582; // 62c635: fmul dword ptr [0x96bac8]
        R.st[0] = R.st[0] + 0.5; // 62c63b: fadd qword ptr [0x968968]
        R.ftol(); // 62c641: call 0x945640
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 62c646: cmp ax, 0x64
        if (R.cLE) { pc = 0x62c651; continue; } // 62c64a: jle 0x62c651
        pc = 0x62c64c; continue;
      case 0x62c64c:
        R.eax = (0x64) | 0; // 62c64c: mov eax, 0x64
        pc = 0x62c651; continue;
      case 0x62c651:
        R.edi = (R.pop()) | 0; // 62c651: pop edi
        R.esi = (R.pop()) | 0; // 62c652: pop esi
        return R.ret(2); // 62c653: ret 8
      default: throw new Error(`f_62c590: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
