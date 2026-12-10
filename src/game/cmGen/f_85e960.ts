// 0x85e960 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4d0c60=5c, 540a50=3, 549c90=1, 549f70=4tc, 54a110=0t, 54cc30=3tc, 54cdb0=2tc, 7c6830=4tc, 864550=6cf
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85e960(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85e960;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x85e960:
        R.push(0xffffffff); // 85e960: push -1
        R.push(0x962a30); // 85e962: push 0x962a30
        R.eax = (0) | 0; // 85e967: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 85e96d: push eax
        /* fs */ // 85e96e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x3c, 32)) | 0; // 85e975: sub esp, 0x3c
        R.push((R.ebx >>> 0)); // 85e978: push ebx
        R.push((R.ebp >>> 0)); // 85e979: push ebp
        R.push((R.esi >>> 0)); // 85e97a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 85e97b: mov esi, ecx
        R.push((R.edi >>> 0)); // 85e97d: push edi
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 85e97e: lea ecx, [esp + 0x2c]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 85e982: mov byte ptr [esp + 0x13], 1
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 85e987: call 0x54a110
        R.push(0xffffffff); // 85e98c: push -1
        R.push(0x7d0); // 85e98e: push 0x7d0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 85e993: xor ebx, ebx
        R.push(0x6); // 85e995: push 6
        R.push(0xa); // 85e997: push 0xa
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 85e999: lea ecx, [esp + 0x4c]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 85e99d: mov dword ptr [esp + 0x64], ebx
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 85e9a1: call 0x549f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85e9a6: mov al, byte ptr [esi + 0x35]
        R.edi = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 85e9a9: mov edi, dword ptr [esp + 0x5c]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 85e9ad: and al, 0x7f
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85e9af: mov byte ptr [esi + 0x49], bl
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85e9b2: mov byte ptr [esi + 0x35], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85e9b5: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 85e9b8: and al, 0xf
        R.m.w32(((R.esi + 0x4a) | 0) >>> 0, 0xffffffff); // 85e9ba: mov dword ptr [esi + 0x4a], 0xffffffff
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x20, 8)) & 0xff) << 0)) | 0; // 85e9c1: or al, 0x20
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 85e9c3: mov word ptr [esi + 0x3b], bx
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85e9c7: mov byte ptr [esi + 0x4f], al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85e9ca: mov eax, dword ptr [esi]
        R.m.w8(((R.esi + 0x3a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85e9cc: mov byte ptr [esi + 0x3a], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 85e9cf: mov dword ptr [esi + 8], ebx
        R.ebp = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 85e9d2: mov ebp, dword ptr [edi + 0x39]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 85e9d5: lea ecx, [eax + eax*4]
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85e9d8: mov byte ptr [esi + 0x44], bl
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85e9db: mov byte ptr [esi + 0x4e], bl
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 85e9de: lea eax, [eax + ecx*2]
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 85e9e1: mov dword ptr [esi + 0x45], ebx
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, 0x1); // 85e9e4: mov byte ptr [esp + 0x54], 1
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 85e9e9: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 85e9ec: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 85e9f1: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 85e9f4: push ecx
        R.call(0x549c90, { n: 1, thisEcx: false, calleeClean: false }); // 85e9f5: call 0x549c90
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85e9fa: add esp, 4
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 85e9fd: cmp ebp, ebx
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.ebx >>> 0)); // 85e9ff: mov dword ptr [esi + 0x40], ebx
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, 0x4); // 85ea02: mov byte ptr [esi + 0x4e], 4
        R.m.w8(((R.esi + 0x3f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85ea06: mov byte ptr [esi + 0x3f], bl
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85ea09: mov byte ptr [esi + 0x3e], bl
        if (R.zf) { pc = 0x85ea42; continue; } // 85ea0c: je 0x85ea42
        pc = 0x85ea0e; continue;
      case 0x85ea0e:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 85ea0e: mov eax, dword ptr [ebp + 0x53]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 85ea11: cmp eax, ebx
        if (R.zf) { pc = 0x85ea42; continue; } // 85ea13: je 0x85ea42
        pc = 0x85ea15; continue;
      case 0x85ea15:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ea15: mov dl, byte ptr [eax + 0x77]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 85ea18: mov ecx, dword ptr [0xb74350]
        R.push((R.ebx >>> 0)); // 85ea1e: push ebx
        R.push((R.edx >>> 0)); // 85ea1f: push edx
        R.push((R.ebp >>> 0)); // 85ea20: push ebp
        R.push((R.edi >>> 0)); // 85ea21: push edi
        R.call(0x7c6830, { n: 4, thisEcx: true, calleeClean: true }); // 85ea22: call 0x7c6830
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 85ea27: cmp al, 0xa
        R.ecx = (0xa) | 0; // 85ea29: mov ecx, 0xa
        if (!R.cLE) { pc = 0x85ea33; continue; } // 85ea2e: jg 0x85ea33
        pc = 0x85ea30; continue;
      case 0x85ea30:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85ea30: movsx ecx, al
        pc = 0x85ea33; continue;
      case 0x85ea33:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ea33: mov al, byte ptr [esi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 85ea36: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85ea38: xor dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 85ea3a: and dl, 0xf
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85ea3d: xor dl, al
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 85ea3f: mov byte ptr [esi + 0x4f], dl
        pc = 0x85ea42; continue;
      case 0x85ea42:
        R.ebp = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 85ea42: mov ebp, dword ptr [edi + 0x39]
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 85ea45: cmp ebp, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 85ea47: mov dword ptr [esp + 0x18], ebp
        if (R.zf) { pc = 0x85ea6d; continue; } // 85ea4b: je 0x85ea6d
        pc = 0x85ea4d; continue;
      case 0x85ea4d:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 85ea4d: lea eax, [esp + 0x28]
        R.push(0x1); // 85ea51: push 1
        R.push((R.eax >>> 0)); // 85ea53: push eax
        R.push((R.ebp >>> 0)); // 85ea54: push ebp
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 85ea55: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 85ea5a: add esp, 0xc
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 85ea5d: cmp eax, ebx
        if (R.zf) { pc = 0x85ea6d; continue; } // 85ea5f: je 0x85ea6d
        pc = 0x85ea61; continue;
      case 0x85ea61:
        R.sub(R.m.u32(((R.esp + 0x28) | 0) >>> 0), (R.ebx >>> 0), 32); // 85ea61: cmp dword ptr [esp + 0x28], ebx
        if (!R.zf) { pc = 0x85ea6d; continue; } // 85ea65: jne 0x85ea6d
        pc = 0x85ea67; continue;
      case 0x85ea67:
        R.ebp = ((R.eax >>> 0)) | 0; // 85ea67: mov ebp, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 85ea69: mov dword ptr [esp + 0x18], ebp
        pc = 0x85ea6d; continue;
      case 0x85ea6d:
        R.sub(R.m.u32(((R.esp + 0x60) | 0) >>> 0), (R.ebx >>> 0), 32); // 85ea6d: cmp dword ptr [esp + 0x60], ebx
        if (!R.cL) { pc = 0x85ea8d; continue; } // 85ea71: jge 0x85ea8d
        pc = 0x85ea73; continue;
      case 0x85ea73:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 85ea73: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 85ea79: push ebx
        R.push(0xffffffff); // 85ea7a: push -1
        R.push((R.ebx >>> 0)); // 85ea7c: push ebx
        R.push((R.ebp >>> 0)); // 85ea7d: push ebp
        R.push((R.edi >>> 0)); // 85ea7e: push edi
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x0); // 85ea7f: mov byte ptr [esp + 0x27], 0
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 85ea84: call 0x4d0c60
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 85ea89: mov dword ptr [esp + 0x60], eax
        pc = 0x85ea8d; continue;
      case 0x85ea8d:
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 85ea8d: cmp ebp, ebx
        if (!R.zf) { pc = 0x85eaa2; continue; } // 85ea8f: jne 0x85eaa2
        pc = 0x85ea91; continue;
      case 0x85ea91:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ea91: mov cl, byte ptr [esi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xc3, 8)) & 0xff) << 0)) | 0; // 85ea94: and cl, 0xc3
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x3, 8)) & 0xff) << 0)) | 0; // 85ea97: or cl, 3
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 85ea9a: mov byte ptr [esi + 0x35], cl
        pc = 0x85f78a; continue; // 85ea9d: jmp 0x85f78a
      case 0x85eaa2:
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 85eaa2: movsx ecx, word ptr [ebp + 0x80]
        R.edx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 85eaa9: mov edx, dword ptr [edi + 0x61]
        R.eax = (0x10624dd3) | 0; // 85eaac: mov eax, 0x10624dd3
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 85eab1: mov dword ptr [esp + 0x24], edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85eab5: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 85eab7: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 85eaba: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 85eabc: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85eabf: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85eac1: mov al, byte ptr [ebp + 0x64]
        R.ebx = ((R.edx >>> 0)) | 0; // 85eac4: mov ebx, edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85eac6: inc bl
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 85eac8: cmp al, 2
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85eaca: mov byte ptr [esp + 0x5c], bl
        if (!R.zf) { pc = 0x85eaf0; continue; } // 85eace: jne 0x85eaf0
        pc = 0x85ead0; continue;
      case 0x85ead0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 85ead0: dec bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 85ead2: cmp bl, 1
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85ead5: mov byte ptr [esp + 0x5c], bl
        if (!R.cL) { pc = 0x85eae2; continue; } // 85ead9: jge 0x85eae2
        pc = 0x85eadb; continue;
      case 0x85eadb:
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, 0x1); // 85eadb: mov byte ptr [esp + 0x5c], 1
        pc = 0x85eaec; continue; // 85eae0: jmp 0x85eaec
      case 0x85eae2:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 85eae2: cmp bl, 4
        if (R.cLE) { pc = 0x85eaf0; continue; } // 85eae5: jle 0x85eaf0
        pc = 0x85eae7; continue;
      case 0x85eae7:
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, 0x4); // 85eae7: mov byte ptr [esp + 0x5c], 4
        pc = 0x85eaec; continue;
      case 0x85eaec:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85eaec: mov bl, byte ptr [esp + 0x5c]
        pc = 0x85eaf0; continue;
      case 0x85eaf0:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 85eaf0: mov ecx, dword ptr [ebp]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 85eaf3: mov dword ptr [esi + 4], ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85eaf6: mov al, byte ptr [edi + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85eaf9: test al, al
        if (R.zf) { pc = 0x85eb47; continue; } // 85eafb: je 0x85eb47
        pc = 0x85eafd; continue;
      case 0x85eafd:
        R.ecx = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 85eafd: mov ecx, dword ptr [edi + 0x1a]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85eb00: test ecx, ecx
        if (R.zf) { pc = 0x85eb3f; continue; } // 85eb02: je 0x85eb3f
        pc = 0x85eb04; continue;
      case 0x85eb04:
        R.edx = (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) << 24 >> 24)) | 0; // 85eb04: movsx edx, byte ptr [ecx + 0x85]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.edx >>> 0)); // 85eb0b: mov dword ptr [esp + 0x5c], edx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 85eb0f: and eax, 0xff
        R.fpush(R.m.s32(((R.esp + 0x5c) | 0) >>> 0)); // 85eb14: fild dword ptr [esp + 0x5c]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 85eb18: mov dword ptr [esp + 0x5c], eax
        R.st[0] = R.st[0] * 0.25; // 85eb1c: fmul dword ptr [0x96d22c]
        R.fpush(R.m.s32(((R.esp + 0x5c) | 0) >>> 0)); // 85eb22: fild dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * 0.125; // 85eb26: fmul dword ptr [0x96e2bc]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 85eb2c: fmulp st(1)
        R.ftol(); // 85eb2e: call 0x945640
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 85eb33: cmp al, 4
        if (R.cLE) { pc = 0x85eb3b; continue; } // 85eb35: jle 0x85eb3b
        pc = 0x85eb37; continue;
      case 0x85eb37:
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 85eb37: mov al, 4
        pc = 0x85eb41; continue; // 85eb39: jmp 0x85eb41
      case 0x85eb3b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85eb3b: test al, al
        if (!R.zf) { pc = 0x85eb41; continue; } // 85eb3d: jne 0x85eb41
        pc = 0x85eb3f; continue;
      case 0x85eb3f:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 85eb3f: mov al, 1
        pc = 0x85eb41; continue;
      case 0x85eb41:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85eb41: add bl, al
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85eb43: mov byte ptr [esp + 0x5c], bl
        pc = 0x85eb47; continue;
      case 0x85eb47:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 85eb47: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85eb4a: test eax, eax
        if (R.zf) { pc = 0x85eb59; continue; } // 85eb4c: je 0x85eb59
        pc = 0x85eb4e; continue;
      case 0x85eb4e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85eb4e: mov ax, word ptr [eax + 0xb]
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85eb52: mov word ptr [esp + 0x1c], ax
        pc = 0x85eb69; continue; // 85eb57: jmp 0x85eb69
      case 0x85eb59:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 85eb59: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85eb5c: test eax, eax
        if (R.zf) { pc = 0x85eb69; continue; } // 85eb5e: je 0x85eb69
        pc = 0x85eb60; continue;
      case 0x85eb60:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85eb60: mov cx, word ptr [eax + 0xa]
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 85eb64: mov word ptr [esp + 0x1c], cx
        pc = 0x85eb69; continue;
      case 0x85eb69:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85eb69: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85eb6d: test al, al
        if (R.zf) { pc = 0x85ec97; continue; } // 85eb6f: je 0x85ec97
        pc = 0x85eb75; continue;
      case 0x85eb75:
        R.ecx = (R.m.u32(((R.edi + 0x4e) | 0) >>> 0)) | 0; // 85eb75: mov ecx, dword ptr [edi + 0x4e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85eb78: test ecx, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 85eb7a: mov dword ptr [esp + 0x20], ecx
        if (R.zf) { pc = 0x85ec97; continue; } // 85eb7e: je 0x85ec97
        pc = 0x85eb84; continue;
      case 0x85eb84:
        R.eax = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 85eb84: movsx eax, word ptr [esp + 0x1c]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 85eb89: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 85eb8c: lea edx, [eax + eax*4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 85eb8f: cmp ecx, edx
        if (!R.cLE) { pc = 0x85ec97; continue; } // 85eb91: jg 0x85ec97
        pc = 0x85eb97; continue;
      case 0x85eb97:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 85eb97: fild dword ptr [esp + 0x20]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); // 85eb9b: fst dword ptr [esp + 0x14]
        R.ftol(); // 85eb9f: call 0x945640
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 85eba4: mov dword ptr [esp + 0x20], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85eba8: mov al, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc2, 8)) & 0xff) << 0)) | 0; // 85ebab: and al, 0xc2
        R.ebp = (((R.edi + 0x3e) | 0)) | 0; // 85ebad: lea ebp, [edi + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 85ebb0: or al, 2
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85ebb2: mov byte ptr [esi + 0x35], al
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 85ebb5: mov ecx, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 85ebb8: mov edx, dword ptr [ebp]
        R.push((R.ecx >>> 0)); // 85ebbb: push ecx
        R.push((R.edx >>> 0)); // 85ebbc: push edx
        R.ecx = (0xae2c90) | 0; // 85ebbd: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 85ebc2: call 0x54cdb0
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 85ebc7: mov eax, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 85ebca: mov ecx, dword ptr [ebp]
        R.push((R.eax >>> 0)); // 85ebcd: push eax
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 85ebce: lea edx, [esp + 0x38]
        R.push((R.ecx >>> 0)); // 85ebd2: push ecx
        R.push((R.edx >>> 0)); // 85ebd3: push edx
        R.ecx = (0xae2c90) | 0; // 85ebd4: mov ecx, 0xae2c90
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 85ebd9: call 0x54cc30
        R.push((R.eax >>> 0)); // 85ebde: push eax
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 85ebdf: lea eax, [esp + 0x48]
        R.push((R.eax >>> 0)); // 85ebe3: push eax
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 85ebe4: lea ecx, [esp + 0x34]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 85ebe8: call 0x417c10
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 85ebed: lea ecx, [esp + 0x44]
        R.push((R.ebp >>> 0)); // 85ebf1: push ebp
        R.push((R.ecx >>> 0)); // 85ebf2: push ecx
        R.ecx = (((R.esi + 0x25) | 0)) | 0; // 85ebf3: lea ecx, [esi + 0x25]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 85ebf6: call 0x417c10
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 85ebfb: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 32500.0); R.fpop(); // 85ebff: fcomp dword ptr [0x96fe64]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85ec05: mov cx, word ptr [esp + 0x2e]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85ec0a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85ec0c: test ah, 0x41
        if (!R.zf) { pc = 0x85ec20; continue; } // 85ec0f: jne 0x85ec20
        pc = 0x85ec11; continue;
      case 0x85ec11:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 85ec11: cmp cx, 1
        if (R.cBE) { pc = 0x85ec20; continue; } // 85ec15: jbe 0x85ec20
        pc = 0x85ec17; continue;
      case 0x85ec17:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xdd6eca) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85ec17: mov dx, word ptr [0xdd6eca]
        pc = 0x85ec7d; continue; // 85ec1e: jmp 0x85ec7d
      case 0x85ec20:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 85ec20: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 21250.0); R.fpop(); // 85ec24: fcomp dword ptr [0x96fe60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85ec2a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85ec2c: test ah, 0x41
        if (!R.zf) { pc = 0x85ec4a; continue; } // 85ec2f: jne 0x85ec4a
        pc = 0x85ec31; continue;
      case 0x85ec31:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 85ec31: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ec34: test eax, eax
        if (R.zf) { pc = 0x85ec4a; continue; } // 85ec36: je 0x85ec4a
        pc = 0x85ec38; continue;
      case 0x85ec38:
        R.sub(R.m.u8(((R.eax + 0x11) | 0) >>> 0), 0x14, 8); // 85ec38: cmp byte ptr [eax + 0x11], 0x14
        if (!R.zf) { pc = 0x85ec4a; continue; } // 85ec3c: jne 0x85ec4a
        pc = 0x85ec3e; continue;
      case 0x85ec3e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xdd6eca) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85ec3e: mov ax, word ptr [0xdd6eca]
        R.m.w16(((R.esi + 0x27) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85ec44: mov word ptr [esi + 0x27], ax
        pc = 0x85ec81; continue; // 85ec48: jmp 0x85ec81
      case 0x85ec4a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ec4a: mov al, byte ptr [edi + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 85ec4d: cmp al, 0x18
        if (R.cL) { pc = 0x85ec55; continue; } // 85ec4f: jl 0x85ec55
        pc = 0x85ec51; continue;
      case 0x85ec51:
        R.sub(((R.eax >>> 0) & 0xff), 0x1d, 8); // 85ec51: cmp al, 0x1d
        if (R.cLE) { pc = 0x85ec6c; continue; } // 85ec53: jle 0x85ec6c
        pc = 0x85ec55; continue;
      case 0x85ec55:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2, 16); // 85ec55: cmp cx, 2
        if (R.cBE) { pc = 0x85ec6c; continue; } // 85ec59: jbe 0x85ec6c
        pc = 0x85ec5b; continue;
      case 0x85ec5b:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85ec5b: mov cx, word ptr [0xae2c92]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), 0x2, 16)) & 0xffff) << 0)) | 0; // 85ec62: sub cx, 2
        R.m.w16(((R.esi + 0x27) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 85ec66: mov word ptr [esi + 0x27], cx
        pc = 0x85ec81; continue; // 85ec6a: jmp 0x85ec81
      case 0x85ec6c:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x3, 16); // 85ec6c: cmp cx, 3
        if (R.cBE) { pc = 0x85ec81; continue; } // 85ec70: jbe 0x85ec81
        pc = 0x85ec72; continue;
      case 0x85ec72:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85ec72: mov dx, word ptr [0xae2c92]
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), 0x3, 16)) & 0xffff) << 0)) | 0; // 85ec79: sub dx, 3
        pc = 0x85ec7d; continue;
      case 0x85ec7d:
        R.m.w16(((R.esi + 0x27) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 85ec7d: mov word ptr [esi + 0x27], dx
        pc = 0x85ec81; continue;
      case 0x85ec81:
        R.eax = (((R.edi + 0x46) | 0)) | 0; // 85ec81: lea eax, [edi + 0x46]
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 85ec84: lea ecx, [esp + 0x44]
        R.push((R.eax >>> 0)); // 85ec88: push eax
        R.push((R.ecx >>> 0)); // 85ec89: push ecx
        R.ecx = (((R.esi + 0x2d) | 0)) | 0; // 85ec8a: lea ecx, [esi + 0x2d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 85ec8d: call 0x417c10
        pc = 0x85ede5; continue; // 85ec92: jmp 0x85ede5
      case 0x85ec97:
        R.push(0x0); // 85ec97: push 0
        R.push(0xb); // 85ec99: push 0xb
        R.push(0xffffffff); // 85ec9b: push -1
        R.push(0x0); // 85ec9d: push 0
        R.push((R.ebp >>> 0)); // 85ec9f: push ebp
        R.push((R.edi >>> 0)); // 85eca0: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 85eca1: mov ecx, esi
        R.call(0x864550, { n: 6, thisEcx: false, calleeClean: true, float: true }); // 85eca3: call 0x864550
        R.ftol(); // 85eca8: call 0x945640
        R.edx = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 85ecad: mov edx, dword ptr [0xdd6ec8]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 85ecb3: mov dword ptr [esp + 0x20], eax
        R.eax = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 85ecb7: mov eax, dword ptr [0xdd6ecc]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 85ecbc: mov dword ptr [esp + 0x34], edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85ecc0: mov cx, word ptr [esp + 0x36]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 85ecc5: mov dword ptr [esp + 0x38], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85ecc9: mov ax, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xbf800000); // 85eccf: mov dword ptr [esp + 0x14], 0xbf800000
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 85ecd7: cmp cx, ax
        if (R.cf) { pc = 0x85eda4; continue; } // 85ecda: jb 0x85eda4
        pc = 0x85ece0; continue;
      case 0x85ece0:
        R.ebx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 85ece0: mov ebx, dword ptr [0xae2c90]
        if (!R.cBE) { pc = 0x85ecf8; continue; } // 85ece6: ja 0x85ecf8
        pc = 0x85ece8; continue;
      case 0x85ece8:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 85ece8: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 85ecea: cmp dx, bx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 85eced: setl cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85ecf0: test ecx, ecx
        if (!R.zf) { pc = 0x85eda0; continue; } // 85ecf2: jne 0x85eda0
        pc = 0x85ecf8; continue;
      case 0x85ecf8:
        R.edx = (R.m.u32(((R.edi + 0x3e) | 0) >>> 0)) | 0; // 85ecf8: mov edx, dword ptr [edi + 0x3e]
        R.ebp = (R.m.u32(((R.edi + 0x42) | 0) >>> 0)) | 0; // 85ecfb: mov ebp, dword ptr [edi + 0x42]
        R.ecx = (((R.edi + 0x3e) | 0)) | 0; // 85ecfe: lea ecx, [edi + 0x3e]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 85ed01: mov dword ptr [esp + 0x34], edx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebp >>> 0)); // 85ed05: mov dword ptr [esp + 0x38], ebp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85ed09: mov bp, word ptr [esp + 0x36]
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 85ed0e: cmp bp, ax
        if (R.cf) { pc = 0x85ed21; continue; } // 85ed11: jb 0x85ed21
        pc = 0x85ed13; continue;
      case 0x85ed13:
        if (!R.cBE) { pc = 0x85ed6d; continue; } // 85ed13: ja 0x85ed6d
        pc = 0x85ed15; continue;
      case 0x85ed15:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85ed15: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 85ed17: cmp dx, bx
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 85ed1a: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ed1d: test eax, eax
        if (R.zf) { pc = 0x85ed6d; continue; } // 85ed1f: je 0x85ed6d
        pc = 0x85ed21; continue;
      case 0x85ed21:
        R.push((R.ecx >>> 0)); // 85ed21: push ecx
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 85ed22: lea ecx, [esp + 0x48]
        R.ebp = (((R.esi + 0x25) | 0)) | 0; // 85ed26: lea ebp, [esi + 0x25]
        R.push((R.ecx >>> 0)); // 85ed29: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 85ed2a: mov ecx, ebp
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 85ed2c: call 0x417c10
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 85ed31: mov edx, dword ptr [ebp + 4]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 85ed34: mov eax, dword ptr [ebp]
        R.push((R.edx >>> 0)); // 85ed37: push edx
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 85ed38: lea ecx, [esp + 0x48]
        R.push((R.eax >>> 0)); // 85ed3c: push eax
        R.push((R.ecx >>> 0)); // 85ed3d: push ecx
        R.ecx = (0xae2c90) | 0; // 85ed3e: mov ecx, 0xae2c90
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 85ed43: call 0x54cc30
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 85ed48: lea edx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 85ed4c: push eax
        R.push((R.edx >>> 0)); // 85ed4d: push edx
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 85ed4e: lea ecx, [esp + 0x34]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 85ed52: call 0x417c10
        R.sub(R.m.u16(((R.esp + 0x2e) | 0) >>> 0), 0x2, 16); // 85ed57: cmp word ptr [esp + 0x2e], 2
        if (R.cBE) { pc = 0x85ed7f; continue; } // 85ed5d: jbe 0x85ed7f
        pc = 0x85ed5f; continue;
      case 0x85ed5f:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85ed5f: mov ax, word ptr [0xae2c92]
        R.eax = ((R.eax & 0xffff0000) | (((R.incdec(((R.eax >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 85ed65: dec ax
        R.m.w16(((R.esi + 0x27) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85ed67: mov word ptr [esi + 0x27], ax
        pc = 0x85ed7f; continue; // 85ed6b: jmp 0x85ed7f
      case 0x85ed6d:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 85ed6d: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 85ed71: lea edx, [esp + 0x44]
        R.push((R.ecx >>> 0)); // 85ed75: push ecx
        R.push((R.edx >>> 0)); // 85ed76: push edx
        R.ecx = (((R.esi + 0x25) | 0)) | 0; // 85ed77: lea ecx, [esi + 0x25]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 85ed7a: call 0x417c10
        pc = 0x85ed7f; continue;
      case 0x85ed7f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ed7f: mov al, byte ptr [esi + 0x35]
        R.ecx = (((R.edi + 0x46) | 0)) | 0; // 85ed82: lea ecx, [edi + 0x46]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc2, 8)) & 0xff) << 0)) | 0; // 85ed85: and al, 0xc2
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 85ed87: lea edx, [esp + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 85ed8b: or al, 2
        R.push((R.ecx >>> 0)); // 85ed8d: push ecx
        R.push((R.edx >>> 0)); // 85ed8e: push edx
        R.ecx = (((R.esi + 0x2d) | 0)) | 0; // 85ed8f: lea ecx, [esi + 0x2d]
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85ed92: mov byte ptr [esi + 0x35], al
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 85ed95: call 0x417c10
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ed9a: mov bl, byte ptr [esp + 0x5c]
        pc = 0x85edde; continue; // 85ed9e: jmp 0x85edde
      case 0x85eda0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85eda0: mov bl, byte ptr [esp + 0x5c]
        pc = 0x85eda4; continue;
      case 0x85eda4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85eda4: mov al, byte ptr [esi + 0x35]
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 85eda7: lea ecx, [esp + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc2, 8)) & 0xff) << 0)) | 0; // 85edab: and al, 0xc2
        R.push(0xae2c90); // 85edad: push 0xae2c90
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 85edb2: or al, 2
        R.push((R.ecx >>> 0)); // 85edb4: push ecx
        R.ecx = (((R.esi + 0x25) | 0)) | 0; // 85edb5: lea ecx, [esi + 0x25]
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85edb8: mov byte ptr [esi + 0x35], al
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 85edbb: call 0x417c10
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85edc0: mov dx, word ptr [0xae2c92]
        R.edx = ((R.edx & 0xffff0000) | (((R.incdec(((R.edx >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 85edc7: inc dx
        R.m.w16(((R.esi + 0x2f) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 85edc9: mov word ptr [esi + 0x2f], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c90) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85edcd: mov ax, word ptr [0xae2c90]
        R.m.w16(((R.esi + 0x2d) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85edd3: mov word ptr [esi + 0x2d], ax
        R.m.w32(((R.esi + 0x36) | 0) >>> 0, 0x0); // 85edd7: mov dword ptr [esi + 0x36], 0
        pc = 0x85edde; continue;
      case 0x85edde:
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, 0x0); // 85edde: mov dword ptr [esi + 8], 0
        pc = 0x85ede5; continue;
      case 0x85ede5:
        R.m.w32(((R.esi + 0x21) | 0) >>> 0, 0x0); // 85ede5: mov dword ptr [esi + 0x21], 0
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, 0x0); // 85edec: mov byte ptr [esi + 0x20], 0
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, 0x0); // 85edf0: mov byte ptr [esi + 0x1d], 0
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 85edf4: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85edf7: test eax, eax
        if (R.zf) { pc = 0x85f217; continue; } // 85edf9: je 0x85f217
        pc = 0x85edff; continue;
      case 0x85edff:
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, 0x0); // 85edff: mov byte ptr [esi + 0x20], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ee03: mov cl, byte ptr [edi + 0x18]
        R.sub(((R.ecx >>> 0) & 0xff), 0x20, 8); // 85ee06: cmp cl, 0x20
        if (R.cLE) { pc = 0x85ee4c; continue; } // 85ee09: jle 0x85ee4c
        pc = 0x85ee0b; continue;
      case 0x85ee0b:
        R.sub(R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 0xcb2, 16); // 85ee0b: cmp word ptr [esp + 0x1c], 0xcb2
        if (R.cLE) { pc = 0x85ee4c; continue; } // 85ee12: jle 0x85ee4c
        pc = 0x85ee14; continue;
      case 0x85ee14:
        R.ebp = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 85ee14: mov ebp, dword ptr [edi]
        R.ebx = (0x3) | 0; // 85ee16: mov ebx, 3
        R.eax = ((R.ebp >>> 0)) | 0; // 85ee1b: mov eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 85ee1d: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 85ee1e: idiv ebx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 85ee20: test edx, edx
        if (!R.zf) { pc = 0x85ee4c; continue; } // 85ee22: jne 0x85ee4c
        pc = 0x85ee24; continue;
      case 0x85ee24:
        R.ebx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 85ee24: movsx ebx, byte ptr [edi + 0x5b]
        R.edx = (((R.m.u8(((R.edi + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 85ee28: movsx edx, byte ptr [edi + 0x58]
        R.eax = (((R.m.u8(((R.edi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 85ee2c: movsx eax, byte ptr [edi + 0x57]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 85ee30: add ebx, edx
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 85ee32: add ebx, eax
        R.eax = ((R.ebp >>> 0)) | 0; // 85ee34: mov eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 85ee36: cdq 
        R.ebp = (0xa) | 0; // 85ee37: mov ebp, 0xa
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 85ee3c: idiv ebp
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85ee3e: movsx ecx, cl
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 85ee41: add ebx, edx
        R.edx = (((R.ebx + R.ecx + -0x1c) | 0)) | 0; // 85ee43: lea edx, [ebx + ecx - 0x1c]
        R.sub((R.edx >>> 0), 0x2d, 32); // 85ee47: cmp edx, 0x2d
        if (!R.cLE) { pc = 0x85ee53; continue; } // 85ee4a: jg 0x85ee53
        pc = 0x85ee4c; continue;
      case 0x85ee4c:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 85ee4c: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ee4f: test eax, eax
        if (R.zf) { pc = 0x85ee5b; continue; } // 85ee51: je 0x85ee5b
        pc = 0x85ee53; continue;
      case 0x85ee53:
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, 0x0); // 85ee53: mov byte ptr [esi + 0x1d], 0
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, 0x1); // 85ee57: mov byte ptr [esi + 0x20], 1
        pc = 0x85ee5b; continue;
      case 0x85ee5b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ee5b: mov al, byte ptr [edi + 0x3d]
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85ee5e: mov ebx, dword ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 85ee62: cmp al, 0xb
        if (!R.zf) { pc = 0x85ef16; continue; } // 85ee64: jne 0x85ef16
        pc = 0x85ee6a; continue;
      case 0x85ee6a:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xabe, 16); // 85ee6a: cmp bx, 0xabe
        if (R.cLE) { pc = 0x85ef16; continue; } // 85ee6f: jle 0x85ef16
        pc = 0x85ee75; continue;
      case 0x85ee75:
        R.push(0x14); // 85ee75: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85ee77: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.edi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 85ee7c: movsx ecx, byte ptr [edi + 0x57]
        R.ebp = ((R.eax >>> 0)) | 0; // 85ee80: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85ee82: add esp, 4
        R.eax = (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 85ee85: movsx eax, byte ptr [edi + 0x59]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 85ee89: shl ecx, 1
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 85ee8b: lea eax, [eax + eax*2]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85ee8e: sub ecx, eax
        R.eax = (0x51eb851f) | 0; // 85ee90: mov eax, 0x51eb851f
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 85ee95: add ebp, ecx
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85ee97: movsx ecx, bx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85ee9a: imul ecx
        R.eax = (((R.m.u8(((R.esp + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 85ee9c: movsx eax, byte ptr [esp + 0x5c]
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 85eea1: sar edx, 4
        R.ecx = ((R.edx >>> 0)) | 0; // 85eea4: mov ecx, edx
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 85eea6: add edx, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 85eea8: shr ecx, 0x1f
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 85eeab: add ecx, edx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 85eead: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 85eeb0: shl edx, 2
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 85eeb3: cmp ecx, edx
        if (R.cLE) { pc = 0x85ef16; continue; } // 85eeb5: jle 0x85ef16
        pc = 0x85eeb7; continue;
      case 0x85eeb7:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 85eeb7: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 85eebb: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85eebe: test eax, eax
        if (R.zf) { pc = 0x85ef16; continue; } // 85eec0: je 0x85ef16
        pc = 0x85eec2; continue;
      case 0x85eec2:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85eec2: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 85eec4: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 85eeca: mov ecx, dword ptr [edx + ecx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85eecd: test ecx, ecx
        if (R.zf) { pc = 0x85ef16; continue; } // 85eecf: je 0x85ef16
        pc = 0x85eed1; continue;
      case 0x85eed1:
        R.sub(R.m.u8(((R.ecx + 0x43) | 0) >>> 0), 0x2, 8); // 85eed1: cmp byte ptr [ecx + 0x43], 2
        if (!R.zf) { pc = 0x85ef16; continue; } // 85eed5: jne 0x85ef16
        pc = 0x85eed7; continue;
      case 0x85eed7:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 85eed7: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x98) | 0) >>> 0)); // 85eed9: call dword ptr [eax + 0x98]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85eedf: test eax, eax
        if (R.zf) { pc = 0x85ef16; continue; } // 85eee1: je 0x85ef16
        pc = 0x85eee3; continue;
      case 0x85eee3:
        R.ebp = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 85eee3: mov ebp, dword ptr [esp + 0x60]
        R.eax = ((R.ebp >>> 0)) | 0; // 85eee7: mov eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 85eee9: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 85eeea: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 85eeed: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 85eeef: sar eax, 2
        R.push((R.eax >>> 0)); // 85eef2: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85eef3: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 85eef8: add eax, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85eefa: add esp, 4
        R.sub((R.eax >>> 0), 0x3d090, 32); // 85eefd: cmp eax, 0x3d090
        if (!R.cL) { pc = 0x85ef09; continue; } // 85ef02: jge 0x85ef09
        pc = 0x85ef04; continue;
      case 0x85ef04:
        R.eax = (0x3d090) | 0; // 85ef04: mov eax, 0x3d090
        pc = 0x85ef09; continue;
      case 0x85ef09:
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, 0x0); // 85ef09: mov byte ptr [esi + 0x1d], 0
        R.m.w8(((R.esi + 0x1c) | 0) >>> 0, 0x1); // 85ef0d: mov byte ptr [esi + 0x1c], 1
        R.m.w32(((R.esi + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 85ef11: mov dword ptr [esi + 0x21], eax
        pc = 0x85ef1a; continue; // 85ef14: jmp 0x85ef1a
      case 0x85ef16:
        R.m.w8(((R.esi + 0x1c) | 0) >>> 0, 0x0); // 85ef16: mov byte ptr [esi + 0x1c], 0
        pc = 0x85ef1a; continue;
      case 0x85ef1a:
        R.sub(R.m.u8(((R.edi + 0x3d) | 0) >>> 0), 0xb, 8); // 85ef1a: cmp byte ptr [edi + 0x3d], 0xb
        if (!R.zf) { pc = 0x85f010; continue; } // 85ef1e: jne 0x85f010
        pc = 0x85ef24; continue;
      case 0x85ef24:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1964, 16); // 85ef24: cmp bx, 0x1964
        if (R.cLE) { pc = 0x85f010; continue; } // 85ef29: jle 0x85f010
        pc = 0x85ef2f; continue;
      case 0x85ef2f:
        R.push(0x14); // 85ef2f: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85ef31: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 85ef36: movsx ecx, byte ptr [edi + 0x59]
        R.ebp = ((R.eax >>> 0)) | 0; // 85ef3a: mov ebp, eax
        R.eax = (0x51eb851f) | 0; // 85ef3c: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 85ef41: shl ecx, 2
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 85ef44: mov dword ptr [esp + 0x20], ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 85ef48: mov ebp, ecx
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85ef4a: movsx ecx, bx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85ef4d: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 85ef4f: sar edx, 4
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 85ef52: mov ecx, dword ptr [esp + 0x20]
        R.eax = ((R.edx >>> 0)) | 0; // 85ef56: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 85ef58: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85ef5b: add edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85ef5d: add esp, 4
        R.eax = (((R.m.u8(((R.esp + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 85ef60: movsx eax, byte ptr [esp + 0x5c]
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 85ef65: sub edx, ebp
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85ef67: sub edx, ecx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 85ef69: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85ef70: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 85ef72: shl ecx, 1
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 85ef74: cmp edx, ecx
        if (R.cLE) { pc = 0x85f010; continue; } // 85ef76: jle 0x85f010
        pc = 0x85ef7c; continue;
      case 0x85ef7c:
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 85ef7c: mov eax, dword ptr [esp + 0x60]
        R.edx = R.eax < 0 ? -1 : 0; // 85ef80: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 85ef81: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 85ef84: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 85ef86: sar eax, 2
        R.push((R.eax >>> 0)); // 85ef89: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85ef8a: call 0x90cfc0
        R.ebp = ((R.eax >>> 0)) | 0; // 85ef8f: mov ebp, eax
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 85ef91: mov eax, dword ptr [esp + 0x64]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 85ef95: add ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85ef97: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 85ef9a: mov dword ptr [esp + 0x1c], ebp
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 85ef9e: fild dword ptr [esp + 0x1c]
        R.edx = (((R.ebp + R.ebp) | 0)) | 0; // 85efa2: lea edx, [ebp + ebp]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 85efa6: mov dword ptr [esp + 0x1c], edx
        R.st[0] = R.st[0] * 0.95; // 85efaa: fmul qword ptr [0x9689d0]
        R.st[0] = R.st[0] + 150000.0; // 85efb0: fadd qword ptr [0x96fe58]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 85efb6: fild dword ptr [esp + 0x1c]
        R.m.wf64(((R.esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 85efba: fstp qword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f64(((R.esp + 0x34) | 0))); // 85efbe: fcom qword ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85efc2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85efc4: test ah, 0x41
        if (R.zf) { pc = 0x85efcf; continue; } // 85efc7: je 0x85efcf
        pc = 0x85efc9; continue;
      case 0x85efc9:
        R.fpop(); // 85efc9: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x34) | 0))); // 85efcb: fld qword ptr [esp + 0x34]
        pc = 0x85efcf; continue;
      case 0x85efcf:
        R.ftol(); // 85efcf: call 0x945640
        R.sub((R.eax >>> 0), 0xb71b00, 32); // 85efd4: cmp eax, 0xb71b00
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 85efd9: mov dword ptr [esp + 0x1c], eax
        if (R.cLE) { pc = 0x85eff4; continue; } // 85efdd: jle 0x85eff4
        pc = 0x85efdf; continue;
      case 0x85efdf:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 85efdf: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.21; // 85efe3: fmul qword ptr [0x96d398]
        R.st[0] = R.st[0] + 9500000.0; // 85efe9: fadd qword ptr [0x96fe50]
        R.ftol(); // 85efef: call 0x945640
        pc = 0x85eff4; continue;
      case 0x85eff4:
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 85eff4: add ebp, eax
        R.sub((R.ebp >>> 0), 0x3d090, 32); // 85eff6: cmp ebp, 0x3d090
        if (!R.cL) { pc = 0x85f003; continue; } // 85effc: jge 0x85f003
        pc = 0x85effe; continue;
      case 0x85effe:
        R.ebp = (0x3d090) | 0; // 85effe: mov ebp, 0x3d090
        pc = 0x85f003; continue;
      case 0x85f003:
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, 0x0); // 85f003: mov byte ptr [esi + 0x1d], 0
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, 0x1); // 85f007: mov byte ptr [esi + 0x1e], 1
        R.m.w32(((R.esi + 0x21) | 0) >>> 0, (R.ebp >>> 0)); // 85f00b: mov dword ptr [esi + 0x21], ebp
        pc = 0x85f014; continue; // 85f00e: jmp 0x85f014
      case 0x85f010:
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, 0x0); // 85f010: mov byte ptr [esi + 0x1e], 0
        pc = 0x85f014; continue;
      case 0x85f014:
        R.sub(R.m.u8(((R.edi + 0x3d) | 0) >>> 0), 0xb, 8); // 85f014: cmp byte ptr [edi + 0x3d], 0xb
        if (!R.zf) { pc = 0x85f129; continue; } // 85f018: jne 0x85f129
        pc = 0x85f01e; continue;
      case 0x85f01e:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x6d6, 16); // 85f01e: cmp bx, 0x6d6
        if (R.cLE) { pc = 0x85f129; continue; } // 85f023: jle 0x85f129
        pc = 0x85f029; continue;
      case 0x85f029:
        R.push(0x14); // 85f029: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85f02b: call 0x90cfc0
        R.ebp = ((R.eax >>> 0)) | 0; // 85f030: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85f032: add esp, 4
        R.eax = (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 85f035: movsx eax, byte ptr [edi + 0x59]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 85f039: shl eax, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 85f03b: mov dword ptr [esp + 0x1c], ebp
        R.ebp = ((R.eax >>> 0)) | 0; // 85f03f: mov ebp, eax
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85f041: movsx ecx, bx
        R.eax = (0x51eb851f) | 0; // 85f044: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85f049: imul ecx
        R.eax = (((R.m.u8(((R.edi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 85f04b: movsx eax, byte ptr [edi + 0x57]
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 85f04f: sar edx, 4
        R.ecx = ((R.edx >>> 0)) | 0; // 85f052: mov ecx, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 85f054: lea eax, [eax + eax*2]
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 85f057: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85f05a: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85f05c: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 85f060: sub edx, ebp
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85f062: add edx, eax
        R.eax = (((R.m.u8(((R.esp + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 85f064: movsx eax, byte ptr [esp + 0x5c]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85f069: sub edx, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85f06b: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 85f06e: shl eax, 1
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 85f070: cmp edx, eax
        if (R.cLE) { pc = 0x85f129; continue; } // 85f072: jle 0x85f129
        pc = 0x85f078; continue;
      case 0x85f078:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 85f078: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 85f07c: mov eax, dword ptr [ecx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85f07f: test eax, eax
        if (R.zf) { pc = 0x85f129; continue; } // 85f081: je 0x85f129
        pc = 0x85f087; continue;
      case 0x85f087:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85f087: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 85f089: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 85f08e: mov ecx, dword ptr [eax + edx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85f091: test ecx, ecx
        if (R.zf) { pc = 0x85f129; continue; } // 85f093: je 0x85f129
        pc = 0x85f099; continue;
      case 0x85f099:
        R.sub(R.m.u8(((R.ecx + 0x43) | 0) >>> 0), 0x2, 8); // 85f099: cmp byte ptr [ecx + 0x43], 2
        if (!R.zf) { pc = 0x85f129; continue; } // 85f09d: jne 0x85f129
        pc = 0x85f0a3; continue;
      case 0x85f0a3:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 85f0a3: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x9c) | 0) >>> 0)); // 85f0a5: call dword ptr [edx + 0x9c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85f0ab: test eax, eax
        if (R.zf) { pc = 0x85f129; continue; } // 85f0ad: je 0x85f129
        pc = 0x85f0af; continue;
      case 0x85f0af:
        R.ebx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 85f0af: mov ebx, dword ptr [esp + 0x60]
        R.eax = ((R.ebx >>> 0)) | 0; // 85f0b3: mov eax, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 85f0b5: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 85f0b6: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 85f0b8: sar eax, 1
        R.push((R.eax >>> 0)); // 85f0ba: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85f0bb: call 0x90cfc0
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 85f0c0: sub ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85f0c2: add esp, 4
        R.eax = ((R.ebx >>> 0)) | 0; // 85f0c5: mov eax, ebx
        R.sub((R.eax >>> 0), 0xc350, 32); // 85f0c7: cmp eax, 0xc350
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 85f0cc: mov dword ptr [esp + 0x60], eax
        if (!R.cL) { pc = 0x85f0db; continue; } // 85f0d0: jge 0x85f0db
        pc = 0x85f0d2; continue;
      case 0x85f0d2:
        R.eax = (0xc350) | 0; // 85f0d2: mov eax, 0xc350
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 85f0d7: mov dword ptr [esp + 0x60], eax
        pc = 0x85f0db; continue;
      case 0x85f0db:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85f0db: mov cl, byte ptr [edi + 0x59]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85f0de: mov dl, byte ptr [edi + 0x57]
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 85f0e1: cmp cl, 5
        if (!R.cL) { pc = 0x85f0f7; continue; } // 85f0e4: jge 0x85f0f7
        pc = 0x85f0e6; continue;
      case 0x85f0e6:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 85f0e6: cmp dl, 0xa
        if (R.cLE) { pc = 0x85f108; continue; } // 85f0e9: jle 0x85f108
        pc = 0x85f0eb; continue;
      case 0x85f0eb:
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 85f0eb: fild dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 0.5; // 85f0ef: fmul qword ptr [0x968968]
        pc = 0x85f117; continue; // 85f0f5: jmp 0x85f117
      case 0x85f0f7:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 85f0f7: cmp dl, 0xa
        if (R.cLE) { pc = 0x85f108; continue; } // 85f0fa: jle 0x85f108
        pc = 0x85f0fc; continue;
      case 0x85f0fc:
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 85f0fc: fild dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 0.75; // 85f100: fmul qword ptr [0x969040]
        pc = 0x85f117; continue; // 85f106: jmp 0x85f117
      case 0x85f108:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 85f108: cmp cl, 0xf
        if (!R.cL) { pc = 0x85f11c; continue; } // 85f10b: jge 0x85f11c
        pc = 0x85f10d; continue;
      case 0x85f10d:
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 85f10d: fild dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 0.85; // 85f111: fmul qword ptr [0x969520]
        pc = 0x85f117; continue;
      case 0x85f117:
        R.ftol(); // 85f117: call 0x945640
        pc = 0x85f11c; continue;
      case 0x85f11c:
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, 0x0); // 85f11c: mov byte ptr [esi + 0x1d], 0
        R.m.w8(((R.esi + 0x1f) | 0) >>> 0, 0x1); // 85f120: mov byte ptr [esi + 0x1f], 1
        R.m.w32(((R.esi + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 85f124: mov dword ptr [esi + 0x21], eax
        pc = 0x85f12d; continue; // 85f127: jmp 0x85f12d
      case 0x85f129:
        R.m.w8(((R.esi + 0x1f) | 0) >>> 0, 0x0); // 85f129: mov byte ptr [esi + 0x1f], 0
        pc = 0x85f12d; continue;
      case 0x85f12d:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 85f12d: mov eax, dword ptr [esp + 0x24]
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0xf, 8); // 85f131: cmp byte ptr [eax + 0x15], 0xf
        if (R.cL) { pc = 0x85f179; continue; } // 85f135: jl 0x85f179
        pc = 0x85f137; continue;
      case 0x85f137:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 85f137: mov ebp, dword ptr [esp + 0x20]
        R.eax = (0x66666667) | 0; // 85f13b: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebp >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85f140: imul ebp
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 85f142: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 85f145: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 85f147: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85f14a: add edx, eax
        R.push((R.edx >>> 0)); // 85f14c: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85f14d: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 85f152: mov ecx, eax
        R.eax = (0x66666667) | 0; // 85f154: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebp >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85f159: imul ebp
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 85f15b: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 85f15e: mov eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85f160: add esp, 4
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 85f163: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85f166: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 85f168: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85f16c: sub edx, ecx
        R.edx = (R.add((R.edx >>> 0), 0x19, 32)) | 0; // 85f16e: add edx, 0x19
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 85f171: or ebx, 0xffffffff
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 85f174: mov dword ptr [esi + 0x10], edx
        pc = 0x85f183; continue; // 85f177: jmp 0x85f183
      case 0x85f179:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 85f179: mov ebp, dword ptr [esp + 0x20]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 85f17d: or ebx, 0xffffffff
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 85f180: mov dword ptr [esi + 0x10], ebx
        pc = 0x85f183; continue;
      case 0x85f183:
        R.sub(R.m.u8(((R.eax + 0x13) | 0) >>> 0), 0xf, 8); // 85f183: cmp byte ptr [eax + 0x13], 0xf
        if (!R.cL) { pc = 0x85f19a; continue; } // 85f187: jge 0x85f19a
        pc = 0x85f189; continue;
      case 0x85f189:
        R.sub(R.m.u8(((R.eax + 0x14) | 0) >>> 0), 0xf, 8); // 85f189: cmp byte ptr [eax + 0x14], 0xf
        if (!R.cL) { pc = 0x85f19a; continue; } // 85f18d: jge 0x85f19a
        pc = 0x85f18f; continue;
      case 0x85f18f:
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0xf, 8); // 85f18f: cmp byte ptr [eax + 0x15], 0xf
        if (!R.cL) { pc = 0x85f19a; continue; } // 85f193: jge 0x85f19a
        pc = 0x85f195; continue;
      case 0x85f195:
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 85f195: mov dword ptr [esi + 0x14], ebx
        pc = 0x85f1d3; continue; // 85f198: jmp 0x85f1d3
      case 0x85f19a:
        R.eax = (0x66666667) | 0; // 85f19a: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebp >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85f19f: imul ebp
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 85f1a1: sar edx, 4
        R.ecx = ((R.edx >>> 0)) | 0; // 85f1a4: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 85f1a6: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85f1a9: add edx, ecx
        R.push((R.edx >>> 0)); // 85f1ab: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85f1ac: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 85f1b1: mov ecx, eax
        R.eax = (0x66666667) | 0; // 85f1b3: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebp >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85f1b8: imul ebp
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 85f1ba: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 85f1bd: mov eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85f1bf: add esp, 4
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 85f1c2: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85f1c5: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 85f1c7: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85f1cb: sub edx, ecx
        R.edx = (R.add((R.edx >>> 0), 0x19, 32)) | 0; // 85f1cd: add edx, 0x19
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 85f1d0: mov dword ptr [esi + 0x14], edx
        pc = 0x85f1d3; continue;
      case 0x85f1d3:
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0x14, 8); // 85f1d3: cmp byte ptr [eax + 0xf], 0x14
        if (!R.zf) { pc = 0x85f210; continue; } // 85f1d7: jne 0x85f210
        pc = 0x85f1d9; continue;
      case 0x85f1d9:
        R.eax = (0x66666667) | 0; // 85f1d9: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebp >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85f1de: imul ebp
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 85f1e0: sar edx, 4
        R.ecx = ((R.edx >>> 0)) | 0; // 85f1e3: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 85f1e5: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85f1e8: add edx, ecx
        R.push((R.edx >>> 0)); // 85f1ea: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85f1eb: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 85f1f0: mov ecx, eax
        R.eax = (0x66666667) | 0; // 85f1f2: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebp >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85f1f7: imul ebp
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 85f1f9: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 85f1fc: mov eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85f1fe: add esp, 4
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 85f201: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85f204: add edx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85f206: sub edx, ecx
        R.edx = (R.add((R.edx >>> 0), 0x19, 32)) | 0; // 85f208: add edx, 0x19
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 85f20b: mov dword ptr [esi + 0x18], edx
        pc = 0x85f213; continue; // 85f20e: jmp 0x85f213
      case 0x85f210:
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 85f210: mov dword ptr [esi + 0x18], ebx
        pc = 0x85f213; continue;
      case 0x85f213:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85f213: mov bl, byte ptr [esp + 0x5c]
        pc = 0x85f217; continue;
      case 0x85f217:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 85f217: mov eax, dword ptr [edi + 0x61]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 85f21a: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 85f21c: cmp eax, ebp
        if (!R.zf) { pc = 0x85f245; continue; } // 85f21e: jne 0x85f245
        pc = 0x85f220; continue;
      case 0x85f220:
        R.m.w8(((R.esi + 0x1c) | 0) >>> 0, 0x0); // 85f220: mov byte ptr [esi + 0x1c], 0
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, 0x0); // 85f224: mov byte ptr [esi + 0x1d], 0
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, 0x0); // 85f228: mov byte ptr [esi + 0x1e], 0
        R.m.w8(((R.esi + 0x1f) | 0) >>> 0, 0x0); // 85f22c: mov byte ptr [esi + 0x1f], 0
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 85f230: or edx, 0xffffffff
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, 0x0); // 85f233: mov byte ptr [esi + 0x20], 0
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 85f237: mov dword ptr [esi + 0x10], edx
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 85f23a: mov dword ptr [esi + 0x14], edx
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 85f23d: mov dword ptr [esi + 0x18], edx
        R.m.w32(((R.esi + 0x21) | 0) >>> 0, (R.ebp >>> 0)); // 85f240: mov dword ptr [esi + 0x21], ebp
        pc = 0x85f248; continue; // 85f243: jmp 0x85f248
      case 0x85f245:
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 85f245: or edx, 0xffffffff
        pc = 0x85f248; continue;
      case 0x85f248:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85f248: mov al, byte ptr [esp + 0x13]
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 85f24c: fld dword ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85f250: test al, al
        if (!R.zf) { pc = 0x85f74d; continue; } // 85f252: jne 0x85f74d
        pc = 0x85f258; continue;
      case 0x85f258:
        R.fcom(R.st[0], -1.0); // 85f258: fcom dword ptr [0x96a334]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 85f25e: mov ecx, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f262: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 85f264: test ah, 0x40
        if (!R.zf) { pc = 0x85f751; continue; } // 85f267: jne 0x85f751
        pc = 0x85f26d; continue;
      case 0x85f26d:
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 85f26d: mov eax, dword ptr [ecx + 0x53]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 85f270: cmp eax, ebp
        if (R.zf) { pc = 0x85f723; continue; } // 85f272: je 0x85f723
        pc = 0x85f278; continue;
      case 0x85f278:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85f278: mov eax, dword ptr [eax]
        R.edi = (R.m.u32(((0x9cf484) | 0) >>> 0)) | 0; // 85f27a: mov edi, dword ptr [0x9cf484]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 85f280: cmp eax, edi
        if (!R.zf) { pc = 0x85f2f0; continue; } // 85f282: jne 0x85f2f0
        pc = 0x85f284; continue;
      case 0x85f284:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85f284: movsx eax, bl
        R.edi = ((R.eax >>> 0)) | 0; // 85f287: mov edi, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 85f289: imul edi, eax
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.edi >>> 0)); // 85f28c: mov dword ptr [esp + 0x60], edi
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 85f290: fild dword ptr [esp + 0x60]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 85f294: fstp dword ptr [esp + 0x60]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 85f298: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f29c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85f29e: test ah, 1
        if (R.zf) { pc = 0x85f2a9; continue; } // 85f2a1: je 0x85f2a9
        pc = 0x85f2a3; continue;
      case 0x85f2a3:
        R.fpop(); // 85f2a3: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 85f2a5: fld dword ptr [esp + 0x60]
        pc = 0x85f2a9; continue;
      case 0x85f2a9:
        R.fcom(R.st[0], 1000.0); // 85f2a9: fcom qword ptr [0x968908]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f2af: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85f2b1: test ah, 0x41
        if (!R.zf) { pc = 0x85f2c8; continue; } // 85f2b4: jne 0x85f2c8
        pc = 0x85f2b6; continue;
      case 0x85f2b6:
        R.st[0] = R.st[0] - 1000.0; // 85f2b6: fsub qword ptr [0x968908]
        R.st[0] = R.st[0] * 0.5; // 85f2bc: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 1000.0; // 85f2c2: fadd qword ptr [0x968908]
        pc = 0x85f2c8; continue;
      case 0x85f2c8:
        R.fcom(R.st[0], 2500.0); // 85f2c8: fcom qword ptr [0x9690b0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f2ce: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85f2d0: test ah, 0x41
        if (!R.zf) { pc = 0x85f751; continue; } // 85f2d3: jne 0x85f751
        pc = 0x85f2d9; continue;
      case 0x85f2d9:
        R.st[0] = R.st[0] - 2500.0; // 85f2d9: fsub qword ptr [0x9690b0]
        R.st[0] = R.st[0] * 0.5; // 85f2df: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 2500.0; // 85f2e5: fadd qword ptr [0x9690b0]
        pc = 0x85f751; continue; // 85f2eb: jmp 0x85f751
      case 0x85f2f0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 85f2f0: cmp eax, dword ptr [0x9cf45c]
        if (!R.zf) { pc = 0x85f383; continue; } // 85f2f6: jne 0x85f383
        pc = 0x85f2fc; continue;
      case 0x85f2fc:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85f2fc: movsx eax, bl
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 85f2ff: imul eax, eax
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85f302: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 85f305: mov dword ptr [esp + 0x60], eax
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 85f309: fild dword ptr [esp + 0x60]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 85f30d: fstp dword ptr [esp + 0x60]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 85f311: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f315: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85f317: test ah, 1
        if (R.zf) { pc = 0x85f322; continue; } // 85f31a: je 0x85f322
        pc = 0x85f31c; continue;
      case 0x85f31c:
        R.fpop(); // 85f31c: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 85f31e: fld dword ptr [esp + 0x60]
        pc = 0x85f322; continue;
      case 0x85f322:
        R.eax = (R.m.u32(((R.ecx + 0x73) | 0) >>> 0)) | 0; // 85f322: mov eax, dword ptr [ecx + 0x73]
        R.sub((R.eax >>> 0), 0x3a98, 32); // 85f325: cmp eax, 0x3a98
        if (!R.cL) { pc = 0x85f354; continue; } // 85f32a: jge 0x85f354
        pc = 0x85f32c; continue;
      case 0x85f32c:
        R.fcom(R.st[0], 500.0); // 85f32c: fcom qword ptr [0x968878]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f332: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85f334: test ah, 0x41
        if (!R.zf) { pc = 0x85f751; continue; } // 85f337: jne 0x85f751
        pc = 0x85f33d; continue;
      case 0x85f33d:
        R.st[0] = R.st[0] - 500.0; // 85f33d: fsub qword ptr [0x968878]
        R.st[0] = R.st[0] * 0.25; // 85f343: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 500.0; // 85f349: fadd qword ptr [0x968878]
        pc = 0x85f751; continue; // 85f34f: jmp 0x85f751
      case 0x85f354:
        R.sub((R.eax >>> 0), 0x6b6c, 32); // 85f354: cmp eax, 0x6b6c
        if (!R.cL) { pc = 0x85f3b3; continue; } // 85f359: jge 0x85f3b3
        pc = 0x85f35b; continue;
      case 0x85f35b:
        R.fcom(R.st[0], 2500.0); // 85f35b: fcom qword ptr [0x9690b0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f361: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85f363: test ah, 0x41
        if (!R.zf) { pc = 0x85f751; continue; } // 85f366: jne 0x85f751
        pc = 0x85f36c; continue;
      case 0x85f36c:
        R.st[0] = R.st[0] - 2500.0; // 85f36c: fsub qword ptr [0x9690b0]
        R.st[0] = R.st[0] * 0.25; // 85f372: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 2500.0; // 85f378: fadd qword ptr [0x9690b0]
        pc = 0x85f751; continue; // 85f37e: jmp 0x85f751
      case 0x85f383:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2ac) | 0) >>> 0), 32); // 85f383: cmp eax, dword ptr [0x9cf2ac]
        if (!R.zf) { pc = 0x85f3db; continue; } // 85f389: jne 0x85f3db
        pc = 0x85f38b; continue;
      case 0x85f38b:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85f38b: movsx eax, bl
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 85f38e: imul eax, eax
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85f391: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 85f394: shl eax, 1
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 85f396: mov dword ptr [esp + 0x60], eax
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 85f39a: fild dword ptr [esp + 0x60]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 85f39e: fstp dword ptr [esp + 0x60]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 85f3a2: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f3a6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85f3a8: test ah, 1
        if (R.zf) { pc = 0x85f3b3; continue; } // 85f3ab: je 0x85f3b3
        pc = 0x85f3ad; continue;
      case 0x85f3ad:
        R.fpop(); // 85f3ad: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 85f3af: fld dword ptr [esp + 0x60]
        pc = 0x85f3b3; continue;
      case 0x85f3b3:
        R.fcom(R.st[0], 10000.0); // 85f3b3: fcom qword ptr [0x968910]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f3b9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85f3bb: test ah, 0x41
        if (!R.zf) { pc = 0x85f751; continue; } // 85f3be: jne 0x85f751
        pc = 0x85f3c4; continue;
      case 0x85f3c4:
        R.st[0] = R.st[0] - 10000.0; // 85f3c4: fsub qword ptr [0x968910]
        R.st[0] = R.st[0] * 0.25; // 85f3ca: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 10000.0; // 85f3d0: fadd qword ptr [0x968910]
        pc = 0x85f751; continue; // 85f3d6: jmp 0x85f751
      case 0x85f3db:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 85f3db: cmp eax, dword ptr [0x9cf314]
        if (R.zf) { pc = 0x85f6da; continue; } // 85f3e1: je 0x85f6da
        pc = 0x85f3e7; continue;
      case 0x85f3e7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 85f3e7: cmp eax, dword ptr [0x9cf300]
        if (R.zf) { pc = 0x85f6da; continue; } // 85f3ed: je 0x85f6da
        pc = 0x85f3f3; continue;
      case 0x85f3f3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf338) | 0) >>> 0), 32); // 85f3f3: cmp eax, dword ptr [0x9cf338]
        if (R.zf) { pc = 0x85f6da; continue; } // 85f3f9: je 0x85f6da
        pc = 0x85f3ff; continue;
      case 0x85f3ff:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4a8) | 0) >>> 0), 32); // 85f3ff: cmp eax, dword ptr [0x9cf4a8]
        if (R.zf) { pc = 0x85f683; continue; } // 85f405: je 0x85f683
        pc = 0x85f40b; continue;
      case 0x85f40b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf224) | 0) >>> 0), 32); // 85f40b: cmp eax, dword ptr [0x9cf224]
        if (R.zf) { pc = 0x85f683; continue; } // 85f411: je 0x85f683
        pc = 0x85f417; continue;
      case 0x85f417:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf510) | 0) >>> 0), 32); // 85f417: cmp eax, dword ptr [0x9cf510]
        if (R.zf) { pc = 0x85f607; continue; } // 85f41d: je 0x85f607
        pc = 0x85f423; continue;
      case 0x85f423:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2fc) | 0) >>> 0), 32); // 85f423: cmp eax, dword ptr [0x9cf2fc]
        if (R.zf) { pc = 0x85f607; continue; } // 85f429: je 0x85f607
        pc = 0x85f42f; continue;
      case 0x85f42f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2dc) | 0) >>> 0), 32); // 85f42f: cmp eax, dword ptr [0x9cf2dc]
        if (R.zf) { pc = 0x85f607; continue; } // 85f435: je 0x85f607
        pc = 0x85f43b; continue;
      case 0x85f43b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3e4) | 0) >>> 0), 32); // 85f43b: cmp eax, dword ptr [0x9cf3e4]
        if (R.zf) { pc = 0x85f607; continue; } // 85f441: je 0x85f607
        pc = 0x85f447; continue;
      case 0x85f447:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2c0) | 0) >>> 0), 32); // 85f447: cmp eax, dword ptr [0x9cf2c0]
        if (R.zf) { pc = 0x85f58b; continue; } // 85f44d: je 0x85f58b
        pc = 0x85f453; continue;
      case 0x85f453:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf430) | 0) >>> 0), 32); // 85f453: cmp eax, dword ptr [0x9cf430]
        if (R.zf) { pc = 0x85f58b; continue; } // 85f459: je 0x85f58b
        pc = 0x85f45f; continue;
      case 0x85f45f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf408) | 0) >>> 0), 32); // 85f45f: cmp eax, dword ptr [0x9cf408]
        if (R.zf) { pc = 0x85f58b; continue; } // 85f465: je 0x85f58b
        pc = 0x85f46b; continue;
      case 0x85f46b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf244) | 0) >>> 0), 32); // 85f46b: cmp eax, dword ptr [0x9cf244]
        if (R.zf) { pc = 0x85f50f; continue; } // 85f471: je 0x85f50f
        pc = 0x85f477; continue;
      case 0x85f477:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf434) | 0) >>> 0), 32); // 85f477: cmp eax, dword ptr [0x9cf434]
        if (R.zf) { pc = 0x85f50f; continue; } // 85f47d: je 0x85f50f
        pc = 0x85f483; continue;
      case 0x85f483:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf36c) | 0) >>> 0), 32); // 85f483: cmp eax, dword ptr [0x9cf36c]
        if (R.zf) { pc = 0x85f751; continue; } // 85f489: je 0x85f751
        pc = 0x85f48f; continue;
      case 0x85f48f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 85f48f: cmp eax, dword ptr [0x9cf2e4]
        if (R.zf) { pc = 0x85f751; continue; } // 85f495: je 0x85f751
        pc = 0x85f49b; continue;
      case 0x85f49b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 85f49b: cmp eax, dword ptr [0x9cf360]
        if (R.zf) { pc = 0x85f751; continue; } // 85f4a1: je 0x85f751
        pc = 0x85f4a7; continue;
      case 0x85f4a7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 85f4a7: cmp eax, dword ptr [0x9cf488]
        if (R.zf) { pc = 0x85f751; continue; } // 85f4ad: je 0x85f751
        pc = 0x85f4b3; continue;
      case 0x85f4b3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4f8) | 0) >>> 0), 32); // 85f4b3: cmp eax, dword ptr [0x9cf4f8]
        if (R.zf) { pc = 0x85f751; continue; } // 85f4b9: je 0x85f751
        pc = 0x85f4bf; continue;
      case 0x85f4bf:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85f4bf: movsx eax, bl
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 85f4c2: imul eax, eax
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85f4c5: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 85f4c8: shl eax, 1
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 85f4ca: mov dword ptr [esp + 0x60], eax
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 85f4ce: fild dword ptr [esp + 0x60]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 85f4d2: fstp dword ptr [esp + 0x60]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 85f4d6: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f4da: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85f4dc: test ah, 1
        if (R.zf) { pc = 0x85f4e7; continue; } // 85f4df: je 0x85f4e7
        pc = 0x85f4e1; continue;
      case 0x85f4e1:
        R.fpop(); // 85f4e1: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 85f4e3: fld dword ptr [esp + 0x60]
        pc = 0x85f4e7; continue;
      case 0x85f4e7:
        R.fcom(R.st[0], 25000.0); // 85f4e7: fcom qword ptr [0x9688d0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f4ed: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85f4ef: test ah, 0x41
        if (!R.zf) { pc = 0x85f751; continue; } // 85f4f2: jne 0x85f751
        pc = 0x85f4f8; continue;
      case 0x85f4f8:
        R.st[0] = R.st[0] - 25000.0; // 85f4f8: fsub qword ptr [0x9688d0]
        R.st[0] = R.st[0] * 0.25; // 85f4fe: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 25000.0; // 85f504: fadd qword ptr [0x9688d0]
        pc = 0x85f751; continue; // 85f50a: jmp 0x85f751
      case 0x85f50f:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85f50f: movsx eax, bl
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 85f512: imul eax, eax
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85f515: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 85f518: mov dword ptr [esp + 0x60], eax
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 85f51c: fild dword ptr [esp + 0x60]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 85f520: fstp dword ptr [esp + 0x60]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 85f524: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f528: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85f52a: test ah, 1
        if (R.zf) { pc = 0x85f535; continue; } // 85f52d: je 0x85f535
        pc = 0x85f52f; continue;
      case 0x85f52f:
        R.fpop(); // 85f52f: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 85f531: fld dword ptr [esp + 0x60]
        pc = 0x85f535; continue;
      case 0x85f535:
        R.sub(R.m.u8(((R.ecx + 0x64) | 0) >>> 0), 0x1, 8); // 85f535: cmp byte ptr [ecx + 0x64], 1
        if (R.zf) { pc = 0x85f563; continue; } // 85f539: je 0x85f563
        pc = 0x85f53b; continue;
      case 0x85f53b:
        R.fcom(R.st[0], 250.0); // 85f53b: fcom qword ptr [0x968898]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f541: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85f543: test ah, 0x41
        if (!R.zf) { pc = 0x85f751; continue; } // 85f546: jne 0x85f751
        pc = 0x85f54c; continue;
      case 0x85f54c:
        R.st[0] = R.st[0] - 250.0; // 85f54c: fsub qword ptr [0x968898]
        R.st[0] = R.st[0] * 0.15; // 85f552: fmul qword ptr [0x968f20]
        R.st[0] = R.st[0] + 250.0; // 85f558: fadd qword ptr [0x968898]
        pc = 0x85f751; continue; // 85f55e: jmp 0x85f751
      case 0x85f563:
        R.fcom(R.st[0], 500.0); // 85f563: fcom qword ptr [0x968878]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f569: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85f56b: test ah, 0x41
        if (!R.zf) { pc = 0x85f751; continue; } // 85f56e: jne 0x85f751
        pc = 0x85f574; continue;
      case 0x85f574:
        R.st[0] = R.st[0] - 500.0; // 85f574: fsub qword ptr [0x968878]
        R.st[0] = R.st[0] * 0.15; // 85f57a: fmul qword ptr [0x968f20]
        R.st[0] = R.st[0] + 500.0; // 85f580: fadd qword ptr [0x968878]
        pc = 0x85f751; continue; // 85f586: jmp 0x85f751
      case 0x85f58b:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85f58b: movsx eax, bl
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 85f58e: imul eax, eax
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85f591: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 85f594: mov dword ptr [esp + 0x60], eax
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 85f598: fild dword ptr [esp + 0x60]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 85f59c: fstp dword ptr [esp + 0x60]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 85f5a0: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f5a4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85f5a6: test ah, 1
        if (R.zf) { pc = 0x85f5b1; continue; } // 85f5a9: je 0x85f5b1
        pc = 0x85f5ab; continue;
      case 0x85f5ab:
        R.fpop(); // 85f5ab: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 85f5ad: fld dword ptr [esp + 0x60]
        pc = 0x85f5b1; continue;
      case 0x85f5b1:
        R.sub(R.m.u8(((R.ecx + 0x64) | 0) >>> 0), 0x1, 8); // 85f5b1: cmp byte ptr [ecx + 0x64], 1
        if (R.zf) { pc = 0x85f5df; continue; } // 85f5b5: je 0x85f5df
        pc = 0x85f5b7; continue;
      case 0x85f5b7:
        R.fcom(R.st[0], 250.0); // 85f5b7: fcom qword ptr [0x968898]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f5bd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85f5bf: test ah, 0x41
        if (!R.zf) { pc = 0x85f751; continue; } // 85f5c2: jne 0x85f751
        pc = 0x85f5c8; continue;
      case 0x85f5c8:
        R.st[0] = R.st[0] - 250.0; // 85f5c8: fsub qword ptr [0x968898]
        R.st[0] = R.st[0] * 0.1; // 85f5ce: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + 250.0; // 85f5d4: fadd qword ptr [0x968898]
        pc = 0x85f751; continue; // 85f5da: jmp 0x85f751
      case 0x85f5df:
        R.fcom(R.st[0], 350.0); // 85f5df: fcom qword ptr [0x96f870]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f5e5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85f5e7: test ah, 0x41
        if (!R.zf) { pc = 0x85f751; continue; } // 85f5ea: jne 0x85f751
        pc = 0x85f5f0; continue;
      case 0x85f5f0:
        R.st[0] = R.st[0] - 350.0; // 85f5f0: fsub qword ptr [0x96f870]
        R.st[0] = R.st[0] * 0.1; // 85f5f6: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + 350.0; // 85f5fc: fadd qword ptr [0x96f870]
        pc = 0x85f751; continue; // 85f602: jmp 0x85f751
      case 0x85f607:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85f607: movsx eax, bl
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 85f60a: imul eax, eax
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85f60d: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 85f610: mov dword ptr [esp + 0x60], eax
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 85f614: fild dword ptr [esp + 0x60]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 85f618: fstp dword ptr [esp + 0x60]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 85f61c: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f620: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85f622: test ah, 1
        if (R.zf) { pc = 0x85f62d; continue; } // 85f625: je 0x85f62d
        pc = 0x85f627; continue;
      case 0x85f627:
        R.fpop(); // 85f627: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 85f629: fld dword ptr [esp + 0x60]
        pc = 0x85f62d; continue;
      case 0x85f62d:
        R.sub(R.m.u8(((R.ecx + 0x64) | 0) >>> 0), 0x1, 8); // 85f62d: cmp byte ptr [ecx + 0x64], 1
        if (R.zf) { pc = 0x85f65b; continue; } // 85f631: je 0x85f65b
        pc = 0x85f633; continue;
      case 0x85f633:
        R.fcom(R.st[0], 125.0); // 85f633: fcom qword ptr [0x96fe48]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f639: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85f63b: test ah, 0x41
        if (!R.zf) { pc = 0x85f751; continue; } // 85f63e: jne 0x85f751
        pc = 0x85f644; continue;
      case 0x85f644:
        R.st[0] = R.st[0] - 125.0; // 85f644: fsub qword ptr [0x96fe48]
        R.st[0] = R.st[0] * 0.15; // 85f64a: fmul qword ptr [0x968f20]
        R.st[0] = R.st[0] + 125.0; // 85f650: fadd qword ptr [0x96fe48]
        pc = 0x85f751; continue; // 85f656: jmp 0x85f751
      case 0x85f65b:
        R.fcom(R.st[0], 200.0); // 85f65b: fcom qword ptr [0x96a648]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f661: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85f663: test ah, 0x41
        if (!R.zf) { pc = 0x85f751; continue; } // 85f666: jne 0x85f751
        pc = 0x85f66c; continue;
      case 0x85f66c:
        R.st[0] = R.st[0] - 200.0; // 85f66c: fsub qword ptr [0x96a648]
        R.st[0] = R.st[0] * 0.15; // 85f672: fmul qword ptr [0x968f20]
        R.st[0] = R.st[0] + 200.0; // 85f678: fadd qword ptr [0x96a648]
        pc = 0x85f751; continue; // 85f67e: jmp 0x85f751
      case 0x85f683:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85f683: movsx eax, bl
        R.edi = ((R.eax >>> 0)) | 0; // 85f686: mov edi, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 85f688: imul edi, eax
        R.edi = (R.shl((R.edi >>> 0), 0x2, 32)) | 0; // 85f68b: shl edi, 2
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.edi >>> 0)); // 85f68e: mov dword ptr [esp + 0x60], edi
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 85f692: fild dword ptr [esp + 0x60]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 85f696: fstp dword ptr [esp + 0x60]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 85f69a: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f69e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85f6a0: test ah, 1
        if (R.zf) { pc = 0x85f6ab; continue; } // 85f6a3: je 0x85f6ab
        pc = 0x85f6a5; continue;
      case 0x85f6a5:
        R.fpop(); // 85f6a5: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 85f6a7: fld dword ptr [esp + 0x60]
        pc = 0x85f6ab; continue;
      case 0x85f6ab:
        R.sub(R.m.u8(((R.ecx + 0x64) | 0) >>> 0), 0x1, 8); // 85f6ab: cmp byte ptr [ecx + 0x64], 1
        if (R.zf) { pc = 0x85f32c; continue; } // 85f6af: je 0x85f32c
        pc = 0x85f6b5; continue;
      case 0x85f6b5:
        R.fcom(R.st[0], 250.0); // 85f6b5: fcom qword ptr [0x968898]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f6bb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85f6bd: test ah, 0x41
        if (!R.zf) { pc = 0x85f751; continue; } // 85f6c0: jne 0x85f751
        pc = 0x85f6c6; continue;
      case 0x85f6c6:
        R.st[0] = R.st[0] - 250.0; // 85f6c6: fsub qword ptr [0x968898]
        R.st[0] = R.st[0] * 0.25; // 85f6cc: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 250.0; // 85f6d2: fadd qword ptr [0x968898]
        pc = 0x85f751; continue; // 85f6d8: jmp 0x85f751
      case 0x85f6da:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85f6da: movsx eax, bl
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 85f6dd: imul eax, eax
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85f6e0: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 85f6e3: shl eax, 1
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 85f6e5: mov dword ptr [esp + 0x60], eax
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 85f6e9: fild dword ptr [esp + 0x60]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 85f6ed: fstp dword ptr [esp + 0x60]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 85f6f1: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f6f5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85f6f7: test ah, 1
        if (R.zf) { pc = 0x85f702; continue; } // 85f6fa: je 0x85f702
        pc = 0x85f6fc; continue;
      case 0x85f6fc:
        R.fpop(); // 85f6fc: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 85f6fe: fld dword ptr [esp + 0x60]
        pc = 0x85f702; continue;
      case 0x85f702:
        R.fcom(R.st[0], 20000.0); // 85f702: fcom qword ptr [0x968888]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f708: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85f70a: test ah, 0x41
        if (!R.zf) { pc = 0x85f751; continue; } // 85f70d: jne 0x85f751
        pc = 0x85f70f; continue;
      case 0x85f70f:
        R.st[0] = R.st[0] - 20000.0; // 85f70f: fsub qword ptr [0x968888]
        R.st[0] = R.st[0] * 0.25; // 85f715: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 20000.0; // 85f71b: fadd qword ptr [0x968888]
        pc = 0x85f751; continue; // 85f721: jmp 0x85f751
      case 0x85f723:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85f723: movsx eax, bl
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 85f726: imul eax, eax
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85f729: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 85f72c: shl eax, 1
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 85f72e: mov dword ptr [esp + 0x60], eax
        R.fpush(R.m.s32(((R.esp + 0x60) | 0) >>> 0)); // 85f732: fild dword ptr [esp + 0x60]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 85f736: fstp dword ptr [esp + 0x60]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); // 85f73a: fcom dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85f73e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85f740: test ah, 1
        if (R.zf) { pc = 0x85f751; continue; } // 85f743: je 0x85f751
        pc = 0x85f745; continue;
      case 0x85f745:
        R.fpop(); // 85f745: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 85f747: fld dword ptr [esp + 0x60]
        pc = 0x85f751; continue; // 85f74b: jmp 0x85f751
      case 0x85f74d:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 85f74d: mov ecx, dword ptr [esp + 0x18]
        pc = 0x85f751; continue;
      case 0x85f751:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85f751: mov al, byte ptr [ecx + 0x64]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 85f754: cmp al, 2
        if (!R.zf) { pc = 0x85f75e; continue; } // 85f756: jne 0x85f75e
        pc = 0x85f758; continue;
      case 0x85f758:
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, R.logic(R.m.u8(((R.esi + 0x35) | 0) >>> 0) | 0x80, 8)); // 85f758: or byte ptr [esi + 0x35], 0x80
        pc = 0x85f782; continue; // 85f75c: jmp 0x85f782
      case 0x85f75e:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 85f75e: cmp al, 3
        if (!R.zf) { pc = 0x85f782; continue; } // 85f760: jne 0x85f782
        pc = 0x85f762; continue;
      case 0x85f762:
        R.m.w8(((R.esi + 0x1c) | 0) >>> 0, 0x0); // 85f762: mov byte ptr [esi + 0x1c], 0
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, 0x0); // 85f766: mov byte ptr [esi + 0x1d], 0
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, 0x0); // 85f76a: mov byte ptr [esi + 0x1e], 0
        R.m.w8(((R.esi + 0x1f) | 0) >>> 0, 0x0); // 85f76e: mov byte ptr [esi + 0x1f], 0
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, 0x0); // 85f772: mov byte ptr [esi + 0x20], 0
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 85f776: mov dword ptr [esi + 0x10], edx
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 85f779: mov dword ptr [esi + 0x14], edx
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 85f77c: mov dword ptr [esi + 0x18], edx
        R.m.w32(((R.esi + 0x21) | 0) >>> 0, (R.ebp >>> 0)); // 85f77f: mov dword ptr [esi + 0x21], ebp
        pc = 0x85f782; continue;
      case 0x85f782:
        R.ftol(); // 85f782: call 0x945640
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 85f787: mov dword ptr [esi + 0xc], eax
        pc = 0x85f78a; continue;
      case 0x85f78a:
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 85f78a: mov ecx, dword ptr [esp + 0x4c]
        R.edi = (R.pop()) | 0; // 85f78e: pop edi
        R.esi = (R.pop()) | 0; // 85f78f: pop esi
        R.ebp = (R.pop()) | 0; // 85f790: pop ebp
        R.ebx = (R.pop()) | 0; // 85f791: pop ebx
        /* fs */ // 85f792: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 85f799: add esp, 0x48
        return R.ret(2); // 85f79c: ret 8
      default: throw new Error(`f_85e960: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
