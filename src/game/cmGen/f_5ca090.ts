// 0x5ca090 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54c5b0=2tc, 5acbe0=9tc, 5c6b70=3c, 5e8290=9, 66f4e0=5, 68d020=0t, 68d040=0t, 68d1b0=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ca090(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ca090;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ca090:
        R.eax = (0) | 0; // 5ca090: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5ca096: push -1
        R.push(0x95a35b); // 5ca098: push 0x95a35b
        R.push((R.eax >>> 0)); // 5ca09d: push eax
        /* fs */ // 5ca09e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 5ca0a5: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 5ca0ab: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 5ca0ac: mov ebx, dword ptr [esp + 0x244]
        R.push((R.ebp >>> 0)); // 5ca0b3: push ebp
        R.push((R.esi >>> 0)); // 5ca0b4: push esi
        R.push((R.edi >>> 0)); // 5ca0b5: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5ca0b6: xor edi, edi
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 5ca0b8: cmp ebx, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 5ca0ba: mov ebp, ecx
        if (R.zf) { pc = 0x5ca149; continue; } // 5ca0bc: je 0x5ca149
        pc = 0x5ca0c2; continue;
      case 0x5ca0c2:
        R.sub(R.m.u16(((R.esp + 0x254) | 0) >>> 0), 0x64, 16); // 5ca0c2: cmp word ptr [esp + 0x254], 0x64
        if (!R.cL) { pc = 0x5ca149; continue; } // 5ca0cb: jge 0x5ca149
        pc = 0x5ca0cd; continue;
      case 0x5ca0cd:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5ca0cd: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5ca0d1: lea ecx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 5ca0d8: push eax
        R.push((R.ecx >>> 0)); // 5ca0d9: push ecx
        R.push((R.edi >>> 0)); // 5ca0da: push edi
        R.push((R.edi >>> 0)); // 5ca0db: push edi
        R.push(0x9cd0a0); // 5ca0dc: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ca0e1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ca0e6: add esp, 0x14
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5ca0e9: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 5ca0ed: lea eax, [esp + 0x128]
        R.push(0x1527); // 5ca0f4: push 0x1527
        R.push((R.edx >>> 0)); // 5ca0f9: push edx
        R.push((R.eax >>> 0)); // 5ca0fa: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ca0fb: call 0x90d130
        R.push((R.eax >>> 0)); // 5ca100: push eax
        R.push(0x9870e8); // 5ca101: push 0x9870e8
        R.push(0xae24d0); // 5ca106: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ca10b: call 0x944c9f
        R.push((R.edi >>> 0)); // 5ca110: push edi
        R.push(0xae24d0); // 5ca111: push 0xae24d0
        R.push(0x9870e0); // 5ca116: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ca11b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ca120: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5ca123: mov dword ptr [0xb67a34], edi
        pc = 0x5ca129; continue;
      case 0x5ca129:
        R.eax = (0x1) | 0; // 5ca129: mov eax, 1
        pc = 0x5ca12e; continue;
      case 0x5ca12e:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 5ca12e: mov ecx, dword ptr [esp + 0x228]
        R.edi = (R.pop()) | 0; // 5ca135: pop edi
        R.esi = (R.pop()) | 0; // 5ca136: pop esi
        R.ebp = (R.pop()) | 0; // 5ca137: pop ebp
        R.ebx = (R.pop()) | 0; // 5ca138: pop ebx
        /* fs */ // 5ca139: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 5ca140: add esp, 0x224
        return R.ret(8); // 5ca146: ret 0x20
      case 0x5ca149:
        R.esi = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 5ca149: mov esi, dword ptr [esp + 0x24c]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5ca150: cmp esi, edi
        if (!R.zf) { pc = 0x5ca1fa; continue; } // 5ca152: jne 0x5ca1fa
        pc = 0x5ca158; continue;
      case 0x5ca158:
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 5ca158: cmp ebx, edi
        if (R.zf) { pc = 0x5ca1f3; continue; } // 5ca15a: je 0x5ca1f3
        pc = 0x5ca160; continue;
      case 0x5ca160:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5ca160: lea ecx, [esp + 0x10]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5ca164: call 0x68d020
        R.esi = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 5ca169: mov esi, dword ptr [esp + 0x238]
        R.eax = (R.m.u32(((R.esp + 0x248) | 0) >>> 0)) | 0; // 5ca170: mov eax, dword ptr [esp + 0x248]
        R.push(0xffffffff); // 5ca177: push -1
        R.push(0xfffffffe); // 5ca179: push -2
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5ca17b: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5ca17d: lea ecx, [esp + 0x18]
        R.push(0xffffffff); // 5ca181: push -1
        R.push((R.ecx >>> 0)); // 5ca183: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 5ca184: mov ecx, dword ptr [esp + 0x254]
        R.push((R.edx >>> 0)); // 5ca18b: push edx
        R.push((R.eax >>> 0)); // 5ca18c: push eax
        R.push((R.ecx >>> 0)); // 5ca18d: push ecx
        R.push((R.eax >>> 0)); // 5ca18e: push eax
        R.push((R.ecx >>> 0)); // 5ca18f: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5ca190: mov ecx, dword ptr [0xae2a58]
        R.m.w32(((R.esp + 0x254) | 0) >>> 0, (R.edi >>> 0)); // 5ca196: mov dword ptr [esp + 0x254], edi
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 5ca19d: call 0x5acbe0
        R.eax = (R.m.u32(((R.esp + 0x12) | 0) >>> 0)) | 0; // 5ca1a2: mov eax, dword ptr [esp + 0x12]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5ca1a6: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 5ca1aa: mov dword ptr [esp + 0x1a], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ca1ae: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ca1b3: cmp eax, edi
        if (R.zf) { pc = 0x5ca1d1; continue; } // 5ca1b5: je 0x5ca1d1
        pc = 0x5ca1b7; continue;
      case 0x5ca1b7:
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.esi >>> 0), 32); // 5ca1b7: cmp dword ptr [eax + 0x1c], esi
        if (!R.zf) { pc = 0x5ca1d1; continue; } // 5ca1ba: jne 0x5ca1d1
        pc = 0x5ca1bc; continue;
      case 0x5ca1bc:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 5ca1bc: mov ecx, dword ptr [eax + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 5ca1bf: mov eax, dword ptr [esp + 0x23c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5ca1c6: cmp ecx, eax
        if (!R.zf) { pc = 0x5ca1d1; continue; } // 5ca1c8: jne 0x5ca1d1
        pc = 0x5ca1ca; continue;
      case 0x5ca1ca:
        R.push(0x9cd168); // 5ca1ca: push 0x9cd168
        pc = 0x5ca1d6; continue; // 5ca1cf: jmp 0x5ca1d6
      case 0x5ca1d1:
        R.push(0x9cd148); // 5ca1d1: push 0x9cd148
        pc = 0x5ca1d6; continue;
      case 0x5ca1d6:
        R.push((R.ebx >>> 0)); // 5ca1d6: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5ca1d7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ca1dc: add esp, 8
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5ca1df: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, 0xffffffff); // 5ca1e3: mov dword ptr [esp + 0x230], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5ca1ee: call 0x68d040
        pc = 0x5ca1f3; continue;
      case 0x5ca1f3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ca1f3: xor eax, eax
        pc = 0x5ca12e; continue; // 5ca1f5: jmp 0x5ca12e
      case 0x5ca1fa:
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5ca1fa: lea edx, [esp + 0x20]
        R.push(0x2); // 5ca1fe: push 2
        R.push((R.edx >>> 0)); // 5ca200: push edx
        R.ecx = (0xae2c90) | 0; // 5ca201: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5ca206: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5ca20b: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5ca20d: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5ca210: mov dword ptr [esp + 0x10], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ca214: mov dx, word ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5ca219: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ca21d: mov ax, word ptr [esi + 2]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5ca221: cmp dx, ax
        if (!R.cBE) { pc = 0x5ca234; continue; } // 5ca224: ja 0x5ca234
        pc = 0x5ca226; continue;
      case 0x5ca226:
        if (R.cf) { pc = 0x5ca24d; continue; } // 5ca226: jb 0x5ca24d
        pc = 0x5ca228; continue;
      case 0x5ca228:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ca228: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 5ca22a: cmp cx, word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5ca22d: setg al
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ca230: cmp eax, edi
        if (R.zf) { pc = 0x5ca24d; continue; } // 5ca232: je 0x5ca24d
        pc = 0x5ca234; continue;
      case 0x5ca234:
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 5ca234: cmp ebx, edi
        if (R.zf) { pc = 0x5ca246; continue; } // 5ca236: je 0x5ca246
        pc = 0x5ca238; continue;
      case 0x5ca238:
        R.push(0x9cd148); // 5ca238: push 0x9cd148
        R.push((R.ebx >>> 0)); // 5ca23d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5ca23e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ca243: add esp, 8
        pc = 0x5ca246; continue;
      case 0x5ca246:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ca246: xor eax, eax
        pc = 0x5ca12e; continue; // 5ca248: jmp 0x5ca12e
      case 0x5ca24d:
        R.push((R.edi >>> 0)); // 5ca24d: push edi
        R.edi = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 5ca24e: mov edi, dword ptr [esp + 0x244]
        R.push((R.edi >>> 0)); // 5ca255: push edi
        R.push((R.esi >>> 0)); // 5ca256: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 5ca257: mov ecx, ebp
        R.call(0x5c6b70, { n: 3, thisEcx: false, calleeClean: true }); // 5ca259: call 0x5c6b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ca25e: test eax, eax
        if (!R.zf) { pc = 0x5ca129; continue; } // 5ca260: jne 0x5ca129
        pc = 0x5ca266; continue;
      case 0x5ca266:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5ca266: test ebx, ebx
        if (R.zf) { pc = 0x5ca282; continue; } // 5ca268: je 0x5ca282
        pc = 0x5ca26a; continue;
      case 0x5ca26a:
        R.eax = (((R.m.u8(((R.edi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ca26a: movsx eax, byte ptr [edi + 0x52]
        R.edi = (R.add((R.edi >>> 0), 0x38, 32)) | 0; // 5ca26e: add edi, 0x38
        R.push((R.edi >>> 0)); // 5ca271: push edi
        R.push((R.eax >>> 0)); // 5ca272: push eax
        R.push((R.eax >>> 0)); // 5ca273: push eax
        R.push(0x9cd104); // 5ca274: push 0x9cd104
        R.push((R.ebx >>> 0)); // 5ca279: push ebx
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 5ca27a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ca27f: add esp, 0x14
        pc = 0x5ca282; continue;
      case 0x5ca282:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ca282: xor eax, eax
        pc = 0x5ca12e; continue; // 5ca284: jmp 0x5ca12e
      default: throw new Error(`f_5ca090: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
