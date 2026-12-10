// 0x697430 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 547790=2, 547810=2, 5e8290=9, 62ed70=1tc, 697240=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_697430(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x697430;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x697430:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 697430: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 697436: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 697437: mov ebx, dword ptr [esp + 0x20c]
        R.push((R.ebp >>> 0)); // 69743e: push ebp
        R.push((R.esi >>> 0)); // 69743f: push esi
        R.esi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 697440: mov esi, dword ptr [esp + 0x218]
        R.push((R.edi >>> 0)); // 697447: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 697448: mov edi, ecx
        R.push((R.esi >>> 0)); // 69744a: push esi
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69744b: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 697451: push ebx
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 697452: call 0x4cf5f0
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 697457: xor ebp, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 697459: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 69745d: cmp eax, ebp
        if (!R.zf) { pc = 0x697491; continue; } // 69745f: jne 0x697491
        pc = 0x697461; continue;
      case 0x697461:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 697461: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 697465: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 69746c: push eax
        R.push((R.ecx >>> 0)); // 69746d: push ecx
        R.push((R.ebp >>> 0)); // 69746e: push ebp
        R.push((R.ebp >>> 0)); // 69746f: push ebp
        R.push(0x9f18a4); // 697470: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 697475: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69747a: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 69747d: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 697481: lea eax, [esp + 0x114]
        R.push(0x20c5); // 697488: push 0x20c5
        R.push((R.edx >>> 0)); // 69748d: push edx
        R.push((R.eax >>> 0)); // 69748e: push eax
        pc = 0x6974f7; continue; // 69748f: jmp 0x6974f7
      case 0x697491:
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 697491: cmp esi, ebp
        if (!R.zf) { pc = 0x6974c5; continue; } // 697493: jne 0x6974c5
        pc = 0x697495; continue;
      case 0x697495:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 697495: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 69749c: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 6974a0: push ecx
        R.push((R.edx >>> 0)); // 6974a1: push edx
        R.push((R.ebp >>> 0)); // 6974a2: push ebp
        R.push((R.ebp >>> 0)); // 6974a3: push ebp
        R.push(0x9f18a4); // 6974a4: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6974a9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6974ae: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 6974b1: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6974b8: lea ecx, [esp + 0x14]
        R.push(0x20cc); // 6974bc: push 0x20cc
        R.push((R.eax >>> 0)); // 6974c1: push eax
        R.push((R.ecx >>> 0)); // 6974c2: push ecx
        pc = 0x6974f7; continue; // 6974c3: jmp 0x6974f7
      case 0x6974c5:
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 6974c5: cmp ebx, ebp
        if (!R.zf) { pc = 0x697532; continue; } // 6974c7: jne 0x697532
        pc = 0x6974c9; continue;
      case 0x6974c9:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 6974c9: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 6974d0: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 6974d4: push edx
        R.push((R.eax >>> 0)); // 6974d5: push eax
        R.push((R.ebp >>> 0)); // 6974d6: push ebp
        R.push((R.ebp >>> 0)); // 6974d7: push ebp
        R.push(0x9f18a4); // 6974d8: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6974dd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6974e2: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 6974e5: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6974ec: lea edx, [esp + 0x14]
        R.push(0x20d1); // 6974f0: push 0x20d1
        R.push((R.ecx >>> 0)); // 6974f5: push ecx
        R.push((R.edx >>> 0)); // 6974f6: push edx
        pc = 0x6974f7; continue;
      case 0x6974f7:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6974f7: call 0x90d130
        R.push((R.eax >>> 0)); // 6974fc: push eax
        R.push(0x9870e8); // 6974fd: push 0x9870e8
        R.push(0xae24d0); // 697502: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 697507: call 0x944c9f
        R.push((R.ebp >>> 0)); // 69750c: push ebp
        R.push(0xae24d0); // 69750d: push 0xae24d0
        R.push(0x9870e0); // 697512: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 697517: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69751c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 69751f: mov dword ptr [0xb67a34], ebp
        R.edi = (R.pop()) | 0; // 697525: pop edi
        R.esi = (R.pop()) | 0; // 697526: pop esi
        R.ebp = (R.pop()) | 0; // 697527: pop ebp
        R.ebx = (R.pop()) | 0; // 697528: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 697529: add esp, 0x204
        return R.ret(2); // 69752f: ret 8
      case 0x697532:
        R.push((R.esi >>> 0)); // 697532: push esi
        R.push((R.ebx >>> 0)); // 697533: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 697534: mov ecx, edi
        R.call(0x697240, { n: 2, thisEcx: true, calleeClean: true }); // 697536: call 0x697240
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 69753b: mov ecx, dword ptr [0xb63d28]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 697541: mov bl, byte ptr [ebx + 0x18]
        R.ebp = ((R.eax >>> 0)) | 0; // 697544: mov ebp, eax
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 697546: mov eax, dword ptr [esp + 0x218]
        R.push((R.eax >>> 0)); // 69754d: push eax
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 69754e: call 0x62ed70
        R.ecx = ((R.ebp >>> 0)) | 0; // 697553: mov ecx, ebp
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 697555: dec ecx
        if (R.zf) { pc = 0x69776f; continue; } // 697556: je 0x69776f
        pc = 0x69755c; continue;
      case 0x69755c:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 69755c: dec ecx
        if (R.zf) { pc = 0x697670; continue; } // 69755d: je 0x697670
        pc = 0x697563; continue;
      case 0x697563:
        R.ecx = (R.sub((R.ecx >>> 0), 0x3fe, 32)) | 0; // 697563: sub ecx, 0x3fe
        if (!R.zf) { pc = 0x697834; continue; } // 697569: jne 0x697834
        pc = 0x69756f; continue;
      case 0x69756f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1f, 8); // 69756f: cmp bl, 0x1f
        if (R.cLE) { pc = 0x6975bd; continue; } // 697572: jle 0x6975bd
        pc = 0x697574; continue;
      case 0x697574:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697574: test eax, eax
        if (R.zf) { pc = 0x6975bd; continue; } // 697576: je 0x6975bd
        pc = 0x697578; continue;
      case 0x697578:
        R.sub(R.m.u16(((R.eax + 0x28) | 0) >>> 0), 0x5a, 16); // 697578: cmp word ptr [eax + 0x28], 0x5a
        if (R.cLE) { pc = 0x6975bd; continue; } // 69757d: jle 0x6975bd
        pc = 0x69757f; continue;
      case 0x69757f:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69757f: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 697581: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 697584: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 697587: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0xff83, 16)); // 697589: add word ptr [edx + eax + 6], -0x7d
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 69758f: lea eax, [edx + eax + 6]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697593: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 697595: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 697598: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69759b: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x14) | 0) >>> 0), 0xff06, 16)); // 69759d: add word ptr [edx + eax + 0x14], 0xff06
        R.eax = (((R.edx + R.eax + 0x14) | 0)) | 0; // 6975a4: lea eax, [edx + eax + 0x14]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6975a8: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6975aa: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6975ad: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6975b0: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x16) | 0) >>> 0), 0xff38, 16)); // 6975b2: add word ptr [edx + eax + 0x16], 0xff38
        R.eax = (((R.edx + R.eax + 0x16) | 0)) | 0; // 6975b9: lea eax, [edx + eax + 0x16]
        pc = 0x6975bd; continue;
      case 0x6975bd:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6975bd: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6975c1: mov al, byte ptr [ecx + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 6975c4: cmp al, 0x32
        if (R.cLE) { pc = 0x69760c; continue; } // 6975c6: jle 0x69760c
        pc = 0x6975c8; continue;
      case 0x6975c8:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6975c8: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6975ca: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6975cc: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6975cf: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0xfe0c, 16)); // 6975d2: add word ptr [eax + ecx + 6], 0xfe0c
        R.eax = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 6975d9: lea eax, [eax + ecx + 6]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6975dd: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6975df: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6975e1: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6975e4: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x14) | 0) >>> 0), 0xfc18, 16)); // 6975e7: add word ptr [eax + ecx + 0x14], 0xfc18
        R.eax = (((R.eax + R.ecx + 0x14) | 0)) | 0; // 6975ee: lea eax, [eax + ecx + 0x14]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6975f2: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6975f4: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6975f6: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6975f9: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x16) | 0) >>> 0), 0xfc18, 16)); // 6975fc: add word ptr [eax + ecx + 0x16], 0xfc18
        R.eax = (((R.eax + R.ecx + 0x16) | 0)) | 0; // 697603: lea eax, [eax + ecx + 0x16]
        pc = 0x697834; continue; // 697607: jmp 0x697834
      case 0x69760c:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69760c: mov ecx, dword ptr [edi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69760e: test al, al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697610: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 697612: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 697615: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 697618: lea eax, [eax + ecx + 6]
        if (R.cLE) { pc = 0x697652; continue; } // 69761c: jle 0x697652
        pc = 0x69761e; continue;
      case 0x69761e:
        R.m.w16(((R.eax) | 0) >>> 0, R.add(R.m.u16(((R.eax) | 0) >>> 0), 0xff06, 16)); // 69761e: add word ptr [eax], 0xff06
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697623: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 697625: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 697627: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69762a: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x14) | 0) >>> 0), 0xfe0c, 16)); // 69762d: add word ptr [eax + ecx + 0x14], 0xfe0c
        R.eax = (((R.eax + R.ecx + 0x14) | 0)) | 0; // 697634: lea eax, [eax + ecx + 0x14]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697638: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69763a: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69763c: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69763f: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x16) | 0) >>> 0), 0xfe0c, 16)); // 697642: add word ptr [eax + ecx + 0x16], 0xfe0c
        R.eax = (((R.eax + R.ecx + 0x16) | 0)) | 0; // 697649: lea eax, [eax + ecx + 0x16]
        pc = 0x697834; continue; // 69764d: jmp 0x697834
      case 0x697652:
        R.m.w16(((R.eax) | 0) >>> 0, R.add(R.m.u16(((R.eax) | 0) >>> 0), 0xff83, 16)); // 697652: add word ptr [eax], -0x7d
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697656: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 697658: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69765a: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69765d: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x14) | 0) >>> 0), 0xff06, 16)); // 697660: add word ptr [eax + ecx + 0x14], 0xff06
        R.eax = (((R.eax + R.ecx + 0x14) | 0)) | 0; // 697667: lea eax, [eax + ecx + 0x14]
        pc = 0x697834; continue; // 69766b: jmp 0x697834
      case 0x697670:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1f, 8); // 697670: cmp bl, 0x1f
        if (R.cLE) { pc = 0x6976c1; continue; } // 697673: jle 0x6976c1
        pc = 0x697675; continue;
      case 0x697675:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697675: test eax, eax
        if (R.zf) { pc = 0x6976c1; continue; } // 697677: je 0x6976c1
        pc = 0x697679; continue;
      case 0x697679:
        R.sub(R.m.u16(((R.eax + 0x28) | 0) >>> 0), 0x5a, 16); // 697679: cmp word ptr [eax + 0x28], 0x5a
        if (R.cLE) { pc = 0x6976c1; continue; } // 69767e: jle 0x6976c1
        pc = 0x697680; continue;
      case 0x697680:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697680: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 697682: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 697684: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 697687: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0xffe7, 16)); // 69768a: add word ptr [eax + ecx + 6], -0x19
        R.eax = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 697690: lea eax, [eax + ecx + 6]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697694: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 697696: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 697698: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69769b: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x14) | 0) >>> 0), 0xffce, 16)); // 69769e: add word ptr [eax + ecx + 0x14], -0x32
        R.eax = (((R.eax + R.ecx + 0x14) | 0)) | 0; // 6976a4: lea eax, [eax + ecx + 0x14]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6976a8: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6976aa: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6976ac: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6976af: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x16) | 0) >>> 0), 0xffce, 16)); // 6976b2: add word ptr [eax + ecx + 0x16], -0x32
        R.eax = (((R.eax + R.ecx + 0x16) | 0)) | 0; // 6976b8: lea eax, [eax + ecx + 0x16]
        pc = 0x697834; continue; // 6976bc: jmp 0x697834
      case 0x6976c1:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6976c1: mov edx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6976c5: mov al, byte ptr [edx + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 6976c8: cmp al, 0x32
        if (R.cLE) { pc = 0x69770f; continue; } // 6976ca: jle 0x69770f
        pc = 0x6976cc; continue;
      case 0x6976cc:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6976cc: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6976ce: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6976d1: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6976d4: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0xff83, 16)); // 6976d6: add word ptr [edx + eax + 6], -0x7d
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 6976dc: lea eax, [edx + eax + 6]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6976e0: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6976e2: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6976e5: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6976e8: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x14) | 0) >>> 0), 0xff06, 16)); // 6976ea: add word ptr [edx + eax + 0x14], 0xff06
        R.eax = (((R.edx + R.eax + 0x14) | 0)) | 0; // 6976f1: lea eax, [edx + eax + 0x14]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6976f5: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6976f7: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6976fa: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6976fd: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x16) | 0) >>> 0), 0xff06, 16)); // 6976ff: add word ptr [edx + eax + 0x16], 0xff06
        R.eax = (((R.edx + R.eax + 0x16) | 0)) | 0; // 697706: lea eax, [edx + eax + 0x16]
        pc = 0x697834; continue; // 69770a: jmp 0x697834
      case 0x69770f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69770f: test al, al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697711: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 697713: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 697716: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 697719: mov eax, dword ptr [edi]
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 69771b: lea eax, [edx + eax + 6]
        if (R.cLE) { pc = 0x697752; continue; } // 69771f: jle 0x697752
        pc = 0x697721; continue;
      case 0x697721:
        R.m.w16(((R.eax) | 0) >>> 0, R.add(R.m.u16(((R.eax) | 0) >>> 0), 0xffe7, 16)); // 697721: add word ptr [eax], -0x19
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697725: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 697727: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69772a: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69772d: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x14) | 0) >>> 0), 0xffce, 16)); // 69772f: add word ptr [edx + eax + 0x14], -0x32
        R.eax = (((R.edx + R.eax + 0x14) | 0)) | 0; // 697735: lea eax, [edx + eax + 0x14]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697739: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69773b: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69773e: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 697741: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x16) | 0) >>> 0), 0xffce, 16)); // 697743: add word ptr [edx + eax + 0x16], -0x32
        R.eax = (((R.edx + R.eax + 0x16) | 0)) | 0; // 697749: lea eax, [edx + eax + 0x16]
        pc = 0x697834; continue; // 69774d: jmp 0x697834
      case 0x697752:
        R.m.w16(((R.eax) | 0) >>> 0, R.add(R.m.u16(((R.eax) | 0) >>> 0), 0xfff6, 16)); // 697752: add word ptr [eax], -0xa
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697756: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 697758: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69775b: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69775e: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x14) | 0) >>> 0), 0xfff6, 16)); // 697760: add word ptr [edx + eax + 0x14], -0xa
        R.eax = (((R.edx + R.eax + 0x14) | 0)) | 0; // 697766: lea eax, [edx + eax + 0x14]
        pc = 0x697834; continue; // 69776a: jmp 0x697834
      case 0x69776f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1f, 8); // 69776f: cmp bl, 0x1f
        if (R.cLE) { pc = 0x6977bc; continue; } // 697772: jle 0x6977bc
        pc = 0x697774; continue;
      case 0x697774:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697774: test eax, eax
        if (R.zf) { pc = 0x6977bc; continue; } // 697776: je 0x6977bc
        pc = 0x697778; continue;
      case 0x697778:
        R.sub(R.m.u16(((R.eax + 0x28) | 0) >>> 0), 0x5a, 16); // 697778: cmp word ptr [eax + 0x28], 0x5a
        if (R.cLE) { pc = 0x6977bc; continue; } // 69777d: jle 0x6977bc
        pc = 0x69777f; continue;
      case 0x69777f:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69777f: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 697781: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 697784: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 697787: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0xffe7, 16)); // 697789: add word ptr [edx + eax + 6], -0x19
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 69778f: lea eax, [edx + eax + 6]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697793: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 697795: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 697798: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69779b: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x14) | 0) >>> 0), 0xffe7, 16)); // 69779d: add word ptr [edx + eax + 0x14], -0x19
        R.eax = (((R.edx + R.eax + 0x14) | 0)) | 0; // 6977a3: lea eax, [edx + eax + 0x14]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6977a7: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6977a9: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6977ac: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6977af: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x16) | 0) >>> 0), 0xff6a, 16)); // 6977b1: add word ptr [edx + eax + 0x16], 0xff6a
        R.eax = (((R.edx + R.eax + 0x16) | 0)) | 0; // 6977b8: lea eax, [edx + eax + 0x16]
        pc = 0x6977bc; continue;
      case 0x6977bc:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6977bc: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6977c0: mov al, byte ptr [ecx + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 6977c3: cmp al, 0x32
        if (R.cLE) { pc = 0x6977da; continue; } // 6977c5: jle 0x6977da
        pc = 0x6977c7; continue;
      case 0x6977c7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6977c7: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6977c9: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6977cb: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6977ce: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 6977d1: lea eax, [eax + ecx + 6]
        pc = 0x69761e; continue; // 6977d5: jmp 0x69761e
      case 0x6977da:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6977da: mov ecx, dword ptr [edi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6977dc: test al, al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6977de: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6977e0: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6977e3: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 6977e6: lea eax, [eax + ecx + 6]
        if (R.cLE) { pc = 0x69781c; continue; } // 6977ea: jle 0x69781c
        pc = 0x6977ec; continue;
      case 0x6977ec:
        R.m.w16(((R.eax) | 0) >>> 0, R.add(R.m.u16(((R.eax) | 0) >>> 0), 0xff83, 16)); // 6977ec: add word ptr [eax], -0x7d
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6977f0: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6977f2: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6977f4: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6977f7: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x14) | 0) >>> 0), 0xff06, 16)); // 6977fa: add word ptr [eax + ecx + 0x14], 0xff06
        R.eax = (((R.eax + R.ecx + 0x14) | 0)) | 0; // 697801: lea eax, [eax + ecx + 0x14]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697805: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 697807: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 697809: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69780c: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x16) | 0) >>> 0), 0xff06, 16)); // 69780f: add word ptr [eax + ecx + 0x16], 0xff06
        R.eax = (((R.eax + R.ecx + 0x16) | 0)) | 0; // 697816: lea eax, [eax + ecx + 0x16]
        pc = 0x697834; continue; // 69781a: jmp 0x697834
      case 0x69781c:
        R.m.w16(((R.eax) | 0) >>> 0, R.add(R.m.u16(((R.eax) | 0) >>> 0), 0xffce, 16)); // 69781c: add word ptr [eax], -0x32
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697820: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 697822: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 697824: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 697827: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x14) | 0) >>> 0), 0xff9c, 16)); // 69782a: add word ptr [eax + ecx + 0x14], -0x64
        R.eax = (((R.eax + R.ecx + 0x14) | 0)) | 0; // 697830: lea eax, [eax + ecx + 0x14]
        pc = 0x697834; continue;
      case 0x697834:
        R.ebx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 697834: mov ebx, dword ptr [esp + 0x218]
        R.push((R.esi >>> 0)); // 69783b: push esi
        R.push((R.ebx >>> 0)); // 69783c: push ebx
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 69783d: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 697842: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697845: test eax, eax
        if (R.zf) { pc = 0x69785e; continue; } // 697847: je 0x69785e
        pc = 0x697849; continue;
      case 0x697849:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697849: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69784b: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69784d: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 697850: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x16) | 0) >>> 0), 0xfe0c, 16)); // 697853: add word ptr [eax + ecx + 0x16], 0xfe0c
        R.eax = (((R.eax + R.ecx + 0x16) | 0)) | 0; // 69785a: lea eax, [eax + ecx + 0x16]
        pc = 0x69785e; continue;
      case 0x69785e:
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 69785e: mov edx, dword ptr [esi + 0xbf]
        R.push((R.edx >>> 0)); // 697864: push edx
        R.push((R.ebx >>> 0)); // 697865: push ebx
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 697866: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69786b: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69786e: test eax, eax
        if (R.zf) { pc = 0x697887; continue; } // 697870: je 0x697887
        pc = 0x697872; continue;
      case 0x697872:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697872: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 697874: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 697877: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69787a: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x16) | 0) >>> 0), 0xfe0c, 16)); // 69787c: add word ptr [edx + eax + 0x16], 0xfe0c
        R.eax = (((R.edx + R.eax + 0x16) | 0)) | 0; // 697883: lea eax, [edx + eax + 0x16]
        pc = 0x697887; continue;
      case 0x697887:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697887: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 697889: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69788c: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69788f: mov eax, dword ptr [edi]
        R.sub(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0x1, 16); // 697891: cmp word ptr [edx + eax + 6], 1
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 697897: lea eax, [edx + eax + 6]
        if (!R.cL) { pc = 0x6978a2; continue; } // 69789b: jge 0x6978a2
        pc = 0x69789d; continue;
      case 0x69789d:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 69789d: mov word ptr [eax], 1
        pc = 0x6978a2; continue;
      case 0x6978a2:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6978a2: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6978a4: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6978a7: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6978aa: mov eax, dword ptr [edi]
        R.sub(R.m.u16(((R.edx + R.eax + 0x14) | 0) >>> 0), 0xd8f0, 16); // 6978ac: cmp word ptr [edx + eax + 0x14], 0xd8f0
        R.eax = (((R.edx + R.eax + 0x14) | 0)) | 0; // 6978b3: lea eax, [edx + eax + 0x14]
        if (!R.cLE) { pc = 0x6978be; continue; } // 6978b7: jg 0x6978be
        pc = 0x6978b9; continue;
      case 0x6978b9:
        R.m.w16(((R.eax) | 0) >>> 0, 0xd8f0); // 6978b9: mov word ptr [eax], 0xd8f0
        pc = 0x6978be; continue;
      case 0x6978be:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6978be: mov esi, dword ptr [esi]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6978c0: mov eax, dword ptr [edi]
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 6978c2: lea ecx, [esi + esi*8]
        R.edx = (((R.esi + R.ecx * 8) | 0)) | 0; // 6978c5: lea edx, [esi + ecx*8]
        R.sub(R.m.u16(((R.edx + R.eax + 0x16) | 0) >>> 0), 0xd8f0, 16); // 6978c8: cmp word ptr [edx + eax + 0x16], 0xd8f0
        R.eax = (((R.edx + R.eax + 0x16) | 0)) | 0; // 6978cf: lea eax, [edx + eax + 0x16]
        if (!R.cLE) { pc = 0x6978da; continue; } // 6978d3: jg 0x6978da
        pc = 0x6978d5; continue;
      case 0x6978d5:
        R.m.w16(((R.eax) | 0) >>> 0, 0xd8f0); // 6978d5: mov word ptr [eax], 0xd8f0
        pc = 0x6978da; continue;
      case 0x6978da:
        R.edi = (R.pop()) | 0; // 6978da: pop edi
        R.esi = (R.pop()) | 0; // 6978db: pop esi
        R.ebp = (R.pop()) | 0; // 6978dc: pop ebp
        R.ebx = (R.pop()) | 0; // 6978dd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 6978de: add esp, 0x204
        return R.ret(2); // 6978e4: ret 8
      default: throw new Error(`f_697430: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
