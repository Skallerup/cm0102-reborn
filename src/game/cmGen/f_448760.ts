// 0x448760 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 452710=2tc, 4528d0=2tc, 452cb0=2tc, 4cf5a0=1tc, 547a10=3, 7e4920=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_448760(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x448760;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x448760:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 448760: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 448763: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 448764: mov ebx, dword ptr [esp + 0x18]
        R.push((R.ebp >>> 0)); // 448768: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 448769: mov ebp, ecx
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 44876b: mov eax, dword ptr [ebx + 0xc]
        R.push((R.esi >>> 0)); // 44876e: push esi
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 44876f: mov esi, dword ptr [0xae23b4]
        R.push((R.edi >>> 0)); // 448775: push edi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 448776: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 448779: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 44877c: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 44877f: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 448784: lea ecx, [eax + edx*2]
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 448787: mov eax, dword ptr [ebx + 8]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 44878a: add esi, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 44878c: mov dword ptr [esp + 0x10], ecx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 448790: lea edx, [eax + eax*8]
        R.push((R.ecx >>> 0)); // 448793: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 448794: mov ecx, dword ptr [0xae1050]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 44879a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 44879d: add edx, eax
        R.edi = (((R.esi + R.edx * 4) | 0)) | 0; // 44879f: lea edi, [esi + edx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 4487a2: mov dword ptr [esp + 0x18], edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 4487a6: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4487ab: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4487ad: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4487d0; continue; } // 4487b2: je 0x4487d0
        pc = 0x4487b4; continue;
      case 0x4487b4:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4487b4: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4487b7: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4487bd: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4487c0: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4487c3: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4487c5: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4487c7: lea eax, [edx + ecx*4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 4487ca: mov dword ptr [esp + 0x24], eax
        pc = 0x4487d8; continue; // 4487ce: jmp 0x4487d8
      case 0x4487d0:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 4487d0: mov dword ptr [esp + 0x24], 0
        pc = 0x4487d8; continue;
      case 0x4487d8:
        R.push(0x1); // 4487d8: push 1
        R.push((R.edi >>> 0)); // 4487da: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 4487db: mov ecx, ebp
        R.call(0x4528d0, { n: 2, thisEcx: true, calleeClean: true }); // 4487dd: call 0x4528d0
        R.push(0x1); // 4487e2: push 1
        R.push((R.edi >>> 0)); // 4487e4: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 4487e5: mov ecx, ebp
        R.esi = ((R.eax >>> 0)) | 0; // 4487e7: mov esi, eax
        R.call(0x452710, { n: 2, thisEcx: true, calleeClean: true }); // 4487e9: call 0x452710
        R.edi = ((R.eax >>> 0)) | 0; // 4487ee: mov edi, eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4487f0: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4487f4: test eax, eax
        if (R.zf) { pc = 0x448abb; continue; } // 4487f6: je 0x448abb
        pc = 0x4487fc; continue;
      case 0x4487fc:
        R.eax = (R.m.u32(((R.ebx + 0x1b) | 0) >>> 0)) | 0; // 4487fc: mov eax, dword ptr [ebx + 0x1b]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4487ff: test eax, eax
        if (R.zf) { pc = 0x448955; continue; } // 448801: je 0x448955
        pc = 0x448807; continue;
      case 0x448807:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0x313) | 0) >>> 0), 32); // 448807: cmp eax, dword ptr [esi + 0x313]
        if (R.cLE) { pc = 0x448955; continue; } // 44880d: jle 0x448955
        pc = 0x448813; continue;
      case 0x448813:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 448813: mov edx, dword ptr [esp + 0x10]
        R.ecx = (((R.esi + 0x317) | 0)) | 0; // 448817: lea ecx, [esi + 0x317]
        R.push((R.ecx >>> 0)); // 44881d: push ecx
        R.push((R.edx >>> 0)); // 44881e: push edx
        R.m.w32(((R.esi + 0x313) | 0) >>> 0, (R.eax >>> 0)); // 44881f: mov dword ptr [esi + 0x313], eax
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 448825: call 0x7e4920
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 44882a: mov eax, dword ptr [esp + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 44882e: add esp, 8
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 448831: lea edx, [esp + 0x18]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 448835: mov ecx, dword ptr [eax]
        R.push(0xae2c90); // 448837: push 0xae2c90
        R.m.w32(((R.esi + 0x32f) | 0) >>> 0, (R.ecx >>> 0)); // 44883c: mov dword ptr [esi + 0x32f], ecx
        R.push((R.edx >>> 0)); // 448842: push edx
        R.ecx = (((R.esi + 0x333) | 0)) | 0; // 448843: lea ecx, [esi + 0x333]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 448849: call 0x417c10
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 44884e: mov ecx, dword ptr [ebx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 448851: test ecx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 448853: setne al
        R.m.w8(((R.esi + 0x33b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 448856: mov byte ptr [esi + 0x33b], al
        R.ecx = (R.m.u32(((R.ebx + 0x1b) | 0) >>> 0)) | 0; // 44885c: mov ecx, dword ptr [ebx + 0x1b]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edi + 0x313) | 0) >>> 0), 32); // 44885f: cmp ecx, dword ptr [edi + 0x313]
        if (R.cLE) { pc = 0x448955; continue; } // 448865: jle 0x448955
        pc = 0x44886b; continue;
      case 0x44886b:
        R.edx = (R.m.u32(((R.esi + 0x313) | 0) >>> 0)) | 0; // 44886b: mov edx, dword ptr [esi + 0x313]
        R.m.w32(((R.edi + 0x313) | 0) >>> 0, (R.edx >>> 0)); // 448871: mov dword ptr [edi + 0x313], edx
        R.eax = (R.m.u32(((R.esi + 0x317) | 0) >>> 0)) | 0; // 448877: mov eax, dword ptr [esi + 0x317]
        R.m.w32(((R.edi + 0x317) | 0) >>> 0, (R.eax >>> 0)); // 44887d: mov dword ptr [edi + 0x317], eax
        R.ecx = (R.m.u32(((R.esi + 0x31b) | 0) >>> 0)) | 0; // 448883: mov ecx, dword ptr [esi + 0x31b]
        R.m.w32(((R.edi + 0x31b) | 0) >>> 0, (R.ecx >>> 0)); // 448889: mov dword ptr [edi + 0x31b], ecx
        R.edx = (R.m.u32(((R.esi + 0x31f) | 0) >>> 0)) | 0; // 44888f: mov edx, dword ptr [esi + 0x31f]
        R.m.w32(((R.edi + 0x31f) | 0) >>> 0, (R.edx >>> 0)); // 448895: mov dword ptr [edi + 0x31f], edx
        R.eax = (R.m.u32(((R.esi + 0x323) | 0) >>> 0)) | 0; // 44889b: mov eax, dword ptr [esi + 0x323]
        R.ecx = (((R.esi + 0x327) | 0)) | 0; // 4488a1: lea ecx, [esi + 0x327]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 4488a7: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 4488ab: push ecx
        R.push((R.edx >>> 0)); // 4488ac: push edx
        R.ecx = (((R.edi + 0x327) | 0)) | 0; // 4488ad: lea ecx, [edi + 0x327]
        R.m.w32(((R.edi + 0x323) | 0) >>> 0, (R.eax >>> 0)); // 4488b3: mov dword ptr [edi + 0x323], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4488b9: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x32f) | 0) >>> 0)) | 0; // 4488be: mov eax, dword ptr [esi + 0x32f]
        R.ecx = (((R.esi + 0x333) | 0)) | 0; // 4488c4: lea ecx, [esi + 0x333]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 4488ca: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 4488ce: push ecx
        R.push((R.edx >>> 0)); // 4488cf: push edx
        R.ecx = (((R.edi + 0x333) | 0)) | 0; // 4488d0: lea ecx, [edi + 0x333]
        R.m.w32(((R.edi + 0x32f) | 0) >>> 0, (R.eax >>> 0)); // 4488d6: mov dword ptr [edi + 0x32f], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4488dc: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x33b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4488e1: mov al, byte ptr [esi + 0x33b]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4488e7: mov esi, dword ptr [esp + 0x14]
        R.m.w8(((R.edi + 0x33b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4488eb: mov byte ptr [edi + 0x33b], al
        R.eax = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4488f1: movsx eax, word ptr [esi + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x12c, 32)) | 0; // 4488f8: add eax, 0x12c
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 4488fd: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 448900: lea eax, [eax + ecx*8]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 448903: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.edi + 0x313) | 0) >>> 0)) | 0; // 448906: mov eax, dword ptr [edi + 0x313]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 44890c: shl edx, 3
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 44890f: cmp eax, edx
        if (R.cL) { pc = 0x448955; continue; } // 448911: jl 0x448955
        pc = 0x448913; continue;
      case 0x448913:
        R.edi = (R.m.u32(((R.ebp + 0x2c) | 0) >>> 0)) | 0; // 448913: mov edi, dword ptr [ebp + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 448916: xor ecx, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 448918: test edi, edi
        if (R.cLE) { pc = 0x448933; continue; } // 44891a: jle 0x448933
        pc = 0x44891c; continue;
      case 0x44891c:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 44891c: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 44891e: mov eax, dword ptr [ebp + 0x24]
        pc = 0x448921; continue;
      case 0x448921:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edx >>> 0), 32); // 448921: cmp dword ptr [eax], edx
        if (!R.zf) { pc = 0x44892b; continue; } // 448923: jne 0x44892b
        pc = 0x448925; continue;
      case 0x448925:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x1c, 8); // 448925: cmp byte ptr [eax + 4], 0x1c
        if (R.zf) { pc = 0x44893f; continue; } // 448929: je 0x44893f
        pc = 0x44892b; continue;
      case 0x44892b:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 44892b: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 44892c: add eax, 6
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 44892f: cmp ecx, edi
        if (R.cL) { pc = 0x448921; continue; } // 448931: jl 0x448921
        pc = 0x448933; continue;
      case 0x448933:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 448933: mov eax, dword ptr [esi]
        R.push(0x1c); // 448935: push 0x1c
        R.push((R.eax >>> 0)); // 448937: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 448938: mov ecx, ebp
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 44893a: call 0x452cb0
        pc = 0x44893f; continue;
      case 0x44893f:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 44893f: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 448943: mov edx, dword ptr [esi + 0xbf]
        R.push(0x1); // 448949: push 1
        R.push((R.ecx >>> 0)); // 44894b: push ecx
        R.push((R.edx >>> 0)); // 44894c: push edx
        R.call(0x547a10, { n: 3, thisEcx: false, calleeClean: false }); // 44894d: call 0x547a10
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 448952: add esp, 0xc
        pc = 0x448955; continue;
      case 0x448955:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 448955: mov eax, dword ptr [esp + 0x24]
        R.push(0x1); // 448959: push 1
        R.push((R.eax >>> 0)); // 44895b: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 44895c: mov ecx, ebp
        R.call(0x4528d0, { n: 2, thisEcx: true, calleeClean: true }); // 44895e: call 0x4528d0
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 448963: mov ecx, dword ptr [esp + 0x24]
        R.push(0x1); // 448967: push 1
        R.push((R.ecx >>> 0)); // 448969: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 44896a: mov ecx, ebp
        R.esi = ((R.eax >>> 0)) | 0; // 44896c: mov esi, eax
        R.call(0x452710, { n: 2, thisEcx: true, calleeClean: true }); // 44896e: call 0x452710
        R.edi = ((R.eax >>> 0)) | 0; // 448973: mov edi, eax
        R.eax = (R.m.u32(((R.ebx + 0x1b) | 0) >>> 0)) | 0; // 448975: mov eax, dword ptr [ebx + 0x1b]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 448978: test eax, eax
        if (R.zf) { pc = 0x448abb; continue; } // 44897a: je 0x448abb
        pc = 0x448980; continue;
      case 0x448980:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0x33c) | 0) >>> 0), 32); // 448980: cmp eax, dword ptr [esi + 0x33c]
        if (R.cLE) { pc = 0x448abb; continue; } // 448986: jle 0x448abb
        pc = 0x44898c; continue;
      case 0x44898c:
        R.m.w32(((R.esi + 0x33c) | 0) >>> 0, (R.eax >>> 0)); // 44898c: mov dword ptr [esi + 0x33c], eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 448992: mov eax, dword ptr [esp + 0x10]
        R.edx = (((R.esi + 0x340) | 0)) | 0; // 448996: lea edx, [esi + 0x340]
        R.push((R.edx >>> 0)); // 44899c: push edx
        R.push((R.eax >>> 0)); // 44899d: push eax
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 44899e: call 0x7e4920
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4489a3: mov ecx, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4489a7: add esp, 8
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 4489aa: lea eax, [esp + 0x18]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4489ae: mov edx, dword ptr [ecx]
        R.push(0xae2c90); // 4489b0: push 0xae2c90
        R.push((R.eax >>> 0)); // 4489b5: push eax
        R.ecx = (((R.esi + 0x35c) | 0)) | 0; // 4489b6: lea ecx, [esi + 0x35c]
        R.m.w32(((R.esi + 0x358) | 0) >>> 0, (R.edx >>> 0)); // 4489bc: mov dword ptr [esi + 0x358], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4489c2: call 0x417c10
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 4489c7: mov ecx, dword ptr [ebx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4489ca: test ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 4489cc: setne cl
        R.m.w8(((R.esi + 0x364) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4489cf: mov byte ptr [esi + 0x364], cl
        R.edx = (R.m.u32(((R.ebx + 0x1b) | 0) >>> 0)) | 0; // 4489d5: mov edx, dword ptr [ebx + 0x1b]
        R.sub((R.edx >>> 0), R.m.u32(((R.edi + 0x33c) | 0) >>> 0), 32); // 4489d8: cmp edx, dword ptr [edi + 0x33c]
        if (R.cLE) { pc = 0x448abb; continue; } // 4489de: jle 0x448abb
        pc = 0x4489e4; continue;
      case 0x4489e4:
        R.eax = (R.m.u32(((R.esi + 0x33c) | 0) >>> 0)) | 0; // 4489e4: mov eax, dword ptr [esi + 0x33c]
        R.m.w32(((R.edi + 0x33c) | 0) >>> 0, (R.eax >>> 0)); // 4489ea: mov dword ptr [edi + 0x33c], eax
        R.ecx = (R.m.u32(((R.esi + 0x340) | 0) >>> 0)) | 0; // 4489f0: mov ecx, dword ptr [esi + 0x340]
        R.m.w32(((R.edi + 0x340) | 0) >>> 0, (R.ecx >>> 0)); // 4489f6: mov dword ptr [edi + 0x340], ecx
        R.edx = (R.m.u32(((R.esi + 0x344) | 0) >>> 0)) | 0; // 4489fc: mov edx, dword ptr [esi + 0x344]
        R.m.w32(((R.edi + 0x344) | 0) >>> 0, (R.edx >>> 0)); // 448a02: mov dword ptr [edi + 0x344], edx
        R.eax = (R.m.u32(((R.esi + 0x348) | 0) >>> 0)) | 0; // 448a08: mov eax, dword ptr [esi + 0x348]
        R.m.w32(((R.edi + 0x348) | 0) >>> 0, (R.eax >>> 0)); // 448a0e: mov dword ptr [edi + 0x348], eax
        R.ecx = (R.m.u32(((R.esi + 0x34c) | 0) >>> 0)) | 0; // 448a14: mov ecx, dword ptr [esi + 0x34c]
        R.edx = (((R.esi + 0x350) | 0)) | 0; // 448a1a: lea edx, [esi + 0x350]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 448a20: lea eax, [esp + 0x18]
        R.m.w32(((R.edi + 0x34c) | 0) >>> 0, (R.ecx >>> 0)); // 448a24: mov dword ptr [edi + 0x34c], ecx
        R.push((R.edx >>> 0)); // 448a2a: push edx
        R.push((R.eax >>> 0)); // 448a2b: push eax
        R.ecx = (((R.edi + 0x350) | 0)) | 0; // 448a2c: lea ecx, [edi + 0x350]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 448a32: call 0x417c10
        R.ecx = (R.m.u32(((R.esi + 0x358) | 0) >>> 0)) | 0; // 448a37: mov ecx, dword ptr [esi + 0x358]
        R.edx = (((R.esi + 0x35c) | 0)) | 0; // 448a3d: lea edx, [esi + 0x35c]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 448a43: lea eax, [esp + 0x18]
        R.m.w32(((R.edi + 0x358) | 0) >>> 0, (R.ecx >>> 0)); // 448a47: mov dword ptr [edi + 0x358], ecx
        R.push((R.edx >>> 0)); // 448a4d: push edx
        R.push((R.eax >>> 0)); // 448a4e: push eax
        R.ecx = (((R.edi + 0x35c) | 0)) | 0; // 448a4f: lea ecx, [edi + 0x35c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 448a55: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x364) | 0) >>> 0)) & 0xff) << 0)) | 0; // 448a5a: mov cl, byte ptr [esi + 0x364]
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 448a60: mov esi, dword ptr [esp + 0x24]
        R.m.w8(((R.edi + 0x364) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 448a64: mov byte ptr [edi + 0x364], cl
        R.ecx = (R.m.u32(((R.edi + 0x33c) | 0) >>> 0)) | 0; // 448a6a: mov ecx, dword ptr [edi + 0x33c]
        R.eax = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 448a70: movsx eax, word ptr [esi + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x12c, 32)) | 0; // 448a77: add eax, 0x12c
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 448a7c: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 448a7f: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 448a82: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 448a85: shl eax, 3
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 448a88: cmp ecx, eax
        if (R.cL) { pc = 0x448abb; continue; } // 448a8a: jl 0x448abb
        pc = 0x448a8c; continue;
      case 0x448a8c:
        R.edx = (R.m.u32(((R.ebp + 0x2c) | 0) >>> 0)) | 0; // 448a8c: mov edx, dword ptr [ebp + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 448a8f: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 448a91: test edx, edx
        R.ebx = (0x1d) | 0; // 448a93: mov ebx, 0x1d
        if (R.cLE) { pc = 0x448ab0; continue; } // 448a98: jle 0x448ab0
        pc = 0x448a9a; continue;
      case 0x448a9a:
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 448a9a: mov edi, dword ptr [esi]
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 448a9c: mov eax, dword ptr [ebp + 0x24]
        pc = 0x448a9f; continue;
      case 0x448a9f:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 448a9f: cmp dword ptr [eax], edi
        if (!R.zf) { pc = 0x448aa8; continue; } // 448aa1: jne 0x448aa8
        pc = 0x448aa3; continue;
      case 0x448aa3:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 448aa3: cmp byte ptr [eax + 4], bl
        if (R.zf) { pc = 0x448abb; continue; } // 448aa6: je 0x448abb
        pc = 0x448aa8; continue;
      case 0x448aa8:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 448aa8: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 448aa9: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 448aac: cmp ecx, edx
        if (R.cL) { pc = 0x448a9f; continue; } // 448aae: jl 0x448a9f
        pc = 0x448ab0; continue;
      case 0x448ab0:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 448ab0: mov ecx, dword ptr [esi]
        R.push((R.ebx >>> 0)); // 448ab2: push ebx
        R.push((R.ecx >>> 0)); // 448ab3: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 448ab4: mov ecx, ebp
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 448ab6: call 0x452cb0
        pc = 0x448abb; continue;
      case 0x448abb:
        R.edi = (R.pop()) | 0; // 448abb: pop edi
        R.esi = (R.pop()) | 0; // 448abc: pop esi
        R.ebp = (R.pop()) | 0; // 448abd: pop ebp
        R.eax = (0x1) | 0; // 448abe: mov eax, 1
        R.ebx = (R.pop()) | 0; // 448ac3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 448ac4: add esp, 0x10
        return R.ret(1); // 448ac7: ret 4
      default: throw new Error(`f_448760: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
