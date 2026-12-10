// 0x8d8310 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8d1130=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8d8310(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8d8310;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8d8310:
        R.eax = (0) | 0; // 8d8310: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8d8316: push -1
        R.push(0x9643eb); // 8d8318: push 0x9643eb
        R.push((R.eax >>> 0)); // 8d831d: push eax
        /* fs */ // 8d831e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x158, 32)) | 0; // 8d8325: sub esp, 0x158
        R.push((R.ebx >>> 0)); // 8d832b: push ebx
        R.push((R.ebp >>> 0)); // 8d832c: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x170) | 0) >>> 0)) | 0; // 8d832d: mov ebp, dword ptr [esp + 0x170]
        R.ebx = ((R.ecx >>> 0)) | 0; // 8d8334: mov ebx, ecx
        R.push((R.esi >>> 0)); // 8d8336: push esi
        R.push((R.edi >>> 0)); // 8d8337: push edi
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8d8338: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d833b: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8d833e: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d8341: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d8347: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d834a: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8d834f: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 8d8352: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8d8353: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d8358: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d835a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8d8384; continue; } // 8d835f: je 0x8d8384
        pc = 0x8d8361; continue;
      case 0x8d8361:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d8361: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d8364: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8d8367: cmp cl, 5
        if (R.zf) { pc = 0x8d8384; continue; } // 8d836a: je 0x8d8384
        pc = 0x8d836c; continue;
      case 0x8d836c:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d836c: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d836f: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d8375: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d8378: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d837b: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d837d: add ecx, eax
        R.edi = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d837f: lea edi, [ecx + edx*4]
        pc = 0x8d8386; continue; // 8d8382: jmp 0x8d8386
      case 0x8d8384:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8d8384: xor edi, edi
        pc = 0x8d8386; continue;
      case 0x8d8386:
        R.edx = (((R.esp + 0xf0) | 0)) | 0; // 8d8386: lea edx, [esp + 0xf0]
        R.push(0x1e); // 8d838d: push 0x1e
        R.push((R.edx >>> 0)); // 8d838f: push edx
        R.push(0x2f); // 8d8390: push 0x2f
        R.push((R.ebp >>> 0)); // 8d8392: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 8d8393: mov ecx, ebx
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8d8395: call 0x8d1130
        R.push(0x0); // 8d839a: push 0
        R.push(0xfae); // 8d839c: push 0xfae
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d83a1: lea ecx, [esp + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d83a5: mov bl, al
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8d83a7: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d83ac: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d83ae: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8d83b2: push eax
        R.push(0x0); // 8d83b3: push 0
        R.m.w32(((R.esp + 0x178) | 0) >>> 0, 0x0); // 8d83b5: mov dword ptr [esp + 0x178], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d83c0: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d83c5: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d83c8: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d83cb: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8d83cf: push edx
        R.push(0x1); // 8d83d0: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d83d2: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d83d7: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d83da: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d83dd: push ecx
        R.push(0x2); // 8d83de: push 2
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d83e0: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d83e4: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8d83e9: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d83ec: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8d83f0: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8d83f3: push eax
        R.push(0x3); // 8d83f4: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d83f6: call 0x785790
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8d83fb: test edi, edi
        if (R.zf) { pc = 0x8d8403; continue; } // 8d83fd: je 0x8d8403
        pc = 0x8d83ff; continue;
      case 0x8d83ff:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d83ff: mov eax, dword ptr [edi]
        pc = 0x8d8406; continue; // 8d8401: jmp 0x8d8406
      case 0x8d8403:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8d8403: or eax, 0xffffffff
        pc = 0x8d8406; continue;
      case 0x8d8406:
        R.push((R.eax >>> 0)); // 8d8406: push eax
        R.push(0x4); // 8d8407: push 4
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d8409: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d840d: call 0x785790
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8d8412: mov ecx, dword ptr [ebp + 8]
        R.push((R.ecx >>> 0)); // 8d8415: push ecx
        R.push(0x5); // 8d8416: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d8418: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d841c: call 0x785790
        R.edx = (((R.m.u8(((R.ebp + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d8421: movsx edx, byte ptr [ebp + 0x1f]
        R.push((R.edx >>> 0)); // 8d8425: push edx
        R.push(0x6); // 8d8426: push 6
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d8428: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d842c: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x17c) | 0) >>> 0)) | 0; // 8d8431: mov eax, dword ptr [esp + 0x17c]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d8438: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8d843c: push eax
        R.push(0x7); // 8d843d: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d843f: call 0x785790
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8d8444: test edi, edi
        if (R.zf) { pc = 0x8d8460; continue; } // 8d8446: je 0x8d8460
        pc = 0x8d8448; continue;
      case 0x8d8448:
        R.edi = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 8d8448: mov edi, dword ptr [edi + 0xcf]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8d844e: test edi, edi
        if (R.zf) { pc = 0x8d8460; continue; } // 8d8450: je 0x8d8460
        pc = 0x8d8452; continue;
      case 0x8d8452:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d8452: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 8d8454: push ecx
        R.push(0x8); // 8d8455: push 8
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d8457: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d845b: call 0x785790
        pc = 0x8d8460; continue;
      case 0x8d8460:
        R.ebp = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8d8460: mov ebp, dword ptr [ebp + 8]
        R.sub((R.ebp >>> 0), 0xffffffff, 32); // 8d8463: cmp ebp, -1
        if (R.cLE) { pc = 0x8d8491; continue; } // 8d8466: jle 0x8d8491
        pc = 0x8d8468; continue;
      case 0x8d8468:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d8468: mov eax, dword ptr [0xae23b4]
        R.edx = (((R.ebp + R.ebp * 8) | 0)) | 0; // 8d846d: lea edx, [ebp + ebp*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d8471: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 8d8474: add edx, ebp
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 8d8476: add eax, ebp
        R.eax = (R.m.u32(((R.eax + R.edx * 4 + 0xcf) | 0) >>> 0)) | 0; // 8d8478: mov eax, dword ptr [eax + edx*4 + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d847f: test eax, eax
        if (R.zf) { pc = 0x8d8491; continue; } // 8d8481: je 0x8d8491
        pc = 0x8d8483; continue;
      case 0x8d8483:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d8483: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 8d8485: push ecx
        R.push(0x9); // 8d8486: push 9
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d8488: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d848c: call 0x785790
        pc = 0x8d8491; continue;
      case 0x8d8491:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8d8491: test bl, bl
        if (R.cLE) { pc = 0x8d84b8; continue; } // 8d8493: jle 0x8d84b8
        pc = 0x8d8495; continue;
      case 0x8d8495:
        R.esi = (((R.esp + 0xf0) | 0)) | 0; // 8d8495: lea esi, [esp + 0xf0]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d849c: movsx edi, bl
        pc = 0x8d849f; continue;
      case 0x8d849f:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d849f: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d84a1: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 8d84a7: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8d84ab: push edx
        R.push((R.eax >>> 0)); // 8d84ac: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8d84ad: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8d84b2: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8d84b5: dec edi
        if (!R.zf) { pc = 0x8d849f; continue; } // 8d84b6: jne 0x8d849f
        pc = 0x8d84b8; continue;
      case 0x8d84b8:
        R.ecx = (R.m.u32(((R.esp + 0x168) | 0) >>> 0)) | 0; // 8d84b8: mov ecx, dword ptr [esp + 0x168]
        R.edi = (R.pop()) | 0; // 8d84bf: pop edi
        R.esi = (R.pop()) | 0; // 8d84c0: pop esi
        R.ebp = (R.pop()) | 0; // 8d84c1: pop ebp
        R.ebx = (R.pop()) | 0; // 8d84c2: pop ebx
        /* fs */ // 8d84c3: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x164, 32)) | 0; // 8d84ca: add esp, 0x164
        return R.ret(2); // 8d84d0: ret 8
      default: throw new Error(`f_8d8310: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
