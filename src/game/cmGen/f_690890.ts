// 0x690890 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4d0b50=1tc, 7f7270=1tc, 843e10=4tc, 8b2470=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_690890(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x690890;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x690890:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 690890: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 690896: push ebx
        R.push((R.esi >>> 0)); // 690897: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 690898: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 69089c: push edi
        R.push((R.esi >>> 0)); // 69089d: push esi
        R.call(0x4d0b50, { n: 1, thisEcx: true, calleeClean: true }); // 69089e: call 0x4d0b50
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6908a3: mov edi, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 6908a7: mov eax, dword ptr [esi + 0x39]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6908aa: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6908ac: cmp eax, edi
        if (!R.zf) { pc = 0x6909d9; continue; } // 6908ae: jne 0x6909d9
        pc = 0x6908b4; continue;
      case 0x6908b4:
        R.eax = (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6908b4: movsx eax, byte ptr [esi + 0x3d]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6908b8: dec eax
        R.sub((R.eax >>> 0), 0xe, 32); // 6908b9: cmp eax, 0xe
        if (!R.cBE) { pc = 0x6909c7; continue; } // 6908bc: ja 0x6909c7
        pc = 0x6908c2; continue;
      case 0x6908c2:
        pc = [0x6908c9, 0x6908d7, 0x6909c7, 0x6909c7, 0x690913, 0x69093c, 0x6909c7, 0x69096a, 0x690989, 0x6909a8, 0x6909c7, 0x6908f6, 0x69092d, 0x6909c7, 0x69094a][R.eax >>> 0]; continue; // 6908c2: jmp dword ptr [eax*4 + 0x690af8]
      case 0x6908c9:
        R.m.w32(((R.edi + 0xbf) | 0) >>> 0, (R.ebx >>> 0)); // 6908c9: mov dword ptr [edi + 0xbf], ebx
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.ebx >>> 0)); // 6908cf: mov dword ptr [esi + 0x39], ebx
        pc = 0x690ab2; continue; // 6908d2: jmp 0x690ab2
      case 0x6908d7:
        R.eax = (((R.edi + 0xc3) | 0)) | 0; // 6908d7: lea eax, [edi + 0xc3]
        R.ecx = (0x3) | 0; // 6908dd: mov ecx, 3
        pc = 0x6908e2; continue;
      case 0x6908e2:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 6908e2: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x6908e8; continue; } // 6908e4: jne 0x6908e8
        pc = 0x6908e6; continue;
      case 0x6908e6:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 6908e6: mov dword ptr [eax], ebx
        pc = 0x6908e8; continue;
      case 0x6908e8:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6908e8: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6908eb: dec ecx
        if (!R.zf) { pc = 0x6908e2; continue; } // 6908ec: jne 0x6908e2
        pc = 0x6908ee; continue;
      case 0x6908ee:
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.ebx >>> 0)); // 6908ee: mov dword ptr [esi + 0x39], ebx
        pc = 0x690ab2; continue; // 6908f1: jmp 0x690ab2
      case 0x6908f6:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0xb); // 6908f6: mov byte ptr [esi + 0x3d], 0xb
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 6908fa: mov eax, dword ptr [edi + 0xcf]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 690900: cmp esi, eax
        if (!R.zf) { pc = 0x690ab2; continue; } // 690902: jne 0x690ab2
        pc = 0x690908; continue;
      case 0x690908:
        R.m.w32(((R.edi + 0xcf) | 0) >>> 0, (R.ebx >>> 0)); // 690908: mov dword ptr [edi + 0xcf], ebx
        pc = 0x690ab2; continue; // 69090e: jmp 0x690ab2
      case 0x690913:
        R.sub((R.esi >>> 0), R.m.u32(((R.edi + 0xcf) | 0) >>> 0), 32); // 690913: cmp esi, dword ptr [edi + 0xcf]
        if (!R.zf) { pc = 0x6909d1; continue; } // 690919: jne 0x6909d1
        pc = 0x69091f; continue;
      case 0x69091f:
        R.m.w32(((R.edi + 0xcf) | 0) >>> 0, (R.ebx >>> 0)); // 69091f: mov dword ptr [edi + 0xcf], ebx
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.ebx >>> 0)); // 690925: mov dword ptr [esi + 0x39], ebx
        pc = 0x690ab2; continue; // 690928: jmp 0x690ab2
      case 0x69092d:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0xb); // 69092d: mov byte ptr [esi + 0x3d], 0xb
        R.m.w32(((R.edi + 0xd3) | 0) >>> 0, (R.ebx >>> 0)); // 690931: mov dword ptr [edi + 0xd3], ebx
        pc = 0x690ab2; continue; // 690937: jmp 0x690ab2
      case 0x69093c:
        R.m.w32(((R.edi + 0xd3) | 0) >>> 0, (R.ebx >>> 0)); // 69093c: mov dword ptr [edi + 0xd3], ebx
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.ebx >>> 0)); // 690942: mov dword ptr [esi + 0x39], ebx
        pc = 0x690ab2; continue; // 690945: jmp 0x690ab2
      case 0x69094a:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0xb); // 69094a: mov byte ptr [esi + 0x3d], 0xb
        R.eax = (((R.edi + 0x19f) | 0)) | 0; // 69094e: lea eax, [edi + 0x19f]
        R.ecx = (0x5) | 0; // 690954: mov ecx, 5
        pc = 0x690959; continue;
      case 0x690959:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 690959: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x69095f; continue; } // 69095b: jne 0x69095f
        pc = 0x69095d; continue;
      case 0x69095d:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 69095d: mov dword ptr [eax], ebx
        pc = 0x69095f; continue;
      case 0x69095f:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 69095f: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 690962: dec ecx
        if (!R.zf) { pc = 0x690959; continue; } // 690963: jne 0x690959
        pc = 0x690965; continue;
      case 0x690965:
        pc = 0x690ab2; continue; // 690965: jmp 0x690ab2
      case 0x69096a:
        R.eax = (((R.edi + 0x19f) | 0)) | 0; // 69096a: lea eax, [edi + 0x19f]
        R.ecx = (0x5) | 0; // 690970: mov ecx, 5
        pc = 0x690975; continue;
      case 0x690975:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 690975: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x69097b; continue; } // 690977: jne 0x69097b
        pc = 0x690979; continue;
      case 0x690979:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 690979: mov dword ptr [eax], ebx
        pc = 0x69097b; continue;
      case 0x69097b:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 69097b: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 69097e: dec ecx
        if (!R.zf) { pc = 0x690975; continue; } // 69097f: jne 0x690975
        pc = 0x690981; continue;
      case 0x690981:
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.ebx >>> 0)); // 690981: mov dword ptr [esi + 0x39], ebx
        pc = 0x690ab2; continue; // 690984: jmp 0x690ab2
      case 0x690989:
        R.eax = (((R.edi + 0x1b3) | 0)) | 0; // 690989: lea eax, [edi + 0x1b3]
        R.ecx = (0x7) | 0; // 69098f: mov ecx, 7
        pc = 0x690994; continue;
      case 0x690994:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 690994: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x69099a; continue; } // 690996: jne 0x69099a
        pc = 0x690998; continue;
      case 0x690998:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 690998: mov dword ptr [eax], ebx
        pc = 0x69099a; continue;
      case 0x69099a:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 69099a: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 69099d: dec ecx
        if (!R.zf) { pc = 0x690994; continue; } // 69099e: jne 0x690994
        pc = 0x6909a0; continue;
      case 0x6909a0:
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.ebx >>> 0)); // 6909a0: mov dword ptr [esi + 0x39], ebx
        pc = 0x690ab2; continue; // 6909a3: jmp 0x690ab2
      case 0x6909a8:
        R.eax = (((R.edi + 0x1cf) | 0)) | 0; // 6909a8: lea eax, [edi + 0x1cf]
        R.ecx = (0x3) | 0; // 6909ae: mov ecx, 3
        pc = 0x6909b3; continue;
      case 0x6909b3:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 6909b3: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x6909b9; continue; } // 6909b5: jne 0x6909b9
        pc = 0x6909b7; continue;
      case 0x6909b7:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 6909b7: mov dword ptr [eax], ebx
        pc = 0x6909b9; continue;
      case 0x6909b9:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6909b9: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6909bc: dec ecx
        if (!R.zf) { pc = 0x6909b3; continue; } // 6909bd: jne 0x6909b3
        pc = 0x6909bf; continue;
      case 0x6909bf:
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.ebx >>> 0)); // 6909bf: mov dword ptr [esi + 0x39], ebx
        pc = 0x690ab2; continue; // 6909c2: jmp 0x690ab2
      case 0x6909c7:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6909c7: cmp byte ptr [esp + 0x10], bl
        if (!R.zf) { pc = 0x690ab2; continue; } // 6909cb: jne 0x690ab2
        pc = 0x6909d1; continue;
      case 0x6909d1:
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.ebx >>> 0)); // 6909d1: mov dword ptr [esi + 0x39], ebx
        pc = 0x690ab2; continue; // 6909d4: jmp 0x690ab2
      case 0x6909d9:
        R.sub(R.m.u32(((R.esi + 0x24) | 0) >>> 0), (R.edi >>> 0), 32); // 6909d9: cmp dword ptr [esi + 0x24], edi
        if (!R.zf) { pc = 0x690ab2; continue; } // 6909dc: jne 0x690ab2
        pc = 0x6909e2; continue;
      case 0x6909e2:
        R.eax = (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6909e2: movsx eax, byte ptr [esi + 0x28]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6909e6: dec eax
        R.sub((R.eax >>> 0), 0xe, 32); // 6909e7: cmp eax, 0xe
        if (!R.cBE) { pc = 0x690aaf; continue; } // 6909ea: ja 0x690aaf
        pc = 0x6909f0; continue;
      case 0x6909f0:
        pc = [0x6909f7, 0x690a02, 0x690aaf, 0x690aaf, 0x690a2d, 0x690a41, 0x690aaf, 0x690a66, 0x690a7f, 0x690a98, 0x690aaf, 0x690a1e, 0x690a35, 0x690aaf, 0x690a49][R.eax >>> 0]; continue; // 6909f0: jmp dword ptr [eax*4 + 0x690b34]
      case 0x6909f7:
        R.m.w32(((R.edi + 0xbf) | 0) >>> 0, (R.ebx >>> 0)); // 6909f7: mov dword ptr [edi + 0xbf], ebx
        pc = 0x690aaf; continue; // 6909fd: jmp 0x690aaf
      case 0x690a02:
        R.eax = (((R.edi + 0xc3) | 0)) | 0; // 690a02: lea eax, [edi + 0xc3]
        R.ecx = (0x3) | 0; // 690a08: mov ecx, 3
        pc = 0x690a0d; continue;
      case 0x690a0d:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 690a0d: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x690a13; continue; } // 690a0f: jne 0x690a13
        pc = 0x690a11; continue;
      case 0x690a11:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 690a11: mov dword ptr [eax], ebx
        pc = 0x690a13; continue;
      case 0x690a13:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 690a13: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 690a16: dec ecx
        if (!R.zf) { pc = 0x690a0d; continue; } // 690a17: jne 0x690a0d
        pc = 0x690a19; continue;
      case 0x690a19:
        pc = 0x690aaf; continue; // 690a19: jmp 0x690aaf
      case 0x690a1e:
        R.m.w32(((R.edi + 0xcf) | 0) >>> 0, (R.ebx >>> 0)); // 690a1e: mov dword ptr [edi + 0xcf], ebx
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0xb); // 690a24: mov byte ptr [esi + 0x28], 0xb
        pc = 0x690ab2; continue; // 690a28: jmp 0x690ab2
      case 0x690a2d:
        R.m.w32(((R.edi + 0xcf) | 0) >>> 0, (R.ebx >>> 0)); // 690a2d: mov dword ptr [edi + 0xcf], ebx
        pc = 0x690aaf; continue; // 690a33: jmp 0x690aaf
      case 0x690a35:
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0xb); // 690a35: mov byte ptr [esi + 0x28], 0xb
        R.m.w32(((R.edi + 0xd3) | 0) >>> 0, (R.ebx >>> 0)); // 690a39: mov dword ptr [edi + 0xd3], ebx
        pc = 0x690ab2; continue; // 690a3f: jmp 0x690ab2
      case 0x690a41:
        R.m.w32(((R.edi + 0xd3) | 0) >>> 0, (R.ebx >>> 0)); // 690a41: mov dword ptr [edi + 0xd3], ebx
        pc = 0x690aaf; continue; // 690a47: jmp 0x690aaf
      case 0x690a49:
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0xb); // 690a49: mov byte ptr [esi + 0x28], 0xb
        R.eax = (((R.edi + 0x19f) | 0)) | 0; // 690a4d: lea eax, [edi + 0x19f]
        R.ecx = (0x5) | 0; // 690a53: mov ecx, 5
        pc = 0x690a58; continue;
      case 0x690a58:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 690a58: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x690a5e; continue; } // 690a5a: jne 0x690a5e
        pc = 0x690a5c; continue;
      case 0x690a5c:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 690a5c: mov dword ptr [eax], ebx
        pc = 0x690a5e; continue;
      case 0x690a5e:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 690a5e: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 690a61: dec ecx
        if (!R.zf) { pc = 0x690a58; continue; } // 690a62: jne 0x690a58
        pc = 0x690a64; continue;
      case 0x690a64:
        pc = 0x690ab2; continue; // 690a64: jmp 0x690ab2
      case 0x690a66:
        R.eax = (((R.edi + 0x19f) | 0)) | 0; // 690a66: lea eax, [edi + 0x19f]
        R.ecx = (0x5) | 0; // 690a6c: mov ecx, 5
        pc = 0x690a71; continue;
      case 0x690a71:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 690a71: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x690a77; continue; } // 690a73: jne 0x690a77
        pc = 0x690a75; continue;
      case 0x690a75:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 690a75: mov dword ptr [eax], ebx
        pc = 0x690a77; continue;
      case 0x690a77:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 690a77: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 690a7a: dec ecx
        if (!R.zf) { pc = 0x690a71; continue; } // 690a7b: jne 0x690a71
        pc = 0x690a7d; continue;
      case 0x690a7d:
        pc = 0x690aaf; continue; // 690a7d: jmp 0x690aaf
      case 0x690a7f:
        R.eax = (((R.edi + 0x1b3) | 0)) | 0; // 690a7f: lea eax, [edi + 0x1b3]
        R.ecx = (0x7) | 0; // 690a85: mov ecx, 7
        pc = 0x690a8a; continue;
      case 0x690a8a:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 690a8a: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x690a90; continue; } // 690a8c: jne 0x690a90
        pc = 0x690a8e; continue;
      case 0x690a8e:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 690a8e: mov dword ptr [eax], ebx
        pc = 0x690a90; continue;
      case 0x690a90:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 690a90: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 690a93: dec ecx
        if (!R.zf) { pc = 0x690a8a; continue; } // 690a94: jne 0x690a8a
        pc = 0x690a96; continue;
      case 0x690a96:
        pc = 0x690aaf; continue; // 690a96: jmp 0x690aaf
      case 0x690a98:
        R.eax = (((R.edi + 0x1cf) | 0)) | 0; // 690a98: lea eax, [edi + 0x1cf]
        R.ecx = (0x3) | 0; // 690a9e: mov ecx, 3
        pc = 0x690aa3; continue;
      case 0x690aa3:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 690aa3: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x690aa9; continue; } // 690aa5: jne 0x690aa9
        pc = 0x690aa7; continue;
      case 0x690aa7:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 690aa7: mov dword ptr [eax], ebx
        pc = 0x690aa9; continue;
      case 0x690aa9:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 690aa9: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 690aac: dec ecx
        if (!R.zf) { pc = 0x690aa3; continue; } // 690aad: jne 0x690aa3
        pc = 0x690aaf; continue;
      case 0x690aaf:
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 690aaf: mov dword ptr [esi + 0x24], ebx
        pc = 0x690ab2; continue;
      case 0x690ab2:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 690ab2: mov eax, dword ptr [0xde1f54]
        R.push(0x2); // 690ab7: push 2
        R.push(0x4); // 690ab9: push 4
        R.push((R.edi >>> 0)); // 690abb: push edi
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 690abc: mov ecx, dword ptr [eax + 0x856]
        R.push((R.esi >>> 0)); // 690ac2: push esi
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 690ac3: call 0x843e10
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 690ac8: mov ecx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 690ace: mov eax, dword ptr [esi]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff0, 32)) | 0; // 690ad0: add ecx, -0x10
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 690ad3: cmp eax, ecx
        if (R.cL) { pc = 0x690af1; continue; } // 690ad5: jl 0x690af1
        pc = 0x690ad7; continue;
      case 0x690ad7:
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 690ad7: mov ecx, dword ptr [0xb74448]
        R.push((R.esi >>> 0)); // 690add: push esi
        R.call(0x7f7270, { n: 1, thisEcx: true, calleeClean: true }); // 690ade: call 0x7f7270
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 690ae3: mov ecx, dword ptr [0xde1f44]
        R.push((R.ebx >>> 0)); // 690ae9: push ebx
        R.push((R.edi >>> 0)); // 690aea: push edi
        R.push((R.esi >>> 0)); // 690aeb: push esi
        R.call(0x8b2470, { n: 3, thisEcx: true, calleeClean: true }); // 690aec: call 0x8b2470
        pc = 0x690af1; continue;
      case 0x690af1:
        R.edi = (R.pop()) | 0; // 690af1: pop edi
        R.esi = (R.pop()) | 0; // 690af2: pop esi
        R.ebx = (R.pop()) | 0; // 690af3: pop ebx
        return R.ret(2); // 690af4: ret 8
      default: throw new Error(`f_690890: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
