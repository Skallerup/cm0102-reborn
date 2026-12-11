// 0x92ae60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afbd0=3, 4afd80=2, 4b0700=1, 5e8290=0, 6699d0=1, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92ae60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92ae60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92ae60:
        R.eax = (0x2144) | 0; // 92ae60: mov eax, 0x2144
        R.esp = (R.esp - R.eax) | 0; // 92ae65: call 0x945610
        R.push((R.ebx >>> 0)); // 92ae6a: push ebx
        R.push((R.ebp >>> 0)); // 92ae6b: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x2150) | 0) >>> 0)) | 0; // 92ae6c: mov ebp, dword ptr [esp + 0x2150]
        R.push((R.esi >>> 0)); // 92ae73: push esi
        R.ebx = ((R.ecx >>> 0)) | 0; // 92ae74: mov ebx, ecx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 92ae76: xor esi, esi
        R.sub((R.ebp >>> 0), 0xffffffff, 32); // 92ae78: cmp ebp, -1
        R.push((R.edi >>> 0)); // 92ae7b: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 92ae7c: mov dword ptr [esp + 0x10], ebx
        if (R.zf) { pc = 0x92b141; continue; } // 92ae80: je 0x92b141
        pc = 0x92ae86; continue;
      case 0x92ae86:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 92ae86: xor edx, edx
        R.eax = (0xb63d64) | 0; // 92ae88: mov eax, 0xb63d64
        pc = 0x92ae8d; continue;
      case 0x92ae8d:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ae8d: mov ecx, dword ptr [eax]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 92ae8f: mov edi, dword ptr [0xae23d0]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 92ae95: test ecx, ecx
        if (R.zf) { pc = 0x92aea4; continue; } // 92ae97: je 0x92aea4
        pc = 0x92ae99; continue;
      case 0x92ae99:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.ebp >>> 0), 32); // 92ae99: cmp dword ptr [ecx], ebp
        if (!R.zf) { pc = 0x92aea4; continue; } // 92ae9b: jne 0x92aea4
        pc = 0x92ae9d; continue;
      case 0x92ae9d:
        R.ecx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 92ae9d: mov ecx, dword ptr [eax - 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 92aea0: test ecx, ecx
        if (R.zf) { pc = 0x92aeb1; continue; } // 92aea2: je 0x92aeb1
        pc = 0x92aea4; continue;
      case 0x92aea4:
        R.eax = (R.add((R.eax >>> 0), 0x48, 32)) | 0; // 92aea4: add eax, 0x48
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 92aea7: inc edx
        R.sub((R.eax >>> 0), 0xb6473c, 32); // 92aea8: cmp eax, 0xb6473c
        if (R.cL) { pc = 0x92ae8d; continue; } // 92aead: jl 0x92ae8d
        pc = 0x92aeaf; continue;
      case 0x92aeaf:
        pc = 0x92aebf; continue; // 92aeaf: jmp 0x92aebf
      case 0x92aeb1:
        R.eax = (((R.edx + R.edx * 8) | 0)) | 0; // 92aeb1: lea eax, [edx + edx*8]
        R.esi = (R.m.u32(((R.eax * 8 + 0xb63d7e) | 0) >>> 0)) | 0; // 92aeb4: mov esi, dword ptr [eax*8 + 0xb63d7e]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 92aebb: test esi, esi
        if (!R.zf) { pc = 0x92aef7; continue; } // 92aebd: jne 0x92aef7
        pc = 0x92aebf; continue;
      case 0x92aebf:
        R.sub((R.ebp >>> 0), R.m.u32(((0x9cfa0c) | 0) >>> 0), 32); // 92aebf: cmp ebp, dword ptr [0x9cfa0c]
        if (!R.zf) { pc = 0x92aece; continue; } // 92aec5: jne 0x92aece
        pc = 0x92aec7; continue;
      case 0x92aec7:
        R.eax = (R.m.u32(((0x9cf7d0) | 0) >>> 0)) | 0; // 92aec7: mov eax, dword ptr [0x9cf7d0]
        pc = 0x92aeea; continue; // 92aecc: jmp 0x92aeea
      case 0x92aece:
        R.sub((R.ebp >>> 0), R.m.u32(((0x9cfa18) | 0) >>> 0), 32); // 92aece: cmp ebp, dword ptr [0x9cfa18]
        if (!R.zf) { pc = 0x92aedd; continue; } // 92aed4: jne 0x92aedd
        pc = 0x92aed6; continue;
      case 0x92aed6:
        R.eax = (R.m.u32(((0x9cf7cc) | 0) >>> 0)) | 0; // 92aed6: mov eax, dword ptr [0x9cf7cc]
        pc = 0x92aeea; continue; // 92aedb: jmp 0x92aeea
      case 0x92aedd:
        R.sub((R.ebp >>> 0), R.m.u32(((0x9cfa14) | 0) >>> 0), 32); // 92aedd: cmp ebp, dword ptr [0x9cfa14]
        if (!R.zf) { pc = 0x92aef7; continue; } // 92aee3: jne 0x92aef7
        pc = 0x92aee5; continue;
      case 0x92aee5:
        R.eax = (R.m.u32(((0x9cf72c) | 0) >>> 0)) | 0; // 92aee5: mov eax, dword ptr [0x9cf72c]
        pc = 0x92aeea; continue;
      case 0x92aeea:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 92aeea: lea ecx, [eax + eax*2]
        R.esi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 92aeed: lea esi, [ecx + ecx*8]
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 92aef0: shl esi, 2
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 92aef3: sub esi, eax
        R.esi = (R.add((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 92aef5: add esi, edi
        pc = 0x92aef7; continue;
      case 0x92aef7:
        R.eax = (R.m.u32(((R.esp + 0x2168) | 0) >>> 0)) | 0; // 92aef7: mov eax, dword ptr [esp + 0x2168]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 92aefe: cmp eax, -1
        if (R.zf) { pc = 0x92af10; continue; } // 92af01: je 0x92af10
        pc = 0x92af03; continue;
      case 0x92af03:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 92af03: lea ecx, [eax + eax*2]
        R.esi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 92af06: lea esi, [ecx + ecx*8]
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 92af09: shl esi, 2
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 92af0c: sub esi, eax
        R.esi = (R.add((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 92af0e: add esi, edi
        pc = 0x92af10; continue;
      case 0x92af10:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x2164) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92af10: mov di, word ptr [esp + 0x2164]
        R.ebp = (R.m.u32(((R.esp + 0x2160) | 0) >>> 0)) | 0; // 92af18: mov ebp, dword ptr [esp + 0x2160]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 92af1f: test esi, esi
        if (R.zf) { pc = 0x92afaf; continue; } // 92af21: je 0x92afaf
        pc = 0x92af27; continue;
      case 0x92af27:
        R.ecx = (R.m.u32(((R.esp + 0x2158) | 0) >>> 0)) | 0; // 92af27: mov ecx, dword ptr [esp + 0x2158]
        R.edx = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 92af2e: mov edx, dword ptr [0xae23a4]
        R.eax = ((R.ecx >>> 0)) | 0; // 92af34: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 92af36: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 92af39: add eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 92af3b: lea ecx, [eax + eax*2]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92af3e: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92af41: push eax
        R.call(0x6699d0, { n: 1, thisEcx: false, calleeClean: false }); // 92af42: call 0x6699d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92af47: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92af4a: test eax, eax
        if (!R.zf) { pc = 0x92af56; continue; } // 92af4c: jne 0x92af56
        pc = 0x92af4e; continue;
      case 0x92af4e:
        R.sub(R.m.u16(((R.ebx + 0x40) | 0) >>> 0), 0x7d1, 16); // 92af4e: cmp word ptr [ebx + 0x40], 0x7d1
        if (!R.zf) { pc = 0x92afaf; continue; } // 92af54: jne 0x92afaf
        pc = 0x92af56; continue;
      case 0x92af56:
        R.push(0x0); // 92af56: push 0
        R.push((R.esi >>> 0)); // 92af58: push esi
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 92af59: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 92af5e: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92af61: test eax, eax
        if (R.zf) { pc = 0x92afaf; continue; } // 92af63: je 0x92afaf
        pc = 0x92af65; continue;
      case 0x92af65:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 92af65: xor ecx, ecx
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 92af67: test di, di
        if (R.cLE) { pc = 0x92af88; continue; } // 92af6a: jle 0x92af88
        pc = 0x92af6c; continue;
      case 0x92af6c:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92af6c: movsx edx, cx
        R.sub(R.m.u32(((R.ebp + R.edx * 4) | 0) >>> 0), (R.eax >>> 0), 32); // 92af6f: cmp dword ptr [ebp + edx*4], eax
        if (R.zf) { pc = 0x92af7d; continue; } // 92af73: je 0x92af7d
        pc = 0x92af75; continue;
      case 0x92af75:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 92af75: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 92af76: cmp cx, di
        if (R.cL) { pc = 0x92af6c; continue; } // 92af79: jl 0x92af6c
        pc = 0x92af7b; continue;
      case 0x92af7b:
        pc = 0x92af88; continue; // 92af7b: jmp 0x92af88
      case 0x92af7d:
        R.push(0x1); // 92af7d: push 1
        R.push((R.esi >>> 0)); // 92af7f: push esi
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 92af80: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 92af85: add esp, 8
        pc = 0x92af88; continue;
      case 0x92af88:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 92af88: xor ecx, ecx
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 92af8a: test di, di
        if (R.cLE) { pc = 0x92b3ef; continue; } // 92af8d: jle 0x92b3ef
        pc = 0x92af93; continue;
      case 0x92af93:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92af93: movsx edx, cx
        R.sub(R.m.u32(((R.ebp + R.edx * 4) | 0) >>> 0), (R.eax >>> 0), 32); // 92af96: cmp dword ptr [ebp + edx*4], eax
        if (R.zf) { pc = 0x92afaf; continue; } // 92af9a: je 0x92afaf
        pc = 0x92af9c; continue;
      case 0x92af9c:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 92af9c: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 92af9d: cmp cx, di
        if (R.cL) { pc = 0x92af93; continue; } // 92afa0: jl 0x92af93
        pc = 0x92afa2; continue;
      case 0x92afa2:
        R.edi = (R.pop()) | 0; // 92afa2: pop edi
        R.esi = (R.pop()) | 0; // 92afa3: pop esi
        R.ebp = (R.pop()) | 0; // 92afa4: pop ebp
        R.ebx = (R.pop()) | 0; // 92afa5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2144, 32)) | 0; // 92afa6: add esp, 0x2144
        return R.ret(5); // 92afac: ret 0x14
      case 0x92afaf:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 92afaf: xor esi, esi
        R.ebx = (0x1388) | 0; // 92afb1: mov ebx, 0x1388
        pc = 0x92afb6; continue;
      case 0x92afb6:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xf830, 16); // 92afb6: cmp bx, 0xf830
        if (R.cLE) { pc = 0x92b035; continue; } // 92afbb: jle 0x92b035
        pc = 0x92afbd; continue;
      case 0x92afbd:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 92afbd: mov ecx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 92afc3: mov eax, dword ptr [0xae23b4]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 92afc8: xor esi, esi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 92afca: xor edi, edi
        R.edx = (((R.ecx + R.ecx) | 0)) | 0; // 92afcc: lea edx, [ecx + ecx]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 92afcf: mov ecx, dword ptr [0xae235c]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 92afd5: sub ecx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 92afd7: test ecx, ecx
        if (R.cLE) { pc = 0x92b029; continue; } // 92afd9: jle 0x92b029
        pc = 0x92afdb; continue;
      case 0x92afdb:
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 92afdb: mov edx, dword ptr [eax + 0x53]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 92afde: test edx, edx
        if (R.zf) { pc = 0x92b016; continue; } // 92afe0: je 0x92b016
        pc = 0x92afe2; continue;
      case 0x92afe2:
        R.edx = (R.m.u32(((R.edx + 0x71) | 0) >>> 0)) | 0; // 92afe2: mov edx, dword ptr [edx + 0x71]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 92afe5: test edx, edx
        if (R.zf) { pc = 0x92b016; continue; } // 92afe7: je 0x92b016
        pc = 0x92afe9; continue;
      case 0x92afe9:
        R.ebp = (R.m.u32(((R.esp + 0x2158) | 0) >>> 0)) | 0; // 92afe9: mov ebp, dword ptr [esp + 0x2158]
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.ebp >>> 0), 32); // 92aff0: cmp dword ptr [edx], ebp
        if (!R.zf) { pc = 0x92b00f; continue; } // 92aff2: jne 0x92b00f
        pc = 0x92aff4; continue;
      case 0x92aff4:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 92aff4: cmp word ptr [eax + 0x80], bx
        if (R.cL) { pc = 0x92b00f; continue; } // 92affb: jl 0x92b00f
        pc = 0x92affd; continue;
      case 0x92affd:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92affd: movsx edx, si
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 92b000: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), 0x7d0, 16); // 92b001: cmp si, 0x7d0
        R.m.w32(((R.esp + R.edx * 4 + 0x214) | 0) >>> 0, (R.eax >>> 0)); // 92b006: mov dword ptr [esp + edx*4 + 0x214], eax
        if (!R.cL) { pc = 0x92b022; continue; } // 92b00d: jge 0x92b022
        pc = 0x92b00f; continue;
      case 0x92b00f:
        R.ebp = (R.m.u32(((R.esp + 0x2160) | 0) >>> 0)) | 0; // 92b00f: mov ebp, dword ptr [esp + 0x2160]
        pc = 0x92b016; continue;
      case 0x92b016:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 92b016: inc edi
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 92b017: add eax, 0x245
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 92b01c: cmp edi, ecx
        if (R.cL) { pc = 0x92afdb; continue; } // 92b01e: jl 0x92afdb
        pc = 0x92b020; continue;
      case 0x92b020:
        pc = 0x92b029; continue; // 92b020: jmp 0x92b029
      case 0x92b022:
        R.ebp = (R.m.u32(((R.esp + 0x2160) | 0) >>> 0)) | 0; // 92b022: mov ebp, dword ptr [esp + 0x2160]
        pc = 0x92b029; continue;
      case 0x92b029:
        R.ebx = (R.sub((R.ebx >>> 0), 0x5dc, 32)) | 0; // 92b029: sub ebx, 0x5dc
        R.sub(((R.esi >>> 0) & 0xffff), 0x6, 16); // 92b02f: cmp si, 6
        if (R.cL) { pc = 0x92afb6; continue; } // 92b033: jl 0x92afb6
        pc = 0x92b035; continue;
      case 0x92b035:
        R.sub(((R.esi >>> 0) & 0xffff), 0x4, 16); // 92b035: cmp si, 4
        R.eax = (0x4) | 0; // 92b039: mov eax, 4
        if (!R.cLE) { pc = 0x92b043; continue; } // 92b03e: jg 0x92b043
        pc = 0x92b040; continue;
      case 0x92b040:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92b040: movsx eax, si
        pc = 0x92b043; continue;
      case 0x92b043:
        R.push((R.eax >>> 0)); // 92b043: push eax
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 92b044: lea eax, [esp + 0x218]
        R.push((R.esi >>> 0)); // 92b04b: push esi
        R.push((R.eax >>> 0)); // 92b04c: push eax
        R.call(0x4afbd0, { n: 3, thisEcx: false, calleeClean: false }); // 92b04d: call 0x4afbd0
        R.esi = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92b052: movsx esi, si
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 92b055: add esp, 0xc
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 92b058: xor edx, edx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 92b05a: test esi, esi
        if (R.cLE) { pc = 0x92b0a7; continue; } // 92b05c: jle 0x92b0a7
        pc = 0x92b05e; continue;
      case 0x92b05e:
        R.edi = (((R.esp + 0x214) | 0)) | 0; // 92b05e: lea edi, [esp + 0x214]
        pc = 0x92b065; continue;
      case 0x92b065:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92b065: xor eax, eax
        R.sub(R.m.u16(((R.esp + 0x2164) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 92b067: cmp word ptr [esp + 0x2164], ax
        if (R.cLE) { pc = 0x92b093; continue; } // 92b06f: jle 0x92b093
        pc = 0x92b071; continue;
      case 0x92b071:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 92b071: mov ecx, dword ptr [edi]
        pc = 0x92b073; continue;
      case 0x92b073:
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92b073: movsx ebx, ax
        R.sub(R.m.u32(((R.ebp + R.ebx * 4) | 0) >>> 0), (R.ecx >>> 0), 32); // 92b076: cmp dword ptr [ebp + ebx*4], ecx
        if (R.zf) { pc = 0x92b089; continue; } // 92b07a: je 0x92b089
        pc = 0x92b07c; continue;
      case 0x92b07c:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 92b07c: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x2164) | 0) >>> 0), 16); // 92b07d: cmp ax, word ptr [esp + 0x2164]
        if (!R.cL) { pc = 0x92b093; continue; } // 92b085: jge 0x92b093
        pc = 0x92b087; continue;
      case 0x92b087:
        pc = 0x92b073; continue; // 92b087: jmp 0x92b073
      case 0x92b089:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 92b089: inc edx
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 92b08a: add edi, 4
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 92b08d: cmp edx, esi
        if (!R.cL) { pc = 0x92b0a7; continue; } // 92b08f: jge 0x92b0a7
        pc = 0x92b091; continue;
      case 0x92b091:
        pc = 0x92b065; continue; // 92b091: jmp 0x92b065
      case 0x92b093:
        R.eax = (R.m.u32(((R.esp + R.edx * 4 + 0x214) | 0) >>> 0)) | 0; // 92b093: mov eax, dword ptr [esp + edx*4 + 0x214]
        R.edi = (R.pop()) | 0; // 92b09a: pop edi
        R.esi = (R.pop()) | 0; // 92b09b: pop esi
        R.ebp = (R.pop()) | 0; // 92b09c: pop ebp
        R.ebx = (R.pop()) | 0; // 92b09d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2144, 32)) | 0; // 92b09e: add esp, 0x2144
        return R.ret(5); // 92b0a4: ret 0x14
      case 0x92b0a7:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 92b0a7: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 92b0ab: lea edx, [esp + 0x114]
        R.push((R.ecx >>> 0)); // 92b0b2: push ecx
        R.push((R.edx >>> 0)); // 92b0b3: push edx
        R.push(0x0); // 92b0b4: push 0
        R.push(0x0); // 92b0b6: push 0
        R.push(0xad5764); // 92b0b8: push 0xad5764
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92b0bd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92b0c2: add esp, 0x14
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 92b0c5: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92b0c9: lea ecx, [esp + 0x114]
        R.push(0x4fc); // 92b0d0: push 0x4fc
        R.push((R.eax >>> 0)); // 92b0d5: push eax
        R.push((R.ecx >>> 0)); // 92b0d6: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92b0d7: call 0x90d130
        R.push((R.eax >>> 0)); // 92b0dc: push eax
        R.push(0x9870e8); // 92b0dd: push 0x9870e8
        R.push(0xae24d0); // 92b0e2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92b0e7: call 0x944c9f
        R.push(0x0); // 92b0ec: push 0
        R.push(0xae24d0); // 92b0ee: push 0xae24d0
        R.push(0x9870e0); // 92b0f3: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 92b0f8: call 0x5e8290
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 92b0fd: mov edx, dword ptr [0xae2350]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 92b103: mov ecx, dword ptr [0xae235c]
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 92b109: mov dword ptr [0xb67a34], 0
        R.eax = (((R.edx + R.edx) | 0)) | 0; // 92b113: lea eax, [edx + edx]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92b116: sub ecx, eax
        R.push((R.ecx >>> 0)); // 92b118: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 92b119: call 0x90cfc0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 92b11e: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92b124: lea edx, [eax + eax*8]
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 92b127: add esp, 0x28
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92b12a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92b12d: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92b12f: add ecx, eax
        R.edi = (R.pop()) | 0; // 92b131: pop edi
        R.esi = (R.pop()) | 0; // 92b132: pop esi
        R.ebp = (R.pop()) | 0; // 92b133: pop ebp
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 92b134: lea eax, [ecx + edx*4]
        R.ebx = (R.pop()) | 0; // 92b137: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2144, 32)) | 0; // 92b138: add esp, 0x2144
        return R.ret(5); // 92b13e: ret 0x14
      case 0x92b141:
        R.esi = (R.m.u32(((R.esp + 0x215c) | 0) >>> 0)) | 0; // 92b141: mov esi, dword ptr [esp + 0x215c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 92b148: xor edx, edx
        R.eax = (0xb63d60) | 0; // 92b14a: mov eax, 0xb63d60
        pc = 0x92b14f; continue;
      case 0x92b14f:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92b14f: mov ecx, dword ptr [eax]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x2164) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92b151: mov bp, word ptr [esp + 0x2164]
        R.ebx = (R.m.u32(((R.esp + 0x2160) | 0) >>> 0)) | 0; // 92b159: mov ebx, dword ptr [esp + 0x2160]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 92b160: test ecx, ecx
        if (R.zf) { pc = 0x92b168; continue; } // 92b162: je 0x92b168
        pc = 0x92b164; continue;
      case 0x92b164:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.esi >>> 0), 32); // 92b164: cmp dword ptr [ecx], esi
        if (R.zf) { pc = 0x92b1e1; continue; } // 92b166: je 0x92b1e1
        pc = 0x92b168; continue;
      case 0x92b168:
        R.eax = (R.add((R.eax >>> 0), 0x48, 32)) | 0; // 92b168: add eax, 0x48
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 92b16b: inc edx
        R.sub((R.eax >>> 0), 0xb64738, 32); // 92b16c: cmp eax, 0xb64738
        if (R.cL) { pc = 0x92b14f; continue; } // 92b171: jl 0x92b14f
        pc = 0x92b173; continue;
      case 0x92b173:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 92b173: mov eax, dword ptr [0xae2350]
        R.edi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 92b178: mov edi, dword ptr [0xae235c]
        R.ebx = (0x1388) | 0; // 92b17e: mov ebx, 0x1388
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 92b183: lea ecx, [eax + eax]
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 92b186: sub edi, ecx
        pc = 0x92b188; continue;
      case 0x92b188:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 92b188: mov eax, dword ptr [0xae23b4]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 92b18d: xor esi, esi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 92b18f: xor edx, edx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 92b191: test edi, edi
        if (R.cLE) { pc = 0x92b2d8; continue; } // 92b193: jle 0x92b2d8
        pc = 0x92b199; continue;
      case 0x92b199:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 92b199: mov ecx, dword ptr [eax + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 92b19c: test ecx, ecx
        if (R.zf) { pc = 0x92b1d2; continue; } // 92b19e: je 0x92b1d2
        pc = 0x92b1a0; continue;
      case 0x92b1a0:
        R.ebp = (R.m.u32(((R.esp + 0x215c) | 0) >>> 0)) | 0; // 92b1a0: mov ebp, dword ptr [esp + 0x215c]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.ebp >>> 0), 32); // 92b1a7: cmp dword ptr [ecx], ebp
        if (!R.zf) { pc = 0x92b1ca; continue; } // 92b1a9: jne 0x92b1ca
        pc = 0x92b1ab; continue;
      case 0x92b1ab:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 92b1ab: cmp word ptr [eax + 0x80], bx
        if (R.cL) { pc = 0x92b1ca; continue; } // 92b1b2: jl 0x92b1ca
        pc = 0x92b1b4; continue;
      case 0x92b1b4:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92b1b4: movsx ecx, si
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 92b1b7: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), 0x3e8, 16); // 92b1b8: cmp si, 0x3e8
        R.m.w32(((R.esp + R.ecx * 4 + 0x214) | 0) >>> 0, (R.eax >>> 0)); // 92b1bd: mov dword ptr [esp + ecx*4 + 0x214], eax
        if (!R.cL) { pc = 0x92b2d0; continue; } // 92b1c4: jge 0x92b2d0
        pc = 0x92b1ca; continue;
      case 0x92b1ca:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x2164) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92b1ca: mov bp, word ptr [esp + 0x2164]
        pc = 0x92b1d2; continue;
      case 0x92b1d2:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 92b1d2: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 92b1d3: add eax, 0x245
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 92b1d8: cmp edx, edi
        if (R.cL) { pc = 0x92b199; continue; } // 92b1da: jl 0x92b199
        pc = 0x92b1dc; continue;
      case 0x92b1dc:
        pc = 0x92b2d8; continue; // 92b1dc: jmp 0x92b2d8
      case 0x92b1e1:
        R.esi = (((R.edx + R.edx * 8) | 0)) | 0; // 92b1e1: lea esi, [edx + edx*8]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 92b1e4: xor edi, edi
        R.esi = (R.shl((R.esi >>> 0), 0x3, 32)) | 0; // 92b1e6: shl esi, 3
        R.eax = (R.m.u32(((R.esi + 0xb63d6c) | 0) >>> 0)) | 0; // 92b1e9: mov eax, dword ptr [esi + 0xb63d6c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92b1ef: test eax, eax
        if (R.cLE) { pc = 0x92b173; continue; } // 92b1f1: jle 0x92b173
        pc = 0x92b1f3; continue;
      case 0x92b1f3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92b1f3: xor eax, eax
        pc = 0x92b1f5; continue;
      case 0x92b1f5:
        R.edx = (R.m.u32(((R.esi + 0xb63d70) | 0) >>> 0)) | 0; // 92b1f5: mov edx, dword ptr [esi + 0xb63d70]
        R.eax = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 92b1fb: mov eax, dword ptr [edx + eax*4]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 92b1fe: mov ecx, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 92b201: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 92b203: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 92b204: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92b209: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92b20c: test eax, eax
        if (!R.zf) { pc = 0x92b223; continue; } // 92b20e: jne 0x92b223
        pc = 0x92b210; continue;
      case 0x92b210:
        R.ecx = (R.m.u32(((R.esi + 0xb63d6c) | 0) >>> 0)) | 0; // 92b210: mov ecx, dword ptr [esi + 0xb63d6c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 92b216: inc edi
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92b217: movsx eax, di
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 92b21a: cmp eax, ecx
        if (R.cL) { pc = 0x92b1f5; continue; } // 92b21c: jl 0x92b1f5
        pc = 0x92b21e; continue;
      case 0x92b21e:
        pc = 0x92b173; continue; // 92b21e: jmp 0x92b173
      case 0x92b223:
        R.ecx = (R.m.u32(((R.esi + 0xb63d70) | 0) >>> 0)) | 0; // 92b223: mov ecx, dword ptr [esi + 0xb63d70]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92b229: movsx eax, di
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 92b22c: mov edx, dword ptr [ecx + eax*4]
        R.esi = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 92b22f: mov esi, dword ptr [edx + 4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 92b232: test esi, esi
        if (R.zf) { pc = 0x92b173; continue; } // 92b234: je 0x92b173
        pc = 0x92b23a; continue;
      case 0x92b23a:
        R.eax = (R.m.u32(((R.esi + 0x5d) | 0) >>> 0)) | 0; // 92b23a: mov eax, dword ptr [esi + 0x5d]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92b23d: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 92b243: test cl, cl
        if (!R.zf) { pc = 0x92b257; continue; } // 92b245: jne 0x92b257
        pc = 0x92b247; continue;
      case 0x92b247:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 92b247: mov ecx, dword ptr [esp + 0x10]
        R.sub(R.m.u16(((R.ecx + 0x40) | 0) >>> 0), 0x7d1, 16); // 92b24b: cmp word ptr [ecx + 0x40], 0x7d1
        if (!R.zf) { pc = 0x92b173; continue; } // 92b251: jne 0x92b173
        pc = 0x92b257; continue;
      case 0x92b257:
        R.push(0x0); // 92b257: push 0
        R.push((R.esi >>> 0)); // 92b259: push esi
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 92b25a: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 92b25f: add esp, 8
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 92b262: xor ecx, ecx
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 92b264: test bp, bp
        if (R.cLE) { pc = 0x92b284; continue; } // 92b267: jle 0x92b284
        pc = 0x92b269; continue;
      case 0x92b269:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92b269: movsx edx, cx
        R.sub(R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0), (R.eax >>> 0), 32); // 92b26c: cmp dword ptr [ebx + edx*4], eax
        if (R.zf) { pc = 0x92b279; continue; } // 92b26f: je 0x92b279
        pc = 0x92b271; continue;
      case 0x92b271:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 92b271: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 92b272: cmp cx, bp
        if (R.cL) { pc = 0x92b269; continue; } // 92b275: jl 0x92b269
        pc = 0x92b277; continue;
      case 0x92b277:
        pc = 0x92b284; continue; // 92b277: jmp 0x92b284
      case 0x92b279:
        R.push(0x1); // 92b279: push 1
        R.push((R.esi >>> 0)); // 92b27b: push esi
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 92b27c: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 92b281: add esp, 8
        pc = 0x92b284; continue;
      case 0x92b284:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 92b284: xor ecx, ecx
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 92b286: test bp, bp
        if (R.cLE) { pc = 0x92b2a6; continue; } // 92b289: jle 0x92b2a6
        pc = 0x92b28b; continue;
      case 0x92b28b:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92b28b: movsx edx, cx
        R.sub(R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0), (R.eax >>> 0), 32); // 92b28e: cmp dword ptr [ebx + edx*4], eax
        if (R.zf) { pc = 0x92b29b; continue; } // 92b291: je 0x92b29b
        pc = 0x92b293; continue;
      case 0x92b293:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 92b293: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 92b294: cmp cx, bp
        if (R.cL) { pc = 0x92b28b; continue; } // 92b297: jl 0x92b28b
        pc = 0x92b299; continue;
      case 0x92b299:
        pc = 0x92b2a6; continue; // 92b299: jmp 0x92b2a6
      case 0x92b29b:
        R.push(0x2); // 92b29b: push 2
        R.push((R.esi >>> 0)); // 92b29d: push esi
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 92b29e: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 92b2a3: add esp, 8
        pc = 0x92b2a6; continue;
      case 0x92b2a6:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 92b2a6: xor ecx, ecx
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 92b2a8: test bp, bp
        if (R.cLE) { pc = 0x92b3ef; continue; } // 92b2ab: jle 0x92b3ef
        pc = 0x92b2b1; continue;
      case 0x92b2b1:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92b2b1: movsx edx, cx
        R.sub(R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0), (R.eax >>> 0), 32); // 92b2b4: cmp dword ptr [ebx + edx*4], eax
        if (R.zf) { pc = 0x92b173; continue; } // 92b2b7: je 0x92b173
        pc = 0x92b2bd; continue;
      case 0x92b2bd:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 92b2bd: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 92b2be: cmp cx, bp
        if (R.cL) { pc = 0x92b2b1; continue; } // 92b2c1: jl 0x92b2b1
        pc = 0x92b2c3; continue;
      case 0x92b2c3:
        R.edi = (R.pop()) | 0; // 92b2c3: pop edi
        R.esi = (R.pop()) | 0; // 92b2c4: pop esi
        R.ebp = (R.pop()) | 0; // 92b2c5: pop ebp
        R.ebx = (R.pop()) | 0; // 92b2c6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2144, 32)) | 0; // 92b2c7: add esp, 0x2144
        return R.ret(5); // 92b2cd: ret 0x14
      case 0x92b2d0:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x2164) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92b2d0: mov bp, word ptr [esp + 0x2164]
        pc = 0x92b2d8; continue;
      case 0x92b2d8:
        R.ebx = (R.sub((R.ebx >>> 0), 0x5dc, 32)) | 0; // 92b2d8: sub ebx, 0x5dc
        R.sub(((R.esi >>> 0) & 0xffff), 0x6, 16); // 92b2de: cmp si, 6
        if (R.cL) { pc = 0x92b188; continue; } // 92b2e2: jl 0x92b188
        pc = 0x92b2e8; continue;
      case 0x92b2e8:
        R.sub(((R.esi >>> 0) & 0xffff), 0x4, 16); // 92b2e8: cmp si, 4
        R.eax = (0x4) | 0; // 92b2ec: mov eax, 4
        if (!R.cLE) { pc = 0x92b2f6; continue; } // 92b2f1: jg 0x92b2f6
        pc = 0x92b2f3; continue;
      case 0x92b2f3:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92b2f3: movsx eax, si
        pc = 0x92b2f6; continue;
      case 0x92b2f6:
        R.push((R.eax >>> 0)); // 92b2f6: push eax
        R.edx = (((R.esp + 0x218) | 0)) | 0; // 92b2f7: lea edx, [esp + 0x218]
        R.push((R.esi >>> 0)); // 92b2fe: push esi
        R.push((R.edx >>> 0)); // 92b2ff: push edx
        R.call(0x4afbd0, { n: 3, thisEcx: false, calleeClean: false }); // 92b300: call 0x4afbd0
        R.esi = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92b305: movsx esi, si
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 92b308: add esp, 0xc
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 92b30b: xor edx, edx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 92b30d: test esi, esi
        if (R.cLE) { pc = 0x92b363; continue; } // 92b30f: jle 0x92b363
        pc = 0x92b311; continue;
      case 0x92b311:
        R.ebx = (R.m.u32(((R.esp + 0x2160) | 0) >>> 0)) | 0; // 92b311: mov ebx, dword ptr [esp + 0x2160]
        R.edi = (((R.esp + 0x214) | 0)) | 0; // 92b318: lea edi, [esp + 0x214]
        pc = 0x92b31f; continue;
      case 0x92b31f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92b31f: xor eax, eax
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 92b321: test bp, bp
        if (R.cLE) { pc = 0x92b34f; continue; } // 92b324: jle 0x92b34f
        pc = 0x92b326; continue;
      case 0x92b326:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 92b326: mov ecx, dword ptr [edi]
        pc = 0x92b328; continue;
      case 0x92b328:
        R.ebp = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92b328: movsx ebp, ax
        R.sub(R.m.u32(((R.ebx + R.ebp * 4) | 0) >>> 0), (R.ecx >>> 0), 32); // 92b32b: cmp dword ptr [ebx + ebp*4], ecx
        if (R.zf) { pc = 0x92b33d; continue; } // 92b32e: je 0x92b33d
        pc = 0x92b330; continue;
      case 0x92b330:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 92b330: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x2164) | 0) >>> 0), 16); // 92b331: cmp ax, word ptr [esp + 0x2164]
        if (!R.cL) { pc = 0x92b34f; continue; } // 92b339: jge 0x92b34f
        pc = 0x92b33b; continue;
      case 0x92b33b:
        pc = 0x92b328; continue; // 92b33b: jmp 0x92b328
      case 0x92b33d:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 92b33d: inc edx
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 92b33e: add edi, 4
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 92b341: cmp edx, esi
        if (!R.cL) { pc = 0x92b363; continue; } // 92b343: jge 0x92b363
        pc = 0x92b345; continue;
      case 0x92b345:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x2164) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92b345: mov bp, word ptr [esp + 0x2164]
        pc = 0x92b31f; continue; // 92b34d: jmp 0x92b31f
      case 0x92b34f:
        R.eax = (R.m.u32(((R.esp + R.edx * 4 + 0x214) | 0) >>> 0)) | 0; // 92b34f: mov eax, dword ptr [esp + edx*4 + 0x214]
        R.edi = (R.pop()) | 0; // 92b356: pop edi
        R.esi = (R.pop()) | 0; // 92b357: pop esi
        R.ebp = (R.pop()) | 0; // 92b358: pop ebp
        R.ebx = (R.pop()) | 0; // 92b359: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2144, 32)) | 0; // 92b35a: add esp, 0x2144
        return R.ret(5); // 92b360: ret 0x14
      case 0x92b363:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 92b363: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 92b36a: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 92b36e: push eax
        R.push((R.ecx >>> 0)); // 92b36f: push ecx
        R.push(0x0); // 92b370: push 0
        R.push(0x0); // 92b372: push 0
        R.push(0xad5764); // 92b374: push 0xad5764
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92b379: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92b37e: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 92b381: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 92b388: lea eax, [esp + 0x14]
        R.push(0x556); // 92b38c: push 0x556
        R.push((R.edx >>> 0)); // 92b391: push edx
        R.push((R.eax >>> 0)); // 92b392: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92b393: call 0x90d130
        R.push((R.eax >>> 0)); // 92b398: push eax
        R.push(0x9870e8); // 92b399: push 0x9870e8
        R.push(0xae24d0); // 92b39e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92b3a3: call 0x944c9f
        R.push(0x0); // 92b3a8: push 0
        R.push(0xae24d0); // 92b3aa: push 0xae24d0
        R.push(0x9870e0); // 92b3af: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 92b3b4: call 0x5e8290
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 92b3b9: mov ecx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 92b3bf: mov eax, dword ptr [0xae235c]
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 92b3c4: mov dword ptr [0xb67a34], 0
        R.edx = (((R.ecx + R.ecx) | 0)) | 0; // 92b3ce: lea edx, [ecx + ecx]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 92b3d1: sub eax, edx
        R.push((R.eax >>> 0)); // 92b3d3: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 92b3d4: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 92b3d9: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92b3df: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92b3e2: shl ecx, 4
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 92b3e5: add esp, 0x28
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92b3e8: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92b3ea: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 92b3ec: lea eax, [edx + ecx*4]
        pc = 0x92b3ef; continue;
      case 0x92b3ef:
        R.edi = (R.pop()) | 0; // 92b3ef: pop edi
        R.esi = (R.pop()) | 0; // 92b3f0: pop esi
        R.ebp = (R.pop()) | 0; // 92b3f1: pop ebp
        R.ebx = (R.pop()) | 0; // 92b3f2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2144, 32)) | 0; // 92b3f3: add esp, 0x2144
        return R.ret(5); // 92b3f9: ret 0x14
      default: throw new Error(`f_92ae60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
