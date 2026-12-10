// 0x4cc930 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cd230=2tc, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cc930(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cc930;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cc930:
        R.push((R.esi >>> 0)); // 4cc930: push esi
        R.push((R.edi >>> 0)); // 4cc931: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 4cc932: mov edi, ecx
        R.eax = (R.m.u32(((R.edi + 0x34) | 0) >>> 0)) | 0; // 4cc934: mov eax, dword ptr [edi + 0x34]
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 4cc937: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 4cc93a: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x34) | 0) >>> 0)) | 0; // 4cc93d: mov ecx, dword ptr [edi + 0x34]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4cc940: call 0x68d1b0
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4cc945: mov esi, dword ptr [esp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cc949: test eax, eax
        if (R.zf) { pc = 0x4cc988; continue; } // 4cc94b: je 0x4cc988
        pc = 0x4cc94d; continue;
      case 0x4cc94d:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cc94d: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cc94f: mov ecx, dword ptr [esi + 0xc]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4cc952: cmp edx, ecx
        if (!R.zf) { pc = 0x4cc967; continue; } // 4cc954: jne 0x4cc967
        pc = 0x4cc956; continue;
      case 0x4cc956:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cc956: mov ecx, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4cc959: mov edx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4cc95c: cmp ecx, edx
        if (!R.zf) { pc = 0x4cc967; continue; } // 4cc95e: jne 0x4cc967
        pc = 0x4cc960; continue;
      case 0x4cc960:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x62) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc960: mov cl, byte ptr [eax + 0x62]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4cc963: test cl, cl
        if (R.zf) { pc = 0x4cc975; continue; } // 4cc965: je 0x4cc975
        pc = 0x4cc967; continue;
      case 0x4cc967:
        R.ecx = (R.m.u32(((R.edi + 0x34) | 0) >>> 0)) | 0; // 4cc967: mov ecx, dword ptr [edi + 0x34]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4cc96a: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cc96f: test eax, eax
        if (!R.zf) { pc = 0x4cc94d; continue; } // 4cc971: jne 0x4cc94d
        pc = 0x4cc973; continue;
      case 0x4cc973:
        pc = 0x4cc988; continue; // 4cc973: jmp 0x4cc988
      case 0x4cc975:
        R.m.w8(((R.eax + 0x62) | 0) >>> 0, 0x1); // 4cc975: mov byte ptr [eax + 0x62], 1
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 4cc979: mov edx, dword ptr [esi + 0x20]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cc97c: mov eax, dword ptr [esi + 0xc]
        R.push((R.edx >>> 0)); // 4cc97f: push edx
        R.push((R.eax >>> 0)); // 4cc980: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4cc981: mov ecx, edi
        R.call(0x4cd230, { n: 2, thisEcx: true, calleeClean: true }); // 4cc983: call 0x4cd230
        pc = 0x4cc988; continue;
      case 0x4cc988:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cc988: mov eax, dword ptr [esi + 0xc]
        R.edi = (R.pop()) | 0; // 4cc98b: pop edi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cc98c: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 4cc98f: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cc992: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4cc995: mov eax, dword ptr [0xae23bc]
        R.ecx = (R.m.u32(((R.eax + R.edx * 2 + 0x61) | 0) >>> 0)) | 0; // 4cc99a: mov ecx, dword ptr [eax + edx*2 + 0x61]
        R.eax = (0x10624dd3) | 0; // 4cc99e: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cc9a3: movsx ecx, word ptr [ecx + 0xb]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 4cc9a7: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 4cc9a9: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 4cc9ac: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 4cc9ae: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cc9b1: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4cc9b3: mov eax, dword ptr [esi + 8]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cc9b6: mov esi, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cc9bc: lea ecx, [eax + eax*8]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 4cc9bf: add esi, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cc9c1: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cc9c4: add ecx, eax
        R.eax = (((R.m.u16(((R.esi + R.ecx * 4 + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cc9c6: movsx eax, word ptr [esi + ecx*4 + 0x80]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4cc9ce: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4cc9d0: cmp edx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4cc9d2: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 4cc9d5: mov eax, ecx
        R.esi = (R.pop()) | 0; // 4cc9d7: pop esi
        return R.ret(1); // 4cc9d8: ret 4
      default: throw new Error(`f_4cc930: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
