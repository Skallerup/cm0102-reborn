// 0x4cbd20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cbb60=2tc, 53b9a0=3, 53bd10=6, 53c190=5, 540980=2, 540a50=3, 7c5fe0=6tc, 896c60=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cbd20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cbd20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cbd20:
        R.push((R.ecx >>> 0)); // 4cbd20: push ecx
        R.push((R.ebx >>> 0)); // 4cbd21: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cbd22: mov ebx, dword ptr [esp + 0x10]
        R.push((R.ebp >>> 0)); // 4cbd26: push ebp
        R.push((R.esi >>> 0)); // 4cbd27: push esi
        R.push((R.edi >>> 0)); // 4cbd28: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 4cbd29: mov edi, ecx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4cbd2b: test ebx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 4cbd2d: mov dword ptr [esp + 0x10], edi
        if (R.zf) { pc = 0x4cc099; continue; } // 4cbd31: je 0x4cc099
        pc = 0x4cbd37; continue;
      case 0x4cbd37:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4cbd37: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cbd3b: test eax, eax
        if (R.zf) { pc = 0x4cbd45; continue; } // 4cbd3d: je 0x4cbd45
        pc = 0x4cbd3f; continue;
      case 0x4cbd3f:
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 4cbd3f: mov dword ptr [eax], 0
        pc = 0x4cbd45; continue;
      case 0x4cbd45:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4cbd45: mov esi, dword ptr [esp + 0x18]
        R.push((R.ebx >>> 0)); // 4cbd49: push ebx
        R.push((R.esi >>> 0)); // 4cbd4a: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 4cbd4b: mov ecx, edi
        R.call(0x4cbb60, { n: 2, thisEcx: true, calleeClean: true }); // 4cbd4d: call 0x4cbb60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4cbd52: test al, al
        if (R.zf) { pc = 0x4cc099; continue; } // 4cbd54: je 0x4cc099
        pc = 0x4cbd5a; continue;
      case 0x4cbd5a:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4cbd5a: cmp al, 1
        if (!R.zf) { pc = 0x4cbe0e; continue; } // 4cbd5c: jne 0x4cbe0e
        pc = 0x4cbd62; continue;
      case 0x4cbd62:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cbd62: test esi, esi
        if (R.zf) { pc = 0x4cbde5; continue; } // 4cbd64: je 0x4cbde5
        pc = 0x4cbd66; continue;
      case 0x4cbd66:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cbd66: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cbd68: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4cbd6e: cmp eax, ecx
        if (!R.cL) { pc = 0x4cbde5; continue; } // 4cbd70: jge 0x4cbde5
        pc = 0x4cbd72; continue;
      case 0x4cbd72:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cbd72: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cbd78: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cbd7b: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cbd7e: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx + 0x4) | 0) >>> 0)) | 0; // 4cbd80: mov eax, dword ptr [ecx + edx + 4]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4cbd84: add ecx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cbd86: test eax, eax
        if (R.cL) { pc = 0x4cbde5; continue; } // 4cbd88: jl 0x4cbde5
        pc = 0x4cbd8a; continue;
      case 0x4cbd8a:
        R.edx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4cbd8a: mov edx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cbd90: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cbd93: shl eax, 4
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4cbd96: mov edx, dword ptr [edx]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4cbd98: add eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cbd9a: test eax, eax
        if (R.zf) { pc = 0x4cbde5; continue; } // 4cbd9c: je 0x4cbde5
        pc = 0x4cbd9e; continue;
      case 0x4cbd9e:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cbd9e: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4cbda1: mov edx, dword ptr [ebx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4cbda3: cmp eax, edx
        if (R.zf) { pc = 0x4cbde5; continue; } // 4cbda5: je 0x4cbde5
        pc = 0x4cbda7; continue;
      case 0x4cbda7:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4cbda7: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cbda9: test eax, eax
        if (!R.cL) { pc = 0x4cbdc5; continue; } // 4cbdab: jge 0x4cbdc5
        pc = 0x4cbdad; continue;
      case 0x4cbdad:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cbdad: xor eax, eax
        R.edi = (R.pop()) | 0; // 4cbdaf: pop edi
        R.esi = (R.pop()) | 0; // 4cbdb0: pop esi
        R.ebp = (R.pop()) | 0; // 4cbdb1: pop ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cbdb2: mov cl, byte ptr [eax + 0x35]
        R.ebx = (R.pop()) | 0; // 4cbdb5: pop ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xbf, 8)) & 0xff) << 0)) | 0; // 4cbdb6: and cl, 0xbf
        R.m.w8(((R.eax + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cbdb9: mov byte ptr [eax + 0x35], cl
        R.eax = (0x1) | 0; // 4cbdbc: mov eax, 1
        R.ecx = (R.pop()) | 0; // 4cbdc1: pop ecx
        return R.ret(3); // 4cbdc2: ret 0xc
      case 0x4cbdc5:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cbdc5: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cbdc7: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cbdca: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cbdcd: add eax, ecx
        R.edi = (R.pop()) | 0; // 4cbdcf: pop edi
        R.esi = (R.pop()) | 0; // 4cbdd0: pop esi
        R.ebp = (R.pop()) | 0; // 4cbdd1: pop ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cbdd2: mov cl, byte ptr [eax + 0x35]
        R.ebx = (R.pop()) | 0; // 4cbdd5: pop ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xbf, 8)) & 0xff) << 0)) | 0; // 4cbdd6: and cl, 0xbf
        R.m.w8(((R.eax + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cbdd9: mov byte ptr [eax + 0x35], cl
        R.eax = (0x1) | 0; // 4cbddc: mov eax, 1
        R.ecx = (R.pop()) | 0; // 4cbde1: pop ecx
        return R.ret(3); // 4cbde2: ret 0xc
      case 0x4cbde5:
        R.push(0x1); // 4cbde5: push 1
        R.push((R.esi >>> 0)); // 4cbde7: push esi
        R.call(0x540980, { n: 2, thisEcx: false, calleeClean: false }); // 4cbde8: call 0x540980
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 4cbded: mov ecx, dword ptr [0xde1d08]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4cbdf3: add esp, 8
        R.push(0x1); // 4cbdf6: push 1
        R.push(0x1); // 4cbdf8: push 1
        R.push((R.esi >>> 0)); // 4cbdfa: push esi
        R.push((R.ebx >>> 0)); // 4cbdfb: push ebx
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 4cbdfc: call 0x896c60
        R.edi = (R.pop()) | 0; // 4cbe01: pop edi
        R.esi = (R.pop()) | 0; // 4cbe02: pop esi
        R.ebp = (R.pop()) | 0; // 4cbe03: pop ebp
        R.eax = (0x1) | 0; // 4cbe04: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4cbe09: pop ebx
        R.ecx = (R.pop()) | 0; // 4cbe0a: pop ecx
        return R.ret(3); // 4cbe0b: ret 0xc
      case 0x4cbe0e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 4cbe0e: cmp al, 2
        if (!R.zf) { pc = 0x4cbec2; continue; } // 4cbe10: jne 0x4cbec2
        pc = 0x4cbe16; continue;
      case 0x4cbe16:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cbe16: test esi, esi
        if (R.zf) { pc = 0x4cbe99; continue; } // 4cbe18: je 0x4cbe99
        pc = 0x4cbe1a; continue;
      case 0x4cbe1a:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cbe1a: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cbe1c: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4cbe22: cmp eax, ecx
        if (!R.cL) { pc = 0x4cbe99; continue; } // 4cbe24: jge 0x4cbe99
        pc = 0x4cbe26; continue;
      case 0x4cbe26:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cbe26: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cbe2c: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cbe2f: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cbe32: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx + 0x4) | 0) >>> 0)) | 0; // 4cbe34: mov eax, dword ptr [ecx + edx + 4]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4cbe38: add ecx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cbe3a: test eax, eax
        if (R.cL) { pc = 0x4cbe99; continue; } // 4cbe3c: jl 0x4cbe99
        pc = 0x4cbe3e; continue;
      case 0x4cbe3e:
        R.edx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4cbe3e: mov edx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cbe44: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cbe47: shl eax, 4
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4cbe4a: mov edx, dword ptr [edx]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4cbe4c: add eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cbe4e: test eax, eax
        if (R.zf) { pc = 0x4cbe99; continue; } // 4cbe50: je 0x4cbe99
        pc = 0x4cbe52; continue;
      case 0x4cbe52:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cbe52: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4cbe55: mov edx, dword ptr [ebx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4cbe57: cmp eax, edx
        if (R.zf) { pc = 0x4cbe99; continue; } // 4cbe59: je 0x4cbe99
        pc = 0x4cbe5b; continue;
      case 0x4cbe5b:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4cbe5b: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cbe5d: test eax, eax
        if (!R.cL) { pc = 0x4cbe79; continue; } // 4cbe5f: jge 0x4cbe79
        pc = 0x4cbe61; continue;
      case 0x4cbe61:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cbe61: xor eax, eax
        R.edi = (R.pop()) | 0; // 4cbe63: pop edi
        R.esi = (R.pop()) | 0; // 4cbe64: pop esi
        R.ebp = (R.pop()) | 0; // 4cbe65: pop ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cbe66: mov cl, byte ptr [eax + 0x35]
        R.ebx = (R.pop()) | 0; // 4cbe69: pop ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x40, 8)) & 0xff) << 0)) | 0; // 4cbe6a: or cl, 0x40
        R.m.w8(((R.eax + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cbe6d: mov byte ptr [eax + 0x35], cl
        R.eax = (0x1) | 0; // 4cbe70: mov eax, 1
        R.ecx = (R.pop()) | 0; // 4cbe75: pop ecx
        return R.ret(3); // 4cbe76: ret 0xc
      case 0x4cbe79:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cbe79: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cbe7b: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cbe7e: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cbe81: add eax, ecx
        R.edi = (R.pop()) | 0; // 4cbe83: pop edi
        R.esi = (R.pop()) | 0; // 4cbe84: pop esi
        R.ebp = (R.pop()) | 0; // 4cbe85: pop ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cbe86: mov cl, byte ptr [eax + 0x35]
        R.ebx = (R.pop()) | 0; // 4cbe89: pop ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x40, 8)) & 0xff) << 0)) | 0; // 4cbe8a: or cl, 0x40
        R.m.w8(((R.eax + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cbe8d: mov byte ptr [eax + 0x35], cl
        R.eax = (0x1) | 0; // 4cbe90: mov eax, 1
        R.ecx = (R.pop()) | 0; // 4cbe95: pop ecx
        return R.ret(3); // 4cbe96: ret 0xc
      case 0x4cbe99:
        R.push(0x2); // 4cbe99: push 2
        R.push((R.esi >>> 0)); // 4cbe9b: push esi
        R.call(0x540980, { n: 2, thisEcx: false, calleeClean: false }); // 4cbe9c: call 0x540980
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 4cbea1: mov ecx, dword ptr [0xde1d08]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4cbea7: add esp, 8
        R.push(0x1); // 4cbeaa: push 1
        R.push(0x0); // 4cbeac: push 0
        R.push((R.esi >>> 0)); // 4cbeae: push esi
        R.push((R.ebx >>> 0)); // 4cbeaf: push ebx
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 4cbeb0: call 0x896c60
        R.edi = (R.pop()) | 0; // 4cbeb5: pop edi
        R.esi = (R.pop()) | 0; // 4cbeb6: pop esi
        R.ebp = (R.pop()) | 0; // 4cbeb7: pop ebp
        R.eax = (0x1) | 0; // 4cbeb8: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4cbebd: pop ebx
        R.ecx = (R.pop()) | 0; // 4cbebe: pop ecx
        return R.ret(3); // 4cbebf: ret 0xc
      case 0x4cbec2:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 4cbec2: cmp al, 3
        if (!R.zf) { pc = 0x4cbed9; continue; } // 4cbec4: jne 0x4cbed9
        pc = 0x4cbec6; continue;
      case 0x4cbec6:
        R.push(0x1); // 4cbec6: push 1
        R.push(0x0); // 4cbec8: push 0
        R.push((R.ebx >>> 0)); // 4cbeca: push ebx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 4cbecb: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4cbed0: add esp, 0xc
        R.edi = ((R.eax >>> 0)) | 0; // 4cbed3: mov edi, eax
        R.ebp = ((R.ebx >>> 0)) | 0; // 4cbed5: mov ebp, ebx
        pc = 0x4cbeea; continue; // 4cbed7: jmp 0x4cbeea
      case 0x4cbed9:
        R.push(0x1); // 4cbed9: push 1
        R.push(0x0); // 4cbedb: push 0
        R.push((R.ebx >>> 0)); // 4cbedd: push ebx
        R.edi = ((R.ebx >>> 0)) | 0; // 4cbede: mov edi, ebx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 4cbee0: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4cbee5: add esp, 0xc
        R.ebp = ((R.eax >>> 0)) | 0; // 4cbee8: mov ebp, eax
        pc = 0x4cbeea; continue;
      case 0x4cbeea:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4cbeea: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cbeee: test eax, eax
        if (R.zf) { pc = 0x4cbef4; continue; } // 4cbef0: je 0x4cbef4
        pc = 0x4cbef2; continue;
      case 0x4cbef2:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebp >>> 0)); // 4cbef2: mov dword ptr [eax], ebp
        pc = 0x4cbef4; continue;
      case 0x4cbef4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cbef4: mov cl, byte ptr [esi + 0x3d]
        R.push((R.esi >>> 0)); // 4cbef7: push esi
        R.push((R.ecx >>> 0)); // 4cbef8: push ecx
        R.push((R.ebp >>> 0)); // 4cbef9: push ebp
        R.call(0x53b9a0, { n: 3, thisEcx: false, calleeClean: false }); // 4cbefa: call 0x53b9a0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4cbeff: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cbf02: test eax, eax
        if (!R.zf) { pc = 0x4cbf0e; continue; } // 4cbf04: jne 0x4cbf0e
        pc = 0x4cbf06; continue;
      case 0x4cbf06:
        R.edi = (R.pop()) | 0; // 4cbf06: pop edi
        R.esi = (R.pop()) | 0; // 4cbf07: pop esi
        R.ebp = (R.pop()) | 0; // 4cbf08: pop ebp
        R.ebx = (R.pop()) | 0; // 4cbf09: pop ebx
        R.ecx = (R.pop()) | 0; // 4cbf0a: pop ecx
        return R.ret(3); // 4cbf0b: ret 0xc
      case 0x4cbf0e:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cbf0e: test esi, esi
        if (R.zf) { pc = 0x4cc03d; continue; } // 4cbf10: je 0x4cc03d
        pc = 0x4cbf16; continue;
      case 0x4cbf16:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cbf16: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cbf18: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4cbf1e: cmp eax, ecx
        if (!R.cL) { pc = 0x4cc03d; continue; } // 4cbf20: jge 0x4cc03d
        pc = 0x4cbf26; continue;
      case 0x4cbf26:
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cbf26: mov ecx, dword ptr [0xae2d0c]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cbf2c: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cbf2f: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cbf32: sub edx, eax
        R.ecx = (R.m.u32(((R.edx + R.ecx + 0x4) | 0) >>> 0)) | 0; // 4cbf34: mov ecx, dword ptr [edx + ecx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4cbf38: test ecx, ecx
        if (R.cL) { pc = 0x4cbfb0; continue; } // 4cbf3a: jl 0x4cbfb0
        pc = 0x4cbf3c; continue;
      case 0x4cbf3c:
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4cbf3c: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4cbf3f: mov ecx, dword ptr [0xae1050]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cbf45: shl edx, 4
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4cbf48: mov ecx, dword ptr [ecx]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4cbf4a: add ecx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4cbf4c: test ecx, ecx
        if (R.zf) { pc = 0x4cbfb0; continue; } // 4cbf4e: je 0x4cbfb0
        pc = 0x4cbf50; continue;
      case 0x4cbf50:
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4cbf50: mov edx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4cbf53: mov ecx, dword ptr [ebx]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4cbf55: cmp edx, ecx
        if (!R.zf) { pc = 0x4cbfb0; continue; } // 4cbf57: jne 0x4cbfb0
        pc = 0x4cbf59; continue;
      case 0x4cbf59:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 4cbf59: mov ecx, dword ptr [0xb74350]
        R.push(0x0); // 4cbf5f: push 0
        R.push(0xffffffff); // 4cbf61: push -1
        R.push(0x0); // 4cbf63: push 0
        R.push(0x0); // 4cbf65: push 0
        R.push(0xffffffff); // 4cbf67: push -1
        R.push((R.esi >>> 0)); // 4cbf69: push esi
        R.call(0x7c5fe0, { n: 6, thisEcx: true, calleeClean: true }); // 4cbf6a: call 0x7c5fe0
        R.push(0x1); // 4cbf6f: push 1
        R.push(0x1); // 4cbf71: push 1
        R.push(0x0); // 4cbf73: push 0
        R.push((R.esi >>> 0)); // 4cbf75: push esi
        R.push((R.edi >>> 0)); // 4cbf76: push edi
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 4cbf77: call 0x53c190
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 4cbf7c: mov ecx, dword ptr [0xde1d08]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4cbf82: add esp, 0x14
        R.push(0x1); // 4cbf85: push 1
        R.push(0x1); // 4cbf87: push 1
        R.push((R.esi >>> 0)); // 4cbf89: push esi
        R.push((R.edi >>> 0)); // 4cbf8a: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 4cbf8b: call 0x896c60
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 4cbf90: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 4cbf96: push 1
        R.push(0x0); // 4cbf98: push 0
        R.push((R.esi >>> 0)); // 4cbf9a: push esi
        R.push((R.edi >>> 0)); // 4cbf9b: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 4cbf9c: call 0x896c60
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cbfa1: mov al, byte ptr [esi + 0x3d]
        R.push(0x1); // 4cbfa4: push 1
        R.push(0x1); // 4cbfa6: push 1
        R.push(0x0); // 4cbfa8: push 0
        R.push((R.eax >>> 0)); // 4cbfaa: push eax
        pc = 0x4cc08f; continue; // 4cbfab: jmp 0x4cc08f
      case 0x4cbfb0:
        R.sub((R.eax >>> 0), R.m.u32(((0xae2364) | 0) >>> 0), 32); // 4cbfb0: cmp eax, dword ptr [0xae2364]
        if (!R.cL) { pc = 0x4cc03d; continue; } // 4cbfb6: jge 0x4cc03d
        pc = 0x4cbfbc; continue;
      case 0x4cbfbc:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cbfbc: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cbfc2: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cbfc5: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cbfc8: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx + 0x4) | 0) >>> 0)) | 0; // 4cbfca: mov eax, dword ptr [ecx + edx + 4]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4cbfce: add ecx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cbfd0: test eax, eax
        if (R.cL) { pc = 0x4cc03d; continue; } // 4cbfd2: jl 0x4cc03d
        pc = 0x4cbfd4; continue;
      case 0x4cbfd4:
        R.edx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4cbfd4: mov edx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cbfda: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cbfdd: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32)) | 0; // 4cbfe0: add eax, dword ptr [edx]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 4cbfe2: mov dword ptr [esp + 0x20], eax
        if (R.zf) { pc = 0x4cc03d; continue; } // 4cbfe6: je 0x4cc03d
        pc = 0x4cbfe8; continue;
      case 0x4cbfe8:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4cbfe8: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cbfea: test eax, eax
        if (!R.cL) { pc = 0x4cbff2; continue; } // 4cbfec: jge 0x4cbff2
        pc = 0x4cbfee; continue;
      case 0x4cbfee:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cbfee: xor eax, eax
        pc = 0x4cbffe; continue; // 4cbff0: jmp 0x4cbffe
      case 0x4cbff2:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cbff2: mov ecx, dword ptr [esp + 0x10]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cbff6: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cbff9: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4cbffc: add eax, dword ptr [ecx]
        pc = 0x4cbffe; continue;
      case 0x4cbffe:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cbffe: mov cl, byte ptr [eax + 0x35]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x40, 8); // 4cc001: test cl, 0x40
        if (!R.zf) { pc = 0x4cc00b; continue; } // 4cc004: jne 0x4cc00b
        pc = 0x4cc006; continue;
      case 0x4cc006:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x40, 8)) & 0xff) << 0)) | 0; // 4cc006: or cl, 0x40
        pc = 0x4cc00e; continue; // 4cc009: jmp 0x4cc00e
      case 0x4cc00b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xbf, 8)) & 0xff) << 0)) | 0; // 4cc00b: and cl, 0xbf
        pc = 0x4cc00e; continue;
      case 0x4cc00e:
        R.push(0x1); // 4cc00e: push 1
        R.push(0x0); // 4cc010: push 0
        R.push(0x0); // 4cc012: push 0
        R.push((R.esi >>> 0)); // 4cc014: push esi
        R.push((R.edi >>> 0)); // 4cc015: push edi
        R.m.w8(((R.eax + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cc016: mov byte ptr [eax + 0x35], cl
        R.call(0x53c190, { n: 0, thisEcx: false, calleeClean: false }); // 4cc019: call 0x53c190
        R.push(0x1); // 4cc01e: push 1
        R.push(0x0); // 4cc020: push 0
        R.push(0x0); // 4cc022: push 0
        R.push(0xb); // 4cc024: push 0xb
        R.push((R.esi >>> 0)); // 4cc026: push esi
        R.push((R.ebp >>> 0)); // 4cc027: push ebp
        R.call(0x53bd10, { n: 11, thisEcx: false, calleeClean: false }); // 4cc028: call 0x53bd10
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 4cc02d: add esp, 0x2c
        R.eax = (0x1) | 0; // 4cc030: mov eax, 1
        R.edi = (R.pop()) | 0; // 4cc035: pop edi
        R.esi = (R.pop()) | 0; // 4cc036: pop esi
        R.ebp = (R.pop()) | 0; // 4cc037: pop ebp
        R.ebx = (R.pop()) | 0; // 4cc038: pop ebx
        R.ecx = (R.pop()) | 0; // 4cc039: pop ecx
        return R.ret(3); // 4cc03a: ret 0xc
      case 0x4cc03d:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 4cc03d: mov ecx, dword ptr [0xb74350]
        R.push(0x0); // 4cc043: push 0
        R.push(0xffffffff); // 4cc045: push -1
        R.push(0x0); // 4cc047: push 0
        R.push(0x0); // 4cc049: push 0
        R.push(0xffffffff); // 4cc04b: push -1
        R.push((R.esi >>> 0)); // 4cc04d: push esi
        R.call(0x7c5fe0, { n: 6, thisEcx: true, calleeClean: true }); // 4cc04e: call 0x7c5fe0
        R.push(0x0); // 4cc053: push 0
        R.push(0x1); // 4cc055: push 1
        R.push(0x0); // 4cc057: push 0
        R.push((R.esi >>> 0)); // 4cc059: push esi
        R.push((R.edi >>> 0)); // 4cc05a: push edi
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 4cc05b: call 0x53c190
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 4cc060: mov ecx, dword ptr [0xde1d08]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4cc066: add esp, 0x14
        R.push(0x1); // 4cc069: push 1
        R.push(0x1); // 4cc06b: push 1
        R.push((R.esi >>> 0)); // 4cc06d: push esi
        R.push((R.edi >>> 0)); // 4cc06e: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 4cc06f: call 0x896c60
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 4cc074: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 4cc07a: push 1
        R.push(0x0); // 4cc07c: push 0
        R.push((R.esi >>> 0)); // 4cc07e: push esi
        R.push((R.edi >>> 0)); // 4cc07f: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 4cc080: call 0x896c60
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc085: mov dl, byte ptr [esi + 0x3d]
        R.push(0x0); // 4cc088: push 0
        R.push(0x1); // 4cc08a: push 1
        R.push(0x0); // 4cc08c: push 0
        R.push((R.edx >>> 0)); // 4cc08e: push edx
        pc = 0x4cc08f; continue;
      case 0x4cc08f:
        R.push((R.esi >>> 0)); // 4cc08f: push esi
        R.push((R.ebp >>> 0)); // 4cc090: push ebp
        R.call(0x53bd10, { n: 6, thisEcx: false, calleeClean: false }); // 4cc091: call 0x53bd10
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4cc096: add esp, 0x18
        pc = 0x4cc099; continue;
      case 0x4cc099:
        R.edi = (R.pop()) | 0; // 4cc099: pop edi
        R.esi = (R.pop()) | 0; // 4cc09a: pop esi
        R.ebp = (R.pop()) | 0; // 4cc09b: pop ebp
        R.eax = (0x1) | 0; // 4cc09c: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4cc0a1: pop ebx
        R.ecx = (R.pop()) | 0; // 4cc0a2: pop ecx
        return R.ret(3); // 4cc0a3: ret 0xc
      default: throw new Error(`f_4cbd20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
