// 0x403600 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_403600(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x403600;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x403600:
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 403600: mov eax, dword ptr [ecx + 8]
        R.push((R.ebx >>> 0)); // 403603: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 403604: mov ebx, dword ptr [esp + 8]
        R.push((R.ebp >>> 0)); // 403608: push ebp
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 403609: sub eax, ebx
        R.push((R.esi >>> 0)); // 40360b: push esi
        R.edx = (((R.ecx + 0xb7a) | 0)) | 0; // 40360c: lea edx, [ecx + 0xb7a]
        R.m.w32(((R.ecx + 0xb82) | 0) >>> 0, (R.eax >>> 0)); // 403612: mov dword ptr [ecx + 0xb82], eax
        R.esi = (((R.eax + -0x13) | 0)) | 0; // 403618: lea esi, [eax - 0x13]
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 40361b: mov eax, dword ptr [ecx + 0xc]
        R.m.w32(((R.edx) | 0) >>> 0, (R.esi >>> 0)); // 40361e: mov dword ptr [edx], esi
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 403620: mov esi, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 403624: mov dword ptr [esp + 0x10], edx
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 403628: mov edx, dword ptr [ecx + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 40362b: sub eax, esi
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 40362d: add edx, esi
        R.m.w32(((R.ecx + 0xb86) | 0) >>> 0, (R.eax >>> 0)); // 40362f: mov dword ptr [ecx + 0xb86], eax
        R.push((R.edi >>> 0)); // 403635: push edi
        R.ebx = (((R.eax + -0x14) | 0)) | 0; // 403636: lea ebx, [eax - 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x1fc) | 0) >>> 0)) | 0; // 403639: mov eax, dword ptr [ecx + 0x1fc]
        R.ebp = (((R.edx + 0x14) | 0)) | 0; // 40363f: lea ebp, [edx + 0x14]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 403642: cmp eax, -1
        R.m.w32(((R.ecx + 0xb7e) | 0) >>> 0, (R.edx >>> 0)); // 403645: mov dword ptr [ecx + 0xb7e], edx
        R.m.w32(((R.ecx + 0xb8a) | 0) >>> 0, (R.ebp >>> 0)); // 40364b: mov dword ptr [ecx + 0xb8a], ebp
        R.m.w32(((R.ecx + 0xb8e) | 0) >>> 0, (R.ebx >>> 0)); // 403651: mov dword ptr [ecx + 0xb8e], ebx
        if (R.zf) { pc = 0x4036c7; continue; } // 403657: je 0x4036c7
        pc = 0x403659; continue;
      case 0x403659:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 403659: xor esi, esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 40365b: cmp eax, esi
        if (!R.cL) { pc = 0x403665; continue; } // 40365d: jge 0x403665
        pc = 0x40365f; continue;
      case 0x40365f:
        R.m.w32(((R.ecx + 0x1fc) | 0) >>> 0, (R.esi >>> 0)); // 40365f: mov dword ptr [ecx + 0x1fc], esi
        pc = 0x403665; continue;
      case 0x403665:
        R.eax = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 403665: mov eax, dword ptr [ecx + 0x14]
        R.edx = (R.m.u32(((R.ecx + 0x1fc) | 0) >>> 0)) | 0; // 403668: mov edx, dword ptr [ecx + 0x1fc]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 40366e: cmp edx, eax
        if (R.cLE) { pc = 0x403678; continue; } // 403670: jle 0x403678
        pc = 0x403672; continue;
      case 0x403672:
        R.m.w32(((R.ecx + 0x1fc) | 0) >>> 0, (R.eax >>> 0)); // 403672: mov dword ptr [ecx + 0x1fc], eax
        pc = 0x403678; continue;
      case 0x403678:
        R.sub(R.m.u16(((R.ecx + 0xb74) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 403678: cmp word ptr [ecx + 0xb74], si
        if (R.cLE) { pc = 0x4036b2; continue; } // 40367f: jle 0x4036b2
        pc = 0x403681; continue;
      case 0x403681:
        R.edi = (R.m.u32(((R.ecx + 0x208) | 0) >>> 0)) | 0; // 403681: mov edi, dword ptr [ecx + 0x208]
        pc = 0x403687; continue;
      case 0x403687:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 403687: movsx eax, si
        R.edx = (((R.m.u16(((R.ecx + R.eax * 2 + 0x212) | 0) >>> 0)) << 16 >> 16)) | 0; // 40368a: movsx edx, word ptr [ecx + eax*2 + 0x212]
        R.eax = ((R.edx >>> 0)) | 0; // 403692: mov eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 403694: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 403697: add eax, edx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 403699: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ecx + 0x1fc) | 0) >>> 0)) | 0; // 40369c: mov eax, dword ptr [ecx + 0x1fc]
        R.sub(R.m.u32(((R.edi + R.edx * 4 + 0x24) | 0) >>> 0), (R.eax >>> 0), 32); // 4036a2: cmp dword ptr [edi + edx*4 + 0x24], eax
        if (!R.cL) { pc = 0x4036b2; continue; } // 4036a6: jge 0x4036b2
        pc = 0x4036a8; continue;
      case 0x4036a8:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 4036a8: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.ecx + 0xb74) | 0) >>> 0), 16); // 4036a9: cmp si, word ptr [ecx + 0xb74]
        if (R.cL) { pc = 0x403687; continue; } // 4036b0: jl 0x403687
        pc = 0x4036b2; continue;
      case 0x4036b2:
        R.eax = (R.m.u32(((R.ecx + 0x1fc) | 0) >>> 0)) | 0; // 4036b2: mov eax, dword ptr [ecx + 0x1fc]
        R.m.w16(((R.ecx + 0xb76) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 4036b8: mov word ptr [ecx + 0xb76], si
        R.m.w32(((R.ecx + 0xb96) | 0) >>> 0, (R.eax >>> 0)); // 4036bf: mov dword ptr [ecx + 0xb96], eax
        pc = 0x4036d1; continue; // 4036c5: jmp 0x4036d1
      case 0x4036c7:
        R.m.w32(((R.ecx + 0xb96) | 0) >>> 0, 0x0); // 4036c7: mov dword ptr [ecx + 0xb96], 0
        pc = 0x4036d1; continue;
      case 0x4036d1:
        R.eax = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 4036d1: mov eax, dword ptr [ecx + 0x14]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4036d4: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xbac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4036d6: mov dl, byte ptr [ecx + 0xbac]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4036dc: sub eax, edx
        R.edi = (((R.eax + 0x1) | 0)) | 0; // 4036de: lea edi, [eax + 1]
        R.eax = ((R.ebx >>> 0)) | 0; // 4036e1: mov eax, ebx
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 4036e3: sub eax, ebp
        R.m.w32(((R.ecx + 0xb92) | 0) >>> 0, (R.edi >>> 0)); // 4036e5: mov dword ptr [ecx + 0xb92], edi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4036eb: inc eax
        R.esi = (((R.edi + R.edx) | 0)) | 0; // 4036ec: lea esi, [edi + edx]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 4036ef: imul eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 4036f2: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 4036f3: idiv esi
        R.sub((R.eax >>> 0), 0xa, 32); // 4036f5: cmp eax, 0xa
        R.m.w32(((R.ecx + 0xb9a) | 0) >>> 0, (R.eax >>> 0)); // 4036f8: mov dword ptr [ecx + 0xb9a], eax
        R.esi = ((R.eax >>> 0)) | 0; // 4036fe: mov esi, eax
        if (!R.cLE) { pc = 0x403707; continue; } // 403700: jg 0x403707
        pc = 0x403702; continue;
      case 0x403702:
        R.esi = (0xa) | 0; // 403702: mov esi, 0xa
        pc = 0x403707; continue;
      case 0x403707:
        R.eax = ((R.ebx >>> 0)) | 0; // 403707: mov eax, ebx
        R.m.w32(((R.ecx + 0xb9a) | 0) >>> 0, (R.esi >>> 0)); // 403709: mov dword ptr [ecx + 0xb9a], esi
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 40370f: sub eax, ebp
        R.m.w32(((R.ecx + 0xba6) | 0) >>> 0, 0x0); // 403711: mov dword ptr [ecx + 0xba6], 0
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 40371b: sub eax, esi
        R.m.w8(((R.ecx + 0xbaa) | 0) >>> 0, 0x0); // 40371d: mov byte ptr [ecx + 0xbaa], 0
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 403724: inc eax
        R.m.w32(((R.ecx + 0xbed) | 0) >>> 0, 0x1); // 403725: mov dword ptr [ecx + 0xbed], 1
        { const p = BigInt(((R.m.u32(((R.ecx + 0xb96) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 40372f: imul eax, dword ptr [ecx + 0xb96]
        R.edx = R.eax < 0 ? -1 : 0; // 403736: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 403737: idiv edi
        R.edi = (R.pop()) | 0; // 403739: pop edi
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 40373a: add eax, ebp
        R.m.w32(((R.ecx + 0xb9e) | 0) >>> 0, (R.eax >>> 0)); // 40373c: mov dword ptr [ecx + 0xb9e], eax
        R.edx = (((R.eax + R.esi + -0x1) | 0)) | 0; // 403742: lea edx, [eax + esi - 1]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 403746: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.pop()) | 0; // 40374a: pop esi
        R.m.w32(((R.ecx + 0xba2) | 0) >>> 0, (R.edx >>> 0)); // 40374b: mov dword ptr [ecx + 0xba2], edx
        R.ebp = (R.pop()) | 0; // 403751: pop ebp
        R.m.w32(((0xad9c58) | 0) >>> 0, (R.eax >>> 0)); // 403752: mov dword ptr [0xad9c58], eax
        R.ebx = (R.pop()) | 0; // 403757: pop ebx
        return R.ret(2); // 403758: ret 8
      default: throw new Error(`f_403600: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
