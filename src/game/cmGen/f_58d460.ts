// 0x58d460 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54cf70=0t, 54cfb0=0t, 58d610=1tc, 58dfc0=0t, 9452ca=1t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58d460(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58d460;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58d460:
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 58d460: sub esp, 0x18
        R.push((R.ebx >>> 0)); // 58d463: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 58d464: mov ebx, dword ptr [esp + 0x20]
        R.push((R.esi >>> 0)); // 58d468: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 58d469: mov esi, ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 58d46b: mov ecx, ebx
        R.call(0x54cf70, { n: 0, thisEcx: true, calleeClean: false }); // 58d46d: call 0x54cf70
        R.sub(((R.eax >>> 0) & 0xffff), 0x12, 16); // 58d472: cmp ax, 0x12
        if (!R.zf) { pc = 0x58d601; continue; } // 58d476: jne 0x58d601
        pc = 0x58d47c; continue;
      case 0x58d47c:
        R.push((R.ebp >>> 0)); // 58d47c: push ebp
        R.push((R.edi >>> 0)); // 58d47d: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 58d47e: mov ecx, ebx
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 58d480: call 0x54cfb0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 58d485: mov byte ptr [esp + 0x13], al
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 58d489: lea eax, [esp + 0x20]
        R.push((R.ebx >>> 0)); // 58d48d: push ebx
        R.push((R.eax >>> 0)); // 58d48e: push eax
        R.ecx = (((R.esi + 0x5) | 0)) | 0; // 58d48f: lea ecx, [esi + 5]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 58d492: call 0x417c10
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 58d497: mov eax, dword ptr [0xae2350]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 58d49c: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 58d49e: cmp eax, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 58d4a0: mov dword ptr [esp + 0x1c], ebp
        if (R.cLE) { pc = 0x58d569; continue; } // 58d4a4: jle 0x58d569
        pc = 0x58d4aa; continue;
      case 0x58d4aa:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58d4aa: mov ecx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.ebp + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58d4ac: mov al, byte ptr [ecx + ebp + 0xa]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 58d4b0: dec al
        if (R.sf) { pc = 0x58d532; continue; } // 58d4b2: js 0x58d532
        pc = 0x58d4b4; continue;
      case 0x58d4b4:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 58d4b4: movsx eax, al
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 58d4b7: lea edx, [eax + eax*4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 58d4ba: inc eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 58d4bb: mov dword ptr [esp + 0x14], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 58d4bf: mov dword ptr [esp + 0x18], eax
        pc = 0x58d4c3; continue;
      case 0x58d4c3:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58d4c3: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 58d4c5: mov ecx, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.eax + R.ebp + 0x4) | 0) >>> 0)) | 0; // 58d4c9: mov edi, dword ptr [eax + ebp + 4]
        R.edx = (((R.eax + R.ebp) | 0)) | 0; // 58d4cd: lea edx, [eax + ebp]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 58d4d0: add ecx, edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58d4d2: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58d4d4: mov ax, word ptr [ecx + 3]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 58d4d8: inc eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 58d4d9: mov dword ptr [esp + 0x20], eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58d4dd: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58d4df: mov ax, word ptr [ebx + 2]
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 58d4e3: mov ebx, dword ptr [esp + 0x20]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 58d4e7: cmp ebx, eax
        if (R.cL) { pc = 0x58d4f8; continue; } // 58d4e9: jl 0x58d4f8
        pc = 0x58d4eb; continue;
      case 0x58d4eb:
        if (!R.zf) { pc = 0x58d518; continue; } // 58d4eb: jne 0x58d518
        pc = 0x58d4ed; continue;
      case 0x58d4ed:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58d4ed: mov al, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58d4f1: mov bl, byte ptr [ecx + 2]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 58d4f4: cmp bl, al
        if (!R.cf) { pc = 0x58d518; continue; } // 58d4f6: jae 0x58d518
        pc = 0x58d4f8; continue;
      case 0x58d4f8:
        R.eax = (((R.m.u16(((R.edx + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 58d4f8: movsx eax, word ptr [edx + 0xa]
        R.edx = (((R.edi + R.eax * 4) | 0)) | 0; // 58d4fc: lea edx, [edi + eax*4]
        R.eax = (((R.eax + R.edx + -0x5) | 0)) | 0; // 58d4ff: lea eax, [eax + edx - 5]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58d503: mov edx, dword ptr [eax]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 58d505: mov dword ptr [ecx], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58d507: mov al, byte ptr [eax + 4]
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 58d50a: mov byte ptr [ecx + 4], al
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58d50d: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebp + 0xa) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + R.ebp + 0xa) | 0) >>> 0), -1, 16)); // 58d50f: dec word ptr [ecx + ebp + 0xa]
        R.eax = (((R.ecx + R.ebp + 0xa) | 0)) | 0; // 58d514: lea eax, [ecx + ebp + 0xa]
        pc = 0x58d518; continue;
      case 0x58d518:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 58d518: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 58d51c: mov eax, dword ptr [esp + 0x18]
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 58d520: mov ebx, dword ptr [esp + 0x2c]
        R.ecx = (R.sub((R.ecx >>> 0), 0x5, 32)) | 0; // 58d524: sub ecx, 5
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 58d527: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 58d528: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 58d52c: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x58d4c3; continue; } // 58d530: jne 0x58d4c3
        pc = 0x58d532; continue;
      case 0x58d532:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58d532: mov edx, dword ptr [esi]
        R.push(0x58e220); // 58d534: push 0x58e220
        R.push(0x5); // 58d539: push 5
        R.ecx = (((R.m.u16(((R.edx + R.ebp + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 58d53b: movsx ecx, word ptr [edx + ebp + 0xa]
        R.eax = (((R.edx + R.ebp) | 0)) | 0; // 58d540: lea eax, [edx + ebp]
        R.push((R.ecx >>> 0)); // 58d543: push ecx
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 58d544: mov edx, dword ptr [eax + 4]
        R.push((R.edx >>> 0)); // 58d547: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 58d548: call 0x945333
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 58d54d: mov ecx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 58d551: mov eax, dword ptr [0xae2350]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 58d556: add esp, 0x10
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 58d559: inc ecx
        R.ebp = (R.add((R.ebp >>> 0), 0x2c, 32)) | 0; // 58d55a: add ebp, 0x2c
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 58d55d: cmp ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 58d55f: mov dword ptr [esp + 0x1c], ecx
        if (R.cL) { pc = 0x58d4aa; continue; } // 58d563: jl 0x58d4aa
        pc = 0x58d569; continue;
      case 0x58d569:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58d569: mov cl, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58d56d: mov dl, byte ptr [esi + 4]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 58d570: cmp cl, dl
        if (!R.zf) { pc = 0x58d5b7; continue; } // 58d572: jne 0x58d5b7
        pc = 0x58d574; continue;
      case 0x58d574:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58d574: mov dx, word ptr [ebx + 2]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((0xdd6eca) | 0) >>> 0), 16); // 58d578: cmp dx, word ptr [0xdd6eca]
        if (R.zf) { pc = 0x58d5b7; continue; } // 58d57f: je 0x58d5b7
        pc = 0x58d581; continue;
      case 0x58d581:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 58d581: xor ebx, ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58d583: test eax, eax
        if (R.cLE) { pc = 0x58d5b7; continue; } // 58d585: jle 0x58d5b7
        pc = 0x58d587; continue;
      case 0x58d587:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 58d587: xor edi, edi
        pc = 0x58d589; continue;
      case 0x58d589:
        R.eax = (((R.edi + 0x28) | 0)) | 0; // 58d589: lea eax, [edi + 0x28]
        R.edx = (0x5) | 0; // 58d58c: mov edx, 5
        pc = 0x58d591; continue;
      case 0x58d591:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58d591: mov ecx, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffc, 32)) | 0; // 58d593: add eax, -4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 58d596: dec edx
        R.ebp = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 58d597: mov ebp, dword ptr [eax + ecx]
        R.m.w32(((R.eax + R.ecx + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 58d59a: mov dword ptr [eax + ecx + 4], ebp
        if (!R.zf) { pc = 0x58d591; continue; } // 58d59e: jne 0x58d591
        pc = 0x58d5a0; continue;
      case 0x58d5a0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58d5a0: mov eax, dword ptr [esi]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 58d5a2: inc ebx
        R.m.w32(((R.edi + R.eax + 0x14) | 0) >>> 0, 0x0); // 58d5a3: mov dword ptr [edi + eax + 0x14], 0
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 58d5ab: mov eax, dword ptr [0xae2350]
        R.edi = (R.add((R.edi >>> 0), 0x2c, 32)) | 0; // 58d5b0: add edi, 0x2c
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 58d5b3: cmp ebx, eax
        if (R.cL) { pc = 0x58d589; continue; } // 58d5b5: jl 0x58d589
        pc = 0x58d5b7; continue;
      case 0x58d5b7:
        R.ecx = ((R.esi >>> 0)) | 0; // 58d5b7: mov ecx, esi
        R.call(0x58dfc0, { n: 0, thisEcx: true, calleeClean: false }); // 58d5b9: call 0x58dfc0
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 58d5be: lea ecx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 58d5c2: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 58d5c3: mov ecx, esi
        R.call(0x58d610, { n: 1, thisEcx: true, calleeClean: true }); // 58d5c5: call 0x58d610
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 58d5ca: mov edx, dword ptr [esp + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 58d5ce: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 58d5d0: test edx, edx
        if (R.cLE) { pc = 0x58d5f6; continue; } // 58d5d2: jle 0x58d5f6
        pc = 0x58d5d4; continue;
      case 0x58d5d4:
        R.edx = ((R.eax >>> 0)) | 0; // 58d5d4: mov edx, eax
        pc = 0x58d5d6; continue;
      case 0x58d5d6:
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 58d5d6: mov esi, dword ptr [edx]
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 58d5d8: add edx, 4
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58d5db: mov di, word ptr [esi + 0x10]
        R.m.w16(((R.esi + 0x12) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 58d5df: mov word ptr [esi + 0x12], di
        R.edi = (R.m.u32(((R.edx + -0x4) | 0) >>> 0)) | 0; // 58d5e3: mov edi, dword ptr [edx - 4]
        R.esi = (((R.ecx + 0x1) | 0)) | 0; // 58d5e6: lea esi, [ecx + 1]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 58d5e9: inc ecx
        R.m.w16(((R.edi + 0x10) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 58d5ea: mov word ptr [edi + 0x10], si
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 58d5ee: mov esi, dword ptr [esp + 0x2c]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 58d5f2: cmp ecx, esi
        if (R.cL) { pc = 0x58d5d6; continue; } // 58d5f4: jl 0x58d5d6
        pc = 0x58d5f6; continue;
      case 0x58d5f6:
        R.push((R.eax >>> 0)); // 58d5f6: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 58d5f7: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58d5fc: add esp, 4
        R.edi = (R.pop()) | 0; // 58d5ff: pop edi
        R.ebp = (R.pop()) | 0; // 58d600: pop ebp
        pc = 0x58d601; continue;
      case 0x58d601:
        R.esi = (R.pop()) | 0; // 58d601: pop esi
        R.ebx = (R.pop()) | 0; // 58d602: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 58d603: add esp, 0x18
        return R.ret(1); // 58d606: ret 4
      default: throw new Error(`f_58d460: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
