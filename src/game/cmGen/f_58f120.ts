// 0x58f120 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=0, 66f4e0=0, 68d020=0t, 68d040=0t, 68d0d0=2tc, 90d130=0, 944c94=1, 944c9f=7, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=1t, 945a09=7, 945b00=2, 945bfe=4t, 946a22=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58f120(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58f120;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x58f120:
        R.eax = (0) | 0; // 58f120: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 58f126: push -1
        R.push(0x958e4e); // 58f128: push 0x958e4e
        R.push((R.eax >>> 0)); // 58f12d: push eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 58f12e: mov eax, dword ptr [esp + 0x14]
        /* fs */ // 58f132: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x408, 32)) | 0; // 58f139: sub esp, 0x408
        R.push((R.ebx >>> 0)); // 58f13f: push ebx
        R.push((R.ebp >>> 0)); // 58f140: push ebp
        R.push((R.esi >>> 0)); // 58f141: push esi
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 58f142: or esi, 0xffffffff
        R.push((R.edi >>> 0)); // 58f145: push edi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 58f146: cmp eax, esi
        R.edi = ((R.ecx >>> 0)) | 0; // 58f148: mov edi, ecx
        if (R.zf) { pc = 0x58f4f5; continue; } // 58f14a: je 0x58f4f5
        pc = 0x58f150; continue;
      case 0x58f150:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58f150: mov eax, dword ptr [edi + 4]
        R.push((R.eax >>> 0)); // 58f153: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 58f154: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 58f159: mov ebp, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 58f15b: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58f15d: add esp, 4
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 58f160: cmp ebp, ebx
        if (!R.zf) { pc = 0x58f1f3; continue; } // 58f162: jne 0x58f1f3
        pc = 0x58f168; continue;
      case 0x58f168:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58f168: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58f16c: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 58f173: push ecx
        R.push((R.edx >>> 0)); // 58f174: push edx
        R.push((R.ebx >>> 0)); // 58f175: push ebx
        R.push((R.ebx >>> 0)); // 58f176: push ebx
        R.push(0x9c7540); // 58f177: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58f17c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58f181: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58f184: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58f188: lea ecx, [esp + 0x118]
        R.push(0x9c7a14); // 58f18f: push 0x9c7a14
        R.push(0x21f); // 58f194: push 0x21f
        R.push((R.eax >>> 0)); // 58f199: push eax
        R.push((R.ecx >>> 0)); // 58f19a: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58f19b: call 0x90d130
        R.push((R.eax >>> 0)); // 58f1a0: push eax
        R.push(0x9a8120); // 58f1a1: push 0x9a8120
        R.push(0xae24d0); // 58f1a6: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 58f1ab: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58f1b0: add esp, 0x1c
        R.push(0x9a8108); // 58f1b3: push 0x9a8108
        R.push(0xae28bc); // 58f1b8: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 58f1bd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58f1c2: add esp, 8
        R.push(0xae24d0); // 58f1c5: push 0xae24d0
        R.push(0x9a7ff8); // 58f1ca: push 0x9a7ff8
        R.push(0xae26c4); // 58f1cf: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 58f1d4: call 0x66f4e0
        R.push((R.ebx >>> 0)); // 58f1d9: push ebx
        R.push(0xae26c4); // 58f1da: push 0xae26c4
        R.push(0xae28bc); // 58f1df: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 58f1e4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 58f1e9: add esp, 0x18
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58f1ec: xor eax, eax
        pc = 0x58f42a; continue; // 58f1ee: jmp 0x58f42a
      case 0x58f1f3:
        R.push(0xe); // 58f1f3: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 58f1f5: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58f1fa: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 58f1fd: mov dword ptr [esp + 0x14], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 58f201: cmp eax, ebx
        R.m.w32(((R.esp + 0x420) | 0) >>> 0, (R.ebx >>> 0)); // 58f203: mov dword ptr [esp + 0x420], ebx
        if (R.zf) { pc = 0x58f215; continue; } // 58f20a: je 0x58f215
        pc = 0x58f20c; continue;
      case 0x58f20c:
        R.ecx = ((R.eax >>> 0)) | 0; // 58f20c: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 58f20e: call 0x68d020
        R.ebx = ((R.eax >>> 0)) | 0; // 58f213: mov ebx, eax
        pc = 0x58f215; continue;
      case 0x58f215:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58f215: mov edx, dword ptr [edi]
        R.push(0x98f928); // 58f217: push 0x98f928
        R.push((R.edx >>> 0)); // 58f21c: push edx
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.esi >>> 0)); // 58f21d: mov dword ptr [esp + 0x428], esi
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 58f224: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 58f229: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58f22b: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 58f22e: test esi, esi
        if (!R.zf) { pc = 0x58f2c7; continue; } // 58f230: jne 0x58f2c7
        pc = 0x58f236; continue;
      case 0x58f236:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58f236: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58f23d: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 58f241: push eax
        R.push((R.ecx >>> 0)); // 58f242: push ecx
        R.push((R.esi >>> 0)); // 58f243: push esi
        R.push((R.esi >>> 0)); // 58f244: push esi
        R.push(0x9c7540); // 58f245: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58f24a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58f24f: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58f252: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58f259: lea eax, [esp + 0x18]
        R.push(0x9c79e4); // 58f25d: push 0x9c79e4
        R.push(0x22a); // 58f262: push 0x22a
        R.push((R.edx >>> 0)); // 58f267: push edx
        R.push((R.eax >>> 0)); // 58f268: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58f269: call 0x90d130
        R.push((R.eax >>> 0)); // 58f26e: push eax
        R.push(0x9a8120); // 58f26f: push 0x9a8120
        R.push(0xae24d0); // 58f274: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 58f279: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58f27e: add esp, 0x1c
        R.push(0x9c7970); // 58f281: push 0x9c7970
        R.push(0xae28bc); // 58f286: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 58f28b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58f290: add esp, 8
        R.push(0xae24d0); // 58f293: push 0xae24d0
        R.push(0x9c78b0); // 58f298: push 0x9c78b0
        R.push(0xae26c4); // 58f29d: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 58f2a2: call 0x66f4e0
        R.push((R.esi >>> 0)); // 58f2a7: push esi
        R.push(0xae26c4); // 58f2a8: push 0xae26c4
        R.push(0xae28bc); // 58f2ad: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 58f2b2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 58f2b7: add esp, 0x18
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 58f2ba: test ebx, ebx
        if (R.zf) { pc = 0x58f4ec; continue; } // 58f2bc: je 0x58f4ec
        pc = 0x58f2c2; continue;
      case 0x58f2c2:
        pc = 0x58f4dc; continue; // 58f2c2: jmp 0x58f4dc
      case 0x58f2c7:
        R.ecx = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 58f2c7: mov ecx, dword ptr [esp + 0x428]
        R.push(0x0); // 58f2ce: push 0
        R.push((R.ecx >>> 0)); // 58f2d0: push ecx
        R.push((R.esi >>> 0)); // 58f2d1: push esi
        R.call(0x946a22, { n: 0, thisEcx: false, calleeClean: false }); // 58f2d2: call 0x946a22
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58f2d7: mov edx, dword ptr [edi + 4]
        R.push((R.esi >>> 0)); // 58f2da: push esi
        R.push(0x1); // 58f2db: push 1
        R.push((R.edx >>> 0)); // 58f2dd: push edx
        R.push((R.ebp >>> 0)); // 58f2de: push ebp
        R.call(0x945bfe, { n: 7, thisEcx: true, calleeClean: false }); // 58f2df: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58f2e4: add esp, 0x1c
        R.sub((R.eax >>> 0), 0x1, 32); // 58f2e7: cmp eax, 1
        if (R.zf) { pc = 0x58f38a; continue; } // 58f2ea: je 0x58f38a
        pc = 0x58f2f0; continue;
      case 0x58f2f0:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58f2f0: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58f2f7: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 58f2fb: push eax
        R.push((R.ecx >>> 0)); // 58f2fc: push ecx
        R.push(0x0); // 58f2fd: push 0
        R.push(0x0); // 58f2ff: push 0
        R.push(0x9c7540); // 58f301: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58f306: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58f30b: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58f30e: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58f315: lea eax, [esp + 0x18]
        R.push(0x9c79b4); // 58f319: push 0x9c79b4
        R.push(0x236); // 58f31e: push 0x236
        R.push((R.edx >>> 0)); // 58f323: push edx
        R.push((R.eax >>> 0)); // 58f324: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58f325: call 0x90d130
        R.push((R.eax >>> 0)); // 58f32a: push eax
        R.push(0x9a8120); // 58f32b: push 0x9a8120
        R.push(0xae24d0); // 58f330: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 58f335: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58f33a: add esp, 0x1c
        R.push(0x9c7970); // 58f33d: push 0x9c7970
        R.push(0xae28bc); // 58f342: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 58f347: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58f34c: add esp, 8
        R.push(0xae24d0); // 58f34f: push 0xae24d0
        R.push(0x9c78b0); // 58f354: push 0x9c78b0
        R.push(0xae26c4); // 58f359: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 58f35e: call 0x66f4e0
        R.push(0x0); // 58f363: push 0
        R.push(0xae26c4); // 58f365: push 0xae26c4
        R.push(0xae28bc); // 58f36a: push 0xae28bc
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 58f36f: call 0x5e8290
        R.push((R.esi >>> 0)); // 58f374: push esi
        R.call(0x945a09, { n: 7, thisEcx: false, calleeClean: false }); // 58f375: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58f37a: add esp, 0x1c
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 58f37d: test ebx, ebx
        if (R.zf) { pc = 0x58f4ec; continue; } // 58f37f: je 0x58f4ec
        pc = 0x58f385; continue;
      case 0x58f385:
        pc = 0x58f4dc; continue; // 58f385: jmp 0x58f4dc
      case 0x58f38a:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58f38a: mov cx, word ptr [edi + 4]
        R.push((R.ecx >>> 0)); // 58f38e: push ecx
        R.push((R.ebp >>> 0)); // 58f38f: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 58f390: mov ecx, ebx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 58f392: call 0x68d0d0
        R.push((R.esi >>> 0)); // 58f397: push esi
        R.push(0x1); // 58f398: push 1
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58f39a: lea edx, [esp + 0x18]
        R.push(0x4); // 58f39e: push 4
        R.push((R.edx >>> 0)); // 58f3a0: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 58f3a1: call 0x945bfe
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 58f3a6: mov eax, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 58f3aa: add esp, 0x10
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 58f3ad: cmp eax, -1
        if (R.zf) { pc = 0x58f419; continue; } // 58f3b0: je 0x58f419
        pc = 0x58f3b2; continue;
      case 0x58f3b2:
        R.ecx = (R.m.u32(((R.esp + 0x42c) | 0) >>> 0)) | 0; // 58f3b2: mov ecx, dword ptr [esp + 0x42c]
        R.edx = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 58f3b9: mov edx, dword ptr [esp + 0x428]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 58f3c0: cmp edx, ecx
        if (R.zf) { pc = 0x58f419; continue; } // 58f3c2: je 0x58f419
        pc = 0x58f3c4; continue;
      case 0x58f3c4:
        R.push(0x0); // 58f3c4: push 0
        R.push((R.eax >>> 0)); // 58f3c6: push eax
        R.push((R.esi >>> 0)); // 58f3c7: push esi
        R.call(0x946a22, { n: 0, thisEcx: false, calleeClean: false }); // 58f3c8: call 0x946a22
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58f3cd: mov edx, dword ptr [edi + 4]
        R.push((R.esi >>> 0)); // 58f3d0: push esi
        R.push(0x1); // 58f3d1: push 1
        R.push((R.edx >>> 0)); // 58f3d3: push edx
        R.push((R.ebp >>> 0)); // 58f3d4: push ebp
        R.call(0x945bfe, { n: 7, thisEcx: true, calleeClean: false }); // 58f3d5: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58f3da: add esp, 0x1c
        R.sub((R.eax >>> 0), 0x1, 32); // 58f3dd: cmp eax, 1
        if (!R.zf) { pc = 0x58f445; continue; } // 58f3e0: jne 0x58f445
        pc = 0x58f3e2; continue;
      case 0x58f3e2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58f3e2: mov ax, word ptr [edi + 4]
        R.ecx = ((R.ebx >>> 0)) | 0; // 58f3e6: mov ecx, ebx
        R.push((R.eax >>> 0)); // 58f3e8: push eax
        R.push((R.ebp >>> 0)); // 58f3e9: push ebp
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 58f3ea: call 0x68d0d0
        R.ecx = (R.m.u32(((R.esp + 0x42c) | 0) >>> 0)) | 0; // 58f3ef: mov ecx, dword ptr [esp + 0x42c]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 58f3f6: mov eax, dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 58f3fa: cmp eax, ecx
        if (R.zf) { pc = 0x58f419; continue; } // 58f3fc: je 0x58f419
        pc = 0x58f3fe; continue;
      case 0x58f3fe:
        R.push((R.esi >>> 0)); // 58f3fe: push esi
        R.push(0x1); // 58f3ff: push 1
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58f401: lea edx, [esp + 0x18]
        R.push(0x4); // 58f405: push 4
        R.push((R.edx >>> 0)); // 58f407: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 58f408: call 0x945bfe
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 58f40d: mov eax, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 58f411: add esp, 0x10
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 58f414: cmp eax, -1
        if (!R.zf) { pc = 0x58f3b2; continue; } // 58f417: jne 0x58f3b2
        pc = 0x58f419; continue;
      case 0x58f419:
        R.push((R.esi >>> 0)); // 58f419: push esi
        R.call(0x945a09, { n: 0, thisEcx: false, calleeClean: false }); // 58f41a: call 0x945a09
        R.push((R.ebp >>> 0)); // 58f41f: push ebp
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 58f420: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58f425: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 58f428: mov eax, ebx
        pc = 0x58f42a; continue;
      case 0x58f42a:
        R.ecx = (R.m.u32(((R.esp + 0x418) | 0) >>> 0)) | 0; // 58f42a: mov ecx, dword ptr [esp + 0x418]
        R.edi = (R.pop()) | 0; // 58f431: pop edi
        R.esi = (R.pop()) | 0; // 58f432: pop esi
        R.ebp = (R.pop()) | 0; // 58f433: pop ebp
        R.ebx = (R.pop()) | 0; // 58f434: pop ebx
        /* fs */ // 58f435: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x414, 32)) | 0; // 58f43c: add esp, 0x414
        return R.ret(2); // 58f442: ret 8
      case 0x58f445:
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 58f445: lea eax, [esp + 0x218]
        R.ecx = (((R.esp + 0x318) | 0)) | 0; // 58f44c: lea ecx, [esp + 0x318]
        R.push((R.eax >>> 0)); // 58f453: push eax
        R.push((R.ecx >>> 0)); // 58f454: push ecx
        R.push(0x0); // 58f455: push 0
        R.push(0x0); // 58f457: push 0
        R.push(0x9c7540); // 58f459: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58f45e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58f463: add esp, 0x14
        R.edx = (((R.esp + 0x218) | 0)) | 0; // 58f466: lea edx, [esp + 0x218]
        R.eax = (((R.esp + 0x318) | 0)) | 0; // 58f46d: lea eax, [esp + 0x318]
        R.push(0x9c79b4); // 58f474: push 0x9c79b4
        R.push(0x250); // 58f479: push 0x250
        R.push((R.edx >>> 0)); // 58f47e: push edx
        R.push((R.eax >>> 0)); // 58f47f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58f480: call 0x90d130
        R.push((R.eax >>> 0)); // 58f485: push eax
        R.push(0x9a8120); // 58f486: push 0x9a8120
        R.push(0xae24d0); // 58f48b: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 58f490: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58f495: add esp, 0x1c
        R.push(0x9c7970); // 58f498: push 0x9c7970
        R.push(0xae28bc); // 58f49d: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 58f4a2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58f4a7: add esp, 8
        R.push(0xae24d0); // 58f4aa: push 0xae24d0
        R.push(0x9c78b0); // 58f4af: push 0x9c78b0
        R.push(0xae26c4); // 58f4b4: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 58f4b9: call 0x66f4e0
        R.push(0x0); // 58f4be: push 0
        R.push(0xae26c4); // 58f4c0: push 0xae26c4
        R.push(0xae28bc); // 58f4c5: push 0xae28bc
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 58f4ca: call 0x5e8290
        R.push((R.esi >>> 0)); // 58f4cf: push esi
        R.call(0x945a09, { n: 7, thisEcx: false, calleeClean: false }); // 58f4d0: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58f4d5: add esp, 0x1c
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 58f4d8: test ebx, ebx
        if (R.zf) { pc = 0x58f4ec; continue; } // 58f4da: je 0x58f4ec
        pc = 0x58f4dc; continue;
      case 0x58f4dc:
        R.ecx = ((R.ebx >>> 0)) | 0; // 58f4dc: mov ecx, ebx
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 58f4de: call 0x68d040
        R.push((R.ebx >>> 0)); // 58f4e3: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 58f4e4: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58f4e9: add esp, 4
        pc = 0x58f4ec; continue;
      case 0x58f4ec:
        R.push((R.ebp >>> 0)); // 58f4ec: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 58f4ed: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58f4f2: add esp, 4
        pc = 0x58f4f5; continue;
      case 0x58f4f5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58f4f5: xor eax, eax
        pc = 0x58f42a; continue; // 58f4f7: jmp 0x58f42a
      default: throw new Error(`f_58f120: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
