// 0x7e7ff0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 53b900=1, 5409b0=1, 556e90=3tc, 557120=1tc, 55e300=3tc, 5c6710=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e7ff0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e7ff0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e7ff0:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 7e7ff0: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 7e7ff3: push ebx
        R.push((R.ebp >>> 0)); // 7e7ff4: push ebp
        R.push((R.esi >>> 0)); // 7e7ff5: push esi
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7e7ff6: mov esi, dword ptr [esp + 0x20]
        R.push((R.edi >>> 0)); // 7e7ffa: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7e7ffb: mov dword ptr [esp + 0x14], ecx
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 7e7fff: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 7e8002: mov ecx, dword ptr [0xae2c74]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7e8008: xor edi, edi
        R.push((R.eax >>> 0)); // 7e800a: push eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 7e800b: mov dword ptr [esp + 0x20], edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 7e800f: mov dword ptr [esp + 0x1c], edi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 7e8013: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e8018: test eax, eax
        if (!R.zf) { pc = 0x7e8027; continue; } // 7e801a: jne 0x7e8027
        pc = 0x7e801c; continue;
      case 0x7e801c:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7e801c: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 7e801e: mov eax, dword ptr [0x9cf684]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7e8023: cmp ecx, eax
        if (!R.zf) { pc = 0x7e802f; continue; } // 7e8025: jne 0x7e802f
        pc = 0x7e8027; continue;
      case 0x7e8027:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 7e8027: mov dword ptr [esp + 0x1c], 1
        pc = 0x7e802f; continue;
      case 0x7e802f:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e802f: mov edx, dword ptr [esi + 0x1c]
        R.push((R.edx >>> 0)); // 7e8032: push edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 7e8033: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e8038: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e803b: test eax, eax
        if (R.zf) { pc = 0x7e8047; continue; } // 7e803d: je 0x7e8047
        pc = 0x7e803f; continue;
      case 0x7e803f:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1); // 7e803f: mov dword ptr [esp + 0x18], 1
        pc = 0x7e8047; continue;
      case 0x7e8047:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7e8047: mov eax, dword ptr [esp + 0x2c]
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7e804b: mov ebx, dword ptr [esp + 0x34]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7e804f: cmp eax, edi
        if (R.zf) { pc = 0x7e80f3; continue; } // 7e8051: je 0x7e80f3
        pc = 0x7e8057; continue;
      case 0x7e8057:
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 7e8057: cmp ebx, edi
        if (R.zf) { pc = 0x7e80f3; continue; } // 7e8059: je 0x7e80f3
        pc = 0x7e805f; continue;
      case 0x7e805f:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e805f: mov eax, dword ptr [esi + 0x1c]
        R.push((R.eax >>> 0)); // 7e8062: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 7e8063: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e8068: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e806b: test eax, eax
        if (R.zf) { pc = 0x7e8097; continue; } // 7e806d: je 0x7e8097
        pc = 0x7e806f; continue;
      case 0x7e806f:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e806f: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.ecx >>> 0)); // 7e8072: push ecx
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 7e8073: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e8078: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e807b: test eax, eax
        if (!R.zf) { pc = 0x7e8097; continue; } // 7e807d: jne 0x7e8097
        pc = 0x7e807f; continue;
      case 0x7e807f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e807f: mov al, byte ptr [esi + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7e8082: test al, al
        if (R.zf) { pc = 0x7e8097; continue; } // 7e8084: je 0x7e8097
        pc = 0x7e8086; continue;
      case 0x7e8086:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e8086: mov edx, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e8089: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7e808f: push edx
        R.call(0x557120, { n: 1, thisEcx: true, calleeClean: true }); // 7e8090: call 0x557120
        pc = 0x7e80f3; continue; // 7e8095: jmp 0x7e80f3
      case 0x7e8097:
        R.ebp = (0x32) | 0; // 7e8097: mov ebp, 0x32
        pc = 0x7e809c; continue;
      case 0x7e809c:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e809c: mov eax, dword ptr [esi + 0x1c]
        R.esi = (R.m.u32(((R.eax + R.edi + 0xd7) | 0) >>> 0)) | 0; // 7e809f: mov esi, dword ptr [eax + edi + 0xd7]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7e80a6: test esi, esi
        if (R.zf) { pc = 0x7e80e9; continue; } // 7e80a8: je 0x7e80e9
        pc = 0x7e80aa; continue;
      case 0x7e80aa:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7e80aa: mov ecx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7e80b0: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7e80b2: cmp eax, ecx
        if (!R.cL) { pc = 0x7e80e9; continue; } // 7e80b4: jge 0x7e80e9
        pc = 0x7e80b6; continue;
      case 0x7e80b6:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7e80b6: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 7e80bc: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 7e80bd: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e80c2: test eax, eax
        if (R.zf) { pc = 0x7e80d1; continue; } // 7e80c4: je 0x7e80d1
        pc = 0x7e80c6; continue;
      case 0x7e80c6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e80c6: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 7e80c9: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 7e80cc: cmp dl, 5
        if (R.zf) { pc = 0x7e80e9; continue; } // 7e80cf: je 0x7e80e9
        pc = 0x7e80d1; continue;
      case 0x7e80d1:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7e80d1: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7e80d5: mov edx, dword ptr [esi]
        R.push(0x1); // 7e80d7: push 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e80d9: mov cl, byte ptr [eax + 5]
        R.push((R.ecx >>> 0)); // 7e80dc: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e80dd: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7e80e3: push edx
        R.call(0x556e90, { n: 3, thisEcx: true, calleeClean: true }); // 7e80e4: call 0x556e90
        pc = 0x7e80e9; continue;
      case 0x7e80e9:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7e80e9: mov esi, dword ptr [esp + 0x24]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 7e80ed: add edi, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 7e80f0: dec ebp
        if (!R.zf) { pc = 0x7e809c; continue; } // 7e80f1: jne 0x7e809c
        pc = 0x7e80f3; continue;
      case 0x7e80f3:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7e80f3: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e80f7: test eax, eax
        if (R.zf) { pc = 0x7e819f; continue; } // 7e80f9: je 0x7e819f
        pc = 0x7e80ff; continue;
      case 0x7e80ff:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7e80ff: test ebx, ebx
        if (R.zf) { pc = 0x7e819f; continue; } // 7e8101: je 0x7e819f
        pc = 0x7e8107; continue;
      case 0x7e8107:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 7e8107: mov eax, dword ptr [esi + 0x20]
        R.push((R.eax >>> 0)); // 7e810a: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 7e810b: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e8110: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e8113: test eax, eax
        if (R.zf) { pc = 0x7e813f; continue; } // 7e8115: je 0x7e813f
        pc = 0x7e8117; continue;
      case 0x7e8117:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 7e8117: mov ecx, dword ptr [esi + 0x20]
        R.push((R.ecx >>> 0)); // 7e811a: push ecx
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 7e811b: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e8120: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e8123: test eax, eax
        if (!R.zf) { pc = 0x7e813f; continue; } // 7e8125: jne 0x7e813f
        pc = 0x7e8127; continue;
      case 0x7e8127:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e8127: mov al, byte ptr [esi + 0x41]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7e812a: test al, al
        if (R.zf) { pc = 0x7e813f; continue; } // 7e812c: je 0x7e813f
        pc = 0x7e812e; continue;
      case 0x7e812e:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 7e812e: mov edx, dword ptr [esi + 0x20]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e8131: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7e8137: push edx
        R.call(0x557120, { n: 1, thisEcx: true, calleeClean: true }); // 7e8138: call 0x557120
        pc = 0x7e819f; continue; // 7e813d: jmp 0x7e819f
      case 0x7e813f:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7e813f: xor edi, edi
        R.ebp = (0x32) | 0; // 7e8141: mov ebp, 0x32
        pc = 0x7e814c; continue; // 7e8146: jmp 0x7e814c
      case 0x7e8148:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7e8148: mov esi, dword ptr [esp + 0x24]
        pc = 0x7e814c; continue;
      case 0x7e814c:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 7e814c: mov eax, dword ptr [esi + 0x20]
        R.esi = (R.m.u32(((R.eax + R.edi + 0xd7) | 0) >>> 0)) | 0; // 7e814f: mov esi, dword ptr [eax + edi + 0xd7]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7e8156: test esi, esi
        if (R.zf) { pc = 0x7e8199; continue; } // 7e8158: je 0x7e8199
        pc = 0x7e815a; continue;
      case 0x7e815a:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7e815a: mov ecx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7e8160: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7e8162: cmp eax, ecx
        if (!R.cL) { pc = 0x7e8199; continue; } // 7e8164: jge 0x7e8199
        pc = 0x7e8166; continue;
      case 0x7e8166:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7e8166: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 7e816c: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 7e816d: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e8172: test eax, eax
        if (R.zf) { pc = 0x7e8181; continue; } // 7e8174: je 0x7e8181
        pc = 0x7e8176; continue;
      case 0x7e8176:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e8176: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 7e8179: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 7e817c: cmp dl, 5
        if (R.zf) { pc = 0x7e8199; continue; } // 7e817f: je 0x7e8199
        pc = 0x7e8181; continue;
      case 0x7e8181:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7e8181: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7e8185: mov edx, dword ptr [esi]
        R.push(0x1); // 7e8187: push 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e8189: mov cl, byte ptr [eax + 5]
        R.push((R.ecx >>> 0)); // 7e818c: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e818d: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7e8193: push edx
        R.call(0x556e90, { n: 3, thisEcx: true, calleeClean: true }); // 7e8194: call 0x556e90
        pc = 0x7e8199; continue;
      case 0x7e8199:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 7e8199: add edi, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 7e819c: dec ebp
        if (!R.zf) { pc = 0x7e8148; continue; } // 7e819d: jne 0x7e8148
        pc = 0x7e819f; continue;
      case 0x7e819f:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7e819f: xor al, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e81a1: mov byte ptr [esp + 0x13], al
        pc = 0x7e81a5; continue;
      case 0x7e81a5:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7e81a5: test al, al
        if (!R.zf) { pc = 0x7e81b7; continue; } // 7e81a7: jne 0x7e81b7
        pc = 0x7e81a9; continue;
      case 0x7e81a9:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7e81a9: mov ecx, dword ptr [esp + 0x2c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7e81ad: test ecx, ecx
        if (R.zf) { pc = 0x7e82c8; continue; } // 7e81af: je 0x7e82c8
        pc = 0x7e81b5; continue;
      case 0x7e81b5:
        pc = 0x7e81c7; continue; // 7e81b5: jmp 0x7e81c7
      case 0x7e81b7:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7e81b7: cmp al, 1
        if (!R.zf) { pc = 0x7e81c7; continue; } // 7e81b9: jne 0x7e81c7
        pc = 0x7e81bb; continue;
      case 0x7e81bb:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7e81bb: mov ecx, dword ptr [esp + 0x30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7e81bf: test ecx, ecx
        if (R.zf) { pc = 0x7e82c8; continue; } // 7e81c1: je 0x7e82c8
        pc = 0x7e81c7; continue;
      case 0x7e81c7:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7e81c7: movsx eax, al
        R.ecx = ((R.eax >>> 0)) | 0; // 7e81ca: mov ecx, eax
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7e81cc: mov esi, dword ptr [esp + 0x28]
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 7e81d0: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e81d3: add ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7e81d5: xor dl, dl
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 7e81d7: add esi, eax
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e81d9: mov byte ptr [esp + 0x34], dl
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 7e81dd: lea ecx, [eax + ecx*2]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7e81e0: lea ecx, [ecx + ecx*2]
        R.edi = (((R.esi + R.ecx * 4 + 0x1c2) | 0)) | 0; // 7e81e3: lea edi, [esi + ecx*4 + 0x1c2]
        pc = 0x7e81ea; continue;
      case 0x7e81ea:
        R.eax = (R.m.u32(((R.edi + -0x32) | 0) >>> 0)) | 0; // 7e81ea: mov eax, dword ptr [edi - 0x32]
        R.ebp = (((R.edi + -0x32) | 0)) | 0; // 7e81ed: lea ebp, [edi - 0x32]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7e81f0: cmp eax, -1
        if (R.zf) { pc = 0x7e82ae; continue; } // 7e81f3: je 0x7e82ae
        pc = 0x7e81f9; continue;
      case 0x7e81f9:
        R.sub(R.m.u32(((R.edi + -0x2e) | 0) >>> 0), 0xffffffff, 32); // 7e81f9: cmp dword ptr [edi - 0x2e], -1
        if (R.zf) { pc = 0x7e82ae; continue; } // 7e81fd: je 0x7e82ae
        pc = 0x7e8203; continue;
      case 0x7e8203:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 7e8203: cmp dl, 0xa
        if (R.cLE) { pc = 0x7e8211; continue; } // 7e8206: jle 0x7e8211
        pc = 0x7e8208; continue;
      case 0x7e8208:
        R.sub(R.m.u8(((R.edi) | 0) >>> 0), 0xff, 8); // 7e8208: cmp byte ptr [edi], 0xff
        if (R.zf) { pc = 0x7e82ae; continue; } // 7e820b: je 0x7e82ae
        pc = 0x7e8211; continue;
      case 0x7e8211:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7e8211: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7e8217: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7e821a: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7e821d: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 7e8220: lea esi, [ecx + eax*2]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7e8223: test esi, esi
        if (R.zf) { pc = 0x7e8233; continue; } // 7e8225: je 0x7e8233
        pc = 0x7e8227; continue;
      case 0x7e8227:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7e8227: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7e822d: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 7e822f: cmp eax, edx
        if (!R.cL) { pc = 0x7e82ae; continue; } // 7e8231: jge 0x7e82ae
        pc = 0x7e8233; continue;
      case 0x7e8233:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7e8233: mov ebx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7e8237: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e823b: mov ecx, dword ptr [0xae28f0]
        R.push((R.ebx >>> 0)); // 7e8241: push ebx
        R.push((R.eax >>> 0)); // 7e8242: push eax
        R.push((R.ebp >>> 0)); // 7e8243: push ebp
        R.call(0x55e300, { n: 3, thisEcx: true, calleeClean: true }); // 7e8244: call 0x55e300
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e8249: test eax, eax
        if (!R.zf) { pc = 0x7e82ae; continue; } // 7e824b: jne 0x7e82ae
        pc = 0x7e824d; continue;
      case 0x7e824d:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7e824d: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e8251: test eax, eax
        if (!R.zf) { pc = 0x7e8270; continue; } // 7e8253: jne 0x7e8270
        pc = 0x7e8255; continue;
      case 0x7e8255:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7e8255: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 7e825b: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 7e825c: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e8261: test eax, eax
        if (R.zf) { pc = 0x7e8270; continue; } // 7e8263: je 0x7e8270
        pc = 0x7e8265; continue;
      case 0x7e8265:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e8265: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 7e8268: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 7e826b: cmp cl, 5
        if (R.zf) { pc = 0x7e82ae; continue; } // 7e826e: je 0x7e82ae
        pc = 0x7e8270; continue;
      case 0x7e8270:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7e8270: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e8274: test eax, eax
        if (R.zf) { pc = 0x7e82a1; continue; } // 7e8276: je 0x7e82a1
        pc = 0x7e8278; continue;
      case 0x7e8278:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7e8278: mov edx, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 7e827c: mov ecx, dword ptr [0x9cf684]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7e8282: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7e8284: cmp eax, ecx
        if (!R.zf) { pc = 0x7e82ae; continue; } // 7e8286: jne 0x7e82ae
        pc = 0x7e8288; continue;
      case 0x7e8288:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + -0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e8288: mov al, byte ptr [edi - 5]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7e828b: test al, al
        if (R.zf) { pc = 0x7e82ae; continue; } // 7e828d: je 0x7e82ae
        pc = 0x7e828f; continue;
      case 0x7e828f:
        R.sub(R.m.u8(((R.edi + -0x6) | 0) >>> 0), 0x2, 8); // 7e828f: cmp byte ptr [edi - 6], 2
        if (!R.cf) { pc = 0x7e82ae; continue; } // 7e8293: jae 0x7e82ae
        pc = 0x7e8295; continue;
      case 0x7e8295:
        R.sub(R.m.u8(((R.edi + -0x4) | 0) >>> 0), 0xa, 8); // 7e8295: cmp byte ptr [edi - 4], 0xa
        if (!R.cf) { pc = 0x7e82a1; continue; } // 7e8299: jae 0x7e82a1
        pc = 0x7e829b; continue;
      case 0x7e829b:
        R.sub(R.m.u8(((R.edi + -0x3) | 0) >>> 0), 0xa, 8); // 7e829b: cmp byte ptr [edi - 3], 0xa
        if (R.cf) { pc = 0x7e82ae; continue; } // 7e829f: jb 0x7e82ae
        pc = 0x7e82a1; continue;
      case 0x7e82a1:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7e82a1: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7e82a5: mov edx, dword ptr [ebx]
        R.push((R.eax >>> 0)); // 7e82a7: push eax
        R.push((R.ebp >>> 0)); // 7e82a8: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 7e82a9: mov ecx, ebx
        R.callInd(R.m.u32(((R.edx + 0x8) | 0) >>> 0)); // 7e82ab: call dword ptr [edx + 8]
        pc = 0x7e82ae; continue;
      case 0x7e82ae:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e82ae: mov dl, byte ptr [esp + 0x34]
        R.edi = (R.add((R.edi >>> 0), 0x49, 32)) | 0; // 7e82b2: add edi, 0x49
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e82b5: inc dl
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 7e82b7: cmp dl, 0x14
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e82ba: mov byte ptr [esp + 0x34], dl
        if (R.cL) { pc = 0x7e81ea; continue; } // 7e82be: jl 0x7e81ea
        pc = 0x7e82c4; continue;
      case 0x7e82c4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e82c4: mov al, byte ptr [esp + 0x13]
        pc = 0x7e82c8; continue;
      case 0x7e82c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e82c8: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7e82ca: cmp al, 2
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e82cc: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x7e81a5; continue; } // 7e82d0: jl 0x7e81a5
        pc = 0x7e82d6; continue;
      case 0x7e82d6:
        R.edi = (R.pop()) | 0; // 7e82d6: pop edi
        R.esi = (R.pop()) | 0; // 7e82d7: pop esi
        R.ebp = (R.pop()) | 0; // 7e82d8: pop ebp
        R.ebx = (R.pop()) | 0; // 7e82d9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7e82da: add esp, 0x10
        return R.ret(5); // 7e82dd: ret 0x14
      default: throw new Error(`f_7e7ff0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
