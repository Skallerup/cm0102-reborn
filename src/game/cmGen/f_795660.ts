// 0x795660 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t, 68d1f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_795660(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x795660;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x795660:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 795660: mov eax, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 795664: push ebx
        R.push((R.ebp >>> 0)); // 795665: push ebp
        R.push((R.esi >>> 0)); // 795666: push esi
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 795667: mov esi, dword ptr [0xae2364]
        R.push((R.edi >>> 0)); // 79566d: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 79566e: mov edi, ecx
        R.esi = (R.sub((R.esi >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32)) | 0; // 795670: sub esi, dword ptr [eax]
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 795672: dec esi
        if (R.sf) { pc = 0x7956be; continue; } // 795673: js 0x7956be
        pc = 0x795675; continue;
      case 0x795675:
        R.sub((R.esi >>> 0), 0x10, 32); // 795675: cmp esi, 0x10
        if (!R.cL) { pc = 0x7956be; continue; } // 795678: jge 0x7956be
        pc = 0x79567a; continue;
      case 0x79567a:
        R.eax = (R.m.u32(((R.edi + R.esi * 8) | 0) >>> 0)) | 0; // 79567a: mov eax, dword ptr [edi + esi*8]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 79567d: xor ebx, ebx
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 79567f: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 795682: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + R.esi * 8) | 0) >>> 0)) | 0; // 795685: mov ecx, dword ptr [edi + esi*8]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 795688: cmp word ptr [ecx], bx
        if (R.cLE) { pc = 0x7956be; continue; } // 79568b: jle 0x7956be
        pc = 0x79568d; continue;
      case 0x79568d:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 79568d: mov ebp, dword ptr [esp + 0x18]
        pc = 0x795691; continue;
      case 0x795691:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 795691: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 795696: test eax, eax
        if (R.zf) { pc = 0x7956be; continue; } // 795698: je 0x7956be
        pc = 0x79569a; continue;
      case 0x79569a:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79569a: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 79569c: mov ecx, dword ptr [ebp]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 79569f: cmp edx, ecx
        if (R.zf) { pc = 0x7956b5; continue; } // 7956a1: je 0x7956b5
        pc = 0x7956a3; continue;
      case 0x7956a3:
        R.ecx = (R.m.u32(((R.edi + R.esi * 8) | 0) >>> 0)) | 0; // 7956a3: mov ecx, dword ptr [edi + esi*8]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 7956a6: inc ebx
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 7956a7: movsx eax, word ptr [ecx]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7956aa: cmp ebx, eax
        if (R.cL) { pc = 0x795691; continue; } // 7956ac: jl 0x795691
        pc = 0x7956ae; continue;
      case 0x7956ae:
        R.edi = (R.pop()) | 0; // 7956ae: pop edi
        R.esi = (R.pop()) | 0; // 7956af: pop esi
        R.ebp = (R.pop()) | 0; // 7956b0: pop ebp
        R.ebx = (R.pop()) | 0; // 7956b1: pop ebx
        return R.ret(2); // 7956b2: ret 8
      case 0x7956b5:
        R.ecx = (R.m.u32(((R.edi + R.esi * 8) | 0) >>> 0)) | 0; // 7956b5: mov ecx, dword ptr [edi + esi*8]
        R.push((R.eax >>> 0)); // 7956b8: push eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 7956b9: call 0x68d1f0
        pc = 0x7956be; continue;
      case 0x7956be:
        R.edi = (R.pop()) | 0; // 7956be: pop edi
        R.esi = (R.pop()) | 0; // 7956bf: pop esi
        R.ebp = (R.pop()) | 0; // 7956c0: pop ebp
        R.ebx = (R.pop()) | 0; // 7956c1: pop ebx
        return R.ret(2); // 7956c2: ret 8
      default: throw new Error(`f_795660: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
