// 0x584fa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_584fa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x584fa0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x584fa0:
        R.esp = (R.sub((R.esp >>> 0), 0x214, 32)) | 0; // 584fa0: sub esp, 0x214
        R.push((R.esi >>> 0)); // 584fa6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 584fa7: mov esi, ecx
        R.eax = (0x47) | 0; // 584fa9: mov eax, 0x47
        R.push((R.edi >>> 0)); // 584fae: push edi
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 584faf: mov word ptr [esi + 0x36], ax
        R.m.w16(((R.esi + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 584fb3: mov word ptr [esi + 0x38], ax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 584fb7: mov eax, dword ptr [esi + 0x14]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 584fba: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 584fbc: cmp eax, edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 584fbe: mov dword ptr [esp + 8], edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 584fc2: mov dword ptr [esp + 0x10], edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 584fc6: mov dword ptr [esp + 0x14], edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 584fca: mov dword ptr [esp + 0xc], edi
        if (R.zf) { pc = 0x584fd9; continue; } // 584fce: je 0x584fd9
        pc = 0x584fd0; continue;
      case 0x584fd0:
        R.push((R.eax >>> 0)); // 584fd0: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 584fd1: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 584fd6: add esp, 4
        pc = 0x584fd9; continue;
      case 0x584fd9:
        R.eax = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 584fd9: movsx eax, word ptr [esi + 0x36]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 584fdd: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 584fe0: shl eax, 1
        R.push((R.eax >>> 0)); // 584fe2: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 584fe3: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 584fe8: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 584feb: cmp eax, edi
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 584fed: mov dword ptr [esi + 0x14], eax
        if (!R.zf) { pc = 0x585059; continue; } // 584ff0: jne 0x585059
        pc = 0x584ff2; continue;
      case 0x584ff2:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 584ff2: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 584ff6: lea edx, [esp + 0x11c]
        R.push((R.ecx >>> 0)); // 584ffd: push ecx
        R.push((R.edx >>> 0)); // 584ffe: push edx
        R.push((R.edi >>> 0)); // 584fff: push edi
        R.push((R.edi >>> 0)); // 585000: push edi
        R.push(0x9c4900); // 585001: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 585006: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58500b: add esp, 0x14
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 58500e: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 585012: lea ecx, [esp + 0x11c]
        R.push(0x44e); // 585019: push 0x44e
        R.push((R.eax >>> 0)); // 58501e: push eax
        R.push((R.ecx >>> 0)); // 58501f: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 585020: call 0x90d130
        R.push((R.eax >>> 0)); // 585025: push eax
        R.push(0x9870e8); // 585026: push 0x9870e8
        R.push(0xae24d0); // 58502b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 585030: call 0x944c9f
        R.push((R.edi >>> 0)); // 585035: push edi
        R.push(0xae24d0); // 585036: push 0xae24d0
        R.push(0x9870e0); // 58503b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 585040: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 585045: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 585048: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58504e: xor eax, eax
        R.edi = (R.pop()) | 0; // 585050: pop edi
        R.esi = (R.pop()) | 0; // 585051: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 585052: add esp, 0x214
        return R.ret(0); // 585058: ret 
      case 0x585059:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 585059: mov ecx, dword ptr [0xae235c]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 58505f: mov eax, dword ptr [0xae23b4]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 585064: cmp ecx, edi
        R.push((R.ebx >>> 0)); // 585066: push ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 585067: mov dword ptr [esp + 0x1c], edi
        if (R.cLE) { pc = 0x585186; continue; } // 58506b: jle 0x585186
        pc = 0x585071; continue;
      case 0x585071:
        R.push((R.ebp >>> 0)); // 585071: push ebp
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 585072: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 585074: xor ecx, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 585076: xor ebp, ebp
        pc = 0x585078; continue;
      case 0x585078:
        R.ebx = (R.m.u32(((R.eax + 0x1db) | 0) >>> 0)) | 0; // 585078: mov ebx, dword ptr [eax + 0x1db]
        R.sub((R.ebx >>> 0), R.m.u32(((0x9cf6e8) | 0) >>> 0), 32); // 58507e: cmp ebx, dword ptr [0x9cf6e8]
        if (!R.zf) { pc = 0x585166; continue; } // 585084: jne 0x585166
        pc = 0x58508a; continue;
      case 0x58508a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1df) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58508a: mov bl, byte ptr [eax + 0x1df]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 585090: cmp bl, 1
        if (!R.zf) { pc = 0x5850c5; continue; } // 585093: jne 0x5850c5
        pc = 0x585095; continue;
      case 0x585095:
        R.sub((R.ebp >>> 0), 0x60, 32); // 585095: cmp ebp, 0x60
        if (!R.cL) { pc = 0x585166; continue; } // 585098: jge 0x585166
        pc = 0x58509e; continue;
      case 0x58509e:
        R.ebx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 58509e: mov ebx, dword ptr [esi + 0x14]
        R.m.w32(((R.ebx + R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 5850a1: mov dword ptr [ebx + ebp], eax
        R.ebx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5850a4: mov ebx, dword ptr [esi + 0x14]
        R.m.w8(((R.ebx + R.ebp + 0x5) | 0) >>> 0, 0x0); // 5850a7: mov byte ptr [ebx + ebp + 5], 0
        R.ebx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5850ac: mov ebx, dword ptr [esi + 0x14]
        R.m.w8(((R.ebx + R.ebp + 0x4) | 0) >>> 0, 0x7); // 5850af: mov byte ptr [ebx + ebp + 4], 7
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5850b4: mov ebx, dword ptr [esp + 0x14]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5850b8: inc ebx
        R.ebp = (R.add((R.ebp >>> 0), 0x6, 32)) | 0; // 5850b9: add ebp, 6
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 5850bc: mov dword ptr [esp + 0x14], ebx
        pc = 0x585166; continue; // 5850c0: jmp 0x585166
      case 0x5850c5:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 5850c5: cmp bl, 2
        if (!R.zf) { pc = 0x5850f8; continue; } // 5850c8: jne 0x5850f8
        pc = 0x5850ca; continue;
      case 0x5850ca:
        R.sub((R.edi >>> 0), 0x6c, 32); // 5850ca: cmp edi, 0x6c
        if (!R.cL) { pc = 0x585166; continue; } // 5850cd: jge 0x585166
        pc = 0x5850d3; continue;
      case 0x5850d3:
        R.ebx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5850d3: mov ebx, dword ptr [esi + 0x14]
        R.m.w32(((R.edi + R.ebx + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 5850d6: mov dword ptr [edi + ebx + 0x60], eax
        R.ebx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5850da: mov ebx, dword ptr [esi + 0x14]
        R.m.w8(((R.edi + R.ebx + 0x65) | 0) >>> 0, 0x0); // 5850dd: mov byte ptr [edi + ebx + 0x65], 0
        R.ebx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5850e2: mov ebx, dword ptr [esi + 0x14]
        R.m.w8(((R.edi + R.ebx + 0x64) | 0) >>> 0, 0x8); // 5850e5: mov byte ptr [edi + ebx + 0x64], 8
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5850ea: mov ebx, dword ptr [esp + 0x1c]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5850ee: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x6, 32)) | 0; // 5850ef: add edi, 6
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 5850f2: mov dword ptr [esp + 0x1c], ebx
        pc = 0x585166; continue; // 5850f6: jmp 0x585166
      case 0x5850f8:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 5850f8: cmp bl, 3
        if (!R.zf) { pc = 0x585130; continue; } // 5850fb: jne 0x585130
        pc = 0x5850fd; continue;
      case 0x5850fd:
        R.sub((R.ecx >>> 0), 0x72, 32); // 5850fd: cmp ecx, 0x72
        if (!R.cL) { pc = 0x585166; continue; } // 585100: jge 0x585166
        pc = 0x585102; continue;
      case 0x585102:
        R.ebx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 585102: mov ebx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + R.ebx + 0xcc) | 0) >>> 0, (R.eax >>> 0)); // 585105: mov dword ptr [ecx + ebx + 0xcc], eax
        R.ebx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 58510c: mov ebx, dword ptr [esi + 0x14]
        R.m.w8(((R.ecx + R.ebx + 0xd1) | 0) >>> 0, 0x0); // 58510f: mov byte ptr [ecx + ebx + 0xd1], 0
        R.ebx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 585117: mov ebx, dword ptr [esi + 0x14]
        R.m.w8(((R.ecx + R.ebx + 0xd0) | 0) >>> 0, 0xd); // 58511a: mov byte ptr [ecx + ebx + 0xd0], 0xd
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 585122: mov ebx, dword ptr [esp + 0x18]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 585126: inc ebx
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 585127: add ecx, 6
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 58512a: mov dword ptr [esp + 0x18], ebx
        pc = 0x585166; continue; // 58512e: jmp 0x585166
      case 0x585130:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 585130: cmp bl, 4
        if (!R.zf) { pc = 0x585166; continue; } // 585133: jne 0x585166
        pc = 0x585135; continue;
      case 0x585135:
        R.sub((R.edx >>> 0), 0x6c, 32); // 585135: cmp edx, 0x6c
        if (!R.cL) { pc = 0x585166; continue; } // 585138: jge 0x585166
        pc = 0x58513a; continue;
      case 0x58513a:
        R.ebx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 58513a: mov ebx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + R.ebx + 0x13e) | 0) >>> 0, (R.eax >>> 0)); // 58513d: mov dword ptr [edx + ebx + 0x13e], eax
        R.ebx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 585144: mov ebx, dword ptr [esi + 0x14]
        R.m.w8(((R.edx + R.ebx + 0x143) | 0) >>> 0, 0x0); // 585147: mov byte ptr [edx + ebx + 0x143], 0
        R.ebx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 58514f: mov ebx, dword ptr [esi + 0x14]
        R.m.w8(((R.edx + R.ebx + 0x142) | 0) >>> 0, 0x0); // 585152: mov byte ptr [edx + ebx + 0x142], 0
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 58515a: mov ebx, dword ptr [esp + 0x10]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 58515e: inc ebx
        R.edx = (R.add((R.edx >>> 0), 0x6, 32)) | 0; // 58515f: add edx, 6
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 585162: mov dword ptr [esp + 0x10], ebx
        pc = 0x585166; continue;
      case 0x585166:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 585166: mov ebx, dword ptr [esp + 0x20]
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 58516a: add eax, 0x245
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 58516f: inc ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 585170: mov dword ptr [esp + 0x20], ebx
        R.ebx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 585174: movsx ebx, bx
        R.sub((R.ebx >>> 0), R.m.u32(((0xae235c) | 0) >>> 0), 32); // 585177: cmp ebx, dword ptr [0xae235c]
        if (R.cL) { pc = 0x585078; continue; } // 58517d: jl 0x585078
        pc = 0x585183; continue;
      case 0x585183:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 585183: xor edi, edi
        R.ebp = (R.pop()) | 0; // 585185: pop ebp
        pc = 0x585186; continue;
      case 0x585186:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 585186: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 58518a: mov eax, dword ptr [esp + 0x18]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 58518e: mov ebx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 585192: mov ecx, dword ptr [esp + 0xc]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 585196: add edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 585198: add edx, ebx
        R.ebx = (R.pop()) | 0; // 58519a: pop ebx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 58519b: add edx, ecx
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 58519d: movsx ecx, word ptr [esi + 0x36]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5851a1: cmp edx, ecx
        if (R.zf) { pc = 0x5851b4; continue; } // 5851a3: je 0x5851b4
        pc = 0x5851a5; continue;
      case 0x5851a5:
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5851a5: mov word ptr [esi + 0x36], di
        R.edi = (R.pop()) | 0; // 5851a9: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5851aa: xor eax, eax
        R.esi = (R.pop()) | 0; // 5851ac: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 5851ad: add esp, 0x214
        return R.ret(0); // 5851b3: ret 
      case 0x5851b4:
        R.edi = (R.pop()) | 0; // 5851b4: pop edi
        R.eax = (0x1) | 0; // 5851b5: mov eax, 1
        R.esi = (R.pop()) | 0; // 5851ba: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 5851bb: add esp, 0x214
        return R.ret(0); // 5851c1: ret 
      default: throw new Error(`f_584fa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
