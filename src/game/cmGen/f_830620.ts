// 0x830620 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc, 5e8290=6, 66f4e0=0, 90d130=0, 90f210=2tc, 911bf0=2tc, 9149f0=2tc, 918200=2tc, 91df90=2tc, 9202b0=2tc, 92bf50=2tc, 944c9f=7, 944cf1=1, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_830620(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x830620;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x830620:
        R.eax = (0) | 0; // 830620: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 830626: push -1
        R.push(0x961882); // 830628: push 0x961882
        R.push((R.eax >>> 0)); // 83062d: push eax
        /* fs */ // 83062e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x410, 32)) | 0; // 830635: sub esp, 0x410
        R.push((R.esi >>> 0)); // 83063b: push esi
        R.esi = (R.m.u32(((R.esp + 0x424) | 0) >>> 0)) | 0; // 83063c: mov esi, dword ptr [esp + 0x424]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 830643: test esi, esi
        if (!R.zf) { pc = 0x8306bb; continue; } // 830645: jne 0x8306bb
        pc = 0x830647; continue;
      case 0x830647:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 830647: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x214) | 0)) | 0; // 83064b: lea ecx, [esp + 0x214]
        R.push((R.eax >>> 0)); // 830652: push eax
        R.push((R.ecx >>> 0)); // 830653: push ecx
        R.push((R.esi >>> 0)); // 830654: push esi
        R.push((R.esi >>> 0)); // 830655: push esi
        R.push(0xa801dc); // 830656: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 83065b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 830660: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 830663: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x214) | 0)) | 0; // 830667: lea eax, [esp + 0x214]
        R.push(0x2ede); // 83066e: push 0x2ede
        R.push((R.edx >>> 0)); // 830673: push edx
        R.push((R.eax >>> 0)); // 830674: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 830675: call 0x90d130
        R.push((R.eax >>> 0)); // 83067a: push eax
        R.push(0x9870e8); // 83067b: push 0x9870e8
        R.push(0xae24d0); // 830680: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 830685: call 0x944c9f
        R.push((R.esi >>> 0)); // 83068a: push esi
        R.push(0xae24d0); // 83068b: push 0xae24d0
        R.push(0x9870e0); // 830690: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 830695: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 83069a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 83069d: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8306a3: xor eax, eax
        R.esi = (R.pop()) | 0; // 8306a5: pop esi
        R.ecx = (R.m.u32(((R.esp + 0x410) | 0) >>> 0)) | 0; // 8306a6: mov ecx, dword ptr [esp + 0x410]
        /* fs */ // 8306ad: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 8306b4: add esp, 0x41c
        return R.ret(0); // 8306ba: ret 
      case 0x8306bb:
        R.eax = (0x1) | 0; // 8306bb: mov eax, 1
        R.m.w16(((R.esi + 0x32) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8306c0: mov word ptr [esi + 0x32], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8306c4: mov cx, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 8306cb: mov word ptr [esi + 0x35], cx
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, 0x6); // 8306cf: mov byte ptr [esi + 0x34], 6
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, 0x5); // 8306d3: mov word ptr [esi + 0x37], 5
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8306d9: mov word ptr [esi + 0x41], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8306dd: mov dx, word ptr [0xae2c92]
        R.push((R.eax >>> 0)); // 8306e4: push eax
        R.push(0x1c); // 8306e5: push 0x1c
        R.m.w16(((R.esi + 0x44) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8306e7: mov word ptr [esi + 0x44], dx
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x6); // 8306eb: mov byte ptr [esi + 0x43], 6
        R.m.w16(((R.esi + 0x46) | 0) >>> 0, 0x5); // 8306ef: mov word ptr [esi + 0x46], 5
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x7); // 8306f5: mov dword ptr [esi + 0xc], 7
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 8306fc: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 830701: add esp, 8
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 830704: mov dword ptr [esi + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 830707: test eax, eax
        if (!R.zf) { pc = 0x8307b4; continue; } // 830709: jne 0x8307b4
        pc = 0x83070f; continue;
      case 0x83070f:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 83070f: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x314) | 0)) | 0; // 830716: lea ecx, [esp + 0x314]
        R.push((R.eax >>> 0)); // 83071d: push eax
        R.push((R.ecx >>> 0)); // 83071e: push ecx
        R.push(0x0); // 83071f: push 0
        R.push(0x0); // 830721: push 0
        R.push(0xa801dc); // 830723: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 830728: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83072d: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 830730: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x314) | 0)) | 0; // 830737: lea eax, [esp + 0x314]
        R.push(0xa81d04); // 83073e: push 0xa81d04
        R.push(0x2efb); // 830743: push 0x2efb
        R.push((R.edx >>> 0)); // 830748: push edx
        R.push((R.eax >>> 0)); // 830749: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 83074a: call 0x90d130
        R.push((R.eax >>> 0)); // 83074f: push eax
        R.push(0x9a8120); // 830750: push 0x9a8120
        R.push(0xae24d0); // 830755: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 83075a: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 83075f: add esp, 0x1c
        R.push(0x9a8108); // 830762: push 0x9a8108
        R.push(0xae28bc); // 830767: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 83076c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 830771: add esp, 8
        R.push(0xae24d0); // 830774: push 0xae24d0
        R.push(0x9a7ff8); // 830779: push 0x9a7ff8
        R.push(0xae26c4); // 83077e: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 830783: call 0x66f4e0
        R.push(0x0); // 830788: push 0
        R.push(0xae26c4); // 83078a: push 0xae26c4
        R.push(0xae28bc); // 83078f: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 830794: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 830799: add esp, 0x18
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 83079c: xor eax, eax
        R.esi = (R.pop()) | 0; // 83079e: pop esi
        R.ecx = (R.m.u32(((R.esp + 0x410) | 0) >>> 0)) | 0; // 83079f: mov ecx, dword ptr [esp + 0x410]
        /* fs */ // 8307a6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 8307ad: add esp, 0x41c
        return R.ret(0); // 8307b3: ret 
      case 0x8307b4:
        R.push((R.edi >>> 0)); // 8307b4: push edi
        R.push(0x192); // 8307b5: push 0x192
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8307ba: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8307bf: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 8307c2: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8307c6: test eax, eax
        R.m.w32(((R.esp + 0x420) | 0) >>> 0, 0x0); // 8307c8: mov dword ptr [esp + 0x420], 0
        if (R.zf) { pc = 0x830809; continue; } // 8307d3: je 0x830809
        pc = 0x8307d5; continue;
      case 0x8307d5:
        R.edx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 8307d5: mov edx, dword ptr [0x9cf79c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8307db: mov cx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 8307e2: mov word ptr [esp + 8], cx
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 8307e7: lea edi, [edx + edx*2]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 8307ea: lea ecx, [edi + edi*8]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 8307ed: mov edi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 8307f3: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8307f6: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8307f8: mov edx, dword ptr [esp + 8]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 8307fc: add ecx, edi
        R.push((R.ecx >>> 0)); // 8307fe: push ecx
        R.push((R.edx >>> 0)); // 8307ff: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 830800: mov ecx, eax
        R.call(0x92bf50, { n: 2, thisEcx: true, calleeClean: true }); // 830802: call 0x92bf50
        pc = 0x83080b; continue; // 830807: jmp 0x83080b
      case 0x830809:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 830809: xor eax, eax
        pc = 0x83080b; continue;
      case 0x83080b:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 83080b: mov ecx, dword ptr [esi + 0x10]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 83080e: or edi, 0xffffffff
        R.push(0xbb); // 830811: push 0xbb
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.edi >>> 0)); // 830816: mov dword ptr [esp + 0x424], edi
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 83081d: mov dword ptr [ecx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 83081f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830824: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 830827: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83082b: test eax, eax
        R.m.w32(((R.esp + 0x420) | 0) >>> 0, 0x1); // 83082d: mov dword ptr [esp + 0x420], 1
        if (R.zf) { pc = 0x83086e; continue; } // 830838: je 0x83086e
        pc = 0x83083a; continue;
      case 0x83083a:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83083a: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 830841: mov word ptr [esp + 8], dx
        R.edx = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 830846: mov edx, dword ptr [0x9cf77c]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 83084c: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 83084f: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 830852: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 830855: sub ecx, edx
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 830857: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 83085d: add ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 83085f: mov edx, dword ptr [esp + 8]
        R.push((R.ecx >>> 0)); // 830863: push ecx
        R.push((R.edx >>> 0)); // 830864: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 830865: mov ecx, eax
        R.call(0x90f210, { n: 2, thisEcx: true, calleeClean: true }); // 830867: call 0x90f210
        pc = 0x830870; continue; // 83086c: jmp 0x830870
      case 0x83086e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 83086e: xor eax, eax
        pc = 0x830870; continue;
      case 0x830870:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 830870: mov ecx, dword ptr [esi + 0x10]
        R.push(0xfb); // 830873: push 0xfb
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.edi >>> 0)); // 830878: mov dword ptr [esp + 0x424], edi
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 83087f: mov dword ptr [ecx + 4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 830882: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830887: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83088a: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83088e: test eax, eax
        R.m.w32(((R.esp + 0x420) | 0) >>> 0, 0x2); // 830890: mov dword ptr [esp + 0x420], 2
        if (R.zf) { pc = 0x8308d1; continue; } // 83089b: je 0x8308d1
        pc = 0x83089d; continue;
      case 0x83089d:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83089d: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8308a4: mov word ptr [esp + 8], dx
        R.edx = (R.m.u32(((0x9cf774) | 0) >>> 0)) | 0; // 8308a9: mov edx, dword ptr [0x9cf774]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 8308af: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 8308b2: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 8308b5: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8308b8: sub ecx, edx
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 8308ba: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8308c0: add ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8308c2: mov edx, dword ptr [esp + 8]
        R.push((R.ecx >>> 0)); // 8308c6: push ecx
        R.push((R.edx >>> 0)); // 8308c7: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 8308c8: mov ecx, eax
        R.call(0x911bf0, { n: 2, thisEcx: true, calleeClean: true }); // 8308ca: call 0x911bf0
        pc = 0x8308d3; continue; // 8308cf: jmp 0x8308d3
      case 0x8308d1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8308d1: xor eax, eax
        pc = 0x8308d3; continue;
      case 0x8308d3:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 8308d3: mov ecx, dword ptr [esi + 0x10]
        R.push(0xbd); // 8308d6: push 0xbd
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.edi >>> 0)); // 8308db: mov dword ptr [esp + 0x424], edi
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 8308e2: mov dword ptr [ecx + 8], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8308e5: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8308ea: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 8308ed: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8308f1: test eax, eax
        R.m.w32(((R.esp + 0x420) | 0) >>> 0, 0x3); // 8308f3: mov dword ptr [esp + 0x420], 3
        if (R.zf) { pc = 0x830934; continue; } // 8308fe: je 0x830934
        pc = 0x830900; continue;
      case 0x830900:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 830900: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 830907: mov word ptr [esp + 8], dx
        R.edx = (R.m.u32(((0x9cf770) | 0) >>> 0)) | 0; // 83090c: mov edx, dword ptr [0x9cf770]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 830912: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 830915: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 830918: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 83091b: sub ecx, edx
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 83091d: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 830923: add ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 830925: mov edx, dword ptr [esp + 8]
        R.push((R.ecx >>> 0)); // 830929: push ecx
        R.push((R.edx >>> 0)); // 83092a: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 83092b: mov ecx, eax
        R.call(0x9149f0, { n: 2, thisEcx: true, calleeClean: true }); // 83092d: call 0x9149f0
        pc = 0x830936; continue; // 830932: jmp 0x830936
      case 0x830934:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 830934: xor eax, eax
        pc = 0x830936; continue;
      case 0x830936:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 830936: mov ecx, dword ptr [esi + 0x10]
        R.push(0x102); // 830939: push 0x102
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.edi >>> 0)); // 83093e: mov dword ptr [esp + 0x424], edi
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 830945: mov dword ptr [ecx + 0xc], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 830948: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83094d: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 830950: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 830954: test eax, eax
        R.m.w32(((R.esp + 0x420) | 0) >>> 0, 0x4); // 830956: mov dword ptr [esp + 0x420], 4
        if (R.zf) { pc = 0x830997; continue; } // 830961: je 0x830997
        pc = 0x830963; continue;
      case 0x830963:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 830963: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83096a: mov word ptr [esp + 8], dx
        R.edx = (R.m.u32(((0x9cf780) | 0) >>> 0)) | 0; // 83096f: mov edx, dword ptr [0x9cf780]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 830975: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 830978: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 83097b: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 83097e: sub ecx, edx
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 830980: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 830986: add ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 830988: mov edx, dword ptr [esp + 8]
        R.push((R.ecx >>> 0)); // 83098c: push ecx
        R.push((R.edx >>> 0)); // 83098d: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 83098e: mov ecx, eax
        R.call(0x918200, { n: 2, thisEcx: true, calleeClean: true }); // 830990: call 0x918200
        pc = 0x830999; continue; // 830995: jmp 0x830999
      case 0x830997:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 830997: xor eax, eax
        pc = 0x830999; continue;
      case 0x830999:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 830999: mov ecx, dword ptr [esi + 0x10]
        R.push(0xf7); // 83099c: push 0xf7
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.edi >>> 0)); // 8309a1: mov dword ptr [esp + 0x424], edi
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8309a8: mov dword ptr [ecx + 0x10], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8309ab: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8309b0: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 8309b3: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8309b7: test eax, eax
        R.m.w32(((R.esp + 0x420) | 0) >>> 0, 0x5); // 8309b9: mov dword ptr [esp + 0x420], 5
        if (R.zf) { pc = 0x8309fa; continue; } // 8309c4: je 0x8309fa
        pc = 0x8309c6; continue;
      case 0x8309c6:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8309c6: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8309cd: mov word ptr [esp + 8], dx
        R.edx = (R.m.u32(((0x9cf76c) | 0) >>> 0)) | 0; // 8309d2: mov edx, dword ptr [0x9cf76c]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 8309d8: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 8309db: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 8309de: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8309e1: sub ecx, edx
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 8309e3: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8309e9: add ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8309eb: mov edx, dword ptr [esp + 8]
        R.push((R.ecx >>> 0)); // 8309ef: push ecx
        R.push((R.edx >>> 0)); // 8309f0: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 8309f1: mov ecx, eax
        R.call(0x91df90, { n: 2, thisEcx: true, calleeClean: true }); // 8309f3: call 0x91df90
        pc = 0x8309fc; continue; // 8309f8: jmp 0x8309fc
      case 0x8309fa:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8309fa: xor eax, eax
        pc = 0x8309fc; continue;
      case 0x8309fc:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 8309fc: mov ecx, dword ptr [esi + 0x10]
        R.push(0xf0); // 8309ff: push 0xf0
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.edi >>> 0)); // 830a04: mov dword ptr [esp + 0x424], edi
        R.m.w32(((R.ecx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 830a0b: mov dword ptr [ecx + 0x14], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 830a0e: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830a13: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 830a16: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 830a1a: test eax, eax
        R.m.w32(((R.esp + 0x420) | 0) >>> 0, 0x6); // 830a1c: mov dword ptr [esp + 0x420], 6
        if (R.zf) { pc = 0x830a5d; continue; } // 830a27: je 0x830a5d
        pc = 0x830a29; continue;
      case 0x830a29:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 830a29: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 830a30: mov word ptr [esp + 8], dx
        R.edx = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 830a35: mov edx, dword ptr [0x9cf778]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 830a3b: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 830a3e: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 830a41: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 830a44: sub ecx, edx
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 830a46: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 830a4c: add ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 830a4e: mov edx, dword ptr [esp + 8]
        R.push((R.ecx >>> 0)); // 830a52: push ecx
        R.push((R.edx >>> 0)); // 830a53: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 830a54: mov ecx, eax
        R.call(0x9202b0, { n: 2, thisEcx: true, calleeClean: true }); // 830a56: call 0x9202b0
        pc = 0x830a5f; continue; // 830a5b: jmp 0x830a5f
      case 0x830a5d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 830a5d: xor eax, eax
        pc = 0x830a5f; continue;
      case 0x830a5f:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 830a5f: mov ecx, dword ptr [esi + 0x10]
        R.push((R.edi >>> 0)); // 830a62: push edi
        R.push(0x7d1); // 830a63: push 0x7d1
        R.push(0x6); // 830a68: push 6
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 830a6a: mov dword ptr [ecx + 0x18], eax
        R.push(0x19); // 830a6d: push 0x19
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 830a6f: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x430) | 0) >>> 0, (R.edi >>> 0)); // 830a73: mov dword ptr [esp + 0x430], edi
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 830a7a: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 830a7f: mov dx, word ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x418) | 0) >>> 0)) | 0; // 830a84: mov ecx, dword ptr [esp + 0x418]
        R.m.w16(((R.esi + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 830a8b: mov word ptr [esi + 0x15], dx
        R.m.w16(((R.esi + 0x1b) | 0) >>> 0, 0x7cc); // 830a8f: mov word ptr [esi + 0x1b], 0x7cc
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, 0x2); // 830a95: mov byte ptr [esi + 0x1d], 2
        R.m.w32(((R.esi + 0x26) | 0) >>> 0, 0x0); // 830a99: mov dword ptr [esi + 0x26], 0
        R.edi = (R.pop()) | 0; // 830aa0: pop edi
        R.eax = (0x1) | 0; // 830aa1: mov eax, 1
        R.esi = (R.pop()) | 0; // 830aa6: pop esi
        /* fs */ // 830aa7: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 830aae: add esp, 0x41c
        return R.ret(0); // 830ab4: ret 
      default: throw new Error(`f_830620: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
