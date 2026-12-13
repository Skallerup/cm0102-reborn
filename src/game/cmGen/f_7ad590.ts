// 0x7ad590 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53c590=3, 5e8290=9, 68d1b0=0t, 8ce990=4tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ad590(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ad590;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7ad590:
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 7ad590: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 7ad596: push ebx
        R.push((R.ebp >>> 0)); // 7ad597: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7ad598: mov ebp, dword ptr [esp + 0x224]
        R.push((R.esi >>> 0)); // 7ad59f: push esi
        R.push((R.edi >>> 0)); // 7ad5a0: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 7ad5a1: mov edi, ecx
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 7ad5a3: mov eax, dword ptr [ebp + 0x1a]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7ad5a6: xor ebx, ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 7ad5a8: mov dword ptr [esp + 0x20], edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xffff9e58); // 7ad5ac: mov dword ptr [esp + 0x1c], 0xffff9e58
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7ad5b4: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf510) | 0) >>> 0)) | 0; // 7ad5b6: mov eax, dword ptr [0x9cf510]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7ad5bb: cmp esi, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 7ad5bd: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 7ad5c1: mov dword ptr [esp + 0x10], esi
        if (R.zf) { pc = 0x7ad5e6; continue; } // 7ad5c5: je 0x7ad5e6
        pc = 0x7ad5c7; continue;
      case 0x7ad5c7:
        R.sub((R.esi >>> 0), R.m.u32(((0x9cf2dc) | 0) >>> 0), 32); // 7ad5c7: cmp esi, dword ptr [0x9cf2dc]
        if (R.zf) { pc = 0x7ad5e6; continue; } // 7ad5cd: je 0x7ad5e6
        pc = 0x7ad5cf; continue;
      case 0x7ad5cf:
        R.sub((R.esi >>> 0), R.m.u32(((0x9cf3e4) | 0) >>> 0), 32); // 7ad5cf: cmp esi, dword ptr [0x9cf3e4]
        if (!R.zf) { pc = 0x7ad5f2; continue; } // 7ad5d5: jne 0x7ad5f2
        pc = 0x7ad5d7; continue;
      case 0x7ad5d7:
        R.push(0x5); // 7ad5d7: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ad5d9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ad5de: add esp, 4
        R.sub((R.eax >>> 0), 0x2, 32); // 7ad5e1: cmp eax, 2
        if (!R.cL) { pc = 0x7ad5f2; continue; } // 7ad5e4: jge 0x7ad5f2
        pc = 0x7ad5e6; continue;
      case 0x7ad5e6:
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 7ad5e6: mov ecx, dword ptr [0x9cf2e4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7ad5ec: mov dword ptr [esp + 0x10], ecx
        R.esi = ((R.ecx >>> 0)) | 0; // 7ad5f0: mov esi, ecx
        pc = 0x7ad5f2; continue;
      case 0x7ad5f2:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7ad5f2: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 7ad5f4: mov eax, dword ptr [edx + esi*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7ad5f7: cmp eax, ebx
        if (R.zf) { pc = 0x7ad7a6; continue; } // 7ad5f9: je 0x7ad7a6
        pc = 0x7ad5ff; continue;
      case 0x7ad5ff:
        R.sub(R.m.u16(((R.eax) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 7ad5ff: cmp word ptr [eax], bx
        if (R.zf) { pc = 0x7ad7a6; continue; } // 7ad602: je 0x7ad7a6
        pc = 0x7ad608; continue;
      case 0x7ad608:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 7ad608: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 7ad60b: mov dword ptr [esp + 0x14], ebx
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 7ad60f: mov dword ptr [eax + 0xa], ecx
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7ad612: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 7ad614: mov ecx, dword ptr [edx + esi*4]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 7ad617: cmp word ptr [ecx], bx
        if (R.cLE) { pc = 0x7ad732; continue; } // 7ad61a: jle 0x7ad732
        pc = 0x7ad620; continue;
      case 0x7ad620:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7ad620: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad625: test eax, eax
        if (R.zf) { pc = 0x7ad743; continue; } // 7ad627: je 0x7ad743
        pc = 0x7ad62d; continue;
      case 0x7ad62d:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7ad62d: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7ad62f: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7ad635: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7ad637: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7ad63a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7ad63d: add ecx, eax
        R.eax = (R.m.u32(((R.ebp + 0x1e) | 0) >>> 0)) | 0; // 7ad63f: mov eax, dword ptr [ebp + 0x1e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad642: test eax, eax
        R.ebx = (((R.edx + R.ecx * 4) | 0)) | 0; // 7ad644: lea ebx, [edx + ecx*4]
        if (R.zf) { pc = 0x7ad685; continue; } // 7ad647: je 0x7ad685
        pc = 0x7ad649; continue;
      case 0x7ad649:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7ad649: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf424) | 0) >>> 0)) | 0; // 7ad64b: mov ecx, dword ptr [0x9cf424]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7ad651: cmp eax, ecx
        if (!R.zf) { pc = 0x7ad685; continue; } // 7ad653: jne 0x7ad685
        pc = 0x7ad655; continue;
      case 0x7ad655:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7ad655: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0x9d0120) | 0) >>> 0)) | 0; // 7ad657: mov ecx, dword ptr [0x9d0120]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7ad65d: cmp eax, ecx
        if (R.zf) { pc = 0x7ad685; continue; } // 7ad65f: je 0x7ad685
        pc = 0x7ad661; continue;
      case 0x7ad661:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0134) | 0) >>> 0), 32); // 7ad661: cmp eax, dword ptr [0x9d0134]
        if (R.zf) { pc = 0x7ad685; continue; } // 7ad667: je 0x7ad685
        pc = 0x7ad669; continue;
      case 0x7ad669:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0128) | 0) >>> 0), 32); // 7ad669: cmp eax, dword ptr [0x9d0128]
        if (R.zf) { pc = 0x7ad685; continue; } // 7ad66f: je 0x7ad685
        pc = 0x7ad671; continue;
      case 0x7ad671:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01a0) | 0) >>> 0), 32); // 7ad671: cmp eax, dword ptr [0x9d01a0]
        if (R.zf) { pc = 0x7ad685; continue; } // 7ad677: je 0x7ad685
        pc = 0x7ad679; continue;
      case 0x7ad679:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0124) | 0) >>> 0), 32); // 7ad679: cmp eax, dword ptr [0x9d0124]
        if (!R.zf) { pc = 0x7ad717; continue; } // 7ad67f: jne 0x7ad717
        pc = 0x7ad685; continue;
      case 0x7ad685:
        R.ecx = (((R.esp + 0x26) | 0)) | 0; // 7ad685: lea ecx, [esp + 0x26]
        R.push(0x0); // 7ad689: push 0
        R.push((R.ecx >>> 0)); // 7ad68b: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7ad68c: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 7ad692: push ebx
        R.push((R.ebp >>> 0)); // 7ad693: push ebp
        R.call(0x8ce990, { n: 4, thisEcx: true, calleeClean: true }); // 7ad694: call 0x8ce990
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad699: test eax, eax
        if (R.zf) { pc = 0x7ad717; continue; } // 7ad69b: je 0x7ad717
        pc = 0x7ad69d; continue;
      case 0x7ad69d:
        R.push(0x0); // 7ad69d: push 0
        R.push(0x0); // 7ad69f: push 0
        R.push((R.ebx >>> 0)); // 7ad6a1: push ebx
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 7ad6a2: call 0x53c590
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7ad6a7: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 7ad6aa: cmp al, 0x32
        if (!R.cL) { pc = 0x7ad717; continue; } // 7ad6ac: jge 0x7ad717
        pc = 0x7ad6ae; continue;
      case 0x7ad6ae:
        R.esi = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 7ad6ae: mov esi, dword ptr [ebp + 0x61]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ad6b1: mov cx, word ptr [ebx + 0x80]
        R.edi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ad6b8: movsx edi, cx
        R.eax = (((R.m.u16(((R.esi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ad6bb: movsx eax, word ptr [esi + 0xb]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 7ad6bf: sub eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 7ad6c1: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7ad6c2: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7ad6c4: sub eax, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7ad6c6: sub ecx, eax
        R.eax = (((R.m.u16(((R.esi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ad6c8: movsx eax, word ptr [esi + 7]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7ad6cc: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7ad6cf: lea eax, [eax + edx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 7ad6d2: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 7ad6d4: sub eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 7ad6d6: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7ad6d7: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7ad6d9: sub eax, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7ad6db: sub ecx, eax
        R.eax = (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ad6dd: movsx eax, word ptr [esi + 5]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7ad6e1: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7ad6e4: lea eax, [eax + edx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 7ad6e7: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 7ad6e9: sub eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 7ad6eb: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7ad6ec: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7ad6ee: sub eax, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7ad6f0: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), 0x1388, 32)) | 0; // 7ad6f2: add ecx, 0x1388
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ad6f8: movsx eax, cx
        R.push((R.eax >>> 0)); // 7ad6fb: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ad6fc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ad701: add esp, 4
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 7ad704: cmp ax, word ptr [esp + 0x1c]
        if (R.cLE) { pc = 0x7ad713; continue; } // 7ad709: jle 0x7ad713
        pc = 0x7ad70b; continue;
      case 0x7ad70b:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 7ad70b: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7ad70f: mov dword ptr [esp + 0x1c], eax
        pc = 0x7ad713; continue;
      case 0x7ad713:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7ad713: mov esi, dword ptr [esp + 0x10]
        pc = 0x7ad717; continue;
      case 0x7ad717:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7ad717: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7ad71b: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7ad71f: inc eax
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7ad720: mov edx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7ad722: mov dword ptr [esp + 0x14], eax
        R.ecx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 7ad726: mov ecx, dword ptr [edx + esi*4]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ecx) | 0) >>> 0), 16); // 7ad729: cmp ax, word ptr [ecx]
        if (R.cL) { pc = 0x7ad620; continue; } // 7ad72c: jl 0x7ad620
        pc = 0x7ad732; continue;
      case 0x7ad732:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7ad732: mov eax, dword ptr [esp + 0x18]
        R.edi = (R.pop()) | 0; // 7ad736: pop edi
        R.esi = (R.pop()) | 0; // 7ad737: pop esi
        R.ebp = (R.pop()) | 0; // 7ad738: pop ebp
        R.ebx = (R.pop()) | 0; // 7ad739: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 7ad73a: add esp, 0x218
        return R.ret(1); // 7ad740: ret 4
      case 0x7ad743:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 7ad743: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 7ad747: lea ecx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 7ad74e: push eax
        R.push((R.ecx >>> 0)); // 7ad74f: push ecx
        R.push(0x0); // 7ad750: push 0
        R.push(0x0); // 7ad752: push 0
        R.push(0xa6bf9c); // 7ad754: push 0xa6bf9c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7ad759: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7ad75e: add esp, 0x14
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 7ad761: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 7ad765: lea eax, [esp + 0x128]
        R.push(0x19e9); // 7ad76c: push 0x19e9
        R.push((R.edx >>> 0)); // 7ad771: push edx
        R.push((R.eax >>> 0)); // 7ad772: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7ad773: call 0x90d130
        R.push((R.eax >>> 0)); // 7ad778: push eax
        R.push(0x9870e8); // 7ad779: push 0x9870e8
        R.push(0xae24d0); // 7ad77e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7ad783: call 0x944c9f
        R.push(0x0); // 7ad788: push 0
        R.push(0xae24d0); // 7ad78a: push 0xae24d0
        R.push(0x9870e0); // 7ad78f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7ad794: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7ad799: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7ad79c: mov dword ptr [0xb67a34], 0
        pc = 0x7ad7a6; continue;
      case 0x7ad7a6:
        R.edi = (R.pop()) | 0; // 7ad7a6: pop edi
        R.esi = (R.pop()) | 0; // 7ad7a7: pop esi
        R.ebp = (R.pop()) | 0; // 7ad7a8: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7ad7a9: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7ad7ab: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 7ad7ac: add esp, 0x218
        return R.ret(1); // 7ad7b2: ret 4
      default: throw new Error(`f_7ad590: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
