// 0x53bd10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 5e8290=9, 600a50=5, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53bd10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53bd10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x53bd10:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 53bd10: sub esp, 0x208
        R.push((R.esi >>> 0)); // 53bd16: push esi
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 53bd17: mov esi, dword ptr [esp + 0x210]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53bd1e: test esi, esi
        R.push((R.edi >>> 0)); // 53bd20: push edi
        if (!R.zf) { pc = 0x53bd8f; continue; } // 53bd21: jne 0x53bd8f
        pc = 0x53bd23; continue;
      case 0x53bd23:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 53bd23: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 53bd27: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 53bd2e: push eax
        R.push((R.ecx >>> 0)); // 53bd2f: push ecx
        R.push((R.esi >>> 0)); // 53bd30: push esi
        R.push((R.esi >>> 0)); // 53bd31: push esi
        R.push(0x9b5ac8); // 53bd32: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 53bd37: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53bd3c: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 53bd3f: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 53bd43: lea eax, [esp + 0x110]
        R.push(0x35a0); // 53bd4a: push 0x35a0
        R.push((R.edx >>> 0)); // 53bd4f: push edx
        R.push((R.eax >>> 0)); // 53bd50: push eax
        pc = 0x53bd51; continue;
      case 0x53bd51:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 53bd51: call 0x90d130
        R.push((R.eax >>> 0)); // 53bd56: push eax
        R.push(0x9870e8); // 53bd57: push 0x9870e8
        R.push(0xae24d0); // 53bd5c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 53bd61: call 0x944c9f
        R.push(0x0); // 53bd66: push 0
        R.push(0xae24d0); // 53bd68: push 0xae24d0
        R.push(0x9870e0); // 53bd6d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 53bd72: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 53bd77: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 53bd7a: mov dword ptr [0xb67a34], 0
        pc = 0x53bd84; continue;
      case 0x53bd84:
        R.edi = (R.pop()) | 0; // 53bd84: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bd85: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bd87: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 53bd88: add esp, 0x208
        return R.ret(0); // 53bd8e: ret 
      case 0x53bd8f:
        R.edi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 53bd8f: mov edi, dword ptr [esp + 0x218]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 53bd96: test edi, edi
        if (!R.zf) { pc = 0x53bdca; continue; } // 53bd98: jne 0x53bdca
        pc = 0x53bd9a; continue;
      case 0x53bd9a:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 53bd9a: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 53bda1: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 53bda5: push ecx
        R.push((R.edx >>> 0)); // 53bda6: push edx
        R.push((R.edi >>> 0)); // 53bda7: push edi
        R.push((R.edi >>> 0)); // 53bda8: push edi
        R.push(0x9b5ac8); // 53bda9: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 53bdae: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53bdb3: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 53bdb6: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 53bdbd: lea ecx, [esp + 0x10]
        R.push(0x35a7); // 53bdc1: push 0x35a7
        R.push((R.eax >>> 0)); // 53bdc6: push eax
        R.push((R.ecx >>> 0)); // 53bdc7: push ecx
        pc = 0x53bd51; continue; // 53bdc8: jmp 0x53bd51
      case 0x53bdca:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 53bdca: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 53bdd0: mov eax, dword ptr [edi]
        R.edx = (R.add((R.edx >>> 0), 0xfffffff0, 32)) | 0; // 53bdd2: add edx, -0x10
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 53bdd5: cmp eax, edx
        if (R.cL) { pc = 0x53bde3; continue; } // 53bdd7: jl 0x53bde3
        pc = 0x53bdd9; continue;
      case 0x53bdd9:
        R.sub(R.m.u8(((R.esp + 0x21c) | 0) >>> 0), 0x5, 8); // 53bdd9: cmp byte ptr [esp + 0x21c], 5
        if (!R.zf) { pc = 0x53bd84; continue; } // 53bde1: jne 0x53bd84
        pc = 0x53bde3; continue;
      case 0x53bde3:
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 53bde3: mov eax, dword ptr [esp + 0x220]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53bdea: test eax, eax
        if (R.zf) { pc = 0x53be1d; continue; } // 53bdec: je 0x53be1d
        pc = 0x53bdee; continue;
      case 0x53bdee:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 53bdee: mov ecx, dword ptr [0xae2350]
        R.push((R.eax >>> 0)); // 53bdf4: push eax
        R.edx = (((R.ecx + R.ecx) | 0)) | 0; // 53bdf5: lea edx, [ecx + ecx]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 53bdf8: mov ecx, dword ptr [0xae235c]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 53bdfe: sub ecx, edx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 53be00: mov edx, dword ptr [esi]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 53be02: cmp edx, ecx
        if (R.cL) { pc = 0x53be10; continue; } // 53be04: jl 0x53be10
        pc = 0x53be06; continue;
      case 0x53be06:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 53be06: lea edx, [esp + 0xc]
        R.ecx = (((R.edi + 0x29) | 0)) | 0; // 53be0a: lea ecx, [edi + 0x29]
        R.push((R.edx >>> 0)); // 53be0d: push edx
        pc = 0x53be18; continue; // 53be0e: jmp 0x53be18
      case 0x53be10:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 53be10: lea eax, [esp + 0xc]
        R.ecx = (((R.edi + 0x3e) | 0)) | 0; // 53be14: lea ecx, [edi + 0x3e]
        R.push((R.eax >>> 0)); // 53be17: push eax
        pc = 0x53be18; continue;
      case 0x53be18:
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 53be18: call 0x417c10
        pc = 0x53be1d; continue;
      case 0x53be1d:
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 53be1d: mov eax, dword ptr [esp + 0x228]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53be24: test eax, eax
        if (R.zf) { pc = 0x53be51; continue; } // 53be26: je 0x53be51
        pc = 0x53be28; continue;
      case 0x53be28:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53be28: mov al, byte ptr [esp + 0x21c]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 53be2f: cmp al, 0xb
        if (R.zf) { pc = 0x53be3f; continue; } // 53be31: je 0x53be3f
        pc = 0x53be33; continue;
      case 0x53be33:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 53be33: cmp al, 0xc
        if (R.zf) { pc = 0x53be3f; continue; } // 53be35: je 0x53be3f
        pc = 0x53be37; continue;
      case 0x53be37:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 53be37: cmp al, 0xd
        if (R.zf) { pc = 0x53be3f; continue; } // 53be39: je 0x53be3f
        pc = 0x53be3b; continue;
      case 0x53be3b:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 53be3b: cmp al, 0xf
        if (!R.zf) { pc = 0x53be49; continue; } // 53be3d: jne 0x53be49
        pc = 0x53be3f; continue;
      case 0x53be3f:
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0xb); // 53be3f: mov byte ptr [esp + 0x21c], 0xb
        pc = 0x53be51; continue; // 53be47: jmp 0x53be51
      case 0x53be49:
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0x0); // 53be49: mov byte ptr [esp + 0x21c], 0
        pc = 0x53be51; continue;
      case 0x53be51:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 53be51: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53be54: test eax, eax
        if (R.zf) { pc = 0x53be98; continue; } // 53be56: je 0x53be98
        pc = 0x53be58; continue;
      case 0x53be58:
        R.push(0x0); // 53be58: push 0
        R.push(0x0); // 53be5a: push 0
        R.push(0x1); // 53be5c: push 1
        R.push(0x0); // 53be5e: push 0
        R.push((R.esi >>> 0)); // 53be60: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 53be61: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53be66: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53be69: test eax, eax
        if (!R.zf) { pc = 0x53be98; continue; } // 53be6b: jne 0x53be98
        pc = 0x53be6d; continue;
      case 0x53be6d:
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 53be6d: mov ecx, dword ptr [edi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0x5) | 0) >>> 0), 0x55, 16); // 53be70: cmp word ptr [ecx + 5], 0x55
        if (R.cLE) { pc = 0x53be98; continue; } // 53be75: jle 0x53be98
        pc = 0x53be77; continue;
      case 0x53be77:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53be77: mov al, byte ptr [esp + 0x21c]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 53be7e: cmp al, 6
        if (!R.zf) { pc = 0x53be8c; continue; } // 53be80: jne 0x53be8c
        pc = 0x53be82; continue;
      case 0x53be82:
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0xd); // 53be82: mov byte ptr [esp + 0x21c], 0xd
        pc = 0x53be98; continue; // 53be8a: jmp 0x53be98
      case 0x53be8c:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 53be8c: cmp al, 8
        if (!R.zf) { pc = 0x53be98; continue; } // 53be8e: jne 0x53be98
        pc = 0x53be90; continue;
      case 0x53be90:
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0xf); // 53be90: mov byte ptr [esp + 0x21c], 0xf
        pc = 0x53be98; continue;
      case 0x53be98:
        R.eax = (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) << 24 >> 24)) | 0; // 53be98: movsx eax, byte ptr [esp + 0x21c]
        R.sub((R.eax >>> 0), 0xf, 32); // 53bea0: cmp eax, 0xf
        if (!R.cBE) { pc = 0x53bd84; continue; } // 53bea3: ja 0x53bd84
        pc = 0x53bea9; continue;
      case 0x53bea9:
        pc = [0x53bffe, 0x53beb0, 0x53bec9, 0x53bec9, 0x53bec9, 0x53beff, 0x53bf18, 0x53bf18, 0x53bf31, 0x53bf67, 0x53bf9a, 0x53bfcd, 0x53c043, 0x53c078, 0x53bd84, 0x53c0c5][R.eax >>> 0]; continue; // 53bea9: jmp dword ptr [eax*4 + 0x53c14c]
      case 0x53beb0:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 53beb0: mov eax, dword ptr [esi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53beb6: test eax, eax
        if (!R.zf) { pc = 0x53bd84; continue; } // 53beb8: jne 0x53bd84
        pc = 0x53bebe; continue;
      case 0x53bebe:
        R.m.w32(((R.esi + 0xbf) | 0) >>> 0, (R.edi >>> 0)); // 53bebe: mov dword ptr [esi + 0xbf], edi
        pc = 0x53bffe; continue; // 53bec4: jmp 0x53bffe
      case 0x53bec9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bec9: xor eax, eax
        R.ecx = (((R.esi + 0xc3) | 0)) | 0; // 53becb: lea ecx, [esi + 0xc3]
        pc = 0x53bed1; continue;
      case 0x53bed1:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 53bed1: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x53beea; continue; } // 53bed4: je 0x53beea
        pc = 0x53bed6; continue;
      case 0x53bed6:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 53bed6: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 53bed7: add ecx, 4
        R.sub((R.eax >>> 0), 0x3, 32); // 53beda: cmp eax, 3
        if (R.cL) { pc = 0x53bed1; continue; } // 53bedd: jl 0x53bed1
        pc = 0x53bedf; continue;
      case 0x53bedf:
        R.edi = (R.pop()) | 0; // 53bedf: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bee0: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bee2: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 53bee3: add esp, 0x208
        return R.ret(0); // 53bee9: ret 
      case 0x53beea:
        R.sub((R.eax >>> 0), 0x3, 32); // 53beea: cmp eax, 3
        if (!R.cL) { pc = 0x53bd84; continue; } // 53beed: jge 0x53bd84
        pc = 0x53bef3; continue;
      case 0x53bef3:
        R.m.w32(((R.esi + R.eax * 4 + 0xc3) | 0) >>> 0, (R.edi >>> 0)); // 53bef3: mov dword ptr [esi + eax*4 + 0xc3], edi
        pc = 0x53bffe; continue; // 53befa: jmp 0x53bffe
      case 0x53beff:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 53beff: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53bf05: test eax, eax
        if (!R.zf) { pc = 0x53bd84; continue; } // 53bf07: jne 0x53bd84
        pc = 0x53bf0d; continue;
      case 0x53bf0d:
        R.m.w32(((R.esi + 0xcf) | 0) >>> 0, (R.edi >>> 0)); // 53bf0d: mov dword ptr [esi + 0xcf], edi
        pc = 0x53bffe; continue; // 53bf13: jmp 0x53bffe
      case 0x53bf18:
        R.eax = (R.m.u32(((R.esi + 0xd3) | 0) >>> 0)) | 0; // 53bf18: mov eax, dword ptr [esi + 0xd3]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53bf1e: test eax, eax
        if (!R.zf) { pc = 0x53bd84; continue; } // 53bf20: jne 0x53bd84
        pc = 0x53bf26; continue;
      case 0x53bf26:
        R.m.w32(((R.esi + 0xd3) | 0) >>> 0, (R.edi >>> 0)); // 53bf26: mov dword ptr [esi + 0xd3], edi
        pc = 0x53bffe; continue; // 53bf2c: jmp 0x53bffe
      case 0x53bf31:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bf31: xor eax, eax
        R.ecx = (((R.esi + 0x19f) | 0)) | 0; // 53bf33: lea ecx, [esi + 0x19f]
        pc = 0x53bf39; continue;
      case 0x53bf39:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 53bf39: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x53bf52; continue; } // 53bf3c: je 0x53bf52
        pc = 0x53bf3e; continue;
      case 0x53bf3e:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 53bf3e: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 53bf3f: add ecx, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 53bf42: cmp eax, 5
        if (R.cL) { pc = 0x53bf39; continue; } // 53bf45: jl 0x53bf39
        pc = 0x53bf47; continue;
      case 0x53bf47:
        R.edi = (R.pop()) | 0; // 53bf47: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bf48: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bf4a: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 53bf4b: add esp, 0x208
        return R.ret(0); // 53bf51: ret 
      case 0x53bf52:
        R.sub((R.eax >>> 0), 0x5, 32); // 53bf52: cmp eax, 5
        if (!R.cL) { pc = 0x53bd84; continue; } // 53bf55: jge 0x53bd84
        pc = 0x53bf5b; continue;
      case 0x53bf5b:
        R.m.w32(((R.esi + R.eax * 4 + 0x19f) | 0) >>> 0, (R.edi >>> 0)); // 53bf5b: mov dword ptr [esi + eax*4 + 0x19f], edi
        pc = 0x53bffe; continue; // 53bf62: jmp 0x53bffe
      case 0x53bf67:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bf67: xor eax, eax
        R.ecx = (((R.esi + 0x1b3) | 0)) | 0; // 53bf69: lea ecx, [esi + 0x1b3]
        pc = 0x53bf6f; continue;
      case 0x53bf6f:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 53bf6f: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x53bf88; continue; } // 53bf72: je 0x53bf88
        pc = 0x53bf74; continue;
      case 0x53bf74:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 53bf74: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 53bf75: add ecx, 4
        R.sub((R.eax >>> 0), 0x7, 32); // 53bf78: cmp eax, 7
        if (R.cL) { pc = 0x53bf6f; continue; } // 53bf7b: jl 0x53bf6f
        pc = 0x53bf7d; continue;
      case 0x53bf7d:
        R.edi = (R.pop()) | 0; // 53bf7d: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bf7e: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bf80: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 53bf81: add esp, 0x208
        return R.ret(0); // 53bf87: ret 
      case 0x53bf88:
        R.sub((R.eax >>> 0), 0x7, 32); // 53bf88: cmp eax, 7
        if (!R.cL) { pc = 0x53bd84; continue; } // 53bf8b: jge 0x53bd84
        pc = 0x53bf91; continue;
      case 0x53bf91:
        R.m.w32(((R.esi + R.eax * 4 + 0x1b3) | 0) >>> 0, (R.edi >>> 0)); // 53bf91: mov dword ptr [esi + eax*4 + 0x1b3], edi
        pc = 0x53bffe; continue; // 53bf98: jmp 0x53bffe
      case 0x53bf9a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bf9a: xor eax, eax
        R.ecx = (((R.esi + 0x1cf) | 0)) | 0; // 53bf9c: lea ecx, [esi + 0x1cf]
        pc = 0x53bfa2; continue;
      case 0x53bfa2:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 53bfa2: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x53bfbb; continue; } // 53bfa5: je 0x53bfbb
        pc = 0x53bfa7; continue;
      case 0x53bfa7:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 53bfa7: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 53bfa8: add ecx, 4
        R.sub((R.eax >>> 0), 0x3, 32); // 53bfab: cmp eax, 3
        if (R.cL) { pc = 0x53bfa2; continue; } // 53bfae: jl 0x53bfa2
        pc = 0x53bfb0; continue;
      case 0x53bfb0:
        R.edi = (R.pop()) | 0; // 53bfb0: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bfb1: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bfb3: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 53bfb4: add esp, 0x208
        return R.ret(0); // 53bfba: ret 
      case 0x53bfbb:
        R.sub((R.eax >>> 0), 0x3, 32); // 53bfbb: cmp eax, 3
        if (!R.cL) { pc = 0x53bd84; continue; } // 53bfbe: jge 0x53bd84
        pc = 0x53bfc4; continue;
      case 0x53bfc4:
        R.m.w32(((R.esi + R.eax * 4 + 0x1cf) | 0) >>> 0, (R.edi >>> 0)); // 53bfc4: mov dword ptr [esi + eax*4 + 0x1cf], edi
        pc = 0x53bffe; continue; // 53bfcb: jmp 0x53bffe
      case 0x53bfcd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bfcd: xor eax, eax
        R.ecx = (((R.esi + 0xd7) | 0)) | 0; // 53bfcf: lea ecx, [esi + 0xd7]
        pc = 0x53bfd5; continue;
      case 0x53bfd5:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 53bfd5: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x53bfee; continue; } // 53bfd8: je 0x53bfee
        pc = 0x53bfda; continue;
      case 0x53bfda:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 53bfda: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 53bfdb: add ecx, 4
        R.sub((R.eax >>> 0), 0x32, 32); // 53bfde: cmp eax, 0x32
        if (R.cL) { pc = 0x53bfd5; continue; } // 53bfe1: jl 0x53bfd5
        pc = 0x53bfe3; continue;
      case 0x53bfe3:
        R.edi = (R.pop()) | 0; // 53bfe3: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bfe4: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bfe6: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 53bfe7: add esp, 0x208
        return R.ret(0); // 53bfed: ret 
      case 0x53bfee:
        R.sub((R.eax >>> 0), 0x32, 32); // 53bfee: cmp eax, 0x32
        if (!R.cL) { pc = 0x53bd84; continue; } // 53bff1: jge 0x53bd84
        pc = 0x53bff7; continue;
      case 0x53bff7:
        R.m.w32(((R.esi + R.eax * 4 + 0xd7) | 0) >>> 0, (R.edi >>> 0)); // 53bff7: mov dword ptr [esi + eax*4 + 0xd7], edi
        pc = 0x53bffe; continue;
      case 0x53bffe:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 53bffe: mov eax, dword ptr [esp + 0x224]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53c005: test eax, eax
        if (R.zf) { pc = 0x53c13c; continue; } // 53c007: je 0x53c13c
        pc = 0x53c00d; continue;
      case 0x53c00d:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 53c00d: mov edx, dword ptr [0xae2350]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 53c013: mov ecx, dword ptr [0xae235c]
        R.eax = (((R.edx + R.edx) | 0)) | 0; // 53c019: lea eax, [edx + edx]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 53c01c: sub ecx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 53c01e: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 53c020: cmp eax, ecx
        if (R.cL) { pc = 0x53c12f; continue; } // 53c022: jl 0x53c12f
        pc = 0x53c028; continue;
      case 0x53c028:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53c028: mov dl, byte ptr [esp + 0x21c]
        R.m.w32(((R.edi + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 53c02f: mov dword ptr [edi + 0x24], esi
        R.m.w8(((R.edi + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53c032: mov byte ptr [edi + 0x28], dl
        R.edi = (R.pop()) | 0; // 53c035: pop edi
        R.eax = (0x1) | 0; // 53c036: mov eax, 1
        R.esi = (R.pop()) | 0; // 53c03b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 53c03c: add esp, 0x208
        return R.ret(0); // 53c042: ret 
      case 0x53c043:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 53c043: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53c049: test eax, eax
        if (!R.zf) { pc = 0x53bd84; continue; } // 53c04b: jne 0x53bd84
        pc = 0x53c051; continue;
      case 0x53c051:
        R.m.w32(((R.esi + 0xcf) | 0) >>> 0, (R.edi >>> 0)); // 53c051: mov dword ptr [esi + 0xcf], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53c057: xor eax, eax
        R.ecx = (((R.esi + 0xd7) | 0)) | 0; // 53c059: lea ecx, [esi + 0xd7]
        pc = 0x53c05f; continue;
      case 0x53c05f:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 53c05f: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x53bfee; continue; } // 53c062: je 0x53bfee
        pc = 0x53c064; continue;
      case 0x53c064:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 53c064: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 53c065: add ecx, 4
        R.sub((R.eax >>> 0), 0x32, 32); // 53c068: cmp eax, 0x32
        if (R.cL) { pc = 0x53c05f; continue; } // 53c06b: jl 0x53c05f
        pc = 0x53c06d; continue;
      case 0x53c06d:
        R.edi = (R.pop()) | 0; // 53c06d: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53c06e: xor eax, eax
        R.esi = (R.pop()) | 0; // 53c070: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 53c071: add esp, 0x208
        return R.ret(0); // 53c077: ret 
      case 0x53c078:
        R.eax = (R.m.u32(((R.esi + 0xd3) | 0) >>> 0)) | 0; // 53c078: mov eax, dword ptr [esi + 0xd3]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53c07e: test eax, eax
        if (!R.zf) { pc = 0x53bd84; continue; } // 53c080: jne 0x53bd84
        pc = 0x53c086; continue;
      case 0x53c086:
        R.m.w32(((R.esi + 0xd3) | 0) >>> 0, (R.edi >>> 0)); // 53c086: mov dword ptr [esi + 0xd3], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53c08c: xor eax, eax
        R.ecx = (((R.esi + 0xd7) | 0)) | 0; // 53c08e: lea ecx, [esi + 0xd7]
        pc = 0x53c094; continue;
      case 0x53c094:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 53c094: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x53c0af; continue; } // 53c097: je 0x53c0af
        pc = 0x53c099; continue;
      case 0x53c099:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 53c099: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 53c09a: add ecx, 4
        R.sub((R.eax >>> 0), 0x32, 32); // 53c09d: cmp eax, 0x32
        if (R.cL) { pc = 0x53c094; continue; } // 53c0a0: jl 0x53c094
        pc = 0x53c0a2; continue;
      case 0x53c0a2:
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0x6); // 53c0a2: mov byte ptr [esp + 0x21c], 6
        pc = 0x53bffe; continue; // 53c0aa: jmp 0x53bffe
      case 0x53c0af:
        R.sub((R.eax >>> 0), 0x32, 32); // 53c0af: cmp eax, 0x32
        if (R.cL) { pc = 0x53bff7; continue; } // 53c0b2: jl 0x53bff7
        pc = 0x53c0b8; continue;
      case 0x53c0b8:
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0x6); // 53c0b8: mov byte ptr [esp + 0x21c], 6
        pc = 0x53bffe; continue; // 53c0c0: jmp 0x53bffe
      case 0x53c0c5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53c0c5: xor eax, eax
        R.ecx = (((R.esi + 0x19f) | 0)) | 0; // 53c0c7: lea ecx, [esi + 0x19f]
        pc = 0x53c0cd; continue;
      case 0x53c0cd:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 53c0cd: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x53c0e6; continue; } // 53c0d0: je 0x53c0e6
        pc = 0x53c0d2; continue;
      case 0x53c0d2:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 53c0d2: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 53c0d3: add ecx, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 53c0d6: cmp eax, 5
        if (R.cL) { pc = 0x53c0cd; continue; } // 53c0d9: jl 0x53c0cd
        pc = 0x53c0db; continue;
      case 0x53c0db:
        R.edi = (R.pop()) | 0; // 53c0db: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53c0dc: xor eax, eax
        R.esi = (R.pop()) | 0; // 53c0de: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 53c0df: add esp, 0x208
        return R.ret(0); // 53c0e5: ret 
      case 0x53c0e6:
        R.sub((R.eax >>> 0), 0x5, 32); // 53c0e6: cmp eax, 5
        if (!R.cL) { pc = 0x53bd84; continue; } // 53c0e9: jge 0x53bd84
        pc = 0x53c0ef; continue;
      case 0x53c0ef:
        R.m.w32(((R.esi + R.eax * 4 + 0x19f) | 0) >>> 0, (R.edi >>> 0)); // 53c0ef: mov dword ptr [esi + eax*4 + 0x19f], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53c0f6: xor eax, eax
        R.ecx = (((R.esi + 0xd7) | 0)) | 0; // 53c0f8: lea ecx, [esi + 0xd7]
        pc = 0x53c0fe; continue;
      case 0x53c0fe:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 53c0fe: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x53c119; continue; } // 53c101: je 0x53c119
        pc = 0x53c103; continue;
      case 0x53c103:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 53c103: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 53c104: add ecx, 4
        R.sub((R.eax >>> 0), 0x32, 32); // 53c107: cmp eax, 0x32
        if (R.cL) { pc = 0x53c0fe; continue; } // 53c10a: jl 0x53c0fe
        pc = 0x53c10c; continue;
      case 0x53c10c:
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0x8); // 53c10c: mov byte ptr [esp + 0x21c], 8
        pc = 0x53bffe; continue; // 53c114: jmp 0x53bffe
      case 0x53c119:
        R.sub((R.eax >>> 0), 0x32, 32); // 53c119: cmp eax, 0x32
        if (R.cL) { pc = 0x53bff7; continue; } // 53c11c: jl 0x53bff7
        pc = 0x53c122; continue;
      case 0x53c122:
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0x8); // 53c122: mov byte ptr [esp + 0x21c], 8
        pc = 0x53bffe; continue; // 53c12a: jmp 0x53bffe
      case 0x53c12f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53c12f: mov al, byte ptr [esp + 0x21c]
        R.m.w32(((R.edi + 0x39) | 0) >>> 0, (R.esi >>> 0)); // 53c136: mov dword ptr [edi + 0x39], esi
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 53c139: mov byte ptr [edi + 0x3d], al
        pc = 0x53c13c; continue;
      case 0x53c13c:
        R.edi = (R.pop()) | 0; // 53c13c: pop edi
        R.eax = (0x1) | 0; // 53c13d: mov eax, 1
        R.esi = (R.pop()) | 0; // 53c142: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 53c143: add esp, 0x208
        return R.ret(0); // 53c149: ret 
      default: throw new Error(`f_53bd10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
