// 0x716630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6bb950=2tc, 6cfc60=7tc, 6d6f70=7tc, 6f46b0=2tc, 7164b0=2tc, 716630=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_716c78_1u = [0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x51, 0x56, 0x8b, 0xf1, 0x57, 0x6a, 0x0, 0x8a, 0x4e, 0x27, 0x8a, 0x56, 0x2e, 0x8b, 0x86, 0x9e, 0x1, 0x0, 0x0, 0x6a, 0xff, 0x6a, 0xff, 0x51, 0x52, 0xc6, 0x44, 0x24, 0x1f, 0x0, 0x8b, 0x88, 0x7a, 0x8f, 0x0, 0x0, 0x50, 0x68, 0xdd, 0x20, 0x0, 0x0, 0xe8, 0xb1, 0x2, 0xfc, 0xff, 0x8b, 0x8e, 0x9e, 0x1, 0x0, 0x0, 0x6a, 0x0, 0x8d, 0x44, 0x24, 0xf, 0x6a, 0x6, 0x50, 0x56, 0xe8, 0x6c, 0x90, 0xfb, 0xff, 0x8a, 0x4c, 0x24, 0xb, 0xf, 0xbe, 0xc1, 0x83, 0xc0, 0xfe, 0x83, 0xf8, 0x7, 0xf, 0x87, 0xeb, 0x0, 0x0, 0x0, 0xff, 0x24, 0x85, 0xf0, 0x6d, 0x71, 0x0, 0xbf, 0xf7, 0x1f, 0x0, 0x0, 0xeb, 0x13, 0xbf, 0xf9, 0x1f, 0x0, 0x0, 0xeb, 0xc, 0xbf, 0xf8, 0x1f, 0x0, 0x0, 0xeb, 0x5, 0xbf, 0xa, 0x21, 0x0, 0x0, 0x6a, 0x8, 0xe8, 0xb1, 0x62, 0x1f, 0x0, 0x83, 0xc4, 0x4, 0x85, 0xc0, 0xf, 0x84, 0x93, 0x0, 0x0, 0x0, 0x6a, 0x3, 0xe8, 0x9f, 0x62, 0x1f, 0x0, 0x83, 0xc4, 0x4, 0x85, 0xc0, 0x74, 0x60, 0x8b, 0x86, 0x9e, 0x1, 0x0, 0x0, 0x8a, 0x4e, 0x27, 0x84, 0xc9, 0x8b, 0x90, 0x92, 0x47, 0x0, 0x0, 0x75, 0x5, 0x8b, 0x52, 0x20, 0xeb, 0x3, 0x8b, 0x52, 0x1c, 0x53, 0x8b, 0x5a, 0x53, 0x85, 0xdb, 0x5b, 0x74, 0x3c, 0x84, 0xc9, 0x75, 0xb, 0x8b, 0x88, 0x92, 0x47, 0x0, 0x0, 0x8b, 0x49, 0x20, 0xeb, 0x9, 0x8b, 0x90, 0x92, 0x47, 0x0, 0x0, 0x8b, 0x4a, 0x1c, 0x8b, 0x49, 0x53, 0x80, 0x79, 0x77, 0x8, 0x75, 0x1b, 0x8b, 0x88, 0x7a, 0x8f, 0x0, 0x0, 0x6a, 0x0, 0x6a, 0xff, 0x6a];

export function f_716630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x716630;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x716630:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 716630: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 716633: push ebx
        R.push((R.ebp >>> 0)); // 716634: push ebp
        R.push((R.esi >>> 0)); // 716635: push esi
        R.push((R.edi >>> 0)); // 716636: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 716637: mov edi, ecx
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 716639: or ebp, 0xffffffff
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 71663c: mov byte ptr [esp + 0x12], 0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 716641: mov dword ptr [esp + 0x1c], 0
        R.eax = (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 716649: movsx eax, byte ptr [edi + 0x102]
        R.ecx = (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 716650: movsx ecx, byte ptr [edi + 0x103]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 716657: lea eax, [eax + eax*2]
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 71665a: lea eax, [ecx + eax*4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 71665d: xor cl, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 71665f: mov byte ptr [esp + 0x10], cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 716663: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 716666: lea edx, [eax + eax*8]
        R.eax = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716669: mov eax, dword ptr [edi + 0x19e]
        R.ebx = (((R.eax + R.edx * 2 + 0x215e) | 0)) | 0; // 71666f: lea ebx, [eax + edx*2 + 0x215e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716676: mov al, byte ptr [edi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 716679: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 71667b: sete dl
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71667e: movsx eax, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebx + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716681: mov dl, byte ptr [eax + ebx + 0x58]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 716685: test dl, dl
        if (R.cLE) { pc = 0x716c62; continue; } // 716687: jle 0x716c62
        pc = 0x71668d; continue;
      case 0x71668d:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 71668d: cmp bp, -1
        if (!R.zf) { pc = 0x7169fe; continue; } // 716691: jne 0x7169fe
        pc = 0x716697; continue;
      case 0x716697:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 716697: lea edx, [eax + eax*4]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71669a: movsx ecx, cl
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 71669d: lea eax, [eax + edx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7166a0: add eax, ecx
        R.esi = (R.m.u32(((R.ebx + R.eax * 4) | 0) >>> 0)) | 0; // 7166a2: mov esi, dword ptr [ebx + eax*4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7166a5: test esi, esi
        if (R.zf) { pc = 0x7169df; continue; } // 7166a7: je 0x7169df
        pc = 0x7166ad; continue;
      case 0x7166ad:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7166ad: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7166b0: test eax, eax
        if (R.zf) { pc = 0x7169df; continue; } // 7166b2: je 0x7169df
        pc = 0x7166b8; continue;
      case 0x7166b8:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 7166b8: mov eax, dword ptr [esi + 0x6d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7166bb: test eax, eax
        if (R.zf) { pc = 0x7169df; continue; } // 7166bd: je 0x7169df
        pc = 0x7166c3; continue;
      case 0x7166c3:
        R.push((R.esi >>> 0)); // 7166c3: push esi
        R.push(0x4); // 7166c4: push 4
        R.ecx = ((R.edi >>> 0)) | 0; // 7166c6: mov ecx, edi
        R.call(0x7164b0, { n: 2, thisEcx: true, calleeClean: true }); // 7166c8: call 0x7164b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7166cd: test al, al
        if (R.zf) { pc = 0x71676a; continue; } // 7166cf: je 0x71676a
        pc = 0x7166d5; continue;
      case 0x7166d5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7166d5: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 7166d8: mov ecx, dword ptr [edi + 0x19e]
        R.push(0x40100000); // 7166de: push 0x40100000
        R.push((R.edx >>> 0)); // 7166e3: push edx
        R.ebp = (0x20e3) | 0; // 7166e4: mov ebp, 0x20e3
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x31); // 7166e9: mov byte ptr [esp + 0x20], 0x31
        R.call(0x6bb950, { n: 2, thisEcx: true, calleeClean: true }); // 7166ee: call 0x6bb950
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7166f3: mov eax, dword ptr [esi + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 7166f6: movsx ecx, byte ptr [eax + 0x5d]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7166fa: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7166fe: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.16; // 716702: fmul qword ptr [0x96d330]
        R.st[0] = 4.0 - R.st[0]; // 716708: fsubr qword ptr [0x968938]
        R.st[0] = R.st[0] * R.f32(((R.esi + 0x1a2) | 0)); // 71670e: fmul dword ptr [esi + 0x1a2]
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 716714: fst dword ptr [esi + 0x1a2]
        R.edx = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 71671a: movsx edx, byte ptr [eax + 0x5d]
        R.eax = (0x19) | 0; // 71671e: mov eax, 0x19
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 716723: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 716725: shl eax, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 716727: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 71672b: fild dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 71672f: fstp dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); // 716733: fcom dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 716737: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 716739: test ah, 0x41
        if (R.zf) { pc = 0x716744; continue; } // 71673c: je 0x716744
        pc = 0x71673e; continue;
      case 0x71673e:
        R.fpop(); // 71673e: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 716740: fld dword ptr [esp + 0x14]
        pc = 0x716744; continue;
      case 0x716744:
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 716744: fst dword ptr [esi + 0x1a2]
        R.fcom(R.st[0], 100.0); R.fpop(); // 71674a: fcomp qword ptr [0x9688a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 716750: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 716752: test ah, 0x41
        if (!R.zf) { pc = 0x716761; continue; } // 716755: jne 0x716761
        pc = 0x716757; continue;
      case 0x716757:
        R.m.w32(((R.esi + 0x1a2) | 0) >>> 0, 0x42c80000); // 716757: mov dword ptr [esi + 0x1a2], 0x42c80000
        pc = 0x716761; continue;
      case 0x716761:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 716761: mov dword ptr [esp + 0x1c], esi
        pc = 0x7169df; continue; // 716765: jmp 0x7169df
      case 0x71676a:
        R.push((R.esi >>> 0)); // 71676a: push esi
        R.push(0x3); // 71676b: push 3
        R.ecx = ((R.edi >>> 0)) | 0; // 71676d: mov ecx, edi
        R.call(0x7164b0, { n: 2, thisEcx: true, calleeClean: true }); // 71676f: call 0x7164b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 716774: test al, al
        if (R.zf) { pc = 0x71690d; continue; } // 716776: je 0x71690d
        pc = 0x71677c; continue;
      case 0x71677c:
        R.ecx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 71677c: mov ecx, dword ptr [edi + 0x69]
        R.edx = (R.m.u32(((R.ecx + 0x1a) | 0) >>> 0)) | 0; // 71677f: mov edx, dword ptr [ecx + 0x1a]
        R.ecx = (0x3e8) | 0; // 716782: mov ecx, 0x3e8
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716787: mov al, byte ptr [edx + 0x77]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x8, 8)) & 0xff) << 0)) | 0; // 71678a: sub al, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 71678c: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 71678e: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0x2bc, 32)) | 0; // 716790: and eax, 0x2bc
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 716795: sub ecx, eax
        R.push((R.ecx >>> 0)); // 716797: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 716798: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71679d: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 7167a0: cmp eax, 0xa
        if (!R.cL) { pc = 0x716842; continue; } // 7167a3: jge 0x716842
        pc = 0x7167a9; continue;
      case 0x7167a9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7167a9: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 7167ac: mov ecx, dword ptr [edi + 0x19e]
        R.push(0x40200000); // 7167b2: push 0x40200000
        R.push((R.edx >>> 0)); // 7167b7: push edx
        R.ebp = (0x2108) | 0; // 7167b8: mov ebp, 0x2108
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x61); // 7167bd: mov byte ptr [esp + 0x20], 0x61
        R.call(0x6bb950, { n: 2, thisEcx: true, calleeClean: true }); // 7167c2: call 0x6bb950
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7167c7: mov eax, dword ptr [esi + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 7167ca: movsx ecx, byte ptr [eax + 0x5d]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7167ce: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7167d2: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.16; // 7167d6: fmul qword ptr [0x96d330]
        R.st[0] = 4.0 - R.st[0]; // 7167dc: fsubr qword ptr [0x968938]
        R.st[0] = R.st[0] * R.f32(((R.esi + 0x1a2) | 0)); // 7167e2: fmul dword ptr [esi + 0x1a2]
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 7167e8: fst dword ptr [esi + 0x1a2]
        R.edx = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 7167ee: movsx edx, byte ptr [eax + 0x5d]
        R.eax = (0x19) | 0; // 7167f2: mov eax, 0x19
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7167f7: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 7167f9: shl eax, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7167fb: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7167ff: fild dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 716803: fstp dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); // 716807: fcom dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 71680b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 71680d: test ah, 0x41
        if (R.zf) { pc = 0x716818; continue; } // 716810: je 0x716818
        pc = 0x716812; continue;
      case 0x716812:
        R.fpop(); // 716812: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 716814: fld dword ptr [esp + 0x14]
        pc = 0x716818; continue;
      case 0x716818:
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 716818: fst dword ptr [esi + 0x1a2]
        R.fcom(R.st[0], 100.0); R.fpop(); // 71681e: fcomp qword ptr [0x9688a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 716824: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 716826: test ah, 0x41
        if (!R.zf) { pc = 0x716904; continue; } // 716829: jne 0x716904
        pc = 0x71682f; continue;
      case 0x71682f:
        R.m.w32(((R.esi + 0x1a2) | 0) >>> 0, 0x42c80000); // 71682f: mov dword ptr [esi + 0x1a2], 0x42c80000
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 716839: mov dword ptr [esp + 0x1c], esi
        pc = 0x7169df; continue; // 71683d: jmp 0x7169df
      case 0x716842:
        R.push(0xa); // 716842: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 716844: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 716849: add esp, 4
        R.sub((R.eax >>> 0), 0x8, 32); // 71684c: cmp eax, 8
        if (!R.cBE) { pc = 0x716878; continue; } // 71684f: ja 0x716878
        pc = 0x716851; continue;
      case 0x716851:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 716851: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_716c78_1u, 0x716c78, 1, ((R.eax + 0x716c78) | 0))) & 0xff) << 0)) | 0; // 716853: mov cl, byte ptr [eax + 0x716c78]
        pc = [0x716860, 0x71686c][R.ecx >>> 0]; continue; // 716859: jmp dword ptr [ecx*4 + 0x716c70]
      case 0x716860:
        R.ebp = (0x20e4) | 0; // 716860: mov ebp, 0x20e4
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x32); // 716865: mov byte ptr [esp + 0x18], 0x32
        pc = 0x716882; continue; // 71686a: jmp 0x716882
      case 0x71686c:
        R.ebp = (0x20e1) | 0; // 71686c: mov ebp, 0x20e1
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x30); // 716871: mov byte ptr [esp + 0x18], 0x30
        pc = 0x716882; continue; // 716876: jmp 0x716882
      case 0x716878:
        R.ebp = (0x20e5) | 0; // 716878: mov ebp, 0x20e5
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x2f); // 71687d: mov byte ptr [esp + 0x18], 0x2f
        pc = 0x716882; continue;
      case 0x716882:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716882: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716885: mov ecx, dword ptr [edi + 0x19e]
        R.push(0x40000000); // 71688b: push 0x40000000
        R.push((R.edx >>> 0)); // 716890: push edx
        R.call(0x6bb950, { n: 2, thisEcx: true, calleeClean: true }); // 716891: call 0x6bb950
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 716896: mov eax, dword ptr [esi + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 716899: movsx ecx, byte ptr [eax + 0x5d]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 71689d: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7168a1: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.16; // 7168a5: fmul qword ptr [0x96d330]
        R.st[0] = 4.0 - R.st[0]; // 7168ab: fsubr qword ptr [0x968938]
        R.st[0] = R.st[0] * R.f32(((R.esi + 0x1a2) | 0)); // 7168b1: fmul dword ptr [esi + 0x1a2]
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 7168b7: fst dword ptr [esi + 0x1a2]
        R.edx = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 7168bd: movsx edx, byte ptr [eax + 0x5d]
        R.eax = (0x19) | 0; // 7168c1: mov eax, 0x19
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7168c6: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 7168c8: shl eax, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7168ca: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7168ce: fild dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 7168d2: fstp dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); // 7168d6: fcom dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7168da: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7168dc: test ah, 0x41
        if (R.zf) { pc = 0x7168e7; continue; } // 7168df: je 0x7168e7
        pc = 0x7168e1; continue;
      case 0x7168e1:
        R.fpop(); // 7168e1: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 7168e3: fld dword ptr [esp + 0x14]
        pc = 0x7168e7; continue;
      case 0x7168e7:
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 7168e7: fst dword ptr [esi + 0x1a2]
        R.fcom(R.st[0], 100.0); R.fpop(); // 7168ed: fcomp qword ptr [0x9688a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7168f3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7168f5: test ah, 0x41
        if (!R.zf) { pc = 0x716904; continue; } // 7168f8: jne 0x716904
        pc = 0x7168fa; continue;
      case 0x7168fa:
        R.m.w32(((R.esi + 0x1a2) | 0) >>> 0, 0x42c80000); // 7168fa: mov dword ptr [esi + 0x1a2], 0x42c80000
        pc = 0x716904; continue;
      case 0x716904:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 716904: mov dword ptr [esp + 0x1c], esi
        pc = 0x7169df; continue; // 716908: jmp 0x7169df
      case 0x71690d:
        R.push((R.esi >>> 0)); // 71690d: push esi
        R.push(0x2); // 71690e: push 2
        R.ecx = ((R.edi >>> 0)) | 0; // 716910: mov ecx, edi
        R.call(0x7164b0, { n: 2, thisEcx: true, calleeClean: true }); // 716912: call 0x7164b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 716917: test al, al
        if (R.zf) { pc = 0x7169df; continue; } // 716919: je 0x7169df
        pc = 0x71691f; continue;
      case 0x71691f:
        R.push(0x2); // 71691f: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 716921: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 716926: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 716929: test eax, eax
        if (R.zf) { pc = 0x716939; continue; } // 71692b: je 0x716939
        pc = 0x71692d; continue;
      case 0x71692d:
        R.ebp = (0x20e2) | 0; // 71692d: mov ebp, 0x20e2
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x60); // 716932: mov byte ptr [esp + 0x18], 0x60
        pc = 0x716959; continue; // 716937: jmp 0x716959
      case 0x716939:
        R.sub(R.m.u16(((R.edi + 0x198) | 0) >>> 0), 0x5f, 16); // 716939: cmp word ptr [edi + 0x198], 0x5f
        if (!R.zf) { pc = 0x71694f; continue; } // 716941: jne 0x71694f
        pc = 0x716943; continue;
      case 0x716943:
        R.ebp = (0x20e2) | 0; // 716943: mov ebp, 0x20e2
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x60); // 716948: mov byte ptr [esp + 0x18], 0x60
        pc = 0x716959; continue; // 71694d: jmp 0x716959
      case 0x71694f:
        R.ebp = (0x210b) | 0; // 71694f: mov ebp, 0x210b
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x5f); // 716954: mov byte ptr [esp + 0x18], 0x5f
        pc = 0x716959; continue;
      case 0x716959:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716959: mov cl, byte ptr [esi + 0x27]
        R.push(0x3f933333); // 71695c: push 0x3f933333
        R.push((R.ecx >>> 0)); // 716961: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716962: mov ecx, dword ptr [edi + 0x19e]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 716968: mov dword ptr [esp + 0x24], esi
        R.call(0x6bb950, { n: 2, thisEcx: true, calleeClean: true }); // 71696c: call 0x6bb950
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 716971: mov eax, dword ptr [esi + 0x69]
        R.ecx = (0x19) | 0; // 716974: mov ecx, 0x19
        R.edx = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 716979: movsx edx, byte ptr [eax + 0x5d]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 71697d: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 716981: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.1; // 716985: fmul qword ptr [0x967880]
        R.st[0] = 3.1 - R.st[0]; // 71698b: fsubr qword ptr [0x96d3e8]
        R.st[0] = R.st[0] * R.f32(((R.esi + 0x1a2) | 0)); // 716991: fmul dword ptr [esi + 0x1a2]
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 716997: fst dword ptr [esi + 0x1a2]
        R.eax = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 71699d: movsx eax, byte ptr [eax + 0x5d]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7169a1: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 7169a3: shl ecx, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7169a5: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7169a9: fild dword ptr [esp + 0x14]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 7169ad: fstp dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); // 7169b1: fcom dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7169b5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7169b7: test ah, 0x41
        if (R.zf) { pc = 0x7169c2; continue; } // 7169ba: je 0x7169c2
        pc = 0x7169bc; continue;
      case 0x7169bc:
        R.fpop(); // 7169bc: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 7169be: fld dword ptr [esp + 0x14]
        pc = 0x7169c2; continue;
      case 0x7169c2:
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 7169c2: fst dword ptr [esi + 0x1a2]
        R.fcom(R.st[0], 100.0); R.fpop(); // 7169c8: fcomp qword ptr [0x9688a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7169ce: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7169d0: test ah, 0x41
        if (!R.zf) { pc = 0x7169df; continue; } // 7169d3: jne 0x7169df
        pc = 0x7169d5; continue;
      case 0x7169d5:
        R.m.w32(((R.esi + 0x1a2) | 0) >>> 0, 0x42c80000); // 7169d5: mov dword ptr [esi + 0x1a2], 0x42c80000
        pc = 0x7169df; continue;
      case 0x7169df:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7169df: mov cl, byte ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7169e3: mov al, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7169e6: inc cl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7169e8: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7169ea: sete dl
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7169ed: movsx eax, dl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7169f0: mov byte ptr [esp + 0x10], cl
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + R.ebx + 0x58) | 0) >>> 0), 8); // 7169f4: cmp cl, byte ptr [eax + ebx + 0x58]
        if (R.cL) { pc = 0x71668d; continue; } // 7169f8: jl 0x71668d
        pc = 0x7169fe; continue;
      case 0x7169fe:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7169fe: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 716a02: test eax, eax
        if (R.zf) { pc = 0x716c62; continue; } // 716a04: je 0x716c62
        pc = 0x716a0a; continue;
      case 0x716a0a:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 716a0a: movsx ax, byte ptr [esp + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716a10: mov bl, byte ptr [esp + 0x24]
        R.m.w16(((R.edi + 0x198) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 716a14: mov word ptr [edi + 0x198], ax
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 716a1b: cmp bl, 1
        if (R.cLE) { pc = 0x716a70; continue; } // 716a1e: jle 0x716a70
        pc = 0x716a20; continue;
      case 0x716a20:
        R.push(0x5); // 716a20: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 716a22: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 716a27: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 716a2a: test eax, eax
        if (R.zf) { pc = 0x716a70; continue; } // 716a2c: je 0x716a70
        pc = 0x716a2e; continue;
      case 0x716a2e:
        R.esi = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716a2e: mov esi, dword ptr [edi + 0x19e]
        R.push(0x3); // 716a34: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 716a36: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x1a3) | 0) >>> 0)) << 24 >> 24)) | 0; // 716a3b: movsx ecx, byte ptr [esi + 0x1a3]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 716a42: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 716a45: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 716a48: cmp ecx, eax
        if (R.cL) { pc = 0x716a70; continue; } // 716a4a: jl 0x716a70
        pc = 0x716a4c; continue;
      case 0x716a4c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716a4c: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 716a4f: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 716a55: push 0
        R.push(0xffffffff); // 716a57: push -1
        R.push(0xffffffff); // 716a59: push -1
        R.push((R.edx >>> 0)); // 716a5b: push edx
        R.push(0xffffffff); // 716a5c: push -1
        R.push((R.esi >>> 0)); // 716a5e: push esi
        R.push(0x210c); // 716a5f: push 0x210c
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 716a64: call 0x6d6f70
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0xce); // 716a69: mov byte ptr [esp + 0x24], 0xce
        pc = 0x716a9d; continue; // 716a6e: jmp 0x716a9d
      case 0x716a70:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 716a70: test bl, bl
        if (R.cL) { pc = 0x716a9d; continue; } // 716a72: jl 0x716a9d
        pc = 0x716a74; continue;
      case 0x716a74:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 716a74: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716a78: mov eax, dword ptr [edi + 0x19e]
        R.push(0x0); // 716a7e: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716a80: mov dl, byte ptr [ecx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716a83: mov cl, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 716a86: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716a87: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 716a8a: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716a8b: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 716a8e: push edx
        R.push((R.ecx >>> 0)); // 716a8f: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 716a90: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 716a96: push eax
        R.push((R.ebp >>> 0)); // 716a97: push ebp
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 716a98: call 0x6d6f70
        pc = 0x716a9d; continue;
      case 0x716a9d:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 716a9d: xor ebx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x2); // 716a9f: mov dword ptr [esp + 0x14], 2
        pc = 0x716aa7; continue;
      case 0x716aa7:
        R.edx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716aa7: mov edx, dword ptr [edi + 0x19e]
        R.ebp = (0x14) | 0; // 716aad: mov ebp, 0x14
        R.esi = (((R.ebx + R.edx + 0x4796) | 0)) | 0; // 716ab2: lea esi, [ebx + edx + 0x4796]
        pc = 0x716ab9; continue;
      case 0x716ab9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716ab9: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 716abc: test al, al
        if (R.cL) { pc = 0x716af2; continue; } // 716abe: jl 0x716af2
        pc = 0x716ac0; continue;
      case 0x716ac0:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 716ac0: cmp al, 0xa
        if (!R.cLE) { pc = 0x716af2; continue; } // 716ac2: jg 0x716af2
        pc = 0x716ac4; continue;
      case 0x716ac4:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x2, 8); // 716ac4: cmp byte ptr [esi + 0x2b], 2
        if (!R.cL) { pc = 0x716af2; continue; } // 716ac8: jge 0x716af2
        pc = 0x716aca; continue;
      case 0x716aca:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 716aca: cmp esi, edi
        if (R.zf) { pc = 0x716af2; continue; } // 716acc: je 0x716af2
        pc = 0x716ace; continue;
      case 0x716ace:
        R.push(0x0); // 716ace: push 0
        R.push(0x1); // 716ad0: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 716ad2: mov ecx, esi
        R.call(0x7164b0, { n: 2, thisEcx: true, calleeClean: true }); // 716ad4: call 0x7164b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 716ad9: test al, al
        if (R.zf) { pc = 0x716af2; continue; } // 716adb: je 0x716af2
        pc = 0x716add; continue;
      case 0x716add:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716add: mov al, byte ptr [edi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716ae3: mov cl, byte ptr [edi + 0x102]
        R.push((R.eax >>> 0)); // 716ae9: push eax
        R.push((R.ecx >>> 0)); // 716aea: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 716aeb: mov ecx, esi
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 716aed: call 0x6f46b0
        pc = 0x716af2; continue;
      case 0x716af2:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 716af2: add esi, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 716af8: dec ebp
        if (!R.zf) { pc = 0x716ab9; continue; } // 716af9: jne 0x716ab9
        pc = 0x716afb; continue;
      case 0x716afb:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 716afb: mov eax, dword ptr [esp + 0x14]
        R.ebx = (R.add((R.ebx >>> 0), 0x22d8, 32)) | 0; // 716aff: add ebx, 0x22d8
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 716b05: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 716b06: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x716aa7; continue; } // 716b0a: jne 0x716aa7
        pc = 0x716b0c; continue;
      case 0x716b0c:
        R.edx = (((R.esp + 0x12) | 0)) | 0; // 716b0c: lea edx, [esp + 0x12]
        R.eax = (((R.esp + 0x11) | 0)) | 0; // 716b10: lea eax, [esp + 0x11]
        R.push((R.edx >>> 0)); // 716b14: push edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 716b15: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (((R.esp + 0x17) | 0)) | 0; // 716b19: lea ecx, [esp + 0x17]
        R.push((R.eax >>> 0)); // 716b1d: push eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 716b1e: mov eax, dword ptr [esp + 0x24]
        R.push((R.ecx >>> 0)); // 716b22: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716b23: mov ecx, dword ptr [edi + 0x19e]
        R.push(0xffffffff); // 716b29: push -1
        R.push((R.edx >>> 0)); // 716b2b: push edx
        R.push((R.eax >>> 0)); // 716b2c: push eax
        R.push((R.edi >>> 0)); // 716b2d: push edi
        R.call(0x6cfc60, { n: 7, thisEcx: true, calleeClean: true }); // 716b2e: call 0x6cfc60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 716b33: test al, al
        if (R.zf) { pc = 0x716c2b; continue; } // 716b35: je 0x716c2b
        pc = 0x716b3b; continue;
      case 0x716b3b:
        R.edx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716b3b: mov edx, dword ptr [edi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 716b41: or bl, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 716b44: xor cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x1a3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716b46: mov al, byte ptr [edx + 0x1a3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 716b4c: test al, al
        if (R.cLE) { pc = 0x716b93; continue; } // 716b4e: jle 0x716b93
        pc = 0x716b50; continue;
      case 0x716b50:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 716b50: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 716b53: add edx, eax
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 716b55: lea esi, [eax + eax*4]
        R.eax = (((R.edx + R.esi * 2) | 0)) | 0; // 716b58: lea eax, [edx + esi*2]
        R.edx = (R.m.u32(((R.edx + R.esi * 2 + 0xb1) | 0) >>> 0)) | 0; // 716b5b: mov edx, dword ptr [edx + esi*2 + 0xb1]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 716b62: cmp edx, edi
        if (!R.zf) { pc = 0x716b7a; continue; } // 716b64: jne 0x716b7a
        pc = 0x716b66; continue;
      case 0x716b66:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716b66: mov dl, byte ptr [esp + 0x11]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0xb9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716b6a: mov bl, byte ptr [eax + 0xb9]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 716b70: add bl, dl
        R.m.w8(((R.eax + 0xb9) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 716b72: mov byte ptr [eax + 0xb9], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 716b78: mov bl, cl
        pc = 0x716b7a; continue;
      case 0x716b7a:
        R.edx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716b7a: mov edx, dword ptr [edi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 716b80: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.edx + 0x1a3) | 0) >>> 0), 8); // 716b82: cmp cl, byte ptr [edx + 0x1a3]
        if (R.cL) { pc = 0x716b50; continue; } // 716b88: jl 0x716b50
        pc = 0x716b8a; continue;
      case 0x716b8a:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 716b8a: cmp bl, 0xff
        if (!R.zf) { pc = 0x716c2b; continue; } // 716b8d: jne 0x716c2b
        pc = 0x716b93; continue;
      case 0x716b93:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716b93: mov ecx, dword ptr [edi + 0x19e]
        R.eax = (((R.m.u8(((R.ecx + 0x1a3) | 0) >>> 0)) << 24 >> 24)) | 0; // 716b99: movsx eax, byte ptr [ecx + 0x1a3]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 716ba0: add ecx, eax
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 716ba2: lea edx, [eax + eax*4]
        R.m.w32(((R.ecx + R.edx * 2 + 0xb1) | 0) >>> 0, (R.edi >>> 0)); // 716ba5: mov dword ptr [ecx + edx*2 + 0xb1], edi
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716bac: mov ecx, dword ptr [edi + 0x19e]
        R.eax = (((R.m.u8(((R.ecx + 0x1a3) | 0) >>> 0)) << 24 >> 24)) | 0; // 716bb2: movsx eax, byte ptr [ecx + 0x1a3]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 716bb9: add ecx, eax
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 716bbb: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 716bbe: mov eax, dword ptr [esp + 0x1c]
        R.m.w32(((R.ecx + R.edx * 2 + 0xb5) | 0) >>> 0, (R.eax >>> 0)); // 716bc2: mov dword ptr [ecx + edx*2 + 0xb5], eax
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716bc9: mov ecx, dword ptr [edi + 0x19e]
        R.eax = (((R.m.u8(((R.ecx + 0x1a3) | 0) >>> 0)) << 24 >> 24)) | 0; // 716bcf: movsx eax, byte ptr [ecx + 0x1a3]
        R.eax = (R.add((R.eax >>> 0), 0x11, 32)) | 0; // 716bd6: add eax, 0x11
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 716bd9: add ecx, eax
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 716bdb: lea edx, [eax + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716bde: mov al, byte ptr [esp + 0x13]
        R.m.w8(((R.ecx + R.edx * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 716be2: mov byte ptr [ecx + edx*2], al
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716be5: mov ecx, dword ptr [edi + 0x19e]
        R.eax = (((R.m.u8(((R.ecx + 0x1a3) | 0) >>> 0)) << 24 >> 24)) | 0; // 716beb: movsx eax, byte ptr [ecx + 0x1a3]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 716bf2: add ecx, eax
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 716bf4: lea edx, [eax + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716bf7: mov al, byte ptr [esp + 0x18]
        R.m.w8(((R.ecx + R.edx * 2 + 0xba) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 716bfb: mov byte ptr [ecx + edx*2 + 0xba], al
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716c02: mov ecx, dword ptr [edi + 0x19e]
        R.eax = (((R.m.u8(((R.ecx + 0x1a3) | 0) >>> 0)) << 24 >> 24)) | 0; // 716c08: movsx eax, byte ptr [ecx + 0x1a3]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 716c0f: add ecx, eax
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 716c11: lea edx, [eax + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716c14: mov al, byte ptr [esp + 0x11]
        R.m.w8(((R.ecx + R.edx * 2 + 0xb9) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 716c18: mov byte ptr [ecx + edx*2 + 0xb9], al
        R.eax = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716c1f: mov eax, dword ptr [edi + 0x19e]
        R.m.w8(((R.eax + 0x1a3) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x1a3) | 0) >>> 0), 1, 8)); // 716c25: inc byte ptr [eax + 0x1a3]
        pc = 0x716c2b; continue;
      case 0x716c2b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716c2b: mov al, byte ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 716c2f: cmp al, 0xa
        if (!R.cL) { pc = 0x716c37; continue; } // 716c31: jge 0x716c37
        pc = 0x716c33; continue;
      case 0x716c33:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 716c33: test al, al
        if (!R.cL) { pc = 0x716c3b; continue; } // 716c35: jge 0x716c3b
        pc = 0x716c37; continue;
      case 0x716c37:
        R.sub(((R.eax >>> 0) & 0xff), 0xd8, 8); // 716c37: cmp al, 0xd8
        if (!R.cL) { pc = 0x716c56; continue; } // 716c39: jge 0x716c56
        pc = 0x716c3b; continue;
      case 0x716c3b:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716c3b: mov ecx, dword ptr [edi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x1a3) | 0) >>> 0), 0x5, 8); // 716c41: cmp byte ptr [ecx + 0x1a3], 5
        if (!R.cL) { pc = 0x716c56; continue; } // 716c48: jge 0x716c56
        pc = 0x716c4a; continue;
      case 0x716c4a:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 716c4a: mov ecx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 716c4e: inc al
        R.push((R.eax >>> 0)); // 716c50: push eax
        R.call(0x716630, { n: 1, thisEcx: true, calleeClean: true }); // 716c51: call 0x716630
        pc = 0x716c56; continue;
      case 0x716c56:
        R.edi = (R.pop()) | 0; // 716c56: pop edi
        R.esi = (R.pop()) | 0; // 716c57: pop esi
        R.ebp = (R.pop()) | 0; // 716c58: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 716c59: mov al, 1
        R.ebx = (R.pop()) | 0; // 716c5b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 716c5c: add esp, 0x10
        return R.ret(1); // 716c5f: ret 4
      case 0x716c62:
        R.edi = (R.pop()) | 0; // 716c62: pop edi
        R.esi = (R.pop()) | 0; // 716c63: pop esi
        R.ebp = (R.pop()) | 0; // 716c64: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 716c65: xor al, al
        R.ebx = (R.pop()) | 0; // 716c67: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 716c68: add esp, 0x10
        return R.ret(1); // 716c6b: ret 4
      default: throw new Error(`f_716630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
