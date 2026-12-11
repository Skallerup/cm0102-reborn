// 0x85b820 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 549f70=4tc, 85dfc0=0t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85b820(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85b820;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x85b820:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 85b820: sub esp, 0x14
        R.push((R.ebx >>> 0)); // 85b823: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85b824: mov ebx, dword ptr [esp + 0x1c]
        R.push((R.ebp >>> 0)); // 85b828: push ebp
        R.push((R.esi >>> 0)); // 85b829: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 85b82a: xor esi, esi
        R.push((R.edi >>> 0)); // 85b82c: push edi
        R.sub(R.m.u16(((R.ebx) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 85b82d: cmp word ptr [ebx], si
        R.ebp = ((R.ecx >>> 0)) | 0; // 85b830: mov ebp, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 85b832: mov dword ptr [esp + 0x10], esi
        if (!R.zf) { pc = 0x85b83d; continue; } // 85b836: jne 0x85b83d
        pc = 0x85b838; continue;
      case 0x85b838:
        R.call(0x85dfc0, { n: 0, thisEcx: true, calleeClean: false }); // 85b838: call 0x85dfc0
        pc = 0x85b83d; continue;
      case 0x85b83d:
        R.sub(R.m.u16(((R.ebx + 0x2) | 0) >>> 0), 0x7d3, 16); // 85b83d: cmp word ptr [ebx + 2], 0x7d3
        if (!R.cf) { pc = 0x85b895; continue; } // 85b843: jae 0x85b895
        pc = 0x85b845; continue;
      case 0x85b845:
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 85b845: mov eax, dword ptr [0x9cf2e4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 85b84a: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 85b850: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 85b853: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85b856: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2 + 0x80) | 0)) | 0; // 85b858: lea eax, [edx + ecx*2 + 0x80]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 2 + 0x80) | 0) >>> 0)) | 0; // 85b85f: mov ecx, dword ptr [edx + ecx*2 + 0x80]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 85b866: cmp ecx, esi
        if (R.zf) { pc = 0x85b895; continue; } // 85b868: je 0x85b895
        pc = 0x85b86a; continue;
      case 0x85b86a:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 85b86a: mov ecx, dword ptr [ecx]
        R.m.w32(((0xa835a4) | 0) >>> 0, (R.ecx >>> 0)); // 85b86c: mov dword ptr [0xa835a4], ecx
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 85b872: mov dword ptr [eax], esi
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 85b874: mov eax, dword ptr [0x9cf2e4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 85b879: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 85b87c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85b87f: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 85b881: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 85b886: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 85b889: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 85b88a: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85b88f: add esp, 4
        R.m.w32(((R.eax + 0x69) | 0) >>> 0, (R.esi >>> 0)); // 85b892: mov dword ptr [eax + 0x69], esi
        pc = 0x85b895; continue;
      case 0x85b895:
        R.push(0xffffffff); // 85b895: push -1
        R.push(0x7d3); // 85b897: push 0x7d3
        R.push(0x6); // 85b89c: push 6
        R.push(0x1); // 85b89e: push 1
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 85b8a0: lea ecx, [esp + 0x2c]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 85b8a4: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85b8a9: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 85b8ab: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 85b8ae: mov dword ptr [esp + 0x14], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85b8b2: mov ax, word ptr [esp + 0x16]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x2) | 0) >>> 0), 16); // 85b8b7: cmp ax, word ptr [ebx + 2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 85b8bb: mov dword ptr [esp + 0x18], edx
        if (!R.zf) { pc = 0x85b969; continue; } // 85b8bf: jne 0x85b969
        pc = 0x85b8c5; continue;
      case 0x85b8c5:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx) | 0) >>> 0), 16); // 85b8c5: cmp cx, word ptr [ebx]
        if (!R.zf) { pc = 0x85b969; continue; } // 85b8c8: jne 0x85b969
        pc = 0x85b8ce; continue;
      case 0x85b8ce:
        R.eax = (R.m.u32(((0xa835a4) | 0) >>> 0)) | 0; // 85b8ce: mov eax, dword ptr [0xa835a4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 85b8d3: cmp eax, -1
        if (R.zf) { pc = 0x85b969; continue; } // 85b8d6: je 0x85b969
        pc = 0x85b8dc; continue;
      case 0x85b8dc:
        R.edx = (R.m.u32(((0xae23b0) | 0) >>> 0)) | 0; // 85b8dc: mov edx, dword ptr [0xae23b0]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 85b8e2: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 85b8e5: shl ecx, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85b8e8: sub ecx, eax
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 85b8ea: mov eax, dword ptr [0x9cf2e4]
        R.ecx = (((R.edx + R.ecx * 2) | 0)) | 0; // 85b8ef: lea ecx, [edx + ecx*2]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 85b8f2: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 85b8f5: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85b8f8: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 85b8fa: mov eax, dword ptr [0xae23a8]
        R.m.w32(((R.eax + R.edx * 2 + 0x80) | 0) >>> 0, (R.ecx >>> 0)); // 85b8ff: mov dword ptr [eax + edx*2 + 0x80], ecx
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 85b906: mov eax, dword ptr [0x9cf2e4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 85b90b: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 85b911: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 85b914: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85b917: add ecx, eax
        R.esi = (((R.edx + R.ecx * 2) | 0)) | 0; // 85b919: lea esi, [edx + ecx*2]
        R.push((R.esi >>> 0)); // 85b91c: push esi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 85b91d: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x80) | 0) >>> 0)) | 0; // 85b922: mov ecx, dword ptr [esi + 0x80]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85b928: add esp, 4
        R.m.w32(((R.eax + 0x69) | 0) >>> 0, (R.ecx >>> 0)); // 85b92b: mov dword ptr [eax + 0x69], ecx
        R.eax = (R.m.u32(((0xa835a4) | 0) >>> 0)) | 0; // 85b92e: mov eax, dword ptr [0xa835a4]
        R.ecx = (0x15f90) | 0; // 85b933: mov ecx, 0x15f90
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 85b938: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 85b93b: shl edx, 3
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85b93e: sub edx, eax
        R.eax = (R.m.u32(((0xae23b0) | 0) >>> 0)) | 0; // 85b940: mov eax, dword ptr [0xae23b0]
        R.m.w32(((R.eax + R.edx * 2 + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 85b945: mov dword ptr [eax + edx*2 + 0x3c], ecx
        R.eax = (R.m.u32(((0xa835a4) | 0) >>> 0)) | 0; // 85b949: mov eax, dword ptr [0xa835a4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 85b94e: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 85b951: shl edx, 3
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85b954: sub edx, eax
        R.eax = (R.m.u32(((0xae23b0) | 0) >>> 0)) | 0; // 85b956: mov eax, dword ptr [0xae23b0]
        R.m.w32(((R.eax + R.edx * 2 + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 85b95b: mov dword ptr [eax + edx*2 + 0x40], ecx
        R.m.w32(((0xa835a4) | 0) >>> 0, 0xffffffff); // 85b95f: mov dword ptr [0xa835a4], 0xffffffff
        pc = 0x85b969; continue;
      case 0x85b969:
        R.eax = (((R.m.u16(((R.ebx) | 0) >>> 0)) << 16 >> 16)) | 0; // 85b969: movsx eax, word ptr [ebx]
        R.edx = R.eax < 0 ? -1 : 0; // 85b96c: cdq 
        R.ecx = (0x1e) | 0; // 85b96d: mov ecx, 0x1e
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 85b972: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 85b974: test edx, edx
        if (!R.zf) { pc = 0x85ba2e; continue; } // 85b976: jne 0x85ba2e
        pc = 0x85b97c; continue;
      case 0x85b97c:
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 85b97c: mov edi, dword ptr [ebp]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 85b97f: test edi, edi
        if (R.zf) { pc = 0x85ba2e; continue; } // 85b981: je 0x85ba2e
        pc = 0x85b987; continue;
      case 0x85b987:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 85b987: mov eax, dword ptr [ebp + 4]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 85b98a: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85b98c: test eax, eax
        if (R.cLE) { pc = 0x85ba2e; continue; } // 85b98e: jle 0x85ba2e
        pc = 0x85b994; continue;
      case 0x85b994:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 85b994: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 85b996: mov eax, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 85b999: mov dword ptr [esp + 0x14], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85b99d: mov dx, word ptr [esp + 0x16]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 85b9a2: mov dword ptr [esp + 0x18], eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85b9a6: xor eax, eax
        pc = 0x85b9a8; continue;
      case 0x85b9a8:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 85b9a8: lea ecx, [eax + eax*2]
        R.eax = (((R.edi + R.ecx * 4 + 0x4) | 0)) | 0; // 85b9ab: lea eax, [edi + ecx*4 + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + R.ecx * 4 + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85b9af: mov cx, word ptr [edi + ecx*4 + 6]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 85b9b4: cmp dx, cx
        if (!R.cBE) { pc = 0x85b9ce; continue; } // 85b9b7: ja 0x85b9ce
        pc = 0x85b9b9; continue;
      case 0x85b9b9:
        if (R.cf) { pc = 0x85b9e2; continue; } // 85b9b9: jb 0x85b9e2
        pc = 0x85b9bb; continue;
      case 0x85b9bb:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85b9bb: mov bx, word ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 85b9c0: xor ecx, ecx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 85b9c2: cmp bx, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 85b9c5: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 85b9c8: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85b9ca: test eax, eax
        if (R.zf) { pc = 0x85b9e2; continue; } // 85b9cc: je 0x85b9e2
        pc = 0x85b9ce; continue;
      case 0x85b9ce:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 85b9ce: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 85b9d2: mov ecx, dword ptr [ebp + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 85b9d5: inc eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 85b9d6: inc esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 85b9d7: mov dword ptr [esp + 0x10], eax
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85b9db: movsx eax, si
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 85b9de: cmp eax, ecx
        if (R.cL) { pc = 0x85b9a8; continue; } // 85b9e0: jl 0x85b9a8
        pc = 0x85b9e2; continue;
      case 0x85b9e2:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 85b9e2: mov eax, dword ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 85b9e6: test ax, ax
        if (R.zf) { pc = 0x85ba2e; continue; } // 85b9e9: je 0x85ba2e
        pc = 0x85b9eb; continue;
      case 0x85b9eb:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85b9eb: movsx edx, ax
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 85b9ee: mov eax, dword ptr [ebp + 4]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 85b9f1: cmp edx, eax
        if (!R.cL) { pc = 0x85ba12; continue; } // 85b9f3: jge 0x85ba12
        pc = 0x85b9f5; continue;
      case 0x85b9f5:
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 85b9f5: lea ecx, [edx + edx*2]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 85b9f8: sub eax, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 85b9fa: shl ecx, 2
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 85b9fd: dec eax
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 85b9fe: lea eax, [eax + eax*2]
        R.esi = (((R.edi + R.eax * 4) | 0)) | 0; // 85ba01: lea esi, [edi + eax*4]
        R.eax = ((R.ecx >>> 0)) | 0; // 85ba04: mov eax, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 85ba06: shr ecx, 2
        R.str('rep movsd'); // 85ba09: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 85ba0b: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 85ba0d: and ecx, 3
        R.str('rep movsb'); // 85ba10: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x85ba12; continue;
      case 0x85ba12:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 85ba12: mov eax, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 85ba15: mov ecx, dword ptr [ebp]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 85ba18: sub eax, edx
        R.push(0x85e380); // 85ba1a: push 0x85e380
        R.push(0xc); // 85ba1f: push 0xc
        R.push((R.eax >>> 0)); // 85ba21: push eax
        R.push((R.ecx >>> 0)); // 85ba22: push ecx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 85ba23: mov dword ptr [ebp + 4], eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 85ba26: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85ba2b: add esp, 0x10
        pc = 0x85ba2e; continue;
      case 0x85ba2e:
        R.edi = (R.pop()) | 0; // 85ba2e: pop edi
        R.esi = (R.pop()) | 0; // 85ba2f: pop esi
        R.ebp = (R.pop()) | 0; // 85ba30: pop ebp
        R.ebx = (R.pop()) | 0; // 85ba31: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85ba32: add esp, 0x14
        return R.ret(1); // 85ba35: ret 4
      default: throw new Error(`f_85b820: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
