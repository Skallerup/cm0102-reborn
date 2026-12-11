// 0x6be710 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6be520=6t, 6ce110=1tc, 6d6f70=7tc, 6f0630=0t, 6f46b0=2tc, 700bd0=2tc, 702050=6tc, 7109f0=1tc, 714d40=0t, 7160d0=1tc, 7160e0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6be710(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6be710;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6be710:
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 6be710: sub esp, 0x18
        R.push((R.ebx >>> 0)); // 6be713: push ebx
        R.push((R.esi >>> 0)); // 6be714: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6be715: mov esi, ecx
        R.ebx = (0x5) | 0; // 6be717: mov ebx, 5
        R.push((R.edi >>> 0)); // 6be71c: push edi
        R.eax = (((R.m.u8(((R.esi + 0x8eb3) | 0) >>> 0)) << 24 >> 24)) | 0; // 6be71d: movsx eax, byte ptr [esi + 0x8eb3]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6be724: dec eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6be725: cmp eax, ebx
        if (!R.cBE) { pc = 0x6bee8f; continue; } // 6be727: ja 0x6bee8f
        pc = 0x6be72d; continue;
      case 0x6be72d:
        pc = [0x6be734, 0x6be8f2, 0x6bee2d, 0x6be80b, 0x6be8f2, 0x6bee2d][R.eax >>> 0]; continue; // 6be72d: jmp dword ptr [eax*4 + 0x6bee98]
      case 0x6be734:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6be734: mov ecx, dword ptr [esi + 0x8f7a]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6be73a: xor eax, eax
        R.m.w16(((R.esi + 0x475f) | 0) >>> 0, 0xffff); // 6be73c: mov word ptr [esi + 0x475f], 0xffff
        R.m.w32(((R.esi + 0x4761) | 0) >>> 0, (R.eax >>> 0)); // 6be745: mov dword ptr [esi + 0x4761], eax
        R.m.w32(((R.esi + 0x4765) | 0) >>> 0, (R.eax >>> 0)); // 6be74b: mov dword ptr [esi + 0x4765], eax
        R.m.w8(((R.esi + 0x4769) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6be751: mov byte ptr [esi + 0x4769], al
        R.m.w8(((R.esi + 0x475a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6be757: mov byte ptr [esi + 0x475a], al
        R.m.w8(((R.esi + 0x475b) | 0) >>> 0, 0xff); // 6be75d: mov byte ptr [esi + 0x475b], 0xff
        R.m.w8(((R.esi + 0x475c) | 0) >>> 0, 0xff); // 6be764: mov byte ptr [esi + 0x475c], 0xff
        R.m.w8(((R.esi + 0x475d) | 0) >>> 0, 0xff); // 6be76b: mov byte ptr [esi + 0x475d], 0xff
        R.m.w8(((R.esi + 0x475e) | 0) >>> 0, 0xff); // 6be772: mov byte ptr [esi + 0x475e], 0xff
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be779: mov dl, byte ptr [ecx]
        R.m.w8(((R.esi + 0x8ea4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6be77b: mov byte ptr [esi + 0x8ea4], dl
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6be781: mov byte ptr [ecx], al
        R.ecx = ((R.esi >>> 0)) | 0; // 6be783: mov ecx, esi
        R.m.w8(((R.esi + 0x8e9e) | 0) >>> 0, 0x1); // 6be785: mov byte ptr [esi + 0x8e9e], 1
        R.m.w8(((R.esi + 0x1c5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6be78c: mov byte ptr [esi + 0x1c5], al
        R.m.w32(((R.esi + 0x477e) | 0) >>> 0, (R.eax >>> 0)); // 6be792: mov dword ptr [esi + 0x477e], eax
        R.m.w8(((R.esi + 0x8eaa) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6be798: mov byte ptr [esi + 0x8eaa], al
        R.m.w8(((R.esi + 0x8ea9) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6be79e: mov byte ptr [esi + 0x8ea9], al
        R.m.w32(((R.esi + 0xf5aa) | 0) >>> 0, (R.eax >>> 0)); // 6be7a4: mov dword ptr [esi + 0xf5aa], eax
        R.m.w32(((R.esi + 0xf5a6) | 0) >>> 0, (R.eax >>> 0)); // 6be7aa: mov dword ptr [esi + 0xf5a6], eax
        R.m.w32(((R.esi + 0xf576) | 0) >>> 0, (R.eax >>> 0)); // 6be7b0: mov dword ptr [esi + 0xf576], eax
        R.m.w32(((R.esi + 0xf57a) | 0) >>> 0, (R.eax >>> 0)); // 6be7b6: mov dword ptr [esi + 0xf57a], eax
        R.m.w8(((R.esi + 0x8ea6) | 0) >>> 0, 0xff); // 6be7bc: mov byte ptr [esi + 0x8ea6], 0xff
        R.m.w8(((R.esi + 0x8eb9) | 0) >>> 0, 0xff); // 6be7c3: mov byte ptr [esi + 0x8eb9], 0xff
        R.m.w16(((R.esi + 0x8ed6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6be7ca: mov word ptr [esi + 0x8ed6], ax
        R.m.w32(((R.esi + 0x91de) | 0) >>> 0, (R.eax >>> 0)); // 6be7d1: mov dword ptr [esi + 0x91de], eax
        R.m.w8(((R.esi + 0x8ea2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6be7d7: mov byte ptr [esi + 0x8ea2], bl
        R.m.w8(((R.esi + 0x8ea1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6be7dd: mov byte ptr [esi + 0x8ea1], bl
        R.m.w8(((R.esi + 0x8ea0) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6be7e3: mov byte ptr [esi + 0x8ea0], al
        R.m.w8(((R.esi + 0x8e9f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6be7e9: mov byte ptr [esi + 0x8e9f], al
        R.call(0x6be520, { n: 6, thisEcx: true, calleeClean: false }); // 6be7ef: call 0x6be520
        R.m.w8(((R.esi + 0x8ea3) | 0) >>> 0, 0x0); // 6be7f4: mov byte ptr [esi + 0x8ea3], 0
        R.m.w8(((R.esi + 0x8eb3) | 0) >>> 0, 0x2); // 6be7fb: mov byte ptr [esi + 0x8eb3], 2
        R.edi = (R.pop()) | 0; // 6be802: pop edi
        R.esi = (R.pop()) | 0; // 6be803: pop esi
        R.ebx = (R.pop()) | 0; // 6be804: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6be805: add esp, 0x18
        return R.ret(1); // 6be808: ret 4
      case 0x6be80b:
        R.eax = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6be80b: mov eax, dword ptr [esi + 0x8f7a]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6be811: xor edi, edi
        R.m.w16(((R.esi + 0x475f) | 0) >>> 0, 0xffff); // 6be813: mov word ptr [esi + 0x475f], 0xffff
        R.m.w32(((R.esi + 0x4761) | 0) >>> 0, (R.edi >>> 0)); // 6be81c: mov dword ptr [esi + 0x4761], edi
        R.m.w32(((R.esi + 0x4765) | 0) >>> 0, (R.edi >>> 0)); // 6be822: mov dword ptr [esi + 0x4765], edi
        R.m.w8(((R.esi + 0x4769) | 0) >>> 0, 0x0); // 6be828: mov byte ptr [esi + 0x4769], 0
        R.m.w8(((R.esi + 0x475a) | 0) >>> 0, 0x0); // 6be82f: mov byte ptr [esi + 0x475a], 0
        R.m.w8(((R.esi + 0x475b) | 0) >>> 0, 0xff); // 6be836: mov byte ptr [esi + 0x475b], 0xff
        R.m.w8(((R.esi + 0x475c) | 0) >>> 0, 0xff); // 6be83d: mov byte ptr [esi + 0x475c], 0xff
        R.m.w8(((R.esi + 0x475d) | 0) >>> 0, 0xff); // 6be844: mov byte ptr [esi + 0x475d], 0xff
        R.m.w8(((R.esi + 0x475e) | 0) >>> 0, 0xff); // 6be84b: mov byte ptr [esi + 0x475e], 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be852: mov cl, byte ptr [eax]
        R.m.w8(((R.esi + 0x8ea4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6be854: mov byte ptr [esi + 0x8ea4], cl
        R.push(0x2); // 6be85a: push 2
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 6be85c: mov byte ptr [eax], 0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6be85f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6be864: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6be867: mov ecx, esi
        R.m.w8(((R.esi + 0x8e9e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6be869: mov byte ptr [esi + 0x8e9e], al
        R.m.w8(((R.esi + 0x1c5) | 0) >>> 0, 0x0); // 6be86f: mov byte ptr [esi + 0x1c5], 0
        R.m.w32(((R.esi + 0x477e) | 0) >>> 0, (R.edi >>> 0)); // 6be876: mov dword ptr [esi + 0x477e], edi
        R.m.w8(((R.esi + 0x8eaa) | 0) >>> 0, 0x0); // 6be87c: mov byte ptr [esi + 0x8eaa], 0
        R.m.w8(((R.esi + 0x8ea9) | 0) >>> 0, 0x0); // 6be883: mov byte ptr [esi + 0x8ea9], 0
        R.m.w32(((R.esi + 0xf5aa) | 0) >>> 0, (R.edi >>> 0)); // 6be88a: mov dword ptr [esi + 0xf5aa], edi
        R.m.w32(((R.esi + 0xf5a6) | 0) >>> 0, (R.edi >>> 0)); // 6be890: mov dword ptr [esi + 0xf5a6], edi
        R.m.w32(((R.esi + 0xf576) | 0) >>> 0, (R.edi >>> 0)); // 6be896: mov dword ptr [esi + 0xf576], edi
        R.m.w32(((R.esi + 0xf57a) | 0) >>> 0, (R.edi >>> 0)); // 6be89c: mov dword ptr [esi + 0xf57a], edi
        R.m.w8(((R.esi + 0x8ea6) | 0) >>> 0, 0xff); // 6be8a2: mov byte ptr [esi + 0x8ea6], 0xff
        R.m.w8(((R.esi + 0x8eb9) | 0) >>> 0, 0xff); // 6be8a9: mov byte ptr [esi + 0x8eb9], 0xff
        R.m.w16(((R.esi + 0x8ed6) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6be8b0: mov word ptr [esi + 0x8ed6], di
        R.m.w32(((R.esi + 0x91de) | 0) >>> 0, (R.edi >>> 0)); // 6be8b7: mov dword ptr [esi + 0x91de], edi
        R.m.w8(((R.esi + 0x8ea2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6be8bd: mov byte ptr [esi + 0x8ea2], bl
        R.m.w8(((R.esi + 0x8ea1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6be8c3: mov byte ptr [esi + 0x8ea1], bl
        R.m.w8(((R.esi + 0x8ea0) | 0) >>> 0, 0x0); // 6be8c9: mov byte ptr [esi + 0x8ea0], 0
        R.m.w8(((R.esi + 0x8e9f) | 0) >>> 0, 0x0); // 6be8d0: mov byte ptr [esi + 0x8e9f], 0
        R.call(0x6be520, { n: 6, thisEcx: true, calleeClean: false }); // 6be8d7: call 0x6be520
        R.m.w8(((R.esi + 0x8ea3) | 0) >>> 0, 0x0); // 6be8dc: mov byte ptr [esi + 0x8ea3], 0
        R.m.w8(((R.esi + 0x8eb3) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6be8e3: mov byte ptr [esi + 0x8eb3], bl
        R.edi = (R.pop()) | 0; // 6be8e9: pop edi
        R.esi = (R.pop()) | 0; // 6be8ea: pop esi
        R.ebx = (R.pop()) | 0; // 6be8eb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6be8ec: add esp, 0x18
        return R.ret(1); // 6be8ef: ret 4
      case 0x6be8f2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be8f2: mov al, byte ptr [esi + 0x8ea1]
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x0); // 6be8f8: mov byte ptr [esi + 0x8eb2], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be8ff: test al, al
        if (!R.zf) { pc = 0x6be922; continue; } // 6be901: jne 0x6be922
        pc = 0x6be903; continue;
      case 0x6be903:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be903: mov al, byte ptr [esi + 0x8ea2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be909: test al, al
        if (!R.zf) { pc = 0x6be922; continue; } // 6be90b: jne 0x6be922
        pc = 0x6be90d; continue;
      case 0x6be90d:
        R.m.w8(((R.esi + 0x8ea2) | 0) >>> 0, 0x1); // 6be90d: mov byte ptr [esi + 0x8ea2], 1
        R.m.w8(((R.esi + 0x8ea1) | 0) >>> 0, 0x1); // 6be914: mov byte ptr [esi + 0x8ea1], 1
        R.m.w8(((R.esi + 0x8ea3) | 0) >>> 0, 0x1); // 6be91b: mov byte ptr [esi + 0x8ea3], 1
        pc = 0x6be922; continue;
      case 0x6be922:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8e9e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be922: mov bl, byte ptr [esi + 0x8e9e]
        R.edi = (0xb) | 0; // 6be928: mov edi, 0xb
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6be92d: movsx ecx, bl
        R.push((R.ebp >>> 0)); // 6be930: push ebp
        R.eax = (((R.m.u8(((R.ecx + R.esi + 0x8e9f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6be931: movsx eax, byte ptr [ecx + esi + 0x8e9f]
        R.edx = R.eax < 0 ? -1 : 0; // 6be939: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6be93a: idiv edi
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6be93c: lea eax, [ecx + ecx*4]
        R.edi = ((R.esi >>> 0)) | 0; // 6be93f: mov edi, esi
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6be941: lea eax, [ecx + eax*2]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6be944: movsx edx, dl
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6be947: add edi, edx
        R.edx = (((R.m.u8(((R.eax + R.edi + 0x1af) | 0) >>> 0)) << 24 >> 24)) | 0; // 6be949: movsx edx, byte ptr [eax + edi + 0x1af]
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6be951: lea eax, [ecx + ecx*4]
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 6be954: lea eax, [edx + eax*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6be957: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6be95e: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6be960: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6be963: sub ecx, eax
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6be965: test bl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6be967: sete dl
        R.edi = (((R.esi + R.ecx * 2 + 0x4796) | 0)) | 0; // 6be96a: lea edi, [esi + ecx*2 + 0x4796]
        R.push((R.edx >>> 0)); // 6be971: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6be972: mov ecx, esi
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 6be974: call 0x6ce110
        R.ebx = ((R.eax >>> 0)) | 0; // 6be979: mov ebx, eax
        R.push(0x0); // 6be97b: push 0
        R.eax = (((R.m.u8(((R.esi + 0x8e9e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6be97d: movsx eax, byte ptr [esi + 0x8e9e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x8e9f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be984: mov cl, byte ptr [eax + esi + 0x8e9f]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 6be98b: mov dword ptr [esp + 0x20], ebx
        R.eax = (((R.eax + R.esi + 0x8e9f) | 0)) | 0; // 6be98f: lea eax, [eax + esi + 0x8e9f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6be996: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6be998: mov byte ptr [eax], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 6be99a: mov ecx, edi
        R.call(0x7160e0, { n: 1, thisEcx: true, calleeClean: true }); // 6be99c: call 0x7160e0
        R.push(0x0); // 6be9a1: push 0
        R.ecx = ((R.ebx >>> 0)) | 0; // 6be9a3: mov ecx, ebx
        R.call(0x7160e0, { n: 1, thisEcx: true, calleeClean: true }); // 6be9a5: call 0x7160e0
        R.eax = (((R.m.u8(((R.esi + 0x8e9e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6be9aa: movsx eax, byte ptr [esi + 0x8e9e]
        R.edx = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 6be9b1: movsx edx, byte ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6be9b4: lea ecx, [eax + eax*4]
        R.eax = ((R.esi >>> 0)) | 0; // 6be9b7: mov eax, esi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6be9b9: add eax, edx
        R.m.w8(((R.eax + R.ecx * 4 + 0x8eda) | 0) >>> 0, 0x1); // 6be9bb: mov byte ptr [eax + ecx*4 + 0x8eda], 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6be9c3: mov ecx, edi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6be9c5: call 0x6f0630
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8e9e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be9ca: mov bl, byte ptr [esi + 0x8e9e]
        R.m.w8(((R.esi + 0x8ea9) | 0) >>> 0, 0x0); // 6be9d0: mov byte ptr [esi + 0x8ea9], 0
        R.edx = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6be9d7: mov edx, dword ptr [edi + 0x6d]
        R.ebp = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6be9da: movsx ebp, bl
        R.eax = (((R.m.u8(((R.edx + 0x35) | 0) >>> 0)) << 24 >> 24)) | 0; // 6be9dd: movsx eax, byte ptr [edx + 0x35]
        R.ecx = (((R.m.u8(((R.esi + R.ebp + 0x8ea1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6be9e1: movsx ecx, byte ptr [esi + ebp + 0x8ea1]
        R.push((R.eax >>> 0)); // 6be9e9: push eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6be9ea: mov dword ptr [esp + 0x1c], ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6be9ee: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6be9f3: mov edx, dword ptr [esp + 0x1c]
        R.ecx = ((R.eax >>> 0)) | 0; // 6be9f7: mov ecx, eax
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6be9f9: add edx, 4
        R.eax = (0xc8) | 0; // 6be9fc: mov eax, 0xc8
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6bea01: imul ecx, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bea04: sub eax, ecx
        R.ebp = (((R.ebp + R.ebp * 2) | 0)) | 0; // 6bea06: lea ebp, [ebp + ebp*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6bea0a: shl eax, 1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6bea0c: mov dword ptr [esp + 0x18], eax
        R.eax = (((R.ebp + R.ebp * 8) | 0)) | 0; // 6bea10: lea eax, [ebp + ebp*8]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bea14: xor ecx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bea16: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax * 2 + 0xf5bc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bea19: mov cl, byte ptr [esi + eax*2 + 0xf5bc]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6bea20: xor eax, eax
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6bea22: test bl, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bea24: sete al
        R.ebp = ((R.ecx >>> 0)) | 0; // 6bea27: mov ebp, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6bea29: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6bea2c: lea edx, [ecx + ecx*8]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bea2f: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx * 2 + 0xf5bc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bea31: mov cl, byte ptr [esi + edx*2 + 0xf5bc]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6bea38: mov edx, dword ptr [esp + 0x18]
        R.edx = (((R.edx + R.ebp + -0x1) | 0)) | 0; // 6bea3c: lea edx, [edx + ebp - 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6bea40: cmp ecx, edx
        if (R.cLE) { pc = 0x6bea76; continue; } // 6bea42: jle 0x6bea76
        pc = 0x6bea44; continue;
      case 0x6bea44:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bea44: mov al, byte ptr [esi + 0x8ea3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bea4a: test al, al
        if (!R.zf) { pc = 0x6bea6a; continue; } // 6bea4c: jne 0x6bea6a
        pc = 0x6bea4e; continue;
      case 0x6bea4e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bea4e: mov al, byte ptr [edi + 0x2e]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bea51: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6bea57: push 0
        R.push(0xffffffff); // 6bea59: push -1
        R.push(0xffffffff); // 6bea5b: push -1
        R.push((R.ebx >>> 0)); // 6bea5d: push ebx
        R.push((R.eax >>> 0)); // 6bea5e: push eax
        R.push((R.esi >>> 0)); // 6bea5f: push esi
        R.push(0x2005); // 6bea60: push 0x2005
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bea65: call 0x6d6f70
        pc = 0x6bea6a; continue;
      case 0x6bea6a:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6bea6a: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 2.25; // 6bea6e: fmul qword ptr [0x968ec8]
        pc = 0x6beab5; continue; // 6bea74: jmp 0x6beab5
      case 0x6bea76:
        R.edx = (((R.m.u8(((R.eax + R.esi + 0x8ea1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bea76: movsx edx, byte ptr [eax + esi + 0x8ea1]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bea7e: add edx, ecx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6bea80: inc ebp
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 6bea81: cmp ebp, edx
        if (R.cLE) { pc = 0x6beacd; continue; } // 6bea83: jle 0x6beacd
        pc = 0x6bea85; continue;
      case 0x6bea85:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bea85: mov al, byte ptr [esi + 0x8ea3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bea8b: test al, al
        if (!R.zf) { pc = 0x6beaab; continue; } // 6bea8d: jne 0x6beaab
        pc = 0x6bea8f; continue;
      case 0x6bea8f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bea8f: mov al, byte ptr [edi + 0x2e]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bea92: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6bea98: push 0
        R.push(0xffffffff); // 6bea9a: push -1
        R.push(0xffffffff); // 6bea9c: push -1
        R.push((R.ebx >>> 0)); // 6bea9e: push ebx
        R.push((R.eax >>> 0)); // 6bea9f: push eax
        R.push((R.esi >>> 0)); // 6beaa0: push esi
        R.push(0x2006); // 6beaa1: push 0x2006
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6beaa6: call 0x6d6f70
        pc = 0x6beaab; continue;
      case 0x6beaab:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6beaab: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 6beaaf: fmul qword ptr [0x969040]
        pc = 0x6beab5; continue;
      case 0x6beab5:
        R.ftol(); // 6beab5: call 0x945640
        R.push((R.eax >>> 0)); // 6beaba: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6beabb: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6beac0: mov ecx, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6beac4: add esp, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6beac7: add ecx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6beac9: mov dword ptr [esp + 0x14], ecx
        pc = 0x6beacd; continue;
      case 0x6beacd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6beacd: mov al, byte ptr [esp + 0x2c]
        R.ebx = (0x3) | 0; // 6bead1: mov ebx, 3
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6bead6: cmp al, bl
        if (!R.zf) { pc = 0x6beb12; continue; } // 6bead8: jne 0x6beb12
        pc = 0x6beada; continue;
      case 0x6beada:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 6beada: lea ecx, [esp + 0x24]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6beade: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 6beae2: push ecx
        R.push((R.edx >>> 0)); // 6beae3: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 6beae4: mov ecx, edi
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x33); // 6beae6: mov byte ptr [esp + 0x28], 0x33
        R.call(0x700bd0, { n: 2, thisEcx: true, calleeClean: true }); // 6beaeb: call 0x700bd0
        R.ebp = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6beaf0: movsx ebp, ax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6beaf3: mov eax, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 6beaf7: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6beaf8: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6beafd: mov ecx, dword ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6beb01: add esp, 4
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6beb04: sub ebp, eax
        R.push(0x0); // 6beb06: push 0
        R.push(0x0); // 6beb08: push 0
        R.push((R.ebx >>> 0)); // 6beb0a: push ebx
        R.push((R.ecx >>> 0)); // 6beb0b: push ecx
        R.push((R.ebp >>> 0)); // 6beb0c: push ebp
        pc = 0x6beda9; continue; // 6beb0d: jmp 0x6beda9
      case 0x6beb12:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8e9e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6beb12: mov al, byte ptr [esi + 0x8e9e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6beb18: test al, al
        if (!R.zf) { pc = 0x6bebf0; continue; } // 6beb1a: jne 0x6bebf0
        pc = 0x6beb20; continue;
      case 0x6beb20:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6beb20: mov al, byte ptr [edi + 0x2d]
        R.m.w16(((R.edi + 0x19a) | 0) >>> 0, 0x0); // 6beb23: mov word ptr [edi + 0x19a], 0
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6beb2c: cmp al, bl
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x4); // 6beb2e: mov byte ptr [esp + 0x18], 4
        if (R.cLE) { pc = 0x6beb5e; continue; } // 6beb33: jle 0x6beb5e
        pc = 0x6beb35; continue;
      case 0x6beb35:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6beb35: mov al, byte ptr [edi + 0x2c]
        R.push(0x2); // 6beb38: push 2
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6beb3a: test al, al
        if (!R.zf) { pc = 0x6beb50; continue; } // 6beb3c: jne 0x6beb50
        pc = 0x6beb3e; continue;
      case 0x6beb3e:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6beb3e: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6beb43: mov cl, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6beb45: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6beb48: sub cl, al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6beb4a: mov byte ptr [esp + 0x18], cl
        pc = 0x6beb5e; continue; // 6beb4e: jmp 0x6beb5e
      case 0x6beb50:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6beb50: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6beb55: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6beb58: add al, 4
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6beb5a: mov byte ptr [esp + 0x18], al
        pc = 0x6beb5e; continue;
      case 0x6beb5e:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6beb5e: mov edx, dword ptr [esp + 0x18]
        R.push(0x7); // 6beb62: push 7
        R.push((R.edx >>> 0)); // 6beb64: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 6beb65: mov ecx, edi
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6beb67: call 0x6f46b0
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6beb6c: mov ecx, dword ptr [esp + 0x1c]
        R.push(0xb); // 6beb70: push 0xb
        R.push(0x4); // 6beb72: push 4
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6beb74: call 0x6f46b0
        R.ebp = (((R.esi + 0x4796) | 0)) | 0; // 6beb79: lea ebp, [esi + 0x4796]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x14); // 6beb7f: mov dword ptr [esp + 0x18], 0x14
        pc = 0x6beb87; continue;
      case 0x6beb87:
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 6beb87: cmp ebp, edi
        if (R.zf) { pc = 0x6bebac; continue; } // 6beb89: je 0x6bebac
        pc = 0x6beb8b; continue;
      case 0x6beb8b:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 6beb8b: cmp ebp, dword ptr [esp + 0x1c]
        if (R.zf) { pc = 0x6bebac; continue; } // 6beb8f: je 0x6bebac
        pc = 0x6beb91; continue;
      case 0x6beb91:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6beb91: mov al, byte ptr [ebp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6beb94: test al, al
        if (R.cL) { pc = 0x6bebac; continue; } // 6beb96: jl 0x6bebac
        pc = 0x6beb98; continue;
      case 0x6beb98:
        R.push(0x0); // 6beb98: push 0
        R.push(0x0); // 6beb9a: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 6beb9c: mov ecx, ebp
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6beb9e: call 0x6f46b0
        R.push(0xa); // 6beba3: push 0xa
        R.ecx = ((R.ebp >>> 0)) | 0; // 6beba5: mov ecx, ebp
        R.call(0x7160e0, { n: 1, thisEcx: true, calleeClean: true }); // 6beba7: call 0x7160e0
        pc = 0x6bebac; continue;
      case 0x6bebac:
        R.ebx = (((R.ebp + 0x22d8) | 0)) | 0; // 6bebac: lea ebx, [ebp + 0x22d8]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 6bebb2: cmp ebx, edi
        if (R.zf) { pc = 0x6bebda; continue; } // 6bebb4: je 0x6bebda
        pc = 0x6bebb6; continue;
      case 0x6bebb6:
        R.sub((R.ebx >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 6bebb6: cmp ebx, dword ptr [esp + 0x1c]
        if (R.zf) { pc = 0x6bebda; continue; } // 6bebba: je 0x6bebda
        pc = 0x6bebbc; continue;
      case 0x6bebbc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22f1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bebbc: mov al, byte ptr [ebp + 0x22f1]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bebc2: test al, al
        if (R.cL) { pc = 0x6bebda; continue; } // 6bebc4: jl 0x6bebda
        pc = 0x6bebc6; continue;
      case 0x6bebc6:
        R.push(0x0); // 6bebc6: push 0
        R.push(0x0); // 6bebc8: push 0
        R.ecx = ((R.ebx >>> 0)) | 0; // 6bebca: mov ecx, ebx
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6bebcc: call 0x6f46b0
        R.push(0xa); // 6bebd1: push 0xa
        R.ecx = ((R.ebx >>> 0)) | 0; // 6bebd3: mov ecx, ebx
        R.call(0x7160e0, { n: 1, thisEcx: true, calleeClean: true }); // 6bebd5: call 0x7160e0
        pc = 0x6bebda; continue;
      case 0x6bebda:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6bebda: mov eax, dword ptr [esp + 0x18]
        R.ebp = (R.add((R.ebp >>> 0), 0x1be, 32)) | 0; // 6bebde: add ebp, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6bebe4: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6bebe5: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x6beb87; continue; } // 6bebe9: jne 0x6beb87
        pc = 0x6bebeb; continue;
      case 0x6bebeb:
        pc = 0x6becbb; continue; // 6bebeb: jmp 0x6becbb
      case 0x6bebf0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bebf0: mov al, byte ptr [edi + 0x2d]
        R.m.w16(((R.edi + 0x19a) | 0) >>> 0, 0xb4); // 6bebf3: mov word ptr [edi + 0x19a], 0xb4
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6bebfc: cmp al, bl
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x4); // 6bebfe: mov byte ptr [esp + 0x18], 4
        if (R.cLE) { pc = 0x6bec2e; continue; } // 6bec03: jle 0x6bec2e
        pc = 0x6bec05; continue;
      case 0x6bec05:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bec05: mov al, byte ptr [edi + 0x2c]
        R.push(0x2); // 6bec08: push 2
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bec0a: test al, al
        if (!R.zf) { pc = 0x6bec1e; continue; } // 6bec0c: jne 0x6bec1e
        pc = 0x6bec0e; continue;
      case 0x6bec0e:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bec0e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bec13: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6bec16: add al, 4
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bec18: mov byte ptr [esp + 0x18], al
        pc = 0x6bec2e; continue; // 6bec1c: jmp 0x6bec2e
      case 0x6bec1e:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bec1e: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6bec23: mov cl, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bec25: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bec28: sub cl, al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bec2a: mov byte ptr [esp + 0x18], cl
        pc = 0x6bec2e; continue;
      case 0x6bec2e:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6bec2e: mov edx, dword ptr [esp + 0x18]
        R.push(0x4); // 6bec32: push 4
        R.push((R.edx >>> 0)); // 6bec34: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 6bec35: mov ecx, edi
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6bec37: call 0x6f46b0
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6bec3c: mov ecx, dword ptr [esp + 0x1c]
        R.push(0x0); // 6bec40: push 0
        R.push(0x4); // 6bec42: push 4
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6bec44: call 0x6f46b0
        R.ebp = (((R.esi + 0x4796) | 0)) | 0; // 6bec49: lea ebp, [esi + 0x4796]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x14); // 6bec4f: mov dword ptr [esp + 0x18], 0x14
        pc = 0x6bec57; continue;
      case 0x6bec57:
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 6bec57: cmp ebp, edi
        if (R.zf) { pc = 0x6bec7c; continue; } // 6bec59: je 0x6bec7c
        pc = 0x6bec5b; continue;
      case 0x6bec5b:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 6bec5b: cmp ebp, dword ptr [esp + 0x1c]
        if (R.zf) { pc = 0x6bec7c; continue; } // 6bec5f: je 0x6bec7c
        pc = 0x6bec61; continue;
      case 0x6bec61:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bec61: mov al, byte ptr [ebp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bec64: test al, al
        if (R.cL) { pc = 0x6bec7c; continue; } // 6bec66: jl 0x6bec7c
        pc = 0x6bec68; continue;
      case 0x6bec68:
        R.push(0xb); // 6bec68: push 0xb
        R.push(0x8); // 6bec6a: push 8
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bec6c: mov ecx, ebp
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6bec6e: call 0x6f46b0
        R.push(0xa); // 6bec73: push 0xa
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bec75: mov ecx, ebp
        R.call(0x7160e0, { n: 1, thisEcx: true, calleeClean: true }); // 6bec77: call 0x7160e0
        pc = 0x6bec7c; continue;
      case 0x6bec7c:
        R.ebx = (((R.ebp + 0x22d8) | 0)) | 0; // 6bec7c: lea ebx, [ebp + 0x22d8]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 6bec82: cmp ebx, edi
        if (R.zf) { pc = 0x6becaa; continue; } // 6bec84: je 0x6becaa
        pc = 0x6bec86; continue;
      case 0x6bec86:
        R.sub((R.ebx >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 6bec86: cmp ebx, dword ptr [esp + 0x1c]
        if (R.zf) { pc = 0x6becaa; continue; } // 6bec8a: je 0x6becaa
        pc = 0x6bec8c; continue;
      case 0x6bec8c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22f1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bec8c: mov al, byte ptr [ebp + 0x22f1]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bec92: test al, al
        if (R.cL) { pc = 0x6becaa; continue; } // 6bec94: jl 0x6becaa
        pc = 0x6bec96; continue;
      case 0x6bec96:
        R.push(0xb); // 6bec96: push 0xb
        R.push(0x8); // 6bec98: push 8
        R.ecx = ((R.ebx >>> 0)) | 0; // 6bec9a: mov ecx, ebx
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6bec9c: call 0x6f46b0
        R.push(0xa); // 6beca1: push 0xa
        R.ecx = ((R.ebx >>> 0)) | 0; // 6beca3: mov ecx, ebx
        R.call(0x7160e0, { n: 1, thisEcx: true, calleeClean: true }); // 6beca5: call 0x7160e0
        pc = 0x6becaa; continue;
      case 0x6becaa:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6becaa: mov eax, dword ptr [esp + 0x18]
        R.ebp = (R.add((R.ebp >>> 0), 0x1be, 32)) | 0; // 6becae: add ebp, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6becb4: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6becb5: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x6bec57; continue; } // 6becb9: jne 0x6bec57
        pc = 0x6becbb; continue;
      case 0x6becbb:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6becbb: mov eax, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 6becbf: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6becc0: call 0x90cfc0
        R.ecx = (0xc8) | 0; // 6becc5: mov ecx, 0xc8
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6becca: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6beccd: sub ecx, eax
        R.sub(((R.ecx >>> 0) & 0xffff), 0xc8, 16); // 6beccf: cmp cx, 0xc8
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6becd4: mov word ptr [edi + 0x19c], cx
        if (R.cLE) { pc = 0x6bece8; continue; } // 6becdb: jle 0x6bece8
        pc = 0x6becdd; continue;
      case 0x6becdd:
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, 0xc8); // 6becdd: mov word ptr [edi + 0x19c], 0xc8
        pc = 0x6becf8; continue; // 6bece6: jmp 0x6becf8
      case 0x6bece8:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xff38, 16); // 6bece8: cmp cx, 0xff38
        if (!R.cL) { pc = 0x6becf8; continue; } // 6beced: jge 0x6becf8
        pc = 0x6becef; continue;
      case 0x6becef:
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, 0xff38); // 6becef: mov word ptr [edi + 0x19c], 0xff38
        pc = 0x6becf8; continue;
      case 0x6becf8:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6becf8: xor bl, bl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6becfa: mov byte ptr [esp + 0x13], bl
        pc = 0x6becfe; continue;
      case 0x6becfe:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6becfe: mov ebp, dword ptr [esp + 0x1c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bed02: mov ecx, ebp
        R.call(0x714d40, { n: 0, thisEcx: true, calleeClean: false }); // 6bed04: call 0x714d40
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bed09: mov al, byte ptr [esi + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bed0f: test al, al
        if (!R.zf) { pc = 0x6bed27; continue; } // 6bed11: jne 0x6bed27
        pc = 0x6bed13; continue;
      case 0x6bed13:
        R.sub(R.m.u8(((R.esi + 0x8ea9) | 0) >>> 0), 0xff, 8); // 6bed13: cmp byte ptr [esi + 0x8ea9], 0xff
        if (R.zf) { pc = 0x6bed27; continue; } // 6bed1a: je 0x6bed27
        pc = 0x6bed1c; continue;
      case 0x6bed1c:
        R.push(0x4); // 6bed1c: push 4
        R.ecx = ((R.edi >>> 0)) | 0; // 6bed1e: mov ecx, edi
        R.call(0x7109f0, { n: 1, thisEcx: true, calleeClean: true }); // 6bed20: call 0x7109f0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6bed25: mov bl, al
        pc = 0x6bed27; continue;
      case 0x6bed27:
        R.push(0xffffffff); // 6bed27: push -1
        R.ecx = ((R.edi >>> 0)) | 0; // 6bed29: mov ecx, edi
        R.call(0x7160d0, { n: 1, thisEcx: true, calleeClean: true }); // 6bed2b: call 0x7160d0
        R.push(0xffffffff); // 6bed30: push -1
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bed32: mov ecx, ebp
        R.call(0x7160d0, { n: 1, thisEcx: true, calleeClean: true }); // 6bed34: call 0x7160d0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bed39: mov al, byte ptr [esi + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bed3f: test al, al
        if (!R.zf) { pc = 0x6bed69; continue; } // 6bed41: jne 0x6bed69
        pc = 0x6bed43; continue;
      case 0x6bed43:
        R.sub(R.m.u8(((R.esi + 0x8ea9) | 0) >>> 0), 0xff, 8); // 6bed43: cmp byte ptr [esi + 0x8ea9], 0xff
        if (R.zf) { pc = 0x6bed69; continue; } // 6bed4a: je 0x6bed69
        pc = 0x6bed4c; continue;
      case 0x6bed4c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bed4c: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6bed50: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bed52: inc al
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 6bed54: cmp cl, 4
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bed57: mov byte ptr [esp + 0x13], al
        if (!R.cL) { pc = 0x6bed69; continue; } // 6bed5b: jge 0x6bed69
        pc = 0x6bed5d; continue;
      case 0x6bed5d:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6bed5d: test bl, bl
        if (!R.zf) { pc = 0x6bed69; continue; } // 6bed5f: jne 0x6bed69
        pc = 0x6bed61; continue;
      case 0x6bed61:
        R.sub(R.m.u32(((R.esi + 0xf582) | 0) >>> 0), (R.edi >>> 0), 32); // 6bed61: cmp dword ptr [esi + 0xf582], edi
        if (R.zf) { pc = 0x6becfe; continue; } // 6bed67: je 0x6becfe
        pc = 0x6bed69; continue;
      case 0x6bed69:
        R.sub(R.m.u32(((R.esi + 0xf582) | 0) >>> 0), (R.edi >>> 0), 32); // 6bed69: cmp dword ptr [esi + 0xf582], edi
        if (!R.zf) { pc = 0x6bedb5; continue; } // 6bed6f: jne 0x6bedb5
        pc = 0x6bed71; continue;
      case 0x6bed71:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bed71: mov al, byte ptr [esi + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bed77: test al, al
        if (!R.zf) { pc = 0x6bedb5; continue; } // 6bed79: jne 0x6bedb5
        pc = 0x6bed7b; continue;
      case 0x6bed7b:
        R.sub(R.m.u8(((R.esi + 0x8ea9) | 0) >>> 0), 0xff, 8); // 6bed7b: cmp byte ptr [esi + 0x8ea9], 0xff
        if (R.zf) { pc = 0x6bedb5; continue; } // 6bed82: je 0x6bedb5
        pc = 0x6bed84; continue;
      case 0x6bed84:
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 6bed84: lea edx, [esp + 0x24]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 6bed88: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6bed8c: push edx
        R.push((R.eax >>> 0)); // 6bed8d: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6bed8e: mov ecx, edi
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0xff); // 6bed90: mov byte ptr [esp + 0x28], 0xff
        R.call(0x700bd0, { n: 2, thisEcx: true, calleeClean: true }); // 6bed95: call 0x700bd0
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bed9a: mov ecx, dword ptr [esp + 0x24]
        R.push(0x0); // 6bed9e: push 0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6beda0: movsx eax, ax
        R.push(0x0); // 6beda3: push 0
        R.push(0x4); // 6beda5: push 4
        R.push((R.ecx >>> 0)); // 6beda7: push ecx
        R.push((R.eax >>> 0)); // 6beda8: push eax
        pc = 0x6beda9; continue;
      case 0x6beda9:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6beda9: mov edx, dword ptr [esp + 0x34]
        R.ecx = ((R.edi >>> 0)) | 0; // 6bedad: mov ecx, edi
        R.push((R.edx >>> 0)); // 6bedaf: push edx
        R.call(0x702050, { n: 6, thisEcx: true, calleeClean: true }); // 6bedb0: call 0x702050
        pc = 0x6bedb5; continue;
      case 0x6bedb5:
        R.eax = (((R.m.u8(((R.esi + 0x8e9e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bedb5: movsx eax, byte ptr [esi + 0x8e9e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x8ea1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bedbc: mov cl, byte ptr [eax + esi + 0x8ea1]
        R.ebp = (R.pop()) | 0; // 6bedc3: pop ebp
        R.eax = (((R.eax + R.esi + 0x8ea1) | 0)) | 0; // 6bedc4: lea eax, [eax + esi + 0x8ea1]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6bedcb: dec cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bedcd: mov byte ptr [eax], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8e9e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bedcf: mov al, byte ptr [esi + 0x8e9e]
        R.edx = (((R.m.u8(((R.esi + 0x8ea2) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bedd5: movsx edx, byte ptr [esi + 0x8ea2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6beddc: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bedde: sete cl
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6bede1: xor eax, eax
        R.m.w8(((R.esi + 0x8e9e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bede3: mov byte ptr [esi + 0x8e9e], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bede9: mov al, byte ptr [esi + 0xf5f2]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bedef: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5bc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bedf1: mov cl, byte ptr [esi + 0xf5bc]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bedf7: add edx, eax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6bedf9: cmp ecx, edx
        if (!R.cLE) { pc = 0x6bee0e; continue; } // 6bedfb: jg 0x6bee0e
        pc = 0x6bedfd; continue;
      case 0x6bedfd:
        R.edx = (((R.m.u8(((R.esi + 0x8ea1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bedfd: movsx edx, byte ptr [esi + 0x8ea1]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bee04: add edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6bee06: cmp eax, edx
        if (R.cLE) { pc = 0x6bee8f; continue; } // 6bee08: jle 0x6bee8f
        pc = 0x6bee0e; continue;
      case 0x6bee0e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bee0e: mov bl, byte ptr [esp + 0x28]
        R.edi = (R.pop()) | 0; // 6bee12: pop edi
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 6bee13: cmp bl, 4
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bee16: setne al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6bee19: dec eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 6bee1a: and al, 0xfd
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 6bee1c: add eax, 6
        R.m.w8(((R.esi + 0x8eb3) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bee1f: mov byte ptr [esi + 0x8eb3], al
        R.esi = (R.pop()) | 0; // 6bee25: pop esi
        R.ebx = (R.pop()) | 0; // 6bee26: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6bee27: add esp, 0x18
        return R.ret(1); // 6bee2a: ret 4
      case 0x6bee2d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5bc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bee2d: mov cl, byte ptr [esi + 0xf5bc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bee33: mov al, byte ptr [esi + 0xf5f2]
        R.push(0x0); // 6bee39: push 0
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6bee3b: cmp cl, al
        R.push(0xffffffff); // 6bee3d: push -1
        R.push(0xffffffff); // 6bee3f: push -1
        if (R.cBE) { pc = 0x6bee47; continue; } // 6bee41: jbe 0x6bee47
        pc = 0x6bee43; continue;
      case 0x6bee43:
        R.push(0x0); // 6bee43: push 0
        pc = 0x6bee49; continue; // 6bee45: jmp 0x6bee49
      case 0x6bee47:
        R.push(0x1); // 6bee47: push 1
        pc = 0x6bee49; continue;
      case 0x6bee49:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bee49: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0xffffffff); // 6bee4f: push -1
        R.push((R.esi >>> 0)); // 6bee51: push esi
        R.push(0x2004); // 6bee52: push 0x2004
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bee57: call 0x6d6f70
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bee5c: mov edx, dword ptr [esi + 0x4792]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5bc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bee62: mov al, byte ptr [esi + 0xf5bc]
        R.m.w8(((R.edx + 0x49) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bee68: mov byte ptr [edx + 0x49], al
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bee6b: mov ecx, dword ptr [esi + 0x4792]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bee71: mov dl, byte ptr [esi + 0xf5f2]
        R.m.w8(((R.ecx + 0x4a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bee77: mov byte ptr [ecx + 0x4a], dl
        R.eax = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bee7a: mov eax, dword ptr [esi + 0x8f7a]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bee80: mov cl, byte ptr [esi + 0x8ea4]
        R.m.w8(((R.esi + 0x8eb3) | 0) >>> 0, 0x0); // 6bee86: mov byte ptr [esi + 0x8eb3], 0
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bee8d: mov byte ptr [eax], cl
        pc = 0x6bee8f; continue;
      case 0x6bee8f:
        R.edi = (R.pop()) | 0; // 6bee8f: pop edi
        R.esi = (R.pop()) | 0; // 6bee90: pop esi
        R.ebx = (R.pop()) | 0; // 6bee91: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6bee92: add esp, 0x18
        return R.ret(1); // 6bee95: ret 4
      default: throw new Error(`f_6be710: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
