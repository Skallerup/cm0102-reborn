// 0x4197c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t, 68d1f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4197c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4197c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4197c0:
        R.push((R.ebp >>> 0)); // 4197c0: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 4197c1: mov ebp, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 4197c5: push esi
        R.push((R.edi >>> 0)); // 4197c6: push edi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4197c7: test ebp, ebp
        R.edi = ((R.ecx >>> 0)) | 0; // 4197c9: mov edi, ecx
        if (R.zf) { pc = 0x41982d; continue; } // 4197cb: je 0x41982d
        pc = 0x4197cd; continue;
      case 0x4197cd:
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 4197cd: mov eax, dword ptr [edi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4197d0: test eax, eax
        if (R.zf) { pc = 0x41982d; continue; } // 4197d2: je 0x41982d
        pc = 0x4197d4; continue;
      case 0x4197d4:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4197d4: mov ecx, dword ptr [ebp]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4197d7: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4197d9: mov al, byte ptr [ecx]
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 4197db: test al, 2
        if (R.zf) { pc = 0x41982d; continue; } // 4197dd: je 0x41982d
        pc = 0x4197df; continue;
      case 0x4197df:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4197df: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 4197e1: or dl, 2
        if (R.zf) { pc = 0x4197ea; continue; } // 4197e4: je 0x4197ea
        pc = 0x4197e6; continue;
      case 0x4197e6:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ 0x2, 8)) & 0xff) << 0)) | 0; // 4197e6: xor al, 2
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4197e8: mov byte ptr [ecx], al
        pc = 0x4197ea; continue;
      case 0x4197ea:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 4197ea: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4197ed: test eax, eax
        if (R.zf) { pc = 0x41982d; continue; } // 4197ef: je 0x41982d
        pc = 0x4197f1; continue;
      case 0x4197f1:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 4197f1: mov ecx, dword ptr [eax + 2]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 4197f4: xor esi, esi
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 4197f6: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 4197f9: mov ecx, dword ptr [edi + 4]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 4197fc: cmp word ptr [ecx], si
        if (R.cLE) { pc = 0x41982d; continue; } // 4197ff: jle 0x41982d
        pc = 0x419801; continue;
      case 0x419801:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 419801: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419806: test eax, eax
        if (R.zf) { pc = 0x41982d; continue; } // 419808: je 0x41982d
        pc = 0x41980a; continue;
      case 0x41980a:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 41980a: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 41980c: mov ecx, dword ptr [ebp]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 41980f: cmp edx, ecx
        if (R.zf) { pc = 0x419824; continue; } // 419811: je 0x419824
        pc = 0x419813; continue;
      case 0x419813:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 419813: mov ecx, dword ptr [edi + 4]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 419816: inc esi
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 419817: movsx eax, word ptr [ecx]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 41981a: cmp esi, eax
        if (R.cL) { pc = 0x419801; continue; } // 41981c: jl 0x419801
        pc = 0x41981e; continue;
      case 0x41981e:
        R.edi = (R.pop()) | 0; // 41981e: pop edi
        R.esi = (R.pop()) | 0; // 41981f: pop esi
        R.ebp = (R.pop()) | 0; // 419820: pop ebp
        return R.ret(1); // 419821: ret 4
      case 0x419824:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 419824: mov ecx, dword ptr [edi + 4]
        R.push((R.eax >>> 0)); // 419827: push eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 419828: call 0x68d1f0
        pc = 0x41982d; continue;
      case 0x41982d:
        R.edi = (R.pop()) | 0; // 41982d: pop edi
        R.esi = (R.pop()) | 0; // 41982e: pop esi
        R.ebp = (R.pop()) | 0; // 41982f: pop ebp
        return R.ret(1); // 419830: ret 4
      default: throw new Error(`f_4197c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
