// 0x76e0b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d040=0t, 68d1b0=0t, 76d560=2c, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76e0b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76e0b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x76e0b0:
        R.push(0xffffffff); // 76e0b0: push -1
        R.push(0x95ddfb); // 76e0b2: push 0x95ddfb
        R.eax = (0) | 0; // 76e0b7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 76e0bd: push eax
        /* fs */ // 76e0be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x10c, 32)) | 0; // 76e0c5: sub esp, 0x10c
        R.eax = (R.m.u32(((R.esp + 0x130) | 0) >>> 0)) | 0; // 76e0cb: mov eax, dword ptr [esp + 0x130]
        R.push((R.ebp >>> 0)); // 76e0d2: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 76e0d3: xor ebp, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 76e0d5: mov dword ptr [esp + 0x1c], ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76e0d9: test eax, eax
        R.m.w8(((R.esp + 0x6) | 0) >>> 0, 0x0); // 76e0db: mov byte ptr [esp + 6], 0
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 76e0e0: mov dword ptr [esp + 8], ebp
        if (R.zf) { pc = 0x76e0fc; continue; } // 76e0e4: je 0x76e0fc
        pc = 0x76e0e6; continue;
      case 0x76e0e6:
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 76e0e6: mov dword ptr [esp + 8], eax
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esp + 0x138) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 76e0ea: movsx ax, byte ptr [esp + 0x138]
        R.ebp = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 76e0f3: mov ebp, dword ptr [esp + 8]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76e0f7: mov word ptr [esp + 0x14], ax
        pc = 0x76e0fc; continue;
      case 0x76e0fc:
        R.push((R.ebx >>> 0)); // 76e0fc: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x128) | 0) >>> 0)) | 0; // 76e0fd: mov ebx, dword ptr [esp + 0x128]
        R.ecx = (R.m.u32(((R.esp + 0x124) | 0) >>> 0)) | 0; // 76e104: mov ecx, dword ptr [esp + 0x124]
        R.push((R.esi >>> 0)); // 76e10b: push esi
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 76e10c: neg ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 76e10e: sbb bl, bl
        R.push((R.edi >>> 0)); // 76e110: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8)) & 0xff) << 0)) | 0; // 76e111: and bl, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 76e114: mov dword ptr [esp + 0x1c], 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 76e11c: add bl, 4
        R.ecx = (R.add((R.ecx >>> 0), 0xdb, 32)) | 0; // 76e11f: add ecx, 0xdb
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76e125: mov byte ptr [esp + 0x13], bl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 76e129: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x32); // 76e12d: mov dword ptr [esp + 0x24], 0x32
        pc = 0x76e135; continue;
      case 0x76e135:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76e135: mov edx, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.edx + -0x4) | 0) >>> 0)) | 0; // 76e139: mov esi, dword ptr [edx - 4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 76e13c: test esi, esi
        if (R.zf) { pc = 0x76e353; continue; } // 76e13e: je 0x76e353
        pc = 0x76e144; continue;
      case 0x76e144:
        R.logic(R.m.u8(((R.esi + 0x5e) | 0) >>> 0) & ((R.ebx >>> 0) & 0xff), 8); // 76e144: test byte ptr [esi + 0x5e], bl
        if (R.zf) { pc = 0x76e353; continue; } // 76e147: je 0x76e353
        pc = 0x76e14d; continue;
      case 0x76e14d:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 76e14d: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76e150: test eax, eax
        if (R.zf) { pc = 0x76e353; continue; } // 76e152: je 0x76e353
        pc = 0x76e158; continue;
      case 0x76e158:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 76e158: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 76e15e: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 76e15f: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76e164: test eax, eax
        if (R.zf) { pc = 0x76e353; continue; } // 76e166: je 0x76e353
        pc = 0x76e16c; continue;
      case 0x76e16c:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 76e16c: test ebp, ebp
        if (!R.zf) { pc = 0x76e1a6; continue; } // 76e16e: jne 0x76e1a6
        pc = 0x76e170; continue;
      case 0x76e170:
        R.eax = (R.m.u32(((R.esp + 0x13c) | 0) >>> 0)) | 0; // 76e170: mov eax, dword ptr [esp + 0x13c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76e177: test eax, eax
        if (!R.zf) { pc = 0x76e1a6; continue; } // 76e179: jne 0x76e1a6
        pc = 0x76e17b; continue;
      case 0x76e17b:
        R.eax = (R.m.u32(((R.esp + 0x134) | 0) >>> 0)) | 0; // 76e17b: mov eax, dword ptr [esp + 0x134]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76e182: test eax, eax
        if (R.zf) { pc = 0x76e1a6; continue; } // 76e184: je 0x76e1a6
        pc = 0x76e186; continue;
      case 0x76e186:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 76e186: mov ecx, dword ptr [esp + 0x28]
        R.push((R.eax >>> 0)); // 76e18a: push eax
        R.eax = (R.m.u32(((R.esp + 0x130) | 0) >>> 0)) | 0; // 76e18b: mov eax, dword ptr [esp + 0x130]
        R.push((R.eax >>> 0)); // 76e192: push eax
        R.call(0x76d560, { n: 2, thisEcx: false, calleeClean: true }); // 76e193: call 0x76d560
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76e198: mov cx, word ptr [eax]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 76e19b: mov dword ptr [esp + 0x14], eax
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 76e19f: mov word ptr [esp + 0x20], cx
        R.ebp = ((R.eax >>> 0)) | 0; // 76e1a4: mov ebp, eax
        pc = 0x76e1a6; continue;
      case 0x76e1a6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76e1a6: mov al, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 76e1aa: cmp al, 3
        if (!R.cL) { pc = 0x76e1b5; continue; } // 76e1ac: jge 0x76e1b5
        pc = 0x76e1ae; continue;
      case 0x76e1ae:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76e1ae: movsx edx, al
        R.m.w32(((R.esp + R.edx * 4 + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 76e1b1: mov dword ptr [esp + edx*4 + 0x30], esi
        pc = 0x76e1b5; continue;
      case 0x76e1b5:
        R.edi = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 76e1b5: mov edi, dword ptr [esi + 0x39]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76e1b8: inc al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76e1ba: mov byte ptr [esp + 0x12], al
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 76e1be: mov eax, dword ptr [esp + 0x1c]
        R.sub((R.eax >>> 0), 0x32, 32); // 76e1c2: cmp eax, 0x32
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 76e1c5: mov dword ptr [esp + 0x2c], edi
        if (!R.cL) { pc = 0x76e1e3; continue; } // 76e1c9: jge 0x76e1e3
        pc = 0x76e1cb; continue;
      case 0x76e1cb:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76e1cb: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76e1cf: mov eax, dword ptr [eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76e1d1: test eax, eax
        if (R.zf) { pc = 0x76e1e3; continue; } // 76e1d3: je 0x76e1e3
        pc = 0x76e1d5; continue;
      case 0x76e1d5:
        R.sub(R.m.u32(((R.eax + 0x39) | 0) >>> 0), (R.edi >>> 0), 32); // 76e1d5: cmp dword ptr [eax + 0x39], edi
        if (!R.zf) { pc = 0x76e1e3; continue; } // 76e1d8: jne 0x76e1e3
        pc = 0x76e1da; continue;
      case 0x76e1da:
        R.logic(R.m.u8(((R.eax + 0x5e) | 0) >>> 0) & ((R.ebx >>> 0) & 0xff), 8); // 76e1da: test byte ptr [eax + 0x5e], bl
        if (!R.zf) { pc = 0x76e353; continue; } // 76e1dd: jne 0x76e353
        pc = 0x76e1e3; continue;
      case 0x76e1e3:
        R.push(0x0); // 76e1e3: push 0
        R.push(0x1d); // 76e1e5: push 0x1d
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 76e1e7: lea ecx, [esp + 0x44]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 76e1eb: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esp + 0x12c) | 0) >>> 0)) | 0; // 76e1f0: mov ecx, dword ptr [esp + 0x12c]
        R.m.w32(((R.esp + 0x124) | 0) >>> 0, 0x0); // 76e1f7: mov dword ptr [esp + 0x124], 0
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 76e202: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 76e204: lea ecx, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 76e208: push edx
        R.push(0x0); // 76e209: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76e20b: call 0x785790
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 76e210: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 76e212: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 76e216: push eax
        R.push(0x1); // 76e217: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76e219: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x13c) | 0) >>> 0)) | 0; // 76e21e: mov ecx, dword ptr [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 76e225: push ecx
        R.push(0x2); // 76e226: push 2
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 76e228: lea ecx, [esp + 0x44]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76e22c: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x138) | 0) >>> 0)) | 0; // 76e231: mov edx, dword ptr [esp + 0x138]
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 76e238: lea ecx, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 76e23c: push edx
        R.push(0x3); // 76e23d: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76e23f: call 0x785790
        R.esi = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 76e244: movsx esi, byte ptr [esp + 0x12]
        R.push((R.esi >>> 0)); // 76e249: push esi
        R.push(0x4); // 76e24a: push 4
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 76e24c: lea ecx, [esp + 0x44]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76e250: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x130) | 0) >>> 0)) | 0; // 76e255: mov eax, dword ptr [esp + 0x130]
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 76e25c: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 76e260: push eax
        R.push(0x5); // 76e261: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76e263: call 0x785790
        R.ecx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 76e268: movsx ecx, word ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 76e26d: push ecx
        R.push(0x6); // 76e26e: push 6
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 76e270: lea ecx, [esp + 0x44]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76e274: call 0x785790
        R.sub(R.m.u16(((R.esp + 0x20) | 0) >>> 0), 0x4, 16); // 76e279: cmp word ptr [esp + 0x20], 4
        if (!R.cL) { pc = 0x76e2ba; continue; } // 76e27f: jge 0x76e2ba
        pc = 0x76e281; continue;
      case 0x76e281:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 76e281: test ebp, ebp
        if (R.zf) { pc = 0x76e2ba; continue; } // 76e283: je 0x76e2ba
        pc = 0x76e285; continue;
      case 0x76e285:
        R.edx = (R.m.u32(((R.ebp + 0x2) | 0) >>> 0)) | 0; // 76e285: mov edx, dword ptr [ebp + 2]
        R.ecx = ((R.ebp >>> 0)) | 0; // 76e288: mov ecx, ebp
        R.ebx = ((R.ebx & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 76e28a: mov bl, 7
        R.m.w32(((R.ebp + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 76e28c: mov dword ptr [ebp + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 76e28f: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76e294: test eax, eax
        if (R.zf) { pc = 0x76e2b6; continue; } // 76e296: je 0x76e2b6
        pc = 0x76e298; continue;
      case 0x76e298:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76e298: mov eax, dword ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 76e29a: mov cl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76e29c: inc bl
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76e29e: mov edx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 76e2a0: push edx
        R.push((R.ecx >>> 0)); // 76e2a1: push ecx
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 76e2a2: lea ecx, [esp + 0x44]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76e2a6: call 0x785790
        R.ecx = ((R.ebp >>> 0)) | 0; // 76e2ab: mov ecx, ebp
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 76e2ad: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76e2b2: test eax, eax
        if (!R.zf) { pc = 0x76e298; continue; } // 76e2b4: jne 0x76e298
        pc = 0x76e2b6; continue;
      case 0x76e2b6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76e2b6: mov bl, byte ptr [esp + 0x13]
        pc = 0x76e2ba; continue;
      case 0x76e2ba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76e2ba: mov al, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 76e2be: cmp al, 3
        if (!R.cLE) { pc = 0x76e332; continue; } // 76e2c0: jg 0x76e332
        pc = 0x76e2c2; continue;
      case 0x76e2c2:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76e2c2: test al, al
        R.ebx = ((R.ebx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 76e2c4: mov bl, 0xa
        if (R.cLE) { pc = 0x76e32e; continue; } // 76e2c6: jle 0x76e32e
        pc = 0x76e2c8; continue;
      case 0x76e2c8:
        R.edi = (((R.esp + 0x30) | 0)) | 0; // 76e2c8: lea edi, [esp + 0x30]
        R.ebp = ((R.esi >>> 0)) | 0; // 76e2cc: mov ebp, esi
        pc = 0x76e2ce; continue;
      case 0x76e2ce:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 76e2ce: mov esi, dword ptr [edi]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 76e2d0: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76e2d2: inc bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76e2d4: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 76e2d6: push ecx
        R.push((R.eax >>> 0)); // 76e2d7: push eax
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 76e2d8: lea ecx, [esp + 0x44]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76e2dc: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76e2e1: mov edx, dword ptr [esi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 76e2e4: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76e2e6: inc bl
        R.ecx = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 76e2e8: mov ecx, dword ptr [edx + 0x33]
        R.push((R.ecx >>> 0)); // 76e2eb: push ecx
        R.push((R.eax >>> 0)); // 76e2ec: push eax
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 76e2ed: lea ecx, [esp + 0x44]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76e2f1: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 76e2f6: mov edx, dword ptr [esi + 8]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 76e2f9: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76e2fb: inc bl
        R.ecx = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 76e2fd: mov ecx, dword ptr [edx + 0x33]
        R.push((R.ecx >>> 0)); // 76e300: push ecx
        R.push((R.eax >>> 0)); // 76e301: push eax
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 76e302: lea ecx, [esp + 0x44]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76e306: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 76e30b: mov edx, dword ptr [esi + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 76e30e: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76e310: inc bl
        R.ecx = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 76e312: mov ecx, dword ptr [edx + 0x33]
        R.push((R.ecx >>> 0)); // 76e315: push ecx
        R.push((R.eax >>> 0)); // 76e316: push eax
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 76e317: lea ecx, [esp + 0x44]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76e31b: call 0x785790
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 76e320: add edi, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 76e323: dec ebp
        if (!R.zf) { pc = 0x76e2ce; continue; } // 76e324: jne 0x76e2ce
        pc = 0x76e326; continue;
      case 0x76e326:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76e326: mov ebp, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 76e32a: mov edi, dword ptr [esp + 0x2c]
        pc = 0x76e32e; continue;
      case 0x76e32e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76e32e: mov bl, byte ptr [esp + 0x13]
        pc = 0x76e332; continue;
      case 0x76e332:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 76e332: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 76e338: lea edx, [esp + 0x3c]
        R.push((R.edi >>> 0)); // 76e33c: push edi
        R.push((R.edx >>> 0)); // 76e33d: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 76e33e: call 0x7861e0
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 76e343: mov byte ptr [esp + 0x12], 0
        R.m.w32(((R.esp + 0x124) | 0) >>> 0, 0xffffffff); // 76e348: mov dword ptr [esp + 0x124], 0xffffffff
        pc = 0x76e353; continue;
      case 0x76e353:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 76e353: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76e357: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 76e35b: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 76e35f: inc edx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 76e360: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 76e363: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 76e364: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 76e368: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 76e36c: mov dword ptr [esp + 0x24], eax
        if (!R.zf) { pc = 0x76e135; continue; } // 76e370: jne 0x76e135
        pc = 0x76e376; continue;
      case 0x76e376:
        R.edi = (R.pop()) | 0; // 76e376: pop edi
        R.esi = (R.pop()) | 0; // 76e377: pop esi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 76e378: test ebp, ebp
        R.ebx = (R.pop()) | 0; // 76e37a: pop ebx
        if (R.zf) { pc = 0x76e398; continue; } // 76e37b: je 0x76e398
        pc = 0x76e37d; continue;
      case 0x76e37d:
        R.eax = (R.m.u32(((R.esp + 0x134) | 0) >>> 0)) | 0; // 76e37d: mov eax, dword ptr [esp + 0x134]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76e384: test eax, eax
        if (!R.zf) { pc = 0x76e398; continue; } // 76e386: jne 0x76e398
        pc = 0x76e388; continue;
      case 0x76e388:
        R.ecx = ((R.ebp >>> 0)) | 0; // 76e388: mov ecx, ebp
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 76e38a: call 0x68d040
        R.push((R.ebp >>> 0)); // 76e38f: push ebp
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 76e390: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76e395: add esp, 4
        pc = 0x76e398; continue;
      case 0x76e398:
        R.ecx = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 76e398: mov ecx, dword ptr [esp + 0x110]
        R.ebp = (R.pop()) | 0; // 76e39f: pop ebp
        /* fs */ // 76e3a0: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x118, 32)) | 0; // 76e3a7: add esp, 0x118
        return R.ret(7); // 76e3ad: ret 0x1c
      default: throw new Error(`f_76e0b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
