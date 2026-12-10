// 0x85c260 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53b900=1, 549ef0=2tc, 54a110=0t, 5c6710=1tc, 5e8290=9, 5fa730=5tc, 85c800=7tc, 85de20=2tc, 90d130=0, 944c9f=0, 944cff=5t, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85c260(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85c260;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x85c260:
        R.push(0xffffffff); // 85c260: push -1
        R.push(0x9629d1); // 85c262: push 0x9629d1
        R.eax = (0) | 0; // 85c267: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 85c26d: push eax
        /* fs */ // 85c26e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x228, 32)) | 0; // 85c275: sub esp, 0x228
        R.push((R.ebx >>> 0)); // 85c27b: push ebx
        R.push((R.ebp >>> 0)); // 85c27c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 85c27d: mov ebp, ecx
        R.push((R.esi >>> 0)); // 85c27f: push esi
        R.push((R.edi >>> 0)); // 85c280: push edi
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 85c281: lea ecx, [esp + 0x10]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 85c285: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 85c28a: mov esi, dword ptr [esp + 0x24c]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 85c291: xor edi, edi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 85c293: cmp esi, edi
        R.m.w32(((R.esp + 0x240) | 0) >>> 0, (R.edi >>> 0)); // 85c295: mov dword ptr [esp + 0x240], edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 85c29c: mov dword ptr [esp + 0x18], edi
        if (!R.zf) { pc = 0x85c303; continue; } // 85c2a0: jne 0x85c303
        pc = 0x85c2a2; continue;
      case 0x85c2a2:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 85c2a2: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 85c2a6: lea ecx, [esp + 0x138]
        R.push((R.eax >>> 0)); // 85c2ad: push eax
        R.push((R.ecx >>> 0)); // 85c2ae: push ecx
        R.push((R.edi >>> 0)); // 85c2af: push edi
        R.push((R.edi >>> 0)); // 85c2b0: push edi
        R.push(0xa835b0); // 85c2b1: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85c2b6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85c2bb: add esp, 0x14
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 85c2be: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 85c2c2: lea eax, [esp + 0x138]
        R.push(0x1f0); // 85c2c9: push 0x1f0
        R.push((R.edx >>> 0)); // 85c2ce: push edx
        R.push((R.eax >>> 0)); // 85c2cf: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 85c2d0: call 0x90d130
        R.push((R.eax >>> 0)); // 85c2d5: push eax
        R.push(0x9870e8); // 85c2d6: push 0x9870e8
        R.push(0xae24d0); // 85c2db: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 85c2e0: call 0x944c9f
        R.push((R.edi >>> 0)); // 85c2e5: push edi
        R.push(0xae24d0); // 85c2e6: push 0xae24d0
        R.push(0x9870e0); // 85c2eb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 85c2f0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 85c2f5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 85c2f8: mov dword ptr [0xb67a34], edi
        pc = 0x85c5e4; continue; // 85c2fe: jmp 0x85c5e4
      case 0x85c303:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85c303: mov cx, word ptr [esi + 0x28]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85c307: mov dx, word ptr [esi + 0x2a]
        R.push((R.ecx >>> 0)); // 85c30b: push ecx
        R.push((R.edx >>> 0)); // 85c30c: push edx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 85c30d: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 85c311: mov dword ptr [esi + 0x18], edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0xffffffff); // 85c314: mov dword ptr [esi + 4], 0xffffffff
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 85c31b: call 0x549ef0
        R.push((R.eax >>> 0)); // 85c320: push eax
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 85c321: lea eax, [esp + 0x34]
        R.push((R.eax >>> 0)); // 85c325: push eax
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 85c326: lea ecx, [esp + 0x18]
        R.m.w8(((R.esp + 0x248) | 0) >>> 0, 0x1); // 85c32a: mov byte ptr [esp + 0x248], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 85c332: call 0x417c10
        R.ebx = (R.m.u32(((R.esp + 0x248) | 0) >>> 0)) | 0; // 85c337: mov ebx, dword ptr [esp + 0x248]
        R.m.w8(((R.esp + 0x240) | 0) >>> 0, 0x0); // 85c33e: mov byte ptr [esp + 0x240], 0
        R.sub((R.ebx >>> 0), 0x8000, 32); // 85c346: cmp ebx, 0x8000
        if (!R.zf) { pc = 0x85c389; continue; } // 85c34c: jne 0x85c389
        pc = 0x85c34e; continue;
      case 0x85c34e:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85c34e: mov ecx, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((0x9d0264) | 0) >>> 0)) | 0; // 85c351: mov eax, dword ptr [0x9d0264]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.eax >>> 0), 32); // 85c356: cmp dword ptr [ecx], eax
        if (R.zf) { pc = 0x85c382; continue; } // 85c358: je 0x85c382
        pc = 0x85c35a; continue;
      case 0x85c35a:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 85c35a: mov edx, dword ptr [esi + 0x20]
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.eax >>> 0), 32); // 85c35d: cmp dword ptr [edx], eax
        if (R.zf) { pc = 0x85c382; continue; } // 85c35f: je 0x85c382
        pc = 0x85c361; continue;
      case 0x85c361:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 85c361: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 85c367: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 85c36a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85c36d: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85c36f: add edx, eax
        R.eax = (R.m.u32(((R.edx + R.ecx * 4 + 0x69) | 0) >>> 0)) | 0; // 85c371: mov eax, dword ptr [edx + ecx*4 + 0x69]
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 85c375: mov dword ptr [esi + 0x18], eax
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85c378: mov eax, dword ptr [eax]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 85c37a: mov dword ptr [esi + 4], eax
        pc = 0x85c5e4; continue; // 85c37d: jmp 0x85c5e4
      case 0x85c382:
        R.ebx = (0x4) | 0; // 85c382: mov ebx, 4
        pc = 0x85c38e; continue; // 85c387: jmp 0x85c38e
      case 0x85c389:
        R.sub((R.ebx >>> 0), 0x4, 32); // 85c389: cmp ebx, 4
        if (!R.zf) { pc = 0x85c3ff; continue; } // 85c38c: jne 0x85c3ff
        pc = 0x85c38e; continue;
      case 0x85c38e:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 85c38e: mov eax, dword ptr [esi + 0x14]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 85c391: cmp eax, edi
        if (R.zf) { pc = 0x85c5a7; continue; } // 85c393: je 0x85c5a7
        pc = 0x85c399; continue;
      case 0x85c399:
        R.eax = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 85c399: mov eax, dword ptr [eax + 0x5d]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 85c39c: cmp eax, edi
        if (R.zf) { pc = 0x85c5a7; continue; } // 85c39e: je 0x85c5a7
        pc = 0x85c3a4; continue;
      case 0x85c3a4:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85c3a4: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 85c3a6: mov eax, dword ptr [0x9cf2e4]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 85c3ab: cmp ecx, eax
        if (!R.zf) { pc = 0x85c5a7; continue; } // 85c3ad: jne 0x85c5a7
        pc = 0x85c3b3; continue;
      case 0x85c3b3:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85c3b3: mov edx, dword ptr [esi + 0x1c]
        R.push((R.edx >>> 0)); // 85c3b6: push edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 85c3b7: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85c3bc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c3bf: test eax, eax
        if (!R.zf) { pc = 0x85c5a7; continue; } // 85c3c1: jne 0x85c5a7
        pc = 0x85c3c7; continue;
      case 0x85c3c7:
        R.sub(R.m.u32(((0xa835a4) | 0) >>> 0), 0xffffffff, 32); // 85c3c7: cmp dword ptr [0xa835a4], -1
        if (R.zf) { pc = 0x85c5a7; continue; } // 85c3ce: je 0x85c5a7
        pc = 0x85c3d4; continue;
      case 0x85c3d4:
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, 0x1); // 85c3d4: mov byte ptr [esi + 0x3c], 1
        R.eax = (R.m.u32(((0x9cf510) | 0) >>> 0)) | 0; // 85c3d8: mov eax, dword ptr [0x9cf510]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 85c3dd: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 85c3e3: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 85c3e6: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85c3e9: add ecx, eax
        R.eax = (R.m.u32(((R.edx + R.ecx * 2 + 0x80) | 0) >>> 0)) | 0; // 85c3eb: mov eax, dword ptr [edx + ecx*2 + 0x80]
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 85c3f2: mov dword ptr [esi + 0x18], eax
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85c3f5: mov eax, dword ptr [eax]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 85c3f7: mov dword ptr [esi + 4], eax
        pc = 0x85c5e4; continue; // 85c3fa: jmp 0x85c5e4
      case 0x85c3ff:
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 85c3ff: cmp ebx, edi
        if (!R.zf) { pc = 0x85c5a7; continue; } // 85c401: jne 0x85c5a7
        pc = 0x85c407; continue;
      case 0x85c407:
        R.sub(R.m.u16(((R.esp + 0x12) | 0) >>> 0), 0x7d3, 16); // 85c407: cmp word ptr [esp + 0x12], 0x7d3
        if (!R.cf) { pc = 0x85c436; continue; } // 85c40e: jae 0x85c436
        pc = 0x85c410; continue;
      case 0x85c410:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85c410: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.ecx >>> 0)); // 85c413: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 85c414: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85c419: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c41c: test eax, eax
        if (R.zf) { pc = 0x85c436; continue; } // 85c41e: je 0x85c436
        pc = 0x85c420; continue;
      case 0x85c420:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85c420: mov edx, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 85c423: mov eax, dword ptr [edx + 0x53]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85c426: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 85c428: mov eax, dword ptr [0x9cf2e4]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 85c42d: cmp ecx, eax
        if (!R.zf) { pc = 0x85c436; continue; } // 85c42f: jne 0x85c436
        pc = 0x85c431; continue;
      case 0x85c431:
        R.ebx = (0x20) | 0; // 85c431: mov ebx, 0x20
        pc = 0x85c436; continue;
      case 0x85c436:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85c436: mov edx, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 85c439: mov ecx, dword ptr [edx + 0x53]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 85c43c: cmp ecx, edi
        if (R.zf) { pc = 0x85c4dd; continue; } // 85c43e: je 0x85c4dd
        pc = 0x85c444; continue;
      case 0x85c444:
        R.eax = (R.m.u32(((0x9cf2fc) | 0) >>> 0)) | 0; // 85c444: mov eax, dword ptr [0x9cf2fc]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.eax >>> 0), 32); // 85c449: cmp dword ptr [ecx], eax
        if (!R.zf) { pc = 0x85c4dd; continue; } // 85c44b: jne 0x85c4dd
        pc = 0x85c451; continue;
      case 0x85c451:
        R.sub(R.m.u8(((R.esi + 0x42) | 0) >>> 0), 0xff, 8); // 85c451: cmp byte ptr [esi + 0x42], 0xff
        if (R.zf) { pc = 0x85c4dd; continue; } // 85c455: je 0x85c4dd
        pc = 0x85c45b; continue;
      case 0x85c45b:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85c45b: mov ecx, dword ptr [esi]
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf6e8) | 0) >>> 0), 32); // 85c45d: cmp ecx, dword ptr [0x9cf6e8]
        if (!R.zf) { pc = 0x85c4dd; continue; } // 85c463: jne 0x85c4dd
        pc = 0x85c465; continue;
      case 0x85c465:
        R.sub(R.m.u32(((R.edx + 0x69) | 0) >>> 0), (R.edi >>> 0), 32); // 85c465: cmp dword ptr [edx + 0x69], edi
        if (R.zf) { pc = 0x85c4dd; continue; } // 85c468: je 0x85c4dd
        pc = 0x85c46a; continue;
      case 0x85c46a:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 85c46a: lea edx, [eax + eax*8]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 85c46d: lea ecx, [esp + 0x28]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 85c471: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85c474: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 85c476: mov eax, dword ptr [0xae23a8]
        R.edi = (R.m.u32(((R.eax + R.edx * 2 + 0x80) | 0) >>> 0)) | 0; // 85c47b: mov edi, dword ptr [eax + edx*2 + 0x80]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 85c482: call 0x54a110
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 85c487: mov eax, dword ptr [ebp]
        R.m.w8(((R.esp + 0x240) | 0) >>> 0, 0x2); // 85c48a: mov byte ptr [esp + 0x240], 2
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c492: test eax, eax
        if (R.zf) { pc = 0x85c53f; continue; } // 85c494: je 0x85c53f
        pc = 0x85c49a; continue;
      case 0x85c49a:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 85c49a: mov ecx, dword ptr [edi]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 85c49c: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 85c4a0: lea eax, [esp + 0x30]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 85c4a4: mov dword ptr [esp + 0x24], ecx
        R.push((R.edx >>> 0)); // 85c4a8: push edx
        R.push((R.eax >>> 0)); // 85c4a9: push eax
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 85c4aa: lea ecx, [esp + 0x30]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 85c4ae: call 0x417c10
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 85c4b3: mov ecx, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 85c4b6: mov edx, dword ptr [ebp]
        R.push(0x85e380); // 85c4b9: push 0x85e380
        R.push(0xc); // 85c4be: push 0xc
        R.push((R.ecx >>> 0)); // 85c4c0: push ecx
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 85c4c1: lea eax, [esp + 0x30]
        R.push((R.edx >>> 0)); // 85c4c5: push edx
        R.push((R.eax >>> 0)); // 85c4c6: push eax
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 85c4c7: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85c4cc: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c4cf: test eax, eax
        if (R.zf) { pc = 0x85c53f; continue; } // 85c4d1: je 0x85c53f
        pc = 0x85c4d3; continue;
      case 0x85c4d3:
        R.m.w8(((R.esp + 0x240) | 0) >>> 0, 0x0); // 85c4d3: mov byte ptr [esp + 0x240], 0
        pc = 0x85c4db; continue;
      case 0x85c4db:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 85c4db: xor edi, edi
        pc = 0x85c4dd; continue;
      case 0x85c4dd:
        R.sub((R.ebx >>> 0), 0x20, 32); // 85c4dd: cmp ebx, 0x20
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, 0x0); // 85c4e0: mov byte ptr [esi + 0x3c], 0
        if (R.zf) { pc = 0x85c592; continue; } // 85c4e4: je 0x85c592
        pc = 0x85c4ea; continue;
      case 0x85c4ea:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85c4ea: mov eax, dword ptr [esi + 0x1c]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 85c4ed: cmp eax, edi
        if (R.zf) { pc = 0x85c592; continue; } // 85c4ef: je 0x85c592
        pc = 0x85c4f5; continue;
      case 0x85c4f5:
        R.sub(R.m.u32(((R.eax + 0x69) | 0) >>> 0), (R.edi >>> 0), 32); // 85c4f5: cmp dword ptr [eax + 0x69], edi
        if (R.zf) { pc = 0x85c592; continue; } // 85c4f8: je 0x85c592
        pc = 0x85c4fe; continue;
      case 0x85c4fe:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 85c4fe: mov eax, dword ptr [eax + 0x53]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 85c501: cmp eax, edi
        if (R.zf) { pc = 0x85c52c; continue; } // 85c503: je 0x85c52c
        pc = 0x85c505; continue;
      case 0x85c505:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85c505: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 85c507: mov ecx, dword ptr [0x9cf360]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 85c50d: cmp eax, ecx
        if (R.zf) { pc = 0x85c519; continue; } // 85c50f: je 0x85c519
        pc = 0x85c511; continue;
      case 0x85c511:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 85c511: cmp eax, dword ptr [0x9cf300]
        if (!R.zf) { pc = 0x85c52c; continue; } // 85c517: jne 0x85c52c
        pc = 0x85c519; continue;
      case 0x85c519:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 85c519: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 85c51c: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 85c522: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 85c523: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c528: test eax, eax
        if (!R.zf) { pc = 0x85c5a2; continue; } // 85c52a: jne 0x85c5a2
        pc = 0x85c52c; continue;
      case 0x85c52c:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85c52c: mov ecx, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 85c52f: mov eax, dword ptr [ecx + 0x69]
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 85c532: mov dword ptr [esi + 0x18], eax
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85c535: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 85c537: mov dword ptr [esi + 4], edx
        pc = 0x85c5e4; continue; // 85c53a: jmp 0x85c5e4
      case 0x85c53f:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85c53f: mov ecx, dword ptr [esi + 0x1c]
        R.m.w8(((R.esp + 0x240) | 0) >>> 0, 0x0); // 85c542: mov byte ptr [esp + 0x240], 0
        R.edx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 85c54a: mov edx, dword ptr [ecx + 0x69]
        R.sub(R.m.u32(((R.edx + 0x3c) | 0) >>> 0), 0x9c40, 32); // 85c54d: cmp dword ptr [edx + 0x3c], 0x9c40
        if (!R.cL) { pc = 0x85c4db; continue; } // 85c554: jge 0x85c4db
        pc = 0x85c556; continue;
      case 0x85c556:
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, 0x1); // 85c556: mov byte ptr [esi + 0x3c], 1
        R.eax = (R.m.u32(((0x9cf2fc) | 0) >>> 0)) | 0; // 85c55a: mov eax, dword ptr [0x9cf2fc]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 85c55f: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 85c565: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 85c568: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85c56b: add ecx, eax
        R.eax = (R.m.u32(((R.edx + R.ecx * 2 + 0x80) | 0) >>> 0)) | 0; // 85c56d: mov eax, dword ptr [edx + ecx*2 + 0x80]
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 85c574: mov dword ptr [esi + 0x18], eax
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85c577: mov eax, dword ptr [eax]
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, 0x1); // 85c579: mov byte ptr [esi + 0x3c], 1
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 85c57d: mov dword ptr [esi + 4], eax
        pc = 0x85c580; continue;
      case 0x85c580:
        R.edx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 85c580: mov edx, dword ptr [esi + 0x18]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 85c583: lea ecx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 85c587: push ecx
        R.push((R.edx >>> 0)); // 85c588: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 85c589: mov ecx, ebp
        R.call(0x85de20, { n: 2, thisEcx: true, calleeClean: true }); // 85c58b: call 0x85de20
        pc = 0x85c5e4; continue; // 85c590: jmp 0x85c5e4
      case 0x85c592:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85c592: mov eax, dword ptr [esi + 0x1c]
        R.push((R.eax >>> 0)); // 85c595: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 85c596: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85c59b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c59e: test eax, eax
        if (R.zf) { pc = 0x85c5da; continue; } // 85c5a0: je 0x85c5da
        pc = 0x85c5a2; continue;
      case 0x85c5a2:
        R.ebx = (0x20) | 0; // 85c5a2: mov ebx, 0x20
        pc = 0x85c5a7; continue;
      case 0x85c5a7:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 85c5a7: test bl, 0x10
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, 0x1); // 85c5aa: mov byte ptr [esi + 0x3c], 1
        if (R.zf) { pc = 0x85c5d5; continue; } // 85c5ae: je 0x85c5d5
        pc = 0x85c5b0; continue;
      case 0x85c5b0:
        R.eax = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 85c5b0: mov eax, dword ptr [esp + 0x250]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 85c5b7: cmp eax, -1
        if (R.zf) { pc = 0x85c5da; continue; } // 85c5ba: je 0x85c5da
        pc = 0x85c5bc; continue;
      case 0x85c5bc:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 85c5bc: lea ecx, [eax + eax*4]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 85c5bf: mov dword ptr [esi + 4], eax
        R.edx = (R.m.u32(((0xae23b0) | 0) >>> 0)) | 0; // 85c5c2: mov edx, dword ptr [0xae23b0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 85c5c8: shl ecx, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85c5cb: sub ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 85c5cd: lea eax, [edx + ecx*2]
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 85c5d0: mov dword ptr [esi + 0x18], eax
        pc = 0x85c5e4; continue; // 85c5d3: jmp 0x85c5e4
      case 0x85c5d5:
        R.sub((R.ebx >>> 0), 0x1, 32); // 85c5d5: cmp ebx, 1
        if (!R.zf) { pc = 0x85c5ff; continue; } // 85c5d8: jne 0x85c5ff
        pc = 0x85c5da; continue;
      case 0x85c5da:
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 85c5da: mov dword ptr [esi + 0x18], edi
        pc = 0x85c5dd; continue;
      case 0x85c5dd:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0xffffffff); // 85c5dd: mov dword ptr [esi + 4], 0xffffffff
        pc = 0x85c5e4; continue;
      case 0x85c5e4:
        R.ecx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 85c5e4: mov ecx, dword ptr [esp + 0x238]
        R.edi = (R.pop()) | 0; // 85c5eb: pop edi
        R.esi = (R.pop()) | 0; // 85c5ec: pop esi
        R.ebp = (R.pop()) | 0; // 85c5ed: pop ebp
        R.ebx = (R.pop()) | 0; // 85c5ee: pop ebx
        /* fs */ // 85c5ef: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x234, 32)) | 0; // 85c5f6: add esp, 0x234
        return R.ret(3); // 85c5fc: ret 0xc
      case 0x85c5ff:
        R.edi = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 85c5ff: mov edi, dword ptr [esi + 0x14]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85c602: mov ax, word ptr [esi + 0x2c]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 85c606: lea ecx, [esp + 0x20]
        R.push(0x1); // 85c60a: push 1
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 85c60c: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 85c610: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 85c611: mov ecx, dword ptr [edi]
        R.push((R.edx >>> 0)); // 85c613: push edx
        R.push((R.eax >>> 0)); // 85c614: push eax
        R.push((R.ecx >>> 0)); // 85c615: push ecx
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 85c616: mov ecx, dword ptr [0xb5e134]
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 85c61c: call 0x5fa730
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 85c621: cmp al, 2
        if (!R.zf) { pc = 0x85c6ee; continue; } // 85c623: jne 0x85c6ee
        pc = 0x85c629; continue;
      case 0x85c629:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 85c629: mov eax, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 85c62d: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 85c633: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 85c636: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85c639: add ecx, eax
        R.eax = ((R.ebx >>> 0)) | 0; // 85c63b: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x80, 32)) | 0; // 85c63d: and eax, 0x80
        R.ecx = (((R.edx + R.ecx * 2) | 0)) | 0; // 85c642: lea ecx, [edx + ecx*2]
        R.edi = ((R.ecx >>> 0)) | 0; // 85c645: mov edi, ecx
        if (!R.zf) { pc = 0x85c6ac; continue; } // 85c647: jne 0x85c6ac
        pc = 0x85c649; continue;
      case 0x85c649:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x2a, 8); // 85c649: test bh, 0x2a
        if (!R.zf) { pc = 0x85c6ac; continue; } // 85c64c: jne 0x85c6ac
        pc = 0x85c64e; continue;
      case 0x85c64e:
        R.eax = ((R.ebx >>> 0)) | 0; // 85c64e: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x40, 32)) | 0; // 85c650: and eax, 0x40
        if (!R.zf) { pc = 0x85c65e; continue; } // 85c653: jne 0x85c65e
        pc = 0x85c655; continue;
      case 0x85c655:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x55, 8); // 85c655: test bh, 0x55
        if (R.zf) { pc = 0x85c70c; continue; } // 85c658: je 0x85c70c
        pc = 0x85c65e; continue;
      case 0x85c65e:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c65e: test eax, eax
        if (R.zf) { pc = 0x85c669; continue; } // 85c660: je 0x85c669
        pc = 0x85c662; continue;
      case 0x85c662:
        R.ebx = (0x4) | 0; // 85c662: mov ebx, 4
        pc = 0x85c697; continue; // 85c667: jmp 0x85c697
      case 0x85c669:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x1, 8); // 85c669: test bh, 1
        if (R.zf) { pc = 0x85c675; continue; } // 85c66c: je 0x85c675
        pc = 0x85c66e; continue;
      case 0x85c66e:
        R.ebx = (0x40) | 0; // 85c66e: mov ebx, 0x40
        pc = 0x85c697; continue; // 85c673: jmp 0x85c697
      case 0x85c675:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x4, 8); // 85c675: test bh, 4
        if (R.zf) { pc = 0x85c681; continue; } // 85c678: je 0x85c681
        pc = 0x85c67a; continue;
      case 0x85c67a:
        R.ebx = (0x80) | 0; // 85c67a: mov ebx, 0x80
        pc = 0x85c697; continue; // 85c67f: jmp 0x85c697
      case 0x85c681:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x10, 8); // 85c681: test bh, 0x10
        if (R.zf) { pc = 0x85c68d; continue; } // 85c684: je 0x85c68d
        pc = 0x85c686; continue;
      case 0x85c686:
        R.ebx = (0x100) | 0; // 85c686: mov ebx, 0x100
        pc = 0x85c697; continue; // 85c68b: jmp 0x85c697
      case 0x85c68d:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x40, 8); // 85c68d: test bh, 0x40
        if (R.zf) { pc = 0x85c697; continue; } // 85c690: je 0x85c697
        pc = 0x85c692; continue;
      case 0x85c692:
        R.ebx = (0x200) | 0; // 85c692: mov ebx, 0x200
        pc = 0x85c697; continue;
      case 0x85c697:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85c697: mov eax, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 85c69b: mov dword ptr [esp + 0x18], ecx
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 85c69f: lea edi, [eax + eax*8]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 85c6a2: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 85c6a5: add edi, eax
        R.edi = (((R.edx + R.edi * 2) | 0)) | 0; // 85c6a7: lea edi, [edx + edi*2]
        pc = 0x85c70c; continue; // 85c6aa: jmp 0x85c70c
      case 0x85c6ac:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c6ac: test eax, eax
        if (R.zf) { pc = 0x85c6b7; continue; } // 85c6ae: je 0x85c6b7
        pc = 0x85c6b0; continue;
      case 0x85c6b0:
        R.ebx = (0x40) | 0; // 85c6b0: mov ebx, 0x40
        pc = 0x85c6d9; continue; // 85c6b5: jmp 0x85c6d9
      case 0x85c6b7:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x2, 8); // 85c6b7: test bh, 2
        if (R.zf) { pc = 0x85c6c3; continue; } // 85c6ba: je 0x85c6c3
        pc = 0x85c6bc; continue;
      case 0x85c6bc:
        R.ebx = (0x80) | 0; // 85c6bc: mov ebx, 0x80
        pc = 0x85c6d9; continue; // 85c6c1: jmp 0x85c6d9
      case 0x85c6c3:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x8, 8); // 85c6c3: test bh, 8
        if (R.zf) { pc = 0x85c6cf; continue; } // 85c6c6: je 0x85c6cf
        pc = 0x85c6c8; continue;
      case 0x85c6c8:
        R.ebx = (0x100) | 0; // 85c6c8: mov ebx, 0x100
        pc = 0x85c6d9; continue; // 85c6cd: jmp 0x85c6d9
      case 0x85c6cf:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x20, 8); // 85c6cf: test bh, 0x20
        if (R.zf) { pc = 0x85c6d9; continue; } // 85c6d2: je 0x85c6d9
        pc = 0x85c6d4; continue;
      case 0x85c6d4:
        R.ebx = (0x200) | 0; // 85c6d4: mov ebx, 0x200
        pc = 0x85c6d9; continue;
      case 0x85c6d9:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85c6d9: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 85c6dd: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 85c6e0: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85c6e3: add ecx, eax
        R.edx = (((R.edx + R.ecx * 2) | 0)) | 0; // 85c6e5: lea edx, [edx + ecx*2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 85c6e8: mov dword ptr [esp + 0x18], edx
        pc = 0x85c70c; continue; // 85c6ec: jmp 0x85c70c
      case 0x85c6ee:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 85c6ee: cmp al, 1
        if (!R.zf) { pc = 0x85c709; continue; } // 85c6f0: jne 0x85c709
        pc = 0x85c6f2; continue;
      case 0x85c6f2:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85c6f2: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 85c6f6: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 85c6fc: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 85c6ff: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85c702: add ecx, eax
        R.edi = (((R.edx + R.ecx * 2) | 0)) | 0; // 85c704: lea edi, [edx + ecx*2]
        pc = 0x85c70c; continue; // 85c707: jmp 0x85c70c
      case 0x85c709:
        R.edi = (R.m.u32(((R.edi + 0x5d) | 0) >>> 0)) | 0; // 85c709: mov edi, dword ptr [edi + 0x5d]
        pc = 0x85c70c; continue;
      case 0x85c70c:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 85c70c: test bl, 0x20
        if (R.zf) { pc = 0x85c727; continue; } // 85c70f: je 0x85c727
        pc = 0x85c711; continue;
      case 0x85c711:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85c711: mov eax, dword ptr [esi + 0x1c]
        R.push((R.eax >>> 0)); // 85c714: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 85c715: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85c71a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c71d: test eax, eax
        if (R.zf) { pc = 0x85c727; continue; } // 85c71f: je 0x85c727
        pc = 0x85c721; continue;
      case 0x85c721:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85c721: mov ecx, dword ptr [esi + 0x1c]
        R.edi = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 85c724: mov edi, dword ptr [ecx + 0x53]
        pc = 0x85c727; continue;
      case 0x85c727:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 85c727: test bl, 4
        if (R.zf) { pc = 0x85c752; continue; } // 85c72a: je 0x85c752
        pc = 0x85c72c; continue;
      case 0x85c72c:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 85c72c: test edi, edi
        if (R.zf) { pc = 0x85c752; continue; } // 85c72e: je 0x85c752
        pc = 0x85c730; continue;
      case 0x85c730:
        R.eax = (R.m.u32(((R.edi + 0x80) | 0) >>> 0)) | 0; // 85c730: mov eax, dword ptr [edi + 0x80]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c736: test eax, eax
        if (!R.zf) { pc = 0x85c78b; continue; } // 85c738: jne 0x85c78b
        pc = 0x85c73a; continue;
      case 0x85c73a:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85c73a: mov edx, dword ptr [esi + 0x1c]
        R.push((R.edx >>> 0)); // 85c73d: push edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 85c73e: call 0x53b900
        R.ebx = ((R.eax >>> 0)) | 0; // 85c743: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85c745: add esp, 4
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 85c748: neg ebx
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 85c74a: sbb ebx, ebx
        R.ebx = (R.logic((R.ebx >>> 0) & 0xffffffe0, 32)) | 0; // 85c74c: and ebx, 0xffffffe0
        R.ebx = (R.add((R.ebx >>> 0), 0x40, 32)) | 0; // 85c74f: add ebx, 0x40
        pc = 0x85c752; continue;
      case 0x85c752:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 85c752: mov eax, dword ptr [esi + 0x20]
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85c755: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.esi >>> 0)); // 85c758: push esi
        R.push((R.eax >>> 0)); // 85c759: push eax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 85c75a: mov eax, dword ptr [esi + 0x14]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 85c75d: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 85c761: push ecx
        R.push((R.edx >>> 0)); // 85c762: push edx
        R.ecx = (R.m.u32(((R.eax + 0x59) | 0) >>> 0)) | 0; // 85c763: mov ecx, dword ptr [eax + 0x59]
        R.push((R.edi >>> 0)); // 85c766: push edi
        R.push((R.ecx >>> 0)); // 85c767: push ecx
        R.push((R.ebx >>> 0)); // 85c768: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 85c769: mov ecx, ebp
        R.call(0x85c800, { n: 7, thisEcx: true, calleeClean: true }); // 85c76b: call 0x85c800
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c770: test eax, eax
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 85c772: mov dword ptr [esi + 0x18], eax
        if (!R.zf) { pc = 0x85c7e4; continue; } // 85c775: jne 0x85c7e4
        pc = 0x85c777; continue;
      case 0x85c777:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 85c777: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c77b: test eax, eax
        if (R.zf) { pc = 0x85c7e4; continue; } // 85c77d: je 0x85c7e4
        pc = 0x85c77f; continue;
      case 0x85c77f:
        R.sub((R.ebx >>> 0), 0x40, 32); // 85c77f: cmp ebx, 0x40
        if (!R.zf) { pc = 0x85c798; continue; } // 85c782: jne 0x85c798
        pc = 0x85c784; continue;
      case 0x85c784:
        R.ebx = (0x400) | 0; // 85c784: mov ebx, 0x400
        pc = 0x85c7c3; continue; // 85c789: jmp 0x85c7c3
      case 0x85c78b:
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 85c78b: mov dword ptr [esi + 0x18], eax
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85c78e: mov eax, dword ptr [eax]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 85c790: mov dword ptr [esi + 4], eax
        pc = 0x85c580; continue; // 85c793: jmp 0x85c580
      case 0x85c798:
        R.sub((R.ebx >>> 0), 0x80, 32); // 85c798: cmp ebx, 0x80
        if (!R.zf) { pc = 0x85c7a7; continue; } // 85c79e: jne 0x85c7a7
        pc = 0x85c7a0; continue;
      case 0x85c7a0:
        R.ebx = (0x800) | 0; // 85c7a0: mov ebx, 0x800
        pc = 0x85c7c3; continue; // 85c7a5: jmp 0x85c7c3
      case 0x85c7a7:
        R.sub((R.ebx >>> 0), 0x100, 32); // 85c7a7: cmp ebx, 0x100
        if (!R.zf) { pc = 0x85c7b6; continue; } // 85c7ad: jne 0x85c7b6
        pc = 0x85c7af; continue;
      case 0x85c7af:
        R.ebx = (0x1000) | 0; // 85c7af: mov ebx, 0x1000
        pc = 0x85c7c3; continue; // 85c7b4: jmp 0x85c7c3
      case 0x85c7b6:
        R.sub((R.ebx >>> 0), 0x200, 32); // 85c7b6: cmp ebx, 0x200
        if (!R.zf) { pc = 0x85c7c3; continue; } // 85c7bc: jne 0x85c7c3
        pc = 0x85c7be; continue;
      case 0x85c7be:
        R.ebx = (0x2000) | 0; // 85c7be: mov ebx, 0x2000
        pc = 0x85c7c3; continue;
      case 0x85c7c3:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 85c7c3: mov edx, dword ptr [esi + 0x20]
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85c7c6: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.esi >>> 0)); // 85c7c9: push esi
        R.push((R.edx >>> 0)); // 85c7ca: push edx
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 85c7cb: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 85c7cf: push ecx
        R.push((R.edx >>> 0)); // 85c7d0: push edx
        R.push((R.eax >>> 0)); // 85c7d1: push eax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 85c7d2: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((R.eax + 0x59) | 0) >>> 0)) | 0; // 85c7d5: mov ecx, dword ptr [eax + 0x59]
        R.push((R.ecx >>> 0)); // 85c7d8: push ecx
        R.push((R.ebx >>> 0)); // 85c7d9: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 85c7da: mov ecx, ebp
        R.call(0x85c800, { n: 7, thisEcx: true, calleeClean: true }); // 85c7dc: call 0x85c800
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 85c7e1: mov dword ptr [esi + 0x18], eax
        pc = 0x85c7e4; continue;
      case 0x85c7e4:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 85c7e4: mov eax, dword ptr [esi + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c7e7: test eax, eax
        if (R.zf) { pc = 0x85c5dd; continue; } // 85c7e9: je 0x85c5dd
        pc = 0x85c7ef; continue;
      case 0x85c7ef:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85c7ef: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 85c7f1: mov dword ptr [esi + 4], edx
        pc = 0x85c5e4; continue; // 85c7f4: jmp 0x85c5e4
      default: throw new Error(`f_85c260: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
