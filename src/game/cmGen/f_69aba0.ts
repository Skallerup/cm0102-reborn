// 0x69aba0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456770=2tc, 4a4850=1tc, 53b900=1, 54cdb0=2tc, 600a50=5, 68d0d0=2tc, 69b350=1tc, 69c540=2tc, 69d1b0=4c, 6a0e70=2tc, 6ac470=1tc, 6ac560=1tc, 7a7eb0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_69aba0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x69aba0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x69aba0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 69aba0: sub esp, 8
        R.eax = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 69aba3: mov eax, dword ptr [0xdd6ecc]
        R.push((R.ebx >>> 0)); // 69aba8: push ebx
        R.push((R.ebp >>> 0)); // 69aba9: push ebp
        R.push((R.esi >>> 0)); // 69abaa: push esi
        R.push((R.edi >>> 0)); // 69abab: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 69abac: mov edi, ecx
        R.push((R.eax >>> 0)); // 69abae: push eax
        R.ecx = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 69abaf: mov ecx, dword ptr [0xdd6ec8]
        R.push((R.ecx >>> 0)); // 69abb5: push ecx
        R.ecx = (0xae2c90) | 0; // 69abb6: mov ecx, 0xae2c90
        R.call(0x456770, { n: 2, thisEcx: true, calleeClean: true }); // 69abbb: call 0x456770
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69abc0: test eax, eax
        if (!R.zf) { pc = 0x69b339; continue; } // 69abc2: jne 0x69b339
        pc = 0x69abc8; continue;
      case 0x69abc8:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 69abc8: mov esi, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69abcc: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69abce: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69abd0: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69abd3: lea eax, [eax + edx*8]
        R.logic(R.m.u8(((R.eax + R.ecx + 0x2) | 0) >>> 0) & 0x2, 8); // 69abd6: test byte ptr [eax + ecx + 2], 2
        if (!R.zf) { pc = 0x69b339; continue; } // 69abdb: jne 0x69b339
        pc = 0x69abe1; continue;
      case 0x69abe1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69abe1: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69abe5: test al, al
        if (R.zf) { pc = 0x69abf9; continue; } // 69abe7: je 0x69abf9
        pc = 0x69abe9; continue;
      case 0x69abe9:
        R.push((R.esi >>> 0)); // 69abe9: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 69abea: mov ecx, edi
        R.call(0x6ac470, { n: 1, thisEcx: true, calleeClean: true }); // 69abec: call 0x6ac470
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69abf1: test al, al
        if (!R.zf) { pc = 0x69b339; continue; } // 69abf3: jne 0x69b339
        pc = 0x69abf9; continue;
      case 0x69abf9:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69abf9: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69abfb: mov ecx, dword ptr [edi]
        R.ebx = (0x10b3) | 0; // 69abfd: mov ebx, 0x10b3
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69ac02: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69ac05: lea eax, [eax + edx*8]
        R.sub(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 69ac08: cmp word ptr [eax + ecx + 6], bx
        if (!R.cLE) { pc = 0x69b339; continue; } // 69ac0d: jg 0x69b339
        pc = 0x69ac13; continue;
      case 0x69ac13:
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 69ac13: mov edx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0x42) | 0) >>> 0)) | 0; // 69ac19: mov eax, dword ptr [edx + 0x42]
        R.push((R.eax >>> 0)); // 69ac1c: push eax
        R.ecx = (R.m.u32(((R.edx + 0x3e) | 0) >>> 0)) | 0; // 69ac1d: mov ecx, dword ptr [edx + 0x3e]
        R.push((R.ecx >>> 0)); // 69ac20: push ecx
        R.ecx = (0xae2c90) | 0; // 69ac21: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 69ac26: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x96, 32); // 69ac2b: cmp eax, 0x96
        if (R.cL) { pc = 0x69b339; continue; } // 69ac30: jl 0x69b339
        pc = 0x69ac36; continue;
      case 0x69ac36:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 69ac36: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ac3c: test eax, eax
        if (R.zf) { pc = 0x69acbb; continue; } // 69ac3e: je 0x69acbb
        pc = 0x69ac40; continue;
      case 0x69ac40:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 69ac40: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69ac43: test ecx, ecx
        if (R.zf) { pc = 0x69acbb; continue; } // 69ac45: je 0x69acbb
        pc = 0x69ac47; continue;
      case 0x69ac47:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69ac47: mov cx, word ptr [ecx + 0xa]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1388, 16); // 69ac4b: cmp cx, 0x1388
        if (R.cLE) { pc = 0x69acbb; continue; } // 69ac50: jle 0x69acbb
        pc = 0x69ac52; continue;
      case 0x69ac52:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69ac52: mov dx, word ptr [esi + 0x80]
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), 0x2ee, 16)) & 0xffff) << 0)) | 0; // 69ac59: sub dx, 0x2ee
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 69ac5e: cmp dx, cx
        if (!R.cL) { pc = 0x69acbb; continue; } // 69ac61: jge 0x69acbb
        pc = 0x69ac63; continue;
      case 0x69ac63:
        R.ecx = (R.m.u32(((R.eax + 0x42) | 0) >>> 0)) | 0; // 69ac63: mov ecx, dword ptr [eax + 0x42]
        R.edx = (R.m.u32(((R.eax + 0x3e) | 0) >>> 0)) | 0; // 69ac66: mov edx, dword ptr [eax + 0x3e]
        R.push((R.ecx >>> 0)); // 69ac69: push ecx
        R.push((R.edx >>> 0)); // 69ac6a: push edx
        R.ecx = (0xae2c90) | 0; // 69ac6b: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 69ac70: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x190, 32); // 69ac75: cmp eax, 0x190
        if (!R.cL) { pc = 0x69acbb; continue; } // 69ac7a: jge 0x69acbb
        pc = 0x69ac7c; continue;
      case 0x69ac7c:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 69ac7c: mov eax, dword ptr [esi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ac82: test eax, eax
        if (R.zf) { pc = 0x69ac94; continue; } // 69ac84: je 0x69ac94
        pc = 0x69ac86; continue;
      case 0x69ac86:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 69ac86: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ac89: test eax, eax
        if (R.zf) { pc = 0x69ac94; continue; } // 69ac8b: je 0x69ac94
        pc = 0x69ac8d; continue;
      case 0x69ac8d:
        R.eax = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 69ac8d: movsx eax, byte ptr [eax + 0x1d]
        R.push((R.eax >>> 0)); // 69ac91: push eax
        pc = 0x69ac96; continue; // 69ac92: jmp 0x69ac96
      case 0x69ac94:
        R.push(0xa); // 69ac94: push 0xa
        pc = 0x69ac96; continue;
      case 0x69ac96:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69ac96: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69ac9b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ac9e: test eax, eax
        if (R.zf) { pc = 0x69acbb; continue; } // 69aca0: je 0x69acbb
        pc = 0x69aca2; continue;
      case 0x69aca2:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69aca2: mov esi, dword ptr [esi]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69aca4: mov eax, dword ptr [edi]
        R.edi = (R.pop()) | 0; // 69aca6: pop edi
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 69aca7: lea ecx, [esi + esi*8]
        R.edx = (((R.esi + R.ecx * 8) | 0)) | 0; // 69acaa: lea edx, [esi + ecx*8]
        R.esi = (R.pop()) | 0; // 69acad: pop esi
        R.ebp = (R.pop()) | 0; // 69acae: pop ebp
        R.m.w16(((R.edx + R.eax + 0x6) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 69acaf: mov word ptr [edx + eax + 6], bx
        R.ebx = (R.pop()) | 0; // 69acb4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69acb5: add esp, 8
        return R.ret(2); // 69acb8: ret 8
      case 0x69acbb:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69acbb: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69acbd: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69acc0: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69acc3: mov eax, dword ptr [edi]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69acc5: mov ax, word ptr [edx + eax + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0xdac, 16); // 69acca: cmp ax, 0xdac
        if (R.cLE) { pc = 0x69acda; continue; } // 69acce: jle 0x69acda
        pc = 0x69acd0; continue;
      case 0x69acd0:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0xa); // 69acd0: mov dword ptr [esp + 0x20], 0xa
        pc = 0x69acf4; continue; // 69acd8: jmp 0x69acf4
      case 0x69acda:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 69acda: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xffff), 0xbb8, 16); // 69acdc: cmp ax, 0xbb8
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 69ace0: setle cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 69ace3: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffffed4, 32)) | 0; // 69ace4: and ecx, 0xfffffed4
        R.ecx = (R.add((R.ecx >>> 0), 0x1f4, 32)) | 0; // 69acea: add ecx, 0x1f4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 69acf0: mov dword ptr [esp + 0x20], ecx
        pc = 0x69acf4; continue;
      case 0x69acf4:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 69acf4: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69acf7: test eax, eax
        if (R.zf) { pc = 0x69aed3; continue; } // 69acf9: je 0x69aed3
        pc = 0x69acff; continue;
      case 0x69acff:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69acff: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 69ad01: mov eax, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 69ad06: mov eax, dword ptr [eax + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ad09: test eax, eax
        if (R.zf) { pc = 0x69aed3; continue; } // 69ad0b: je 0x69aed3
        pc = 0x69ad11; continue;
      case 0x69ad11:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 69ad11: mov ecx, dword ptr [eax + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69ad14: test ecx, ecx
        if (R.zf) { pc = 0x69aed3; continue; } // 69ad16: je 0x69aed3
        pc = 0x69ad1c; continue;
      case 0x69ad1c:
        R.push((R.esi >>> 0)); // 69ad1c: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 69ad1d: call 0x4a4850
        R.ebp = ((R.eax >>> 0)) | 0; // 69ad22: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 69ad24: test ebp, ebp
        if (R.zf) { pc = 0x69aed3; continue; } // 69ad26: je 0x69aed3
        pc = 0x69ad2c; continue;
      case 0x69ad2c:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 69ad2c: mov eax, dword ptr [esi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ad32: test eax, eax
        if (R.zf) { pc = 0x69ad44; continue; } // 69ad34: je 0x69ad44
        pc = 0x69ad36; continue;
      case 0x69ad36:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 69ad36: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ad39: test eax, eax
        if (R.zf) { pc = 0x69ad44; continue; } // 69ad3b: je 0x69ad44
        pc = 0x69ad3d; continue;
      case 0x69ad3d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69ad3d: mov bl, byte ptr [eax + 0x1d]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sar(((R.ebx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 69ad40: sar bl, 1
        pc = 0x69ad46; continue; // 69ad42: jmp 0x69ad46
      case 0x69ad44:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 69ad44: mov bl, 5
        pc = 0x69ad46; continue;
      case 0x69ad46:
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 69ad46: mov ecx, dword ptr [esi + 0x57]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 69ad49: mov eax, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 69ad4e: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 69ad50: mov ecx, dword ptr [eax + edx*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xbf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69ad53: mov al, byte ptr [ecx + 0xbf]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69ad59: test al, al
        if (R.zf) { pc = 0x69ad80; continue; } // 69ad5b: je 0x69ad80
        pc = 0x69ad5d; continue;
      case 0x69ad5d:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 69ad5d: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69ad5f: mov dl, byte ptr [ebp + 0x74]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 69ad62: movsx eax, al
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 69ad65: cmp edx, eax
        if (!R.cLE) { pc = 0x69ad80; continue; } // 69ad67: jg 0x69ad80
        pc = 0x69ad69; continue;
      case 0x69ad69:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 69ad69: movsx edx, bl
        R.eax = (0x1e) | 0; // 69ad6c: mov eax, 0x1e
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 69ad71: sub eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 69ad73: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69ad75: mov dl, byte ptr [ebp + 4]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 69ad78: cmp edx, eax
        if (!R.cLE) { pc = 0x69b339; continue; } // 69ad7a: jg 0x69b339
        pc = 0x69ad80; continue;
      case 0x69ad80:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 69ad80: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x98) | 0) >>> 0)); // 69ad82: call dword ptr [eax + 0x98]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ad88: test eax, eax
        if (R.zf) { pc = 0x69adc0; continue; } // 69ad8a: je 0x69adc0
        pc = 0x69ad8c; continue;
      case 0x69ad8c:
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 69ad8c: mov ecx, dword ptr [esi + 0x57]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 69ad8f: mov eax, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 69ad94: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 69ad96: mov ecx, dword ptr [eax + edx*4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 69ad99: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69ad9b: mov al, byte ptr [ebp + 0x74]
        R.edx = (((R.m.u8(((R.ecx + 0xbe) | 0) >>> 0)) << 24 >> 24)) | 0; // 69ad9e: movsx edx, byte ptr [ecx + 0xbe]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 69ada5: cmp eax, edx
        if (!R.cLE) { pc = 0x69adc0; continue; } // 69ada7: jg 0x69adc0
        pc = 0x69ada9; continue;
      case 0x69ada9:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 69ada9: movsx ecx, bl
        R.edx = (0x1e) | 0; // 69adac: mov edx, 0x1e
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 69adb1: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69adb3: mov al, byte ptr [ebp + 4]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 69adb6: sub edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 69adb8: cmp eax, edx
        if (!R.cLE) { pc = 0x69b339; continue; } // 69adba: jg 0x69b339
        pc = 0x69adc0; continue;
      case 0x69adc0:
        R.eax = (0xffffffec) | 0; // 69adc0: mov eax, 0xffffffec
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 69adc5: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 69adc7: xor ecx, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 69adc9: sub eax, ebp
        R.ebx = (((R.ebp + 0x18) | 0)) | 0; // 69adcb: lea ebx, [ebp + 0x18]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 69adce: mov dword ptr [esp + 0x1c], eax
        pc = 0x69add2; continue;
      case 0x69add2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69add2: mov al, byte ptr [ebx]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 69add4: cmp al, 3
        if (!R.zf) { pc = 0x69addd; continue; } // 69add6: jne 0x69addd
        pc = 0x69add8; continue;
      case 0x69add8:
        R.edx = (R.add((R.edx >>> 0), 0x3, 32)) | 0; // 69add8: add edx, 3
        pc = 0x69adef; continue; // 69addb: jmp 0x69adef
      case 0x69addd:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 69addd: cmp al, 2
        if (!R.zf) { pc = 0x69ade4; continue; } // 69addf: jne 0x69ade4
        pc = 0x69ade1; continue;
      case 0x69ade1:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 69ade1: inc edx
        pc = 0x69adef; continue; // 69ade2: jmp 0x69adef
      case 0x69ade4:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 69ade4: cmp al, 1
        if (!R.zf) { pc = 0x69adeb; continue; } // 69ade6: jne 0x69adeb
        pc = 0x69ade8; continue;
      case 0x69ade8:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 69ade8: inc edx
        pc = 0x69adef; continue; // 69ade9: jmp 0x69adef
      case 0x69adeb:
        R.sub(((R.eax >>> 0) & 0xff), 0xfd, 8); // 69adeb: cmp al, 0xfd
        if (!R.zf) { pc = 0x69adf0; continue; } // 69aded: jne 0x69adf0
        pc = 0x69adef; continue;
      case 0x69adef:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 69adef: inc ecx
        pc = 0x69adf0; continue;
      case 0x69adf0:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 69adf0: mov eax, dword ptr [esp + 0x1c]
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 69adf4: dec ebx
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 69adf5: add eax, ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69adf7: test eax, eax
        if (!R.cL) { pc = 0x69add2; continue; } // 69adf9: jge 0x69add2
        pc = 0x69adfb; continue;
      case 0x69adfb:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 69adfb: test cx, cx
        if (R.cLE) { pc = 0x69ae22; continue; } // 69adfe: jle 0x69ae22
        pc = 0x69ae00; continue;
      case 0x69ae00:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69ae00: movsx eax, dx
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69ae03: movsx ecx, cx
        R.edx = R.eax < 0 ? -1 : 0; // 69ae06: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 69ae07: idiv ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 69ae09: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69ae0d: fild dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 2.0); R.fpop(); // 69ae11: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69ae17: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 69ae19: test ah, 0x41
        if (R.zf) { pc = 0x69b339; continue; } // 69ae1c: je 0x69b339
        pc = 0x69ae22; continue;
      case 0x69ae22:
        R.eax = (R.m.u32(((R.ebp + 0x19) | 0) >>> 0)) | 0; // 69ae22: mov eax, dword ptr [ebp + 0x19]
        R.ecx = (0x1) | 0; // 69ae25: mov ecx, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69ae2a: cmp eax, ecx
        if (R.cLE) { pc = 0x69ae5a; continue; } // 69ae2c: jle 0x69ae5a
        pc = 0x69ae2e; continue;
      case 0x69ae2e:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 69ae2e: mov ecx, dword ptr [esp + 0x20]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xa, 16); // 69ae32: cmp cx, 0xa
        if (R.zf) { pc = 0x69b339; continue; } // 69ae36: je 0x69b339
        pc = 0x69ae3c; continue;
      case 0x69ae3c:
        R.sub((R.eax >>> 0), 0x2, 32); // 69ae3c: cmp eax, 2
        if (!R.cLE) { pc = 0x69b339; continue; } // 69ae3f: jg 0x69b339
        pc = 0x69ae45; continue;
      case 0x69ae45:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xc8, 16); // 69ae45: cmp cx, 0xc8
        if (!R.zf) { pc = 0x69aed3; continue; } // 69ae4a: jne 0x69aed3
        pc = 0x69ae50; continue;
      case 0x69ae50:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x32); // 69ae50: mov dword ptr [esp + 0x20], 0x32
        pc = 0x69aed3; continue; // 69ae58: jmp 0x69aed3
      case 0x69ae5a:
        R.eax = (R.m.u32(((R.ebp + 0x41) | 0) >>> 0)) | 0; // 69ae5a: mov eax, dword ptr [ebp + 0x41]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69ae5d: cmp eax, ecx
        if (R.cLE) { pc = 0x69ae89; continue; } // 69ae5f: jle 0x69ae89
        pc = 0x69ae61; continue;
      case 0x69ae61:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 69ae61: mov ecx, dword ptr [esp + 0x20]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xa, 16); // 69ae65: cmp cx, 0xa
        if (R.zf) { pc = 0x69b339; continue; } // 69ae69: je 0x69b339
        pc = 0x69ae6f; continue;
      case 0x69ae6f:
        R.sub((R.eax >>> 0), 0x3, 32); // 69ae6f: cmp eax, 3
        if (!R.cLE) { pc = 0x69b339; continue; } // 69ae72: jg 0x69b339
        pc = 0x69ae78; continue;
      case 0x69ae78:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xc8, 16); // 69ae78: cmp cx, 0xc8
        if (!R.zf) { pc = 0x69aed3; continue; } // 69ae7d: jne 0x69aed3
        pc = 0x69ae7f; continue;
      case 0x69ae7f:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x64); // 69ae7f: mov dword ptr [esp + 0x20], 0x64
        pc = 0x69aed3; continue; // 69ae87: jmp 0x69aed3
      case 0x69ae89:
        R.sub(R.m.u32(((R.ebp + 0x55) | 0) >>> 0), (R.ecx >>> 0), 32); // 69ae89: cmp dword ptr [ebp + 0x55], ecx
        if (R.cLE) { pc = 0x69aeac; continue; } // 69ae8c: jle 0x69aeac
        pc = 0x69ae8e; continue;
      case 0x69ae8e:
        R.edx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 69ae8e: movsx edx, word ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 69ae93: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 69ae97: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 1.5; // 69ae9b: fmul qword ptr [0x968940]
        R.ftol(); // 69aea1: call 0x945640
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 69aea6: mov dword ptr [esp + 0x20], eax
        pc = 0x69aed3; continue; // 69aeaa: jmp 0x69aed3
      case 0x69aeac:
        R.sub(R.m.u32(((R.ebp + 0x2d) | 0) >>> 0), (R.ecx >>> 0), 32); // 69aeac: cmp dword ptr [ebp + 0x2d], ecx
        if (R.cLE) { pc = 0x69aed3; continue; } // 69aeaf: jle 0x69aed3
        pc = 0x69aeb1; continue;
      case 0x69aeb1:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 69aeb1: mov eax, dword ptr [esp + 0x20]
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 69aeb5: cmp ax, 0xa
        if (!R.zf) { pc = 0x69aec5; continue; } // 69aeb9: jne 0x69aec5
        pc = 0x69aebb; continue;
      case 0x69aebb:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0xc8); // 69aebb: mov dword ptr [esp + 0x20], 0xc8
        pc = 0x69aed3; continue; // 69aec3: jmp 0x69aed3
      case 0x69aec5:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 69aec5: cmp ax, 0xc8
        if (!R.zf) { pc = 0x69aed3; continue; } // 69aec9: jne 0x69aed3
        pc = 0x69aecb; continue;
      case 0x69aecb:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x12c); // 69aecb: mov dword ptr [esp + 0x20], 0x12c
        pc = 0x69aed3; continue;
      case 0x69aed3:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 69aed3: mov eax, dword ptr [esi + 0xcf]
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 69aed9: mov ecx, dword ptr [0xb7434c]
        R.push((R.eax >>> 0)); // 69aedf: push eax
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 69aee0: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69aee5: test al, al
        if (R.zf) { pc = 0x69af05; continue; } // 69aee7: je 0x69af05
        pc = 0x69aee9; continue;
      case 0x69aee9:
        R.ecx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 69aee9: movsx ecx, word ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 69aeee: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 69aef2: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.25; // 69aef6: fmul qword ptr [0x9689e0]
        R.ftol(); // 69aefc: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 69af01: mov ebx, eax
        pc = 0x69af09; continue; // 69af03: jmp 0x69af09
      case 0x69af05:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 69af05: mov ebx, dword ptr [esp + 0x20]
        pc = 0x69af09; continue;
      case 0x69af09:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 69af09: mov eax, dword ptr [esi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69af0f: test eax, eax
        if (R.zf) { pc = 0x69af40; continue; } // 69af11: je 0x69af40
        pc = 0x69af13; continue;
      case 0x69af13:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 69af13: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69af16: test eax, eax
        if (R.zf) { pc = 0x69af40; continue; } // 69af18: je 0x69af40
        pc = 0x69af1a; continue;
      case 0x69af1a:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 69af1a: movsx ax, byte ptr [eax + 0x1d]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 69af1f: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 69af22: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 69af25: shl edx, 1
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69af27: movsx eax, dx
        R.push((R.eax >>> 0)); // 69af2a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69af2b: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69af30: movsx ecx, bx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69af33: add esp, 4
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69af36: cmp eax, ecx
        if (!R.cLE) { pc = 0x69b339; continue; } // 69af38: jg 0x69b339
        pc = 0x69af3e; continue;
      case 0x69af3e:
        pc = 0x69af58; continue; // 69af3e: jmp 0x69af58
      case 0x69af40:
        R.push(0x1f4); // 69af40: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69af45: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69af4a: movsx edx, bx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69af4d: add esp, 4
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 69af50: cmp eax, edx
        if (!R.cLE) { pc = 0x69b339; continue; } // 69af52: jg 0x69b339
        pc = 0x69af58; continue;
      case 0x69af58:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 69af58: mov eax, dword ptr [esi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69af5e: test eax, eax
        if (R.zf) { pc = 0x69af8d; continue; } // 69af60: je 0x69af8d
        pc = 0x69af62; continue;
      case 0x69af62:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 69af62: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69af65: test eax, eax
        if (R.zf) { pc = 0x69af8d; continue; } // 69af67: je 0x69af8d
        pc = 0x69af69; continue;
      case 0x69af69:
        R.eax = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 69af69: movsx eax, byte ptr [eax + 0x1d]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 69af6d: inc eax
        R.push((R.eax >>> 0)); // 69af6e: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69af6f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69af74: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69af77: test eax, eax
        if (!R.zf) { pc = 0x69afab; continue; } // 69af79: jne 0x69afab
        pc = 0x69af7b; continue;
      case 0x69af7b:
        R.push((R.esi >>> 0)); // 69af7b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 69af7c: mov ecx, edi
        R.call(0x6ac560, { n: 1, thisEcx: true, calleeClean: true }); // 69af7e: call 0x6ac560
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69af83: test al, al
        if (!R.zf) { pc = 0x69b339; continue; } // 69af85: jne 0x69b339
        pc = 0x69af8b; continue;
      case 0x69af8b:
        pc = 0x69afab; continue; // 69af8b: jmp 0x69afab
      case 0x69af8d:
        R.push(0xb); // 69af8d: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69af8f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69af94: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69af97: test eax, eax
        if (!R.zf) { pc = 0x69afab; continue; } // 69af99: jne 0x69afab
        pc = 0x69af9b; continue;
      case 0x69af9b:
        R.push((R.esi >>> 0)); // 69af9b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 69af9c: mov ecx, edi
        R.call(0x6ac560, { n: 1, thisEcx: true, calleeClean: true }); // 69af9e: call 0x6ac560
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69afa3: test al, al
        if (!R.zf) { pc = 0x69b339; continue; } // 69afa5: jne 0x69b339
        pc = 0x69afab; continue;
      case 0x69afab:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 69afab: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69afb1: test eax, eax
        if (R.zf) { pc = 0x69b04a; continue; } // 69afb3: je 0x69b04a
        pc = 0x69afb9; continue;
      case 0x69afb9:
        R.push(0x0); // 69afb9: push 0
        R.push(0x0); // 69afbb: push 0
        R.push(0x1); // 69afbd: push 1
        R.push(0x0); // 69afbf: push 0
        R.push((R.esi >>> 0)); // 69afc1: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 69afc2: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69afc7: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69afca: test eax, eax
        if (!R.zf) { pc = 0x69b04a; continue; } // 69afcc: jne 0x69b04a
        pc = 0x69afce; continue;
      case 0x69afce:
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 69afce: mov ecx, dword ptr [esi + 0xcf]
        R.push((R.ecx >>> 0)); // 69afd4: push ecx
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 69afd5: mov ecx, dword ptr [0xb7434c]
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 69afdb: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69afe0: test al, al
        if (!R.zf) { pc = 0x69b04a; continue; } // 69afe2: jne 0x69b04a
        pc = 0x69afe4; continue;
      case 0x69afe4:
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 69afe4: mov edx, dword ptr [esi + 0xcf]
        R.eax = (((R.m.u8(((R.edx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 69afea: movsx eax, byte ptr [edx + 0x5a]
        R.push((R.eax >>> 0)); // 69afee: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69afef: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69aff4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69aff7: test eax, eax
        if (!R.zf) { pc = 0x69b04a; continue; } // 69aff9: jne 0x69b04a
        pc = 0x69affb; continue;
      case 0x69affb:
        R.push(0x4); // 69affb: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69affd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69b002: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b005: test eax, eax
        if (!R.zf) { pc = 0x69b04a; continue; } // 69b007: jne 0x69b04a
        pc = 0x69b009; continue;
      case 0x69b009:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69b009: mov eax, dword ptr [esi]
        R.ecx = ((R.edi >>> 0)) | 0; // 69b00b: mov ecx, edi
        R.push((R.eax >>> 0)); // 69b00d: push eax
        R.m.w32(((R.esp + 0x16) | 0) >>> 0, (R.eax >>> 0)); // 69b00e: mov dword ptr [esp + 0x16], eax
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x2); // 69b012: mov byte ptr [esp + 0x14], 2
        R.call(0x69b350, { n: 1, thisEcx: true, calleeClean: true }); // 69b017: call 0x69b350
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 69b01c: lea ecx, [esp + 0x10]
        R.push(0x6); // 69b020: push 6
        R.push((R.ecx >>> 0)); // 69b022: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 69b023: mov ecx, dword ptr [edi + 4]
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 69b026: mov byte ptr [esp + 0x19], al
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 69b02a: call 0x68d0d0
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69b02f: mov esi, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69b031: mov ecx, dword ptr [edi]
        R.edi = (R.pop()) | 0; // 69b033: pop edi
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 69b034: lea edx, [esi + esi*8]
        R.eax = (((R.esi + R.edx * 8) | 0)) | 0; // 69b037: lea eax, [esi + edx*8]
        R.esi = (R.pop()) | 0; // 69b03a: pop esi
        R.ebp = (R.pop()) | 0; // 69b03b: pop ebp
        R.ebx = (R.pop()) | 0; // 69b03c: pop ebx
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 69b03d: lea eax, [eax + ecx + 2]
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) | 0x2, 8)); // 69b041: or byte ptr [eax], 2
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69b044: add esp, 8
        return R.ret(2); // 69b047: ret 8
      case 0x69b04a:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 69b04a: mov eax, dword ptr [esi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b050: test eax, eax
        if (R.zf) { pc = 0x69b1e3; continue; } // 69b052: je 0x69b1e3
        pc = 0x69b058; continue;
      case 0x69b058:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 69b058: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69b05b: test ecx, ecx
        if (R.zf) { pc = 0x69b1e3; continue; } // 69b05d: je 0x69b1e3
        pc = 0x69b063; continue;
      case 0x69b063:
        R.push((R.esi >>> 0)); // 69b063: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69b064: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69b069: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b06c: test eax, eax
        if (!R.zf) { pc = 0x69b07b; continue; } // 69b06e: jne 0x69b07b
        pc = 0x69b070; continue;
      case 0x69b070:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 69b070: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b073: test eax, eax
        if (R.zf) { pc = 0x69b1a8; continue; } // 69b075: je 0x69b1a8
        pc = 0x69b07b; continue;
      case 0x69b07b:
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 69b07b: mov edx, dword ptr [esi + 0xbf]
        R.eax = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 69b081: mov eax, dword ptr [edx + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 69b084: movsx ecx, byte ptr [eax + 0x1d]
        R.push((R.ecx >>> 0)); // 69b088: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69b089: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69b08e: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 69b091: cmp eax, 5
        if (!R.cL) { pc = 0x69b1a8; continue; } // 69b094: jge 0x69b1a8
        pc = 0x69b09a; continue;
      case 0x69b09a:
        R.push(0x14); // 69b09a: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69b09c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69b0a1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b0a4: test eax, eax
        if (R.zf) { pc = 0x69b1a8; continue; } // 69b0a6: je 0x69b1a8
        pc = 0x69b0ac; continue;
      case 0x69b0ac:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 69b0ac: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b0b2: test eax, eax
        if (R.zf) { pc = 0x69b0ce; continue; } // 69b0b4: je 0x69b0ce
        pc = 0x69b0b6; continue;
      case 0x69b0b6:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 69b0b6: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69b0b9: test ecx, ecx
        if (R.zf) { pc = 0x69b0ce; continue; } // 69b0bb: je 0x69b0ce
        pc = 0x69b0bd; continue;
      case 0x69b0bd:
        R.push(0x5); // 69b0bd: push 5
        R.push(0x0); // 69b0bf: push 0
        R.push((R.esi >>> 0)); // 69b0c1: push esi
        R.push((R.eax >>> 0)); // 69b0c2: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 69b0c3: mov ecx, edi
        R.call(0x69d1b0, { n: 4, thisEcx: false, calleeClean: true }); // 69b0c5: call 0x69d1b0
        R.ebp = ((R.eax >>> 0)) | 0; // 69b0ca: mov ebp, eax
        pc = 0x69b0d0; continue; // 69b0cc: jmp 0x69b0d0
      case 0x69b0ce:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 69b0ce: xor ebp, ebp
        pc = 0x69b0d0; continue;
      case 0x69b0d0:
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 69b0d0: mov edx, dword ptr [esi + 0xcf]
        R.ecx = ((R.edi >>> 0)) | 0; // 69b0d6: mov ecx, edi
        R.push((R.edx >>> 0)); // 69b0d8: push edx
        R.push((R.esi >>> 0)); // 69b0d9: push esi
        R.call(0x69c540, { n: 2, thisEcx: true, calleeClean: true }); // 69b0da: call 0x69c540
        R.eax = (R.add((R.eax >>> 0), 0x1c2, 32)) | 0; // 69b0df: add eax, 0x1c2
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 69b0e4: cmp ebp, eax
        if (R.cLE) { pc = 0x69b16c; continue; } // 69b0e6: jle 0x69b16c
        pc = 0x69b0ec; continue;
      case 0x69b0ec:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69b0ec: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69b0ee: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69b0f1: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69b0f4: mov eax, dword ptr [edi]
        R.ecx = (((R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 69b0f6: movsx ecx, word ptr [edx + eax + 6]
        R.ebp = (((R.edx + R.eax + 0x6) | 0)) | 0; // 69b0fb: lea ebp, [edx + eax + 6]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 69b0ff: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 69b103: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.9; // 69b107: fmul qword ptr [0x9689d8]
        R.ftol(); // 69b10d: call 0x945640
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69b112: mov word ptr [ebp], ax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69b116: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69b118: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69b11a: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69b11d: lea eax, [eax + edx*8]
        R.sub(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x1, 16); // 69b120: cmp word ptr [eax + ecx + 6], 1
        R.eax = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 69b126: lea eax, [eax + ecx + 6]
        if (!R.cL) { pc = 0x69b131; continue; } // 69b12a: jge 0x69b131
        pc = 0x69b12c; continue;
      case 0x69b12c:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 69b12c: mov word ptr [eax], 1
        pc = 0x69b131; continue;
      case 0x69b131:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69b131: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69b133: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69b135: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69b138: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.eax + R.ecx + 0x1c) | 0) >>> 0)) | 0; // 69b13b: mov edx, dword ptr [eax + ecx + 0x1c]
        R.push((R.edx >>> 0)); // 69b13f: push edx
        R.eax = (R.m.u32(((R.eax + R.ecx + 0x18) | 0) >>> 0)) | 0; // 69b140: mov eax, dword ptr [eax + ecx + 0x18]
        R.ecx = (0xae2c90) | 0; // 69b144: mov ecx, 0xae2c90
        R.push((R.eax >>> 0)); // 69b149: push eax
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 69b14a: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x1e, 32); // 69b14f: cmp eax, 0x1e
        if (R.cLE) { pc = 0x69b339; continue; } // 69b152: jle 0x69b339
        pc = 0x69b158; continue;
      case 0x69b158:
        R.push(0x1); // 69b158: push 1
        R.push((R.esi >>> 0)); // 69b15a: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 69b15b: mov ecx, edi
        R.call(0x6a0e70, { n: 2, thisEcx: true, calleeClean: true }); // 69b15d: call 0x6a0e70
        R.edi = (R.pop()) | 0; // 69b162: pop edi
        R.esi = (R.pop()) | 0; // 69b163: pop esi
        R.ebp = (R.pop()) | 0; // 69b164: pop ebp
        R.ebx = (R.pop()) | 0; // 69b165: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69b166: add esp, 8
        return R.ret(2); // 69b169: ret 8
      case 0x69b16c:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 69b16c: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b172: test eax, eax
        if (R.zf) { pc = 0x69b2fc; continue; } // 69b174: je 0x69b2fc
        pc = 0x69b17a; continue;
      case 0x69b17a:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 69b17a: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b17d: test eax, eax
        if (R.zf) { pc = 0x69b2fc; continue; } // 69b17f: je 0x69b2fc
        pc = 0x69b185; continue;
      case 0x69b185:
        R.m.w16(((R.eax + 0xa) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0xa) | 0) >>> 0), 0xff06, 16)); // 69b185: add word ptr [eax + 0xa], 0xff06
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 69b18b: mov ecx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 69b191: mov eax, dword ptr [ecx + 0x69]
        R.ecx = (0x5dc) | 0; // 69b194: mov ecx, 0x5dc
        R.sub(R.m.u16(((R.eax + 0xa) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 69b199: cmp word ptr [eax + 0xa], cx
        if (!R.cL) { pc = 0x69b2fc; continue; } // 69b19d: jge 0x69b2fc
        pc = 0x69b1a3; continue;
      case 0x69b1a3:
        pc = 0x69b2f8; continue; // 69b1a3: jmp 0x69b2f8
      case 0x69b1a8:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69b1a8: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69b1aa: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69b1ad: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69b1b0: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.eax + 0x1c) | 0) >>> 0)) | 0; // 69b1b2: mov ecx, dword ptr [edx + eax + 0x1c]
        R.push((R.ecx >>> 0)); // 69b1b6: push ecx
        R.ecx = (0xae2c90) | 0; // 69b1b7: mov ecx, 0xae2c90
        R.edx = (R.m.u32(((R.edx + R.eax + 0x18) | 0) >>> 0)) | 0; // 69b1bc: mov edx, dword ptr [edx + eax + 0x18]
        R.push((R.edx >>> 0)); // 69b1c0: push edx
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 69b1c1: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xe, 32); // 69b1c6: cmp eax, 0xe
        if (R.cLE) { pc = 0x69b339; continue; } // 69b1c9: jle 0x69b339
        pc = 0x69b1cf; continue;
      case 0x69b1cf:
        R.push(0x2); // 69b1cf: push 2
        R.push((R.esi >>> 0)); // 69b1d1: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 69b1d2: mov ecx, edi
        R.call(0x6a0e70, { n: 2, thisEcx: true, calleeClean: true }); // 69b1d4: call 0x6a0e70
        R.edi = (R.pop()) | 0; // 69b1d9: pop edi
        R.esi = (R.pop()) | 0; // 69b1da: pop esi
        R.ebp = (R.pop()) | 0; // 69b1db: pop ebp
        R.ebx = (R.pop()) | 0; // 69b1dc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69b1dd: add esp, 8
        return R.ret(2); // 69b1e0: ret 8
      case 0x69b1e3:
        R.push((R.esi >>> 0)); // 69b1e3: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69b1e4: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69b1e9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b1ec: test eax, eax
        if (!R.zf) { pc = 0x69b1fb; continue; } // 69b1ee: jne 0x69b1fb
        pc = 0x69b1f0; continue;
      case 0x69b1f0:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 69b1f0: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b1f3: test eax, eax
        if (R.zf) { pc = 0x69b2cd; continue; } // 69b1f5: je 0x69b2cd
        pc = 0x69b1fb; continue;
      case 0x69b1fb:
        R.push(0x3); // 69b1fb: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69b1fd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69b202: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b205: test eax, eax
        if (!R.zf) { pc = 0x69b2cd; continue; } // 69b207: jne 0x69b2cd
        pc = 0x69b20d; continue;
      case 0x69b20d:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 69b20d: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b213: test eax, eax
        if (R.zf) { pc = 0x69b22f; continue; } // 69b215: je 0x69b22f
        pc = 0x69b217; continue;
      case 0x69b217:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 69b217: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69b21a: test ecx, ecx
        if (R.zf) { pc = 0x69b22f; continue; } // 69b21c: je 0x69b22f
        pc = 0x69b21e; continue;
      case 0x69b21e:
        R.push(0x5); // 69b21e: push 5
        R.push(0x0); // 69b220: push 0
        R.push((R.esi >>> 0)); // 69b222: push esi
        R.push((R.eax >>> 0)); // 69b223: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 69b224: mov ecx, edi
        R.call(0x69d1b0, { n: 4, thisEcx: false, calleeClean: true }); // 69b226: call 0x69d1b0
        R.ebp = ((R.eax >>> 0)) | 0; // 69b22b: mov ebp, eax
        pc = 0x69b231; continue; // 69b22d: jmp 0x69b231
      case 0x69b22f:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 69b22f: xor ebp, ebp
        pc = 0x69b231; continue;
      case 0x69b231:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 69b231: mov eax, dword ptr [esi + 0xcf]
        R.ecx = ((R.edi >>> 0)) | 0; // 69b237: mov ecx, edi
        R.push((R.eax >>> 0)); // 69b239: push eax
        R.push((R.esi >>> 0)); // 69b23a: push esi
        R.call(0x69c540, { n: 2, thisEcx: true, calleeClean: true }); // 69b23b: call 0x69c540
        R.eax = (R.add((R.eax >>> 0), 0x1c2, 32)) | 0; // 69b240: add eax, 0x1c2
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 69b245: cmp ebp, eax
        if (R.cLE) { pc = 0x69b2cd; continue; } // 69b247: jle 0x69b2cd
        pc = 0x69b24d; continue;
      case 0x69b24d:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69b24d: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69b24f: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69b252: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69b255: mov eax, dword ptr [edi]
        R.ecx = (((R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 69b257: movsx ecx, word ptr [edx + eax + 6]
        R.ebp = (((R.edx + R.eax + 0x6) | 0)) | 0; // 69b25c: lea ebp, [edx + eax + 6]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 69b260: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 69b264: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.9; // 69b268: fmul qword ptr [0x9689d8]
        R.ftol(); // 69b26e: call 0x945640
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69b273: mov word ptr [ebp], ax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69b277: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69b279: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69b27b: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69b27e: lea eax, [eax + edx*8]
        R.sub(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x1, 16); // 69b281: cmp word ptr [eax + ecx + 6], 1
        R.eax = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 69b287: lea eax, [eax + ecx + 6]
        if (!R.cL) { pc = 0x69b292; continue; } // 69b28b: jge 0x69b292
        pc = 0x69b28d; continue;
      case 0x69b28d:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 69b28d: mov word ptr [eax], 1
        pc = 0x69b292; continue;
      case 0x69b292:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69b292: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69b294: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69b296: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69b299: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.eax + R.ecx + 0x1c) | 0) >>> 0)) | 0; // 69b29c: mov edx, dword ptr [eax + ecx + 0x1c]
        R.push((R.edx >>> 0)); // 69b2a0: push edx
        R.eax = (R.m.u32(((R.eax + R.ecx + 0x18) | 0) >>> 0)) | 0; // 69b2a1: mov eax, dword ptr [eax + ecx + 0x18]
        R.ecx = (0xae2c90) | 0; // 69b2a5: mov ecx, 0xae2c90
        R.push((R.eax >>> 0)); // 69b2aa: push eax
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 69b2ab: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x1e, 32); // 69b2b0: cmp eax, 0x1e
        if (R.cLE) { pc = 0x69b339; continue; } // 69b2b3: jle 0x69b339
        pc = 0x69b2b9; continue;
      case 0x69b2b9:
        R.push(0x1); // 69b2b9: push 1
        R.push((R.esi >>> 0)); // 69b2bb: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 69b2bc: mov ecx, edi
        R.call(0x6a0e70, { n: 2, thisEcx: true, calleeClean: true }); // 69b2be: call 0x6a0e70
        R.edi = (R.pop()) | 0; // 69b2c3: pop edi
        R.esi = (R.pop()) | 0; // 69b2c4: pop esi
        R.ebp = (R.pop()) | 0; // 69b2c5: pop ebp
        R.ebx = (R.pop()) | 0; // 69b2c6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69b2c7: add esp, 8
        return R.ret(2); // 69b2ca: ret 8
      case 0x69b2cd:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 69b2cd: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b2d3: test eax, eax
        if (R.zf) { pc = 0x69b2fc; continue; } // 69b2d5: je 0x69b2fc
        pc = 0x69b2d7; continue;
      case 0x69b2d7:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 69b2d7: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b2da: test eax, eax
        if (R.zf) { pc = 0x69b2fc; continue; } // 69b2dc: je 0x69b2fc
        pc = 0x69b2de; continue;
      case 0x69b2de:
        R.m.w16(((R.eax + 0xa) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0xa) | 0) >>> 0), 0xff06, 16)); // 69b2de: add word ptr [eax + 0xa], 0xff06
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 69b2e4: mov ecx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 69b2ea: mov eax, dword ptr [ecx + 0x69]
        R.ecx = (0x1) | 0; // 69b2ed: mov ecx, 1
        R.sub(R.m.u16(((R.eax + 0xa) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 69b2f2: cmp word ptr [eax + 0xa], cx
        if (!R.cL) { pc = 0x69b2fc; continue; } // 69b2f6: jge 0x69b2fc
        pc = 0x69b2f8; continue;
      case 0x69b2f8:
        R.m.w16(((R.eax + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 69b2f8: mov word ptr [eax + 0xa], cx
        pc = 0x69b2fc; continue;
      case 0x69b2fc:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69b2fc: mov eax, dword ptr [esi]
        R.ecx = ((R.edi >>> 0)) | 0; // 69b2fe: mov ecx, edi
        R.push((R.eax >>> 0)); // 69b300: push eax
        R.m.w32(((R.esp + 0x16) | 0) >>> 0, (R.eax >>> 0)); // 69b301: mov dword ptr [esp + 0x16], eax
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x1); // 69b305: mov byte ptr [esp + 0x14], 1
        R.call(0x69b350, { n: 1, thisEcx: true, calleeClean: true }); // 69b30a: call 0x69b350
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 69b30f: mov ecx, dword ptr [edi + 4]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 69b312: lea edx, [esp + 0x10]
        R.push(0x6); // 69b316: push 6
        R.push((R.edx >>> 0)); // 69b318: push edx
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 69b319: mov byte ptr [esp + 0x19], al
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 69b31d: call 0x68d0d0
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69b322: mov esi, dword ptr [esi]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69b324: mov edx, dword ptr [edi]
        R.eax = (((R.esi + R.esi * 8) | 0)) | 0; // 69b326: lea eax, [esi + esi*8]
        R.ecx = (((R.esi + R.eax * 8) | 0)) | 0; // 69b329: lea ecx, [esi + eax*8]
        R.eax = (((R.ecx + R.edx + 0x2) | 0)) | 0; // 69b32c: lea eax, [ecx + edx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69b330: mov cl, byte ptr [ecx + edx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 69b334: or cl, 2
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 69b337: mov byte ptr [eax], cl
        pc = 0x69b339; continue;
      case 0x69b339:
        R.edi = (R.pop()) | 0; // 69b339: pop edi
        R.esi = (R.pop()) | 0; // 69b33a: pop esi
        R.ebp = (R.pop()) | 0; // 69b33b: pop ebp
        R.ebx = (R.pop()) | 0; // 69b33c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69b33d: add esp, 8
        return R.ret(2); // 69b340: ret 8
      default: throw new Error(`f_69aba0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
