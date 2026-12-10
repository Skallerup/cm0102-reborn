// 0x696570 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4d0c60=5c, 547790=2, 5477d0=2, 547810=2, 547840=2, 600a50=5, 8e7a70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_696570(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x696570;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x696570:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 696570: sub esp, 8
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 696573: mov dword ptr [esp], ecx
        R.push((R.ebx >>> 0)); // 696577: push ebx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 696578: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ebp >>> 0)); // 69657c: push ebp
        R.push((R.esi >>> 0)); // 69657d: push esi
        R.push((R.edi >>> 0)); // 69657e: push edi
        R.sub(R.m.u8(((R.ecx + 0x1f) | 0) >>> 0), 0x1, 8); // 69657f: cmp byte ptr [ecx + 0x1f], 1
        if (R.zf) { pc = 0x69692c; continue; } // 696583: je 0x69692c
        pc = 0x696589; continue;
      case 0x696589:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 696589: mov eax, dword ptr [esp + 0x24]
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 69658d: mov ebp, dword ptr [esp + 0x20]
        R.m.w16(((R.eax) | 0) >>> 0, 0x0); // 696591: mov word ptr [eax], 0
        R.m.w16(((R.ebp) | 0) >>> 0, 0x0); // 696596: mov word ptr [ebp], 0
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 69659c: mov eax, dword ptr [ecx + 0xc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 69659f: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6965a2: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6965a5: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6965ab: lea eax, [eax + eax*4]
        R.esi = (((R.edx + R.eax * 2) | 0)) | 0; // 6965ae: lea esi, [edx + eax*2]
        R.eax = (R.m.u32(((R.edx + R.eax * 2 + 0x61) | 0) >>> 0)) | 0; // 6965b1: mov eax, dword ptr [edx + eax*2 + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6965b5: test eax, eax
        if (R.zf) { pc = 0x69692c; continue; } // 6965b7: je 0x69692c
        pc = 0x6965bd; continue;
      case 0x6965bd:
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 6965bd: mov eax, dword ptr [ecx + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6965c0: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6965c6: add edx, eax
        R.push(0x0); // 6965c8: push 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6965ca: lea ecx, [eax + eax*8]
        R.push(0x0); // 6965cd: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6965cf: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6965d2: add ecx, eax
        R.push(0x1); // 6965d4: push 1
        R.push(0x0); // 6965d6: push 0
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 6965d8: lea edi, [edx + ecx*4]
        R.push((R.edi >>> 0)); // 6965db: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6965dc: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6965e1: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6965e4: test eax, eax
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 6965e6: mov eax, dword ptr [esi + 0x39]
        if (R.zf) { pc = 0x6965f8; continue; } // 6965e9: je 0x6965f8
        pc = 0x6965eb; continue;
      case 0x6965eb:
        R.push(0x1); // 6965eb: push 1
        R.push(0xffffffff); // 6965ed: push -1
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6965ef: test eax, eax
        R.push(0x0); // 6965f1: push 0
        if (R.zf) { pc = 0x69660b; continue; } // 6965f3: je 0x69660b
        pc = 0x6965f5; continue;
      case 0x6965f5:
        R.push((R.eax >>> 0)); // 6965f5: push eax
        pc = 0x69660c; continue; // 6965f6: jmp 0x69660c
      case 0x6965f8:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6965f8: test eax, eax
        if (R.zf) { pc = 0x696605; continue; } // 6965fa: je 0x696605
        pc = 0x6965fc; continue;
      case 0x6965fc:
        R.push(0x1); // 6965fc: push 1
        R.push(0xffffffff); // 6965fe: push -1
        R.push(0x0); // 696600: push 0
        R.push((R.eax >>> 0)); // 696602: push eax
        pc = 0x69660c; continue; // 696603: jmp 0x69660c
      case 0x696605:
        R.push(0x0); // 696605: push 0
        R.push(0xffffffff); // 696607: push -1
        R.push(0x0); // 696609: push 0
        pc = 0x69660b; continue;
      case 0x69660b:
        R.push((R.edi >>> 0)); // 69660b: push edi
        pc = 0x69660c; continue;
      case 0x69660c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69660c: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 696612: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 696613: call 0x4d0c60
        R.ebx = ((R.eax >>> 0)) | 0; // 696618: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 69661a: test ebx, ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 69661c: mov dword ptr [esp + 0x20], ebx
        if (!R.zf) { pc = 0x69662b; continue; } // 696620: jne 0x69662b
        pc = 0x696622; continue;
      case 0x696622:
        R.ebx = (0x1) | 0; // 696622: mov ebx, 1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 696627: mov dword ptr [esp + 0x20], ebx
        pc = 0x69662b; continue;
      case 0x69662b:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 69662b: mov ecx, dword ptr [esp + 0x1c]
        R.push(0x1); // 69662f: push 1
        R.push(0x0); // 696631: push 0
        R.push(0x0); // 696633: push 0
        R.push(0x0); // 696635: push 0
        R.call(0x8e7a70, { n: 4, thisEcx: true, calleeClean: true }); // 696637: call 0x8e7a70
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 69663c: test edi, edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 69663e: mov dword ptr [esp + 0x1c], eax
        if (R.zf) { pc = 0x696780; continue; } // 696642: je 0x696780
        pc = 0x696648; continue;
      case 0x696648:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696648: mov eax, dword ptr [edi]
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 69664a: fild dword ptr [esp + 0x20]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69664e: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696651: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 696654: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 696658: mov ecx, dword ptr [eax]
        R.st[0] = R.st[0] + R.f64(((R.edx + R.ecx + 0x38) | 0)); // 69665a: fadd qword ptr [edx + ecx + 0x38]
        R.eax = (((R.edx + R.ecx + 0x38) | 0)) | 0; // 69665e: lea eax, [edx + ecx + 0x38]
        R.m.wf64(((R.eax) | 0) >>> 0, R.st[0]); R.fpop(); // 696662: fstp qword ptr [eax]
        R.edx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 696664: movsx edx, word ptr [edi + 0x80]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 69666b: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 69666f: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.2; // 696673: fmul qword ptr [0x968918]
        R.fpush(R.st[0]); // 696679: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 69667b: fmul st(1)
        R.ftol(); // 69667d: call 0x945640
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 696682: test ebx, ebx
        R.fpop(); // 696684: fstp st(0)
        if (!R.zf) { pc = 0x696690; continue; } // 696686: jne 0x696690
        pc = 0x696688; continue;
      case 0x696688:
        R.fpush(0.5); // 696688: fld dword ptr [0x968f18]
        pc = 0x696698; continue; // 69668e: jmp 0x696698
      case 0x696690:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 696690: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x20) | 0) >>> 0); // 696694: fidiv dword ptr [esp + 0x20]
        pc = 0x696698; continue;
      case 0x696698:
        R.sub(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), (R.eax >>> 0), 32); // 696698: cmp dword ptr [esp + 0x1c], eax
        if (R.cLE) { pc = 0x696722; continue; } // 69669c: jle 0x696722
        pc = 0x6966a2; continue;
      case 0x6966a2:
        R.sub((R.ebx >>> 0), 0x3d090, 32); // 6966a2: cmp ebx, 0x3d090
        if (R.cLE) { pc = 0x6966fa; continue; } // 6966a8: jle 0x6966fa
        pc = 0x6966aa; continue;
      case 0x6966aa:
        R.fcom(R.st[0], 0.2); // 6966aa: fcom qword ptr [0x968918]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6966b0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6966b2: test ah, 1
        if (R.zf) { pc = 0x6966bf; continue; } // 6966b5: je 0x6966bf
        pc = 0x6966b7; continue;
      case 0x6966b7:
        R.m.w8(((R.ebp) | 0) >>> 0, R.logic(R.m.u8(((R.ebp) | 0) >>> 0) | 0x10, 8)); // 6966b7: or byte ptr [ebp], 0x10
        R.fpop(); // 6966bb: fstp st(0)
        pc = 0x696728; continue; // 6966bd: jmp 0x696728
      case 0x6966bf:
        R.fcom(R.st[0], 0.5); // 6966bf: fcom qword ptr [0x968968]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6966c5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6966c7: test ah, 1
        if (R.zf) { pc = 0x6966d4; continue; } // 6966ca: je 0x6966d4
        pc = 0x6966cc; continue;
      case 0x6966cc:
        R.m.w8(((R.ebp) | 0) >>> 0, R.logic(R.m.u8(((R.ebp) | 0) >>> 0) | 0x8, 8)); // 6966cc: or byte ptr [ebp], 8
        R.fpop(); // 6966d0: fstp st(0)
        pc = 0x696728; continue; // 6966d2: jmp 0x696728
      case 0x6966d4:
        R.fcom(R.st[0], 2.0); // 6966d4: fcom qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6966da: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6966dc: test ah, 1
        if (!R.zf) { pc = 0x696722; continue; } // 6966df: jne 0x696722
        pc = 0x6966e1; continue;
      case 0x6966e1:
        R.fcom(R.st[0], 6.0); R.fpop(); // 6966e1: fcomp qword ptr [0x969000]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6966e7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6966e9: test ah, 1
        if (R.zf) { pc = 0x6966f4; continue; } // 6966ec: je 0x6966f4
        pc = 0x6966ee; continue;
      case 0x6966ee:
        R.m.w8(((R.ebp) | 0) >>> 0, R.logic(R.m.u8(((R.ebp) | 0) >>> 0) | 0x2, 8)); // 6966ee: or byte ptr [ebp], 2
        pc = 0x696728; continue; // 6966f2: jmp 0x696728
      case 0x6966f4:
        R.m.w8(((R.ebp) | 0) >>> 0, R.logic(R.m.u8(((R.ebp) | 0) >>> 0) | 0x1, 8)); // 6966f4: or byte ptr [ebp], 1
        pc = 0x696728; continue; // 6966f8: jmp 0x696728
      case 0x6966fa:
        R.fcom(R.st[0], 0.125); // 6966fa: fcom qword ptr [0x968fd0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 696700: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 696702: test ah, 1
        if (R.zf) { pc = 0x69670f; continue; } // 696705: je 0x69670f
        pc = 0x696707; continue;
      case 0x696707:
        R.m.w8(((R.ebp) | 0) >>> 0, R.logic(R.m.u8(((R.ebp) | 0) >>> 0) | 0x8, 8)); // 696707: or byte ptr [ebp], 8
        R.fpop(); // 69670b: fstp st(0)
        pc = 0x696728; continue; // 69670d: jmp 0x696728
      case 0x69670f:
        R.fcom(R.st[0], 8.0); R.fpop(); // 69670f: fcomp qword ptr [0x968f10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 696715: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 696717: test ah, 1
        if (!R.zf) { pc = 0x696724; continue; } // 69671a: jne 0x696724
        pc = 0x69671c; continue;
      case 0x69671c:
        R.m.w8(((R.ebp) | 0) >>> 0, R.logic(R.m.u8(((R.ebp) | 0) >>> 0) | 0x2, 8)); // 69671c: or byte ptr [ebp], 2
        pc = 0x696728; continue; // 696720: jmp 0x696728
      case 0x696722:
        R.fpop(); // 696722: fstp st(0)
        pc = 0x696724; continue;
      case 0x696724:
        R.m.w8(((R.ebp) | 0) >>> 0, R.logic(R.m.u8(((R.ebp) | 0) >>> 0) | 0x4, 8)); // 696724: or byte ptr [ebp], 4
        pc = 0x696728; continue;
      case 0x696728:
        R.push((R.edi >>> 0)); // 696728: push edi
        R.push((R.esi >>> 0)); // 696729: push esi
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 69672a: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69672f: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696732: test eax, eax
        if (R.zf) { pc = 0x69673c; continue; } // 696734: je 0x69673c
        pc = 0x696736; continue;
      case 0x696736:
        R.m.w8(((R.ebp) | 0) >>> 0, R.logic(R.m.u8(((R.ebp) | 0) >>> 0) | 0x40, 8)); // 696736: or byte ptr [ebp], 0x40
        pc = 0x69674e; continue; // 69673a: jmp 0x69674e
      case 0x69673c:
        R.push((R.edi >>> 0)); // 69673c: push edi
        R.push((R.esi >>> 0)); // 69673d: push esi
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 69673e: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 696743: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696746: test eax, eax
        if (R.zf) { pc = 0x69674e; continue; } // 696748: je 0x69674e
        pc = 0x69674a; continue;
      case 0x69674a:
        R.m.w8(((R.ebp + 0x1) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + 0x1) | 0) >>> 0) | 0x1, 8)); // 69674a: or byte ptr [ebp + 1], 1
        pc = 0x69674e; continue;
      case 0x69674e:
        R.eax = (R.m.u32(((R.edi + 0xbf) | 0) >>> 0)) | 0; // 69674e: mov eax, dword ptr [edi + 0xbf]
        R.push((R.eax >>> 0)); // 696754: push eax
        R.push((R.esi >>> 0)); // 696755: push esi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 696756: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69675b: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69675e: test eax, eax
        if (R.zf) { pc = 0x696768; continue; } // 696760: je 0x696768
        pc = 0x696762; continue;
      case 0x696762:
        R.m.w8(((R.ebp) | 0) >>> 0, R.logic(R.m.u8(((R.ebp) | 0) >>> 0) | 0x40, 8)); // 696762: or byte ptr [ebp], 0x40
        pc = 0x696780; continue; // 696766: jmp 0x696780
      case 0x696768:
        R.ecx = (R.m.u32(((R.edi + 0xbf) | 0) >>> 0)) | 0; // 696768: mov ecx, dword ptr [edi + 0xbf]
        R.push((R.ecx >>> 0)); // 69676e: push ecx
        R.push((R.esi >>> 0)); // 69676f: push esi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 696770: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 696775: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696778: test eax, eax
        if (R.zf) { pc = 0x696780; continue; } // 69677a: je 0x696780
        pc = 0x69677c; continue;
      case 0x69677c:
        R.m.w8(((R.ebp + 0x1) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + 0x1) | 0) >>> 0) | 0x1, 8)); // 69677c: or byte ptr [ebp + 1], 1
        pc = 0x696780; continue;
      case 0x696780:
        R.ebx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 696780: mov ebx, dword ptr [esi + 0x39]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 696783: test ebx, ebx
        if (R.zf) { pc = 0x69692c; continue; } // 696785: je 0x69692c
        pc = 0x69678b; continue;
      case 0x69678b:
        R.push(0x0); // 69678b: push 0
        R.push(0x0); // 69678d: push 0
        R.push(0x1); // 69678f: push 1
        R.push(0x0); // 696791: push 0
        R.push((R.ebx >>> 0)); // 696793: push ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 696794: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 696799: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69679c: test eax, eax
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 69679e: mov eax, dword ptr [esi + 0x39]
        if (R.zf) { pc = 0x6967b0; continue; } // 6967a1: je 0x6967b0
        pc = 0x6967a3; continue;
      case 0x6967a3:
        R.push(0x1); // 6967a3: push 1
        R.push(0xffffffff); // 6967a5: push -1
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6967a7: test eax, eax
        R.push(0x0); // 6967a9: push 0
        if (R.zf) { pc = 0x6967c3; continue; } // 6967ab: je 0x6967c3
        pc = 0x6967ad; continue;
      case 0x6967ad:
        R.push((R.eax >>> 0)); // 6967ad: push eax
        pc = 0x6967c4; continue; // 6967ae: jmp 0x6967c4
      case 0x6967b0:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6967b0: test eax, eax
        if (R.zf) { pc = 0x6967bd; continue; } // 6967b2: je 0x6967bd
        pc = 0x6967b4; continue;
      case 0x6967b4:
        R.push(0x1); // 6967b4: push 1
        R.push(0xffffffff); // 6967b6: push -1
        R.push(0x0); // 6967b8: push 0
        R.push((R.eax >>> 0)); // 6967ba: push eax
        pc = 0x6967c4; continue; // 6967bb: jmp 0x6967c4
      case 0x6967bd:
        R.push(0x0); // 6967bd: push 0
        R.push(0xffffffff); // 6967bf: push -1
        R.push(0x0); // 6967c1: push 0
        pc = 0x6967c3; continue;
      case 0x6967c3:
        R.push((R.ebx >>> 0)); // 6967c3: push ebx
        pc = 0x6967c4; continue;
      case 0x6967c4:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6967c4: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 6967ca: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 6967cb: call 0x4d0c60
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6967d0: mov ecx, dword ptr [esp + 0x10]
        R.edi = ((R.eax >>> 0)) | 0; // 6967d4: mov edi, eax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6967d6: mov eax, dword ptr [ebx]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 6967d8: mov dword ptr [esp + 0x20], edi
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6967dc: fild dword ptr [esp + 0x20]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6967e0: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6967e3: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6967e6: mov edx, dword ptr [ecx]
        R.st[0] = R.f64(((R.eax + R.edx + 0x38) | 0)) - R.st[0]; // 6967e8: fsubr qword ptr [eax + edx + 0x38]
        R.eax = (((R.eax + R.edx + 0x38) | 0)) | 0; // 6967ec: lea eax, [eax + edx + 0x38]
        R.m.wf64(((R.eax) | 0) >>> 0, R.st[0]); R.fpop(); // 6967f0: fstp qword ptr [eax]
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6967f2: movsx eax, word ptr [ebx + 0x80]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6967f9: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6967fd: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.2; // 696801: fmul qword ptr [0x968918]
        R.fpush(R.st[0]); // 696807: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 696809: fmul st(1)
        R.ftol(); // 69680b: call 0x945640
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 696810: test edi, edi
        R.fpop(); // 696812: fstp st(0)
        if (!R.zf) { pc = 0x69681e; continue; } // 696814: jne 0x69681e
        pc = 0x696816; continue;
      case 0x696816:
        R.fpush(0.5); // 696816: fld dword ptr [0x968f18]
        pc = 0x696826; continue; // 69681c: jmp 0x696826
      case 0x69681e:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69681e: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x20) | 0) >>> 0); // 696822: fidiv dword ptr [esp + 0x20]
        pc = 0x696826; continue;
      case 0x696826:
        R.sub(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), (R.eax >>> 0), 32); // 696826: cmp dword ptr [esp + 0x1c], eax
        if (R.cLE) { pc = 0x6968be; continue; } // 69682a: jle 0x6968be
        pc = 0x696830; continue;
      case 0x696830:
        R.sub((R.edi >>> 0), 0x3d090, 32); // 696830: cmp edi, 0x3d090
        if (R.cLE) { pc = 0x696890; continue; } // 696836: jle 0x696890
        pc = 0x696838; continue;
      case 0x696838:
        R.fcom(R.st[0], 0.25); // 696838: fcom qword ptr [0x9689e0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69683e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 696840: test ah, 1
        if (R.zf) { pc = 0x696850; continue; } // 696843: je 0x696850
        pc = 0x696845; continue;
      case 0x696845:
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 696845: mov edi, dword ptr [esp + 0x24]
        R.fpop(); // 696849: fstp st(0)
        R.m.w8(((R.edi) | 0) >>> 0, R.logic(R.m.u8(((R.edi) | 0) >>> 0) | 0x1, 8)); // 69684b: or byte ptr [edi], 1
        pc = 0x6968cb; continue; // 69684e: jmp 0x6968cb
      case 0x696850:
        R.fcom(R.st[0], 0.5); // 696850: fcom qword ptr [0x968968]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 696856: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 696858: test ah, 1
        if (R.zf) { pc = 0x696868; continue; } // 69685b: je 0x696868
        pc = 0x69685d; continue;
      case 0x69685d:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 69685d: mov eax, dword ptr [esp + 0x24]
        R.fpop(); // 696861: fstp st(0)
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) | 0x2, 8)); // 696863: or byte ptr [eax], 2
        pc = 0x6968c7; continue; // 696866: jmp 0x6968c7
      case 0x696868:
        R.fcom(R.st[0], 2.0); // 696868: fcom qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69686e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 696870: test ah, 1
        if (!R.zf) { pc = 0x6968be; continue; } // 696873: jne 0x6968be
        pc = 0x696875; continue;
      case 0x696875:
        R.fcom(R.st[0], 4.0); R.fpop(); // 696875: fcomp qword ptr [0x968938]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69687b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 69687d: test ah, 1
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 696880: mov eax, dword ptr [esp + 0x24]
        if (R.zf) { pc = 0x69688b; continue; } // 696884: je 0x69688b
        pc = 0x696886; continue;
      case 0x696886:
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) | 0x8, 8)); // 696886: or byte ptr [eax], 8
        pc = 0x6968c7; continue; // 696889: jmp 0x6968c7
      case 0x69688b:
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) | 0x10, 8)); // 69688b: or byte ptr [eax], 0x10
        pc = 0x6968c7; continue; // 69688e: jmp 0x6968c7
      case 0x696890:
        R.fcom(R.st[0], 0.125); // 696890: fcom qword ptr [0x968fd0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 696896: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 696898: test ah, 1
        if (R.zf) { pc = 0x6968a8; continue; } // 69689b: je 0x6968a8
        pc = 0x69689d; continue;
      case 0x69689d:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 69689d: mov eax, dword ptr [esp + 0x24]
        R.fpop(); // 6968a1: fstp st(0)
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) | 0x2, 8)); // 6968a3: or byte ptr [eax], 2
        pc = 0x6968c7; continue; // 6968a6: jmp 0x6968c7
      case 0x6968a8:
        R.fcom(R.st[0], 8.0); R.fpop(); // 6968a8: fcomp qword ptr [0x968f10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6968ae: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6968b0: test ah, 1
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6968b3: mov eax, dword ptr [esp + 0x24]
        if (!R.zf) { pc = 0x6968c4; continue; } // 6968b7: jne 0x6968c4
        pc = 0x6968b9; continue;
      case 0x6968b9:
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) | 0x8, 8)); // 6968b9: or byte ptr [eax], 8
        pc = 0x6968c7; continue; // 6968bc: jmp 0x6968c7
      case 0x6968be:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6968be: mov eax, dword ptr [esp + 0x24]
        R.fpop(); // 6968c2: fstp st(0)
        pc = 0x6968c4; continue;
      case 0x6968c4:
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) | 0x4, 8)); // 6968c4: or byte ptr [eax], 4
        pc = 0x6968c7; continue;
      case 0x6968c7:
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6968c7: mov edi, dword ptr [esp + 0x24]
        pc = 0x6968cb; continue;
      case 0x6968cb:
        R.push((R.ebx >>> 0)); // 6968cb: push ebx
        R.push((R.esi >>> 0)); // 6968cc: push esi
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 6968cd: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6968d2: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6968d5: test eax, eax
        if (R.zf) { pc = 0x6968e6; continue; } // 6968d7: je 0x6968e6
        pc = 0x6968d9; continue;
      case 0x6968d9:
        R.m.w8(((R.edi) | 0) >>> 0, R.logic(R.m.u8(((R.edi) | 0) >>> 0) | 0x20, 8)); // 6968d9: or byte ptr [edi], 0x20
        R.edi = (R.pop()) | 0; // 6968dc: pop edi
        R.esi = (R.pop()) | 0; // 6968dd: pop esi
        R.ebp = (R.pop()) | 0; // 6968de: pop ebp
        R.ebx = (R.pop()) | 0; // 6968df: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6968e0: add esp, 8
        return R.ret(3); // 6968e3: ret 0xc
      case 0x6968e6:
        R.push((R.ebx >>> 0)); // 6968e6: push ebx
        R.push((R.esi >>> 0)); // 6968e7: push esi
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 6968e8: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6968ed: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6968f0: test eax, eax
        if (!R.zf) { pc = 0x696929; continue; } // 6968f2: jne 0x696929
        pc = 0x6968f4; continue;
      case 0x6968f4:
        R.ecx = (R.m.u32(((R.ebx + 0xbf) | 0) >>> 0)) | 0; // 6968f4: mov ecx, dword ptr [ebx + 0xbf]
        R.push((R.ecx >>> 0)); // 6968fa: push ecx
        R.push((R.esi >>> 0)); // 6968fb: push esi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 6968fc: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 696901: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696904: test eax, eax
        if (R.zf) { pc = 0x696915; continue; } // 696906: je 0x696915
        pc = 0x696908; continue;
      case 0x696908:
        R.m.w8(((R.edi) | 0) >>> 0, R.logic(R.m.u8(((R.edi) | 0) >>> 0) | 0x20, 8)); // 696908: or byte ptr [edi], 0x20
        R.edi = (R.pop()) | 0; // 69690b: pop edi
        R.esi = (R.pop()) | 0; // 69690c: pop esi
        R.ebp = (R.pop()) | 0; // 69690d: pop ebp
        R.ebx = (R.pop()) | 0; // 69690e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69690f: add esp, 8
        return R.ret(3); // 696912: ret 0xc
      case 0x696915:
        R.edx = (R.m.u32(((R.ebx + 0xbf) | 0) >>> 0)) | 0; // 696915: mov edx, dword ptr [ebx + 0xbf]
        R.push((R.edx >>> 0)); // 69691b: push edx
        R.push((R.esi >>> 0)); // 69691c: push esi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 69691d: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 696922: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696925: test eax, eax
        if (R.zf) { pc = 0x69692c; continue; } // 696927: je 0x69692c
        pc = 0x696929; continue;
      case 0x696929:
        R.m.w8(((R.edi) | 0) >>> 0, R.logic(R.m.u8(((R.edi) | 0) >>> 0) | 0x80, 8)); // 696929: or byte ptr [edi], 0x80
        pc = 0x69692c; continue;
      case 0x69692c:
        R.edi = (R.pop()) | 0; // 69692c: pop edi
        R.esi = (R.pop()) | 0; // 69692d: pop esi
        R.ebp = (R.pop()) | 0; // 69692e: pop ebp
        R.ebx = (R.pop()) | 0; // 69692f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 696930: add esp, 8
        return R.ret(3); // 696933: ret 0xc
      default: throw new Error(`f_696570: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
