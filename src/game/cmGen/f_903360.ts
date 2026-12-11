// 0x903360 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5e8290=5, 66f4e0=0, 905230=0t, 944c9f=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_903360(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x903360;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x903360:
        R.esp = (R.sub((R.esp >>> 0), 0x474, 32)) | 0; // 903360: sub esp, 0x474
        R.push((R.ebx >>> 0)); // 903366: push ebx
        R.push((R.ebp >>> 0)); // 903367: push ebp
        R.ebp = (0x5858e8) | 0; // 903368: mov ebp, dword ptr [0x967100]
        R.push((R.esi >>> 0)); // 90336e: push esi
        R.push((R.edi >>> 0)); // 90336f: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 903370: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 903372: xor ebx, ebx
        pc = 0x903374; continue;
      case 0x903374:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 903374: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 903378: push eax
        R.push(0xc8); // 903379: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 90337e: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 903384: test eax, eax
        if (R.zf) { pc = 0x903411; continue; } // 903386: je 0x903411
        pc = 0x90338c; continue;
      case 0x90338c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90338c: mov al, byte ptr [esp + 0x14]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 903390: mov byte ptr [esp + 0x13], bl
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 903394: cmp al, bl
        if (R.zf) { pc = 0x903411; continue; } // 903396: je 0x903411
        pc = 0x903398; continue;
      case 0x903398:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 903398: lea edi, [esp + 0x14]
        pc = 0x90339c; continue;
      case 0x90339c:
        R.push((R.edi >>> 0)); // 90339c: push edi
        R.callInd((R.ebp >>> 0)); // 90339d: call ebp
        R.sub((R.eax >>> 0), 0x5, 32); // 90339f: cmp eax, 5
        if (!R.zf) { pc = 0x9033f8; continue; } // 9033a2: jne 0x9033f8
        pc = 0x9033a4; continue;
      case 0x9033a4:
        R.push(0x65); // 9033a4: push 0x65
        R.push(0x78); // 9033a6: push 0x78
        R.push(0x65); // 9033a8: push 0x65
        R.push(0x2e); // 9033aa: push 0x2e
        R.push(0x32); // 9033ac: push 0x32
        R.push(0x30); // 9033ae: push 0x30
        R.push(0x31); // 9033b0: push 0x31
        R.push(0x30); // 9033b2: push 0x30
        R.push(0x6d); // 9033b4: push 0x6d
        R.push(0x63); // 9033b6: push 0x63
        R.push((R.edi >>> 0)); // 9033b8: push edi
        R.ecx = (((R.esp + 0x298) | 0)) | 0; // 9033b9: lea ecx, [esp + 0x298]
        R.push(0x987e00); // 9033c0: push 0x987e00
        R.push((R.ecx >>> 0)); // 9033c5: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9033c6: call 0x944c9f
        R.edx = (((R.esp + 0x3a4) | 0)) | 0; // 9033cb: lea edx, [esp + 0x3a4]
        R.push((R.ebx >>> 0)); // 9033d2: push ebx
        R.eax = (((R.esp + 0x2a4) | 0)) | 0; // 9033d3: lea eax, [esp + 0x2a4]
        R.push((R.edx >>> 0)); // 9033da: push edx
        R.push((R.eax >>> 0)); // 9033db: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 9033dc: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9033e1: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9033e4: test eax, eax
        if (R.zf) { pc = 0x903457; continue; } // 9033e6: je 0x903457
        pc = 0x9033e8; continue;
      case 0x9033e8:
        R.ecx = (((R.esp + 0x370) | 0)) | 0; // 9033e8: lea ecx, [esp + 0x370]
        R.push((R.ecx >>> 0)); // 9033ef: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 9033f0: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9033f5: add esp, 4
        pc = 0x9033f8; continue;
      case 0x9033f8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9033f8: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 9033fc: add al, 4
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 9033fe: movsx edx, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 903401: mov byte ptr [esp + 0x13], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 903405: mov al, byte ptr [esp + edx + 0x14]
        R.edi = (((R.esp + R.edx + 0x14) | 0)) | 0; // 903409: lea edi, [esp + edx + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 90340d: cmp al, bl
        if (!R.zf) { pc = 0x90339c; continue; } // 90340f: jne 0x90339c
        pc = 0x903411; continue;
      case 0x903411:
        R.eax = (((R.esp + 0x1a4) | 0)) | 0; // 903411: lea eax, [esp + 0x1a4]
        R.push(0x987df4); // 903418: push 0x987df4
        R.push((R.eax >>> 0)); // 90341d: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 90341e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 903423: add esp, 8
        R.ecx = (((R.esp + 0xdc) | 0)) | 0; // 903426: lea ecx, [esp + 0xdc]
        R.push(0x987dc4); // 90342d: push 0x987dc4
        R.push((R.ecx >>> 0)); // 903432: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 903433: call 0x66f4e0
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 903438: lea edx, [esp + 0xe4]
        R.push(0x1); // 90343f: push 1
        R.eax = (((R.esp + 0x1b0) | 0)) | 0; // 903441: lea eax, [esp + 0x1b0]
        R.push((R.edx >>> 0)); // 903448: push edx
        R.push((R.eax >>> 0)); // 903449: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 90344a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90344f: add esp, 0x14
        pc = 0x903374; continue; // 903452: jmp 0x903374
      case 0x903457:
        R.ecx = (0x96) | 0; // 903457: mov ecx, 0x96
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 90345c: or eax, 0xffffffff
        R.edi = (((R.esi + 0x440) | 0)) | 0; // 90345f: lea edi, [esi + 0x440]
        R.m.w32(((R.esi + 0x43b) | 0) >>> 0, (R.ebx >>> 0)); // 903465: mov dword ptr [esi + 0x43b], ebx
        R.m.w8(((R.esi + 0x43f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90346b: mov byte ptr [esi + 0x43f], bl
        R.str('rep stosd'); // 903471: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.esi >>> 0)) | 0; // 903473: mov ecx, esi
        R.call(0x905230, { n: 0, thisEcx: true, calleeClean: false }); // 903475: call 0x905230
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90347a: test eax, eax
        if (!R.zf) { pc = 0x903557; continue; } // 90347c: jne 0x903557
        pc = 0x903482; continue;
      case 0x903482:
        R.m.w16(((R.esi + 0x439) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 903482: mov word ptr [esi + 0x439], bx
        R.m.w8(((R.esi + 0x438) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 903489: mov byte ptr [esi + 0x438], bl
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 90348f: mov eax, dword ptr [0xae2350]
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 903494: mov ecx, dword ptr [0xae23a8]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 90349a: xor edx, edx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 90349c: cmp eax, ebx
        if (R.cLE) { pc = 0x903557; continue; } // 90349e: jle 0x903557
        pc = 0x9034a4; continue;
      case 0x9034a4:
        R.eax = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 9034a4: mov eax, dword ptr [ecx + 0x71]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 9034a7: cmp eax, ebx
        if (R.zf) { pc = 0x90353f; continue; } // 9034a9: je 0x90353f
        pc = 0x9034af; continue;
      case 0x9034af:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 9034af: mov eax, dword ptr [eax]
        R.edi = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 9034b1: mov edi, dword ptr [0x9cfa10]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 9034b7: cmp eax, edi
        if (!R.zf) { pc = 0x90353f; continue; } // 9034b9: jne 0x90353f
        pc = 0x9034bf; continue;
      case 0x9034bf:
        R.eax = (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 9034bf: movsx eax, byte ptr [esi + 0x438]
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 9034c6: mov edi, dword ptr [ecx]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 9034c8: lea eax, [eax + eax*8]
        R.m.w32(((R.esi + R.eax * 2) | 0) >>> 0, (R.edi >>> 0)); // 9034cb: mov dword ptr [esi + eax*2], edi
        R.eax = (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 9034ce: movsx eax, byte ptr [esi + 0x438]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 9034d5: lea eax, [eax + eax*8]
        R.m.w32(((R.esi + R.eax * 2 + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 9034d8: mov dword ptr [esi + eax*2 + 4], ecx
        R.eax = (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 9034dc: movsx eax, byte ptr [esi + 0x438]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 9034e3: lea eax, [eax + eax*8]
        R.m.w32(((R.esi + R.eax * 2 + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 9034e6: mov dword ptr [esi + eax*2 + 8], ebx
        R.eax = (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 9034ea: movsx eax, byte ptr [esi + 0x438]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 9034f1: lea eax, [eax + eax*8]
        R.m.w8(((R.esi + R.eax * 2 + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9034f4: mov byte ptr [esi + eax*2 + 0xc], bl
        R.eax = (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 9034f8: movsx eax, byte ptr [esi + 0x438]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 9034ff: lea eax, [eax + eax*8]
        R.m.w8(((R.esi + R.eax * 2 + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 903502: mov byte ptr [esi + eax*2 + 0xd], bl
        R.eax = (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 903506: movsx eax, byte ptr [esi + 0x438]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 90350d: lea eax, [eax + eax*8]
        R.m.w8(((R.esi + R.eax * 2 + 0xe) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 903510: mov byte ptr [esi + eax*2 + 0xe], bl
        R.eax = (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 903514: movsx eax, byte ptr [esi + 0x438]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 90351b: lea eax, [eax + eax*8]
        R.m.w16(((R.esi + R.eax * 2 + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 90351e: mov word ptr [esi + eax*2 + 0xf], bx
        R.eax = (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 903523: movsx eax, byte ptr [esi + 0x438]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 90352a: lea eax, [eax + eax*8]
        R.m.w8(((R.esi + R.eax * 2 + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90352d: mov byte ptr [esi + eax*2 + 0x11], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) & 0xff) << 0)) | 0; // 903531: mov al, byte ptr [esi + 0x438]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 903537: inc al
        R.m.w8(((R.esi + 0x438) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 903539: mov byte ptr [esi + 0x438], al
        pc = 0x90353f; continue;
      case 0x90353f:
        R.edi = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 90353f: mov edi, dword ptr [0xae2350]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 903545: inc edx
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 903546: movsx eax, dx
        R.ecx = (R.add((R.ecx >>> 0), 0x122, 32)) | 0; // 903549: add ecx, 0x122
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 90354f: cmp eax, edi
        if (R.cL) { pc = 0x9034a4; continue; } // 903551: jl 0x9034a4
        pc = 0x903557; continue;
      case 0x903557:
        R.eax = ((R.esi >>> 0)) | 0; // 903557: mov eax, esi
        R.edi = (R.pop()) | 0; // 903559: pop edi
        R.esi = (R.pop()) | 0; // 90355a: pop esi
        R.ebp = (R.pop()) | 0; // 90355b: pop ebp
        R.ebx = (R.pop()) | 0; // 90355c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x474, 32)) | 0; // 90355d: add esp, 0x474
        return R.ret(0); // 903563: ret 
      default: throw new Error(`f_903360: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
