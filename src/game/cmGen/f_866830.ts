// 0x866830 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 54cdb0=2tc, 5b7d20=1, 85fc50=7tc, 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_866830(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x866830;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x866830:
        R.push(0xffffffff); // 866830: push -1
        R.push(0x962ab0); // 866832: push 0x962ab0
        R.eax = (0) | 0; // 866837: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 86683d: push eax
        /* fs */ // 86683e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x64, 32)) | 0; // 866845: sub esp, 0x64
        R.push((R.ebx >>> 0)); // 866848: push ebx
        R.push((R.ebp >>> 0)); // 866849: push ebp
        R.push((R.esi >>> 0)); // 86684a: push esi
        R.push((R.edi >>> 0)); // 86684b: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 86684c: mov edi, ecx
        R.ecx = (((R.esp + 0x49) | 0)) | 0; // 86684e: lea ecx, [esp + 0x49]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 866852: call 0x54a110
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 866857: xor ebx, ebx
        R.ecx = (((R.esp + 0x51) | 0)) | 0; // 866859: lea ecx, [esp + 0x51]
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, (R.ebx >>> 0)); // 86685d: mov dword ptr [esp + 0x7c], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 866861: call 0x54a110
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 866866: or eax, 0xffffffff
        R.m.w8(((R.esp + 0x6d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 866869: mov byte ptr [esp + 0x6d], bl
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 86686d: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x6e) | 0) >>> 0, (R.eax >>> 0)); // 866871: mov dword ptr [esp + 0x6e], eax
        R.m.w16(((R.esp + 0x5f) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 866875: mov word ptr [esp + 0x5f], bx
        R.m.w8(((R.esp + 0x72) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 86687a: mov byte ptr [esp + 0x72], bl
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 86687e: mov dword ptr [esp + 0x64], ebx
        R.m.w32(((R.esp + 0x69) | 0) >>> 0, (R.ebx >>> 0)); // 866882: mov dword ptr [esp + 0x69], ebx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 866886: mov dword ptr [esp + 0x2c], ebx
        R.esi = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 86688a: mov esi, dword ptr [esp + 0x88]
        R.ebp = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 866891: mov ebp, dword ptr [esp + 0x84]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 866898: cmp esi, ebx
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, 0x1); // 86689a: mov dword ptr [esp + 0x7c], 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x3f800000); // 8668a2: mov dword ptr [esp + 0x14], 0x3f800000
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xff); // 8668aa: mov byte ptr [esp + 0x13], 0xff
        if (R.zf) { pc = 0x8669c3; continue; } // 8668af: je 0x8669c3
        pc = 0x8668b5; continue;
      case 0x8668b5:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8668b5: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8668b8: mov edx, dword ptr [esi + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8668bb: mov eax, dword ptr [esi]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 8668bd: mov dword ptr [esp + 0x28], ecx
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 8668c1: mov ecx, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 8668c4: mov dword ptr [esp + 0x2c], edx
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 8668c8: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 8668cb: mov dword ptr [esp + 0x24], eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8668cf: mov eax, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 8668d2: mov dword ptr [esp + 0x34], ecx
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 8668d6: mov ecx, dword ptr [esi + 0x1c]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 8668d9: mov dword ptr [esp + 0x38], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8668dd: mov dl, byte ptr [esi + 0x20]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 8668e0: mov dword ptr [esp + 0x30], eax
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 8668e4: mov eax, dword ptr [esi + 0x18]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 8668e7: mov dword ptr [esp + 0x40], ecx
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8668eb: mov byte ptr [esp + 0x44], dl
        R.ecx = (((R.esi + 0x25) | 0)) | 0; // 8668ef: lea ecx, [esi + 0x25]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 8668f2: mov dword ptr [esp + 0x3c], eax
        R.eax = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 8668f6: mov eax, dword ptr [esi + 0x21]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 8668f9: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 8668fd: push ecx
        R.push((R.edx >>> 0)); // 8668fe: push edx
        R.ecx = (((R.esp + 0x51) | 0)) | 0; // 8668ff: lea ecx, [esp + 0x51]
        R.m.w32(((R.esp + 0x4d) | 0) >>> 0, (R.eax >>> 0)); // 866903: mov dword ptr [esp + 0x4d], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 866907: call 0x417c10
        R.eax = (((R.esi + 0x2d) | 0)) | 0; // 86690c: lea eax, [esi + 0x2d]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 86690f: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 866913: push eax
        R.push((R.ecx >>> 0)); // 866914: push ecx
        R.ecx = (((R.esp + 0x59) | 0)) | 0; // 866915: lea ecx, [esp + 0x59]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 866919: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86691e: mov al, byte ptr [esi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866921: mov cl, byte ptr [esp + 0x59]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 866925: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 866927: shl dl, 2
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 86692a: sar dl, 2
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 86692d: xor dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 86692f: and dl, 0x3f
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 866932: xor cl, dl
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 866934: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 866936: shl dl, 1
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 866938: sar dl, 1
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 86693a: xor dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 86693c: and dl, 0x40
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 86693f: xor cl, dl
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 866941: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 866943: xor dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866945: mov cl, byte ptr [esi + 0x3a]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 866948: and dl, 0x7f
        R.m.w8(((R.esp + 0x5e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 86694b: mov byte ptr [esp + 0x5e], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86694f: mov cl, byte ptr [esi + 0x3e]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 866952: xor dl, al
        R.eax = (R.m.u32(((R.esi + 0x36) | 0) >>> 0)) | 0; // 866954: mov eax, dword ptr [esi + 0x36]
        R.m.w8(((R.esp + 0x59) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 866957: mov byte ptr [esp + 0x59], dl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86695b: mov dx, word ptr [esi + 0x3b]
        R.m.w32(((R.esp + 0x5a) | 0) >>> 0, (R.eax >>> 0)); // 86695f: mov dword ptr [esp + 0x5a], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866963: mov al, byte ptr [esi + 0x3d]
        R.m.w16(((R.esp + 0x5f) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 866966: mov word ptr [esp + 0x5f], dx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86696b: mov dl, byte ptr [esi + 0x3f]
        R.m.w8(((R.esp + 0x61) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 86696e: mov byte ptr [esp + 0x61], al
        R.eax = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 866972: mov eax, dword ptr [esi + 0x40]
        R.m.w8(((R.esp + 0x62) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 866975: mov byte ptr [esp + 0x62], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866979: mov cl, byte ptr [esi + 0x44]
        R.m.w8(((R.esp + 0x63) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 86697c: mov byte ptr [esp + 0x63], dl
        R.edx = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 866980: mov edx, dword ptr [esi + 0x45]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 866983: mov dword ptr [esp + 0x64], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866987: mov al, byte ptr [esi + 0x49]
        R.m.w8(((R.esp + 0x68) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 86698a: mov byte ptr [esp + 0x68], cl
        R.ecx = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 86698e: mov ecx, dword ptr [esi + 0x4a]
        R.m.w32(((R.esp + 0x69) | 0) >>> 0, (R.edx >>> 0)); // 866991: mov dword ptr [esp + 0x69], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866995: mov dl, byte ptr [esi + 0x4e]
        R.m.w8(((R.esp + 0x6d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 866998: mov byte ptr [esp + 0x6d], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86699c: mov al, byte ptr [esi + 0x4f]
        R.m.w32(((R.esp + 0x6e) | 0) >>> 0, (R.ecx >>> 0)); // 86699f: mov dword ptr [esp + 0x6e], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8669a3: mov cl, byte ptr [esp + 0x73]
        R.m.w8(((R.esp + 0x72) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8669a7: mov byte ptr [esp + 0x72], dl
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8669ab: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8669ad: xor dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8669af: and dl, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8669b2: xor cl, dl
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8669b4: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8669b6: xor dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8669b8: and dl, 0xf
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8669bb: xor dl, al
        R.m.w8(((R.esp + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8669bd: mov byte ptr [esp + 0x73], dl
        pc = 0x8669ea; continue; // 8669c1: jmp 0x8669ea
      case 0x8669c3:
        R.push((R.ebx >>> 0)); // 8669c3: push ebx
        R.push((R.ebx >>> 0)); // 8669c4: push ebx
        R.push(0xb); // 8669c5: push 0xb
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8669c7: mov edx, dword ptr [0xae23b4]
        R.push((R.eax >>> 0)); // 8669cd: push eax
        R.push((R.eax >>> 0)); // 8669ce: push eax
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8669cf: mov eax, dword ptr [edi + 4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8669d2: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8669d4: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8669d7: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8669da: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8669dc: lea eax, [edx + ecx*4]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 8669df: lea ecx, [esp + 0x38]
        R.push((R.eax >>> 0)); // 8669e3: push eax
        R.push((R.ebp >>> 0)); // 8669e4: push ebp
        R.call(0x85fc50, { n: 7, thisEcx: true, calleeClean: true }); // 8669e5: call 0x85fc50
        pc = 0x8669ea; continue;
      case 0x8669ea:
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 8669ea: mov ecx, dword ptr [0xae2c94]
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 8669f0: mov edx, dword ptr [0xae2c90]
        R.push((R.ecx >>> 0)); // 8669f6: push ecx
        R.push((R.edx >>> 0)); // 8669f7: push edx
        R.ecx = (((R.edi + 0x2d) | 0)) | 0; // 8669f8: lea ecx, [edi + 0x2d]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 8669fb: call 0x54cdb0
        R.ebx = ((R.eax >>> 0)) | 0; // 866a00: mov ebx, eax
        R.sub(((R.ebx >>> 0) & 0xffff), 0x7, 16); // 866a02: cmp bx, 7
        if (!R.cL) { pc = 0x866a0f; continue; } // 866a06: jge 0x866a0f
        pc = 0x866a08; continue;
      case 0x866a08:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 866a08: xor eax, eax
        pc = 0x866eb7; continue; // 866a0a: jmp 0x866eb7
      case 0x866a0f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866a0f: mov al, byte ptr [ebp + 0x18]
        R.fpush(R.m.s32(((R.edi + 0xc) | 0) >>> 0)); // 866a12: fild dword ptr [edi + 0xc]
        R.m.w8(((R.esp + 0x88) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 866a15: mov byte ptr [esp + 0x88], al
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 866a1c: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 866a1f: test eax, eax
        R.m.wf32(((R.esp + 0x84) | 0) >>> 0, R.st[0]); // 866a21: fst dword ptr [esp + 0x84]
        if (R.zf) { pc = 0x866b45; continue; } // 866a28: je 0x866b45
        pc = 0x866a2e; continue;
      case 0x866a2e:
        R.push((R.eax >>> 0)); // 866a2e: push eax
        R.fpop(); // 866a2f: fstp st(0)
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 866a31: call 0x5b7d20
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 866a36: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 866a39: test al, 1
        if (R.zf) { pc = 0x866a6f; continue; } // 866a3b: je 0x866a6f
        pc = 0x866a3d; continue;
      case 0x866a3d:
        R.ecx = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 866a3d: mov ecx, dword ptr [edi + 0x18]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 866a40: cmp ecx, -1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 866a43: mov dword ptr [esp + 0x1c], ecx
        if (R.cLE) { pc = 0x866a61; continue; } // 866a47: jle 0x866a61
        pc = 0x866a49; continue;
      case 0x866a49:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 866a49: fild dword ptr [esp + 0x1c]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x21); // 866a4d: mov byte ptr [esp + 0x13], 0x21
        R.st[0] = R.st[0] * 0.8; // 866a52: fmul qword ptr [0x9689b0]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x84) | 0)); // 866a58: fadd dword ptr [esp + 0x84]
        pc = 0x866a76; continue; // 866a5f: jmp 0x866a76
      case 0x866a61:
        R.fpush(R.f32(((R.esp + 0x84) | 0))); // 866a61: fld dword ptr [esp + 0x84]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x21); // 866a68: mov byte ptr [esp + 0x13], 0x21
        pc = 0x866a76; continue; // 866a6d: jmp 0x866a76
      case 0x866a6f:
        R.fpush(R.f32(((R.esp + 0x84) | 0))); // 866a6f: fld dword ptr [esp + 0x84]
        pc = 0x866a76; continue;
      case 0x866a76:
        R.logic(((R.eax >>> 0) & 0xff) & 0x6, 8); // 866a76: test al, 6
        if (R.zf) { pc = 0x866abb; continue; } // 866a78: je 0x866abb
        pc = 0x866a7a; continue;
      case 0x866a7a:
        R.ecx = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 866a7a: mov ecx, dword ptr [edi + 0x10]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 866a7d: cmp ecx, -1
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.ecx >>> 0)); // 866a80: mov dword ptr [esp + 0x84], ecx
        if (R.cLE) { pc = 0x866a98; continue; } // 866a87: jle 0x866a98
        pc = 0x866a89; continue;
      case 0x866a89:
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 866a89: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] * 0.3; // 866a90: fmul qword ptr [0x968e80]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 866a96: faddp st(1)
        pc = 0x866a98; continue;
      case 0x866a98:
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 866a98: mov ecx, dword ptr [edi + 0x14]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 866a9b: cmp ecx, -1
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.ecx >>> 0)); // 866a9e: mov dword ptr [esp + 0x84], ecx
        if (R.cLE) { pc = 0x866ab6; continue; } // 866aa5: jle 0x866ab6
        pc = 0x866aa7; continue;
      case 0x866aa7:
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 866aa7: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] * 0.2; // 866aae: fmul qword ptr [0x968918]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 866ab4: faddp st(1)
        pc = 0x866ab6; continue;
      case 0x866ab6:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1f); // 866ab6: mov byte ptr [esp + 0x13], 0x1f
        pc = 0x866abb; continue;
      case 0x866abb:
        R.logic(((R.eax >>> 0) & 0xff) & 0x38, 8); // 866abb: test al, 0x38
        if (R.zf) { pc = 0x866b00; continue; } // 866abd: je 0x866b00
        pc = 0x866abf; continue;
      case 0x866abf:
        R.ecx = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 866abf: mov ecx, dword ptr [edi + 0x10]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 866ac2: cmp ecx, -1
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.ecx >>> 0)); // 866ac5: mov dword ptr [esp + 0x84], ecx
        if (R.cLE) { pc = 0x866add; continue; } // 866acc: jle 0x866add
        pc = 0x866ace; continue;
      case 0x866ace:
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 866ace: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] * 0.4; // 866ad5: fmul qword ptr [0x968e00]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 866adb: faddp st(1)
        pc = 0x866add; continue;
      case 0x866add:
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 866add: mov ecx, dword ptr [edi + 0x14]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 866ae0: cmp ecx, -1
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.ecx >>> 0)); // 866ae3: mov dword ptr [esp + 0x84], ecx
        if (R.cLE) { pc = 0x866afb; continue; } // 866aea: jle 0x866afb
        pc = 0x866aec; continue;
      case 0x866aec:
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 866aec: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] * 0.7; // 866af3: fmul qword ptr [0x968e40]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 866af9: faddp st(1)
        pc = 0x866afb; continue;
      case 0x866afb:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1d); // 866afb: mov byte ptr [esp + 0x13], 0x1d
        pc = 0x866b00; continue;
      case 0x866b00:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 866b00: test al, 0x40
        if (R.zf) { pc = 0x866b45; continue; } // 866b02: je 0x866b45
        pc = 0x866b04; continue;
      case 0x866b04:
        R.eax = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 866b04: mov eax, dword ptr [edi + 0x10]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 866b07: cmp eax, -1
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 866b0a: mov dword ptr [esp + 0x84], eax
        if (R.cLE) { pc = 0x866b22; continue; } // 866b11: jle 0x866b22
        pc = 0x866b13; continue;
      case 0x866b13:
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 866b13: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] * 0.8; // 866b1a: fmul qword ptr [0x9689b0]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 866b20: faddp st(1)
        pc = 0x866b22; continue;
      case 0x866b22:
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 866b22: mov eax, dword ptr [edi + 0x14]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 866b25: cmp eax, -1
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 866b28: mov dword ptr [esp + 0x84], eax
        if (R.cLE) { pc = 0x866b40; continue; } // 866b2f: jle 0x866b40
        pc = 0x866b31; continue;
      case 0x866b31:
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 866b31: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] * 0.5; // 866b38: fmul qword ptr [0x968968]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 866b3e: faddp st(1)
        pc = 0x866b40; continue;
      case 0x866b40:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1c); // 866b40: mov byte ptr [esp + 0x13], 0x1c
        pc = 0x866b45; continue;
      case 0x866b45:
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 866b45: mov ecx, dword ptr [edi + 8]
        R.ebp = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 866b48: mov ebp, dword ptr [ebp + 0x61]
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 866b4b: movsx edx, bx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 866b4e: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.edx >>> 0)); // 866b52: mov dword ptr [esp + 0x84], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 866b59: fild dword ptr [esp + 0x18]
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 866b5d: fild dword ptr [esp + 0x84]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 866b64: test ebp, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 866b66: mov dword ptr [esp + 0x1c], ebp
        R.st[0] = R.st[0] * 0.2222222238779068; // 866b6a: fmul dword ptr [0x96ff84]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 866b70: fdivp st(1)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 866b72: faddp st(1)
        R.m.wf32(((R.esp + 0x84) | 0) >>> 0, R.st[0]); // 866b74: fst dword ptr [esp + 0x84]
        if (R.zf) { pc = 0x866bc8; continue; } // 866b7b: je 0x866bc8
        pc = 0x866b7d; continue;
      case 0x866b7d:
        R.eax = ((R.ebp >>> 0)) | 0; // 866b7d: mov eax, ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 866b7f: mov ax, word ptr [eax + 0xd]
        R.sub(((R.eax >>> 0) & 0xffff), 0xfa0, 16); // 866b83: cmp ax, 0xfa0
        if (R.cLE) { pc = 0x866bc8; continue; } // 866b87: jle 0x866bc8
        pc = 0x866b89; continue;
      case 0x866b89:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 866b89: movsx ecx, ax
        R.fpop(); // 866b8c: fstp st(0)
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 866b8e: fild dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 866b92: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 866b96: fild dword ptr [esp + 0x18]
        R.fpush(2.0); // 866b9a: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 866ba0: call 0x945ff0
        R.st[0] = R.st[0] * 0.01; // 866ba5: fmul qword ptr [0x967898]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 866bab: fcompp 
        R.fpush(R.f32(((R.esp + 0x84) | 0))); // 866bad: fld dword ptr [esp + 0x84]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 866bb4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 866bb6: test ah, 0x41
        if (!R.zf) { pc = 0x866bc8; continue; } // 866bb9: jne 0x866bc8
        pc = 0x866bbb; continue;
      case 0x866bbb:
        R.st[0] = R.st[0] * 0.5; // 866bbb: fmul dword ptr [0x968f18]
        R.m.wf32(((R.esp + 0x84) | 0) >>> 0, R.st[0]); // 866bc1: fst dword ptr [esp + 0x84]
        pc = 0x866bc8; continue;
      case 0x866bc8:
        R.edx = (((R.edi + 0x1c) | 0)) | 0; // 866bc8: lea edx, [edi + 0x1c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 866bcb: xor ebp, ebp
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.edx >>> 0)); // 866bcd: mov dword ptr [esp + 0x84], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x5); // 866bd4: mov dword ptr [esp + 0x18], 5
        R.ebx = (0xf4240) | 0; // 866bdc: mov ebx, 0xf4240
        R.edx = (0x4c4b40) | 0; // 866be1: mov edx, 0x4c4b40
        pc = 0x866be6; continue;
      case 0x866be6:
        R.eax = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 866be6: mov eax, dword ptr [esp + 0x84]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 866bed: cmp byte ptr [eax], 0
        if (R.cLE) { pc = 0x866d8c; continue; } // 866bf0: jle 0x866d8c
        pc = 0x866bf6; continue;
      case 0x866bf6:
        R.sub((R.ebp >>> 0), 0x4, 32); // 866bf6: cmp ebp, 4
        if (!R.cBE) { pc = 0x866d8c; continue; } // 866bf9: ja 0x866d8c
        pc = 0x866bff; continue;
      case 0x866bff:
        pc = [0x866c06, 0x866c52, 0x866d17, 0x866d29, 0x866d86][R.ebp >>> 0]; continue; // 866bff: jmp dword ptr [ebp*4 + 0x866ecc]
      case 0x866c06:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866c06: mov al, byte ptr [esi + 0x1d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 866c09: test al, al
        if (R.cLE) { pc = 0x866cf3; continue; } // 866c0b: jle 0x866cf3
        pc = 0x866c11; continue;
      case 0x866c11:
        R.eax = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 866c11: mov eax, dword ptr [esi + 0x21]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 866c14: cmp eax, ebx
        if (!R.cL) { pc = 0x866c26; continue; } // 866c16: jge 0x866c26
        pc = 0x866c18; continue;
      case 0x866c18:
        R.ecx = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 866c18: mov ecx, dword ptr [edi + 0x21]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 866c1b: cmp ecx, ebx
        if (!R.cL) { pc = 0x866c26; continue; } // 866c1d: jge 0x866c26
        pc = 0x866c1f; continue;
      case 0x866c1f:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 866c1f: cmp eax, ecx
        pc = 0x866d44; continue; // 866c21: jmp 0x866d44
      case 0x866c26:
        R.ecx = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 866c26: mov ecx, dword ptr [edi + 0x21]
        R.sub((R.ecx >>> 0), 0x7270e0, 32); // 866c29: cmp ecx, 0x7270e0
        if (!R.cL) { pc = 0x866c3f; continue; } // 866c2f: jge 0x866c3f
        pc = 0x866c31; continue;
      case 0x866c31:
        R.sub((R.eax >>> 0), 0x7270e0, 32); // 866c31: cmp eax, 0x7270e0
        if (!R.cL) { pc = 0x866c3f; continue; } // 866c36: jge 0x866c3f
        pc = 0x866c38; continue;
      case 0x866c38:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 866c38: cmp eax, ecx
        pc = 0x866d63; continue; // 866c3a: jmp 0x866d63
      case 0x866c3f:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 866c3f: cmp eax, ecx
        if (!R.cL) { pc = 0x866cf3; continue; } // 866c41: jge 0x866cf3
        pc = 0x866c47; continue;
      case 0x866c47:
        R.st[0] = R.st[0] * 1.149999976158142; // 866c47: fmul dword ptr [0x96d390]
        pc = 0x866d8c; continue; // 866c4d: jmp 0x866d8c
      case 0x866c52:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866c52: mov al, byte ptr [esi + 0x1d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 866c55: test al, al
        if (R.cLE) { pc = 0x866ce7; continue; } // 866c57: jle 0x866ce7
        pc = 0x866c5d; continue;
      case 0x866c5d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x88) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866c5d: mov al, byte ptr [esp + 0x88]
        R.sub(((R.eax >>> 0) & 0xff), 0x1c, 8); // 866c64: cmp al, 0x1c
        if (R.cLE) { pc = 0x866c85; continue; } // 866c66: jle 0x866c85
        pc = 0x866c68; continue;
      case 0x866c68:
        R.sub(R.m.u32(((R.edi + 0x21) | 0) >>> 0), (R.ebx >>> 0), 32); // 866c68: cmp dword ptr [edi + 0x21], ebx
        if (!R.cL) { pc = 0x866d07; continue; } // 866c6b: jge 0x866d07
        pc = 0x866c71; continue;
      case 0x866c71:
        R.sub(R.m.u32(((R.esi + 0x21) | 0) >>> 0), (R.ebx >>> 0), 32); // 866c71: cmp dword ptr [esi + 0x21], ebx
        if (!R.cL) { pc = 0x866d07; continue; } // 866c74: jge 0x866d07
        pc = 0x866c7a; continue;
      case 0x866c7a:
        R.st[0] = R.st[0] * 1.100000023841858; // 866c7a: fmul dword ptr [0x96a33c]
        pc = 0x866d8c; continue; // 866c80: jmp 0x866d8c
      case 0x866c85:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 866c85: cmp al, 0x18
        R.eax = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 866c87: mov eax, dword ptr [edi + 0x21]
        if (!R.cL) { pc = 0x866cc7; continue; } // 866c8a: jge 0x866cc7
        pc = 0x866c8c; continue;
      case 0x866c8c:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 866c8c: cmp eax, ebx
        if (!R.cL) { pc = 0x866cad; continue; } // 866c8e: jge 0x866cad
        pc = 0x866c90; continue;
      case 0x866c90:
        R.ecx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 866c90: mov ecx, dword ptr [esi + 0x21]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 866c93: cmp ecx, ebx
        if (!R.cL) { pc = 0x866cad; continue; } // 866c95: jge 0x866cad
        pc = 0x866c97; continue;
      case 0x866c97:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 866c97: cmp ecx, eax
        if (!R.cL) { pc = 0x866ca6; continue; } // 866c99: jge 0x866ca6
        pc = 0x866c9b; continue;
      case 0x866c9b:
        R.st[0] = R.st[0] * 1.9500000476837158; // 866c9b: fmul dword ptr [0x96ff80]
        pc = 0x866d8c; continue; // 866ca1: jmp 0x866d8c
      case 0x866ca6:
        R.st[0] = R.st[0] + R.st[0]; // 866ca6: fadd st(0), st(0)
        pc = 0x866d8c; continue; // 866ca8: jmp 0x866d8c
      case 0x866cad:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 866cad: cmp eax, edx
        if (!R.cL) { pc = 0x866cbc; continue; } // 866caf: jge 0x866cbc
        pc = 0x866cb1; continue;
      case 0x866cb1:
        R.ecx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 866cb1: mov ecx, dword ptr [esi + 0x21]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 866cb4: cmp ecx, edx
        if (R.cL) { pc = 0x866d61; continue; } // 866cb6: jl 0x866d61
        pc = 0x866cbc; continue;
      case 0x866cbc:
        R.st[0] = R.st[0] * 1.25; // 866cbc: fmul dword ptr [0x96b010]
        pc = 0x866d8c; continue; // 866cc2: jmp 0x866d8c
      case 0x866cc7:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 866cc7: cmp eax, ebx
        if (!R.cL) { pc = 0x866cd2; continue; } // 866cc9: jge 0x866cd2
        pc = 0x866ccb; continue;
      case 0x866ccb:
        R.ecx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 866ccb: mov ecx, dword ptr [esi + 0x21]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 866cce: cmp ecx, ebx
        if (R.cL) { pc = 0x866d42; continue; } // 866cd0: jl 0x866d42
        pc = 0x866cd2; continue;
      case 0x866cd2:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 866cd2: cmp eax, edx
        if (!R.cL) { pc = 0x866d75; continue; } // 866cd4: jge 0x866d75
        pc = 0x866cda; continue;
      case 0x866cda:
        R.ecx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 866cda: mov ecx, dword ptr [esi + 0x21]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 866cdd: cmp ecx, edx
        if (!R.cL) { pc = 0x866d75; continue; } // 866cdf: jge 0x866d75
        pc = 0x866ce5; continue;
      case 0x866ce5:
        pc = 0x866d61; continue; // 866ce5: jmp 0x866d61
      case 0x866ce7:
        R.eax = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 866ce7: mov eax, dword ptr [edi + 0x21]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 866cea: cmp eax, ebx
        if (!R.cL) { pc = 0x866cfe; continue; } // 866cec: jge 0x866cfe
        pc = 0x866cee; continue;
      case 0x866cee:
        R.sub(R.m.u32(((R.esi + 0x21) | 0) >>> 0), (R.ebx >>> 0), 32); // 866cee: cmp dword ptr [esi + 0x21], ebx
        if (!R.cL) { pc = 0x866cfe; continue; } // 866cf1: jge 0x866cfe
        pc = 0x866cf3; continue;
      case 0x866cf3:
        R.st[0] = R.st[0] * 1.2000000476837158; // 866cf3: fmul dword ptr [0x96d7bc]
        pc = 0x866d8c; continue; // 866cf9: jmp 0x866d8c
      case 0x866cfe:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 866cfe: cmp eax, edx
        if (!R.cL) { pc = 0x866d0f; continue; } // 866d00: jge 0x866d0f
        pc = 0x866d02; continue;
      case 0x866d02:
        R.sub(R.m.u32(((R.esi + 0x21) | 0) >>> 0), (R.edx >>> 0), 32); // 866d02: cmp dword ptr [esi + 0x21], edx
        if (!R.cL) { pc = 0x866d0f; continue; } // 866d05: jge 0x866d0f
        pc = 0x866d07; continue;
      case 0x866d07:
        R.st[0] = R.st[0] * 1.0499999523162842; // 866d07: fmul dword ptr [0x96d3b8]
        pc = 0x866d8c; continue; // 866d0d: jmp 0x866d8c
      case 0x866d0f:
        R.st[0] = R.st[0] * 1.0099999904632568; // 866d0f: fmul dword ptr [0x96ff7c]
        pc = 0x866d8c; continue; // 866d15: jmp 0x866d8c
      case 0x866d17:
        R.sub(R.m.u32(((R.edi + 0x21) | 0) >>> 0), (R.edx >>> 0), 32); // 866d17: cmp dword ptr [edi + 0x21], edx
        if (!R.cL) { pc = 0x866cf3; continue; } // 866d1a: jge 0x866cf3
        pc = 0x866d1c; continue;
      case 0x866d1c:
        R.sub(R.m.u32(((R.esi + 0x21) | 0) >>> 0), (R.edx >>> 0), 32); // 866d1c: cmp dword ptr [esi + 0x21], edx
        if (!R.cL) { pc = 0x866cf3; continue; } // 866d1f: jge 0x866cf3
        pc = 0x866d21; continue;
      case 0x866d21:
        R.st[0] = R.st[0] * 1.7999999523162842; // 866d21: fmul dword ptr [0x96d7b4]
        pc = 0x866d8c; continue; // 866d27: jmp 0x866d8c
      case 0x866d29:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866d29: mov al, byte ptr [esi + 0x1f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 866d2c: test al, al
        if (R.cLE) { pc = 0x866c7a; continue; } // 866d2e: jle 0x866c7a
        pc = 0x866d34; continue;
      case 0x866d34:
        R.eax = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 866d34: mov eax, dword ptr [edi + 0x21]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 866d37: cmp eax, ebx
        if (!R.cL) { pc = 0x866d56; continue; } // 866d39: jge 0x866d56
        pc = 0x866d3b; continue;
      case 0x866d3b:
        R.ecx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 866d3b: mov ecx, dword ptr [esi + 0x21]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 866d3e: cmp ecx, ebx
        if (!R.cL) { pc = 0x866d56; continue; } // 866d40: jge 0x866d56
        pc = 0x866d42; continue;
      case 0x866d42:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 866d42: cmp ecx, eax
        pc = 0x866d44; continue;
      case 0x866d44:
        if (!R.cL) { pc = 0x866d4e; continue; } // 866d44: jge 0x866d4e
        pc = 0x866d46; continue;
      case 0x866d46:
        R.st[0] = R.st[0] * 1.7000000476837158; // 866d46: fmul dword ptr [0x96ff78]
        pc = 0x866d8c; continue; // 866d4c: jmp 0x866d8c
      case 0x866d4e:
        R.st[0] = R.st[0] * 1.75; // 866d4e: fmul dword ptr [0x96b00c]
        pc = 0x866d8c; continue; // 866d54: jmp 0x866d8c
      case 0x866d56:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 866d56: cmp eax, edx
        if (!R.cL) { pc = 0x866d75; continue; } // 866d58: jge 0x866d75
        pc = 0x866d5a; continue;
      case 0x866d5a:
        R.ecx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 866d5a: mov ecx, dword ptr [esi + 0x21]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 866d5d: cmp ecx, edx
        if (!R.cL) { pc = 0x866d75; continue; } // 866d5f: jge 0x866d75
        pc = 0x866d61; continue;
      case 0x866d61:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 866d61: cmp ecx, eax
        pc = 0x866d63; continue;
      case 0x866d63:
        if (!R.cL) { pc = 0x866d6d; continue; } // 866d63: jge 0x866d6d
        pc = 0x866d65; continue;
      case 0x866d65:
        R.st[0] = R.st[0] * 1.4500000476837158; // 866d65: fmul dword ptr [0x96ff74]
        pc = 0x866d8c; continue; // 866d6b: jmp 0x866d8c
      case 0x866d6d:
        R.st[0] = R.st[0] * 1.5; // 866d6d: fmul dword ptr [0x96b004]
        pc = 0x866d8c; continue; // 866d73: jmp 0x866d8c
      case 0x866d75:
        R.sub(R.m.u32(((R.esi + 0x21) | 0) >>> 0), (R.eax >>> 0), 32); // 866d75: cmp dword ptr [esi + 0x21], eax
        if (!R.cL) { pc = 0x866cf3; continue; } // 866d78: jge 0x866cf3
        pc = 0x866d7e; continue;
      case 0x866d7e:
        R.st[0] = R.st[0] * 1.149999976158142; // 866d7e: fmul dword ptr [0x96d390]
        pc = 0x866d8c; continue; // 866d84: jmp 0x866d8c
      case 0x866d86:
        R.st[0] = R.st[0] * 1.25; // 866d86: fmul qword ptr [0x968928]
        pc = 0x866d8c; continue;
      case 0x866d8c:
        R.ecx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 866d8c: mov ecx, dword ptr [esp + 0x84]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 866d93: mov eax, dword ptr [esp + 0x18]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 866d97: inc ebp
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 866d98: inc ecx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 866d99: dec eax
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.ecx >>> 0)); // 866d9a: mov dword ptr [esp + 0x84], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 866da1: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x866be6; continue; } // 866da5: jne 0x866be6
        pc = 0x866dab; continue;
      case 0x866dab:
        R.edx = (R.m.u32(((R.esp + 0x53) | 0) >>> 0)) | 0; // 866dab: mov edx, dword ptr [esp + 0x53]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 866daf: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 866db1: mov cx, word ptr [edi + 0x2f]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866db5: mov al, byte ptr [esp + 0x13]
        R.m.wf32(((R.esp + 0x84) | 0) >>> 0, R.st[0]); R.fpop(); // 866db9: fstp dword ptr [esp + 0x84]
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 866dc0: and edx, 0xffff
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 866dc6: sub ecx, edx
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 866dc8: cmp al, 0xff
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 866dca: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 866dce: fild dword ptr [esp + 0x18]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 866dd2: fstp dword ptr [esp + 0x18]
        if (R.zf) { pc = 0x866de1; continue; } // 866dd6: je 0x866de1
        pc = 0x866dd8; continue;
      case 0x866dd8:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0x88) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 866dd8: sub al, byte ptr [esp + 0x88]
        pc = 0x866de8; continue; // 866ddf: jmp 0x866de8
      case 0x866de1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x88) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866de1: mov al, byte ptr [esp + 0x88]
        pc = 0x866de8; continue;
      case 0x866de8:
        R.sub(((R.eax >>> 0) & 0xff), 0xfb, 8); // 866de8: cmp al, 0xfb
        if (!R.cL) { pc = 0x866df0; continue; } // 866dea: jge 0x866df0
        pc = 0x866dec; continue;
      case 0x866dec:
        R.eax = ((R.eax & 0xffffff00) | (((0xfb) & 0xff) << 0)) | 0; // 866dec: mov al, 0xfb
        pc = 0x866df6; continue; // 866dee: jmp 0x866df6
      case 0x866df0:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 866df0: cmp al, 5
        if (R.cLE) { pc = 0x866df6; continue; } // 866df2: jle 0x866df6
        pc = 0x866df4; continue;
      case 0x866df4:
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 866df4: mov al, 5
        pc = 0x866df6; continue;
      case 0x866df6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866df6: mov cl, byte ptr [esi + 0x1d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 866df9: test cl, cl
        if (R.cLE) { pc = 0x866e07; continue; } // 866dfb: jle 0x866e07
        pc = 0x866dfd; continue;
      case 0x866dfd:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x3f400000); // 866dfd: mov dword ptr [esp + 0x14], 0x3f400000
        pc = 0x866e21; continue; // 866e05: jmp 0x866e21
      case 0x866e07:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 866e07: test al, al
        if (R.cLE) { pc = 0x866e23; continue; } // 866e09: jle 0x866e23
        pc = 0x866e0b; continue;
      case 0x866e0b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866e0b: mov cl, byte ptr [esi + 0x1f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 866e0e: test cl, cl
        if (!R.cLE) { pc = 0x866e19; continue; } // 866e10: jg 0x866e19
        pc = 0x866e12; continue;
      case 0x866e12:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866e12: mov cl, byte ptr [esi + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 866e15: test cl, cl
        if (R.cLE) { pc = 0x866e21; continue; } // 866e17: jle 0x866e21
        pc = 0x866e19; continue;
      case 0x866e19:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x3f600000); // 866e19: mov dword ptr [esp + 0x14], 0x3f600000
        pc = 0x866e21; continue;
      case 0x866e21:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 866e21: test al, al
        pc = 0x866e23; continue;
      case 0x866e23:
        if (!R.cL) { pc = 0x866e52; continue; } // 866e23: jge 0x866e52
        pc = 0x866e25; continue;
      case 0x866e25:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 866e25: mov ecx, dword ptr [esp + 0x1c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 866e29: test ecx, ecx
        if (R.zf) { pc = 0x866e52; continue; } // 866e2b: je 0x866e52
        pc = 0x866e2d; continue;
      case 0x866e2d:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 866e2d: movsx eax, al
        R.m.w32(((R.esp + 0x88) | 0) >>> 0, (R.eax >>> 0)); // 866e30: mov dword ptr [esp + 0x88], eax
        R.fpush(R.m.s32(((R.esp + 0x88) | 0) >>> 0)); // 866e37: fild dword ptr [esp + 0x88]
        R.st[0] = R.st[0] * 0.01; // 866e3e: fmul qword ptr [0x967898]
        R.st[0] = 1.0 - R.st[0]; // 866e44: fsubr qword ptr [0x967890]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x14) | 0)); // 866e4a: fmul dword ptr [esp + 0x14]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 866e4e: fstp dword ptr [esp + 0x14]
        pc = 0x866e52; continue;
      case 0x866e52:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 866e52: fld dword ptr [esp + 0x14]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 866e56: fld dword ptr [esp + 0x18]
        R.st[0] = Math.abs(R.st[0]); // 866e5a: fabs 
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 866e5c: call 0x945ff0
        R.fpush(R.st[0]); // 866e61: fld st(0)
        R.fcom(R.st[0], 0.5); R.fpop(); // 866e63: fcomp qword ptr [0x968968]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 866e69: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 866e6b: test ah, 1
        if (R.zf) { pc = 0x866e7a; continue; } // 866e6e: je 0x866e7a
        pc = 0x866e70; continue;
      case 0x866e70:
        R.fpop(); // 866e70: fstp st(0)
        R.fpush(0.5); // 866e72: fld qword ptr [0x968968]
        pc = 0x866e91; continue; // 866e78: jmp 0x866e91
      case 0x866e7a:
        R.fpush(R.st[0]); // 866e7a: fld st(0)
        R.fcom(R.st[0], 2.0); R.fpop(); // 866e7c: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 866e82: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 866e84: test ah, 0x41
        if (!R.zf) { pc = 0x866e91; continue; } // 866e87: jne 0x866e91
        pc = 0x866e89; continue;
      case 0x866e89:
        R.fpop(); // 866e89: fstp st(0)
        R.fpush(2.0); // 866e8b: fld qword ptr [0x968950]
        pc = 0x866e91; continue;
      case 0x866e91:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 866e91: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 866e95: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 866e9b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 866e9d: test ah, 1
        if (R.zf) { pc = 0x866eab; continue; } // 866ea0: je 0x866eab
        pc = 0x866ea2; continue;
      case 0x866ea2:
        R.st[0] = R.f32(((R.esp + 0x84) | 0)) / R.st[0]; // 866ea2: fdivr dword ptr [esp + 0x84]
        pc = 0x866eb2; continue; // 866ea9: jmp 0x866eb2
      case 0x866eab:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x84) | 0)); // 866eab: fmul dword ptr [esp + 0x84]
        pc = 0x866eb2; continue;
      case 0x866eb2:
        R.ftol(); // 866eb2: call 0x945640
        pc = 0x866eb7; continue;
      case 0x866eb7:
        R.ecx = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 866eb7: mov ecx, dword ptr [esp + 0x74]
        R.edi = (R.pop()) | 0; // 866ebb: pop edi
        R.esi = (R.pop()) | 0; // 866ebc: pop esi
        R.ebp = (R.pop()) | 0; // 866ebd: pop ebp
        R.ebx = (R.pop()) | 0; // 866ebe: pop ebx
        /* fs */ // 866ebf: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x70, 32)) | 0; // 866ec6: add esp, 0x70
        return R.ret(2, true); // 866ec9: ret 8
      default: throw new Error(`f_866830: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
