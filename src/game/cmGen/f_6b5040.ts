// 0x6b5040 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48db80=1tc, 5fe420=1tc, 5fe8d0=0t, 600a50=5, 6b61e0=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b5040(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b5040;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b5040:
        R.esp = (R.sub((R.esp >>> 0), 0x1c, 32)) | 0; // 6b5040: sub esp, 0x1c
        R.push((R.ebx >>> 0)); // 6b5043: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 6b5044: mov ebx, ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b5046: mov ecx, dword ptr [0xb63c98]
        R.call(0x5fe8d0, { n: 0, thisEcx: true, calleeClean: false }); // 6b504c: call 0x5fe8d0
        R.eax = (R.m.u32(((R.ebx + 0x9) | 0) >>> 0)) | 0; // 6b5051: mov eax, dword ptr [ebx + 9]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6b5054: xor ecx, ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6b5056: cmp eax, ecx
        R.m.w8(((R.ebx + 0x29) | 0) >>> 0, 0x0); // 6b5058: mov byte ptr [ebx + 0x29], 0
        R.m.w8(((R.ebx + 0x2a) | 0) >>> 0, 0x0); // 6b505c: mov byte ptr [ebx + 0x2a], 0
        R.m.w32(((R.ebx + 0x2b) | 0) >>> 0, (R.ecx >>> 0)); // 6b5060: mov dword ptr [ebx + 0x2b], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6b5063: mov dword ptr [esp + 0x1c], ecx
        if (R.cLE) { pc = 0x6b524c; continue; } // 6b5067: jle 0x6b524c
        pc = 0x6b506d; continue;
      case 0x6b506d:
        R.push((R.ebp >>> 0)); // 6b506d: push ebp
        R.push((R.esi >>> 0)); // 6b506e: push esi
        R.push((R.edi >>> 0)); // 6b506f: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6b5070: mov dword ptr [esp + 0x10], ecx
        pc = 0x6b5078; continue; // 6b5074: jmp 0x6b5078
      case 0x6b5076:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6b5076: xor ecx, ecx
        pc = 0x6b5078; continue;
      case 0x6b5078:
        R.eax = (R.m.u32(((R.ebx + 0x1) | 0) >>> 0)) | 0; // 6b5078: mov eax, dword ptr [ebx + 1]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6b507b: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6b507f: add eax, esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6b5081: mov dword ptr [esp + 0x24], eax
        R.edx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 6b5085: mov edx, dword ptr [eax + 8]
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6b5088: mov dword ptr [eax + 0x14], ecx
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6b508b: mov ecx, dword ptr [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6b508e: cmp ecx, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6b5090: mov dword ptr [esp + 0x1c], ecx
        if (!R.cLE) { pc = 0x6b5220; continue; } // 6b5094: jg 0x6b5220
        pc = 0x6b509a; continue;
      case 0x6b509a:
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6b509a: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b50a1: sub eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6b50a3: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6b50a6: shl eax, 2
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6b50a9: mov dword ptr [esp + 0x20], eax
        pc = 0x6b50ad; continue;
      case 0x6b50ad:
        R.edx = (R.m.u32(((R.ebx + 0xd) | 0) >>> 0)) | 0; // 6b50ad: mov edx, dword ptr [ebx + 0xd]
        R.edi = ((R.eax >>> 0)) | 0; // 6b50b0: mov edi, eax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6b50b2: add edi, edx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6b50b4: xor ebp, ebp
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6b50b6: mov eax, dword ptr [edi]
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 6b50b8: mov dword ptr [edi + 0xc], ebp
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6b50bb: cmp eax, -1
        R.m.w32(((R.edi + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 6b50be: mov dword ptr [edi + 0x10], ebp
        if (R.cLE) { pc = 0x6b5126; continue; } // 6b50c1: jle 0x6b5126
        pc = 0x6b50c3; continue;
      case 0x6b50c3:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6b50c3: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6b50c9: mov edx, dword ptr [ecx + eax*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6b50cc: mov dword ptr [esp + 0x14], edx
        pc = 0x6b50d0; continue;
      case 0x6b50d0:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6b50d0: mov eax, dword ptr [0xae2364]
        R.eax = (((R.eax + R.ebp + -0x10) | 0)) | 0; // 6b50d5: lea eax, [eax + ebp - 0x10]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b50d9: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6b50dc: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b50df: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b50e2: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 6b50e7: lea esi, [eax + edx*2]
        R.eax = (R.m.u32(((R.eax + R.edx * 2 + 0x39) | 0) >>> 0)) | 0; // 6b50ea: mov eax, dword ptr [eax + edx*2 + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b50ee: test eax, eax
        if (R.zf) { pc = 0x6b5100; continue; } // 6b50f0: je 0x6b5100
        pc = 0x6b50f2; continue;
      case 0x6b50f2:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b50f2: mov ecx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 6b50f6: push eax
        R.call(0x48db80, { n: 1, thisEcx: true, calleeClean: true }); // 6b50f7: call 0x48db80
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b50fc: test al, al
        if (!R.zf) { pc = 0x6b5115; continue; } // 6b50fe: jne 0x6b5115
        pc = 0x6b5100; continue;
      case 0x6b5100:
        R.esi = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6b5100: mov esi, dword ptr [esi + 0x24]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6b5103: test esi, esi
        if (R.zf) { pc = 0x6b5120; continue; } // 6b5105: je 0x6b5120
        pc = 0x6b5107; continue;
      case 0x6b5107:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b5107: mov ecx, dword ptr [esp + 0x14]
        R.push((R.esi >>> 0)); // 6b510b: push esi
        R.call(0x48db80, { n: 1, thisEcx: true, calleeClean: true }); // 6b510c: call 0x48db80
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b5111: test al, al
        if (R.zf) { pc = 0x6b5120; continue; } // 6b5113: je 0x6b5120
        pc = 0x6b5115; continue;
      case 0x6b5115:
        R.eax = (0x1) | 0; // 6b5115: mov eax, 1
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6b511a: mov dword ptr [edi + 0xc], eax
        R.m.w32(((R.ebx + 0x2b) | 0) >>> 0, (R.eax >>> 0)); // 6b511d: mov dword ptr [ebx + 0x2b], eax
        pc = 0x6b5120; continue;
      case 0x6b5120:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6b5120: inc ebp
        R.sub((R.ebp >>> 0), 0x10, 32); // 6b5121: cmp ebp, 0x10
        if (R.cL) { pc = 0x6b50d0; continue; } // 6b5124: jl 0x6b50d0
        pc = 0x6b5126; continue;
      case 0x6b5126:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 6b5126: mov ecx, dword ptr [edi + 4]
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 6b5129: mov eax, dword ptr [edi + 8]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6b512c: cmp ecx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6b512e: mov dword ptr [esp + 0x14], ecx
        if (!R.cLE) { pc = 0x6b51fd; continue; } // 6b5132: jg 0x6b51fd
        pc = 0x6b5138; continue;
      case 0x6b5138:
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6b5138: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b513f: sub eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6b5141: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b5144: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6b5147: mov dword ptr [esp + 0x18], eax
        pc = 0x6b514b; continue;
      case 0x6b514b:
        R.ecx = (R.m.u32(((R.ebx + 0x19) | 0) >>> 0)) | 0; // 6b514b: mov ecx, dword ptr [ebx + 0x19]
        R.esi = ((R.eax >>> 0)) | 0; // 6b514e: mov esi, eax
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b5150: add esi, ecx
        R.push(0x0); // 6b5152: push 0
        R.push(0x0); // 6b5154: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b5156: mov cl, byte ptr [esi + 0x44]
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b5159: mov edx, dword ptr [esi + 0x20]
        R.push((R.ecx >>> 0)); // 6b515c: push ecx
        R.push(0x0); // 6b515d: push 0
        R.push((R.edx >>> 0)); // 6b515f: push edx
        R.m.w32(((R.esi + 0x53) | 0) >>> 0, 0x0); // 6b5160: mov dword ptr [esi + 0x53], 0
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b5167: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b516c: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b516f: test eax, eax
        if (!R.zf) { pc = 0x6b51b2; continue; } // 6b5171: jne 0x6b51b2
        pc = 0x6b5173; continue;
      case 0x6b5173:
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6b5173: mov ecx, dword ptr [esi + 0x24]
        R.push((R.eax >>> 0)); // 6b5176: push eax
        R.push((R.eax >>> 0)); // 6b5177: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x45) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b5178: mov al, byte ptr [esi + 0x45]
        R.push((R.eax >>> 0)); // 6b517b: push eax
        R.push(0x0); // 6b517c: push 0
        R.push((R.ecx >>> 0)); // 6b517e: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b517f: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b5184: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b5187: test eax, eax
        if (!R.zf) { pc = 0x6b51b2; continue; } // 6b5189: jne 0x6b51b2
        pc = 0x6b518b; continue;
      case 0x6b518b:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b518b: mov ecx, dword ptr [0xb63c98]
        R.ebp = (((R.esi + 0x4) | 0)) | 0; // 6b5191: lea ebp, [esi + 4]
        R.push((R.ebp >>> 0)); // 6b5194: push ebp
        R.call(0x5fe420, { n: 1, thisEcx: true, calleeClean: true }); // 6b5195: call 0x5fe420
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b519a: test eax, eax
        if (!R.zf) { pc = 0x6b51b2; continue; } // 6b519c: jne 0x6b51b2
        pc = 0x6b519e; continue;
      case 0x6b519e:
        R.push((R.ebp >>> 0)); // 6b519e: push ebp
        R.call(0x6b61e0, { n: 1, thisEcx: false, calleeClean: false }); // 6b519f: call 0x6b61e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b51a4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b51a7: test eax, eax
        if (R.zf) { pc = 0x6b51de; continue; } // 6b51a9: je 0x6b51de
        pc = 0x6b51ab; continue;
      case 0x6b51ab:
        R.eax = (0x1) | 0; // 6b51ab: mov eax, 1
        pc = 0x6b51d8; continue; // 6b51b0: jmp 0x6b51d8
      case 0x6b51b2:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6b51b2: mov ecx, dword ptr [esp + 0x24]
        R.eax = (0x1) | 0; // 6b51b6: mov eax, 1
        R.m.w32(((R.esi + 0x53) | 0) >>> 0, (R.eax >>> 0)); // 6b51bb: mov dword ptr [esi + 0x53], eax
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 6b51be: mov edx, dword ptr [ecx + 0x14]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6b51c1: test edx, edx
        if (!R.zf) { pc = 0x6b51c8; continue; } // 6b51c3: jne 0x6b51c8
        pc = 0x6b51c5; continue;
      case 0x6b51c5:
        R.m.w8(((R.ebx + 0x29) | 0) >>> 0, R.incdec(R.m.u8(((R.ebx + 0x29) | 0) >>> 0), 1, 8)); // 6b51c5: inc byte ptr [ebx + 0x29]
        pc = 0x6b51c8; continue;
      case 0x6b51c8:
        R.edx = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 6b51c8: mov edx, dword ptr [edi + 0x10]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6b51cb: test edx, edx
        if (!R.zf) { pc = 0x6b51d2; continue; } // 6b51cd: jne 0x6b51d2
        pc = 0x6b51cf; continue;
      case 0x6b51cf:
        R.m.w8(((R.ebx + 0x2a) | 0) >>> 0, R.incdec(R.m.u8(((R.ebx + 0x2a) | 0) >>> 0), 1, 8)); // 6b51cf: inc byte ptr [ebx + 0x2a]
        pc = 0x6b51d2; continue;
      case 0x6b51d2:
        R.m.w32(((R.ecx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6b51d2: mov dword ptr [ecx + 0x14], eax
        R.m.w32(((R.edi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6b51d5: mov dword ptr [edi + 0x10], eax
        pc = 0x6b51d8; continue;
      case 0x6b51d8:
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6b51d8: mov dword ptr [edi + 0xc], eax
        R.m.w32(((R.ebx + 0x2b) | 0) >>> 0, (R.eax >>> 0)); // 6b51db: mov dword ptr [ebx + 0x2b], eax
        pc = 0x6b51de; continue;
      case 0x6b51de:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b51de: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b51e2: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 6b51e6: mov edx, dword ptr [edi + 8]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6b51e9: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x69, 32)) | 0; // 6b51ea: add eax, 0x69
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6b51ed: cmp ecx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6b51ef: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6b51f3: mov dword ptr [esp + 0x18], eax
        if (R.cLE) { pc = 0x6b514b; continue; } // 6b51f7: jle 0x6b514b
        pc = 0x6b51fd; continue;
      case 0x6b51fd:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6b51fd: mov edx, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b5201: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6b5205: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6b5209: inc ecx
        R.esi = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 6b520a: mov esi, dword ptr [edx + 8]
        R.eax = (R.add((R.eax >>> 0), 0x54, 32)) | 0; // 6b520d: add eax, 0x54
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 6b5210: cmp ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6b5212: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6b5216: mov dword ptr [esp + 0x20], eax
        if (R.cLE) { pc = 0x6b50ad; continue; } // 6b521a: jle 0x6b50ad
        pc = 0x6b5220; continue;
      case 0x6b5220:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6b5220: mov eax, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6b5224: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebx + 0x9) | 0) >>> 0)) | 0; // 6b5228: mov ecx, dword ptr [ebx + 9]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6b522b: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x18, 32)) | 0; // 6b522c: add edx, 0x18
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6b522f: cmp eax, ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6b5231: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6b5235: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x6b5076; continue; } // 6b5239: jl 0x6b5076
        pc = 0x6b523f; continue;
      case 0x6b523f:
        R.edi = (R.pop()) | 0; // 6b523f: pop edi
        R.esi = (R.pop()) | 0; // 6b5240: pop esi
        R.ebp = (R.pop()) | 0; // 6b5241: pop ebp
        R.eax = (0x1) | 0; // 6b5242: mov eax, 1
        R.ebx = (R.pop()) | 0; // 6b5247: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 6b5248: add esp, 0x1c
        return R.ret(0); // 6b524b: ret 
      case 0x6b524c:
        R.eax = (0x1) | 0; // 6b524c: mov eax, 1
        R.ebx = (R.pop()) | 0; // 6b5251: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 6b5252: add esp, 0x1c
        return R.ret(0); // 6b5255: ret 
      default: throw new Error(`f_6b5040: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
