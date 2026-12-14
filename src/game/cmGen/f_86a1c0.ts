// 0x86a1c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cda70=7tc, 4cf5f0=2tc, 53d980=3, 544710=3, 54a110=0t, 54cdb0=2tc, 58e340=3tc, 5e8290=9, 849ce0=4tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86a1c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86a1c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86a1c0:
        R.push(0xffffffff); // 86a1c0: push -1
        R.push(0x962c06); // 86a1c2: push 0x962c06
        R.eax = (0) | 0; // 86a1c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 86a1cd: push eax
        /* fs */ // 86a1ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x480, 32)) | 0; // 86a1d5: sub esp, 0x480
        R.push((R.ebx >>> 0)); // 86a1db: push ebx
        R.push((R.ebp >>> 0)); // 86a1dc: push ebp
        R.push((R.esi >>> 0)); // 86a1dd: push esi
        R.push((R.edi >>> 0)); // 86a1de: push edi
        R.edi = (R.m.u32(((R.esp + 0x4a0) | 0) >>> 0)) | 0; // 86a1df: mov edi, dword ptr [esp + 0x4a0]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 86a1e6: xor ebp, ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 86a1e8: mov ebx, ecx
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 86a1ea: cmp edi, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 86a1ec: mov dword ptr [esp + 0x20], ebx
        if (R.zf) { pc = 0x86a765; continue; } // 86a1f0: je 0x86a765
        pc = 0x86a1f6; continue;
      case 0x86a1f6:
        R.esi = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 86a1f6: mov esi, dword ptr [esp + 0x4a4]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 86a1fd: cmp esi, ebp
        if (R.zf) { pc = 0x86a765; continue; } // 86a1ff: je 0x86a765
        pc = 0x86a205; continue;
      case 0x86a205:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86a205: lea ecx, [esp + 0x24]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86a209: call 0x54a110
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 86a20e: lea eax, [esp + 0x10]
        R.push(0xae2c90); // 86a212: push 0xae2c90
        R.push((R.eax >>> 0)); // 86a217: push eax
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 86a218: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x4a0) | 0) >>> 0, (R.ebp >>> 0)); // 86a21c: mov dword ptr [esp + 0x4a0], ebp
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86a223: call 0x417c10
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86a228: mov edx, dword ptr [esi]
        R.m.w16(((R.edi + 0x80) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0xfe0c, 16)); // 86a22a: add word ptr [edi + 0x80], 0xfe0c
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86a233: mov ax, word ptr [edi + 0x80]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86a23a: mov ecx, dword ptr [edi]
        R.sub(((R.eax >>> 0) & 0xffff), 0x2ee, 16); // 86a23c: cmp ax, 0x2ee
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x9); // 86a240: mov byte ptr [esp + 0x30], 9
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 86a245: mov dword ptr [esp + 0x2c], ecx
        R.m.w32(((R.esp + 0x31) | 0) >>> 0, (R.edx >>> 0)); // 86a249: mov dword ptr [esp + 0x31], edx
        if (!R.cL) { pc = 0x86a258; continue; } // 86a24d: jge 0x86a258
        pc = 0x86a24f; continue;
      case 0x86a24f:
        R.m.w16(((R.edi + 0x80) | 0) >>> 0, 0x2ee); // 86a24f: mov word ptr [edi + 0x80], 0x2ee
        pc = 0x86a258; continue;
      case 0x86a258:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 86a258: mov eax, dword ptr [edi + 0xcf]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86a25e: cmp eax, ebp
        if (R.zf) { pc = 0x86a3e2; continue; } // 86a260: je 0x86a3e2
        pc = 0x86a266; continue;
      case 0x86a266:
        R.sub(R.m.u32(((R.eax + 0x69) | 0) >>> 0), (R.ebp >>> 0), 32); // 86a266: cmp dword ptr [eax + 0x69], ebp
        if (R.zf) { pc = 0x86a353; continue; } // 86a269: je 0x86a353
        pc = 0x86a26f; continue;
      case 0x86a26f:
        R.ecx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 86a26f: mov ecx, dword ptr [edi + 0x53]
        R.push(0x1); // 86a272: push 1
        R.push((R.ecx >>> 0)); // 86a274: push ecx
        R.push((R.eax >>> 0)); // 86a275: push eax
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 86a276: call 0x53d980
        R.edx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 86a27b: mov edx, dword ptr [edi + 0xcf]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 86a281: add esp, 0xc
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 86a284: neg eax
        R.ecx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 86a286: mov ecx, dword ptr [edx + 0x69]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86a289: mov dx, word ptr [esi + 0x69]
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 86a28d: sbb eax, eax
        { const p = BigInt(((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(-16); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = ((R.edx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 86a28f: imul dx, dx, -0x10
        R.m.w16(((R.ecx + 0xa) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0xa) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 86a293: add word ptr [ecx + 0xa], dx
        R.ecx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 86a297: mov ecx, dword ptr [edi + 0xcf]
        R.eax = (R.logic((R.eax >>> 0) & 0x8, 32)) | 0; // 86a29d: and eax, 8
        R.ecx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 86a2a0: mov ecx, dword ptr [ecx + 0x69]
        R.eax = (R.add((R.eax >>> 0), 0xfffffff0, 32)) | 0; // 86a2a3: add eax, -0x10
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86a2a6: mov dx, word ptr [ecx + 0xa]
        R.sub(((R.edx >>> 0) & 0xffff), 0x1, 16); // 86a2aa: cmp dx, 1
        if (!R.cL) { pc = 0x86a2b7; continue; } // 86a2ae: jge 0x86a2b7
        pc = 0x86a2b0; continue;
      case 0x86a2b0:
        R.edx = (0x1) | 0; // 86a2b0: mov edx, 1
        pc = 0x86a2c8; continue; // 86a2b5: jmp 0x86a2c8
      case 0x86a2b7:
        R.sub(((R.edx >>> 0) & 0xffff), 0x2710, 16); // 86a2b7: cmp dx, 0x2710
        if (R.cLE) { pc = 0x86a2c5; continue; } // 86a2bc: jle 0x86a2c5
        pc = 0x86a2be; continue;
      case 0x86a2be:
        R.edx = (0x2710) | 0; // 86a2be: mov edx, 0x2710
        pc = 0x86a2c8; continue; // 86a2c3: jmp 0x86a2c8
      case 0x86a2c5:
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86a2c5: movsx edx, dx
        pc = 0x86a2c8; continue;
      case 0x86a2c8:
        R.m.w16(((R.ecx + 0xa) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 86a2c8: mov word ptr [ecx + 0xa], dx
        R.edx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 86a2cc: mov edx, dword ptr [edi + 0xcf]
        R.ecx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 86a2d2: mov ecx, dword ptr [edx + 0x69]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86a2d5: mov dx, word ptr [esi + 0x69]
        { const p = BigInt(((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(((((R.edx >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = ((R.edx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 86a2d9: imul dx, ax
        R.m.w16(((R.ecx + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x8) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 86a2dd: add word ptr [ecx + 8], dx
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 86a2e1: mov eax, dword ptr [edi + 0xcf]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 86a2e7: mov eax, dword ptr [eax + 0x69]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86a2ea: mov cx, word ptr [eax + 8]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 86a2ee: cmp cx, 1
        if (!R.cL) { pc = 0x86a2fb; continue; } // 86a2f2: jge 0x86a2fb
        pc = 0x86a2f4; continue;
      case 0x86a2f4:
        R.ecx = (0x1) | 0; // 86a2f4: mov ecx, 1
        pc = 0x86a30c; continue; // 86a2f9: jmp 0x86a30c
      case 0x86a2fb:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 86a2fb: cmp cx, 0x2710
        if (R.cLE) { pc = 0x86a309; continue; } // 86a300: jle 0x86a309
        pc = 0x86a302; continue;
      case 0x86a302:
        R.ecx = (0x2710) | 0; // 86a302: mov ecx, 0x2710
        pc = 0x86a30c; continue; // 86a307: jmp 0x86a30c
      case 0x86a309:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86a309: movsx ecx, cx
        pc = 0x86a30c; continue;
      case 0x86a30c:
        R.m.w16(((R.eax + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 86a30c: mov word ptr [eax + 8], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86a310: mov dx, word ptr [esi + 0x69]
        R.ecx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 86a314: mov ecx, dword ptr [edi + 0xcf]
        { const p = BigInt(((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(-8); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = ((R.edx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 86a31a: imul dx, dx, -8
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 86a31e: mov eax, dword ptr [ecx + 0x69]
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0xc) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 86a321: add word ptr [eax + 0xc], dx
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 86a325: mov eax, dword ptr [edi + 0xcf]
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 86a32b: mov ecx, dword ptr [eax + 0x69]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86a32e: mov ax, word ptr [ecx + 0xc]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 86a332: cmp ax, 1
        if (!R.cL) { pc = 0x86a33f; continue; } // 86a336: jge 0x86a33f
        pc = 0x86a338; continue;
      case 0x86a338:
        R.eax = (0x1) | 0; // 86a338: mov eax, 1
        pc = 0x86a34f; continue; // 86a33d: jmp 0x86a34f
      case 0x86a33f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 86a33f: cmp ax, 0x2710
        if (R.cLE) { pc = 0x86a34c; continue; } // 86a343: jle 0x86a34c
        pc = 0x86a345; continue;
      case 0x86a345:
        R.eax = (0x2710) | 0; // 86a345: mov eax, 0x2710
        pc = 0x86a34f; continue; // 86a34a: jmp 0x86a34f
      case 0x86a34c:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86a34c: movsx eax, ax
        pc = 0x86a34f; continue;
      case 0x86a34f:
        R.m.w16(((R.ecx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86a34f: mov word ptr [ecx + 0xc], ax
        pc = 0x86a353; continue;
      case 0x86a353:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 86a353: mov eax, dword ptr [edi + 0xcf]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86a359: cmp eax, ebp
        if (R.zf) { pc = 0x86a380; continue; } // 86a35b: je 0x86a380
        pc = 0x86a35d; continue;
      case 0x86a35d:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86a35d: lea ecx, [esp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86a361: test ecx, ecx
        if (R.zf) { pc = 0x86a380; continue; } // 86a363: je 0x86a380
        pc = 0x86a365; continue;
      case 0x86a365:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86a365: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 86a367: mov eax, dword ptr [ebx + 0xc]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86a36a: lea ecx, [esp + 0x24]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86a36e: lea eax, [eax + edx*8]
        R.push((R.ecx >>> 0)); // 86a371: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86a372: mov ecx, dword ptr [ebx]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86a374: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86a377: push edx
        R.push((R.eax >>> 0)); // 86a378: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86a379: call 0x58e340
        pc = 0x86a3e2; continue; // 86a37e: jmp 0x86a3e2
      case 0x86a380:
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 86a380: lea eax, [esp + 0x190]
        R.ecx = (((R.esp + 0x90) | 0)) | 0; // 86a387: lea ecx, [esp + 0x90]
        R.push((R.eax >>> 0)); // 86a38e: push eax
        R.push((R.ecx >>> 0)); // 86a38f: push ecx
        R.push((R.ebp >>> 0)); // 86a390: push ebp
        R.push((R.ebp >>> 0)); // 86a391: push ebp
        R.push(0xa83b78); // 86a392: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86a397: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86a39c: add esp, 0x14
        R.edx = (((R.esp + 0x190) | 0)) | 0; // 86a39f: lea edx, [esp + 0x190]
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 86a3a6: lea eax, [esp + 0x90]
        R.push(0x1010); // 86a3ad: push 0x1010
        R.push((R.edx >>> 0)); // 86a3b2: push edx
        R.push((R.eax >>> 0)); // 86a3b3: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86a3b4: call 0x90d130
        R.push((R.eax >>> 0)); // 86a3b9: push eax
        R.push(0x9870e8); // 86a3ba: push 0x9870e8
        R.push(0xae24d0); // 86a3bf: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86a3c4: call 0x944c9f
        R.push((R.ebp >>> 0)); // 86a3c9: push ebp
        R.push(0xae24d0); // 86a3ca: push 0xae24d0
        R.push(0x9870e0); // 86a3cf: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86a3d4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86a3d9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 86a3dc: mov dword ptr [0xb67a34], ebp
        pc = 0x86a3e2; continue;
      case 0x86a3e2:
        R.eax = (R.m.u32(((R.edi + 0xbf) | 0) >>> 0)) | 0; // 86a3e2: mov eax, dword ptr [edi + 0xbf]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86a3e8: cmp eax, ebp
        if (R.zf) { pc = 0x86a475; continue; } // 86a3ea: je 0x86a475
        pc = 0x86a3f0; continue;
      case 0x86a3f0:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86a3f0: lea ecx, [esp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86a3f4: test ecx, ecx
        if (R.zf) { pc = 0x86a413; continue; } // 86a3f6: je 0x86a413
        pc = 0x86a3f8; continue;
      case 0x86a3f8:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86a3f8: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 86a3fa: mov eax, dword ptr [ebx + 0xc]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86a3fd: lea ecx, [esp + 0x24]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86a401: lea eax, [eax + edx*8]
        R.push((R.ecx >>> 0)); // 86a404: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86a405: mov ecx, dword ptr [ebx]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86a407: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86a40a: push edx
        R.push((R.eax >>> 0)); // 86a40b: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86a40c: call 0x58e340
        pc = 0x86a475; continue; // 86a411: jmp 0x86a475
      case 0x86a413:
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 86a413: lea eax, [esp + 0x90]
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 86a41a: lea ecx, [esp + 0x190]
        R.push((R.eax >>> 0)); // 86a421: push eax
        R.push((R.ecx >>> 0)); // 86a422: push ecx
        R.push((R.ebp >>> 0)); // 86a423: push ebp
        R.push((R.ebp >>> 0)); // 86a424: push ebp
        R.push(0xa83b78); // 86a425: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86a42a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86a42f: add esp, 0x14
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 86a432: lea edx, [esp + 0x90]
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 86a439: lea eax, [esp + 0x190]
        R.push(0x1010); // 86a440: push 0x1010
        R.push((R.edx >>> 0)); // 86a445: push edx
        R.push((R.eax >>> 0)); // 86a446: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86a447: call 0x90d130
        R.push((R.eax >>> 0)); // 86a44c: push eax
        R.push(0x9870e8); // 86a44d: push 0x9870e8
        R.push(0xae24d0); // 86a452: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86a457: call 0x944c9f
        R.push((R.ebp >>> 0)); // 86a45c: push ebp
        R.push(0xae24d0); // 86a45d: push 0xae24d0
        R.push(0x9870e0); // 86a462: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86a467: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86a46c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 86a46f: mov dword ptr [0xb67a34], ebp
        pc = 0x86a475; continue;
      case 0x86a475:
        R.ecx = (((R.edi + 0xd7) | 0)) | 0; // 86a475: lea ecx, [edi + 0xd7]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x32); // 86a47b: mov dword ptr [esp + 0x1c], 0x32
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 86a483: mov dword ptr [esp + 0x18], ecx
        pc = 0x86a48b; continue; // 86a487: jmp 0x86a48b
      case 0x86a489:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 86a489: xor ebp, ebp
        pc = 0x86a48b; continue;
      case 0x86a48b:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86a48b: mov edx, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 86a48f: mov esi, dword ptr [edx]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 86a491: cmp esi, ebp
        if (R.zf) { pc = 0x86a67f; continue; } // 86a493: je 0x86a67f
        pc = 0x86a499; continue;
      case 0x86a499:
        R.sub(R.m.u32(((R.esi + 0x61) | 0) >>> 0), (R.ebp >>> 0), 32); // 86a499: cmp dword ptr [esi + 0x61], ebp
        if (R.zf) { pc = 0x86a67f; continue; } // 86a49c: je 0x86a67f
        pc = 0x86a4a2; continue;
      case 0x86a4a2:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86a4a2: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 86a4a4: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 86a4aa: cmp eax, ecx
        if (!R.cL) { pc = 0x86a67f; continue; } // 86a4ac: jge 0x86a67f
        pc = 0x86a4b2; continue;
      case 0x86a4b2:
        R.sub((R.esi >>> 0), R.m.u32(((R.edi + 0xcf) | 0) >>> 0), 32); // 86a4b2: cmp esi, dword ptr [edi + 0xcf]
        if (R.zf) { pc = 0x86a67f; continue; } // 86a4b8: je 0x86a67f
        pc = 0x86a4be; continue;
      case 0x86a4be:
        R.push(0x1); // 86a4be: push 1
        R.push(0xfffffff1); // 86a4c0: push -0xf
        R.push((R.esi >>> 0)); // 86a4c2: push esi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 86a4c3: call 0x544710
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 86a4c8: mov ecx, dword ptr [0xae1050]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 86a4ce: add esp, 0xc
        R.push((R.edi >>> 0)); // 86a4d1: push edi
        R.push((R.esi >>> 0)); // 86a4d2: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 86a4d3: call 0x4cf5f0
        R.ebp = ((R.eax >>> 0)) | 0; // 86a4d8: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 86a4da: test ebp, ebp
        if (R.zf) { pc = 0x86a67f; continue; } // 86a4dc: je 0x86a67f
        pc = 0x86a4e2; continue;
      case 0x86a4e2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86a4e2: mov cl, byte ptr [ebp + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 86a4e5: shr cl, 4
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 86a4e8: movsx eax, cl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 86a4eb: dec eax
        R.sub((R.eax >>> 0), 0x4, 32); // 86a4ec: cmp eax, 4
        if (!R.cBE) { pc = 0x86a67f; continue; } // 86a4ef: ja 0x86a67f
        pc = 0x86a4f5; continue;
      case 0x86a4f5:
        pc = [0x86a554, 0x86a554, 0x86a4fc, 0x86a4fc, 0x86a621][R.eax >>> 0]; continue; // 86a4f5: jmp dword ptr [eax*4 + 0x86a7e4]
      case 0x86a4fc:
        R.ebp = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 86a4fc: mov ebp, dword ptr [esi + 0x61]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 86a4ff: test ebp, ebp
        if (R.zf) { pc = 0x86a67f; continue; } // 86a501: je 0x86a67f
        pc = 0x86a507; continue;
      case 0x86a507:
        R.edx = (((R.m.u16(((R.ebp + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 86a507: movsx edx, word ptr [ebp + 0xb]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 86a50b: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 86a50f: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.95; // 86a513: fmul qword ptr [0x9689d0]
        R.ftol(); // 86a519: call 0x945640
        R.m.w16(((R.ebp + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86a51e: mov word ptr [ebp + 0xb], ax
        R.ebp = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 86a522: mov ebp, dword ptr [esi + 0x61]
        R.eax = (((R.m.u16(((R.ebp + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 86a525: movsx eax, word ptr [ebp + 9]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 86a529: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 86a52d: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.95; // 86a531: fmul qword ptr [0x9689d0]
        R.ftol(); // 86a537: call 0x945640
        R.m.w16(((R.ebp + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86a53c: mov word ptr [ebp + 9], ax
        R.esi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 86a540: mov esi, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u16(((R.esi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 86a543: movsx ecx, word ptr [esi + 0xd]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 86a547: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 86a54b: fild dword ptr [esp + 0x10]
        pc = 0x86a670; continue; // 86a54f: jmp 0x86a670
      case 0x86a554:
        R.ebx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 86a554: mov ebx, dword ptr [esi + 0x61]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 86a557: test ebx, ebx
        if (R.zf) { pc = 0x86a5b2; continue; } // 86a559: je 0x86a5b2
        pc = 0x86a55b; continue;
      case 0x86a55b:
        R.edx = (((R.m.u16(((R.ebx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 86a55b: movsx edx, word ptr [ebx + 0xb]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 86a55f: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 86a563: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.9; // 86a567: fmul qword ptr [0x9689d8]
        R.ftol(); // 86a56d: call 0x945640
        R.m.w16(((R.ebx + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86a572: mov word ptr [ebx + 0xb], ax
        R.ebx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 86a576: mov ebx, dword ptr [esi + 0x61]
        R.eax = (((R.m.u16(((R.ebx + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 86a579: movsx eax, word ptr [ebx + 9]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 86a57d: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 86a581: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.9; // 86a585: fmul qword ptr [0x9689d8]
        R.ftol(); // 86a58b: call 0x945640
        R.m.w16(((R.ebx + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86a590: mov word ptr [ebx + 9], ax
        R.ebx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 86a594: mov ebx, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u16(((R.ebx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 86a597: movsx ecx, word ptr [ebx + 0xd]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 86a59b: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 86a59f: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.9; // 86a5a3: fmul qword ptr [0x9689d8]
        R.ftol(); // 86a5a9: call 0x945640
        R.m.w16(((R.ebx + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86a5ae: mov word ptr [ebx + 0xd], ax
        pc = 0x86a5b2; continue;
      case 0x86a5b2:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 86a5b2: mov eax, dword ptr [0xde1f54]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86a5b7: test eax, eax
        if (R.zf) { pc = 0x86a67f; continue; } // 86a5b9: je 0x86a67f
        pc = 0x86a5bf; continue;
      case 0x86a5bf:
        R.edx = (R.m.u32(((R.ebp + 0x29) | 0) >>> 0)) | 0; // 86a5bf: mov edx, dword ptr [ebp + 0x29]
        R.eax = (R.m.u32(((R.ebp + 0x25) | 0) >>> 0)) | 0; // 86a5c2: mov eax, dword ptr [ebp + 0x25]
        R.push((R.edx >>> 0)); // 86a5c5: push edx
        R.push((R.eax >>> 0)); // 86a5c6: push eax
        R.ecx = (0xae2c90) | 0; // 86a5c7: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 86a5cc: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x12c, 32); // 86a5d1: cmp eax, 0x12c
        if (R.cLE) { pc = 0x86a67f; continue; } // 86a5d6: jle 0x86a67f
        pc = 0x86a5dc; continue;
      case 0x86a5dc:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 86a5dc: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 86a5e2: push 0
        R.push(0x0); // 86a5e4: push 0
        R.push((R.esi >>> 0)); // 86a5e6: push esi
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 86a5e7: mov ecx, dword ptr [ecx + 0x856]
        R.push((R.edi >>> 0)); // 86a5ed: push edi
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 86a5ee: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86a5f3: test eax, eax
        if (R.zf) { pc = 0x86a67f; continue; } // 86a5f5: je 0x86a67f
        pc = 0x86a5fb; continue;
      case 0x86a5fb:
        R.edx = (R.m.u32(((R.eax + 0xf) | 0) >>> 0)) | 0; // 86a5fb: mov edx, dword ptr [eax + 0xf]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86a5fe: mov eax, dword ptr [esi]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 86a600: cmp edx, eax
        if (!R.zf) { pc = 0x86a67f; continue; } // 86a602: jne 0x86a67f
        pc = 0x86a604; continue;
      case 0x86a604:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 86a604: mov ecx, dword ptr [0xae1050]
        R.push(0x1); // 86a60a: push 1
        R.push(0x3ff00000); // 86a60c: push 0x3ff00000
        R.push(0x0); // 86a611: push 0
        R.push(0xffffffff); // 86a613: push -1
        R.push(0x0); // 86a615: push 0
        R.push(0x0); // 86a617: push 0
        R.push((R.esi >>> 0)); // 86a619: push esi
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 86a61a: call 0x4cda70
        pc = 0x86a67f; continue; // 86a61f: jmp 0x86a67f
      case 0x86a621:
        R.ebp = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 86a621: mov ebp, dword ptr [esi + 0x61]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 86a624: test ebp, ebp
        if (R.zf) { pc = 0x86a67f; continue; } // 86a626: je 0x86a67f
        pc = 0x86a628; continue;
      case 0x86a628:
        R.eax = (((R.m.u16(((R.ebp + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 86a628: movsx eax, word ptr [ebp + 0xb]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 86a62c: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 86a630: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.95; // 86a634: fmul qword ptr [0x9689d0]
        R.ftol(); // 86a63a: call 0x945640
        R.m.w16(((R.ebp + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86a63f: mov word ptr [ebp + 0xb], ax
        R.ebp = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 86a643: mov ebp, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u16(((R.ebp + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 86a646: movsx ecx, word ptr [ebp + 9]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 86a64a: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 86a64e: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.95; // 86a652: fmul qword ptr [0x9689d0]
        R.ftol(); // 86a658: call 0x945640
        R.m.w16(((R.ebp + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86a65d: mov word ptr [ebp + 9], ax
        R.esi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 86a661: mov esi, dword ptr [esi + 0x61]
        R.edx = (((R.m.u16(((R.esi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 86a664: movsx edx, word ptr [esi + 0xd]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 86a668: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 86a66c: fild dword ptr [esp + 0x10]
        pc = 0x86a670; continue;
      case 0x86a670:
        R.st[0] = R.st[0] * 0.95; // 86a670: fmul qword ptr [0x9689d0]
        R.ftol(); // 86a676: call 0x945640
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86a67b: mov word ptr [esi + 0xd], ax
        pc = 0x86a67f; continue;
      case 0x86a67f:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86a67f: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 86a683: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 86a687: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 86a68a: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 86a68b: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 86a68f: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x86a489; continue; } // 86a693: jne 0x86a489
        pc = 0x86a699; continue;
      case 0x86a699:
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 86a699: lea ecx, [esp + 0x5c]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86a69d: call 0x54a110
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 86a6a2: lea eax, [esp + 0x10]
        R.push(0xae2c90); // 86a6a6: push 0xae2c90
        R.push((R.eax >>> 0)); // 86a6ab: push eax
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 86a6ac: lea ecx, [esp + 0x64]
        R.m.w8(((R.esp + 0x4a0) | 0) >>> 0, 0x1); // 86a6b0: mov byte ptr [esp + 0x4a0], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86a6b8: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 86a6bd: mov ecx, dword ptr [esp + 0x4a4]
        R.eax = (((R.esp + 0x5c) | 0)) | 0; // 86a6c4: lea eax, [esp + 0x5c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86a6c8: test eax, eax
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86a6ca: mov edx, dword ptr [ecx]
        R.m.w8(((R.esp + 0x64) | 0) >>> 0, 0x9); // 86a6cc: mov byte ptr [esp + 0x64], 9
        R.m.w32(((R.esp + 0x65) | 0) >>> 0, (R.edx >>> 0)); // 86a6d1: mov dword ptr [esp + 0x65], edx
        if (R.zf) { pc = 0x86a6fa; continue; } // 86a6d5: je 0x86a6fa
        pc = 0x86a6d7; continue;
      case 0x86a6d7:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 86a6d7: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86a6db: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 86a6dd: mov eax, dword ptr [ecx + 0x10]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 86a6e0: mov ecx, dword ptr [ecx + 4]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86a6e3: lea eax, [eax + edx*8]
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 86a6e6: lea edx, [esp + 0x5c]
        R.push((R.edx >>> 0)); // 86a6ea: push edx
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86a6eb: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86a6ee: push edx
        R.push((R.eax >>> 0)); // 86a6ef: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86a6f0: call 0x58e340
        pc = 0x86a7c7; continue; // 86a6f5: jmp 0x86a7c7
      case 0x86a6fa:
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 86a6fa: lea eax, [esp + 0x90]
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 86a701: lea ecx, [esp + 0x190]
        R.push((R.eax >>> 0)); // 86a708: push eax
        R.push((R.ecx >>> 0)); // 86a709: push ecx
        R.push(0x0); // 86a70a: push 0
        R.push(0x0); // 86a70c: push 0
        R.push(0xa83b78); // 86a70e: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86a713: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86a718: add esp, 0x14
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 86a71b: lea edx, [esp + 0x90]
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 86a722: lea eax, [esp + 0x190]
        R.push(0x102c); // 86a729: push 0x102c
        R.push((R.edx >>> 0)); // 86a72e: push edx
        R.push((R.eax >>> 0)); // 86a72f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86a730: call 0x90d130
        R.push((R.eax >>> 0)); // 86a735: push eax
        R.push(0x9870e8); // 86a736: push 0x9870e8
        R.push(0xae24d0); // 86a73b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86a740: call 0x944c9f
        R.push(0x0); // 86a745: push 0
        R.push(0xae24d0); // 86a747: push 0xae24d0
        R.push(0x9870e0); // 86a74c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86a751: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86a756: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86a759: mov dword ptr [0xb67a34], 0
        pc = 0x86a7c7; continue; // 86a763: jmp 0x86a7c7
      case 0x86a765:
        R.ecx = (((R.esp + 0x290) | 0)) | 0; // 86a765: lea ecx, [esp + 0x290]
        R.edx = (((R.esp + 0x390) | 0)) | 0; // 86a76c: lea edx, [esp + 0x390]
        R.push((R.ecx >>> 0)); // 86a773: push ecx
        R.push((R.edx >>> 0)); // 86a774: push edx
        R.push((R.ebp >>> 0)); // 86a775: push ebp
        R.push((R.ebp >>> 0)); // 86a776: push ebp
        R.push(0xa83b78); // 86a777: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86a77c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86a781: add esp, 0x14
        R.eax = (((R.esp + 0x290) | 0)) | 0; // 86a784: lea eax, [esp + 0x290]
        R.ecx = (((R.esp + 0x390) | 0)) | 0; // 86a78b: lea ecx, [esp + 0x390]
        R.push(0x476); // 86a792: push 0x476
        R.push((R.eax >>> 0)); // 86a797: push eax
        R.push((R.ecx >>> 0)); // 86a798: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86a799: call 0x90d130
        R.push((R.eax >>> 0)); // 86a79e: push eax
        R.push(0x9870e8); // 86a79f: push 0x9870e8
        R.push(0xae24d0); // 86a7a4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86a7a9: call 0x944c9f
        R.push((R.ebp >>> 0)); // 86a7ae: push ebp
        R.push(0xae24d0); // 86a7af: push 0xae24d0
        R.push(0x9870e0); // 86a7b4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86a7b9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86a7be: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 86a7c1: mov dword ptr [0xb67a34], ebp
        pc = 0x86a7c7; continue;
      case 0x86a7c7:
        R.ecx = (R.m.u32(((R.esp + 0x490) | 0) >>> 0)) | 0; // 86a7c7: mov ecx, dword ptr [esp + 0x490]
        R.edi = (R.pop()) | 0; // 86a7ce: pop edi
        R.esi = (R.pop()) | 0; // 86a7cf: pop esi
        R.ebp = (R.pop()) | 0; // 86a7d0: pop ebp
        R.ebx = (R.pop()) | 0; // 86a7d1: pop ebx
        /* fs */ // 86a7d2: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x48c, 32)) | 0; // 86a7d9: add esp, 0x48c
        return R.ret(2); // 86a7df: ret 8
      default: throw new Error(`f_86a1c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
