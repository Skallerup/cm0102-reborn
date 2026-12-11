// 0x7f6760 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5a8f60=0, 5cc7d0=0, 5e8290=9, 66f4e0=0, 7ae570=1c, 7ae640=1tc, 7ae6e0=1c, 7f7bb0=1tc, 7fc150=3, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7f6760(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7f6760;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7f6760:
        R.push(0xffffffff); // 7f6760: push -1
        R.push(0x960f0e); // 7f6762: push 0x960f0e
        R.eax = (0) | 0; // 7f6767: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7f676d: push eax
        /* fs */ // 7f676e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x688, 32)) | 0; // 7f6775: sub esp, 0x688
        R.push((R.ebx >>> 0)); // 7f677b: push ebx
        R.push((R.ebp >>> 0)); // 7f677c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 7f677d: mov ebp, ecx
        R.push((R.esi >>> 0)); // 7f677f: push esi
        R.push((R.edi >>> 0)); // 7f6780: push edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 7f6781: mov dword ptr [esp + 0x24], ebp
        R.eax = (((R.ebp + 0xa8) | 0)) | 0; // 7f6785: lea eax, [ebp + 0xa8]
        R.ecx = (0x10) | 0; // 7f678b: mov ecx, 0x10
        pc = 0x7f6790; continue;
      case 0x7f6790:
        R.m.w32(((R.eax + -0x40) | 0) >>> 0, 0x0); // 7f6790: mov dword ptr [eax - 0x40], 0
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 7f6797: mov dword ptr [eax], 0
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7f679d: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7f67a0: dec ecx
        if (!R.zf) { pc = 0x7f6790; continue; } // 7f67a1: jne 0x7f6790
        pc = 0x7f67a3; continue;
      case 0x7f67a3:
        R.edi = (0x5858e8) | 0; // 7f67a3: mov edi, dword ptr [0x967100]
        pc = 0x7f67a9; continue;
      case 0x7f67a9:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 7f67a9: lea eax, [esp + 0x28]
        R.push((R.eax >>> 0)); // 7f67ad: push eax
        R.push(0xc8); // 7f67ae: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 7f67b3: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f67b9: test eax, eax
        if (R.zf) { pc = 0x7f683b; continue; } // 7f67bb: je 0x7f683b
        pc = 0x7f67bd; continue;
      case 0x7f67bd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f67bd: mov al, byte ptr [esp + 0x28]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7f67c1: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7f67c3: test al, al
        if (R.zf) { pc = 0x7f683b; continue; } // 7f67c5: je 0x7f683b
        pc = 0x7f67c7; continue;
      case 0x7f67c7:
        R.esi = (((R.esp + 0x28) | 0)) | 0; // 7f67c7: lea esi, [esp + 0x28]
        pc = 0x7f67cb; continue;
      case 0x7f67cb:
        R.push((R.esi >>> 0)); // 7f67cb: push esi
        R.callInd((R.edi >>> 0)); // 7f67cc: call edi
        R.sub((R.eax >>> 0), 0x5, 32); // 7f67ce: cmp eax, 5
        if (!R.zf) { pc = 0x7f6829; continue; } // 7f67d1: jne 0x7f6829
        pc = 0x7f67d3; continue;
      case 0x7f67d3:
        R.push(0x65); // 7f67d3: push 0x65
        R.push(0x78); // 7f67d5: push 0x78
        R.push(0x65); // 7f67d7: push 0x65
        R.push(0x2e); // 7f67d9: push 0x2e
        R.push(0x32); // 7f67db: push 0x32
        R.push(0x30); // 7f67dd: push 0x30
        R.push(0x31); // 7f67df: push 0x31
        R.push(0x30); // 7f67e1: push 0x30
        R.push(0x6d); // 7f67e3: push 0x6d
        R.push(0x63); // 7f67e5: push 0x63
        R.push((R.esi >>> 0)); // 7f67e7: push esi
        R.ecx = (((R.esp + 0x3ac) | 0)) | 0; // 7f67e8: lea ecx, [esp + 0x3ac]
        R.push(0x987e00); // 7f67ef: push 0x987e00
        R.push((R.ecx >>> 0)); // 7f67f4: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7f67f5: call 0x944c9f
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7f67fa: xor esi, esi
        R.edx = (((R.esp + 0x5b8) | 0)) | 0; // 7f67fc: lea edx, [esp + 0x5b8]
        R.push((R.esi >>> 0)); // 7f6803: push esi
        R.eax = (((R.esp + 0x3b8) | 0)) | 0; // 7f6804: lea eax, [esp + 0x3b8]
        R.push((R.edx >>> 0)); // 7f680b: push edx
        R.push((R.eax >>> 0)); // 7f680c: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 7f680d: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 7f6812: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f6815: test eax, eax
        if (R.zf) { pc = 0x7f6881; continue; } // 7f6817: je 0x7f6881
        pc = 0x7f6819; continue;
      case 0x7f6819:
        R.ecx = (((R.esp + 0x584) | 0)) | 0; // 7f6819: lea ecx, [esp + 0x584]
        R.push((R.ecx >>> 0)); // 7f6820: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 7f6821: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7f6826: add esp, 4
        pc = 0x7f6829; continue;
      case 0x7f6829:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 7f6829: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7f682c: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f682f: mov al, byte ptr [esp + edx + 0x28]
        R.esi = (((R.esp + R.edx + 0x28) | 0)) | 0; // 7f6833: lea esi, [esp + edx + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7f6837: test al, al
        if (!R.zf) { pc = 0x7f67cb; continue; } // 7f6839: jne 0x7f67cb
        pc = 0x7f683b; continue;
      case 0x7f683b:
        R.eax = (((R.esp + 0x1b8) | 0)) | 0; // 7f683b: lea eax, [esp + 0x1b8]
        R.push(0x987df4); // 7f6842: push 0x987df4
        R.push((R.eax >>> 0)); // 7f6847: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7f6848: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7f684d: add esp, 8
        R.ecx = (((R.esp + 0xf0) | 0)) | 0; // 7f6850: lea ecx, [esp + 0xf0]
        R.push(0x987dc4); // 7f6857: push 0x987dc4
        R.push((R.ecx >>> 0)); // 7f685c: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 7f685d: call 0x66f4e0
        R.edx = (((R.esp + 0xf8) | 0)) | 0; // 7f6862: lea edx, [esp + 0xf8]
        R.push(0x1); // 7f6869: push 1
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 7f686b: lea eax, [esp + 0x1c4]
        R.push((R.edx >>> 0)); // 7f6872: push edx
        R.push((R.eax >>> 0)); // 7f6873: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 7f6874: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7f6879: add esp, 0x14
        pc = 0x7f67a9; continue; // 7f687c: jmp 0x7f67a9
      case 0x7f6881:
        R.edi = (((R.ebp + 0xc) | 0)) | 0; // 7f6881: lea edi, [ebp + 0xc]
        R.ecx = (0x10) | 0; // 7f6884: mov ecx, 0x10
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7f6889: xor eax, eax
        R.str('rep stosd'); // 7f688b: rep stosd dword ptr es:[edi], eax
        R.ecx = (R.m.u32(((R.esp + 0x6a8) | 0) >>> 0)) | 0; // 7f688d: mov ecx, dword ptr [esp + 0x6a8]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 7f6894: cmp ecx, esi
        if (R.zf) { pc = 0x7f68b9; continue; } // 7f6896: je 0x7f68b9
        pc = 0x7f6898; continue;
      case 0x7f6898:
        R.eax = (R.m.u32(((0xdd7110) | 0) >>> 0)) | 0; // 7f6898: mov eax, dword ptr [0xdd7110]
        R.edx = R.eax < 0 ? -1 : 0; // 7f689d: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7f689e: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7f68a0: sub eax, edx
        R.sub((R.eax >>> 0), 0x3e025, 32); // 7f68a2: cmp eax, 0x3e025
        if (R.cL) { pc = 0x7f68b9; continue; } // 7f68a7: jl 0x7f68b9
        pc = 0x7f68a9; continue;
      case 0x7f68a9:
        R.push((R.ecx >>> 0)); // 7f68a9: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 7f68aa: mov ecx, ebp
        R.call(0x7f7bb0, { n: 1, thisEcx: true, calleeClean: true }); // 7f68ac: call 0x7f7bb0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f68b1: test eax, eax
        if (!R.zf) { pc = 0x7f6a75; continue; } // 7f68b3: jne 0x7f6a75
        pc = 0x7f68b9; continue;
      case 0x7f68b9:
        R.push(0x1ae04); // 7f68b9: push 0x1ae04
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, 0xa0); // 7f68be: mov dword ptr [ebp + 8], 0xa0
        R.m.w32(((R.ebp + 0x64) | 0) >>> 0, (R.esi >>> 0)); // 7f68c5: mov dword ptr [ebp + 0x64], esi
        R.m.w32(((R.ebp + 0x60) | 0) >>> 0, (R.esi >>> 0)); // 7f68c8: mov dword ptr [ebp + 0x60], esi
        R.m.w32(((R.ebp + 0x5c) | 0) >>> 0, (R.esi >>> 0)); // 7f68cb: mov dword ptr [ebp + 0x5c], esi
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 7f68ce: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7f68d3: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7f68d6: mov dword ptr [esp + 0x14], eax
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7f68da: cmp eax, esi
        R.m.w32(((R.esp + 0x6a0) | 0) >>> 0, (R.esi >>> 0)); // 7f68dc: mov dword ptr [esp + 0x6a0], esi
        if (R.zf) { pc = 0x7f690e; continue; } // 7f68e3: je 0x7f690e
        pc = 0x7f68e5; continue;
      case 0x7f68e5:
        R.push(0x7ae4f0); // 7f68e5: push 0x7ae4f0
        R.push(0x7ae390); // 7f68ea: push 0x7ae390
        R.esi = (((R.eax + 0x4) | 0)) | 0; // 7f68ef: lea esi, [eax + 4]
        R.push(0xa0); // 7f68f2: push 0xa0
        R.push(0x2b0); // 7f68f7: push 0x2b0
        R.push((R.esi >>> 0)); // 7f68fc: push esi
        R.m.w32(((R.eax) | 0) >>> 0, 0xa0); // 7f68fd: mov dword ptr [eax], 0xa0
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 7f6903: call 0x9463af
        R.eax = ((R.esi >>> 0)) | 0; // 7f6908: mov eax, esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7f690a: xor esi, esi
        pc = 0x7f6910; continue; // 7f690c: jmp 0x7f6910
      case 0x7f690e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7f690e: xor eax, eax
        pc = 0x7f6910; continue;
      case 0x7f6910:
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7f6910: cmp eax, esi
        R.m.w32(((R.esp + 0x6a0) | 0) >>> 0, 0xffffffff); // 7f6912: mov dword ptr [esp + 0x6a0], 0xffffffff
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 7f691d: mov dword ptr [ebp], eax
        if (!R.zf) { pc = 0x7f6992; continue; } // 7f6920: jne 0x7f6992
        pc = 0x7f6922; continue;
      case 0x7f6922:
        R.ecx = (((R.esp + 0x280) | 0)) | 0; // 7f6922: lea ecx, [esp + 0x280]
        R.edx = (((R.esp + 0x484) | 0)) | 0; // 7f6929: lea edx, [esp + 0x484]
        R.push((R.ecx >>> 0)); // 7f6930: push ecx
        R.push((R.edx >>> 0)); // 7f6931: push edx
        R.push((R.esi >>> 0)); // 7f6932: push esi
        R.push((R.esi >>> 0)); // 7f6933: push esi
        R.push(0xa7b094); // 7f6934: push 0xa7b094
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7f6939: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7f693e: add esp, 0x14
        R.eax = (((R.esp + 0x280) | 0)) | 0; // 7f6941: lea eax, [esp + 0x280]
        R.ecx = (((R.esp + 0x484) | 0)) | 0; // 7f6948: lea ecx, [esp + 0x484]
        R.push(0x65); // 7f694f: push 0x65
        R.push((R.eax >>> 0)); // 7f6951: push eax
        R.push((R.ecx >>> 0)); // 7f6952: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7f6953: call 0x90d130
        R.push((R.eax >>> 0)); // 7f6958: push eax
        R.push(0x9870e8); // 7f6959: push 0x9870e8
        R.push(0xae24d0); // 7f695e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7f6963: call 0x944c9f
        R.push((R.esi >>> 0)); // 7f6968: push esi
        R.push(0xae24d0); // 7f6969: push 0xae24d0
        R.push(0x9870e0); // 7f696e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7f6973: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7f6978: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 7f697b: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7f6981: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7f6986: call 0x5a8f60
        R.push(0xffffffff); // 7f698b: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7f698d: call 0x945934
        pc = 0x7f6992; continue;
      case 0x7f6992:
        R.ebp = (R.add((R.ebp >>> 0), 0x4c, 32)) | 0; // 7f6992: add ebp, 0x4c
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 7f6995: mov dword ptr [esp + 0x18], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 7f6999: mov dword ptr [esp + 0x10], esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 7f699d: mov dword ptr [esp + 0x20], ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x10); // 7f69a1: mov dword ptr [esp + 0x14], 0x10
        pc = 0x7f69a9; continue;
      case 0x7f69a9:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7f69a9: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7f69af: mov eax, dword ptr [esp + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7f69b3: xor bl, bl
        R.eax = (((R.eax + R.edx + -0x10) | 0)) | 0; // 7f69b5: lea eax, [eax + edx - 0x10]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7f69b9: mov byte ptr [esp + 0x1c], bl
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7f69bd: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7f69c0: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7f69c3: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7f69c6: mov eax, dword ptr [0xae23bc]
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 7f69cb: lea ebp, [eax + edx*2]
        pc = 0x7f69ce; continue;
      case 0x7f69ce:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7f69ce: mov esi, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7f69d2: mov edx, dword ptr [esp + 0x24]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7f69d6: movsx eax, bl
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 7f69d9: add eax, esi
        R.edi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7f69db: mov edi, dword ptr [edx]
        R.push((R.ebp >>> 0)); // 7f69dd: push ebp
        R.ecx = (((R.eax * 8) | 0)) | 0; // 7f69de: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7f69e5: sub ecx, eax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7f69e7: lea ecx, [ecx + ecx*2]
        R.esi = (((R.eax + R.ecx * 2) | 0)) | 0; // 7f69ea: lea esi, [eax + ecx*2]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 7f69ed: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 7f69f0: add esi, edi
        R.ecx = ((R.esi >>> 0)) | 0; // 7f69f2: mov ecx, esi
        R.call(0x7ae570, { n: 1, thisEcx: false, calleeClean: true }); // 7f69f4: call 0x7ae570
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7f69f9: mov edi, dword ptr [esp + 0x1c]
        R.ecx = ((R.esi >>> 0)) | 0; // 7f69fd: mov ecx, esi
        R.push((R.edi >>> 0)); // 7f69ff: push edi
        R.call(0x7ae640, { n: 1, thisEcx: true, calleeClean: true }); // 7f6a00: call 0x7ae640
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7f6a05: test bl, bl
        if (!R.zf) { pc = 0x7f6a0d; continue; } // 7f6a07: jne 0x7f6a0d
        pc = 0x7f6a09; continue;
      case 0x7f6a09:
        R.push(0x1); // 7f6a09: push 1
        pc = 0x7f6a21; continue; // 7f6a0b: jmp 0x7f6a21
      case 0x7f6a0d:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 7f6a0d: cmp bl, 1
        if (!R.zf) { pc = 0x7f6a16; continue; } // 7f6a10: jne 0x7f6a16
        pc = 0x7f6a12; continue;
      case 0x7f6a12:
        R.push(0x2); // 7f6a12: push 2
        pc = 0x7f6a21; continue; // 7f6a14: jmp 0x7f6a21
      case 0x7f6a16:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 7f6a16: cmp bl, 2
        if (!R.zf) { pc = 0x7f6a1f; continue; } // 7f6a19: jne 0x7f6a1f
        pc = 0x7f6a1b; continue;
      case 0x7f6a1b:
        R.push(0x3); // 7f6a1b: push 3
        pc = 0x7f6a21; continue; // 7f6a1d: jmp 0x7f6a21
      case 0x7f6a1f:
        R.push(0x4); // 7f6a1f: push 4
        pc = 0x7f6a21; continue;
      case 0x7f6a21:
        R.ecx = ((R.esi >>> 0)) | 0; // 7f6a21: mov ecx, esi
        R.call(0x7ae6e0, { n: 1, thisEcx: false, calleeClean: true }); // 7f6a23: call 0x7ae6e0
        R.esi = (R.add((R.esi >>> 0), 0xb, 32)) | 0; // 7f6a28: add esi, 0xb
        R.push(0x64); // 7f6a2b: push 0x64
        R.push((R.esi >>> 0)); // 7f6a2d: push esi
        R.push((R.edi >>> 0)); // 7f6a2e: push edi
        R.call(0x7fc150, { n: 3, thisEcx: false, calleeClean: false }); // 7f6a2f: call 0x7fc150
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7f6a34: add esp, 0xc
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7f6a37: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 7f6a39: cmp bl, 0xa
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7f6a3c: mov byte ptr [esp + 0x1c], bl
        if (R.cL) { pc = 0x7f69ce; continue; } // 7f6a40: jl 0x7f69ce
        pc = 0x7f6a42; continue;
      case 0x7f6a42:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7f6a42: mov eax, dword ptr [esp + 0x20]
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7f6a46: mov esi, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7f6a4a: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7f6a4e: inc esi
        R.m.w8(((R.eax) | 0) >>> 0, 0x1); // 7f6a4f: mov byte ptr [eax], 1
        R.edx = (R.add((R.edx >>> 0), 0xa, 32)) | 0; // 7f6a52: add edx, 0xa
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7f6a55: inc eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 7f6a56: mov dword ptr [esp + 0x18], esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7f6a5a: mov dword ptr [esp + 0x20], eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7f6a5e: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7f6a62: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7f6a63: mov dword ptr [esp + 0x10], edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7f6a67: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x7f69a9; continue; } // 7f6a6b: jne 0x7f69a9
        pc = 0x7f6a71; continue;
      case 0x7f6a71:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7f6a71: mov ebp, dword ptr [esp + 0x24]
        pc = 0x7f6a75; continue;
      case 0x7f6a75:
        R.ecx = (R.m.u32(((R.esp + 0x698) | 0) >>> 0)) | 0; // 7f6a75: mov ecx, dword ptr [esp + 0x698]
        R.edi = (R.pop()) | 0; // 7f6a7c: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 7f6a7d: mov eax, ebp
        R.esi = (R.pop()) | 0; // 7f6a7f: pop esi
        R.ebp = (R.pop()) | 0; // 7f6a80: pop ebp
        R.ebx = (R.pop()) | 0; // 7f6a81: pop ebx
        /* fs */ // 7f6a82: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x694, 32)) | 0; // 7f6a89: add esp, 0x694
        return R.ret(1); // 7f6a8f: ret 4
      default: throw new Error(`f_7f6760: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
