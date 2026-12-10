// 0x5adba0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 53b900=1, 549f70=4tc, 54a3f0=0t, 54c5b0=2tc, 5a8f60=0, 5abf10=4tc, 5cc7d0=0, 5e8290=9, 68d0d0=2tc, 68d1b0=0t, 76d940=1c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5adba0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5adba0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5adba0:
        R.push(0xffffffff); // 5adba0: push -1
        R.push(0x9597eb); // 5adba2: push 0x9597eb
        R.eax = (0) | 0; // 5adba7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5adbad: push eax
        /* fs */ // 5adbae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x238, 32)) | 0; // 5adbb5: sub esp, 0x238
        R.push((R.ebx >>> 0)); // 5adbbb: push ebx
        R.push((R.ebp >>> 0)); // 5adbbc: push ebp
        R.push((R.esi >>> 0)); // 5adbbd: push esi
        R.esi = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 5adbbe: mov esi, dword ptr [esp + 0x254]
        R.push((R.edi >>> 0)); // 5adbc5: push edi
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 5adbc6: mov dword ptr [esp + 0x3c], ecx
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5adbca: mov eax, dword ptr [esi + 0x1c]
        R.push((R.eax >>> 0)); // 5adbcd: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5adbce: call 0x53b900
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5adbd3: mov ecx, dword ptr [esi + 0x1c]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 5adbd6: mov dword ptr [esp + 0x3c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5adbda: add esp, 4
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 5adbdd: mov eax, dword ptr [ecx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5adbe0: test eax, eax
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 5adbe2: mov dword ptr [esp + 0x44], eax
        if (R.zf) { pc = 0x5adbf5; continue; } // 5adbe6: je 0x5adbf5
        pc = 0x5adbe8; continue;
      case 0x5adbe8:
        R.push((R.eax >>> 0)); // 5adbe8: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 5adbe9: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5adbee: add esp, 4
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5adbf1: mov dword ptr [esp + 0x30], eax
        pc = 0x5adbf5; continue;
      case 0x5adbf5:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 5adbf5: mov edx, dword ptr [esi + 0x20]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 5adbf8: mov eax, dword ptr [edx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5adbfb: test eax, eax
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 5adbfd: mov dword ptr [esp + 0x40], eax
        if (R.zf) { pc = 0x5adc10; continue; } // 5adc01: je 0x5adc10
        pc = 0x5adc03; continue;
      case 0x5adc03:
        R.push((R.eax >>> 0)); // 5adc03: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 5adc04: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5adc09: add esp, 4
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5adc0c: mov dword ptr [esp + 0x34], eax
        pc = 0x5adc10; continue;
      case 0x5adc10:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x270) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5adc10: mov bl, byte ptr [esp + 0x270]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5adc17: lea ecx, [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5adc1b: movsx ax, bl
        R.push((R.eax >>> 0)); // 5adc1f: push eax
        R.push((R.ecx >>> 0)); // 5adc20: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x274) | 0) >>> 0)) | 0; // 5adc21: mov ecx, dword ptr [esp + 0x274]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5adc28: call 0x54c5b0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5adc2d: mov al, byte ptr [esi + 0x3a]
        R.m.w32(((R.esp + 0x250) | 0) >>> 0, 0x0); // 5adc30: mov dword ptr [esp + 0x250], 0
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5adc3b: cmp al, 1
        if (!R.zf) { pc = 0x5adc5e; continue; } // 5adc3d: jne 0x5adc5e
        pc = 0x5adc3f; continue;
      case 0x5adc3f:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5adc3f: test bl, bl
        if (R.zf) { pc = 0x5adc66; continue; } // 5adc41: je 0x5adc66
        pc = 0x5adc43; continue;
      case 0x5adc43:
        R.ecx = (R.m.u32(((R.esp + 0x248) | 0) >>> 0)) | 0; // 5adc43: mov ecx, dword ptr [esp + 0x248]
        R.edi = (R.pop()) | 0; // 5adc4a: pop edi
        R.esi = (R.pop()) | 0; // 5adc4b: pop esi
        R.ebp = (R.pop()) | 0; // 5adc4c: pop ebp
        R.ebx = (R.pop()) | 0; // 5adc4d: pop ebx
        /* fs */ // 5adc4e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x244, 32)) | 0; // 5adc55: add esp, 0x244
        return R.ret(7); // 5adc5b: ret 0x1c
      case 0x5adc5e:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5adc5e: test bl, bl
        if (!R.zf) { pc = 0x5adda0; continue; } // 5adc60: jne 0x5adda0
        pc = 0x5adc66; continue;
      case 0x5adc66:
        R.edx = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 5adc66: mov edx, dword ptr [esp + 0x16]
        R.push(0xffffffff); // 5adc6a: push -1
        R.push((R.edx >>> 0)); // 5adc6c: push edx
        R.push(0xb); // 5adc6d: push 0xb
        R.push(0x19); // 5adc6f: push 0x19
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5adc71: lea ecx, [esp + 0x34]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 5adc75: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5adc7a: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5adc7c: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5adc7f: mov dword ptr [esp + 0x20], eax
        R.eax = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 5adc83: mov eax, dword ptr [esp + 0x16]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 5adc87: mov dword ptr [esp + 0x1c], ecx
        R.sub(R.m.u16(((R.esp + 0x1e) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5adc8b: cmp word ptr [esp + 0x1e], ax
        if (!R.zf) { pc = 0x5adcca; continue; } // 5adc90: jne 0x5adcca
        pc = 0x5adc92; continue;
      case 0x5adc92:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16); // 5adc92: cmp cx, word ptr [esp + 0x14]
        if (!R.zf) { pc = 0x5adcca; continue; } // 5adc97: jne 0x5adcca
        pc = 0x5adc99; continue;
      case 0x5adc99:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5adc99: mov ecx, dword ptr [esi + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5adc9c: test ecx, ecx
        if (R.zf) { pc = 0x5adcb3; continue; } // 5adc9e: je 0x5adcb3
        pc = 0x5adca0; continue;
      case 0x5adca0:
        R.ecx = (R.m.u32(((R.ecx + 0x5d) | 0) >>> 0)) | 0; // 5adca0: mov ecx, dword ptr [ecx + 0x5d]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5adca3: test ecx, ecx
        if (R.zf) { pc = 0x5adcb3; continue; } // 5adca5: je 0x5adcb3
        pc = 0x5adca7; continue;
      case 0x5adca7:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5adca7: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 5adca9: mov edx, dword ptr [0x9cf36c]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5adcaf: cmp ecx, edx
        if (R.zf) { pc = 0x5adcca; continue; } // 5adcb1: je 0x5adcca
        pc = 0x5adcb3; continue;
      case 0x5adcb3:
        R.eax = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 5adcb3: mov eax, dword ptr [esp + 0x25c]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x13, 32); // 5adcba: cmp dword ptr [eax], 0x13
        if (!R.cL) { pc = 0x5adc43; continue; } // 5adcbd: jge 0x5adc43
        pc = 0x5adcbf; continue;
      case 0x5adcbf:
        R.m.w32(((R.eax) | 0) >>> 0, 0x13); // 5adcbf: mov dword ptr [eax], 0x13
        pc = 0x5adc43; continue; // 5adcc5: jmp 0x5adc43
      case 0x5adcca:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5adcca: mov ecx, dword ptr [esi + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5adccd: test ecx, ecx
        if (R.zf) { pc = 0x5adcf7; continue; } // 5adccf: je 0x5adcf7
        pc = 0x5adcd1; continue;
      case 0x5adcd1:
        R.ecx = (R.m.u32(((R.ecx + 0x5d) | 0) >>> 0)) | 0; // 5adcd1: mov ecx, dword ptr [ecx + 0x5d]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5adcd4: test ecx, ecx
        if (R.zf) { pc = 0x5adcf7; continue; } // 5adcd6: je 0x5adcf7
        pc = 0x5adcd8; continue;
      case 0x5adcd8:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5adcd8: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((0x9cf3e4) | 0) >>> 0)) | 0; // 5adcda: mov ecx, dword ptr [0x9cf3e4]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5adce0: cmp edx, ecx
        if (!R.zf) { pc = 0x5adcf7; continue; } // 5adce2: jne 0x5adcf7
        pc = 0x5adce4; continue;
      case 0x5adce4:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5adce4: lea ecx, [esp + 0x14]
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 5adce8: call 0x54a3f0
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 5adced: cmp ax, 6
        if (R.zf) { pc = 0x5adcb3; continue; } // 5adcf1: je 0x5adcb3
        pc = 0x5adcf3; continue;
      case 0x5adcf3:
        R.eax = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 5adcf3: mov eax, dword ptr [esp + 0x16]
        pc = 0x5adcf7; continue;
      case 0x5adcf7:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5adcf7: mov ecx, dword ptr [esi + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5adcfa: test ecx, ecx
        if (R.zf) { pc = 0x5adda4; continue; } // 5adcfc: je 0x5adda4
        pc = 0x5add02; continue;
      case 0x5add02:
        R.ecx = (R.m.u32(((R.ecx + 0x5d) | 0) >>> 0)) | 0; // 5add02: mov ecx, dword ptr [ecx + 0x5d]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5add05: test ecx, ecx
        if (R.zf) { pc = 0x5adda4; continue; } // 5add07: je 0x5adda4
        pc = 0x5add0d; continue;
      case 0x5add0d:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5add0d: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cf31c) | 0) >>> 0)) | 0; // 5add0f: mov edx, dword ptr [0x9cf31c]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5add15: cmp ecx, edx
        if (!R.zf) { pc = 0x5adda4; continue; } // 5add17: jne 0x5adda4
        pc = 0x5add1d; continue;
      case 0x5add1d:
        R.push(0xffffffff); // 5add1d: push -1
        R.push((R.eax >>> 0)); // 5add1f: push eax
        R.push(0x3); // 5add20: push 3
        R.push(0xa); // 5add22: push 0xa
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5add24: lea ecx, [esp + 0x34]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 5add28: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5add2d: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5add2f: mov edx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 5add32: mov eax, dword ptr [esp + 0x16]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 5add36: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 5add3a: mov dword ptr [esp + 0x20], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5add3e: mov dx, word ptr [esp + 0x1e]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5add43: cmp dx, ax
        if (R.cf) { pc = 0x5add5a; continue; } // 5add46: jb 0x5add5a
        pc = 0x5add48; continue;
      case 0x5add48:
        if (!R.cBE) { pc = 0x5adda4; continue; } // 5add48: ja 0x5adda4
        pc = 0x5add4a; continue;
      case 0x5add4a:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5add4a: xor edx, edx
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16); // 5add4c: cmp cx, word ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5add51: setl dl
        R.ecx = ((R.edx >>> 0)) | 0; // 5add54: mov ecx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5add56: test ecx, ecx
        if (R.zf) { pc = 0x5adda4; continue; } // 5add58: je 0x5adda4
        pc = 0x5add5a; continue;
      case 0x5add5a:
        R.push(0xffffffff); // 5add5a: push -1
        R.push((R.eax >>> 0)); // 5add5c: push eax
        R.push(0x3); // 5add5d: push 3
        R.push(0x14); // 5add5f: push 0x14
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5add61: lea ecx, [esp + 0x34]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 5add65: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5add6a: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5add6c: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 5add6f: mov dword ptr [esp + 0x1c], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5add73: mov dx, word ptr [esp + 0x1e]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5add78: mov dword ptr [esp + 0x20], eax
        R.eax = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 5add7c: mov eax, dword ptr [esp + 0x16]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5add80: cmp dx, ax
        if (!R.cBE) { pc = 0x5adcb3; continue; } // 5add83: ja 0x5adcb3
        pc = 0x5add89; continue;
      case 0x5add89:
        if (R.cf) { pc = 0x5adda4; continue; } // 5add89: jb 0x5adda4
        pc = 0x5add8b; continue;
      case 0x5add8b:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5add8b: xor edx, edx
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16); // 5add8d: cmp cx, word ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5add92: setg dl
        R.ecx = ((R.edx >>> 0)) | 0; // 5add95: mov ecx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5add97: test ecx, ecx
        if (R.zf) { pc = 0x5adda4; continue; } // 5add99: je 0x5adda4
        pc = 0x5add9b; continue;
      case 0x5add9b:
        pc = 0x5adcb3; continue; // 5add9b: jmp 0x5adcb3
      case 0x5adda0:
        R.eax = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 5adda0: mov eax, dword ptr [esp + 0x16]
        pc = 0x5adda4; continue;
      case 0x5adda4:
        R.ecx = (R.m.u32(((0x9cf408) | 0) >>> 0)) | 0; // 5adda4: mov ecx, dword ptr [0x9cf408]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5addaa: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5addad: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5addb0: add edx, ecx
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5addb2: mov ecx, dword ptr [0xae23a8]
        R.ecx = (((R.ecx + R.edx * 2) | 0)) | 0; // 5addb8: lea ecx, [ecx + edx*2]
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5addbb: mov edx, dword ptr [esi + 0x1c]
        R.sub(R.m.u32(((R.edx + 0x53) | 0) >>> 0), (R.ecx >>> 0), 32); // 5addbe: cmp dword ptr [edx + 0x53], ecx
        if (R.zf) { pc = 0x5addcb; continue; } // 5addc1: je 0x5addcb
        pc = 0x5addc3; continue;
      case 0x5addc3:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 5addc3: mov edx, dword ptr [esi + 0x20]
        R.sub(R.m.u32(((R.edx + 0x53) | 0) >>> 0), (R.ecx >>> 0), 32); // 5addc6: cmp dword ptr [edx + 0x53], ecx
        if (!R.zf) { pc = 0x5ade02; continue; } // 5addc9: jne 0x5ade02
        pc = 0x5addcb; continue;
      case 0x5addcb:
        R.push(0xffffffff); // 5addcb: push -1
        R.push((R.eax >>> 0)); // 5addcd: push eax
        R.push(0x4); // 5addce: push 4
        R.push(0x11); // 5addd0: push 0x11
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5addd2: lea ecx, [esp + 0x34]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 5addd6: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5adddb: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5adddd: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5adde0: mov dword ptr [esp + 0x20], eax
        R.eax = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 5adde4: mov eax, dword ptr [esp + 0x16]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 5adde8: mov dword ptr [esp + 0x1c], ecx
        R.sub(R.m.u16(((R.esp + 0x1e) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5addec: cmp word ptr [esp + 0x1e], ax
        if (!R.zf) { pc = 0x5ade02; continue; } // 5addf1: jne 0x5ade02
        pc = 0x5addf3; continue;
      case 0x5addf3:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16); // 5addf3: cmp cx, word ptr [esp + 0x14]
        if (!R.zf) { pc = 0x5ade02; continue; } // 5addf8: jne 0x5ade02
        pc = 0x5addfa; continue;
      case 0x5addfa:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5addfa: test bl, bl
        if (R.zf) { pc = 0x5adcb3; continue; } // 5addfc: je 0x5adcb3
        pc = 0x5ade02; continue;
      case 0x5ade02:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x268) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ade02: mov cl, byte ptr [esp + 0x268]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 5ade09: mov byte ptr [esp + 0x13], 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5ade0e: test cl, cl
        if (R.cLE) { pc = 0x5adc43; continue; } // 5ade10: jle 0x5adc43
        pc = 0x5ade16; continue;
      case 0x5ade16:
        R.ebx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 5ade16: mov ebx, dword ptr [esp + 0x25c]
        pc = 0x5ade1d; continue;
      case 0x5ade1d:
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ade1d: movsx ecx, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 5ade22: mov edx, dword ptr [esp + 0x264]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5ade29: add ecx, edx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 5ade2b: mov dword ptr [esp + 0x2c], ecx
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0xff, 8); // 5ade2f: cmp byte ptr [ecx], 0xff
        if (R.zf) { pc = 0x5ae2e8; continue; } // 5ade32: je 0x5ae2e8
        pc = 0x5ade38; continue;
      case 0x5ade38:
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x0); // 5ade38: mov byte ptr [esp + 0x24], 0
        pc = 0x5ade3d; continue;
      case 0x5ade3d:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5ade3d: mov ecx, dword ptr [esp + 0x2c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ade41: mov dl, byte ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ade43: mov ecx, dword ptr [esp + 0x24]
        R.push((R.edx >>> 0)); // 5ade47: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5ade48: mov edx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 5ade4c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5ade4d: mov ecx, dword ptr [esp + 0x44]
        R.push((R.edx >>> 0)); // 5ade51: push edx
        R.push((R.eax >>> 0)); // 5ade52: push eax
        R.call(0x5abf10, { n: 4, thisEcx: true, calleeClean: true }); // 5ade53: call 0x5abf10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ade58: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5ade5a: mov dword ptr [esp + 0x1c], eax
        if (R.zf) { pc = 0x5ae2d2; continue; } // 5ade5e: je 0x5ae2d2
        pc = 0x5ade64; continue;
      case 0x5ade64:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5ade64: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5ade67: mov dword ptr [eax + 0xa], ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5ade6a: mov ecx, eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ade6c: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5ade71: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ade73: test esi, esi
        if (R.zf) { pc = 0x5ae2d2; continue; } // 5ade75: je 0x5ae2d2
        pc = 0x5ade7b; continue;
      case 0x5ade7b:
        R.edi = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5ade7b: mov edi, dword ptr [esi + 0x1c]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5ade7e: test edi, edi
        if (R.zf) { pc = 0x5ae306; continue; } // 5ade80: je 0x5ae306
        pc = 0x5ade86; continue;
      case 0x5ade86:
        R.edx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5ade86: mov edx, dword ptr [esp + 0x258]
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 5ade8d: mov ecx, dword ptr [edx + 0x1c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5ade90: test ecx, ecx
        if (R.zf) { pc = 0x5ae306; continue; } // 5ade92: je 0x5ae306
        pc = 0x5ade98; continue;
      case 0x5ade98:
        R.eax = ((R.edx >>> 0)) | 0; // 5ade98: mov eax, edx
        R.ebp = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 5ade9a: mov ebp, dword ptr [eax + 0x20]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5ade9d: test ebp, ebp
        if (R.zf) { pc = 0x5ae306; continue; } // 5ade9f: je 0x5ae306
        pc = 0x5adea5; continue;
      case 0x5adea5:
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 5adea5: cmp edi, ecx
        if (!R.zf) { pc = 0x5adeb7; continue; } // 5adea7: jne 0x5adeb7
        pc = 0x5adea9; continue;
      case 0x5adea9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5adea9: mov al, byte ptr [esi + 0x40]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edx + 0x40) | 0) >>> 0), 8); // 5adeac: cmp al, byte ptr [edx + 0x40]
        if (R.zf) { pc = 0x5ae24d; continue; } // 5adeaf: je 0x5ae24d
        pc = 0x5adeb5; continue;
      case 0x5adeb5:
        pc = 0x5adebe; continue; // 5adeb5: jmp 0x5adebe
      case 0x5adeb7:
        R.edx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5adeb7: mov edx, dword ptr [esp + 0x258]
        pc = 0x5adebe; continue;
      case 0x5adebe:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 5adebe: cmp edi, ebp
        if (!R.zf) { pc = 0x5adece; continue; } // 5adec0: jne 0x5adece
        pc = 0x5adec2; continue;
      case 0x5adec2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5adec2: mov al, byte ptr [esi + 0x40]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edx + 0x41) | 0) >>> 0), 8); // 5adec5: cmp al, byte ptr [edx + 0x41]
        if (R.zf) { pc = 0x5ae24d; continue; } // 5adec8: je 0x5ae24d
        pc = 0x5adece; continue;
      case 0x5adece:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 5adece: mov eax, dword ptr [esi + 0x20]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5aded1: cmp eax, ecx
        if (!R.zf) { pc = 0x5adee4; continue; } // 5aded3: jne 0x5adee4
        pc = 0x5aded5; continue;
      case 0x5aded5:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aded5: mov bl, byte ptr [esi + 0x41]
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.edx + 0x40) | 0) >>> 0), 8); // 5aded8: cmp bl, byte ptr [edx + 0x40]
        if (R.zf) { pc = 0x5adef0; continue; } // 5adedb: je 0x5adef0
        pc = 0x5adedd; continue;
      case 0x5adedd:
        R.ebx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 5adedd: mov ebx, dword ptr [esp + 0x25c]
        pc = 0x5adee4; continue;
      case 0x5adee4:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5adee4: cmp eax, ebp
        if (!R.zf) { pc = 0x5adf03; continue; } // 5adee6: jne 0x5adf03
        pc = 0x5adee8; continue;
      case 0x5adee8:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5adee8: mov bl, byte ptr [esi + 0x41]
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.edx + 0x41) | 0) >>> 0), 8); // 5adeeb: cmp bl, byte ptr [edx + 0x41]
        if (!R.zf) { pc = 0x5adefc; continue; } // 5adeee: jne 0x5adefc
        pc = 0x5adef0; continue;
      case 0x5adef0:
        R.ebx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 5adef0: mov ebx, dword ptr [esp + 0x25c]
        pc = 0x5ae24d; continue; // 5adef7: jmp 0x5ae24d
      case 0x5adefc:
        R.ebx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 5adefc: mov ebx, dword ptr [esp + 0x25c]
        pc = 0x5adf03; continue;
      case 0x5adf03:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x270) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5adf03: mov dl, byte ptr [esp + 0x270]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 5adf0a: test dl, dl
        if (!R.zf) { pc = 0x5adf2a; continue; } // 5adf0c: jne 0x5adf2a
        pc = 0x5adf0e; continue;
      case 0x5adf0e:
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 5adf0e: cmp edi, ecx
        if (!R.zf) { pc = 0x5adf2a; continue; } // 5adf10: jne 0x5adf2a
        pc = 0x5adf12; continue;
      case 0x5adf12:
        R.edx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5adf12: mov edx, dword ptr [esp + 0x258]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5adf19: mov bl, byte ptr [esi + 0x40]
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.edx + 0x40) | 0) >>> 0), 8); // 5adf1c: cmp bl, byte ptr [edx + 0x40]
        R.ebx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 5adf1f: mov ebx, dword ptr [esp + 0x25c]
        if (!R.zf) { pc = 0x5adf60; continue; } // 5adf26: jne 0x5adf60
        pc = 0x5adf28; continue;
      case 0x5adf28:
        pc = 0x5adf31; continue; // 5adf28: jmp 0x5adf31
      case 0x5adf2a:
        R.edx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5adf2a: mov edx, dword ptr [esp + 0x258]
        pc = 0x5adf31; continue;
      case 0x5adf31:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 5adf31: cmp edi, ebp
        if (!R.zf) { pc = 0x5adf46; continue; } // 5adf33: jne 0x5adf46
        pc = 0x5adf35; continue;
      case 0x5adf35:
        R.edi = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5adf35: mov edi, dword ptr [esp + 0x258]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5adf3c: mov dl, byte ptr [esi + 0x40]
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.edi + 0x41) | 0) >>> 0), 8); // 5adf3f: cmp dl, byte ptr [edi + 0x41]
        if (!R.zf) { pc = 0x5adf60; continue; } // 5adf42: jne 0x5adf60
        pc = 0x5adf44; continue;
      case 0x5adf44:
        R.edx = ((R.edi >>> 0)) | 0; // 5adf44: mov edx, edi
        pc = 0x5adf46; continue;
      case 0x5adf46:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5adf46: cmp eax, ecx
        if (!R.zf) { pc = 0x5adf52; continue; } // 5adf48: jne 0x5adf52
        pc = 0x5adf4a; continue;
      case 0x5adf4a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5adf4a: mov cl, byte ptr [esi + 0x41]
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.edx + 0x40) | 0) >>> 0), 8); // 5adf4d: cmp cl, byte ptr [edx + 0x40]
        if (!R.zf) { pc = 0x5adf60; continue; } // 5adf50: jne 0x5adf60
        pc = 0x5adf52; continue;
      case 0x5adf52:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5adf52: cmp eax, ebp
        if (!R.zf) { pc = 0x5adfbf; continue; } // 5adf54: jne 0x5adfbf
        pc = 0x5adf56; continue;
      case 0x5adf56:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5adf56: mov al, byte ptr [esi + 0x41]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5adf59: mov cl, byte ptr [edx + 0x41]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 5adf5c: cmp al, cl
        if (R.zf) { pc = 0x5adfbf; continue; } // 5adf5e: je 0x5adfbf
        pc = 0x5adf60; continue;
      case 0x5adf60:
        R.sub(R.m.u8(((R.esi + 0x43) | 0) >>> 0), 0xff, 8); // 5adf60: cmp byte ptr [esi + 0x43], 0xff
        if (R.zf) { pc = 0x5adf71; continue; } // 5adf64: je 0x5adf71
        pc = 0x5adf66; continue;
      case 0x5adf66:
        R.m.w32(((R.ebx) | 0) >>> 0, 0x16); // 5adf66: mov dword ptr [ebx], 0x16
        pc = 0x5ae2bf; continue; // 5adf6c: jmp 0x5ae2bf
      case 0x5adf71:
        R.ecx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 5adf71: mov ecx, dword ptr [esp + 0x260]
        R.push(0x4f); // 5adf78: push 0x4f
        R.push((R.esi >>> 0)); // 5adf7a: push esi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5adf7b: call 0x68d0d0
        R.ecx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5adf80: mov ecx, dword ptr [esp + 0x258]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5adf87: mov al, byte ptr [esi + 0x3f]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5adf8a: mov dl, byte ptr [ecx + 0x3f]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5adf8d: cmp dl, al
        if (!R.zf) { pc = 0x5adfa6; continue; } // 5adf8f: jne 0x5adfa6
        pc = 0x5adf91; continue;
      case 0x5adf91:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5adf91: mov eax, dword ptr [ebx]
        pc = 0x5adf93; continue;
      case 0x5adf93:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5adf93: test eax, eax
        if (!R.zf) { pc = 0x5ae2bf; continue; } // 5adf95: jne 0x5ae2bf
        pc = 0x5adf9b; continue;
      case 0x5adf9b:
        R.m.w32(((R.ebx) | 0) >>> 0, 0x14); // 5adf9b: mov dword ptr [ebx], 0x14
        pc = 0x5ae2bf; continue; // 5adfa1: jmp 0x5ae2bf
      case 0x5adfa6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5adfa6: mov al, byte ptr [esi + 0x3a]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5adfa9: cmp al, 1
        if (!R.zf) { pc = 0x5adf91; continue; } // 5adfab: jne 0x5adf91
        pc = 0x5adfad; continue;
      case 0x5adfad:
        R.sub(R.m.u8(((R.ecx + 0x3a) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 5adfad: cmp byte ptr [ecx + 0x3a], al
        if (R.zf) { pc = 0x5ae2bf; continue; } // 5adfb0: je 0x5ae2bf
        pc = 0x5adfb6; continue;
      case 0x5adfb6:
        R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5adfb6: cmp al, al
        if (!R.zf) { pc = 0x5adf91; continue; } // 5adfb8: jne 0x5adf91
        pc = 0x5adfba; continue;
      case 0x5adfba:
        pc = 0x5ae060; continue; // 5adfba: jmp 0x5ae060
      case 0x5adfbf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x270) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5adfbf: mov al, byte ptr [esp + 0x270]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5adfc6: test al, al
        if (!R.zf) { pc = 0x5ae074; continue; } // 5adfc8: jne 0x5ae074
        pc = 0x5adfce; continue;
      case 0x5adfce:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 5adfce: mov eax, dword ptr [esi + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5adfd1: test eax, eax
        if (R.zf) { pc = 0x5ae074; continue; } // 5adfd3: je 0x5ae074
        pc = 0x5adfd9; continue;
      case 0x5adfd9:
        R.sub(R.m.u32(((R.edx + 0x18) | 0) >>> 0), (R.eax >>> 0), 32); // 5adfd9: cmp dword ptr [edx + 0x18], eax
        if (!R.zf) { pc = 0x5ae074; continue; } // 5adfdc: jne 0x5ae074
        pc = 0x5adfe2; continue;
      case 0x5adfe2:
        R.eax = (R.m.u32(((0x9cf76c) | 0) >>> 0)) | 0; // 5adfe2: mov eax, dword ptr [0x9cf76c]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5adfe7: mov ecx, dword ptr [esi]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5adfe9: cmp ecx, eax
        if (R.zf) { pc = 0x5ae074; continue; } // 5adfeb: je 0x5ae074
        pc = 0x5adff1; continue;
      case 0x5adff1:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.eax >>> 0), 32); // 5adff1: cmp dword ptr [edx], eax
        if (R.zf) { pc = 0x5ae074; continue; } // 5adff3: je 0x5ae074
        pc = 0x5adff5; continue;
      case 0x5adff5:
        R.sub(R.m.u8(((R.esi + 0x43) | 0) >>> 0), 0xff, 8); // 5adff5: cmp byte ptr [esi + 0x43], 0xff
        if (R.zf) { pc = 0x5ae006; continue; } // 5adff9: je 0x5ae006
        pc = 0x5adffb; continue;
      case 0x5adffb:
        R.m.w32(((R.ebx) | 0) >>> 0, 0x16); // 5adffb: mov dword ptr [ebx], 0x16
        pc = 0x5ae2bf; continue; // 5ae001: jmp 0x5ae2bf
      case 0x5ae006:
        R.ecx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 5ae006: mov ecx, dword ptr [esp + 0x260]
        R.push(0x4f); // 5ae00d: push 0x4f
        R.push((R.esi >>> 0)); // 5ae00f: push esi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5ae010: call 0x68d0d0
        R.ecx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5ae015: mov ecx, dword ptr [esp + 0x258]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae01c: mov dl, byte ptr [esi + 0x3f]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae01f: mov al, byte ptr [ecx + 0x3f]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 5ae022: cmp al, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae024: mov al, byte ptr [esi + 0x3a]
        if (!R.zf) { pc = 0x5ae047; continue; } // 5ae027: jne 0x5ae047
        pc = 0x5ae029; continue;
      case 0x5ae029:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5ae029: cmp al, 1
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5ae02b: mov eax, dword ptr [ebx]
        if (!R.zf) { pc = 0x5adf93; continue; } // 5ae02d: jne 0x5adf93
        pc = 0x5ae033; continue;
      case 0x5ae033:
        R.sub((R.eax >>> 0), 0x1, 32); // 5ae033: cmp eax, 1
        if (!R.cL) { pc = 0x5ae2bf; continue; } // 5ae036: jge 0x5ae2bf
        pc = 0x5ae03c; continue;
      case 0x5ae03c:
        R.m.w32(((R.ebx) | 0) >>> 0, 0x1); // 5ae03c: mov dword ptr [ebx], 1
        pc = 0x5ae2bf; continue; // 5ae042: jmp 0x5ae2bf
      case 0x5ae047:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5ae047: cmp al, 1
        if (!R.zf) { pc = 0x5adf91; continue; } // 5ae049: jne 0x5adf91
        pc = 0x5ae04f; continue;
      case 0x5ae04f:
        R.sub(R.m.u8(((R.ecx + 0x3a) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 5ae04f: cmp byte ptr [ecx + 0x3a], al
        if (R.zf) { pc = 0x5ae2bf; continue; } // 5ae052: je 0x5ae2bf
        pc = 0x5ae058; continue;
      case 0x5ae058:
        R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5ae058: cmp al, al
        if (!R.zf) { pc = 0x5adf91; continue; } // 5ae05a: jne 0x5adf91
        pc = 0x5ae060; continue;
      case 0x5ae060:
        R.sub(R.m.u32(((R.ebx) | 0) >>> 0), 0x0, 32); // 5ae060: cmp dword ptr [ebx], 0
        if (!R.zf) { pc = 0x5ae2bf; continue; } // 5ae063: jne 0x5ae2bf
        pc = 0x5ae069; continue;
      case 0x5ae069:
        R.m.w32(((R.ebx) | 0) >>> 0, 0x1); // 5ae069: mov dword ptr [ebx], 1
        pc = 0x5ae2bf; continue; // 5ae06f: jmp 0x5ae2bf
      case 0x5ae074:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5ae074: mov eax, dword ptr [esp + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae078: test eax, eax
        if (!R.zf) { pc = 0x5ae0cb; continue; } // 5ae07a: jne 0x5ae0cb
        pc = 0x5ae07c; continue;
      case 0x5ae07c:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5ae07c: mov ecx, dword ptr [esi + 0x14]
        R.push((R.ecx >>> 0)); // 5ae07f: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 5ae080: mov ecx, dword ptr [0xb74318]
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 5ae086: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae08b: test eax, eax
        if (!R.zf) { pc = 0x5ae0cb; continue; } // 5ae08d: jne 0x5ae0cb
        pc = 0x5ae08f; continue;
      case 0x5ae08f:
        R.eax = (((R.m.u8(((R.esp + 0x270) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ae08f: movsx eax, byte ptr [esp + 0x270]
        R.edx = R.eax < 0 ? -1 : 0; // 5ae097: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ae098: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5ae09a: sub eax, edx
        R.sub((R.eax >>> 0), 0x2, 32); // 5ae09c: cmp eax, 2
        if (!R.cL) { pc = 0x5ae0cb; continue; } // 5ae09f: jge 0x5ae0cb
        pc = 0x5ae0a1; continue;
      case 0x5ae0a1:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5ae0a1: mov edx, dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae0a5: mov al, byte ptr [edx]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5ae0a7: test al, al
        if (R.zf) { pc = 0x5ae0af; continue; } // 5ae0a9: je 0x5ae0af
        pc = 0x5ae0ab; continue;
      case 0x5ae0ab:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5ae0ab: cmp al, 1
        if (!R.zf) { pc = 0x5ae0cb; continue; } // 5ae0ad: jne 0x5ae0cb
        pc = 0x5ae0af; continue;
      case 0x5ae0af:
        R.eax = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5ae0af: mov eax, dword ptr [esp + 0x258]
        R.sub(R.m.u8(((R.eax + 0x3a) | 0) >>> 0), 0x5, 8); // 5ae0b6: cmp byte ptr [eax + 0x3a], 5
        if (!R.cL) { pc = 0x5ae0cb; continue; } // 5ae0ba: jge 0x5ae0cb
        pc = 0x5ae0bc; continue;
      case 0x5ae0bc:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5ae0bc: mov ecx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5ae0c0: mov eax, dword ptr [esi + 0x1c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5ae0c3: cmp eax, ecx
        if (R.zf) { pc = 0x5ae25f; continue; } // 5ae0c5: je 0x5ae25f
        pc = 0x5ae0cb; continue;
      case 0x5ae0cb:
        R.ebp = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5ae0cb: mov ebp, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5ae0ce: mov eax, dword ptr [esp + 0x34]
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5ae0d2: cmp ebp, eax
        if (R.zf) { pc = 0x5ae25f; continue; } // 5ae0d4: je 0x5ae25f
        pc = 0x5ae0da; continue;
      case 0x5ae0da:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 5ae0da: mov edx, dword ptr [esi + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5ae0dd: mov eax, dword ptr [esp + 0x30]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5ae0e1: cmp edx, eax
        if (R.zf) { pc = 0x5ae25f; continue; } // 5ae0e3: je 0x5ae25f
        pc = 0x5ae0e9; continue;
      case 0x5ae0e9:
        R.sub((R.edx >>> 0), R.m.u32(((R.esp + 0x34) | 0) >>> 0), 32); // 5ae0e9: cmp edx, dword ptr [esp + 0x34]
        if (R.zf) { pc = 0x5ae25f; continue; } // 5ae0ed: je 0x5ae25f
        pc = 0x5ae0f3; continue;
      case 0x5ae0f3:
        R.edi = (R.m.u32(((0x9cf690) | 0) >>> 0)) | 0; // 5ae0f3: mov edi, dword ptr [0x9cf690]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5ae0f9: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf590) | 0) >>> 0)) | 0; // 5ae0fb: mov ecx, dword ptr [0x9cf590]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ae101: cmp eax, edi
        if (!R.zf) { pc = 0x5ae13a; continue; } // 5ae103: jne 0x5ae13a
        pc = 0x5ae105; continue;
      case 0x5ae105:
        R.eax = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5ae105: mov eax, dword ptr [esp + 0x258]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 5ae10c: mov eax, dword ptr [eax + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 5ae10f: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae112: test eax, eax
        if (R.zf) { pc = 0x5ae11a; continue; } // 5ae114: je 0x5ae11a
        pc = 0x5ae116; continue;
      case 0x5ae116:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 5ae116: cmp dword ptr [eax], ecx
        if (R.zf) { pc = 0x5ae12f; continue; } // 5ae118: je 0x5ae12f
        pc = 0x5ae11a; continue;
      case 0x5ae11a:
        R.eax = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5ae11a: mov eax, dword ptr [esp + 0x258]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 5ae121: mov eax, dword ptr [eax + 0x20]
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 5ae124: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae127: test eax, eax
        if (R.zf) { pc = 0x5ae13a; continue; } // 5ae129: je 0x5ae13a
        pc = 0x5ae12b; continue;
      case 0x5ae12b:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 5ae12b: cmp dword ptr [eax], ecx
        if (!R.zf) { pc = 0x5ae13a; continue; } // 5ae12d: jne 0x5ae13a
        pc = 0x5ae12f; continue;
      case 0x5ae12f:
        R.m.w32(((R.ebx) | 0) >>> 0, 0x13); // 5ae12f: mov dword ptr [ebx], 0x13
        pc = 0x5ae2bf; continue; // 5ae135: jmp 0x5ae2bf
      case 0x5ae13a:
        R.eax = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5ae13a: mov eax, dword ptr [esp + 0x258]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 5ae141: cmp dword ptr [eax], edi
        if (!R.zf) { pc = 0x5ae17b; continue; } // 5ae143: jne 0x5ae17b
        pc = 0x5ae145; continue;
      case 0x5ae145:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 5ae145: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae148: test eax, eax
        if (R.zf) { pc = 0x5ae150; continue; } // 5ae14a: je 0x5ae150
        pc = 0x5ae14c; continue;
      case 0x5ae14c:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 5ae14c: cmp dword ptr [eax], ecx
        if (R.zf) { pc = 0x5ae15b; continue; } // 5ae14e: je 0x5ae15b
        pc = 0x5ae150; continue;
      case 0x5ae150:
        R.eax = (R.m.u32(((R.edx + 0x57) | 0) >>> 0)) | 0; // 5ae150: mov eax, dword ptr [edx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae153: test eax, eax
        if (R.zf) { pc = 0x5ae17b; continue; } // 5ae155: je 0x5ae17b
        pc = 0x5ae157; continue;
      case 0x5ae157:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 5ae157: cmp dword ptr [eax], ecx
        if (!R.zf) { pc = 0x5ae17b; continue; } // 5ae159: jne 0x5ae17b
        pc = 0x5ae15b; continue;
      case 0x5ae15b:
        R.ecx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 5ae15b: mov ecx, dword ptr [esp + 0x260]
        R.push(0x4f); // 5ae162: push 0x4f
        R.push((R.esi >>> 0)); // 5ae164: push esi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5ae165: call 0x68d0d0
        R.eax = (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ae16a: movsx eax, byte ptr [esi + 0x3a]
        R.sub((R.eax >>> 0), R.m.u32(((R.ebx) | 0) >>> 0), 32); // 5ae16e: cmp eax, dword ptr [ebx]
        if (R.cLE) { pc = 0x5ae2bf; continue; } // 5ae170: jle 0x5ae2bf
        pc = 0x5ae176; continue;
      case 0x5ae176:
        pc = 0x5ae2bd; continue; // 5ae176: jmp 0x5ae2bd
      case 0x5ae17b:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5ae17b: mov eax, dword ptr [esp + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae17f: test eax, eax
        if (R.zf) { pc = 0x5ae2bf; continue; } // 5ae181: je 0x5ae2bf
        pc = 0x5ae187; continue;
      case 0x5ae187:
        R.ecx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5ae187: mov ecx, dword ptr [esp + 0x258]
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 5ae18e: mov edx, dword ptr [ecx + 0x14]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 5ae191: mov ecx, dword ptr [0xb74318]
        R.push((R.edx >>> 0)); // 5ae197: push edx
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 5ae198: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae19d: test eax, eax
        if (!R.zf) { pc = 0x5ae2bf; continue; } // 5ae19f: jne 0x5ae2bf
        pc = 0x5ae1a5; continue;
      case 0x5ae1a5:
        R.eax = (((R.m.u8(((R.esp + 0x270) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ae1a5: movsx eax, byte ptr [esp + 0x270]
        R.edx = R.eax < 0 ? -1 : 0; // 5ae1ad: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ae1ae: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5ae1b0: sub eax, edx
        R.sub((R.eax >>> 0), 0x2, 32); // 5ae1b2: cmp eax, 2
        if (!R.cL) { pc = 0x5ae2bf; continue; } // 5ae1b5: jge 0x5ae2bf
        pc = 0x5ae1bb; continue;
      case 0x5ae1bb:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5ae1bb: mov eax, dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae1bf: mov al, byte ptr [eax]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5ae1c1: test al, al
        if (R.zf) { pc = 0x5ae2bf; continue; } // 5ae1c3: je 0x5ae2bf
        pc = 0x5ae1c9; continue;
      case 0x5ae1c9:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5ae1c9: cmp al, 1
        if (R.zf) { pc = 0x5ae2bf; continue; } // 5ae1cb: je 0x5ae2bf
        pc = 0x5ae1d1; continue;
      case 0x5ae1d1:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5ae1d1: mov edx, dword ptr [esi + 0x1c]
        R.edi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5ae1d4: mov edi, dword ptr [esp + 0x44]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 5ae1d8: mov eax, dword ptr [edx + 0x53]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ae1db: cmp eax, edi
        if (R.zf) { pc = 0x5ae1f9; continue; } // 5ae1dd: je 0x5ae1f9
        pc = 0x5ae1df; continue;
      case 0x5ae1df:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 5ae1df: mov ecx, dword ptr [esi + 0x20]
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 5ae1e2: mov ecx, dword ptr [ecx + 0x53]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 5ae1e5: cmp ecx, edi
        if (R.zf) { pc = 0x5ae1f9; continue; } // 5ae1e7: je 0x5ae1f9
        pc = 0x5ae1e9; continue;
      case 0x5ae1e9:
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ae1e9: mov edi, dword ptr [esp + 0x40]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ae1ed: cmp eax, edi
        if (R.zf) { pc = 0x5ae1f9; continue; } // 5ae1ef: je 0x5ae1f9
        pc = 0x5ae1f1; continue;
      case 0x5ae1f1:
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 5ae1f1: cmp ecx, edi
        if (!R.zf) { pc = 0x5ae2bf; continue; } // 5ae1f3: jne 0x5ae2bf
        pc = 0x5ae1f9; continue;
      case 0x5ae1f9:
        R.eax = (0x1388) | 0; // 5ae1f9: mov eax, 0x1388
        R.sub(R.m.u16(((R.edx + 0x80) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5ae1fe: cmp word ptr [edx + 0x80], ax
        if (!R.cLE) { pc = 0x5ae217; continue; } // 5ae205: jg 0x5ae217
        pc = 0x5ae207; continue;
      case 0x5ae207:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 5ae207: mov edx, dword ptr [esi + 0x20]
        R.sub(R.m.u16(((R.edx + 0x80) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5ae20a: cmp word ptr [edx + 0x80], ax
        if (R.cLE) { pc = 0x5ae2bf; continue; } // 5ae211: jle 0x5ae2bf
        pc = 0x5ae217; continue;
      case 0x5ae217:
        R.sub(R.m.u8(((R.esi + 0x3a) | 0) >>> 0), 0x5, 8); // 5ae217: cmp byte ptr [esi + 0x3a], 5
        if (!R.cL) { pc = 0x5ae2bf; continue; } // 5ae21b: jge 0x5ae2bf
        pc = 0x5ae221; continue;
      case 0x5ae221:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5ae221: mov eax, dword ptr [0xadadfc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae226: test eax, eax
        if (R.zf) { pc = 0x5ae2bf; continue; } // 5ae228: je 0x5ae2bf
        pc = 0x5ae22e; continue;
      case 0x5ae22e:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5ae22e: mov ecx, dword ptr [esi]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 5ae230: mov ecx, dword ptr [eax + ecx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5ae233: test ecx, ecx
        if (R.zf) { pc = 0x5ae2bf; continue; } // 5ae235: je 0x5ae2bf
        pc = 0x5ae23b; continue;
      case 0x5ae23b:
        R.eax = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5ae23b: mov eax, dword ptr [esp + 0x258]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5ae242: mov edx, dword ptr [ecx]
        R.push((R.eax >>> 0)); // 5ae244: push eax
        R.push((R.esi >>> 0)); // 5ae245: push esi
        R.callInd(R.m.u32(((R.edx + 0x60) | 0) >>> 0)); // 5ae246: call dword ptr [edx + 0x60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae249: test eax, eax
        if (R.zf) { pc = 0x5ae2bf; continue; } // 5ae24b: je 0x5ae2bf
        pc = 0x5ae24d; continue;
      case 0x5ae24d:
        R.sub(R.m.u8(((R.esi + 0x43) | 0) >>> 0), 0xff, 8); // 5ae24d: cmp byte ptr [esi + 0x43], 0xff
        if (R.zf) { pc = 0x5ae15b; continue; } // 5ae251: je 0x5ae15b
        pc = 0x5ae257; continue;
      case 0x5ae257:
        R.m.w32(((R.ebx) | 0) >>> 0, 0x16); // 5ae257: mov dword ptr [ebx], 0x16
        pc = 0x5ae2bf; continue; // 5ae25d: jmp 0x5ae2bf
      case 0x5ae25f:
        R.edx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5ae25f: mov edx, dword ptr [esp + 0x258]
        R.eax = (0x1388) | 0; // 5ae266: mov eax, 0x1388
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 5ae26b: mov ecx, dword ptr [edx + 0x1c]
        R.sub(R.m.u16(((R.ecx + 0x80) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5ae26e: cmp word ptr [ecx + 0x80], ax
        if (!R.cLE) { pc = 0x5ae283; continue; } // 5ae275: jg 0x5ae283
        pc = 0x5ae277; continue;
      case 0x5ae277:
        R.ecx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 5ae277: mov ecx, dword ptr [edx + 0x20]
        R.sub(R.m.u16(((R.ecx + 0x80) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5ae27a: cmp word ptr [ecx + 0x80], ax
        if (R.cLE) { pc = 0x5ae2bf; continue; } // 5ae281: jle 0x5ae2bf
        pc = 0x5ae283; continue;
      case 0x5ae283:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5ae283: mov eax, dword ptr [0xadadfc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae288: test eax, eax
        if (R.zf) { pc = 0x5ae2bf; continue; } // 5ae28a: je 0x5ae2bf
        pc = 0x5ae28c; continue;
      case 0x5ae28c:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5ae28c: mov ecx, dword ptr [edx]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 5ae28e: mov ecx, dword ptr [eax + ecx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5ae291: test ecx, ecx
        if (R.zf) { pc = 0x5ae2bf; continue; } // 5ae293: je 0x5ae2bf
        pc = 0x5ae295; continue;
      case 0x5ae295:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5ae295: mov eax, dword ptr [ecx]
        R.push((R.esi >>> 0)); // 5ae297: push esi
        R.push((R.edx >>> 0)); // 5ae298: push edx
        R.callInd(R.m.u32(((R.eax + 0x60) | 0) >>> 0)); // 5ae299: call dword ptr [eax + 0x60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae29c: test eax, eax
        if (R.zf) { pc = 0x5ae2bf; continue; } // 5ae29e: je 0x5ae2bf
        pc = 0x5ae2a0; continue;
      case 0x5ae2a0:
        R.sub(R.m.u8(((R.esi + 0x43) | 0) >>> 0), 0xff, 8); // 5ae2a0: cmp byte ptr [esi + 0x43], 0xff
        if (!R.zf) { pc = 0x5ae257; continue; } // 5ae2a4: jne 0x5ae257
        pc = 0x5ae2a6; continue;
      case 0x5ae2a6:
        R.ecx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 5ae2a6: mov ecx, dword ptr [esp + 0x260]
        R.push(0x4f); // 5ae2ad: push 0x4f
        R.push((R.esi >>> 0)); // 5ae2af: push esi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5ae2b0: call 0x68d0d0
        R.eax = (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ae2b5: movsx eax, byte ptr [esi + 0x3a]
        R.sub((R.eax >>> 0), R.m.u32(((R.ebx) | 0) >>> 0), 32); // 5ae2b9: cmp eax, dword ptr [ebx]
        if (R.cLE) { pc = 0x5ae2bf; continue; } // 5ae2bb: jle 0x5ae2bf
        pc = 0x5ae2bd; continue;
      case 0x5ae2bd:
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 5ae2bd: mov dword ptr [ebx], eax
        pc = 0x5ae2bf; continue;
      case 0x5ae2bf:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ae2bf: mov ecx, dword ptr [esp + 0x1c]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ae2c3: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5ae2c8: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ae2ca: test esi, esi
        if (!R.zf) { pc = 0x5ade7b; continue; } // 5ae2cc: jne 0x5ade7b
        pc = 0x5ae2d2; continue;
      case 0x5ae2d2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae2d2: mov al, byte ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ae2d6: inc al
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ae2d8: mov byte ptr [esp + 0x24], al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5ae2dc: cmp al, 2
        R.eax = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 5ae2de: mov eax, dword ptr [esp + 0x16]
        if (R.cLE) { pc = 0x5ade3d; continue; } // 5ae2e2: jle 0x5ade3d
        pc = 0x5ae2e8; continue;
      case 0x5ae2e8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae2e8: mov cl, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x268) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae2ec: mov dl, byte ptr [esp + 0x268]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ae2f3: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 5ae2f5: cmp cl, dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ae2f7: mov byte ptr [esp + 0x13], cl
        if (R.cL) { pc = 0x5ade1d; continue; } // 5ae2fb: jl 0x5ade1d
        pc = 0x5ae301; continue;
      case 0x5ae301:
        pc = 0x5adc43; continue; // 5ae301: jmp 0x5adc43
      case 0x5ae306:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 5ae306: lea ecx, [esp + 0x48]
        R.edx = (((R.esp + 0x148) | 0)) | 0; // 5ae30a: lea edx, [esp + 0x148]
        R.push((R.ecx >>> 0)); // 5ae311: push ecx
        R.push((R.edx >>> 0)); // 5ae312: push edx
        R.push(0x0); // 5ae313: push 0
        R.push(0x0); // 5ae315: push 0
        R.push(0x9cc208); // 5ae317: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ae31c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ae321: add esp, 0x14
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 5ae324: lea eax, [esp + 0x48]
        R.ecx = (((R.esp + 0x148) | 0)) | 0; // 5ae328: lea ecx, [esp + 0x148]
        R.push(0xcc8); // 5ae32f: push 0xcc8
        R.push((R.eax >>> 0)); // 5ae334: push eax
        R.push((R.ecx >>> 0)); // 5ae335: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ae336: call 0x90d130
        R.push((R.eax >>> 0)); // 5ae33b: push eax
        R.push(0x9870e8); // 5ae33c: push 0x9870e8
        R.push(0xae24d0); // 5ae341: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ae346: call 0x944c9f
        R.push(0x0); // 5ae34b: push 0
        R.push(0xae24d0); // 5ae34d: push 0xae24d0
        R.push(0x9870e0); // 5ae352: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ae357: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ae35c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5ae35f: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5ae369: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5ae36e: call 0x5a8f60
        R.push(0xffffffff); // 5ae373: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5ae375: call 0x945934
      default: throw new Error(`f_5adba0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
