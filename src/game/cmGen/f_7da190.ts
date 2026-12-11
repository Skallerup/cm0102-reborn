// 0x7da190 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d020=0t, 68d1b0=0t, 7da6e0=2tc, 90bde0=0, 944c9f=6, 944cf1=1, 945a09=3, 945a60=3, 945b00=2, 9464f0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7da190(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7da190;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7da190:
        R.push(0xffffffff); // 7da190: push -1
        R.push(0x95fd4c); // 7da192: push 0x95fd4c
        R.eax = (0) | 0; // 7da197: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7da19d: push eax
        /* fs */ // 7da19e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x5e0, 32)) | 0; // 7da1a5: sub esp, 0x5e0
        R.push((R.ebx >>> 0)); // 7da1ab: push ebx
        R.push((R.ebp >>> 0)); // 7da1ac: push ebp
        R.push((R.esi >>> 0)); // 7da1ad: push esi
        R.push((R.edi >>> 0)); // 7da1ae: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 7da1af: mov ebp, ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7da1b1: xor edi, edi
        R.push(0xe); // 7da1b3: push 0xe
        R.m.w16(((R.ebp + 0x8) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7da1b5: mov word ptr [ebp + 8], di
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 7da1b9: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7da1be: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7da1c1: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7da1c5: cmp eax, edi
        R.m.w32(((R.esp + 0x5f8) | 0) >>> 0, (R.edi >>> 0)); // 7da1c7: mov dword ptr [esp + 0x5f8], edi
        if (R.zf) { pc = 0x7da1d9; continue; } // 7da1ce: je 0x7da1d9
        pc = 0x7da1d0; continue;
      case 0x7da1d0:
        R.ecx = ((R.eax >>> 0)) | 0; // 7da1d0: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 7da1d2: call 0x68d020
        pc = 0x7da1db; continue; // 7da1d7: jmp 0x7da1db
      case 0x7da1d9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7da1d9: xor eax, eax
        pc = 0x7da1db; continue;
      case 0x7da1db:
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 7da1db: or esi, 0xffffffff
        R.push(0xe); // 7da1de: push 0xe
        R.m.w32(((R.esp + 0x5fc) | 0) >>> 0, (R.esi >>> 0)); // 7da1e0: mov dword ptr [esp + 0x5fc], esi
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 7da1e7: mov dword ptr [ebp], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 7da1ea: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7da1ef: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7da1f2: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7da1f6: cmp eax, edi
        R.m.w32(((R.esp + 0x5f8) | 0) >>> 0, 0x1); // 7da1f8: mov dword ptr [esp + 0x5f8], 1
        if (R.zf) { pc = 0x7da20e; continue; } // 7da203: je 0x7da20e
        pc = 0x7da205; continue;
      case 0x7da205:
        R.ecx = ((R.eax >>> 0)) | 0; // 7da205: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 7da207: call 0x68d020
        pc = 0x7da210; continue; // 7da20c: jmp 0x7da210
      case 0x7da20e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7da20e: xor eax, eax
        pc = 0x7da210; continue;
      case 0x7da210:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7da210: mov ecx, dword ptr [ebp]
        R.m.w32(((R.esp + 0x5f8) | 0) >>> 0, (R.esi >>> 0)); // 7da213: mov dword ptr [esp + 0x5f8], esi
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 7da21a: cmp ecx, edi
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7da21c: mov dword ptr [ebp + 4], eax
        if (R.zf) { pc = 0x7da632; continue; } // 7da21f: je 0x7da632
        pc = 0x7da225; continue;
      case 0x7da225:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7da225: cmp eax, edi
        if (R.zf) { pc = 0x7da632; continue; } // 7da227: je 0x7da632
        pc = 0x7da22d; continue;
      case 0x7da22d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x600) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7da22d: mov bl, byte ptr [esp + 0x600]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7da234: movsx eax, bl
        R.sub((R.eax >>> 0), 0xc, 32); // 7da237: cmp eax, 0xc
        if (!R.cBE) { pc = 0x7da282; continue; } // 7da23a: ja 0x7da282
        pc = 0x7da23c; continue;
      case 0x7da23c:
        pc = [0x7da282, 0x7da282, 0x7da24a, 0x7da251, 0x7da258, 0x7da26d, 0x7da27b, 0x7da243, 0x7da266, 0x7da25f, 0x7da274, 0x7da282, 0x7da282][R.eax >>> 0]; continue; // 7da23c: jmp dword ptr [eax*4 + 0x7da650]
      case 0x7da243:
        R.push(0xa79458); // 7da243: push 0xa79458
        pc = 0x7da287; continue; // 7da248: jmp 0x7da287
      case 0x7da24a:
        R.push(0xa7944c); // 7da24a: push 0xa7944c
        pc = 0x7da287; continue; // 7da24f: jmp 0x7da287
      case 0x7da251:
        R.push(0xa79440); // 7da251: push 0xa79440
        pc = 0x7da287; continue; // 7da256: jmp 0x7da287
      case 0x7da258:
        R.push(0xa79434); // 7da258: push 0xa79434
        pc = 0x7da287; continue; // 7da25d: jmp 0x7da287
      case 0x7da25f:
        R.push(0xa79428); // 7da25f: push 0xa79428
        pc = 0x7da287; continue; // 7da264: jmp 0x7da287
      case 0x7da266:
        R.push(0xa7941c); // 7da266: push 0xa7941c
        pc = 0x7da287; continue; // 7da26b: jmp 0x7da287
      case 0x7da26d:
        R.push(0xa79410); // 7da26d: push 0xa79410
        pc = 0x7da287; continue; // 7da272: jmp 0x7da287
      case 0x7da274:
        R.push(0xa79404); // 7da274: push 0xa79404
        pc = 0x7da287; continue; // 7da279: jmp 0x7da287
      case 0x7da27b:
        R.push(0xa793f8); // 7da27b: push 0xa793f8
        pc = 0x7da287; continue; // 7da280: jmp 0x7da287
      case 0x7da282:
        R.push(0xa793ec); // 7da282: push 0xa793ec
        pc = 0x7da287; continue;
      case 0x7da287:
        R.push(0x9b5348); // 7da287: push 0x9b5348
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 7da28c: call 0x90bde0
        R.edi = ((R.eax >>> 0)) | 0; // 7da291: mov edi, eax
        R.ecx = ((R.esi >>> 0)) | 0; // 7da293: mov ecx, esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7da295: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7da297: add esp, 8
        R.str('repne scasb'); // 7da29a: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7da29c: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7da29e: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 7da2a0: lea edx, [esp + 0x14]
        R.eax = ((R.ecx >>> 0)) | 0; // 7da2a4: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7da2a6: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 7da2a8: mov edi, edx
        R.push(0x9899fc); // 7da2aa: push 0x9899fc
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7da2af: shr ecx, 2
        R.str('rep movsd'); // 7da2b2: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 7da2b4: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7da2b6: and ecx, 3
        R.str('rep movsb'); // 7da2b9: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7da2bb: lea ecx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 7da2bf: push ecx
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 7da2c0: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 7da2c5: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7da2c7: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7da2ca: test esi, esi
        if (!R.zf) { pc = 0x7da329; continue; } // 7da2cc: jne 0x7da329
        pc = 0x7da2ce; continue;
      case 0x7da2ce:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7da2ce: test bl, bl
        if (R.zf) { pc = 0x7da2db; continue; } // 7da2d0: je 0x7da2db
        pc = 0x7da2d2; continue;
      case 0x7da2d2:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 7da2d2: cmp bl, 1
        if (!R.zf) { pc = 0x7da632; continue; } // 7da2d5: jne 0x7da632
        pc = 0x7da2db; continue;
      case 0x7da2db:
        R.push(0xa793e0); // 7da2db: push 0xa793e0
        R.push(0x9b5348); // 7da2e0: push 0x9b5348
        R.call(0x90bde0, { n: 0, thisEcx: false, calleeClean: false }); // 7da2e5: call 0x90bde0
        R.edi = ((R.eax >>> 0)) | 0; // 7da2ea: mov edi, eax
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7da2ec: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7da2ef: xor eax, eax
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7da2f1: lea edx, [esp + 0x1c]
        R.str('repne scasb'); // 7da2f5: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7da2f7: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7da2f9: sub edi, ecx
        R.push(0x9899fc); // 7da2fb: push 0x9899fc
        R.eax = ((R.ecx >>> 0)) | 0; // 7da300: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7da302: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 7da304: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7da306: shr ecx, 2
        R.str('rep movsd'); // 7da309: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 7da30b: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7da30d: and ecx, 3
        R.str('rep movsb'); // 7da310: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7da312: lea ecx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 7da316: push ecx
        R.call(0x945b00, { n: 4, thisEcx: false, calleeClean: false }); // 7da317: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 7da31c: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7da31e: add esp, 0x10
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7da321: test esi, esi
        if (R.zf) { pc = 0x7da632; continue; } // 7da323: je 0x7da632
        pc = 0x7da329; continue;
      case 0x7da329:
        R.edx = (((R.esp + 0x208) | 0)) | 0; // 7da329: lea edx, [esp + 0x208]
        R.ecx = ((R.ebp >>> 0)) | 0; // 7da330: mov ecx, ebp
        R.push((R.edx >>> 0)); // 7da332: push edx
        R.push((R.esi >>> 0)); // 7da333: push esi
        R.call(0x7da6e0, { n: 2, thisEcx: true, calleeClean: true }); // 7da334: call 0x7da6e0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7da339: test al, al
        if (R.zf) { pc = 0x7da351; continue; } // 7da33b: je 0x7da351
        pc = 0x7da33d; continue;
      case 0x7da33d:
        R.eax = (((R.esp + 0x208) | 0)) | 0; // 7da33d: lea eax, [esp + 0x208]
        R.ecx = ((R.ebp >>> 0)) | 0; // 7da344: mov ecx, ebp
        R.push((R.eax >>> 0)); // 7da346: push eax
        R.push((R.esi >>> 0)); // 7da347: push esi
        R.call(0x7da6e0, { n: 2, thisEcx: true, calleeClean: true }); // 7da348: call 0x7da6e0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7da34d: test al, al
        if (!R.zf) { pc = 0x7da33d; continue; } // 7da34f: jne 0x7da33d
        pc = 0x7da351; continue;
      case 0x7da351:
        R.push((R.esi >>> 0)); // 7da351: push esi
        R.call(0x945a09, { n: 0, thisEcx: false, calleeClean: false }); // 7da352: call 0x945a09
        R.push(0xa793d8); // 7da357: push 0xa793d8
        R.push(0xae2c98); // 7da35c: push 0xae2c98
        R.call(0x945a60, { n: 3, thisEcx: false, calleeClean: false }); // 7da361: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7da366: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7da369: test eax, eax
        if (R.zf) { pc = 0x7da632; continue; } // 7da36b: je 0x7da632
        pc = 0x7da371; continue;
      case 0x7da371:
        R.push(0xa793d4); // 7da371: push 0xa793d4
        R.push(0xa793c8); // 7da376: push 0xa793c8
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 7da37b: call 0x945b00
        R.edi = ((R.eax >>> 0)) | 0; // 7da380: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7da382: add esp, 8
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7da385: test edi, edi
        if (R.zf) { pc = 0x7da632; continue; } // 7da387: je 0x7da632
        pc = 0x7da38d; continue;
      case 0x7da38d:
        R.push(0xa793ac); // 7da38d: push 0xa793ac
        R.push((R.edi >>> 0)); // 7da392: push edi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7da393: call 0x9464f0
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 7da398: mov eax, dword ptr [ebp + 4]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7da39b: xor esi, esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7da39d: add esp, 8
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 7da3a0: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 7da3a3: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 7da3a6: mov ecx, dword ptr [ebp + 4]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 7da3a9: cmp word ptr [ecx], si
        if (R.cLE) { pc = 0x7da4b8; continue; } // 7da3ac: jle 0x7da4b8
        pc = 0x7da3b2; continue;
      case 0x7da3b2:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7da3b2: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7da3b7: test eax, eax
        if (R.zf) { pc = 0x7da4b8; continue; } // 7da3b9: je 0x7da4b8
        pc = 0x7da3bf; continue;
      case 0x7da3bf:
        R.ecx = (R.m.u32(((R.eax + 0xcb) | 0) >>> 0)) | 0; // 7da3bf: mov ecx, dword ptr [eax + 0xcb]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 7da3c5: cmp ecx, -1
        if (R.zf) { pc = 0x7da471; continue; } // 7da3c8: je 0x7da471
        pc = 0x7da3ce; continue;
      case 0x7da3ce:
        R.edx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 7da3ce: mov edx, dword ptr [eax + 0xcf]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 7da3d4: cmp edx, -1
        if (R.zf) { pc = 0x7da42c; continue; } // 7da3d7: je 0x7da42c
        pc = 0x7da3d9; continue;
      case 0x7da3d9:
        R.ebx = (((R.edx + R.edx * 8) | 0)) | 0; // 7da3d9: lea ebx, [edx + edx*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 7da3dc: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 7da3df: add ebx, edx
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7da3e1: mov edx, dword ptr [0xae23a8]
        R.edx = (((R.edx + R.ebx * 2 + 0x4) | 0)) | 0; // 7da3e7: lea edx, [edx + ebx*2 + 4]
        R.push((R.edx >>> 0)); // 7da3eb: push edx
        R.edx = (((R.ecx * 8) | 0)) | 0; // 7da3ec: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7da3f3: sub edx, ecx
        R.ecx = (R.m.u32(((0xae23ac) | 0) >>> 0)) | 0; // 7da3f5: mov ecx, dword ptr [0xae23ac]
        R.edx = (((R.ecx + R.edx * 8 + 0x4) | 0)) | 0; // 7da3fb: lea edx, [ecx + edx*8 + 4]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 7da3ff: lea ecx, [eax + 2]
        R.push((R.edx >>> 0)); // 7da402: push edx
        R.push((R.ecx >>> 0)); // 7da403: push ecx
        R.edx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 7da404: movsx edx, word ptr [eax]
        R.ecx = (((R.m.u8(((R.eax + 0xca) | 0) >>> 0)) << 24 >> 24)) | 0; // 7da407: movsx ecx, byte ptr [eax + 0xca]
        R.push((R.edx >>> 0)); // 7da40e: push edx
        R.push((R.ecx >>> 0)); // 7da40f: push ecx
        R.edx = (((R.m.u8(((R.eax + 0xd3) | 0) >>> 0)) << 24 >> 24)) | 0; // 7da410: movsx edx, byte ptr [eax + 0xd3]
        R.push((R.edx >>> 0)); // 7da417: push edx
        R.push(0xa7936c); // 7da418: push 0xa7936c
        R.push(0xde1f64); // 7da41d: push 0xde1f64
        R.call(0x944c9f, { n: 8, thisEcx: false, calleeClean: false }); // 7da422: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 7da427: add esp, 0x20
        pc = 0x7da49b; continue; // 7da42a: jmp 0x7da49b
      case 0x7da42c:
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 7da42c: cmp ecx, -1
        if (R.zf) { pc = 0x7da471; continue; } // 7da42f: je 0x7da471
        pc = 0x7da431; continue;
      case 0x7da431:
        R.edx = (((R.ecx * 8) | 0)) | 0; // 7da431: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7da438: sub edx, ecx
        R.ecx = (R.m.u32(((0xae23ac) | 0) >>> 0)) | 0; // 7da43a: mov ecx, dword ptr [0xae23ac]
        R.edx = (((R.ecx + R.edx * 8 + 0x4) | 0)) | 0; // 7da440: lea edx, [ecx + edx*8 + 4]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 7da444: lea ecx, [eax + 2]
        R.push((R.edx >>> 0)); // 7da447: push edx
        R.push((R.ecx >>> 0)); // 7da448: push ecx
        R.edx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 7da449: movsx edx, word ptr [eax]
        R.ecx = (((R.m.u8(((R.eax + 0xca) | 0) >>> 0)) << 24 >> 24)) | 0; // 7da44c: movsx ecx, byte ptr [eax + 0xca]
        R.push((R.edx >>> 0)); // 7da453: push edx
        R.push((R.ecx >>> 0)); // 7da454: push ecx
        R.edx = (((R.m.u8(((R.eax + 0xd3) | 0) >>> 0)) << 24 >> 24)) | 0; // 7da455: movsx edx, byte ptr [eax + 0xd3]
        R.push((R.edx >>> 0)); // 7da45c: push edx
        R.push(0xa7932c); // 7da45d: push 0xa7932c
        R.push(0xde1f64); // 7da462: push 0xde1f64
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 7da467: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 7da46c: add esp, 0x1c
        pc = 0x7da49b; continue; // 7da46f: jmp 0x7da49b
      case 0x7da471:
        R.edx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 7da471: movsx edx, word ptr [eax]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 7da474: lea ecx, [eax + 2]
        R.push((R.ecx >>> 0)); // 7da477: push ecx
        R.push((R.edx >>> 0)); // 7da478: push edx
        R.ecx = (((R.m.u8(((R.eax + 0xca) | 0) >>> 0)) << 24 >> 24)) | 0; // 7da479: movsx ecx, byte ptr [eax + 0xca]
        R.edx = (((R.m.u8(((R.eax + 0xd3) | 0) >>> 0)) << 24 >> 24)) | 0; // 7da480: movsx edx, byte ptr [eax + 0xd3]
        R.push((R.ecx >>> 0)); // 7da487: push ecx
        R.push((R.edx >>> 0)); // 7da488: push edx
        R.push(0xa792e8); // 7da489: push 0xa792e8
        R.push(0xde1f64); // 7da48e: push 0xde1f64
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 7da493: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7da498: add esp, 0x18
        pc = 0x7da49b; continue;
      case 0x7da49b:
        R.push(0xde1f64); // 7da49b: push 0xde1f64
        R.push((R.edi >>> 0)); // 7da4a0: push edi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7da4a1: call 0x9464f0
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 7da4a6: mov ecx, dword ptr [ebp + 4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7da4a9: add esp, 8
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7da4ac: inc esi
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 7da4ad: movsx eax, word ptr [ecx]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7da4b0: cmp esi, eax
        if (R.cL) { pc = 0x7da3b2; continue; } // 7da4b2: jl 0x7da3b2
        pc = 0x7da4b8; continue;
      case 0x7da4b8:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7da4b8: mov eax, dword ptr [ebp]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7da4bb: xor esi, esi
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 7da4bd: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 7da4c0: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7da4c3: mov ecx, dword ptr [ebp]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 7da4c6: cmp word ptr [ecx], si
        if (R.cLE) { pc = 0x7da61e; continue; } // 7da4c9: jle 0x7da61e
        pc = 0x7da4cf; continue;
      case 0x7da4cf:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7da4cf: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7da4d4: test eax, eax
        if (R.zf) { pc = 0x7da61e; continue; } // 7da4d6: je 0x7da61e
        pc = 0x7da4dc; continue;
      case 0x7da4dc:
        R.ecx = (R.m.u32(((R.eax + 0xcb) | 0) >>> 0)) | 0; // 7da4dc: mov ecx, dword ptr [eax + 0xcb]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 7da4e2: cmp ecx, -1
        if (R.zf) { pc = 0x7da548; continue; } // 7da4e5: je 0x7da548
        pc = 0x7da4e7; continue;
      case 0x7da4e7:
        R.edx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 7da4e7: mov edx, dword ptr [eax + 0xcf]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 7da4ed: cmp edx, -1
        if (R.zf) { pc = 0x7da548; continue; } // 7da4f0: je 0x7da548
        pc = 0x7da4f2; continue;
      case 0x7da4f2:
        R.ebx = (((R.edx + R.edx * 8) | 0)) | 0; // 7da4f2: lea ebx, [edx + edx*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 7da4f5: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 7da4f8: add ebx, edx
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7da4fa: mov edx, dword ptr [0xae23a8]
        R.edx = (((R.edx + R.ebx * 2 + 0x4) | 0)) | 0; // 7da500: lea edx, [edx + ebx*2 + 4]
        R.push((R.edx >>> 0)); // 7da504: push edx
        R.edx = (((R.ecx * 8) | 0)) | 0; // 7da505: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7da50c: sub edx, ecx
        R.ecx = (R.m.u32(((0xae23ac) | 0) >>> 0)) | 0; // 7da50e: mov ecx, dword ptr [0xae23ac]
        R.edx = (((R.ecx + R.edx * 8 + 0x4) | 0)) | 0; // 7da514: lea edx, [ecx + edx*8 + 4]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 7da518: lea ecx, [eax + 2]
        R.push((R.edx >>> 0)); // 7da51b: push edx
        R.push((R.ecx >>> 0)); // 7da51c: push ecx
        R.edx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 7da51d: movsx edx, word ptr [eax]
        R.ecx = (((R.m.u8(((R.eax + 0xca) | 0) >>> 0)) << 24 >> 24)) | 0; // 7da520: movsx ecx, byte ptr [eax + 0xca]
        R.push((R.edx >>> 0)); // 7da527: push edx
        R.push((R.ecx >>> 0)); // 7da528: push ecx
        R.edx = (((R.m.u8(((R.eax + 0xd3) | 0) >>> 0)) << 24 >> 24)) | 0; // 7da529: movsx edx, byte ptr [eax + 0xd3]
        R.push((R.edx >>> 0)); // 7da530: push edx
        R.push(0xa792a8); // 7da531: push 0xa792a8
        R.push(0xde1f64); // 7da536: push 0xde1f64
        R.call(0x944c9f, { n: 8, thisEcx: false, calleeClean: false }); // 7da53b: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 7da540: add esp, 0x20
        pc = 0x7da601; continue; // 7da543: jmp 0x7da601
      case 0x7da548:
        R.edx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 7da548: mov edx, dword ptr [eax + 0xcf]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 7da54e: cmp edx, -1
        if (R.zf) { pc = 0x7da592; continue; } // 7da551: je 0x7da592
        pc = 0x7da553; continue;
      case 0x7da553:
        R.ecx = (((R.edx + R.edx * 8) | 0)) | 0; // 7da553: lea ecx, [edx + edx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7da556: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 7da559: add ecx, edx
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7da55b: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.edx + R.ecx * 2 + 0x4) | 0)) | 0; // 7da561: lea ecx, [edx + ecx*2 + 4]
        R.edx = (((R.eax + 0x2) | 0)) | 0; // 7da565: lea edx, [eax + 2]
        R.push((R.ecx >>> 0)); // 7da568: push ecx
        R.push((R.edx >>> 0)); // 7da569: push edx
        R.ecx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 7da56a: movsx ecx, word ptr [eax]
        R.edx = (((R.m.u8(((R.eax + 0xca) | 0) >>> 0)) << 24 >> 24)) | 0; // 7da56d: movsx edx, byte ptr [eax + 0xca]
        R.eax = (((R.m.u8(((R.eax + 0xd3) | 0) >>> 0)) << 24 >> 24)) | 0; // 7da574: movsx eax, byte ptr [eax + 0xd3]
        R.push((R.ecx >>> 0)); // 7da57b: push ecx
        R.push((R.edx >>> 0)); // 7da57c: push edx
        R.push((R.eax >>> 0)); // 7da57d: push eax
        R.push(0xa79264); // 7da57e: push 0xa79264
        R.push(0xde1f64); // 7da583: push 0xde1f64
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 7da588: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 7da58d: add esp, 0x1c
        pc = 0x7da601; continue; // 7da590: jmp 0x7da601
      case 0x7da592:
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 7da592: cmp ecx, -1
        if (R.zf) { pc = 0x7da5d7; continue; } // 7da595: je 0x7da5d7
        pc = 0x7da597; continue;
      case 0x7da597:
        R.edx = (((R.ecx * 8) | 0)) | 0; // 7da597: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7da59e: sub edx, ecx
        R.ecx = (R.m.u32(((0xae23ac) | 0) >>> 0)) | 0; // 7da5a0: mov ecx, dword ptr [0xae23ac]
        R.edx = (((R.ecx + R.edx * 8 + 0x4) | 0)) | 0; // 7da5a6: lea edx, [ecx + edx*8 + 4]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 7da5aa: lea ecx, [eax + 2]
        R.push((R.edx >>> 0)); // 7da5ad: push edx
        R.push((R.ecx >>> 0)); // 7da5ae: push ecx
        R.edx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 7da5af: movsx edx, word ptr [eax]
        R.ecx = (((R.m.u8(((R.eax + 0xca) | 0) >>> 0)) << 24 >> 24)) | 0; // 7da5b2: movsx ecx, byte ptr [eax + 0xca]
        R.push((R.edx >>> 0)); // 7da5b9: push edx
        R.push((R.ecx >>> 0)); // 7da5ba: push ecx
        R.edx = (((R.m.u8(((R.eax + 0xd3) | 0) >>> 0)) << 24 >> 24)) | 0; // 7da5bb: movsx edx, byte ptr [eax + 0xd3]
        R.push((R.edx >>> 0)); // 7da5c2: push edx
        R.push(0xa79220); // 7da5c3: push 0xa79220
        R.push(0xde1f64); // 7da5c8: push 0xde1f64
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 7da5cd: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 7da5d2: add esp, 0x1c
        pc = 0x7da601; continue; // 7da5d5: jmp 0x7da601
      case 0x7da5d7:
        R.edx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 7da5d7: movsx edx, word ptr [eax]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 7da5da: lea ecx, [eax + 2]
        R.push((R.ecx >>> 0)); // 7da5dd: push ecx
        R.push((R.edx >>> 0)); // 7da5de: push edx
        R.ecx = (((R.m.u8(((R.eax + 0xca) | 0) >>> 0)) << 24 >> 24)) | 0; // 7da5df: movsx ecx, byte ptr [eax + 0xca]
        R.edx = (((R.m.u8(((R.eax + 0xd3) | 0) >>> 0)) << 24 >> 24)) | 0; // 7da5e6: movsx edx, byte ptr [eax + 0xd3]
        R.push((R.ecx >>> 0)); // 7da5ed: push ecx
        R.push((R.edx >>> 0)); // 7da5ee: push edx
        R.push(0xa791dc); // 7da5ef: push 0xa791dc
        R.push(0xde1f64); // 7da5f4: push 0xde1f64
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 7da5f9: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7da5fe: add esp, 0x18
        pc = 0x7da601; continue;
      case 0x7da601:
        R.push(0xde1f64); // 7da601: push 0xde1f64
        R.push((R.edi >>> 0)); // 7da606: push edi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7da607: call 0x9464f0
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7da60c: mov ecx, dword ptr [ebp]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7da60f: add esp, 8
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7da612: inc esi
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 7da613: movsx eax, word ptr [ecx]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7da616: cmp esi, eax
        if (R.cL) { pc = 0x7da4cf; continue; } // 7da618: jl 0x7da4cf
        pc = 0x7da61e; continue;
      case 0x7da61e:
        R.push(0xa791c0); // 7da61e: push 0xa791c0
        R.push((R.edi >>> 0)); // 7da623: push edi
        R.call(0x9464f0, { n: 0, thisEcx: false, calleeClean: false }); // 7da624: call 0x9464f0
        R.push((R.edi >>> 0)); // 7da629: push edi
        R.call(0x945a09, { n: 3, thisEcx: false, calleeClean: false }); // 7da62a: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7da62f: add esp, 0xc
        pc = 0x7da632; continue;
      case 0x7da632:
        R.ecx = (R.m.u32(((R.esp + 0x5f0) | 0) >>> 0)) | 0; // 7da632: mov ecx, dword ptr [esp + 0x5f0]
        R.edi = (R.pop()) | 0; // 7da639: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 7da63a: mov eax, ebp
        R.esi = (R.pop()) | 0; // 7da63c: pop esi
        R.ebp = (R.pop()) | 0; // 7da63d: pop ebp
        R.ebx = (R.pop()) | 0; // 7da63e: pop ebx
        /* fs */ // 7da63f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x5ec, 32)) | 0; // 7da646: add esp, 0x5ec
        return R.ret(1); // 7da64c: ret 4
      default: throw new Error(`f_7da190: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
