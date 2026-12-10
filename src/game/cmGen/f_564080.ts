// 0x564080 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4031a0=0t, 403320=1tc, 4041d0=1tc, 55f300=4tc, 55f7c0=1tc, 55f990=18tc, 55fba0=11tc, 560140=1tc, 562370=3c, 567ac0=4tc, 567ae0=4tc, 567b00=2750t, 567b40=1tc, 567be0=1tc, 567c80=1tc, 567d30=1tc, 567de0=1tc, 567e90=1tc, 567f40=1tc, 567ff0=1tc, 5680b0=2tc, 5680f0=2t, 568290=3c, 5e76f0=3, 5e8170=1, 5e8290=6, 5ee150=21tc, 5ee4a0=19tc, 5eed50=2tc, 5eef80=2tc, 66f4e0=0, 77ac30=3tc, 7feeb0=1tc, 802cb0=2tc, 802ce0=1tc, 84c830=3c, 84cb10=2750t, 84cb70=1tc, 84cbc0=3tc, 84ccc0=2tc, 90d130=0, 944c9f=6, 944cff=5t, 944e46=1, 9452ca=1t, 945501=2, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_564080(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x564080;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x564080:
        R.eax = (0x2af8) | 0; // 564080: mov eax, 0x2af8
        R.esp = (R.esp - R.eax) | 0; // 564085: call 0x945610
        R.push((R.ebx >>> 0)); // 56408a: push ebx
        R.push((R.ebp >>> 0)); // 56408b: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x2b0c) | 0) >>> 0)) | 0; // 56408c: mov ebp, dword ptr [esp + 0x2b0c]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 564093: mov dword ptr [esp + 8], ecx
        R.eax = (0x1) | 0; // 564097: mov eax, 1
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56409c: xor ebx, ebx
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 56409e: mov ecx, dword ptr [ebp + 8]
        R.push((R.esi >>> 0)); // 5640a1: push esi
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5640a2: cmp ecx, eax
        R.push((R.edi >>> 0)); // 5640a4: push edi
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 5640a5: mov dword ptr [ebp + 4], ebx
        if (!R.cf) { pc = 0x564112; continue; } // 5640a8: jae 0x564112
        pc = 0x5640aa; continue;
      case 0x5640aa:
        R.eax = (((R.esp + 0x504) | 0)) | 0; // 5640aa: lea eax, [esp + 0x504]
        R.ecx = (((R.esp + 0x304) | 0)) | 0; // 5640b1: lea ecx, [esp + 0x304]
        R.push((R.eax >>> 0)); // 5640b8: push eax
        R.push((R.ecx >>> 0)); // 5640b9: push ecx
        R.push((R.ebx >>> 0)); // 5640ba: push ebx
        R.push((R.ebx >>> 0)); // 5640bb: push ebx
        R.push(0x9c3734); // 5640bc: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5640c1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5640c6: add esp, 0x14
        R.edx = (((R.esp + 0x504) | 0)) | 0; // 5640c9: lea edx, [esp + 0x504]
        R.eax = (((R.esp + 0x304) | 0)) | 0; // 5640d0: lea eax, [esp + 0x304]
        R.push(0x8f); // 5640d7: push 0x8f
        R.push((R.edx >>> 0)); // 5640dc: push edx
        R.push((R.eax >>> 0)); // 5640dd: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5640de: call 0x90d130
        R.push((R.eax >>> 0)); // 5640e3: push eax
        R.push(0x9870e8); // 5640e4: push 0x9870e8
        R.push(0xae24d0); // 5640e9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5640ee: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5640f3: push ebx
        R.push(0xae24d0); // 5640f4: push 0xae24d0
        R.push(0x9870e0); // 5640f9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5640fe: call 0x5e8290
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 564103: mov cl, byte ptr [esp + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 564107: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56410a: mov dword ptr [0xb67a34], ebx
        pc = 0x56411e; continue; // 564110: jmp 0x56411e
      case 0x564112:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 564112: mov ecx, dword ptr [ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 564115: mov cl, byte ptr [ecx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 564117: mov dword ptr [ebp + 4], eax
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 56411a: mov byte ptr [esp + 0x20], cl
        pc = 0x56411e; continue;
      case 0x56411e:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 56411e: movsx eax, cl
        R.sub((R.eax >>> 0), 0x1a, 32); // 564121: cmp eax, 0x1a
        if (!R.cBE) { pc = 0x567a0a; continue; } // 564124: ja 0x567a0a
        pc = 0x56412a; continue;
      case 0x56412a:
        pc = [0x564131, 0x564d97, 0x564557, 0x565e8c, 0x565ec6, 0x565ed7, 0x565f84, 0x567013, 0x56708c, 0x567439, 0x5674aa, 0x56762c, 0x56767e, 0x5676c5, 0x567702, 0x56772e, 0x56776b, 0x5677b8, 0x5677cf, 0x5677e6, 0x567808, 0x56782b, 0x567849, 0x567882, 0x5678bc, 0x567928, 0x567928][R.eax >>> 0]; continue; // 56412a: jmp dword ptr [eax*4 + 0x567a1c]
      case 0x564131:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 564131: mov ecx, dword ptr [esp + 0x10]
        R.push(0x1); // 564135: push 1
        R.call(0x55f7c0, { n: 1, thisEcx: true, calleeClean: true }); // 564137: call 0x55f7c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2b10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56413c: mov dx, word ptr [esp + 0x2b10]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 564144: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 564148: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 564149: mov ecx, ebp
        R.m.w16(((0xae2914) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 56414b: mov word ptr [0xae2914], dx
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 564152: call 0x567c80
        R.eax = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 564157: movsx eax, word ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56415c: mov edx, dword ptr [ebp + 4]
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 56415f: mov esi, dword ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 564162: mov ecx, eax
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 564164: add esi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 564166: mov edx, ecx
        R.edi = (((R.esp + 0x1a04) | 0)) | 0; // 564168: lea edi, [esp + 0x1a04]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 56416f: shr ecx, 2
        R.str('rep movsd'); // 564172: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 564174: mov ecx, edx
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 564176: mov edx, dword ptr [ebp + 8]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 564179: and ecx, 3
        R.str('rep movsb'); // 56417c: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56417e: mov ecx, dword ptr [ebp + 4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 564181: add eax, ecx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 564183: mov dword ptr [ebp + 4], eax
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 564186: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 564189: cmp ecx, edx
        if (R.cBE) { pc = 0x5641f1; continue; } // 56418b: jbe 0x5641f1
        pc = 0x56418d; continue;
      case 0x56418d:
        R.eax = (((R.esp + 0x304) | 0)) | 0; // 56418d: lea eax, [esp + 0x304]
        R.ecx = (((R.esp + 0x504) | 0)) | 0; // 564194: lea ecx, [esp + 0x504]
        R.push((R.eax >>> 0)); // 56419b: push eax
        R.push((R.ecx >>> 0)); // 56419c: push ecx
        R.push((R.ebx >>> 0)); // 56419d: push ebx
        R.push((R.ebx >>> 0)); // 56419e: push ebx
        R.push(0x9c3734); // 56419f: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5641a4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5641a9: add esp, 0x14
        R.edx = (((R.esp + 0x304) | 0)) | 0; // 5641ac: lea edx, [esp + 0x304]
        R.eax = (((R.esp + 0x504) | 0)) | 0; // 5641b3: lea eax, [esp + 0x504]
        R.push(0x8f); // 5641ba: push 0x8f
        R.push((R.edx >>> 0)); // 5641bf: push edx
        R.push((R.eax >>> 0)); // 5641c0: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5641c1: call 0x90d130
        R.push((R.eax >>> 0)); // 5641c6: push eax
        R.push(0x9870e8); // 5641c7: push 0x9870e8
        R.push(0xae24d0); // 5641cc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5641d1: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5641d6: push ebx
        R.push(0xae24d0); // 5641d7: push 0xae24d0
        R.push(0x9870e0); // 5641dc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5641e1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5641e6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5641e9: mov dword ptr [0xb67a34], ebx
        pc = 0x5641fe; continue; // 5641ef: jmp 0x5641fe
      case 0x5641f1:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5641f1: mov esi, dword ptr [ebp]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5641f4: mov dl, byte ptr [eax + esi]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5641f7: mov dword ptr [ebp + 4], ecx
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5641fa: mov byte ptr [esp + 0x16], dl
        pc = 0x5641fe; continue;
      case 0x5641fe:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5641fe: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 564201: mov edx, dword ptr [ebp + 8]
        R.edi = (0x2) | 0; // 564204: mov edi, 2
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 564209: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56420c: cmp ecx, edx
        if (R.cBE) { pc = 0x564278; continue; } // 56420e: jbe 0x564278
        pc = 0x564210; continue;
      case 0x564210:
        R.edx = (((R.esp + 0x304) | 0)) | 0; // 564210: lea edx, [esp + 0x304]
        R.eax = (((R.esp + 0x504) | 0)) | 0; // 564217: lea eax, [esp + 0x504]
        R.push((R.edx >>> 0)); // 56421e: push edx
        R.push((R.eax >>> 0)); // 56421f: push eax
        R.push((R.ebx >>> 0)); // 564220: push ebx
        R.push((R.ebx >>> 0)); // 564221: push ebx
        R.push(0x9c3734); // 564222: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 564227: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56422c: add esp, 0x14
        R.ecx = (((R.esp + 0x304) | 0)) | 0; // 56422f: lea ecx, [esp + 0x304]
        R.edx = (((R.esp + 0x504) | 0)) | 0; // 564236: lea edx, [esp + 0x504]
        R.push(0x90); // 56423d: push 0x90
        R.push((R.ecx >>> 0)); // 564242: push ecx
        R.push((R.edx >>> 0)); // 564243: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 564244: call 0x90d130
        R.push((R.eax >>> 0)); // 564249: push eax
        R.push(0x9870e8); // 56424a: push 0x9870e8
        R.push(0xae24d0); // 56424f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 564254: call 0x944c9f
        R.push((R.ebx >>> 0)); // 564259: push ebx
        R.push(0xae24d0); // 56425a: push 0xae24d0
        R.push(0x9870e0); // 56425f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 564264: call 0x5e8290
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 564269: mov esi, dword ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56426d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 564270: mov dword ptr [0xb67a34], ebx
        pc = 0x564292; continue; // 564276: jmp 0x564292
      case 0x564278:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 564278: mov ecx, dword ptr [ebp]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 56427b: mov esi, dword ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56427f: mov dx, word ptr [eax + ecx]
        R.m.w16(((R.esi + 0x12f53b) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 564283: mov word ptr [esi + 0x12f53b], dx
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56428a: mov eax, dword ptr [ebp + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 56428d: add eax, edi
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 56428f: mov dword ptr [ebp + 4], eax
        pc = 0x564292; continue;
      case 0x564292:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564292: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 564295: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 564298: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56429b: cmp ecx, edx
        if (R.cBE) { pc = 0x564303; continue; } // 56429d: jbe 0x564303
        pc = 0x56429f; continue;
      case 0x56429f:
        R.edx = (((R.esp + 0x304) | 0)) | 0; // 56429f: lea edx, [esp + 0x304]
        R.eax = (((R.esp + 0x504) | 0)) | 0; // 5642a6: lea eax, [esp + 0x504]
        R.push((R.edx >>> 0)); // 5642ad: push edx
        R.push((R.eax >>> 0)); // 5642ae: push eax
        R.push((R.ebx >>> 0)); // 5642af: push ebx
        R.push((R.ebx >>> 0)); // 5642b0: push ebx
        R.push(0x9c3734); // 5642b1: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5642b6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5642bb: add esp, 0x14
        R.ecx = (((R.esp + 0x304) | 0)) | 0; // 5642be: lea ecx, [esp + 0x304]
        R.edx = (((R.esp + 0x504) | 0)) | 0; // 5642c5: lea edx, [esp + 0x504]
        R.push(0x90); // 5642cc: push 0x90
        R.push((R.ecx >>> 0)); // 5642d1: push ecx
        R.push((R.edx >>> 0)); // 5642d2: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5642d3: call 0x90d130
        R.push((R.eax >>> 0)); // 5642d8: push eax
        R.push(0x9870e8); // 5642d9: push 0x9870e8
        R.push(0xae24d0); // 5642de: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5642e3: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5642e8: push ebx
        R.push(0xae24d0); // 5642e9: push 0xae24d0
        R.push(0x9870e0); // 5642ee: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5642f3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5642f8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5642fb: mov dword ptr [0xb67a34], ebx
        pc = 0x564319; continue; // 564301: jmp 0x564319
      case 0x564303:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 564303: mov ecx, dword ptr [ebp]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 564306: mov dx, word ptr [eax + ecx]
        R.m.w16(((R.esi + 0x12f539) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 56430a: mov word ptr [esi + 0x12f539], dx
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564311: mov eax, dword ptr [ebp + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 564314: add eax, edi
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 564316: mov dword ptr [ebp + 4], eax
        pc = 0x564319; continue;
      case 0x564319:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564319: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 56431c: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 56431f: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 564322: cmp ecx, edx
        if (R.cBE) { pc = 0x56438a; continue; } // 564324: jbe 0x56438a
        pc = 0x564326; continue;
      case 0x564326:
        R.edx = (((R.esp + 0x304) | 0)) | 0; // 564326: lea edx, [esp + 0x304]
        R.eax = (((R.esp + 0x504) | 0)) | 0; // 56432d: lea eax, [esp + 0x504]
        R.push((R.edx >>> 0)); // 564334: push edx
        R.push((R.eax >>> 0)); // 564335: push eax
        R.push((R.ebx >>> 0)); // 564336: push ebx
        R.push((R.ebx >>> 0)); // 564337: push ebx
        R.push(0x9c3734); // 564338: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56433d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 564342: add esp, 0x14
        R.ecx = (((R.esp + 0x304) | 0)) | 0; // 564345: lea ecx, [esp + 0x304]
        R.edx = (((R.esp + 0x504) | 0)) | 0; // 56434c: lea edx, [esp + 0x504]
        R.push(0x8f); // 564353: push 0x8f
        R.push((R.ecx >>> 0)); // 564358: push ecx
        R.push((R.edx >>> 0)); // 564359: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56435a: call 0x90d130
        R.push((R.eax >>> 0)); // 56435f: push eax
        R.push(0x9870e8); // 564360: push 0x9870e8
        R.push(0xae24d0); // 564365: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56436a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56436f: push ebx
        R.push(0xae24d0); // 564370: push 0xae24d0
        R.push(0x9870e0); // 564375: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56437a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56437f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 564382: mov dword ptr [0xb67a34], ebx
        pc = 0x56439d; continue; // 564388: jmp 0x56439d
      case 0x56438a:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 56438a: mov ecx, dword ptr [ebp]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56438d: mov dl, byte ptr [eax + ecx]
        R.m.w8(((R.esi + 0x12f4fe) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 564390: mov byte ptr [esi + 0x12f4fe], dl
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564396: mov eax, dword ptr [ebp + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 564399: inc eax
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 56439a: mov dword ptr [ebp + 4], eax
        pc = 0x56439d; continue;
      case 0x56439d:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56439d: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5643a0: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 5643a3: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5643a6: cmp ecx, edx
        if (R.cBE) { pc = 0x56440e; continue; } // 5643a8: jbe 0x56440e
        pc = 0x5643aa; continue;
      case 0x5643aa:
        R.edx = (((R.esp + 0x304) | 0)) | 0; // 5643aa: lea edx, [esp + 0x304]
        R.eax = (((R.esp + 0x504) | 0)) | 0; // 5643b1: lea eax, [esp + 0x504]
        R.push((R.edx >>> 0)); // 5643b8: push edx
        R.push((R.eax >>> 0)); // 5643b9: push eax
        R.push((R.ebx >>> 0)); // 5643ba: push ebx
        R.push((R.ebx >>> 0)); // 5643bb: push ebx
        R.push(0x9c3734); // 5643bc: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5643c1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5643c6: add esp, 0x14
        R.ecx = (((R.esp + 0x304) | 0)) | 0; // 5643c9: lea ecx, [esp + 0x304]
        R.edx = (((R.esp + 0x504) | 0)) | 0; // 5643d0: lea edx, [esp + 0x504]
        R.push(0x90); // 5643d7: push 0x90
        R.push((R.ecx >>> 0)); // 5643dc: push ecx
        R.push((R.edx >>> 0)); // 5643dd: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5643de: call 0x90d130
        R.push((R.eax >>> 0)); // 5643e3: push eax
        R.push(0x9870e8); // 5643e4: push 0x9870e8
        R.push(0xae24d0); // 5643e9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5643ee: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5643f3: push ebx
        R.push(0xae24d0); // 5643f4: push 0xae24d0
        R.push(0x9870e0); // 5643f9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5643fe: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 564403: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 564406: mov dword ptr [0xb67a34], ebx
        pc = 0x564424; continue; // 56440c: jmp 0x564424
      case 0x56440e:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 56440e: mov ecx, dword ptr [ebp]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 564411: mov dx, word ptr [eax + ecx]
        R.m.w16(((R.esi + 0x12f4ff) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 564415: mov word ptr [esi + 0x12f4ff], dx
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56441c: mov eax, dword ptr [ebp + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 56441f: add eax, edi
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 564421: mov dword ptr [ebp + 4], eax
        pc = 0x564424; continue;
      case 0x564424:
        R.eax = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 564424: movsx eax, byte ptr [esp + 0x16]
        R.ecx = (((R.esp + 0x1a04) | 0)) | 0; // 564429: lea ecx, [esp + 0x1a04]
        R.push(0x1); // 564430: push 1
        R.push((R.ecx >>> 0)); // 564432: push ecx
        R.m.w32(((R.esi + 0x12f559) | 0) >>> 0, (R.eax >>> 0)); // 564433: mov dword ptr [esi + 0x12f559], eax
        R.call(0x5680f0, { n: 2, thisEcx: true, calleeClean: false }); // 564439: call 0x5680f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 56443e: add esp, 8
        R.edx = (((R.esp + 0x1a04) | 0)) | 0; // 564441: lea edx, [esp + 0x1a04]
        R.ecx = (0xb74450) | 0; // 564448: mov ecx, 0xb74450
        R.push((R.edx >>> 0)); // 56444d: push edx
        R.call(0x7feeb0, { n: 1, thisEcx: true, calleeClean: true }); // 56444e: call 0x7feeb0
        R.sub(R.m.u32(((R.esi + 0x12f505) | 0) >>> 0), (R.ebx >>> 0), 32); // 564453: cmp dword ptr [esi + 0x12f505], ebx
        if (R.zf) { pc = 0x564461; continue; } // 564459: je 0x564461
        pc = 0x56445b; continue;
      case 0x56445b:
        R.push((R.edi >>> 0)); // 56445b: push edi
        pc = 0x564c78; continue; // 56445c: jmp 0x564c78
      case 0x564461:
        R.eax = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 564461: mov eax, dword ptr [0xae2900]
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.ebx >>> 0)); // 564466: mov dword ptr [0xae28fc], ebx
        R.sub((R.eax >>> 0), 0x1, 32); // 56446c: cmp eax, 1
        if (!R.cf) { pc = 0x5644d5; continue; } // 56446f: jae 0x5644d5
        pc = 0x564471; continue;
      case 0x564471:
        R.edx = (((R.esp + 0x304) | 0)) | 0; // 564471: lea edx, [esp + 0x304]
        R.eax = (((R.esp + 0x504) | 0)) | 0; // 564478: lea eax, [esp + 0x504]
        R.push((R.edx >>> 0)); // 56447f: push edx
        R.push((R.eax >>> 0)); // 564480: push eax
        R.push((R.ebx >>> 0)); // 564481: push ebx
        R.push((R.ebx >>> 0)); // 564482: push ebx
        R.push(0x9c3734); // 564483: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 564488: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56448d: add esp, 0x14
        R.ecx = (((R.esp + 0x304) | 0)) | 0; // 564490: lea ecx, [esp + 0x304]
        R.edx = (((R.esp + 0x504) | 0)) | 0; // 564497: lea edx, [esp + 0x504]
        R.push(0x85); // 56449e: push 0x85
        R.push((R.ecx >>> 0)); // 5644a3: push ecx
        R.push((R.edx >>> 0)); // 5644a4: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5644a5: call 0x90d130
        R.push((R.eax >>> 0)); // 5644aa: push eax
        R.push(0x9870e8); // 5644ab: push 0x9870e8
        R.push(0xae24d0); // 5644b0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5644b5: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5644ba: push ebx
        R.push(0xae24d0); // 5644bb: push 0xae24d0
        R.push(0x9870e0); // 5644c0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5644c5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5644ca: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5644cd: mov dword ptr [0xb67a34], ebx
        pc = 0x5644e8; continue; // 5644d3: jmp 0x5644e8
      case 0x5644d5:
        R.eax = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 5644d5: mov eax, dword ptr [0xae28f8]
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5644da: mov byte ptr [eax], 5
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5644dd: mov eax, dword ptr [0xae28fc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5644e2: inc eax
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 5644e3: mov dword ptr [0xae28fc], eax
        pc = 0x5644e8; continue;
      case 0x5644e8:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5644e8: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 5644ed: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 5644f3: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5644f6: cmp ecx, edx
        if (R.cBE) { pc = 0x564532; continue; } // 5644f8: jbe 0x564532
        pc = 0x5644fa; continue;
      case 0x5644fa:
        R.edx = (((R.esp + 0x304) | 0)) | 0; // 5644fa: lea edx, [esp + 0x304]
        R.eax = (((R.esp + 0x504) | 0)) | 0; // 564501: lea eax, [esp + 0x504]
        R.push((R.edx >>> 0)); // 564508: push edx
        R.push((R.eax >>> 0)); // 564509: push eax
        R.push((R.ebx >>> 0)); // 56450a: push ebx
        R.push((R.ebx >>> 0)); // 56450b: push ebx
        R.push(0x9c3734); // 56450c: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 564511: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 564516: add esp, 0x14
        R.ecx = (((R.esp + 0x304) | 0)) | 0; // 564519: lea ecx, [esp + 0x304]
        R.edx = (((R.esp + 0x504) | 0)) | 0; // 564520: lea edx, [esp + 0x504]
        R.push(0x85); // 564527: push 0x85
        R.push((R.ecx >>> 0)); // 56452c: push ecx
        pc = 0x565e26; continue; // 56452d: jmp 0x565e26
      case 0x564532:
        R.ecx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 564532: mov ecx, dword ptr [0xae28f8]
        R.edi = (R.pop()) | 0; // 564538: pop edi
        R.esi = (R.pop()) | 0; // 564539: pop esi
        R.ebp = (R.pop()) | 0; // 56453a: pop ebp
        R.m.w8(((R.eax + R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56453b: mov byte ptr [eax + ecx], bl
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 56453e: mov eax, dword ptr [0xae28fc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 564543: inc eax
        R.ebx = (R.pop()) | 0; // 564544: pop ebx
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 564545: mov dword ptr [0xae28fc], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 56454a: or ax, 0xffff
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 56454e: add esp, 0x2af8
        return R.ret(3); // 564554: ret 0xc
      case 0x564557:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 564557: mov edx, dword ptr [esp + 0x10]
        R.sub(R.m.u32(((R.edx + 0x12f555) | 0) >>> 0), (R.ebx >>> 0), 32); // 56455b: cmp dword ptr [edx + 0x12f555], ebx
        if (!R.zf) { pc = 0x567a0a; continue; } // 564561: jne 0x567a0a
        pc = 0x564567; continue;
      case 0x564567:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2b10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 564567: mov ax, word ptr [esp + 0x2b10]
        R.esi = ((R.edx >>> 0)) | 0; // 56456f: mov esi, edx
        R.m.w16(((0xae2914) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 564571: mov word ptr [0xae2914], ax
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ebx >>> 0)); // 564577: mov dword ptr [esp + 0x74], ebx
        R.sub(R.m.u16(((R.esi + 0x12f53b) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 56457b: cmp word ptr [esi + 0x12f53b], bx
        if (R.cLE) { pc = 0x564c6e; continue; } // 564582: jle 0x564c6e
        pc = 0x564588; continue;
      case 0x564588:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564588: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 56458b: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 56458e: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 564591: cmp ecx, edx
        if (R.cBE) { pc = 0x5645f9; continue; } // 564593: jbe 0x5645f9
        pc = 0x564595; continue;
      case 0x564595:
        R.ecx = (((R.esp + 0x304) | 0)) | 0; // 564595: lea ecx, [esp + 0x304]
        R.edx = (((R.esp + 0x504) | 0)) | 0; // 56459c: lea edx, [esp + 0x504]
        R.push((R.ecx >>> 0)); // 5645a3: push ecx
        R.push((R.edx >>> 0)); // 5645a4: push edx
        R.push((R.ebx >>> 0)); // 5645a5: push ebx
        R.push((R.ebx >>> 0)); // 5645a6: push ebx
        R.push(0x9c3734); // 5645a7: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5645ac: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5645b1: add esp, 0x14
        R.eax = (((R.esp + 0x304) | 0)) | 0; // 5645b4: lea eax, [esp + 0x304]
        R.ecx = (((R.esp + 0x504) | 0)) | 0; // 5645bb: lea ecx, [esp + 0x504]
        R.push(0x90); // 5645c2: push 0x90
        R.push((R.eax >>> 0)); // 5645c7: push eax
        R.push((R.ecx >>> 0)); // 5645c8: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5645c9: call 0x90d130
        R.push((R.eax >>> 0)); // 5645ce: push eax
        R.push(0x9870e8); // 5645cf: push 0x9870e8
        R.push(0xae24d0); // 5645d4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5645d9: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5645de: push ebx
        R.push(0xae24d0); // 5645df: push 0xae24d0
        R.push(0x9870e0); // 5645e4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5645e9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5645ee: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5645f1: mov dword ptr [0xb67a34], ebx
        pc = 0x564607; continue; // 5645f7: jmp 0x564607
      case 0x5645f9:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5645f9: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5645fc: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 564600: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 564603: mov dword ptr [esp + 0x28], eax
        pc = 0x564607; continue;
      case 0x564607:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564607: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 56460a: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 56460d: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 564610: cmp ecx, edx
        if (R.cBE) { pc = 0x564678; continue; } // 564612: jbe 0x564678
        pc = 0x564614; continue;
      case 0x564614:
        R.ecx = (((R.esp + 0xe04) | 0)) | 0; // 564614: lea ecx, [esp + 0xe04]
        R.edx = (((R.esp + 0x1204) | 0)) | 0; // 56461b: lea edx, [esp + 0x1204]
        R.push((R.ecx >>> 0)); // 564622: push ecx
        R.push((R.edx >>> 0)); // 564623: push edx
        R.push((R.ebx >>> 0)); // 564624: push ebx
        R.push((R.ebx >>> 0)); // 564625: push ebx
        R.push(0x9c3734); // 564626: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56462b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 564630: add esp, 0x14
        R.eax = (((R.esp + 0xe04) | 0)) | 0; // 564633: lea eax, [esp + 0xe04]
        R.ecx = (((R.esp + 0x1204) | 0)) | 0; // 56463a: lea ecx, [esp + 0x1204]
        R.push(0x90); // 564641: push 0x90
        R.push((R.eax >>> 0)); // 564646: push eax
        R.push((R.ecx >>> 0)); // 564647: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 564648: call 0x90d130
        R.push((R.eax >>> 0)); // 56464d: push eax
        R.push(0x9870e8); // 56464e: push 0x9870e8
        R.push(0xae24d0); // 564653: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 564658: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56465d: push ebx
        R.push(0xae24d0); // 56465e: push 0xae24d0
        R.push(0x9870e0); // 564663: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 564668: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56466d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 564670: mov dword ptr [0xb67a34], ebx
        pc = 0x564686; continue; // 564676: jmp 0x564686
      case 0x564678:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 564678: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56467b: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56467f: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 564682: mov dword ptr [esp + 0x30], eax
        pc = 0x564686; continue;
      case 0x564686:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564686: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 564689: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 56468c: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56468f: cmp ecx, edx
        if (R.cBE) { pc = 0x5646f7; continue; } // 564691: jbe 0x5646f7
        pc = 0x564693; continue;
      case 0x564693:
        R.ecx = (((R.esp + 0x1404) | 0)) | 0; // 564693: lea ecx, [esp + 0x1404]
        R.edx = (((R.esp + 0x1804) | 0)) | 0; // 56469a: lea edx, [esp + 0x1804]
        R.push((R.ecx >>> 0)); // 5646a1: push ecx
        R.push((R.edx >>> 0)); // 5646a2: push edx
        R.push((R.ebx >>> 0)); // 5646a3: push ebx
        R.push((R.ebx >>> 0)); // 5646a4: push ebx
        R.push(0x9c3734); // 5646a5: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5646aa: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5646af: add esp, 0x14
        R.eax = (((R.esp + 0x1404) | 0)) | 0; // 5646b2: lea eax, [esp + 0x1404]
        R.ecx = (((R.esp + 0x1804) | 0)) | 0; // 5646b9: lea ecx, [esp + 0x1804]
        R.push(0x90); // 5646c0: push 0x90
        R.push((R.eax >>> 0)); // 5646c5: push eax
        R.push((R.ecx >>> 0)); // 5646c6: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5646c7: call 0x90d130
        R.push((R.eax >>> 0)); // 5646cc: push eax
        R.push(0x9870e8); // 5646cd: push 0x9870e8
        R.push(0xae24d0); // 5646d2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5646d7: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5646dc: push ebx
        R.push(0xae24d0); // 5646dd: push 0xae24d0
        R.push(0x9870e0); // 5646e2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5646e7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5646ec: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5646ef: mov dword ptr [0xb67a34], ebx
        pc = 0x564705; continue; // 5646f5: jmp 0x564705
      case 0x5646f7:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5646f7: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5646fa: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5646fe: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 564701: mov dword ptr [esp + 0x38], eax
        pc = 0x564705; continue;
      case 0x564705:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564705: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 564708: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 56470b: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56470e: cmp ecx, edx
        if (R.cBE) { pc = 0x564776; continue; } // 564710: jbe 0x564776
        pc = 0x564712; continue;
      case 0x564712:
        R.ecx = (((R.esp + 0x1904) | 0)) | 0; // 564712: lea ecx, [esp + 0x1904]
        R.edx = (((R.esp + 0x1604) | 0)) | 0; // 564719: lea edx, [esp + 0x1604]
        R.push((R.ecx >>> 0)); // 564720: push ecx
        R.push((R.edx >>> 0)); // 564721: push edx
        R.push((R.ebx >>> 0)); // 564722: push ebx
        R.push((R.ebx >>> 0)); // 564723: push ebx
        R.push(0x9c3734); // 564724: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 564729: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56472e: add esp, 0x14
        R.eax = (((R.esp + 0x1904) | 0)) | 0; // 564731: lea eax, [esp + 0x1904]
        R.ecx = (((R.esp + 0x1604) | 0)) | 0; // 564738: lea ecx, [esp + 0x1604]
        R.push(0x90); // 56473f: push 0x90
        R.push((R.eax >>> 0)); // 564744: push eax
        R.push((R.ecx >>> 0)); // 564745: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 564746: call 0x90d130
        R.push((R.eax >>> 0)); // 56474b: push eax
        R.push(0x9870e8); // 56474c: push 0x9870e8
        R.push(0xae24d0); // 564751: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 564756: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56475b: push ebx
        R.push(0xae24d0); // 56475c: push 0xae24d0
        R.push(0x9870e0); // 564761: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 564766: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56476b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56476e: mov dword ptr [0xb67a34], ebx
        pc = 0x564784; continue; // 564774: jmp 0x564784
      case 0x564776:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 564776: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 564779: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56477d: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 564780: mov dword ptr [esp + 0x2c], eax
        pc = 0x564784; continue;
      case 0x564784:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564784: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 564787: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 56478a: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56478d: cmp ecx, edx
        if (R.cBE) { pc = 0x5647f5; continue; } // 56478f: jbe 0x5647f5
        pc = 0x564791; continue;
      case 0x564791:
        R.ecx = (((R.esp + 0xb04) | 0)) | 0; // 564791: lea ecx, [esp + 0xb04]
        R.edx = (((R.esp + 0x1304) | 0)) | 0; // 564798: lea edx, [esp + 0x1304]
        R.push((R.ecx >>> 0)); // 56479f: push ecx
        R.push((R.edx >>> 0)); // 5647a0: push edx
        R.push((R.ebx >>> 0)); // 5647a1: push ebx
        R.push((R.ebx >>> 0)); // 5647a2: push ebx
        R.push(0x9c3734); // 5647a3: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5647a8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5647ad: add esp, 0x14
        R.eax = (((R.esp + 0xb04) | 0)) | 0; // 5647b0: lea eax, [esp + 0xb04]
        R.ecx = (((R.esp + 0x1304) | 0)) | 0; // 5647b7: lea ecx, [esp + 0x1304]
        R.push(0x94); // 5647be: push 0x94
        R.push((R.eax >>> 0)); // 5647c3: push eax
        R.push((R.ecx >>> 0)); // 5647c4: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5647c5: call 0x90d130
        R.push((R.eax >>> 0)); // 5647ca: push eax
        R.push(0x9870e8); // 5647cb: push 0x9870e8
        R.push(0xae24d0); // 5647d0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5647d5: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5647da: push ebx
        R.push(0xae24d0); // 5647db: push 0xae24d0
        R.push(0x9870e0); // 5647e0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5647e5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5647ea: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5647ed: mov dword ptr [0xb67a34], ebx
        pc = 0x564802; continue; // 5647f3: jmp 0x564802
      case 0x5647f5:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5647f5: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5647f8: mov al, byte ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5647fb: mov dword ptr [ebp + 4], ecx
        R.m.w8(((R.esp + 0x70) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5647fe: mov byte ptr [esp + 0x70], al
        pc = 0x564802; continue;
      case 0x564802:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564802: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 564805: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 564808: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56480b: cmp ecx, edx
        if (R.cBE) { pc = 0x564873; continue; } // 56480d: jbe 0x564873
        pc = 0x56480f; continue;
      case 0x56480f:
        R.ecx = (((R.esp + 0xd04) | 0)) | 0; // 56480f: lea ecx, [esp + 0xd04]
        R.edx = (((R.esp + 0x1704) | 0)) | 0; // 564816: lea edx, [esp + 0x1704]
        R.push((R.ecx >>> 0)); // 56481d: push ecx
        R.push((R.edx >>> 0)); // 56481e: push edx
        R.push((R.ebx >>> 0)); // 56481f: push ebx
        R.push((R.ebx >>> 0)); // 564820: push ebx
        R.push(0x9c3734); // 564821: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 564826: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56482b: add esp, 0x14
        R.eax = (((R.esp + 0xd04) | 0)) | 0; // 56482e: lea eax, [esp + 0xd04]
        R.ecx = (((R.esp + 0x1704) | 0)) | 0; // 564835: lea ecx, [esp + 0x1704]
        R.push(0x8f); // 56483c: push 0x8f
        R.push((R.eax >>> 0)); // 564841: push eax
        R.push((R.ecx >>> 0)); // 564842: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 564843: call 0x90d130
        R.push((R.eax >>> 0)); // 564848: push eax
        R.push(0x9870e8); // 564849: push 0x9870e8
        R.push(0xae24d0); // 56484e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 564853: call 0x944c9f
        R.push((R.ebx >>> 0)); // 564858: push ebx
        R.push(0xae24d0); // 564859: push 0xae24d0
        R.push(0x9870e0); // 56485e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 564863: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 564868: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56486b: mov dword ptr [0xb67a34], ebx
        pc = 0x564880; continue; // 564871: jmp 0x564880
      case 0x564873:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 564873: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 564876: mov al, byte ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 564879: mov dword ptr [ebp + 4], ecx
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 56487c: mov byte ptr [esp + 0x16], al
        pc = 0x564880; continue;
      case 0x564880:
        R.sub(R.m.u8(((R.esp + 0x16) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 564880: cmp byte ptr [esp + 0x16], bl
        if (R.zf) { pc = 0x5648c4; continue; } // 564884: je 0x5648c4
        pc = 0x564886; continue;
      case 0x564886:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 564886: lea ecx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 56488a: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 56488b: mov ecx, ebp
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 56488d: call 0x567c80
        R.eax = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 564892: movsx eax, word ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564897: mov esi, dword ptr [ebp + 4]
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 56489a: mov edi, dword ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 56489d: mov ecx, eax
        R.esi = (R.add((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 56489f: add esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 5648a1: mov edx, ecx
        R.edi = (((R.esp + 0x2c4) | 0)) | 0; // 5648a3: lea edi, [esp + 0x2c4]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5648aa: shr ecx, 2
        R.str('rep movsd'); // 5648ad: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 5648af: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5648b1: and ecx, 3
        R.str('rep movsb'); // 5648b4: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5648b6: mov ecx, dword ptr [ebp + 4]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5648b9: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5648bd: add eax, ecx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5648bf: mov dword ptr [ebp + 4], eax
        pc = 0x5648e8; continue; // 5648c2: jmp 0x5648e8
      case 0x5648c4:
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 5648c4: mov ecx, dword ptr [esp + 0x70]
        R.eax = (0x1010101) | 0; // 5648c8: mov eax, 0x1010101
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5648cd: and ecx, 0xff
        R.edi = (((R.esp + 0x2c4) | 0)) | 0; // 5648d3: lea edi, [esp + 0x2c4]
        R.edx = ((R.ecx >>> 0)) | 0; // 5648da: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5648dc: shr ecx, 2
        R.str('rep stosd'); // 5648df: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.edx >>> 0)) | 0; // 5648e1: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5648e3: and ecx, 3
        R.str('rep stosb'); // 5648e6: rep stosb byte ptr es:[edi], al
        pc = 0x5648e8; continue;
      case 0x5648e8:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5648e8: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5648eb: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 5648ee: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5648f1: cmp ecx, edx
        if (R.cBE) { pc = 0x564959; continue; } // 5648f3: jbe 0x564959
        pc = 0x5648f5; continue;
      case 0x5648f5:
        R.eax = (((R.esp + 0xf04) | 0)) | 0; // 5648f5: lea eax, [esp + 0xf04]
        R.ecx = (((R.esp + 0x1504) | 0)) | 0; // 5648fc: lea ecx, [esp + 0x1504]
        R.push((R.eax >>> 0)); // 564903: push eax
        R.push((R.ecx >>> 0)); // 564904: push ecx
        R.push((R.ebx >>> 0)); // 564905: push ebx
        R.push((R.ebx >>> 0)); // 564906: push ebx
        R.push(0x9c3734); // 564907: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56490c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 564911: add esp, 0x14
        R.edx = (((R.esp + 0xf04) | 0)) | 0; // 564914: lea edx, [esp + 0xf04]
        R.eax = (((R.esp + 0x1504) | 0)) | 0; // 56491b: lea eax, [esp + 0x1504]
        R.push(0x94); // 564922: push 0x94
        R.push((R.edx >>> 0)); // 564927: push edx
        R.push((R.eax >>> 0)); // 564928: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 564929: call 0x90d130
        R.push((R.eax >>> 0)); // 56492e: push eax
        R.push(0x9870e8); // 56492f: push 0x9870e8
        R.push(0xae24d0); // 564934: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 564939: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56493e: push ebx
        R.push(0xae24d0); // 56493f: push 0xae24d0
        R.push(0x9870e0); // 564944: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 564949: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56494e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 564951: mov dword ptr [0xb67a34], ebx
        pc = 0x564966; continue; // 564957: jmp 0x564966
      case 0x564959:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 564959: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56495c: mov al, byte ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56495f: mov dword ptr [ebp + 4], ecx
        R.m.w8(((R.esp + 0x7c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 564962: mov byte ptr [esp + 0x7c], al
        pc = 0x564966; continue;
      case 0x564966:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564966: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 564969: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 56496c: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56496f: cmp ecx, edx
        if (R.cBE) { pc = 0x5649d7; continue; } // 564971: jbe 0x5649d7
        pc = 0x564973; continue;
      case 0x564973:
        R.ecx = (((R.esp + 0x1104) | 0)) | 0; // 564973: lea ecx, [esp + 0x1104]
        R.edx = (((R.esp + 0x904) | 0)) | 0; // 56497a: lea edx, [esp + 0x904]
        R.push((R.ecx >>> 0)); // 564981: push ecx
        R.push((R.edx >>> 0)); // 564982: push edx
        R.push((R.ebx >>> 0)); // 564983: push ebx
        R.push((R.ebx >>> 0)); // 564984: push ebx
        R.push(0x9c3734); // 564985: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56498a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56498f: add esp, 0x14
        R.eax = (((R.esp + 0x1104) | 0)) | 0; // 564992: lea eax, [esp + 0x1104]
        R.ecx = (((R.esp + 0x904) | 0)) | 0; // 564999: lea ecx, [esp + 0x904]
        R.push(0x8f); // 5649a0: push 0x8f
        R.push((R.eax >>> 0)); // 5649a5: push eax
        R.push((R.ecx >>> 0)); // 5649a6: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5649a7: call 0x90d130
        R.push((R.eax >>> 0)); // 5649ac: push eax
        R.push(0x9870e8); // 5649ad: push 0x9870e8
        R.push(0xae24d0); // 5649b2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5649b7: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5649bc: push ebx
        R.push(0xae24d0); // 5649bd: push 0xae24d0
        R.push(0x9870e0); // 5649c2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5649c7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5649cc: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5649cf: mov dword ptr [0xb67a34], ebx
        pc = 0x5649e4; continue; // 5649d5: jmp 0x5649e4
      case 0x5649d7:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5649d7: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5649da: mov al, byte ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5649dd: mov dword ptr [ebp + 4], ecx
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5649e0: mov byte ptr [esp + 0x16], al
        pc = 0x5649e4; continue;
      case 0x5649e4:
        R.sub(R.m.u8(((R.esp + 0x16) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 5649e4: cmp byte ptr [esp + 0x16], bl
        if (R.zf) { pc = 0x564a28; continue; } // 5649e8: je 0x564a28
        pc = 0x5649ea; continue;
      case 0x5649ea:
        R.ecx = (((R.esp + 0x46) | 0)) | 0; // 5649ea: lea ecx, [esp + 0x46]
        R.push((R.ecx >>> 0)); // 5649ee: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5649ef: mov ecx, ebp
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 5649f1: call 0x567c80
        R.eax = (((R.m.u16(((R.esp + 0x46) | 0) >>> 0)) << 16 >> 16)) | 0; // 5649f6: movsx eax, word ptr [esp + 0x46]
        R.esi = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5649fb: mov esi, dword ptr [ebp + 4]
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5649fe: mov edi, dword ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 564a01: mov ecx, eax
        R.esi = (R.add((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 564a03: add esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 564a05: mov edx, ecx
        R.edi = (((R.esp + 0x2e4) | 0)) | 0; // 564a07: lea edi, [esp + 0x2e4]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 564a0e: shr ecx, 2
        R.str('rep movsd'); // 564a11: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 564a13: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 564a15: and ecx, 3
        R.str('rep movsb'); // 564a18: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564a1a: mov ecx, dword ptr [ebp + 4]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 564a1d: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 564a21: add eax, ecx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 564a23: mov dword ptr [ebp + 4], eax
        pc = 0x564a4c; continue; // 564a26: jmp 0x564a4c
      case 0x564a28:
        R.ecx = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 564a28: mov ecx, dword ptr [esp + 0x7c]
        R.eax = (0x1010101) | 0; // 564a2c: mov eax, 0x1010101
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 564a31: and ecx, 0xff
        R.edi = (((R.esp + 0x2e4) | 0)) | 0; // 564a37: lea edi, [esp + 0x2e4]
        R.edx = ((R.ecx >>> 0)) | 0; // 564a3e: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 564a40: shr ecx, 2
        R.str('rep stosd'); // 564a43: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.edx >>> 0)) | 0; // 564a45: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 564a47: and ecx, 3
        R.str('rep stosb'); // 564a4a: rep stosb byte ptr es:[edi], al
        pc = 0x564a4c; continue;
      case 0x564a4c:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564a4c: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 564a4f: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 564a52: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 564a55: cmp ecx, edx
        if (R.cBE) { pc = 0x564abd; continue; } // 564a57: jbe 0x564abd
        pc = 0x564a59; continue;
      case 0x564a59:
        R.eax = (((R.esp + 0xa04) | 0)) | 0; // 564a59: lea eax, [esp + 0xa04]
        R.ecx = (((R.esp + 0xc04) | 0)) | 0; // 564a60: lea ecx, [esp + 0xc04]
        R.push((R.eax >>> 0)); // 564a67: push eax
        R.push((R.ecx >>> 0)); // 564a68: push ecx
        R.push((R.ebx >>> 0)); // 564a69: push ebx
        R.push((R.ebx >>> 0)); // 564a6a: push ebx
        R.push(0x9c3734); // 564a6b: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 564a70: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 564a75: add esp, 0x14
        R.edx = (((R.esp + 0xa04) | 0)) | 0; // 564a78: lea edx, [esp + 0xa04]
        R.eax = (((R.esp + 0xc04) | 0)) | 0; // 564a7f: lea eax, [esp + 0xc04]
        R.push(0x97); // 564a86: push 0x97
        R.push((R.edx >>> 0)); // 564a8b: push edx
        R.push((R.eax >>> 0)); // 564a8c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 564a8d: call 0x90d130
        R.push((R.eax >>> 0)); // 564a92: push eax
        R.push(0x9870e8); // 564a93: push 0x9870e8
        R.push(0xae24d0); // 564a98: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 564a9d: call 0x944c9f
        R.push((R.ebx >>> 0)); // 564aa2: push ebx
        R.push(0xae24d0); // 564aa3: push 0xae24d0
        R.push(0x9870e0); // 564aa8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 564aad: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 564ab2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 564ab5: mov dword ptr [0xb67a34], ebx
        pc = 0x564aca; continue; // 564abb: jmp 0x564aca
      case 0x564abd:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 564abd: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 564ac0: mov eax, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 564ac3: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 564ac6: mov dword ptr [esp + 0x34], eax
        pc = 0x564aca; continue;
      case 0x564aca:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564aca: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 564acd: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 564ad0: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 564ad3: cmp ecx, edx
        if (R.cBE) { pc = 0x564b3b; continue; } // 564ad5: jbe 0x564b3b
        pc = 0x564ad7; continue;
      case 0x564ad7:
        R.ecx = (((R.esp + 0x804) | 0)) | 0; // 564ad7: lea ecx, [esp + 0x804]
        R.edx = (((R.esp + 0x1004) | 0)) | 0; // 564ade: lea edx, [esp + 0x1004]
        R.push((R.ecx >>> 0)); // 564ae5: push ecx
        R.push((R.edx >>> 0)); // 564ae6: push edx
        R.push((R.ebx >>> 0)); // 564ae7: push ebx
        R.push((R.ebx >>> 0)); // 564ae8: push ebx
        R.push(0x9c3734); // 564ae9: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 564aee: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 564af3: add esp, 0x14
        R.eax = (((R.esp + 0x804) | 0)) | 0; // 564af6: lea eax, [esp + 0x804]
        R.ecx = (((R.esp + 0x1004) | 0)) | 0; // 564afd: lea ecx, [esp + 0x1004]
        R.push(0x95); // 564b04: push 0x95
        R.push((R.eax >>> 0)); // 564b09: push eax
        R.push((R.ecx >>> 0)); // 564b0a: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 564b0b: call 0x90d130
        R.push((R.eax >>> 0)); // 564b10: push eax
        R.push(0x9870e8); // 564b11: push 0x9870e8
        R.push(0xae24d0); // 564b16: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 564b1b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 564b20: push ebx
        R.push(0xae24d0); // 564b21: push 0xae24d0
        R.push(0x9870e0); // 564b26: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 564b2b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 564b30: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 564b33: mov dword ptr [0xb67a34], ebx
        pc = 0x564b49; continue; // 564b39: jmp 0x564b49
      case 0x564b3b:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 564b3b: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 564b3e: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 564b42: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 564b45: mov dword ptr [esp + 0x24], eax
        pc = 0x564b49; continue;
      case 0x564b49:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564b49: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 564b4c: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 564b4f: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 564b52: cmp ecx, edx
        if (R.cBE) { pc = 0x564bba; continue; } // 564b54: jbe 0x564bba
        pc = 0x564b56; continue;
      case 0x564b56:
        R.ecx = (((R.esp + 0x604) | 0)) | 0; // 564b56: lea ecx, [esp + 0x604]
        R.edx = (((R.esp + 0x704) | 0)) | 0; // 564b5d: lea edx, [esp + 0x704]
        R.push((R.ecx >>> 0)); // 564b64: push ecx
        R.push((R.edx >>> 0)); // 564b65: push edx
        R.push((R.ebx >>> 0)); // 564b66: push ebx
        R.push((R.ebx >>> 0)); // 564b67: push ebx
        R.push(0x9c3734); // 564b68: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 564b6d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 564b72: add esp, 0x14
        R.eax = (((R.esp + 0x604) | 0)) | 0; // 564b75: lea eax, [esp + 0x604]
        R.ecx = (((R.esp + 0x704) | 0)) | 0; // 564b7c: lea ecx, [esp + 0x704]
        R.push(0x90); // 564b83: push 0x90
        R.push((R.eax >>> 0)); // 564b88: push eax
        R.push((R.ecx >>> 0)); // 564b89: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 564b8a: call 0x90d130
        R.push((R.eax >>> 0)); // 564b8f: push eax
        R.push(0x9870e8); // 564b90: push 0x9870e8
        R.push(0xae24d0); // 564b95: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 564b9a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 564b9f: push ebx
        R.push(0xae24d0); // 564ba0: push 0xae24d0
        R.push(0x9870e0); // 564ba5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 564baa: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 564baf: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 564bb2: mov dword ptr [0xb67a34], ebx
        pc = 0x564bc9; continue; // 564bb8: jmp 0x564bc9
      case 0x564bba:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 564bba: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 564bbd: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 564bc1: mov dword ptr [ebp + 4], ecx
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 564bc4: mov word ptr [esp + 0x20], ax
        pc = 0x564bc9; continue;
      case 0x564bc9:
        R.edi = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 564bc9: mov edi, dword ptr [esp + 0x74]
        R.edx = ((R.esi >>> 0)) | 0; // 564bcd: mov edx, esi
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 564bcf: movsx eax, di
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 564bd2: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 564bd5: shl ecx, 6
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 564bd8: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 564bda: shl ecx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 564bdd: add edx, ecx
        R.ecx = (((R.eax + R.edx + 0x4) | 0)) | 0; // 564bdf: lea ecx, [eax + edx + 4]
        R.call(0x4031a0, { n: 0, thisEcx: true, calleeClean: false }); // 564be3: call 0x4031a0
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 564be8: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 564bec: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 564bf0: mov edx, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 564bf4: push eax
        R.push((R.ecx >>> 0)); // 564bf5: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 564bf6: mov ecx, dword ptr [esp + 0x84]
        R.eax = (((R.esp + 0x2ec) | 0)) | 0; // 564bfd: lea eax, [esp + 0x2ec]
        R.push((R.edx >>> 0)); // 564c04: push edx
        R.push((R.eax >>> 0)); // 564c05: push eax
        R.eax = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 564c06: mov eax, dword ptr [esp + 0x80]
        R.push((R.ecx >>> 0)); // 564c0d: push ecx
        R.edx = (((R.esp + 0x2d8) | 0)) | 0; // 564c0e: lea edx, [esp + 0x2d8]
        R.ecx = (((R.m.u16(((R.esp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 564c15: movsx ecx, word ptr [esp + 0x40]
        R.push((R.edx >>> 0)); // 564c1a: push edx
        R.push((R.eax >>> 0)); // 564c1b: push eax
        R.edx = (((R.m.u16(((R.esp + 0x54) | 0) >>> 0)) << 16 >> 16)) | 0; // 564c1c: movsx edx, word ptr [esp + 0x54]
        R.eax = (((R.m.u16(((R.esp + 0x4c) | 0) >>> 0)) << 16 >> 16)) | 0; // 564c21: movsx eax, word ptr [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 564c26: push ecx
        R.push((R.edx >>> 0)); // 564c27: push edx
        R.ecx = (((R.m.u16(((R.esp + 0x4c) | 0) >>> 0)) << 16 >> 16)) | 0; // 564c28: movsx ecx, word ptr [esp + 0x4c]
        R.push((R.eax >>> 0)); // 564c2d: push eax
        R.push((R.ecx >>> 0)); // 564c2e: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 564c2f: mov ecx, esi
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 564c31: call 0x55fba0
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 564c36: mov dword ptr [esp + 0x50], eax
        R.edx = (R.m.u32(((R.esi + 0x12f559) | 0) >>> 0)) | 0; // 564c3a: mov edx, dword ptr [esi + 0x12f559]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 564c40: movsx eax, ax
        R.push((R.edx >>> 0)); // 564c43: push edx
        R.edx = ((R.esi >>> 0)) | 0; // 564c44: mov edx, esi
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 564c46: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 564c49: shl ecx, 6
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 564c4c: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 564c4e: shl ecx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 564c51: add edx, ecx
        R.ecx = (((R.eax + R.edx + 0x4) | 0)) | 0; // 564c53: lea ecx, [eax + edx + 4]
        R.call(0x4041d0, { n: 1, thisEcx: true, calleeClean: true }); // 564c57: call 0x4041d0
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 564c5c: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + 0x12f53b) | 0) >>> 0), 16); // 564c5d: cmp di, word ptr [esi + 0x12f53b]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edi >>> 0)); // 564c64: mov dword ptr [esp + 0x74], edi
        if (R.cL) { pc = 0x564588; continue; } // 564c68: jl 0x564588
        pc = 0x564c6e; continue;
      case 0x564c6e:
        R.sub(R.m.u32(((R.esi + 0x12f505) | 0) >>> 0), (R.ebx >>> 0), 32); // 564c6e: cmp dword ptr [esi + 0x12f505], ebx
        if (R.zf) { pc = 0x564ca0; continue; } // 564c74: je 0x564ca0
        pc = 0x564c76; continue;
      case 0x564c76:
        R.push(0x1); // 564c76: push 1
        pc = 0x564c78; continue;
      case 0x564c78:
        R.eax = (R.m.u32(((R.esp + 0x2b14) | 0) >>> 0)) | 0; // 564c78: mov eax, dword ptr [esp + 0x2b14]
        R.ecx = (R.m.u32(((R.esp + 0x2b10) | 0) >>> 0)) | 0; // 564c7f: mov ecx, dword ptr [esp + 0x2b10]
        R.push((R.eax >>> 0)); // 564c86: push eax
        R.push((R.ecx >>> 0)); // 564c87: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 564c88: mov ecx, esi
        R.call(0x568290, { n: 3, thisEcx: false, calleeClean: true }); // 564c8a: call 0x568290
        R.edi = (R.pop()) | 0; // 564c8f: pop edi
        R.esi = (R.pop()) | 0; // 564c90: pop esi
        R.ebp = (R.pop()) | 0; // 564c91: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 564c92: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 564c96: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 564c97: add esp, 0x2af8
        return R.ret(3); // 564c9d: ret 0xc
      case 0x564ca0:
        R.eax = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 564ca0: mov eax, dword ptr [0xae2900]
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.ebx >>> 0)); // 564ca5: mov dword ptr [0xae28fc], ebx
        R.sub((R.eax >>> 0), 0x1, 32); // 564cab: cmp eax, 1
        if (!R.cf) { pc = 0x564d14; continue; } // 564cae: jae 0x564d14
        pc = 0x564cb0; continue;
      case 0x564cb0:
        R.edx = (((R.esp + 0x704) | 0)) | 0; // 564cb0: lea edx, [esp + 0x704]
        R.eax = (((R.esp + 0x604) | 0)) | 0; // 564cb7: lea eax, [esp + 0x604]
        R.push((R.edx >>> 0)); // 564cbe: push edx
        R.push((R.eax >>> 0)); // 564cbf: push eax
        R.push((R.ebx >>> 0)); // 564cc0: push ebx
        R.push((R.ebx >>> 0)); // 564cc1: push ebx
        R.push(0x9c3734); // 564cc2: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 564cc7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 564ccc: add esp, 0x14
        R.ecx = (((R.esp + 0x704) | 0)) | 0; // 564ccf: lea ecx, [esp + 0x704]
        R.edx = (((R.esp + 0x604) | 0)) | 0; // 564cd6: lea edx, [esp + 0x604]
        R.push(0x85); // 564cdd: push 0x85
        R.push((R.ecx >>> 0)); // 564ce2: push ecx
        R.push((R.edx >>> 0)); // 564ce3: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 564ce4: call 0x90d130
        R.push((R.eax >>> 0)); // 564ce9: push eax
        R.push(0x9870e8); // 564cea: push 0x9870e8
        R.push(0xae24d0); // 564cef: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 564cf4: call 0x944c9f
        R.push((R.ebx >>> 0)); // 564cf9: push ebx
        R.push(0xae24d0); // 564cfa: push 0xae24d0
        R.push(0x9870e0); // 564cff: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 564d04: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 564d09: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 564d0c: mov dword ptr [0xb67a34], ebx
        pc = 0x564d27; continue; // 564d12: jmp 0x564d27
      case 0x564d14:
        R.eax = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 564d14: mov eax, dword ptr [0xae28f8]
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 564d19: mov byte ptr [eax], 5
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 564d1c: mov eax, dword ptr [0xae28fc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 564d21: inc eax
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 564d22: mov dword ptr [0xae28fc], eax
        pc = 0x564d27; continue;
      case 0x564d27:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 564d27: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 564d2c: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 564d32: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 564d35: cmp ecx, edx
        if (R.cBE) { pc = 0x564d71; continue; } // 564d37: jbe 0x564d71
        pc = 0x564d39; continue;
      case 0x564d39:
        R.edx = (((R.esp + 0x704) | 0)) | 0; // 564d39: lea edx, [esp + 0x704]
        R.eax = (((R.esp + 0x604) | 0)) | 0; // 564d40: lea eax, [esp + 0x604]
        R.push((R.edx >>> 0)); // 564d47: push edx
        R.push((R.eax >>> 0)); // 564d48: push eax
        R.push((R.ebx >>> 0)); // 564d49: push ebx
        R.push((R.ebx >>> 0)); // 564d4a: push ebx
        R.push(0x9c3734); // 564d4b: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 564d50: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 564d55: add esp, 0x14
        R.ecx = (((R.esp + 0x704) | 0)) | 0; // 564d58: lea ecx, [esp + 0x704]
        R.edx = (((R.esp + 0x604) | 0)) | 0; // 564d5f: lea edx, [esp + 0x604]
        R.push(0x85); // 564d66: push 0x85
        R.push((R.ecx >>> 0)); // 564d6b: push ecx
        pc = 0x565e26; continue; // 564d6c: jmp 0x565e26
      case 0x564d71:
        R.ecx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 564d71: mov ecx, dword ptr [0xae28f8]
        R.edi = (R.pop()) | 0; // 564d77: pop edi
        R.esi = (R.pop()) | 0; // 564d78: pop esi
        R.ebp = (R.pop()) | 0; // 564d79: pop ebp
        R.m.w8(((R.eax + R.ecx) | 0) >>> 0, 0x2); // 564d7a: mov byte ptr [eax + ecx], 2
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 564d7e: mov eax, dword ptr [0xae28fc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 564d83: inc eax
        R.ebx = (R.pop()) | 0; // 564d84: pop ebx
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 564d85: mov dword ptr [0xae28fc], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 564d8a: or ax, 0xffff
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 564d8e: add esp, 0x2af8
        return R.ret(3); // 564d94: ret 0xc
      case 0x564d97:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 564d97: mov edx, dword ptr [esp + 0x10]
        R.sub(R.m.u32(((R.edx + 0x12f555) | 0) >>> 0), (R.ebx >>> 0), 32); // 564d9b: cmp dword ptr [edx + 0x12f555], ebx
        if (!R.zf) { pc = 0x567a0a; continue; } // 564da1: jne 0x567a0a
        pc = 0x564da7; continue;
      case 0x564da7:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2b10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 564da7: mov ax, word ptr [esp + 0x2b10]
        R.ecx = ((R.edx >>> 0)) | 0; // 564daf: mov ecx, edx
        R.m.w16(((0xae2914) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 564db1: mov word ptr [0xae2914], ax
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ebx >>> 0)); // 564db7: mov dword ptr [esp + 0x74], ebx
        R.sub(R.m.u16(((R.ecx + 0x12f539) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 564dbb: cmp word ptr [ecx + 0x12f539], bx
        if (R.cLE) { pc = 0x565ce1; continue; } // 564dc2: jle 0x565ce1
        pc = 0x564dc8; continue;
      case 0x564dc8:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564dc8: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 564dcb: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 564dce: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 564dd1: cmp ecx, edx
        if (R.cBE) { pc = 0x564e39; continue; } // 564dd3: jbe 0x564e39
        pc = 0x564dd5; continue;
      case 0x564dd5:
        R.edx = (((R.esp + 0x704) | 0)) | 0; // 564dd5: lea edx, [esp + 0x704]
        R.eax = (((R.esp + 0x604) | 0)) | 0; // 564ddc: lea eax, [esp + 0x604]
        R.push((R.edx >>> 0)); // 564de3: push edx
        R.push((R.eax >>> 0)); // 564de4: push eax
        R.push((R.ebx >>> 0)); // 564de5: push ebx
        R.push((R.ebx >>> 0)); // 564de6: push ebx
        R.push(0x9c3734); // 564de7: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 564dec: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 564df1: add esp, 0x14
        R.ecx = (((R.esp + 0x704) | 0)) | 0; // 564df4: lea ecx, [esp + 0x704]
        R.edx = (((R.esp + 0x604) | 0)) | 0; // 564dfb: lea edx, [esp + 0x604]
        R.push(0x97); // 564e02: push 0x97
        R.push((R.ecx >>> 0)); // 564e07: push ecx
        R.push((R.edx >>> 0)); // 564e08: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 564e09: call 0x90d130
        R.push((R.eax >>> 0)); // 564e0e: push eax
        R.push(0x9870e8); // 564e0f: push 0x9870e8
        R.push(0xae24d0); // 564e14: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 564e19: call 0x944c9f
        R.push((R.ebx >>> 0)); // 564e1e: push ebx
        R.push(0xae24d0); // 564e1f: push 0xae24d0
        R.push(0x9870e0); // 564e24: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 564e29: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 564e2e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 564e31: mov dword ptr [0xb67a34], ebx
        pc = 0x564e46; continue; // 564e37: jmp 0x564e46
      case 0x564e39:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 564e39: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 564e3c: mov eax, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 564e3f: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 564e42: mov dword ptr [esp + 0x1c], eax
        pc = 0x564e46; continue;
      case 0x564e46:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 564e46: mov esi, dword ptr [esp + 0x1c]
        R.esi = (R.logic((R.esi >>> 0) & 0x100000, 32)) | 0; // 564e4a: and esi, 0x100000
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 564e50: mov dword ptr [esp + 0x20], esi
        if (R.zf) { pc = 0x564f9f; continue; } // 564e54: je 0x564f9f
        pc = 0x564e5a; continue;
      case 0x564e5a:
        R.ecx = (((R.m.u16(((R.esp + 0x74) | 0) >>> 0)) << 16 >> 16)) | 0; // 564e5a: movsx ecx, word ptr [esp + 0x74]
        R.eax = ((R.ecx >>> 0)) | 0; // 564e5f: mov eax, ecx
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 564e61: lea edx, [esp + 0x50]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 564e65: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 564e68: add eax, ecx
        R.ecx = (((R.esp + 0xb0) | 0)) | 0; // 564e6a: lea ecx, [esp + 0xb0]
        R.push((R.ecx >>> 0)); // 564e71: push ecx
        R.push((R.edx >>> 0)); // 564e72: push edx
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 564e73: lea esi, [eax + eax*2]
        R.eax = (((R.esp + 0x5c) | 0)) | 0; // 564e76: lea eax, [esp + 0x5c]
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 564e7a: lea ecx, [esp + 0x60]
        R.push((R.eax >>> 0)); // 564e7e: push eax
        R.edx = (((R.esp + 0x94) | 0)) | 0; // 564e7f: lea edx, [esp + 0x94]
        R.push((R.ecx >>> 0)); // 564e86: push ecx
        R.eax = (((R.esp + 0xa0) | 0)) | 0; // 564e87: lea eax, [esp + 0xa0]
        R.push((R.edx >>> 0)); // 564e8e: push edx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 564e8f: lea ecx, [esp + 0x70]
        R.push((R.eax >>> 0)); // 564e93: push eax
        R.edx = (((R.esp + 0x9a) | 0)) | 0; // 564e94: lea edx, [esp + 0x9a]
        R.push((R.ecx >>> 0)); // 564e9b: push ecx
        R.eax = (((R.esp + 0x68) | 0)) | 0; // 564e9c: lea eax, [esp + 0x68]
        R.push((R.edx >>> 0)); // 564ea0: push edx
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 564ea1: lea ecx, [esp + 0x80]
        R.push((R.eax >>> 0)); // 564ea8: push eax
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 564ea9: lea edx, [esp + 0x48]
        R.push((R.ecx >>> 0)); // 564ead: push ecx
        R.eax = (((R.esp + 0x5c) | 0)) | 0; // 564eae: lea eax, [esp + 0x5c]
        R.push((R.edx >>> 0)); // 564eb2: push edx
        R.ecx = (((R.esp + 0xc8) | 0)) | 0; // 564eb3: lea ecx, [esp + 0xc8]
        R.push((R.eax >>> 0)); // 564eba: push eax
        R.edx = (((R.esp + 0xd4) | 0)) | 0; // 564ebb: lea edx, [esp + 0xd4]
        R.push((R.ecx >>> 0)); // 564ec2: push ecx
        R.eax = (((R.esp + 0xc8) | 0)) | 0; // 564ec3: lea eax, [esp + 0xc8]
        R.push((R.edx >>> 0)); // 564eca: push edx
        R.ecx = (((R.esp + 0xe4) | 0)) | 0; // 564ecb: lea ecx, [esp + 0xe4]
        R.push((R.eax >>> 0)); // 564ed2: push eax
        R.edx = (((R.esp + 0xc8) | 0)) | 0; // 564ed3: lea edx, [esp + 0xc8]
        R.push((R.ecx >>> 0)); // 564eda: push ecx
        R.push((R.edx >>> 0)); // 564edb: push edx
        R.edx = (R.m.u32(((0xae2918) | 0) >>> 0)) | 0; // 564edc: mov edx, dword ptr [0xae2918]
        R.eax = (((R.esp + 0xc8) | 0)) | 0; // 564ee2: lea eax, [esp + 0xc8]
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 564ee9: lea ecx, [esp + 0x84]
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 564ef0: shl esi, 2
        R.push((R.eax >>> 0)); // 564ef3: push eax
        R.push((R.ecx >>> 0)); // 564ef4: push ecx
        R.ecx = (((R.esi + R.edx) | 0)) | 0; // 564ef5: lea ecx, [esi + edx]
        R.call(0x5ee4a0, { n: 19, thisEcx: true, calleeClean: true }); // 564ef8: call 0x5ee4a0
        R.eax = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 564efd: mov eax, dword ptr [esp + 0x84]
        R.ecx = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 564f04: mov ecx, dword ptr [esp + 0x8c]
        R.edx = (R.m.u32(((R.esp + 0xac) | 0) >>> 0)) | 0; // 564f0b: mov edx, dword ptr [esp + 0xac]
        R.edi = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 564f12: mov edi, dword ptr [esp + 0x90]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 564f19: mov dword ptr [esp + 0x28], eax
        R.eax = (R.m.u32(((R.esp + 0x94) | 0) >>> 0)) | 0; // 564f1d: mov eax, dword ptr [esp + 0x94]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 564f24: mov dword ptr [esp + 0x30], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xa4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 564f28: mov cl, byte ptr [esp + 0xa4]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 564f2f: mov dword ptr [esp + 0x38], edx
        R.edx = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 564f33: mov edx, dword ptr [esp + 0x9c]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 564f3a: mov dword ptr [esp + 0x2c], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x82) | 0) >>> 0)) & 0xff) << 0)) | 0; // 564f3e: mov al, byte ptr [esp + 0x82]
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 564f45: mov byte ptr [esp + 0x17], cl
        R.ecx = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 564f49: mov ecx, dword ptr [esp + 0x88]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.edx >>> 0)); // 564f50: mov dword ptr [esp + 0x64], edx
        R.edx = (R.m.u32(((0xae2918) | 0) >>> 0)) | 0; // 564f54: mov edx, dword ptr [0xae2918]
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 564f5a: mov byte ptr [esp + 0x15], al
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ecx >>> 0)); // 564f5e: mov dword ptr [esp + 0x6c], ecx
        R.eax = (R.m.u32(((R.esi + R.edx + 0x58) | 0) >>> 0)) | 0; // 564f62: mov eax, dword ptr [esi + edx + 0x58]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 564f66: cmp edi, ebx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 564f68: mov dword ptr [esp + 0x48], eax
        if (R.zf) { pc = 0x564f94; continue; } // 564f6c: je 0x564f94
        pc = 0x564f6e; continue;
      case 0x564f6e:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 564f6e: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 564f71: xor eax, eax
        R.str('repne scasb'); // 564f73: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 564f75: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 564f77: sub edi, ecx
        R.edx = (((R.esp + 0x404) | 0)) | 0; // 564f79: lea edx, [esp + 0x404]
        R.eax = ((R.ecx >>> 0)) | 0; // 564f80: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 564f82: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 564f84: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 564f86: shr ecx, 2
        R.str('rep movsd'); // 564f89: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 564f8b: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 564f8d: and ecx, 3
        R.str('rep movsb'); // 564f90: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x564f9b; continue; // 564f92: jmp 0x564f9b
      case 0x564f94:
        R.m.w8(((R.esp + 0x404) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 564f94: mov byte ptr [esp + 0x404], bl
        pc = 0x564f9b; continue;
      case 0x564f9b:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 564f9b: mov esi, dword ptr [esp + 0x20]
        pc = 0x564f9f; continue;
      case 0x564f9f:
        R.logic(R.m.u8(((R.esp + 0x1c) | 0) >>> 0) & 0x1, 8); // 564f9f: test byte ptr [esp + 0x1c], 1
        if (R.zf) { pc = 0x56502a; continue; } // 564fa4: je 0x56502a
        pc = 0x564faa; continue;
      case 0x564faa:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 564faa: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 564fad: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 564fb0: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 564fb3: cmp ecx, edx
        if (R.cBE) { pc = 0x56501b; continue; } // 564fb5: jbe 0x56501b
        pc = 0x564fb7; continue;
      case 0x564fb7:
        R.ecx = (((R.esp + 0x1004) | 0)) | 0; // 564fb7: lea ecx, [esp + 0x1004]
        R.edx = (((R.esp + 0x804) | 0)) | 0; // 564fbe: lea edx, [esp + 0x804]
        R.push((R.ecx >>> 0)); // 564fc5: push ecx
        R.push((R.edx >>> 0)); // 564fc6: push edx
        R.push((R.ebx >>> 0)); // 564fc7: push ebx
        R.push((R.ebx >>> 0)); // 564fc8: push ebx
        R.push(0x9c3734); // 564fc9: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 564fce: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 564fd3: add esp, 0x14
        R.eax = (((R.esp + 0x1004) | 0)) | 0; // 564fd6: lea eax, [esp + 0x1004]
        R.ecx = (((R.esp + 0x804) | 0)) | 0; // 564fdd: lea ecx, [esp + 0x804]
        R.push(0x97); // 564fe4: push 0x97
        R.push((R.eax >>> 0)); // 564fe9: push eax
        R.push((R.ecx >>> 0)); // 564fea: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 564feb: call 0x90d130
        R.push((R.eax >>> 0)); // 564ff0: push eax
        R.push(0x9870e8); // 564ff1: push 0x9870e8
        R.push(0xae24d0); // 564ff6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 564ffb: call 0x944c9f
        R.push((R.ebx >>> 0)); // 565000: push ebx
        R.push(0xae24d0); // 565001: push 0xae24d0
        R.push(0x9870e0); // 565006: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56500b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 565010: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 565013: mov dword ptr [0xb67a34], ebx
        pc = 0x565032; continue; // 565019: jmp 0x565032
      case 0x56501b:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 56501b: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 56501e: mov eax, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 565021: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 565024: mov dword ptr [esp + 0x40], eax
        pc = 0x565032; continue; // 565028: jmp 0x565032
      case 0x56502a:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 56502a: cmp esi, ebx
        if (!R.zf) { pc = 0x565032; continue; } // 56502c: jne 0x565032
        pc = 0x56502e; continue;
      case 0x56502e:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebx >>> 0)); // 56502e: mov dword ptr [esp + 0x40], ebx
        pc = 0x565032; continue;
      case 0x565032:
        R.logic(R.m.u8(((R.esp + 0x1c) | 0) >>> 0) & 0x2, 8); // 565032: test byte ptr [esp + 0x1c], 2
        if (R.zf) { pc = 0x5650bd; continue; } // 565037: je 0x5650bd
        pc = 0x56503d; continue;
      case 0x56503d:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56503d: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 565040: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 565043: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 565046: cmp ecx, edx
        if (R.cBE) { pc = 0x5650ae; continue; } // 565048: jbe 0x5650ae
        pc = 0x56504a; continue;
      case 0x56504a:
        R.ecx = (((R.esp + 0xc04) | 0)) | 0; // 56504a: lea ecx, [esp + 0xc04]
        R.edx = (((R.esp + 0xa04) | 0)) | 0; // 565051: lea edx, [esp + 0xa04]
        R.push((R.ecx >>> 0)); // 565058: push ecx
        R.push((R.edx >>> 0)); // 565059: push edx
        R.push((R.ebx >>> 0)); // 56505a: push ebx
        R.push((R.ebx >>> 0)); // 56505b: push ebx
        R.push(0x9c3734); // 56505c: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 565061: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 565066: add esp, 0x14
        R.eax = (((R.esp + 0xc04) | 0)) | 0; // 565069: lea eax, [esp + 0xc04]
        R.ecx = (((R.esp + 0xa04) | 0)) | 0; // 565070: lea ecx, [esp + 0xa04]
        R.push(0x97); // 565077: push 0x97
        R.push((R.eax >>> 0)); // 56507c: push eax
        R.push((R.ecx >>> 0)); // 56507d: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56507e: call 0x90d130
        R.push((R.eax >>> 0)); // 565083: push eax
        R.push(0x9870e8); // 565084: push 0x9870e8
        R.push(0xae24d0); // 565089: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56508e: call 0x944c9f
        R.push((R.ebx >>> 0)); // 565093: push ebx
        R.push(0xae24d0); // 565094: push 0xae24d0
        R.push(0x9870e0); // 565099: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56509e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5650a3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5650a6: mov dword ptr [0xb67a34], ebx
        pc = 0x5650c5; continue; // 5650ac: jmp 0x5650c5
      case 0x5650ae:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5650ae: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 5650b1: mov eax, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5650b4: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5650b7: mov dword ptr [esp + 0x34], eax
        pc = 0x5650c5; continue; // 5650bb: jmp 0x5650c5
      case 0x5650bd:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5650bd: cmp esi, ebx
        if (!R.zf) { pc = 0x5650c5; continue; } // 5650bf: jne 0x5650c5
        pc = 0x5650c1; continue;
      case 0x5650c1:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 5650c1: mov dword ptr [esp + 0x34], ebx
        pc = 0x5650c5; continue;
      case 0x5650c5:
        R.logic(R.m.u8(((R.esp + 0x1c) | 0) >>> 0) & 0x4, 8); // 5650c5: test byte ptr [esp + 0x1c], 4
        if (R.zf) { pc = 0x565150; continue; } // 5650ca: je 0x565150
        pc = 0x5650d0; continue;
      case 0x5650d0:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5650d0: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5650d3: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 5650d6: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5650d9: cmp ecx, edx
        if (R.cBE) { pc = 0x565141; continue; } // 5650db: jbe 0x565141
        pc = 0x5650dd; continue;
      case 0x5650dd:
        R.ecx = (((R.esp + 0x904) | 0)) | 0; // 5650dd: lea ecx, [esp + 0x904]
        R.edx = (((R.esp + 0x1104) | 0)) | 0; // 5650e4: lea edx, [esp + 0x1104]
        R.push((R.ecx >>> 0)); // 5650eb: push ecx
        R.push((R.edx >>> 0)); // 5650ec: push edx
        R.push((R.ebx >>> 0)); // 5650ed: push ebx
        R.push((R.ebx >>> 0)); // 5650ee: push ebx
        R.push(0x9c3734); // 5650ef: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5650f4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5650f9: add esp, 0x14
        R.eax = (((R.esp + 0x904) | 0)) | 0; // 5650fc: lea eax, [esp + 0x904]
        R.ecx = (((R.esp + 0x1104) | 0)) | 0; // 565103: lea ecx, [esp + 0x1104]
        R.push(0x93); // 56510a: push 0x93
        R.push((R.eax >>> 0)); // 56510f: push eax
        R.push((R.ecx >>> 0)); // 565110: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 565111: call 0x90d130
        R.push((R.eax >>> 0)); // 565116: push eax
        R.push(0x9870e8); // 565117: push 0x9870e8
        R.push(0xae24d0); // 56511c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 565121: call 0x944c9f
        R.push((R.ebx >>> 0)); // 565126: push ebx
        R.push(0xae24d0); // 565127: push 0xae24d0
        R.push(0x9870e0); // 56512c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 565131: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 565136: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 565139: mov dword ptr [0xb67a34], ebx
        pc = 0x565158; continue; // 56513f: jmp 0x565158
      case 0x565141:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 565141: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 565144: mov eax, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 565147: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 56514a: mov dword ptr [esp + 0x48], eax
        pc = 0x565158; continue; // 56514e: jmp 0x565158
      case 0x565150:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 565150: cmp esi, ebx
        if (!R.zf) { pc = 0x565158; continue; } // 565152: jne 0x565158
        pc = 0x565154; continue;
      case 0x565154:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ebx >>> 0)); // 565154: mov dword ptr [esp + 0x48], ebx
        pc = 0x565158; continue;
      case 0x565158:
        R.logic(R.m.u8(((R.esp + 0x1c) | 0) >>> 0) & 0x8, 8); // 565158: test byte ptr [esp + 0x1c], 8
        if (R.zf) { pc = 0x5651e5; continue; } // 56515d: je 0x5651e5
        pc = 0x565163; continue;
      case 0x565163:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 565163: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 565166: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 565169: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56516c: cmp ecx, edx
        if (R.cBE) { pc = 0x5651d4; continue; } // 56516e: jbe 0x5651d4
        pc = 0x565170; continue;
      case 0x565170:
        R.ecx = (((R.esp + 0x1504) | 0)) | 0; // 565170: lea ecx, [esp + 0x1504]
        R.edx = (((R.esp + 0xf04) | 0)) | 0; // 565177: lea edx, [esp + 0xf04]
        R.push((R.ecx >>> 0)); // 56517e: push ecx
        R.push((R.edx >>> 0)); // 56517f: push edx
        R.push((R.ebx >>> 0)); // 565180: push ebx
        R.push((R.ebx >>> 0)); // 565181: push ebx
        R.push(0x9c3734); // 565182: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 565187: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56518c: add esp, 0x14
        R.eax = (((R.esp + 0x1504) | 0)) | 0; // 56518f: lea eax, [esp + 0x1504]
        R.ecx = (((R.esp + 0xf04) | 0)) | 0; // 565196: lea ecx, [esp + 0xf04]
        R.push(0x90); // 56519d: push 0x90
        R.push((R.eax >>> 0)); // 5651a2: push eax
        R.push((R.ecx >>> 0)); // 5651a3: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5651a4: call 0x90d130
        R.push((R.eax >>> 0)); // 5651a9: push eax
        R.push(0x9870e8); // 5651aa: push 0x9870e8
        R.push(0xae24d0); // 5651af: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5651b4: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5651b9: push ebx
        R.push(0xae24d0); // 5651ba: push 0xae24d0
        R.push(0x9870e0); // 5651bf: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5651c4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5651c9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5651cc: mov dword ptr [0xb67a34], ebx
        pc = 0x5651ed; continue; // 5651d2: jmp 0x5651ed
      case 0x5651d4:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5651d4: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5651d7: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5651db: mov dword ptr [ebp + 4], ecx
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5651de: mov word ptr [esp + 0x28], ax
        pc = 0x5651ed; continue; // 5651e3: jmp 0x5651ed
      case 0x5651e5:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5651e5: cmp esi, ebx
        if (!R.zf) { pc = 0x5651ed; continue; } // 5651e7: jne 0x5651ed
        pc = 0x5651e9; continue;
      case 0x5651e9:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 5651e9: mov dword ptr [esp + 0x28], ebx
        pc = 0x5651ed; continue;
      case 0x5651ed:
        R.logic(R.m.u8(((R.esp + 0x1c) | 0) >>> 0) & 0x10, 8); // 5651ed: test byte ptr [esp + 0x1c], 0x10
        if (R.zf) { pc = 0x56527a; continue; } // 5651f2: je 0x56527a
        pc = 0x5651f8; continue;
      case 0x5651f8:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5651f8: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5651fb: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 5651fe: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 565201: cmp ecx, edx
        if (R.cBE) { pc = 0x565269; continue; } // 565203: jbe 0x565269
        pc = 0x565205; continue;
      case 0x565205:
        R.ecx = (((R.esp + 0x1704) | 0)) | 0; // 565205: lea ecx, [esp + 0x1704]
        R.edx = (((R.esp + 0xd04) | 0)) | 0; // 56520c: lea edx, [esp + 0xd04]
        R.push((R.ecx >>> 0)); // 565213: push ecx
        R.push((R.edx >>> 0)); // 565214: push edx
        R.push((R.ebx >>> 0)); // 565215: push ebx
        R.push((R.ebx >>> 0)); // 565216: push ebx
        R.push(0x9c3734); // 565217: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56521c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 565221: add esp, 0x14
        R.eax = (((R.esp + 0x1704) | 0)) | 0; // 565224: lea eax, [esp + 0x1704]
        R.ecx = (((R.esp + 0xd04) | 0)) | 0; // 56522b: lea ecx, [esp + 0xd04]
        R.push(0x90); // 565232: push 0x90
        R.push((R.eax >>> 0)); // 565237: push eax
        R.push((R.ecx >>> 0)); // 565238: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 565239: call 0x90d130
        R.push((R.eax >>> 0)); // 56523e: push eax
        R.push(0x9870e8); // 56523f: push 0x9870e8
        R.push(0xae24d0); // 565244: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 565249: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56524e: push ebx
        R.push(0xae24d0); // 56524f: push 0xae24d0
        R.push(0x9870e0); // 565254: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 565259: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56525e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 565261: mov dword ptr [0xb67a34], ebx
        pc = 0x565282; continue; // 565267: jmp 0x565282
      case 0x565269:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 565269: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56526c: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 565270: mov dword ptr [ebp + 4], ecx
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 565273: mov word ptr [esp + 0x30], ax
        pc = 0x565282; continue; // 565278: jmp 0x565282
      case 0x56527a:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 56527a: cmp esi, ebx
        if (!R.zf) { pc = 0x565282; continue; } // 56527c: jne 0x565282
        pc = 0x56527e; continue;
      case 0x56527e:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 56527e: mov dword ptr [esp + 0x30], ebx
        pc = 0x565282; continue;
      case 0x565282:
        R.logic(R.m.u8(((R.esp + 0x1c) | 0) >>> 0) & 0x20, 8); // 565282: test byte ptr [esp + 0x1c], 0x20
        if (R.zf) { pc = 0x56530f; continue; } // 565287: je 0x56530f
        pc = 0x56528d; continue;
      case 0x56528d:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56528d: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 565290: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 565293: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 565296: cmp ecx, edx
        if (R.cBE) { pc = 0x5652fe; continue; } // 565298: jbe 0x5652fe
        pc = 0x56529a; continue;
      case 0x56529a:
        R.ecx = (((R.esp + 0x1304) | 0)) | 0; // 56529a: lea ecx, [esp + 0x1304]
        R.edx = (((R.esp + 0xb04) | 0)) | 0; // 5652a1: lea edx, [esp + 0xb04]
        R.push((R.ecx >>> 0)); // 5652a8: push ecx
        R.push((R.edx >>> 0)); // 5652a9: push edx
        R.push((R.ebx >>> 0)); // 5652aa: push ebx
        R.push((R.ebx >>> 0)); // 5652ab: push ebx
        R.push(0x9c3734); // 5652ac: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5652b1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5652b6: add esp, 0x14
        R.eax = (((R.esp + 0x1304) | 0)) | 0; // 5652b9: lea eax, [esp + 0x1304]
        R.ecx = (((R.esp + 0xb04) | 0)) | 0; // 5652c0: lea ecx, [esp + 0xb04]
        R.push(0x90); // 5652c7: push 0x90
        R.push((R.eax >>> 0)); // 5652cc: push eax
        R.push((R.ecx >>> 0)); // 5652cd: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5652ce: call 0x90d130
        R.push((R.eax >>> 0)); // 5652d3: push eax
        R.push(0x9870e8); // 5652d4: push 0x9870e8
        R.push(0xae24d0); // 5652d9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5652de: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5652e3: push ebx
        R.push(0xae24d0); // 5652e4: push 0xae24d0
        R.push(0x9870e0); // 5652e9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5652ee: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5652f3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5652f6: mov dword ptr [0xb67a34], ebx
        pc = 0x565317; continue; // 5652fc: jmp 0x565317
      case 0x5652fe:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5652fe: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 565301: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 565305: mov dword ptr [ebp + 4], ecx
        R.m.w16(((R.esp + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 565308: mov word ptr [esp + 0x38], ax
        pc = 0x565317; continue; // 56530d: jmp 0x565317
      case 0x56530f:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 56530f: cmp esi, ebx
        if (!R.zf) { pc = 0x565317; continue; } // 565311: jne 0x565317
        pc = 0x565313; continue;
      case 0x565313:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 565313: mov dword ptr [esp + 0x38], ebx
        pc = 0x565317; continue;
      case 0x565317:
        R.logic(R.m.u8(((R.esp + 0x1c) | 0) >>> 0) & 0x40, 8); // 565317: test byte ptr [esp + 0x1c], 0x40
        if (R.zf) { pc = 0x5653a4; continue; } // 56531c: je 0x5653a4
        pc = 0x565322; continue;
      case 0x565322:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 565322: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 565325: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 565328: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56532b: cmp ecx, edx
        if (R.cBE) { pc = 0x565393; continue; } // 56532d: jbe 0x565393
        pc = 0x56532f; continue;
      case 0x56532f:
        R.ecx = (((R.esp + 0x1604) | 0)) | 0; // 56532f: lea ecx, [esp + 0x1604]
        R.edx = (((R.esp + 0x1904) | 0)) | 0; // 565336: lea edx, [esp + 0x1904]
        R.push((R.ecx >>> 0)); // 56533d: push ecx
        R.push((R.edx >>> 0)); // 56533e: push edx
        R.push((R.ebx >>> 0)); // 56533f: push ebx
        R.push((R.ebx >>> 0)); // 565340: push ebx
        R.push(0x9c3734); // 565341: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 565346: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56534b: add esp, 0x14
        R.eax = (((R.esp + 0x1604) | 0)) | 0; // 56534e: lea eax, [esp + 0x1604]
        R.ecx = (((R.esp + 0x1904) | 0)) | 0; // 565355: lea ecx, [esp + 0x1904]
        R.push(0x90); // 56535c: push 0x90
        R.push((R.eax >>> 0)); // 565361: push eax
        R.push((R.ecx >>> 0)); // 565362: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 565363: call 0x90d130
        R.push((R.eax >>> 0)); // 565368: push eax
        R.push(0x9870e8); // 565369: push 0x9870e8
        R.push(0xae24d0); // 56536e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 565373: call 0x944c9f
        R.push((R.ebx >>> 0)); // 565378: push ebx
        R.push(0xae24d0); // 565379: push 0xae24d0
        R.push(0x9870e0); // 56537e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 565383: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 565388: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56538b: mov dword ptr [0xb67a34], ebx
        pc = 0x5653ac; continue; // 565391: jmp 0x5653ac
      case 0x565393:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 565393: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 565396: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56539a: mov dword ptr [ebp + 4], ecx
        R.m.w16(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56539d: mov word ptr [esp + 0x2c], ax
        pc = 0x5653ac; continue; // 5653a2: jmp 0x5653ac
      case 0x5653a4:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5653a4: cmp esi, ebx
        if (!R.zf) { pc = 0x5653ac; continue; } // 5653a6: jne 0x5653ac
        pc = 0x5653a8; continue;
      case 0x5653a8:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 5653a8: mov dword ptr [esp + 0x2c], ebx
        pc = 0x5653ac; continue;
      case 0x5653ac:
        R.logic(R.m.u8(((R.esp + 0x1c) | 0) >>> 0) & 0x80, 8); // 5653ac: test byte ptr [esp + 0x1c], 0x80
        if (R.zf) { pc = 0x565437; continue; } // 5653b1: je 0x565437
        pc = 0x5653b7; continue;
      case 0x5653b7:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5653b7: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5653ba: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 5653bd: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5653c0: cmp ecx, edx
        if (R.cBE) { pc = 0x565428; continue; } // 5653c2: jbe 0x565428
        pc = 0x5653c4; continue;
      case 0x5653c4:
        R.ecx = (((R.esp + 0x1804) | 0)) | 0; // 5653c4: lea ecx, [esp + 0x1804]
        R.edx = (((R.esp + 0x1404) | 0)) | 0; // 5653cb: lea edx, [esp + 0x1404]
        R.push((R.ecx >>> 0)); // 5653d2: push ecx
        R.push((R.edx >>> 0)); // 5653d3: push edx
        R.push((R.ebx >>> 0)); // 5653d4: push ebx
        R.push((R.ebx >>> 0)); // 5653d5: push ebx
        R.push(0x9c3734); // 5653d6: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5653db: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5653e0: add esp, 0x14
        R.eax = (((R.esp + 0x1804) | 0)) | 0; // 5653e3: lea eax, [esp + 0x1804]
        R.ecx = (((R.esp + 0x1404) | 0)) | 0; // 5653ea: lea ecx, [esp + 0x1404]
        R.push(0x8f); // 5653f1: push 0x8f
        R.push((R.eax >>> 0)); // 5653f6: push eax
        R.push((R.ecx >>> 0)); // 5653f7: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5653f8: call 0x90d130
        R.push((R.eax >>> 0)); // 5653fd: push eax
        R.push(0x9870e8); // 5653fe: push 0x9870e8
        R.push(0xae24d0); // 565403: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 565408: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56540d: push ebx
        R.push(0xae24d0); // 56540e: push 0xae24d0
        R.push(0x9870e0); // 565413: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 565418: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56541d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 565420: mov dword ptr [0xb67a34], ebx
        pc = 0x56543f; continue; // 565426: jmp 0x56543f
      case 0x565428:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 565428: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56542b: mov al, byte ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56542e: mov dword ptr [ebp + 4], ecx
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 565431: mov byte ptr [esp + 0x17], al
        pc = 0x56543f; continue; // 565435: jmp 0x56543f
      case 0x565437:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 565437: cmp esi, ebx
        if (!R.zf) { pc = 0x56543f; continue; } // 565439: jne 0x56543f
        pc = 0x56543b; continue;
      case 0x56543b:
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56543b: mov byte ptr [esp + 0x17], bl
        pc = 0x56543f; continue;
      case 0x56543f:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 56543f: mov eax, dword ptr [esp + 0x1c]
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 565443: test ah, 1
        if (R.zf) { pc = 0x5654ce; continue; } // 565446: je 0x5654ce
        pc = 0x56544c; continue;
      case 0x56544c:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56544c: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 56544f: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 565452: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 565455: cmp ecx, edx
        if (R.cBE) { pc = 0x5654bd; continue; } // 565457: jbe 0x5654bd
        pc = 0x565459; continue;
      case 0x565459:
        R.ecx = (((R.esp + 0x1204) | 0)) | 0; // 565459: lea ecx, [esp + 0x1204]
        R.edx = (((R.esp + 0xe04) | 0)) | 0; // 565460: lea edx, [esp + 0xe04]
        R.push((R.ecx >>> 0)); // 565467: push ecx
        R.push((R.edx >>> 0)); // 565468: push edx
        R.push((R.ebx >>> 0)); // 565469: push ebx
        R.push((R.ebx >>> 0)); // 56546a: push ebx
        R.push(0x9c3734); // 56546b: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 565470: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 565475: add esp, 0x14
        R.eax = (((R.esp + 0x1204) | 0)) | 0; // 565478: lea eax, [esp + 0x1204]
        R.ecx = (((R.esp + 0xe04) | 0)) | 0; // 56547f: lea ecx, [esp + 0xe04]
        R.push(0x90); // 565486: push 0x90
        R.push((R.eax >>> 0)); // 56548b: push eax
        R.push((R.ecx >>> 0)); // 56548c: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56548d: call 0x90d130
        R.push((R.eax >>> 0)); // 565492: push eax
        R.push(0x9870e8); // 565493: push 0x9870e8
        R.push(0xae24d0); // 565498: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56549d: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5654a2: push ebx
        R.push(0xae24d0); // 5654a3: push 0xae24d0
        R.push(0x9870e0); // 5654a8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5654ad: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5654b2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5654b5: mov dword ptr [0xb67a34], ebx
        pc = 0x5654d6; continue; // 5654bb: jmp 0x5654d6
      case 0x5654bd:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5654bd: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5654c0: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5654c4: mov dword ptr [ebp + 4], ecx
        R.m.w16(((R.esp + 0x64) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5654c7: mov word ptr [esp + 0x64], ax
        pc = 0x5654d6; continue; // 5654cc: jmp 0x5654d6
      case 0x5654ce:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5654ce: cmp esi, ebx
        if (!R.zf) { pc = 0x5654d6; continue; } // 5654d0: jne 0x5654d6
        pc = 0x5654d2; continue;
      case 0x5654d2:
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 5654d2: mov dword ptr [esp + 0x64], ebx
        pc = 0x5654d6; continue;
      case 0x5654d6:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5654d6: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 5654da: and eax, 0x200
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 5654df: mov dword ptr [esp + 0x70], eax
        if (R.zf) { pc = 0x56556b; continue; } // 5654e3: je 0x56556b
        pc = 0x5654e9; continue;
      case 0x5654e9:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5654e9: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5654ec: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 5654ef: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5654f2: cmp ecx, edx
        if (R.cBE) { pc = 0x56555a; continue; } // 5654f4: jbe 0x56555a
        pc = 0x5654f6; continue;
      case 0x5654f6:
        R.ecx = (((R.esp + 0x304) | 0)) | 0; // 5654f6: lea ecx, [esp + 0x304]
        R.edx = (((R.esp + 0x504) | 0)) | 0; // 5654fd: lea edx, [esp + 0x504]
        R.push((R.ecx >>> 0)); // 565504: push ecx
        R.push((R.edx >>> 0)); // 565505: push edx
        R.push((R.ebx >>> 0)); // 565506: push ebx
        R.push((R.ebx >>> 0)); // 565507: push ebx
        R.push(0x9c3734); // 565508: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56550d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 565512: add esp, 0x14
        R.eax = (((R.esp + 0x304) | 0)) | 0; // 565515: lea eax, [esp + 0x304]
        R.ecx = (((R.esp + 0x504) | 0)) | 0; // 56551c: lea ecx, [esp + 0x504]
        R.push(0x95); // 565523: push 0x95
        R.push((R.eax >>> 0)); // 565528: push eax
        R.push((R.ecx >>> 0)); // 565529: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56552a: call 0x90d130
        R.push((R.eax >>> 0)); // 56552f: push eax
        R.push(0x9870e8); // 565530: push 0x9870e8
        R.push(0xae24d0); // 565535: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56553a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56553f: push ebx
        R.push(0xae24d0); // 565540: push 0xae24d0
        R.push(0x9870e0); // 565545: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56554a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56554f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 565552: mov dword ptr [0xb67a34], ebx
        pc = 0x565573; continue; // 565558: jmp 0x565573
      case 0x56555a:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 56555a: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56555d: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 565561: mov dword ptr [ebp + 4], ecx
        R.m.w16(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 565564: mov word ptr [esp + 0x24], ax
        pc = 0x565573; continue; // 565569: jmp 0x565573
      case 0x56556b:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 56556b: cmp esi, ebx
        if (!R.zf) { pc = 0x565573; continue; } // 56556d: jne 0x565573
        pc = 0x56556f; continue;
      case 0x56556f:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 56556f: mov dword ptr [esp + 0x24], ebx
        pc = 0x565573; continue;
      case 0x565573:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 565573: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 565577: and eax, 0x400
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, (R.eax >>> 0)); // 56557c: mov dword ptr [esp + 0x7c], eax
        if (R.zf) { pc = 0x565608; continue; } // 565580: je 0x565608
        pc = 0x565586; continue;
      case 0x565586:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 565586: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 565589: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 56558c: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56558f: cmp ecx, edx
        if (R.cBE) { pc = 0x5655f7; continue; } // 565591: jbe 0x5655f7
        pc = 0x565593; continue;
      case 0x565593:
        R.ecx = (((R.esp + 0x2608) | 0)) | 0; // 565593: lea ecx, [esp + 0x2608]
        R.edx = (((R.esp + 0x1b08) | 0)) | 0; // 56559a: lea edx, [esp + 0x1b08]
        R.push((R.ecx >>> 0)); // 5655a1: push ecx
        R.push((R.edx >>> 0)); // 5655a2: push edx
        R.push((R.ebx >>> 0)); // 5655a3: push ebx
        R.push((R.ebx >>> 0)); // 5655a4: push ebx
        R.push(0x9c3734); // 5655a5: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5655aa: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5655af: add esp, 0x14
        R.eax = (((R.esp + 0x2608) | 0)) | 0; // 5655b2: lea eax, [esp + 0x2608]
        R.ecx = (((R.esp + 0x1b08) | 0)) | 0; // 5655b9: lea ecx, [esp + 0x1b08]
        R.push(0x95); // 5655c0: push 0x95
        R.push((R.eax >>> 0)); // 5655c5: push eax
        R.push((R.ecx >>> 0)); // 5655c6: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5655c7: call 0x90d130
        R.push((R.eax >>> 0)); // 5655cc: push eax
        R.push(0x9870e8); // 5655cd: push 0x9870e8
        R.push(0xae24d0); // 5655d2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5655d7: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5655dc: push ebx
        R.push(0xae24d0); // 5655dd: push 0xae24d0
        R.push(0x9870e0); // 5655e2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5655e7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5655ec: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5655ef: mov dword ptr [0xb67a34], ebx
        pc = 0x565610; continue; // 5655f5: jmp 0x565610
      case 0x5655f7:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5655f7: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5655fa: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5655fe: mov dword ptr [ebp + 4], ecx
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 565601: mov word ptr [esp + 0x60], ax
        pc = 0x565610; continue; // 565606: jmp 0x565610
      case 0x565608:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 565608: cmp esi, ebx
        if (!R.zf) { pc = 0x565610; continue; } // 56560a: jne 0x565610
        pc = 0x56560c; continue;
      case 0x56560c:
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 56560c: mov dword ptr [esp + 0x60], ebx
        pc = 0x565610; continue;
      case 0x565610:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 565610: mov eax, dword ptr [esp + 0x1c]
        R.logic(((R.eax >>> 8) & 0xff) & 0x8, 8); // 565614: test ah, 8
        if (R.zf) { pc = 0x56569d; continue; } // 565617: je 0x56569d
        pc = 0x56561d; continue;
      case 0x56561d:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56561d: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 565620: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 565623: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 565626: cmp ecx, edx
        if (R.cBE) { pc = 0x56568e; continue; } // 565628: jbe 0x56568e
        pc = 0x56562a; continue;
      case 0x56562a:
        R.ecx = (((R.esp + 0x2808) | 0)) | 0; // 56562a: lea ecx, [esp + 0x2808]
        R.edx = (((R.esp + 0x2a08) | 0)) | 0; // 565631: lea edx, [esp + 0x2a08]
        R.push((R.ecx >>> 0)); // 565638: push ecx
        R.push((R.edx >>> 0)); // 565639: push edx
        R.push((R.ebx >>> 0)); // 56563a: push ebx
        R.push((R.ebx >>> 0)); // 56563b: push ebx
        R.push(0x9c3734); // 56563c: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 565641: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 565646: add esp, 0x14
        R.eax = (((R.esp + 0x2808) | 0)) | 0; // 565649: lea eax, [esp + 0x2808]
        R.ecx = (((R.esp + 0x2a08) | 0)) | 0; // 565650: lea ecx, [esp + 0x2a08]
        R.push(0x97); // 565657: push 0x97
        R.push((R.eax >>> 0)); // 56565c: push eax
        R.push((R.ecx >>> 0)); // 56565d: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56565e: call 0x90d130
        R.push((R.eax >>> 0)); // 565663: push eax
        R.push(0x9870e8); // 565664: push 0x9870e8
        R.push(0xae24d0); // 565669: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56566e: call 0x944c9f
        R.push((R.ebx >>> 0)); // 565673: push ebx
        R.push(0xae24d0); // 565674: push 0xae24d0
        R.push(0x9870e0); // 565679: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56567e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 565683: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 565686: mov dword ptr [0xb67a34], ebx
        pc = 0x5656a5; continue; // 56568c: jmp 0x5656a5
      case 0x56568e:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 56568e: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 565691: mov eax, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 565694: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 565697: mov dword ptr [esp + 0x4c], eax
        pc = 0x5656a5; continue; // 56569b: jmp 0x5656a5
      case 0x56569d:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 56569d: cmp esi, ebx
        if (!R.zf) { pc = 0x5656a5; continue; } // 56569f: jne 0x5656a5
        pc = 0x5656a1; continue;
      case 0x5656a1:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 5656a1: mov dword ptr [esp + 0x4c], ebx
        pc = 0x5656a5; continue;
      case 0x5656a5:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5656a5: mov eax, dword ptr [esp + 0x1c]
        R.logic(((R.eax >>> 8) & 0xff) & 0x10, 8); // 5656a9: test ah, 0x10
        if (R.zf) { pc = 0x565732; continue; } // 5656ac: je 0x565732
        pc = 0x5656b2; continue;
      case 0x5656b2:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5656b2: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5656b5: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 5656b8: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5656bb: cmp ecx, edx
        if (R.cBE) { pc = 0x565723; continue; } // 5656bd: jbe 0x565723
        pc = 0x5656bf; continue;
      case 0x5656bf:
        R.ecx = (((R.esp + 0x1d08) | 0)) | 0; // 5656bf: lea ecx, [esp + 0x1d08]
        R.edx = (((R.esp + 0x2708) | 0)) | 0; // 5656c6: lea edx, [esp + 0x2708]
        R.push((R.ecx >>> 0)); // 5656cd: push ecx
        R.push((R.edx >>> 0)); // 5656ce: push edx
        R.push((R.ebx >>> 0)); // 5656cf: push ebx
        R.push((R.ebx >>> 0)); // 5656d0: push ebx
        R.push(0x9c3734); // 5656d1: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5656d6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5656db: add esp, 0x14
        R.eax = (((R.esp + 0x1d08) | 0)) | 0; // 5656de: lea eax, [esp + 0x1d08]
        R.ecx = (((R.esp + 0x2708) | 0)) | 0; // 5656e5: lea ecx, [esp + 0x2708]
        R.push(0x8f); // 5656ec: push 0x8f
        R.push((R.eax >>> 0)); // 5656f1: push eax
        R.push((R.ecx >>> 0)); // 5656f2: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5656f3: call 0x90d130
        R.push((R.eax >>> 0)); // 5656f8: push eax
        R.push(0x9870e8); // 5656f9: push 0x9870e8
        R.push(0xae24d0); // 5656fe: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 565703: call 0x944c9f
        R.push((R.ebx >>> 0)); // 565708: push ebx
        R.push(0xae24d0); // 565709: push 0xae24d0
        R.push(0x9870e0); // 56570e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 565713: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 565718: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56571b: mov dword ptr [0xb67a34], ebx
        pc = 0x56573a; continue; // 565721: jmp 0x56573a
      case 0x565723:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 565723: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 565726: mov al, byte ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 565729: mov dword ptr [ebp + 4], ecx
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 56572c: mov byte ptr [esp + 0x15], al
        pc = 0x56573a; continue; // 565730: jmp 0x56573a
      case 0x565732:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 565732: cmp esi, ebx
        if (!R.zf) { pc = 0x56573a; continue; } // 565734: jne 0x56573a
        pc = 0x565736; continue;
      case 0x565736:
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 565736: mov byte ptr [esp + 0x15], bl
        pc = 0x56573a; continue;
      case 0x56573a:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 56573a: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) & 0x2000, 32)) | 0; // 56573e: and eax, 0x2000
        R.m.w32(((R.esp + 0x98) | 0) >>> 0, (R.eax >>> 0)); // 565743: mov dword ptr [esp + 0x98], eax
        if (R.zf) { pc = 0x5657d2; continue; } // 56574a: je 0x5657d2
        pc = 0x565750; continue;
      case 0x565750:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 565750: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 565753: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 565756: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 565759: cmp ecx, edx
        if (R.cBE) { pc = 0x5657c1; continue; } // 56575b: jbe 0x5657c1
        pc = 0x56575d; continue;
      case 0x56575d:
        R.ecx = (((R.esp + 0x1f08) | 0)) | 0; // 56575d: lea ecx, [esp + 0x1f08]
        R.edx = (((R.esp + 0x2508) | 0)) | 0; // 565764: lea edx, [esp + 0x2508]
        R.push((R.ecx >>> 0)); // 56576b: push ecx
        R.push((R.edx >>> 0)); // 56576c: push edx
        R.push((R.ebx >>> 0)); // 56576d: push ebx
        R.push((R.ebx >>> 0)); // 56576e: push ebx
        R.push(0x9c3734); // 56576f: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 565774: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 565779: add esp, 0x14
        R.eax = (((R.esp + 0x1f08) | 0)) | 0; // 56577c: lea eax, [esp + 0x1f08]
        R.ecx = (((R.esp + 0x2508) | 0)) | 0; // 565783: lea ecx, [esp + 0x2508]
        R.push(0x95); // 56578a: push 0x95
        R.push((R.eax >>> 0)); // 56578f: push eax
        R.push((R.ecx >>> 0)); // 565790: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 565791: call 0x90d130
        R.push((R.eax >>> 0)); // 565796: push eax
        R.push(0x9870e8); // 565797: push 0x9870e8
        R.push(0xae24d0); // 56579c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5657a1: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5657a6: push ebx
        R.push(0xae24d0); // 5657a7: push 0xae24d0
        R.push(0x9870e0); // 5657ac: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5657b1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5657b6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5657b9: mov dword ptr [0xb67a34], ebx
        pc = 0x5657da; continue; // 5657bf: jmp 0x5657da
      case 0x5657c1:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5657c1: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5657c4: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5657c8: mov dword ptr [ebp + 4], ecx
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5657cb: mov word ptr [esp + 0x5c], ax
        pc = 0x5657da; continue; // 5657d0: jmp 0x5657da
      case 0x5657d2:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5657d2: cmp esi, ebx
        if (!R.zf) { pc = 0x5657da; continue; } // 5657d4: jne 0x5657da
        pc = 0x5657d6; continue;
      case 0x5657d6:
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 5657d6: mov dword ptr [esp + 0x5c], ebx
        pc = 0x5657da; continue;
      case 0x5657da:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5657da: mov eax, dword ptr [esp + 0x1c]
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5657de: test ah, 0x40
        if (R.zf) { pc = 0x565838; continue; } // 5657e1: je 0x565838
        pc = 0x5657e3; continue;
      case 0x5657e3:
        R.ecx = (((R.esp + 0x46) | 0)) | 0; // 5657e3: lea ecx, [esp + 0x46]
        R.push((R.ecx >>> 0)); // 5657e7: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5657e8: mov ecx, ebp
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 5657ea: call 0x567c80
        R.eax = (((R.m.u16(((R.esp + 0x46) | 0) >>> 0)) << 16 >> 16)) | 0; // 5657ef: movsx eax, word ptr [esp + 0x46]
        R.esi = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5657f4: mov esi, dword ptr [ebp + 4]
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5657f7: mov edi, dword ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 5657fa: mov ecx, eax
        R.esi = (R.add((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 5657fc: add esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 5657fe: mov edx, ecx
        R.edi = (((R.esp + 0x404) | 0)) | 0; // 565800: lea edi, [esp + 0x404]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 565807: shr ecx, 2
        R.str('rep movsd'); // 56580a: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 56580c: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 56580e: and ecx, 3
        R.str('rep movsb'); // 565811: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 565813: mov ecx, dword ptr [ebp + 4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 565816: add eax, ecx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 565818: mov dword ptr [ebp + 4], eax
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 56581b: mov eax, dword ptr [esp + 0x40]
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 56581f: test ah, 4
        if (R.zf) { pc = 0x565843; continue; } // 565822: je 0x565843
        pc = 0x565824; continue;
      case 0x565824:
        R.eax = (((R.esp + 0x404) | 0)) | 0; // 565824: lea eax, [esp + 0x404]
        R.push(0x1); // 56582b: push 1
        R.push((R.eax >>> 0)); // 56582d: push eax
        R.call(0x5680f0, { n: 2, thisEcx: true, calleeClean: false }); // 56582e: call 0x5680f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 565833: add esp, 8
        pc = 0x565843; continue; // 565836: jmp 0x565843
      case 0x565838:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 565838: cmp esi, ebx
        if (!R.zf) { pc = 0x565843; continue; } // 56583a: jne 0x565843
        pc = 0x56583c; continue;
      case 0x56583c:
        R.m.w8(((R.esp + 0x404) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56583c: mov byte ptr [esp + 0x404], bl
        pc = 0x565843; continue;
      case 0x565843:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 565843: mov eax, dword ptr [esp + 0x1c]
        R.logic(((R.eax >>> 8) & 0xff) & 0x80, 8); // 565847: test ah, 0x80
        if (R.zf) { pc = 0x5658da; continue; } // 56584a: je 0x5658da
        pc = 0x565850; continue;
      case 0x565850:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 565850: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 565853: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 565856: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 565859: cmp ecx, edx
        if (R.cBE) { pc = 0x5658c5; continue; } // 56585b: jbe 0x5658c5
        pc = 0x56585d; continue;
      case 0x56585d:
        R.ecx = (((R.esp + 0x2108) | 0)) | 0; // 56585d: lea ecx, [esp + 0x2108]
        R.edx = (((R.esp + 0x2908) | 0)) | 0; // 565864: lea edx, [esp + 0x2908]
        R.push((R.ecx >>> 0)); // 56586b: push ecx
        R.push((R.edx >>> 0)); // 56586c: push edx
        R.push((R.ebx >>> 0)); // 56586d: push ebx
        R.push((R.ebx >>> 0)); // 56586e: push ebx
        R.push(0x9c3734); // 56586f: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 565874: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 565879: add esp, 0x14
        R.eax = (((R.esp + 0x2108) | 0)) | 0; // 56587c: lea eax, [esp + 0x2108]
        R.ecx = (((R.esp + 0x2908) | 0)) | 0; // 565883: lea ecx, [esp + 0x2908]
        R.push(0x90); // 56588a: push 0x90
        R.push((R.eax >>> 0)); // 56588f: push eax
        R.push((R.ecx >>> 0)); // 565890: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 565891: call 0x90d130
        R.push((R.eax >>> 0)); // 565896: push eax
        R.push(0x9870e8); // 565897: push 0x9870e8
        R.push(0xae24d0); // 56589c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5658a1: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5658a6: push ebx
        R.push(0xae24d0); // 5658a7: push 0xae24d0
        R.push(0x9870e0); // 5658ac: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5658b1: call 0x5e8290
        R.esi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5658b6: mov esi, dword ptr [esp + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5658ba: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5658bd: mov dword ptr [0xb67a34], ebx
        pc = 0x5658e6; continue; // 5658c3: jmp 0x5658e6
      case 0x5658c5:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5658c5: mov edx, dword ptr [ebp]
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5658c8: mov esi, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5658cc: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5658d0: mov dword ptr [ebp + 4], ecx
        R.m.w16(((R.esp + 0x6c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5658d3: mov word ptr [esp + 0x6c], ax
        pc = 0x5658e6; continue; // 5658d8: jmp 0x5658e6
      case 0x5658da:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5658da: mov esi, dword ptr [esp + 0x20]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5658de: cmp esi, ebx
        if (!R.zf) { pc = 0x5658e6; continue; } // 5658e0: jne 0x5658e6
        pc = 0x5658e2; continue;
      case 0x5658e2:
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ebx >>> 0)); // 5658e2: mov dword ptr [esp + 0x6c], ebx
        pc = 0x5658e6; continue;
      case 0x5658e6:
        R.logic(R.m.u32(((R.esp + 0x1c) | 0) >>> 0) & 0x10000, 32); // 5658e6: test dword ptr [esp + 0x1c], 0x10000
        if (R.zf) { pc = 0x565974; continue; } // 5658ee: je 0x565974
        pc = 0x5658f4; continue;
      case 0x5658f4:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5658f4: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5658f7: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 5658fa: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5658fd: cmp ecx, edx
        if (R.cBE) { pc = 0x565965; continue; } // 5658ff: jbe 0x565965
        pc = 0x565901; continue;
      case 0x565901:
        R.ecx = (((R.esp + 0x2308) | 0)) | 0; // 565901: lea ecx, [esp + 0x2308]
        R.edx = (((R.esp + 0x1c08) | 0)) | 0; // 565908: lea edx, [esp + 0x1c08]
        R.push((R.ecx >>> 0)); // 56590f: push ecx
        R.push((R.edx >>> 0)); // 565910: push edx
        R.push((R.ebx >>> 0)); // 565911: push ebx
        R.push((R.ebx >>> 0)); // 565912: push ebx
        R.push(0x9c3734); // 565913: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 565918: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56591d: add esp, 0x14
        R.eax = (((R.esp + 0x2308) | 0)) | 0; // 565920: lea eax, [esp + 0x2308]
        R.ecx = (((R.esp + 0x1c08) | 0)) | 0; // 565927: lea ecx, [esp + 0x1c08]
        R.push(0x92); // 56592e: push 0x92
        R.push((R.eax >>> 0)); // 565933: push eax
        R.push((R.ecx >>> 0)); // 565934: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 565935: call 0x90d130
        R.push((R.eax >>> 0)); // 56593a: push eax
        R.push(0x9870e8); // 56593b: push 0x9870e8
        R.push(0xae24d0); // 565940: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 565945: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56594a: push ebx
        R.push(0xae24d0); // 56594b: push 0xae24d0
        R.push(0x9870e0); // 565950: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 565955: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56595a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56595d: mov dword ptr [0xb67a34], ebx
        pc = 0x56597c; continue; // 565963: jmp 0x56597c
      case 0x565965:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 565965: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 565968: mov eax, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56596b: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 56596e: mov dword ptr [esp + 0x58], eax
        pc = 0x56597c; continue; // 565972: jmp 0x56597c
      case 0x565974:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 565974: cmp esi, ebx
        if (!R.zf) { pc = 0x56597c; continue; } // 565976: jne 0x56597c
        pc = 0x565978; continue;
      case 0x565978:
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ebx >>> 0)); // 565978: mov dword ptr [esp + 0x58], ebx
        pc = 0x56597c; continue;
      case 0x56597c:
        R.logic(R.m.u32(((R.esp + 0x1c) | 0) >>> 0) & 0x20000, 32); // 56597c: test dword ptr [esp + 0x1c], 0x20000
        if (R.zf) { pc = 0x565a0a; continue; } // 565984: je 0x565a0a
        pc = 0x56598a; continue;
      case 0x56598a:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56598a: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 56598d: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 565990: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 565993: cmp ecx, edx
        if (R.cBE) { pc = 0x5659fb; continue; } // 565995: jbe 0x5659fb
        pc = 0x565997; continue;
      case 0x565997:
        R.ecx = (((R.esp + 0x1e08) | 0)) | 0; // 565997: lea ecx, [esp + 0x1e08]
        R.edx = (((R.esp + 0x2008) | 0)) | 0; // 56599e: lea edx, [esp + 0x2008]
        R.push((R.ecx >>> 0)); // 5659a5: push ecx
        R.push((R.edx >>> 0)); // 5659a6: push edx
        R.push((R.ebx >>> 0)); // 5659a7: push ebx
        R.push((R.ebx >>> 0)); // 5659a8: push ebx
        R.push(0x9c3734); // 5659a9: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5659ae: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5659b3: add esp, 0x14
        R.eax = (((R.esp + 0x1e08) | 0)) | 0; // 5659b6: lea eax, [esp + 0x1e08]
        R.ecx = (((R.esp + 0x2008) | 0)) | 0; // 5659bd: lea ecx, [esp + 0x2008]
        R.push(0x93); // 5659c4: push 0x93
        R.push((R.eax >>> 0)); // 5659c9: push eax
        R.push((R.ecx >>> 0)); // 5659ca: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5659cb: call 0x90d130
        R.push((R.eax >>> 0)); // 5659d0: push eax
        R.push(0x9870e8); // 5659d1: push 0x9870e8
        R.push(0xae24d0); // 5659d6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5659db: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5659e0: push ebx
        R.push(0xae24d0); // 5659e1: push 0xae24d0
        R.push(0x9870e0); // 5659e6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5659eb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5659f0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5659f3: mov dword ptr [0xb67a34], ebx
        pc = 0x565a12; continue; // 5659f9: jmp 0x565a12
      case 0x5659fb:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5659fb: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 5659fe: mov eax, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 565a01: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 565a04: mov dword ptr [esp + 0x54], eax
        pc = 0x565a12; continue; // 565a08: jmp 0x565a12
      case 0x565a0a:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 565a0a: cmp esi, ebx
        if (!R.zf) { pc = 0x565a12; continue; } // 565a0c: jne 0x565a12
        pc = 0x565a0e; continue;
      case 0x565a0e:
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ebx >>> 0)); // 565a0e: mov dword ptr [esp + 0x54], ebx
        pc = 0x565a12; continue;
      case 0x565a12:
        R.logic(R.m.u32(((R.esp + 0x1c) | 0) >>> 0) & 0x40000, 32); // 565a12: test dword ptr [esp + 0x1c], 0x40000
        if (R.zf) { pc = 0x565aa2; continue; } // 565a1a: je 0x565aa2
        pc = 0x565a20; continue;
      case 0x565a20:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 565a20: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 565a23: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 565a26: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 565a29: cmp ecx, edx
        if (R.cBE) { pc = 0x565a91; continue; } // 565a2b: jbe 0x565a91
        pc = 0x565a2d; continue;
      case 0x565a2d:
        R.ecx = (((R.esp + 0x2208) | 0)) | 0; // 565a2d: lea ecx, [esp + 0x2208]
        R.edx = (((R.esp + 0x2408) | 0)) | 0; // 565a34: lea edx, [esp + 0x2408]
        R.push((R.ecx >>> 0)); // 565a3b: push ecx
        R.push((R.edx >>> 0)); // 565a3c: push edx
        R.push((R.ebx >>> 0)); // 565a3d: push ebx
        R.push((R.ebx >>> 0)); // 565a3e: push ebx
        R.push(0x9c3734); // 565a3f: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 565a44: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 565a49: add esp, 0x14
        R.eax = (((R.esp + 0x2208) | 0)) | 0; // 565a4c: lea eax, [esp + 0x2208]
        R.ecx = (((R.esp + 0x2408) | 0)) | 0; // 565a53: lea ecx, [esp + 0x2408]
        R.push(0x90); // 565a5a: push 0x90
        R.push((R.eax >>> 0)); // 565a5f: push eax
        R.push((R.ecx >>> 0)); // 565a60: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 565a61: call 0x90d130
        R.push((R.eax >>> 0)); // 565a66: push eax
        R.push(0x9870e8); // 565a67: push 0x9870e8
        R.push(0xae24d0); // 565a6c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 565a71: call 0x944c9f
        R.push((R.ebx >>> 0)); // 565a76: push ebx
        R.push(0xae24d0); // 565a77: push 0xae24d0
        R.push(0x9870e0); // 565a7c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 565a81: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 565a86: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 565a89: mov dword ptr [0xb67a34], ebx
        pc = 0x565aaa; continue; // 565a8f: jmp 0x565aaa
      case 0x565a91:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 565a91: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 565a94: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 565a98: mov dword ptr [ebp + 4], ecx
        R.m.w16(((R.esp + 0x50) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 565a9b: mov word ptr [esp + 0x50], ax
        pc = 0x565aaa; continue; // 565aa0: jmp 0x565aaa
      case 0x565aa2:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 565aa2: cmp esi, ebx
        if (!R.zf) { pc = 0x565aaa; continue; } // 565aa4: jne 0x565aaa
        pc = 0x565aa6; continue;
      case 0x565aa6:
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebx >>> 0)); // 565aa6: mov dword ptr [esp + 0x50], ebx
        pc = 0x565aaa; continue;
      case 0x565aaa:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 565aaa: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) & 0x80000, 32)) | 0; // 565aae: and eax, 0x80000
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 565ab3: mov dword ptr [esp + 0x20], eax
        if (R.zf) { pc = 0x565ba2; continue; } // 565ab7: je 0x565ba2
        pc = 0x565abd; continue;
      case 0x565abd:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 565abd: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 565ac0: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 565ac3: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 565ac6: cmp ecx, edx
        if (R.cBE) { pc = 0x565b2e; continue; } // 565ac8: jbe 0x565b2e
        pc = 0x565aca; continue;
      case 0x565aca:
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 565aca: lea ecx, [esp + 0x1c4]
        R.edx = (((R.esp + 0xc4) | 0)) | 0; // 565ad1: lea edx, [esp + 0xc4]
        R.push((R.ecx >>> 0)); // 565ad8: push ecx
        R.push((R.edx >>> 0)); // 565ad9: push edx
        R.push((R.ebx >>> 0)); // 565ada: push ebx
        R.push((R.ebx >>> 0)); // 565adb: push ebx
        R.push(0x9c3734); // 565adc: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 565ae1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 565ae6: add esp, 0x14
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 565ae9: lea eax, [esp + 0x1c4]
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 565af0: lea ecx, [esp + 0xc4]
        R.push(0x90); // 565af7: push 0x90
        R.push((R.eax >>> 0)); // 565afc: push eax
        R.push((R.ecx >>> 0)); // 565afd: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 565afe: call 0x90d130
        R.push((R.eax >>> 0)); // 565b03: push eax
        R.push(0x9870e8); // 565b04: push 0x9870e8
        R.push(0xae24d0); // 565b09: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 565b0e: call 0x944c9f
        R.push((R.ebx >>> 0)); // 565b13: push ebx
        R.push(0xae24d0); // 565b14: push 0xae24d0
        R.push(0x9870e0); // 565b19: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 565b1e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 565b23: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 565b26: mov dword ptr [0xb67a34], ebx
        pc = 0x565b3d; continue; // 565b2c: jmp 0x565b3d
      case 0x565b2e:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 565b2e: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 565b31: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 565b35: mov dword ptr [ebp + 4], ecx
        R.m.w16(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 565b38: mov word ptr [esp + 0x18], ax
        pc = 0x565b3d; continue;
      case 0x565b3d:
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 565b3d: movsx ecx, word ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 565b42: mov esi, dword ptr [esp + 0x10]
        R.eax = ((R.ecx >>> 0)) | 0; // 565b46: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 565b48: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 565b4b: add eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 565b4d: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.esi + R.ecx * 4 + 0xba96a) | 0) >>> 0)) | 0; // 565b50: mov edx, dword ptr [esi + ecx*4 + 0xba96a]
        R.eax = (((R.esi + R.ecx * 4) | 0)) | 0; // 565b57: lea eax, [esi + ecx*4]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 565b5a: mov dword ptr [esp + 0x40], edx
        R.ecx = (R.m.u32(((R.eax + 0xba996) | 0) >>> 0)) | 0; // 565b5e: mov ecx, dword ptr [eax + 0xba996]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 565b64: mov dword ptr [esp + 0x34], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0xba9d0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 565b68: mov dx, word ptr [eax + 0xba9d0]
        R.m.w16(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 565b6f: mov word ptr [esp + 0x24], dx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xba9d2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 565b74: mov cx, word ptr [eax + 0xba9d2]
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 565b7b: mov word ptr [esp + 0x60], cx
        R.edx = (R.m.u32(((R.eax + 0xba99a) | 0) >>> 0)) | 0; // 565b80: mov edx, dword ptr [eax + 0xba99a]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 565b86: mov dword ptr [esp + 0x4c], edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xba9d4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 565b8a: mov cl, byte ptr [eax + 0xba9d4]
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 565b90: mov byte ptr [esp + 0x15], cl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0xba9d6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 565b94: mov dx, word ptr [eax + 0xba9d6]
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 565b9b: mov word ptr [esp + 0x5c], dx
        pc = 0x565ba6; continue; // 565ba0: jmp 0x565ba6
      case 0x565ba2:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 565ba2: mov esi, dword ptr [esp + 0x10]
        pc = 0x565ba6; continue;
      case 0x565ba6:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 565ba6: mov eax, dword ptr [esp + 0x50]
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 565baa: mov ecx, dword ptr [esp + 0x54]
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 565bae: mov edx, dword ptr [esp + 0x58]
        R.push((R.eax >>> 0)); // 565bb2: push eax
        R.eax = (((R.m.u16(((R.esp + 0x70) | 0) >>> 0)) << 16 >> 16)) | 0; // 565bb3: movsx eax, word ptr [esp + 0x70]
        R.push((R.ecx >>> 0)); // 565bb8: push ecx
        R.push((R.edx >>> 0)); // 565bb9: push edx
        R.edx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 565bba: mov edx, dword ptr [esp + 0x68]
        R.push((R.eax >>> 0)); // 565bbe: push eax
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esp + 0x25) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 565bbf: movsx ax, byte ptr [esp + 0x25]
        R.ecx = (((R.esp + 0x414) | 0)) | 0; // 565bc5: lea ecx, [esp + 0x414]
        R.push((R.ecx >>> 0)); // 565bcc: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 565bcd: mov ecx, dword ptr [esp + 0x60]
        R.push((R.edx >>> 0)); // 565bd1: push edx
        R.edx = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 565bd2: mov edx, dword ptr [esp + 0x78]
        R.push((R.eax >>> 0)); // 565bd6: push eax
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 565bd7: mov eax, dword ptr [esp + 0x40]
        R.push((R.ecx >>> 0)); // 565bdb: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 565bdc: mov ecx, dword ptr [esp + 0x54]
        R.push((R.edx >>> 0)); // 565be0: push edx
        R.push((R.eax >>> 0)); // 565be1: push eax
        R.edx = (((R.m.u16(((R.esp + 0x8c) | 0) >>> 0)) << 16 >> 16)) | 0; // 565be2: movsx edx, word ptr [esp + 0x8c]
        R.eax = (((R.m.u8(((R.esp + 0x3f) | 0) >>> 0)) << 24 >> 24)) | 0; // 565bea: movsx eax, byte ptr [esp + 0x3f]
        R.push((R.ecx >>> 0)); // 565bef: push ecx
        R.push((R.edx >>> 0)); // 565bf0: push edx
        R.ecx = (((R.m.u16(((R.esp + 0x5c) | 0) >>> 0)) << 16 >> 16)) | 0; // 565bf1: movsx ecx, word ptr [esp + 0x5c]
        R.edx = (((R.m.u16(((R.esp + 0x68) | 0) >>> 0)) << 16 >> 16)) | 0; // 565bf6: movsx edx, word ptr [esp + 0x68]
        R.push((R.eax >>> 0)); // 565bfb: push eax
        R.push((R.ecx >>> 0)); // 565bfc: push ecx
        R.eax = (((R.m.u16(((R.esp + 0x68) | 0) >>> 0)) << 16 >> 16)) | 0; // 565bfd: movsx eax, word ptr [esp + 0x68]
        R.ecx = (((R.m.u16(((R.esp + 0x60) | 0) >>> 0)) << 16 >> 16)) | 0; // 565c02: movsx ecx, word ptr [esp + 0x60]
        R.push((R.edx >>> 0)); // 565c07: push edx
        R.edx = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 565c08: mov edx, dword ptr [esp + 0x7c]
        R.push((R.eax >>> 0)); // 565c0c: push eax
        R.push((R.ecx >>> 0)); // 565c0d: push ecx
        R.push((R.edx >>> 0)); // 565c0e: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 565c0f: mov ecx, esi
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 565c11: call 0x55f990
        R.edi = ((R.eax >>> 0)) | 0; // 565c16: mov edi, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 565c18: mov eax, dword ptr [esp + 0x20]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 565c1c: cmp eax, ebx
        if (!R.zf) { pc = 0x565cab; continue; } // 565c1e: jne 0x565cab
        pc = 0x565c24; continue;
      case 0x565c24:
        R.sub(R.m.u32(((R.esp + 0x70) | 0) >>> 0), (R.ebx >>> 0), 32); // 565c24: cmp dword ptr [esp + 0x70], ebx
        if (R.zf) { pc = 0x565c4c; continue; } // 565c28: je 0x565c4c
        pc = 0x565c2a; continue;
      case 0x565c2a:
        R.eax = (R.m.u32(((R.esi + 0x12f559) | 0) >>> 0)) | 0; // 565c2a: mov eax, dword ptr [esi + 0x12f559]
        R.push(0x1); // 565c30: push 1
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 565c32: movsx ecx, di
        R.push((R.eax >>> 0)); // 565c35: push eax
        R.eax = ((R.ecx >>> 0)) | 0; // 565c36: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 565c38: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 565c3b: add eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 565c3d: lea ecx, [eax + eax*2]
        R.ecx = (((R.esi + R.ecx * 4 + 0xba95e) | 0)) | 0; // 565c40: lea ecx, [esi + ecx*4 + 0xba95e]
        R.call(0x5eef80, { n: 2, thisEcx: true, calleeClean: true }); // 565c47: call 0x5eef80
        pc = 0x565c4c; continue;
      case 0x565c4c:
        R.sub(R.m.u32(((R.esp + 0x20) | 0) >>> 0), (R.ebx >>> 0), 32); // 565c4c: cmp dword ptr [esp + 0x20], ebx
        if (!R.zf) { pc = 0x565cab; continue; } // 565c50: jne 0x565cab
        pc = 0x565c52; continue;
      case 0x565c52:
        R.sub(R.m.u32(((R.esp + 0x7c) | 0) >>> 0), (R.ebx >>> 0), 32); // 565c52: cmp dword ptr [esp + 0x7c], ebx
        if (R.zf) { pc = 0x565c7a; continue; } // 565c56: je 0x565c7a
        pc = 0x565c58; continue;
      case 0x565c58:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 565c58: movsx ecx, di
        R.edx = (R.m.u32(((R.esi + 0x12f559) | 0) >>> 0)) | 0; // 565c5b: mov edx, dword ptr [esi + 0x12f559]
        R.eax = ((R.ecx >>> 0)) | 0; // 565c61: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 565c63: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 565c66: add eax, ecx
        R.push(0x2); // 565c68: push 2
        R.push((R.edx >>> 0)); // 565c6a: push edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 565c6b: lea eax, [eax + eax*2]
        R.ecx = (((R.esi + R.eax * 4 + 0xba95e) | 0)) | 0; // 565c6e: lea ecx, [esi + eax*4 + 0xba95e]
        R.call(0x5eef80, { n: 2, thisEcx: true, calleeClean: true }); // 565c75: call 0x5eef80
        pc = 0x565c7a; continue;
      case 0x565c7a:
        R.sub(R.m.u32(((R.esp + 0x20) | 0) >>> 0), (R.ebx >>> 0), 32); // 565c7a: cmp dword ptr [esp + 0x20], ebx
        if (!R.zf) { pc = 0x565cab; continue; } // 565c7e: jne 0x565cab
        pc = 0x565c80; continue;
      case 0x565c80:
        R.sub(R.m.u32(((R.esp + 0x98) | 0) >>> 0), (R.ebx >>> 0), 32); // 565c80: cmp dword ptr [esp + 0x98], ebx
        if (R.zf) { pc = 0x565cab; continue; } // 565c87: je 0x565cab
        pc = 0x565c89; continue;
      case 0x565c89:
        R.ecx = (R.m.u32(((R.esi + 0x12f559) | 0) >>> 0)) | 0; // 565c89: mov ecx, dword ptr [esi + 0x12f559]
        R.push(0x4); // 565c8f: push 4
        R.push((R.ecx >>> 0)); // 565c91: push ecx
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 565c92: movsx ecx, di
        R.eax = ((R.ecx >>> 0)) | 0; // 565c95: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 565c97: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 565c9a: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 565c9c: lea edx, [eax + eax*2]
        R.ecx = (((R.esi + R.edx * 4 + 0xba95e) | 0)) | 0; // 565c9f: lea ecx, [esi + edx*4 + 0xba95e]
        R.call(0x5eef80, { n: 2, thisEcx: true, calleeClean: true }); // 565ca6: call 0x5eef80
        pc = 0x565cab; continue;
      case 0x565cab:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 565cab: movsx ecx, di
        R.eax = ((R.ecx >>> 0)) | 0; // 565cae: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 565cb0: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 565cb3: add eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 565cb5: lea eax, [eax + eax*2]
        R.eax = (((R.esi + R.eax * 4) | 0)) | 0; // 565cb8: lea eax, [esi + eax*4]
        R.m.w32(((R.eax + 0xba9b2) | 0) >>> 0, (R.ebx >>> 0)); // 565cbb: mov dword ptr [eax + 0xba9b2], ebx
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 565cc1: mov ecx, dword ptr [esp + 0x48]
        R.m.w32(((R.eax + 0xba9b6) | 0) >>> 0, (R.ecx >>> 0)); // 565cc5: mov dword ptr [eax + 0xba9b6], ecx
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 565ccb: mov eax, dword ptr [esp + 0x74]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 565ccf: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x12f539) | 0) >>> 0), 16); // 565cd0: cmp ax, word ptr [esi + 0x12f539]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 565cd7: mov dword ptr [esp + 0x74], eax
        if (R.cL) { pc = 0x564dc8; continue; } // 565cdb: jl 0x564dc8
        pc = 0x565ce1; continue;
      case 0x565ce1:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 565ce1: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xae2918) | 0) >>> 0)) | 0; // 565ce5: mov ecx, dword ptr [0xae2918]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x12e9a0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 565ceb: mov ax, word ptr [edx + 0x12e9a0]
        R.esi = (((R.edx + 0xba95e) | 0)) | 0; // 565cf2: lea esi, [edx + 0xba95e]
        R.m.w16(((R.ecx + 0x74040) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 565cf8: mov word ptr [ecx + 0x74040], ax
        R.edi = (R.m.u32(((0xae2918) | 0) >>> 0)) | 0; // 565cff: mov edi, dword ptr [0xae2918]
        R.ecx = (((R.m.u16(((R.edx + 0x12e9a0) | 0) >>> 0)) << 16 >> 16)) | 0; // 565d05: movsx ecx, word ptr [edx + 0x12e9a0]
        R.eax = ((R.ecx >>> 0)) | 0; // 565d0c: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 565d0e: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 565d11: add eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 565d13: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 565d16: shl ecx, 2
        R.eax = ((R.ecx >>> 0)) | 0; // 565d19: mov eax, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 565d1b: shr ecx, 2
        R.str('rep movsd'); // 565d1e: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 565d20: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 565d22: and ecx, 3
        R.str('rep movsb'); // 565d25: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.sub(R.m.u32(((R.edx + 0x12f505) | 0) >>> 0), (R.ebx >>> 0), 32); // 565d27: cmp dword ptr [edx + 0x12f505], ebx
        if (R.zf) { pc = 0x565d59; continue; } // 565d2d: je 0x565d59
        pc = 0x565d2f; continue;
      case 0x565d2f:
        R.ecx = (R.m.u32(((R.esp + 0x2b10) | 0) >>> 0)) | 0; // 565d2f: mov ecx, dword ptr [esp + 0x2b10]
        R.eax = (R.m.u32(((R.esp + 0x2b0c) | 0) >>> 0)) | 0; // 565d36: mov eax, dword ptr [esp + 0x2b0c]
        R.push(0x3); // 565d3d: push 3
        R.push((R.ecx >>> 0)); // 565d3f: push ecx
        R.push((R.eax >>> 0)); // 565d40: push eax
        R.ecx = ((R.edx >>> 0)) | 0; // 565d41: mov ecx, edx
        R.call(0x568290, { n: 3, thisEcx: false, calleeClean: true }); // 565d43: call 0x568290
        R.edi = (R.pop()) | 0; // 565d48: pop edi
        R.esi = (R.pop()) | 0; // 565d49: pop esi
        R.ebp = (R.pop()) | 0; // 565d4a: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 565d4b: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 565d4f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 565d50: add esp, 0x2af8
        return R.ret(3); // 565d56: ret 0xc
      case 0x565d59:
        R.eax = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 565d59: mov eax, dword ptr [0xae2900]
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.ebx >>> 0)); // 565d5e: mov dword ptr [0xae28fc], ebx
        R.sub((R.eax >>> 0), 0x1, 32); // 565d64: cmp eax, 1
        if (!R.cf) { pc = 0x565dcd; continue; } // 565d67: jae 0x565dcd
        pc = 0x565d69; continue;
      case 0x565d69:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 565d69: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 565d70: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 565d77: push ecx
        R.push((R.edx >>> 0)); // 565d78: push edx
        R.push((R.ebx >>> 0)); // 565d79: push ebx
        R.push((R.ebx >>> 0)); // 565d7a: push ebx
        R.push(0x9c3734); // 565d7b: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 565d80: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 565d85: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 565d88: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 565d8f: lea ecx, [esp + 0x1c4]
        R.push(0x85); // 565d96: push 0x85
        R.push((R.eax >>> 0)); // 565d9b: push eax
        R.push((R.ecx >>> 0)); // 565d9c: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 565d9d: call 0x90d130
        R.push((R.eax >>> 0)); // 565da2: push eax
        R.push(0x9870e8); // 565da3: push 0x9870e8
        R.push(0xae24d0); // 565da8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 565dad: call 0x944c9f
        R.push((R.ebx >>> 0)); // 565db2: push ebx
        R.push(0xae24d0); // 565db3: push 0xae24d0
        R.push(0x9870e0); // 565db8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 565dbd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 565dc2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 565dc5: mov dword ptr [0xb67a34], ebx
        pc = 0x565de1; continue; // 565dcb: jmp 0x565de1
      case 0x565dcd:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 565dcd: mov edx, dword ptr [0xae28f8]
        R.m.w8(((R.edx) | 0) >>> 0, 0x5); // 565dd3: mov byte ptr [edx], 5
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 565dd6: mov eax, dword ptr [0xae28fc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 565ddb: inc eax
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 565ddc: mov dword ptr [0xae28fc], eax
        pc = 0x565de1; continue;
      case 0x565de1:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 565de1: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 565de6: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 565dec: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 565def: cmp ecx, edx
        if (R.cBE) { pc = 0x565e66; continue; } // 565df1: jbe 0x565e66
        pc = 0x565df3; continue;
      case 0x565df3:
        R.edx = (((R.esp + 0xc4) | 0)) | 0; // 565df3: lea edx, [esp + 0xc4]
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 565dfa: lea eax, [esp + 0x1c4]
        R.push((R.edx >>> 0)); // 565e01: push edx
        R.push((R.eax >>> 0)); // 565e02: push eax
        R.push((R.ebx >>> 0)); // 565e03: push ebx
        R.push((R.ebx >>> 0)); // 565e04: push ebx
        R.push(0x9c3734); // 565e05: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 565e0a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 565e0f: add esp, 0x14
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 565e12: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 565e19: lea edx, [esp + 0x1c4]
        R.push(0x85); // 565e20: push 0x85
        R.push((R.ecx >>> 0)); // 565e25: push ecx
        pc = 0x565e26; continue;
      case 0x565e26:
        R.push((R.edx >>> 0)); // 565e26: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 565e27: call 0x90d130
        R.push((R.eax >>> 0)); // 565e2c: push eax
        R.push(0x9870e8); // 565e2d: push 0x9870e8
        R.push(0xae24d0); // 565e32: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 565e37: call 0x944c9f
        R.push((R.ebx >>> 0)); // 565e3c: push ebx
        R.push(0xae24d0); // 565e3d: push 0xae24d0
        R.push(0x9870e0); // 565e42: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 565e47: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 565e4c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 565e4f: mov dword ptr [0xb67a34], ebx
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 565e55: or ax, 0xffff
        R.edi = (R.pop()) | 0; // 565e59: pop edi
        R.esi = (R.pop()) | 0; // 565e5a: pop esi
        R.ebp = (R.pop()) | 0; // 565e5b: pop ebp
        R.ebx = (R.pop()) | 0; // 565e5c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 565e5d: add esp, 0x2af8
        return R.ret(3); // 565e63: ret 0xc
      case 0x565e66:
        R.ecx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 565e66: mov ecx, dword ptr [0xae28f8]
        R.edi = (R.pop()) | 0; // 565e6c: pop edi
        R.esi = (R.pop()) | 0; // 565e6d: pop esi
        R.ebp = (R.pop()) | 0; // 565e6e: pop ebp
        R.m.w8(((R.eax + R.ecx) | 0) >>> 0, 0x1); // 565e6f: mov byte ptr [eax + ecx], 1
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 565e73: mov eax, dword ptr [0xae28fc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 565e78: inc eax
        R.ebx = (R.pop()) | 0; // 565e79: pop ebx
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 565e7a: mov dword ptr [0xae28fc], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 565e7f: or ax, 0xffff
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 565e83: add esp, 0x2af8
        return R.ret(3); // 565e89: ret 0xc
      case 0x565e8c:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 565e8c: mov edx, dword ptr [esp + 0x10]
        R.sub(R.m.u32(((R.edx + 0x12f555) | 0) >>> 0), (R.ebx >>> 0), 32); // 565e90: cmp dword ptr [edx + 0x12f555], ebx
        if (!R.zf) { pc = 0x567a0a; continue; } // 565e96: jne 0x567a0a
        pc = 0x565e9c; continue;
      case 0x565e9c:
        R.push(0xffffffff); // 565e9c: push -1
        R.ecx = ((R.edx >>> 0)) | 0; // 565e9e: mov ecx, edx
        R.push(0xffffffff); // 565ea0: push -1
        R.push(0xffffffff); // 565ea2: push -1
        R.push(0xffffffff); // 565ea4: push -1
        R.m.w32(((R.ecx + 0x12f551) | 0) >>> 0, 0x1); // 565ea6: mov dword ptr [ecx + 0x12f551], 1
        R.call(0x55f300, { n: 4, thisEcx: true, calleeClean: true }); // 565eb0: call 0x55f300
        R.edi = (R.pop()) | 0; // 565eb5: pop edi
        R.esi = (R.pop()) | 0; // 565eb6: pop esi
        R.ebp = (R.pop()) | 0; // 565eb7: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 565eb8: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 565ebc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 565ebd: add esp, 0x2af8
        return R.ret(3); // 565ec3: ret 0xc
      case 0x565ec6:
        R.edi = (R.pop()) | 0; // 565ec6: pop edi
        R.esi = (R.pop()) | 0; // 565ec7: pop esi
        R.ebp = (R.pop()) | 0; // 565ec8: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0xfffe) & 0xffff) << 0)) | 0; // 565ec9: mov ax, 0xfffe
        R.ebx = (R.pop()) | 0; // 565ecd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 565ece: add esp, 0x2af8
        return R.ret(3); // 565ed4: ret 0xc
      case 0x565ed7:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 565ed7: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 565eda: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 565edd: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 565ee0: cmp ecx, edx
        if (R.cBE) { pc = 0x565f48; continue; } // 565ee2: jbe 0x565f48
        pc = 0x565ee4; continue;
      case 0x565ee4:
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 565ee4: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 565eeb: lea ecx, [esp + 0x1c4]
        R.push((R.eax >>> 0)); // 565ef2: push eax
        R.push((R.ecx >>> 0)); // 565ef3: push ecx
        R.push((R.ebx >>> 0)); // 565ef4: push ebx
        R.push((R.ebx >>> 0)); // 565ef5: push ebx
        R.push(0x9c3734); // 565ef6: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 565efb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 565f00: add esp, 0x14
        R.edx = (((R.esp + 0xc4) | 0)) | 0; // 565f03: lea edx, [esp + 0xc4]
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 565f0a: lea eax, [esp + 0x1c4]
        R.push(0x8f); // 565f11: push 0x8f
        R.push((R.edx >>> 0)); // 565f16: push edx
        R.push((R.eax >>> 0)); // 565f17: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 565f18: call 0x90d130
        R.push((R.eax >>> 0)); // 565f1d: push eax
        R.push(0x9870e8); // 565f1e: push 0x9870e8
        R.push(0xae24d0); // 565f23: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 565f28: call 0x944c9f
        R.push((R.ebx >>> 0)); // 565f2d: push ebx
        R.push(0xae24d0); // 565f2e: push 0xae24d0
        R.push(0x9870e0); // 565f33: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 565f38: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 565f3d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 565f40: mov dword ptr [0xb67a34], ebx
        pc = 0x565f55; continue; // 565f46: jmp 0x565f55
      case 0x565f48:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 565f48: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 565f4b: mov al, byte ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 565f4e: mov dword ptr [ebp + 4], ecx
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 565f51: mov byte ptr [esp + 0x20], al
        pc = 0x565f55; continue;
      case 0x565f55:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 565f55: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x2b10) | 0) >>> 0)) | 0; // 565f59: mov edx, dword ptr [esp + 0x2b10]
        R.eax = (R.m.u32(((R.esp + 0x2b0c) | 0) >>> 0)) | 0; // 565f60: mov eax, dword ptr [esp + 0x2b0c]
        R.push((R.ecx >>> 0)); // 565f67: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 565f68: mov ecx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 565f6c: push edx
        R.push((R.eax >>> 0)); // 565f6d: push eax
        R.call(0x562370, { n: 3, thisEcx: false, calleeClean: true }); // 565f6e: call 0x562370
        R.edi = (R.pop()) | 0; // 565f73: pop edi
        R.esi = (R.pop()) | 0; // 565f74: pop esi
        R.ebp = (R.pop()) | 0; // 565f75: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 565f76: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 565f7a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 565f7b: add esp, 0x2af8
        return R.ret(3); // 565f81: ret 0xc
      case 0x565f84:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 565f84: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 565f87: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 565f8a: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 565f8d: cmp ecx, edx
        if (R.cBE) { pc = 0x565ff5; continue; } // 565f8f: jbe 0x565ff5
        pc = 0x565f91; continue;
      case 0x565f91:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 565f91: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 565f98: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 565f9f: push ecx
        R.push((R.edx >>> 0)); // 565fa0: push edx
        R.push((R.ebx >>> 0)); // 565fa1: push ebx
        R.push((R.ebx >>> 0)); // 565fa2: push ebx
        R.push(0x9c3734); // 565fa3: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 565fa8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 565fad: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 565fb0: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 565fb7: lea ecx, [esp + 0x1c4]
        R.push(0x90); // 565fbe: push 0x90
        R.push((R.eax >>> 0)); // 565fc3: push eax
        R.push((R.ecx >>> 0)); // 565fc4: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 565fc5: call 0x90d130
        R.push((R.eax >>> 0)); // 565fca: push eax
        R.push(0x9870e8); // 565fcb: push 0x9870e8
        R.push(0xae24d0); // 565fd0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 565fd5: call 0x944c9f
        R.push((R.ebx >>> 0)); // 565fda: push ebx
        R.push(0xae24d0); // 565fdb: push 0xae24d0
        R.push(0x9870e0); // 565fe0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 565fe5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 565fea: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 565fed: mov dword ptr [0xb67a34], ebx
        pc = 0x566004; continue; // 565ff3: jmp 0x566004
      case 0x565ff5:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 565ff5: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 565ff8: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 565ffc: mov dword ptr [ebp + 4], ecx
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 565fff: mov word ptr [esp + 0x20], ax
        pc = 0x566004; continue;
      case 0x566004:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566004: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566007: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 56600a: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56600d: cmp ecx, edx
        if (R.cBE) { pc = 0x566075; continue; } // 56600f: jbe 0x566075
        pc = 0x566011; continue;
      case 0x566011:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 566011: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 566018: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 56601f: push ecx
        R.push((R.edx >>> 0)); // 566020: push edx
        R.push((R.ebx >>> 0)); // 566021: push ebx
        R.push((R.ebx >>> 0)); // 566022: push ebx
        R.push(0x9c3734); // 566023: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 566028: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56602d: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 566030: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 566037: lea ecx, [esp + 0x1c4]
        R.push(0x97); // 56603e: push 0x97
        R.push((R.eax >>> 0)); // 566043: push eax
        R.push((R.ecx >>> 0)); // 566044: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 566045: call 0x90d130
        R.push((R.eax >>> 0)); // 56604a: push eax
        R.push(0x9870e8); // 56604b: push 0x9870e8
        R.push(0xae24d0); // 566050: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 566055: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56605a: push ebx
        R.push(0xae24d0); // 56605b: push 0xae24d0
        R.push(0x9870e0); // 566060: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566065: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56606a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56606d: mov dword ptr [0xb67a34], ebx
        pc = 0x566082; continue; // 566073: jmp 0x566082
      case 0x566075:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566075: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 566078: mov eax, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56607b: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 56607e: mov dword ptr [esp + 0x40], eax
        pc = 0x566082; continue;
      case 0x566082:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566082: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566085: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 566088: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56608b: cmp ecx, edx
        if (R.cBE) { pc = 0x5660f3; continue; } // 56608d: jbe 0x5660f3
        pc = 0x56608f; continue;
      case 0x56608f:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 56608f: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 566096: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 56609d: push ecx
        R.push((R.edx >>> 0)); // 56609e: push edx
        R.push((R.ebx >>> 0)); // 56609f: push ebx
        R.push((R.ebx >>> 0)); // 5660a0: push ebx
        R.push(0x9c3734); // 5660a1: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5660a6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5660ab: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 5660ae: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 5660b5: lea ecx, [esp + 0x1c4]
        R.push(0x90); // 5660bc: push 0x90
        R.push((R.eax >>> 0)); // 5660c1: push eax
        R.push((R.ecx >>> 0)); // 5660c2: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5660c3: call 0x90d130
        R.push((R.eax >>> 0)); // 5660c8: push eax
        R.push(0x9870e8); // 5660c9: push 0x9870e8
        R.push(0xae24d0); // 5660ce: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5660d3: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5660d8: push ebx
        R.push(0xae24d0); // 5660d9: push 0xae24d0
        R.push(0x9870e0); // 5660de: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5660e3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5660e8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5660eb: mov dword ptr [0xb67a34], ebx
        pc = 0x566101; continue; // 5660f1: jmp 0x566101
      case 0x5660f3:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5660f3: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5660f6: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5660fa: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5660fd: mov dword ptr [esp + 0x28], eax
        pc = 0x566101; continue;
      case 0x566101:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566101: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566104: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 566107: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56610a: cmp ecx, edx
        if (R.cBE) { pc = 0x566172; continue; } // 56610c: jbe 0x566172
        pc = 0x56610e; continue;
      case 0x56610e:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 56610e: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 566115: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 56611c: push ecx
        R.push((R.edx >>> 0)); // 56611d: push edx
        R.push((R.ebx >>> 0)); // 56611e: push ebx
        R.push((R.ebx >>> 0)); // 56611f: push ebx
        R.push(0x9c3734); // 566120: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 566125: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56612a: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 56612d: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 566134: lea ecx, [esp + 0x1c4]
        R.push(0x90); // 56613b: push 0x90
        R.push((R.eax >>> 0)); // 566140: push eax
        R.push((R.ecx >>> 0)); // 566141: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 566142: call 0x90d130
        R.push((R.eax >>> 0)); // 566147: push eax
        R.push(0x9870e8); // 566148: push 0x9870e8
        R.push(0xae24d0); // 56614d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 566152: call 0x944c9f
        R.push((R.ebx >>> 0)); // 566157: push ebx
        R.push(0xae24d0); // 566158: push 0xae24d0
        R.push(0x9870e0); // 56615d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566162: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 566167: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56616a: mov dword ptr [0xb67a34], ebx
        pc = 0x566180; continue; // 566170: jmp 0x566180
      case 0x566172:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566172: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 566175: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 566179: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 56617c: mov dword ptr [esp + 0x30], eax
        pc = 0x566180; continue;
      case 0x566180:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566180: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566183: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 566186: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566189: cmp ecx, edx
        if (R.cBE) { pc = 0x5661f1; continue; } // 56618b: jbe 0x5661f1
        pc = 0x56618d; continue;
      case 0x56618d:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 56618d: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 566194: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 56619b: push ecx
        R.push((R.edx >>> 0)); // 56619c: push edx
        R.push((R.ebx >>> 0)); // 56619d: push ebx
        R.push((R.ebx >>> 0)); // 56619e: push ebx
        R.push(0x9c3734); // 56619f: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5661a4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5661a9: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 5661ac: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 5661b3: lea ecx, [esp + 0x1c4]
        R.push(0x90); // 5661ba: push 0x90
        R.push((R.eax >>> 0)); // 5661bf: push eax
        R.push((R.ecx >>> 0)); // 5661c0: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5661c1: call 0x90d130
        R.push((R.eax >>> 0)); // 5661c6: push eax
        R.push(0x9870e8); // 5661c7: push 0x9870e8
        R.push(0xae24d0); // 5661cc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5661d1: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5661d6: push ebx
        R.push(0xae24d0); // 5661d7: push 0xae24d0
        R.push(0x9870e0); // 5661dc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5661e1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5661e6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5661e9: mov dword ptr [0xb67a34], ebx
        pc = 0x5661ff; continue; // 5661ef: jmp 0x5661ff
      case 0x5661f1:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5661f1: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5661f4: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5661f8: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5661fb: mov dword ptr [esp + 0x38], eax
        pc = 0x5661ff; continue;
      case 0x5661ff:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5661ff: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566202: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 566205: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566208: cmp ecx, edx
        if (R.cBE) { pc = 0x566270; continue; } // 56620a: jbe 0x566270
        pc = 0x56620c; continue;
      case 0x56620c:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 56620c: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 566213: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 56621a: push ecx
        R.push((R.edx >>> 0)); // 56621b: push edx
        R.push((R.ebx >>> 0)); // 56621c: push ebx
        R.push((R.ebx >>> 0)); // 56621d: push ebx
        R.push(0x9c3734); // 56621e: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 566223: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 566228: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 56622b: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 566232: lea ecx, [esp + 0x1c4]
        R.push(0x90); // 566239: push 0x90
        R.push((R.eax >>> 0)); // 56623e: push eax
        R.push((R.ecx >>> 0)); // 56623f: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 566240: call 0x90d130
        R.push((R.eax >>> 0)); // 566245: push eax
        R.push(0x9870e8); // 566246: push 0x9870e8
        R.push(0xae24d0); // 56624b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 566250: call 0x944c9f
        R.push((R.ebx >>> 0)); // 566255: push ebx
        R.push(0xae24d0); // 566256: push 0xae24d0
        R.push(0x9870e0); // 56625b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566260: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 566265: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 566268: mov dword ptr [0xb67a34], ebx
        pc = 0x56627e; continue; // 56626e: jmp 0x56627e
      case 0x566270:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566270: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 566273: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 566277: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 56627a: mov dword ptr [esp + 0x2c], eax
        pc = 0x56627e; continue;
      case 0x56627e:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56627e: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566281: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 566284: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566287: cmp ecx, edx
        if (R.cBE) { pc = 0x5662ef; continue; } // 566289: jbe 0x5662ef
        pc = 0x56628b; continue;
      case 0x56628b:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 56628b: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 566292: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 566299: push ecx
        R.push((R.edx >>> 0)); // 56629a: push edx
        R.push((R.ebx >>> 0)); // 56629b: push ebx
        R.push((R.ebx >>> 0)); // 56629c: push ebx
        R.push(0x9c3734); // 56629d: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5662a2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5662a7: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 5662aa: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 5662b1: lea ecx, [esp + 0x1c4]
        R.push(0x8f); // 5662b8: push 0x8f
        R.push((R.eax >>> 0)); // 5662bd: push eax
        R.push((R.ecx >>> 0)); // 5662be: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5662bf: call 0x90d130
        R.push((R.eax >>> 0)); // 5662c4: push eax
        R.push(0x9870e8); // 5662c5: push 0x9870e8
        R.push(0xae24d0); // 5662ca: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5662cf: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5662d4: push ebx
        R.push(0xae24d0); // 5662d5: push 0xae24d0
        R.push(0x9870e0); // 5662da: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5662df: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5662e4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5662e7: mov dword ptr [0xb67a34], ebx
        pc = 0x5662fc; continue; // 5662ed: jmp 0x5662fc
      case 0x5662ef:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5662ef: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5662f2: mov al, byte ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5662f5: mov dword ptr [ebp + 4], ecx
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5662f8: mov byte ptr [esp + 0x17], al
        pc = 0x5662fc; continue;
      case 0x5662fc:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5662fc: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5662ff: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 566302: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566305: cmp ecx, edx
        if (R.cBE) { pc = 0x56636d; continue; } // 566307: jbe 0x56636d
        pc = 0x566309; continue;
      case 0x566309:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 566309: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 566310: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 566317: push ecx
        R.push((R.edx >>> 0)); // 566318: push edx
        R.push((R.ebx >>> 0)); // 566319: push ebx
        R.push((R.ebx >>> 0)); // 56631a: push ebx
        R.push(0x9c3734); // 56631b: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 566320: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 566325: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 566328: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 56632f: lea ecx, [esp + 0x1c4]
        R.push(0x90); // 566336: push 0x90
        R.push((R.eax >>> 0)); // 56633b: push eax
        R.push((R.ecx >>> 0)); // 56633c: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56633d: call 0x90d130
        R.push((R.eax >>> 0)); // 566342: push eax
        R.push(0x9870e8); // 566343: push 0x9870e8
        R.push(0xae24d0); // 566348: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56634d: call 0x944c9f
        R.push((R.ebx >>> 0)); // 566352: push ebx
        R.push(0xae24d0); // 566353: push 0xae24d0
        R.push(0x9870e0); // 566358: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56635d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 566362: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 566365: mov dword ptr [0xb67a34], ebx
        pc = 0x56637b; continue; // 56636b: jmp 0x56637b
      case 0x56636d:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 56636d: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 566370: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 566374: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 566377: mov dword ptr [esp + 0x64], eax
        pc = 0x56637b; continue;
      case 0x56637b:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56637b: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 56637e: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 566381: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566384: cmp ecx, edx
        if (R.cBE) { pc = 0x5663ec; continue; } // 566386: jbe 0x5663ec
        pc = 0x566388; continue;
      case 0x566388:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 566388: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 56638f: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 566396: push ecx
        R.push((R.edx >>> 0)); // 566397: push edx
        R.push((R.ebx >>> 0)); // 566398: push ebx
        R.push((R.ebx >>> 0)); // 566399: push ebx
        R.push(0x9c3734); // 56639a: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56639f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5663a4: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 5663a7: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 5663ae: lea ecx, [esp + 0x1c4]
        R.push(0x97); // 5663b5: push 0x97
        R.push((R.eax >>> 0)); // 5663ba: push eax
        R.push((R.ecx >>> 0)); // 5663bb: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5663bc: call 0x90d130
        R.push((R.eax >>> 0)); // 5663c1: push eax
        R.push(0x9870e8); // 5663c2: push 0x9870e8
        R.push(0xae24d0); // 5663c7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5663cc: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5663d1: push ebx
        R.push(0xae24d0); // 5663d2: push 0xae24d0
        R.push(0x9870e0); // 5663d7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5663dc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5663e1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5663e4: mov dword ptr [0xb67a34], ebx
        pc = 0x5663f9; continue; // 5663ea: jmp 0x5663f9
      case 0x5663ec:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5663ec: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 5663ef: mov eax, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5663f2: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5663f5: mov dword ptr [esp + 0x34], eax
        pc = 0x5663f9; continue;
      case 0x5663f9:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5663f9: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5663fc: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 5663ff: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566402: cmp ecx, edx
        if (R.cBE) { pc = 0x56646a; continue; } // 566404: jbe 0x56646a
        pc = 0x566406; continue;
      case 0x566406:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 566406: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 56640d: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 566414: push ecx
        R.push((R.edx >>> 0)); // 566415: push edx
        R.push((R.ebx >>> 0)); // 566416: push ebx
        R.push((R.ebx >>> 0)); // 566417: push ebx
        R.push(0x9c3734); // 566418: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56641d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 566422: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 566425: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 56642c: lea ecx, [esp + 0x1c4]
        R.push(0x95); // 566433: push 0x95
        R.push((R.eax >>> 0)); // 566438: push eax
        R.push((R.ecx >>> 0)); // 566439: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56643a: call 0x90d130
        R.push((R.eax >>> 0)); // 56643f: push eax
        R.push(0x9870e8); // 566440: push 0x9870e8
        R.push(0xae24d0); // 566445: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56644a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56644f: push ebx
        R.push(0xae24d0); // 566450: push 0xae24d0
        R.push(0x9870e0); // 566455: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56645a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56645f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 566462: mov dword ptr [0xb67a34], ebx
        pc = 0x566478; continue; // 566468: jmp 0x566478
      case 0x56646a:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 56646a: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56646d: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 566471: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 566474: mov dword ptr [esp + 0x24], eax
        pc = 0x566478; continue;
      case 0x566478:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566478: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 56647b: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 56647e: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566481: cmp ecx, edx
        if (R.cBE) { pc = 0x5664e9; continue; } // 566483: jbe 0x5664e9
        pc = 0x566485; continue;
      case 0x566485:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 566485: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 56648c: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 566493: push ecx
        R.push((R.edx >>> 0)); // 566494: push edx
        R.push((R.ebx >>> 0)); // 566495: push ebx
        R.push((R.ebx >>> 0)); // 566496: push ebx
        R.push(0x9c3734); // 566497: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56649c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5664a1: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 5664a4: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 5664ab: lea ecx, [esp + 0x1c4]
        R.push(0x95); // 5664b2: push 0x95
        R.push((R.eax >>> 0)); // 5664b7: push eax
        R.push((R.ecx >>> 0)); // 5664b8: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5664b9: call 0x90d130
        R.push((R.eax >>> 0)); // 5664be: push eax
        R.push(0x9870e8); // 5664bf: push 0x9870e8
        R.push(0xae24d0); // 5664c4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5664c9: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5664ce: push ebx
        R.push(0xae24d0); // 5664cf: push 0xae24d0
        R.push(0x9870e0); // 5664d4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5664d9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5664de: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5664e1: mov dword ptr [0xb67a34], ebx
        pc = 0x5664f7; continue; // 5664e7: jmp 0x5664f7
      case 0x5664e9:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5664e9: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5664ec: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5664f0: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 5664f3: mov dword ptr [esp + 0x60], eax
        pc = 0x5664f7; continue;
      case 0x5664f7:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5664f7: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5664fa: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 5664fd: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566500: cmp ecx, edx
        if (R.cBE) { pc = 0x566568; continue; } // 566502: jbe 0x566568
        pc = 0x566504; continue;
      case 0x566504:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 566504: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 56650b: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 566512: push ecx
        R.push((R.edx >>> 0)); // 566513: push edx
        R.push((R.ebx >>> 0)); // 566514: push ebx
        R.push((R.ebx >>> 0)); // 566515: push ebx
        R.push(0x9c3734); // 566516: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56651b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 566520: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 566523: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 56652a: lea ecx, [esp + 0x1c4]
        R.push(0x97); // 566531: push 0x97
        R.push((R.eax >>> 0)); // 566536: push eax
        R.push((R.ecx >>> 0)); // 566537: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 566538: call 0x90d130
        R.push((R.eax >>> 0)); // 56653d: push eax
        R.push(0x9870e8); // 56653e: push 0x9870e8
        R.push(0xae24d0); // 566543: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 566548: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56654d: push ebx
        R.push(0xae24d0); // 56654e: push 0xae24d0
        R.push(0x9870e0); // 566553: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566558: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56655d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 566560: mov dword ptr [0xb67a34], ebx
        pc = 0x566575; continue; // 566566: jmp 0x566575
      case 0x566568:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566568: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 56656b: mov eax, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56656e: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 566571: mov dword ptr [esp + 0x4c], eax
        pc = 0x566575; continue;
      case 0x566575:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566575: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566578: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 56657b: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56657e: cmp ecx, edx
        if (R.cBE) { pc = 0x5665e6; continue; } // 566580: jbe 0x5665e6
        pc = 0x566582; continue;
      case 0x566582:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 566582: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 566589: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 566590: push ecx
        R.push((R.edx >>> 0)); // 566591: push edx
        R.push((R.ebx >>> 0)); // 566592: push ebx
        R.push((R.ebx >>> 0)); // 566593: push ebx
        R.push(0x9c3734); // 566594: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 566599: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56659e: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 5665a1: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 5665a8: lea ecx, [esp + 0x1c4]
        R.push(0x8f); // 5665af: push 0x8f
        R.push((R.eax >>> 0)); // 5665b4: push eax
        R.push((R.ecx >>> 0)); // 5665b5: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5665b6: call 0x90d130
        R.push((R.eax >>> 0)); // 5665bb: push eax
        R.push(0x9870e8); // 5665bc: push 0x9870e8
        R.push(0xae24d0); // 5665c1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5665c6: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5665cb: push ebx
        R.push(0xae24d0); // 5665cc: push 0xae24d0
        R.push(0x9870e0); // 5665d1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5665d6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5665db: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5665de: mov dword ptr [0xb67a34], ebx
        pc = 0x5665f3; continue; // 5665e4: jmp 0x5665f3
      case 0x5665e6:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5665e6: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5665e9: mov al, byte ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5665ec: mov dword ptr [ebp + 4], ecx
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5665ef: mov byte ptr [esp + 0x15], al
        pc = 0x5665f3; continue;
      case 0x5665f3:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5665f3: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5665f6: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 5665f9: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5665fc: cmp ecx, edx
        if (R.cBE) { pc = 0x566664; continue; } // 5665fe: jbe 0x566664
        pc = 0x566600; continue;
      case 0x566600:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 566600: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 566607: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 56660e: push ecx
        R.push((R.edx >>> 0)); // 56660f: push edx
        R.push((R.ebx >>> 0)); // 566610: push ebx
        R.push((R.ebx >>> 0)); // 566611: push ebx
        R.push(0x9c3734); // 566612: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 566617: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56661c: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 56661f: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 566626: lea ecx, [esp + 0x1c4]
        R.push(0x95); // 56662d: push 0x95
        R.push((R.eax >>> 0)); // 566632: push eax
        R.push((R.ecx >>> 0)); // 566633: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 566634: call 0x90d130
        R.push((R.eax >>> 0)); // 566639: push eax
        R.push(0x9870e8); // 56663a: push 0x9870e8
        R.push(0xae24d0); // 56663f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 566644: call 0x944c9f
        R.push((R.ebx >>> 0)); // 566649: push ebx
        R.push(0xae24d0); // 56664a: push 0xae24d0
        R.push(0x9870e0); // 56664f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566654: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 566659: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56665c: mov dword ptr [0xb67a34], ebx
        pc = 0x566672; continue; // 566662: jmp 0x566672
      case 0x566664:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566664: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 566667: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56666b: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 56666e: mov dword ptr [esp + 0x5c], eax
        pc = 0x566672; continue;
      case 0x566672:
        R.ecx = (((R.esp + 0x46) | 0)) | 0; // 566672: lea ecx, [esp + 0x46]
        R.push((R.ecx >>> 0)); // 566676: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 566677: mov ecx, ebp
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 566679: call 0x567c80
        R.eax = (((R.m.u16(((R.esp + 0x46) | 0) >>> 0)) << 16 >> 16)) | 0; // 56667e: movsx eax, word ptr [esp + 0x46]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566683: mov edx, dword ptr [ebp + 4]
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566686: mov esi, dword ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 566689: mov ecx, eax
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 56668b: add esi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 56668d: mov edx, ecx
        R.edi = (((R.esp + 0x404) | 0)) | 0; // 56668f: lea edi, [esp + 0x404]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 566696: shr ecx, 2
        R.str('rep movsd'); // 566699: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 56669b: mov ecx, edx
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 56669d: mov edx, dword ptr [ebp + 8]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5666a0: and ecx, 3
        R.str('rep movsb'); // 5666a3: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5666a5: mov ecx, dword ptr [ebp + 4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5666a8: add eax, ecx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5666aa: mov dword ptr [ebp + 4], eax
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 5666ad: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5666b0: cmp ecx, edx
        if (R.cBE) { pc = 0x566718; continue; } // 5666b2: jbe 0x566718
        pc = 0x5666b4; continue;
      case 0x5666b4:
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 5666b4: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 5666bb: lea ecx, [esp + 0x1c4]
        R.push((R.eax >>> 0)); // 5666c2: push eax
        R.push((R.ecx >>> 0)); // 5666c3: push ecx
        R.push((R.ebx >>> 0)); // 5666c4: push ebx
        R.push((R.ebx >>> 0)); // 5666c5: push ebx
        R.push(0x9c3734); // 5666c6: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5666cb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5666d0: add esp, 0x14
        R.edx = (((R.esp + 0xc4) | 0)) | 0; // 5666d3: lea edx, [esp + 0xc4]
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 5666da: lea eax, [esp + 0x1c4]
        R.push(0x90); // 5666e1: push 0x90
        R.push((R.edx >>> 0)); // 5666e6: push edx
        R.push((R.eax >>> 0)); // 5666e7: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5666e8: call 0x90d130
        R.push((R.eax >>> 0)); // 5666ed: push eax
        R.push(0x9870e8); // 5666ee: push 0x9870e8
        R.push(0xae24d0); // 5666f3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5666f8: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5666fd: push ebx
        R.push(0xae24d0); // 5666fe: push 0xae24d0
        R.push(0x9870e0); // 566703: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566708: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56670d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 566710: mov dword ptr [0xb67a34], ebx
        pc = 0x566727; continue; // 566716: jmp 0x566727
      case 0x566718:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566718: mov edx, dword ptr [ebp]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56671b: mov dx, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56671f: mov dword ptr [ebp + 4], ecx
        R.m.w16(((R.esp + 0x6c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 566722: mov word ptr [esp + 0x6c], dx
        pc = 0x566727; continue;
      case 0x566727:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566727: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 56672a: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 56672d: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566730: cmp ecx, edx
        if (R.cBE) { pc = 0x566798; continue; } // 566732: jbe 0x566798
        pc = 0x566734; continue;
      case 0x566734:
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 566734: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 56673b: lea ecx, [esp + 0x1c4]
        R.push((R.eax >>> 0)); // 566742: push eax
        R.push((R.ecx >>> 0)); // 566743: push ecx
        R.push((R.ebx >>> 0)); // 566744: push ebx
        R.push((R.ebx >>> 0)); // 566745: push ebx
        R.push(0x9c3734); // 566746: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56674b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 566750: add esp, 0x14
        R.edx = (((R.esp + 0xc4) | 0)) | 0; // 566753: lea edx, [esp + 0xc4]
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 56675a: lea eax, [esp + 0x1c4]
        R.push(0x92); // 566761: push 0x92
        R.push((R.edx >>> 0)); // 566766: push edx
        R.push((R.eax >>> 0)); // 566767: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 566768: call 0x90d130
        R.push((R.eax >>> 0)); // 56676d: push eax
        R.push(0x9870e8); // 56676e: push 0x9870e8
        R.push(0xae24d0); // 566773: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 566778: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56677d: push ebx
        R.push(0xae24d0); // 56677e: push 0xae24d0
        R.push(0x9870e0); // 566783: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566788: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56678d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 566790: mov dword ptr [0xb67a34], ebx
        pc = 0x5667a5; continue; // 566796: jmp 0x5667a5
      case 0x566798:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566798: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 56679b: mov eax, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56679e: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 5667a1: mov dword ptr [esp + 0x58], eax
        pc = 0x5667a5; continue;
      case 0x5667a5:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5667a5: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5667a8: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 5667ab: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5667ae: cmp ecx, edx
        if (R.cBE) { pc = 0x566816; continue; } // 5667b0: jbe 0x566816
        pc = 0x5667b2; continue;
      case 0x5667b2:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 5667b2: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 5667b9: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 5667c0: push ecx
        R.push((R.edx >>> 0)); // 5667c1: push edx
        R.push((R.ebx >>> 0)); // 5667c2: push ebx
        R.push((R.ebx >>> 0)); // 5667c3: push ebx
        R.push(0x9c3734); // 5667c4: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5667c9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5667ce: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 5667d1: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 5667d8: lea ecx, [esp + 0x1c4]
        R.push(0x93); // 5667df: push 0x93
        R.push((R.eax >>> 0)); // 5667e4: push eax
        R.push((R.ecx >>> 0)); // 5667e5: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5667e6: call 0x90d130
        R.push((R.eax >>> 0)); // 5667eb: push eax
        R.push(0x9870e8); // 5667ec: push 0x9870e8
        R.push(0xae24d0); // 5667f1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5667f6: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5667fb: push ebx
        R.push(0xae24d0); // 5667fc: push 0xae24d0
        R.push(0x9870e0); // 566801: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566806: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56680b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56680e: mov dword ptr [0xb67a34], ebx
        pc = 0x566823; continue; // 566814: jmp 0x566823
      case 0x566816:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566816: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 566819: mov eax, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56681c: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 56681f: mov dword ptr [esp + 0x54], eax
        pc = 0x566823; continue;
      case 0x566823:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566823: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566826: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 566829: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56682c: cmp ecx, edx
        if (R.cBE) { pc = 0x566894; continue; } // 56682e: jbe 0x566894
        pc = 0x566830; continue;
      case 0x566830:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 566830: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 566837: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 56683e: push ecx
        R.push((R.edx >>> 0)); // 56683f: push edx
        R.push((R.ebx >>> 0)); // 566840: push ebx
        R.push((R.ebx >>> 0)); // 566841: push ebx
        R.push(0x9c3734); // 566842: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 566847: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56684c: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 56684f: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 566856: lea ecx, [esp + 0x1c4]
        R.push(0x90); // 56685d: push 0x90
        R.push((R.eax >>> 0)); // 566862: push eax
        R.push((R.ecx >>> 0)); // 566863: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 566864: call 0x90d130
        R.push((R.eax >>> 0)); // 566869: push eax
        R.push(0x9870e8); // 56686a: push 0x9870e8
        R.push(0xae24d0); // 56686f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 566874: call 0x944c9f
        R.push((R.ebx >>> 0)); // 566879: push ebx
        R.push(0xae24d0); // 56687a: push 0xae24d0
        R.push(0x9870e0); // 56687f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566884: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 566889: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56688c: mov dword ptr [0xb67a34], ebx
        pc = 0x5668a2; continue; // 566892: jmp 0x5668a2
      case 0x566894:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566894: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 566897: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56689b: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 56689e: mov dword ptr [esp + 0x50], eax
        pc = 0x5668a2; continue;
      case 0x5668a2:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5668a2: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5668a5: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 5668a8: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5668ab: cmp ecx, edx
        if (R.cBE) { pc = 0x566913; continue; } // 5668ad: jbe 0x566913
        pc = 0x5668af; continue;
      case 0x5668af:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 5668af: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 5668b6: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 5668bd: push ecx
        R.push((R.edx >>> 0)); // 5668be: push edx
        R.push((R.ebx >>> 0)); // 5668bf: push ebx
        R.push((R.ebx >>> 0)); // 5668c0: push ebx
        R.push(0x9c3734); // 5668c1: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5668c6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5668cb: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 5668ce: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 5668d5: lea ecx, [esp + 0x1c4]
        R.push(0x93); // 5668dc: push 0x93
        R.push((R.eax >>> 0)); // 5668e1: push eax
        R.push((R.ecx >>> 0)); // 5668e2: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5668e3: call 0x90d130
        R.push((R.eax >>> 0)); // 5668e8: push eax
        R.push(0x9870e8); // 5668e9: push 0x9870e8
        R.push(0xae24d0); // 5668ee: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5668f3: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5668f8: push ebx
        R.push(0xae24d0); // 5668f9: push 0xae24d0
        R.push(0x9870e0); // 5668fe: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566903: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 566908: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56690b: mov dword ptr [0xb67a34], ebx
        pc = 0x566920; continue; // 566911: jmp 0x566920
      case 0x566913:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566913: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 566916: mov eax, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 566919: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 56691c: mov dword ptr [esp + 0x48], eax
        pc = 0x566920; continue;
      case 0x566920:
        R.ecx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 566920: movsx ecx, word ptr [esp + 0x20]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 566925: mov esi, dword ptr [esp + 0x10]
        R.eax = ((R.ecx >>> 0)) | 0; // 566929: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 56692b: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 56692e: add eax, ecx
        R.push(0xffffffff); // 566930: push -1
        R.edx = (((R.esi + 0xba95e) | 0)) | 0; // 566932: lea edx, [esi + 0xba95e]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 566938: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 56693b: mov eax, dword ptr [esp + 0x58]
        R.push((R.eax >>> 0)); // 56693f: push eax
        R.eax = (((R.m.u16(((R.esp + 0x74) | 0) >>> 0)) << 16 >> 16)) | 0; // 566940: movsx eax, word ptr [esp + 0x74]
        R.edi = (((R.esi + R.ecx * 4) | 0)) | 0; // 566945: lea edi, [esi + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 566948: mov ecx, dword ptr [esp + 0x60]
        R.push((R.ecx >>> 0)); // 56694c: push ecx
        R.ecx = (((R.esp + 0x410) | 0)) | 0; // 56694d: lea ecx, [esp + 0x410]
        R.push((R.eax >>> 0)); // 566954: push eax
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 566955: mov eax, dword ptr [esp + 0x6c]
        R.push((R.ecx >>> 0)); // 566959: push ecx
        R.push((R.eax >>> 0)); // 56695a: push eax
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x2d) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56695b: movsx cx, byte ptr [esp + 0x2d]
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 566961: mov eax, dword ptr [esp + 0x64]
        R.push((R.ecx >>> 0)); // 566965: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 566966: mov ecx, dword ptr [esp + 0x7c]
        R.push((R.eax >>> 0)); // 56696a: push eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 56696b: mov eax, dword ptr [esp + 0x44]
        R.push((R.ecx >>> 0)); // 56696f: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 566970: mov ecx, dword ptr [esp + 0x58]
        R.push((R.eax >>> 0)); // 566974: push eax
        R.eax = (((R.m.u16(((R.esp + 0x8c) | 0) >>> 0)) << 16 >> 16)) | 0; // 566975: movsx eax, word ptr [esp + 0x8c]
        R.push((R.ecx >>> 0)); // 56697d: push ecx
        R.push((R.eax >>> 0)); // 56697e: push eax
        R.ecx = (((R.m.u8(((R.esp + 0x47) | 0) >>> 0)) << 24 >> 24)) | 0; // 56697f: movsx ecx, byte ptr [esp + 0x47]
        R.eax = (((R.m.u16(((R.esp + 0x5c) | 0) >>> 0)) << 16 >> 16)) | 0; // 566984: movsx eax, word ptr [esp + 0x5c]
        R.push((R.ecx >>> 0)); // 566989: push ecx
        R.push((R.eax >>> 0)); // 56698a: push eax
        R.ecx = (((R.m.u16(((R.esp + 0x70) | 0) >>> 0)) << 16 >> 16)) | 0; // 56698b: movsx ecx, word ptr [esp + 0x70]
        R.eax = (((R.m.u16(((R.esp + 0x68) | 0) >>> 0)) << 16 >> 16)) | 0; // 566990: movsx eax, word ptr [esp + 0x68]
        R.push((R.ecx >>> 0)); // 566995: push ecx
        R.push((R.eax >>> 0)); // 566996: push eax
        R.ecx = (((R.m.u16(((R.esp + 0x68) | 0) >>> 0)) << 16 >> 16)) | 0; // 566997: movsx ecx, word ptr [esp + 0x68]
        R.eax = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 56699c: mov eax, dword ptr [esp + 0x80]
        R.push((R.ecx >>> 0)); // 5669a3: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5669a4: mov ecx, dword ptr [esp + 0x64]
        R.m.w32(((R.esp + 0xb4) | 0) >>> 0, (R.edi >>> 0)); // 5669a8: mov dword ptr [esp + 0xb4], edi
        R.push((R.eax >>> 0)); // 5669af: push eax
        R.edi = (R.add((R.edi >>> 0), 0xba95e, 32)) | 0; // 5669b0: add edi, 0xba95e
        R.push((R.ecx >>> 0)); // 5669b6: push ecx
        R.eax = (((R.esi + 0x4) | 0)) | 0; // 5669b7: lea eax, [esi + 4]
        R.push((R.edx >>> 0)); // 5669ba: push edx
        R.push((R.eax >>> 0)); // 5669bb: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5669bc: mov ecx, edi
        R.call(0x5ee150, { n: 21, thisEcx: true, calleeClean: true }); // 5669be: call 0x5ee150
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 5669c3: mov eax, dword ptr [esp + 0x70]
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5669c7: mov edx, dword ptr [esp + 0x48]
        R.m.w32(((R.eax + 0xba9b2) | 0) >>> 0, (R.edx >>> 0)); // 5669cb: mov dword ptr [eax + 0xba9b2], edx
        R.m.w32(((R.edi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 5669d1: mov dword ptr [edi + 0x5c], ebx
        R.m.w32(((R.edi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 5669d4: mov dword ptr [edi + 0x4c], ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5669d7: mov al, byte ptr [edi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 5669da: test al, 8
        if (R.zf) { pc = 0x566a0c; continue; } // 5669dc: je 0x566a0c
        pc = 0x5669de; continue;
      case 0x5669de:
        R.edx = (R.m.u32(((R.edi + 0x54) | 0) >>> 0)) | 0; // 5669de: mov edx, dword ptr [edi + 0x54]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 5669e1: cmp edx, ebx
        if (R.zf) { pc = 0x566a0c; continue; } // 5669e3: je 0x566a0c
        pc = 0x5669e5; continue;
      case 0x5669e5:
        R.edi = (R.add((R.edi >>> 0), 0x80, 32)) | 0; // 5669e5: add edi, 0x80
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5669eb: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5669ee: xor eax, eax
        R.str('repne scasb'); // 5669f0: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5669f2: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5669f4: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 5669f6: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5669f8: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 5669fa: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5669fc: shr ecx, 2
        R.str('rep movsd'); // 5669ff: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 566a01: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 566a03: and ecx, 3
        R.str('rep movsb'); // 566a06: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 566a08: mov esi, dword ptr [esp + 0x10]
        pc = 0x566a0c; continue;
      case 0x566a0c:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566a0c: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566a0f: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 566a12: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566a15: cmp ecx, edx
        if (R.cBE) { pc = 0x566a7d; continue; } // 566a17: jbe 0x566a7d
        pc = 0x566a19; continue;
      case 0x566a19:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 566a19: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 566a20: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 566a27: push ecx
        R.push((R.edx >>> 0)); // 566a28: push edx
        R.push((R.ebx >>> 0)); // 566a29: push ebx
        R.push((R.ebx >>> 0)); // 566a2a: push ebx
        R.push(0x9c3734); // 566a2b: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 566a30: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 566a35: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 566a38: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 566a3f: lea ecx, [esp + 0x1c4]
        R.push(0x90); // 566a46: push 0x90
        R.push((R.eax >>> 0)); // 566a4b: push eax
        R.push((R.ecx >>> 0)); // 566a4c: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 566a4d: call 0x90d130
        R.push((R.eax >>> 0)); // 566a52: push eax
        R.push(0x9870e8); // 566a53: push 0x9870e8
        R.push(0xae24d0); // 566a58: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 566a5d: call 0x944c9f
        R.push((R.ebx >>> 0)); // 566a62: push ebx
        R.push(0xae24d0); // 566a63: push 0xae24d0
        R.push(0x9870e0); // 566a68: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566a6d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 566a72: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 566a75: mov dword ptr [0xb67a34], ebx
        pc = 0x566a8c; continue; // 566a7b: jmp 0x566a8c
      case 0x566a7d:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566a7d: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 566a80: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 566a84: mov dword ptr [ebp + 4], ecx
        R.m.w16(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 566a87: mov word ptr [esp + 0x18], ax
        pc = 0x566a8c; continue;
      case 0x566a8c:
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0xffff, 16); // 566a8c: cmp word ptr [esp + 0x18], -1
        if (R.zf) { pc = 0x567001; continue; } // 566a92: je 0x567001
        pc = 0x566a98; continue;
      case 0x566a98:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566a98: mov eax, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566a9b: mov ecx, dword ptr [ebp + 8]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 566a9e: add eax, 2
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 566aa1: cmp eax, ecx
        if (R.cBE) { pc = 0x566b09; continue; } // 566aa3: jbe 0x566b09
        pc = 0x566aa5; continue;
      case 0x566aa5:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 566aa5: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 566aac: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 566ab3: push ecx
        R.push((R.edx >>> 0)); // 566ab4: push edx
        R.push((R.ebx >>> 0)); // 566ab5: push ebx
        R.push((R.ebx >>> 0)); // 566ab6: push ebx
        R.push(0x9c3734); // 566ab7: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 566abc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 566ac1: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 566ac4: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 566acb: lea ecx, [esp + 0x1c4]
        R.push(0x90); // 566ad2: push 0x90
        R.push((R.eax >>> 0)); // 566ad7: push eax
        R.push((R.ecx >>> 0)); // 566ad8: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 566ad9: call 0x90d130
        R.push((R.eax >>> 0)); // 566ade: push eax
        R.push(0x9870e8); // 566adf: push 0x9870e8
        R.push(0xae24d0); // 566ae4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 566ae9: call 0x944c9f
        R.push((R.ebx >>> 0)); // 566aee: push ebx
        R.push(0xae24d0); // 566aef: push 0xae24d0
        R.push(0x9870e0); // 566af4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566af9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 566afe: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 566b01: mov dword ptr [0xb67a34], ebx
        pc = 0x566b0c; continue; // 566b07: jmp 0x566b0c
      case 0x566b09:
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 566b09: mov dword ptr [ebp + 4], eax
        pc = 0x566b0c; continue;
      case 0x566b0c:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566b0c: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566b0f: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 566b12: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566b15: cmp ecx, edx
        if (R.cBE) { pc = 0x566b84; continue; } // 566b17: jbe 0x566b84
        pc = 0x566b19; continue;
      case 0x566b19:
        R.edx = (((R.esp + 0xc4) | 0)) | 0; // 566b19: lea edx, [esp + 0xc4]
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 566b20: lea eax, [esp + 0x1c4]
        R.push((R.edx >>> 0)); // 566b27: push edx
        R.push((R.eax >>> 0)); // 566b28: push eax
        R.push((R.ebx >>> 0)); // 566b29: push ebx
        R.push((R.ebx >>> 0)); // 566b2a: push ebx
        R.push(0x9c3734); // 566b2b: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 566b30: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 566b35: add esp, 0x14
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 566b38: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 566b3f: lea edx, [esp + 0x1c4]
        R.push(0x92); // 566b46: push 0x92
        R.push((R.ecx >>> 0)); // 566b4b: push ecx
        R.push((R.edx >>> 0)); // 566b4c: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 566b4d: call 0x90d130
        R.push((R.eax >>> 0)); // 566b52: push eax
        R.push(0x9870e8); // 566b53: push 0x9870e8
        R.push(0xae24d0); // 566b58: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 566b5d: call 0x944c9f
        R.push((R.ebx >>> 0)); // 566b62: push ebx
        R.push(0xae24d0); // 566b63: push 0xae24d0
        R.push(0x9870e0); // 566b68: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566b6d: call 0x5e8290
        R.edi = (R.m.u32(((R.esp + 0xd4) | 0) >>> 0)) | 0; // 566b72: mov edi, dword ptr [esp + 0xd4]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 566b79: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 566b7c: mov dword ptr [0xb67a34], ebx
        pc = 0x566b8d; continue; // 566b82: jmp 0x566b8d
      case 0x566b84:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566b84: mov edx, dword ptr [ebp]
        R.edi = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 566b87: mov edi, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 566b8a: mov dword ptr [ebp + 4], ecx
        pc = 0x566b8d; continue;
      case 0x566b8d:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566b8d: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566b90: mov edx, dword ptr [ebp + 8]
        R.m.w32(((R.esp + 0xb4) | 0) >>> 0, (R.edi >>> 0)); // 566b93: mov dword ptr [esp + 0xb4], edi
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 566b9a: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566b9d: cmp ecx, edx
        if (R.cBE) { pc = 0x566c05; continue; } // 566b9f: jbe 0x566c05
        pc = 0x566ba1; continue;
      case 0x566ba1:
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 566ba1: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 566ba8: lea ecx, [esp + 0x1c4]
        R.push((R.eax >>> 0)); // 566baf: push eax
        R.push((R.ecx >>> 0)); // 566bb0: push ecx
        R.push((R.ebx >>> 0)); // 566bb1: push ebx
        R.push((R.ebx >>> 0)); // 566bb2: push ebx
        R.push(0x9c3734); // 566bb3: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 566bb8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 566bbd: add esp, 0x14
        R.edx = (((R.esp + 0xc4) | 0)) | 0; // 566bc0: lea edx, [esp + 0xc4]
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 566bc7: lea eax, [esp + 0x1c4]
        R.push(0x92); // 566bce: push 0x92
        R.push((R.edx >>> 0)); // 566bd3: push edx
        R.push((R.eax >>> 0)); // 566bd4: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 566bd5: call 0x90d130
        R.push((R.eax >>> 0)); // 566bda: push eax
        R.push(0x9870e8); // 566bdb: push 0x9870e8
        R.push(0xae24d0); // 566be0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 566be5: call 0x944c9f
        R.push((R.ebx >>> 0)); // 566bea: push ebx
        R.push(0xae24d0); // 566beb: push 0xae24d0
        R.push(0x9870e0); // 566bf0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566bf5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 566bfa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 566bfd: mov dword ptr [0xb67a34], ebx
        pc = 0x566c0e; continue; // 566c03: jmp 0x566c0e
      case 0x566c05:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566c05: mov edx, dword ptr [ebp]
        R.edi = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 566c08: mov edi, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 566c0b: mov dword ptr [ebp + 4], ecx
        pc = 0x566c0e; continue;
      case 0x566c0e:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566c0e: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566c11: mov edx, dword ptr [ebp + 8]
        R.m.w32(((R.esp + 0xb8) | 0) >>> 0, (R.edi >>> 0)); // 566c14: mov dword ptr [esp + 0xb8], edi
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 566c1b: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566c1e: cmp ecx, edx
        if (R.cBE) { pc = 0x566c86; continue; } // 566c20: jbe 0x566c86
        pc = 0x566c22; continue;
      case 0x566c22:
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 566c22: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 566c29: lea ecx, [esp + 0x1c4]
        R.push((R.eax >>> 0)); // 566c30: push eax
        R.push((R.ecx >>> 0)); // 566c31: push ecx
        R.push((R.ebx >>> 0)); // 566c32: push ebx
        R.push((R.ebx >>> 0)); // 566c33: push ebx
        R.push(0x9c3734); // 566c34: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 566c39: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 566c3e: add esp, 0x14
        R.edx = (((R.esp + 0xc4) | 0)) | 0; // 566c41: lea edx, [esp + 0xc4]
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 566c48: lea eax, [esp + 0x1c4]
        R.push(0x92); // 566c4f: push 0x92
        R.push((R.edx >>> 0)); // 566c54: push edx
        R.push((R.eax >>> 0)); // 566c55: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 566c56: call 0x90d130
        R.push((R.eax >>> 0)); // 566c5b: push eax
        R.push(0x9870e8); // 566c5c: push 0x9870e8
        R.push(0xae24d0); // 566c61: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 566c66: call 0x944c9f
        R.push((R.ebx >>> 0)); // 566c6b: push ebx
        R.push(0xae24d0); // 566c6c: push 0xae24d0
        R.push(0x9870e0); // 566c71: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566c76: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 566c7b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 566c7e: mov dword ptr [0xb67a34], ebx
        pc = 0x566c8f; continue; // 566c84: jmp 0x566c8f
      case 0x566c86:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566c86: mov edx, dword ptr [ebp]
        R.edi = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 566c89: mov edi, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 566c8c: mov dword ptr [ebp + 4], ecx
        pc = 0x566c8f; continue;
      case 0x566c8f:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566c8f: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566c92: mov edx, dword ptr [ebp + 8]
        R.m.w32(((R.esp + 0xbc) | 0) >>> 0, (R.edi >>> 0)); // 566c95: mov dword ptr [esp + 0xbc], edi
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 566c9c: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566c9f: cmp ecx, edx
        if (R.cBE) { pc = 0x566d07; continue; } // 566ca1: jbe 0x566d07
        pc = 0x566ca3; continue;
      case 0x566ca3:
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 566ca3: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 566caa: lea ecx, [esp + 0x1c4]
        R.push((R.eax >>> 0)); // 566cb1: push eax
        R.push((R.ecx >>> 0)); // 566cb2: push ecx
        R.push((R.ebx >>> 0)); // 566cb3: push ebx
        R.push((R.ebx >>> 0)); // 566cb4: push ebx
        R.push(0x9c3734); // 566cb5: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 566cba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 566cbf: add esp, 0x14
        R.edx = (((R.esp + 0xc4) | 0)) | 0; // 566cc2: lea edx, [esp + 0xc4]
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 566cc9: lea eax, [esp + 0x1c4]
        R.push(0x92); // 566cd0: push 0x92
        R.push((R.edx >>> 0)); // 566cd5: push edx
        R.push((R.eax >>> 0)); // 566cd6: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 566cd7: call 0x90d130
        R.push((R.eax >>> 0)); // 566cdc: push eax
        R.push(0x9870e8); // 566cdd: push 0x9870e8
        R.push(0xae24d0); // 566ce2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 566ce7: call 0x944c9f
        R.push((R.ebx >>> 0)); // 566cec: push ebx
        R.push(0xae24d0); // 566ced: push 0xae24d0
        R.push(0x9870e0); // 566cf2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566cf7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 566cfc: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 566cff: mov dword ptr [0xb67a34], ebx
        pc = 0x566d10; continue; // 566d05: jmp 0x566d10
      case 0x566d07:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566d07: mov edx, dword ptr [ebp]
        R.edi = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 566d0a: mov edi, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 566d0d: mov dword ptr [ebp + 4], ecx
        pc = 0x566d10; continue;
      case 0x566d10:
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 566d10: mov eax, dword ptr [esp + 0x70]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 566d14: mov cx, word ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0xb4) | 0) >>> 0)) | 0; // 566d19: mov edx, dword ptr [esp + 0xb4]
        R.m.w16(((R.eax + 0xba9dc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 566d20: mov word ptr [eax + 0xba9dc], cx
        R.ecx = (R.m.u32(((R.esp + 0xb8) | 0) >>> 0)) | 0; // 566d27: mov ecx, dword ptr [esp + 0xb8]
        R.eax = (R.add((R.eax >>> 0), 0xba9be, 32)) | 0; // 566d2e: add eax, 0xba9be
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 566d33: mov dword ptr [eax], edx
        R.edx = (R.m.u32(((R.esp + 0xbc) | 0) >>> 0)) | 0; // 566d35: mov edx, dword ptr [esp + 0xbc]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 566d3c: mov dword ptr [eax + 4], ecx
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 566d3f: mov dword ptr [eax + 8], edx
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 566d42: mov dword ptr [eax + 0xc], edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 566d45: mov ax, word ptr [esp + 0x18]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16); // 566d4a: cmp ax, word ptr [esp + 0x20]
        if (R.zf) { pc = 0x567001; continue; } // 566d4f: je 0x567001
        pc = 0x566d55; continue;
      case 0x566d55:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566d55: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566d58: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 566d5b: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566d5e: cmp ecx, edx
        if (R.cBE) { pc = 0x566dc6; continue; } // 566d60: jbe 0x566dc6
        pc = 0x566d62; continue;
      case 0x566d62:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 566d62: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 566d69: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 566d70: push ecx
        R.push((R.edx >>> 0)); // 566d71: push edx
        R.push((R.ebx >>> 0)); // 566d72: push ebx
        R.push((R.ebx >>> 0)); // 566d73: push ebx
        R.push(0x9c3734); // 566d74: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 566d79: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 566d7e: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 566d81: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 566d88: lea ecx, [esp + 0x1c4]
        R.push(0x97); // 566d8f: push 0x97
        R.push((R.eax >>> 0)); // 566d94: push eax
        R.push((R.ecx >>> 0)); // 566d95: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 566d96: call 0x90d130
        R.push((R.eax >>> 0)); // 566d9b: push eax
        R.push(0x9870e8); // 566d9c: push 0x9870e8
        R.push(0xae24d0); // 566da1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 566da6: call 0x944c9f
        R.push((R.ebx >>> 0)); // 566dab: push ebx
        R.push(0xae24d0); // 566dac: push 0xae24d0
        R.push(0x9870e0); // 566db1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566db6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 566dbb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 566dbe: mov dword ptr [0xb67a34], ebx
        pc = 0x566dd3; continue; // 566dc4: jmp 0x566dd3
      case 0x566dc6:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566dc6: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 566dc9: mov eax, dword ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 566dcc: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 566dcf: mov dword ptr [esp + 0x40], eax
        pc = 0x566dd3; continue;
      case 0x566dd3:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 566dd3: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 566dd6: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 566dd9: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 566ddc: cmp ecx, edx
        if (R.cBE) { pc = 0x566e44; continue; } // 566dde: jbe 0x566e44
        pc = 0x566de0; continue;
      case 0x566de0:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 566de0: lea ecx, [esp + 0xc4]
        R.edx = (((R.esp + 0x1c4) | 0)) | 0; // 566de7: lea edx, [esp + 0x1c4]
        R.push((R.ecx >>> 0)); // 566dee: push ecx
        R.push((R.edx >>> 0)); // 566def: push edx
        R.push((R.ebx >>> 0)); // 566df0: push ebx
        R.push((R.ebx >>> 0)); // 566df1: push ebx
        R.push(0x9c3734); // 566df2: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 566df7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 566dfc: add esp, 0x14
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 566dff: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 566e06: lea ecx, [esp + 0x1c4]
        R.push(0x90); // 566e0d: push 0x90
        R.push((R.eax >>> 0)); // 566e12: push eax
        R.push((R.ecx >>> 0)); // 566e13: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 566e14: call 0x90d130
        R.push((R.eax >>> 0)); // 566e19: push eax
        R.push(0x9870e8); // 566e1a: push 0x9870e8
        R.push(0xae24d0); // 566e1f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 566e24: call 0x944c9f
        R.push((R.ebx >>> 0)); // 566e29: push ebx
        R.push(0xae24d0); // 566e2a: push 0xae24d0
        R.push(0x9870e0); // 566e2f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 566e34: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 566e39: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 566e3c: mov dword ptr [0xb67a34], ebx
        pc = 0x566e52; continue; // 566e42: jmp 0x566e52
      case 0x566e44:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 566e44: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 566e47: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 566e4b: mov dword ptr [ebp + 4], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 566e4e: mov dword ptr [esp + 0x28], eax
        pc = 0x566e52; continue;
      case 0x566e52:
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 566e52: lea ecx, [esp + 0x30]
        R.push((R.ecx >>> 0)); // 566e56: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 566e57: mov ecx, ebp
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 566e59: call 0x567c80
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 566e5e: lea edx, [esp + 0x38]
        R.ecx = ((R.ebp >>> 0)) | 0; // 566e62: mov ecx, ebp
        R.push((R.edx >>> 0)); // 566e64: push edx
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 566e65: call 0x567c80
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 566e6a: lea eax, [esp + 0x2c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 566e6e: mov ecx, ebp
        R.push((R.eax >>> 0)); // 566e70: push eax
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 566e71: call 0x567c80
        R.ecx = (((R.esp + 0x17) | 0)) | 0; // 566e76: lea ecx, [esp + 0x17]
        R.push((R.ecx >>> 0)); // 566e7a: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 566e7b: mov ecx, ebp
        R.call(0x567be0, { n: 1, thisEcx: true, calleeClean: true }); // 566e7d: call 0x567be0
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 566e82: lea edx, [esp + 0x64]
        R.ecx = ((R.ebp >>> 0)) | 0; // 566e86: mov ecx, ebp
        R.push((R.edx >>> 0)); // 566e88: push edx
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 566e89: call 0x567c80
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 566e8e: lea eax, [esp + 0x34]
        R.ecx = ((R.ebp >>> 0)) | 0; // 566e92: mov ecx, ebp
        R.push((R.eax >>> 0)); // 566e94: push eax
        R.call(0x567f40, { n: 1, thisEcx: true, calleeClean: true }); // 566e95: call 0x567f40
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 566e9a: lea ecx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 566e9e: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 566e9f: mov ecx, ebp
        R.call(0x567e90, { n: 1, thisEcx: true, calleeClean: true }); // 566ea1: call 0x567e90
        R.edx = (((R.esp + 0x60) | 0)) | 0; // 566ea6: lea edx, [esp + 0x60]
        R.ecx = ((R.ebp >>> 0)) | 0; // 566eaa: mov ecx, ebp
        R.push((R.edx >>> 0)); // 566eac: push edx
        R.call(0x567e90, { n: 1, thisEcx: true, calleeClean: true }); // 566ead: call 0x567e90
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 566eb2: lea eax, [esp + 0x4c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 566eb6: mov ecx, ebp
        R.push((R.eax >>> 0)); // 566eb8: push eax
        R.call(0x567f40, { n: 1, thisEcx: true, calleeClean: true }); // 566eb9: call 0x567f40
        R.ecx = (((R.esp + 0x15) | 0)) | 0; // 566ebe: lea ecx, [esp + 0x15]
        R.push((R.ecx >>> 0)); // 566ec2: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 566ec3: mov ecx, ebp
        R.call(0x567be0, { n: 1, thisEcx: true, calleeClean: true }); // 566ec5: call 0x567be0
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 566eca: lea edx, [esp + 0x5c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 566ece: mov ecx, ebp
        R.push((R.edx >>> 0)); // 566ed0: push edx
        R.call(0x567e90, { n: 1, thisEcx: true, calleeClean: true }); // 566ed1: call 0x567e90
        R.eax = (((R.esp + 0x404) | 0)) | 0; // 566ed6: lea eax, [esp + 0x404]
        R.ecx = ((R.ebp >>> 0)) | 0; // 566edd: mov ecx, ebp
        R.push((R.eax >>> 0)); // 566edf: push eax
        R.call(0x567ff0, { n: 1, thisEcx: true, calleeClean: true }); // 566ee0: call 0x567ff0
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 566ee5: lea ecx, [esp + 0x6c]
        R.push((R.ecx >>> 0)); // 566ee9: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 566eea: mov ecx, ebp
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 566eec: call 0x567c80
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 566ef1: lea edx, [esp + 0x58]
        R.ecx = ((R.ebp >>> 0)) | 0; // 566ef5: mov ecx, ebp
        R.push((R.edx >>> 0)); // 566ef7: push edx
        R.call(0x567d30, { n: 1, thisEcx: true, calleeClean: true }); // 566ef8: call 0x567d30
        R.eax = (((R.esp + 0x54) | 0)) | 0; // 566efd: lea eax, [esp + 0x54]
        R.ecx = ((R.ebp >>> 0)) | 0; // 566f01: mov ecx, ebp
        R.push((R.eax >>> 0)); // 566f03: push eax
        R.call(0x567de0, { n: 1, thisEcx: true, calleeClean: true }); // 566f04: call 0x567de0
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 566f09: lea ecx, [esp + 0x50]
        R.push((R.ecx >>> 0)); // 566f0d: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 566f0e: mov ecx, ebp
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 566f10: call 0x567c80
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 566f15: lea edx, [esp + 0x48]
        R.ecx = ((R.ebp >>> 0)) | 0; // 566f19: mov ecx, ebp
        R.push((R.edx >>> 0)); // 566f1b: push edx
        R.call(0x567de0, { n: 1, thisEcx: true, calleeClean: true }); // 566f1c: call 0x567de0
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 566f21: mov eax, dword ptr [esp + 0x54]
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 566f25: mov ecx, dword ptr [esp + 0x58]
        R.edx = (((R.m.u16(((R.esp + 0x6c) | 0) >>> 0)) << 16 >> 16)) | 0; // 566f29: movsx edx, word ptr [esp + 0x6c]
        R.push(0xffffffff); // 566f2e: push -1
        R.push((R.eax >>> 0)); // 566f30: push eax
        R.push((R.ecx >>> 0)); // 566f31: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 566f32: mov ecx, dword ptr [esp + 0x68]
        R.push((R.edx >>> 0)); // 566f36: push edx
        R.eax = (((R.esp + 0x414) | 0)) | 0; // 566f37: lea eax, [esp + 0x414]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x25) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 566f3e: movsx dx, byte ptr [esp + 0x25]
        R.push((R.eax >>> 0)); // 566f44: push eax
        R.push((R.ecx >>> 0)); // 566f45: push ecx
        R.push((R.edx >>> 0)); // 566f46: push edx
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 566f47: mov eax, dword ptr [esp + 0x68]
        R.ecx = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 566f4b: mov ecx, dword ptr [esp + 0x7c]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 566f4f: mov edx, dword ptr [esp + 0x40]
        R.push((R.eax >>> 0)); // 566f53: push eax
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 566f54: mov eax, dword ptr [esp + 0x54]
        R.push((R.ecx >>> 0)); // 566f58: push ecx
        R.ecx = (((R.m.u16(((R.esp + 0x88) | 0) >>> 0)) << 16 >> 16)) | 0; // 566f59: movsx ecx, word ptr [esp + 0x88]
        R.push((R.edx >>> 0)); // 566f61: push edx
        R.push((R.eax >>> 0)); // 566f62: push eax
        R.edx = (((R.m.u8(((R.esp + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 566f63: movsx edx, byte ptr [esp + 0x43]
        R.eax = (((R.m.u16(((R.esp + 0x58) | 0) >>> 0)) << 16 >> 16)) | 0; // 566f68: movsx eax, word ptr [esp + 0x58]
        R.push((R.ecx >>> 0)); // 566f6d: push ecx
        R.push((R.edx >>> 0)); // 566f6e: push edx
        R.ecx = (((R.m.u16(((R.esp + 0x6c) | 0) >>> 0)) << 16 >> 16)) | 0; // 566f6f: movsx ecx, word ptr [esp + 0x6c]
        R.edx = (((R.m.u16(((R.esp + 0x64) | 0) >>> 0)) << 16 >> 16)) | 0; // 566f74: movsx edx, word ptr [esp + 0x64]
        R.push((R.eax >>> 0)); // 566f79: push eax
        R.push((R.ecx >>> 0)); // 566f7a: push ecx
        R.eax = (((R.m.u16(((R.esp + 0x64) | 0) >>> 0)) << 16 >> 16)) | 0; // 566f7b: movsx eax, word ptr [esp + 0x64]
        R.ecx = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 566f80: mov ecx, dword ptr [esp + 0x7c]
        R.push((R.edx >>> 0)); // 566f84: push edx
        R.push((R.eax >>> 0)); // 566f85: push eax
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 566f86: mov eax, dword ptr [esp + 0x5c]
        R.push((R.ecx >>> 0)); // 566f8a: push ecx
        R.ecx = (((R.esi + 0xba95e) | 0)) | 0; // 566f8b: lea ecx, [esi + 0xba95e]
        R.push((R.eax >>> 0)); // 566f91: push eax
        R.push((R.ecx >>> 0)); // 566f92: push ecx
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 566f93: lea ecx, [esi + 4]
        R.push((R.ecx >>> 0)); // 566f96: push ecx
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 566f97: movsx ecx, ax
        R.eax = ((R.ecx >>> 0)) | 0; // 566f9a: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 566f9c: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 566f9f: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 566fa1: lea edx, [eax + eax*2]
        R.ecx = (((R.esi + R.edx * 4 + 0xba95e) | 0)) | 0; // 566fa4: lea ecx, [esi + edx*4 + 0xba95e]
        R.call(0x5ee150, { n: 21, thisEcx: true, calleeClean: true }); // 566fab: call 0x5ee150
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 566fb0: movsx ecx, word ptr [esp + 0x18]
        R.eax = ((R.ecx >>> 0)) | 0; // 566fb5: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 566fb7: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 566fba: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 566fbc: mov ecx, dword ptr [esp + 0x48]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 566fc0: lea eax, [eax + eax*2]
        R.m.w32(((R.esi + R.eax * 4 + 0xba9b2) | 0) >>> 0, (R.ecx >>> 0)); // 566fc3: mov dword ptr [esi + eax*4 + 0xba9b2], ecx
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 566fca: movsx ecx, word ptr [esp + 0x18]
        R.eax = ((R.ecx >>> 0)) | 0; // 566fcf: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 566fd1: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 566fd4: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 566fd6: lea edx, [eax + eax*2]
        R.eax = (((R.esi + R.edx * 4 + 0xba95e) | 0)) | 0; // 566fd9: lea eax, [esi + edx*4 + 0xba95e]
        R.m.w32(((R.eax + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 566fe0: mov dword ptr [eax + 0x5c], ebx
        R.m.w32(((R.eax + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 566fe3: mov dword ptr [eax + 0x4c], ebx
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 566fe6: movsx ecx, word ptr [esp + 0x18]
        R.eax = ((R.ecx >>> 0)) | 0; // 566feb: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 566fed: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 566ff0: add eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 566ff2: lea eax, [eax + eax*2]
        R.ecx = (((R.esi + R.eax * 4 + 0xba95e) | 0)) | 0; // 566ff5: lea ecx, [esi + eax*4 + 0xba95e]
        R.call(0x567b00, { n: 2750, thisEcx: true, calleeClean: false }); // 566ffc: call 0x567b00
        pc = 0x567001; continue;
      case 0x567001:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 567001: mov ax, word ptr [esp + 0x20]
        R.edi = (R.pop()) | 0; // 567006: pop edi
        R.esi = (R.pop()) | 0; // 567007: pop esi
        R.ebp = (R.pop()) | 0; // 567008: pop ebp
        R.ebx = (R.pop()) | 0; // 567009: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 56700a: add esp, 0x2af8
        return R.ret(3); // 567010: ret 0xc
      case 0x567013:
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 567013: lea ecx, [esp + 0x78]
        R.push((R.ecx >>> 0)); // 567017: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 567018: mov ecx, ebp
        R.call(0x567d30, { n: 1, thisEcx: true, calleeClean: true }); // 56701a: call 0x567d30
        R.edx = (((R.esp + 0xa0) | 0)) | 0; // 56701f: lea edx, [esp + 0xa0]
        R.ecx = ((R.ebp >>> 0)) | 0; // 567026: mov ecx, ebp
        R.push((R.edx >>> 0)); // 567028: push edx
        R.call(0x567d30, { n: 1, thisEcx: true, calleeClean: true }); // 567029: call 0x567d30
        R.eax = (((R.esp + 0x404) | 0)) | 0; // 56702e: lea eax, [esp + 0x404]
        R.ecx = ((R.ebp >>> 0)) | 0; // 567035: mov ecx, ebp
        R.push((R.eax >>> 0)); // 567037: push eax
        R.call(0x567ff0, { n: 1, thisEcx: true, calleeClean: true }); // 567038: call 0x567ff0
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 56703d: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0xa0) | 0) >>> 0)) | 0; // 567041: mov edx, dword ptr [esp + 0xa0]
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 567048: mov eax, dword ptr [esp + 0x78]
        R.push((R.edx >>> 0)); // 56704c: push edx
        R.m.w32(((R.ecx + 0x12f551) | 0) >>> 0, (R.ebx >>> 0)); // 56704d: mov dword ptr [ecx + 0x12f551], ebx
        R.ecx = (((R.esp + 0x408) | 0)) | 0; // 567053: lea ecx, [esp + 0x408]
        R.push((R.eax >>> 0)); // 56705a: push eax
        R.push((R.ecx >>> 0)); // 56705b: push ecx
        R.call(0x5e76f0, { n: 3, thisEcx: false, calleeClean: false }); // 56705c: call 0x5e76f0
        R.eax = (R.m.u32(((0xb77c8c) | 0) >>> 0)) | 0; // 567061: mov eax, dword ptr [0xb77c8c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 567066: add esp, 0xc
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 567069: cmp eax, ebx
        if (R.zf) { pc = 0x567a0a; continue; } // 56706b: je 0x567a0a
        pc = 0x567071; continue;
      case 0x567071:
        R.push(0x1); // 567071: push 1
        R.call(0x5e8170, { n: 1, thisEcx: false, calleeClean: false }); // 567073: call 0x5e8170
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 567078: add esp, 4
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 56707b: or ax, 0xffff
        R.edi = (R.pop()) | 0; // 56707f: pop edi
        R.esi = (R.pop()) | 0; // 567080: pop esi
        R.ebp = (R.pop()) | 0; // 567081: pop ebp
        R.ebx = (R.pop()) | 0; // 567082: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 567083: add esp, 0x2af8
        return R.ret(3); // 567089: ret 0xc
      case 0x56708c:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 56708c: lea edx, [esp + 0x18]
        R.ecx = ((R.ebp >>> 0)) | 0; // 567090: mov ecx, ebp
        R.push((R.edx >>> 0)); // 567092: push edx
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 567093: call 0x567c80
        R.eax = (((R.esp + 0x6b) | 0)) | 0; // 567098: lea eax, [esp + 0x6b]
        R.ecx = ((R.ebp >>> 0)) | 0; // 56709c: mov ecx, ebp
        R.push((R.eax >>> 0)); // 56709e: push eax
        R.call(0x567be0, { n: 1, thisEcx: true, calleeClean: true }); // 56709f: call 0x567be0
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5670a4: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x12f53b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5670a8: mov ax, word ptr [ecx + 0x12f53b]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 5670af: cmp ax, bx
        if (R.zf) { pc = 0x5670d7; continue; } // 5670b2: je 0x5670d7
        pc = 0x5670b4; continue;
      case 0x5670b4:
        R.sub(R.m.u16(((R.ecx + 0x12e99e) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5670b4: cmp word ptr [ecx + 0x12e99e], ax
        if (!R.zf) { pc = 0x567a0a; continue; } // 5670bb: jne 0x567a0a
        pc = 0x5670c1; continue;
      case 0x5670c1:
        R.eax = ((R.ecx >>> 0)) | 0; // 5670c1: mov eax, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x12e9a0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5670c3: mov cx, word ptr [eax + 0x12e9a0]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x12f539) | 0) >>> 0), 16); // 5670ca: cmp cx, word ptr [eax + 0x12f539]
        if (!R.zf) { pc = 0x567a0a; continue; } // 5670d1: jne 0x567a0a
        pc = 0x5670d7; continue;
      case 0x5670d7:
        R.eax = (((R.m.u8(((R.esp + 0x6b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5670d7: movsx eax, byte ptr [esp + 0x6b]
        R.sub((R.eax >>> 0), 0xa, 32); // 5670dc: cmp eax, 0xa
        if (!R.cBE) { pc = 0x567a0a; continue; } // 5670df: ja 0x567a0a
        pc = 0x5670e5; continue;
      case 0x5670e5:
        pc = [0x5670ec, 0x567127, 0x5671d2, 0x56720d, 0x56726e, 0x5672cf, 0x56730a, 0x567348, 0x56737b, 0x5673c3, 0x5673fe][R.eax >>> 0]; continue; // 5670e5: jmp dword ptr [eax*4 + 0x567a88]
      case 0x5670ec:
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 5670ec: lea edx, [esp + 0x40]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5670f0: mov ecx, ebp
        R.push((R.edx >>> 0)); // 5670f2: push edx
        R.call(0x567f40, { n: 1, thisEcx: true, calleeClean: true }); // 5670f3: call 0x567f40
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 5670f8: movsx ecx, word ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5670fd: mov edx, dword ptr [esp + 0x10]
        R.eax = ((R.ecx >>> 0)) | 0; // 567101: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 567103: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 567106: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 567108: mov ecx, dword ptr [esp + 0x40]
        R.edi = (R.pop()) | 0; // 56710c: pop edi
        R.esi = (R.pop()) | 0; // 56710d: pop esi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 56710e: lea eax, [eax + eax*2]
        R.ebp = (R.pop()) | 0; // 567111: pop ebp
        R.ebx = (R.pop()) | 0; // 567112: pop ebx
        R.m.w32(((R.edx + R.eax * 4 + 0xba96a) | 0) >>> 0, (R.ecx >>> 0)); // 567113: mov dword ptr [edx + eax*4 + 0xba96a], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 56711a: or ax, 0xffff
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 56711e: add esp, 0x2af8
        return R.ret(3); // 567124: ret 0xc
      case 0x567127:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 567127: lea eax, [esp + 0x28]
        R.ecx = ((R.ebp >>> 0)) | 0; // 56712b: mov ecx, ebp
        R.push((R.eax >>> 0)); // 56712d: push eax
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 56712e: call 0x567c80
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 567133: lea ecx, [esp + 0x30]
        R.push((R.ecx >>> 0)); // 567137: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 567138: mov ecx, ebp
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 56713a: call 0x567c80
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 56713f: lea edx, [esp + 0x38]
        R.ecx = ((R.ebp >>> 0)) | 0; // 567143: mov ecx, ebp
        R.push((R.edx >>> 0)); // 567145: push edx
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 567146: call 0x567c80
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 56714b: lea eax, [esp + 0x2c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 56714f: mov ecx, ebp
        R.push((R.eax >>> 0)); // 567151: push eax
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 567152: call 0x567c80
        R.ecx = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 567157: movsx ecx, word ptr [esp + 0x2c]
        R.edx = (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) << 16 >> 16)) | 0; // 56715c: movsx edx, word ptr [esp + 0x38]
        R.eax = (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 567161: movsx eax, word ptr [esp + 0x30]
        R.push((R.ecx >>> 0)); // 567166: push ecx
        R.push((R.edx >>> 0)); // 567167: push edx
        R.ecx = (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 567168: movsx ecx, word ptr [esp + 0x30]
        R.push((R.eax >>> 0)); // 56716d: push eax
        R.push((R.ecx >>> 0)); // 56716e: push ecx
        R.ecx = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 56716f: movsx ecx, word ptr [esp + 0x28]
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 567174: mov esi, dword ptr [esp + 0x20]
        R.eax = ((R.ecx >>> 0)) | 0; // 567178: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 56717a: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 56717d: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 56717f: lea edx, [eax + eax*2]
        R.ecx = (((R.esi + R.edx * 4 + 0xba95e) | 0)) | 0; // 567182: lea ecx, [esi + edx*4 + 0xba95e]
        R.call(0x567ac0, { n: 4, thisEcx: true, calleeClean: true }); // 567189: call 0x567ac0
        R.eax = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 56718e: movsx eax, word ptr [esp + 0x2c]
        R.ecx = (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) << 16 >> 16)) | 0; // 567193: movsx ecx, word ptr [esp + 0x38]
        R.edx = (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 567198: movsx edx, word ptr [esp + 0x30]
        R.push((R.eax >>> 0)); // 56719d: push eax
        R.push((R.ecx >>> 0)); // 56719e: push ecx
        R.eax = (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 56719f: movsx eax, word ptr [esp + 0x30]
        R.ecx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 5671a4: movsx ecx, word ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 5671a9: push edx
        R.push((R.eax >>> 0)); // 5671aa: push eax
        R.eax = ((R.ecx >>> 0)) | 0; // 5671ab: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5671ad: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5671b0: add eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5671b2: lea ecx, [eax + eax*2]
        R.ecx = (((R.esi + R.ecx * 4 + 0xba95e) | 0)) | 0; // 5671b5: lea ecx, [esi + ecx*4 + 0xba95e]
        R.call(0x567ae0, { n: 4, thisEcx: true, calleeClean: true }); // 5671bc: call 0x567ae0
        R.edi = (R.pop()) | 0; // 5671c1: pop edi
        R.esi = (R.pop()) | 0; // 5671c2: pop esi
        R.ebp = (R.pop()) | 0; // 5671c3: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 5671c4: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 5671c8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 5671c9: add esp, 0x2af8
        return R.ret(3); // 5671cf: ret 0xc
      case 0x5671d2:
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 5671d2: lea edx, [esp + 0x34]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5671d6: mov ecx, ebp
        R.push((R.edx >>> 0)); // 5671d8: push edx
        R.call(0x567f40, { n: 1, thisEcx: true, calleeClean: true }); // 5671d9: call 0x567f40
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 5671de: movsx ecx, word ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5671e3: mov edx, dword ptr [esp + 0x10]
        R.eax = ((R.ecx >>> 0)) | 0; // 5671e7: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5671e9: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5671ec: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5671ee: mov ecx, dword ptr [esp + 0x34]
        R.edi = (R.pop()) | 0; // 5671f2: pop edi
        R.esi = (R.pop()) | 0; // 5671f3: pop esi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5671f4: lea eax, [eax + eax*2]
        R.ebp = (R.pop()) | 0; // 5671f7: pop ebp
        R.ebx = (R.pop()) | 0; // 5671f8: pop ebx
        R.m.w32(((R.edx + R.eax * 4 + 0xba996) | 0) >>> 0, (R.ecx >>> 0)); // 5671f9: mov dword ptr [edx + eax*4 + 0xba996], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 567200: or ax, 0xffff
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 567204: add esp, 0x2af8
        return R.ret(3); // 56720a: ret 0xc
      case 0x56720d:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 56720d: lea eax, [esp + 0x24]
        R.ecx = ((R.ebp >>> 0)) | 0; // 567211: mov ecx, ebp
        R.push((R.eax >>> 0)); // 567213: push eax
        R.call(0x567e90, { n: 1, thisEcx: true, calleeClean: true }); // 567214: call 0x567e90
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 567219: movsx ecx, word ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 56721e: mov edx, dword ptr [esp + 0x10]
        R.eax = ((R.ecx >>> 0)) | 0; // 567222: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 567224: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 567227: add eax, ecx
        R.push(0x1); // 567229: push 1
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 56722b: lea ecx, [eax + eax*2]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56722e: mov ax, word ptr [esp + 0x28]
        R.m.w16(((R.edx + R.ecx * 4 + 0xba9d0) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 567233: mov word ptr [edx + ecx*4 + 0xba9d0], ax
        R.ecx = (R.m.u32(((R.edx + 0x12f559) | 0) >>> 0)) | 0; // 56723b: mov ecx, dword ptr [edx + 0x12f559]
        R.push((R.ecx >>> 0)); // 567241: push ecx
        R.ecx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 567242: movsx ecx, word ptr [esp + 0x20]
        R.eax = ((R.ecx >>> 0)) | 0; // 567247: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 567249: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 56724c: add eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 56724e: lea eax, [eax + eax*2]
        R.ecx = (((R.edx + R.eax * 4 + 0xba95e) | 0)) | 0; // 567251: lea ecx, [edx + eax*4 + 0xba95e]
        R.call(0x5eef80, { n: 2, thisEcx: true, calleeClean: true }); // 567258: call 0x5eef80
        R.edi = (R.pop()) | 0; // 56725d: pop edi
        R.esi = (R.pop()) | 0; // 56725e: pop esi
        R.ebp = (R.pop()) | 0; // 56725f: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 567260: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 567264: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 567265: add esp, 0x2af8
        return R.ret(3); // 56726b: ret 0xc
      case 0x56726e:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 56726e: lea ecx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 567272: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 567273: mov ecx, ebp
        R.call(0x567e90, { n: 1, thisEcx: true, calleeClean: true }); // 567275: call 0x567e90
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 56727a: movsx ecx, word ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 56727f: mov edx, dword ptr [esp + 0x10]
        R.eax = ((R.ecx >>> 0)) | 0; // 567283: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 567285: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 567288: add eax, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56728a: mov cx, word ptr [esp + 0x24]
        R.push(0x2); // 56728f: push 2
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 567291: lea eax, [eax + eax*2]
        R.m.w16(((R.edx + R.eax * 4 + 0xba9d2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 567294: mov word ptr [edx + eax*4 + 0xba9d2], cx
        pc = 0x56729c; continue;
      case 0x56729c:
        R.ecx = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 56729c: movsx ecx, word ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x12f559) | 0) >>> 0)) | 0; // 5672a1: mov eax, dword ptr [edx + 0x12f559]
        R.push((R.eax >>> 0)); // 5672a7: push eax
        R.eax = ((R.ecx >>> 0)) | 0; // 5672a8: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5672aa: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5672ad: add eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5672af: lea ecx, [eax + eax*2]
        R.ecx = (((R.edx + R.ecx * 4 + 0xba95e) | 0)) | 0; // 5672b2: lea ecx, [edx + ecx*4 + 0xba95e]
        R.call(0x5eef80, { n: 2, thisEcx: true, calleeClean: true }); // 5672b9: call 0x5eef80
        R.edi = (R.pop()) | 0; // 5672be: pop edi
        R.esi = (R.pop()) | 0; // 5672bf: pop esi
        R.ebp = (R.pop()) | 0; // 5672c0: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 5672c1: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 5672c5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 5672c6: add esp, 0x2af8
        return R.ret(3); // 5672cc: ret 0xc
      case 0x5672cf:
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 5672cf: lea edx, [esp + 0x4c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5672d3: mov ecx, ebp
        R.push((R.edx >>> 0)); // 5672d5: push edx
        R.call(0x567f40, { n: 1, thisEcx: true, calleeClean: true }); // 5672d6: call 0x567f40
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 5672db: movsx ecx, word ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5672e0: mov edx, dword ptr [esp + 0x10]
        R.eax = ((R.ecx >>> 0)) | 0; // 5672e4: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5672e6: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5672e9: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5672eb: mov ecx, dword ptr [esp + 0x4c]
        R.edi = (R.pop()) | 0; // 5672ef: pop edi
        R.esi = (R.pop()) | 0; // 5672f0: pop esi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5672f1: lea eax, [eax + eax*2]
        R.ebp = (R.pop()) | 0; // 5672f4: pop ebp
        R.ebx = (R.pop()) | 0; // 5672f5: pop ebx
        R.m.w32(((R.edx + R.eax * 4 + 0xba99a) | 0) >>> 0, (R.ecx >>> 0)); // 5672f6: mov dword ptr [edx + eax*4 + 0xba99a], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 5672fd: or ax, 0xffff
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 567301: add esp, 0x2af8
        return R.ret(3); // 567307: ret 0xc
      case 0x56730a:
        R.eax = (((R.esp + 0x15) | 0)) | 0; // 56730a: lea eax, [esp + 0x15]
        R.ecx = ((R.ebp >>> 0)) | 0; // 56730e: mov ecx, ebp
        R.push((R.eax >>> 0)); // 567310: push eax
        R.call(0x567be0, { n: 1, thisEcx: true, calleeClean: true }); // 567311: call 0x567be0
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 567316: movsx ecx, word ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56731b: movsx dx, byte ptr [esp + 0x15]
        R.eax = ((R.ecx >>> 0)) | 0; // 567321: mov eax, ecx
        R.edi = (R.pop()) | 0; // 567323: pop edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 567324: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 567327: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 567329: mov ecx, dword ptr [esp + 0xc]
        R.esi = (R.pop()) | 0; // 56732d: pop esi
        R.ebp = (R.pop()) | 0; // 56732e: pop ebp
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 56732f: lea eax, [eax + eax*2]
        R.ebx = (R.pop()) | 0; // 567332: pop ebx
        R.m.w16(((R.ecx + R.eax * 4 + 0xba9d4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 567333: mov word ptr [ecx + eax*4 + 0xba9d4], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 56733b: or ax, 0xffff
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 56733f: add esp, 0x2af8
        return R.ret(3); // 567345: ret 0xc
      case 0x567348:
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 567348: lea edx, [esp + 0x24]
        R.ecx = ((R.ebp >>> 0)) | 0; // 56734c: mov ecx, ebp
        R.push((R.edx >>> 0)); // 56734e: push edx
        R.call(0x567e90, { n: 1, thisEcx: true, calleeClean: true }); // 56734f: call 0x567e90
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 567354: movsx ecx, word ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 567359: mov edx, dword ptr [esp + 0x10]
        R.eax = ((R.ecx >>> 0)) | 0; // 56735d: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 56735f: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 567362: add eax, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 567364: mov cx, word ptr [esp + 0x24]
        R.push(0x4); // 567369: push 4
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 56736b: lea eax, [eax + eax*2]
        R.m.w16(((R.edx + R.eax * 4 + 0xba9d6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 56736e: mov word ptr [edx + eax*4 + 0xba9d6], cx
        pc = 0x56729c; continue; // 567376: jmp 0x56729c
      case 0x56737b:
        R.edx = (((R.esp + 0x404) | 0)) | 0; // 56737b: lea edx, [esp + 0x404]
        R.ecx = ((R.ebp >>> 0)) | 0; // 567382: mov ecx, ebp
        R.push((R.edx >>> 0)); // 567384: push edx
        R.call(0x567ff0, { n: 1, thisEcx: true, calleeClean: true }); // 567385: call 0x567ff0
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 56738a: movsx ecx, word ptr [esp + 0x18]
        R.eax = (((R.esp + 0x404) | 0)) | 0; // 56738f: lea eax, [esp + 0x404]
        R.push((R.ebx >>> 0)); // 567396: push ebx
        R.push((R.eax >>> 0)); // 567397: push eax
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 567398: mov edx, dword ptr [esp + 0x18]
        R.eax = ((R.ecx >>> 0)) | 0; // 56739c: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 56739e: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5673a1: add eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5673a3: lea ecx, [eax + eax*2]
        R.ecx = (((R.edx + R.ecx * 4 + 0xba95e) | 0)) | 0; // 5673a6: lea ecx, [edx + ecx*4 + 0xba95e]
        R.call(0x5eed50, { n: 2, thisEcx: true, calleeClean: true }); // 5673ad: call 0x5eed50
        R.edi = (R.pop()) | 0; // 5673b2: pop edi
        R.esi = (R.pop()) | 0; // 5673b3: pop esi
        R.ebp = (R.pop()) | 0; // 5673b4: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 5673b5: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 5673b9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 5673ba: add esp, 0x2af8
        return R.ret(3); // 5673c0: ret 0xc
      case 0x5673c3:
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 5673c3: lea eax, [esp + 0x58]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5673c7: mov ecx, ebp
        R.push((R.eax >>> 0)); // 5673c9: push eax
        R.call(0x567d30, { n: 1, thisEcx: true, calleeClean: true }); // 5673ca: call 0x567d30
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 5673cf: movsx ecx, word ptr [esp + 0x18]
        R.eax = ((R.ecx >>> 0)) | 0; // 5673d4: mov eax, ecx
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 5673d6: mov edx, dword ptr [esp + 0x58]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5673da: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5673dd: add eax, ecx
        R.edi = (R.pop()) | 0; // 5673df: pop edi
        R.esi = (R.pop()) | 0; // 5673e0: pop esi
        R.ebp = (R.pop()) | 0; // 5673e1: pop ebp
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5673e2: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5673e5: mov eax, dword ptr [esp + 4]
        R.ebx = (R.pop()) | 0; // 5673e9: pop ebx
        R.m.w32(((R.eax + R.ecx * 4 + 0xba966) | 0) >>> 0, (R.edx >>> 0)); // 5673ea: mov dword ptr [eax + ecx*4 + 0xba966], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 5673f1: or ax, 0xffff
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 5673f5: add esp, 0x2af8
        return R.ret(3); // 5673fb: ret 0xc
      case 0x5673fe:
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 5673fe: lea ecx, [esp + 0x54]
        R.push((R.ecx >>> 0)); // 567402: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 567403: mov ecx, ebp
        R.call(0x567de0, { n: 1, thisEcx: true, calleeClean: true }); // 567405: call 0x567de0
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 56740a: movsx ecx, word ptr [esp + 0x18]
        R.eax = ((R.ecx >>> 0)) | 0; // 56740f: mov eax, ecx
        R.edi = (R.pop()) | 0; // 567411: pop edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 567412: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 567415: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 567417: mov ecx, dword ptr [esp + 0xc]
        R.esi = (R.pop()) | 0; // 56741b: pop esi
        R.ebp = (R.pop()) | 0; // 56741c: pop ebp
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 56741d: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 567420: mov eax, dword ptr [esp + 0x48]
        R.ebx = (R.pop()) | 0; // 567424: pop ebx
        R.m.w32(((R.ecx + R.edx * 4 + 0xba9a6) | 0) >>> 0, (R.eax >>> 0)); // 567425: mov dword ptr [ecx + edx*4 + 0xba9a6], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 56742c: or ax, 0xffff
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 567430: add esp, 0x2af8
        return R.ret(3); // 567436: ret 0xc
      case 0x567439:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 567439: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x12f53b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56743d: mov cx, word ptr [eax + 0x12f53b]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 567444: cmp cx, bx
        if (R.zf) { pc = 0x56746a; continue; } // 567447: je 0x56746a
        pc = 0x567449; continue;
      case 0x567449:
        R.sub(R.m.u16(((R.eax + 0x12e99e) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 567449: cmp word ptr [eax + 0x12e99e], cx
        if (!R.zf) { pc = 0x567a0a; continue; } // 567450: jne 0x567a0a
        pc = 0x567456; continue;
      case 0x567456:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x12e9a0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 567456: mov dx, word ptr [eax + 0x12e9a0]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x12f539) | 0) >>> 0), 16); // 56745d: cmp dx, word ptr [eax + 0x12f539]
        if (!R.zf) { pc = 0x567a0a; continue; } // 567464: jne 0x567a0a
        pc = 0x56746a; continue;
      case 0x56746a:
        R.ecx = (R.m.u32(((R.eax + 0x12f545) | 0) >>> 0)) | 0; // 56746a: mov ecx, dword ptr [eax + 0x12f545]
        R.m.w32(((R.eax + 0x12f551) | 0) >>> 0, 0x1); // 567470: mov dword ptr [eax + 0x12f551], 1
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 56747a: cmp ecx, ebx
        R.m.w32(((R.eax + 0x12f4fa) | 0) >>> 0, (R.ebx >>> 0)); // 56747c: mov dword ptr [eax + 0x12f4fa], ebx
        if (R.zf) { pc = 0x567a0a; continue; } // 567482: je 0x567a0a
        pc = 0x567488; continue;
      case 0x567488:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 567488: mov ecx, dword ptr [esp + 0x10]
        R.push(0xffffffff); // 56748c: push -1
        R.push(0xffffffff); // 56748e: push -1
        R.push(0xffffffff); // 567490: push -1
        R.push(0xffffffff); // 567492: push -1
        R.call(0x55f300, { n: 4, thisEcx: true, calleeClean: true }); // 567494: call 0x55f300
        R.edi = (R.pop()) | 0; // 567499: pop edi
        R.esi = (R.pop()) | 0; // 56749a: pop esi
        R.ebp = (R.pop()) | 0; // 56749b: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 56749c: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 5674a0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 5674a1: add esp, 0x2af8
        return R.ret(3); // 5674a7: ret 0xc
      case 0x5674aa:
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 5674aa: lea eax, [esp + 0x48]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5674ae: mov ecx, ebp
        R.push((R.eax >>> 0)); // 5674b0: push eax
        R.call(0x567de0, { n: 1, thisEcx: true, calleeClean: true }); // 5674b1: call 0x567de0
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 5674b6: lea ecx, [esp + 0xa8]
        R.push((R.ecx >>> 0)); // 5674bd: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5674be: mov ecx, ebp
        R.call(0x567be0, { n: 1, thisEcx: true, calleeClean: true }); // 5674c0: call 0x567be0
        R.edx = (((R.esp + 0x16) | 0)) | 0; // 5674c5: lea edx, [esp + 0x16]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5674c9: mov ecx, ebp
        R.push((R.edx >>> 0)); // 5674cb: push edx
        R.call(0x567be0, { n: 1, thisEcx: true, calleeClean: true }); // 5674cc: call 0x567be0
        R.eax = (((R.esp + 0x404) | 0)) | 0; // 5674d1: lea eax, [esp + 0x404]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5674d8: mov ecx, ebp
        R.push((R.eax >>> 0)); // 5674da: push eax
        R.call(0x567ff0, { n: 1, thisEcx: true, calleeClean: true }); // 5674db: call 0x567ff0
        R.eax = (R.m.u32(((0xdd7eec) | 0) >>> 0)) | 0; // 5674e0: mov eax, dword ptr [0xdd7eec]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0xff); // 5674e5: mov byte ptr [esp + 0x3c], 0xff
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5674ea: cmp eax, ebx
        if (R.zf) { pc = 0x567536; continue; } // 5674ec: je 0x567536
        pc = 0x5674ee; continue;
      case 0x5674ee:
        R.ecx = (((R.esp + 0x404) | 0)) | 0; // 5674ee: lea ecx, [esp + 0x404]
        R.push((R.ebx >>> 0)); // 5674f5: push ebx
        R.push((R.ecx >>> 0)); // 5674f6: push ecx
        R.call(0x5680f0, { n: 2, thisEcx: true, calleeClean: false }); // 5674f7: call 0x5680f0
        R.edx = (((R.m.u8(((R.esp + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 5674fc: movsx edx, byte ptr [esp + 0x1e]
        R.ecx = (R.m.u32(((R.esp + 0xb0) | 0) >>> 0)) | 0; // 567501: mov ecx, dword ptr [esp + 0xb0]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 567508: add esp, 8
        R.eax = (((R.esp + 0x404) | 0)) | 0; // 56750b: lea eax, [esp + 0x404]
        R.push((R.edx >>> 0)); // 567512: push edx
        R.push((R.eax >>> 0)); // 567513: push eax
        R.push((R.ecx >>> 0)); // 567514: push ecx
        R.ecx = (R.m.u32(((0xdd7eec) | 0) >>> 0)) | 0; // 567515: mov ecx, dword ptr [0xdd7eec]
        R.call(0x84cbc0, { n: 3, thisEcx: true, calleeClean: true }); // 56751b: call 0x84cbc0
        R.ecx = (R.m.u32(((0xdd7eec) | 0) >>> 0)) | 0; // 567520: mov ecx, dword ptr [0xdd7eec]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 567526: mov byte ptr [esp + 0x3c], al
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 56752a: mov edx, dword ptr [esp + 0x3c]
        R.push(0x64); // 56752e: push 0x64
        R.push((R.edx >>> 0)); // 567530: push edx
        R.call(0x84ccc0, { n: 2, thisEcx: true, calleeClean: true }); // 567531: call 0x84ccc0
        pc = 0x567536; continue;
      case 0x567536:
        R.push(0xd); // 567536: push 0xd
        R.ecx = (0xae28f8) | 0; // 567538: mov ecx, 0xae28f8
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.ebx >>> 0)); // 56753d: mov dword ptr [0xae28fc], ebx
        R.call(0x560140, { n: 1, thisEcx: true, calleeClean: true }); // 567543: call 0x560140
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 567548: mov eax, dword ptr [esp + 0x48]
        R.ecx = (0xae28f8) | 0; // 56754c: mov ecx, 0xae28f8
        R.push((R.eax >>> 0)); // 567551: push eax
        R.call(0x567b40, { n: 1, thisEcx: true, calleeClean: true }); // 567552: call 0x567b40
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 567557: mov ecx, dword ptr [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 56755b: push ecx
        R.ecx = (0xae28f8) | 0; // 56755c: mov ecx, 0xae28f8
        R.call(0x560140, { n: 1, thisEcx: true, calleeClean: true }); // 567561: call 0x560140
        R.eax = (R.m.u32(((R.esp + 0x2b10) | 0) >>> 0)) | 0; // 567566: mov eax, dword ptr [esp + 0x2b10]
        R.ecx = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 56756d: mov ecx, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 567573: mov edx, dword ptr [0xae28f8]
        R.push((R.eax >>> 0)); // 567579: push eax
        R.push((R.ecx >>> 0)); // 56757a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2b14) | 0) >>> 0)) | 0; // 56757b: mov ecx, dword ptr [esp + 0x2b14]
        R.push((R.edx >>> 0)); // 567582: push edx
        R.m.w16(((0xae2914) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 567583: mov word ptr [0xae2914], ax
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 567589: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56758e: test eax, eax
        if (!R.zf) { pc = 0x567a0a; continue; } // 567590: jne 0x567a0a
        pc = 0x567596; continue;
      case 0x567596:
        R.eax = (((R.esp + 0xc4) | 0)) | 0; // 567596: lea eax, [esp + 0xc4]
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 56759d: lea ecx, [esp + 0x1c4]
        R.push((R.eax >>> 0)); // 5675a4: push eax
        R.push((R.ecx >>> 0)); // 5675a5: push ecx
        R.push((R.ebx >>> 0)); // 5675a6: push ebx
        R.push((R.ebx >>> 0)); // 5675a7: push ebx
        R.push(0x9c36ec); // 5675a8: push 0x9c36ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5675ad: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5675b2: add esp, 0x14
        R.edx = (((R.esp + 0xc4) | 0)) | 0; // 5675b5: lea edx, [esp + 0xc4]
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 5675bc: lea eax, [esp + 0x1c4]
        R.push(0xb30); // 5675c3: push 0xb30
        R.push((R.edx >>> 0)); // 5675c8: push edx
        R.push((R.eax >>> 0)); // 5675c9: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5675ca: call 0x90d130
        R.push((R.eax >>> 0)); // 5675cf: push eax
        R.push(0x9870e8); // 5675d0: push 0x9870e8
        R.push(0xae24d0); // 5675d5: push 0xae24d0
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 5675da: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5675df: add esp, 0x18
        R.push(0x9c3814); // 5675e2: push 0x9c3814
        R.push(0xae28bc); // 5675e7: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5675ec: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5675f1: add esp, 8
        R.push(0xae24d0); // 5675f4: push 0xae24d0
        R.push(0x9c37b0); // 5675f9: push 0x9c37b0
        R.push(0xae26c4); // 5675fe: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 567603: call 0x66f4e0
        R.push((R.ebx >>> 0)); // 567608: push ebx
        R.push(0xae26c4); // 567609: push 0xae26c4
        R.push(0xae28bc); // 56760e: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 567613: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 567618: add esp, 0x18
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 56761b: or ax, 0xffff
        R.edi = (R.pop()) | 0; // 56761f: pop edi
        R.esi = (R.pop()) | 0; // 567620: pop esi
        R.ebp = (R.pop()) | 0; // 567621: pop ebp
        R.ebx = (R.pop()) | 0; // 567622: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 567623: add esp, 0x2af8
        return R.ret(3); // 567629: ret 0xc
      case 0x56762c:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 56762c: lea ecx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 567630: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 567631: mov ecx, ebp
        R.call(0x567be0, { n: 1, thisEcx: true, calleeClean: true }); // 567633: call 0x567be0
        R.ecx = (R.m.u32(((0xdd7eec) | 0) >>> 0)) | 0; // 567638: mov ecx, dword ptr [0xdd7eec]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 56763e: cmp ecx, ebx
        if (R.zf) { pc = 0x567a0a; continue; } // 567640: je 0x567a0a
        pc = 0x567646; continue;
      case 0x567646:
        R.sub(R.m.u8(((R.esp + 0x3c) | 0) >>> 0), 0xff, 8); // 567646: cmp byte ptr [esp + 0x3c], 0xff
        if (!R.zf) { pc = 0x567663; continue; } // 56764b: jne 0x567663
        pc = 0x56764d; continue;
      case 0x56764d:
        R.call(0x84cb10, { n: 2750, thisEcx: true, calleeClean: false }); // 56764d: call 0x84cb10
        R.edi = (R.pop()) | 0; // 567652: pop edi
        R.esi = (R.pop()) | 0; // 567653: pop esi
        R.ebp = (R.pop()) | 0; // 567654: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 567655: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 567659: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 56765a: add esp, 0x2af8
        return R.ret(3); // 567660: ret 0xc
      case 0x567663:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 567663: mov edx, dword ptr [esp + 0x3c]
        R.push((R.edx >>> 0)); // 567667: push edx
        R.call(0x84cb70, { n: 1, thisEcx: true, calleeClean: true }); // 567668: call 0x84cb70
        R.edi = (R.pop()) | 0; // 56766d: pop edi
        R.esi = (R.pop()) | 0; // 56766e: pop esi
        R.ebp = (R.pop()) | 0; // 56766f: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 567670: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 567674: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 567675: add esp, 0x2af8
        return R.ret(3); // 56767b: ret 0xc
      case 0x56767e:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 56767e: lea eax, [esp + 0x3c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 567682: mov ecx, ebp
        R.push((R.eax >>> 0)); // 567684: push eax
        R.call(0x567be0, { n: 1, thisEcx: true, calleeClean: true }); // 567685: call 0x567be0
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 56768a: lea ecx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 56768e: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 56768f: mov ecx, ebp
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 567691: call 0x567c80
        R.ecx = (R.m.u32(((0xdd7eec) | 0) >>> 0)) | 0; // 567696: mov ecx, dword ptr [0xdd7eec]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 56769c: cmp ecx, ebx
        if (R.zf) { pc = 0x567a0a; continue; } // 56769e: je 0x567a0a
        pc = 0x5676a4; continue;
      case 0x5676a4:
        R.edx = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 5676a4: movsx edx, word ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5676a9: mov eax, dword ptr [esp + 0x3c]
        R.push((R.edx >>> 0)); // 5676ad: push edx
        R.push((R.eax >>> 0)); // 5676ae: push eax
        R.call(0x84ccc0, { n: 2, thisEcx: true, calleeClean: true }); // 5676af: call 0x84ccc0
        R.edi = (R.pop()) | 0; // 5676b4: pop edi
        R.esi = (R.pop()) | 0; // 5676b5: pop esi
        R.ebp = (R.pop()) | 0; // 5676b6: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 5676b7: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 5676bb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 5676bc: add esp, 0x2af8
        return R.ret(3); // 5676c2: ret 0xc
      case 0x5676c5:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 5676c5: lea ecx, [esp + 0x48]
        R.push((R.ecx >>> 0)); // 5676c9: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5676ca: mov ecx, ebp
        R.call(0x567de0, { n: 1, thisEcx: true, calleeClean: true }); // 5676cc: call 0x567de0
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 5676d1: lea edx, [esp + 0x3c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5676d5: mov ecx, ebp
        R.push((R.edx >>> 0)); // 5676d7: push edx
        R.call(0x567be0, { n: 1, thisEcx: true, calleeClean: true }); // 5676d8: call 0x567be0
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5676dd: mov eax, dword ptr [esp + 0x48]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5676e1: mov ecx, dword ptr [esp + 0x3c]
        R.push((R.eax >>> 0)); // 5676e5: push eax
        R.push((R.ecx >>> 0)); // 5676e6: push ecx
        R.ecx = (0xb74450) | 0; // 5676e7: mov ecx, 0xb74450
        R.call(0x802cb0, { n: 2, thisEcx: true, calleeClean: true }); // 5676ec: call 0x802cb0
        R.edi = (R.pop()) | 0; // 5676f1: pop edi
        R.esi = (R.pop()) | 0; // 5676f2: pop esi
        R.ebp = (R.pop()) | 0; // 5676f3: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 5676f4: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 5676f8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 5676f9: add esp, 0x2af8
        return R.ret(3); // 5676ff: ret 0xc
      case 0x567702:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 567702: lea edx, [esp + 0x3c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 567706: mov ecx, ebp
        R.push((R.edx >>> 0)); // 567708: push edx
        R.call(0x567be0, { n: 1, thisEcx: true, calleeClean: true }); // 567709: call 0x567be0
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 56770e: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (0xb74450) | 0; // 567712: mov ecx, 0xb74450
        R.push((R.eax >>> 0)); // 567717: push eax
        R.call(0x802ce0, { n: 1, thisEcx: true, calleeClean: true }); // 567718: call 0x802ce0
        R.edi = (R.pop()) | 0; // 56771d: pop edi
        R.esi = (R.pop()) | 0; // 56771e: pop esi
        R.ebp = (R.pop()) | 0; // 56771f: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 567720: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 567724: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 567725: add esp, 0x2af8
        return R.ret(3); // 56772b: ret 0xc
      case 0x56772e:
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 56772e: lea ecx, [esp + 0x50]
        R.push((R.ecx >>> 0)); // 567732: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 567733: mov ecx, ebp
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 567735: call 0x567c80
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 56773a: lea edx, [esp + 0x78]
        R.ecx = ((R.ebp >>> 0)) | 0; // 56773e: mov ecx, ebp
        R.push((R.edx >>> 0)); // 567740: push edx
        R.call(0x567d30, { n: 1, thisEcx: true, calleeClean: true }); // 567741: call 0x567d30
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 567746: mov eax, dword ptr [esp + 0x78]
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 56774a: mov ecx, dword ptr [esp + 0x50]
        R.push((R.eax >>> 0)); // 56774e: push eax
        R.push((R.ecx >>> 0)); // 56774f: push ecx
        R.ecx = (0xb74450) | 0; // 567750: mov ecx, 0xb74450
        R.call(0x5680b0, { n: 2, thisEcx: true, calleeClean: true }); // 567755: call 0x5680b0
        R.edi = (R.pop()) | 0; // 56775a: pop edi
        R.esi = (R.pop()) | 0; // 56775b: pop esi
        R.ebp = (R.pop()) | 0; // 56775c: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 56775d: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 567761: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 567762: add esp, 0x2af8
        return R.ret(3); // 567768: ret 0xc
      case 0x56776b:
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 56776b: lea edx, [esp + 0x50]
        R.ecx = ((R.ebp >>> 0)) | 0; // 56776f: mov ecx, ebp
        R.push((R.edx >>> 0)); // 567771: push edx
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 567772: call 0x567c80
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 567777: lea eax, [esp + 0x78]
        R.ecx = ((R.ebp >>> 0)) | 0; // 56777b: mov ecx, ebp
        R.push((R.eax >>> 0)); // 56777d: push eax
        R.call(0x567d30, { n: 1, thisEcx: true, calleeClean: true }); // 56777e: call 0x567d30
        R.eax = (((R.m.u16(((R.esp + 0x50) | 0) >>> 0)) << 16 >> 16)) | 0; // 567783: movsx eax, word ptr [esp + 0x50]
        R.ecx = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 567788: mov ecx, dword ptr [esp + 0x78]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 56778c: lea edx, [eax + eax*2]
        R.push((R.ecx >>> 0)); // 56778f: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 567790: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 567794: shl edx, 6
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 567797: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 567799: shl edx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 56779c: add ecx, edx
        R.ecx = (((R.eax + R.ecx + 0x4) | 0)) | 0; // 56779e: lea ecx, [eax + ecx + 4]
        R.call(0x403320, { n: 1, thisEcx: true, calleeClean: true }); // 5677a2: call 0x403320
        R.edi = (R.pop()) | 0; // 5677a7: pop edi
        R.esi = (R.pop()) | 0; // 5677a8: pop esi
        R.ebp = (R.pop()) | 0; // 5677a9: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 5677aa: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 5677ae: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 5677af: add esp, 0x2af8
        return R.ret(3); // 5677b5: ret 0xc
      case 0x5677b8:
        R.edi = (R.pop()) | 0; // 5677b8: pop edi
        R.esi = (R.pop()) | 0; // 5677b9: pop esi
        R.m.w32(((0xb67a0c) | 0) >>> 0, (R.ebx >>> 0)); // 5677ba: mov dword ptr [0xb67a0c], ebx
        R.ebp = (R.pop()) | 0; // 5677c0: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 5677c1: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 5677c5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 5677c6: add esp, 0x2af8
        return R.ret(3); // 5677cc: ret 0xc
      case 0x5677cf:
        R.edi = (R.pop()) | 0; // 5677cf: pop edi
        R.esi = (R.pop()) | 0; // 5677d0: pop esi
        R.m.w32(((0xb67a1c) | 0) >>> 0, (R.ebx >>> 0)); // 5677d1: mov dword ptr [0xb67a1c], ebx
        R.ebp = (R.pop()) | 0; // 5677d7: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 5677d8: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 5677dc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 5677dd: add esp, 0x2af8
        return R.ret(3); // 5677e3: ret 0xc
      case 0x5677e6:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5677e6: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5677ea: mov ecx, ebp
        R.eax = (R.add((R.eax >>> 0), 0x12f501, 32)) | 0; // 5677ec: add eax, 0x12f501
        R.push((R.eax >>> 0)); // 5677f1: push eax
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 5677f2: call 0x567c80
        R.edi = (R.pop()) | 0; // 5677f7: pop edi
        R.esi = (R.pop()) | 0; // 5677f8: pop esi
        R.ebp = (R.pop()) | 0; // 5677f9: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 5677fa: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 5677fe: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 5677ff: add esp, 0x2af8
        return R.ret(3); // 567805: ret 0xc
      case 0x567808:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 567808: mov ecx, dword ptr [esp + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), 0x12f503, 32)) | 0; // 56780c: add ecx, 0x12f503
        R.push((R.ecx >>> 0)); // 567812: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 567813: mov ecx, ebp
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 567815: call 0x567c80
        R.edi = (R.pop()) | 0; // 56781a: pop edi
        R.esi = (R.pop()) | 0; // 56781b: pop esi
        R.ebp = (R.pop()) | 0; // 56781c: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 56781d: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 567821: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 567822: add esp, 0x2af8
        return R.ret(3); // 567828: ret 0xc
      case 0x56782b:
        R.push((R.ebx >>> 0)); // 56782b: push ebx
        R.push((R.ebx >>> 0)); // 56782c: push ebx
        R.push((R.ebx >>> 0)); // 56782d: push ebx
        R.ecx = (0xdd7ee8) | 0; // 56782e: mov ecx, 0xdd7ee8
        R.call(0x84c830, { n: 3, thisEcx: false, calleeClean: true }); // 567833: call 0x84c830
        R.edi = (R.pop()) | 0; // 567838: pop edi
        R.esi = (R.pop()) | 0; // 567839: pop esi
        R.ebp = (R.pop()) | 0; // 56783a: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 56783b: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 56783f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 567840: add esp, 0x2af8
        return R.ret(3); // 567846: ret 0xc
      case 0x567849:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 567849: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x12f529) | 0) >>> 0)) | 0; // 56784d: mov eax, dword ptr [edx + 0x12f529]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 567853: cmp eax, ebx
        if (R.zf) { pc = 0x567a0a; continue; } // 567855: je 0x567a0a
        pc = 0x56785b; continue;
      case 0x56785b:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56785b: mov cx, word ptr [eax + 8]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 56785f: mov edx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 567862: mov eax, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 567864: push ecx
        R.push((R.edx >>> 0)); // 567865: push edx
        R.push((R.eax >>> 0)); // 567866: push eax
        R.ecx = (0xdd7ee8) | 0; // 567867: mov ecx, 0xdd7ee8
        R.call(0x84c830, { n: 3, thisEcx: false, calleeClean: true }); // 56786c: call 0x84c830
        R.edi = (R.pop()) | 0; // 567871: pop edi
        R.esi = (R.pop()) | 0; // 567872: pop esi
        R.ebp = (R.pop()) | 0; // 567873: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 567874: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 567878: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 567879: add esp, 0x2af8
        return R.ret(3); // 56787f: ret 0xc
      case 0x567882:
        R.push(0xa); // 567882: push 0xa
        R.push(0x1); // 567884: push 1
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 567886: call 0x945501
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 56788b: mov ecx, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 56788f: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 567892: cmp eax, ebx
        R.m.w32(((R.ecx + 0x12f529) | 0) >>> 0, (R.eax >>> 0)); // 567894: mov dword ptr [ecx + 0x12f529], eax
        if (R.zf) { pc = 0x567a0a; continue; } // 56789a: je 0x567a0a
        pc = 0x5678a0; continue;
      case 0x5678a0:
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 5678a0: add eax, 8
        R.ecx = ((R.ebp >>> 0)) | 0; // 5678a3: mov ecx, ebp
        R.push((R.eax >>> 0)); // 5678a5: push eax
        R.call(0x567c80, { n: 1, thisEcx: true, calleeClean: true }); // 5678a6: call 0x567c80
        R.edi = (R.pop()) | 0; // 5678ab: pop edi
        R.esi = (R.pop()) | 0; // 5678ac: pop esi
        R.ebp = (R.pop()) | 0; // 5678ad: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 5678ae: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 5678b2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 5678b3: add esp, 0x2af8
        return R.ret(3); // 5678b9: ret 0xc
      case 0x5678bc:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5678bc: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x12f529) | 0) >>> 0)) | 0; // 5678c0: mov eax, dword ptr [edx + 0x12f529]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5678c6: cmp eax, ebx
        if (R.zf) { pc = 0x567a0a; continue; } // 5678c8: je 0x567a0a
        pc = 0x5678ce; continue;
      case 0x5678ce:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5678ce: mov ecx, dword ptr [eax + 4]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5678d1: xor esi, esi
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5678d3: cmp ecx, ebx
        if (R.cLE) { pc = 0x5678fc; continue; } // 5678d5: jle 0x5678fc
        pc = 0x5678d7; continue;
      case 0x5678d7:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5678d7: xor ecx, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 5678d9: mov edi, edx
        pc = 0x5678db; continue;
      case 0x5678db:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5678db: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 5678dd: mov ecx, dword ptr [eax + ecx*4]
        R.push((R.ecx >>> 0)); // 5678e0: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5678e1: call 0x9452ca
        R.eax = (R.m.u32(((R.edi + 0x12f529) | 0) >>> 0)) | 0; // 5678e6: mov eax, dword ptr [edi + 0x12f529]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5678ec: add esp, 4
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5678ef: inc esi
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5678f0: mov edx, dword ptr [eax + 4]
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5678f3: movsx ecx, si
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5678f6: cmp ecx, edx
        if (R.cL) { pc = 0x5678db; continue; } // 5678f8: jl 0x5678db
        pc = 0x5678fa; continue;
      case 0x5678fa:
        pc = 0x567900; continue; // 5678fa: jmp 0x567900
      case 0x5678fc:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5678fc: mov edi, dword ptr [esp + 0x10]
        pc = 0x567900; continue;
      case 0x567900:
        R.edx = (R.m.u32(((R.edi + 0x12f529) | 0) >>> 0)) | 0; // 567900: mov edx, dword ptr [edi + 0x12f529]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 567906: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 567908: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 567909: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56790e: add esp, 4
        R.m.w32(((R.edi + 0x12f529) | 0) >>> 0, (R.ebx >>> 0)); // 567911: mov dword ptr [edi + 0x12f529], ebx
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 567917: or ax, 0xffff
        R.edi = (R.pop()) | 0; // 56791b: pop edi
        R.esi = (R.pop()) | 0; // 56791c: pop esi
        R.ebp = (R.pop()) | 0; // 56791d: pop ebp
        R.ebx = (R.pop()) | 0; // 56791e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 56791f: add esp, 0x2af8
        return R.ret(3); // 567925: ret 0xc
      case 0x567928:
        R.sub(((R.ecx >>> 0) & 0xff), 0x19, 8); // 567928: cmp cl, 0x19
        if (!R.zf) { pc = 0x56793c; continue; } // 56792b: jne 0x56793c
        pc = 0x56792d; continue;
      case 0x56792d:
        R.ecx = (((R.esp + 0x404) | 0)) | 0; // 56792d: lea ecx, [esp + 0x404]
        R.push((R.ecx >>> 0)); // 567934: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 567935: mov ecx, ebp
        R.call(0x567ff0, { n: 1, thisEcx: true, calleeClean: true }); // 567937: call 0x567ff0
        pc = 0x56793c; continue;
      case 0x56793c:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 56793c: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x12f529) | 0) >>> 0)) | 0; // 567940: mov eax, dword ptr [edx + 0x12f529]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 567946: cmp eax, ebx
        if (R.zf) { pc = 0x567a0a; continue; } // 567948: je 0x567a0a
        pc = 0x56794e; continue;
      case 0x56794e:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 56794e: mov ecx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 567951: mov eax, dword ptr [eax]
        R.edx = (((R.ecx * 4 + 0x4) | 0)) | 0; // 567953: lea edx, [ecx*4 + 4]
        R.push((R.edx >>> 0)); // 56795a: push edx
        R.push((R.eax >>> 0)); // 56795b: push eax
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 56795c: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 567961: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 567964: cmp eax, ebx
        if (R.zf) { pc = 0x567a0a; continue; } // 567966: je 0x567a0a
        pc = 0x56796c; continue;
      case 0x56796c:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 56796c: mov esi, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0x12f529) | 0) >>> 0)) | 0; // 567970: mov ecx, dword ptr [esi + 0x12f529]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 567976: mov dword ptr [ecx], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 567978: mov al, byte ptr [esp + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 56797c: cmp al, 0x19
        if (!R.zf) { pc = 0x5679f3; continue; } // 56797e: jne 0x5679f3
        pc = 0x567980; continue;
      case 0x567980:
        R.edi = (((R.esp + 0x404) | 0)) | 0; // 567980: lea edi, [esp + 0x404]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 567987: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56798a: xor eax, eax
        R.ebp = (R.m.u32(((R.esi + 0x12f529) | 0) >>> 0)) | 0; // 56798c: mov ebp, dword ptr [esi + 0x12f529]
        R.str('repne scasb'); // 567992: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 567994: not ecx
        R.push((R.ecx >>> 0)); // 567996: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 567997: call 0x944e46
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56799c: mov edx, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 56799f: mov ecx, dword ptr [ebp]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5679a2: add esp, 4
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 5679a5: mov dword ptr [ecx + edx*4], eax
        R.eax = (R.m.u32(((R.esi + 0x12f529) | 0) >>> 0)) | 0; // 5679a8: mov eax, dword ptr [esi + 0x12f529]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5679ae: mov ecx, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5679b1: mov edx, dword ptr [eax]
        R.edx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 5679b3: mov edx, dword ptr [edx + ecx*4]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 5679b6: cmp edx, ebx
        if (R.zf) { pc = 0x567a0a; continue; } // 5679b8: je 0x567a0a
        pc = 0x5679ba; continue;
      case 0x5679ba:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5679ba: inc ecx
        R.edi = (((R.esp + 0x404) | 0)) | 0; // 5679bb: lea edi, [esp + 0x404]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5679c2: mov dword ptr [eax + 4], ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5679c5: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5679c8: xor eax, eax
        R.str('repne scasb'); // 5679ca: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5679cc: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5679ce: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 5679d0: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5679d2: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 5679d4: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5679d6: shr ecx, 2
        R.str('rep movsd'); // 5679d9: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5679db: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5679dd: and ecx, 3
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 5679e0: or ax, 0xffff
        R.str('rep movsb'); // 5679e4: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 5679e6: pop edi
        R.esi = (R.pop()) | 0; // 5679e7: pop esi
        R.ebp = (R.pop()) | 0; // 5679e8: pop ebp
        R.ebx = (R.pop()) | 0; // 5679e9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 5679ea: add esp, 0x2af8
        return R.ret(3); // 5679f0: ret 0xc
      case 0x5679f3:
        R.eax = (R.m.u32(((R.esi + 0x12f529) | 0) >>> 0)) | 0; // 5679f3: mov eax, dword ptr [esi + 0x12f529]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5679f9: mov ecx, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5679fc: mov edx, dword ptr [eax]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.ebx >>> 0)); // 5679fe: mov dword ptr [edx + ecx*4], ebx
        R.esi = (R.m.u32(((R.esi + 0x12f529) | 0) >>> 0)) | 0; // 567a01: mov esi, dword ptr [esi + 0x12f529]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, R.incdec(R.m.u32(((R.esi + 0x4) | 0) >>> 0), 1, 32)); // 567a07: inc dword ptr [esi + 4]
        pc = 0x567a0a; continue;
      case 0x567a0a:
        R.edi = (R.pop()) | 0; // 567a0a: pop edi
        R.esi = (R.pop()) | 0; // 567a0b: pop esi
        R.ebp = (R.pop()) | 0; // 567a0c: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 567a0d: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 567a11: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2af8, 32)) | 0; // 567a12: add esp, 0x2af8
        return R.ret(3); // 567a18: ret 0xc
      default: throw new Error(`f_564080: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
