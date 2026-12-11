// 0x6ea760 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 6bab90=0t, 6cb700=3tc, 6f09b0=2tcf, 6f5b20=1tc, 90d130=0, 944c9f=0, 944cff=5t, 945ff0=0f
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6ea760(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ea760;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ea760:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 6ea760: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 6ea766: push ebx
        R.push((R.ebp >>> 0)); // 6ea767: push ebp
        R.push((R.esi >>> 0)); // 6ea768: push esi
        R.push((R.edi >>> 0)); // 6ea769: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6ea76a: mov edi, ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6ea76c: mov ecx, dword ptr [edi]
        R.call(0x6bab90, { n: 0, thisEcx: true, calleeClean: false }); // 6ea76e: call 0x6bab90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea773: test al, al
        if (!R.zf) { pc = 0x6ea7b0; continue; } // 6ea775: jne 0x6ea7b0
        pc = 0x6ea777; continue;
      case 0x6ea777:
        R.ebx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 6ea777: mov ebx, dword ptr [esp + 0x21c]
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 6ea77e: mov eax, dword ptr [esp + 0x220]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6ea785: test bl, bl
        if (!R.zf) { pc = 0x6ea7a0; continue; } // 6ea787: jne 0x6ea7a0
        pc = 0x6ea789; continue;
      case 0x6ea789:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x224) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea789: mov cl, byte ptr [esp + 0x224]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6ea790: cmp cl, al
        if (R.cLE) { pc = 0x6ea7b0; continue; } // 6ea792: jle 0x6ea7b0
        pc = 0x6ea794; continue;
      case 0x6ea794:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6ea794: mov edx, dword ptr [edi]
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.edx + 0x8eaf) | 0) >>> 0), 8); // 6ea796: cmp cl, byte ptr [edx + 0x8eaf]
        if (R.cL) { pc = 0x6ea7b0; continue; } // 6ea79c: jl 0x6ea7b0
        pc = 0x6ea79e; continue;
      case 0x6ea79e:
        pc = 0x6ea7c9; continue; // 6ea79e: jmp 0x6ea7c9
      case 0x6ea7a0:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6ea7a0: cmp bl, 1
        if (!R.zf) { pc = 0x6ea7c9; continue; } // 6ea7a3: jne 0x6ea7c9
        pc = 0x6ea7a5; continue;
      case 0x6ea7a5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x224) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea7a5: mov cl, byte ptr [esp + 0x224]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6ea7ac: cmp cl, al
        if (R.cL) { pc = 0x6ea7bf; continue; } // 6ea7ae: jl 0x6ea7bf
        pc = 0x6ea7b0; continue;
      case 0x6ea7b0:
        R.edi = (R.pop()) | 0; // 6ea7b0: pop edi
        R.esi = (R.pop()) | 0; // 6ea7b1: pop esi
        R.ebp = (R.pop()) | 0; // 6ea7b2: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ea7b3: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6ea7b5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 6ea7b6: add esp, 0x208
        return R.ret(4); // 6ea7bc: ret 0x10
      case 0x6ea7bf:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6ea7bf: mov edx, dword ptr [edi]
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.edx + 0x8eb0) | 0) >>> 0), 8); // 6ea7c1: cmp cl, byte ptr [edx + 0x8eb0]
        if (!R.cLE) { pc = 0x6ea7b0; continue; } // 6ea7c7: jg 0x6ea7b0
        pc = 0x6ea7c9; continue;
      case 0x6ea7c9:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 6ea7c9: mov ecx, dword ptr [esp + 0x228]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6ea7d0: xor ebp, ebp
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ea7d2: cmp ecx, ebp
        if (R.zf) { pc = 0x6ea7e4; continue; } // 6ea7d4: je 0x6ea7e4
        pc = 0x6ea7d6; continue;
      case 0x6ea7d6:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6ea7d6: mov ecx, dword ptr [edi]
        R.push((R.ebp >>> 0)); // 6ea7d8: push ebp
        R.push((R.ebx >>> 0)); // 6ea7d9: push ebx
        R.push((R.eax >>> 0)); // 6ea7da: push eax
        R.call(0x6cb700, { n: 3, thisEcx: true, calleeClean: true }); // 6ea7db: call 0x6cb700
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea7e0: test al, al
        if (R.zf) { pc = 0x6ea7b0; continue; } // 6ea7e2: je 0x6ea7b0
        pc = 0x6ea7e4; continue;
      case 0x6ea7e4:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 6ea7e4: mov eax, dword ptr [edi + 4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6ea7e7: cmp eax, ebp
        if (R.zf) { pc = 0x6ea811; continue; } // 6ea7e9: je 0x6ea811
        pc = 0x6ea7eb; continue;
      case 0x6ea7eb:
        R.eax = (((R.m.u8(((R.eax + 0x29) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ea7eb: movsx eax, byte ptr [eax + 0x29]
        R.eax = (R.add((R.eax >>> 0), 0x19, 32)) | 0; // 6ea7ef: add eax, 0x19
        R.push((R.eax >>> 0)); // 6ea7f2: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea7f3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea7f8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea7fb: test eax, eax
        if (!R.zf) { pc = 0x6ea811; continue; } // 6ea7fd: jne 0x6ea811
        pc = 0x6ea7ff; continue;
      case 0x6ea7ff:
        R.m.w16(((R.edi + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x8) | 0) >>> 0), 0xffb5, 16)); // 6ea7ff: add word ptr [edi + 8], -0x4b
        R.edi = (R.pop()) | 0; // 6ea804: pop edi
        R.esi = (R.pop()) | 0; // 6ea805: pop esi
        R.ebp = (R.pop()) | 0; // 6ea806: pop ebp
        R.ebx = (R.pop()) | 0; // 6ea807: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 6ea808: add esp, 0x208
        return R.ret(4); // 6ea80e: ret 0x10
      case 0x6ea811:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6ea811: mov edx, dword ptr [edi]
        R.edx = (R.add((R.edx >>> 0), 0x4796, 32)) | 0; // 6ea813: add edx, 0x4796
        if (!R.zf) { pc = 0x6ea888; continue; } // 6ea819: jne 0x6ea888
        pc = 0x6ea81b; continue;
      case 0x6ea81b:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6ea81b: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 6ea81f: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 6ea826: push ecx
        R.push((R.edx >>> 0)); // 6ea827: push edx
        R.push((R.ebp >>> 0)); // 6ea828: push ebp
        R.push((R.ebp >>> 0)); // 6ea829: push ebp
        R.push(0xa15e10); // 6ea82a: push 0xa15e10
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6ea82f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ea834: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 6ea837: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 6ea83b: lea ecx, [esp + 0x118]
        R.push(0x408); // 6ea842: push 0x408
        R.push((R.eax >>> 0)); // 6ea847: push eax
        R.push((R.ecx >>> 0)); // 6ea848: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6ea849: call 0x90d130
        R.push((R.eax >>> 0)); // 6ea84e: push eax
        R.push(0x9870e8); // 6ea84f: push 0x9870e8
        R.push(0xae24d0); // 6ea854: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6ea859: call 0x944c9f
        R.push((R.ebp >>> 0)); // 6ea85e: push ebp
        R.push(0xae24d0); // 6ea85f: push 0xae24d0
        R.push(0x9870e0); // 6ea864: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6ea869: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6ea86e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 6ea871: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6ea877: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6ea87c: call 0x5a8f60
        R.push(0xffffffff); // 6ea881: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6ea883: call 0x945934
        pc = 0x6ea888; continue;
      case 0x6ea888:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ea888: movsx ecx, bl
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6ea88b: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ea892: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6ea894: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ea897: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6ea899: lea eax, [eax + eax*4]
        R.esi = (((R.edx + R.eax * 8) | 0)) | 0; // 6ea89c: lea esi, [edx + eax*8]
        pc = 0x6ea89f; continue;
      case 0x6ea89f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea89f: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea8a2: test al, al
        if (R.cL) { pc = 0x6eaafe; continue; } // 6ea8a4: jl 0x6eaafe
        pc = 0x6ea8aa; continue;
      case 0x6ea8aa:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 6ea8aa: mov ecx, dword ptr [esp + 0x228]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 6ea8b1: cmp esi, ecx
        if (R.zf) { pc = 0x6eaafe; continue; } // 6ea8b3: je 0x6eaafe
        pc = 0x6ea8b9; continue;
      case 0x6ea8b9:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ea8b9: test ecx, ecx
        if (R.zf) { pc = 0x6ea907; continue; } // 6ea8bb: je 0x6ea907
        pc = 0x6ea8bd; continue;
      case 0x6ea8bd:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6ea8bd: test bl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ea8bf: sete dl
        R.push((R.edx >>> 0)); // 6ea8c2: push edx
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6ea8c3: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea8c8: test al, al
        if (R.zf) { pc = 0x6eaafe; continue; } // 6ea8ca: je 0x6eaafe
        pc = 0x6ea8d0; continue;
      case 0x6ea8d0:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 6ea8d0: mov eax, dword ptr [esp + 0x224]
        R.ecx = ((R.esi >>> 0)) | 0; // 6ea8d7: mov ecx, esi
        R.push((R.eax >>> 0)); // 6ea8d9: push eax
        R.push(0x4); // 6ea8da: push 4
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6ea8dc: call 0x6f09b0
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6ea8e1: fstp dword ptr [esp + 0x10]
        R.push(0x4); // 6ea8e5: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea8e7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea8ec: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6ea8ef: inc eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6ea8f0: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6ea8f4: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); R.fpop(); // 6ea8f8: fcomp dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ea8fc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ea8fe: test ah, 1
        if (!R.zf) { pc = 0x6eaafe; continue; } // 6ea901: jne 0x6eaafe
        pc = 0x6ea907; continue;
      case 0x6ea907:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6ea907: test bl, bl
        if (!R.zf) { pc = 0x6eaa07; continue; } // 6ea909: jne 0x6eaa07
        pc = 0x6ea90f; continue;
      case 0x6ea90f:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6ea90f: mov ecx, dword ptr [edi]
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ea911: movsx eax, byte ptr [esi + 0x103]
        R.edx = (((R.m.u8(((R.ecx + 0x8eaf) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ea918: movsx edx, byte ptr [ecx + 0x8eaf]
        R.edx = (R.sub((R.edx >>> 0), 0x2, 32)) | 0; // 6ea91f: sub edx, 2
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6ea922: cmp eax, edx
        if (!R.zf) { pc = 0x6ea948; continue; } // 6ea924: jne 0x6ea948
        pc = 0x6ea926; continue;
      case 0x6ea926:
        R.eax = (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ea926: movsx eax, byte ptr [esi + 0x107]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6ea92d: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx + 0x1f4) | 0)) | 0; // 6ea930: lea edx, [ecx + ecx + 0x1f4]
        R.push((R.edx >>> 0)); // 6ea937: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea938: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea93d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea940: test eax, eax
        if (R.zf) { pc = 0x6eab1d; continue; } // 6ea942: je 0x6eab1d
        pc = 0x6ea948; continue;
      case 0x6ea948:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6ea948: mov eax, dword ptr [edi]
        R.edx = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ea94a: movsx edx, byte ptr [esi + 0x103]
        R.ecx = (((R.m.u8(((R.eax + 0x8eaf) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ea951: movsx ecx, byte ptr [eax + 0x8eaf]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6ea958: dec ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6ea959: cmp edx, ecx
        if (!R.zf) { pc = 0x6ea993; continue; } // 6ea95b: jne 0x6ea993
        pc = 0x6ea95d; continue;
      case 0x6ea95d:
        R.eax = (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ea95d: movsx eax, byte ptr [esi + 0x107]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6ea964: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6ea968: fild dword ptr [esp + 0x10]
        R.fpush(3.0); // 6ea96c: fld qword ptr [0x968930]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6ea972: call 0x945ff0
        R.st[0] = R.st[0] + 25.0; // 6ea977: fadd qword ptr [0x968890]
        R.ftol(); // 6ea97d: call 0x945640
        R.push((R.eax >>> 0)); // 6ea982: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea983: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea988: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea98b: test eax, eax
        if (R.zf) { pc = 0x6eab31; continue; } // 6ea98d: je 0x6eab31
        pc = 0x6ea993; continue;
      case 0x6ea993:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6ea993: mov ecx, dword ptr [edi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea995: mov dl, byte ptr [esi + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.ecx + 0x8eaf) | 0) >>> 0), 8); // 6ea99b: cmp dl, byte ptr [ecx + 0x8eaf]
        if (!R.zf) { pc = 0x6ea9d3; continue; } // 6ea9a1: jne 0x6ea9d3
        pc = 0x6ea9a3; continue;
      case 0x6ea9a3:
        R.push(0x3); // 6ea9a3: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea9a5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea9aa: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea9ad: test eax, eax
        if (R.zf) { pc = 0x6ea9d3; continue; } // 6ea9af: je 0x6ea9d3
        pc = 0x6ea9b1; continue;
      case 0x6ea9b1:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea9b1: mov bl, byte ptr [esi + 0x107]
        R.push(0x12); // 6ea9b7: push 0x12
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea9b9: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ea9be: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea9c1: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6ea9c4: cmp ecx, eax
        if (R.cL) { pc = 0x6eab45; continue; } // 6ea9c6: jl 0x6eab45
        pc = 0x6ea9cc; continue;
      case 0x6ea9cc:
        R.ebx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 6ea9cc: mov ebx, dword ptr [esp + 0x21c]
        pc = 0x6ea9d3; continue;
      case 0x6ea9d3:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6ea9d3: mov edx, dword ptr [edi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea9d5: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edx + 0x8eaf) | 0) >>> 0), 8); // 6ea9db: cmp al, byte ptr [edx + 0x8eaf]
        if (R.cLE) { pc = 0x6eaafe; continue; } // 6ea9e1: jle 0x6eaafe
        pc = 0x6ea9e7; continue;
      case 0x6ea9e7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea9e7: mov bl, byte ptr [esi + 0x107]
        R.push(0x64); // 6ea9ed: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea9ef: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ea9f4: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea9f7: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6ea9fa: cmp ecx, eax
        if (R.cL) { pc = 0x6eab4a; continue; } // 6ea9fc: jl 0x6eab4a
        pc = 0x6eaa02; continue;
      case 0x6eaa02:
        pc = 0x6eaaf7; continue; // 6eaa02: jmp 0x6eaaf7
      case 0x6eaa07:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6eaa07: cmp bl, 1
        if (!R.zf) { pc = 0x6eaafe; continue; } // 6eaa0a: jne 0x6eaafe
        pc = 0x6eaa10; continue;
      case 0x6eaa10:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6eaa10: mov edx, dword ptr [edi]
        R.ecx = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eaa12: movsx ecx, byte ptr [esi + 0x103]
        R.eax = (((R.m.u8(((R.edx + 0x8eb0) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eaa19: movsx eax, byte ptr [edx + 0x8eb0]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6eaa20: add eax, 2
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6eaa23: cmp ecx, eax
        if (!R.zf) { pc = 0x6eaa49; continue; } // 6eaa25: jne 0x6eaa49
        pc = 0x6eaa27; continue;
      case 0x6eaa27:
        R.eax = (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eaa27: movsx eax, byte ptr [esi + 0x107]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6eaa2e: lea edx, [eax + eax*2]
        R.eax = (((R.edx + R.edx + 0x1f4) | 0)) | 0; // 6eaa31: lea eax, [edx + edx + 0x1f4]
        R.push((R.eax >>> 0)); // 6eaa38: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eaa39: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eaa3e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eaa41: test eax, eax
        if (R.zf) { pc = 0x6eab31; continue; } // 6eaa43: je 0x6eab31
        pc = 0x6eaa49; continue;
      case 0x6eaa49:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6eaa49: mov ecx, dword ptr [edi]
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eaa4b: movsx eax, byte ptr [esi + 0x103]
        R.edx = (((R.m.u8(((R.ecx + 0x8eb0) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eaa52: movsx edx, byte ptr [ecx + 0x8eb0]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6eaa59: inc edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6eaa5a: cmp eax, edx
        if (!R.zf) { pc = 0x6eaa94; continue; } // 6eaa5c: jne 0x6eaa94
        pc = 0x6eaa5e; continue;
      case 0x6eaa5e:
        R.ecx = (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eaa5e: movsx ecx, byte ptr [esi + 0x107]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6eaa65: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6eaa69: fild dword ptr [esp + 0x10]
        R.fpush(3.0); // 6eaa6d: fld qword ptr [0x968930]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6eaa73: call 0x945ff0
        R.st[0] = R.st[0] + 25.0; // 6eaa78: fadd qword ptr [0x968890]
        R.ftol(); // 6eaa7e: call 0x945640
        R.push((R.eax >>> 0)); // 6eaa83: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eaa84: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eaa89: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eaa8c: test eax, eax
        if (R.zf) { pc = 0x6eab31; continue; } // 6eaa8e: je 0x6eab31
        pc = 0x6eaa94; continue;
      case 0x6eaa94:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6eaa94: mov edx, dword ptr [edi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eaa96: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edx + 0x8eb0) | 0) >>> 0), 8); // 6eaa9c: cmp al, byte ptr [edx + 0x8eb0]
        if (!R.zf) { pc = 0x6eaad0; continue; } // 6eaaa2: jne 0x6eaad0
        pc = 0x6eaaa4; continue;
      case 0x6eaaa4:
        R.push(0x3); // 6eaaa4: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eaaa6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eaaab: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eaaae: test eax, eax
        if (R.zf) { pc = 0x6eaad0; continue; } // 6eaab0: je 0x6eaad0
        pc = 0x6eaab2; continue;
      case 0x6eaab2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eaab2: mov bl, byte ptr [esi + 0x107]
        R.push(0x12); // 6eaab8: push 0x12
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eaaba: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eaabf: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eaac2: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6eaac5: cmp ecx, eax
        if (R.cL) { pc = 0x6eab45; continue; } // 6eaac7: jl 0x6eab45
        pc = 0x6eaac9; continue;
      case 0x6eaac9:
        R.ebx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 6eaac9: mov ebx, dword ptr [esp + 0x21c]
        pc = 0x6eaad0; continue;
      case 0x6eaad0:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6eaad0: mov edx, dword ptr [edi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eaad2: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edx + 0x8eb0) | 0) >>> 0), 8); // 6eaad8: cmp al, byte ptr [edx + 0x8eb0]
        if (!R.cL) { pc = 0x6eaafe; continue; } // 6eaade: jge 0x6eaafe
        pc = 0x6eaae0; continue;
      case 0x6eaae0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eaae0: mov bl, byte ptr [esi + 0x107]
        R.push(0x64); // 6eaae6: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eaae8: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eaaed: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eaaf0: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6eaaf3: cmp ecx, eax
        if (R.cL) { pc = 0x6eab4a; continue; } // 6eaaf5: jl 0x6eab4a
        pc = 0x6eaaf7; continue;
      case 0x6eaaf7:
        R.ebx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 6eaaf7: mov ebx, dword ptr [esp + 0x21c]
        pc = 0x6eaafe; continue;
      case 0x6eaafe:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6eaafe: inc ebp
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6eaaff: add esi, 0x1be
        R.sub((R.ebp >>> 0), 0x14, 32); // 6eab05: cmp ebp, 0x14
        if (R.cL) { pc = 0x6ea89f; continue; } // 6eab08: jl 0x6ea89f
        pc = 0x6eab0e; continue;
      case 0x6eab0e:
        R.edi = (R.pop()) | 0; // 6eab0e: pop edi
        R.esi = (R.pop()) | 0; // 6eab0f: pop esi
        R.ebp = (R.pop()) | 0; // 6eab10: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eab11: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6eab13: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 6eab14: add esp, 0x208
        return R.ret(4); // 6eab1a: ret 0x10
      case 0x6eab1d:
        R.m.w16(((R.edi + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x8) | 0) >>> 0), 0xffe7, 16)); // 6eab1d: add word ptr [edi + 8], -0x19
        R.eax = ((R.esi >>> 0)) | 0; // 6eab22: mov eax, esi
        R.edi = (R.pop()) | 0; // 6eab24: pop edi
        R.esi = (R.pop()) | 0; // 6eab25: pop esi
        R.ebp = (R.pop()) | 0; // 6eab26: pop ebp
        R.ebx = (R.pop()) | 0; // 6eab27: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 6eab28: add esp, 0x208
        return R.ret(4); // 6eab2e: ret 0x10
      case 0x6eab31:
        R.m.w16(((R.edi + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x8) | 0) >>> 0), 0xfff1, 16)); // 6eab31: add word ptr [edi + 8], -0xf
        R.eax = ((R.esi >>> 0)) | 0; // 6eab36: mov eax, esi
        R.edi = (R.pop()) | 0; // 6eab38: pop edi
        R.esi = (R.pop()) | 0; // 6eab39: pop esi
        R.ebp = (R.pop()) | 0; // 6eab3a: pop ebp
        R.ebx = (R.pop()) | 0; // 6eab3b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 6eab3c: add esp, 0x208
        return R.ret(4); // 6eab42: ret 0x10
      case 0x6eab45:
        R.m.w16(((R.edi + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x8) | 0) >>> 0), 0xf, 16)); // 6eab45: add word ptr [edi + 8], 0xf
        pc = 0x6eab4a; continue;
      case 0x6eab4a:
        R.eax = ((R.esi >>> 0)) | 0; // 6eab4a: mov eax, esi
        R.edi = (R.pop()) | 0; // 6eab4c: pop edi
        R.esi = (R.pop()) | 0; // 6eab4d: pop esi
        R.ebp = (R.pop()) | 0; // 6eab4e: pop ebp
        R.ebx = (R.pop()) | 0; // 6eab4f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 6eab50: add esp, 0x208
        return R.ret(4); // 6eab56: ret 0x10
      default: throw new Error(`f_6ea760: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
