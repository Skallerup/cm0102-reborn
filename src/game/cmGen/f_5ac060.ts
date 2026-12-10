// 0x5ac060 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5ac060=1tc, 5af040=0, 5af4a0=132, 5e8290=0, 68d1b0=0t, 90bde0=2, 90d130=0, 944c9f=0, 944cff=5t, 945a09=1, 945b00=2, 945ce6=4t, 94643a=1, 946a22=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ac060(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ac060;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ac060:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 5ac060: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 5ac066: push ebx
        R.push((R.ebp >>> 0)); // 5ac067: push ebp
        R.push((R.esi >>> 0)); // 5ac068: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5ac069: mov esi, ecx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ac06b: xor eax, eax
        R.push((R.edi >>> 0)); // 5ac06d: push edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x1130) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ac06e: mov ax, word ptr [esi + 0x1130]
        R.edi = (((R.esi + 0x1133) | 0)) | 0; // 5ac075: lea edi, [esi + 0x1133]
        R.push((R.eax >>> 0)); // 5ac07b: push eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5ac07c: xor ebx, ebx
        R.push(0x9cc238); // 5ac07e: push 0x9cc238
        R.push((R.edi >>> 0)); // 5ac083: push edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 5ac084: mov dword ptr [esp + 0x28], esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 5ac088: mov dword ptr [esp + 0x1c], ebx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 5ac08c: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5ac091: add esp, 0xc
        R.push(0x9a7f28); // 5ac094: push 0x9a7f28
        R.push((R.edi >>> 0)); // 5ac099: push edi
        R.push(0x987da0); // 5ac09a: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 5ac09f: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ac0a4: add esp, 8
        R.push((R.eax >>> 0)); // 5ac0a7: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 5ac0a8: call 0x945b00
        R.ebp = ((R.eax >>> 0)) | 0; // 5ac0ad: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ac0af: add esp, 8
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 5ac0b2: cmp ebp, ebx
        if (!R.zf) { pc = 0x5ac121; continue; } // 5ac0b4: jne 0x5ac121
        pc = 0x5ac0b6; continue;
      case 0x5ac0b6:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5ac0b6: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 5ac0ba: lea edx, [esp + 0x120]
        R.push((R.ecx >>> 0)); // 5ac0c1: push ecx
        R.push((R.edx >>> 0)); // 5ac0c2: push edx
        R.push((R.ebx >>> 0)); // 5ac0c3: push ebx
        R.push((R.ebx >>> 0)); // 5ac0c4: push ebx
        R.push(0x9cc208); // 5ac0c5: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ac0ca: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ac0cf: add esp, 0x14
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5ac0d2: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 5ac0d6: lea ecx, [esp + 0x120]
        R.push(0x69f); // 5ac0dd: push 0x69f
        R.push((R.eax >>> 0)); // 5ac0e2: push eax
        R.push((R.ecx >>> 0)); // 5ac0e3: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ac0e4: call 0x90d130
        R.push((R.eax >>> 0)); // 5ac0e9: push eax
        R.push(0x9870e8); // 5ac0ea: push 0x9870e8
        R.push(0xae24d0); // 5ac0ef: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ac0f4: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5ac0f9: push ebx
        R.push(0xae24d0); // 5ac0fa: push 0xae24d0
        R.push(0x9870e0); // 5ac0ff: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ac104: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ac109: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5ac10c: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ac112: xor eax, eax
        R.edi = (R.pop()) | 0; // 5ac114: pop edi
        R.esi = (R.pop()) | 0; // 5ac115: pop esi
        R.ebp = (R.pop()) | 0; // 5ac116: pop ebp
        R.ebx = (R.pop()) | 0; // 5ac117: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5ac118: add esp, 0x210
        return R.ret(1); // 5ac11e: ret 4
      case 0x5ac121:
        R.push((R.ebp >>> 0)); // 5ac121: push ebp
        R.push(0x1); // 5ac122: push 1
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5ac124: lea edx, [esp + 0x18]
        R.push(0x4); // 5ac128: push 4
        R.push((R.edx >>> 0)); // 5ac12a: push edx
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 5ac12b: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ac130: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5ac133: cmp eax, 1
        if (R.zf) { pc = 0x5ac16b; continue; } // 5ac136: je 0x5ac16b
        pc = 0x5ac138; continue;
      case 0x5ac138:
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 5ac138: lea eax, [esp + 0x120]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5ac13f: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 5ac143: push eax
        R.push((R.ecx >>> 0)); // 5ac144: push ecx
        R.push((R.ebx >>> 0)); // 5ac145: push ebx
        R.push((R.ebx >>> 0)); // 5ac146: push ebx
        R.push(0x9cc208); // 5ac147: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ac14c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ac151: add esp, 0x14
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 5ac154: lea edx, [esp + 0x120]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5ac15b: lea eax, [esp + 0x20]
        R.push(0x6ab); // 5ac15f: push 0x6ab
        R.push((R.edx >>> 0)); // 5ac164: push edx
        R.push((R.eax >>> 0)); // 5ac165: push eax
        pc = 0x5ac2fe; continue; // 5ac166: jmp 0x5ac2fe
      case 0x5ac16b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb64738) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ac16b: mov al, byte ptr [0xb64738]
        R.edi = ((R.esi >>> 0)) | 0; // 5ac170: mov edi, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x16e); // 5ac172: mov dword ptr [esp + 0x14], 0x16e
        pc = 0x5ac17a; continue;
      case 0x5ac17a:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5ac17a: cmp al, bl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 5ac17c: mov dword ptr [esp + 0x18], ebx
        if (R.cLE) { pc = 0x5ac268; continue; } // 5ac180: jle 0x5ac268
        pc = 0x5ac186; continue;
      case 0x5ac186:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5ac186: xor esi, esi
        pc = 0x5ac188; continue;
      case 0x5ac188:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5ac188: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esi + R.ecx) | 0) >>> 0)) | 0; // 5ac18a: mov eax, dword ptr [esi + ecx]
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5ac18d: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5ac190: mov dword ptr [eax + 0xa], edx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5ac193: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi + R.eax) | 0) >>> 0)) | 0; // 5ac195: mov ecx, dword ptr [esi + eax]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ac198: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ac19d: cmp eax, ebx
        if (R.zf) { pc = 0x5ac1c6; continue; } // 5ac19f: je 0x5ac1c6
        pc = 0x5ac1a1; continue;
      case 0x5ac1a1:
        R.push((R.ebp >>> 0)); // 5ac1a1: push ebp
        R.push(0x1); // 5ac1a2: push 1
        R.push(0x4f); // 5ac1a4: push 0x4f
        R.push((R.eax >>> 0)); // 5ac1a6: push eax
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 5ac1a7: call 0x945ce6
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ac1ac: mov edx, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5ac1b0: mov ecx, dword ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ac1b2: add esp, 0x10
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5ac1b5: inc edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5ac1b6: mov dword ptr [esp + 0x10], edx
        R.ecx = (R.m.u32(((R.esi + R.ecx) | 0) >>> 0)) | 0; // 5ac1ba: mov ecx, dword ptr [esi + ecx]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ac1bd: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ac1c2: cmp eax, ebx
        if (!R.zf) { pc = 0x5ac1a1; continue; } // 5ac1c4: jne 0x5ac1a1
        pc = 0x5ac1c6; continue;
      case 0x5ac1c6:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5ac1c6: mov edx, dword ptr [edi + 4]
        R.eax = (R.m.u32(((R.edx + R.esi) | 0) >>> 0)) | 0; // 5ac1c9: mov eax, dword ptr [edx + esi]
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5ac1cc: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5ac1cf: mov dword ptr [eax + 0xa], ecx
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5ac1d2: mov edx, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.edx + R.esi) | 0) >>> 0)) | 0; // 5ac1d5: mov ecx, dword ptr [edx + esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ac1d8: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ac1dd: cmp eax, ebx
        if (R.zf) { pc = 0x5ac207; continue; } // 5ac1df: je 0x5ac207
        pc = 0x5ac1e1; continue;
      case 0x5ac1e1:
        R.push((R.ebp >>> 0)); // 5ac1e1: push ebp
        R.push(0x1); // 5ac1e2: push 1
        R.push(0x4f); // 5ac1e4: push 0x4f
        R.push((R.eax >>> 0)); // 5ac1e6: push eax
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 5ac1e7: call 0x945ce6
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ac1ec: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5ac1f0: mov eax, dword ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ac1f3: add esp, 0x10
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5ac1f6: inc edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5ac1f7: mov dword ptr [esp + 0x10], edx
        R.ecx = (R.m.u32(((R.eax + R.esi) | 0) >>> 0)) | 0; // 5ac1fb: mov ecx, dword ptr [eax + esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ac1fe: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ac203: cmp eax, ebx
        if (!R.zf) { pc = 0x5ac1e1; continue; } // 5ac205: jne 0x5ac1e1
        pc = 0x5ac207; continue;
      case 0x5ac207:
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 5ac207: mov ecx, dword ptr [edi + 8]
        R.eax = (R.m.u32(((R.esi + R.ecx) | 0) >>> 0)) | 0; // 5ac20a: mov eax, dword ptr [esi + ecx]
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5ac20d: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5ac210: mov dword ptr [eax + 0xa], edx
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 5ac213: mov eax, dword ptr [edi + 8]
        R.ecx = (R.m.u32(((R.esi + R.eax) | 0) >>> 0)) | 0; // 5ac216: mov ecx, dword ptr [esi + eax]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ac219: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ac21e: cmp eax, ebx
        if (R.zf) { pc = 0x5ac248; continue; } // 5ac220: je 0x5ac248
        pc = 0x5ac222; continue;
      case 0x5ac222:
        R.push((R.ebp >>> 0)); // 5ac222: push ebp
        R.push(0x1); // 5ac223: push 1
        R.push(0x4f); // 5ac225: push 0x4f
        R.push((R.eax >>> 0)); // 5ac227: push eax
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 5ac228: call 0x945ce6
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ac22d: mov edx, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 5ac231: mov ecx, dword ptr [edi + 8]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ac234: add esp, 0x10
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5ac237: inc edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5ac238: mov dword ptr [esp + 0x10], edx
        R.ecx = (R.m.u32(((R.esi + R.ecx) | 0) >>> 0)) | 0; // 5ac23c: mov ecx, dword ptr [esi + ecx]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ac23f: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ac244: cmp eax, ebx
        if (!R.zf) { pc = 0x5ac222; continue; } // 5ac246: jne 0x5ac222
        pc = 0x5ac248; continue;
      case 0x5ac248:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb64738) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ac248: mov al, byte ptr [0xb64738]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5ac24d: mov ecx, dword ptr [esp + 0x18]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ac251: movsx edx, al
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5ac254: inc ecx
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5ac255: add esi, 4
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5ac258: cmp ecx, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5ac25a: mov dword ptr [esp + 0x18], ecx
        if (R.cL) { pc = 0x5ac188; continue; } // 5ac25e: jl 0x5ac188
        pc = 0x5ac264; continue;
      case 0x5ac264:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ac264: mov esi, dword ptr [esp + 0x1c]
        pc = 0x5ac268; continue;
      case 0x5ac268:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ac268: mov ecx, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), 0xc, 32)) | 0; // 5ac26c: add edi, 0xc
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5ac26f: dec ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5ac270: mov dword ptr [esp + 0x14], ecx
        if (!R.zf) { pc = 0x5ac17a; continue; } // 5ac274: jne 0x5ac17a
        pc = 0x5ac27a; continue;
      case 0x5ac27a:
        R.push((R.ebx >>> 0)); // 5ac27a: push ebx
        R.push((R.ebx >>> 0)); // 5ac27b: push ebx
        R.push((R.ebp >>> 0)); // 5ac27c: push ebp
        R.call(0x946a22, { n: 3, thisEcx: false, calleeClean: false }); // 5ac27d: call 0x946a22
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5ac282: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ac285: test eax, eax
        if (R.zf) { pc = 0x5ac2b9; continue; } // 5ac287: je 0x5ac2b9
        pc = 0x5ac289; continue;
      case 0x5ac289:
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 5ac289: lea eax, [esp + 0x120]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5ac290: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 5ac294: push eax
        R.push((R.ecx >>> 0)); // 5ac295: push ecx
        R.push((R.ebx >>> 0)); // 5ac296: push ebx
        R.push((R.ebx >>> 0)); // 5ac297: push ebx
        R.push(0x9cc208); // 5ac298: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ac29d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ac2a2: add esp, 0x14
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 5ac2a5: lea edx, [esp + 0x120]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5ac2ac: lea eax, [esp + 0x20]
        R.push(0x6d2); // 5ac2b0: push 0x6d2
        R.push((R.edx >>> 0)); // 5ac2b5: push edx
        R.push((R.eax >>> 0)); // 5ac2b6: push eax
        pc = 0x5ac2fe; continue; // 5ac2b7: jmp 0x5ac2fe
      case 0x5ac2b9:
        R.push((R.ebp >>> 0)); // 5ac2b9: push ebp
        R.push(0x1); // 5ac2ba: push 1
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5ac2bc: lea ecx, [esp + 0x18]
        R.push(0x4); // 5ac2c0: push 4
        R.push((R.ecx >>> 0)); // 5ac2c2: push ecx
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 5ac2c3: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ac2c8: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5ac2cb: cmp eax, 1
        if (R.zf) { pc = 0x5ac341; continue; } // 5ac2ce: je 0x5ac341
        pc = 0x5ac2d0; continue;
      case 0x5ac2d0:
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 5ac2d0: lea edx, [esp + 0x120]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5ac2d7: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 5ac2db: push edx
        R.push((R.eax >>> 0)); // 5ac2dc: push eax
        R.push((R.ebx >>> 0)); // 5ac2dd: push ebx
        R.push((R.ebx >>> 0)); // 5ac2de: push ebx
        R.push(0x9cc208); // 5ac2df: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ac2e4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ac2e9: add esp, 0x14
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 5ac2ec: lea ecx, [esp + 0x120]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5ac2f3: lea edx, [esp + 0x20]
        R.push(0x6d8); // 5ac2f7: push 0x6d8
        R.push((R.ecx >>> 0)); // 5ac2fc: push ecx
        R.push((R.edx >>> 0)); // 5ac2fd: push edx
        pc = 0x5ac2fe; continue;
      case 0x5ac2fe:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ac2fe: call 0x90d130
        R.push((R.eax >>> 0)); // 5ac303: push eax
        R.push(0x9870e8); // 5ac304: push 0x9870e8
        R.push(0xae24d0); // 5ac309: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ac30e: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5ac313: push ebx
        R.push(0xae24d0); // 5ac314: push 0xae24d0
        R.push(0x9870e0); // 5ac319: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 5ac31e: call 0x5e8290
        R.push((R.ebp >>> 0)); // 5ac323: push ebp
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5ac324: mov dword ptr [0xb67a34], ebx
        R.call(0x945a09, { n: 10, thisEcx: false, calleeClean: false }); // 5ac32a: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 5ac32f: add esp, 0x28
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ac332: xor eax, eax
        R.edi = (R.pop()) | 0; // 5ac334: pop edi
        R.esi = (R.pop()) | 0; // 5ac335: pop esi
        R.ebp = (R.pop()) | 0; // 5ac336: pop ebp
        R.ebx = (R.pop()) | 0; // 5ac337: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5ac338: add esp, 0x210
        return R.ret(1); // 5ac33e: ret 4
      case 0x5ac341:
        R.push((R.ebp >>> 0)); // 5ac341: push ebp
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5ac342: call 0x945a09
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ac347: mov eax, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ac34b: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ac34e: cmp eax, ebx
        if (!R.zf) { pc = 0x5ac361; continue; } // 5ac350: jne 0x5ac361
        pc = 0x5ac352; continue;
      case 0x5ac352:
        R.eax = (((R.esi + 0x1133) | 0)) | 0; // 5ac352: lea eax, [esi + 0x1133]
        R.push((R.eax >>> 0)); // 5ac358: push eax
        R.call(0x94643a, { n: 1, thisEcx: false, calleeClean: false }); // 5ac359: call 0x94643a
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ac35e: add esp, 4
        pc = 0x5ac361; continue;
      case 0x5ac361:
        R.sub(R.m.u32(((R.esp + 0x224) | 0) >>> 0), (R.ebx >>> 0), 32); // 5ac361: cmp dword ptr [esp + 0x224], ebx
        if (R.zf) { pc = 0x5ac39e; continue; } // 5ac368: je 0x5ac39e
        pc = 0x5ac36a; continue;
      case 0x5ac36a:
        R.sub(R.m.u8(((R.esi + 0x1183) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 5ac36a: cmp byte ptr [esi + 0x1183], bl
        if (R.zf) { pc = 0x5ac39e; continue; } // 5ac370: je 0x5ac39e
        pc = 0x5ac372; continue;
      case 0x5ac372:
        R.ecx = (R.m.u32(((R.esi + 0x112c) | 0) >>> 0)) | 0; // 5ac372: mov ecx, dword ptr [esi + 0x112c]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5ac378: cmp ecx, ebx
        if (R.zf) { pc = 0x5ac394; continue; } // 5ac37a: je 0x5ac394
        pc = 0x5ac37c; continue;
      case 0x5ac37c:
        R.push(0x1); // 5ac37c: push 1
        R.call(0x5ac060, { n: 1, thisEcx: true, calleeClean: true }); // 5ac37e: call 0x5ac060
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ac383: test eax, eax
        if (!R.zf) { pc = 0x5ac394; continue; } // 5ac385: jne 0x5ac394
        pc = 0x5ac387; continue;
      case 0x5ac387:
        R.edi = (R.pop()) | 0; // 5ac387: pop edi
        R.esi = (R.pop()) | 0; // 5ac388: pop esi
        R.ebp = (R.pop()) | 0; // 5ac389: pop ebp
        R.ebx = (R.pop()) | 0; // 5ac38a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5ac38b: add esp, 0x210
        return R.ret(1); // 5ac391: ret 4
      case 0x5ac394:
        R.call(0x5af040, { n: 0, thisEcx: false, calleeClean: false }); // 5ac394: call 0x5af040
        R.call(0x5af4a0, { n: 132, thisEcx: false, calleeClean: false }); // 5ac399: call 0x5af4a0
        pc = 0x5ac39e; continue;
      case 0x5ac39e:
        R.edi = (R.pop()) | 0; // 5ac39e: pop edi
        R.esi = (R.pop()) | 0; // 5ac39f: pop esi
        R.ebp = (R.pop()) | 0; // 5ac3a0: pop ebp
        R.eax = (0x1) | 0; // 5ac3a1: mov eax, 1
        R.ebx = (R.pop()) | 0; // 5ac3a6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5ac3a7: add esp, 0x210
        return R.ret(1); // 5ac3ad: ret 4
      default: throw new Error(`f_5ac060: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
