// 0x5fb430 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5e8290=9, 5fb810=1tc, 5fee50=1tc, 66f4e0=0, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fb430(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fb430;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5fb430:
        R.eax = (0) | 0; // 5fb430: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5fb436: push -1
        R.push(0x95afbe); // 5fb438: push 0x95afbe
        R.push((R.eax >>> 0)); // 5fb43d: push eax
        /* fs */ // 5fb43e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x674, 32)) | 0; // 5fb445: sub esp, 0x674
        R.push((R.ebx >>> 0)); // 5fb44b: push ebx
        R.push((R.ebp >>> 0)); // 5fb44c: push ebp
        R.push((R.esi >>> 0)); // 5fb44d: push esi
        R.push((R.edi >>> 0)); // 5fb44e: push edi
        R.edi = (0x5858e8) | 0; // 5fb44f: mov edi, dword ptr [0x967100]
        R.ebp = ((R.ecx >>> 0)) | 0; // 5fb455: mov ebp, ecx
        pc = 0x5fb457; continue;
      case 0x5fb457:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5fb457: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 5fb45b: push eax
        R.push(0xc8); // 5fb45c: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 5fb461: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fb467: test eax, eax
        if (R.zf) { pc = 0x5fb4e8; continue; } // 5fb469: je 0x5fb4e8
        pc = 0x5fb46b; continue;
      case 0x5fb46b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fb46b: mov al, byte ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5fb46f: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5fb471: test al, al
        if (R.zf) { pc = 0x5fb4e8; continue; } // 5fb473: je 0x5fb4e8
        pc = 0x5fb475; continue;
      case 0x5fb475:
        R.esi = (((R.esp + 0x14) | 0)) | 0; // 5fb475: lea esi, [esp + 0x14]
        pc = 0x5fb479; continue;
      case 0x5fb479:
        R.push((R.esi >>> 0)); // 5fb479: push esi
        R.callInd((R.edi >>> 0)); // 5fb47a: call edi
        R.sub((R.eax >>> 0), 0x5, 32); // 5fb47c: cmp eax, 5
        if (!R.zf) { pc = 0x5fb4d6; continue; } // 5fb47f: jne 0x5fb4d6
        pc = 0x5fb481; continue;
      case 0x5fb481:
        R.push(0x65); // 5fb481: push 0x65
        R.push(0x78); // 5fb483: push 0x78
        R.push(0x65); // 5fb485: push 0x65
        R.push(0x2e); // 5fb487: push 0x2e
        R.push(0x32); // 5fb489: push 0x32
        R.push(0x30); // 5fb48b: push 0x30
        R.push(0x31); // 5fb48d: push 0x31
        R.push(0x30); // 5fb48f: push 0x30
        R.push(0x6d); // 5fb491: push 0x6d
        R.push(0x63); // 5fb493: push 0x63
        R.push((R.esi >>> 0)); // 5fb495: push esi
        R.ecx = (((R.esp + 0x398) | 0)) | 0; // 5fb496: lea ecx, [esp + 0x398]
        R.push(0x987e00); // 5fb49d: push 0x987e00
        R.push((R.ecx >>> 0)); // 5fb4a2: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5fb4a3: call 0x944c9f
        R.edx = (((R.esp + 0x5a4) | 0)) | 0; // 5fb4a8: lea edx, [esp + 0x5a4]
        R.push(0x0); // 5fb4af: push 0
        R.eax = (((R.esp + 0x3a4) | 0)) | 0; // 5fb4b1: lea eax, [esp + 0x3a4]
        R.push((R.edx >>> 0)); // 5fb4b8: push edx
        R.push((R.eax >>> 0)); // 5fb4b9: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 5fb4ba: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5fb4bf: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fb4c2: test eax, eax
        if (R.zf) { pc = 0x5fb52e; continue; } // 5fb4c4: je 0x5fb52e
        pc = 0x5fb4c6; continue;
      case 0x5fb4c6:
        R.ecx = (((R.esp + 0x570) | 0)) | 0; // 5fb4c6: lea ecx, [esp + 0x570]
        R.push((R.ecx >>> 0)); // 5fb4cd: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 5fb4ce: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5fb4d3: add esp, 4
        pc = 0x5fb4d6; continue;
      case 0x5fb4d6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 5fb4d6: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5fb4d9: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fb4dc: mov al, byte ptr [esp + edx + 0x14]
        R.esi = (((R.esp + R.edx + 0x14) | 0)) | 0; // 5fb4e0: lea esi, [esp + edx + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5fb4e4: test al, al
        if (!R.zf) { pc = 0x5fb479; continue; } // 5fb4e6: jne 0x5fb479
        pc = 0x5fb4e8; continue;
      case 0x5fb4e8:
        R.eax = (((R.esp + 0xdc) | 0)) | 0; // 5fb4e8: lea eax, [esp + 0xdc]
        R.push(0x987df4); // 5fb4ef: push 0x987df4
        R.push((R.eax >>> 0)); // 5fb4f4: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5fb4f5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5fb4fa: add esp, 8
        R.ecx = (((R.esp + 0x1a4) | 0)) | 0; // 5fb4fd: lea ecx, [esp + 0x1a4]
        R.push(0x987dc4); // 5fb504: push 0x987dc4
        R.push((R.ecx >>> 0)); // 5fb509: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 5fb50a: call 0x66f4e0
        R.edx = (((R.esp + 0x1ac) | 0)) | 0; // 5fb50f: lea edx, [esp + 0x1ac]
        R.push(0x1); // 5fb516: push 1
        R.eax = (((R.esp + 0xe8) | 0)) | 0; // 5fb518: lea eax, [esp + 0xe8]
        R.push((R.edx >>> 0)); // 5fb51f: push edx
        R.push((R.eax >>> 0)); // 5fb520: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 5fb521: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fb526: add esp, 0x14
        pc = 0x5fb457; continue; // 5fb529: jmp 0x5fb457
      case 0x5fb52e:
        R.eax = (R.m.u32(((R.esp + 0x694) | 0) >>> 0)) | 0; // 5fb52e: mov eax, dword ptr [esp + 0x694]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fb535: test eax, eax
        if (R.zf) { pc = 0x5fb549; continue; } // 5fb537: je 0x5fb549
        pc = 0x5fb539; continue;
      case 0x5fb539:
        R.push((R.eax >>> 0)); // 5fb539: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 5fb53a: mov ecx, ebp
        R.call(0x5fee50, { n: 1, thisEcx: true, calleeClean: true }); // 5fb53c: call 0x5fee50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fb541: test eax, eax
        if (!R.zf) { pc = 0x5fb669; continue; } // 5fb543: jne 0x5fb669
        pc = 0x5fb549; continue;
      case 0x5fb549:
        R.push(0xa6ef4); // 5fb549: push 0xa6ef4
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, 0x10); // 5fb54e: mov dword ptr [ebp + 4], 0x10
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5fb555: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5fb55a: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5fb55d: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fb561: test eax, eax
        R.m.w32(((R.esp + 0x68c) | 0) >>> 0, 0x0); // 5fb563: mov dword ptr [esp + 0x68c], 0
        if (R.zf) { pc = 0x5fb592; continue; } // 5fb56e: je 0x5fb592
        pc = 0x5fb570; continue;
      case 0x5fb570:
        R.push(0x5fb700); // 5fb570: push 0x5fb700
        R.push(0x5fb690); // 5fb575: push 0x5fb690
        R.edi = (((R.eax + 0x4) | 0)) | 0; // 5fb57a: lea edi, [eax + 4]
        R.push(0x10); // 5fb57d: push 0x10
        R.push(0xa6ef); // 5fb57f: push 0xa6ef
        R.push((R.edi >>> 0)); // 5fb584: push edi
        R.m.w32(((R.eax) | 0) >>> 0, 0x10); // 5fb585: mov dword ptr [eax], 0x10
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 5fb58b: call 0x9463af
        pc = 0x5fb594; continue; // 5fb590: jmp 0x5fb594
      case 0x5fb592:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5fb592: xor edi, edi
        pc = 0x5fb594; continue;
      case 0x5fb594:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5fb594: test edi, edi
        R.m.w32(((R.esp + 0x68c) | 0) >>> 0, 0xffffffff); // 5fb596: mov dword ptr [esp + 0x68c], 0xffffffff
        R.m.w32(((R.ebp) | 0) >>> 0, (R.edi >>> 0)); // 5fb5a1: mov dword ptr [ebp], edi
        if (!R.zf) { pc = 0x5fb607; continue; } // 5fb5a4: jne 0x5fb607
        pc = 0x5fb5a6; continue;
      case 0x5fb5a6:
        R.ecx = (((R.esp + 0x470) | 0)) | 0; // 5fb5a6: lea ecx, [esp + 0x470]
        R.edx = (((R.esp + 0x26c) | 0)) | 0; // 5fb5ad: lea edx, [esp + 0x26c]
        R.push((R.ecx >>> 0)); // 5fb5b4: push ecx
        R.push((R.edx >>> 0)); // 5fb5b5: push edx
        R.push((R.edi >>> 0)); // 5fb5b6: push edi
        R.push((R.edi >>> 0)); // 5fb5b7: push edi
        R.push(0x9cf11c); // 5fb5b8: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fb5bd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fb5c2: add esp, 0x14
        R.eax = (((R.esp + 0x470) | 0)) | 0; // 5fb5c5: lea eax, [esp + 0x470]
        R.ecx = (((R.esp + 0x26c) | 0)) | 0; // 5fb5cc: lea ecx, [esp + 0x26c]
        R.push(0x4b); // 5fb5d3: push 0x4b
        R.push((R.eax >>> 0)); // 5fb5d5: push eax
        R.push((R.ecx >>> 0)); // 5fb5d6: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5fb5d7: call 0x90d130
        R.push((R.eax >>> 0)); // 5fb5dc: push eax
        R.push(0x9870e8); // 5fb5dd: push 0x9870e8
        R.push(0xae24d0); // 5fb5e2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5fb5e7: call 0x944c9f
        R.push((R.edi >>> 0)); // 5fb5ec: push edi
        R.push(0xae24d0); // 5fb5ed: push 0xae24d0
        R.push(0x9870e0); // 5fb5f2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5fb5f7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5fb5fc: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5fb5ff: mov dword ptr [0xb67a34], edi
        pc = 0x5fb669; continue; // 5fb605: jmp 0x5fb669
      case 0x5fb607:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5fb607: mov ecx, dword ptr [ebp + 4]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5fb60a: xor esi, esi
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5fb60c: lea eax, [ecx + ecx*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5fb60f: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5fb612: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5fb614: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5fb616: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5fb619: add eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fb61b: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5fb61e: lea ecx, [eax + eax*4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fb621: xor eax, eax
        R.edx = ((R.ecx >>> 0)) | 0; // 5fb623: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5fb625: shr ecx, 2
        R.str('rep stosd'); // 5fb628: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.edx >>> 0)) | 0; // 5fb62a: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5fb62c: and ecx, 3
        R.str('rep stosb'); // 5fb62f: rep stosb byte ptr es:[edi], al
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5fb631: mov eax, dword ptr [ebp + 4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5fb634: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5fb636: cmp eax, edi
        if (R.cLE) { pc = 0x5fb663; continue; } // 5fb638: jle 0x5fb663
        pc = 0x5fb63a; continue;
      case 0x5fb63a:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5fb63a: mov eax, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5fb63f: sub eax, esi
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5fb641: dec eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5fb642: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 5fb645: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5fb648: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5fb64b: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 5fb650: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 5fb653: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5fb654: mov ecx, ebp
        R.call(0x5fb810, { n: 1, thisEcx: true, calleeClean: true }); // 5fb656: call 0x5fb810
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5fb65b: mov eax, dword ptr [ebp + 4]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5fb65e: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5fb65f: cmp esi, eax
        if (R.cL) { pc = 0x5fb63a; continue; } // 5fb661: jl 0x5fb63a
        pc = 0x5fb663; continue;
      case 0x5fb663:
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 5fb663: mov dword ptr [ebp + 8], edi
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 5fb666: mov dword ptr [ebp + 0xc], edi
        pc = 0x5fb669; continue;
      case 0x5fb669:
        R.ecx = (R.m.u32(((R.esp + 0x684) | 0) >>> 0)) | 0; // 5fb669: mov ecx, dword ptr [esp + 0x684]
        R.edi = (R.pop()) | 0; // 5fb670: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 5fb671: mov eax, ebp
        R.esi = (R.pop()) | 0; // 5fb673: pop esi
        R.ebp = (R.pop()) | 0; // 5fb674: pop ebp
        R.ebx = (R.pop()) | 0; // 5fb675: pop ebx
        /* fs */ // 5fb676: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x680, 32)) | 0; // 5fb67d: add esp, 0x680
        return R.ret(1); // 5fb683: ret 4
      default: throw new Error(`f_5fb430: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
