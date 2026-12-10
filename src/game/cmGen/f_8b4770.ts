// 0x8b4770 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 544380=4, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_8b499c_1u = [0x0, 0x1, 0x3, 0x1, 0x3, 0x3, 0x3, 0x2, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x2, 0x90, 0x90, 0x90, 0x90, 0x81, 0xec, 0x0, 0x2, 0x0, 0x0, 0x56, 0x57, 0x8b, 0xbc, 0x24, 0xc, 0x2, 0x0, 0x0, 0x8b, 0xf1, 0x8b, 0x7, 0x8d, 0xc, 0x80, 0x8d, 0x4, 0x48, 0x8d, 0x14, 0x80, 0xa1, 0xbc, 0x23, 0xae, 0x0, 0x8b, 0x4c, 0x50, 0x61, 0x51, 0xe8, 0x45, 0x33, 0xd0, 0xff, 0x66, 0x8b, 0x57, 0x4, 0x83, 0xc4, 0x4, 0x23, 0xd0, 0x66, 0x85, 0xd2, 0xf, 0x85, 0x23, 0x1, 0x0, 0x0, 0x8b, 0x86, 0x29, 0x65, 0x0, 0x0, 0x8b, 0x8e, 0x25, 0x65, 0x0, 0x0, 0x3b, 0xc1, 0xf, 0x85, 0xaa, 0x0, 0x0, 0x0, 0x8b, 0x8e, 0x21, 0x65, 0x0, 0x0, 0x83, 0xc0, 0xa, 0x85, 0xc9, 0x89, 0x86, 0x29, 0x65, 0x0, 0x0, 0x75, 0xe, 0xc1, 0xe0, 0x3, 0x50, 0xe8, 0x29, 0x4, 0x9, 0x0, 0x83, 0xc4, 0x4, 0xeb, 0x11, 0x8d, 0x14, 0xc5, 0x0, 0x0, 0x0, 0x0, 0x52, 0x51, 0xe8, 0x37, 0xc, 0x9, 0x0, 0x83, 0xc4, 0x8, 0x85, 0xc0, 0x89, 0x86, 0x21, 0x65, 0x0, 0x0, 0x75, 0x6e, 0x8d, 0x44, 0x24, 0x8, 0x8d, 0x8c, 0x24, 0x8, 0x1, 0x0, 0x0, 0x50, 0x51, 0x6a, 0x0, 0x6a, 0x0, 0x68, 0xd0, 0xcc, 0xa8, 0x0, 0xe8, 0xa7, 0x2, 0x9, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x54, 0x24, 0x8, 0x8d, 0x84, 0x24, 0x8, 0x1, 0x0, 0x0, 0x68, 0x73, 0x9, 0x0, 0x0, 0x52, 0x50, 0xe8, 0xbe, 0x86, 0x5, 0x0, 0x50, 0x68, 0xe8, 0x70, 0x98, 0x0, 0x68, 0xd0, 0x24, 0xae, 0x0, 0xe8, 0x1d, 0x2, 0x9, 0x0, 0x6a, 0x0, 0x68, 0xd0, 0x24, 0xae, 0x0, 0x68, 0xe0, 0x70, 0x98, 0x0, 0xe8, 0xfd, 0x37, 0xd3, 0xff, 0x83, 0xc4, 0x24, 0xc7, 0x5, 0x34, 0x7a, 0xb6, 0x0];

export function f_8b4770(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b4770;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8b4770:
        R.eax = (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 8b4770: movsx eax, word ptr [esp + 8]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8b4775: sub esp, 0x200
        R.sub((R.eax >>> 0), 0x20, 32); // 8b477b: cmp eax, 0x20
        R.push((R.ebx >>> 0)); // 8b477e: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 8b477f: mov ebx, dword ptr [esp + 0x208]
        R.push((R.esi >>> 0)); // 8b4786: push esi
        R.push((R.edi >>> 0)); // 8b4787: push edi
        R.esi = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 8b4788: mov esi, dword ptr [ebx + 0x61]
        if (!R.cLE) { pc = 0x8b4888; continue; } // 8b478b: jg 0x8b4888
        pc = 0x8b4791; continue;
      case 0x8b4791:
        if (R.zf) { pc = 0x8b4839; continue; } // 8b4791: je 0x8b4839
        pc = 0x8b4797; continue;
      case 0x8b4797:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b4797: dec eax
        R.sub((R.eax >>> 0), 0xf, 32); // 8b4798: cmp eax, 0xf
        if (!R.cBE) { pc = 0x8b48ff; continue; } // 8b479b: ja 0x8b48ff
        pc = 0x8b47a1; continue;
      case 0x8b47a1:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8b47a1: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_8b499c_1u, 0x8b499c, 1, ((R.eax + 0x8b499c) | 0))) & 0xff) << 0)) | 0; // 8b47a3: mov cl, byte ptr [eax + 0x8b499c]
        pc = [0x8b47b0, 0x8b47f0, 0x8b4839, 0x8b48ff][R.ecx >>> 0]; continue; // 8b47a9: jmp dword ptr [ecx*4 + 0x8b498c]
      case 0x8b47b0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b47b0: mov dl, byte ptr [esi + 0x39]
        R.push((R.edx >>> 0)); // 8b47b3: push edx
        R.push((R.esi >>> 0)); // 8b47b4: push esi
        R.call(0x544380, { n: 0, thisEcx: false, calleeClean: false }); // 8b47b5: call 0x544380
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b47ba: movsx edi, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b47bd: mov al, byte ptr [esi + 0x2a]
        R.push((R.eax >>> 0)); // 8b47c0: push eax
        R.push((R.esi >>> 0)); // 8b47c1: push esi
        R.call(0x544380, { n: 4, thisEcx: false, calleeClean: false }); // 8b47c2: call 0x544380
        R.edx = (((R.m.u8(((R.ebx + 0x56) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b47c7: movsx edx, byte ptr [ebx + 0x56]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b47cb: movsx ecx, al
        R.eax = (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b47ce: movsx eax, byte ptr [esi + 0x35]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b47d2: add edi, ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8b47d4: add esp, 0x10
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 8b47d7: add edi, edx
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 8b47d9: add eax, edi
        R.edi = (R.pop()) | 0; // 8b47db: pop edi
        R.edx = R.eax < 0 ? -1 : 0; // 8b47dc: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 8b47dd: and edx, 3
        R.esi = (R.pop()) | 0; // 8b47e0: pop esi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b47e1: add eax, edx
        R.ebx = (R.pop()) | 0; // 8b47e3: pop ebx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 8b47e4: sar eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b47e7: add esp, 0x200
        return R.ret(2); // 8b47ed: ret 8
      case 0x8b47f0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b47f0: mov cl, byte ptr [esi + 0x3e]
        R.push((R.ecx >>> 0)); // 8b47f3: push ecx
        R.push((R.esi >>> 0)); // 8b47f4: push esi
        R.call(0x544380, { n: 0, thisEcx: false, calleeClean: false }); // 8b47f5: call 0x544380
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b47fa: mov dl, byte ptr [esi + 0x39]
        R.push((R.edx >>> 0)); // 8b47fd: push edx
        R.push((R.esi >>> 0)); // 8b47fe: push esi
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b47ff: movsx edi, al
        R.call(0x544380, { n: 0, thisEcx: false, calleeClean: false }); // 8b4802: call 0x544380
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b4807: mov cl, byte ptr [esi + 0x32]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b480a: movsx eax, al
        R.push((R.ecx >>> 0)); // 8b480d: push ecx
        R.push((R.esi >>> 0)); // 8b480e: push esi
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8b480f: add edi, eax
        R.call(0x544380, { n: 6, thisEcx: false, calleeClean: false }); // 8b4811: call 0x544380
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b4816: movsx edx, al
        R.eax = (((R.m.u8(((R.ebx + 0x56) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b4819: movsx eax, byte ptr [ebx + 0x56]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 8b481d: add edi, edx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8b481f: add esp, 0x18
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 8b4822: add eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 8b4824: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 8b4825: and edx, 3
        R.edi = (R.pop()) | 0; // 8b4828: pop edi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b4829: add eax, edx
        R.esi = (R.pop()) | 0; // 8b482b: pop esi
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 8b482c: sar eax, 2
        R.ebx = (R.pop()) | 0; // 8b482f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b4830: add esp, 0x200
        return R.ret(2); // 8b4836: ret 8
      case 0x8b4839:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b4839: mov cl, byte ptr [esi + 0x37]
        R.push((R.ecx >>> 0)); // 8b483c: push ecx
        R.push((R.esi >>> 0)); // 8b483d: push esi
        R.call(0x544380, { n: 0, thisEcx: false, calleeClean: false }); // 8b483e: call 0x544380
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b4843: mov dl, byte ptr [esi + 0x32]
        R.push((R.edx >>> 0)); // 8b4846: push edx
        R.push((R.esi >>> 0)); // 8b4847: push esi
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b4848: movsx edi, al
        R.call(0x544380, { n: 4, thisEcx: false, calleeClean: false }); // 8b484b: call 0x544380
        R.ecx = (((R.m.u8(((R.ebx + 0x56) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b4850: movsx ecx, byte ptr [ebx + 0x56]
        R.edx = (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b4854: movsx edx, byte ptr [esi + 0x40]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b4858: movsx eax, al
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8b485b: add edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8b485d: add esp, 0x10
        R.eax = (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b4860: movsx eax, byte ptr [esi + 0x3f]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b4864: add edi, ecx
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 8b4866: add edi, edx
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8b4868: add edi, eax
        pc = 0x8b486a; continue;
      case 0x8b486a:
        R.eax = (0x66666667) | 0; // 8b486a: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8b486f: imul edi
        R.eax = ((R.edx >>> 0)) | 0; // 8b4871: mov eax, edx
        R.edi = (R.pop()) | 0; // 8b4873: pop edi
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 8b4874: sar eax, 1
        R.ecx = ((R.eax >>> 0)) | 0; // 8b4876: mov ecx, eax
        R.esi = (R.pop()) | 0; // 8b4878: pop esi
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 8b4879: shr ecx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b487c: add eax, ecx
        R.ebx = (R.pop()) | 0; // 8b487e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b487f: add esp, 0x200
        return R.ret(2); // 8b4885: ret 8
      case 0x8b4888:
        R.sub((R.eax >>> 0), 0x200, 32); // 8b4888: cmp eax, 0x200
        if (!R.cLE) { pc = 0x8b48f8; continue; } // 8b488d: jg 0x8b48f8
        pc = 0x8b488f; continue;
      case 0x8b488f:
        if (R.zf) { pc = 0x8b48e9; continue; } // 8b488f: je 0x8b48e9
        pc = 0x8b4891; continue;
      case 0x8b4891:
        R.eax = (R.sub((R.eax >>> 0), 0x40, 32)) | 0; // 8b4891: sub eax, 0x40
        if (R.zf) { pc = 0x8b48b6; continue; } // 8b4894: je 0x8b48b6
        pc = 0x8b4896; continue;
      case 0x8b4896:
        R.eax = (R.sub((R.eax >>> 0), 0x40, 32)) | 0; // 8b4896: sub eax, 0x40
        if (!R.zf) { pc = 0x8b48ff; continue; } // 8b4899: jne 0x8b48ff
        pc = 0x8b489b; continue;
      case 0x8b489b:
        R.eax = (((R.m.u8(((R.ebx + 0x56) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b489b: movsx eax, byte ptr [ebx + 0x56]
        R.edx = (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b489f: movsx edx, byte ptr [esi + 0x30]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b48a3: add eax, edx
        R.edi = (R.pop()) | 0; // 8b48a5: pop edi
        R.edx = R.eax < 0 ? -1 : 0; // 8b48a6: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b48a7: sub eax, edx
        R.esi = (R.pop()) | 0; // 8b48a9: pop esi
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 8b48aa: sar eax, 1
        R.ebx = (R.pop()) | 0; // 8b48ac: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b48ad: add esp, 0x200
        return R.ret(2); // 8b48b3: ret 8
      case 0x8b48b6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x33) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b48b6: mov al, byte ptr [esi + 0x33]
        R.push((R.eax >>> 0)); // 8b48b9: push eax
        R.push((R.esi >>> 0)); // 8b48ba: push esi
        R.call(0x544380, { n: 0, thisEcx: false, calleeClean: false }); // 8b48bb: call 0x544380
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b48c0: mov cl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 8b48c3: push ecx
        R.push((R.esi >>> 0)); // 8b48c4: push esi
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b48c5: movsx edi, al
        R.call(0x544380, { n: 4, thisEcx: false, calleeClean: false }); // 8b48c8: call 0x544380
        R.ecx = (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b48cd: movsx ecx, byte ptr [esi + 0x40]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b48d1: movsx edx, al
        R.eax = (((R.m.u8(((R.ebx + 0x56) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b48d4: movsx eax, byte ptr [ebx + 0x56]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 8b48d8: add edi, edx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8b48da: add esp, 0x10
        R.edx = (((R.m.u8(((R.esi + 0x36) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b48dd: movsx edx, byte ptr [esi + 0x36]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8b48e1: add edi, eax
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b48e3: add edi, ecx
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 8b48e5: add edi, edx
        pc = 0x8b486a; continue; // 8b48e7: jmp 0x8b486a
      case 0x8b48e9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x56) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b48e9: mov al, byte ptr [ebx + 0x56]
        R.edi = (R.pop()) | 0; // 8b48ec: pop edi
        R.esi = (R.pop()) | 0; // 8b48ed: pop esi
        R.ebx = (R.pop()) | 0; // 8b48ee: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b48ef: add esp, 0x200
        return R.ret(2); // 8b48f5: ret 8
      case 0x8b48f8:
        R.sub((R.eax >>> 0), 0x800, 32); // 8b48f8: cmp eax, 0x800
        if (R.zf) { pc = 0x8b4970; continue; } // 8b48fd: je 0x8b4970
        pc = 0x8b48ff; continue;
      case 0x8b48ff:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 8b48ff: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 8b4903: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 8b490a: push edx
        R.push((R.eax >>> 0)); // 8b490b: push eax
        R.push(0x0); // 8b490c: push 0
        R.push(0x0); // 8b490e: push 0
        R.push(0xa8ccd0); // 8b4910: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b4915: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b491a: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8b491d: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 8b4921: lea edx, [esp + 0x10c]
        R.push(0x945); // 8b4928: push 0x945
        R.push((R.ecx >>> 0)); // 8b492d: push ecx
        R.push((R.edx >>> 0)); // 8b492e: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b492f: call 0x90d130
        R.push((R.eax >>> 0)); // 8b4934: push eax
        R.push(0x9870e8); // 8b4935: push 0x9870e8
        R.push(0xae24d0); // 8b493a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b493f: call 0x944c9f
        R.push(0x0); // 8b4944: push 0
        R.push(0xae24d0); // 8b4946: push 0xae24d0
        R.push(0x9870e0); // 8b494b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b4950: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b4955: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8b4958: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b4962: xor al, al
        R.edi = (R.pop()) | 0; // 8b4964: pop edi
        R.esi = (R.pop()) | 0; // 8b4965: pop esi
        R.ebx = (R.pop()) | 0; // 8b4966: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b4967: add esp, 0x200
        return R.ret(2); // 8b496d: ret 8
      case 0x8b4970:
        R.eax = (((R.m.u8(((R.ebx + 0x56) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b4970: movsx eax, byte ptr [ebx + 0x56]
        R.ecx = (((R.m.u8(((R.esi + 0x3b) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b4974: movsx ecx, byte ptr [esi + 0x3b]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b4978: add eax, ecx
        R.edi = (R.pop()) | 0; // 8b497a: pop edi
        R.edx = R.eax < 0 ? -1 : 0; // 8b497b: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b497c: sub eax, edx
        R.esi = (R.pop()) | 0; // 8b497e: pop esi
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 8b497f: sar eax, 1
        R.ebx = (R.pop()) | 0; // 8b4981: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b4982: add esp, 0x200
        return R.ret(2); // 8b4988: ret 8
      default: throw new Error(`f_8b4770: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
