// 0x6ab2d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53dba0=4, 66f4e0=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6ab2d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ab2d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ab2d0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6ab2d0: mov ecx, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x264, 32)) | 0; // 6ab2d4: sub esp, 0x264
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ab2da: xor dl, dl
        R.push((R.ebx >>> 0)); // 6ab2dc: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ab2dd: xor bl, bl
        R.push((R.esi >>> 0)); // 6ab2df: push esi
        R.push((R.edi >>> 0)); // 6ab2e0: push edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ab2e1: test ecx, ecx
        if (R.zf) { pc = 0x6ab657; continue; } // 6ab2e3: je 0x6ab657
        pc = 0x6ab2e9; continue;
      case 0x6ab2e9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x278) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ab2e9: mov al, byte ptr [esp + 0x278]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ab2f0: test al, al
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6ab2f2: mov eax, dword ptr [ecx]
        if (R.zf) { pc = 0x6ab35f; continue; } // 6ab2f4: je 0x6ab35f
        pc = 0x6ab2f6; continue;
      case 0x6ab2f6:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6ab2f6: cmp eax, -1
        if (R.zf) { pc = 0x6ab318; continue; } // 6ab2f9: je 0x6ab318
        pc = 0x6ab2fb; continue;
      case 0x6ab2fb:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6ab2fb: lea ecx, [eax + eax*4]
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ab2fe: mov dl, 1
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6ab300: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6ab303: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6ab309: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6ab30c: lea eax, [ecx + eax*2]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6ab30f: mov dword ptr [esp + 0xc], eax
        pc = 0x6ab3c0; continue; // 6ab313: jmp 0x6ab3c0
      case 0x6ab318:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 6ab318: mov eax, dword ptr [ecx + 4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6ab31b: cmp eax, -1
        if (R.zf) { pc = 0x6ab33d; continue; } // 6ab31e: je 0x6ab33d
        pc = 0x6ab320; continue;
      case 0x6ab320:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6ab320: lea ecx, [eax + eax*4]
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ab323: mov dl, 1
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6ab325: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6ab328: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6ab32e: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6ab331: lea eax, [ecx + eax*2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6ab334: mov dword ptr [esp + 0x10], eax
        pc = 0x6ab3c0; continue; // 6ab338: jmp 0x6ab3c0
      case 0x6ab33d:
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 6ab33d: mov eax, dword ptr [ecx + 8]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6ab340: cmp eax, -1
        if (R.zf) { pc = 0x6ab3c0; continue; } // 6ab343: je 0x6ab3c0
        pc = 0x6ab345; continue;
      case 0x6ab345:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6ab345: lea ecx, [eax + eax*4]
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ab348: mov dl, 1
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6ab34a: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6ab34d: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6ab353: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6ab356: lea eax, [ecx + eax*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6ab359: mov dword ptr [esp + 0x14], eax
        pc = 0x6ab3c0; continue; // 6ab35d: jmp 0x6ab3c0
      case 0x6ab35f:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6ab35f: cmp eax, -1
        if (R.zf) { pc = 0x6ab37e; continue; } // 6ab362: je 0x6ab37e
        pc = 0x6ab364; continue;
      case 0x6ab364:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6ab364: lea ecx, [eax + eax*4]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ab367: mov bl, 1
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6ab369: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6ab36c: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6ab372: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6ab375: lea eax, [ecx + eax*2]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6ab378: mov dword ptr [esp + 0xc], eax
        pc = 0x6ab3c0; continue; // 6ab37c: jmp 0x6ab3c0
      case 0x6ab37e:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 6ab37e: mov eax, dword ptr [ecx + 4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6ab381: cmp eax, -1
        if (R.zf) { pc = 0x6ab3a0; continue; } // 6ab384: je 0x6ab3a0
        pc = 0x6ab386; continue;
      case 0x6ab386:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6ab386: lea ecx, [eax + eax*4]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ab389: mov bl, 1
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6ab38b: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6ab38e: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6ab394: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6ab397: lea eax, [ecx + eax*2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6ab39a: mov dword ptr [esp + 0x10], eax
        pc = 0x6ab3c0; continue; // 6ab39e: jmp 0x6ab3c0
      case 0x6ab3a0:
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 6ab3a0: mov eax, dword ptr [ecx + 8]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6ab3a3: cmp eax, -1
        if (R.zf) { pc = 0x6ab3c0; continue; } // 6ab3a6: je 0x6ab3c0
        pc = 0x6ab3a8; continue;
      case 0x6ab3a8:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6ab3a8: lea ecx, [eax + eax*4]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ab3ab: mov bl, 1
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6ab3ad: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6ab3b0: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6ab3b6: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6ab3b9: lea eax, [ecx + eax*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6ab3bc: mov dword ptr [esp + 0x14], eax
        pc = 0x6ab3c0; continue;
      case 0x6ab3c0:
        R.edi = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 6ab3c0: mov edi, dword ptr [esp + 0x280]
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ab3c7: movsx eax, dl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ab3ca: dec eax
        if (R.zf) { pc = 0x6ab4ba; continue; } // 6ab3cb: je 0x6ab4ba
        pc = 0x6ab3d1; continue;
      case 0x6ab3d1:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ab3d1: dec eax
        if (R.zf) { pc = 0x6ab464; continue; } // 6ab3d2: je 0x6ab464
        pc = 0x6ab3d8; continue;
      case 0x6ab3d8:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ab3d8: dec eax
        if (R.zf) { pc = 0x6ab3ea; continue; } // 6ab3d9: je 0x6ab3ea
        pc = 0x6ab3db; continue;
      case 0x6ab3db:
        R.esi = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 6ab3db: mov esi, dword ptr [esp + 0x27c]
        R.m.w8(((R.esi) | 0) >>> 0, 0x0); // 6ab3e2: mov byte ptr [esi], 0
        pc = 0x6ab50f; continue; // 6ab3e5: jmp 0x6ab50f
      case 0x6ab3ea:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6ab3ea: mov edx, dword ptr [esp + 0xc]
        R.push(0x1); // 6ab3ee: push 1
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6ab3f0: lea ecx, [esp + 0x1c]
        R.push(0xc8); // 6ab3f4: push 0xc8
        R.push((R.ecx >>> 0)); // 6ab3f9: push ecx
        R.push((R.edx >>> 0)); // 6ab3fa: push edx
        R.call(0x53dba0, { n: 0, thisEcx: false, calleeClean: false }); // 6ab3fb: call 0x53dba0
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6ab400: mov ecx, dword ptr [esp + 0x20]
        R.push(0x1); // 6ab404: push 1
        R.eax = (((R.esp + 0xf4) | 0)) | 0; // 6ab406: lea eax, [esp + 0xf4]
        R.push(0xc8); // 6ab40d: push 0xc8
        R.push((R.eax >>> 0)); // 6ab412: push eax
        R.push((R.ecx >>> 0)); // 6ab413: push ecx
        R.call(0x53dba0, { n: 0, thisEcx: false, calleeClean: false }); // 6ab414: call 0x53dba0
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6ab419: mov eax, dword ptr [esp + 0x34]
        R.push(0x1); // 6ab41d: push 1
        R.edx = (((R.esp + 0x1cc) | 0)) | 0; // 6ab41f: lea edx, [esp + 0x1cc]
        R.push(0xc8); // 6ab426: push 0xc8
        R.push((R.edx >>> 0)); // 6ab42b: push edx
        R.push((R.eax >>> 0)); // 6ab42c: push eax
        R.call(0x53dba0, { n: 12, thisEcx: false, calleeClean: false }); // 6ab42d: call 0x53dba0
        R.esi = (R.m.u32(((R.esp + 0x2ac) | 0) >>> 0)) | 0; // 6ab432: mov esi, dword ptr [esp + 0x2ac]
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 6ab439: add esp, 0x30
        R.ecx = (((R.esp + 0x1a8) | 0)) | 0; // 6ab43c: lea ecx, [esp + 0x1a8]
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 6ab443: lea edx, [esp + 0xe0]
        R.push((R.ecx >>> 0)); // 6ab44a: push ecx
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6ab44b: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6ab44f: push edx
        R.push((R.eax >>> 0)); // 6ab450: push eax
        R.push(0xa126d0); // 6ab451: push 0xa126d0
        R.push((R.esi >>> 0)); // 6ab456: push esi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 6ab457: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ab45c: add esp, 0x14
        pc = 0x6ab50f; continue; // 6ab45f: jmp 0x6ab50f
      case 0x6ab464:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6ab464: mov edx, dword ptr [esp + 0xc]
        R.push(0x1); // 6ab468: push 1
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6ab46a: lea ecx, [esp + 0x1c]
        R.push(0xc8); // 6ab46e: push 0xc8
        R.push((R.ecx >>> 0)); // 6ab473: push ecx
        R.push((R.edx >>> 0)); // 6ab474: push edx
        R.call(0x53dba0, { n: 0, thisEcx: false, calleeClean: false }); // 6ab475: call 0x53dba0
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6ab47a: mov ecx, dword ptr [esp + 0x20]
        R.push(0x1); // 6ab47e: push 1
        R.eax = (((R.esp + 0xf4) | 0)) | 0; // 6ab480: lea eax, [esp + 0xf4]
        R.push(0xc8); // 6ab487: push 0xc8
        R.push((R.eax >>> 0)); // 6ab48c: push eax
        R.push((R.ecx >>> 0)); // 6ab48d: push ecx
        R.call(0x53dba0, { n: 8, thisEcx: false, calleeClean: false }); // 6ab48e: call 0x53dba0
        R.esi = (R.m.u32(((R.esp + 0x29c) | 0) >>> 0)) | 0; // 6ab493: mov esi, dword ptr [esp + 0x29c]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6ab49a: add esp, 0x20
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 6ab49d: lea edx, [esp + 0xe0]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 6ab4a4: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6ab4a8: push edx
        R.push((R.eax >>> 0)); // 6ab4a9: push eax
        R.push(0xa12654); // 6ab4aa: push 0xa12654
        R.push((R.esi >>> 0)); // 6ab4af: push esi
        R.call(0x66f4e0, { n: 4, thisEcx: false, calleeClean: false }); // 6ab4b0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6ab4b5: add esp, 0x10
        pc = 0x6ab50f; continue; // 6ab4b8: jmp 0x6ab50f
      case 0x6ab4ba:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6ab4ba: mov edx, dword ptr [esp + 0xc]
        R.push(0x1); // 6ab4be: push 1
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6ab4c0: lea ecx, [esp + 0x1c]
        R.push(0xc8); // 6ab4c4: push 0xc8
        R.push((R.ecx >>> 0)); // 6ab4c9: push ecx
        R.push((R.edx >>> 0)); // 6ab4ca: push edx
        R.call(0x53dba0, { n: 4, thisEcx: false, calleeClean: false }); // 6ab4cb: call 0x53dba0
        R.eax = ((R.edi >>> 0)) | 0; // 6ab4d0: mov eax, edi
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6ab4d2: add esp, 0x10
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 6ab4d5: sub eax, 0
        if (R.zf) { pc = 0x6ab4f5; continue; } // 6ab4d8: je 0x6ab4f5
        pc = 0x6ab4da; continue;
      case 0x6ab4da:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ab4da: dec eax
        if (R.zf) { pc = 0x6ab4e9; continue; } // 6ab4db: je 0x6ab4e9
        pc = 0x6ab4dd; continue;
      case 0x6ab4dd:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 6ab4dd: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 6ab4e1: push eax
        R.push(0xa125f8); // 6ab4e2: push 0xa125f8
        pc = 0x6ab4ff; continue; // 6ab4e7: jmp 0x6ab4ff
      case 0x6ab4e9:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6ab4e9: lea ecx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6ab4ed: push ecx
        R.push(0xa125ac); // 6ab4ee: push 0xa125ac
        pc = 0x6ab4ff; continue; // 6ab4f3: jmp 0x6ab4ff
      case 0x6ab4f5:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6ab4f5: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6ab4f9: push edx
        R.push(0xa12558); // 6ab4fa: push 0xa12558
        pc = 0x6ab4ff; continue;
      case 0x6ab4ff:
        R.esi = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 6ab4ff: mov esi, dword ptr [esp + 0x284]
        R.push((R.esi >>> 0)); // 6ab506: push esi
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 6ab507: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6ab50c: add esp, 0xc
        pc = 0x6ab50f; continue;
      case 0x6ab50f:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ab50f: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ab512: dec eax
        if (R.zf) { pc = 0x6ab5f2; continue; } // 6ab513: je 0x6ab5f2
        pc = 0x6ab519; continue;
      case 0x6ab519:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ab519: dec eax
        if (R.zf) { pc = 0x6ab5ac; continue; } // 6ab51a: je 0x6ab5ac
        pc = 0x6ab520; continue;
      case 0x6ab520:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ab520: dec eax
        if (R.zf) { pc = 0x6ab532; continue; } // 6ab521: je 0x6ab532
        pc = 0x6ab523; continue;
      case 0x6ab523:
        R.m.w8(((R.esi) | 0) >>> 0, 0x0); // 6ab523: mov byte ptr [esi], 0
        R.edi = (R.pop()) | 0; // 6ab526: pop edi
        R.esi = (R.pop()) | 0; // 6ab527: pop esi
        R.ebx = (R.pop()) | 0; // 6ab528: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x264, 32)) | 0; // 6ab529: add esp, 0x264
        return R.ret(4); // 6ab52f: ret 0x10
      case 0x6ab532:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6ab532: mov ecx, dword ptr [esp + 0xc]
        R.push(0x1); // 6ab536: push 1
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6ab538: lea eax, [esp + 0x1c]
        R.push(0xc8); // 6ab53c: push 0xc8
        R.push((R.eax >>> 0)); // 6ab541: push eax
        R.push((R.ecx >>> 0)); // 6ab542: push ecx
        R.call(0x53dba0, { n: 0, thisEcx: false, calleeClean: false }); // 6ab543: call 0x53dba0
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6ab548: mov eax, dword ptr [esp + 0x20]
        R.push(0x1); // 6ab54c: push 1
        R.edx = (((R.esp + 0xf4) | 0)) | 0; // 6ab54e: lea edx, [esp + 0xf4]
        R.push(0xc8); // 6ab555: push 0xc8
        R.push((R.edx >>> 0)); // 6ab55a: push edx
        R.push((R.eax >>> 0)); // 6ab55b: push eax
        R.call(0x53dba0, { n: 0, thisEcx: false, calleeClean: false }); // 6ab55c: call 0x53dba0
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6ab561: mov edx, dword ptr [esp + 0x34]
        R.push(0x1); // 6ab565: push 1
        R.ecx = (((R.esp + 0x1cc) | 0)) | 0; // 6ab567: lea ecx, [esp + 0x1cc]
        R.push(0xc8); // 6ab56e: push 0xc8
        R.push((R.ecx >>> 0)); // 6ab573: push ecx
        R.push((R.edx >>> 0)); // 6ab574: push edx
        R.call(0x53dba0, { n: 12, thisEcx: false, calleeClean: false }); // 6ab575: call 0x53dba0
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 6ab57a: add esp, 0x30
        R.eax = (((R.esp + 0x1a8) | 0)) | 0; // 6ab57d: lea eax, [esp + 0x1a8]
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 6ab584: lea ecx, [esp + 0xe0]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6ab58b: lea edx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 6ab58f: push eax
        R.push((R.ecx >>> 0)); // 6ab590: push ecx
        R.push((R.edx >>> 0)); // 6ab591: push edx
        R.push(0xa124c0); // 6ab592: push 0xa124c0
        R.push((R.esi >>> 0)); // 6ab597: push esi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 6ab598: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ab59d: add esp, 0x14
        R.edi = (R.pop()) | 0; // 6ab5a0: pop edi
        R.esi = (R.pop()) | 0; // 6ab5a1: pop esi
        R.ebx = (R.pop()) | 0; // 6ab5a2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x264, 32)) | 0; // 6ab5a3: add esp, 0x264
        return R.ret(4); // 6ab5a9: ret 0x10
      case 0x6ab5ac:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6ab5ac: mov ecx, dword ptr [esp + 0xc]
        R.push(0x1); // 6ab5b0: push 1
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6ab5b2: lea eax, [esp + 0x1c]
        R.push(0xc8); // 6ab5b6: push 0xc8
        R.push((R.eax >>> 0)); // 6ab5bb: push eax
        R.push((R.ecx >>> 0)); // 6ab5bc: push ecx
        R.call(0x53dba0, { n: 0, thisEcx: false, calleeClean: false }); // 6ab5bd: call 0x53dba0
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6ab5c2: mov eax, dword ptr [esp + 0x20]
        R.push(0x1); // 6ab5c6: push 1
        R.edx = (((R.esp + 0xf4) | 0)) | 0; // 6ab5c8: lea edx, [esp + 0xf4]
        R.push(0xc8); // 6ab5cf: push 0xc8
        R.push((R.edx >>> 0)); // 6ab5d4: push edx
        R.push((R.eax >>> 0)); // 6ab5d5: push eax
        R.call(0x53dba0, { n: 8, thisEcx: false, calleeClean: false }); // 6ab5d6: call 0x53dba0
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6ab5db: add esp, 0x20
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 6ab5de: lea ecx, [esp + 0xe0]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6ab5e5: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6ab5e9: push ecx
        R.push((R.edx >>> 0)); // 6ab5ea: push edx
        R.push(0xa1244c); // 6ab5eb: push 0xa1244c
        pc = 0x6ab64e; continue; // 6ab5f0: jmp 0x6ab64e
      case 0x6ab5f2:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6ab5f2: mov ecx, dword ptr [esp + 0xc]
        R.push(0x1); // 6ab5f6: push 1
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6ab5f8: lea eax, [esp + 0x1c]
        R.push(0xc8); // 6ab5fc: push 0xc8
        R.push((R.eax >>> 0)); // 6ab601: push eax
        R.push((R.ecx >>> 0)); // 6ab602: push ecx
        R.call(0x53dba0, { n: 4, thisEcx: false, calleeClean: false }); // 6ab603: call 0x53dba0
        R.eax = ((R.edi >>> 0)) | 0; // 6ab608: mov eax, edi
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6ab60a: add esp, 0x10
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 6ab60d: sub eax, 0
        if (R.zf) { pc = 0x6ab642; continue; } // 6ab610: je 0x6ab642
        pc = 0x6ab612; continue;
      case 0x6ab612:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ab612: dec eax
        if (R.zf) { pc = 0x6ab634; continue; } // 6ab613: je 0x6ab634
        pc = 0x6ab615; continue;
      case 0x6ab615:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ab615: dec eax
        if (R.zf) { pc = 0x6ab626; continue; } // 6ab616: je 0x6ab626
        pc = 0x6ab618; continue;
      case 0x6ab618:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6ab618: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6ab61c: push edx
        R.push(0x64); // 6ab61d: push 0x64
        R.push(0xa123ec); // 6ab61f: push 0xa123ec
        pc = 0x6ab64e; continue; // 6ab624: jmp 0x6ab64e
      case 0x6ab626:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 6ab626: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 6ab62a: push eax
        R.push(0x64); // 6ab62b: push 0x64
        R.push(0xa12384); // 6ab62d: push 0xa12384
        pc = 0x6ab64e; continue; // 6ab632: jmp 0x6ab64e
      case 0x6ab634:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6ab634: lea ecx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6ab638: push ecx
        R.push(0x64); // 6ab639: push 0x64
        R.push(0xa12310); // 6ab63b: push 0xa12310
        pc = 0x6ab64e; continue; // 6ab640: jmp 0x6ab64e
      case 0x6ab642:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6ab642: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6ab646: push edx
        R.push(0x64); // 6ab647: push 0x64
        R.push(0xa12294); // 6ab649: push 0xa12294
        pc = 0x6ab64e; continue;
      case 0x6ab64e:
        R.push((R.esi >>> 0)); // 6ab64e: push esi
        R.call(0x66f4e0, { n: 4, thisEcx: false, calleeClean: false }); // 6ab64f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6ab654: add esp, 0x10
        pc = 0x6ab657; continue;
      case 0x6ab657:
        R.edi = (R.pop()) | 0; // 6ab657: pop edi
        R.esi = (R.pop()) | 0; // 6ab658: pop esi
        R.ebx = (R.pop()) | 0; // 6ab659: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x264, 32)) | 0; // 6ab65a: add esp, 0x264
        return R.ret(4); // 6ab660: ret 0x10
      default: throw new Error(`f_6ab2d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
