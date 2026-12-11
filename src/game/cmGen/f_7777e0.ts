// 0x7777e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54c5b0=2tc, 54c8e0=2tc, 5abb10=2tc, 7775c0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7777e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7777e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7777e0:
        R.push(0xffffffff); // 7777e0: push -1
        R.push(0x95df98); // 7777e2: push 0x95df98
        R.eax = (0) | 0; // 7777e7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7777ed: push eax
        /* fs */ // 7777ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x30, 32)) | 0; // 7777f5: sub esp, 0x30
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7777f8: mov eax, dword ptr [0xae2350]
        R.push((R.ebx >>> 0)); // 7777fd: push ebx
        R.push((R.ebp >>> 0)); // 7777fe: push ebp
        R.ebp = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7777ff: mov ebp, dword ptr [0xae235c]
        R.push((R.esi >>> 0)); // 777805: push esi
        R.esi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 777806: mov esi, dword ptr [esp + 0x4c]
        R.push((R.edi >>> 0)); // 77780a: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 77780b: mov edi, ecx
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 77780d: lea ecx, [eax + eax]
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 777810: lea edx, [esp + 0x30]
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 777814: sub ebp, ecx
        R.push(0x1); // 777816: push 1
        R.push((R.edx >>> 0)); // 777818: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 777819: mov ecx, esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebp >>> 0)); // 77781b: mov dword ptr [esp + 0x2c], ebp
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 77781f: call 0x54c8e0
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 777824: lea eax, [esp + 0x38]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 777828: xor ebx, ebx
        R.push(0x1); // 77782a: push 1
        R.push((R.eax >>> 0)); // 77782c: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 77782d: mov ecx, esi
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebx >>> 0)); // 77782f: mov dword ptr [esp + 0x50], ebx
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 777833: call 0x54c5b0
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 777838: mov eax, dword ptr [edi + 0x24]
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, 0x1); // 77783b: mov byte ptr [esp + 0x48], 1
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 777840: cmp eax, ebx
        if (!R.zf) { pc = 0x77789b; continue; } // 777842: jne 0x77789b
        pc = 0x777844; continue;
      case 0x777844:
        R.push((R.esi >>> 0)); // 777844: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 777845: mov ecx, edi
        R.call(0x7775c0, { n: 1, thisEcx: true, calleeClean: true }); // 777847: call 0x7775c0
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 77784c: lea ecx, [esp + 0x28]
        R.push(0x1); // 777850: push 1
        R.push((R.ecx >>> 0)); // 777852: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 777853: mov ecx, esi
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 777855: call 0x54c8e0
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 77785a: lea edx, [esp + 0x28]
        R.ecx = ((R.edi >>> 0)) | 0; // 77785e: mov ecx, edi
        R.push((R.edx >>> 0)); // 777860: push edx
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, 0x2); // 777861: mov byte ptr [esp + 0x4c], 2
        R.call(0x7775c0, { n: 1, thisEcx: true, calleeClean: true }); // 777866: call 0x7775c0
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 77786b: lea eax, [esp + 0x1c]
        R.push(0x2); // 77786f: push 2
        R.push((R.eax >>> 0)); // 777871: push eax
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 777872: lea ecx, [esp + 0x30]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 777876: call 0x54c5b0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 77787b: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 77787f: push eax
        R.push((R.ecx >>> 0)); // 777880: push ecx
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 777881: lea ecx, [esp + 0x30]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 777885: call 0x417c10
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 77788a: lea edx, [esp + 0x28]
        R.ecx = ((R.edi >>> 0)) | 0; // 77788e: mov ecx, edi
        R.push((R.edx >>> 0)); // 777890: push edx
        R.call(0x7775c0, { n: 1, thisEcx: true, calleeClean: true }); // 777891: call 0x7775c0
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, 0x1); // 777896: mov byte ptr [esp + 0x48], 1
        pc = 0x77789b; continue;
      case 0x77789b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 77789b: xor eax, eax
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 77789d: cmp ebp, ebx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 77789f: mov dword ptr [esp + 0x28], eax
        if (R.cLE) { pc = 0x77798f; continue; } // 7778a3: jle 0x77798f
        pc = 0x7778a9; continue;
      case 0x7778a9:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 7778a9: mov dword ptr [esp + 0x1c], ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 7778ad: mov dword ptr [esp + 0x14], ebx
        pc = 0x7778b1; continue;
      case 0x7778b1:
        R.ecx = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 7778b1: mov ecx, dword ptr [edi + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7778b4: mov al, byte ptr [ecx + eax]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7778b7: cmp al, 1
        if (R.zf) { pc = 0x7778c3; continue; } // 7778b9: je 0x7778c3
        pc = 0x7778bb; continue;
      case 0x7778bb:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7778bb: cmp al, 2
        if (!R.zf) { pc = 0x777965; continue; } // 7778bd: jne 0x777965
        pc = 0x7778c3; continue;
      case 0x7778c3:
        R.eax = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 7778c3: mov eax, dword ptr [edi + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7778c6: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7778ca: add eax, ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7778cc: xor dl, dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 7778ce: mov byte ptr [esp + 0x13], 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7778d3: mov bl, byte ptr [eax + 5]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7778d6: test bl, bl
        if (R.cLE) { pc = 0x777965; continue; } // 7778d8: jle 0x777965
        pc = 0x7778de; continue;
      case 0x7778de:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7778de: mov esi, dword ptr [eax]
        pc = 0x7778e0; continue;
      case 0x7778e0:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7778e0: movsx eax, dl
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7778e3: mov bp, word ptr [esp + 0x32]
        R.ecx = (((R.esi + R.eax * 8) | 0)) | 0; // 7778e8: lea ecx, [esi + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7778eb: add eax, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7778ed: mov cx, word ptr [eax + 2]
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 7778f1: cmp bp, cx
        if (!R.cBE) { pc = 0x777937; continue; } // 7778f4: ja 0x777937
        pc = 0x7778f6; continue;
      case 0x7778f6:
        if (R.cf) { pc = 0x777909; continue; } // 7778f6: jb 0x777909
        pc = 0x7778f8; continue;
      case 0x7778f8:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7778f8: mov bp, word ptr [esp + 0x30]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7778fd: xor ecx, ecx
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 7778ff: cmp bp, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 777902: setg cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 777905: test ecx, ecx
        if (!R.zf) { pc = 0x777937; continue; } // 777907: jne 0x777937
        pc = 0x777909; continue;
      case 0x777909:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 777909: mov cx, word ptr [eax + 2]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x3a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77790d: mov bp, word ptr [esp + 0x3a]
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 777912: cmp bp, cx
        if (R.cf) { pc = 0x77793d; continue; } // 777915: jb 0x77793d
        pc = 0x777917; continue;
      case 0x777917:
        if (!R.cBE) { pc = 0x77792a; continue; } // 777917: ja 0x77792a
        pc = 0x777919; continue;
      case 0x777919:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 777919: mov bp, word ptr [esp + 0x38]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 77791e: xor ecx, ecx
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 777920: cmp bp, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 777923: setl cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 777926: test ecx, ecx
        if (!R.zf) { pc = 0x77793d; continue; } // 777928: jne 0x77793d
        pc = 0x77792a; continue;
      case 0x77792a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77792a: mov al, byte ptr [eax + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77792d: mov cl, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 777931: add cl, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 777933: mov byte ptr [esp + 0x13], cl
        pc = 0x777937; continue;
      case 0x777937:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 777937: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 777939: cmp dl, bl
        if (R.cL) { pc = 0x7778e0; continue; } // 77793b: jl 0x7778e0
        pc = 0x77793d; continue;
      case 0x77793d:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x2, 8); // 77793d: cmp byte ptr [esp + 0x13], 2
        if (R.cLE) { pc = 0x777961; continue; } // 777942: jle 0x777961
        pc = 0x777944; continue;
      case 0x777944:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 777944: mov edx, dword ptr [0xae23b4]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 77794a: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 77794e: mov ecx, dword ptr [esp + 0x50]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 777952: add eax, edx
        R.push((R.ecx >>> 0)); // 777954: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 777955: mov ecx, dword ptr [0xae2a58]
        R.push((R.eax >>> 0)); // 77795b: push eax
        R.call(0x5abb10, { n: 2, thisEcx: true, calleeClean: true }); // 77795c: call 0x5abb10
        pc = 0x777961; continue;
      case 0x777961:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 777961: mov ebp, dword ptr [esp + 0x24]
        pc = 0x777965; continue;
      case 0x777965:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 777965: mov eax, dword ptr [esp + 0x28]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 777969: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 77796d: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 777971: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x6, 32)) | 0; // 777972: add esi, 6
        R.edx = (R.add((R.edx >>> 0), 0x245, 32)) | 0; // 777975: add edx, 0x245
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 77797b: cmp eax, ebp
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 77797d: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 777981: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 777985: mov dword ptr [esp + 0x1c], edx
        if (R.cL) { pc = 0x7778b1; continue; } // 777989: jl 0x7778b1
        pc = 0x77798f; continue;
      case 0x77798f:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 77798f: mov ecx, dword ptr [esp + 0x40]
        R.edi = (R.pop()) | 0; // 777993: pop edi
        R.esi = (R.pop()) | 0; // 777994: pop esi
        R.ebp = (R.pop()) | 0; // 777995: pop ebp
        R.ebx = (R.pop()) | 0; // 777996: pop ebx
        /* fs */ // 777997: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 77799e: add esp, 0x3c
        return R.ret(1); // 7779a1: ret 4
      default: throw new Error(`f_7777e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
