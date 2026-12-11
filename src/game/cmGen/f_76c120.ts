// 0x76c120 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cf5a0=1tc, 53b3d0=1, 53b4f0=1, 53b620=1, 540980=2, 5409b0=1, 547d30=3, 549ef0=2tc, 54a110=0t, 54c8e0=2tc, 55d270=4tc, 5b7d20=1, 5c6710=1tc, 5e8290=9, 5fd6b0=2c, 600a50=5, 62c400=1tc, 62ed70=1tc, 68d020=0t, 68d0d0=2tc, 6e2000=15, 76d430=4c, 76d880=1tc, 76db00=6tc, 76e0b0=7tc, 76f1a0=3tc, 7a7eb0=1c, 8968f0=3tc, 896c60=4tc, 896e90=3tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76c120(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76c120;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x76c120:
        R.push(0xffffffff); // 76c120: push -1
        R.push(0x95dd7a); // 76c122: push 0x95dd7a
        R.eax = (0) | 0; // 76c127: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 76c12d: push eax
        /* fs */ // 76c12e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8c0, 32)) | 0; // 76c135: sub esp, 0x8c0
        R.push((R.ebx >>> 0)); // 76c13b: push ebx
        R.push((R.ebp >>> 0)); // 76c13c: push ebp
        R.push((R.esi >>> 0)); // 76c13d: push esi
        R.esi = (R.m.u32(((R.esp + 0x8dc) | 0) >>> 0)) | 0; // 76c13e: mov esi, dword ptr [esp + 0x8dc]
        R.edx = ((R.ecx >>> 0)) | 0; // 76c145: mov edx, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 76c147: xor ebx, ebx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76c149: mov eax, dword ptr [esi]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 76c14b: mov dword ptr [esp + 0x10], edx
        R.edx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 76c14f: mov edx, dword ptr [edx + 4]
        R.push((R.edi >>> 0)); // 76c152: push edi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 76c153: lea ecx, [eax + eax*4]
        R.edi = (R.m.u32(((R.esp + 0x8ec) | 0) >>> 0)) | 0; // 76c156: mov edi, dword ptr [esp + 0x8ec]
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76c15d: mov byte ptr [esp + 0x34], bl
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ebx >>> 0)); // 76c161: mov dword ptr [esp + 0x58], ebx
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 76c165: lea ecx, [eax + ecx*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0xffffffff); // 76c168: mov dword ptr [esp + 0x44], 0xffffffff
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x2711); // 76c170: mov dword ptr [esp + 0x2c], 0x2711
        R.ebp = (0x1) | 0; // 76c178: mov ebp, 1
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 76c17d: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.edx + R.ecx * 2) | 0)) | 0; // 76c180: lea ecx, [edx + ecx*2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 76c183: mov dword ptr [esp + 0x18], ecx
        R.ecx = (R.m.u32(((0x9cf224) | 0) >>> 0)) | 0; // 76c187: mov ecx, dword ptr [0x9cf224]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 76c18d: cmp eax, ecx
        if (!R.zf) { pc = 0x76c23e; continue; } // 76c18f: jne 0x76c23e
        pc = 0x76c195; continue;
      case 0x76c195:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 76c195: cmp edi, ebx
        if (R.zf) { pc = 0x76c22e; continue; } // 76c197: je 0x76c22e
        pc = 0x76c19d; continue;
      case 0x76c19d:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 76c19d: mov ecx, dword ptr [0xae2c74]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 76c1a3: cmp ecx, ebx
        if (R.zf) { pc = 0x76c1b4; continue; } // 76c1a5: je 0x76c1b4
        pc = 0x76c1a7; continue;
      case 0x76c1a7:
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 76c1a7: mov edx, dword ptr [edi + 0x14]
        R.push((R.edx >>> 0)); // 76c1aa: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 76c1ab: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c1b0: test eax, eax
        if (!R.zf) { pc = 0x76c22e; continue; } // 76c1b2: jne 0x76c22e
        pc = 0x76c1b4; continue;
      case 0x76c1b4:
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 76c1b4: mov eax, dword ptr [edi + 0x14]
        R.ecx = (R.m.u32(((0x9cf8a0) | 0) >>> 0)) | 0; // 76c1b7: mov ecx, dword ptr [0x9cf8a0]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76c1bd: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 76c1bf: cmp eax, ecx
        if (R.zf) { pc = 0x76c22e; continue; } // 76c1c1: je 0x76c22e
        pc = 0x76c1c3; continue;
      case 0x76c1c3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf964) | 0) >>> 0), 32); // 76c1c3: cmp eax, dword ptr [0x9cf964]
        if (!R.zf) { pc = 0x76c1dd; continue; } // 76c1c9: jne 0x76c1dd
        pc = 0x76c1cb; continue;
      case 0x76c1cb:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0xabe); // 76c1cb: mov dword ptr [esp + 0x44], 0xabe
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x222e); // 76c1d3: mov dword ptr [esp + 0x2c], 0x222e
        pc = 0x76c23e; continue; // 76c1db: jmp 0x76c23e
      case 0x76c1dd:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf76c) | 0) >>> 0), 32); // 76c1dd: cmp eax, dword ptr [0x9cf76c]
        if (!R.zf) { pc = 0x76c214; continue; } // 76c1e3: jne 0x76c214
        pc = 0x76c1e5; continue;
      case 0x76c1e5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x42) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76c1e5: mov al, byte ptr [edi + 0x42]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x8ca); // 76c1e8: mov dword ptr [esp + 0x44], 0x8ca
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 76c1f0: cmp al, 1
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x2328); // 76c1f2: mov dword ptr [esp + 0x2c], 0x2328
        if (!R.zf) { pc = 0x76c206; continue; } // 76c1fa: jne 0x76c206
        pc = 0x76c1fc; continue;
      case 0x76c1fc:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x1f40); // 76c1fc: mov dword ptr [esp + 0x2c], 0x1f40
        pc = 0x76c23e; continue; // 76c204: jmp 0x76c23e
      case 0x76c206:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 76c206: cmp al, 2
        if (!R.zf) { pc = 0x76c23e; continue; } // 76c208: jne 0x76c23e
        pc = 0x76c20a; continue;
      case 0x76c20a:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x2711); // 76c20a: mov dword ptr [esp + 0x2c], 0x2711
        pc = 0x76c23e; continue; // 76c212: jmp 0x76c23e
      case 0x76c214:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf79c) | 0) >>> 0), 32); // 76c214: cmp eax, dword ptr [0x9cf79c]
        if (!R.zf) { pc = 0x76c23e; continue; } // 76c21a: jne 0x76c23e
        pc = 0x76c21c; continue;
      case 0x76c21c:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0xabe); // 76c21c: mov dword ptr [esp + 0x44], 0xabe
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x2710); // 76c224: mov dword ptr [esp + 0x2c], 0x2710
        pc = 0x76c23e; continue; // 76c22c: jmp 0x76c23e
      case 0x76c22e:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x8ca); // 76c22e: mov dword ptr [esp + 0x44], 0x8ca
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x2134); // 76c236: mov dword ptr [esp + 0x2c], 0x2134
        pc = 0x76c23e; continue;
      case 0x76c23e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8e4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76c23e: mov al, byte ptr [esp + 0x8e4]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 76c245: cmp al, 1
        if (!R.zf) { pc = 0x76c261; continue; } // 76c247: jne 0x76c261
        pc = 0x76c249; continue;
      case 0x76c249:
        R.push((R.esi >>> 0)); // 76c249: push esi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 76c24a: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76c24f: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 76c252: mov dword ptr [esp + 0x10], eax
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, 0x8); // 76c256: mov byte ptr [esp + 0x48], 8
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 76c25b: mov dword ptr [esp + 0x28], ebp
        pc = 0x76c282; continue; // 76c25f: jmp 0x76c282
      case 0x76c261:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76c261: test al, al
        R.push((R.esi >>> 0)); // 76c263: push esi
        if (!R.zf) { pc = 0x76c26d; continue; } // 76c264: jne 0x76c26d
        pc = 0x76c266; continue;
      case 0x76c266:
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 76c266: call 0x53b3d0
        pc = 0x76c272; continue; // 76c26b: jmp 0x76c272
      case 0x76c26d:
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 76c26d: call 0x53b4f0
        pc = 0x76c272; continue;
      case 0x76c272:
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76c272: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 76c275: mov dword ptr [esp + 0x10], eax
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, 0x4); // 76c279: mov byte ptr [esp + 0x48], 4
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 76c27e: mov dword ptr [esp + 0x28], ebx
        pc = 0x76c282; continue;
      case 0x76c282:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 76c282: cmp edi, ebx
        if (R.zf) { pc = 0x76c2dd; continue; } // 76c284: je 0x76c2dd
        pc = 0x76c286; continue;
      case 0x76c286:
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 76c286: mov eax, dword ptr [edi + 0x14]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 76c289: cmp eax, ebx
        if (R.zf) { pc = 0x76c2dd; continue; } // 76c28b: je 0x76c2dd
        pc = 0x76c28d; continue;
      case 0x76c28d:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76c28d: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 76c28f: mov ecx, dword ptr [0x9cf79c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 76c295: cmp eax, ecx
        if (R.zf) { pc = 0x76c2d9; continue; } // 76c297: je 0x76c2d9
        pc = 0x76c299; continue;
      case 0x76c299:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a0) | 0) >>> 0), 32); // 76c299: cmp eax, dword ptr [0x9cf7a0]
        if (R.zf) { pc = 0x76c2d9; continue; } // 76c29f: je 0x76c2d9
        pc = 0x76c2a1; continue;
      case 0x76c2a1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a4) | 0) >>> 0), 32); // 76c2a1: cmp eax, dword ptr [0x9cf7a4]
        if (R.zf) { pc = 0x76c2d9; continue; } // 76c2a7: je 0x76c2d9
        pc = 0x76c2a9; continue;
      case 0x76c2a9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a8) | 0) >>> 0), 32); // 76c2a9: cmp eax, dword ptr [0x9cf7a8]
        if (R.zf) { pc = 0x76c2d9; continue; } // 76c2af: je 0x76c2d9
        pc = 0x76c2b1; continue;
      case 0x76c2b1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7ac) | 0) >>> 0), 32); // 76c2b1: cmp eax, dword ptr [0x9cf7ac]
        if (R.zf) { pc = 0x76c2d9; continue; } // 76c2b7: je 0x76c2d9
        pc = 0x76c2b9; continue;
      case 0x76c2b9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf790) | 0) >>> 0), 32); // 76c2b9: cmp eax, dword ptr [0x9cf790]
        if (R.zf) { pc = 0x76c2d9; continue; } // 76c2bf: je 0x76c2d9
        pc = 0x76c2c1; continue;
      case 0x76c2c1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf8a0) | 0) >>> 0), 32); // 76c2c1: cmp eax, dword ptr [0x9cf8a0]
        if (R.zf) { pc = 0x76c2d9; continue; } // 76c2c7: je 0x76c2d9
        pc = 0x76c2c9; continue;
      case 0x76c2c9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf78c) | 0) >>> 0), 32); // 76c2c9: cmp eax, dword ptr [0x9cf78c]
        if (R.zf) { pc = 0x76c2d9; continue; } // 76c2cf: je 0x76c2d9
        pc = 0x76c2d1; continue;
      case 0x76c2d1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf964) | 0) >>> 0), 32); // 76c2d1: cmp eax, dword ptr [0x9cf964]
        if (!R.zf) { pc = 0x76c2dd; continue; } // 76c2d7: jne 0x76c2dd
        pc = 0x76c2d9; continue;
      case 0x76c2d9:
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ebp >>> 0)); // 76c2d9: mov dword ptr [esp + 0x58], ebp
        pc = 0x76c2dd; continue;
      case 0x76c2dd:
        R.eax = (R.m.u32(((R.esp + 0x8f0) | 0) >>> 0)) | 0; // 76c2dd: mov eax, dword ptr [esp + 0x8f0]
        R.ebp = (0xc) | 0; // 76c2e4: mov ebp, 0xc
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 76c2e9: cmp eax, ebx
        if (!R.zf) { pc = 0x76c74e; continue; } // 76c2eb: jne 0x76c74e
        pc = 0x76c2f1; continue;
      case 0x76c2f1:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 76c2f1: mov eax, dword ptr [esp + 0x58]
        R.edi = (R.m.u32(((R.esp + 0x8ec) | 0) >>> 0)) | 0; // 76c2f5: mov edi, dword ptr [esp + 0x8ec]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c2fc: test eax, eax
        if (R.zf) { pc = 0x76c3d9; continue; } // 76c2fe: je 0x76c3d9
        pc = 0x76c304; continue;
      case 0x76c304:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76c304: mov cx, word ptr [edi + 0x28]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76c308: mov dx, word ptr [edi + 0x2a]
        R.push((R.ecx >>> 0)); // 76c30c: push ecx
        R.push((R.edx >>> 0)); // 76c30d: push edx
        R.ecx = (((R.esp + 0x68) | 0)) | 0; // 76c30e: lea ecx, [esp + 0x68]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 76c312: call 0x549ef0
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 76c317: lea ecx, [esp + 0x50]
        R.push(0xa); // 76c31b: push 0xa
        R.push((R.ecx >>> 0)); // 76c31d: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 76c31e: mov ecx, eax
        R.m.w32(((R.esp + 0x8e0) | 0) >>> 0, 0x0); // 76c320: mov dword ptr [esp + 0x8e0], 0
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 76c32b: call 0x54c8e0
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76c330: mov ebx, dword ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 76c334: mov esi, dword ptr [edi + 0x14]
        R.m.w8(((R.esp + 0x8d8) | 0) >>> 0, 0x2); // 76c337: mov byte ptr [esp + 0x8d8], 2
        R.sub(R.m.u32(((R.ebx) | 0) >>> 0), 0x0, 32); // 76c33f: cmp dword ptr [ebx], 0
        if (!R.zf) { pc = 0x76c373; continue; } // 76c342: jne 0x76c373
        pc = 0x76c344; continue;
      case 0x76c344:
        R.push(0xe); // 76c344: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 76c346: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76c34b: add esp, 4
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 76c34e: mov dword ptr [esp + 0x3c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c352: test eax, eax
        R.m.w8(((R.esp + 0x8d8) | 0) >>> 0, 0x3); // 76c354: mov byte ptr [esp + 0x8d8], 3
        if (R.zf) { pc = 0x76c367; continue; } // 76c35c: je 0x76c367
        pc = 0x76c35e; continue;
      case 0x76c35e:
        R.ecx = ((R.eax >>> 0)) | 0; // 76c35e: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 76c360: call 0x68d020
        pc = 0x76c369; continue; // 76c365: jmp 0x76c369
      case 0x76c367:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76c367: xor eax, eax
        pc = 0x76c369; continue;
      case 0x76c369:
        R.m.w8(((R.esp + 0x8d8) | 0) >>> 0, 0x2); // 76c369: mov byte ptr [esp + 0x8d8], 2
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 76c371: mov dword ptr [ebx], eax
        pc = 0x76c373; continue;
      case 0x76c373:
        R.ecx = (((R.esp + 0xdc) | 0)) | 0; // 76c373: lea ecx, [esp + 0xdc]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 76c37a: call 0x54a110
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76c37f: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76c383: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0xd8) | 0) >>> 0, (R.ecx >>> 0)); // 76c385: mov dword ptr [esp + 0xd8], ecx
        R.ecx = (((R.esp + 0xdc) | 0)) | 0; // 76c38c: lea ecx, [esp + 0xdc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 76c393: mov eax, dword ptr [edx]
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 76c395: lea edx, [esp + 0x50]
        R.m.w32(((R.esp + 0xd4) | 0) >>> 0, (R.eax >>> 0)); // 76c399: mov dword ptr [esp + 0xd4], eax
        R.eax = (((R.esp + 0x60) | 0)) | 0; // 76c3a0: lea eax, [esp + 0x60]
        R.push((R.edx >>> 0)); // 76c3a4: push edx
        R.push((R.eax >>> 0)); // 76c3a5: push eax
        R.m.w8(((R.esp + 0x8e0) | 0) >>> 0, 0x4); // 76c3a6: mov byte ptr [esp + 0x8e0], 4
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76c3ae: call 0x417c10
        R.ecx = (((R.esp + 0xd4) | 0)) | 0; // 76c3b3: lea ecx, [esp + 0xd4]
        R.push(0x12); // 76c3ba: push 0x12
        R.push((R.ecx >>> 0)); // 76c3bc: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 76c3bd: mov ecx, dword ptr [ebx]
        R.m.w16(((R.esp + 0xec) | 0) >>> 0, 0x3e8); // 76c3bf: mov word ptr [esp + 0xec], 0x3e8
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 76c3c9: call 0x68d0d0
        R.m.w32(((R.esp + 0x8d8) | 0) >>> 0, 0xffffffff); // 76c3ce: mov dword ptr [esp + 0x8d8], 0xffffffff
        pc = 0x76c3d9; continue;
      case 0x76c3d9:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 76c3d9: test edi, edi
        if (R.zf) { pc = 0x76c502; continue; } // 76c3db: je 0x76c502
        pc = 0x76c3e1; continue;
      case 0x76c3e1:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8e4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76c3e1: mov bl, byte ptr [esp + 0x8e4]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 76c3e8: cmp bl, 1
        if (R.zf) { pc = 0x76c423; continue; } // 76c3eb: je 0x76c423
        pc = 0x76c3ed; continue;
      case 0x76c3ed:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 76c3ed: cmp bl, 2
        if (R.zf) { pc = 0x76c423; continue; } // 76c3f0: je 0x76c423
        pc = 0x76c3f2; continue;
      case 0x76c3f2:
        R.eax = (R.m.u32(((R.esp + 0x8ec) | 0) >>> 0)) | 0; // 76c3f2: mov eax, dword ptr [esp + 0x8ec]
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 76c3f9: lea ecx, [esp + 0x50]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76c3fd: mov dx, word ptr [eax + 0x28]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76c401: mov ax, word ptr [eax + 0x2a]
        R.push((R.edx >>> 0)); // 76c405: push edx
        R.push((R.eax >>> 0)); // 76c406: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 76c407: call 0x549ef0
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76c40c: mov edx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 76c410: push eax
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76c411: movsx ecx, bl
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 76c414: lea eax, [esp + 0x64]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 76c418: lea ecx, [ecx + ecx*4]
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 76c41b: lea edi, [edx + ecx*4]
        pc = 0x76c52c; continue; // 76c41e: jmp 0x76c52c
      case 0x76c423:
        R.ecx = (R.m.u32(((0x9cf7a0) | 0) >>> 0)) | 0; // 76c423: mov ecx, dword ptr [0x9cf7a0]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 76c429: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 76c42b: cmp eax, ecx
        if (!R.zf) { pc = 0x76c453; continue; } // 76c42d: jne 0x76c453
        pc = 0x76c42f; continue;
      case 0x76c42f:
        R.edx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 76c42f: mov edx, dword ptr [edi + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 76c432: mov eax, dword ptr [edx + 0x53]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76c435: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76c437: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.eax + 0x36) | 0) >>> 0)) | 0; // 76c43b: mov edx, dword ptr [eax + 0x36]
        R.m.w8(((R.ecx + R.edx) | 0) >>> 0, 0x1); // 76c43e: mov byte ptr [ecx + edx], 1
        R.ecx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 76c442: mov ecx, dword ptr [edi + 0x20]
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 76c445: mov edx, dword ptr [ecx + 0x53]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 76c448: mov ecx, dword ptr [edx]
        R.edx = (R.m.u32(((R.eax + 0x36) | 0) >>> 0)) | 0; // 76c44a: mov edx, dword ptr [eax + 0x36]
        R.m.w8(((R.ecx + R.edx) | 0) >>> 0, 0x1); // 76c44d: mov byte ptr [ecx + edx], 1
        pc = 0x76c4a7; continue; // 76c451: jmp 0x76c4a7
      case 0x76c453:
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 76c453: mov eax, dword ptr [edi + 0x1c]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76c456: mov esi, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 76c45a: mov eax, dword ptr [eax + 0x53]
        R.edx = (R.m.u32(((R.esi + 0x36) | 0) >>> 0)) | 0; // 76c45d: mov edx, dword ptr [esi + 0x36]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76c460: mov ecx, dword ptr [eax]
        R.sub(R.m.u8(((R.ecx + R.edx) | 0) >>> 0), 0x0, 8); // 76c462: cmp byte ptr [ecx + edx], 0
        if (R.zf) { pc = 0x76c470; continue; } // 76c466: je 0x76c470
        pc = 0x76c468; continue;
      case 0x76c468:
        R.push((R.eax >>> 0)); // 76c468: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 76c469: mov ecx, esi
        R.call(0x76d880, { n: 1, thisEcx: true, calleeClean: true }); // 76c46b: call 0x76d880
        pc = 0x76c470; continue;
      case 0x76c470:
        R.eax = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 76c470: mov eax, dword ptr [edi + 0x20]
        R.edx = (R.m.u32(((R.esi + 0x36) | 0) >>> 0)) | 0; // 76c473: mov edx, dword ptr [esi + 0x36]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 76c476: mov eax, dword ptr [eax + 0x53]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76c479: mov ecx, dword ptr [eax]
        R.sub(R.m.u8(((R.ecx + R.edx) | 0) >>> 0), 0x0, 8); // 76c47b: cmp byte ptr [ecx + edx], 0
        if (R.zf) { pc = 0x76c489; continue; } // 76c47f: je 0x76c489
        pc = 0x76c481; continue;
      case 0x76c481:
        R.push((R.eax >>> 0)); // 76c481: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 76c482: mov ecx, esi
        R.call(0x76d880, { n: 1, thisEcx: true, calleeClean: true }); // 76c484: call 0x76d880
        pc = 0x76c489; continue;
      case 0x76c489:
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 76c489: mov eax, dword ptr [edi + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 76c48c: mov ecx, dword ptr [eax + 0x53]
        R.eax = (R.m.u32(((R.esi + 0x36) | 0) >>> 0)) | 0; // 76c48f: mov eax, dword ptr [esi + 0x36]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 76c492: mov edx, dword ptr [ecx]
        R.m.w8(((R.edx + R.eax) | 0) >>> 0, 0x0); // 76c494: mov byte ptr [edx + eax], 0
        R.ecx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 76c498: mov ecx, dword ptr [edi + 0x20]
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 76c49b: mov edx, dword ptr [ecx + 0x53]
        R.ecx = (R.m.u32(((R.esi + 0x36) | 0) >>> 0)) | 0; // 76c49e: mov ecx, dword ptr [esi + 0x36]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 76c4a1: mov eax, dword ptr [edx]
        R.m.w8(((R.eax + R.ecx) | 0) >>> 0, 0x0); // 76c4a3: mov byte ptr [eax + ecx], 0
        pc = 0x76c4a7; continue;
      case 0x76c4a7:
        R.eax = (R.m.u32(((R.esp + 0x8ec) | 0) >>> 0)) | 0; // 76c4a7: mov eax, dword ptr [esp + 0x8ec]
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 76c4ae: lea ecx, [esp + 0x50]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76c4b2: mov dx, word ptr [eax + 0x28]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76c4b6: mov ax, word ptr [eax + 0x2a]
        R.push((R.edx >>> 0)); // 76c4ba: push edx
        R.push((R.eax >>> 0)); // 76c4bb: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 76c4bc: call 0x549ef0
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 76c4c1: lea ecx, [esp + 0x60]
        R.push(0x1); // 76c4c5: push 1
        R.push((R.ecx >>> 0)); // 76c4c7: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 76c4c8: mov ecx, eax
        R.m.w32(((R.esp + 0x8e0) | 0) >>> 0, 0x5); // 76c4ca: mov dword ptr [esp + 0x8e0], 5
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 76c4d5: call 0x54c8e0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76c4da: movsx ecx, bl
        R.push((R.eax >>> 0)); // 76c4dd: push eax
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 76c4de: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 76c4e1: mov ecx, dword ptr [esp + 0x1c]
        R.edi = (((R.ecx + R.edx * 4) | 0)) | 0; // 76c4e5: lea edi, [ecx + edx*4]
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 76c4e8: lea edx, [esp + 0x40]
        R.push((R.edx >>> 0)); // 76c4ec: push edx
        R.ecx = (((R.edi + 0x3a) | 0)) | 0; // 76c4ed: lea ecx, [edi + 0x3a]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76c4f0: call 0x417c10
        R.m.w32(((R.esp + 0x8d8) | 0) >>> 0, 0xffffffff); // 76c4f5: mov dword ptr [esp + 0x8d8], 0xffffffff
        pc = 0x76c535; continue; // 76c500: jmp 0x76c535
      case 0x76c502:
        R.ecx = (R.m.u32(((R.esp + 0x8e8) | 0) >>> 0)) | 0; // 76c502: mov ecx, dword ptr [esp + 0x8e8]
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 76c509: lea eax, [esp + 0x50]
        R.push(0x1); // 76c50d: push 1
        R.push((R.eax >>> 0)); // 76c50f: push eax
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 76c510: call 0x54c8e0
        R.ecx = (((R.m.u8(((R.esp + 0x8e4) | 0) >>> 0)) << 24 >> 24)) | 0; // 76c515: movsx ecx, byte ptr [esp + 0x8e4]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76c51d: mov edx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 76c521: push eax
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 76c522: lea ecx, [ecx + ecx*4]
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 76c525: lea eax, [esp + 0x64]
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 76c529: lea edi, [edx + ecx*4]
        pc = 0x76c52c; continue;
      case 0x76c52c:
        R.push((R.eax >>> 0)); // 76c52c: push eax
        R.ecx = (((R.edi + 0x3a) | 0)) | 0; // 76c52d: lea ecx, [edi + 0x3a]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76c530: call 0x417c10
        pc = 0x76c535; continue;
      case 0x76c535:
        R.ecx = (R.m.u32(((R.esp + 0x8e8) | 0) >>> 0)) | 0; // 76c535: mov ecx, dword ptr [esp + 0x8e8]
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 76c53c: lea edx, [esp + 0x50]
        R.push((R.ecx >>> 0)); // 76c540: push ecx
        R.push((R.edx >>> 0)); // 76c541: push edx
        R.ecx = (((R.edi + 0x32) | 0)) | 0; // 76c542: lea ecx, [edi + 0x32]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76c545: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x8e4) | 0) >>> 0)) | 0; // 76c54a: mov edx, dword ptr [esp + 0x8e4]
        R.eax = (((R.edi + 0x43) | 0)) | 0; // 76c551: lea eax, [edi + 0x43]
        R.ecx = (((R.edi + 0x42) | 0)) | 0; // 76c554: lea ecx, [edi + 0x42]
        R.push((R.eax >>> 0)); // 76c557: push eax
        R.eax = (R.m.u32(((R.esp + 0x8f0) | 0) >>> 0)) | 0; // 76c558: mov eax, dword ptr [esp + 0x8f0]
        R.push((R.ecx >>> 0)); // 76c55f: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 76c560: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 76c564: push edx
        R.push((R.eax >>> 0)); // 76c565: push eax
        R.call(0x76d430, { n: 4, thisEcx: false, calleeClean: true }); // 76c566: call 0x76d430
        R.ecx = (R.m.u32(((R.esp + 0x8e0) | 0) >>> 0)) | 0; // 76c56b: mov ecx, dword ptr [esp + 0x8e0]
        R.push((R.ecx >>> 0)); // 76c572: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 76c573: call 0x53b3d0
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76c578: mov esi, dword ptr [esp + 0x14]
        R.ebx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 76c57c: mov ebx, dword ptr [eax + 0xcf]
        R.push(0x0); // 76c582: push 0
        R.push(0x0); // 76c584: push 0
        R.push(0x1); // 76c586: push 1
        R.push(0x0); // 76c588: push 0
        R.push((R.esi >>> 0)); // 76c58a: push esi
        R.call(0x600a50, { n: 6, thisEcx: false, calleeClean: false }); // 76c58b: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 76c590: add esp, 0x18
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c593: test eax, eax
        if (R.zf) { pc = 0x76c5b4; continue; } // 76c595: je 0x76c5b4
        pc = 0x76c597; continue;
      case 0x76c597:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8e4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76c597: mov al, byte ptr [esp + 0x8e4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76c59e: test al, al
        if (R.zf) { pc = 0x76c614; continue; } // 76c5a0: je 0x76c614
        pc = 0x76c5a2; continue;
      case 0x76c5a2:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 76c5a2: mov ecx, dword ptr [0xb63c98]
        R.push(0x0); // 76c5a8: push 0
        R.push((R.ebx >>> 0)); // 76c5aa: push ebx
        R.call(0x5fd6b0, { n: 2, thisEcx: false, calleeClean: true }); // 76c5ab: call 0x5fd6b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c5b0: test eax, eax
        if (!R.zf) { pc = 0x76c614; continue; } // 76c5b2: jne 0x76c614
        pc = 0x76c5b4; continue;
      case 0x76c5b4:
        R.push((R.esi >>> 0)); // 76c5b4: push esi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76c5b5: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76c5ba: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c5bd: test eax, eax
        if (R.zf) { pc = 0x76c6ae; continue; } // 76c5bf: je 0x76c6ae
        pc = 0x76c5c5; continue;
      case 0x76c5c5:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76c5c5: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0xcf) | 0) >>> 0)) | 0; // 76c5c9: mov eax, dword ptr [edx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c5cf: test eax, eax
        if (!R.zf) { pc = 0x76c6ae; continue; } // 76c5d1: jne 0x76c6ae
        pc = 0x76c5d7; continue;
      case 0x76c5d7:
        R.eax = ((R.edx >>> 0)) | 0; // 76c5d7: mov eax, edx
        R.push(0x0); // 76c5d9: push 0
        R.push(0x0); // 76c5db: push 0
        R.push(0x1); // 76c5dd: push 1
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 76c5df: mov ecx, dword ptr [eax + 0x53]
        R.push(0x0); // 76c5e2: push 0
        R.push((R.ecx >>> 0)); // 76c5e4: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 76c5e5: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76c5ea: add esp, 4
        R.push((R.eax >>> 0)); // 76c5ed: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 76c5ee: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76c5f3: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c5f6: test eax, eax
        if (R.zf) { pc = 0x76c6ae; continue; } // 76c5f8: je 0x76c6ae
        pc = 0x76c5fe; continue;
      case 0x76c5fe:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 76c5fe: mov ecx, dword ptr [0xb63c98]
        R.push(0x0); // 76c604: push 0
        R.push((R.ebx >>> 0)); // 76c606: push ebx
        R.call(0x5fd6b0, { n: 2, thisEcx: false, calleeClean: true }); // 76c607: call 0x5fd6b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c60c: test eax, eax
        if (R.zf) { pc = 0x76c6ae; continue; } // 76c60e: je 0x76c6ae
        pc = 0x76c614; continue;
      case 0x76c614:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76c614: mov edx, dword ptr [esp + 0x10]
        R.ebp = (0x32) | 0; // 76c618: mov ebp, 0x32
        R.esi = (((R.edx + 0xd7) | 0)) | 0; // 76c61d: lea esi, [edx + 0xd7]
        pc = 0x76c623; continue;
      case 0x76c623:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76c623: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c625: test eax, eax
        if (R.zf) { pc = 0x76c69f; continue; } // 76c627: je 0x76c69f
        pc = 0x76c629; continue;
      case 0x76c629:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 76c629: mov ecx, dword ptr [0xb63d28]
        R.push((R.eax >>> 0)); // 76c62f: push eax
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 76c630: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 76c635: cmp al, 2
        if (!R.zf) { pc = 0x76c69f; continue; } // 76c637: jne 0x76c69f
        pc = 0x76c639; continue;
      case 0x76c639:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76c639: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76c63b: mov cl, byte ptr [esp + 0x48]
        R.logic(R.m.u8(((R.eax + 0x5e) | 0) >>> 0) & ((R.ecx >>> 0) & 0xff), 8); // 76c63f: test byte ptr [eax + 0x5e], cl
        if (R.zf) { pc = 0x76c69f; continue; } // 76c642: je 0x76c69f
        pc = 0x76c644; continue;
      case 0x76c644:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 76c644: mov ecx, dword ptr [0xb63d28]
        R.push((R.eax >>> 0)); // 76c64a: push eax
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 76c64b: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c650: test eax, eax
        if (R.zf) { pc = 0x76c69f; continue; } // 76c652: je 0x76c69f
        pc = 0x76c654; continue;
      case 0x76c654:
        R.sub(R.m.u16(((R.eax + 0x2e) | 0) >>> 0), 0xa, 16); // 76c654: cmp word ptr [eax + 0x2e], 0xa
        if (R.cLE) { pc = 0x76c69f; continue; } // 76c659: jle 0x76c69f
        pc = 0x76c65b; continue;
      case 0x76c65b:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 76c65b: mov edx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76c65f: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76c661: mov ecx, dword ptr [esp + 0x10]
        R.push(0x1); // 76c665: push 1
        R.push((R.edx >>> 0)); // 76c667: push edx
        R.push((R.eax >>> 0)); // 76c668: push eax
        R.push((R.ecx >>> 0)); // 76c669: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 76c66a: mov ecx, dword ptr [0xde1d08]
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 76c670: call 0x896c60
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76c675: mov eax, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76c677: mov dl, byte ptr [eax + 0x5e]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3, 8)) & 0xff) << 0)) | 0; // 76c67a: and dl, 3
        R.m.w8(((R.eax + 0x5e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 76c67d: mov byte ptr [eax + 0x5e], dl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76c680: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, 0x0); // 76c682: mov dword ptr [edx + 0x24], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76c689: mov eax, dword ptr [esi]
        R.sub(R.m.u8(((R.eax + 0x28) | 0) >>> 0), 0xc, 8); // 76c68b: cmp byte ptr [eax + 0x28], 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 76c68f: setne cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 76c692: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x5, 32)) | 0; // 76c693: and ecx, 5
        R.m.w8(((R.eax + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 76c696: mov byte ptr [eax + 0x28], cl
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 76c699: mov dword ptr [esi], 0
        pc = 0x76c69f; continue;
      case 0x76c69f:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 76c69f: add esi, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 76c6a2: dec ebp
        if (!R.zf) { pc = 0x76c623; continue; } // 76c6a3: jne 0x76c623
        pc = 0x76c6a9; continue;
      case 0x76c6a9:
        R.ebp = (0xc) | 0; // 76c6a9: mov ebp, 0xc
        pc = 0x76c6ae; continue;
      case 0x76c6ae:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76c6ae: mov esi, dword ptr [esp + 0x10]
        R.push(0x0); // 76c6b2: push 0
        R.push(0x0); // 76c6b4: push 0
        R.push(0x1); // 76c6b6: push 1
        R.push(0x0); // 76c6b8: push 0
        R.push((R.esi >>> 0)); // 76c6ba: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 76c6bb: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76c6c0: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c6c3: test eax, eax
        if (R.zf) { pc = 0x76c6e4; continue; } // 76c6c5: je 0x76c6e4
        pc = 0x76c6c7; continue;
      case 0x76c6c7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8e4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76c6c7: mov al, byte ptr [esp + 0x8e4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76c6ce: test al, al
        if (R.zf) { pc = 0x76c72e; continue; } // 76c6d0: je 0x76c72e
        pc = 0x76c6d2; continue;
      case 0x76c6d2:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 76c6d2: mov ecx, dword ptr [0xb63c98]
        R.push(0x0); // 76c6d8: push 0
        R.push((R.ebx >>> 0)); // 76c6da: push ebx
        R.call(0x5fd6b0, { n: 2, thisEcx: false, calleeClean: true }); // 76c6db: call 0x5fd6b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c6e0: test eax, eax
        if (!R.zf) { pc = 0x76c72e; continue; } // 76c6e2: jne 0x76c72e
        pc = 0x76c6e4; continue;
      case 0x76c6e4:
        R.push((R.esi >>> 0)); // 76c6e4: push esi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76c6e5: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76c6ea: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c6ed: test eax, eax
        if (R.zf) { pc = 0x76c74e; continue; } // 76c6ef: je 0x76c74e
        pc = 0x76c6f1; continue;
      case 0x76c6f1:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 76c6f1: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c6f7: test eax, eax
        if (!R.zf) { pc = 0x76c74e; continue; } // 76c6f9: jne 0x76c74e
        pc = 0x76c6fb; continue;
      case 0x76c6fb:
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 76c6fb: mov ecx, dword ptr [esi + 0x53]
        R.push(0x0); // 76c6fe: push 0
        R.push(0x0); // 76c700: push 0
        R.push(0x1); // 76c702: push 1
        R.push(0x0); // 76c704: push 0
        R.push((R.ecx >>> 0)); // 76c706: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 76c707: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76c70c: add esp, 4
        R.push((R.eax >>> 0)); // 76c70f: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 76c710: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76c715: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c718: test eax, eax
        if (R.zf) { pc = 0x76c74e; continue; } // 76c71a: je 0x76c74e
        pc = 0x76c71c; continue;
      case 0x76c71c:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 76c71c: mov ecx, dword ptr [0xb63c98]
        R.push(0x0); // 76c722: push 0
        R.push((R.ebx >>> 0)); // 76c724: push ebx
        R.call(0x5fd6b0, { n: 2, thisEcx: false, calleeClean: true }); // 76c725: call 0x5fd6b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c72a: test eax, eax
        if (R.zf) { pc = 0x76c74e; continue; } // 76c72c: je 0x76c74e
        pc = 0x76c72e; continue;
      case 0x76c72e:
        R.edx = (R.m.u32(((R.esp + 0x8ec) | 0) >>> 0)) | 0; // 76c72e: mov edx, dword ptr [esp + 0x8ec]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 76c735: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76c739: mov ecx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 76c73d: push edx
        R.push((R.eax >>> 0)); // 76c73e: push eax
        R.push((R.esi >>> 0)); // 76c73f: push esi
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, 0x0); // 76c740: mov byte ptr [edi + 0x44], 0
        R.call(0x76f1a0, { n: 3, thisEcx: true, calleeClean: true }); // 76c744: call 0x76f1a0
        pc = 0x76d40e; continue; // 76c749: jmp 0x76d40e
      case 0x76c74e:
        R.edx = (R.m.u32(((R.esp + 0x8e4) | 0) >>> 0)) | 0; // 76c74e: mov edx, dword ptr [esp + 0x8e4]
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76c755: movsx eax, dl
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 76c758: lea ecx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76c75b: mov eax, dword ptr [esp + 0x18]
        R.eax = (((R.eax + R.ecx * 4 + 0x42) | 0)) | 0; // 76c75f: lea eax, [eax + ecx*4 + 0x42]
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 76c763: mov dword ptr [esp + 0x6c], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76c767: mov al, byte ptr [eax]
        R.sub(((R.eax >>> 0) & 0xff), 0x1a, 8); // 76c769: cmp al, 0x1a
        if (!R.zf) { pc = 0x76c859; continue; } // 76c76b: jne 0x76c859
        pc = 0x76c771; continue;
      case 0x76c771:
        R.eax = (0x1) | 0; // 76c771: mov eax, 1
        R.m.w16(((R.esp + 0x80) | 0) >>> 0, 0x84); // 76c776: mov word ptr [esp + 0x80], 0x84
        R.m.w16(((R.esp + 0x70) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c780: mov word ptr [esp + 0x70], ax
        R.m.w16(((R.esp + 0x72) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c785: mov word ptr [esp + 0x72], ax
        R.m.w16(((R.esp + 0x74) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c78a: mov word ptr [esp + 0x74], ax
        R.eax = (0x202) | 0; // 76c78f: mov eax, 0x202
        R.m.w16(((R.esp + 0x76) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c794: mov word ptr [esp + 0x76], ax
        R.m.w16(((R.esp + 0x78) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c799: mov word ptr [esp + 0x78], ax
        R.eax = (0x204) | 0; // 76c79e: mov eax, 0x204
        R.m.w16(((R.esp + 0x82) | 0) >>> 0, 0x804); // 76c7a3: mov word ptr [esp + 0x82], 0x804
        R.m.w16(((R.esp + 0x7a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c7ad: mov word ptr [esp + 0x7a], ax
        R.m.w16(((R.esp + 0x7c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c7b2: mov word ptr [esp + 0x7c], ax
        R.m.w16(((R.esp + 0x7e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c7b7: mov word ptr [esp + 0x7e], ax
        R.eax = (0x210) | 0; // 76c7bc: mov eax, 0x210
        R.m.w16(((R.esp + 0x8a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c7c1: mov word ptr [esp + 0x8a], ax
        R.m.w16(((R.esp + 0x8c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c7c9: mov word ptr [esp + 0x8c], ax
        R.m.w16(((R.esp + 0x8e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c7d1: mov word ptr [esp + 0x8e], ax
        R.eax = (0x240) | 0; // 76c7d9: mov eax, 0x240
        R.m.w16(((R.esp + 0x84) | 0) >>> 0, 0x88); // 76c7de: mov word ptr [esp + 0x84], 0x88
        R.m.w16(((R.esp + 0x86) | 0) >>> 0, 0x808); // 76c7e8: mov word ptr [esp + 0x86], 0x808
        R.m.w16(((R.esp + 0x88) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 76c7f2: mov word ptr [esp + 0x88], bp
        R.m.w16(((R.esp + 0x90) | 0) >>> 0, 0x220); // 76c7fa: mov word ptr [esp + 0x90], 0x220
        R.m.w16(((R.esp + 0x92) | 0) >>> 0, 0x90); // 76c804: mov word ptr [esp + 0x92], 0x90
        R.m.w16(((R.esp + 0x94) | 0) >>> 0, 0x810); // 76c80e: mov word ptr [esp + 0x94], 0x810
        R.m.w16(((R.esp + 0x96) | 0) >>> 0, 0xa0); // 76c818: mov word ptr [esp + 0x96], 0xa0
        R.m.w16(((R.esp + 0x98) | 0) >>> 0, 0x820); // 76c822: mov word ptr [esp + 0x98], 0x820
        R.m.w16(((R.esp + 0x9a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c82c: mov word ptr [esp + 0x9a], ax
        R.m.w16(((R.esp + 0x9c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c834: mov word ptr [esp + 0x9c], ax
        R.m.w16(((R.esp + 0x9e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c83c: mov word ptr [esp + 0x9e], ax
        R.m.w16(((R.esp + 0xa0) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c844: mov word ptr [esp + 0xa0], ax
        R.m.w16(((R.esp + 0xa2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c84c: mov word ptr [esp + 0xa2], ax
        pc = 0x76c9e6; continue; // 76c854: jmp 0x76c9e6
      case 0x76c859:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 76c859: cmp al, 0x18
        R.eax = (0x1) | 0; // 76c85b: mov eax, 1
        R.m.w16(((R.esp + 0x70) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c860: mov word ptr [esp + 0x70], ax
        R.m.w16(((R.esp + 0x72) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c865: mov word ptr [esp + 0x72], ax
        if (!R.zf) { pc = 0x76c939; continue; } // 76c86a: jne 0x76c939
        pc = 0x76c870; continue;
      case 0x76c870:
        R.eax = (0x202) | 0; // 76c870: mov eax, 0x202
        R.m.w16(((R.esp + 0x7e) | 0) >>> 0, 0x84); // 76c875: mov word ptr [esp + 0x7e], 0x84
        R.m.w16(((R.esp + 0x74) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c87c: mov word ptr [esp + 0x74], ax
        R.m.w16(((R.esp + 0x76) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c881: mov word ptr [esp + 0x76], ax
        R.eax = (0x204) | 0; // 76c886: mov eax, 0x204
        R.m.w16(((R.esp + 0x80) | 0) >>> 0, 0x804); // 76c88b: mov word ptr [esp + 0x80], 0x804
        R.m.w16(((R.esp + 0x78) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c895: mov word ptr [esp + 0x78], ax
        R.m.w16(((R.esp + 0x7a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c89a: mov word ptr [esp + 0x7a], ax
        R.m.w16(((R.esp + 0x7c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c89f: mov word ptr [esp + 0x7c], ax
        R.eax = (0x210) | 0; // 76c8a4: mov eax, 0x210
        R.m.w16(((R.esp + 0x88) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c8a9: mov word ptr [esp + 0x88], ax
        R.m.w16(((R.esp + 0x8a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c8b1: mov word ptr [esp + 0x8a], ax
        R.m.w16(((R.esp + 0x8c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c8b9: mov word ptr [esp + 0x8c], ax
        R.eax = (0x240) | 0; // 76c8c1: mov eax, 0x240
        R.m.w16(((R.esp + 0x82) | 0) >>> 0, 0x88); // 76c8c6: mov word ptr [esp + 0x82], 0x88
        R.m.w16(((R.esp + 0x84) | 0) >>> 0, 0x808); // 76c8d0: mov word ptr [esp + 0x84], 0x808
        R.m.w16(((R.esp + 0x86) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 76c8da: mov word ptr [esp + 0x86], bp
        R.m.w16(((R.esp + 0x8e) | 0) >>> 0, 0x220); // 76c8e2: mov word ptr [esp + 0x8e], 0x220
        R.m.w16(((R.esp + 0x90) | 0) >>> 0, 0x90); // 76c8ec: mov word ptr [esp + 0x90], 0x90
        R.m.w16(((R.esp + 0x92) | 0) >>> 0, 0x810); // 76c8f6: mov word ptr [esp + 0x92], 0x810
        R.m.w16(((R.esp + 0x94) | 0) >>> 0, 0xa0); // 76c900: mov word ptr [esp + 0x94], 0xa0
        R.m.w16(((R.esp + 0x96) | 0) >>> 0, 0x820); // 76c90a: mov word ptr [esp + 0x96], 0x820
        R.m.w16(((R.esp + 0x98) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c914: mov word ptr [esp + 0x98], ax
        R.m.w16(((R.esp + 0x9a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c91c: mov word ptr [esp + 0x9a], ax
        R.m.w16(((R.esp + 0x9c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c924: mov word ptr [esp + 0x9c], ax
        R.m.w16(((R.esp + 0x9e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c92c: mov word ptr [esp + 0x9e], ax
        pc = 0x76c9e6; continue; // 76c934: jmp 0x76c9e6
      case 0x76c939:
        for (let k = 0x9c; k < 0xd4; k += 2) R.m.w16(((R.esp + k) | 0) >>> 0, 0x240); R.m.w16(((R.esp + 0x74) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c939: mov word ptr [esp + 0x74], ax
        R.eax = (0x204) | 0; // 76c93e: mov eax, 0x204
        R.m.w16(((R.esp + 0x78) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c943: mov word ptr [esp + 0x78], ax
        R.m.w16(((R.esp + 0x7a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c948: mov word ptr [esp + 0x7a], ax
        R.m.w16(((R.esp + 0x7c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c94d: mov word ptr [esp + 0x7c], ax
        R.m.w16(((R.esp + 0x7e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c952: mov word ptr [esp + 0x7e], ax
        R.eax = (0x210) | 0; // 76c957: mov eax, 0x210
        R.m.w16(((R.esp + 0x76) | 0) >>> 0, 0x202); // 76c95c: mov word ptr [esp + 0x76], 0x202
        R.m.w16(((R.esp + 0x86) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c963: mov word ptr [esp + 0x86], ax
        R.m.w16(((R.esp + 0x88) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c96b: mov word ptr [esp + 0x88], ax
        R.eax = (0x240) | 0; // 76c973: mov eax, 0x240
        R.m.w16(((R.esp + 0x80) | 0) >>> 0, 0x84); // 76c978: mov word ptr [esp + 0x80], 0x84
        R.m.w16(((R.esp + 0x82) | 0) >>> 0, 0x804); // 76c982: mov word ptr [esp + 0x82], 0x804
        R.m.w16(((R.esp + 0x84) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 76c98c: mov word ptr [esp + 0x84], bp
        R.m.w16(((R.esp + 0x8a) | 0) >>> 0, 0x220); // 76c994: mov word ptr [esp + 0x8a], 0x220
        R.m.w16(((R.esp + 0x8c) | 0) >>> 0, 0x90); // 76c99e: mov word ptr [esp + 0x8c], 0x90
        R.m.w16(((R.esp + 0x8e) | 0) >>> 0, 0x810); // 76c9a8: mov word ptr [esp + 0x8e], 0x810
        R.m.w16(((R.esp + 0x90) | 0) >>> 0, 0xa0); // 76c9b2: mov word ptr [esp + 0x90], 0xa0
        R.m.w16(((R.esp + 0x92) | 0) >>> 0, 0x820); // 76c9bc: mov word ptr [esp + 0x92], 0x820
        R.m.w16(((R.esp + 0x94) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c9c6: mov word ptr [esp + 0x94], ax
        R.m.w16(((R.esp + 0x96) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c9ce: mov word ptr [esp + 0x96], ax
        R.m.w16(((R.esp + 0x98) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c9d6: mov word ptr [esp + 0x98], ax
        R.m.w16(((R.esp + 0x9a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76c9de: mov word ptr [esp + 0x9a], ax
        pc = 0x76c9e6; continue;
      case 0x76c9e6:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76c9e6: mov ebp, dword ptr [esp + 0x10]
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 76c9ea: mov ebx, dword ptr [esp + 0x28]
        R.edi = (0x32) | 0; // 76c9ee: mov edi, 0x32
        R.esi = (((R.ebp + 0xd7) | 0)) | 0; // 76c9f3: lea esi, [ebp + 0xd7]
        pc = 0x76c9f9; continue;
      case 0x76c9f9:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76c9f9: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76c9fb: test eax, eax
        if (R.zf) { pc = 0x76caab; continue; } // 76c9fd: je 0x76caab
        pc = 0x76ca03; continue;
      case 0x76ca03:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.ebp >>> 0), 32); // 76ca03: cmp dword ptr [eax + 0x24], ebp
        if (R.zf) { pc = 0x76ca1d; continue; } // 76ca06: je 0x76ca1d
        pc = 0x76ca08; continue;
      case 0x76ca08:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 76ca08: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 76ca0e: push 1
        R.push((R.ebx >>> 0)); // 76ca10: push ebx
        R.push((R.eax >>> 0)); // 76ca11: push eax
        R.push((R.ebp >>> 0)); // 76ca12: push ebp
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 76ca13: call 0x896c60
        pc = 0x76ca9e; continue; // 76ca18: jmp 0x76ca9e
      case 0x76ca1d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76ca1d: mov cl, byte ptr [esp + 0x48]
        R.logic(R.m.u8(((R.eax + 0x5e) | 0) >>> 0) & ((R.ecx >>> 0) & 0xff), 8); // 76ca21: test byte ptr [eax + 0x5e], cl
        if (R.zf) { pc = 0x76ca59; continue; } // 76ca24: je 0x76ca59
        pc = 0x76ca26; continue;
      case 0x76ca26:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 76ca26: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 76ca2c: push 1
        R.push((R.ebx >>> 0)); // 76ca2e: push ebx
        R.push((R.eax >>> 0)); // 76ca2f: push eax
        R.push((R.ebp >>> 0)); // 76ca30: push ebp
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 76ca31: call 0x896c60
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76ca36: mov eax, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76ca38: mov dl, byte ptr [eax + 0x5e]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3, 8)) & 0xff) << 0)) | 0; // 76ca3b: and dl, 3
        R.m.w8(((R.eax + 0x5e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 76ca3e: mov byte ptr [eax + 0x5e], dl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76ca41: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, 0x0); // 76ca43: mov dword ptr [edx + 0x24], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76ca4a: mov eax, dword ptr [esi]
        R.sub(R.m.u8(((R.eax + 0x28) | 0) >>> 0), 0xc, 8); // 76ca4c: cmp byte ptr [eax + 0x28], 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 76ca50: setne cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 76ca53: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x5, 32)) | 0; // 76ca54: and ecx, 5
        pc = 0x76ca9b; continue; // 76ca57: jmp 0x76ca9b
      case 0x76ca59:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 76ca59: test dl, dl
        if (!R.zf) { pc = 0x76caab; continue; } // 76ca5b: jne 0x76caab
        pc = 0x76ca5d; continue;
      case 0x76ca5d:
        R.ecx = (R.m.u32(((R.esp + 0x8ec) | 0) >>> 0)) | 0; // 76ca5d: mov ecx, dword ptr [esp + 0x8ec]
        R.logic(R.m.u8(((R.ecx + 0x4e) | 0) >>> 0) & 0x1, 8); // 76ca64: test byte ptr [ecx + 0x4e], 1
        if (R.zf) { pc = 0x76caab; continue; } // 76ca68: je 0x76caab
        pc = 0x76ca6a; continue;
      case 0x76ca6a:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 76ca6a: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 76ca70: push 1
        R.push((R.ebx >>> 0)); // 76ca72: push ebx
        R.push((R.eax >>> 0)); // 76ca73: push eax
        R.push((R.ebp >>> 0)); // 76ca74: push ebp
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 76ca75: call 0x896c60
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76ca7a: mov eax, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76ca7c: mov dl, byte ptr [eax + 0x5e]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3, 8)) & 0xff) << 0)) | 0; // 76ca7f: and dl, 3
        R.m.w8(((R.eax + 0x5e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 76ca82: mov byte ptr [eax + 0x5e], dl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76ca85: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, 0x0); // 76ca87: mov dword ptr [edx + 0x24], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76ca8e: mov eax, dword ptr [esi]
        R.sub(R.m.u8(((R.eax + 0x28) | 0) >>> 0), 0xc, 8); // 76ca90: cmp byte ptr [eax + 0x28], 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 76ca94: setne cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 76ca97: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xb, 32)) | 0; // 76ca98: and ecx, 0xb
        pc = 0x76ca9b; continue;
      case 0x76ca9b:
        R.m.w8(((R.eax + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 76ca9b: mov byte ptr [eax + 0x28], cl
        pc = 0x76ca9e; continue;
      case 0x76ca9e:
        R.edx = (R.m.u32(((R.esp + 0x8e4) | 0) >>> 0)) | 0; // 76ca9e: mov edx, dword ptr [esp + 0x8e4]
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 76caa5: mov dword ptr [esi], 0
        pc = 0x76caab; continue;
      case 0x76caab:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 76caab: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 76caae: dec edi
        if (!R.zf) { pc = 0x76c9f9; continue; } // 76caaf: jne 0x76c9f9
        pc = 0x76cab5; continue;
      case 0x76cab5:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 76cab5: cmp dl, 2
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 76cab8: mov dword ptr [esp + 0x24], esi
        if (!R.zf) { pc = 0x76cae1; continue; } // 76cabc: jne 0x76cae1
        pc = 0x76cabe; continue;
      case 0x76cabe:
        R.eax = (R.m.u32(((R.esp + 0x8ec) | 0) >>> 0)) | 0; // 76cabe: mov eax, dword ptr [esp + 0x8ec]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76cac5: test eax, eax
        if (R.zf) { pc = 0x76cadb; continue; } // 76cac7: je 0x76cadb
        pc = 0x76cac9; continue;
      case 0x76cac9:
        R.ecx = (R.m.u32(((0x9cf7a0) | 0) >>> 0)) | 0; // 76cac9: mov ecx, dword ptr [0x9cf7a0]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76cacf: mov esi, dword ptr [eax]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 76cad1: cmp esi, ecx
        if (!R.zf) { pc = 0x76cadb; continue; } // 76cad3: jne 0x76cadb
        pc = 0x76cad5; continue;
      case 0x76cad5:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76cad5: xor al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 76cad7: mov cl, 1
        pc = 0x76cae5; continue; // 76cad9: jmp 0x76cae5
      case 0x76cadb:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 76cadb: mov cl, 1
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 76cadd: mov al, cl
        pc = 0x76cae5; continue; // 76cadf: jmp 0x76cae5
      case 0x76cae1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76cae1: xor cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76cae3: xor al, al
        pc = 0x76cae5; continue;
      case 0x76cae5:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 76cae5: cmp al, cl
        if (!R.cLE) { pc = 0x76cfec; continue; } // 76cae7: jg 0x76cfec
        pc = 0x76caed; continue;
      case 0x76caed:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76caed: mov edi, dword ptr [esp + 0x18]
        R.ebp = (R.m.u32(((R.esp + 0x8e0) | 0) >>> 0)) | 0; // 76caf1: mov ebp, dword ptr [esp + 0x8e0]
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76caf8: movsx esi, al
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 76cafb: mov dword ptr [esp + 0x38], esi
        R.eax = (((R.esi * 8) | 0)) | 0; // 76caff: lea eax, [esi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 76cb06: sub eax, esi
        R.edi = (((R.edi + R.eax * 2) | 0)) | 0; // 76cb08: lea edi, [edi + eax*2]
        R.eax = (((R.eax + R.edi + 0xd) | 0)) | 0; // 76cb0b: lea eax, [eax + edi + 0xd]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 76cb0f: mov dword ptr [esp + 0x20], eax
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76cb13: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 76cb16: sub eax, esi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 76cb18: inc eax
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 76cb19: mov dword ptr [esp + 0x4c], eax
        pc = 0x76cb1d; continue;
      case 0x76cb1d:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 76cb1d: mov ecx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76cb21: xor al, al
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76cb23: mov byte ptr [esp + 0x1f], al
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, 0x0); // 76cb27: mov dword ptr [esp + 0x5c], 0
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 76cb2f: mov dword ptr [esp + 0x30], ecx
        pc = 0x76cb33; continue;
      case 0x76cb33:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 76cb33: mov ecx, dword ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76cb37: test al, al
        R.ecx = (R.m.u32(((R.ecx + -0x5) | 0) >>> 0)) | 0; // 76cb39: mov ecx, dword ptr [ecx - 5]
        if (R.cLE) { pc = 0x76cb53; continue; } // 76cb3c: jle 0x76cb53
        pc = 0x76cb3e; continue;
      case 0x76cb3e:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 76cb3e: mov eax, dword ptr [esp + 0x20]
        R.esi = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 76cb42: mov esi, dword ptr [esp + 0x5c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 76cb46: inc eax
        pc = 0x76cb47; continue;
      case 0x76cb47:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 76cb47: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76cb49: mov bl, byte ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 76cb4b: add eax, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 76cb4e: add ecx, ebx
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 76cb50: dec esi
        if (!R.zf) { pc = 0x76cb47; continue; } // 76cb51: jne 0x76cb47
        pc = 0x76cb53; continue;
      case 0x76cb53:
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 76cb53: mov esi, dword ptr [esp + 0x30]
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 76cb57: mov edi, dword ptr [esp + 0x38]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76cb5b: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76cb5d: mov al, byte ptr [esi]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76cb5f: mov esi, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 76cb63: add eax, ecx
        R.esi = (R.m.u32(((R.esi + R.edi * 4 + 0xc) | 0) >>> 0)) | 0; // 76cb65: mov esi, dword ptr [esi + edi*4 + 0xc]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 76cb69: cmp ecx, eax
        R.esi = (((R.esi + R.ecx * 4) | 0)) | 0; // 76cb6b: lea esi, [esi + ecx*4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 76cb6e: mov dword ptr [esp + 0x24], esi
        if (!R.cL) { pc = 0x76cfa3; continue; } // 76cb72: jge 0x76cfa3
        pc = 0x76cb78; continue;
      case 0x76cb78:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 76cb78: sub eax, ecx
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.eax >>> 0)); // 76cb7a: mov dword ptr [esp + 0x68], eax
        pc = 0x76cb7e; continue;
      case 0x76cb7e:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 76cb7e: mov ecx, dword ptr [esp + 0x24]
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 76cb82: mov esi, dword ptr [ecx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 76cb84: test esi, esi
        if (R.zf) { pc = 0x76cf82; continue; } // 76cb86: je 0x76cf82
        pc = 0x76cb8c; continue;
      case 0x76cb8c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76cb8c: mov dl, byte ptr [esi + 0x3d]
        R.push((R.edx >>> 0)); // 76cb8f: push edx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 76cb90: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76cb95: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76cb98: test eax, eax
        if (R.zf) { pc = 0x76cf82; continue; } // 76cb9a: je 0x76cf82
        pc = 0x76cba0; continue;
      case 0x76cba0:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 76cba0: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 76cba6: push esi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 76cba7: call 0x62c400
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76cbac: test al, al
        if (!R.zf) { pc = 0x76cf82; continue; } // 76cbae: jne 0x76cf82
        pc = 0x76cbb4; continue;
      case 0x76cbb4:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 76cbb4: mov ecx, dword ptr [0xb7434c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 76cbba: test ecx, ecx
        if (R.zf) { pc = 0x76cbcc; continue; } // 76cbbc: je 0x76cbcc
        pc = 0x76cbbe; continue;
      case 0x76cbbe:
        R.push((R.esi >>> 0)); // 76cbbe: push esi
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 76cbbf: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76cbc4: test al, al
        if (!R.zf) { pc = 0x76cf82; continue; } // 76cbc6: jne 0x76cf82
        pc = 0x76cbcc; continue;
      case 0x76cbcc:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 76cbcc: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76cbcf: test eax, eax
        if (R.zf) { pc = 0x76cf82; continue; } // 76cbd1: je 0x76cf82
        pc = 0x76cbd7; continue;
      case 0x76cbd7:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 76cbd7: mov eax, dword ptr [esi + 0x1a]
        R.push((R.eax >>> 0)); // 76cbda: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 76cbdb: call 0x53b3d0
        R.push((R.eax >>> 0)); // 76cbe0: push eax
        R.push((R.esi >>> 0)); // 76cbe1: push esi
        R.call(0x547d30, { n: 3, thisEcx: false, calleeClean: false }); // 76cbe2: call 0x547d30
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 76cbe7: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76cbea: test eax, eax
        if (!R.zf) { pc = 0x76cf82; continue; } // 76cbec: jne 0x76cf82
        pc = 0x76cbf2; continue;
      case 0x76cbf2:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 76cbf2: mov eax, dword ptr [esi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76cbf5: test eax, eax
        if (R.zf) { pc = 0x76cc10; continue; } // 76cbf7: je 0x76cc10
        pc = 0x76cbf9; continue;
      case 0x76cbf9:
        R.sub(R.m.u8(((R.esi + 0x28) | 0) >>> 0), 0xb, 8); // 76cbf9: cmp byte ptr [esi + 0x28], 0xb
        if (!R.zf) { pc = 0x76cf82; continue; } // 76cbfd: jne 0x76cf82
        pc = 0x76cc03; continue;
      case 0x76cc03:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76cc03: test eax, eax
        if (R.zf) { pc = 0x76cc10; continue; } // 76cc05: je 0x76cc10
        pc = 0x76cc07; continue;
      case 0x76cc07:
        R.sub(R.m.u32(((R.eax + 0x53) | 0) >>> 0), (R.ebp >>> 0), 32); // 76cc07: cmp dword ptr [eax + 0x53], ebp
        if (!R.zf) { pc = 0x76cf82; continue; } // 76cc0a: jne 0x76cf82
        pc = 0x76cc10; continue;
      case 0x76cc10:
        R.eax = (R.m.u32(((R.esp + 0x8ec) | 0) >>> 0)) | 0; // 76cc10: mov eax, dword ptr [esp + 0x8ec]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76cc17: test eax, eax
        if (R.zf) { pc = 0x76cdea; continue; } // 76cc19: je 0x76cdea
        pc = 0x76cc1f; continue;
      case 0x76cc1f:
        R.edi = (R.m.u32(((0x9cf668) | 0) >>> 0)) | 0; // 76cc1f: mov edi, dword ptr [0x9cf668]
        R.ebx = ((R.eax >>> 0)) | 0; // 76cc25: mov ebx, eax
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 76cc27: mov edx, dword ptr [ebx]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 76cc29: cmp edx, edi
        if (R.zf) { pc = 0x76cc9f; continue; } // 76cc2b: je 0x76cc9f
        pc = 0x76cc2d; continue;
      case 0x76cc2d:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf794) | 0) >>> 0), 32); // 76cc2d: cmp edx, dword ptr [0x9cf794]
        if (R.zf) { pc = 0x76cc9f; continue; } // 76cc33: je 0x76cc9f
        pc = 0x76cc35; continue;
      case 0x76cc35:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf798) | 0) >>> 0), 32); // 76cc35: cmp edx, dword ptr [0x9cf798]
        if (R.zf) { pc = 0x76cc9f; continue; } // 76cc3b: je 0x76cc9f
        pc = 0x76cc3d; continue;
      case 0x76cc3d:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 76cc3d: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76cc40: test eax, eax
        if (R.zf) { pc = 0x76cd79; continue; } // 76cc42: je 0x76cd79
        pc = 0x76cc48; continue;
      case 0x76cc48:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 76cc48: mov ecx, dword ptr [eax + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 76cc4b: test ecx, ecx
        if (R.zf) { pc = 0x76cd79; continue; } // 76cc4d: je 0x76cd79
        pc = 0x76cc53; continue;
      case 0x76cc53:
        R.ecx = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 76cc53: mov ecx, dword ptr [ecx + 0x71]
        R.edx = (R.m.u32(((R.ebp + 0x71) | 0) >>> 0)) | 0; // 76cc56: mov edx, dword ptr [ebp + 0x71]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 76cc59: cmp ecx, edx
        if (R.zf) { pc = 0x76cd79; continue; } // 76cc5b: je 0x76cd79
        pc = 0x76cc61; continue;
      case 0x76cc61:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 76cc61: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76cc64: test eax, eax
        if (R.zf) { pc = 0x76cd79; continue; } // 76cc66: je 0x76cd79
        pc = 0x76cc6c; continue;
      case 0x76cc6c:
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 76cc6c: mov edx, dword ptr [ebx + 0x14]
        R.ecx = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 76cc6f: movsx ecx, word ptr [edx + 0x69]
        R.edx = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 76cc73: movsx edx, word ptr [eax + 0x69]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 76cc77: mov dword ptr [esp + 0x3c], ecx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 76cc7b: fild dword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 76cc7f: mov dword ptr [esp + 0x3c], edx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 76cc83: fild dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.7; // 76cc87: fmul qword ptr [0x968e40]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 76cc8d: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 76cc8f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 76cc91: test ah, 0x41
        if (!R.zf) { pc = 0x76cd79; continue; } // 76cc94: jne 0x76cd79
        pc = 0x76cc9a; continue;
      case 0x76cc9a:
        pc = 0x76cf82; continue; // 76cc9a: jmp 0x76cf82
      case 0x76cc9f:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 76cc9f: mov ecx, dword ptr [esi + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 76cca2: test ecx, ecx
        if (R.zf) { pc = 0x76cd44; continue; } // 76cca4: je 0x76cd44
        pc = 0x76ccaa; continue;
      case 0x76ccaa:
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 76ccaa: mov eax, dword ptr [ecx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76ccad: test eax, eax
        if (R.zf) { pc = 0x76cd44; continue; } // 76ccaf: je 0x76cd44
        pc = 0x76ccb5; continue;
      case 0x76ccb5:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 76ccb5: mov eax, dword ptr [eax + 0x71]
        R.ebx = (R.m.u32(((R.ebp + 0x71) | 0) >>> 0)) | 0; // 76ccb8: mov ebx, dword ptr [ebp + 0x71]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 76ccbb: cmp eax, ebx
        if (R.zf) { pc = 0x76cd44; continue; } // 76ccbd: je 0x76cd44
        pc = 0x76ccc3; continue;
      case 0x76ccc3:
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 76ccc3: cmp edx, edi
        if (!R.zf) { pc = 0x76cf82; continue; } // 76ccc5: jne 0x76cf82
        pc = 0x76cccb; continue;
      case 0x76cccb:
        R.edx = (R.m.u32(((R.esp + 0x8ec) | 0) >>> 0)) | 0; // 76cccb: mov edx, dword ptr [esp + 0x8ec]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76ccd2: mov edi, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 76ccd6: mov eax, dword ptr [edx + 0x1c]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 76ccd9: cmp eax, edi
        if (!R.zf) { pc = 0x76cd13; continue; } // 76ccdb: jne 0x76cd13
        pc = 0x76ccdd; continue;
      case 0x76ccdd:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 76ccdd: mov edx, dword ptr [edx + 0x20]
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 76cce0: movsx eax, word ptr [edx + 0x80]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 76cce7: movsx edx, word ptr [ecx + 0x80]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 76ccee: mov dword ptr [esp + 0x3c], eax
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 76ccf2: fild dword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 76ccf6: mov dword ptr [esp + 0x3c], edx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 76ccfa: fild dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.8; // 76ccfe: fmul qword ptr [0x9689b0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 76cd04: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 76cd06: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 76cd08: test ah, 0x41
        if (R.zf) { pc = 0x76cf82; continue; } // 76cd0b: je 0x76cf82
        pc = 0x76cd11; continue;
      case 0x76cd11:
        pc = 0x76cd44; continue; // 76cd11: jmp 0x76cd44
      case 0x76cd13:
        R.eax = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 76cd13: movsx eax, word ptr [eax + 0x80]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 76cd1a: movsx edx, word ptr [ecx + 0x80]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 76cd21: mov dword ptr [esp + 0x3c], eax
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 76cd25: fild dword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 76cd29: mov dword ptr [esp + 0x3c], edx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 76cd2d: fild dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.8; // 76cd31: fmul qword ptr [0x9689b0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 76cd37: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 76cd39: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 76cd3b: test ah, 0x41
        if (R.zf) { pc = 0x76cf82; continue; } // 76cd3e: je 0x76cf82
        pc = 0x76cd44; continue;
      case 0x76cd44:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76cd44: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 76cd48: mov edx, dword ptr [eax + 0x24]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 76cd4b: mov eax, dword ptr [ecx]
        R.sub(R.m.u8(((R.edx + R.eax) | 0) >>> 0), 0x0, 8); // 76cd4d: cmp byte ptr [edx + eax], 0
        if (R.zf) { pc = 0x76cd79; continue; } // 76cd51: je 0x76cd79
        pc = 0x76cd53; continue;
      case 0x76cd53:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 76cd53: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 76cd59: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 76cd5a: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76cd5f: test eax, eax
        if (R.zf) { pc = 0x76cd79; continue; } // 76cd61: je 0x76cd79
        pc = 0x76cd63; continue;
      case 0x76cd63:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 76cd63: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 76cd69: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 76cd6a: call 0x4cf5a0
        R.sub(R.m.u8(((R.eax + 0x3d) | 0) >>> 0), 0xf6, 8); // 76cd6f: cmp byte ptr [eax + 0x3d], 0xf6
        if (!R.cLE) { pc = 0x76cf82; continue; } // 76cd73: jg 0x76cf82
        pc = 0x76cd79; continue;
      case 0x76cd79:
        R.ecx = (R.m.u32(((R.esp + 0x8ec) | 0) >>> 0)) | 0; // 76cd79: mov ecx, dword ptr [esp + 0x8ec]
        R.push(0x0); // 76cd80: push 0
        R.push(0x1); // 76cd82: push 1
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 76cd84: mov edx, dword ptr [ecx + 0x14]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 76cd87: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 76cd8d: push edx
        R.push((R.esi >>> 0)); // 76cd8e: push esi
        R.call(0x55d270, { n: 4, thisEcx: true, calleeClean: true }); // 76cd8f: call 0x55d270
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76cd94: test eax, eax
        if (!R.zf) { pc = 0x76cf82; continue; } // 76cd96: jne 0x76cf82
        pc = 0x76cd9c; continue;
      case 0x76cd9c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8e4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76cd9c: mov bl, byte ptr [esp + 0x8e4]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 76cda3: test bl, bl
        if (!R.zf) { pc = 0x76cdf1; continue; } // 76cda5: jne 0x76cdf1
        pc = 0x76cda7; continue;
      case 0x76cda7:
        R.eax = (R.m.u32(((R.esp + 0x8ec) | 0) >>> 0)) | 0; // 76cda7: mov eax, dword ptr [esp + 0x8ec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76cdae: mov ax, word ptr [eax + 0x4d]
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) & 0x300, 16)) & 0xffff) << 0)) | 0; // 76cdb2: and ax, 0x300
        R.sub(((R.eax >>> 0) & 0xffff), 0x100, 16); // 76cdb6: cmp ax, 0x100
        if (R.zf) { pc = 0x76cdd1; continue; } // 76cdba: je 0x76cdd1
        pc = 0x76cdbc; continue;
      case 0x76cdbc:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76cdbc: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 76cdc0: mov edx, dword ptr [esi + 0x24]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 76cdc3: cmp edx, ecx
        if (!R.zf) { pc = 0x76cdd1; continue; } // 76cdc5: jne 0x76cdd1
        pc = 0x76cdc7; continue;
      case 0x76cdc7:
        R.logic(R.m.u8(((R.esi + 0x5e) | 0) >>> 0) & 0x8, 8); // 76cdc7: test byte ptr [esi + 0x5e], 8
        if (!R.zf) { pc = 0x76cf82; continue; } // 76cdcb: jne 0x76cf82
        pc = 0x76cdd1; continue;
      case 0x76cdd1:
        R.sub(((R.eax >>> 0) & 0xffff), 0x200, 16); // 76cdd1: cmp ax, 0x200
        if (R.zf) { pc = 0x76cdf1; continue; } // 76cdd5: je 0x76cdf1
        pc = 0x76cdd7; continue;
      case 0x76cdd7:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 76cdd7: mov eax, dword ptr [esi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76cdda: test eax, eax
        if (R.zf) { pc = 0x76cdf1; continue; } // 76cddc: je 0x76cdf1
        pc = 0x76cdde; continue;
      case 0x76cdde:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 76cdde: cmp eax, dword ptr [esp + 0x10]
        if (!R.zf) { pc = 0x76cf82; continue; } // 76cde2: jne 0x76cf82
        pc = 0x76cde8; continue;
      case 0x76cde8:
        pc = 0x76cdf1; continue; // 76cde8: jmp 0x76cdf1
      case 0x76cdea:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8e4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76cdea: mov bl, byte ptr [esp + 0x8e4]
        pc = 0x76cdf1; continue;
      case 0x76cdf1:
        R.push((R.ebp >>> 0)); // 76cdf1: push ebp
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 76cdf2: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 76cdf7: mov ecx, dword ptr [esi + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76cdfa: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 76cdfd: cmp ecx, eax
        if (!R.zf) { pc = 0x76ce40; continue; } // 76cdff: jne 0x76ce40
        pc = 0x76ce01; continue;
      case 0x76ce01:
        R.logic(R.m.u8(((R.esi + 0x5e) | 0) >>> 0) & 0x4, 8); // 76ce01: test byte ptr [esi + 0x5e], 4
        if (R.zf) { pc = 0x76ce40; continue; } // 76ce05: je 0x76ce40
        pc = 0x76ce07; continue;
      case 0x76ce07:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76ce07: mov ecx, dword ptr [esp + 0x14]
        R.push(0x0); // 76ce0b: push 0
        R.push(0x0); // 76ce0d: push 0
        R.push(0x0); // 76ce0f: push 0
        R.push((R.esi >>> 0)); // 76ce11: push esi
        R.push(0x0); // 76ce12: push 0
        R.push((R.ebp >>> 0)); // 76ce14: push ebp
        R.call(0x76db00, { n: 6, thisEcx: true, calleeClean: true }); // 76ce15: call 0x76db00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76ce1a: test eax, eax
        if (R.zf) { pc = 0x76cf82; continue; } // 76ce1c: je 0x76cf82
        pc = 0x76ce22; continue;
      case 0x76ce22:
        R.eax = (R.m.u32(((R.esp + 0x8ec) | 0) >>> 0)) | 0; // 76ce22: mov eax, dword ptr [esp + 0x8ec]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76ce29: test eax, eax
        if (R.zf) { pc = 0x76ce38; continue; } // 76ce2b: je 0x76ce38
        pc = 0x76ce2d; continue;
      case 0x76ce2d:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76ce2d: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf7a0) | 0) >>> 0)) | 0; // 76ce2f: mov eax, dword ptr [0x9cf7a0]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 76ce34: cmp edx, eax
        if (R.zf) { pc = 0x76ce40; continue; } // 76ce36: je 0x76ce40
        pc = 0x76ce38; continue;
      case 0x76ce38:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 76ce38: test bl, bl
        if (!R.zf) { pc = 0x76cf82; continue; } // 76ce3a: jne 0x76cf82
        pc = 0x76ce40; continue;
      case 0x76ce40:
        R.logic(R.m.u8(((R.esi + 0x5e) | 0) >>> 0) & 0x8, 8); // 76ce40: test byte ptr [esi + 0x5e], 8
        if (R.zf) { pc = 0x76ce87; continue; } // 76ce44: je 0x76ce87
        pc = 0x76ce46; continue;
      case 0x76ce46:
        R.eax = (R.m.u32(((R.esp + 0x8e8) | 0) >>> 0)) | 0; // 76ce46: mov eax, dword ptr [esp + 0x8e8]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76ce4d: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76ce51: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76ce53: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 76ce56: mov dword ptr [esp + 0x64], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x50) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76ce5a: mov ax, word ptr [edx + 0x50]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ecx >>> 0)); // 76ce5e: mov dword ptr [esp + 0x60], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x62) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76ce62: mov dx, word ptr [esp + 0x62]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 76ce67: cmp dx, ax
        if (!R.cBE) { pc = 0x76ce87; continue; } // 76ce6a: ja 0x76ce87
        pc = 0x76ce6c; continue;
      case 0x76ce6c:
        if (R.cf) { pc = 0x76cf82; continue; } // 76ce6c: jb 0x76cf82
        pc = 0x76ce72; continue;
      case 0x76ce72:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76ce72: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76ce76: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edx + 0x4e) | 0) >>> 0), 16); // 76ce78: cmp cx, word ptr [edx + 0x4e]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 76ce7c: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76ce7f: test eax, eax
        if (R.zf) { pc = 0x76cf82; continue; } // 76ce81: je 0x76cf82
        pc = 0x76ce87; continue;
      case 0x76ce87:
        R.edi = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 76ce87: mov edi, dword ptr [esi + 0x24]
        R.push((R.ebp >>> 0)); // 76ce8a: push ebp
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 76ce8b: call 0x53b4f0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76ce90: add esp, 4
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 76ce93: cmp edi, eax
        if (!R.zf) { pc = 0x76cede; continue; } // 76ce95: jne 0x76cede
        pc = 0x76ce97; continue;
      case 0x76ce97:
        R.logic(R.m.u8(((R.esi + 0x5e) | 0) >>> 0) & 0x4, 8); // 76ce97: test byte ptr [esi + 0x5e], 4
        if (R.zf) { pc = 0x76cede; continue; } // 76ce9b: je 0x76cede
        pc = 0x76ce9d; continue;
      case 0x76ce9d:
        R.eax = (R.m.u32(((R.esp + 0x8e8) | 0) >>> 0)) | 0; // 76ce9d: mov eax, dword ptr [esp + 0x8e8]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76cea4: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76cea8: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76ceaa: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 76cead: mov dword ptr [esp + 0x54], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x64) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76ceb1: mov ax, word ptr [edx + 0x64]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 76ceb5: mov dword ptr [esp + 0x50], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x52) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76ceb9: mov dx, word ptr [esp + 0x52]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 76cebe: cmp dx, ax
        if (!R.cBE) { pc = 0x76cede; continue; } // 76cec1: ja 0x76cede
        pc = 0x76cec3; continue;
      case 0x76cec3:
        if (R.cf) { pc = 0x76cf82; continue; } // 76cec3: jb 0x76cf82
        pc = 0x76cec9; continue;
      case 0x76cec9:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76cec9: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76cecd: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edx + 0x62) | 0) >>> 0), 16); // 76cecf: cmp cx, word ptr [edx + 0x62]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 76ced3: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76ced6: test eax, eax
        if (R.zf) { pc = 0x76cf82; continue; } // 76ced8: je 0x76cf82
        pc = 0x76cede; continue;
      case 0x76cede:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 76cede: cmp bl, 2
        if (!R.zf) { pc = 0x76ceed; continue; } // 76cee1: jne 0x76ceed
        pc = 0x76cee3; continue;
      case 0x76cee3:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x17, 8); // 76cee3: cmp byte ptr [esi + 0x18], 0x17
        if (!R.cLE) { pc = 0x76cf82; continue; } // 76cee7: jg 0x76cf82
        pc = 0x76ceed; continue;
      case 0x76ceed:
        R.edx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 76ceed: mov edx, dword ptr [esi + 0x1a]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 76cef0: cmp edx, ebp
        if (R.zf) { pc = 0x76cf59; continue; } // 76cef2: je 0x76cf59
        pc = 0x76cef4; continue;
      case 0x76cef4:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 76cef4: test edi, edi
        if (!R.zf) { pc = 0x76cf82; continue; } // 76cef6: jne 0x76cf82
        pc = 0x76cefc; continue;
      case 0x76cefc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76cefc: mov al, byte ptr [esi + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76ceff: test al, al
        if (!R.zf) { pc = 0x76cf82; continue; } // 76cf01: jne 0x76cf82
        pc = 0x76cf03; continue;
      case 0x76cf03:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76cf03: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 76cf05: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 76cf08: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 76cf0b: sub ecx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 76cf0d: mov eax, dword ptr [0xae2d0c]
        R.logic(R.m.u8(((R.ecx + R.eax + 0xc) | 0) >>> 0) & 0x2, 8); // 76cf12: test byte ptr [ecx + eax + 0xc], 2
        if (!R.zf) { pc = 0x76cf82; continue; } // 76cf17: jne 0x76cf82
        pc = 0x76cf19; continue;
      case 0x76cf19:
        R.sub(R.m.u32(((R.esi + 0x1e) | 0) >>> 0), (R.ebp >>> 0), 32); // 76cf19: cmp dword ptr [esi + 0x1e], ebp
        if (!R.zf) { pc = 0x76cf82; continue; } // 76cf1c: jne 0x76cf82
        pc = 0x76cf1e; continue;
      case 0x76cf1e:
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 76cf1e: cmp edx, ebp
        if (R.zf) { pc = 0x76cf59; continue; } // 76cf20: je 0x76cf59
        pc = 0x76cf22; continue;
      case 0x76cf22:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 76cf22: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 76cf24: test edx, edx
        if (R.zf) { pc = 0x76cf82; continue; } // 76cf26: je 0x76cf82
        pc = 0x76cf28; continue;
      case 0x76cf28:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 76cf28: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76cf2b: test eax, eax
        if (R.zf) { pc = 0x76cf32; continue; } // 76cf2d: je 0x76cf32
        pc = 0x76cf2f; continue;
      case 0x76cf2f:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 76cf2f: mov ecx, dword ptr [eax + 0x53]
        pc = 0x76cf32; continue;
      case 0x76cf32:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x8e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76cf32: mov ax, word ptr [ebp + 0x8e]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edx + 0x8e) | 0) >>> 0), 16); // 76cf39: cmp ax, word ptr [edx + 0x8e]
        if (!R.cLE) { pc = 0x76cf59; continue; } // 76cf40: jg 0x76cf59
        pc = 0x76cf42; continue;
      case 0x76cf42:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 76cf42: test ecx, ecx
        if (R.zf) { pc = 0x76cf50; continue; } // 76cf44: je 0x76cf50
        pc = 0x76cf46; continue;
      case 0x76cf46:
        R.edx = (R.m.u32(((R.ebp + 0x71) | 0) >>> 0)) | 0; // 76cf46: mov edx, dword ptr [ebp + 0x71]
        R.eax = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 76cf49: mov eax, dword ptr [ecx + 0x71]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 76cf4c: cmp edx, eax
        if (!R.zf) { pc = 0x76cf82; continue; } // 76cf4e: jne 0x76cf82
        pc = 0x76cf50; continue;
      case 0x76cf50:
        R.sub(R.m.u8(((R.ebp + 0x85) | 0) >>> 0), 0x5, 8); // 76cf50: cmp byte ptr [ebp + 0x85], 5
        if (R.cL) { pc = 0x76cf82; continue; } // 76cf57: jl 0x76cf82
        pc = 0x76cf59; continue;
      case 0x76cf59:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 76cf59: mov eax, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76cf5c: mov ax, word ptr [eax + 9]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x44) | 0) >>> 0), 16); // 76cf60: cmp ax, word ptr [esp + 0x44]
        if (R.cLE) { pc = 0x76cf82; continue; } // 76cf65: jle 0x76cf82
        pc = 0x76cf67; continue;
      case 0x76cf67:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 16); // 76cf67: cmp ax, word ptr [esp + 0x2c]
        if (!R.cLE) { pc = 0x76cf82; continue; } // 76cf6c: jg 0x76cf82
        pc = 0x76cf6e; continue;
      case 0x76cf6e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76cf6e: mov al, byte ptr [esp + 0x34]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76cf72: movsx ecx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76cf75: inc al
        R.m.w32(((R.esp + R.ecx * 4 + 0x5b0) | 0) >>> 0, (R.esi >>> 0)); // 76cf77: mov dword ptr [esp + ecx*4 + 0x5b0], esi
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76cf7e: mov byte ptr [esp + 0x34], al
        pc = 0x76cf82; continue;
      case 0x76cf82:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 76cf82: mov ecx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 76cf86: mov eax, dword ptr [esp + 0x68]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 76cf8a: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 76cf8d: dec eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 76cf8e: mov dword ptr [esp + 0x24], ecx
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.eax >>> 0)); // 76cf92: mov dword ptr [esp + 0x68], eax
        if (!R.zf) { pc = 0x76cb7e; continue; } // 76cf96: jne 0x76cb7e
        pc = 0x76cf9c; continue;
      case 0x76cf9c:
        R.edx = (R.m.u32(((R.esp + 0x8e4) | 0) >>> 0)) | 0; // 76cf9c: mov edx, dword ptr [esp + 0x8e4]
        pc = 0x76cfa3; continue;
      case 0x76cfa3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76cfa3: mov al, byte ptr [esp + 0x1f]
        R.edi = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 76cfa7: mov edi, dword ptr [esp + 0x5c]
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 76cfab: mov esi, dword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76cfaf: inc al
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 76cfb1: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 76cfb2: add esi, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 76cfb5: cmp al, 3
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76cfb7: mov byte ptr [esp + 0x1f], al
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.edi >>> 0)); // 76cfbb: mov dword ptr [esp + 0x5c], edi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 76cfbf: mov dword ptr [esp + 0x30], esi
        if (R.cLE) { pc = 0x76cb33; continue; } // 76cfc3: jle 0x76cb33
        pc = 0x76cfc9; continue;
      case 0x76cfc9:
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 76cfc9: mov esi, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 76cfcd: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 76cfd1: mov eax, dword ptr [esp + 0x4c]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 76cfd5: inc esi
        R.ecx = (R.add((R.ecx >>> 0), 0x15, 32)) | 0; // 76cfd6: add ecx, 0x15
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 76cfd9: dec eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 76cfda: mov dword ptr [esp + 0x38], esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 76cfde: mov dword ptr [esp + 0x20], ecx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 76cfe2: mov dword ptr [esp + 0x4c], eax
        if (!R.zf) { pc = 0x76cb1d; continue; } // 76cfe6: jne 0x76cb1d
        pc = 0x76cfec; continue;
      case 0x76cfec:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 76cfec: cmp dl, 1
        if (!R.zf) { pc = 0x76cff8; continue; } // 76cfef: jne 0x76cff8
        pc = 0x76cff1; continue;
      case 0x76cff1:
        R.eax = (0x2100914) | 0; // 76cff1: mov eax, 0x2100914
        pc = 0x76d00d; continue; // 76cff6: jmp 0x76d00d
      case 0x76cff8:
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 76cff8: sub dl, 2
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76cffb: neg dl
        R.edx = (R.sub((R.edx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 76cffd: sbb edx, edx
        R.edx = (R.logic((R.edx >>> 0) & 0x2000000, 32)) | 0; // 76cfff: and edx, 0x2000000
        R.edx = (R.add((R.edx >>> 0), 0x814, 32)) | 0; // 76d005: add edx, 0x814
        R.eax = ((R.edx >>> 0)) | 0; // 76d00b: mov eax, edx
        pc = 0x76d00d; continue;
      case 0x76d00d:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76d00d: mov edi, dword ptr [esp + 0x10]
        R.ebx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 76d011: mov ebx, dword ptr [esp + 0x6c]
        R.push(0x0); // 76d015: push 0
        R.push(0x0); // 76d017: push 0
        R.push(0x0); // 76d019: push 0
        R.push(0x0); // 76d01b: push 0
        R.push(0x0); // 76d01d: push 0
        R.push(0x0); // 76d01f: push 0
        R.push(0x0); // 76d021: push 0
        R.push((R.edi >>> 0)); // 76d023: push edi
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 76d024: lea edx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 76d02b: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76d02c: mov al, byte ptr [ebx]
        R.push((R.edx >>> 0)); // 76d02e: push edx
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 76d02f: mov edx, dword ptr [esp + 0x5c]
        R.push(0x0); // 76d033: push 0
        R.ecx = (((R.esp + 0x9c) | 0)) | 0; // 76d035: lea ecx, [esp + 0x9c]
        R.push((R.eax >>> 0)); // 76d03c: push eax
        R.push((R.ecx >>> 0)); // 76d03d: push ecx
        R.eax = (((R.esp + 0x5e4) | 0)) | 0; // 76d03e: lea eax, [esp + 0x5e4]
        R.push((R.edx >>> 0)); // 76d045: push edx
        R.push((R.eax >>> 0)); // 76d046: push eax
        R.call(0x6e2000, { n: 15, thisEcx: false, calleeClean: false }); // 76d047: call 0x6e2000
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76d04c: mov al, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 76d04e: add esp, 0x3c
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76d051: test al, al
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x0); // 76d053: mov dword ptr [esp + 0x4c], 0
        if (R.cLE) { pc = 0x76d39a; continue; } // 76d05b: jle 0x76d39a
        pc = 0x76d061; continue;
      case 0x76d061:
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 76d061: lea ecx, [esp + 0x70]
        R.edx = (((R.esp + 0xe8) | 0)) | 0; // 76d065: lea edx, [esp + 0xe8]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 76d06c: mov dword ptr [esp + 0x30], ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 76d070: mov dword ptr [esp + 0x38], edx
        pc = 0x76d074; continue;
      case 0x76d074:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 76d074: mov eax, dword ptr [esp + 0x38]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76d078: mov esi, dword ptr [eax]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 76d07a: test esi, esi
        if (R.zf) { pc = 0x76d370; continue; } // 76d07c: je 0x76d370
        pc = 0x76d082; continue;
      case 0x76d082:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 76d082: mov ecx, dword ptr [esi + 0x61]
        R.push((R.ecx >>> 0)); // 76d085: push ecx
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 76d086: call 0x5b7d20
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 76d08b: mov edx, dword ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76d08f: add esp, 4
        R.logic(R.m.u16(((R.edx) | 0) >>> 0) & ((R.eax >>> 0) & 0xffff), 16); // 76d092: test word ptr [edx], ax
        if (R.zf) { pc = 0x76d370; continue; } // 76d095: je 0x76d370
        pc = 0x76d09b; continue;
      case 0x76d09b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76d09b: xor eax, eax
        R.ecx = (((R.edi + 0xd7) | 0)) | 0; // 76d09d: lea ecx, [edi + 0xd7]
        pc = 0x76d0a3; continue;
      case 0x76d0a3:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 76d0a3: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x76d0b3; continue; } // 76d0a6: je 0x76d0b3
        pc = 0x76d0a8; continue;
      case 0x76d0a8:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 76d0a8: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 76d0a9: add ecx, 4
        R.sub((R.eax >>> 0), 0x32, 32); // 76d0ac: cmp eax, 0x32
        if (R.cL) { pc = 0x76d0a3; continue; } // 76d0af: jl 0x76d0a3
        pc = 0x76d0b1; continue;
      case 0x76d0b1:
        pc = 0x76d0ba; continue; // 76d0b1: jmp 0x76d0ba
      case 0x76d0b3:
        R.m.w32(((R.edi + R.eax * 4 + 0xd7) | 0) >>> 0, (R.esi >>> 0)); // 76d0b3: mov dword ptr [edi + eax*4 + 0xd7], esi
        pc = 0x76d0ba; continue;
      case 0x76d0ba:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 76d0ba: mov eax, dword ptr [esi + 0x24]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 76d0bd: cmp eax, edi
        if (R.zf) { pc = 0x76d1f7; continue; } // 76d0bf: je 0x76d1f7
        pc = 0x76d0c5; continue;
      case 0x76d0c5:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d0c5: test eax, eax
        if (R.zf) { pc = 0x76d1ef; continue; } // 76d0c7: je 0x76d1ef
        pc = 0x76d0cd; continue;
      case 0x76d0cd:
        R.edi = (((R.m.u8(((R.esi + 0x5e) | 0) >>> 0)) << 24 >> 24)) | 0; // 76d0cd: movsx edi, byte ptr [esi + 0x5e]
        R.edi = (R.logic((R.edi >>> 0) & 0x8, 32)) | 0; // 76d0d1: and edi, 8
        R.push((R.eax >>> 0)); // 76d0d4: push eax
        R.edi = (R.shr((R.edi >>> 0), 0x3, 32)) | 0; // 76d0d5: shr edi, 3
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edi >>> 0)); // 76d0d8: mov dword ptr [esp + 0x40], edi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76d0dc: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76d0e1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d0e4: test eax, eax
        if (!R.zf) { pc = 0x76d0f2; continue; } // 76d0e6: jne 0x76d0f2
        pc = 0x76d0e8; continue;
      case 0x76d0e8:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 76d0e8: test edi, edi
        if (!R.zf) { pc = 0x76d0f6; continue; } // 76d0ea: jne 0x76d0f6
        pc = 0x76d0ec; continue;
      case 0x76d0ec:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76d0ec: mov byte ptr [esp + 0x20], al
        pc = 0x76d102; continue; // 76d0f0: jmp 0x76d102
      case 0x76d0f2:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 76d0f2: test edi, edi
        if (R.zf) { pc = 0x76d0fd; continue; } // 76d0f4: je 0x76d0fd
        pc = 0x76d0f6; continue;
      case 0x76d0f6:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x1); // 76d0f6: mov byte ptr [esp + 0x20], 1
        pc = 0x76d102; continue; // 76d0fb: jmp 0x76d102
      case 0x76d0fd:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x2); // 76d0fd: mov byte ptr [esp + 0x20], 2
        pc = 0x76d102; continue;
      case 0x76d102:
        R.ebp = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 76d102: mov ebp, dword ptr [esi + 0x24]
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 76d105: mov ebx, dword ptr [esp + 0x20]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 76d109: xor edi, edi
        R.ebp = (R.add((R.ebp >>> 0), 0xd7, 32)) | 0; // 76d10b: add ebp, 0xd7
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 76d111: mov dword ptr [esp + 0x24], ebp
        pc = 0x76d115; continue;
      case 0x76d115:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), (R.esi >>> 0), 32); // 76d115: cmp dword ptr [ebp], esi
        if (!R.zf) { pc = 0x76d1ab; continue; } // 76d118: jne 0x76d1ab
        pc = 0x76d11e; continue;
      case 0x76d11e:
        R.m.w32(((R.ebp) | 0) >>> 0, 0x0); // 76d11e: mov dword ptr [ebp], 0
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 76d125: mov eax, dword ptr [esi + 0x24]
        R.push(0x0); // 76d128: push 0
        R.push(0x0); // 76d12a: push 0
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 76d12c: mov ecx, dword ptr [eax + 0x53]
        R.push(0x0); // 76d12f: push 0
        R.push(0x0); // 76d131: push 0
        R.push((R.ebx >>> 0)); // 76d133: push ebx
        R.push((R.ecx >>> 0)); // 76d134: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 76d135: mov ecx, dword ptr [esp + 0x2c]
        R.call(0x76db00, { n: 6, thisEcx: true, calleeClean: true }); // 76d139: call 0x76db00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d13e: test eax, eax
        if (!R.zf) { pc = 0x76d1be; continue; } // 76d140: jne 0x76d1be
        pc = 0x76d142; continue;
      case 0x76d142:
        R.edx = (((R.esp + 0x4b0) | 0)) | 0; // 76d142: lea edx, [esp + 0x4b0]
        R.eax = (((R.esp + 0x1b0) | 0)) | 0; // 76d149: lea eax, [esp + 0x1b0]
        R.push((R.edx >>> 0)); // 76d150: push edx
        R.push((R.eax >>> 0)); // 76d151: push eax
        R.push(0x0); // 76d152: push 0
        R.push(0x0); // 76d154: push 0
        R.push(0xa5b2a4); // 76d156: push 0xa5b2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 76d15b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76d160: add esp, 0x14
        R.ecx = (((R.esp + 0x4b0) | 0)) | 0; // 76d163: lea ecx, [esp + 0x4b0]
        R.edx = (((R.esp + 0x1b0) | 0)) | 0; // 76d16a: lea edx, [esp + 0x1b0]
        R.push(0x748); // 76d171: push 0x748
        R.push((R.ecx >>> 0)); // 76d176: push ecx
        R.push((R.edx >>> 0)); // 76d177: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 76d178: call 0x90d130
        R.push((R.eax >>> 0)); // 76d17d: push eax
        R.push(0x9870e8); // 76d17e: push 0x9870e8
        R.push(0xae24d0); // 76d183: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 76d188: call 0x944c9f
        R.push(0x0); // 76d18d: push 0
        R.push(0xae24d0); // 76d18f: push 0xae24d0
        R.push(0x9870e0); // 76d194: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 76d199: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 76d19e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 76d1a1: mov dword ptr [0xb67a34], 0
        pc = 0x76d1ab; continue;
      case 0x76d1ab:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 76d1ab: inc edi
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 76d1ac: add ebp, 4
        R.sub((R.edi >>> 0), 0x32, 32); // 76d1af: cmp edi, 0x32
        if (R.cL) { pc = 0x76d115; continue; } // 76d1b2: jl 0x76d115
        pc = 0x76d1b8; continue;
      case 0x76d1b8:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 76d1b8: mov dword ptr [esp + 0x24], ebp
        pc = 0x76d1d3; continue; // 76d1bc: jmp 0x76d1d3
      case 0x76d1be:
        R.eax = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 76d1be: movsx eax, byte ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76d1c3: mov ecx, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 76d1c7: mov dword ptr [esp + 0x24], ebp
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76d1cb: lea eax, [eax + eax*4]
        R.m.w8(((R.ecx + R.eax * 4 + 0x43) | 0) >>> 0, 0x0); // 76d1ce: mov byte ptr [ecx + eax*4 + 0x43], 0
        pc = 0x76d1d3; continue;
      case 0x76d1d3:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 76d1d3: mov edx, dword ptr [esp + 0x3c]
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 76d1d7: mov eax, dword ptr [esi + 0x24]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 76d1da: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 76d1e0: push 1
        R.push((R.edx >>> 0)); // 76d1e2: push edx
        R.push((R.esi >>> 0)); // 76d1e3: push esi
        R.push((R.eax >>> 0)); // 76d1e4: push eax
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 76d1e5: call 0x896c60
        pc = 0x76d314; continue; // 76d1ea: jmp 0x76d314
      case 0x76d1ef:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 76d1ef: cmp eax, edi
        if (!R.zf) { pc = 0x76d318; continue; } // 76d1f1: jne 0x76d318
        pc = 0x76d1f7; continue;
      case 0x76d1f7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76d1f7: mov cl, byte ptr [esp + 0x48]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76d1fb: mov al, byte ptr [esi + 0x5e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76d1fe: test cl, al
        if (!R.zf) { pc = 0x76d318; continue; } // 76d200: jne 0x76d318
        pc = 0x76d206; continue;
      case 0x76d206:
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 76d206: mov ebx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76d20a: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 76d20e: xor edx, edx
        R.push((R.eax >>> 0)); // 76d210: push eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 76d211: test ebx, ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 76d213: sete dl
        R.ebp = ((R.edx >>> 0)) | 0; // 76d216: mov ebp, edx
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76d218: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76d21d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d220: test eax, eax
        if (!R.zf) { pc = 0x76d22c; continue; } // 76d222: jne 0x76d22c
        pc = 0x76d224; continue;
      case 0x76d224:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 76d224: test ebp, ebp
        if (!R.zf) { pc = 0x76d230; continue; } // 76d226: jne 0x76d230
        pc = 0x76d228; continue;
      case 0x76d228:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76d228: xor bl, bl
        pc = 0x76d236; continue; // 76d22a: jmp 0x76d236
      case 0x76d22c:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 76d22c: test ebp, ebp
        if (R.zf) { pc = 0x76d234; continue; } // 76d22e: je 0x76d234
        pc = 0x76d230; continue;
      case 0x76d230:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 76d230: mov bl, 1
        pc = 0x76d236; continue; // 76d232: jmp 0x76d236
      case 0x76d234:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 76d234: mov bl, 2
        pc = 0x76d236; continue;
      case 0x76d236:
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76d236: mov byte ptr [esp + 0x34], bl
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 76d23a: xor edi, edi
        pc = 0x76d23c; continue;
      case 0x76d23c:
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 76d23c: mov ecx, dword ptr [esi + 0x24]
        R.push((R.ebp >>> 0)); // 76d23f: push ebp
        R.push((R.edi >>> 0)); // 76d240: push edi
        R.push((R.ecx >>> 0)); // 76d241: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 76d242: mov ecx, dword ptr [0xde1d08]
        R.call(0x8968f0, { n: 3, thisEcx: true, calleeClean: true }); // 76d248: call 0x8968f0
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 76d24d: cmp esi, eax
        if (!R.zf) { pc = 0x76d2f9; continue; } // 76d24f: jne 0x76d2f9
        pc = 0x76d255; continue;
      case 0x76d255:
        R.edx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 76d255: mov edx, dword ptr [esi + 0x24]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 76d258: mov ecx, dword ptr [0xde1d08]
        R.push((R.ebp >>> 0)); // 76d25e: push ebp
        R.push((R.edi >>> 0)); // 76d25f: push edi
        R.push((R.edx >>> 0)); // 76d260: push edx
        R.call(0x896e90, { n: 3, thisEcx: true, calleeClean: true }); // 76d261: call 0x896e90
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 76d266: test bl, bl
        if (R.zf) { pc = 0x76d290; continue; } // 76d268: je 0x76d290
        pc = 0x76d26a; continue;
      case 0x76d26a:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 76d26a: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 76d26e: mov edx, dword ptr [esp + 0x34]
        R.push(0x0); // 76d272: push 0
        R.push(0x0); // 76d274: push 0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76d276: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 76d278: mov eax, dword ptr [esi + 0x24]
        R.push(0x0); // 76d27b: push 0
        R.push((R.ecx >>> 0)); // 76d27d: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 76d27e: mov ecx, dword ptr [eax + 0x53]
        R.push((R.edx >>> 0)); // 76d281: push edx
        R.push((R.ecx >>> 0)); // 76d282: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 76d283: mov ecx, dword ptr [esp + 0x2c]
        R.call(0x76db00, { n: 6, thisEcx: true, calleeClean: true }); // 76d287: call 0x76db00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d28c: test eax, eax
        if (!R.zf) { pc = 0x76d305; continue; } // 76d28e: jne 0x76d305
        pc = 0x76d290; continue;
      case 0x76d290:
        R.edx = (((R.esp + 0x2b0) | 0)) | 0; // 76d290: lea edx, [esp + 0x2b0]
        R.eax = (((R.esp + 0x3b0) | 0)) | 0; // 76d297: lea eax, [esp + 0x3b0]
        R.push((R.edx >>> 0)); // 76d29e: push edx
        R.push((R.eax >>> 0)); // 76d29f: push eax
        R.push(0x0); // 76d2a0: push 0
        R.push(0x0); // 76d2a2: push 0
        R.push(0xa5b2a4); // 76d2a4: push 0xa5b2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 76d2a9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76d2ae: add esp, 0x14
        R.ecx = (((R.esp + 0x2b0) | 0)) | 0; // 76d2b1: lea ecx, [esp + 0x2b0]
        R.edx = (((R.esp + 0x3b0) | 0)) | 0; // 76d2b8: lea edx, [esp + 0x3b0]
        R.push(0x76b); // 76d2bf: push 0x76b
        R.push((R.ecx >>> 0)); // 76d2c4: push ecx
        R.push((R.edx >>> 0)); // 76d2c5: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 76d2c6: call 0x90d130
        R.push((R.eax >>> 0)); // 76d2cb: push eax
        R.push(0x9870e8); // 76d2cc: push 0x9870e8
        R.push(0xae24d0); // 76d2d1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 76d2d6: call 0x944c9f
        R.push(0x0); // 76d2db: push 0
        R.push(0xae24d0); // 76d2dd: push 0xae24d0
        R.push(0x9870e0); // 76d2e2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 76d2e7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 76d2ec: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 76d2ef: mov dword ptr [0xb67a34], 0
        pc = 0x76d2f9; continue;
      case 0x76d2f9:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 76d2f9: inc edi
        R.sub((R.edi >>> 0), 0x14, 32); // 76d2fa: cmp edi, 0x14
        if (R.cL) { pc = 0x76d23c; continue; } // 76d2fd: jl 0x76d23c
        pc = 0x76d303; continue;
      case 0x76d303:
        pc = 0x76d314; continue; // 76d303: jmp 0x76d314
      case 0x76d305:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76d305: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76d309: movsx eax, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76d30c: lea eax, [eax + eax*4]
        R.m.w8(((R.ecx + R.eax * 4 + 0x43) | 0) >>> 0, 0x0); // 76d30f: mov byte ptr [ecx + eax*4 + 0x43], 0
        pc = 0x76d314; continue;
      case 0x76d314:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76d314: mov edi, dword ptr [esp + 0x10]
        pc = 0x76d318; continue;
      case 0x76d318:
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 76d318: mov edx, dword ptr [esp + 0x48]
        R.push((R.edx >>> 0)); // 76d31c: push edx
        R.push((R.esi >>> 0)); // 76d31d: push esi
        R.call(0x540980, { n: 2, thisEcx: false, calleeClean: false }); // 76d31e: call 0x540980
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76d323: mov al, byte ptr [esi + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 76d326: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 76d329: cmp al, 5
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 76d32b: mov dword ptr [esi + 0x24], edi
        if (R.zf) { pc = 0x76d33a; continue; } // 76d32e: je 0x76d33a
        pc = 0x76d330; continue;
      case 0x76d330:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 76d330: cmp al, 0xc
        if (R.zf) { pc = 0x76d33a; continue; } // 76d332: je 0x76d33a
        pc = 0x76d334; continue;
      case 0x76d334:
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0xb); // 76d334: mov byte ptr [esi + 0x28], 0xb
        pc = 0x76d33e; continue; // 76d338: jmp 0x76d33e
      case 0x76d33a:
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0xc); // 76d33a: mov byte ptr [esi + 0x28], 0xc
        pc = 0x76d33e; continue;
      case 0x76d33e:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76d33e: mov esi, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 76d340: mov ecx, dword ptr [0xae2d0c]
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 76d346: lea eax, [esi + esi*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 76d349: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 76d34c: sub eax, esi
        R.ecx = (((R.eax + R.ecx + 0x9) | 0)) | 0; // 76d34e: lea ecx, [eax + ecx + 9]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76d352: mov al, byte ptr [ecx]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76d354: test al, al
        if (!R.cL) { pc = 0x76d35c; continue; } // 76d356: jge 0x76d35c
        pc = 0x76d358; continue;
      case 0x76d358:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76d358: xor eax, eax
        pc = 0x76d36a; continue; // 76d35a: jmp 0x76d36a
      case 0x76d35c:
        R.sub(((R.eax >>> 0) & 0xff), 0x64, 8); // 76d35c: cmp al, 0x64
        if (R.cLE) { pc = 0x76d367; continue; } // 76d35e: jle 0x76d367
        pc = 0x76d360; continue;
      case 0x76d360:
        R.eax = (0x64) | 0; // 76d360: mov eax, 0x64
        pc = 0x76d36a; continue; // 76d365: jmp 0x76d36a
      case 0x76d367:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76d367: movsx eax, al
        pc = 0x76d36a; continue;
      case 0x76d36a:
        R.ebx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 76d36a: mov ebx, dword ptr [esp + 0x6c]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76d36e: mov byte ptr [ecx], al
        pc = 0x76d370; continue;
      case 0x76d370:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 76d370: mov edx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 76d374: mov eax, dword ptr [esp + 0x4c]
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 76d378: mov esi, dword ptr [esp + 0x38]
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 76d37c: add edx, 2
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 76d37f: mov dword ptr [esp + 0x30], edx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 76d383: inc eax
        R.edx = (((R.m.u8(((R.ebx) | 0) >>> 0)) << 24 >> 24)) | 0; // 76d384: movsx edx, byte ptr [ebx]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 76d387: add esi, 4
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 76d38a: cmp eax, edx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 76d38c: mov dword ptr [esp + 0x4c], eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 76d390: mov dword ptr [esp + 0x38], esi
        if (R.cL) { pc = 0x76d074; continue; } // 76d394: jl 0x76d074
        pc = 0x76d39a; continue;
      case 0x76d39a:
        R.push(0x778ef0); // 76d39a: push 0x778ef0
        R.push(0x4); // 76d39f: push 4
        R.eax = (((R.edi + 0xd7) | 0)) | 0; // 76d3a1: lea eax, [edi + 0xd7]
        R.push(0x32); // 76d3a7: push 0x32
        R.push((R.eax >>> 0)); // 76d3a9: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 76d3aa: call 0x945333
        R.ecx = (R.m.u32(((R.esp + 0x8fc) | 0) >>> 0)) | 0; // 76d3af: mov ecx, dword ptr [esp + 0x8fc]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 76d3b6: add esp, 0x10
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 76d3b9: test ecx, ecx
        if (R.zf) { pc = 0x76d3c4; continue; } // 76d3bb: je 0x76d3c4
        pc = 0x76d3bd; continue;
      case 0x76d3bd:
        R.eax = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 76d3bd: mov eax, dword ptr [ecx + 0x14]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76d3c0: mov eax, dword ptr [eax]
        pc = 0x76d3c7; continue; // 76d3c2: jmp 0x76d3c7
      case 0x76d3c4:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 76d3c4: or eax, 0xffffffff
        pc = 0x76d3c7; continue;
      case 0x76d3c7:
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 76d3c7: mov edx, dword ptr [esp + 0x58]
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 76d3cb: mov ebx, dword ptr [esp + 0x28]
        R.push(0x0); // 76d3cf: push 0
        R.push(0x0); // 76d3d1: push 0
        R.push((R.edx >>> 0)); // 76d3d3: push edx
        R.push((R.eax >>> 0)); // 76d3d4: push eax
        R.push((R.ecx >>> 0)); // 76d3d5: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 76d3d6: mov ecx, dword ptr [esp + 0x28]
        R.push((R.ebx >>> 0)); // 76d3da: push ebx
        R.push((R.edi >>> 0)); // 76d3db: push edi
        R.call(0x76e0b0, { n: 7, thisEcx: true, calleeClean: true }); // 76d3dc: call 0x76e0b0
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 76d3e1: xor esi, esi
        pc = 0x76d3e3; continue;
      case 0x76d3e3:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 76d3e3: mov ecx, dword ptr [0xde1d08]
        R.push((R.ebx >>> 0)); // 76d3e9: push ebx
        R.push((R.esi >>> 0)); // 76d3ea: push esi
        R.push((R.edi >>> 0)); // 76d3eb: push edi
        R.call(0x8968f0, { n: 3, thisEcx: true, calleeClean: true }); // 76d3ec: call 0x8968f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d3f1: test eax, eax
        if (R.zf) { pc = 0x76d408; continue; } // 76d3f3: je 0x76d408
        pc = 0x76d3f5; continue;
      case 0x76d3f5:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.edi >>> 0), 32); // 76d3f5: cmp dword ptr [eax + 0x24], edi
        if (R.zf) { pc = 0x76d408; continue; } // 76d3f8: je 0x76d408
        pc = 0x76d3fa; continue;
      case 0x76d3fa:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 76d3fa: mov ecx, dword ptr [0xde1d08]
        R.push((R.ebx >>> 0)); // 76d400: push ebx
        R.push((R.esi >>> 0)); // 76d401: push esi
        R.push((R.edi >>> 0)); // 76d402: push edi
        R.call(0x896e90, { n: 3, thisEcx: true, calleeClean: true }); // 76d403: call 0x896e90
        pc = 0x76d408; continue;
      case 0x76d408:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 76d408: inc esi
        R.sub((R.esi >>> 0), 0x14, 32); // 76d409: cmp esi, 0x14
        if (R.cL) { pc = 0x76d3e3; continue; } // 76d40c: jl 0x76d3e3
        pc = 0x76d40e; continue;
      case 0x76d40e:
        R.ecx = (R.m.u32(((R.esp + 0x8d0) | 0) >>> 0)) | 0; // 76d40e: mov ecx, dword ptr [esp + 0x8d0]
        R.edi = (R.pop()) | 0; // 76d415: pop edi
        R.esi = (R.pop()) | 0; // 76d416: pop esi
        R.ebp = (R.pop()) | 0; // 76d417: pop ebp
        R.ebx = (R.pop()) | 0; // 76d418: pop ebx
        /* fs */ // 76d419: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x8cc, 32)) | 0; // 76d420: add esp, 0x8cc
        return R.ret(5); // 76d426: ret 0x14
      default: throw new Error(`f_76c120: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
