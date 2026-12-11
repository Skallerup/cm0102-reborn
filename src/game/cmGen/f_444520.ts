// 0x444520 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4515a0=1tc, 452710=2tc, 4c0aa0=16, 4c0c10=1, 53b3d0=1, 58e280=2tc, 5a8f60=0, 5cc7d0=0, 5e8290=9, 66f4e0=0, 7e4920=2, 90bde0=2, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_444520(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x444520;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x444520:
        R.eax = (0) | 0; // 444520: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 444526: push -1
        R.push(0x954fee); // 444528: push 0x954fee
        R.push((R.eax >>> 0)); // 44452d: push eax
        /* fs */ // 44452e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x6e8, 32)) | 0; // 444535: sub esp, 0x6e8
        R.push((R.ebx >>> 0)); // 44453b: push ebx
        R.push((R.ebp >>> 0)); // 44453c: push ebp
        R.ebp = (0x5858e8) | 0; // 44453d: mov ebp, dword ptr [0x967100]
        R.push((R.esi >>> 0)); // 444543: push esi
        R.push((R.edi >>> 0)); // 444544: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 444545: mov edi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 444547: xor ebx, ebx
        pc = 0x444549; continue;
      case 0x444549:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 444549: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 44454d: push eax
        R.push(0xc8); // 44454e: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 444553: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 444559: test eax, eax
        if (R.zf) { pc = 0x4445e6; continue; } // 44455b: je 0x4445e6
        pc = 0x444561; continue;
      case 0x444561:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444561: mov al, byte ptr [esp + 0x18]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 444565: mov byte ptr [esp + 0x13], bl
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 444569: cmp al, bl
        if (R.zf) { pc = 0x4445e6; continue; } // 44456b: je 0x4445e6
        pc = 0x44456d; continue;
      case 0x44456d:
        R.esi = (((R.esp + 0x18) | 0)) | 0; // 44456d: lea esi, [esp + 0x18]
        pc = 0x444571; continue;
      case 0x444571:
        R.push((R.esi >>> 0)); // 444571: push esi
        R.callInd((R.ebp >>> 0)); // 444572: call ebp
        R.sub((R.eax >>> 0), 0x5, 32); // 444574: cmp eax, 5
        if (!R.zf) { pc = 0x4445cd; continue; } // 444577: jne 0x4445cd
        pc = 0x444579; continue;
      case 0x444579:
        R.push(0x65); // 444579: push 0x65
        R.push(0x78); // 44457b: push 0x78
        R.push(0x65); // 44457d: push 0x65
        R.push(0x2e); // 44457f: push 0x2e
        R.push(0x32); // 444581: push 0x32
        R.push(0x30); // 444583: push 0x30
        R.push(0x31); // 444585: push 0x31
        R.push(0x30); // 444587: push 0x30
        R.push(0x6d); // 444589: push 0x6d
        R.push(0x63); // 44458b: push 0x63
        R.push((R.esi >>> 0)); // 44458d: push esi
        R.ecx = (((R.esp + 0x40c) | 0)) | 0; // 44458e: lea ecx, [esp + 0x40c]
        R.push(0x987e00); // 444595: push 0x987e00
        R.push((R.ecx >>> 0)); // 44459a: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 44459b: call 0x944c9f
        R.edx = (((R.esp + 0x618) | 0)) | 0; // 4445a0: lea edx, [esp + 0x618]
        R.push((R.ebx >>> 0)); // 4445a7: push ebx
        R.eax = (((R.esp + 0x418) | 0)) | 0; // 4445a8: lea eax, [esp + 0x418]
        R.push((R.edx >>> 0)); // 4445af: push edx
        R.push((R.eax >>> 0)); // 4445b0: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 4445b1: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 4445b6: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4445b9: test eax, eax
        if (R.zf) { pc = 0x44462c; continue; } // 4445bb: je 0x44462c
        pc = 0x4445bd; continue;
      case 0x4445bd:
        R.ecx = (((R.esp + 0x5e4) | 0)) | 0; // 4445bd: lea ecx, [esp + 0x5e4]
        R.push((R.ecx >>> 0)); // 4445c4: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 4445c5: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4445ca: add esp, 4
        pc = 0x4445cd; continue;
      case 0x4445cd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4445cd: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4445d1: add al, 4
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4445d3: movsx edx, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4445d6: mov byte ptr [esp + 0x13], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4445da: mov al, byte ptr [esp + edx + 0x18]
        R.esi = (((R.esp + R.edx + 0x18) | 0)) | 0; // 4445de: lea esi, [esp + edx + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 4445e2: cmp al, bl
        if (!R.zf) { pc = 0x444571; continue; } // 4445e4: jne 0x444571
        pc = 0x4445e6; continue;
      case 0x4445e6:
        R.eax = (((R.esp + 0xe0) | 0)) | 0; // 4445e6: lea eax, [esp + 0xe0]
        R.push(0x987df4); // 4445ed: push 0x987df4
        R.push((R.eax >>> 0)); // 4445f2: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4445f3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4445f8: add esp, 8
        R.ecx = (((R.esp + 0x1e0) | 0)) | 0; // 4445fb: lea ecx, [esp + 0x1e0]
        R.push(0x987dc4); // 444602: push 0x987dc4
        R.push((R.ecx >>> 0)); // 444607: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 444608: call 0x66f4e0
        R.edx = (((R.esp + 0x1e8) | 0)) | 0; // 44460d: lea edx, [esp + 0x1e8]
        R.push(0x1); // 444614: push 1
        R.eax = (((R.esp + 0xec) | 0)) | 0; // 444616: lea eax, [esp + 0xec]
        R.push((R.edx >>> 0)); // 44461d: push edx
        R.push((R.eax >>> 0)); // 44461e: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 44461f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 444624: add esp, 0x14
        pc = 0x444549; continue; // 444627: jmp 0x444549
      case 0x44462c:
        R.push(0x8); // 44462c: push 8
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 44462e: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 444633: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 444635: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 444638: mov dword ptr [esp + 0x14], esi
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 44463c: cmp esi, ebx
        R.m.w32(((R.esp + 0x700) | 0) >>> 0, (R.ebx >>> 0)); // 44463e: mov dword ptr [esp + 0x700], ebx
        if (R.zf) { pc = 0x444668; continue; } // 444645: je 0x444668
        pc = 0x444647; continue;
      case 0x444647:
        R.push(0x38d); // 444647: push 0x38d
        R.push(0x98b6d0); // 44464c: push 0x98b6d0
        R.push(0x987da0); // 444651: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 444656: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 44465b: add esp, 8
        R.ecx = ((R.esi >>> 0)) | 0; // 44465e: mov ecx, esi
        R.push((R.eax >>> 0)); // 444660: push eax
        R.call(0x58e280, { n: 2, thisEcx: true, calleeClean: true }); // 444661: call 0x58e280
        pc = 0x44466a; continue; // 444666: jmp 0x44466a
      case 0x444668:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 444668: xor eax, eax
        pc = 0x44466a; continue;
      case 0x44466a:
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 44466a: or esi, 0xffffffff
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 44466d: cmp eax, ebx
        R.m.w32(((R.esp + 0x700) | 0) >>> 0, (R.esi >>> 0)); // 44466f: mov dword ptr [esp + 0x700], esi
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 444676: mov dword ptr [edi], eax
        if (!R.zf) { pc = 0x4446e9; continue; } // 444678: jne 0x4446e9
        pc = 0x44467a; continue;
      case 0x44467a:
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 44467a: lea ecx, [esp + 0xe0]
        R.edx = (((R.esp + 0x1e0) | 0)) | 0; // 444681: lea edx, [esp + 0x1e0]
        R.push((R.ecx >>> 0)); // 444688: push ecx
        R.push((R.edx >>> 0)); // 444689: push edx
        R.push((R.ebx >>> 0)); // 44468a: push ebx
        R.push((R.ebx >>> 0)); // 44468b: push ebx
        R.push(0x98b6a0); // 44468c: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 444691: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 444696: add esp, 0x14
        R.eax = (((R.esp + 0xe0) | 0)) | 0; // 444699: lea eax, [esp + 0xe0]
        R.ecx = (((R.esp + 0x1e0) | 0)) | 0; // 4446a0: lea ecx, [esp + 0x1e0]
        R.push(0x50); // 4446a7: push 0x50
        R.push((R.eax >>> 0)); // 4446a9: push eax
        R.push((R.ecx >>> 0)); // 4446aa: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4446ab: call 0x90d130
        R.push((R.eax >>> 0)); // 4446b0: push eax
        R.push(0x9870e8); // 4446b1: push 0x9870e8
        R.push(0xae24d0); // 4446b6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4446bb: call 0x944c9f
        R.push((R.ebx >>> 0)); // 4446c0: push ebx
        R.push(0xae24d0); // 4446c1: push 0xae24d0
        R.push(0x9870e0); // 4446c6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4446cb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4446d0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 4446d3: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 4446d9: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 4446de: call 0x5a8f60
        R.push((R.esi >>> 0)); // 4446e3: push esi
        throw new Error('C++-undtagelse (0x945934)'); // 4446e4: call 0x945934
        pc = 0x4446e9; continue;
      case 0x4446e9:
        R.eax = (R.m.u32(((R.esp + 0x708) | 0) >>> 0)) | 0; // 4446e9: mov eax, dword ptr [esp + 0x708]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4446f0: cmp eax, ebx
        if (R.zf) { pc = 0x444704; continue; } // 4446f2: je 0x444704
        pc = 0x4446f4; continue;
      case 0x4446f4:
        R.push((R.eax >>> 0)); // 4446f4: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4446f5: mov ecx, edi
        R.call(0x4515a0, { n: 1, thisEcx: true, calleeClean: true }); // 4446f7: call 0x4515a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4446fc: test eax, eax
        if (!R.zf) { pc = 0x444878; continue; } // 4446fe: jne 0x444878
        pc = 0x444704; continue;
      case 0x444704:
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 444704: mov dword ptr [edi + 8], ebx
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 444707: mov dword ptr [edi + 0xc], ebx
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 44470a: mov dword ptr [edi + 4], ebx
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 44470d: mov dword ptr [edi + 0x14], ebx
        R.m.w32(((R.edi + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 444710: mov dword ptr [edi + 0x18], ebx
        R.m.w32(((R.edi + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 444713: mov dword ptr [edi + 0x10], ebx
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 444716: mov edx, dword ptr [0xae235c]
        R.eax = ((R.edx >>> 0)) | 0; // 44471c: mov eax, edx
        R.m.w32(((R.edi + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 44471e: mov dword ptr [edi + 0x20], edx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 444721: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 444724: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 444727: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 444729: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 44472b: shl ecx, 1
        R.push((R.ecx >>> 0)); // 44472d: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 44472e: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 444733: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 444736: cmp eax, ebx
        R.m.w32(((R.edi + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 444738: mov dword ptr [edi + 0x1c], eax
        if (!R.zf) { pc = 0x4447ac; continue; } // 44473b: jne 0x4447ac
        pc = 0x44473d; continue;
      case 0x44473d:
        R.edx = (((R.esp + 0x4e4) | 0)) | 0; // 44473d: lea edx, [esp + 0x4e4]
        R.eax = (((R.esp + 0x2e0) | 0)) | 0; // 444744: lea eax, [esp + 0x2e0]
        R.push((R.edx >>> 0)); // 44474b: push edx
        R.push((R.eax >>> 0)); // 44474c: push eax
        R.push((R.ebx >>> 0)); // 44474d: push ebx
        R.push((R.ebx >>> 0)); // 44474e: push ebx
        R.push(0x98b6a0); // 44474f: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 444754: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 444759: add esp, 0x14
        R.ecx = (((R.esp + 0x4e4) | 0)) | 0; // 44475c: lea ecx, [esp + 0x4e4]
        R.edx = (((R.esp + 0x2e0) | 0)) | 0; // 444763: lea edx, [esp + 0x2e0]
        R.push(0x77); // 44476a: push 0x77
        R.push((R.ecx >>> 0)); // 44476c: push ecx
        R.push((R.edx >>> 0)); // 44476d: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 44476e: call 0x90d130
        R.push((R.eax >>> 0)); // 444773: push eax
        R.push(0x9870e8); // 444774: push 0x9870e8
        R.push(0xae24d0); // 444779: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 44477e: call 0x944c9f
        R.push((R.ebx >>> 0)); // 444783: push ebx
        R.push(0xae24d0); // 444784: push 0xae24d0
        R.push(0x9870e0); // 444789: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 44478e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 444793: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 444796: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 44479c: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 4447a1: call 0x5a8f60
        R.push((R.esi >>> 0)); // 4447a6: push esi
        throw new Error('C++-undtagelse (0x945934)'); // 4447a7: call 0x945934
        pc = 0x4447ac; continue;
      case 0x4447ac:
        R.eax = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 4447ac: mov eax, dword ptr [edi + 0x20]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4447af: xor ecx, ecx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4447b1: cmp eax, ebx
        R.m.w32(((R.edi + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 4447b3: mov dword ptr [edi + 0x28], ebx
        R.m.w32(((R.edi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 4447b6: mov dword ptr [edi + 0x2c], ebx
        R.m.w32(((R.edi + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 4447b9: mov dword ptr [edi + 0x24], ebx
        if (R.cLE) { pc = 0x4447f7; continue; } // 4447bc: jle 0x4447f7
        pc = 0x4447be; continue;
      case 0x4447be:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4447be: xor edx, edx
        pc = 0x4447c0; continue;
      case 0x4447c0:
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 4447c0: mov eax, dword ptr [edi + 0x1c]
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.esi >>> 0)); // 4447c3: mov dword ptr [eax + edx], esi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4447c6: add eax, edx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4447c8: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x6a, 32)) | 0; // 4447c9: add edx, 0x6a
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 4447cc: mov dword ptr [eax + 4], esi
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 4447cf: mov dword ptr [eax + 8], esi
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 4447d2: mov dword ptr [eax + 0xc], esi
        R.m.w8(((R.eax + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4447d5: mov byte ptr [eax + 0x10], bl
        R.m.w8(((R.eax + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4447d8: mov byte ptr [eax + 0x11], bl
        R.m.w16(((R.eax + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 4447db: mov word ptr [eax + 0x12], bx
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 4447df: mov dword ptr [eax + 0x14], ebx
        R.m.w32(((R.eax + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 4447e2: mov dword ptr [eax + 0x18], ebx
        R.m.w32(((R.eax + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 4447e5: mov dword ptr [eax + 0x2c], ebx
        R.m.w32(((R.eax + 0x40) | 0) >>> 0, (R.ebx >>> 0)); // 4447e8: mov dword ptr [eax + 0x40], ebx
        R.m.w32(((R.eax + 0x54) | 0) >>> 0, (R.ebx >>> 0)); // 4447eb: mov dword ptr [eax + 0x54], ebx
        R.m.w16(((R.eax + 0x68) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 4447ee: mov word ptr [eax + 0x68], bx
        R.sub((R.ecx >>> 0), R.m.u32(((R.edi + 0x20) | 0) >>> 0), 32); // 4447f2: cmp ecx, dword ptr [edi + 0x20]
        if (R.cL) { pc = 0x4447c0; continue; } // 4447f5: jl 0x4447c0
        pc = 0x4447f7; continue;
      case 0x4447f7:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4447f7: mov eax, dword ptr [0xae2364]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 4447fc: mov dword ptr [esp + 0x14], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 444800: cmp eax, ebx
        if (R.cLE) { pc = 0x444878; continue; } // 444802: jle 0x444878
        pc = 0x444804; continue;
      case 0x444804:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 444804: xor ebp, ebp
        pc = 0x444806; continue;
      case 0x444806:
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 444806: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.ebp) | 0)) | 0; // 44480b: lea esi, [eax + ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44480e: mov al, byte ptr [eax + ebp + 0x22]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 444812: cmp al, bl
        if (R.zf) { pc = 0x444862; continue; } // 444814: je 0x444862
        pc = 0x444816; continue;
      case 0x444816:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 444816: mov eax, dword ptr [esi + 0x1a]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 444819: cmp eax, ebx
        if (R.zf) { pc = 0x444862; continue; } // 44481b: je 0x444862
        pc = 0x44481d; continue;
      case 0x44481d:
        R.push(0x1); // 44481d: push 1
        R.push((R.eax >>> 0)); // 44481f: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 444820: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 444825: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 444828: mov ecx, edi
        R.push((R.eax >>> 0)); // 44482a: push eax
        R.call(0x452710, { n: 2, thisEcx: true, calleeClean: true }); // 44482b: call 0x452710
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2f9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 444830: mov cx, word ptr [eax + 0x2f9]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 444837: cmp cx, -1
        if (R.zf) { pc = 0x444847; continue; } // 44483b: je 0x444847
        pc = 0x44483d; continue;
      case 0x44483d:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44483d: movzx dx, byte ptr [esi + 0x22]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 444842: cmp dx, cx
        if (R.cLE) { pc = 0x444862; continue; } // 444845: jle 0x444862
        pc = 0x444847; continue;
      case 0x444847:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 444847: movzx cx, byte ptr [esi + 0x22]
        R.m.w16(((R.eax + 0x2f9) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 44484c: mov word ptr [eax + 0x2f9], cx
        R.eax = (R.add((R.eax >>> 0), 0x2fb, 32)) | 0; // 444853: add eax, 0x2fb
        R.push((R.eax >>> 0)); // 444858: push eax
        R.push((R.esi >>> 0)); // 444859: push esi
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 44485a: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 44485f: add esp, 8
        pc = 0x444862; continue;
      case 0x444862:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 444862: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 444866: mov ecx, dword ptr [0xae2364]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 44486c: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 44486d: add ebp, 0x6e
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 444870: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 444872: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x444806; continue; } // 444876: jl 0x444806
        pc = 0x444878; continue;
      case 0x444878:
        R.ecx = (R.m.u32(((R.esp + 0x6f8) | 0) >>> 0)) | 0; // 444878: mov ecx, dword ptr [esp + 0x6f8]
        R.eax = ((R.edi >>> 0)) | 0; // 44487f: mov eax, edi
        R.edi = (R.pop()) | 0; // 444881: pop edi
        R.esi = (R.pop()) | 0; // 444882: pop esi
        R.ebp = (R.pop()) | 0; // 444883: pop ebp
        R.ebx = (R.pop()) | 0; // 444884: pop ebx
        /* fs */ // 444885: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x6f4, 32)) | 0; // 44488c: add esp, 0x6f4
        return R.ret(1); // 444892: ret 4
      default: throw new Error(`f_444520: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
