// 0x4cd6d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54c8e0=2tc, 5e8290=6, 66f4e0=0, 90d130=0, 944c9f=7, 944cff=5t, 944e46=1, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cd6d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cd6d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cd6d0:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 4cd6d0: sub esp, 0x210
        R.push((R.esi >>> 0)); // 4cd6d6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4cd6d7: mov esi, ecx
        R.m.w8(((R.esp + 0x4) | 0) >>> 0, 0x64); // 4cd6d9: mov byte ptr [esp + 4], 0x64
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 4cd6de: mov eax, dword ptr [esi + 0x10]
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4cd6e1: mov edx, dword ptr [esi + 0x14]
        R.ecx = (((R.eax + -0x4) | 0)) | 0; // 4cd6e4: lea ecx, [eax - 4]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4cd6e7: cmp edx, ecx
        if (R.cLE) { pc = 0x4cd7c3; continue; } // 4cd6e9: jle 0x4cd7c3
        pc = 0x4cd6ef; continue;
      case 0x4cd6ef:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cd6ef: mov ecx, dword ptr [esi + 0xc]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 4cd6f2: add eax, 0x64
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4cd6f5: test ecx, ecx
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4cd6f7: mov dword ptr [esi + 0x10], eax
        if (R.zf) { pc = 0x4cd713; continue; } // 4cd6fa: je 0x4cd713
        pc = 0x4cd6fc; continue;
      case 0x4cd6fc:
        R.edx = (((R.eax * 8) | 0)) | 0; // 4cd6fc: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd703: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 4cd705: shl edx, 1
        R.push((R.edx >>> 0)); // 4cd707: push edx
        R.push((R.ecx >>> 0)); // 4cd708: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 4cd709: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4cd70e: add esp, 8
        pc = 0x4cd727; continue; // 4cd711: jmp 0x4cd727
      case 0x4cd713:
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4cd713: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd71a: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 4cd71c: shl ecx, 1
        R.push((R.ecx >>> 0)); // 4cd71e: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 4cd71f: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cd724: add esp, 4
        pc = 0x4cd727; continue;
      case 0x4cd727:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cd727: test eax, eax
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4cd729: mov dword ptr [esi + 0xc], eax
        if (!R.zf) { pc = 0x4cd7c3; continue; } // 4cd72c: jne 0x4cd7c3
        pc = 0x4cd732; continue;
      case 0x4cd732:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4cd732: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 4cd736: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 4cd73d: push edx
        R.push((R.eax >>> 0)); // 4cd73e: push eax
        R.push(0x0); // 4cd73f: push 0
        R.push(0x0); // 4cd741: push 0
        R.push(0x9a8190); // 4cd743: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4cd748: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4cd74d: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4cd750: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 4cd754: lea edx, [esp + 0x114]
        R.push(0x9a83e0); // 4cd75b: push 0x9a83e0
        R.push(0x103e); // 4cd760: push 0x103e
        R.push((R.ecx >>> 0)); // 4cd765: push ecx
        R.push((R.edx >>> 0)); // 4cd766: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4cd767: call 0x90d130
        R.push((R.eax >>> 0)); // 4cd76c: push eax
        R.push(0x9a8120); // 4cd76d: push 0x9a8120
        R.push(0xae24d0); // 4cd772: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 4cd777: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 4cd77c: add esp, 0x1c
        R.push(0x9a8108); // 4cd77f: push 0x9a8108
        R.push(0xae28bc); // 4cd784: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4cd789: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4cd78e: add esp, 8
        R.push(0xae24d0); // 4cd791: push 0xae24d0
        R.push(0x9a7ff8); // 4cd796: push 0x9a7ff8
        R.push(0xae26c4); // 4cd79b: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 4cd7a0: call 0x66f4e0
        R.push(0x0); // 4cd7a5: push 0
        R.push(0xae26c4); // 4cd7a7: push 0xae26c4
        R.push(0xae28bc); // 4cd7ac: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 4cd7b1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4cd7b6: add esp, 0x18
        R.esi = (R.pop()) | 0; // 4cd7b9: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 4cd7ba: add esp, 0x210
        return R.ret(4); // 4cd7c0: ret 0x10
      case 0x4cd7c3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x224) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cd7c3: mov al, byte ptr [esp + 0x224]
        R.push((R.ebx >>> 0)); // 4cd7ca: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 4cd7cb: mov ebx, dword ptr [esp + 0x220]
        R.push((R.ebp >>> 0)); // 4cd7d2: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 4cd7d3: mov ebp, dword ptr [esp + 0x220]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4cd7da: cmp al, 1
        R.push((R.edi >>> 0)); // 4cd7dc: push edi
        if (!R.zf) { pc = 0x4cd942; continue; } // 4cd7dd: jne 0x4cd942
        pc = 0x4cd7e3; continue;
      case 0x4cd7e3:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 4cd7e3: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cd7e6: test eax, eax
        if (R.zf) { pc = 0x4cd8c4; continue; } // 4cd7e8: je 0x4cd8c4
        pc = 0x4cd7ee; continue;
      case 0x4cd7ee:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4cd7ee: test ebp, ebp
        if (!R.zf) { pc = 0x4cd7f6; continue; } // 4cd7f0: jne 0x4cd7f6
        pc = 0x4cd7f2; continue;
      case 0x4cd7f2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cd7f2: xor eax, eax
        pc = 0x4cd82a; continue; // 4cd7f4: jmp 0x4cd82a
      case 0x4cd7f6:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cd7f6: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cd7f9: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4cd7ff: cmp eax, ecx
        if (R.cL) { pc = 0x4cd807; continue; } // 4cd801: jl 0x4cd807
        pc = 0x4cd803; continue;
      case 0x4cd803:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cd803: xor eax, eax
        pc = 0x4cd82a; continue; // 4cd805: jmp 0x4cd82a
      case 0x4cd807:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cd807: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cd80d: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cd810: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd813: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4cd815: mov eax, dword ptr [ecx + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cd818: test eax, eax
        if (!R.cL) { pc = 0x4cd820; continue; } // 4cd81a: jge 0x4cd820
        pc = 0x4cd81c; continue;
      case 0x4cd81c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cd81c: xor eax, eax
        pc = 0x4cd82a; continue; // 4cd81e: jmp 0x4cd82a
      case 0x4cd820:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cd820: mov ecx, dword ptr [esi]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cd822: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cd825: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cd828: add eax, ecx
        pc = 0x4cd82a; continue;
      case 0x4cd82a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cd82a: mov al, byte ptr [eax + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x64, 8)) & 0xff) << 0)) | 0; // 4cd82d: add al, 0x64
        R.sub(((R.eax >>> 0) & 0xff), 0x50, 8); // 4cd82f: cmp al, 0x50
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cd831: mov byte ptr [esp + 0x10], al
        if (R.cBE) { pc = 0x4cd942; continue; } // 4cd835: jbe 0x4cd942
        pc = 0x4cd83b; continue;
      case 0x4cd83b:
        R.sub(((R.eax >>> 0) & 0xff), 0x96, 8); // 4cd83b: cmp al, 0x96
        if (R.cBE) { pc = 0x4cd8c4; continue; } // 4cd83d: jbe 0x4cd8c4
        pc = 0x4cd843; continue;
      case 0x4cd843:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4cd843: mov eax, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cd846: mov edx, dword ptr [esi + 0xc]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cd849: mov edi, dword ptr [esp + 0x10]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4cd84d: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd854: sub ecx, eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cd856: mov eax, dword ptr [ebp]
        R.m.w32(((R.edx + R.ecx * 2) | 0) >>> 0, (R.eax >>> 0)); // 4cd859: mov dword ptr [edx + ecx*2], eax
        R.eax = ((R.edi >>> 0)) | 0; // 4cd85c: mov eax, edi
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 4cd85e: and eax, 0xff
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cd863: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cd866: lea ecx, [eax + eax*8]
        R.eax = (0x51eb851f) | 0; // 4cd869: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 4cd86e: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 4cd870: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 4cd872: sar edx, 6
        R.ecx = ((R.edx >>> 0)) | 0; // 4cd875: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 4cd877: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cd87a: add edx, ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 4cd87c: mov ecx, ebx
        R.push((R.edx >>> 0)); // 4cd87e: push edx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4cd87f: lea edx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 4cd883: push edx
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 4cd884: call 0x54c8e0
        R.push((R.eax >>> 0)); // 4cd889: push eax
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4cd88a: lea eax, [esp + 0x1c]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cd88e: mov edx, dword ptr [esi + 0xc]
        R.push((R.eax >>> 0)); // 4cd891: push eax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4cd892: mov eax, dword ptr [esi + 0x14]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4cd895: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd89c: sub ecx, eax
        R.ecx = (((R.edx + R.ecx * 2 + 0x4) | 0)) | 0; // 4cd89e: lea ecx, [edx + ecx*2 + 4]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cd8a2: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4cd8a7: mov eax, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cd8aa: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4cd8ad: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd8b4: sub ecx, eax
        R.m.w8(((R.edx + R.ecx * 2 + 0xd) | 0) >>> 0, 0x2); // 4cd8b6: mov byte ptr [edx + ecx*2 + 0xd], 2
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4cd8bb: mov eax, dword ptr [esi + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4cd8be: inc eax
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cd8bf: mov dword ptr [esi + 0x14], eax
        pc = 0x4cd8c8; continue; // 4cd8c2: jmp 0x4cd8c8
      case 0x4cd8c4:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cd8c4: mov edi, dword ptr [esp + 0x10]
        pc = 0x4cd8c8; continue;
      case 0x4cd8c8:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4cd8c8: mov eax, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cd8cb: mov edx, dword ptr [esi + 0xc]
        R.edi = (R.logic((R.edi >>> 0) & 0xff, 32)) | 0; // 4cd8ce: and edi, 0xff
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4cd8d4: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd8db: sub ecx, eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cd8dd: mov eax, dword ptr [ebp]
        R.m.w32(((R.edx + R.ecx * 2) | 0) >>> 0, (R.eax >>> 0)); // 4cd8e0: mov dword ptr [edx + ecx*2], eax
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 4cd8e3: lea eax, [edi + edi*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cd8e6: lea ecx, [eax + eax*4]
        R.eax = (0x51eb851f) | 0; // 4cd8e9: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 4cd8ee: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 4cd8f0: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 4cd8f2: sar edx, 6
        R.ecx = ((R.edx >>> 0)) | 0; // 4cd8f5: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 4cd8f7: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cd8fa: add edx, ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 4cd8fc: mov ecx, ebx
        R.push((R.edx >>> 0)); // 4cd8fe: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 4cd8ff: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 4cd903: push edx
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 4cd904: call 0x54c8e0
        R.push((R.eax >>> 0)); // 4cd909: push eax
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 4cd90a: lea eax, [esp + 0x14]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cd90e: mov edx, dword ptr [esi + 0xc]
        R.push((R.eax >>> 0)); // 4cd911: push eax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4cd912: mov eax, dword ptr [esi + 0x14]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4cd915: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd91c: sub ecx, eax
        R.ecx = (((R.edx + R.ecx * 2 + 0x4) | 0)) | 0; // 4cd91e: lea ecx, [edx + ecx*2 + 4]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cd922: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4cd927: mov eax, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cd92a: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4cd92d: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd934: sub ecx, eax
        R.m.w8(((R.edx + R.ecx * 2 + 0xd) | 0) >>> 0, 0x2); // 4cd936: mov byte ptr [edx + ecx*2 + 0xd], 2
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4cd93b: mov eax, dword ptr [esi + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4cd93e: inc eax
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cd93f: mov dword ptr [esi + 0x14], eax
        pc = 0x4cd942; continue;
      case 0x4cd942:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4cd942: mov eax, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cd945: mov edx, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 4cd948: push ebx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4cd949: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd950: sub ecx, eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cd952: mov eax, dword ptr [ebp]
        R.m.w32(((R.edx + R.ecx * 2) | 0) >>> 0, (R.eax >>> 0)); // 4cd955: mov dword ptr [edx + ecx*2], eax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4cd958: mov eax, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cd95b: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4cd95e: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd965: sub ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x230) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cd967: mov al, byte ptr [esp + 0x230]
        R.m.w8(((R.edx + R.ecx * 2 + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cd96e: mov byte ptr [edx + ecx*2 + 0xc], al
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4cd972: mov eax, dword ptr [esi + 0x14]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4cd975: lea ecx, [esp + 0x1c]
        R.edx = (((R.eax * 8) | 0)) | 0; // 4cd979: lea edx, [eax*8]
        R.push((R.ecx >>> 0)); // 4cd980: push ecx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd981: sub edx, eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cd983: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.edx * 2 + 0x4) | 0)) | 0; // 4cd986: lea ecx, [eax + edx*2 + 4]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cd98a: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4cd98f: mov eax, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cd992: mov edx, dword ptr [esi + 0xc]
        R.edi = (R.pop()) | 0; // 4cd995: pop edi
        R.ebp = (R.pop()) | 0; // 4cd996: pop ebp
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4cd997: lea ecx, [eax*8]
        R.ebx = (R.pop()) | 0; // 4cd99e: pop ebx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd99f: sub ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x224) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cd9a1: mov al, byte ptr [esp + 0x224]
        R.m.w8(((R.edx + R.ecx * 2 + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cd9a8: mov byte ptr [edx + ecx*2 + 0xd], al
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4cd9ac: mov eax, dword ptr [esi + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4cd9af: inc eax
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cd9b0: mov dword ptr [esi + 0x14], eax
        R.esi = (R.pop()) | 0; // 4cd9b3: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 4cd9b4: add esp, 0x210
        return R.ret(4); // 4cd9ba: ret 0x10
      default: throw new Error(`f_4cd6d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
