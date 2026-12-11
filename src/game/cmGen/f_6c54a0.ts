// 0x6c54a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5a8f60=0, 5b50d0=1tc, 5b5290=3tc, 5cc7d0=0, 5e8290=9, 5fd210=1c, 5fd480=1c, 69eb50=1tc, 6bbb60=1tc, 6bbf60=0t, 6c4290=134t, 6c4470=134t, 6c4820=134t, 6c4ec0=134t, 6c50d0=134t, 6c51e0=134t, 6ce310=7tc, 6d10a0=1tc, 6d6f70=7tc, 6df460=0t, 6e1090=1tc, 714d30=0t, 716450=1tc, 84b8b0=2, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6c69e0_1u = [0x0, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x0, 0x1, 0x2, 0x90, 0x6d, 0x68, 0x6c, 0x0, 0x94, 0x68, 0x6c, 0x0, 0xbb, 0x68, 0x6c, 0x0, 0xd6, 0x68, 0x6c, 0x0, 0x0, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x0, 0x1, 0x2, 0x90, 0xf3, 0x68, 0x6c, 0x0, 0xec, 0x68, 0x6c, 0x0, 0xfb, 0x68, 0x6c, 0x0, 0xa, 0x69, 0x6c, 0x0, 0x19, 0x69, 0x6c, 0x0, 0x28, 0x69, 0x6c, 0x0, 0x28, 0x69, 0x6c, 0x0, 0x37, 0x69, 0x6c, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x83, 0xec, 0x7c, 0x56, 0x8b, 0xf1, 0x57, 0xc7, 0x44, 0x24, 0x64, 0x0, 0x0, 0x0, 0x0, 0x8b, 0x86, 0x82, 0xf5, 0x0, 0x0, 0xc6, 0x86, 0xb2, 0x8e, 0x0, 0x0, 0x0, 0xc7, 0x44, 0x24, 0x40, 0xcd, 0xcc, 0x4c, 0x3e, 0x8b, 0x48, 0x69, 0x8b, 0x41, 0x1a, 0x85, 0xc0, 0x74, 0x5e, 0x8b, 0x0, 0x8b, 0xd, 0xe4, 0xf2, 0x9c, 0x0, 0x3b, 0xc1, 0x74, 0x4a, 0x3b, 0x5, 0x5c, 0xf4, 0x9c, 0x0, 0x74, 0x42, 0x3b, 0x5, 0x10, 0xf5, 0x9c, 0x0, 0x74, 0x3a, 0x3b, 0x5, 0xe4, 0xf3, 0x9c, 0x0, 0x74, 0x32, 0x3b, 0x5, 0xdc, 0xf2, 0x9c, 0x0, 0x74, 0x2a, 0x3b, 0x5, 0x8, 0xf4, 0x9c, 0x0, 0x74, 0x22, 0x3b, 0x5, 0xa8, 0xf4, 0x9c, 0x0, 0x74, 0x10, 0x3b, 0x5, 0xc0, 0xf2, 0x9c, 0x0, 0x74, 0x8, 0x3b, 0x5, 0x14, 0xf3, 0x9c, 0x0, 0x75, 0x12, 0xc7, 0x44, 0x24, 0x40, 0x9a, 0x99, 0x19, 0x3f, 0xeb, 0x8, 0xc7, 0x44, 0x24, 0x40, 0x0, 0x0, 0x80, 0x3f, 0x68, 0xf4, 0x1, 0x0, 0x0, 0xe8, 0xfa, 0x64, 0x24, 0x0, 0x8b, 0xd0, 0x8b, 0x86, 0x82, 0xf5, 0x0, 0x0, 0x68, 0xf4, 0x1, 0x0, 0x0, 0xf, 0xbf, 0x40, 0x29, 0x2d, 0xe8, 0x3, 0x0, 0x0, 0x8d, 0xc, 0x40, 0x8b];
const RO_6c69fc_1u = [0x0, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x0, 0x1, 0x2, 0x90, 0xf3, 0x68, 0x6c, 0x0, 0xec, 0x68, 0x6c, 0x0, 0xfb, 0x68, 0x6c, 0x0, 0xa, 0x69, 0x6c, 0x0, 0x19, 0x69, 0x6c, 0x0, 0x28, 0x69, 0x6c, 0x0, 0x28, 0x69, 0x6c, 0x0, 0x37, 0x69, 0x6c, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x83, 0xec, 0x7c, 0x56, 0x8b, 0xf1, 0x57, 0xc7, 0x44, 0x24, 0x64, 0x0, 0x0, 0x0, 0x0, 0x8b, 0x86, 0x82, 0xf5, 0x0, 0x0, 0xc6, 0x86, 0xb2, 0x8e, 0x0, 0x0, 0x0, 0xc7, 0x44, 0x24, 0x40, 0xcd, 0xcc, 0x4c, 0x3e, 0x8b, 0x48, 0x69, 0x8b, 0x41, 0x1a, 0x85, 0xc0, 0x74, 0x5e, 0x8b, 0x0, 0x8b, 0xd, 0xe4, 0xf2, 0x9c, 0x0, 0x3b, 0xc1, 0x74, 0x4a, 0x3b, 0x5, 0x5c, 0xf4, 0x9c, 0x0, 0x74, 0x42, 0x3b, 0x5, 0x10, 0xf5, 0x9c, 0x0, 0x74, 0x3a, 0x3b, 0x5, 0xe4, 0xf3, 0x9c, 0x0, 0x74, 0x32, 0x3b, 0x5, 0xdc, 0xf2, 0x9c, 0x0, 0x74, 0x2a, 0x3b, 0x5, 0x8, 0xf4, 0x9c, 0x0, 0x74, 0x22, 0x3b, 0x5, 0xa8, 0xf4, 0x9c, 0x0, 0x74, 0x10, 0x3b, 0x5, 0xc0, 0xf2, 0x9c, 0x0, 0x74, 0x8, 0x3b, 0x5, 0x14, 0xf3, 0x9c, 0x0, 0x75, 0x12, 0xc7, 0x44, 0x24, 0x40, 0x9a, 0x99, 0x19, 0x3f, 0xeb, 0x8, 0xc7, 0x44, 0x24, 0x40, 0x0, 0x0, 0x80, 0x3f, 0x68, 0xf4, 0x1, 0x0, 0x0, 0xe8, 0xfa, 0x64, 0x24, 0x0, 0x8b, 0xd0, 0x8b, 0x86, 0x82, 0xf5, 0x0, 0x0, 0x68, 0xf4, 0x1, 0x0, 0x0, 0xf, 0xbf, 0x40, 0x29, 0x2d, 0xe8, 0x3, 0x0, 0x0, 0x8d, 0xc, 0x40, 0x8b, 0xf9, 0x2b, 0xfa, 0xe8, 0xd8, 0x64, 0x24, 0x0, 0x8b, 0x94, 0x24, 0xa8, 0x0, 0x0, 0x0, 0x3, 0xf8, 0x83, 0xc4, 0x8, 0x89, 0x3a, 0x8b, 0x8e, 0x82, 0xf5, 0x0, 0x0];

export function f_6c54a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c54a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c54a0:
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 6c54a0: sub esp, 0x218
        R.push((R.edi >>> 0)); // 6c54a6: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6c54a7: mov edi, ecx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c54a9: xor eax, eax
        R.m.w8(((R.edi + 0x1c5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c54ab: mov byte ptr [edi + 0x1c5], al
        R.m.w32(((R.edi + 0x4782) | 0) >>> 0, (R.eax >>> 0)); // 6c54b1: mov dword ptr [edi + 0x4782], eax
        R.m.w32(((R.edi + 0x4786) | 0) >>> 0, (R.eax >>> 0)); // 6c54b7: mov dword ptr [edi + 0x4786], eax
        R.m.w32(((R.edi + 0x477e) | 0) >>> 0, (R.eax >>> 0)); // 6c54bd: mov dword ptr [edi + 0x477e], eax
        R.m.w8(((R.edi + 0x8eaa) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c54c3: mov byte ptr [edi + 0x8eaa], al
        R.m.w8(((R.edi + 0x8ea9) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c54c9: mov byte ptr [edi + 0x8ea9], al
        R.m.w32(((R.edi + 0xf5aa) | 0) >>> 0, (R.eax >>> 0)); // 6c54cf: mov dword ptr [edi + 0xf5aa], eax
        R.m.w32(((R.edi + 0xf5a6) | 0) >>> 0, (R.eax >>> 0)); // 6c54d5: mov dword ptr [edi + 0xf5a6], eax
        R.m.w32(((R.edi + 0xf576) | 0) >>> 0, (R.eax >>> 0)); // 6c54db: mov dword ptr [edi + 0xf576], eax
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c54e1: mov byte ptr [esp + 0x16], al
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c54e5: mov byte ptr [esp + 0x17], al
        R.m.w32(((R.edi + 0xf57a) | 0) >>> 0, (R.eax >>> 0)); // 6c54e9: mov dword ptr [edi + 0xf57a], eax
        R.m.w16(((R.edi + 0x8ed6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c54ef: mov word ptr [edi + 0x8ed6], ax
        R.m.w32(((R.edi + 0x91de) | 0) >>> 0, (R.eax >>> 0)); // 6c54f6: mov dword ptr [edi + 0x91de], eax
        R.m.w8(((R.edi + 0x1cd) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c54fc: mov byte ptr [edi + 0x1cd], al
        R.m.w32(((R.edi + 0x4761) | 0) >>> 0, (R.eax >>> 0)); // 6c5502: mov dword ptr [edi + 0x4761], eax
        R.m.w32(((R.edi + 0x4765) | 0) >>> 0, (R.eax >>> 0)); // 6c5508: mov dword ptr [edi + 0x4765], eax
        R.m.w8(((R.edi + 0x4769) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c550e: mov byte ptr [edi + 0x4769], al
        R.m.w8(((R.edi + 0x475a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c5514: mov byte ptr [edi + 0x475a], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c551a: mov al, byte ptr [edi + 0x1a8]
        R.m.w8(((R.edi + 0x8ea6) | 0) >>> 0, 0xff); // 6c5520: mov byte ptr [edi + 0x8ea6], 0xff
        R.m.w8(((R.edi + 0x8eb9) | 0) >>> 0, 0xff); // 6c5527: mov byte ptr [edi + 0x8eb9], 0xff
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c552e: test al, al
        R.m.w16(((R.edi + 0x475f) | 0) >>> 0, 0xffff); // 6c5530: mov word ptr [edi + 0x475f], 0xffff
        R.m.w8(((R.edi + 0x475b) | 0) >>> 0, 0xff); // 6c5539: mov byte ptr [edi + 0x475b], 0xff
        R.m.w8(((R.edi + 0x475c) | 0) >>> 0, 0xff); // 6c5540: mov byte ptr [edi + 0x475c], 0xff
        R.m.w8(((R.edi + 0x475d) | 0) >>> 0, 0xff); // 6c5547: mov byte ptr [edi + 0x475d], 0xff
        R.m.w8(((R.edi + 0x475e) | 0) >>> 0, 0xff); // 6c554e: mov byte ptr [edi + 0x475e], 0xff
        if (!R.zf) { pc = 0x6c68f3; continue; } // 6c5555: jne 0x6c68f3
        pc = 0x6c555b; continue;
      case 0x6c555b:
        R.sub(R.m.u8(((R.edi + 0x8eb2) | 0) >>> 0), 0x8, 8); // 6c555b: cmp byte ptr [edi + 0x8eb2], 8
        if (!R.zf) { pc = 0x6c5581; continue; } // 6c5562: jne 0x6c5581
        pc = 0x6c5564; continue;
      case 0x6c5564:
        R.eax = (0xc47a0000) | 0; // 6c5564: mov eax, 0xc47a0000
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x1); // 6c5569: mov byte ptr [esp + 8], 1
        R.m.w32(((R.edi + 0x476a) | 0) >>> 0, (R.eax >>> 0)); // 6c556e: mov dword ptr [edi + 0x476a], eax
        R.m.w32(((R.edi + 0x476e) | 0) >>> 0, (R.eax >>> 0)); // 6c5574: mov dword ptr [edi + 0x476e], eax
        R.m.w8(((R.esp + 0x9) | 0) >>> 0, 0x1); // 6c557a: mov byte ptr [esp + 9], 1
        pc = 0x6c55b5; continue; // 6c557f: jmp 0x6c55b5
      case 0x6c5581:
        R.eax = (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c5581: movsx eax, word ptr [edi + 0x8ed0]
        R.ecx = (((R.m.u16(((R.edi + 0x1d2) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c5588: movsx ecx, word ptr [edi + 0x1d2]
        R.edx = ((R.eax >>> 0)) | 0; // 6c558f: mov edx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c5591: sub edx, ecx
        R.sub((R.edx >>> 0), 0xa5, 32); // 6c5593: cmp edx, 0xa5
        R.edx = (((R.m.u16(((R.edi + 0x1d4) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c5599: movsx edx, word ptr [edi + 0x1d4]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6c55a0: setg cl
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c55a3: sub eax, edx
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c55a5: mov byte ptr [esp + 8], cl
        R.sub((R.eax >>> 0), 0xa5, 32); // 6c55a9: cmp eax, 0xa5
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6c55ae: setg al
        R.m.w8(((R.esp + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c55b1: mov byte ptr [esp + 9], al
        pc = 0x6c55b5; continue;
      case 0x6c55b5:
        R.ecx = (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c55b5: movsx ecx, word ptr [edi + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6c55bc: mov eax, 0x2e8ba2e9
        R.push((R.ebx >>> 0)); // 6c55c1: push ebx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6c55c2: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6c55c4: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 6c55c6: mov ecx, edx
        R.push((R.esi >>> 0)); // 6c55c8: push esi
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6c55c9: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c55cc: add edx, ecx
        R.sub(((R.edx >>> 0) & 0xff), 0x3c, 8); // 6c55ce: cmp dl, 0x3c
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c55d1: mov byte ptr [esp + 0x1c], dl
        if (R.cLE) { pc = 0x6c5693; continue; } // 6c55d5: jle 0x6c5693
        pc = 0x6c55db; continue;
      case 0x6c55db:
        R.push(0x6); // 6c55db: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c55dd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c55e2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c55e5: test eax, eax
        if (!R.zf) { pc = 0x6c5693; continue; } // 6c55e7: jne 0x6c5693
        pc = 0x6c55ed; continue;
      case 0x6c55ed:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c55ed: xor dl, dl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c55ef: mov byte ptr [esp + 0x12], dl
        pc = 0x6c55f3; continue;
      case 0x6c55f3:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c55f3: test dl, dl
        if (!R.zf) { pc = 0x6c5693; continue; } // 6c55f5: jne 0x6c5693
        pc = 0x6c55fb; continue;
      case 0x6c55fb:
        R.ecx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c55fb: movsx ecx, byte ptr [esp + 0x12]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6c5600: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c5607: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c5609: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c560c: sub eax, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c560e: xor bl, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c5610: lea eax, [eax + eax*4]
        R.esi = (((R.edi + R.eax * 8 + 0x4796) | 0)) | 0; // 6c5613: lea esi, [edi + eax*8 + 0x4796]
        pc = 0x6c561a; continue;
      case 0x6c561a:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c561a: test dl, dl
        if (!R.zf) { pc = 0x6c5681; continue; } // 6c561c: jne 0x6c5681
        pc = 0x6c561e; continue;
      case 0x6c561e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c561e: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5621: test al, al
        if (R.cL) { pc = 0x6c5674; continue; } // 6c5623: jl 0x6c5674
        pc = 0x6c5625; continue;
      case 0x6c5625:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6c5625: fld dword ptr [esi + 0x4d]
        R.fcom(R.st[0], 6750.0); R.fpop(); // 6c5628: fcomp dword ptr [0x96d30c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c562e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c5630: test ah, 1
        if (R.zf) { pc = 0x6c5674; continue; } // 6c5633: je 0x6c5674
        pc = 0x6c5635; continue;
      case 0x6c5635:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5635: mov al, byte ptr [esi + 0x10d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c563b: test al, al
        if (!R.zf) { pc = 0x6c5674; continue; } // 6c563d: jne 0x6c5674
        pc = 0x6c563f; continue;
      case 0x6c563f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c563f: mov cl, byte ptr [esi + 0x2e]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c5642: mov byte ptr [esp + 0x20], cl
        R.ecx = ((R.esi >>> 0)) | 0; // 6c5646: mov ecx, esi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6c5648: call 0x714d30
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6c564d: mov ecx, dword ptr [edi + 0x8f7a]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c5653: mov byte ptr [esp + 0x14], al
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6c5657: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c565b: mov eax, dword ptr [esp + 0x20]
        R.push(0x0); // 6c565f: push 0
        R.push(0xffffffff); // 6c5661: push -1
        R.push(0xffffffff); // 6c5663: push -1
        R.push((R.edx >>> 0)); // 6c5665: push edx
        R.push((R.eax >>> 0)); // 6c5666: push eax
        R.push((R.edi >>> 0)); // 6c5667: push edi
        R.push(0x21cf); // 6c5668: push 0x21cf
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6c566d: call 0x6d6f70
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6c5672: mov dl, 1
        pc = 0x6c5674; continue;
      case 0x6c5674:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c5674: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c5676: add esi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6c567c: cmp bl, 0x14
        if (R.cL) { pc = 0x6c561a; continue; } // 6c567f: jl 0x6c561a
        pc = 0x6c5681; continue;
      case 0x6c5681:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5681: mov al, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c5685: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c5687: cmp al, 2
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c5689: mov byte ptr [esp + 0x12], al
        if (R.cL) { pc = 0x6c55f3; continue; } // 6c568d: jl 0x6c55f3
        pc = 0x6c5693; continue;
      case 0x6c5693:
        R.push((R.ebp >>> 0)); // 6c5693: push ebp
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c5694: xor bl, bl
        R.ebp = (0x1) | 0; // 6c5696: mov ebp, 1
        pc = 0x6c569b; continue;
      case 0x6c569b:
        R.sub(R.m.u8(((R.edi + 0x8eb2) | 0) >>> 0), 0x5, 8); // 6c569b: cmp byte ptr [edi + 0x8eb2], 5
        if (R.zf) { pc = 0x6c56f1; continue; } // 6c56a2: je 0x6c56f1
        pc = 0x6c56a4; continue;
      case 0x6c56a4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c56a4: mov al, byte ptr [edi + 0x1a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c56aa: test al, al
        if (!R.zf) { pc = 0x6c56f1; continue; } // 6c56ac: jne 0x6c56f1
        pc = 0x6c56ae; continue;
      case 0x6c56ae:
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c56ae: movsx esi, bl
        R.ecx = (((R.esi + R.esi * 2) | 0)) | 0; // 6c56b1: lea ecx, [esi + esi*2]
        R.edx = (((R.esi + R.ecx * 4) | 0)) | 0; // 6c56b4: lea edx, [esi + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6c56b7: shl edx, 4
        R.ecx = (((R.edx + R.edi + 0x9032) | 0)) | 0; // 6c56ba: lea ecx, [edx + edi + 0x9032]
        R.call(0x6df460, { n: 0, thisEcx: true, calleeClean: false }); // 6c56c1: call 0x6df460
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.edi + 0x1ab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c56c6: mov cl, byte ptr [esi + edi + 0x1ab]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6c56cd: cmp al, cl
        if (!R.zf) { pc = 0x6c56da; continue; } // 6c56cf: jne 0x6c56da
        pc = 0x6c56d1; continue;
      case 0x6c56d1:
        R.sub(R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 6c56d1: cmp word ptr [edi + 0x8ed0], bp
        if (!R.cLE) { pc = 0x6c56ea; continue; } // 6c56d8: jg 0x6c56ea
        pc = 0x6c56da; continue;
      case 0x6c56da:
        R.m.w8(((R.esp + R.esi + 0x22) | 0) >>> 0, 0x1); // 6c56da: mov byte ptr [esp + esi + 0x22], 1
        R.m.w8(((R.esp + R.esi + 0x16) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c56df: mov byte ptr [esp + esi + 0x16], cl
        R.m.w8(((R.esi + R.edi + 0x1ab) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c56e3: mov byte ptr [esi + edi + 0x1ab], al
        pc = 0x6c56ea; continue;
      case 0x6c56ea:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c56ea: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6c56ec: cmp bl, 2
        if (R.cL) { pc = 0x6c569b; continue; } // 6c56ef: jl 0x6c569b
        pc = 0x6c56f1; continue;
      case 0x6c56f1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c56f1: mov al, byte ptr [edi + 0x8eae]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6c56f7: cmp al, 0xff
        if (R.zf) { pc = 0x6c57b1; continue; } // 6c56f9: je 0x6c57b1
        pc = 0x6c56ff; continue;
      case 0x6c56ff:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c56ff: movsx eax, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edi + 0x1ab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5702: mov al, byte ptr [eax + edi + 0x1ab]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6c5709: cmp al, 3
        if (R.zf) { pc = 0x6c5715; continue; } // 6c570b: je 0x6c5715
        pc = 0x6c570d; continue;
      case 0x6c570d:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6c570d: cmp al, 4
        if (!R.zf) { pc = 0x6c57b1; continue; } // 6c570f: jne 0x6c57b1
        pc = 0x6c5715; continue;
      case 0x6c5715:
        R.push(0xa); // 6c5715: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c5717: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6c571c: movsx cx, al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c5720: movsx eax, al
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6c5723: mov dword ptr [esp + 0x28], eax
        R.m.w16(((R.edi + 0x8ed0) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 6c5727: add word ptr [edi + 0x8ed0], cx
        R.edx = R.eax < 0 ? -1 : 0; // 6c572e: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c572f: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6c5731: sar eax, 1
        R.push((R.eax >>> 0)); // 6c5733: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c5734: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eb7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5739: mov bl, byte ptr [edi + 0x8eb7]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c573f: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c5742: add bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5744: mov al, byte ptr [edi + 0x8eae]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c574a: xor edx, edx
        R.m.w8(((R.edi + 0x8eb7) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c574c: mov byte ptr [edi + 0x8eb7], bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5752: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c5754: sete dl
        R.sub(R.m.u8(((R.edx + R.edi + 0x1ab) | 0) >>> 0), 0x1, 8); // 6c5757: cmp byte ptr [edx + edi + 0x1ab], 1
        if (!R.zf) { pc = 0x6c57b1; continue; } // 6c575f: jne 0x6c57b1
        pc = 0x6c5761; continue;
      case 0x6c5761:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5761: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c5763: sete al
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c5766: movsx ecx, al
        R.ebp = (0x14) | 0; // 6c5769: mov ebp, 0x14
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6c576e: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c5775: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c5777: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c577a: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c577c: lea ecx, [eax + eax*4]
        R.esi = (((R.edi + R.ecx * 8 + 0x4796) | 0)) | 0; // 6c577f: lea esi, [edi + ecx*8 + 0x4796]
        pc = 0x6c5786; continue;
      case 0x6c5786:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6c5786: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c5789: test eax, eax
        if (R.zf) { pc = 0x6c57a8; continue; } // 6c578b: je 0x6c57a8
        pc = 0x6c578d; continue;
      case 0x6c578d:
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6c578d: fild dword ptr [esp + 0x24]
        R.push((R.ecx >>> 0)); // 6c5791: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6c5792: mov ecx, esi
        R.st[0] = R.st[0] * 0.1111111111111111; // 6c5794: fmul qword ptr [0x96d3d8]
        R.st[0] = R.st[0] + 1.0; // 6c579a: fadd qword ptr [0x967890]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6c57a0: fstp dword ptr [esp]
        R.call(0x716450, { n: 1, thisEcx: true, calleeClean: true }); // 6c57a3: call 0x716450
        pc = 0x6c57a8; continue;
      case 0x6c57a8:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c57a8: add esi, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6c57ae: dec ebp
        if (!R.zf) { pc = 0x6c5786; continue; } // 6c57af: jne 0x6c5786
        pc = 0x6c57b1; continue;
      case 0x6c57b1:
        R.eax = (R.m.u32(((R.edi + 0x904d) | 0) >>> 0)) | 0; // 6c57b1: mov eax, dword ptr [edi + 0x904d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c57b7: test eax, eax
        if (R.zf) { pc = 0x6c581f; continue; } // 6c57b9: je 0x6c581f
        pc = 0x6c57bb; continue;
      case 0x6c57bb:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6c57bb: mov edx, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6c57c1: mov ecx, dword ptr [eax]
        R.esi = (((R.edx + -0x10) | 0)) | 0; // 6c57c3: lea esi, [edx - 0x10]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 6c57c6: cmp ecx, esi
        if (R.cL) { pc = 0x6c581f; continue; } // 6c57c8: jl 0x6c581f
        pc = 0x6c57ca; continue;
      case 0x6c57ca:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6c57ca: cmp ecx, edx
        if (!R.cL) { pc = 0x6c581f; continue; } // 6c57cc: jge 0x6c581f
        pc = 0x6c57ce; continue;
      case 0x6c57ce:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c57ce: mov cl, byte ptr [eax + 0x5f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c57d1: test cl, cl
        if (R.zf) { pc = 0x6c581f; continue; } // 6c57d3: je 0x6c581f
        pc = 0x6c57d5; continue;
      case 0x6c57d5:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6c57d5: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6c57db: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6c57dc: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c57e1: test eax, eax
        if (!R.zf) { pc = 0x6c581f; continue; } // 6c57e3: jne 0x6c581f
        pc = 0x6c57e5; continue;
      case 0x6c57e5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x904b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c57e5: mov al, byte ptr [edi + 0x904b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c57eb: test al, al
        if (R.zf) { pc = 0x6c5879; continue; } // 6c57ed: je 0x6c5879
        pc = 0x6c57f3; continue;
      case 0x6c57f3:
        R.edx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c57f3: mov edx, dword ptr [edi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6c57f9: mov eax, dword ptr [edx + 0x1c]
        R.push((R.eax >>> 0)); // 6c57fc: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6c57fd: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c5802: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c5805: test eax, eax
        if (!R.zf) { pc = 0x6c5879; continue; } // 6c5807: jne 0x6c5879
        pc = 0x6c5809; continue;
      case 0x6c5809:
        R.eax = (R.m.u32(((R.edi + 0x904d) | 0) >>> 0)) | 0; // 6c5809: mov eax, dword ptr [edi + 0x904d]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6c580f: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6c5815: push eax
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6c5816: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c581b: test eax, eax
        if (!R.zf) { pc = 0x6c5879; continue; } // 6c581d: jne 0x6c5879
        pc = 0x6c581f; continue;
      case 0x6c581f:
        R.push(0x32); // 6c581f: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c5821: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5826: mov bl, byte ptr [esp + 0x24]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 6c582a: add eax, 0xa
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c582d: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c5830: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c5833: cmp ecx, eax
        if (R.cLE) { pc = 0x6c587d; continue; } // 6c5835: jle 0x6c587d
        pc = 0x6c5837; continue;
      case 0x6c5837:
        R.edx = (((R.m.u16(((R.edi + 0x8ecc) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c5837: movsx edx, word ptr [edi + 0x8ecc]
        R.eax = (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c583e: movsx eax, word ptr [edi + 0x8ed0]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c5845: sub eax, edx
        R.sub((R.eax >>> 0), 0x37, 32); // 6c5847: cmp eax, 0x37
        if (R.cLE) { pc = 0x6c587d; continue; } // 6c584a: jle 0x6c587d
        pc = 0x6c584c; continue;
      case 0x6c584c:
        R.push(0x0); // 6c584c: push 0
        R.ecx = (((R.edi + 0x9032) | 0)) | 0; // 6c584e: lea ecx, [edi + 0x9032]
        R.call(0x6e1090, { n: 1, thisEcx: true, calleeClean: true }); // 6c5854: call 0x6e1090
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c5859: mov cx, word ptr [edi + 0x8ed0]
        R.push(0x0); // 6c5860: push 0
        R.m.w16(((R.edi + 0x8ecc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6c5862: mov word ptr [edi + 0x8ecc], cx
        R.ecx = ((R.edi >>> 0)) | 0; // 6c5869: mov ecx, edi
        R.call(0x6bbb60, { n: 1, thisEcx: true, calleeClean: true }); // 6c586b: call 0x6bbb60
        R.ecx = ((R.edi >>> 0)) | 0; // 6c5870: mov ecx, edi
        R.call(0x6bbf60, { n: 0, thisEcx: true, calleeClean: false }); // 6c5872: call 0x6bbf60
        pc = 0x6c587d; continue; // 6c5877: jmp 0x6c587d
      case 0x6c5879:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5879: mov bl, byte ptr [esp + 0x20]
        pc = 0x6c587d; continue;
      case 0x6c587d:
        R.eax = (((R.m.u16(((R.edi + 0x8ed4) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c587d: movsx eax, word ptr [edi + 0x8ed4]
        R.sub((R.eax >>> 0), 0x1ef, 32); // 6c5884: cmp eax, 0x1ef
        if (R.zf) { pc = 0x6c58ff; continue; } // 6c5889: je 0x6c58ff
        pc = 0x6c588b; continue;
      case 0x6c588b:
        R.sub((R.eax >>> 0), 0x3de, 32); // 6c588b: cmp eax, 0x3de
        if (!R.zf) { pc = 0x6c595a; continue; } // 6c5890: jne 0x6c595a
        pc = 0x6c5896; continue;
      case 0x6c5896:
        R.sub(((R.ebx >>> 0) & 0xff), 0x54, 8); // 6c5896: cmp bl, 0x54
        if (R.cLE) { pc = 0x6c595a; continue; } // 6c5899: jle 0x6c595a
        pc = 0x6c589f; continue;
      case 0x6c589f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5b, 8); // 6c589f: cmp bl, 0x5b
        if (!R.cL) { pc = 0x6c595a; continue; } // 6c58a2: jge 0x6c595a
        pc = 0x6c58a8; continue;
      case 0x6c58a8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8d49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c58a8: mov al, byte ptr [edi + 0x8d49]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c58ae: test al, al
        if (!R.zf) { pc = 0x6c595a; continue; } // 6c58b0: jne 0x6c595a
        pc = 0x6c58b6; continue;
      case 0x6c58b6:
        R.ecx = (((R.m.u8(((R.edi + 0x8eb7) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c58b6: movsx ecx, byte ptr [edi + 0x8eb7]
        R.eax = (0x2e8ba2e9) | 0; // 6c58bd: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6c58c2: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6c58c4: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6c58c6: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6c58c8: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c58cb: add edx, eax
        R.sub((R.edx >>> 0), 0x2, 32); // 6c58cd: cmp edx, 2
        if (!R.cLE) { pc = 0x6c58d4; continue; } // 6c58d0: jg 0x6c58d4
        pc = 0x6c58d2; continue;
      case 0x6c58d2:
        R.edx = ((R.edx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6c58d2: mov dl, 2
        pc = 0x6c58d4; continue;
      case 0x6c58d4:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c58d4: movsx ecx, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c58d7: mov dl, byte ptr [edi + 0x8eae]
        R.push((R.ecx >>> 0)); // 6c58dd: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6c58de: mov ecx, dword ptr [edi + 0x8f7a]
        R.push(0x0); // 6c58e4: push 0
        R.push(0x0); // 6c58e6: push 0
        R.push(0x0); // 6c58e8: push 0
        R.push((R.edx >>> 0)); // 6c58ea: push edx
        R.push((R.edi >>> 0)); // 6c58eb: push edi
        R.push(0x21c1); // 6c58ec: push 0x21c1
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6c58f1: call 0x6d6f70
        R.m.w8(((R.edi + 0x8d49) | 0) >>> 0, 0x1); // 6c58f6: mov byte ptr [edi + 0x8d49], 1
        pc = 0x6c595a; continue; // 6c58fd: jmp 0x6c595a
      case 0x6c58ff:
        R.sub(((R.ebx >>> 0) & 0xff), 0x27, 8); // 6c58ff: cmp bl, 0x27
        if (R.cLE) { pc = 0x6c595a; continue; } // 6c5902: jle 0x6c595a
        pc = 0x6c5904; continue;
      case 0x6c5904:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2e, 8); // 6c5904: cmp bl, 0x2e
        if (!R.cL) { pc = 0x6c595a; continue; } // 6c5907: jge 0x6c595a
        pc = 0x6c5909; continue;
      case 0x6c5909:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8d48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5909: mov al, byte ptr [edi + 0x8d48]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c590f: test al, al
        if (!R.zf) { pc = 0x6c595a; continue; } // 6c5911: jne 0x6c595a
        pc = 0x6c5913; continue;
      case 0x6c5913:
        R.ecx = (((R.m.u8(((R.edi + 0x8eb7) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c5913: movsx ecx, byte ptr [edi + 0x8eb7]
        R.eax = (0x2e8ba2e9) | 0; // 6c591a: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6c591f: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6c5921: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6c5923: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6c5925: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c5928: add edx, eax
        R.sub((R.edx >>> 0), 0x2, 32); // 6c592a: cmp edx, 2
        if (!R.cLE) { pc = 0x6c5931; continue; } // 6c592d: jg 0x6c5931
        pc = 0x6c592f; continue;
      case 0x6c592f:
        R.edx = ((R.edx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6c592f: mov dl, 2
        pc = 0x6c5931; continue;
      case 0x6c5931:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c5931: movsx ecx, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5934: mov dl, byte ptr [edi + 0x8eae]
        R.push((R.ecx >>> 0)); // 6c593a: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6c593b: mov ecx, dword ptr [edi + 0x8f7a]
        R.push(0x0); // 6c5941: push 0
        R.push(0x0); // 6c5943: push 0
        R.push(0x0); // 6c5945: push 0
        R.push((R.edx >>> 0)); // 6c5947: push edx
        R.push((R.edi >>> 0)); // 6c5948: push edi
        R.push(0x21c1); // 6c5949: push 0x21c1
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6c594e: call 0x6d6f70
        R.m.w8(((R.edi + 0x8d48) | 0) >>> 0, 0x1); // 6c5953: mov byte ptr [edi + 0x8d48], 1
        pc = 0x6c595a; continue;
      case 0x6c595a:
        R.eax = (R.m.u32(((R.edi + 0x911d) | 0) >>> 0)) | 0; // 6c595a: mov eax, dword ptr [edi + 0x911d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c5960: test eax, eax
        if (R.zf) { pc = 0x6c59c8; continue; } // 6c5962: je 0x6c59c8
        pc = 0x6c5964; continue;
      case 0x6c5964:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6c5964: mov edx, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6c596a: mov ecx, dword ptr [eax]
        R.esi = (((R.edx + -0x10) | 0)) | 0; // 6c596c: lea esi, [edx - 0x10]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 6c596f: cmp ecx, esi
        if (R.cL) { pc = 0x6c59c8; continue; } // 6c5971: jl 0x6c59c8
        pc = 0x6c5973; continue;
      case 0x6c5973:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6c5973: cmp ecx, edx
        if (!R.cL) { pc = 0x6c59c8; continue; } // 6c5975: jge 0x6c59c8
        pc = 0x6c5977; continue;
      case 0x6c5977:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5977: mov cl, byte ptr [eax + 0x5f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c597a: test cl, cl
        if (R.zf) { pc = 0x6c59c8; continue; } // 6c597c: je 0x6c59c8
        pc = 0x6c597e; continue;
      case 0x6c597e:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6c597e: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6c5984: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6c5985: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c598a: test eax, eax
        if (!R.zf) { pc = 0x6c59c8; continue; } // 6c598c: jne 0x6c59c8
        pc = 0x6c598e; continue;
      case 0x6c598e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x911b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c598e: mov al, byte ptr [edi + 0x911b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5994: test al, al
        if (R.zf) { pc = 0x6c5a1c; continue; } // 6c5996: je 0x6c5a1c
        pc = 0x6c599c; continue;
      case 0x6c599c:
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c599c: mov eax, dword ptr [edi + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6c59a2: mov ecx, dword ptr [eax + 0x20]
        R.push((R.ecx >>> 0)); // 6c59a5: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6c59a6: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c59ab: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c59ae: test eax, eax
        if (!R.zf) { pc = 0x6c5a1c; continue; } // 6c59b0: jne 0x6c5a1c
        pc = 0x6c59b2; continue;
      case 0x6c59b2:
        R.eax = (R.m.u32(((R.edi + 0x911d) | 0) >>> 0)) | 0; // 6c59b2: mov eax, dword ptr [edi + 0x911d]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6c59b8: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6c59be: push eax
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6c59bf: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c59c4: test eax, eax
        if (!R.zf) { pc = 0x6c5a1c; continue; } // 6c59c6: jne 0x6c5a1c
        pc = 0x6c59c8; continue;
      case 0x6c59c8:
        R.push(0x32); // 6c59c8: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c59ca: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c59cf: movsx edx, bl
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 6c59d2: add eax, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c59d5: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6c59d8: cmp edx, eax
        if (R.cLE) { pc = 0x6c5a1c; continue; } // 6c59da: jle 0x6c5a1c
        pc = 0x6c59dc; continue;
      case 0x6c59dc:
        R.eax = (((R.m.u16(((R.edi + 0x8ece) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c59dc: movsx eax, word ptr [edi + 0x8ece]
        R.ecx = (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c59e3: movsx ecx, word ptr [edi + 0x8ed0]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c59ea: sub ecx, eax
        R.sub((R.ecx >>> 0), 0x37, 32); // 6c59ec: cmp ecx, 0x37
        if (R.cLE) { pc = 0x6c5a1c; continue; } // 6c59ef: jle 0x6c5a1c
        pc = 0x6c59f1; continue;
      case 0x6c59f1:
        R.push(0x0); // 6c59f1: push 0
        R.ecx = (((R.edi + 0x9102) | 0)) | 0; // 6c59f3: lea ecx, [edi + 0x9102]
        R.call(0x6e1090, { n: 1, thisEcx: true, calleeClean: true }); // 6c59f9: call 0x6e1090
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c59fe: mov dx, word ptr [edi + 0x8ed0]
        R.push(0x1); // 6c5a05: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6c5a07: mov ecx, edi
        R.m.w16(((R.edi + 0x8ece) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6c5a09: mov word ptr [edi + 0x8ece], dx
        R.call(0x6bbb60, { n: 1, thisEcx: true, calleeClean: true }); // 6c5a10: call 0x6bbb60
        R.ecx = ((R.edi >>> 0)) | 0; // 6c5a15: mov ecx, edi
        R.call(0x6bbf60, { n: 0, thisEcx: true, calleeClean: false }); // 6c5a17: call 0x6bbf60
        pc = 0x6c5a1c; continue;
      case 0x6c5a1c:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c5a1c: xor al, al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c5a1e: mov byte ptr [esp + 0x18], al
        pc = 0x6c5a22; continue;
      case 0x6c5a22:
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c5a22: movsx esi, al
        R.eax = (((R.esi + R.esi * 2) | 0)) | 0; // 6c5a25: lea eax, [esi + esi*2]
        R.ecx = (((R.esi + R.eax * 4) | 0)) | 0; // 6c5a28: lea ecx, [esi + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6c5a2b: shl ecx, 4
        R.eax = (R.m.u32(((R.ecx + R.edi + 0x904d) | 0) >>> 0)) | 0; // 6c5a2e: mov eax, dword ptr [ecx + edi + 0x904d]
        R.ebx = (((R.ecx + R.edi) | 0)) | 0; // 6c5a35: lea ebx, [ecx + edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c5a38: test eax, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 6c5a3a: mov dword ptr [esp + 0x24], ebx
        if (R.zf) { pc = 0x6c5abf; continue; } // 6c5a3e: je 0x6c5abf
        pc = 0x6c5a40; continue;
      case 0x6c5a40:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6c5a40: mov edx, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6c5a46: mov ecx, dword ptr [eax]
        R.ebp = (((R.edx + -0x10) | 0)) | 0; // 6c5a48: lea ebp, [edx - 0x10]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6c5a4b: cmp ecx, ebp
        if (R.cL) { pc = 0x6c5abf; continue; } // 6c5a4d: jl 0x6c5abf
        pc = 0x6c5a4f; continue;
      case 0x6c5a4f:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6c5a4f: cmp ecx, edx
        if (!R.cL) { pc = 0x6c5abf; continue; } // 6c5a51: jge 0x6c5abf
        pc = 0x6c5a53; continue;
      case 0x6c5a53:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5a53: mov cl, byte ptr [eax + 0x5f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c5a56: test cl, cl
        if (R.zf) { pc = 0x6c5abf; continue; } // 6c5a58: je 0x6c5abf
        pc = 0x6c5a5a; continue;
      case 0x6c5a5a:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6c5a5a: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6c5a60: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6c5a61: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c5a66: test eax, eax
        if (!R.zf) { pc = 0x6c5abf; continue; } // 6c5a68: jne 0x6c5abf
        pc = 0x6c5a6a; continue;
      case 0x6c5a6a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x904b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5a6a: mov al, byte ptr [ebx + 0x904b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5a70: test al, al
        if (R.zf) { pc = 0x6c6258; continue; } // 6c5a72: je 0x6c6258
        pc = 0x6c5a78; continue;
      case 0x6c5a78:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5a78: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5a7c: test al, al
        if (!R.zf) { pc = 0x6c5a8b; continue; } // 6c5a7e: jne 0x6c5a8b
        pc = 0x6c5a80; continue;
      case 0x6c5a80:
        R.edx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c5a80: mov edx, dword ptr [edi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6c5a86: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6c5a94; continue; // 6c5a89: jmp 0x6c5a94
      case 0x6c5a8b:
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c5a8b: mov eax, dword ptr [edi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6c5a91: mov eax, dword ptr [eax + 0x20]
        pc = 0x6c5a94; continue;
      case 0x6c5a94:
        R.push((R.eax >>> 0)); // 6c5a94: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6c5a95: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c5a9a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c5a9d: test eax, eax
        if (!R.zf) { pc = 0x6c6258; continue; } // 6c5a9f: jne 0x6c6258
        pc = 0x6c5aa5; continue;
      case 0x6c5aa5:
        R.eax = (R.m.u32(((R.ebx + 0x904d) | 0) >>> 0)) | 0; // 6c5aa5: mov eax, dword ptr [ebx + 0x904d]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6c5aab: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6c5ab1: push eax
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6c5ab2: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c5ab7: test eax, eax
        if (!R.zf) { pc = 0x6c6258; continue; } // 6c5ab9: jne 0x6c6258
        pc = 0x6c5abf; continue;
      case 0x6c5abf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5abf: mov al, byte ptr [esp + esi + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5ac3: test al, al
        if (R.zf) { pc = 0x6c6258; continue; } // 6c5ac5: je 0x6c6258
        pc = 0x6c5acb; continue;
      case 0x6c5acb:
        R.eax = (R.m.u32(((R.ebx + 0x905d) | 0) >>> 0)) | 0; // 6c5acb: mov eax, dword ptr [ebx + 0x905d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c5ad1: test eax, eax
        if (!R.zf) { pc = 0x6c5ada; continue; } // 6c5ad3: jne 0x6c5ada
        pc = 0x6c5ad5; continue;
      case 0x6c5ad5:
        R.eax = (0xa15934) | 0; // 6c5ad5: mov eax, 0xa15934
        pc = 0x6c5ada; continue;
      case 0x6c5ada:
        R.ebp = (0xa1594c) | 0; // 6c5ada: mov ebp, 0xa1594c
        pc = 0x6c5adf; continue;
      case 0x6c5adf:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5adf: mov dl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c5ae1: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.ebp) | 0) >>> 0), 8); // 6c5ae3: cmp dl, byte ptr [ebp]
        if (!R.zf) { pc = 0x6c5b04; continue; } // 6c5ae6: jne 0x6c5b04
        pc = 0x6c5ae8; continue;
      case 0x6c5ae8:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c5ae8: test cl, cl
        if (R.zf) { pc = 0x6c5b00; continue; } // 6c5aea: je 0x6c5b00
        pc = 0x6c5aec; continue;
      case 0x6c5aec:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5aec: mov dl, byte ptr [eax + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c5aef: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.ebp + 0x1) | 0) >>> 0), 8); // 6c5af1: cmp dl, byte ptr [ebp + 1]
        if (!R.zf) { pc = 0x6c5b04; continue; } // 6c5af4: jne 0x6c5b04
        pc = 0x6c5af6; continue;
      case 0x6c5af6:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6c5af6: add eax, 2
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 6c5af9: add ebp, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c5afc: test cl, cl
        if (!R.zf) { pc = 0x6c5adf; continue; } // 6c5afe: jne 0x6c5adf
        pc = 0x6c5b00; continue;
      case 0x6c5b00:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c5b00: xor eax, eax
        pc = 0x6c5b09; continue; // 6c5b02: jmp 0x6c5b09
      case 0x6c5b04:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6c5b04: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 6c5b06: sbb eax, -1
        pc = 0x6c5b09; continue;
      case 0x6c5b09:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c5b09: test eax, eax
        if (R.zf) { pc = 0x6c5b56; continue; } // 6c5b0b: je 0x6c5b56
        pc = 0x6c5b0d; continue;
      case 0x6c5b0d:
        R.eax = (R.m.u32(((R.ebx + 0x905d) | 0) >>> 0)) | 0; // 6c5b0d: mov eax, dword ptr [ebx + 0x905d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c5b13: test eax, eax
        if (!R.zf) { pc = 0x6c5b1c; continue; } // 6c5b15: jne 0x6c5b1c
        pc = 0x6c5b17; continue;
      case 0x6c5b17:
        R.eax = (0xa15934) | 0; // 6c5b17: mov eax, 0xa15934
        pc = 0x6c5b1c; continue;
      case 0x6c5b1c:
        R.ebp = (0xa1593c) | 0; // 6c5b1c: mov ebp, 0xa1593c
        pc = 0x6c5b21; continue;
      case 0x6c5b21:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5b21: mov dl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c5b23: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.ebp) | 0) >>> 0), 8); // 6c5b25: cmp dl, byte ptr [ebp]
        if (!R.zf) { pc = 0x6c5b46; continue; } // 6c5b28: jne 0x6c5b46
        pc = 0x6c5b2a; continue;
      case 0x6c5b2a:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c5b2a: test cl, cl
        if (R.zf) { pc = 0x6c5b42; continue; } // 6c5b2c: je 0x6c5b42
        pc = 0x6c5b2e; continue;
      case 0x6c5b2e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5b2e: mov dl, byte ptr [eax + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c5b31: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.ebp + 0x1) | 0) >>> 0), 8); // 6c5b33: cmp dl, byte ptr [ebp + 1]
        if (!R.zf) { pc = 0x6c5b46; continue; } // 6c5b36: jne 0x6c5b46
        pc = 0x6c5b38; continue;
      case 0x6c5b38:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6c5b38: add eax, 2
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 6c5b3b: add ebp, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c5b3e: test cl, cl
        if (!R.zf) { pc = 0x6c5b21; continue; } // 6c5b40: jne 0x6c5b21
        pc = 0x6c5b42; continue;
      case 0x6c5b42:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c5b42: xor eax, eax
        pc = 0x6c5b4b; continue; // 6c5b44: jmp 0x6c5b4b
      case 0x6c5b46:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6c5b46: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 6c5b48: sbb eax, -1
        pc = 0x6c5b4b; continue;
      case 0x6c5b4b:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c5b4b: test eax, eax
        if (R.zf) { pc = 0x6c5b56; continue; } // 6c5b4d: je 0x6c5b56
        pc = 0x6c5b4f; continue;
      case 0x6c5b4f:
        R.ebp = (0x1) | 0; // 6c5b4f: mov ebp, 1
        pc = 0x6c5b58; continue; // 6c5b54: jmp 0x6c5b58
      case 0x6c5b56:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6c5b56: xor ebp, ebp
        pc = 0x6c5b58; continue;
      case 0x6c5b58:
        R.eax = (((R.m.u8(((R.esi + R.edi + 0x1ab) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c5b58: movsx eax, byte ptr [esi + edi + 0x1ab]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c5b60: dec eax
        R.sub((R.eax >>> 0), 0x4, 32); // 6c5b61: cmp eax, 4
        if (!R.cBE) { pc = 0x6c6258; continue; } // 6c5b64: ja 0x6c6258
        pc = 0x6c5b6a; continue;
      case 0x6c5b6a:
        pc = [0x6c5b71, 0x6c5c67, 0x6c5e26, 0x6c6114, 0x6c5fba][R.eax >>> 0]; continue; // 6c5b6a: jmp dword ptr [eax*4 + 0x6c69bc]
      case 0x6c5b71:
        R.ecx = (R.m.u32(((R.ebx + 0x9051) | 0) >>> 0)) | 0; // 6c5b71: mov ecx, dword ptr [ebx + 0x9051]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6c5b77: test ecx, ecx
        if (R.zf) { pc = 0x6c5b95; continue; } // 6c5b79: je 0x6c5b95
        pc = 0x6c5b7b; continue;
      case 0x6c5b7b:
        R.fpush(R.f32(((R.edi + R.esi * 4 + 0x476a) | 0))); // 6c5b7b: fld dword ptr [edi + esi*4 + 0x476a]
        R.fcom(R.st[0], 2.5); R.fpop(); // 6c5b82: fcomp qword ptr [0x968e18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c5b88: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c5b8a: test ah, 1
        if (R.zf) { pc = 0x6c5b95; continue; } // 6c5b8d: je 0x6c5b95
        pc = 0x6c5b8f; continue;
      case 0x6c5b8f:
        R.sub(R.m.u8(((R.ecx + 0xe) | 0) >>> 0), 0x6, 8); // 6c5b8f: cmp byte ptr [ecx + 0xe], 6
        if (R.cLE) { pc = 0x6c5bb8; continue; } // 6c5b93: jle 0x6c5bb8
        pc = 0x6c5b95; continue;
      case 0x6c5b95:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6c5b95: test ebp, ebp
        if (R.zf) { pc = 0x6c5bb8; continue; } // 6c5b97: je 0x6c5bb8
        pc = 0x6c5b99; continue;
      case 0x6c5b99:
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 6c5b99: lea eax, [esi + esi*4]
        R.edx = (((R.edi + R.esi) | 0)) | 0; // 6c5b9c: lea edx, [edi + esi]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c5b9f: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c5ba2: sub eax, esi
        R.push(0x10000); // 6c5ba4: push 0x10000
        R.eax = (((R.esi + R.eax * 4) | 0)) | 0; // 6c5ba9: lea eax, [esi + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c5bac: lea ecx, [eax + eax*4]
        R.ebp = (((R.edx + R.ecx * 2 + 0x91e2) | 0)) | 0; // 6c5baf: lea ebp, [edx + ecx*2 + 0x91e2]
        pc = 0x6c5bd5; continue; // 6c5bb6: jmp 0x6c5bd5
      case 0x6c5bb8:
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 6c5bb8: lea eax, [esi + esi*4]
        R.edx = (((R.edi + R.esi) | 0)) | 0; // 6c5bbb: lea edx, [edi + esi]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c5bbe: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c5bc1: sub eax, esi
        R.push(0x20000); // 6c5bc3: push 0x20000
        R.eax = (((R.esi + R.eax * 4) | 0)) | 0; // 6c5bc8: lea eax, [esi + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c5bcb: lea ecx, [eax + eax*4]
        R.ebp = (((R.edx + R.ecx * 2 + 0x91e2) | 0)) | 0; // 6c5bce: lea ebp, [edx + ecx*2 + 0x91e2]
        pc = 0x6c5bd5; continue;
      case 0x6c5bd5:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c5bd5: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c5bd7: call 0x5b50d0
        R.push(0x800); // 6c5bdc: push 0x800
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c5be1: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c5be3: call 0x5b50d0
        R.push(0x2000); // 6c5be8: push 0x2000
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c5bed: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c5bef: call 0x5b50d0
        R.sub(R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0), 0x1, 16); // 6c5bf4: cmp word ptr [edi + 0x8ed0], 1
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c5bfc: mov ebp, dword ptr [esp + 0x18]
        if (!R.cLE) { pc = 0x6c5c29; continue; } // 6c5c00: jg 0x6c5c29
        pc = 0x6c5c02; continue;
      case 0x6c5c02:
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6c5c02: mov ecx, dword ptr [edi + 0x8f7a]
        R.push(0x0); // 6c5c08: push 0
        R.push(0xffffffff); // 6c5c0a: push -1
        R.push(0xffffffff); // 6c5c0c: push -1
        R.push((R.ebp >>> 0)); // 6c5c0e: push ebp
        R.push(0xffffffff); // 6c5c0f: push -1
        R.push((R.edi >>> 0)); // 6c5c11: push edi
        R.push(0x2137); // 6c5c12: push 0x2137
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6c5c17: call 0x6d6f70
        R.push((R.ebp >>> 0)); // 6c5c1c: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 6c5c1d: mov ecx, edi
        R.call(0x6d10a0, { n: 1, thisEcx: true, calleeClean: true }); // 6c5c1f: call 0x6d10a0
        pc = 0x6c6258; continue; // 6c5c24: jmp 0x6c6258
      case 0x6c5c29:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5c29: mov al, byte ptr [esp + esi + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5c2d: test al, al
        if (R.zf) { pc = 0x6c5c5a; continue; } // 6c5c2f: je 0x6c5c5a
        pc = 0x6c5c31; continue;
      case 0x6c5c31:
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6c5c31: mov ecx, dword ptr [edi + 0x8f7a]
        R.push(0x0); // 6c5c37: push 0
        R.push(0xffffffff); // 6c5c39: push -1
        R.push(0xffffffff); // 6c5c3b: push -1
        R.push((R.ebp >>> 0)); // 6c5c3d: push ebp
        R.push(0xffffffff); // 6c5c3e: push -1
        R.push((R.edi >>> 0)); // 6c5c40: push edi
        R.push(0x2139); // 6c5c41: push 0x2139
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6c5c46: call 0x6d6f70
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c5c4b: mov ax, word ptr [edi + 0x8ed0]
        R.m.w16(((R.edi + R.esi * 2 + 0x1d2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c5c52: mov word ptr [edi + esi*2 + 0x1d2], ax
        pc = 0x6c5c5a; continue;
      case 0x6c5c5a:
        R.push((R.ebp >>> 0)); // 6c5c5a: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 6c5c5b: mov ecx, edi
        R.call(0x6d10a0, { n: 1, thisEcx: true, calleeClean: true }); // 6c5c5d: call 0x6d10a0
        pc = 0x6c6258; continue; // 6c5c62: jmp 0x6c6258
      case 0x6c5c67:
        R.eax = (R.m.u32(((R.ebx + 0x9051) | 0) >>> 0)) | 0; // 6c5c67: mov eax, dword ptr [ebx + 0x9051]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c5c6d: test eax, eax
        if (R.zf) { pc = 0x6c5d28; continue; } // 6c5c6f: je 0x6c5d28
        pc = 0x6c5c75; continue;
      case 0x6c5c75:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.edi + 0x1ad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5c75: mov cl, byte ptr [esi + edi + 0x1ad]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5c7c: mov al, byte ptr [eax + 0xe]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c5c7f: xor edx, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c5c81: test cl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6c5c83: setle dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6c5c86: dec edx
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6c5c87: and edx, 3
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c5c8a: movsx ebx, al
        R.edx = (R.add((R.edx >>> 0), 0xf, 32)) | 0; // 6c5c8d: add edx, 0xf
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 6c5c90: cmp ebx, edx
        if (R.cLE) { pc = 0x6c5cba; continue; } // 6c5c92: jle 0x6c5cba
        pc = 0x6c5c94; continue;
      case 0x6c5c94:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6c5c94: test ebp, ebp
        if (R.zf) { pc = 0x6c5cba; continue; } // 6c5c96: je 0x6c5cba
        pc = 0x6c5c98; continue;
      case 0x6c5c98:
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 6c5c98: lea eax, [esi + esi*4]
        R.edx = (((R.edi + R.esi) | 0)) | 0; // 6c5c9b: lea edx, [edi + esi]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c5c9e: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c5ca1: sub eax, esi
        R.push(0x10000); // 6c5ca3: push 0x10000
        R.eax = (((R.esi + R.eax * 4) | 0)) | 0; // 6c5ca8: lea eax, [esi + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c5cab: lea ecx, [eax + eax*4]
        R.ebp = (((R.edx + R.ecx * 2 + 0x91e2) | 0)) | 0; // 6c5cae: lea ebp, [edx + ecx*2 + 0x91e2]
        pc = 0x6c5d45; continue; // 6c5cb5: jmp 0x6c5d45
      case 0x6c5cba:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6c5cba: cmp al, 5
        if (!R.cLE) { pc = 0x6c5d28; continue; } // 6c5cbc: jg 0x6c5d28
        pc = 0x6c5cbe; continue;
      case 0x6c5cbe:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c5cbe: test cl, cl
        if (R.zf) { pc = 0x6c5d28; continue; } // 6c5cc0: je 0x6c5d28
        pc = 0x6c5cc2; continue;
      case 0x6c5cc2:
        R.fpush(R.f32(((R.edi + R.esi * 4 + 0x476a) | 0))); // 6c5cc2: fld dword ptr [edi + esi*4 + 0x476a]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6c5cc9: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c5ccf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c5cd1: test ah, 0x41
        if (R.zf) { pc = 0x6c5d28; continue; } // 6c5cd4: je 0x6c5d28
        pc = 0x6c5cd6; continue;
      case 0x6c5cd6:
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 6c5cd6: lea eax, [esi + esi*4]
        R.edx = (((R.edi + R.esi) | 0)) | 0; // 6c5cd9: lea edx, [edi + esi]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c5cdc: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c5cdf: sub eax, esi
        R.push(0x8000); // 6c5ce1: push 0x8000
        R.eax = (((R.esi + R.eax * 4) | 0)) | 0; // 6c5ce6: lea eax, [esi + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c5ce9: lea ecx, [eax + eax*4]
        R.ebp = (((R.edx + R.ecx * 2 + 0x91e2) | 0)) | 0; // 6c5cec: lea ebp, [edx + ecx*2 + 0x91e2]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c5cf3: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c5cf5: call 0x5b50d0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + R.edi + 0x1ad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5cfa: mov bl, byte ptr [esi + edi + 0x1ad]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6c5d01: mov ecx, dword ptr [esp + 0x24]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c5d05: xor eax, eax
        R.edx = (R.m.u32(((R.ecx + 0x9051) | 0) >>> 0)) | 0; // 6c5d07: mov edx, dword ptr [ecx + 0x9051]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c5d0d: test bl, bl
        R.ecx = (((R.m.u8(((R.edx + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c5d0f: movsx ecx, byte ptr [edx + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6c5d13: setle al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c5d16: dec eax
        R.eax = (R.logic((R.eax >>> 0) & 0x3, 32)) | 0; // 6c5d17: and eax, 3
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6c5d1a: add eax, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c5d1d: cmp ecx, eax
        if (!R.cL) { pc = 0x6c5d4c; continue; } // 6c5d1f: jge 0x6c5d4c
        pc = 0x6c5d21; continue;
      case 0x6c5d21:
        R.push(0x1000); // 6c5d21: push 0x1000
        pc = 0x6c5d51; continue; // 6c5d26: jmp 0x6c5d51
      case 0x6c5d28:
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 6c5d28: lea edx, [esi + esi*4]
        R.ecx = (((R.edi + R.esi) | 0)) | 0; // 6c5d2b: lea ecx, [edi + esi]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6c5d2e: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 6c5d31: sub edx, esi
        R.push(0x20000); // 6c5d33: push 0x20000
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 6c5d38: lea eax, [esi + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c5d3b: lea eax, [eax + eax*4]
        R.ebp = (((R.ecx + R.eax * 2 + 0x91e2) | 0)) | 0; // 6c5d3e: lea ebp, [ecx + eax*2 + 0x91e2]
        pc = 0x6c5d45; continue;
      case 0x6c5d45:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c5d45: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c5d47: call 0x5b50d0
        pc = 0x6c5d4c; continue;
      case 0x6c5d4c:
        R.push(0x800); // 6c5d4c: push 0x800
        pc = 0x6c5d51; continue;
      case 0x6c5d51:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c5d51: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c5d53: call 0x5b50d0
        R.push(0x2000); // 6c5d58: push 0x2000
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c5d5d: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c5d5f: call 0x5b50d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c5d64: mov cx, word ptr [edi + 0x8ed0]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 6c5d6b: cmp cx, 1
        if (R.cLE) { pc = 0x6c5de3; continue; } // 6c5d6f: jle 0x6c5de3
        pc = 0x6c5d71; continue;
      case 0x6c5d71:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5d71: mov al, byte ptr [esp + esi + 0x16]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6c5d75: cmp al, 3
        if (R.zf) { pc = 0x6c5d81; continue; } // 6c5d77: je 0x6c5d81
        pc = 0x6c5d79; continue;
      case 0x6c5d79:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6c5d79: cmp al, 4
        if (R.zf) { pc = 0x6c5d81; continue; } // 6c5d7b: je 0x6c5d81
        pc = 0x6c5d7d; continue;
      case 0x6c5d7d:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6c5d7d: cmp al, 5
        if (!R.zf) { pc = 0x6c5da1; continue; } // 6c5d7f: jne 0x6c5da1
        pc = 0x6c5d81; continue;
      case 0x6c5d81:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c5d81: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6c5d85: mov ecx, dword ptr [edi + 0x8f7a]
        R.push(0x0); // 6c5d8b: push 0
        R.push(0xffffffff); // 6c5d8d: push -1
        R.push(0xffffffff); // 6c5d8f: push -1
        R.push((R.edx >>> 0)); // 6c5d91: push edx
        R.push(0xffffffff); // 6c5d92: push -1
        R.push((R.edi >>> 0)); // 6c5d94: push edi
        R.push(0x2138); // 6c5d95: push 0x2138
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6c5d9a: call 0x6d6f70
        pc = 0x6c5de3; continue; // 6c5d9f: jmp 0x6c5de3
      case 0x6c5da1:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 6c5da1: cmp cx, 1
        if (R.cLE) { pc = 0x6c5de3; continue; } // 6c5da5: jle 0x6c5de3
        pc = 0x6c5da7; continue;
      case 0x6c5da7:
        R.sub(R.m.u8(((R.esp + R.esi + 0x16) | 0) >>> 0), 0x1, 8); // 6c5da7: cmp byte ptr [esp + esi + 0x16], 1
        if (!R.zf) { pc = 0x6c5de3; continue; } // 6c5dac: jne 0x6c5de3
        pc = 0x6c5dae; continue;
      case 0x6c5dae:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5dae: mov al, byte ptr [esp + esi + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5db2: test al, al
        if (R.zf) { pc = 0x6c5de3; continue; } // 6c5db4: je 0x6c5de3
        pc = 0x6c5db6; continue;
      case 0x6c5db6:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c5db6: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6c5dba: mov ecx, dword ptr [edi + 0x8f7a]
        R.push(0x0); // 6c5dc0: push 0
        R.push(0xffffffff); // 6c5dc2: push -1
        R.push(0xffffffff); // 6c5dc4: push -1
        R.push((R.eax >>> 0)); // 6c5dc6: push eax
        R.push(0xffffffff); // 6c5dc7: push -1
        R.push((R.edi >>> 0)); // 6c5dc9: push edi
        R.push(0x213a); // 6c5dca: push 0x213a
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6c5dcf: call 0x6d6f70
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c5dd4: mov cx, word ptr [edi + 0x8ed0]
        R.m.w16(((R.edi + R.esi * 2 + 0x1d2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6c5ddb: mov word ptr [edi + esi*2 + 0x1d2], cx
        pc = 0x6c5de3; continue;
      case 0x6c5de3:
        R.eax = (((R.esi * 8) | 0)) | 0; // 6c5de3: lea eax, [esi*8]
        R.ebx = (0x14) | 0; // 6c5dea: mov ebx, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c5def: sub eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c5df1: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c5df4: sub eax, esi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c5df6: lea edx, [eax + eax*4]
        R.eax = (((R.edi + R.edx * 8 + 0x4796) | 0)) | 0; // 6c5df9: lea eax, [edi + edx*8 + 0x4796]
        R.esi = (((R.eax + 0x19) | 0)) | 0; // 6c5e00: lea esi, [eax + 0x19]
        pc = 0x6c5e03; continue;
      case 0x6c5e03:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5e03: mov al, byte ptr [esi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5e05: test al, al
        if (R.cL) { pc = 0x6c5e18; continue; } // 6c5e07: jl 0x6c5e18
        pc = 0x6c5e09; continue;
      case 0x6c5e09:
        R.push(0x0); // 6c5e09: push 0
        R.push(0x400000); // 6c5e0b: push 0x400000
        R.push((R.eax >>> 0)); // 6c5e10: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c5e11: mov ecx, ebp
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6c5e13: call 0x5b5290
        pc = 0x6c5e18; continue;
      case 0x6c5e18:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c5e18: add esi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6c5e1e: dec ebx
        if (!R.zf) { pc = 0x6c5e03; continue; } // 6c5e1f: jne 0x6c5e03
        pc = 0x6c5e21; continue;
      case 0x6c5e21:
        pc = 0x6c6258; continue; // 6c5e21: jmp 0x6c6258
      case 0x6c5e26:
        R.eax = (R.m.u32(((R.ebx + 0x9051) | 0) >>> 0)) | 0; // 6c5e26: mov eax, dword ptr [ebx + 0x9051]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c5e2c: test eax, eax
        if (R.zf) { pc = 0x6c5ea2; continue; } // 6c5e2e: je 0x6c5ea2
        pc = 0x6c5e30; continue;
      case 0x6c5e30:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5e30: mov cl, byte ptr [eax + 0xe]
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 6c5e33: lea eax, [esi + esi*4]
        R.sub(((R.ecx >>> 0) & 0xff), 0x10, 8); // 6c5e36: cmp cl, 0x10
        if (R.cLE) { pc = 0x6c5e57; continue; } // 6c5e39: jle 0x6c5e57
        pc = 0x6c5e3b; continue;
      case 0x6c5e3b:
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c5e3b: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c5e3e: sub eax, esi
        R.edx = (((R.edi + R.esi) | 0)) | 0; // 6c5e40: lea edx, [edi + esi]
        R.push(0x20000); // 6c5e43: push 0x20000
        R.eax = (((R.esi + R.eax * 4) | 0)) | 0; // 6c5e48: lea eax, [esi + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c5e4b: lea ecx, [eax + eax*4]
        R.ebp = (((R.edx + R.ecx * 2 + 0x91e2) | 0)) | 0; // 6c5e4e: lea ebp, [edx + ecx*2 + 0x91e2]
        pc = 0x6c5e71; continue; // 6c5e55: jmp 0x6c5e71
      case 0x6c5e57:
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c5e57: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c5e5a: sub eax, esi
        R.edx = (((R.edi + R.esi) | 0)) | 0; // 6c5e5c: lea edx, [edi + esi]
        R.push(0x8000); // 6c5e5f: push 0x8000
        R.eax = (((R.esi + R.eax * 4) | 0)) | 0; // 6c5e64: lea eax, [esi + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c5e67: lea ecx, [eax + eax*4]
        R.ebp = (((R.edx + R.ecx * 2 + 0x91e2) | 0)) | 0; // 6c5e6a: lea ebp, [edx + ecx*2 + 0x91e2]
        pc = 0x6c5e71; continue;
      case 0x6c5e71:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c5e71: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c5e73: call 0x5b50d0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.edi + 0x1ad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5e78: mov cl, byte ptr [esi + edi + 0x1ad]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c5e7f: xor eax, eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c5e81: test cl, cl
        R.ecx = (R.m.u32(((R.ebx + 0x9051) | 0) >>> 0)) | 0; // 6c5e83: mov ecx, dword ptr [ebx + 0x9051]
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6c5e89: setle al
        R.edx = (((R.m.u8(((R.ecx + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c5e8c: movsx edx, byte ptr [ecx + 0x13]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c5e90: dec eax
        R.eax = (R.logic((R.eax >>> 0) & 0x3, 32)) | 0; // 6c5e91: and eax, 3
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 6c5e94: add eax, 0xa
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6c5e97: cmp edx, eax
        if (R.cL) { pc = 0x6c5ec6; continue; } // 6c5e99: jl 0x6c5ec6
        pc = 0x6c5e9b; continue;
      case 0x6c5e9b:
        R.push(0x800); // 6c5e9b: push 0x800
        pc = 0x6c5ecb; continue; // 6c5ea0: jmp 0x6c5ecb
      case 0x6c5ea2:
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 6c5ea2: lea eax, [esi + esi*4]
        R.edx = (((R.edi + R.esi) | 0)) | 0; // 6c5ea5: lea edx, [edi + esi]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c5ea8: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c5eab: sub eax, esi
        R.push(0x8000); // 6c5ead: push 0x8000
        R.eax = (((R.esi + R.eax * 4) | 0)) | 0; // 6c5eb2: lea eax, [esi + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c5eb5: lea ecx, [eax + eax*4]
        R.ebp = (((R.edx + R.ecx * 2 + 0x91e2) | 0)) | 0; // 6c5eb8: lea ebp, [edx + ecx*2 + 0x91e2]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c5ebf: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c5ec1: call 0x5b50d0
        pc = 0x6c5ec6; continue;
      case 0x6c5ec6:
        R.push(0x1000); // 6c5ec6: push 0x1000
        pc = 0x6c5ecb; continue;
      case 0x6c5ecb:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c5ecb: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c5ecd: call 0x5b50d0
        R.push(0x2000); // 6c5ed2: push 0x2000
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c5ed7: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c5ed9: call 0x5b50d0
        R.sub(R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0), 0x1, 16); // 6c5ede: cmp word ptr [edi + 0x8ed0], 1
        if (!R.cLE) { pc = 0x6c5f08; continue; } // 6c5ee6: jg 0x6c5f08
        pc = 0x6c5ee8; continue;
      case 0x6c5ee8:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c5ee8: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6c5eec: mov ecx, dword ptr [edi + 0x8f7a]
        R.push(0x0); // 6c5ef2: push 0
        R.push(0xffffffff); // 6c5ef4: push -1
        R.push(0xffffffff); // 6c5ef6: push -1
        R.push((R.eax >>> 0)); // 6c5ef8: push eax
        R.push(0xffffffff); // 6c5ef9: push -1
        R.push((R.edi >>> 0)); // 6c5efb: push edi
        R.push(0x2136); // 6c5efc: push 0x2136
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6c5f01: call 0x6d6f70
        pc = 0x6c5f77; continue; // 6c5f06: jmp 0x6c5f77
      case 0x6c5f08:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5f08: mov al, byte ptr [esp + esi + 0x16]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c5f0c: cmp al, 2
        if (R.zf) { pc = 0x6c5f14; continue; } // 6c5f0e: je 0x6c5f14
        pc = 0x6c5f10; continue;
      case 0x6c5f10:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c5f10: cmp al, 1
        if (!R.zf) { pc = 0x6c5f77; continue; } // 6c5f12: jne 0x6c5f77
        pc = 0x6c5f14; continue;
      case 0x6c5f14:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5f14: mov al, byte ptr [esp + esi + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5f18: test al, al
        if (R.zf) { pc = 0x6c5f77; continue; } // 6c5f1a: je 0x6c5f77
        pc = 0x6c5f1c; continue;
      case 0x6c5f1c:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c5f1c: mov ebx, dword ptr [esp + 0x18]
        R.ecx = (((R.esp + 0x21) | 0)) | 0; // 6c5f20: lea ecx, [esp + 0x21]
        R.push(0x0); // 6c5f24: push 0
        R.edx = (((R.esp + 0x23) | 0)) | 0; // 6c5f26: lea edx, [esp + 0x23]
        R.push((R.ecx >>> 0)); // 6c5f2a: push ecx
        R.eax = (((R.esp + 0x1b) | 0)) | 0; // 6c5f2b: lea eax, [esp + 0x1b]
        R.push((R.edx >>> 0)); // 6c5f2f: push edx
        R.ecx = (((R.esp + 0x1d) | 0)) | 0; // 6c5f30: lea ecx, [esp + 0x1d]
        R.push((R.eax >>> 0)); // 6c5f34: push eax
        R.edx = (((R.esp + 0x22) | 0)) | 0; // 6c5f35: lea edx, [esp + 0x22]
        R.push((R.ecx >>> 0)); // 6c5f39: push ecx
        R.push((R.edx >>> 0)); // 6c5f3a: push edx
        R.push((R.ebx >>> 0)); // 6c5f3b: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 6c5f3c: mov ecx, edi
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 6c5f3e: call 0x6ce310
        R.push(0x0); // 6c5f43: push 0
        R.push(0xffffffff); // 6c5f45: push -1
        R.push(0xffffffff); // 6c5f47: push -1
        R.push((R.ebx >>> 0)); // 6c5f49: push ebx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5f4a: test al, al
        R.push(0xffffffff); // 6c5f4c: push -1
        R.push((R.edi >>> 0)); // 6c5f4e: push edi
        if (!R.cLE) { pc = 0x6c5f58; continue; } // 6c5f4f: jg 0x6c5f58
        pc = 0x6c5f51; continue;
      case 0x6c5f51:
        R.push(0x213d); // 6c5f51: push 0x213d
        pc = 0x6c5f5d; continue; // 6c5f56: jmp 0x6c5f5d
      case 0x6c5f58:
        R.push(0x213b); // 6c5f58: push 0x213b
        pc = 0x6c5f5d; continue;
      case 0x6c5f5d:
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6c5f5d: mov ecx, dword ptr [edi + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6c5f63: call 0x6d6f70
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c5f68: mov ax, word ptr [edi + 0x8ed0]
        R.m.w16(((R.edi + R.esi * 2 + 0x1d2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c5f6f: mov word ptr [edi + esi*2 + 0x1d2], ax
        pc = 0x6c5f77; continue;
      case 0x6c5f77:
        R.eax = (((R.esi * 8) | 0)) | 0; // 6c5f77: lea eax, [esi*8]
        R.ebx = (0x14) | 0; // 6c5f7e: mov ebx, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c5f83: sub eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c5f85: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c5f88: sub eax, esi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c5f8a: lea ecx, [eax + eax*4]
        R.eax = (((R.edi + R.ecx * 8 + 0x4796) | 0)) | 0; // 6c5f8d: lea eax, [edi + ecx*8 + 0x4796]
        R.esi = (((R.eax + 0x19) | 0)) | 0; // 6c5f94: lea esi, [eax + 0x19]
        pc = 0x6c5f97; continue;
      case 0x6c5f97:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5f97: mov al, byte ptr [esi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5f99: test al, al
        if (R.cL) { pc = 0x6c5fac; continue; } // 6c5f9b: jl 0x6c5fac
        pc = 0x6c5f9d; continue;
      case 0x6c5f9d:
        R.push(0x0); // 6c5f9d: push 0
        R.push(0x400000); // 6c5f9f: push 0x400000
        R.push((R.eax >>> 0)); // 6c5fa4: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c5fa5: mov ecx, ebp
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6c5fa7: call 0x5b5290
        pc = 0x6c5fac; continue;
      case 0x6c5fac:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c5fac: add esi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6c5fb2: dec ebx
        if (!R.zf) { pc = 0x6c5f97; continue; } // 6c5fb3: jne 0x6c5f97
        pc = 0x6c5fb5; continue;
      case 0x6c5fb5:
        pc = 0x6c6258; continue; // 6c5fb5: jmp 0x6c6258
      case 0x6c5fba:
        R.eax = (R.m.u32(((R.ebx + 0x9051) | 0) >>> 0)) | 0; // 6c5fba: mov eax, dword ptr [ebx + 0x9051]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c5fc0: test eax, eax
        if (R.zf) { pc = 0x6c6060; continue; } // 6c5fc2: je 0x6c6060
        pc = 0x6c5fc8; continue;
      case 0x6c5fc8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5fc8: mov al, byte ptr [eax + 0xe]
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 6c5fcb: cmp al, 0x10
        if (R.cLE) { pc = 0x6c5ff2; continue; } // 6c5fcd: jle 0x6c5ff2
        pc = 0x6c5fcf; continue;
      case 0x6c5fcf:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6c5fcf: test ebp, ebp
        if (R.zf) { pc = 0x6c5ff2; continue; } // 6c5fd1: je 0x6c5ff2
        pc = 0x6c5fd3; continue;
      case 0x6c5fd3:
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 6c5fd3: lea edx, [esi + esi*4]
        R.ecx = (((R.edi + R.esi) | 0)) | 0; // 6c5fd6: lea ecx, [edi + esi]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6c5fd9: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 6c5fdc: sub edx, esi
        R.push(0x10000); // 6c5fde: push 0x10000
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 6c5fe3: lea eax, [esi + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c5fe6: lea eax, [eax + eax*4]
        R.ebp = (((R.ecx + R.eax * 2 + 0x91e2) | 0)) | 0; // 6c5fe9: lea ebp, [ecx + eax*2 + 0x91e2]
        pc = 0x6c602f; continue; // 6c5ff0: jmp 0x6c602f
      case 0x6c5ff2:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6c5ff2: cmp al, 0xc
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 6c5ff4: lea edx, [esi + esi*4]
        if (R.cLE) { pc = 0x6c6015; continue; } // 6c5ff7: jle 0x6c6015
        pc = 0x6c5ff9; continue;
      case 0x6c5ff9:
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6c5ff9: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 6c5ffc: sub edx, esi
        R.ecx = (((R.edi + R.esi) | 0)) | 0; // 6c5ffe: lea ecx, [edi + esi]
        R.push(0x20000); // 6c6001: push 0x20000
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 6c6006: lea eax, [esi + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c6009: lea eax, [eax + eax*4]
        R.ebp = (((R.ecx + R.eax * 2 + 0x91e2) | 0)) | 0; // 6c600c: lea ebp, [ecx + eax*2 + 0x91e2]
        pc = 0x6c602f; continue; // 6c6013: jmp 0x6c602f
      case 0x6c6015:
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6c6015: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 6c6018: sub edx, esi
        R.ecx = (((R.edi + R.esi) | 0)) | 0; // 6c601a: lea ecx, [edi + esi]
        R.push(0x8000); // 6c601d: push 0x8000
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 6c6022: lea eax, [esi + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c6025: lea eax, [eax + eax*4]
        R.ebp = (((R.ecx + R.eax * 2 + 0x91e2) | 0)) | 0; // 6c6028: lea ebp, [ecx + eax*2 + 0x91e2]
        pc = 0x6c602f; continue;
      case 0x6c602f:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c602f: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c6031: call 0x5b50d0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.edi + 0x1ad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6036: mov al, byte ptr [esi + edi + 0x1ad]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c603d: xor edx, edx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c603f: test al, al
        R.eax = (R.m.u32(((R.ebx + 0x9051) | 0) >>> 0)) | 0; // 6c6041: mov eax, dword ptr [ebx + 0x9051]
        R.edx = ((R.edx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6c6047: setle dl
        R.ecx = (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c604a: movsx ecx, byte ptr [eax + 0x13]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6c604e: dec edx
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6c604f: and edx, 3
        R.edx = (R.add((R.edx >>> 0), 0xa, 32)) | 0; // 6c6052: add edx, 0xa
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6c6055: cmp ecx, edx
        if (R.cL) { pc = 0x6c6084; continue; } // 6c6057: jl 0x6c6084
        pc = 0x6c6059; continue;
      case 0x6c6059:
        R.push(0x800); // 6c6059: push 0x800
        pc = 0x6c6089; continue; // 6c605e: jmp 0x6c6089
      case 0x6c6060:
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 6c6060: lea edx, [esi + esi*4]
        R.ecx = (((R.edi + R.esi) | 0)) | 0; // 6c6063: lea ecx, [edi + esi]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6c6066: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 6c6069: sub edx, esi
        R.push(0x20000); // 6c606b: push 0x20000
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 6c6070: lea eax, [esi + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c6073: lea eax, [eax + eax*4]
        R.ebp = (((R.ecx + R.eax * 2 + 0x91e2) | 0)) | 0; // 6c6076: lea ebp, [ecx + eax*2 + 0x91e2]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c607d: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c607f: call 0x5b50d0
        pc = 0x6c6084; continue;
      case 0x6c6084:
        R.push(0x1000); // 6c6084: push 0x1000
        pc = 0x6c6089; continue;
      case 0x6c6089:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c6089: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c608b: call 0x5b50d0
        R.push(0x2000); // 6c6090: push 0x2000
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c6095: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c6097: call 0x5b50d0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c609c: mov al, byte ptr [esp + esi + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c60a0: test al, al
        if (R.zf) { pc = 0x6c60d1; continue; } // 6c60a2: je 0x6c60d1
        pc = 0x6c60a4; continue;
      case 0x6c60a4:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c60a4: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6c60a8: mov ecx, dword ptr [edi + 0x8f7a]
        R.push(0x0); // 6c60ae: push 0
        R.push(0xffffffff); // 6c60b0: push -1
        R.push(0xffffffff); // 6c60b2: push -1
        R.push((R.edx >>> 0)); // 6c60b4: push edx
        R.push(0xffffffff); // 6c60b5: push -1
        R.push((R.edi >>> 0)); // 6c60b7: push edi
        R.push(0x213c); // 6c60b8: push 0x213c
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6c60bd: call 0x6d6f70
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c60c2: mov ax, word ptr [edi + 0x8ed0]
        R.m.w16(((R.edi + R.esi * 2 + 0x1d2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c60c9: mov word ptr [edi + esi*2 + 0x1d2], ax
        pc = 0x6c60d1; continue;
      case 0x6c60d1:
        R.eax = (((R.esi * 8) | 0)) | 0; // 6c60d1: lea eax, [esi*8]
        R.ebx = (0x14) | 0; // 6c60d8: mov ebx, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c60dd: sub eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c60df: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c60e2: sub eax, esi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c60e4: lea ecx, [eax + eax*4]
        R.eax = (((R.edi + R.ecx * 8 + 0x4796) | 0)) | 0; // 6c60e7: lea eax, [edi + ecx*8 + 0x4796]
        R.esi = (((R.eax + 0x19) | 0)) | 0; // 6c60ee: lea esi, [eax + 0x19]
        pc = 0x6c60f1; continue;
      case 0x6c60f1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c60f1: mov al, byte ptr [esi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c60f3: test al, al
        if (R.cL) { pc = 0x6c6106; continue; } // 6c60f5: jl 0x6c6106
        pc = 0x6c60f7; continue;
      case 0x6c60f7:
        R.push(0x0); // 6c60f7: push 0
        R.push(0x400000); // 6c60f9: push 0x400000
        R.push((R.eax >>> 0)); // 6c60fe: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c60ff: mov ecx, ebp
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6c6101: call 0x5b5290
        pc = 0x6c6106; continue;
      case 0x6c6106:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c6106: add esi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6c610c: dec ebx
        if (!R.zf) { pc = 0x6c60f1; continue; } // 6c610d: jne 0x6c60f1
        pc = 0x6c610f; continue;
      case 0x6c610f:
        pc = 0x6c6258; continue; // 6c610f: jmp 0x6c6258
      case 0x6c6114:
        R.eax = (R.m.u32(((R.ebx + 0x9051) | 0) >>> 0)) | 0; // 6c6114: mov eax, dword ptr [ebx + 0x9051]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c611a: test eax, eax
        if (R.zf) { pc = 0x6c6145; continue; } // 6c611c: je 0x6c6145
        pc = 0x6c611e; continue;
      case 0x6c611e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c611e: mov cl, byte ptr [eax + 0xe]
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 6c6121: lea edx, [esi + esi*4]
        R.sub(((R.ecx >>> 0) & 0xff), 0x12, 8); // 6c6124: cmp cl, 0x12
        if (R.cLE) { pc = 0x6c6148; continue; } // 6c6127: jle 0x6c6148
        pc = 0x6c6129; continue;
      case 0x6c6129:
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6c6129: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 6c612c: sub edx, esi
        R.ecx = (((R.edi + R.esi) | 0)) | 0; // 6c612e: lea ecx, [edi + esi]
        R.push(0x20000); // 6c6131: push 0x20000
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 6c6136: lea eax, [esi + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c6139: lea eax, [eax + eax*4]
        R.ebp = (((R.ecx + R.eax * 2 + 0x91e2) | 0)) | 0; // 6c613c: lea ebp, [ecx + eax*2 + 0x91e2]
        pc = 0x6c6162; continue; // 6c6143: jmp 0x6c6162
      case 0x6c6145:
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 6c6145: lea edx, [esi + esi*4]
        pc = 0x6c6148; continue;
      case 0x6c6148:
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6c6148: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 6c614b: sub edx, esi
        R.ecx = (((R.edi + R.esi) | 0)) | 0; // 6c614d: lea ecx, [edi + esi]
        R.push(0x8000); // 6c6150: push 0x8000
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 6c6155: lea eax, [esi + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c6158: lea eax, [eax + eax*4]
        R.ebp = (((R.ecx + R.eax * 2 + 0x91e2) | 0)) | 0; // 6c615b: lea ebp, [ecx + eax*2 + 0x91e2]
        pc = 0x6c6162; continue;
      case 0x6c6162:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c6162: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c6164: call 0x5b50d0
        R.push(0x800); // 6c6169: push 0x800
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c616e: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c6170: call 0x5b50d0
        R.push(0x4000); // 6c6175: push 0x4000
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c617a: mov ecx, ebp
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6c617c: call 0x5b50d0
        R.sub(R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0), 0x1, 16); // 6c6181: cmp word ptr [edi + 0x8ed0], 1
        if (!R.cLE) { pc = 0x6c61ab; continue; } // 6c6189: jg 0x6c61ab
        pc = 0x6c618b; continue;
      case 0x6c618b:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c618b: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6c618f: mov ecx, dword ptr [edi + 0x8f7a]
        R.push(0x0); // 6c6195: push 0
        R.push(0xffffffff); // 6c6197: push -1
        R.push(0xffffffff); // 6c6199: push -1
        R.push((R.edx >>> 0)); // 6c619b: push edx
        R.push(0xffffffff); // 6c619c: push -1
        R.push((R.edi >>> 0)); // 6c619e: push edi
        R.push(0x2135); // 6c619f: push 0x2135
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6c61a4: call 0x6d6f70
        pc = 0x6c621a; continue; // 6c61a9: jmp 0x6c621a
      case 0x6c61ab:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c61ab: mov al, byte ptr [esp + esi + 0x16]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c61af: cmp al, 2
        if (R.zf) { pc = 0x6c61b7; continue; } // 6c61b1: je 0x6c61b7
        pc = 0x6c61b3; continue;
      case 0x6c61b3:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c61b3: cmp al, 1
        if (!R.zf) { pc = 0x6c621a; continue; } // 6c61b5: jne 0x6c621a
        pc = 0x6c61b7; continue;
      case 0x6c61b7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c61b7: mov al, byte ptr [esp + esi + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c61bb: test al, al
        if (R.zf) { pc = 0x6c621a; continue; } // 6c61bd: je 0x6c621a
        pc = 0x6c61bf; continue;
      case 0x6c61bf:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c61bf: mov ebx, dword ptr [esp + 0x18]
        R.eax = (((R.esp + 0x21) | 0)) | 0; // 6c61c3: lea eax, [esp + 0x21]
        R.push(0x0); // 6c61c7: push 0
        R.ecx = (((R.esp + 0x23) | 0)) | 0; // 6c61c9: lea ecx, [esp + 0x23]
        R.push((R.eax >>> 0)); // 6c61cd: push eax
        R.edx = (((R.esp + 0x1b) | 0)) | 0; // 6c61ce: lea edx, [esp + 0x1b]
        R.push((R.ecx >>> 0)); // 6c61d2: push ecx
        R.eax = (((R.esp + 0x1d) | 0)) | 0; // 6c61d3: lea eax, [esp + 0x1d]
        R.push((R.edx >>> 0)); // 6c61d7: push edx
        R.ecx = (((R.esp + 0x22) | 0)) | 0; // 6c61d8: lea ecx, [esp + 0x22]
        R.push((R.eax >>> 0)); // 6c61dc: push eax
        R.push((R.ecx >>> 0)); // 6c61dd: push ecx
        R.push((R.ebx >>> 0)); // 6c61de: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 6c61df: mov ecx, edi
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 6c61e1: call 0x6ce310
        R.push(0x0); // 6c61e6: push 0
        R.push(0xffffffff); // 6c61e8: push -1
        R.push(0xffffffff); // 6c61ea: push -1
        R.push((R.ebx >>> 0)); // 6c61ec: push ebx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c61ed: test al, al
        R.push(0xffffffff); // 6c61ef: push -1
        R.push((R.edi >>> 0)); // 6c61f1: push edi
        if (!R.cLE) { pc = 0x6c61fb; continue; } // 6c61f2: jg 0x6c61fb
        pc = 0x6c61f4; continue;
      case 0x6c61f4:
        R.push(0x213d); // 6c61f4: push 0x213d
        pc = 0x6c6200; continue; // 6c61f9: jmp 0x6c6200
      case 0x6c61fb:
        R.push(0x213b); // 6c61fb: push 0x213b
        pc = 0x6c6200; continue;
      case 0x6c6200:
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6c6200: mov ecx, dword ptr [edi + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6c6206: call 0x6d6f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c620b: mov dx, word ptr [edi + 0x8ed0]
        R.m.w16(((R.edi + R.esi * 2 + 0x1d2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6c6212: mov word ptr [edi + esi*2 + 0x1d2], dx
        pc = 0x6c621a; continue;
      case 0x6c621a:
        R.eax = (((R.esi * 8) | 0)) | 0; // 6c621a: lea eax, [esi*8]
        R.ebx = (0x14) | 0; // 6c6221: mov ebx, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c6226: sub eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c6228: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6c622b: sub eax, esi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c622d: lea eax, [eax + eax*4]
        R.eax = (((R.edi + R.eax * 8 + 0x4796) | 0)) | 0; // 6c6230: lea eax, [edi + eax*8 + 0x4796]
        R.esi = (((R.eax + 0x19) | 0)) | 0; // 6c6237: lea esi, [eax + 0x19]
        pc = 0x6c623a; continue;
      case 0x6c623a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c623a: mov al, byte ptr [esi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c623c: test al, al
        if (R.cL) { pc = 0x6c624f; continue; } // 6c623e: jl 0x6c624f
        pc = 0x6c6240; continue;
      case 0x6c6240:
        R.push(0x0); // 6c6240: push 0
        R.push(0x400000); // 6c6242: push 0x400000
        R.push((R.eax >>> 0)); // 6c6247: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c6248: mov ecx, ebp
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6c624a: call 0x5b5290
        pc = 0x6c624f; continue;
      case 0x6c624f:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c624f: add esi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6c6255: dec ebx
        if (!R.zf) { pc = 0x6c623a; continue; } // 6c6256: jne 0x6c623a
        pc = 0x6c6258; continue;
      case 0x6c6258:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6258: mov al, byte ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c625c: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c625e: cmp al, 2
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c6260: mov byte ptr [esp + 0x18], al
        if (R.cL) { pc = 0x6c5a22; continue; } // 6c6264: jl 0x6c5a22
        pc = 0x6c626a; continue;
      case 0x6c626a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c626a: mov al, byte ptr [edi + 0x8ebb]
        R.ebp = (R.pop()) | 0; // 6c6270: pop ebp
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6271: test al, al
        if (R.zf) { pc = 0x6c68d6; continue; } // 6c6273: je 0x6c68d6
        pc = 0x6c6279; continue;
      case 0x6c6279:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6279: mov al, byte ptr [edi + 0x8eb2]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6c627f: cmp al, 3
        if (R.zf) { pc = 0x6c68d6; continue; } // 6c6281: je 0x6c68d6
        pc = 0x6c6287; continue;
      case 0x6c6287:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6c6287: cmp al, 5
        if (R.zf) { pc = 0x6c68d6; continue; } // 6c6289: je 0x6c68d6
        pc = 0x6c628f; continue;
      case 0x6c628f:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c628f: cmp al, 6
        if (!R.zf) { pc = 0x6c635b; continue; } // 6c6291: jne 0x6c635b
        pc = 0x6c6297; continue;
      case 0x6c6297:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6297: mov bl, byte ptr [edi + 0x8eae]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c629d: test bl, bl
        if (!R.zf) { pc = 0x6c62fd; continue; } // 6c629f: jne 0x6c62fd
        pc = 0x6c62a1; continue;
      case 0x6c62a1:
        R.eax = (((R.m.u8(((R.edi + 0x8ea7) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c62a1: movsx eax, byte ptr [edi + 0x8ea7]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6c62a8: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6c62ab: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6c62ac: mov ecx, eax
        R.eax = (((R.m.u8(((R.edi + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c62ae: movsx eax, byte ptr [edi + 0x8ea8]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c62b5: xor ecx, edx
        R.eax = (R.sub((R.eax >>> 0), 0xb, 32)) | 0; // 6c62b7: sub eax, 0xb
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6c62ba: sub ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6c62bc: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c62bd: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c62bf: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c62c1: test cl, cl
        if (R.cL) { pc = 0x6c62e6; continue; } // 6c62c3: jl 0x6c62e6
        pc = 0x6c62c5; continue;
      case 0x6c62c5:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6c62c5: cmp cl, 8
        if (!R.cLE) { pc = 0x6c62e6; continue; } // 6c62c8: jg 0x6c62e6
        pc = 0x6c62ca; continue;
      case 0x6c62ca:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c62ca: test al, al
        if (R.cL) { pc = 0x6c62e6; continue; } // 6c62cc: jl 0x6c62e6
        pc = 0x6c62ce; continue;
      case 0x6c62ce:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6c62ce: cmp al, 0xb
        if (!R.cLE) { pc = 0x6c62e6; continue; } // 6c62d0: jg 0x6c62e6
        pc = 0x6c62d2; continue;
      case 0x6c62d2:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c62d2: movsx eax, al
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6c62d5: lea edx, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c62d8: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c62db: add edx, eax
        R.fpush(R.f32(((R.edx * 4 + 0xa15e44) | 0))); // 6c62dd: fld dword ptr [edx*4 + 0xa15e44]
        pc = 0x6c62ec; continue; // 6c62e4: jmp 0x6c62ec
      case 0x6c62e6:
        R.fpush(1000.0); // 6c62e6: fld dword ptr [0x96d2dc]
        pc = 0x6c62ec; continue;
      case 0x6c62ec:
        R.fcom(R.st[0], 5.0); R.fpop(); // 6c62ec: fcomp qword ptr [0x9688a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c62f2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c62f4: test ah, 1
        if (!R.zf) { pc = 0x6c68d6; continue; } // 6c62f7: jne 0x6c68d6
        pc = 0x6c62fd; continue;
      case 0x6c62fd:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6c62fd: cmp bl, 1
        if (!R.zf) { pc = 0x6c635b; continue; } // 6c6300: jne 0x6c635b
        pc = 0x6c6302; continue;
      case 0x6c6302:
        R.eax = (((R.m.u8(((R.edi + 0x8ea7) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c6302: movsx eax, byte ptr [edi + 0x8ea7]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6c6309: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6c630c: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6c630d: mov ecx, eax
        R.eax = (((R.m.u8(((R.edi + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c630f: movsx eax, byte ptr [edi + 0x8ea8]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c6316: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6c6318: sub ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6c631a: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c631b: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c631d: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c631f: test cl, cl
        if (R.cL) { pc = 0x6c6344; continue; } // 6c6321: jl 0x6c6344
        pc = 0x6c6323; continue;
      case 0x6c6323:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6c6323: cmp cl, 8
        if (!R.cLE) { pc = 0x6c6344; continue; } // 6c6326: jg 0x6c6344
        pc = 0x6c6328; continue;
      case 0x6c6328:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6328: test al, al
        if (R.cL) { pc = 0x6c6344; continue; } // 6c632a: jl 0x6c6344
        pc = 0x6c632c; continue;
      case 0x6c632c:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6c632c: cmp al, 0xb
        if (!R.cLE) { pc = 0x6c6344; continue; } // 6c632e: jg 0x6c6344
        pc = 0x6c6330; continue;
      case 0x6c6330:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c6330: movsx eax, al
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6c6333: lea edx, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c6336: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c6339: add edx, eax
        R.fpush(R.f32(((R.edx * 4 + 0xa15e44) | 0))); // 6c633b: fld dword ptr [edx*4 + 0xa15e44]
        pc = 0x6c634a; continue; // 6c6342: jmp 0x6c634a
      case 0x6c6344:
        R.fpush(1000.0); // 6c6344: fld dword ptr [0x96d2dc]
        pc = 0x6c634a; continue;
      case 0x6c634a:
        R.fcom(R.st[0], 5.0); R.fpop(); // 6c634a: fcomp qword ptr [0x9688a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c6350: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c6352: test ah, 1
        if (!R.zf) { pc = 0x6c68d6; continue; } // 6c6355: jne 0x6c68d6
        pc = 0x6c635b; continue;
      case 0x6c635b:
        R.ecx = (((R.esp + 0x1d) | 0)) | 0; // 6c635b: lea ecx, [esp + 0x1d]
        R.push(0x0); // 6c635f: push 0
        R.edx = (((R.esp + 0x1f) | 0)) | 0; // 6c6361: lea edx, [esp + 0x1f]
        R.push((R.ecx >>> 0)); // 6c6365: push ecx
        R.eax = (((R.esp + 0x17) | 0)) | 0; // 6c6366: lea eax, [esp + 0x17]
        R.push((R.edx >>> 0)); // 6c636a: push edx
        R.ecx = (((R.esp + 0x19) | 0)) | 0; // 6c636b: lea ecx, [esp + 0x19]
        R.push((R.eax >>> 0)); // 6c636f: push eax
        R.edx = (((R.esp + 0x1e) | 0)) | 0; // 6c6370: lea edx, [esp + 0x1e]
        R.push((R.ecx >>> 0)); // 6c6374: push ecx
        R.push((R.edx >>> 0)); // 6c6375: push edx
        R.push(0x0); // 6c6376: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6c6378: mov ecx, edi
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 6c637a: call 0x6ce310
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c637f: mov cl, byte ptr [esp + 0xe]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6383: mov al, byte ptr [esp + 0xd]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6c6387: cmp cl, al
        if (R.cL) { pc = 0x6c6395; continue; } // 6c6389: jl 0x6c6395
        pc = 0x6c638b; continue;
      case 0x6c638b:
        if (!R.zf) { pc = 0x6c63d8; continue; } // 6c638b: jne 0x6c63d8
        pc = 0x6c638d; continue;
      case 0x6c638d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c638d: mov dl, byte ptr [esp + 0xf]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c6391: test dl, dl
        if (!R.zf) { pc = 0x6c63d8; continue; } // 6c6393: jne 0x6c63d8
        pc = 0x6c6395; continue;
      case 0x6c6395:
        R.push(0xa); // 6c6395: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c6397: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c639c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c639f: test eax, eax
        if (!R.zf) { pc = 0x6c63d0; continue; } // 6c63a1: jne 0x6c63d0
        pc = 0x6c63a3; continue;
      case 0x6c63a3:
        R.eax = (R.m.u32(((R.edi + 0x904d) | 0) >>> 0)) | 0; // 6c63a3: mov eax, dword ptr [edi + 0x904d]
        R.push(0x9b63a8); // 6c63a9: push 0x9b63a8
        R.push((R.eax >>> 0)); // 6c63ae: push eax
        R.call(0x84b8b0, { n: 2, thisEcx: false, calleeClean: false }); // 6c63af: call 0x84b8b0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c63b4: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c63b7: test eax, eax
        if (R.zf) { pc = 0x6c63d0; continue; } // 6c63b9: je 0x6c63d0
        pc = 0x6c63bb; continue;
      case 0x6c63bb:
        R.push(0x0); // 6c63bb: push 0
        R.push(0xffffffff); // 6c63bd: push -1
        R.push(0xffffffff); // 6c63bf: push -1
        R.push(0x1); // 6c63c1: push 1
        R.push(0xffffffff); // 6c63c3: push -1
        R.push((R.edi >>> 0)); // 6c63c5: push edi
        R.push(0x212a); // 6c63c6: push 0x212a
        pc = 0x6c68cb; continue; // 6c63cb: jmp 0x6c68cb
      case 0x6c63d0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c63d0: mov al, byte ptr [esp + 0xd]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c63d4: mov cl, byte ptr [esp + 0xe]
        pc = 0x6c63d8; continue;
      case 0x6c63d8:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c63d8: movsx ecx, cl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c63db: movsx edx, al
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c63de: sub edx, ecx
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6c63e0: inc edx
        R.push((R.edx >>> 0)); // 6c63e1: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c63e2: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c63e7: mov cl, byte ptr [esp + 0x12]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c63eb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c63ee: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c63f0: mov al, byte ptr [esp + 0xd]
        if (R.zf) { pc = 0x6c6404; continue; } // 6c63f4: je 0x6c6404
        pc = 0x6c63f6; continue;
      case 0x6c63f6:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6c63f6: cmp cl, al
        if (R.cL) { pc = 0x6c6420; continue; } // 6c63f8: jl 0x6c6420
        pc = 0x6c63fa; continue;
      case 0x6c63fa:
        if (!R.zf) { pc = 0x6c6404; continue; } // 6c63fa: jne 0x6c6404
        pc = 0x6c63fc; continue;
      case 0x6c63fc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c63fc: mov dl, byte ptr [esp + 0xf]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c6400: test dl, dl
        if (R.zf) { pc = 0x6c6420; continue; } // 6c6402: je 0x6c6420
        pc = 0x6c6404; continue;
      case 0x6c6404:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c6404: movsx ecx, cl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c6407: movsx edx, al
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6c640a: sub ecx, edx
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 6c640c: add ecx, 5
        R.push((R.ecx >>> 0)); // 6c640f: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c6410: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c6415: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c6418: test eax, eax
        if (!R.zf) { pc = 0x6c6642; continue; } // 6c641a: jne 0x6c6642
        pc = 0x6c6420; continue;
      case 0x6c6420:
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c6420: mov eax, dword ptr [edi + 0x4792]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 6c6426: mov ecx, dword ptr [0xb67a44]
        R.esi = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c642c: mov esi, dword ptr [eax + 0x1c]
        R.push((R.esi >>> 0)); // 6c642f: push esi
        R.call(0x69eb50, { n: 1, thisEcx: true, calleeClean: true }); // 6c6430: call 0x69eb50
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c6435: test al, al
        if (R.zf) { pc = 0x6c6457; continue; } // 6c6437: je 0x6c6457
        pc = 0x6c6439; continue;
      case 0x6c6439:
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 6c6439: mov ecx, dword ptr [esi + 0x53]
        R.sub(R.m.u8(((R.ecx + 0x77) | 0) >>> 0), 0x8, 8); // 6c643c: cmp byte ptr [ecx + 0x77], 8
        if (!R.zf) { pc = 0x6c6457; continue; } // 6c6440: jne 0x6c6457
        pc = 0x6c6442; continue;
      case 0x6c6442:
        R.push(0x0); // 6c6442: push 0
        R.push(0xffffffff); // 6c6444: push -1
        R.push(0xffffffff); // 6c6446: push -1
        R.push(0x0); // 6c6448: push 0
        R.push(0xffffffff); // 6c644a: push -1
        R.push((R.edi >>> 0)); // 6c644c: push edi
        R.push(0x2129); // 6c644d: push 0x2129
        pc = 0x6c68cb; continue; // 6c6452: jmp 0x6c68cb
      case 0x6c6457:
        R.push(0x2); // 6c6457: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c6459: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c645e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c6461: test eax, eax
        if (!R.zf) { pc = 0x6c648e; continue; } // 6c6463: jne 0x6c648e
        pc = 0x6c6465; continue;
      case 0x6c6465:
        R.edx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c6465: mov edx, dword ptr [edi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6c646b: mov eax, dword ptr [edx + 0x20]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6c646e: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9d0230) | 0) >>> 0)) | 0; // 6c6470: mov eax, dword ptr [0x9d0230]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c6475: cmp ecx, eax
        if (!R.zf) { pc = 0x6c648e; continue; } // 6c6477: jne 0x6c648e
        pc = 0x6c6479; continue;
      case 0x6c6479:
        R.push(0x0); // 6c6479: push 0
        R.push(0xffffffff); // 6c647b: push -1
        R.push(0xffffffff); // 6c647d: push -1
        R.push(0x1); // 6c647f: push 1
        R.push(0xffffffff); // 6c6481: push -1
        R.push((R.edi >>> 0)); // 6c6483: push edi
        R.push(0x2127); // 6c6484: push 0x2127
        pc = 0x6c68cb; continue; // 6c6489: jmp 0x6c68cb
      case 0x6c648e:
        R.push(0x2); // 6c648e: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c6490: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c6495: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c6498: test eax, eax
        if (!R.zf) { pc = 0x6c64c5; continue; } // 6c649a: jne 0x6c64c5
        pc = 0x6c649c; continue;
      case 0x6c649c:
        R.edx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c649c: mov edx, dword ptr [edi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6c64a2: mov eax, dword ptr [edx + 0x20]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6c64a5: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9d0234) | 0) >>> 0)) | 0; // 6c64a7: mov eax, dword ptr [0x9d0234]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c64ac: cmp ecx, eax
        if (!R.zf) { pc = 0x6c64c5; continue; } // 6c64ae: jne 0x6c64c5
        pc = 0x6c64b0; continue;
      case 0x6c64b0:
        R.push(0x0); // 6c64b0: push 0
        R.push(0xffffffff); // 6c64b2: push -1
        R.push(0xffffffff); // 6c64b4: push -1
        R.push(0x1); // 6c64b6: push 1
        R.push(0xffffffff); // 6c64b8: push -1
        R.push((R.edi >>> 0)); // 6c64ba: push edi
        R.push(0x2128); // 6c64bb: push 0x2128
        pc = 0x6c68cb; continue; // 6c64c0: jmp 0x6c68cb
      case 0x6c64c5:
        R.push(0x2); // 6c64c5: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c64c7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c64cc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c64cf: test eax, eax
        if (!R.zf) { pc = 0x6c64fc; continue; } // 6c64d1: jne 0x6c64fc
        pc = 0x6c64d3; continue;
      case 0x6c64d3:
        R.edx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c64d3: mov edx, dword ptr [edi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6c64d9: mov eax, dword ptr [edx + 0x20]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6c64dc: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9d0238) | 0) >>> 0)) | 0; // 6c64de: mov eax, dword ptr [0x9d0238]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c64e3: cmp ecx, eax
        if (!R.zf) { pc = 0x6c64fc; continue; } // 6c64e5: jne 0x6c64fc
        pc = 0x6c64e7; continue;
      case 0x6c64e7:
        R.push(0x0); // 6c64e7: push 0
        R.push(0xffffffff); // 6c64e9: push -1
        R.push(0xffffffff); // 6c64eb: push -1
        R.push(0x1); // 6c64ed: push 1
        R.push(0xffffffff); // 6c64ef: push -1
        R.push((R.edi >>> 0)); // 6c64f1: push edi
        R.push(0x2163); // 6c64f2: push 0x2163
        pc = 0x6c68cb; continue; // 6c64f7: jmp 0x6c68cb
      case 0x6c64fc:
        R.push(0x2); // 6c64fc: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c64fe: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c6503: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c6506: test eax, eax
        if (!R.zf) { pc = 0x6c6533; continue; } // 6c6508: jne 0x6c6533
        pc = 0x6c650a; continue;
      case 0x6c650a:
        R.edx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c650a: mov edx, dword ptr [edi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6c6510: mov eax, dword ptr [edx + 0x20]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6c6513: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9d0268) | 0) >>> 0)) | 0; // 6c6515: mov eax, dword ptr [0x9d0268]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c651a: cmp ecx, eax
        if (!R.zf) { pc = 0x6c6533; continue; } // 6c651c: jne 0x6c6533
        pc = 0x6c651e; continue;
      case 0x6c651e:
        R.push(0x0); // 6c651e: push 0
        R.push(0xffffffff); // 6c6520: push -1
        R.push(0xffffffff); // 6c6522: push -1
        R.push(0x1); // 6c6524: push 1
        R.push(0xffffffff); // 6c6526: push -1
        R.push((R.edi >>> 0)); // 6c6528: push edi
        R.push(0x2166); // 6c6529: push 0x2166
        pc = 0x6c68cb; continue; // 6c652e: jmp 0x6c68cb
      case 0x6c6533:
        R.push(0x2); // 6c6533: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c6535: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c653a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c653d: test eax, eax
        if (!R.zf) { pc = 0x6c656a; continue; } // 6c653f: jne 0x6c656a
        pc = 0x6c6541; continue;
      case 0x6c6541:
        R.edx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c6541: mov edx, dword ptr [edi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6c6547: mov eax, dword ptr [edx + 0x20]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6c654a: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9d023c) | 0) >>> 0)) | 0; // 6c654c: mov eax, dword ptr [0x9d023c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c6551: cmp ecx, eax
        if (!R.zf) { pc = 0x6c656a; continue; } // 6c6553: jne 0x6c656a
        pc = 0x6c6555; continue;
      case 0x6c6555:
        R.push(0x0); // 6c6555: push 0
        R.push(0xffffffff); // 6c6557: push -1
        R.push(0xffffffff); // 6c6559: push -1
        R.push(0x1); // 6c655b: push 1
        R.push(0xffffffff); // 6c655d: push -1
        R.push((R.edi >>> 0)); // 6c655f: push edi
        R.push(0x212b); // 6c6560: push 0x212b
        pc = 0x6c68cb; continue; // 6c6565: jmp 0x6c68cb
      case 0x6c656a:
        R.push(0x2); // 6c656a: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c656c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c6571: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c6574: test eax, eax
        if (!R.zf) { pc = 0x6c65a1; continue; } // 6c6576: jne 0x6c65a1
        pc = 0x6c6578; continue;
      case 0x6c6578:
        R.edx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c6578: mov edx, dword ptr [edi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6c657e: mov eax, dword ptr [edx + 0x20]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6c6581: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9d0240) | 0) >>> 0)) | 0; // 6c6583: mov eax, dword ptr [0x9d0240]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c6588: cmp ecx, eax
        if (!R.zf) { pc = 0x6c65a1; continue; } // 6c658a: jne 0x6c65a1
        pc = 0x6c658c; continue;
      case 0x6c658c:
        R.push(0x0); // 6c658c: push 0
        R.push(0xffffffff); // 6c658e: push -1
        R.push(0xffffffff); // 6c6590: push -1
        R.push(0x1); // 6c6592: push 1
        R.push(0xffffffff); // 6c6594: push -1
        R.push((R.edi >>> 0)); // 6c6596: push edi
        R.push(0x212c); // 6c6597: push 0x212c
        pc = 0x6c68cb; continue; // 6c659c: jmp 0x6c68cb
      case 0x6c65a1:
        R.push(0x2); // 6c65a1: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c65a3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c65a8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c65ab: test eax, eax
        if (!R.zf) { pc = 0x6c65d8; continue; } // 6c65ad: jne 0x6c65d8
        pc = 0x6c65af; continue;
      case 0x6c65af:
        R.edx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c65af: mov edx, dword ptr [edi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6c65b5: mov eax, dword ptr [edx + 0x20]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6c65b8: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9d0244) | 0) >>> 0)) | 0; // 6c65ba: mov eax, dword ptr [0x9d0244]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c65bf: cmp ecx, eax
        if (!R.zf) { pc = 0x6c65d8; continue; } // 6c65c1: jne 0x6c65d8
        pc = 0x6c65c3; continue;
      case 0x6c65c3:
        R.push(0x0); // 6c65c3: push 0
        R.push(0xffffffff); // 6c65c5: push -1
        R.push(0xffffffff); // 6c65c7: push -1
        R.push(0x1); // 6c65c9: push 1
        R.push(0xffffffff); // 6c65cb: push -1
        R.push((R.edi >>> 0)); // 6c65cd: push edi
        R.push(0x212d); // 6c65ce: push 0x212d
        pc = 0x6c68cb; continue; // 6c65d3: jmp 0x6c68cb
      case 0x6c65d8:
        R.edx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c65d8: mov edx, dword ptr [edi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6c65de: mov eax, dword ptr [edx + 0x20]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 6c65e1: mov ecx, dword ptr [eax + 0x53]
        R.eax = (((R.m.u8(((R.ecx + 0x76) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c65e4: movsx eax, byte ptr [ecx + 0x76]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffc, 32)) | 0; // 6c65e8: add eax, -4
        R.sub((R.eax >>> 0), 0xa, 32); // 6c65eb: cmp eax, 0xa
        if (!R.cBE) { pc = 0x6c68d6; continue; } // 6c65ee: ja 0x6c68d6
        pc = 0x6c65f4; continue;
      case 0x6c65f4:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c65f4: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6c69e0_1u, 0x6c69e0, 1, ((R.eax + 0x6c69e0) | 0))) & 0xff) << 0)) | 0; // 6c65f6: mov dl, byte ptr [eax + 0x6c69e0]
        pc = [0x6c6603, 0x6c661c, 0x6c6635, 0x6c68d6][R.edx >>> 0]; continue; // 6c65fc: jmp dword ptr [edx*4 + 0x6c69d0]
      case 0x6c6603:
        R.push(0x2); // 6c6603: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c6605: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c660a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c660d: test eax, eax
        R.push(0x0); // 6c660f: push 0
        R.push(0xffffffff); // 6c6611: push -1
        R.push(0xffffffff); // 6c6613: push -1
        R.push(0x1); // 6c6615: push 1
        pc = 0x6c6881; continue; // 6c6617: jmp 0x6c6881
      case 0x6c661c:
        R.push(0x2); // 6c661c: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c661e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c6623: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c6626: test eax, eax
        R.push(0x0); // 6c6628: push 0
        R.push(0xffffffff); // 6c662a: push -1
        R.push(0xffffffff); // 6c662c: push -1
        R.push(0x1); // 6c662e: push 1
        pc = 0x6c68a8; continue; // 6c6630: jmp 0x6c68a8
      case 0x6c6635:
        R.push(0x0); // 6c6635: push 0
        R.push(0xffffffff); // 6c6637: push -1
        R.push(0xffffffff); // 6c6639: push -1
        R.push(0x1); // 6c663b: push 1
        pc = 0x6c68c3; continue; // 6c663d: jmp 0x6c68c3
      case 0x6c6642:
        R.eax = (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c6642: movsx eax, byte ptr [esp + 0xe]
        R.ecx = (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c6647: movsx ecx, byte ptr [esp + 0xd]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c664c: sub eax, ecx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6c664e: inc eax
        R.push((R.eax >>> 0)); // 6c664f: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c6650: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c6655: mov cl, byte ptr [esp + 0x12]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c6659: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c665c: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c665e: mov al, byte ptr [esp + 0xd]
        if (R.zf) { pc = 0x6c6672; continue; } // 6c6662: je 0x6c6672
        pc = 0x6c6664; continue;
      case 0x6c6664:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6c6664: cmp cl, al
        if (!R.cLE) { pc = 0x6c668e; continue; } // 6c6666: jg 0x6c668e
        pc = 0x6c6668; continue;
      case 0x6c6668:
        if (!R.zf) { pc = 0x6c6672; continue; } // 6c6668: jne 0x6c6672
        pc = 0x6c666a; continue;
      case 0x6c666a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c666a: mov dl, byte ptr [esp + 0xf]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c666e: test dl, dl
        if (!R.zf) { pc = 0x6c668e; continue; } // 6c6670: jne 0x6c668e
        pc = 0x6c6672; continue;
      case 0x6c6672:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c6672: movsx edx, cl
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c6675: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c6678: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 6c667a: add eax, 5
        R.push((R.eax >>> 0)); // 6c667d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c667e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c6683: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c6686: test eax, eax
        if (!R.zf) { pc = 0x6c68d6; continue; } // 6c6688: jne 0x6c68d6
        pc = 0x6c668e; continue;
      case 0x6c668e:
        R.ecx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c668e: mov ecx, dword ptr [edi + 0x4792]
        R.esi = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6c6694: mov esi, dword ptr [ecx + 0x20]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 6c6697: mov ecx, dword ptr [0xb67a44]
        R.push((R.esi >>> 0)); // 6c669d: push esi
        R.call(0x69eb50, { n: 1, thisEcx: true, calleeClean: true }); // 6c669e: call 0x69eb50
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c66a3: test al, al
        if (R.zf) { pc = 0x6c66c5; continue; } // 6c66a5: je 0x6c66c5
        pc = 0x6c66a7; continue;
      case 0x6c66a7:
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 6c66a7: mov edx, dword ptr [esi + 0x53]
        R.sub(R.m.u8(((R.edx + 0x77) | 0) >>> 0), 0x8, 8); // 6c66aa: cmp byte ptr [edx + 0x77], 8
        if (!R.zf) { pc = 0x6c66c5; continue; } // 6c66ae: jne 0x6c66c5
        pc = 0x6c66b0; continue;
      case 0x6c66b0:
        R.push(0x0); // 6c66b0: push 0
        R.push(0xffffffff); // 6c66b2: push -1
        R.push(0xffffffff); // 6c66b4: push -1
        R.push(0x1); // 6c66b6: push 1
        R.push(0xffffffff); // 6c66b8: push -1
        R.push((R.edi >>> 0)); // 6c66ba: push edi
        R.push(0x2129); // 6c66bb: push 0x2129
        pc = 0x6c68cb; continue; // 6c66c0: jmp 0x6c68cb
      case 0x6c66c5:
        R.push(0x2); // 6c66c5: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c66c7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c66cc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c66cf: test eax, eax
        if (!R.zf) { pc = 0x6c66fc; continue; } // 6c66d1: jne 0x6c66fc
        pc = 0x6c66d3; continue;
      case 0x6c66d3:
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c66d3: mov eax, dword ptr [edi + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c66d9: mov ecx, dword ptr [eax + 0x1c]
        R.eax = (R.m.u32(((0x9d0230) | 0) >>> 0)) | 0; // 6c66dc: mov eax, dword ptr [0x9d0230]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6c66e1: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6c66e3: cmp edx, eax
        if (!R.zf) { pc = 0x6c66fc; continue; } // 6c66e5: jne 0x6c66fc
        pc = 0x6c66e7; continue;
      case 0x6c66e7:
        R.push(0x0); // 6c66e7: push 0
        R.push(0xffffffff); // 6c66e9: push -1
        R.push(0xffffffff); // 6c66eb: push -1
        R.push(0x0); // 6c66ed: push 0
        R.push(0xffffffff); // 6c66ef: push -1
        R.push((R.edi >>> 0)); // 6c66f1: push edi
        R.push(0x2127); // 6c66f2: push 0x2127
        pc = 0x6c68cb; continue; // 6c66f7: jmp 0x6c68cb
      case 0x6c66fc:
        R.push(0x2); // 6c66fc: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c66fe: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c6703: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c6706: test eax, eax
        if (!R.zf) { pc = 0x6c6733; continue; } // 6c6708: jne 0x6c6733
        pc = 0x6c670a; continue;
      case 0x6c670a:
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c670a: mov eax, dword ptr [edi + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c6710: mov ecx, dword ptr [eax + 0x1c]
        R.eax = (R.m.u32(((0x9d0234) | 0) >>> 0)) | 0; // 6c6713: mov eax, dword ptr [0x9d0234]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6c6718: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6c671a: cmp edx, eax
        if (!R.zf) { pc = 0x6c6733; continue; } // 6c671c: jne 0x6c6733
        pc = 0x6c671e; continue;
      case 0x6c671e:
        R.push(0x0); // 6c671e: push 0
        R.push(0xffffffff); // 6c6720: push -1
        R.push(0xffffffff); // 6c6722: push -1
        R.push(0x0); // 6c6724: push 0
        R.push(0xffffffff); // 6c6726: push -1
        R.push((R.edi >>> 0)); // 6c6728: push edi
        R.push(0x2128); // 6c6729: push 0x2128
        pc = 0x6c68cb; continue; // 6c672e: jmp 0x6c68cb
      case 0x6c6733:
        R.push(0x2); // 6c6733: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c6735: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c673a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c673d: test eax, eax
        if (!R.zf) { pc = 0x6c676a; continue; } // 6c673f: jne 0x6c676a
        pc = 0x6c6741; continue;
      case 0x6c6741:
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c6741: mov eax, dword ptr [edi + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c6747: mov ecx, dword ptr [eax + 0x1c]
        R.eax = (R.m.u32(((0x9d0238) | 0) >>> 0)) | 0; // 6c674a: mov eax, dword ptr [0x9d0238]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6c674f: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6c6751: cmp edx, eax
        if (!R.zf) { pc = 0x6c676a; continue; } // 6c6753: jne 0x6c676a
        pc = 0x6c6755; continue;
      case 0x6c6755:
        R.push(0x0); // 6c6755: push 0
        R.push(0xffffffff); // 6c6757: push -1
        R.push(0xffffffff); // 6c6759: push -1
        R.push(0x0); // 6c675b: push 0
        R.push(0xffffffff); // 6c675d: push -1
        R.push((R.edi >>> 0)); // 6c675f: push edi
        R.push(0x2163); // 6c6760: push 0x2163
        pc = 0x6c68cb; continue; // 6c6765: jmp 0x6c68cb
      case 0x6c676a:
        R.push(0x2); // 6c676a: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c676c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c6771: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c6774: test eax, eax
        if (!R.zf) { pc = 0x6c67a1; continue; } // 6c6776: jne 0x6c67a1
        pc = 0x6c6778; continue;
      case 0x6c6778:
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c6778: mov eax, dword ptr [edi + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c677e: mov ecx, dword ptr [eax + 0x1c]
        R.eax = (R.m.u32(((0x9d0268) | 0) >>> 0)) | 0; // 6c6781: mov eax, dword ptr [0x9d0268]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6c6786: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6c6788: cmp edx, eax
        if (!R.zf) { pc = 0x6c67a1; continue; } // 6c678a: jne 0x6c67a1
        pc = 0x6c678c; continue;
      case 0x6c678c:
        R.push(0x0); // 6c678c: push 0
        R.push(0xffffffff); // 6c678e: push -1
        R.push(0xffffffff); // 6c6790: push -1
        R.push(0x0); // 6c6792: push 0
        R.push(0xffffffff); // 6c6794: push -1
        R.push((R.edi >>> 0)); // 6c6796: push edi
        R.push(0x2166); // 6c6797: push 0x2166
        pc = 0x6c68cb; continue; // 6c679c: jmp 0x6c68cb
      case 0x6c67a1:
        R.push(0x2); // 6c67a1: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c67a3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c67a8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c67ab: test eax, eax
        if (!R.zf) { pc = 0x6c67d8; continue; } // 6c67ad: jne 0x6c67d8
        pc = 0x6c67af; continue;
      case 0x6c67af:
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c67af: mov eax, dword ptr [edi + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c67b5: mov ecx, dword ptr [eax + 0x1c]
        R.eax = (R.m.u32(((0x9d023c) | 0) >>> 0)) | 0; // 6c67b8: mov eax, dword ptr [0x9d023c]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6c67bd: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6c67bf: cmp edx, eax
        if (!R.zf) { pc = 0x6c67d8; continue; } // 6c67c1: jne 0x6c67d8
        pc = 0x6c67c3; continue;
      case 0x6c67c3:
        R.push(0x0); // 6c67c3: push 0
        R.push(0xffffffff); // 6c67c5: push -1
        R.push(0xffffffff); // 6c67c7: push -1
        R.push(0x0); // 6c67c9: push 0
        R.push(0xffffffff); // 6c67cb: push -1
        R.push((R.edi >>> 0)); // 6c67cd: push edi
        R.push(0x212b); // 6c67ce: push 0x212b
        pc = 0x6c68cb; continue; // 6c67d3: jmp 0x6c68cb
      case 0x6c67d8:
        R.push(0x2); // 6c67d8: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c67da: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c67df: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c67e2: test eax, eax
        if (!R.zf) { pc = 0x6c680f; continue; } // 6c67e4: jne 0x6c680f
        pc = 0x6c67e6; continue;
      case 0x6c67e6:
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c67e6: mov eax, dword ptr [edi + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c67ec: mov ecx, dword ptr [eax + 0x1c]
        R.eax = (R.m.u32(((0x9d0240) | 0) >>> 0)) | 0; // 6c67ef: mov eax, dword ptr [0x9d0240]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6c67f4: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6c67f6: cmp edx, eax
        if (!R.zf) { pc = 0x6c680f; continue; } // 6c67f8: jne 0x6c680f
        pc = 0x6c67fa; continue;
      case 0x6c67fa:
        R.push(0x0); // 6c67fa: push 0
        R.push(0xffffffff); // 6c67fc: push -1
        R.push(0xffffffff); // 6c67fe: push -1
        R.push(0x0); // 6c6800: push 0
        R.push(0xffffffff); // 6c6802: push -1
        R.push((R.edi >>> 0)); // 6c6804: push edi
        R.push(0x212c); // 6c6805: push 0x212c
        pc = 0x6c68cb; continue; // 6c680a: jmp 0x6c68cb
      case 0x6c680f:
        R.push(0x2); // 6c680f: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c6811: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c6816: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c6819: test eax, eax
        if (!R.zf) { pc = 0x6c6846; continue; } // 6c681b: jne 0x6c6846
        pc = 0x6c681d; continue;
      case 0x6c681d:
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c681d: mov eax, dword ptr [edi + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c6823: mov ecx, dword ptr [eax + 0x1c]
        R.eax = (R.m.u32(((0x9d0244) | 0) >>> 0)) | 0; // 6c6826: mov eax, dword ptr [0x9d0244]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6c682b: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6c682d: cmp edx, eax
        if (!R.zf) { pc = 0x6c6846; continue; } // 6c682f: jne 0x6c6846
        pc = 0x6c6831; continue;
      case 0x6c6831:
        R.push(0x0); // 6c6831: push 0
        R.push(0xffffffff); // 6c6833: push -1
        R.push(0xffffffff); // 6c6835: push -1
        R.push(0x0); // 6c6837: push 0
        R.push(0xffffffff); // 6c6839: push -1
        R.push((R.edi >>> 0)); // 6c683b: push edi
        R.push(0x212d); // 6c683c: push 0x212d
        pc = 0x6c68cb; continue; // 6c6841: jmp 0x6c68cb
      case 0x6c6846:
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6c6846: mov eax, dword ptr [edi + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c684c: mov ecx, dword ptr [eax + 0x1c]
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6c684f: mov edx, dword ptr [ecx + 0x53]
        R.eax = (((R.m.u8(((R.edx + 0x76) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c6852: movsx eax, byte ptr [edx + 0x76]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffc, 32)) | 0; // 6c6856: add eax, -4
        R.sub((R.eax >>> 0), 0xa, 32); // 6c6859: cmp eax, 0xa
        if (!R.cBE) { pc = 0x6c68d6; continue; } // 6c685c: ja 0x6c68d6
        pc = 0x6c685e; continue;
      case 0x6c685e:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c685e: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6c69fc_1u, 0x6c69fc, 1, ((R.eax + 0x6c69fc) | 0))) & 0xff) << 0)) | 0; // 6c6860: mov cl, byte ptr [eax + 0x6c69fc]
        pc = [0x6c686d, 0x6c6894, 0x6c68bb, 0x6c68d6][R.ecx >>> 0]; continue; // 6c6866: jmp dword ptr [ecx*4 + 0x6c69ec]
      case 0x6c686d:
        R.push(0x2); // 6c686d: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c686f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c6874: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c6877: test eax, eax
        R.push(0x0); // 6c6879: push 0
        R.push(0xffffffff); // 6c687b: push -1
        R.push(0xffffffff); // 6c687d: push -1
        R.push(0x0); // 6c687f: push 0
        pc = 0x6c6881; continue;
      case 0x6c6881:
        R.push(0xffffffff); // 6c6881: push -1
        R.push((R.edi >>> 0)); // 6c6883: push edi
        if (R.zf) { pc = 0x6c688d; continue; } // 6c6884: je 0x6c688d
        pc = 0x6c6886; continue;
      case 0x6c6886:
        R.push(0x216a); // 6c6886: push 0x216a
        pc = 0x6c68cb; continue; // 6c688b: jmp 0x6c68cb
      case 0x6c688d:
        R.push(0x216b); // 6c688d: push 0x216b
        pc = 0x6c68cb; continue; // 6c6892: jmp 0x6c68cb
      case 0x6c6894:
        R.push(0x2); // 6c6894: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c6896: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c689b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c689e: test eax, eax
        R.push(0x0); // 6c68a0: push 0
        R.push(0xffffffff); // 6c68a2: push -1
        R.push(0xffffffff); // 6c68a4: push -1
        R.push(0x0); // 6c68a6: push 0
        pc = 0x6c68a8; continue;
      case 0x6c68a8:
        R.push(0xffffffff); // 6c68a8: push -1
        R.push((R.edi >>> 0)); // 6c68aa: push edi
        if (R.zf) { pc = 0x6c68b4; continue; } // 6c68ab: je 0x6c68b4
        pc = 0x6c68ad; continue;
      case 0x6c68ad:
        R.push(0x216a); // 6c68ad: push 0x216a
        pc = 0x6c68cb; continue; // 6c68b2: jmp 0x6c68cb
      case 0x6c68b4:
        R.push(0x2167); // 6c68b4: push 0x2167
        pc = 0x6c68cb; continue; // 6c68b9: jmp 0x6c68cb
      case 0x6c68bb:
        R.push(0x0); // 6c68bb: push 0
        R.push(0xffffffff); // 6c68bd: push -1
        R.push(0xffffffff); // 6c68bf: push -1
        R.push(0x0); // 6c68c1: push 0
        pc = 0x6c68c3; continue;
      case 0x6c68c3:
        R.push(0xffffffff); // 6c68c3: push -1
        R.push((R.edi >>> 0)); // 6c68c5: push edi
        R.push(0x2118); // 6c68c6: push 0x2118
        pc = 0x6c68cb; continue;
      case 0x6c68cb:
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6c68cb: mov ecx, dword ptr [edi + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6c68d1: call 0x6d6f70
        pc = 0x6c68d6; continue;
      case 0x6c68d6:
        R.eax = (((R.m.u8(((R.edi + 0x8eb2) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c68d6: movsx eax, byte ptr [edi + 0x8eb2]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c68dd: dec eax
        R.esi = (R.pop()) | 0; // 6c68de: pop esi
        R.sub((R.eax >>> 0), 0x7, 32); // 6c68df: cmp eax, 7
        R.ebx = (R.pop()) | 0; // 6c68e2: pop ebx
        if (!R.cBE) { pc = 0x6c6946; continue; } // 6c68e3: ja 0x6c6946
        pc = 0x6c68e5; continue;
      case 0x6c68e5:
        pc = [0x6c68f3, 0x6c68ec, 0x6c68fb, 0x6c690a, 0x6c6919, 0x6c6928, 0x6c6928, 0x6c6937][R.eax >>> 0]; continue; // 6c68e5: jmp dword ptr [eax*4 + 0x6c6a08]
      case 0x6c68ec:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c68ec: mov ecx, edi
        R.call(0x6c4290, { n: 134, thisEcx: true, calleeClean: false }); // 6c68ee: call 0x6c4290
        pc = 0x6c68f3; continue;
      case 0x6c68f3:
        R.edi = (R.pop()) | 0; // 6c68f3: pop edi
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6c68f4: add esp, 0x218
        return R.ret(0); // 6c68fa: ret 
      case 0x6c68fb:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c68fb: mov ecx, edi
        R.call(0x6c4470, { n: 134, thisEcx: true, calleeClean: false }); // 6c68fd: call 0x6c4470
        R.edi = (R.pop()) | 0; // 6c6902: pop edi
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6c6903: add esp, 0x218
        return R.ret(0); // 6c6909: ret 
      case 0x6c690a:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c690a: mov ecx, edi
        R.call(0x6c4ec0, { n: 134, thisEcx: true, calleeClean: false }); // 6c690c: call 0x6c4ec0
        R.edi = (R.pop()) | 0; // 6c6911: pop edi
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6c6912: add esp, 0x218
        return R.ret(0); // 6c6918: ret 
      case 0x6c6919:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c6919: mov ecx, edi
        R.call(0x6c50d0, { n: 134, thisEcx: true, calleeClean: false }); // 6c691b: call 0x6c50d0
        R.edi = (R.pop()) | 0; // 6c6920: pop edi
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6c6921: add esp, 0x218
        return R.ret(0); // 6c6927: ret 
      case 0x6c6928:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c6928: mov ecx, edi
        R.call(0x6c4820, { n: 134, thisEcx: true, calleeClean: false }); // 6c692a: call 0x6c4820
        R.edi = (R.pop()) | 0; // 6c692f: pop edi
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6c6930: add esp, 0x218
        return R.ret(0); // 6c6936: ret 
      case 0x6c6937:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c6937: mov ecx, edi
        R.call(0x6c51e0, { n: 134, thisEcx: true, calleeClean: false }); // 6c6939: call 0x6c51e0
        R.edi = (R.pop()) | 0; // 6c693e: pop edi
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6c693f: add esp, 0x218
        return R.ret(0); // 6c6945: ret 
      case 0x6c6946:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6c6946: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 6c694a: lea eax, [esp + 0x11c]
        R.push((R.edx >>> 0)); // 6c6951: push edx
        R.push((R.eax >>> 0)); // 6c6952: push eax
        R.push(0x0); // 6c6953: push 0
        R.push(0x0); // 6c6955: push 0
        R.push(0xa15884); // 6c6957: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6c695c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6c6961: add esp, 0x14
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6c6964: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 6c6968: lea edx, [esp + 0x11c]
        R.push(0x29ab); // 6c696f: push 0x29ab
        R.push((R.ecx >>> 0)); // 6c6974: push ecx
        R.push((R.edx >>> 0)); // 6c6975: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6c6976: call 0x90d130
        R.push((R.eax >>> 0)); // 6c697b: push eax
        R.push(0x9870e8); // 6c697c: push 0x9870e8
        R.push(0xae24d0); // 6c6981: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6c6986: call 0x944c9f
        R.push(0x0); // 6c698b: push 0
        R.push(0xae24d0); // 6c698d: push 0xae24d0
        R.push(0x9870e0); // 6c6992: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6c6997: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c699c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6c699f: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6c69a9: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6c69ae: call 0x5a8f60
        R.push(0xffffffff); // 6c69b3: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6c69b5: call 0x945934
      default: throw new Error(`f_6c54a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
