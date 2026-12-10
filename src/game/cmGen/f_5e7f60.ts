// 0x5e7f60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e3680=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e7f60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e7f60;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e7f60:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e7f60: mov eax, dword ptr [0xaebe0c]
        R.esp = (R.sub((R.esp >>> 0), 0x90, 32)) | 0; // 5e7f65: sub esp, 0x90
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e7f6b: test eax, eax
        if (!R.zf) { pc = 0x5e8154; continue; } // 5e7f6d: jne 0x5e8154
        pc = 0x5e7f73; continue;
      case 0x5e7f73:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e7f73: mov eax, dword ptr [0xaebde4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e7f78: test eax, eax
        if (R.zf) { pc = 0x5e8154; continue; } // 5e7f7a: je 0x5e8154
        pc = 0x5e7f80; continue;
      case 0x5e7f80:
        R.ecx = (R.m.u32(((R.esp + 0xa0) | 0) >>> 0)) | 0; // 5e7f80: mov ecx, dword ptr [esp + 0xa0]
        R.edx = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 5e7f87: mov edx, dword ptr [esp + 0x9c]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5e7f8e: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 5e7f92: push eax
        R.eax = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 5e7f93: mov eax, dword ptr [esp + 0x9c]
        R.push((R.ecx >>> 0)); // 5e7f9a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 5e7f9b: mov ecx, dword ptr [esp + 0x9c]
        R.push((R.edx >>> 0)); // 5e7fa2: push edx
        R.push((R.eax >>> 0)); // 5e7fa3: push eax
        R.push((R.ecx >>> 0)); // 5e7fa4: push ecx
        R.call(0x5e3680, { n: 5, thisEcx: true, calleeClean: false }); // 5e7fa5: call 0x5e3680
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e7faa: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e7fad: test eax, eax
        if (R.zf) { pc = 0x5e8154; continue; } // 5e7faf: je 0x5e8154
        pc = 0x5e7fb5; continue;
      case 0x5e7fb5:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e7fb5: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e7fba: push 0
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5e7fbc: lea ecx, [esp + 0x28]
        R.push(0x21); // 5e7fc0: push 0x21
        R.push((R.ecx >>> 0)); // 5e7fc2: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5e7fc3: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x6c); // 5e7fc7: mov dword ptr [esp + 0x30], 0x6c
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e7fcf: mov edx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 5e7fd1: push ecx
        R.push((R.eax >>> 0)); // 5e7fd2: push eax
        R.callInd(R.m.u32(((R.edx + 0x64) | 0) >>> 0)); // 5e7fd3: call dword ptr [edx + 0x64]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e7fd6: test eax, eax
        if (!R.zf) { pc = 0x5e8154; continue; } // 5e7fd8: jne 0x5e8154
        pc = 0x5e7fde; continue;
      case 0x5e7fde:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e7fde: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e7fe2: mov ecx, dword ptr [esp + 0x20]
        R.push((R.ebx >>> 0)); // 5e7fe6: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5e7fe7: mov ebx, dword ptr [esp + 0x4c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5e7feb: cmp eax, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5e7fed: mov dword ptr [esp + 0xc], eax
        if (!R.cLE) { pc = 0x5e8143; continue; } // 5e7ff1: jg 0x5e8143
        pc = 0x5e7ff7; continue;
      case 0x5e7ff7:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e7ff7: mov ecx, dword ptr [esp + 0x20]
        R.push((R.ebp >>> 0)); // 5e7ffb: push ebp
        R.push((R.esi >>> 0)); // 5e7ffc: push esi
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e7ffd: mov esi, dword ptr [esp + 0x20]
        R.push((R.edi >>> 0)); // 5e8001: push edi
        pc = 0x5e8002; continue;
      case 0x5e8002:
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 5e8002: cmp esi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5e8004: mov dword ptr [esp + 0x10], esi
        if (!R.cLE) { pc = 0x5e811a; continue; } // 5e8008: jg 0x5e811a
        pc = 0x5e800e; continue;
      case 0x5e800e:
        R.edi = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e800e: mov edi, dword ptr [0xaebe0c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e8014: mov cx, word ptr [ebx]
        R.esi = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5e8017: mov esi, dword ptr [0xae316c]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5e801d: test edi, edi
        if (!R.zf) { pc = 0x5e8067; continue; } // 5e801f: jne 0x5e8067
        pc = 0x5e8021; continue;
      case 0x5e8021:
        R.edx = (R.m.u32(((0xae3168) | 0) >>> 0)) | 0; // 5e8021: mov edx, dword ptr [0xae3168]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e8027: and ecx, 0xffff
        R.eax = ((R.ecx >>> 0)) | 0; // 5e802d: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 5e802f: and eax, edx
        R.ebp = (((R.edx + 0x1) | 0)) | 0; // 5e8031: lea ebp, [edx + 1]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e8034: shl eax, 8
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e8037: xor edx, edx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ebp >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e8039: div ebp
        R.ebp = (((R.esi + 0x1) | 0)) | 0; // 5e803b: lea ebp, [esi + 1]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e803e: xor edx, edx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e8040: mov byte ptr [esp + 0x1c], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e8044: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.esi >>> 0), 32)) | 0; // 5e8046: and eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e8048: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ebp >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e804b: div ebp
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e804d: xor edx, edx
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e804f: mov byte ptr [esp + 0x20], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e8053: mov eax, ecx
        R.ecx = (R.m.u32(((0xae3170) | 0) >>> 0)) | 0; // 5e8055: mov ecx, dword ptr [0xae3170]
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e805b: and eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e805d: shl eax, 8
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e8060: inc ecx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e8061: div ecx
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e8063: mov byte ptr [esp + 0x14], al
        pc = 0x5e8067; continue;
      case 0x5e8067:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e8067: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e806b: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e806f: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5e8073: and ecx, 0xff
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e8079: and edx, 0xff
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e807f: and eax, 0xff
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5e8084: add ecx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e8086: add ecx, eax
        R.eax = (0x55555556) | 0; // 5e8088: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e808d: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 5e808f: mov eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 5e8091: mov ecx, eax
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5e8093: shr ecx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e8096: add eax, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5e8098: test edi, edi
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e809a: mov byte ptr [esp + 0x14], al
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e809e: mov byte ptr [esp + 0x20], al
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e80a2: mov byte ptr [esp + 0x1c], al
        if (R.zf) { pc = 0x5e80ac; continue; } // 5e80a6: je 0x5e80ac
        pc = 0x5e80a8; continue;
      case 0x5e80a8:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5e80a8: xor ecx, ecx
        pc = 0x5e80fb; continue; // 5e80aa: jmp 0x5e80fb
      case 0x5e80ac:
        R.sub((R.esi >>> 0), 0x7e0, 32); // 5e80ac: cmp esi, 0x7e0
        if (!R.zf) { pc = 0x5e80dc; continue; } // 5e80b2: jne 0x5e80dc
        pc = 0x5e80b4; continue;
      case 0x5e80b4:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e80b4: mov dl, al
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e80b6: xor cx, cx
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e80b9: and dl, 0xf8
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e80bc: mov cl, dl
        R.edx = ((R.edx & 0xffff0000) | (((R.logic(((R.edx >>> 0) & 0xffff) ^ ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e80be: xor dx, dx
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e80c1: mov dl, al
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5e80c3: shl ecx, 5
        R.edx = (R.logic((R.edx >>> 0) & 0xfffc, 32)) | 0; // 5e80c6: and edx, 0xfffc
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e80cc: shr al, 3
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e80cf: or ecx, edx
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e80d1: movzx ax, al
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 5e80d5: shl ecx, 3
        R.ecx = (R.logic((R.ecx >>> 0) | (R.eax >>> 0), 32)) | 0; // 5e80d8: or ecx, eax
        pc = 0x5e80fb; continue; // 5e80da: jmp 0x5e80fb
      case 0x5e80dc:
        R.edx = ((R.edx & 0xffff0000) | (((R.logic(((R.edx >>> 0) & 0xffff) ^ ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e80dc: xor dx, dx
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e80df: mov dl, al
        R.edx = (R.logic((R.edx >>> 0) & 0xfff8, 32)) | 0; // 5e80e1: and edx, 0xfff8
        R.ecx = ((R.edx >>> 0)) | 0; // 5e80e7: mov ecx, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5e80e9: shl ecx, 5
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e80ec: or ecx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.logic(((R.edx >>> 0) & 0xffff) ^ ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e80ee: xor dx, dx
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e80f1: shr al, 3
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5e80f4: shl ecx, 2
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e80f7: mov dl, al
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e80f9: or ecx, edx
        pc = 0x5e80fb; continue;
      case 0x5e80fb:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e80fb: mov eax, dword ptr [esp + 0x10]
        R.m.w16(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5e80ff: mov word ptr [ebx], cx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e8102: mov ecx, dword ptr [esp + 0x2c]
        R.ebx = (R.add((R.ebx >>> 0), 0x2, 32)) | 0; // 5e8106: add ebx, 2
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e8109: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5e810a: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5e810c: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x5e800e; continue; } // 5e8110: jle 0x5e800e
        pc = 0x5e8116; continue;
      case 0x5e8116:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e8116: mov esi, dword ptr [esp + 0x24]
        pc = 0x5e811a; continue;
      case 0x5e811a:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e811a: mov eax, dword ptr [esp + 0x44]
        R.edx = R.eax < 0 ? -1 : 0; // 5e811e: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e811f: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e8121: mov edx, dword ptr [esp + 0x30]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e8125: sar eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e8127: sub eax, ecx
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5e8129: add eax, esi
        R.ebx = (((R.ebx + R.eax * 2 + -0x2) | 0)) | 0; // 5e812b: lea ebx, [ebx + eax*2 - 2]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e812f: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e8133: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e8134: cmp eax, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5e8136: mov dword ptr [esp + 0x18], eax
        if (R.cLE) { pc = 0x5e8002; continue; } // 5e813a: jle 0x5e8002
        pc = 0x5e8140; continue;
      case 0x5e8140:
        R.edi = (R.pop()) | 0; // 5e8140: pop edi
        R.esi = (R.pop()) | 0; // 5e8141: pop esi
        R.ebp = (R.pop()) | 0; // 5e8142: pop ebp
        pc = 0x5e8143; continue;
      case 0x5e8143:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e8143: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e8148: push 0
        R.push((R.eax >>> 0)); // 5e814a: push eax
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e814b: mov ecx, dword ptr [eax]
        R.callInd(R.m.u32(((R.ecx + 0x80) | 0) >>> 0)); // 5e814d: call dword ptr [ecx + 0x80]
        R.ebx = (R.pop()) | 0; // 5e8153: pop ebx
        pc = 0x5e8154; continue;
      case 0x5e8154:
        R.esp = (R.add((R.esp >>> 0), 0x90, 32)) | 0; // 5e8154: add esp, 0x90
        return R.ret(0); // 5e815a: ret 
      default: throw new Error(`f_5e7f60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
