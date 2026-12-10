// 0x5e7840 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e3730=6, 5e7aa0=9, 944c94=1, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e7840(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e7840;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e7840:
        R.esp = (R.sub((R.esp >>> 0), 0x94, 32)) | 0; // 5e7840: sub esp, 0x94
        R.push((R.ebx >>> 0)); // 5e7846: push ebx
        R.push((R.ebp >>> 0)); // 5e7847: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xa0) | 0) >>> 0)) | 0; // 5e7848: mov ebp, dword ptr [esp + 0xa0]
        R.push((R.esi >>> 0)); // 5e784f: push esi
        R.esi = (R.m.u32(((R.esp + 0xac) | 0) >>> 0)) | 0; // 5e7850: mov esi, dword ptr [esp + 0xac]
        R.ebx = (R.m.u32(((R.esp + 0xb0) | 0) >>> 0)) | 0; // 5e7857: mov ebx, dword ptr [esp + 0xb0]
        R.push((R.edi >>> 0)); // 5e785e: push edi
        R.eax = (R.m.u32(((R.esp + 0xb8) | 0) >>> 0)) | 0; // 5e785f: mov eax, dword ptr [esp + 0xb8]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5e7866: xor edi, edi
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5e7868: inc ebp
        R.m.w32(((R.esp + 0xa8) | 0) >>> 0, (R.ebp >>> 0)); // 5e7869: mov dword ptr [esp + 0xa8], ebp
        R.ebp = (R.m.u32(((R.esp + 0xac) | 0) >>> 0)) | 0; // 5e7870: mov ebp, dword ptr [esp + 0xac]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5e7877: inc ebp
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 5e7878: dec esi
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 5e7879: dec ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x4, 32)) | 0; // 5e787a: and eax, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5e787d: mov dword ptr [esp + 0x10], edi
        R.m.w32(((R.esp + 0xb0) | 0) >>> 0, (R.esi >>> 0)); // 5e7881: mov dword ptr [esp + 0xb0], esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5e7888: mov dword ptr [esp + 0x1c], eax
        if (R.zf) { pc = 0x5e78c9; continue; } // 5e788c: je 0x5e78c9
        pc = 0x5e788e; continue;
      case 0x5e788e:
        R.eax = ((R.ebp >>> 0)) | 0; // 5e788e: mov eax, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x1d, 32)) | 0; // 5e7890: shl eax, 0x1d
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e7893: sub eax, ebp
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e7895: add eax, ebx
        R.ecx = (((R.eax * 8 + 0x18) | 0)) | 0; // 5e7897: lea ecx, [eax*8 + 0x18]
        R.push((R.ecx >>> 0)); // 5e789e: push ecx
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5e789f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e78a4: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e78a7: cmp eax, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5e78a9: mov dword ptr [esp + 0x10], eax
        if (R.zf) { pc = 0x5e78c9; continue; } // 5e78ad: je 0x5e78c9
        pc = 0x5e78af; continue;
      case 0x5e78af:
        R.edx = ((R.ebx >>> 0)) | 0; // 5e78af: mov edx, ebx
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e78b1: sub edx, ebp
        R.ecx = (((R.edx + 0x3) | 0)) | 0; // 5e78b3: lea ecx, [edx + 3]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 5e78b6: cmp ecx, edi
        if (R.cLE) { pc = 0x5e78c9; continue; } // 5e78b8: jle 0x5e78c9
        pc = 0x5e78ba; continue;
      case 0x5e78ba:
        R.m.w32(((R.eax) | 0) >>> 0, 0x320); // 5e78ba: mov dword ptr [eax], 0x320
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 5e78c0: mov dword ptr [eax + 4], edi
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 5e78c3: add eax, 8
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5e78c6: dec ecx
        if (!R.zf) { pc = 0x5e78ba; continue; } // 5e78c7: jne 0x5e78ba
        pc = 0x5e78c9; continue;
      case 0x5e78c9:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e78c9: mov eax, dword ptr [0xaebde4]
        R.push((R.edi >>> 0)); // 5e78ce: push edi
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 5e78cf: lea edx, [esp + 0x3c]
        R.push(0x21); // 5e78d3: push 0x21
        R.push((R.edx >>> 0)); // 5e78d5: push edx
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 5e78d6: lea edx, [esp + 0x34]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 5e78da: mov dword ptr [esp + 0x34], edi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 5e78de: mov dword ptr [esp + 0x38], edi
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x320); // 5e78e2: mov dword ptr [esp + 0x3c], 0x320
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x258); // 5e78ea: mov dword ptr [esp + 0x40], 0x258
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x6c); // 5e78f2: mov dword ptr [esp + 0x44], 0x6c
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e78fa: mov ecx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 5e78fc: push edx
        R.push((R.eax >>> 0)); // 5e78fd: push eax
        R.callInd(R.m.u32(((R.ecx + 0x64) | 0) >>> 0)); // 5e78fe: call dword ptr [ecx + 0x64]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e7901: test eax, eax
        if (!R.zf) { pc = 0x5e7a8b; continue; } // 5e7903: jne 0x5e7a8b
        pc = 0x5e7909; continue;
      case 0x5e7909:
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 5e7909: mov eax, dword ptr [esp + 0x5c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 5e790d: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5e7911: mov dword ptr [esp + 0x20], eax
        R.eax = ((R.ebx >>> 0)) | 0; // 5e7915: mov eax, ebx
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e7917: sub eax, ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5e7919: mov dword ptr [esp + 0x24], eax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e791d: inc eax
        R.edx = R.eax < 0 ? -1 : 0; // 5e791e: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e791f: sub eax, edx
        R.edx = (0x3) | 0; // 5e7921: mov edx, 3
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e7926: sar eax, 1
        R.esi = ((R.eax >>> 0)) | 0; // 5e7928: mov esi, eax
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 5e792a: lea ecx, [eax + eax]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e792d: sub edx, ecx
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e792f: movsx eax, dx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5e7932: test esi, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e7934: mov dword ptr [esp + 0x14], eax
        if (R.cLE) { pc = 0x5e79d6; continue; } // 5e7938: jle 0x5e79d6
        pc = 0x5e793e; continue;
      case 0x5e793e:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e793e: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e7942: test eax, eax
        if (!R.zf) { pc = 0x5e7961; continue; } // 5e7944: jne 0x5e7961
        pc = 0x5e7946; continue;
      case 0x5e7946:
        R.logic(R.m.u8(((R.esp + 0xb8) | 0) >>> 0) & 0x2, 8); // 5e7946: test byte ptr [esp + 0xb8], 2
        if (!R.zf) { pc = 0x5e7961; continue; } // 5e794e: jne 0x5e7961
        pc = 0x5e7950; continue;
      case 0x5e7950:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e7950: mov eax, dword ptr [esp + 0x18]
        R.ecx = (0x6) | 0; // 5e7954: mov ecx, 6
        R.edx = R.eax < 0 ? -1 : 0; // 5e7959: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5e795a: idiv ecx
        R.sub((R.edx >>> 0), 0x4, 32); // 5e795c: cmp edx, 4
        if (!R.cL) { pc = 0x5e798f; continue; } // 5e795f: jge 0x5e798f
        pc = 0x5e7961; continue;
      case 0x5e7961:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e7961: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0xbc) | 0) >>> 0)) | 0; // 5e7965: mov eax, dword ptr [esp + 0xbc]
        R.ecx = (R.m.u32(((R.esp + 0xb0) | 0) >>> 0)) | 0; // 5e796c: mov ecx, dword ptr [esp + 0xb0]
        R.push((R.edx >>> 0)); // 5e7973: push edx
        R.edx = (R.m.u32(((R.esp + 0xac) | 0) >>> 0)) | 0; // 5e7974: mov edx, dword ptr [esp + 0xac]
        R.push((R.eax >>> 0)); // 5e797b: push eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e797c: mov eax, dword ptr [esp + 0x28]
        R.push((R.ebx >>> 0)); // 5e7980: push ebx
        R.push((R.ecx >>> 0)); // 5e7981: push ecx
        R.push((R.ebp >>> 0)); // 5e7982: push ebp
        R.push((R.edx >>> 0)); // 5e7983: push edx
        R.push((R.esi >>> 0)); // 5e7984: push esi
        R.push((R.edi >>> 0)); // 5e7985: push edi
        R.push((R.eax >>> 0)); // 5e7986: push eax
        R.call(0x5e7aa0, { n: 9, thisEcx: false, calleeClean: false }); // 5e7987: call 0x5e7aa0
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e798c: add esp, 0x24
        pc = 0x5e798f; continue;
      case 0x5e798f:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e798f: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e7993: test eax, eax
        if (!R.cL) { pc = 0x5e79a9; continue; } // 5e7995: jge 0x5e79a9
        pc = 0x5e7997; continue;
      case 0x5e7997:
        R.ecx = (((R.edi * 4 + 0x6) | 0)) | 0; // 5e7997: lea ecx, [edi*4 + 6]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e799e: movsx edx, cx
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e79a1: add eax, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e79a3: mov dword ptr [esp + 0x14], eax
        pc = 0x5e79c2; continue; // 5e79a7: jmp 0x5e79c2
      case 0x5e79a9:
        R.eax = ((R.edi >>> 0)) | 0; // 5e79a9: mov eax, edi
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5e79ab: sub eax, esi
        R.ecx = (((R.eax * 4 + 0xa) | 0)) | 0; // 5e79ad: lea ecx, [eax*4 + 0xa]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e79b4: movsx edx, cx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e79b7: mov ecx, dword ptr [esp + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5e79bb: add ecx, edx
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 5e79bd: dec esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5e79be: mov dword ptr [esp + 0x14], ecx
        pc = 0x5e79c2; continue;
      case 0x5e79c2:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e79c2: mov ecx, dword ptr [esp + 0x18]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5e79c6: inc edi
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e79c7: inc ecx
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 5e79c8: cmp edi, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5e79ca: mov dword ptr [esp + 0x18], ecx
        if (R.cL) { pc = 0x5e793e; continue; } // 5e79ce: jl 0x5e793e
        pc = 0x5e79d4; continue;
      case 0x5e79d4:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5e79d4: test esi, esi
        pc = 0x5e79d6; continue;
      case 0x5e79d6:
        if (R.zf) { pc = 0x5e7a2b; continue; } // 5e79d6: je 0x5e7a2b
        pc = 0x5e79d8; continue;
      case 0x5e79d8:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e79d8: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e79dc: test eax, eax
        if (!R.zf) { pc = 0x5e79fb; continue; } // 5e79de: jne 0x5e79fb
        pc = 0x5e79e0; continue;
      case 0x5e79e0:
        R.logic(R.m.u8(((R.esp + 0xb8) | 0) >>> 0) & 0x2, 8); // 5e79e0: test byte ptr [esp + 0xb8], 2
        if (!R.zf) { pc = 0x5e79fb; continue; } // 5e79e8: jne 0x5e79fb
        pc = 0x5e79ea; continue;
      case 0x5e79ea:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e79ea: mov eax, dword ptr [esp + 0x18]
        R.ecx = (0x6) | 0; // 5e79ee: mov ecx, 6
        R.edx = R.eax < 0 ? -1 : 0; // 5e79f3: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5e79f4: idiv ecx
        R.sub((R.edx >>> 0), 0x4, 32); // 5e79f6: cmp edx, 4
        if (!R.cL) { pc = 0x5e7a2b; continue; } // 5e79f9: jge 0x5e7a2b
        pc = 0x5e79fb; continue;
      case 0x5e79fb:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e79fb: mov edi, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0xbc) | 0) >>> 0)) | 0; // 5e79ff: mov edx, dword ptr [esp + 0xbc]
        R.eax = (R.m.u32(((R.esp + 0xb0) | 0) >>> 0)) | 0; // 5e7a06: mov eax, dword ptr [esp + 0xb0]
        R.ecx = (R.m.u32(((R.esp + 0xa8) | 0) >>> 0)) | 0; // 5e7a0d: mov ecx, dword ptr [esp + 0xa8]
        R.push((R.edi >>> 0)); // 5e7a14: push edi
        R.push((R.edx >>> 0)); // 5e7a15: push edx
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e7a16: mov edx, dword ptr [esp + 0x28]
        R.push((R.ebx >>> 0)); // 5e7a1a: push ebx
        R.push((R.eax >>> 0)); // 5e7a1b: push eax
        R.push((R.ebp >>> 0)); // 5e7a1c: push ebp
        R.push((R.ecx >>> 0)); // 5e7a1d: push ecx
        R.push((R.esi >>> 0)); // 5e7a1e: push esi
        R.push((R.esi >>> 0)); // 5e7a1f: push esi
        R.push((R.edx >>> 0)); // 5e7a20: push edx
        R.call(0x5e7aa0, { n: 9, thisEcx: false, calleeClean: false }); // 5e7a21: call 0x5e7aa0
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e7a26: add esp, 0x24
        pc = 0x5e7a2f; continue; // 5e7a29: jmp 0x5e7a2f
      case 0x5e7a2b:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e7a2b: mov edi, dword ptr [esp + 0x10]
        pc = 0x5e7a2f; continue;
      case 0x5e7a2f:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e7a2f: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e7a34: push 0
        R.push((R.eax >>> 0)); // 5e7a36: push eax
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e7a37: mov ecx, dword ptr [eax]
        R.callInd(R.m.u32(((R.ecx + 0x80) | 0) >>> 0)); // 5e7a39: call dword ptr [ecx + 0x80]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5e7a3f: test edi, edi
        if (R.zf) { pc = 0x5e7a8b; continue; } // 5e7a41: je 0x5e7a8b
        pc = 0x5e7a43; continue;
      case 0x5e7a43:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e7a43: mov edx, dword ptr [esp + 0x24]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5e7a47: xor esi, esi
        R.ebx = (((R.edx + 0x3) | 0)) | 0; // 5e7a49: lea ebx, [edx + 3]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5e7a4c: test ebx, ebx
        if (R.cLE) { pc = 0x5e7a82; continue; } // 5e7a4e: jle 0x5e7a82
        pc = 0x5e7a50; continue;
      case 0x5e7a50:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 5e7a50: add edi, 4
        pc = 0x5e7a53; continue;
      case 0x5e7a53:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5e7a53: mov ecx, dword ptr [edi]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e7a55: test ecx, ecx
        if (R.zf) { pc = 0x5e7a76; continue; } // 5e7a57: je 0x5e7a76
        pc = 0x5e7a59; continue;
      case 0x5e7a59:
        R.edx = (R.m.u32(((R.esp + 0xbc) | 0) >>> 0)) | 0; // 5e7a59: mov edx, dword ptr [esp + 0xbc]
        R.eax = (((R.esi + R.ebp + -0x1) | 0)) | 0; // 5e7a60: lea eax, [esi + ebp - 1]
        R.push((R.edx >>> 0)); // 5e7a64: push edx
        R.push(0x2); // 5e7a65: push 2
        R.push((R.eax >>> 0)); // 5e7a67: push eax
        R.push((R.ecx >>> 0)); // 5e7a68: push ecx
        R.push((R.eax >>> 0)); // 5e7a69: push eax
        R.eax = (R.m.u32(((R.edi + -0x4) | 0) >>> 0)) | 0; // 5e7a6a: mov eax, dword ptr [edi - 4]
        R.push((R.eax >>> 0)); // 5e7a6d: push eax
        R.call(0x5e3730, { n: 6, thisEcx: false, calleeClean: false }); // 5e7a6e: call 0x5e3730
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e7a73: add esp, 0x18
        pc = 0x5e7a76; continue;
      case 0x5e7a76:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5e7a76: inc esi
        R.edi = (R.add((R.edi >>> 0), 0x8, 32)) | 0; // 5e7a77: add edi, 8
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5e7a7a: cmp esi, ebx
        if (R.cL) { pc = 0x5e7a53; continue; } // 5e7a7c: jl 0x5e7a53
        pc = 0x5e7a7e; continue;
      case 0x5e7a7e:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e7a7e: mov edi, dword ptr [esp + 0x10]
        pc = 0x5e7a82; continue;
      case 0x5e7a82:
        R.push((R.edi >>> 0)); // 5e7a82: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5e7a83: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e7a88: add esp, 4
        pc = 0x5e7a8b; continue;
      case 0x5e7a8b:
        R.edi = (R.pop()) | 0; // 5e7a8b: pop edi
        R.esi = (R.pop()) | 0; // 5e7a8c: pop esi
        R.ebp = (R.pop()) | 0; // 5e7a8d: pop ebp
        R.ebx = (R.pop()) | 0; // 5e7a8e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x94, 32)) | 0; // 5e7a8f: add esp, 0x94
        return R.ret(0); // 5e7a95: ret 
      default: throw new Error(`f_5e7840: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
