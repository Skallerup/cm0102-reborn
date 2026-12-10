// 0x766290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_766290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x766290;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x766290:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 766290: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 766296: push ebx
        R.push((R.esi >>> 0)); // 766297: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 766298: mov esi, ecx
        R.push(0x18); // 76629a: push 0x18
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x4); // 76629c: mov word ptr [esi + 0x3e], 4
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7662a2: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7662a7: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7662a9: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7662ac: cmp eax, ebx
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 7662ae: mov dword ptr [esi + 0xa7], eax
        if (!R.zf) { pc = 0x76631f; continue; } // 7662b4: jne 0x76631f
        pc = 0x7662b6; continue;
      case 0x7662b6:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 7662b6: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 7662ba: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 7662c1: push eax
        R.push((R.ecx >>> 0)); // 7662c2: push ecx
        R.push((R.ebx >>> 0)); // 7662c3: push ebx
        R.push((R.ebx >>> 0)); // 7662c4: push ebx
        R.push(0xa5ab00); // 7662c5: push 0xa5ab00
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7662ca: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7662cf: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 7662d2: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 7662d6: lea eax, [esp + 0x108]
        R.push(0x105); // 7662dd: push 0x105
        R.push((R.edx >>> 0)); // 7662e2: push edx
        R.push((R.eax >>> 0)); // 7662e3: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7662e4: call 0x90d130
        R.push((R.eax >>> 0)); // 7662e9: push eax
        R.push(0x9870e8); // 7662ea: push 0x9870e8
        R.push(0xae24d0); // 7662ef: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7662f4: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7662f9: push ebx
        R.push(0xae24d0); // 7662fa: push 0xae24d0
        R.push(0x9870e0); // 7662ff: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 766304: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 766309: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 76630c: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 766312: xor eax, eax
        R.esi = (R.pop()) | 0; // 766314: pop esi
        R.ebx = (R.pop()) | 0; // 766315: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 766316: add esp, 0x200
        return R.ret(1); // 76631c: ret 4
      case 0x76631f:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 76631f: xor edx, edx
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 766321: cmp word ptr [esi + 0x3e], bx
        if (R.cLE) { pc = 0x766362; continue; } // 766325: jle 0x766362
        pc = 0x766327; continue;
      case 0x766327:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 766327: mov ecx, dword ptr [esp + 0x20c]
        R.push((R.ebp >>> 0)); // 76632e: push ebp
        R.push((R.edi >>> 0)); // 76632f: push edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 766330: xor eax, eax
        pc = 0x766332; continue;
      case 0x766332:
        R.edi = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 766332: mov edi, dword ptr [esi + 0xa7]
        R.ebp = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 766338: mov ebp, dword ptr [ecx]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 76633a: inc edx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 76633b: add ecx, 4
        R.m.w32(((R.edi + R.eax) | 0) >>> 0, (R.ebp >>> 0)); // 76633e: mov dword ptr [edi + eax], ebp
        R.edi = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 766341: mov edi, dword ptr [esi + 0xa7]
        R.m.w8(((R.edi + R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 766347: mov byte ptr [edi + eax + 5], bl
        R.edi = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 76634b: mov edi, dword ptr [esi + 0xa7]
        R.m.w8(((R.edi + R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 766351: mov byte ptr [edi + eax + 4], bl
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 766355: add eax, 6
        R.edi = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 766358: movsx edi, word ptr [esi + 0x3e]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 76635c: cmp edx, edi
        if (R.cL) { pc = 0x766332; continue; } // 76635e: jl 0x766332
        pc = 0x766360; continue;
      case 0x766360:
        R.edi = (R.pop()) | 0; // 766360: pop edi
        R.ebp = (R.pop()) | 0; // 766361: pop ebp
        pc = 0x766362; continue;
      case 0x766362:
        R.esi = (R.pop()) | 0; // 766362: pop esi
        R.eax = (0x1) | 0; // 766363: mov eax, 1
        R.ebx = (R.pop()) | 0; // 766368: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 766369: add esp, 0x200
        return R.ret(1); // 76636f: ret 4
      default: throw new Error(`f_766290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
