// 0x8be9d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 5e8290=9, 68d020=0t, 68d2f0=1tc, 7875e0=1c, 84b580=3tc, 8c6220=3tc, 8d6bf0=2c, 8e4610=2c, 8e5680=0t, 8e5710=0t, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t, 945501=2, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8be9d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8be9d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8be9d0:
        R.eax = (0) | 0; // 8be9d0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8be9d6: push -1
        R.push(0x963a9c); // 8be9d8: push 0x963a9c
        R.push((R.eax >>> 0)); // 8be9dd: push eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8be9de: mov eax, dword ptr [esp + 0x18]
        /* fs */ // 8be9e2: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 8be9e9: sub esp, 0x20c
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8be9ef: test eax, eax
        R.push((R.ebx >>> 0)); // 8be9f1: push ebx
        R.push((R.ebp >>> 0)); // 8be9f2: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 8be9f3: mov ebp, dword ptr [esp + 0x228]
        R.push((R.esi >>> 0)); // 8be9fa: push esi
        R.esi = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 8be9fb: mov esi, dword ptr [esp + 0x228]
        R.push((R.edi >>> 0)); // 8bea02: push edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 8bea03: mov ebx, ecx
        if (R.zf) { pc = 0x8bea49; continue; } // 8bea05: je 0x8bea49
        pc = 0x8bea07; continue;
      case 0x8bea07:
        R.m.w8(((R.esi + 0x2d) | 0) >>> 0, 0x1); // 8bea07: mov byte ptr [esi + 0x2d], 1
        R.m.w8(((R.ebp + 0x2d) | 0) >>> 0, 0x1); // 8bea0b: mov byte ptr [ebp + 0x2d], 1
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8bea0f: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8bea11: mov edx, dword ptr [0xae23b4]
        R.push((R.eax >>> 0)); // 8bea17: push eax
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8bea18: mov eax, dword ptr [esi + 8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bea1b: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bea1d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8bea20: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bea23: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8bea25: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 8bea28: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bea29: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bea2c: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bea2f: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bea32: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bea35: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bea3a: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8bea3d: push ecx
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8bea3e: mov ecx, dword ptr [ebx + 0x856]
        R.call(0x84b580, { n: 3, thisEcx: true, calleeClean: true }); // 8bea44: call 0x84b580
        pc = 0x8bea49; continue;
      case 0x8bea49:
        R.edi = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 8bea49: mov edi, dword ptr [esi + 0x28]
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 8bea4c: cmp edi, -1
        if (!R.zf) { pc = 0x8beb34; continue; } // 8bea4f: jne 0x8beb34
        pc = 0x8bea55; continue;
      case 0x8bea55:
        R.eax = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 8bea55: mov eax, dword ptr [ebx + 0x10]
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 8bea58: mov ecx, dword ptr [ebx + 0x14]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8bea5b: cmp ecx, eax
        if (!R.zf) { pc = 0x8beaa5; continue; } // 8bea5d: jne 0x8beaa5
        pc = 0x8bea5f; continue;
      case 0x8bea5f:
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8bea5f: mov ecx, dword ptr [ebx + 0xc]
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 8bea62: add eax, 0x32
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8bea65: test ecx, ecx
        R.m.w32(((R.ebx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8bea67: mov dword ptr [ebx + 0x10], eax
        if (R.zf) { pc = 0x8bea97; continue; } // 8bea6a: je 0x8bea97
        pc = 0x8bea6c; continue;
      case 0x8bea6c:
        R.edx = (((R.eax * 4) | 0)) | 0; // 8bea6c: lea edx, [eax*4]
        R.push((R.edx >>> 0)); // 8bea73: push edx
        R.push((R.ecx >>> 0)); // 8bea74: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 8bea75: call 0x945667
        R.edi = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 8bea7a: mov edi, dword ptr [ebx + 0x10]
        R.edx = ((R.eax >>> 0)) | 0; // 8bea7d: mov edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8bea7f: add esp, 8
        R.ecx = (0x32) | 0; // 8bea82: mov ecx, 0x32
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8bea87: xor eax, eax
        R.edi = (((R.edx + R.edi * 4 + -0xc8) | 0)) | 0; // 8bea89: lea edi, [edx + edi*4 - 0xc8]
        R.m.w32(((R.ebx + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 8bea90: mov dword ptr [ebx + 0xc], edx
        R.str('rep stosd'); // 8bea93: rep stosd dword ptr es:[edi], eax
        pc = 0x8beaa5; continue; // 8bea95: jmp 0x8beaa5
      case 0x8bea97:
        R.push(0x4); // 8bea97: push 4
        R.push((R.eax >>> 0)); // 8bea99: push eax
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 8bea9a: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8bea9f: add esp, 8
        R.m.w32(((R.ebx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 8beaa2: mov dword ptr [ebx + 0xc], eax
        pc = 0x8beaa5; continue;
      case 0x8beaa5:
        R.ecx = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 8beaa5: mov ecx, dword ptr [ebx + 0x10]
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8beaa8: mov eax, dword ptr [ebx + 0xc]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8beaab: xor edi, edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8beaad: test ecx, ecx
        if (R.cLE) { pc = 0x8beac5; continue; } // 8beaaf: jle 0x8beac5
        pc = 0x8beab1; continue;
      case 0x8beab1:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 8beab1: cmp dword ptr [eax], 0
        if (R.zf) { pc = 0x8beac0; continue; } // 8beab4: je 0x8beac0
        pc = 0x8beab6; continue;
      case 0x8beab6:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 8beab6: inc edi
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 8beab7: add eax, 4
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 8beaba: cmp edi, ecx
        if (R.cL) { pc = 0x8beab1; continue; } // 8beabc: jl 0x8beab1
        pc = 0x8beabe; continue;
      case 0x8beabe:
        pc = 0x8beac5; continue; // 8beabe: jmp 0x8beac5
      case 0x8beac0:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 8beac0: cmp edi, -1
        if (!R.zf) { pc = 0x8beb2d; continue; } // 8beac3: jne 0x8beb2d
        pc = 0x8beac5; continue;
      case 0x8beac5:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 8beac5: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 8beac9: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 8bead0: push eax
        R.push((R.ecx >>> 0)); // 8bead1: push ecx
        R.push(0x0); // 8bead2: push 0
        R.push(0x0); // 8bead4: push 0
        R.push(0xa8d514); // 8bead6: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8beadb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8beae0: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 8beae3: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 8beae7: lea eax, [esp + 0x11c]
        R.push(0x60f); // 8beaee: push 0x60f
        R.push((R.edx >>> 0)); // 8beaf3: push edx
        R.push((R.eax >>> 0)); // 8beaf4: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8beaf5: call 0x90d130
        R.push((R.eax >>> 0)); // 8beafa: push eax
        R.push(0x9870e8); // 8beafb: push 0x9870e8
        R.push(0xae24d0); // 8beb00: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8beb05: call 0x944c9f
        R.push(0x0); // 8beb0a: push 0
        R.push(0xae24d0); // 8beb0c: push 0xae24d0
        R.push(0x9870e0); // 8beb11: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8beb16: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8beb1b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8beb1e: mov dword ptr [0xb67a34], 0
        pc = 0x8bed3c; continue; // 8beb28: jmp 0x8bed3c
      case 0x8beb2d:
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 8beb2d: mov dword ptr [esi + 0x28], edi
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x1); // 8beb30: mov byte ptr [esi + 0x2c], 1
        pc = 0x8beb34; continue;
      case 0x8beb34:
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8beb34: mov ecx, dword ptr [ebx + 0xc]
        R.esi = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 8beb37: mov esi, dword ptr [ecx + edi*4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8beb3a: test esi, esi
        if (R.zf) { pc = 0x8beb50; continue; } // 8beb3c: je 0x8beb50
        pc = 0x8beb3e; continue;
      case 0x8beb3e:
        R.ecx = ((R.esi >>> 0)) | 0; // 8beb3e: mov ecx, esi
        R.call(0x8e5710, { n: 0, thisEcx: true, calleeClean: false }); // 8beb40: call 0x8e5710
        R.push((R.esi >>> 0)); // 8beb45: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8beb46: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8beb4b: add esp, 4
        pc = 0x8beb53; continue; // 8beb4e: jmp 0x8beb53
      case 0x8beb50:
        R.m.w32(((R.ebx + 0x14) | 0) >>> 0, R.incdec(R.m.u32(((R.ebx + 0x14) | 0) >>> 0), 1, 32)); // 8beb50: inc dword ptr [ebx + 0x14]
        pc = 0x8beb53; continue;
      case 0x8beb53:
        R.push(0x41); // 8beb53: push 0x41
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8beb55: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8beb5a: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8beb5d: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8beb61: test eax, eax
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0x0); // 8beb63: mov dword ptr [esp + 0x224], 0
        if (R.zf) { pc = 0x8beb79; continue; } // 8beb6e: je 0x8beb79
        pc = 0x8beb70; continue;
      case 0x8beb70:
        R.ecx = ((R.eax >>> 0)) | 0; // 8beb70: mov ecx, eax
        R.call(0x8e5680, { n: 0, thisEcx: true, calleeClean: false }); // 8beb72: call 0x8e5680
        pc = 0x8beb7b; continue; // 8beb77: jmp 0x8beb7b
      case 0x8beb79:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8beb79: xor eax, eax
        pc = 0x8beb7b; continue;
      case 0x8beb7b:
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8beb7b: mov edx, dword ptr [ebx + 0xc]
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 8beb7e: mov dword ptr [esp + 0x224], 0xffffffff
        R.m.w32(((R.edx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 8beb89: mov dword ptr [edx + edi*4], eax
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8beb8c: mov eax, dword ptr [ebx + 0xc]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8beb8f: mov ecx, dword ptr [ebp]
        R.esi = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 8beb92: mov esi, dword ptr [eax + edi*4]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 8beb95: mov dword ptr [esi], ecx
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8beb97: mov edx, dword ptr [ebp + 4]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 8beb9a: mov dword ptr [esi + 4], edx
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8beb9d: mov eax, dword ptr [ebp + 8]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 8beba0: mov dword ptr [esi + 8], eax
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8beba3: mov ecx, dword ptr [ebp + 0xc]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 8beba6: mov dword ptr [esi + 0xc], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8beba9: mov dl, byte ptr [ebp + 0x10]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8bebac: mov byte ptr [esi + 0x10], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bebaf: mov al, byte ptr [ebp + 0x11]
        R.ecx = (((R.ebp + 0x12) | 0)) | 0; // 8bebb2: lea ecx, [ebp + 0x12]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8bebb5: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 8bebb9: push ecx
        R.push((R.edx >>> 0)); // 8bebba: push edx
        R.ecx = (((R.esi + 0x12) | 0)) | 0; // 8bebbb: lea ecx, [esi + 0x12]
        R.m.w8(((R.esi + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8bebbe: mov byte ptr [esi + 0x11], al
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8bebc1: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bebc6: mov al, byte ptr [ebp + 0x1a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8bebc9: mov byte ptr [esi + 0x1a], al
        R.ecx = (R.m.u32(((R.ebp + 0x1b) | 0) >>> 0)) | 0; // 8bebcc: mov ecx, dword ptr [ebp + 0x1b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.ecx >>> 0)); // 8bebcf: mov dword ptr [esi + 0x1b], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bebd2: mov dl, byte ptr [ebp + 0x1f]
        R.m.w8(((R.esi + 0x1f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8bebd5: mov byte ptr [esi + 0x1f], dl
        R.eax = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 8bebd8: mov eax, dword ptr [ebp + 0x20]
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8bebdb: mov dword ptr [esi + 0x20], eax
        R.ecx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 8bebde: mov ecx, dword ptr [ebp + 0x24]
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 8bebe1: mov dword ptr [esi + 0x24], ecx
        R.edx = (R.m.u32(((R.ebp + 0x28) | 0) >>> 0)) | 0; // 8bebe4: mov edx, dword ptr [ebp + 0x28]
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 8bebe7: mov dword ptr [esi + 0x28], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bebea: mov al, byte ptr [ebp + 0x2c]
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8bebed: mov byte ptr [esi + 0x2c], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bebf0: mov cl, byte ptr [ebp + 0x2d]
        R.m.w8(((R.esi + 0x2d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8bebf3: mov byte ptr [esi + 0x2d], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bebf6: mov dl, byte ptr [ebp + 0x2e]
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8bebf9: mov byte ptr [esi + 0x2e], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bebfc: mov al, byte ptr [ebp + 0x2f]
        R.m.w8(((R.esi + 0x2f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8bebff: mov byte ptr [esi + 0x2f], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bec02: mov cl, byte ptr [ebp + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bec05: mov al, byte ptr [esi + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8bec08: shl cl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8bec0b: sar cl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8bec0e: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8bec10: and cl, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8bec13: xor cl, al
        R.eax = (R.m.u32(((R.esi + 0x31) | 0) >>> 0)) | 0; // 8bec15: mov eax, dword ptr [esi + 0x31]
        R.m.w8(((R.esi + 0x30) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8bec18: mov byte ptr [esi + 0x30], cl
        R.edx = (R.m.u32(((R.ebp + 0x31) | 0) >>> 0)) | 0; // 8bec1b: mov edx, dword ptr [ebp + 0x31]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8bec1e: xor edx, eax
        R.ecx = (((R.esi + 0x35) | 0)) | 0; // 8bec20: lea ecx, [esi + 0x35]
        R.edx = (R.logic((R.edx >>> 0) & 0xf, 32)) | 0; // 8bec23: and edx, 0xf
        R.edx = (R.logic((R.edx >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8bec26: xor edx, eax
        R.eax = (((R.ebp + 0x35) | 0)) | 0; // 8bec28: lea eax, [ebp + 0x35]
        R.m.w32(((R.esi + 0x31) | 0) >>> 0, (R.edx >>> 0)); // 8bec2b: mov dword ptr [esi + 0x31], edx
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8bec2e: mov edx, dword ptr [eax]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 8bec30: mov dword ptr [ecx], edx
        R.edx = (((R.esi + 0x3a) | 0)) | 0; // 8bec32: lea edx, [esi + 0x3a]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bec35: mov al, byte ptr [eax + 4]
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8bec38: mov byte ptr [ecx + 4], al
        R.ecx = (((R.ebp + 0x3a) | 0)) | 0; // 8bec3b: lea ecx, [ebp + 0x3a]
        R.eax = (R.m.u32(((R.ebp + 0x3a) | 0) >>> 0)) | 0; // 8bec3e: mov eax, dword ptr [ebp + 0x3a]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 8bec41: mov dword ptr [edx], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bec43: mov cl, byte ptr [ecx + 4]
        R.m.w8(((R.edx + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8bec46: mov byte ptr [edx + 4], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bec49: mov dl, byte ptr [ebp + 0x3f]
        R.m.w8(((R.esi + 0x3f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8bec4c: mov byte ptr [esi + 0x3f], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bec4f: mov al, byte ptr [ebp + 0x40]
        R.m.w8(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8bec52: mov byte ptr [esi + 0x40], al
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8bec55: mov ecx, dword ptr [ebx + 0xc]
        R.esi = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 8bec58: mov esi, dword ptr [esp + 0x22c]
        R.edx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 8bec5f: mov edx, dword ptr [ecx + edi*4]
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8bec62: mov eax, dword ptr [esi + 0x20]
        R.m.w32(((R.edx + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8bec65: mov dword ptr [edx + 0x20], eax
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8bec68: mov ecx, dword ptr [ebx + 0xc]
        R.eax = (R.m.u32(((R.ebx + 0x85a) | 0) >>> 0)) | 0; // 8bec6b: mov eax, dword ptr [ebx + 0x85a]
        R.edx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 8bec71: mov edx, dword ptr [ecx + edi*4]
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 8bec74: mov dword ptr [edx + 0x24], eax
        R.ecx = (R.m.u32(((R.ebx + 0x85a) | 0) >>> 0)) | 0; // 8bec77: mov ecx, dword ptr [ebx + 0x85a]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 8bec7d: inc ecx
        R.m.w32(((R.ebx + 0x85a) | 0) >>> 0, (R.ecx >>> 0)); // 8bec7e: mov dword ptr [ebx + 0x85a], ecx
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8bec84: mov eax, dword ptr [ebp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bec87: test eax, eax
        if (R.zf) { pc = 0x8becd9; continue; } // 8bec89: je 0x8becd9
        pc = 0x8bec8b; continue;
      case 0x8bec8b:
        R.push(0xe); // 8bec8b: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8bec8d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bec92: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8bec95: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bec99: test eax, eax
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0x1); // 8bec9b: mov dword ptr [esp + 0x224], 1
        if (R.zf) { pc = 0x8becb1; continue; } // 8beca6: je 0x8becb1
        pc = 0x8beca8; continue;
      case 0x8beca8:
        R.ecx = ((R.eax >>> 0)) | 0; // 8beca8: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8becaa: call 0x68d020
        pc = 0x8becb3; continue; // 8becaf: jmp 0x8becb3
      case 0x8becb1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8becb1: xor eax, eax
        pc = 0x8becb3; continue;
      case 0x8becb3:
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8becb3: mov ecx, dword ptr [ebx + 0xc]
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, 0xffffffff); // 8becb6: mov dword ptr [esp + 0x224], 0xffffffff
        R.edx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 8becc1: mov edx, dword ptr [ecx + edi*4]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 8becc4: mov dword ptr [edx + 4], eax
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8becc7: mov ecx, dword ptr [ebx + 0xc]
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8becca: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 8beccd: mov edx, dword ptr [ecx + edi*4]
        R.push((R.eax >>> 0)); // 8becd0: push eax
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 8becd1: mov ecx, dword ptr [edx + 4]
        R.call(0x68d2f0, { n: 1, thisEcx: true, calleeClean: true }); // 8becd4: call 0x68d2f0
        pc = 0x8becd9; continue;
      case 0x8becd9:
        R.ebp = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8becd9: mov ebp, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8becdc: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 8bece2: add ecx, ebp
        R.eax = (((R.ebp + R.ebp * 8) | 0)) | 0; // 8bece4: lea eax, [ebp + ebp*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 8bece8: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 8beceb: add eax, ebp
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 8beced: lea edx, [ecx + eax*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8becf0: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 8becf6: push edx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8becf7: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8becfc: test eax, eax
        if (R.zf) { pc = 0x8bed30; continue; } // 8becfe: je 0x8bed30
        pc = 0x8bed00; continue;
      case 0x8bed00:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bed00: mov al, byte ptr [esi + 0x1f]
        R.push((R.esi >>> 0)); // 8bed03: push esi
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8bed04: cmp al, 1
        if (!R.zf) { pc = 0x8bed1c; continue; } // 8bed06: jne 0x8bed1c
        pc = 0x8bed08; continue;
      case 0x8bed08:
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8bed08: mov eax, dword ptr [ebx + 0xc]
        R.ecx = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 8bed0b: mov ecx, dword ptr [eax + edi*4]
        R.push((R.ecx >>> 0)); // 8bed0e: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 8bed0f: mov ecx, ebx
        R.call(0x8e4610, { n: 2, thisEcx: false, calleeClean: true }); // 8bed11: call 0x8e4610
        R.push(0x0); // 8bed16: push 0
        R.push(0xe); // 8bed18: push 0xe
        pc = 0x8bed34; continue; // 8bed1a: jmp 0x8bed34
      case 0x8bed1c:
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8bed1c: mov edx, dword ptr [ebx + 0xc]
        R.ecx = ((R.ebx >>> 0)) | 0; // 8bed1f: mov ecx, ebx
        R.eax = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 8bed21: mov eax, dword ptr [edx + edi*4]
        R.push((R.eax >>> 0)); // 8bed24: push eax
        R.call(0x8d6bf0, { n: 2, thisEcx: false, calleeClean: true }); // 8bed25: call 0x8d6bf0
        R.push(0x0); // 8bed2a: push 0
        R.push(0xe); // 8bed2c: push 0xe
        pc = 0x8bed34; continue; // 8bed2e: jmp 0x8bed34
      case 0x8bed30:
        R.push(0x0); // 8bed30: push 0
        R.push(0x2); // 8bed32: push 2
        pc = 0x8bed34; continue;
      case 0x8bed34:
        R.push((R.esi >>> 0)); // 8bed34: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8bed35: mov ecx, ebx
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8bed37: call 0x8c6220
        pc = 0x8bed3c; continue;
      case 0x8bed3c:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 8bed3c: mov ecx, dword ptr [esp + 0x21c]
        R.edi = (R.pop()) | 0; // 8bed43: pop edi
        R.esi = (R.pop()) | 0; // 8bed44: pop esi
        R.ebp = (R.pop()) | 0; // 8bed45: pop ebp
        R.ebx = (R.pop()) | 0; // 8bed46: pop ebx
        /* fs */ // 8bed47: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 8bed4e: add esp, 0x218
        return R.ret(3); // 8bed54: ret 0xc
      default: throw new Error(`f_8be9d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
