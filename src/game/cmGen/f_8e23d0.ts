// 0x8e23d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8d1130=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e23d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e23d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e23d0:
        R.eax = (0) | 0; // 8e23d0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8e23d6: push -1
        R.push(0x96478b); // 8e23d8: push 0x96478b
        R.push((R.eax >>> 0)); // 8e23dd: push eax
        /* fs */ // 8e23de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x158, 32)) | 0; // 8e23e5: sub esp, 0x158
        R.push((R.ebx >>> 0)); // 8e23eb: push ebx
        R.push((R.ebp >>> 0)); // 8e23ec: push ebp
        R.push((R.esi >>> 0)); // 8e23ed: push esi
        R.push((R.edi >>> 0)); // 8e23ee: push edi
        R.edi = (R.m.u32(((R.esp + 0x178) | 0) >>> 0)) | 0; // 8e23ef: mov edi, dword ptr [esp + 0x178]
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e23f6: mov ebx, dword ptr [0xae23b4]
        R.push(0x1e); // 8e23fc: push 0x1e
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8e23fe: mov eax, dword ptr [edi + 0xc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e2401: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8e2404: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8e2407: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8e240d: lea eax, [eax + eax*4]
        R.esi = (((R.edx + R.eax * 2) | 0)) | 0; // 8e2410: lea esi, [edx + eax*2]
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8e2413: mov eax, dword ptr [edi + 8]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e2416: add ebx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e2418: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e241b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e241e: add edx, eax
        R.eax = (((R.esp + 0xf4) | 0)) | 0; // 8e2420: lea eax, [esp + 0xf4]
        R.push((R.eax >>> 0)); // 8e2427: push eax
        R.push(0xf); // 8e2428: push 0xf
        R.push((R.edi >>> 0)); // 8e242a: push edi
        R.ebp = (((R.ebx + R.edx * 4) | 0)) | 0; // 8e242b: lea ebp, [ebx + edx*4]
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8e242e: call 0x8d1130
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8e2433: mov bl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e2435: test bl, bl
        if (R.zf) { pc = 0x8e2548; continue; } // 8e2437: je 0x8e2548
        pc = 0x8e243d; continue;
      case 0x8e243d:
        R.push(0x0); // 8e243d: push 0
        R.push(0xfb7); // 8e243f: push 0xfb7
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e2444: lea ecx, [esp + 0x18]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8e2448: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e244d: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x170) | 0) >>> 0, 0x0); // 8e244f: mov dword ptr [esp + 0x170], 0
        R.push((R.ecx >>> 0)); // 8e245a: push ecx
        R.push(0x0); // 8e245b: push 0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e245d: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2461: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e2466: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e2469: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8e246d: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8e2470: push eax
        R.push(0x1); // 8e2471: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2473: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8e2478: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e247b: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e247e: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8e2482: push edx
        R.push(0x2); // 8e2483: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2485: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8e248a: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8e248d: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8e2490: push ecx
        R.push(0x3); // 8e2491: push 3
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e2493: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2497: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8e249c: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e249f: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8e24a3: push edx
        R.push(0x4); // 8e24a4: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e24a6: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e24ab: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e24b1: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e24b2: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e24b7: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e24b9: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e24e3; continue; } // 8e24be: je 0x8e24e3
        pc = 0x8e24c0; continue;
      case 0x8e24c0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e24c0: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e24c3: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8e24c6: cmp cl, 5
        if (R.zf) { pc = 0x8e24e3; continue; } // 8e24c9: je 0x8e24e3
        pc = 0x8e24cb; continue;
      case 0x8e24cb:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e24cb: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e24ce: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e24d4: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e24d7: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e24da: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e24dc: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e24de: lea eax, [ecx + edx*4]
        pc = 0x8e24e5; continue; // 8e24e1: jmp 0x8e24e5
      case 0x8e24e3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e24e3: xor eax, eax
        pc = 0x8e24e5; continue;
      case 0x8e24e5:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e24e5: mov edx, dword ptr [eax]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e24e7: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8e24eb: push edx
        R.push(0x5); // 8e24ec: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e24ee: call 0x785790
        R.eax = (((R.m.u16(((R.esp + 0x17c) | 0) >>> 0)) << 16 >> 16)) | 0; // 8e24f3: movsx eax, word ptr [esp + 0x17c]
        R.push((R.eax >>> 0)); // 8e24fb: push eax
        R.push(0x6); // 8e24fc: push 6
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e24fe: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2502: call 0x785790
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 8e2507: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e250a: test eax, eax
        if (R.zf) { pc = 0x8e2512; continue; } // 8e250c: je 0x8e2512
        pc = 0x8e250e; continue;
      case 0x8e250e:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e250e: mov eax, dword ptr [eax]
        pc = 0x8e2515; continue; // 8e2510: jmp 0x8e2515
      case 0x8e2512:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8e2512: or eax, 0xffffffff
        pc = 0x8e2515; continue;
      case 0x8e2515:
        R.push((R.eax >>> 0)); // 8e2515: push eax
        R.push(0x7); // 8e2516: push 7
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e2518: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e251c: call 0x785790
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e2521: test bl, bl
        if (R.cLE) { pc = 0x8e2548; continue; } // 8e2523: jle 0x8e2548
        pc = 0x8e2525; continue;
      case 0x8e2525:
        R.esi = (((R.esp + 0xf0) | 0)) | 0; // 8e2525: lea esi, [esp + 0xf0]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e252c: movsx edi, bl
        pc = 0x8e252f; continue;
      case 0x8e252f:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e252f: mov ecx, dword ptr [esi]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 8e2531: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 8e2535: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e2536: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 8e253c: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8e253d: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8e2542: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8e2545: dec edi
        if (!R.zf) { pc = 0x8e252f; continue; } // 8e2546: jne 0x8e252f
        pc = 0x8e2548; continue;
      case 0x8e2548:
        R.ecx = (R.m.u32(((R.esp + 0x168) | 0) >>> 0)) | 0; // 8e2548: mov ecx, dword ptr [esp + 0x168]
        R.edi = (R.pop()) | 0; // 8e254f: pop edi
        R.esi = (R.pop()) | 0; // 8e2550: pop esi
        R.ebp = (R.pop()) | 0; // 8e2551: pop ebp
        R.ebx = (R.pop()) | 0; // 8e2552: pop ebx
        /* fs */ // 8e2553: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x164, 32)) | 0; // 8e255a: add esp, 0x164
        return R.ret(2); // 8e2560: ret 8
      default: throw new Error(`f_8e23d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
