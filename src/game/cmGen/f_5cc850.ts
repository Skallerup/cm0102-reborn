// 0x5cc850 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 413540=1tc, 417c10=2tc, 448e30=0t, 4c7ac0=3tc, 53ab90=2, 54c5b0=2tc, 54c8e0=2tc, 556240=1tc, 58a890=1, 59b9c0=1tc, 5aa2d0=1tc, 5aaf00=0t, 5d5ae0=0, 5d5f20=0, 5fa850=1tc, 62a920=19t, 62b7b0=0t, 66f4e0=2, 68d520=0, 68f9c0=0t, 6b3c10=2tc, 6b4190=0t, 6b4360=0t, 76b100=1tc, 79bf40=0t, 7a30c0=2, 802f80=4tc, 83a1b0=0t, 85b820=1tc, 86dda0=1tc, 9035a0=1tc, 922ee0=0t, 944c94=1, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5cc850(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5cc850;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5cc850:
        R.push(0xffffffff); // 5cc850: push -1
        R.push(0x95a40b); // 5cc852: push 0x95a40b
        R.eax = (0) | 0; // 5cc857: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5cc85d: push eax
        /* fs */ // 5cc85e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40, 32)) | 0; // 5cc865: sub esp, 0x40
        R.push((R.ebx >>> 0)); // 5cc868: push ebx
        R.push((R.ebp >>> 0)); // 5cc869: push ebp
        R.push((R.esi >>> 0)); // 5cc86a: push esi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5cc86b: xor ebp, ebp
        R.push((R.edi >>> 0)); // 5cc86d: push edi
        R.push((R.ebp >>> 0)); // 5cc86e: push ebp
        R.push(0x100); // 5cc86f: push 0x100
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 5cc874: mov dword ptr [esp + 0x18], ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 5cc878: mov dword ptr [esp + 0x1c], ebp
        R.call(0x7a30c0, { n: 0, thisEcx: false, calleeClean: false }); // 5cc87c: call 0x7a30c0
        R.push((R.ebp >>> 0)); // 5cc881: push ebp
        R.push(0x1000); // 5cc882: push 0x1000
        R.call(0x7a30c0, { n: 0, thisEcx: false, calleeClean: false }); // 5cc887: call 0x7a30c0
        R.push((R.ebp >>> 0)); // 5cc88c: push ebp
        R.push(0x800); // 5cc88d: push 0x800
        R.call(0x7a30c0, { n: 0, thisEcx: false, calleeClean: false }); // 5cc892: call 0x7a30c0
        R.push((R.ebp >>> 0)); // 5cc897: push ebp
        R.push(0x200); // 5cc898: push 0x200
        R.call(0x7a30c0, { n: 8, thisEcx: false, calleeClean: false }); // 5cc89d: call 0x7a30c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cc8a2: mov cx, word ptr [0xae2c92]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5cc8a9: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((((R.ecx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5cc8ab: mov ax, cx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5cc8ae: add esp, 0x20
        R.edx = ((R.eax >>> 0)) | 0; // 5cc8b1: mov edx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5cc8b3: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xdd6eca) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cc8b5: mov ax, word ptr [0xdd6eca]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5cc8bb: sub eax, edx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5cc8bd: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5cc8c0: lea eax, [eax + edx*8]
        R.edx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cc8c3: movsx edx, word ptr [0xae2c90]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5cc8ca: lea eax, [eax + eax*4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5cc8cd: sub eax, edx
        R.edx = (((R.m.u16(((0xdd6ec8) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cc8cf: movsx edx, word ptr [0xdd6ec8]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5cc8d6: add eax, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5cc8d8: mov dword ptr [esp + 0x18], eax
        pc = 0x5cc8dc; continue;
      case 0x5cc8dc:
        R.eax = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 5cc8dc: mov eax, dword ptr [0xdd6ec8]
        R.edx = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 5cc8e1: mov edx, dword ptr [0xdd6ecc]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5cc8e7: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5cc8eb: mov dword ptr [esp + 0x24], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cc8ef: mov dx, word ptr [esp + 0x22]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5cc8f4: cmp dx, cx
        if (!R.cBE) { pc = 0x5cc915; continue; } // 5cc8f7: ja 0x5cc915
        pc = 0x5cc8f9; continue;
      case 0x5cc8f9:
        if (R.cf) { pc = 0x5ccc4d; continue; } // 5cc8f9: jb 0x5ccc4d
        pc = 0x5cc8ff; continue;
      case 0x5cc8ff:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5cc8ff: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 5cc901: cmp ax, word ptr [0xae2c90]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5cc908: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 5cc90b: mov eax, edx
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5cc90d: cmp eax, ebp
        if (R.zf) { pc = 0x5ccc4d; continue; } // 5cc90f: je 0x5ccc4d
        pc = 0x5cc915; continue;
      case 0x5cc915:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x10) | 0) >>> 0), 16); // 5cc915: cmp cx, word ptr [esp + 0x10]
        if (R.zf) { pc = 0x5cc933; continue; } // 5cc91a: je 0x5cc933
        pc = 0x5cc91c; continue;
      case 0x5cc91c:
        R.push((R.ecx >>> 0)); // 5cc91c: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5cc91d: mov ecx, dword ptr [0xae2a58]
        R.call(0x5aa2d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cc923: call 0x5aa2d0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cc928: mov ax, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5cc92e: mov word ptr [esp + 0x10], ax
        pc = 0x5cc933; continue;
      case 0x5cc933:
        R.push(0x38); // 5cc933: push 0x38
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5cc935: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cc93a: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5cc93d: mov dword ptr [esp + 0x1c], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5cc941: cmp eax, ebp
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ebp >>> 0)); // 5cc943: mov dword ptr [esp + 0x58], ebp
        if (R.zf) { pc = 0x5cc95e; continue; } // 5cc947: je 0x5cc95e
        pc = 0x5cc949; continue;
      case 0x5cc949:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0xae2c88) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cc949: mov cl, byte ptr [0xae2c88]
        R.push((R.ecx >>> 0)); // 5cc94f: push ecx
        R.push(0xae2c90); // 5cc950: push 0xae2c90
        R.ecx = ((R.eax >>> 0)) | 0; // 5cc955: mov ecx, eax
        R.call(0x6b3c10, { n: 2, thisEcx: true, calleeClean: true }); // 5cc957: call 0x6b3c10
        pc = 0x5cc960; continue; // 5cc95c: jmp 0x5cc960
      case 0x5cc95e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5cc95e: xor eax, eax
        pc = 0x5cc960; continue;
      case 0x5cc960:
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 5cc960: or ebx, 0xffffffff
        R.ecx = ((R.eax >>> 0)) | 0; // 5cc963: mov ecx, eax
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ebx >>> 0)); // 5cc965: mov dword ptr [esp + 0x58], ebx
        R.m.w32(((0xb67a50) | 0) >>> 0, (R.eax >>> 0)); // 5cc969: mov dword ptr [0xb67a50], eax
        R.call(0x6b4360, { n: 0, thisEcx: true, calleeClean: false }); // 5cc96e: call 0x6b4360
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5cc973: mov ecx, dword ptr [0xae2a58]
        R.call(0x5aaf00, { n: 0, thisEcx: true, calleeClean: false }); // 5cc979: call 0x5aaf00
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 5cc97e: mov ecx, dword ptr [0xdd7f00]
        R.push(0xae2c90); // 5cc984: push 0xae2c90
        R.call(0x86dda0, { n: 1, thisEcx: true, calleeClean: true }); // 5cc989: call 0x86dda0
        R.eax = (R.m.u32(((0xadadf8) | 0) >>> 0)) | 0; // 5cc98e: mov eax, dword ptr [0xadadf8]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5cc993: xor esi, esi
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5cc995: cmp eax, ebp
        if (R.cLE) { pc = 0x5cc9bb; continue; } // 5cc997: jle 0x5cc9bb
        pc = 0x5cc999; continue;
      case 0x5cc999:
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5cc999: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 5cc99f: mov ecx, dword ptr [edx + esi*4]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 5cc9a2: cmp ecx, ebp
        if (R.zf) { pc = 0x5cc9b1; continue; } // 5cc9a4: je 0x5cc9b1
        pc = 0x5cc9a6; continue;
      case 0x5cc9a6:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5cc9a6: mov eax, dword ptr [ecx]
        R.push((R.ebp >>> 0)); // 5cc9a8: push ebp
        R.push(0xae2c90); // 5cc9a9: push 0xae2c90
        R.callInd(R.m.u32(((R.eax + 0x14) | 0) >>> 0)); // 5cc9ae: call dword ptr [eax + 0x14]
        pc = 0x5cc9b1; continue;
      case 0x5cc9b1:
        R.eax = (R.m.u32(((0xadadf8) | 0) >>> 0)) | 0; // 5cc9b1: mov eax, dword ptr [0xadadf8]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5cc9b6: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5cc9b7: cmp esi, eax
        if (R.cL) { pc = 0x5cc999; continue; } // 5cc9b9: jl 0x5cc999
        pc = 0x5cc9bb; continue;
      case 0x5cc9bb:
        R.esi = (R.m.u32(((0xb67a50) | 0) >>> 0)) | 0; // 5cc9bb: mov esi, dword ptr [0xb67a50]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 5cc9c1: cmp esi, ebp
        if (R.zf) { pc = 0x5cc9d5; continue; } // 5cc9c3: je 0x5cc9d5
        pc = 0x5cc9c5; continue;
      case 0x5cc9c5:
        R.ecx = ((R.esi >>> 0)) | 0; // 5cc9c5: mov ecx, esi
        R.call(0x6b4190, { n: 0, thisEcx: true, calleeClean: false }); // 5cc9c7: call 0x6b4190
        R.push((R.esi >>> 0)); // 5cc9cc: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5cc9cd: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cc9d2: add esp, 4
        pc = 0x5cc9d5; continue;
      case 0x5cc9d5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0xae2c88) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cc9d5: mov cl, byte ptr [0xae2c88]
        R.push(0x1); // 5cc9db: push 1
        R.push((R.ecx >>> 0)); // 5cc9dd: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5cc9de: mov ecx, dword ptr [0xae1050]
        R.push(0xae2c90); // 5cc9e4: push 0xae2c90
        R.m.w32(((0xb67a50) | 0) >>> 0, (R.ebp >>> 0)); // 5cc9e9: mov dword ptr [0xb67a50], ebp
        R.call(0x4c7ac0, { n: 3, thisEcx: true, calleeClean: true }); // 5cc9ef: call 0x4c7ac0
        R.sub(R.m.u8(((0xae2c88) | 0) >>> 0), 0x2, 8); // 5cc9f4: cmp byte ptr [0xae2c88], 2
        if (!R.zf) { pc = 0x5ccb42; continue; } // 5cc9fb: jne 0x5ccb42
        pc = 0x5cca01; continue;
      case 0x5cca01:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5cca01: mov eax, dword ptr [0xae2364]
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5cca06: mov esi, dword ptr [0xae23bc]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5cca0c: xor edi, edi
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5cca0e: cmp eax, ebp
        if (R.cLE) { pc = 0x5cca35; continue; } // 5cca10: jle 0x5cca35
        pc = 0x5cca12; continue;
      case 0x5cca12:
        R.push(0xae2c90); // 5cca12: push 0xae2c90
        R.push((R.esi >>> 0)); // 5cca17: push esi
        R.call(0x53ab90, { n: 2, thisEcx: false, calleeClean: false }); // 5cca18: call 0x53ab90
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5cca1d: movsx dx, al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cca21: add esp, 8
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5cca24: mov word ptr [esi + 0x18], dx
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5cca28: mov eax, dword ptr [0xae2364]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5cca2d: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x6e, 32)) | 0; // 5cca2e: add esi, 0x6e
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5cca31: cmp edi, eax
        if (R.cL) { pc = 0x5cca12; continue; } // 5cca33: jl 0x5cca12
        pc = 0x5cca35; continue;
      case 0x5cca35:
        R.ecx = (R.m.u32(((0xde2f74) | 0) >>> 0)) | 0; // 5cca35: mov ecx, dword ptr [0xde2f74]
        R.call(0x922ee0, { n: 0, thisEcx: true, calleeClean: false }); // 5cca3b: call 0x922ee0
        R.push(0x9cd244); // 5cca40: push 0x9cd244
        R.push(0xde1f64); // 5cca45: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5cca4a: call 0x66f4e0
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5cca4f: mov eax, dword ptr [esp + 0x20]
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cca53: mov esi, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cca57: add esp, 8
        R.ecx = (0xb74450) | 0; // 5cca5a: mov ecx, 0xb74450
        R.push((R.ebx >>> 0)); // 5cca5f: push ebx
        R.push((R.eax >>> 0)); // 5cca60: push eax
        R.push((R.esi >>> 0)); // 5cca61: push esi
        R.push(0xde1f64); // 5cca62: push 0xde1f64
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 5cca67: call 0x802f80
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 5cca6c: mov ecx, dword ptr [0xae28f0]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5cca72: inc esi
        R.push(0xae2c90); // 5cca73: push 0xae2c90
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5cca78: mov dword ptr [esp + 0x18], esi
        R.call(0x556240, { n: 1, thisEcx: true, calleeClean: true }); // 5cca7c: call 0x556240
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5cca81: mov ecx, dword ptr [0xb63d28]
        R.call(0x62b7b0, { n: 0, thisEcx: true, calleeClean: false }); // 5cca87: call 0x62b7b0
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 5cca8c: mov ecx, dword ptr [0xde1f58]
        R.push(0x1); // 5cca92: push 1
        R.call(0x9035a0, { n: 1, thisEcx: true, calleeClean: true }); // 5cca94: call 0x9035a0
        R.ecx = (R.m.u32(((0xad9c60) | 0) >>> 0)) | 0; // 5cca99: mov ecx, dword ptr [0xad9c60]
        R.push(0xae2c90); // 5cca9f: push 0xae2c90
        R.call(0x413540, { n: 1, thisEcx: true, calleeClean: true }); // 5ccaa4: call 0x413540
        R.eax = (R.m.u32(((0xadadf8) | 0) >>> 0)) | 0; // 5ccaa9: mov eax, dword ptr [0xadadf8]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5ccaae: xor esi, esi
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5ccab0: cmp eax, ebp
        if (R.cLE) { pc = 0x5ccad7; continue; } // 5ccab2: jle 0x5ccad7
        pc = 0x5ccab4; continue;
      case 0x5ccab4:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5ccab4: mov ecx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.ecx + R.esi * 4) | 0) >>> 0)) | 0; // 5ccaba: mov ecx, dword ptr [ecx + esi*4]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 5ccabd: cmp ecx, ebp
        if (R.zf) { pc = 0x5ccacd; continue; } // 5ccabf: je 0x5ccacd
        pc = 0x5ccac1; continue;
      case 0x5ccac1:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5ccac1: mov edx, dword ptr [ecx]
        R.push(0x1); // 5ccac3: push 1
        R.push(0xae2c90); // 5ccac5: push 0xae2c90
        R.callInd(R.m.u32(((R.edx + 0x14) | 0) >>> 0)); // 5ccaca: call dword ptr [edx + 0x14]
        pc = 0x5ccacd; continue;
      case 0x5ccacd:
        R.eax = (R.m.u32(((0xadadf8) | 0) >>> 0)) | 0; // 5ccacd: mov eax, dword ptr [0xadadf8]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5ccad2: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5ccad3: cmp esi, eax
        if (R.cL) { pc = 0x5ccab4; continue; } // 5ccad5: jl 0x5ccab4
        pc = 0x5ccad7; continue;
      case 0x5ccad7:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5ccad7: mov ecx, dword ptr [0xae2a58]
        R.call(0x5aaf00, { n: 0, thisEcx: true, calleeClean: false }); // 5ccadd: call 0x5aaf00
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 5ccae2: mov ecx, dword ptr [0xb5e134]
        R.push(0xae2c90); // 5ccae8: push 0xae2c90
        R.call(0x5fa850, { n: 1, thisEcx: true, calleeClean: true }); // 5ccaed: call 0x5fa850
        R.call(0x5d5ae0, { n: 0, thisEcx: false, calleeClean: false }); // 5ccaf2: call 0x5d5ae0
        R.call(0x5d5f20, { n: 0, thisEcx: false, calleeClean: false }); // 5ccaf7: call 0x5d5f20
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 5ccafc: mov ecx, dword ptr [0xb74318]
        R.push(0xae2c90); // 5ccb02: push 0xae2c90
        R.call(0x76b100, { n: 1, thisEcx: true, calleeClean: true }); // 5ccb07: call 0x76b100
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 5ccb0c: mov ecx, dword ptr [0xae2a38]
        R.push(0xae2c90); // 5ccb12: push 0xae2c90
        R.call(0x59b9c0, { n: 1, thisEcx: true, calleeClean: true }); // 5ccb17: call 0x59b9c0
        R.ecx = (R.m.u32(((0xb74340) | 0) >>> 0)) | 0; // 5ccb1c: mov ecx, dword ptr [0xb74340]
        R.call(0x79bf40, { n: 0, thisEcx: true, calleeClean: false }); // 5ccb22: call 0x79bf40
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 5ccb27: mov ecx, dword ptr [0xb67a44]
        R.call(0x68f9c0, { n: 0, thisEcx: true, calleeClean: false }); // 5ccb2d: call 0x68f9c0
        R.ecx = (R.m.u32(((0xdd7ef4) | 0) >>> 0)) | 0; // 5ccb32: mov ecx, dword ptr [0xdd7ef4]
        R.push(0xae2c90); // 5ccb38: push 0xae2c90
        R.call(0x85b820, { n: 1, thisEcx: true, calleeClean: true }); // 5ccb3d: call 0x85b820
        pc = 0x5ccb42; continue;
      case 0x5ccb42:
        R.ecx = (R.m.u32(((0xad9dac) | 0) >>> 0)) | 0; // 5ccb42: mov ecx, dword ptr [0xad9dac]
        R.call(0x448e30, { n: 0, thisEcx: true, calleeClean: false }); // 5ccb48: call 0x448e30
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xae2c88) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ccb4d: mov al, byte ptr [0xae2c88]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ccb52: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5ccb54: cmp al, 2
        R.m.w8(((0xae2c88) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ccb56: mov byte ptr [0xae2c88], al
        if (R.cBE) { pc = 0x5ccc3c; continue; } // 5ccb5b: jbe 0x5ccc3c
        pc = 0x5ccb61; continue;
      case 0x5ccb61:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 5ccb61: lea eax, [esp + 0x38]
        R.push(0x1); // 5ccb65: push 1
        R.push((R.eax >>> 0)); // 5ccb67: push eax
        R.ecx = (0xae2c90) | 0; // 5ccb68: mov ecx, 0xae2c90
        R.m.w8(((0xae2c88) | 0) >>> 0, 0x0); // 5ccb6d: mov byte ptr [0xae2c88], 0
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5ccb74: call 0x54c5b0
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 5ccb79: lea ecx, [esp + 0x40]
        R.push((R.eax >>> 0)); // 5ccb7d: push eax
        R.push((R.ecx >>> 0)); // 5ccb7e: push ecx
        R.ecx = (0xae2c90) | 0; // 5ccb7f: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, 0x1); // 5ccb84: mov dword ptr [esp + 0x60], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5ccb8c: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9b5980) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ccb91: mov al, byte ptr [0x9b5980]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ebx >>> 0)); // 5ccb96: mov dword ptr [esp + 0x58], ebx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5ccb9a: test al, al
        if (R.zf) { pc = 0x5ccc3c; continue; } // 5ccb9c: je 0x5ccc3c
        pc = 0x5ccba2; continue;
      case 0x5ccba2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((0xae233c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ccba2: mov bl, byte ptr [0xae233c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5ccba8: test bl, bl
        if (!R.zf) { pc = 0x5ccc3c; continue; } // 5ccbaa: jne 0x5ccc3c
        pc = 0x5ccbb0; continue;
      case 0x5ccbb0:
        R.eax = (R.m.u32(((0xae2330) | 0) >>> 0)) | 0; // 5ccbb0: mov eax, dword ptr [0xae2330]
        R.edx = (R.m.u32(((0xae2334) | 0) >>> 0)) | 0; // 5ccbb5: mov edx, dword ptr [0xae2334]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5ccbbb: mov dword ptr [esp + 0x28], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ccbbf: mov cx, word ptr [esp + 0x2a]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 5ccbc4: mov dword ptr [esp + 0x2c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ccbc8: mov dx, word ptr [0xae2c92]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5ccbcf: cmp cx, dx
        if (R.cf) { pc = 0x5ccbe8; continue; } // 5ccbd2: jb 0x5ccbe8
        pc = 0x5ccbd4; continue;
      case 0x5ccbd4:
        if (!R.cBE) { pc = 0x5ccbfa; continue; } // 5ccbd4: ja 0x5ccbfa
        pc = 0x5ccbd6; continue;
      case 0x5ccbd6:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5ccbd6: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 5ccbd8: cmp ax, word ptr [0xae2c90]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5ccbdf: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 5ccbe2: mov eax, ecx
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5ccbe4: cmp eax, ebp
        if (R.zf) { pc = 0x5ccbfa; continue; } // 5ccbe6: je 0x5ccbfa
        pc = 0x5ccbe8; continue;
      case 0x5ccbe8:
        R.m.w8(((0xae233c) | 0) >>> 0, 0x1); // 5ccbe8: mov byte ptr [0xae233c], 1
        R.m.w8(((0xa83608) | 0) >>> 0, 0x5); // 5ccbef: mov byte ptr [0xa83608], 5
        R.push(0x1); // 5ccbf6: push 1
        pc = 0x5ccc34; continue; // 5ccbf8: jmp 0x5ccc34
      case 0x5ccbfa:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5ccbfa: test bl, bl
        if (!R.zf) { pc = 0x5ccc3c; continue; } // 5ccbfc: jne 0x5ccc3c
        pc = 0x5ccbfe; continue;
      case 0x5ccbfe:
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 5ccbfe: lea edx, [esp + 0x48]
        R.push(0x19); // 5ccc02: push 0x19
        R.push((R.edx >>> 0)); // 5ccc04: push edx
        R.ecx = (0xae2330) | 0; // 5ccc05: mov ecx, 0xae2330
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5ccc0a: call 0x54c8e0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5ccc0f: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5ccc11: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 5ccc14: mov dword ptr [esp + 0x30], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ccc18: mov dx, word ptr [esp + 0x32]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((0xae2c92) | 0) >>> 0), 16); // 5ccc1d: cmp dx, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5ccc24: mov dword ptr [esp + 0x34], eax
        if (!R.zf) { pc = 0x5ccc3c; continue; } // 5ccc28: jne 0x5ccc3c
        pc = 0x5ccc2a; continue;
      case 0x5ccc2a:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 5ccc2a: cmp cx, word ptr [0xae2c90]
        if (!R.zf) { pc = 0x5ccc3c; continue; } // 5ccc31: jne 0x5ccc3c
        pc = 0x5ccc33; continue;
      case 0x5ccc33:
        R.push((R.ebp >>> 0)); // 5ccc33: push ebp
        pc = 0x5ccc34; continue;
      case 0x5ccc34:
        R.call(0x58a890, { n: 1, thisEcx: false, calleeClean: false }); // 5ccc34: call 0x58a890
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ccc39: add esp, 4
        pc = 0x5ccc3c; continue;
      case 0x5ccc3c:
        R.call(0x68d520, { n: 0, thisEcx: false, calleeClean: false }); // 5ccc3c: call 0x68d520
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ccc41: mov cx, word ptr [0xae2c92]
        pc = 0x5cc8dc; continue; // 5ccc48: jmp 0x5cc8dc
      case 0x5ccc4d:
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 5ccc4d: lea eax, [esp + 0x30]
        R.push(0x1); // 5ccc51: push 1
        R.push((R.eax >>> 0)); // 5ccc53: push eax
        R.ecx = (0xae2c90) | 0; // 5ccc54: mov ecx, 0xae2c90
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5ccc59: call 0x54c8e0
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5ccc5e: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 5ccc62: push eax
        R.push((R.ecx >>> 0)); // 5ccc63: push ecx
        R.ecx = (0xae2c78) | 0; // 5ccc64: mov ecx, 0xae2c78
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, 0x2); // 5ccc69: mov dword ptr [esp + 0x60], 2
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5ccc71: call 0x417c10
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5ccc76: mov edx, dword ptr [0xde1f54]
        R.m.w8(((0xae2cfc) | 0) >>> 0, 0x2); // 5ccc7c: mov byte ptr [0xae2cfc], 2
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, 0xffffffff); // 5ccc83: mov dword ptr [esp + 0x58], 0xffffffff
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 5ccc8b: mov ecx, dword ptr [edx + 0x856]
        R.call(0x83a1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ccc91: call 0x83a1b0
        R.push((R.ebp >>> 0)); // 5ccc96: push ebp
        R.push(0x203b); // 5ccc97: push 0x203b
        R.call(0x7a30c0, { n: 2, thisEcx: false, calleeClean: false }); // 5ccc9c: call 0x7a30c0
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5ccca1: mov ecx, dword ptr [0xb63d28]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ccca7: add esp, 8
        R.call(0x62a920, { n: 19, thisEcx: true, calleeClean: false }); // 5cccaa: call 0x62a920
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 5cccaf: mov ecx, dword ptr [esp + 0x50]
        R.edi = (R.pop()) | 0; // 5cccb3: pop edi
        R.esi = (R.pop()) | 0; // 5cccb4: pop esi
        R.ebp = (R.pop()) | 0; // 5cccb5: pop ebp
        R.ebx = (R.pop()) | 0; // 5cccb6: pop ebx
        /* fs */ // 5cccb7: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x4c, 32)) | 0; // 5cccbe: add esp, 0x4c
        return R.ret(0); // 5cccc1: ret 
      default: throw new Error(`f_5cc850: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
