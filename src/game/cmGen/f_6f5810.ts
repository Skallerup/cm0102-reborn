// 0x6f5810 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 62c3d0=1tc, 62c590=2tc, 6c38c0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f5810(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f5810;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f5810:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 6f5810: sub esp, 8
        R.push((R.esi >>> 0)); // 6f5813: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6f5814: mov esi, ecx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, 0x0); // 6f5816: mov dword ptr [esp + 4], 0
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, 0x3ff00000); // 6f581e: mov dword ptr [esp + 8], 0x3ff00000
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6f5826: mov eax, dword ptr [esi + 0x6d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f5829: test eax, eax
        if (R.zf) { pc = 0x6f5b0d; continue; } // 6f582b: je 0x6f5b0d
        pc = 0x6f5831; continue;
      case 0x6f5831:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f5831: mov eax, dword ptr [esi + 0x69]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6f5834: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 6f5836: push ecx
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6f5837: mov ecx, dword ptr [0xb63d28]
        R.call(0x62c3d0, { n: 1, thisEcx: true, calleeClean: true }); // 6f583d: call 0x62c3d0
        R.sub(((R.eax >>> 0) & 0xffff), 0x3e8, 16); // 6f5842: cmp ax, 0x3e8
        if (R.cLE) { pc = 0x6f5874; continue; } // 6f5846: jle 0x6f5874
        pc = 0x6f5848; continue;
      case 0x6f5848:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f5848: mov edx, dword ptr [esi + 0x69]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6f584b: mov ecx, dword ptr [0xb63d28]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6f5851: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 6f5853: push eax
        R.call(0x62c3d0, { n: 1, thisEcx: true, calleeClean: true }); // 6f5854: call 0x62c3d0
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f5859: movsx ecx, ax
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 6f585c: mov dword ptr [esp + 4], ecx
        R.fpush(R.m.s32(((R.esp + 0x4) | 0) >>> 0)); // 6f5860: fild dword ptr [esp + 4]
        R.st[0] = R.st[0] * 0.0004; // 6f5864: fmul qword ptr [0x96a608]
        R.st[0] = 1.4 - R.st[0]; // 6f586a: fsubr qword ptr [0x968dc0]
        R.m.wf64(((R.esp + 0x4) | 0) >>> 0, R.st[0]); R.fpop(); // 6f5870: fstp qword ptr [esp + 4]
        pc = 0x6f5874; continue;
      case 0x6f5874:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5874: mov al, byte ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5878: test al, al
        if (!R.zf) { pc = 0x6f5926; continue; } // 6f587a: jne 0x6f5926
        pc = 0x6f5880; continue;
      case 0x6f5880:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5880: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f5886: test ecx, ecx
        if (R.zf) { pc = 0x6f58d4; continue; } // 6f5888: je 0x6f58d4
        pc = 0x6f588a; continue;
      case 0x6f588a:
        R.push((R.esi >>> 0)); // 6f588a: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f588b: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6f5890: cmp ax, 1
        if (!R.zf) { pc = 0x6f58d4; continue; } // 6f5894: jne 0x6f58d4
        pc = 0x6f5896; continue;
      case 0x6f5896:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6f5896: mov edx, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u8(((R.edx + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f5899: movsx eax, byte ptr [edx + 0x34]
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 6f589d: add eax, 0xf
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f58a0: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6f58a3: shl eax, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6f58a5: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f58a9: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x4) | 0)); // 6f58ad: fmul qword ptr [esp + 4]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x4d) | 0)); // 6f58b1: fadd dword ptr [esi + 0x4d]
        R.m.wf32(((R.esi + 0x4d) | 0) >>> 0, R.st[0]); // 6f58b4: fst dword ptr [esi + 0x4d]
        R.fcom(R.st[0], 10000.0); R.fpop(); // 6f58b7: fcomp qword ptr [0x968910]
        pc = 0x6f58bd; continue;
      case 0x6f58bd:
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f58bd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f58bf: test ah, 0x41
        if (!R.zf) { pc = 0x6f5af0; continue; } // 6f58c2: jne 0x6f5af0
        pc = 0x6f58c8; continue;
      case 0x6f58c8:
        R.m.w32(((R.esi + 0x4d) | 0) >>> 0, 0x461c4000); // 6f58c8: mov dword ptr [esi + 0x4d], 0x461c4000
        pc = 0x6f5af0; continue; // 6f58cf: jmp 0x6f5af0
      case 0x6f58d4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f58d4: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f58d7: test al, al
        if (R.cL) { pc = 0x6f5af0; continue; } // 6f58d9: jl 0x6f5af0
        pc = 0x6f58df; continue;
      case 0x6f58df:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f58df: mov al, byte ptr [esi + 0x1f]
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6f58e2: mov ecx, dword ptr [esi + 0x6d]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6f58e5: cmp al, 0xff
        R.eax = (((R.m.u8(((R.ecx + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f58e7: movsx eax, byte ptr [ecx + 0x34]
        if (!R.zf) { pc = 0x6f5901; continue; } // 6f58eb: jne 0x6f5901
        pc = 0x6f58ed; continue;
      case 0x6f58ed:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6f58ed: lea edx, [eax + eax*2]
        R.eax = (((R.edx * 4 + 0x145) | 0)) | 0; // 6f58f0: lea eax, [edx*4 + 0x145]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6f58f7: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f58fb: fild dword ptr [esp + 0x10]
        pc = 0x6f5911; continue; // 6f58ff: jmp 0x6f5911
      case 0x6f5901:
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 6f5901: add eax, 0xf
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f5904: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 6f5907: shl edx, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6f5909: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f590d: fild dword ptr [esp + 0x10]
        pc = 0x6f5911; continue;
      case 0x6f5911:
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x4) | 0)); // 6f5911: fmul qword ptr [esp + 4]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x4d) | 0)); // 6f5915: fadd dword ptr [esi + 0x4d]
        R.m.wf32(((R.esi + 0x4d) | 0) >>> 0, R.st[0]); R.fpop(); // 6f5918: fstp dword ptr [esi + 0x4d]
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6f591b: fld dword ptr [esi + 0x4d]
        R.fcom(R.st[0], 10000.0); R.fpop(); // 6f591e: fcomp qword ptr [0x968910]
        pc = 0x6f58bd; continue; // 6f5924: jmp 0x6f58bd
      case 0x6f5926:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5926: mov al, byte ptr [esi + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6f5929: cmp al, 0xff
        if (R.cLE) { pc = 0x6f59e2; continue; } // 6f592b: jle 0x6f59e2
        pc = 0x6f5931; continue;
      case 0x6f5931:
        R.sub(((R.eax >>> 0) & 0xff), 0x2d, 8); // 6f5931: cmp al, 0x2d
        if (R.cLE) { pc = 0x6f596b; continue; } // 6f5933: jle 0x6f596b
        pc = 0x6f5935; continue;
      case 0x6f5935:
        R.sub(((R.eax >>> 0) & 0xff), 0x41, 8); // 6f5935: cmp al, 0x41
        if (!R.cL) { pc = 0x6f596b; continue; } // 6f5937: jge 0x6f596b
        pc = 0x6f5939; continue;
      case 0x6f5939:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6f5939: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f593c: movsx eax, al
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6f593f: mov dword ptr [esp + 0x10], eax
        R.eax = (((R.m.u8(((R.ecx + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f5943: movsx eax, byte ptr [ecx + 0x34]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f5947: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 5.56; // 6f594b: fmul qword ptr [0x96d798]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6f5951: lea edx, [eax + eax*2]
        R.st[0] = R.st[0] - 255.76; // 6f5954: fsub qword ptr [0x96d790]
        R.eax = (((R.edx * 4 + 0x55) | 0)) | 0; // 6f595a: lea eax, [edx*4 + 0x55]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6f5961: mov dword ptr [esp + 0x10], eax
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 6f5965: fimul dword ptr [esp + 0x10]
        pc = 0x6f5984; continue; // 6f5969: jmp 0x6f5984
      case 0x6f596b:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6f596b: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u8(((R.ecx + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f596e: movsx eax, byte ptr [ecx + 0x34]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6f5972: lea edx, [eax + eax*2]
        R.eax = (((R.edx * 4 + 0x55) | 0)) | 0; // 6f5975: lea eax, [edx*4 + 0x55]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6f597c: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f5980: fild dword ptr [esp + 0x10]
        pc = 0x6f5984; continue;
      case 0x6f5984:
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x4) | 0)); // 6f5984: fmul qword ptr [esp + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5988: mov al, byte ptr [esi + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f598b: test al, al
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x4d) | 0)); // 6f598d: fadd dword ptr [esi + 0x4d]
        R.m.wf32(((R.esi + 0x51) | 0) >>> 0, R.st[0]); R.fpop(); // 6f5990: fstp dword ptr [esi + 0x51]
        if (!R.zf) { pc = 0x6f5af0; continue; } // 6f5993: jne 0x6f5af0
        pc = 0x6f5999; continue;
      case 0x6f5999:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f5999: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f599c: test eax, eax
        if (R.zf) { pc = 0x6f5af0; continue; } // 6f599e: je 0x6f5af0
        pc = 0x6f59a4; continue;
      case 0x6f59a4:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6f59a4: mov ecx, dword ptr [0xb63d28]
        R.push(0x0); // 6f59aa: push 0
        R.push((R.eax >>> 0)); // 6f59ac: push eax
        R.call(0x62c590, { n: 2, thisEcx: true, calleeClean: true }); // 6f59ad: call 0x62c590
        R.sub(((R.eax >>> 0) & 0xffff), 0x1964, 16); // 6f59b2: cmp ax, 0x1964
        if (R.cLE) { pc = 0x6f59bd; continue; } // 6f59b6: jle 0x6f59bd
        pc = 0x6f59b8; continue;
      case 0x6f59b8:
        R.eax = (0x1964) | 0; // 6f59b8: mov eax, 0x1964
        pc = 0x6f59bd; continue;
      case 0x6f59bd:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f59bd: movsx ecx, ax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6f59c0: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f59c4: fild dword ptr [esp + 0x10]
        pc = 0x6f59c8; continue;
      case 0x6f59c8:
        R.fcom(R.st[0], R.f32(((R.esi + 0x51) | 0))); R.fpop(); // 6f59c8: fcomp dword ptr [esi + 0x51]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f59cb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f59cd: test ah, 0x41
        if (!R.zf) { pc = 0x6f5af0; continue; } // 6f59d0: jne 0x6f5af0
        pc = 0x6f59d6; continue;
      case 0x6f59d6:
        R.m.w32(((R.esi + 0x51) | 0) >>> 0, 0x45cb2000); // 6f59d6: mov dword ptr [esi + 0x51], 0x45cb2000
        pc = 0x6f5af0; continue; // 6f59dd: jmp 0x6f5af0
      case 0x6f59e2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f59e2: mov al, byte ptr [esi + 0x21]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6f59e5: cmp al, 0xff
        if (R.cLE) { pc = 0x6f5a89; continue; } // 6f59e7: jle 0x6f5a89
        pc = 0x6f59ed; continue;
      case 0x6f59ed:
        R.sub(((R.eax >>> 0) & 0xff), 0x2d, 8); // 6f59ed: cmp al, 0x2d
        if (R.cLE) { pc = 0x6f5a27; continue; } // 6f59ef: jle 0x6f5a27
        pc = 0x6f59f1; continue;
      case 0x6f59f1:
        R.sub(((R.eax >>> 0) & 0xff), 0x41, 8); // 6f59f1: cmp al, 0x41
        if (!R.cL) { pc = 0x6f5a27; continue; } // 6f59f3: jge 0x6f5a27
        pc = 0x6f59f5; continue;
      case 0x6f59f5:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f59f5: movsx edx, al
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6f59f8: mov eax, dword ptr [esi + 0x6d]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6f59fb: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f59ff: fild dword ptr [esp + 0x10]
        R.eax = (((R.m.u8(((R.eax + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f5a03: movsx eax, byte ptr [eax + 0x34]
        R.st[0] = R.st[0] * 5.56; // 6f5a07: fmul qword ptr [0x96d798]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6f5a0d: lea ecx, [eax + eax*2]
        R.st[0] = R.st[0] - 255.76; // 6f5a10: fsub qword ptr [0x96d790]
        R.edx = (((R.ecx * 4 + 0x55) | 0)) | 0; // 6f5a16: lea edx, [ecx*4 + 0x55]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6f5a1d: mov dword ptr [esp + 0x10], edx
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 6f5a21: fimul dword ptr [esp + 0x10]
        pc = 0x6f5a40; continue; // 6f5a25: jmp 0x6f5a40
      case 0x6f5a27:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6f5a27: mov eax, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u8(((R.eax + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f5a2a: movsx eax, byte ptr [eax + 0x34]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6f5a2e: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx * 4 + 0x55) | 0)) | 0; // 6f5a31: lea edx, [ecx*4 + 0x55]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6f5a38: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f5a3c: fild dword ptr [esp + 0x10]
        pc = 0x6f5a40; continue;
      case 0x6f5a40:
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x4) | 0)); // 6f5a40: fmul qword ptr [esp + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5a44: mov al, byte ptr [esi + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5a47: test al, al
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x4d) | 0)); // 6f5a49: fadd dword ptr [esi + 0x4d]
        R.m.wf32(((R.esi + 0x51) | 0) >>> 0, R.st[0]); R.fpop(); // 6f5a4c: fstp dword ptr [esi + 0x51]
        if (!R.zf) { pc = 0x6f5af0; continue; } // 6f5a4f: jne 0x6f5af0
        pc = 0x6f5a55; continue;
      case 0x6f5a55:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f5a55: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f5a58: test eax, eax
        if (R.zf) { pc = 0x6f5af0; continue; } // 6f5a5a: je 0x6f5af0
        pc = 0x6f5a60; continue;
      case 0x6f5a60:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6f5a60: mov ecx, dword ptr [0xb63d28]
        R.push(0x0); // 6f5a66: push 0
        R.push((R.eax >>> 0)); // 6f5a68: push eax
        R.call(0x62c590, { n: 2, thisEcx: true, calleeClean: true }); // 6f5a69: call 0x62c590
        R.sub(((R.eax >>> 0) & 0xffff), 0x1964, 16); // 6f5a6e: cmp ax, 0x1964
        if (R.cLE) { pc = 0x6f5a79; continue; } // 6f5a72: jle 0x6f5a79
        pc = 0x6f5a74; continue;
      case 0x6f5a74:
        R.eax = (0x1964) | 0; // 6f5a74: mov eax, 0x1964
        pc = 0x6f5a79; continue;
      case 0x6f5a79:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f5a79: movsx eax, ax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6f5a7c: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f5a80: fild dword ptr [esp + 0x10]
        pc = 0x6f59c8; continue; // 6f5a84: jmp 0x6f59c8
      case 0x6f5a89:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5a89: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5a8c: test al, al
        if (R.cL) { pc = 0x6f5aea; continue; } // 6f5a8e: jl 0x6f5aea
        pc = 0x6f5a90; continue;
      case 0x6f5a90:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6f5a90: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u8(((R.ecx + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f5a93: movsx eax, byte ptr [ecx + 0x34]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6f5a97: lea edx, [eax + eax*2]
        R.eax = (((R.edx * 4 + 0x55) | 0)) | 0; // 6f5a9a: lea eax, [edx*4 + 0x55]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6f5aa1: mov dword ptr [esp + 0x10], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5aa5: mov al, byte ptr [esi + 0x1c]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f5aa8: fild dword ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5aac: test al, al
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x4) | 0)); // 6f5aae: fmul qword ptr [esp + 4]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x4d) | 0)); // 6f5ab2: fadd dword ptr [esi + 0x4d]
        R.m.wf32(((R.esi + 0x51) | 0) >>> 0, R.st[0]); R.fpop(); // 6f5ab5: fstp dword ptr [esi + 0x51]
        if (!R.zf) { pc = 0x6f5af0; continue; } // 6f5ab8: jne 0x6f5af0
        pc = 0x6f5aba; continue;
      case 0x6f5aba:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f5aba: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f5abd: test eax, eax
        if (R.zf) { pc = 0x6f5af0; continue; } // 6f5abf: je 0x6f5af0
        pc = 0x6f5ac1; continue;
      case 0x6f5ac1:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6f5ac1: mov ecx, dword ptr [0xb63d28]
        R.push(0x0); // 6f5ac7: push 0
        R.push((R.eax >>> 0)); // 6f5ac9: push eax
        R.call(0x62c590, { n: 2, thisEcx: true, calleeClean: true }); // 6f5aca: call 0x62c590
        R.sub(((R.eax >>> 0) & 0xffff), 0x1964, 16); // 6f5acf: cmp ax, 0x1964
        if (R.cLE) { pc = 0x6f5ada; continue; } // 6f5ad3: jle 0x6f5ada
        pc = 0x6f5ad5; continue;
      case 0x6f5ad5:
        R.eax = (0x1964) | 0; // 6f5ad5: mov eax, 0x1964
        pc = 0x6f5ada; continue;
      case 0x6f5ada:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f5ada: movsx ecx, ax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6f5add: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f5ae1: fild dword ptr [esp + 0x10]
        pc = 0x6f59c8; continue; // 6f5ae5: jmp 0x6f59c8
      case 0x6f5aea:
        R.edx = (R.m.u32(((R.esi + 0x4d) | 0) >>> 0)) | 0; // 6f5aea: mov edx, dword ptr [esi + 0x4d]
        R.m.w32(((R.esi + 0x51) | 0) >>> 0, (R.edx >>> 0)); // 6f5aed: mov dword ptr [esi + 0x51], edx
        pc = 0x6f5af0; continue;
      case 0x6f5af0:
        R.fpush(R.f32(((R.esi + 0x59) | 0))); // 6f5af0: fld dword ptr [esi + 0x59]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x51) | 0)); // 6f5af3: fadd dword ptr [esi + 0x51]
        R.m.wf32(((R.esi + 0x51) | 0) >>> 0, R.st[0]); // 6f5af6: fst dword ptr [esi + 0x51]
        R.fcom(R.st[0], 10000.0); R.fpop(); // 6f5af9: fcomp qword ptr [0x968910]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f5aff: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f5b01: test ah, 0x41
        if (!R.zf) { pc = 0x6f5b0d; continue; } // 6f5b04: jne 0x6f5b0d
        pc = 0x6f5b06; continue;
      case 0x6f5b06:
        R.m.w32(((R.esi + 0x51) | 0) >>> 0, 0x461c4000); // 6f5b06: mov dword ptr [esi + 0x51], 0x461c4000
        pc = 0x6f5b0d; continue;
      case 0x6f5b0d:
        R.esi = (R.pop()) | 0; // 6f5b0d: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f5b0e: add esp, 8
        return R.ret(1); // 6f5b11: ret 4
      default: throw new Error(`f_6f5810: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
