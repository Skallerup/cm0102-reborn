// 0x804670 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7b1260=1tc, 7b7690=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_804670(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x804670;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x804670:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 804670: sub esp, 0xc
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 804673: xor dl, dl
        R.push((R.esi >>> 0)); // 804675: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 804676: mov esi, ecx
        R.m.w8(((R.esp + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 804678: mov byte ptr [esp + 7], dl
        pc = 0x80467c; continue;
      case 0x80467c:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 80467c: movsx ecx, dl
        R.eax = (((R.ecx * 8) | 0)) | 0; // 80467f: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 804686: sub eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 804688: lea eax, [eax + eax*2]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 80468b: lea ecx, [ecx + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 80468e: shl ecx, 4
        R.eax = (((R.ecx + R.esi + 0x1) | 0)) | 0; // 804691: lea eax, [ecx + esi + 1]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 804695: mov dword ptr [esp + 0xc], eax
        R.sub(R.m.u8(((R.eax + 0xa) | 0) >>> 0), 0x1, 8); // 804699: cmp byte ptr [eax + 0xa], 1
        if (R.zf) { pc = 0x8046b3; continue; } // 80469d: je 0x8046b3
        pc = 0x80469f; continue;
      case 0x80469f:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 80469f: inc dl
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 8046a1: cmp dl, 0xa
        if (R.cL) { pc = 0x80467c; continue; } // 8046a4: jl 0x80467c
        pc = 0x8046a6; continue;
      case 0x8046a6:
        R.m.w8(((R.esp + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8046a6: mov byte ptr [esp + 7], dl
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8046aa: xor eax, eax
        R.esi = (R.pop()) | 0; // 8046ac: pop esi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8046ad: add esp, 0xc
        return R.ret(1); // 8046b0: ret 4
      case 0x8046b3:
        R.push((R.ebx >>> 0)); // 8046b3: push ebx
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8046b4: mov byte ptr [esp + 0xb], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8046b8: mov dl, byte ptr [esi]
        R.eax = (((R.esi + 0x1b0d) | 0)) | 0; // 8046ba: lea eax, [esi + 0x1b0d]
        R.push((R.ebp >>> 0)); // 8046c0: push ebp
        R.ebx = ((R.esi >>> 0)) | 0; // 8046c1: mov ebx, esi
        R.push((R.edi >>> 0)); // 8046c3: push edi
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8046c4: mov byte ptr [eax], dl
        R.ebp = (((R.eax + 0x1ae1) | 0)) | 0; // 8046c6: lea ebp, [eax + 0x1ae1]
        R.edi = (((R.eax + 0x1) | 0)) | 0; // 8046cc: lea edi, [eax + 1]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 8046cf: sub ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xa); // 8046d1: mov dword ptr [esp + 0x14], 0xa
        pc = 0x8046d9; continue;
      case 0x8046d9:
        R.eax = (((R.ebx + R.edi) | 0)) | 0; // 8046d9: lea eax, [ebx + edi]
        R.ecx = ((R.edi >>> 0)) | 0; // 8046dc: mov ecx, edi
        R.push((R.eax >>> 0)); // 8046de: push eax
        R.call(0x7b7690, { n: 1, thisEcx: true, calleeClean: true }); // 8046df: call 0x7b7690
        R.ecx = (R.m.u32(((R.ebx + R.ebp) | 0) >>> 0)) | 0; // 8046e4: mov ecx, dword ptr [ebx + ebp]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8046e7: mov eax, dword ptr [esp + 0x14]
        R.m.w32(((R.ebp) | 0) >>> 0, (R.ecx >>> 0)); // 8046eb: mov dword ptr [ebp], ecx
        R.edi = (R.add((R.edi >>> 0), 0x2b0, 32)) | 0; // 8046ee: add edi, 0x2b0
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 8046f4: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8046f7: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8046f8: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x8046d9; continue; } // 8046fc: jne 0x8046d9
        pc = 0x8046fe; continue;
      case 0x8046fe:
        R.edx = (R.m.u32(((R.esi + 0x1b09) | 0) >>> 0)) | 0; // 8046fe: mov edx, dword ptr [esi + 0x1b09]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 804704: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 804708: mov ecx, dword ptr [esp + 0x18]
        R.edi = (0x1) | 0; // 80470c: mov edi, 1
        R.m.w32(((R.esi + 0x3616) | 0) >>> 0, (R.edx >>> 0)); // 804711: mov dword ptr [esi + 0x3616], edx
        R.push((R.eax >>> 0)); // 804717: push eax
        R.m.w32(((R.esi + 0x361a) | 0) >>> 0, (R.edi >>> 0)); // 804718: mov dword ptr [esi + 0x361a], edi
        R.call(0x7b1260, { n: 1, thisEcx: true, calleeClean: true }); // 80471e: call 0x7b1260
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 804723: movsx ecx, byte ptr [esp + 0x13]
        R.eax = ((R.edi >>> 0)) | 0; // 804728: mov eax, edi
        R.m.w32(((R.esi + R.ecx * 4 + 0x1ae1) | 0) >>> 0, (R.edi >>> 0)); // 80472a: mov dword ptr [esi + ecx*4 + 0x1ae1], edi
        R.m.w32(((R.esi + 0x1b09) | 0) >>> 0, (R.edi >>> 0)); // 804731: mov dword ptr [esi + 0x1b09], edi
        R.edi = (R.pop()) | 0; // 804737: pop edi
        R.ebp = (R.pop()) | 0; // 804738: pop ebp
        R.m.w32(((R.esi + 0x3634) | 0) >>> 0, 0x0); // 804739: mov dword ptr [esi + 0x3634], 0
        R.ebx = (R.pop()) | 0; // 804743: pop ebx
        R.esi = (R.pop()) | 0; // 804744: pop esi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 804745: add esp, 0xc
        return R.ret(1); // 804748: ret 4
      default: throw new Error(`f_804670: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
