// 0x73e870 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2e10=2tcf, 4a4850=1tc, 53b900=1, 547790=2, 5477d0=2, 547810=2, 547840=2, 736c00=7tc, 738340=5c, 7386f0=6c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_73e870(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x73e870;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x73e870:
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 73e870: sub esp, 0x20
        R.push((R.ebx >>> 0)); // 73e873: push ebx
        R.push((R.ebp >>> 0)); // 73e874: push ebp
        R.push((R.esi >>> 0)); // 73e875: push esi
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 73e876: mov esi, dword ptr [esp + 0x30]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 73e87a: xor ebx, ebx
        R.push((R.edi >>> 0)); // 73e87c: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 73e87d: test esi, esi
        R.edi = ((R.ecx >>> 0)) | 0; // 73e87f: mov edi, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 73e881: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 73e885: mov dword ptr [esp + 0x28], ebx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x3fd00000); // 73e889: mov dword ptr [esp + 0x2c], 0x3fd00000
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 73e891: mov dword ptr [esp + 0x20], ebx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ff00000); // 73e895: mov dword ptr [esp + 0x24], 0x3ff00000
        if (R.zf) { pc = 0x741011; continue; } // 73e89d: je 0x741011
        pc = 0x73e8a3; continue;
      case 0x73e8a3:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 73e8a3: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73e8a9: test eax, eax
        if (R.zf) { pc = 0x741011; continue; } // 73e8ab: je 0x741011
        pc = 0x73e8b1; continue;
      case 0x73e8b1:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 73e8b1: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 73e8b4: test ecx, ecx
        if (R.zf) { pc = 0x741011; continue; } // 73e8b6: je 0x741011
        pc = 0x73e8bc; continue;
      case 0x73e8bc:
        R.push((R.esi >>> 0)); // 73e8bc: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 73e8bd: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73e8c2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73e8c5: test eax, eax
        if (!R.zf) { pc = 0x73e8e6; continue; } // 73e8c7: jne 0x73e8e6
        pc = 0x73e8c9; continue;
      case 0x73e8c9:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 73e8c9: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73e8cc: test eax, eax
        if (R.zf) { pc = 0x741011; continue; } // 73e8ce: je 0x741011
        pc = 0x73e8d4; continue;
      case 0x73e8d4:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 73e8d4: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 73e8d6: mov ecx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 73e8dc: cmp dword ptr [ecx + eax*4], 0
        if (R.zf) { pc = 0x741011; continue; } // 73e8e0: je 0x741011
        pc = 0x73e8e6; continue;
      case 0x73e8e6:
        R.push((R.esi >>> 0)); // 73e8e6: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 73e8e7: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73e8ec: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73e8ef: test eax, eax
        if (!R.zf) { pc = 0x73e910; continue; } // 73e8f1: jne 0x73e910
        pc = 0x73e8f3; continue;
      case 0x73e8f3:
        R.edx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 73e8f3: mov edx, dword ptr [esi + 0x57]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 73e8f6: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 73e8fc: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 73e8fe: mov edx, dword ptr [ecx + eax*4]
        R.ebx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 73e901: mov ebx, dword ptr [edx + 8]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 73e904: test ebx, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 73e906: mov dword ptr [esp + 0x18], ebx
        if (R.zf) { pc = 0x741011; continue; } // 73e90a: je 0x741011
        pc = 0x73e910; continue;
      case 0x73e910:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 73e910: mov eax, dword ptr [esi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73e916: test eax, eax
        if (R.zf) { pc = 0x73e939; continue; } // 73e918: je 0x73e939
        pc = 0x73e91a; continue;
      case 0x73e91a:
        R.eax = (((R.m.u8(((R.eax + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 73e91a: movsx eax, byte ptr [eax + 0x57]
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 73e91e: sub eax, 0xa
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 73e921: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 73e925: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.05; // 73e929: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 1.0; // 73e92f: fadd qword ptr [0x967890]
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 73e935: fstp qword ptr [esp + 0x28]
        pc = 0x73e939; continue;
      case 0x73e939:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 73e939: test ebx, ebx
        if (R.zf) { pc = 0x73e94d; continue; } // 73e93b: je 0x73e94d
        pc = 0x73e93d; continue;
      case 0x73e93d:
        R.push(0x3); // 73e93d: push 3
        R.push((R.esi >>> 0)); // 73e93f: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 73e940: mov ecx, ebx
        R.call(0x4a2e10, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 73e942: call 0x4a2e10
        R.m.wf32(((R.esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 73e947: fstp dword ptr [esp + 0x34]
        pc = 0x73e955; continue; // 73e94b: jmp 0x73e955
      case 0x73e94d:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 73e94d: mov dword ptr [esp + 0x34], 0
        pc = 0x73e955; continue;
      case 0x73e955:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73e955: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 67.0; // 73e959: fmul dword ptr [0x96d8a8]
        R.ftol(); // 73e95f: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 73e964: mov ebp, dword ptr [esp + 0x38]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 73e968: mov dword ptr [esp + 0x10], eax
        R.sub(((R.ebp >>> 0) & 0xffff), 0x3c, 16); // 73e96c: cmp bp, 0x3c
        if (R.zf) { pc = 0x740da2; continue; } // 73e970: je 0x740da2
        pc = 0x73e976; continue;
      case 0x73e976:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x3d, 16); // 73e976: cmp bp, 0x3d
        if (R.zf) { pc = 0x740da2; continue; } // 73e97a: je 0x740da2
        pc = 0x73e980; continue;
      case 0x73e980:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x63, 16); // 73e980: cmp bp, 0x63
        if (R.zf) { pc = 0x740a8d; continue; } // 73e984: je 0x740a8d
        pc = 0x73e98a; continue;
      case 0x73e98a:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x5b, 16); // 73e98a: cmp bp, 0x5b
        if (R.zf) { pc = 0x740a8d; continue; } // 73e98e: je 0x740a8d
        pc = 0x73e994; continue;
      case 0x73e994:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x61, 16); // 73e994: cmp bp, 0x61
        if (R.zf) { pc = 0x740a8d; continue; } // 73e998: je 0x740a8d
        pc = 0x73e99e; continue;
      case 0x73e99e:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x62, 16); // 73e99e: cmp bp, 0x62
        if (R.zf) { pc = 0x74070e; continue; } // 73e9a2: je 0x74070e
        pc = 0x73e9a8; continue;
      case 0x73e9a8:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x5d, 16); // 73e9a8: cmp bp, 0x5d
        if (R.zf) { pc = 0x74070e; continue; } // 73e9ac: je 0x74070e
        pc = 0x73e9b2; continue;
      case 0x73e9b2:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x5f, 16); // 73e9b2: cmp bp, 0x5f
        if (!R.zf) { pc = 0x73ed17; continue; } // 73e9b6: jne 0x73ed17
        pc = 0x73e9bc; continue;
      case 0x73e9bc:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73e9bc: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 73e9be: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 73e9c1: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73e9c4: mov eax, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 73e9c9: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 73e9cb: mov ax, word ptr [edx + ecx + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 73e9d0: test al, 4
        if (R.zf) { pc = 0x73e9e6; continue; } // 73e9d2: je 0x73e9e6
        pc = 0x73e9d4; continue;
      case 0x73e9d4:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 73e9d4: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ff80000); // 73e9dc: mov dword ptr [esp + 0x24], 0x3ff80000
        pc = 0x73e9fa; continue; // 73e9e4: jmp 0x73e9fa
      case 0x73e9e6:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 73e9e6: test al, 8
        if (R.zf) { pc = 0x73e9fa; continue; } // 73e9e8: je 0x73e9fa
        pc = 0x73e9ea; continue;
      case 0x73e9ea:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x9999999a); // 73e9ea: mov dword ptr [esp + 0x20], 0x9999999a
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ff19999); // 73e9f2: mov dword ptr [esp + 0x24], 0x3ff19999
        pc = 0x73e9fa; continue;
      case 0x73e9fa:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 73e9fa: mov ebx, dword ptr [esp + 0x3c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 73e9fe: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73ea01: dec eax
        if (R.zf) { pc = 0x73eb6e; continue; } // 73ea02: je 0x73eb6e
        pc = 0x73ea08; continue;
      case 0x73ea08:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73ea08: dec eax
        if (R.zf) { pc = 0x73eaac; continue; } // 73ea09: je 0x73eaac
        pc = 0x73ea0f; continue;
      case 0x73ea0f:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73ea0f: dec eax
        if (!R.zf) { pc = 0x741011; continue; } // 73ea10: jne 0x741011
        pc = 0x73ea16; continue;
      case 0x73ea16:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73ea16: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] - 5.0; // 73ea1a: fsub dword ptr [0x968990]
        R.push(0xffffff9c); // 73ea20: push -0x64
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 73ea22: fstp dword ptr [esp + 0x3c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73ea26: call 0x90cfc0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 73ea2b: mov dword ptr [esp + 0x40], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73ea2f: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 73ea32: fild dword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x38) | 0))); R.fpop(); // 73ea36: fcomp dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73ea3a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 73ea3c: test ah, 0x41
        if (!R.zf) { pc = 0x73ea8c; continue; } // 73ea3f: jne 0x73ea8c
        pc = 0x73ea41; continue;
      case 0x73ea41:
        R.edx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 73ea41: movsx edx, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 73ea46: mov dword ptr [esp + 0x3c], edx
        R.push((R.ebx >>> 0)); // 73ea4a: push ebx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 73ea4b: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 73ea4f: fmul qword ptr [esp + 0x24]
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 73ea53: fstp qword ptr [esp + 0x24]
        R.fpush(R.f64(((R.esp + 0x24) | 0))); // 73ea57: fld qword ptr [esp + 0x24]
        R.ftol(); // 73ea5b: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73ea60: mov ebp, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73ea64: push eax
        R.push(0x5f); // 73ea65: push 0x5f
        R.push((R.ebp >>> 0)); // 73ea67: push ebp
        R.push((R.esi >>> 0)); // 73ea68: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73ea69: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73ea6b: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73ea70: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73ea74: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 73ea78: push 0
        R.push((R.ebx >>> 0)); // 73ea7a: push ebx
        R.ftol(); // 73ea7b: call 0x945640
        R.push((R.eax >>> 0)); // 73ea80: push eax
        R.push(0x5f); // 73ea81: push 0x5f
        R.push((R.ebp >>> 0)); // 73ea83: push ebp
        R.push((R.esi >>> 0)); // 73ea84: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73ea85: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73ea87: call 0x7386f0
        pc = 0x73ea8c; continue;
      case 0x73ea8c:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73ea8c: mov eax, dword ptr [esp + 0x34]
        R.push(0x0); // 73ea90: push 0
        R.push(0x0); // 73ea92: push 0
        R.push((R.ebx >>> 0)); // 73ea94: push ebx
        R.push((R.eax >>> 0)); // 73ea95: push eax
        R.push(0x4); // 73ea96: push 4
        R.push(0x5f); // 73ea98: push 0x5f
        R.push((R.esi >>> 0)); // 73ea9a: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73ea9b: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73ea9d: call 0x736c00
        R.edi = (R.pop()) | 0; // 73eaa2: pop edi
        R.esi = (R.pop()) | 0; // 73eaa3: pop esi
        R.ebp = (R.pop()) | 0; // 73eaa4: pop ebp
        R.ebx = (R.pop()) | 0; // 73eaa5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73eaa6: add esp, 0x20
        return R.ret(4); // 73eaa9: ret 0x10
      case 0x73eaac:
        R.ecx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 73eaac: movsx ecx, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 73eab1: mov dword ptr [esp + 0x3c], ecx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 73eab5: fild dword ptr [esp + 0x3c]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 73eab9: fst qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 73eabd: fmul qword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 73eac1: fst qword ptr [esp + 0x20]
        R.st[0] = -R.st[0]; // 73eac5: fchs 
        R.fpush(0.0); // 73eac7: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73eacd: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73eacf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73ead1: test ah, 1
        if (R.zf) { pc = 0x73eade; continue; } // 73ead4: je 0x73eade
        pc = 0x73ead6; continue;
      case 0x73ead6:
        R.fpop(); // 73ead6: fstp st(0)
        R.fpush(0.0); // 73ead8: fld qword ptr [0x9689a0]
        pc = 0x73eade; continue;
      case 0x73eade:
        R.push((R.ebx >>> 0)); // 73eade: push ebx
        R.ftol(); // 73eadf: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73eae4: mov ebp, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73eae8: push eax
        R.push(0x5f); // 73eae9: push 0x5f
        R.push((R.ebp >>> 0)); // 73eaeb: push ebp
        R.push((R.esi >>> 0)); // 73eaec: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73eaed: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73eaef: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73eaf4: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73eaf8: fmul qword ptr [esp + 0x28]
        R.st[0] = -R.st[0]; // 73eafc: fchs 
        R.fpush(0.0); // 73eafe: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73eb04: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73eb06: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73eb08: test ah, 1
        if (R.zf) { pc = 0x73eb15; continue; } // 73eb0b: je 0x73eb15
        pc = 0x73eb0d; continue;
      case 0x73eb0d:
        R.fpop(); // 73eb0d: fstp st(0)
        R.fpush(0.0); // 73eb0f: fld qword ptr [0x9689a0]
        pc = 0x73eb15; continue;
      case 0x73eb15:
        R.push(0x0); // 73eb15: push 0
        R.push((R.ebx >>> 0)); // 73eb17: push ebx
        R.ftol(); // 73eb18: call 0x945640
        R.push((R.eax >>> 0)); // 73eb1d: push eax
        R.push(0x5f); // 73eb1e: push 0x5f
        R.push((R.ebp >>> 0)); // 73eb20: push ebp
        R.push((R.esi >>> 0)); // 73eb21: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73eb22: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73eb24: call 0x7386f0
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 73eb29: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * -0.25; // 73eb2d: fmul qword ptr [0x96d218]
        R.fpush(0.0); // 73eb33: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73eb39: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73eb3b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73eb3d: test ah, 1
        if (R.zf) { pc = 0x73eb4a; continue; } // 73eb40: je 0x73eb4a
        pc = 0x73eb42; continue;
      case 0x73eb42:
        R.fpop(); // 73eb42: fstp st(0)
        R.fpush(0.0); // 73eb44: fld qword ptr [0x9689a0]
        pc = 0x73eb4a; continue;
      case 0x73eb4a:
        R.push(0x0); // 73eb4a: push 0
        R.ftol(); // 73eb4c: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 73eb51: mov edx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 73eb55: push eax
        R.push((R.ebx >>> 0)); // 73eb56: push ebx
        R.push((R.edx >>> 0)); // 73eb57: push edx
        R.push(0x8); // 73eb58: push 8
        R.push(0x5f); // 73eb5a: push 0x5f
        R.push((R.esi >>> 0)); // 73eb5c: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73eb5d: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73eb5f: call 0x736c00
        R.edi = (R.pop()) | 0; // 73eb64: pop edi
        R.esi = (R.pop()) | 0; // 73eb65: pop esi
        R.ebp = (R.pop()) | 0; // 73eb66: pop ebp
        R.ebx = (R.pop()) | 0; // 73eb67: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73eb68: add esp, 0x20
        return R.ret(4); // 73eb6b: ret 0x10
      case 0x73eb6e:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 73eb6e: movsx eax, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 73eb73: mov dword ptr [esp + 0x3c], eax
        R.push((R.ebx >>> 0)); // 73eb77: push ebx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 73eb78: fild dword ptr [esp + 0x40]
        R.m.wf64(((R.esp + 0x14) | 0) >>> 0, R.st[0]); // 73eb7c: fst qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 73eb80: fmul qword ptr [esp + 0x24]
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 73eb84: fstp qword ptr [esp + 0x24]
        R.fpush(R.f64(((R.esp + 0x24) | 0))); // 73eb88: fld qword ptr [esp + 0x24]
        R.ftol(); // 73eb8c: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73eb91: mov ebp, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73eb95: push eax
        R.push(0x5f); // 73eb96: push 0x5f
        R.push((R.ebp >>> 0)); // 73eb98: push ebp
        R.push((R.esi >>> 0)); // 73eb99: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73eb9a: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73eb9c: call 0x738340
        R.push(0x64); // 73eba1: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73eba3: call 0x90cfc0
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 73eba8: mov dword ptr [esp + 0x44], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73ebac: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 73ebaf: fild dword ptr [esp + 0x40]
        R.fcom(R.st[0], R.f32(((R.esp + 0x34) | 0))); R.fpop(); // 73ebb3: fcomp dword ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73ebb7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73ebb9: test ah, 1
        if (R.zf) { pc = 0x73ec78; continue; } // 73ebbc: je 0x73ec78
        pc = 0x73ebc2; continue;
      case 0x73ebc2:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 73ebc2: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 73ebc6: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 73ebc7: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73ebcc: test eax, eax
        if (R.zf) { pc = 0x73ec78; continue; } // 73ebce: je 0x73ec78
        pc = 0x73ebd4; continue;
      case 0x73ebd4:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 73ebd4: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 73ebd8: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 73ebd9: call 0x4a4850
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x19, 8); // 73ebde: cmp byte ptr [eax + 4], 0x19
        if (!R.cf) { pc = 0x73ec78; continue; } // 73ebe2: jae 0x73ec78
        pc = 0x73ebe8; continue;
      case 0x73ebe8:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73ebe8: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73ebea: mov ecx, dword ptr [0xb67a44]
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73ebf0: fld qword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73ebf4: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73ebf6: lea edx, [eax + eax*8]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73ebf9: fmul qword ptr [esp + 0x28]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73ebfd: lea eax, [eax + edx*8]
        R.push(0x1); // 73ec00: push 1
        R.push((R.ebx >>> 0)); // 73ec02: push ebx
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xf7, 8)); // 73ec03: and byte ptr [eax + ecx + 0xe], 0xf7
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 73ec08: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73ec0c: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73ec0e: mov ecx, dword ptr [0xb67a44]
        R.st[0] = R.st[0] + 500.0; // 73ec14: fadd qword ptr [0x968878]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73ec1a: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73ec1c: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73ec1f: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xef, 8)); // 73ec22: and byte ptr [eax + ecx + 0xe], 0xef
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 73ec27: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73ec2b: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73ec2d: mov ecx, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73ec33: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73ec35: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73ec38: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xdf, 8)); // 73ec3b: and byte ptr [eax + ecx + 0xe], 0xdf
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 73ec40: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73ec44: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73ec46: mov ecx, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73ec4c: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73ec4e: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73ec51: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xbf, 8)); // 73ec54: and byte ptr [eax + ecx + 0xe], 0xbf
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 73ec59: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73ec5d: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73ec5f: mov ecx, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73ec65: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73ec67: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73ec6a: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) | 0x4, 8)); // 73ec6d: or byte ptr [eax + ecx + 0xe], 4
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 73ec72: lea eax, [eax + ecx + 0xe]
        pc = 0x73ec83; continue; // 73ec76: jmp 0x73ec83
      case 0x73ec78:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73ec78: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73ec7c: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 73ec80: push 0
        R.push((R.ebx >>> 0)); // 73ec82: push ebx
        pc = 0x73ec83; continue;
      case 0x73ec83:
        R.ftol(); // 73ec83: call 0x945640
        R.push((R.eax >>> 0)); // 73ec88: push eax
        R.push(0x5f); // 73ec89: push 0x5f
        R.push((R.ebp >>> 0)); // 73ec8b: push ebp
        R.push((R.esi >>> 0)); // 73ec8c: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73ec8d: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73ec8f: call 0x7386f0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73ec94: mov eax, dword ptr [esi]
        R.ebp = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73ec96: mov ebp, dword ptr [0xb67a44]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 73ec9c: fld qword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 73eca0: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73eca3: lea edx, [eax + eax*8]
        R.st[0] = R.st[0] * 0.25; // 73eca6: fmul qword ptr [0x9689e0]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73ecac: lea eax, [eax + edx*8]
        R.edx = (((R.eax + R.ecx + 0xa) | 0)) | 0; // 73ecaf: lea edx, [eax + ecx + 0xa]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 73ecb3: mov dword ptr [esp + 0x40], edx
        R.ftol(); // 73ecb7: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 73ecbc: mov ecx, dword ptr [esp + 0x40]
        R.m.w16(((R.ecx) | 0) >>> 0, R.add(R.m.u16(((R.ecx) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 73ecc0: add word ptr [ecx], ax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73ecc3: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 73ecc5: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 73ecc8: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 73eccb: mov eax, dword ptr [ebp]
        R.ecx = (((R.edx + R.eax + 0xa) | 0)) | 0; // 73ecce: lea ecx, [edx + eax + 0xa]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 73ecd2: mov ax, word ptr [edx + eax + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 73ecd7: cmp ax, 1
        if (!R.cL) { pc = 0x73ece4; continue; } // 73ecdb: jge 0x73ece4
        pc = 0x73ecdd; continue;
      case 0x73ecdd:
        R.eax = (0x1) | 0; // 73ecdd: mov eax, 1
        pc = 0x73ecf4; continue; // 73ece2: jmp 0x73ecf4
      case 0x73ece4:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 73ece4: cmp ax, 0x2710
        if (R.cLE) { pc = 0x73ecf1; continue; } // 73ece8: jle 0x73ecf1
        pc = 0x73ecea; continue;
      case 0x73ecea:
        R.eax = (0x2710) | 0; // 73ecea: mov eax, 0x2710
        pc = 0x73ecf4; continue; // 73ecef: jmp 0x73ecf4
      case 0x73ecf1:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 73ecf1: movsx eax, ax
        pc = 0x73ecf4; continue;
      case 0x73ecf4:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 73ecf4: mov word ptr [ecx], ax
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73ecf7: mov ecx, dword ptr [esp + 0x34]
        R.push(0x0); // 73ecfb: push 0
        R.push(0x0); // 73ecfd: push 0
        R.push((R.ebx >>> 0)); // 73ecff: push ebx
        R.push((R.ecx >>> 0)); // 73ed00: push ecx
        R.push(0x50); // 73ed01: push 0x50
        R.push(0x5f); // 73ed03: push 0x5f
        R.push((R.esi >>> 0)); // 73ed05: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73ed06: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73ed08: call 0x736c00
        R.edi = (R.pop()) | 0; // 73ed0d: pop edi
        R.esi = (R.pop()) | 0; // 73ed0e: pop esi
        R.ebp = (R.pop()) | 0; // 73ed0f: pop ebp
        R.ebx = (R.pop()) | 0; // 73ed10: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73ed11: add esp, 0x20
        return R.ret(4); // 73ed14: ret 0x10
      case 0x73ed17:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x5c, 16); // 73ed17: cmp bp, 0x5c
        if (!R.zf) { pc = 0x73efdf; continue; } // 73ed1b: jne 0x73efdf
        pc = 0x73ed21; continue;
      case 0x73ed21:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73ed21: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73ed23: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73ed29: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73ed2c: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73ed2f: mov edx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 73ed31: mov ax, word ptr [eax + edx + 0xe]
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 73ed36: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 73ed3b: test ax, ax
        if (R.zf) { pc = 0x73ed50; continue; } // 73ed3e: je 0x73ed50
        pc = 0x73ed40; continue;
      case 0x73ed40:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 73ed40: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ff80000); // 73ed48: mov dword ptr [esp + 0x24], 0x3ff80000
        pc = 0x73ed50; continue;
      case 0x73ed50:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 73ed50: mov ebx, dword ptr [esp + 0x3c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 73ed54: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73ed57: dec eax
        if (R.zf) { pc = 0x73eec4; continue; } // 73ed58: je 0x73eec4
        pc = 0x73ed5e; continue;
      case 0x73ed5e:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73ed5e: dec eax
        if (R.zf) { pc = 0x73ee02; continue; } // 73ed5f: je 0x73ee02
        pc = 0x73ed65; continue;
      case 0x73ed65:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73ed65: dec eax
        if (!R.zf) { pc = 0x741011; continue; } // 73ed66: jne 0x741011
        pc = 0x73ed6c; continue;
      case 0x73ed6c:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73ed6c: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] - 5.0; // 73ed70: fsub dword ptr [0x968990]
        R.push(0xffffff9c); // 73ed76: push -0x64
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 73ed78: fstp dword ptr [esp + 0x3c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73ed7c: call 0x90cfc0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 73ed81: mov dword ptr [esp + 0x40], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73ed85: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 73ed88: fild dword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x38) | 0))); R.fpop(); // 73ed8c: fcomp dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73ed90: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 73ed92: test ah, 0x41
        if (!R.zf) { pc = 0x73ede2; continue; } // 73ed95: jne 0x73ede2
        pc = 0x73ed97; continue;
      case 0x73ed97:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 73ed97: movsx eax, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 73ed9c: mov dword ptr [esp + 0x3c], eax
        R.push((R.ebx >>> 0)); // 73eda0: push ebx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 73eda1: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 73eda5: fmul qword ptr [esp + 0x24]
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 73eda9: fstp qword ptr [esp + 0x24]
        R.fpush(R.f64(((R.esp + 0x24) | 0))); // 73edad: fld qword ptr [esp + 0x24]
        R.ftol(); // 73edb1: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73edb6: mov ebp, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73edba: push eax
        R.push(0x5c); // 73edbb: push 0x5c
        R.push((R.ebp >>> 0)); // 73edbd: push ebp
        R.push((R.esi >>> 0)); // 73edbe: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73edbf: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73edc1: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73edc6: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73edca: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 73edce: push 0
        R.push((R.ebx >>> 0)); // 73edd0: push ebx
        R.ftol(); // 73edd1: call 0x945640
        R.push((R.eax >>> 0)); // 73edd6: push eax
        R.push(0x5c); // 73edd7: push 0x5c
        R.push((R.ebp >>> 0)); // 73edd9: push ebp
        R.push((R.esi >>> 0)); // 73edda: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73eddb: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73eddd: call 0x7386f0
        pc = 0x73ede2; continue;
      case 0x73ede2:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73ede2: mov ecx, dword ptr [esp + 0x34]
        R.push(0x0); // 73ede6: push 0
        R.push(0x0); // 73ede8: push 0
        R.push((R.ebx >>> 0)); // 73edea: push ebx
        R.push((R.ecx >>> 0)); // 73edeb: push ecx
        R.push(0x4); // 73edec: push 4
        R.push(0x5c); // 73edee: push 0x5c
        R.push((R.esi >>> 0)); // 73edf0: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73edf1: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73edf3: call 0x736c00
        R.edi = (R.pop()) | 0; // 73edf8: pop edi
        R.esi = (R.pop()) | 0; // 73edf9: pop esi
        R.ebp = (R.pop()) | 0; // 73edfa: pop ebp
        R.ebx = (R.pop()) | 0; // 73edfb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73edfc: add esp, 0x20
        return R.ret(4); // 73edff: ret 0x10
      case 0x73ee02:
        R.edx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 73ee02: movsx edx, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 73ee07: mov dword ptr [esp + 0x3c], edx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 73ee0b: fild dword ptr [esp + 0x3c]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 73ee0f: fst qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 73ee13: fmul qword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 73ee17: fst qword ptr [esp + 0x20]
        R.st[0] = -R.st[0]; // 73ee1b: fchs 
        R.fpush(0.0); // 73ee1d: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73ee23: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73ee25: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73ee27: test ah, 1
        if (R.zf) { pc = 0x73ee34; continue; } // 73ee2a: je 0x73ee34
        pc = 0x73ee2c; continue;
      case 0x73ee2c:
        R.fpop(); // 73ee2c: fstp st(0)
        R.fpush(0.0); // 73ee2e: fld qword ptr [0x9689a0]
        pc = 0x73ee34; continue;
      case 0x73ee34:
        R.push((R.ebx >>> 0)); // 73ee34: push ebx
        R.ftol(); // 73ee35: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73ee3a: mov ebp, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73ee3e: push eax
        R.push(0x5c); // 73ee3f: push 0x5c
        R.push((R.ebp >>> 0)); // 73ee41: push ebp
        R.push((R.esi >>> 0)); // 73ee42: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73ee43: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73ee45: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73ee4a: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73ee4e: fmul qword ptr [esp + 0x28]
        R.st[0] = -R.st[0]; // 73ee52: fchs 
        R.fpush(0.0); // 73ee54: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73ee5a: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73ee5c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73ee5e: test ah, 1
        if (R.zf) { pc = 0x73ee6b; continue; } // 73ee61: je 0x73ee6b
        pc = 0x73ee63; continue;
      case 0x73ee63:
        R.fpop(); // 73ee63: fstp st(0)
        R.fpush(0.0); // 73ee65: fld qword ptr [0x9689a0]
        pc = 0x73ee6b; continue;
      case 0x73ee6b:
        R.push(0x0); // 73ee6b: push 0
        R.push((R.ebx >>> 0)); // 73ee6d: push ebx
        R.ftol(); // 73ee6e: call 0x945640
        R.push((R.eax >>> 0)); // 73ee73: push eax
        R.push(0x5c); // 73ee74: push 0x5c
        R.push((R.ebp >>> 0)); // 73ee76: push ebp
        R.push((R.esi >>> 0)); // 73ee77: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73ee78: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73ee7a: call 0x7386f0
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 73ee7f: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * -0.25; // 73ee83: fmul qword ptr [0x96d218]
        R.fpush(0.0); // 73ee89: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73ee8f: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73ee91: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73ee93: test ah, 1
        if (R.zf) { pc = 0x73eea0; continue; } // 73ee96: je 0x73eea0
        pc = 0x73ee98; continue;
      case 0x73ee98:
        R.fpop(); // 73ee98: fstp st(0)
        R.fpush(0.0); // 73ee9a: fld qword ptr [0x9689a0]
        pc = 0x73eea0; continue;
      case 0x73eea0:
        R.push(0x0); // 73eea0: push 0
        R.ftol(); // 73eea2: call 0x945640
        R.push((R.eax >>> 0)); // 73eea7: push eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 73eea8: mov eax, dword ptr [esp + 0x3c]
        R.push((R.ebx >>> 0)); // 73eeac: push ebx
        R.push((R.eax >>> 0)); // 73eead: push eax
        R.push(0x8); // 73eeae: push 8
        R.push(0x5c); // 73eeb0: push 0x5c
        R.push((R.esi >>> 0)); // 73eeb2: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73eeb3: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73eeb5: call 0x736c00
        R.edi = (R.pop()) | 0; // 73eeba: pop edi
        R.esi = (R.pop()) | 0; // 73eebb: pop esi
        R.ebp = (R.pop()) | 0; // 73eebc: pop ebp
        R.ebx = (R.pop()) | 0; // 73eebd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73eebe: add esp, 0x20
        return R.ret(4); // 73eec1: ret 0x10
      case 0x73eec4:
        R.ecx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 73eec4: movsx ecx, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 73eec9: mov dword ptr [esp + 0x3c], ecx
        R.push((R.ebx >>> 0)); // 73eecd: push ebx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 73eece: fild dword ptr [esp + 0x40]
        R.m.wf64(((R.esp + 0x14) | 0) >>> 0, R.st[0]); // 73eed2: fst qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 73eed6: fmul qword ptr [esp + 0x24]
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 73eeda: fstp qword ptr [esp + 0x24]
        R.fpush(R.f64(((R.esp + 0x24) | 0))); // 73eede: fld qword ptr [esp + 0x24]
        R.ftol(); // 73eee2: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73eee7: mov ebp, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73eeeb: push eax
        R.push(0x5c); // 73eeec: push 0x5c
        R.push((R.ebp >>> 0)); // 73eeee: push ebp
        R.push((R.esi >>> 0)); // 73eeef: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73eef0: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73eef2: call 0x738340
        R.push(0x64); // 73eef7: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73eef9: call 0x90cfc0
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 73eefe: mov dword ptr [esp + 0x44], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73ef02: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 73ef05: fild dword ptr [esp + 0x40]
        R.fcom(R.st[0], R.f32(((R.esp + 0x34) | 0))); R.fpop(); // 73ef09: fcomp dword ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73ef0d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73ef0f: test ah, 1
        if (R.zf) { pc = 0x73ef40; continue; } // 73ef12: je 0x73ef40
        pc = 0x73ef14; continue;
      case 0x73ef14:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73ef14: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73ef16: mov ecx, dword ptr [0xb67a44]
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73ef1c: fld qword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73ef20: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73ef22: lea edx, [eax + eax*8]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73ef25: fmul qword ptr [esp + 0x28]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73ef29: lea eax, [eax + edx*8]
        R.push(0x1); // 73ef2c: push 1
        R.push((R.ebx >>> 0)); // 73ef2e: push ebx
        R.m.w8(((R.eax + R.ecx + 0xf) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xf) | 0) >>> 0) | 0x4, 8)); // 73ef2f: or byte ptr [eax + ecx + 0xf], 4
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 73ef34: lea eax, [eax + ecx + 0xe]
        R.st[0] = R.st[0] + 500.0; // 73ef38: fadd qword ptr [0x968878]
        pc = 0x73ef4b; continue; // 73ef3e: jmp 0x73ef4b
      case 0x73ef40:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73ef40: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73ef44: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 73ef48: push 0
        R.push((R.ebx >>> 0)); // 73ef4a: push ebx
        pc = 0x73ef4b; continue;
      case 0x73ef4b:
        R.ftol(); // 73ef4b: call 0x945640
        R.push((R.eax >>> 0)); // 73ef50: push eax
        R.push(0x5c); // 73ef51: push 0x5c
        R.push((R.ebp >>> 0)); // 73ef53: push ebp
        R.push((R.esi >>> 0)); // 73ef54: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73ef55: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73ef57: call 0x7386f0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73ef5c: mov eax, dword ptr [esi]
        R.ebp = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73ef5e: mov ebp, dword ptr [0xb67a44]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 73ef64: fld qword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 73ef68: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73ef6b: lea edx, [eax + eax*8]
        R.st[0] = R.st[0] * 0.25; // 73ef6e: fmul qword ptr [0x9689e0]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73ef74: lea eax, [eax + edx*8]
        R.edx = (((R.eax + R.ecx + 0xa) | 0)) | 0; // 73ef77: lea edx, [eax + ecx + 0xa]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 73ef7b: mov dword ptr [esp + 0x40], edx
        R.ftol(); // 73ef7f: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 73ef84: mov ecx, dword ptr [esp + 0x40]
        R.m.w16(((R.ecx) | 0) >>> 0, R.add(R.m.u16(((R.ecx) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 73ef88: add word ptr [ecx], ax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73ef8b: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 73ef8d: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 73ef90: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 73ef93: mov eax, dword ptr [ebp]
        R.ecx = (((R.edx + R.eax + 0xa) | 0)) | 0; // 73ef96: lea ecx, [edx + eax + 0xa]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 73ef9a: mov ax, word ptr [edx + eax + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 73ef9f: cmp ax, 1
        if (!R.cL) { pc = 0x73efac; continue; } // 73efa3: jge 0x73efac
        pc = 0x73efa5; continue;
      case 0x73efa5:
        R.eax = (0x1) | 0; // 73efa5: mov eax, 1
        pc = 0x73efbc; continue; // 73efaa: jmp 0x73efbc
      case 0x73efac:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 73efac: cmp ax, 0x2710
        if (R.cLE) { pc = 0x73efb9; continue; } // 73efb0: jle 0x73efb9
        pc = 0x73efb2; continue;
      case 0x73efb2:
        R.eax = (0x2710) | 0; // 73efb2: mov eax, 0x2710
        pc = 0x73efbc; continue; // 73efb7: jmp 0x73efbc
      case 0x73efb9:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 73efb9: movsx eax, ax
        pc = 0x73efbc; continue;
      case 0x73efbc:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 73efbc: mov word ptr [ecx], ax
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73efbf: mov ecx, dword ptr [esp + 0x34]
        R.push(0x0); // 73efc3: push 0
        R.push(0x0); // 73efc5: push 0
        R.push((R.ebx >>> 0)); // 73efc7: push ebx
        R.push((R.ecx >>> 0)); // 73efc8: push ecx
        R.push(0x50); // 73efc9: push 0x50
        R.push(0x5c); // 73efcb: push 0x5c
        R.push((R.esi >>> 0)); // 73efcd: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73efce: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73efd0: call 0x736c00
        R.edi = (R.pop()) | 0; // 73efd5: pop edi
        R.esi = (R.pop()) | 0; // 73efd6: pop esi
        R.ebp = (R.pop()) | 0; // 73efd7: pop ebp
        R.ebx = (R.pop()) | 0; // 73efd8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73efd9: add esp, 0x20
        return R.ret(4); // 73efdc: ret 0x10
      case 0x73efdf:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x3f, 16); // 73efdf: cmp bp, 0x3f
        if (!R.zf) { pc = 0x73f3ac; continue; } // 73efe3: jne 0x73f3ac
        pc = 0x73efe9; continue;
      case 0x73efe9:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73efe9: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73efeb: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73eff1: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73eff4: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73eff7: mov edx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 73eff9: mov ax, word ptr [eax + edx + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 73effe: test al, 0x20
        if (R.zf) { pc = 0x73f014; continue; } // 73f000: je 0x73f014
        pc = 0x73f002; continue;
      case 0x73f002:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 73f002: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3fe00000); // 73f00a: mov dword ptr [esp + 0x24], 0x3fe00000
        pc = 0x73f054; continue; // 73f012: jmp 0x73f054
      case 0x73f014:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 73f014: test al, 0x10
        if (R.zf) { pc = 0x73f02a; continue; } // 73f016: je 0x73f02a
        pc = 0x73f018; continue;
      case 0x73f018:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 73f018: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3fe80000); // 73f020: mov dword ptr [esp + 0x24], 0x3fe80000
        pc = 0x73f054; continue; // 73f028: jmp 0x73f054
      case 0x73f02a:
        R.logic(((R.eax >>> 0) & 0xff) & 0x9, 8); // 73f02a: test al, 9
        if (R.zf) { pc = 0x73f040; continue; } // 73f02c: je 0x73f040
        pc = 0x73f02e; continue;
      case 0x73f02e:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 73f02e: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ff80000); // 73f036: mov dword ptr [esp + 0x24], 0x3ff80000
        pc = 0x73f054; continue; // 73f03e: jmp 0x73f054
      case 0x73f040:
        R.logic(((R.eax >>> 0) & 0xff) & 0x6, 8); // 73f040: test al, 6
        if (R.zf) { pc = 0x73f054; continue; } // 73f042: je 0x73f054
        pc = 0x73f044; continue;
      case 0x73f044:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 73f044: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x40080000); // 73f04c: mov dword ptr [esp + 0x24], 0x40080000
        pc = 0x73f054; continue;
      case 0x73f054:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 73f054: mov ebx, dword ptr [esp + 0x3c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 73f058: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73f05b: dec eax
        if (R.zf) { pc = 0x73f22d; continue; } // 73f05c: je 0x73f22d
        pc = 0x73f062; continue;
      case 0x73f062:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73f062: dec eax
        if (R.zf) { pc = 0x73f168; continue; } // 73f063: je 0x73f168
        pc = 0x73f069; continue;
      case 0x73f069:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73f069: dec eax
        if (!R.zf) { pc = 0x741011; continue; } // 73f06a: jne 0x741011
        pc = 0x73f070; continue;
      case 0x73f070:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73f070: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + 5.0; // 73f074: fadd dword ptr [0x968990]
        R.push(0x64); // 73f07a: push 0x64
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 73f07c: fstp dword ptr [esp + 0x3c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73f080: call 0x90cfc0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 73f085: mov dword ptr [esp + 0x40], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73f089: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 73f08c: fild dword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x38) | 0))); R.fpop(); // 73f090: fcomp dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f094: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f096: test ah, 1
        if (R.zf) { pc = 0x73f148; continue; } // 73f099: je 0x73f148
        pc = 0x73f09f; continue;
      case 0x73f09f:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 73f09f: movsx eax, word ptr [esp + 0x10]
        R.ebp = (0xfffffc18) | 0; // 73f0a4: mov ebp, 0xfffffc18
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 73f0a9: sub ebp, eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebp >>> 0)); // 73f0ab: mov dword ptr [esp + 0x3c], ebp
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 73f0af: fild dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 73f0b3: fmul qword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 73f0b7: fst qword ptr [esp + 0x20]
        R.fpush(0.0); // 73f0bb: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73f0c1: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f0c3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f0c5: test ah, 1
        if (R.zf) { pc = 0x73f0d2; continue; } // 73f0c8: je 0x73f0d2
        pc = 0x73f0ca; continue;
      case 0x73f0ca:
        R.fpop(); // 73f0ca: fstp st(0)
        R.fpush(0.0); // 73f0cc: fld qword ptr [0x9689a0]
        pc = 0x73f0d2; continue;
      case 0x73f0d2:
        R.push((R.ebx >>> 0)); // 73f0d2: push ebx
        R.ftol(); // 73f0d3: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73f0d8: mov ecx, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73f0dc: push eax
        R.push(0x3f); // 73f0dd: push 0x3f
        R.push((R.ecx >>> 0)); // 73f0df: push ecx
        R.push((R.esi >>> 0)); // 73f0e0: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f0e1: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73f0e3: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73f0e8: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73f0ec: fmul qword ptr [esp + 0x28]
        R.fpush(0.0); // 73f0f0: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73f0f6: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f0f8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f0fa: test ah, 1
        if (R.zf) { pc = 0x73f107; continue; } // 73f0fd: je 0x73f107
        pc = 0x73f0ff; continue;
      case 0x73f0ff:
        R.fpop(); // 73f0ff: fstp st(0)
        R.fpush(0.0); // 73f101: fld qword ptr [0x9689a0]
        pc = 0x73f107; continue;
      case 0x73f107:
        R.push(0x0); // 73f107: push 0
        R.push((R.ebx >>> 0)); // 73f109: push ebx
        R.ftol(); // 73f10a: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 73f10f: mov edx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 73f113: push eax
        R.push(0x3f); // 73f114: push 0x3f
        R.push((R.edx >>> 0)); // 73f116: push edx
        R.push((R.esi >>> 0)); // 73f117: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f118: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73f11a: call 0x7386f0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 73f11f: xor eax, eax
        R.push(0x0); // 73f121: push 0
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 73f123: test ebp, ebp
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 73f125: setg al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73f128: dec eax
        R.ecx = ((R.edi >>> 0)) | 0; // 73f129: mov ecx, edi
        R.eax = (R.logic((R.eax >>> 0) & (R.ebp >>> 0), 32)) | 0; // 73f12b: and eax, ebp
        R.push((R.eax >>> 0)); // 73f12d: push eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 73f12e: mov eax, dword ptr [esp + 0x3c]
        R.push((R.ebx >>> 0)); // 73f132: push ebx
        R.push((R.eax >>> 0)); // 73f133: push eax
        R.push(0x8); // 73f134: push 8
        R.push(0x3f); // 73f136: push 0x3f
        R.push((R.esi >>> 0)); // 73f138: push esi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73f139: call 0x736c00
        R.edi = (R.pop()) | 0; // 73f13e: pop edi
        R.esi = (R.pop()) | 0; // 73f13f: pop esi
        R.ebp = (R.pop()) | 0; // 73f140: pop ebp
        R.ebx = (R.pop()) | 0; // 73f141: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73f142: add esp, 0x20
        return R.ret(4); // 73f145: ret 0x10
      case 0x73f148:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73f148: mov ecx, dword ptr [esp + 0x34]
        R.push(0x0); // 73f14c: push 0
        R.push(0x0); // 73f14e: push 0
        R.push((R.ebx >>> 0)); // 73f150: push ebx
        R.push((R.ecx >>> 0)); // 73f151: push ecx
        R.push(0x4); // 73f152: push 4
        R.push(0x3f); // 73f154: push 0x3f
        R.push((R.esi >>> 0)); // 73f156: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f157: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73f159: call 0x736c00
        R.edi = (R.pop()) | 0; // 73f15e: pop edi
        R.esi = (R.pop()) | 0; // 73f15f: pop esi
        R.ebp = (R.pop()) | 0; // 73f160: pop ebp
        R.ebx = (R.pop()) | 0; // 73f161: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73f162: add esp, 0x20
        return R.ret(4); // 73f165: ret 0x10
      case 0x73f168:
        R.edx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 73f168: movsx edx, word ptr [esp + 0x10]
        R.eax = (0xfffffc18) | 0; // 73f16d: mov eax, 0xfffffc18
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 73f172: sub eax, edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 73f174: mov dword ptr [esp + 0x3c], eax
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 73f178: fild dword ptr [esp + 0x3c]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); // 73f17c: fst qword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 73f180: fmul qword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 73f184: fst qword ptr [esp + 0x20]
        R.fpush(0.0); // 73f188: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73f18e: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f190: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f192: test ah, 1
        if (R.zf) { pc = 0x73f19f; continue; } // 73f195: je 0x73f19f
        pc = 0x73f197; continue;
      case 0x73f197:
        R.fpop(); // 73f197: fstp st(0)
        R.fpush(0.0); // 73f199: fld qword ptr [0x9689a0]
        pc = 0x73f19f; continue;
      case 0x73f19f:
        R.push((R.ebx >>> 0)); // 73f19f: push ebx
        R.ftol(); // 73f1a0: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73f1a5: mov ebp, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73f1a9: push eax
        R.push(0x3f); // 73f1aa: push 0x3f
        R.push((R.ebp >>> 0)); // 73f1ac: push ebp
        R.push((R.esi >>> 0)); // 73f1ad: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f1ae: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73f1b0: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73f1b5: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73f1b9: fmul qword ptr [esp + 0x28]
        R.fpush(0.0); // 73f1bd: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73f1c3: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f1c5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f1c7: test ah, 1
        if (R.zf) { pc = 0x73f1d4; continue; } // 73f1ca: je 0x73f1d4
        pc = 0x73f1cc; continue;
      case 0x73f1cc:
        R.fpop(); // 73f1cc: fstp st(0)
        R.fpush(0.0); // 73f1ce: fld qword ptr [0x9689a0]
        pc = 0x73f1d4; continue;
      case 0x73f1d4:
        R.push(0x0); // 73f1d4: push 0
        R.push((R.ebx >>> 0)); // 73f1d6: push ebx
        R.ftol(); // 73f1d7: call 0x945640
        R.push((R.eax >>> 0)); // 73f1dc: push eax
        R.push(0x3f); // 73f1dd: push 0x3f
        R.push((R.ebp >>> 0)); // 73f1df: push ebp
        R.push((R.esi >>> 0)); // 73f1e0: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f1e1: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73f1e3: call 0x7386f0
        R.fpush(R.f64(((R.esp + 0x18) | 0))); // 73f1e8: fld qword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.5; // 73f1ec: fmul qword ptr [0x968968]
        R.fpush(0.0); // 73f1f2: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73f1f8: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f1fa: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f1fc: test ah, 1
        if (R.zf) { pc = 0x73f209; continue; } // 73f1ff: je 0x73f209
        pc = 0x73f201; continue;
      case 0x73f201:
        R.fpop(); // 73f201: fstp st(0)
        R.fpush(0.0); // 73f203: fld qword ptr [0x9689a0]
        pc = 0x73f209; continue;
      case 0x73f209:
        R.push(0x0); // 73f209: push 0
        R.ftol(); // 73f20b: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 73f210: mov ecx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 73f214: push eax
        R.push((R.ebx >>> 0)); // 73f215: push ebx
        R.push((R.ecx >>> 0)); // 73f216: push ecx
        R.push(0x8); // 73f217: push 8
        R.push(0x3f); // 73f219: push 0x3f
        R.push((R.esi >>> 0)); // 73f21b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f21c: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73f21e: call 0x736c00
        R.edi = (R.pop()) | 0; // 73f223: pop edi
        R.esi = (R.pop()) | 0; // 73f224: pop esi
        R.ebp = (R.pop()) | 0; // 73f225: pop ebp
        R.ebx = (R.pop()) | 0; // 73f226: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73f227: add esp, 0x20
        return R.ret(4); // 73f22a: ret 0x10
      case 0x73f22d:
        R.edx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 73f22d: movsx edx, word ptr [esp + 0x10]
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 73f232: neg edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 73f234: mov dword ptr [esp + 0x3c], edx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 73f238: fild dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x20) | 0)); // 73f23c: fdiv qword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 73f240: fst qword ptr [esp + 0x20]
        R.fpush(500.0); // 73f244: fld qword ptr [0x968878]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73f24a: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f24c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f24e: test ah, 1
        if (R.zf) { pc = 0x73f25b; continue; } // 73f251: je 0x73f25b
        pc = 0x73f253; continue;
      case 0x73f253:
        R.fpop(); // 73f253: fstp st(0)
        R.fpush(500.0); // 73f255: fld qword ptr [0x968878]
        pc = 0x73f25b; continue;
      case 0x73f25b:
        R.push((R.ebx >>> 0)); // 73f25b: push ebx
        R.ftol(); // 73f25c: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73f261: mov ebp, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73f265: push eax
        R.push(0x3f); // 73f266: push 0x3f
        R.push((R.ebp >>> 0)); // 73f268: push ebp
        R.push((R.esi >>> 0)); // 73f269: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f26a: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73f26c: call 0x738340
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73f271: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + 5.0; // 73f275: fadd dword ptr [0x968990]
        R.push(0x64); // 73f27b: push 0x64
        R.m.wf32(((R.esp + 0x40) | 0) >>> 0, R.st[0]); R.fpop(); // 73f27d: fstp dword ptr [esp + 0x40]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73f281: call 0x90cfc0
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 73f286: mov dword ptr [esp + 0x44], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73f28a: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 73f28d: fild dword ptr [esp + 0x40]
        R.fcom(R.st[0], R.f32(((R.esp + 0x3c) | 0))); R.fpop(); // 73f291: fcomp dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f295: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f297: test ah, 1
        if (R.zf) { pc = 0x73f336; continue; } // 73f29a: je 0x73f336
        pc = 0x73f2a0; continue;
      case 0x73f2a0:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 73f2a0: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 73f2a4: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 73f2a5: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73f2aa: test eax, eax
        if (R.zf) { pc = 0x73f336; continue; } // 73f2ac: je 0x73f336
        pc = 0x73f2b2; continue;
      case 0x73f2b2:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 73f2b2: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 73f2b6: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 73f2b7: call 0x4a4850
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x19, 8); // 73f2bc: cmp byte ptr [eax + 4], 0x19
        if (!R.cf) { pc = 0x73f336; continue; } // 73f2c0: jae 0x73f336
        pc = 0x73f2c2; continue;
      case 0x73f2c2:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73f2c2: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 73f2c4: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 73f2c7: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73f2ca: mov ecx, dword ptr [0xb67a44]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73f2d0: mov edx, dword ptr [ecx]
        R.logic(R.m.u8(((R.eax + R.edx + 0xe) | 0) >>> 0) & 0x20, 8); // 73f2d2: test byte ptr [eax + edx + 0xe], 0x20
        if (R.zf) { pc = 0x73f336; continue; } // 73f2d7: je 0x73f336
        pc = 0x73f2d9; continue;
      case 0x73f2d9:
        R.ecx = ((R.edx >>> 0)) | 0; // 73f2d9: mov ecx, edx
        R.fpush(500.0); // 73f2db: fld qword ptr [0x968878]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xdf, 8)); // 73f2e1: and byte ptr [eax + ecx + 0xe], 0xdf
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 73f2e6: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73f2ea: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73f2ec: mov ecx, dword ptr [0xb67a44]
        R.fcom(R.st[0], R.f64(((R.esp + 0x20) | 0))); R.fpop(); // 73f2f2: fcomp qword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73f2f6: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73f2f8: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73f2fb: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) | 0x10, 8)); // 73f2fe: or byte ptr [eax + ecx + 0xe], 0x10
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 73f303: lea eax, [eax + ecx + 0xe]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f307: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f309: test ah, 1
        if (R.zf) { pc = 0x73f323; continue; } // 73f30c: je 0x73f323
        pc = 0x73f30e; continue;
      case 0x73f30e:
        R.fpush(500.0); // 73f30e: fld qword ptr [0x968878]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73f314: fmul qword ptr [esp + 0x28]
        R.push(0x1); // 73f318: push 1
        R.push((R.ebx >>> 0)); // 73f31a: push ebx
        R.st[0] = R.st[0] + 250.0; // 73f31b: fadd qword ptr [0x968898]
        pc = 0x73f35a; continue; // 73f321: jmp 0x73f35a
      case 0x73f323:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73f323: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73f327: fmul qword ptr [esp + 0x28]
        R.push(0x1); // 73f32b: push 1
        R.push((R.ebx >>> 0)); // 73f32d: push ebx
        R.st[0] = R.st[0] + 250.0; // 73f32e: fadd qword ptr [0x968898]
        pc = 0x73f35a; continue; // 73f334: jmp 0x73f35a
      case 0x73f336:
        R.fpush(500.0); // 73f336: fld qword ptr [0x968878]
        R.fcom(R.st[0], R.f64(((R.esp + 0x20) | 0))); R.fpop(); // 73f33c: fcomp qword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f340: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f342: test ah, 1
        if (R.zf) { pc = 0x73f34f; continue; } // 73f345: je 0x73f34f
        pc = 0x73f347; continue;
      case 0x73f347:
        R.fpush(500.0); // 73f347: fld qword ptr [0x968878]
        pc = 0x73f353; continue; // 73f34d: jmp 0x73f353
      case 0x73f34f:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73f34f: fld qword ptr [esp + 0x20]
        pc = 0x73f353; continue;
      case 0x73f353:
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73f353: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 73f357: push 0
        R.push((R.ebx >>> 0)); // 73f359: push ebx
        pc = 0x73f35a; continue;
      case 0x73f35a:
        R.ftol(); // 73f35a: call 0x945640
        R.push((R.eax >>> 0)); // 73f35f: push eax
        R.push(0x3f); // 73f360: push 0x3f
        R.push((R.ebp >>> 0)); // 73f362: push ebp
        R.push((R.esi >>> 0)); // 73f363: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f364: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73f366: call 0x7386f0
        R.fpush(500.0); // 73f36b: fld qword ptr [0x968878]
        R.fcom(R.st[0], R.f64(((R.esp + 0x20) | 0))); R.fpop(); // 73f371: fcomp qword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f375: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f377: test ah, 1
        if (R.zf) { pc = 0x73f384; continue; } // 73f37a: je 0x73f384
        pc = 0x73f37c; continue;
      case 0x73f37c:
        R.fpush(500.0); // 73f37c: fld qword ptr [0x968878]
        pc = 0x73f388; continue; // 73f382: jmp 0x73f388
      case 0x73f384:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73f384: fld qword ptr [esp + 0x20]
        pc = 0x73f388; continue;
      case 0x73f388:
        R.push(0x0); // 73f388: push 0
        R.ftol(); // 73f38a: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 73f38f: mov edx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 73f393: push eax
        R.push((R.ebx >>> 0)); // 73f394: push ebx
        R.push((R.edx >>> 0)); // 73f395: push edx
        R.push(0x50); // 73f396: push 0x50
        R.push(0x3f); // 73f398: push 0x3f
        R.push((R.esi >>> 0)); // 73f39a: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f39b: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73f39d: call 0x736c00
        R.edi = (R.pop()) | 0; // 73f3a2: pop edi
        R.esi = (R.pop()) | 0; // 73f3a3: pop esi
        R.ebp = (R.pop()) | 0; // 73f3a4: pop ebp
        R.ebx = (R.pop()) | 0; // 73f3a5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73f3a6: add esp, 0x20
        return R.ret(4); // 73f3a9: ret 0x10
      case 0x73f3ac:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x60, 16); // 73f3ac: cmp bp, 0x60
        if (!R.zf) { pc = 0x73f782; continue; } // 73f3b0: jne 0x73f782
        pc = 0x73f3b6; continue;
      case 0x73f3b6:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73f3b6: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 73f3b8: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 73f3bb: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73f3be: mov eax, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 73f3c3: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 73f3c5: mov ax, word ptr [edx + ecx + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 73f3ca: test al, 0x20
        if (R.zf) { pc = 0x73f3e0; continue; } // 73f3cc: je 0x73f3e0
        pc = 0x73f3ce; continue;
      case 0x73f3ce:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 73f3ce: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3fe00000); // 73f3d6: mov dword ptr [esp + 0x24], 0x3fe00000
        pc = 0x73f420; continue; // 73f3de: jmp 0x73f420
      case 0x73f3e0:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 73f3e0: test al, 0x10
        if (R.zf) { pc = 0x73f3f6; continue; } // 73f3e2: je 0x73f3f6
        pc = 0x73f3e4; continue;
      case 0x73f3e4:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 73f3e4: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3fe80000); // 73f3ec: mov dword ptr [esp + 0x24], 0x3fe80000
        pc = 0x73f420; continue; // 73f3f4: jmp 0x73f420
      case 0x73f3f6:
        R.logic(((R.eax >>> 0) & 0xff) & 0x9, 8); // 73f3f6: test al, 9
        if (R.zf) { pc = 0x73f40c; continue; } // 73f3f8: je 0x73f40c
        pc = 0x73f3fa; continue;
      case 0x73f3fa:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 73f3fa: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ff80000); // 73f402: mov dword ptr [esp + 0x24], 0x3ff80000
        pc = 0x73f420; continue; // 73f40a: jmp 0x73f420
      case 0x73f40c:
        R.logic(((R.eax >>> 0) & 0xff) & 0x6, 8); // 73f40c: test al, 6
        if (R.zf) { pc = 0x73f420; continue; } // 73f40e: je 0x73f420
        pc = 0x73f410; continue;
      case 0x73f410:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 73f410: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x40080000); // 73f418: mov dword ptr [esp + 0x24], 0x40080000
        pc = 0x73f420; continue;
      case 0x73f420:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 73f420: mov ebx, dword ptr [esp + 0x3c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 73f424: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73f427: dec eax
        if (R.zf) { pc = 0x73f5f9; continue; } // 73f428: je 0x73f5f9
        pc = 0x73f42e; continue;
      case 0x73f42e:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73f42e: dec eax
        if (R.zf) { pc = 0x73f534; continue; } // 73f42f: je 0x73f534
        pc = 0x73f435; continue;
      case 0x73f435:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73f435: dec eax
        if (!R.zf) { pc = 0x741011; continue; } // 73f436: jne 0x741011
        pc = 0x73f43c; continue;
      case 0x73f43c:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73f43c: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + 5.0; // 73f440: fadd dword ptr [0x968990]
        R.push(0x64); // 73f446: push 0x64
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 73f448: fstp dword ptr [esp + 0x3c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73f44c: call 0x90cfc0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 73f451: mov dword ptr [esp + 0x40], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73f455: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 73f458: fild dword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x38) | 0))); R.fpop(); // 73f45c: fcomp dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f460: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f462: test ah, 1
        if (R.zf) { pc = 0x73f514; continue; } // 73f465: je 0x73f514
        pc = 0x73f46b; continue;
      case 0x73f46b:
        R.edx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 73f46b: movsx edx, word ptr [esp + 0x10]
        R.ebp = (0xfffffc18) | 0; // 73f470: mov ebp, 0xfffffc18
        R.ebp = (R.sub((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 73f475: sub ebp, edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebp >>> 0)); // 73f477: mov dword ptr [esp + 0x3c], ebp
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 73f47b: fild dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 73f47f: fmul qword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 73f483: fst qword ptr [esp + 0x20]
        R.fpush(0.0); // 73f487: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73f48d: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f48f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f491: test ah, 1
        if (R.zf) { pc = 0x73f49e; continue; } // 73f494: je 0x73f49e
        pc = 0x73f496; continue;
      case 0x73f496:
        R.fpop(); // 73f496: fstp st(0)
        R.fpush(0.0); // 73f498: fld qword ptr [0x9689a0]
        pc = 0x73f49e; continue;
      case 0x73f49e:
        R.push((R.ebx >>> 0)); // 73f49e: push ebx
        R.ftol(); // 73f49f: call 0x945640
        R.push((R.eax >>> 0)); // 73f4a4: push eax
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 73f4a5: mov eax, dword ptr [esp + 0x48]
        R.push(0x60); // 73f4a9: push 0x60
        R.push((R.eax >>> 0)); // 73f4ab: push eax
        R.push((R.esi >>> 0)); // 73f4ac: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f4ad: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73f4af: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73f4b4: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73f4b8: fmul qword ptr [esp + 0x28]
        R.fpush(0.0); // 73f4bc: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73f4c2: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f4c4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f4c6: test ah, 1
        if (R.zf) { pc = 0x73f4d3; continue; } // 73f4c9: je 0x73f4d3
        pc = 0x73f4cb; continue;
      case 0x73f4cb:
        R.fpop(); // 73f4cb: fstp st(0)
        R.fpush(0.0); // 73f4cd: fld qword ptr [0x9689a0]
        pc = 0x73f4d3; continue;
      case 0x73f4d3:
        R.push(0x0); // 73f4d3: push 0
        R.push((R.ebx >>> 0)); // 73f4d5: push ebx
        R.ftol(); // 73f4d6: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 73f4db: mov ecx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 73f4df: push eax
        R.push(0x60); // 73f4e0: push 0x60
        R.push((R.ecx >>> 0)); // 73f4e2: push ecx
        R.push((R.esi >>> 0)); // 73f4e3: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f4e4: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73f4e6: call 0x7386f0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 73f4eb: xor eax, eax
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73f4ed: mov edx, dword ptr [esp + 0x34]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 73f4f1: test ebp, ebp
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 73f4f3: setg al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73f4f6: dec eax
        R.push(0x0); // 73f4f7: push 0
        R.eax = (R.logic((R.eax >>> 0) & (R.ebp >>> 0), 32)) | 0; // 73f4f9: and eax, ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 73f4fb: mov ecx, edi
        R.push((R.eax >>> 0)); // 73f4fd: push eax
        R.push((R.ebx >>> 0)); // 73f4fe: push ebx
        R.push((R.edx >>> 0)); // 73f4ff: push edx
        R.push(0x8); // 73f500: push 8
        R.push(0x60); // 73f502: push 0x60
        R.push((R.esi >>> 0)); // 73f504: push esi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73f505: call 0x736c00
        R.edi = (R.pop()) | 0; // 73f50a: pop edi
        R.esi = (R.pop()) | 0; // 73f50b: pop esi
        R.ebp = (R.pop()) | 0; // 73f50c: pop ebp
        R.ebx = (R.pop()) | 0; // 73f50d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73f50e: add esp, 0x20
        return R.ret(4); // 73f511: ret 0x10
      case 0x73f514:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73f514: mov eax, dword ptr [esp + 0x34]
        R.push(0x0); // 73f518: push 0
        R.push(0x0); // 73f51a: push 0
        R.push((R.ebx >>> 0)); // 73f51c: push ebx
        R.push((R.eax >>> 0)); // 73f51d: push eax
        R.push(0x4); // 73f51e: push 4
        R.push(0x60); // 73f520: push 0x60
        R.push((R.esi >>> 0)); // 73f522: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f523: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73f525: call 0x736c00
        R.edi = (R.pop()) | 0; // 73f52a: pop edi
        R.esi = (R.pop()) | 0; // 73f52b: pop esi
        R.ebp = (R.pop()) | 0; // 73f52c: pop ebp
        R.ebx = (R.pop()) | 0; // 73f52d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73f52e: add esp, 0x20
        return R.ret(4); // 73f531: ret 0x10
      case 0x73f534:
        R.ecx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 73f534: movsx ecx, word ptr [esp + 0x10]
        R.edx = (0xfffffc18) | 0; // 73f539: mov edx, 0xfffffc18
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 73f53e: sub edx, ecx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 73f540: mov dword ptr [esp + 0x3c], edx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 73f544: fild dword ptr [esp + 0x3c]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); // 73f548: fst qword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 73f54c: fmul qword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 73f550: fst qword ptr [esp + 0x20]
        R.fpush(0.0); // 73f554: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73f55a: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f55c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f55e: test ah, 1
        if (R.zf) { pc = 0x73f56b; continue; } // 73f561: je 0x73f56b
        pc = 0x73f563; continue;
      case 0x73f563:
        R.fpop(); // 73f563: fstp st(0)
        R.fpush(0.0); // 73f565: fld qword ptr [0x9689a0]
        pc = 0x73f56b; continue;
      case 0x73f56b:
        R.push((R.ebx >>> 0)); // 73f56b: push ebx
        R.ftol(); // 73f56c: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73f571: mov ebp, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73f575: push eax
        R.push(0x60); // 73f576: push 0x60
        R.push((R.ebp >>> 0)); // 73f578: push ebp
        R.push((R.esi >>> 0)); // 73f579: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f57a: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73f57c: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73f581: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73f585: fmul qword ptr [esp + 0x28]
        R.fpush(0.0); // 73f589: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73f58f: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f591: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f593: test ah, 1
        if (R.zf) { pc = 0x73f5a0; continue; } // 73f596: je 0x73f5a0
        pc = 0x73f598; continue;
      case 0x73f598:
        R.fpop(); // 73f598: fstp st(0)
        R.fpush(0.0); // 73f59a: fld qword ptr [0x9689a0]
        pc = 0x73f5a0; continue;
      case 0x73f5a0:
        R.push(0x0); // 73f5a0: push 0
        R.push((R.ebx >>> 0)); // 73f5a2: push ebx
        R.ftol(); // 73f5a3: call 0x945640
        R.push((R.eax >>> 0)); // 73f5a8: push eax
        R.push(0x60); // 73f5a9: push 0x60
        R.push((R.ebp >>> 0)); // 73f5ab: push ebp
        R.push((R.esi >>> 0)); // 73f5ac: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f5ad: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73f5af: call 0x7386f0
        R.fpush(R.f64(((R.esp + 0x18) | 0))); // 73f5b4: fld qword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.5; // 73f5b8: fmul qword ptr [0x968968]
        R.fpush(0.0); // 73f5be: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73f5c4: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f5c6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f5c8: test ah, 1
        if (R.zf) { pc = 0x73f5d5; continue; } // 73f5cb: je 0x73f5d5
        pc = 0x73f5cd; continue;
      case 0x73f5cd:
        R.fpop(); // 73f5cd: fstp st(0)
        R.fpush(0.0); // 73f5cf: fld qword ptr [0x9689a0]
        pc = 0x73f5d5; continue;
      case 0x73f5d5:
        R.push(0x0); // 73f5d5: push 0
        R.ftol(); // 73f5d7: call 0x945640
        R.push((R.eax >>> 0)); // 73f5dc: push eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 73f5dd: mov eax, dword ptr [esp + 0x3c]
        R.push((R.ebx >>> 0)); // 73f5e1: push ebx
        R.push((R.eax >>> 0)); // 73f5e2: push eax
        R.push(0x8); // 73f5e3: push 8
        R.push(0x60); // 73f5e5: push 0x60
        R.push((R.esi >>> 0)); // 73f5e7: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f5e8: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73f5ea: call 0x736c00
        R.edi = (R.pop()) | 0; // 73f5ef: pop edi
        R.esi = (R.pop()) | 0; // 73f5f0: pop esi
        R.ebp = (R.pop()) | 0; // 73f5f1: pop ebp
        R.ebx = (R.pop()) | 0; // 73f5f2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73f5f3: add esp, 0x20
        return R.ret(4); // 73f5f6: ret 0x10
      case 0x73f5f9:
        R.ecx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 73f5f9: movsx ecx, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 73f5fe: mov dword ptr [esp + 0x3c], ecx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 73f602: fild dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x20) | 0)); // 73f606: fdiv qword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 73f60a: fst qword ptr [esp + 0x10]
        R.fpush(500.0); // 73f60e: fld qword ptr [0x968878]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73f614: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f616: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f618: test ah, 1
        if (R.zf) { pc = 0x73f625; continue; } // 73f61b: je 0x73f625
        pc = 0x73f61d; continue;
      case 0x73f61d:
        R.fpop(); // 73f61d: fstp st(0)
        R.fpush(500.0); // 73f61f: fld qword ptr [0x968878]
        pc = 0x73f625; continue;
      case 0x73f625:
        R.push((R.ebx >>> 0)); // 73f625: push ebx
        R.ftol(); // 73f626: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73f62b: mov ebp, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73f62f: push eax
        R.push(0x60); // 73f630: push 0x60
        R.push((R.ebp >>> 0)); // 73f632: push ebp
        R.push((R.esi >>> 0)); // 73f633: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f634: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73f636: call 0x738340
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73f63b: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + 5.0; // 73f63f: fadd dword ptr [0x968990]
        R.push(0x64); // 73f645: push 0x64
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 73f647: fstp dword ptr [esp + 0x3c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73f64b: call 0x90cfc0
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 73f650: mov dword ptr [esp + 0x44], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73f654: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 73f657: fild dword ptr [esp + 0x40]
        R.fcom(R.st[0], R.f32(((R.esp + 0x38) | 0))); R.fpop(); // 73f65b: fcomp dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f65f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f661: test ah, 1
        if (R.zf) { pc = 0x73f700; continue; } // 73f664: je 0x73f700
        pc = 0x73f66a; continue;
      case 0x73f66a:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 73f66a: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 73f66e: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 73f66f: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73f674: test eax, eax
        if (R.zf) { pc = 0x73f700; continue; } // 73f676: je 0x73f700
        pc = 0x73f67c; continue;
      case 0x73f67c:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 73f67c: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 73f680: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 73f681: call 0x4a4850
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x19, 8); // 73f686: cmp byte ptr [eax + 4], 0x19
        if (!R.cf) { pc = 0x73f700; continue; } // 73f68a: jae 0x73f700
        pc = 0x73f68c; continue;
      case 0x73f68c:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73f68c: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73f68e: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73f694: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73f697: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73f69a: mov edx, dword ptr [ecx]
        R.logic(R.m.u8(((R.eax + R.edx + 0xe) | 0) >>> 0) & 0x20, 8); // 73f69c: test byte ptr [eax + edx + 0xe], 0x20
        if (R.zf) { pc = 0x73f700; continue; } // 73f6a1: je 0x73f700
        pc = 0x73f6a3; continue;
      case 0x73f6a3:
        R.ecx = ((R.edx >>> 0)) | 0; // 73f6a3: mov ecx, edx
        R.fpush(500.0); // 73f6a5: fld qword ptr [0x968878]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xdf, 8)); // 73f6ab: and byte ptr [eax + ecx + 0xe], 0xdf
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 73f6b0: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73f6b4: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73f6b6: mov ecx, dword ptr [0xb67a44]
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); R.fpop(); // 73f6bc: fcomp qword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73f6c0: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73f6c2: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73f6c5: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) | 0x10, 8)); // 73f6c8: or byte ptr [eax + ecx + 0xe], 0x10
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 73f6cd: lea eax, [eax + ecx + 0xe]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f6d1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f6d3: test ah, 1
        if (R.zf) { pc = 0x73f6ed; continue; } // 73f6d6: je 0x73f6ed
        pc = 0x73f6d8; continue;
      case 0x73f6d8:
        R.fpush(500.0); // 73f6d8: fld qword ptr [0x968878]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73f6de: fmul qword ptr [esp + 0x28]
        R.push(0x1); // 73f6e2: push 1
        R.push((R.ebx >>> 0)); // 73f6e4: push ebx
        R.st[0] = R.st[0] + 250.0; // 73f6e5: fadd qword ptr [0x968898]
        pc = 0x73f724; continue; // 73f6eb: jmp 0x73f724
      case 0x73f6ed:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 73f6ed: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73f6f1: fmul qword ptr [esp + 0x28]
        R.push(0x1); // 73f6f5: push 1
        R.push((R.ebx >>> 0)); // 73f6f7: push ebx
        R.st[0] = R.st[0] + 250.0; // 73f6f8: fadd qword ptr [0x968898]
        pc = 0x73f724; continue; // 73f6fe: jmp 0x73f724
      case 0x73f700:
        R.fpush(500.0); // 73f700: fld qword ptr [0x968878]
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); R.fpop(); // 73f706: fcomp qword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f70a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f70c: test ah, 1
        if (R.zf) { pc = 0x73f719; continue; } // 73f70f: je 0x73f719
        pc = 0x73f711; continue;
      case 0x73f711:
        R.fpush(500.0); // 73f711: fld qword ptr [0x968878]
        pc = 0x73f71d; continue; // 73f717: jmp 0x73f71d
      case 0x73f719:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 73f719: fld qword ptr [esp + 0x10]
        pc = 0x73f71d; continue;
      case 0x73f71d:
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73f71d: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 73f721: push 0
        R.push((R.ebx >>> 0)); // 73f723: push ebx
        pc = 0x73f724; continue;
      case 0x73f724:
        R.ftol(); // 73f724: call 0x945640
        R.push((R.eax >>> 0)); // 73f729: push eax
        R.push(0x60); // 73f72a: push 0x60
        R.push((R.ebp >>> 0)); // 73f72c: push ebp
        R.push((R.esi >>> 0)); // 73f72d: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f72e: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73f730: call 0x7386f0
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 73f735: mov eax, dword ptr [esp + 0x3c]
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 73f739: neg eax
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 73f73b: mov dword ptr [esp + 0x40], eax
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 73f73f: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x20) | 0)); // 73f743: fdiv qword ptr [esp + 0x20]
        R.fpush(500.0); // 73f747: fld qword ptr [0x968878]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73f74d: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f74f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f751: test ah, 1
        if (R.zf) { pc = 0x73f75e; continue; } // 73f754: je 0x73f75e
        pc = 0x73f756; continue;
      case 0x73f756:
        R.fpop(); // 73f756: fstp st(0)
        R.fpush(500.0); // 73f758: fld qword ptr [0x968878]
        pc = 0x73f75e; continue;
      case 0x73f75e:
        R.push(0x0); // 73f75e: push 0
        R.ftol(); // 73f760: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 73f765: mov edx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 73f769: push eax
        R.push((R.ebx >>> 0)); // 73f76a: push ebx
        R.push((R.edx >>> 0)); // 73f76b: push edx
        R.push(0x50); // 73f76c: push 0x50
        R.push(0x60); // 73f76e: push 0x60
        R.push((R.esi >>> 0)); // 73f770: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f771: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73f773: call 0x736c00
        R.edi = (R.pop()) | 0; // 73f778: pop edi
        R.esi = (R.pop()) | 0; // 73f779: pop esi
        R.ebp = (R.pop()) | 0; // 73f77a: pop ebp
        R.ebx = (R.pop()) | 0; // 73f77b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73f77c: add esp, 0x20
        return R.ret(4); // 73f77f: ret 0x10
      case 0x73f782:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x43, 16); // 73f782: cmp bp, 0x43
        if (!R.zf) { pc = 0x73fd8d; continue; } // 73f786: jne 0x73fd8d
        pc = 0x73f78c; continue;
      case 0x73f78c:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 73f78c: mov ebx, dword ptr [esp + 0x3c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 73f790: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73f793: dec eax
        if (R.zf) { pc = 0x73fa85; continue; } // 73f794: je 0x73fa85
        pc = 0x73f79a; continue;
      case 0x73f79a:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73f79a: dec eax
        if (R.zf) { pc = 0x73f7c4; continue; } // 73f79b: je 0x73f7c4
        pc = 0x73f79d; continue;
      case 0x73f79d:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73f79d: dec eax
        if (!R.zf) { pc = 0x741011; continue; } // 73f79e: jne 0x741011
        pc = 0x73f7a4; continue;
      case 0x73f7a4:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73f7a4: mov eax, dword ptr [esp + 0x34]
        R.push(0x0); // 73f7a8: push 0
        R.push(0x0); // 73f7aa: push 0
        R.push((R.ebx >>> 0)); // 73f7ac: push ebx
        R.push((R.eax >>> 0)); // 73f7ad: push eax
        R.push(0x4); // 73f7ae: push 4
        R.push(0x43); // 73f7b0: push 0x43
        R.push((R.esi >>> 0)); // 73f7b2: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f7b3: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73f7b5: call 0x736c00
        R.edi = (R.pop()) | 0; // 73f7ba: pop edi
        R.esi = (R.pop()) | 0; // 73f7bb: pop esi
        R.ebp = (R.pop()) | 0; // 73f7bc: pop ebp
        R.ebx = (R.pop()) | 0; // 73f7bd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73f7be: add esp, 0x20
        return R.ret(4); // 73f7c1: ret 0x10
      case 0x73f7c4:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73f7c4: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 73f7c6: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 73f7c9: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73f7cc: mov eax, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 73f7d1: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 73f7d3: mov ax, word ptr [edx + ecx + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 73f7d8: test al, 0x20
        if (R.zf) { pc = 0x73f81e; continue; } // 73f7da: je 0x73f81e
        pc = 0x73f7dc; continue;
      case 0x73f7dc:
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 73f7dc: mov ebp, dword ptr [esp + 0x40]
        R.push((R.ebx >>> 0)); // 73f7e0: push ebx
        R.push(0x0); // 73f7e1: push 0
        R.push(0x43); // 73f7e3: push 0x43
        R.push((R.ebp >>> 0)); // 73f7e5: push ebp
        R.push((R.esi >>> 0)); // 73f7e6: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f7e7: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73f7e9: call 0x738340
        R.push(0x0); // 73f7ee: push 0
        R.push((R.ebx >>> 0)); // 73f7f0: push ebx
        R.push(0x0); // 73f7f1: push 0
        R.push(0x43); // 73f7f3: push 0x43
        R.push((R.ebp >>> 0)); // 73f7f5: push ebp
        R.push((R.esi >>> 0)); // 73f7f6: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f7f7: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73f7f9: call 0x7386f0
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73f7fe: mov edx, dword ptr [esp + 0x34]
        R.push(0x0); // 73f802: push 0
        R.push(0x0); // 73f804: push 0
        R.push((R.ebx >>> 0)); // 73f806: push ebx
        R.push((R.edx >>> 0)); // 73f807: push edx
        R.push(0x4); // 73f808: push 4
        R.push(0x43); // 73f80a: push 0x43
        R.push((R.esi >>> 0)); // 73f80c: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f80d: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73f80f: call 0x736c00
        R.edi = (R.pop()) | 0; // 73f814: pop edi
        R.esi = (R.pop()) | 0; // 73f815: pop esi
        R.ebp = (R.pop()) | 0; // 73f816: pop ebp
        R.ebx = (R.pop()) | 0; // 73f817: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73f818: add esp, 0x20
        return R.ret(4); // 73f81b: ret 0x10
      case 0x73f81e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 73f81e: test al, 0x10
        if (R.zf) { pc = 0x73f8d9; continue; } // 73f820: je 0x73f8d9
        pc = 0x73f826; continue;
      case 0x73f826:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73f826: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * -30.0; // 73f82a: fmul dword ptr [0x96d8a4]
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 73f830: fstp dword ptr [esp + 0x3c]
        R.fpush(0.0); // 73f834: fld dword ptr [0x968970]
        R.fcom(R.st[0], R.f32(((R.esp + 0x3c) | 0))); R.fpop(); // 73f83a: fcomp dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f83e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f840: test ah, 1
        if (R.zf) { pc = 0x73f84d; continue; } // 73f843: je 0x73f84d
        pc = 0x73f845; continue;
      case 0x73f845:
        R.fpush(0.0); // 73f845: fld dword ptr [0x968970]
        pc = 0x73f851; continue; // 73f84b: jmp 0x73f851
      case 0x73f84d:
        R.fpush(R.f32(((R.esp + 0x3c) | 0))); // 73f84d: fld dword ptr [esp + 0x3c]
        pc = 0x73f851; continue;
      case 0x73f851:
        R.push((R.ebx >>> 0)); // 73f851: push ebx
        R.ftol(); // 73f852: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73f857: mov ebp, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73f85b: push eax
        R.push(0x43); // 73f85c: push 0x43
        R.push((R.ebp >>> 0)); // 73f85e: push ebp
        R.push((R.esi >>> 0)); // 73f85f: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f860: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73f862: call 0x738340
        R.fpush(0.0); // 73f867: fld dword ptr [0x968970]
        R.fcom(R.st[0], R.f32(((R.esp + 0x3c) | 0))); R.fpop(); // 73f86d: fcomp dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f871: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f873: test ah, 1
        if (R.zf) { pc = 0x73f880; continue; } // 73f876: je 0x73f880
        pc = 0x73f878; continue;
      case 0x73f878:
        R.fpush(0.0); // 73f878: fld dword ptr [0x968970]
        pc = 0x73f884; continue; // 73f87e: jmp 0x73f884
      case 0x73f880:
        R.fpush(R.f32(((R.esp + 0x3c) | 0))); // 73f880: fld dword ptr [esp + 0x3c]
        pc = 0x73f884; continue;
      case 0x73f884:
        R.push(0x0); // 73f884: push 0
        R.push((R.ebx >>> 0)); // 73f886: push ebx
        R.ftol(); // 73f887: call 0x945640
        R.push((R.eax >>> 0)); // 73f88c: push eax
        R.push(0x43); // 73f88d: push 0x43
        R.push((R.ebp >>> 0)); // 73f88f: push ebp
        R.push((R.esi >>> 0)); // 73f890: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f891: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73f893: call 0x7386f0
        R.fpush(0.0); // 73f898: fld dword ptr [0x968970]
        R.fcom(R.st[0], R.f32(((R.esp + 0x3c) | 0))); R.fpop(); // 73f89e: fcomp dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f8a2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f8a4: test ah, 1
        if (R.zf) { pc = 0x73f8b1; continue; } // 73f8a7: je 0x73f8b1
        pc = 0x73f8a9; continue;
      case 0x73f8a9:
        R.fpush(0.0); // 73f8a9: fld dword ptr [0x968970]
        pc = 0x73f8b5; continue; // 73f8af: jmp 0x73f8b5
      case 0x73f8b1:
        R.fpush(R.f32(((R.esp + 0x3c) | 0))); // 73f8b1: fld dword ptr [esp + 0x3c]
        pc = 0x73f8b5; continue;
      case 0x73f8b5:
        R.push(0x0); // 73f8b5: push 0
        R.ftol(); // 73f8b7: call 0x945640
        R.push((R.eax >>> 0)); // 73f8bc: push eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 73f8bd: mov eax, dword ptr [esp + 0x3c]
        R.push((R.ebx >>> 0)); // 73f8c1: push ebx
        R.push((R.eax >>> 0)); // 73f8c2: push eax
        R.push(0x4); // 73f8c3: push 4
        R.push(0x43); // 73f8c5: push 0x43
        R.push((R.esi >>> 0)); // 73f8c7: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f8c8: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73f8ca: call 0x736c00
        R.edi = (R.pop()) | 0; // 73f8cf: pop edi
        R.esi = (R.pop()) | 0; // 73f8d0: pop esi
        R.ebp = (R.pop()) | 0; // 73f8d1: pop ebp
        R.ebx = (R.pop()) | 0; // 73f8d2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73f8d3: add esp, 0x20
        return R.ret(4); // 73f8d6: ret 0x10
      case 0x73f8d9:
        R.logic(((R.eax >>> 0) & 0xff) & 0x9, 8); // 73f8d9: test al, 9
        if (R.zf) { pc = 0x73f99a; continue; } // 73f8db: je 0x73f99a
        pc = 0x73f8e1; continue;
      case 0x73f8e1:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73f8e1: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 30.0; // 73f8e5: fmul dword ptr [0x96d880]
        R.st[0] = -500.0 - R.st[0]; // 73f8eb: fsubr dword ptr [0x96d3f4]
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 73f8f1: fstp dword ptr [esp + 0x3c]
        R.fpush(0.0); // 73f8f5: fld dword ptr [0x968970]
        R.fcom(R.st[0], R.f32(((R.esp + 0x3c) | 0))); R.fpop(); // 73f8fb: fcomp dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f8ff: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f901: test ah, 1
        if (R.zf) { pc = 0x73f90e; continue; } // 73f904: je 0x73f90e
        pc = 0x73f906; continue;
      case 0x73f906:
        R.fpush(0.0); // 73f906: fld dword ptr [0x968970]
        pc = 0x73f912; continue; // 73f90c: jmp 0x73f912
      case 0x73f90e:
        R.fpush(R.f32(((R.esp + 0x3c) | 0))); // 73f90e: fld dword ptr [esp + 0x3c]
        pc = 0x73f912; continue;
      case 0x73f912:
        R.push((R.ebx >>> 0)); // 73f912: push ebx
        R.ftol(); // 73f913: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73f918: mov ebp, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73f91c: push eax
        R.push(0x43); // 73f91d: push 0x43
        R.push((R.ebp >>> 0)); // 73f91f: push ebp
        R.push((R.esi >>> 0)); // 73f920: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f921: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73f923: call 0x738340
        R.fpush(0.0); // 73f928: fld dword ptr [0x968970]
        R.fcom(R.st[0], R.f32(((R.esp + 0x3c) | 0))); R.fpop(); // 73f92e: fcomp dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f932: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f934: test ah, 1
        if (R.zf) { pc = 0x73f941; continue; } // 73f937: je 0x73f941
        pc = 0x73f939; continue;
      case 0x73f939:
        R.fpush(0.0); // 73f939: fld dword ptr [0x968970]
        pc = 0x73f945; continue; // 73f93f: jmp 0x73f945
      case 0x73f941:
        R.fpush(R.f32(((R.esp + 0x3c) | 0))); // 73f941: fld dword ptr [esp + 0x3c]
        pc = 0x73f945; continue;
      case 0x73f945:
        R.push(0x0); // 73f945: push 0
        R.push((R.ebx >>> 0)); // 73f947: push ebx
        R.ftol(); // 73f948: call 0x945640
        R.push((R.eax >>> 0)); // 73f94d: push eax
        R.push(0x43); // 73f94e: push 0x43
        R.push((R.ebp >>> 0)); // 73f950: push ebp
        R.push((R.esi >>> 0)); // 73f951: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f952: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73f954: call 0x7386f0
        R.fpush(0.0); // 73f959: fld dword ptr [0x968970]
        R.fcom(R.st[0], R.f32(((R.esp + 0x3c) | 0))); R.fpop(); // 73f95f: fcomp dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f963: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f965: test ah, 1
        if (R.zf) { pc = 0x73f972; continue; } // 73f968: je 0x73f972
        pc = 0x73f96a; continue;
      case 0x73f96a:
        R.fpush(0.0); // 73f96a: fld dword ptr [0x968970]
        pc = 0x73f976; continue; // 73f970: jmp 0x73f976
      case 0x73f972:
        R.fpush(R.f32(((R.esp + 0x3c) | 0))); // 73f972: fld dword ptr [esp + 0x3c]
        pc = 0x73f976; continue;
      case 0x73f976:
        R.push(0x0); // 73f976: push 0
        R.ftol(); // 73f978: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 73f97d: mov ecx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 73f981: push eax
        R.push((R.ebx >>> 0)); // 73f982: push ebx
        R.push((R.ecx >>> 0)); // 73f983: push ecx
        R.push(0x8); // 73f984: push 8
        R.push(0x43); // 73f986: push 0x43
        R.push((R.esi >>> 0)); // 73f988: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f989: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73f98b: call 0x736c00
        R.edi = (R.pop()) | 0; // 73f990: pop edi
        R.esi = (R.pop()) | 0; // 73f991: pop esi
        R.ebp = (R.pop()) | 0; // 73f992: pop ebp
        R.ebx = (R.pop()) | 0; // 73f993: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73f994: add esp, 0x20
        return R.ret(4); // 73f997: ret 0x10
      case 0x73f99a:
        R.logic(((R.eax >>> 0) & 0xff) & 0x6, 8); // 73f99a: test al, 6
        if (R.zf) { pc = 0x73fa65; continue; } // 73f99c: je 0x73fa65
        pc = 0x73f9a2; continue;
      case 0x73f9a2:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73f9a2: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 40.0; // 73f9a6: fmul dword ptr [0x96d664]
        R.st[0] = -1500.0 - R.st[0]; // 73f9ac: fsubr dword ptr [0x96d8a0]
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 73f9b2: fstp dword ptr [esp + 0x3c]
        R.fpush(0.0); // 73f9b6: fld dword ptr [0x968970]
        R.fcom(R.st[0], R.f32(((R.esp + 0x3c) | 0))); R.fpop(); // 73f9bc: fcomp dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f9c0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f9c2: test ah, 1
        if (R.zf) { pc = 0x73f9cf; continue; } // 73f9c5: je 0x73f9cf
        pc = 0x73f9c7; continue;
      case 0x73f9c7:
        R.fpush(0.0); // 73f9c7: fld dword ptr [0x968970]
        pc = 0x73f9d3; continue; // 73f9cd: jmp 0x73f9d3
      case 0x73f9cf:
        R.fpush(R.f32(((R.esp + 0x3c) | 0))); // 73f9cf: fld dword ptr [esp + 0x3c]
        pc = 0x73f9d3; continue;
      case 0x73f9d3:
        R.push((R.ebx >>> 0)); // 73f9d3: push ebx
        R.ftol(); // 73f9d4: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73f9d9: mov ebp, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73f9dd: push eax
        R.push(0x43); // 73f9de: push 0x43
        R.push((R.ebp >>> 0)); // 73f9e0: push ebp
        R.push((R.esi >>> 0)); // 73f9e1: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73f9e2: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73f9e4: call 0x738340
        R.fpush(0.0); // 73f9e9: fld dword ptr [0x968970]
        R.fcom(R.st[0], R.f32(((R.esp + 0x3c) | 0))); R.fpop(); // 73f9ef: fcomp dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73f9f3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73f9f5: test ah, 1
        if (R.zf) { pc = 0x73fa02; continue; } // 73f9f8: je 0x73fa02
        pc = 0x73f9fa; continue;
      case 0x73f9fa:
        R.fpush(0.0); // 73f9fa: fld dword ptr [0x968970]
        pc = 0x73fa06; continue; // 73fa00: jmp 0x73fa06
      case 0x73fa02:
        R.fpush(R.f32(((R.esp + 0x3c) | 0))); // 73fa02: fld dword ptr [esp + 0x3c]
        pc = 0x73fa06; continue;
      case 0x73fa06:
        R.push(0x0); // 73fa06: push 0
        R.push((R.ebx >>> 0)); // 73fa08: push ebx
        R.ftol(); // 73fa09: call 0x945640
        R.push((R.eax >>> 0)); // 73fa0e: push eax
        R.push(0x43); // 73fa0f: push 0x43
        R.push((R.ebp >>> 0)); // 73fa11: push ebp
        R.push((R.esi >>> 0)); // 73fa12: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fa13: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73fa15: call 0x7386f0
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73fa1a: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 30.0; // 73fa1e: fmul dword ptr [0x96d880]
        R.st[0] = -500.0 - R.st[0]; // 73fa24: fsubr dword ptr [0x96d3f4]
        R.fpush(0.0); // 73fa2a: fld dword ptr [0x968970]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73fa30: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73fa32: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73fa34: test ah, 1
        if (R.zf) { pc = 0x73fa41; continue; } // 73fa37: je 0x73fa41
        pc = 0x73fa39; continue;
      case 0x73fa39:
        R.fpop(); // 73fa39: fstp st(0)
        R.fpush(0.0); // 73fa3b: fld dword ptr [0x968970]
        pc = 0x73fa41; continue;
      case 0x73fa41:
        R.push(0x0); // 73fa41: push 0
        R.ftol(); // 73fa43: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 73fa48: mov edx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 73fa4c: push eax
        R.push((R.ebx >>> 0)); // 73fa4d: push ebx
        R.push((R.edx >>> 0)); // 73fa4e: push edx
        R.push(0x8); // 73fa4f: push 8
        R.push(0x43); // 73fa51: push 0x43
        R.push((R.esi >>> 0)); // 73fa53: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fa54: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73fa56: call 0x736c00
        R.edi = (R.pop()) | 0; // 73fa5b: pop edi
        R.esi = (R.pop()) | 0; // 73fa5c: pop esi
        R.ebp = (R.pop()) | 0; // 73fa5d: pop ebp
        R.ebx = (R.pop()) | 0; // 73fa5e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73fa5f: add esp, 0x20
        return R.ret(4); // 73fa62: ret 0x10
      case 0x73fa65:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73fa65: mov eax, dword ptr [esp + 0x34]
        R.push(0x0); // 73fa69: push 0
        R.push(0x0); // 73fa6b: push 0
        R.push((R.ebx >>> 0)); // 73fa6d: push ebx
        R.push((R.eax >>> 0)); // 73fa6e: push eax
        R.push(0x8); // 73fa6f: push 8
        R.push(0x43); // 73fa71: push 0x43
        R.push((R.esi >>> 0)); // 73fa73: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fa74: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73fa76: call 0x736c00
        R.edi = (R.pop()) | 0; // 73fa7b: pop edi
        R.esi = (R.pop()) | 0; // 73fa7c: pop esi
        R.ebp = (R.pop()) | 0; // 73fa7d: pop ebp
        R.ebx = (R.pop()) | 0; // 73fa7e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73fa7f: add esp, 0x20
        return R.ret(4); // 73fa82: ret 0x10
      case 0x73fa85:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73fa85: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 73fa87: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 73fa8a: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73fa8d: mov eax, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 73fa92: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 73fa94: mov ax, word ptr [edx + ecx + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 73fa99: test al, 0x20
        if (R.zf) { pc = 0x73fb96; continue; } // 73fa9b: je 0x73fb96
        pc = 0x73faa1; continue;
      case 0x73faa1:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73faa1: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 20.0; // 73faa5: fmul dword ptr [0x96afb0]
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); // 73faab: fst dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] + 200.0; // 73faaf: fadd dword ptr [0x96d834]
        R.ftol(); // 73fab5: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 73faba: mov ebp, dword ptr [esp + 0x40]
        R.push((R.ebx >>> 0)); // 73fabe: push ebx
        R.push((R.eax >>> 0)); // 73fabf: push eax
        R.push(0x43); // 73fac0: push 0x43
        R.push((R.ebp >>> 0)); // 73fac2: push ebp
        R.push((R.esi >>> 0)); // 73fac3: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fac4: mov ecx, edi
        R.m.w16(((R.esp + 0x4c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 73fac6: mov word ptr [esp + 0x4c], ax
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73facb: call 0x738340
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73fad0: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + 5.0; // 73fad4: fadd dword ptr [0x968990]
        R.push(0x64); // 73fada: push 0x64
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 73fadc: fstp dword ptr [esp + 0x14]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73fae0: call 0x90cfc0
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 73fae5: mov dword ptr [esp + 0x44], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73fae9: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 73faec: fild dword ptr [esp + 0x40]
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); R.fpop(); // 73faf0: fcomp dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73faf4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73faf6: test ah, 1
        if (R.zf) { pc = 0x73fb60; continue; } // 73faf9: je 0x73fb60
        pc = 0x73fafb; continue;
      case 0x73fafb:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 73fafb: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 73faff: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 73fb00: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73fb05: test eax, eax
        if (R.zf) { pc = 0x73fb60; continue; } // 73fb07: je 0x73fb60
        pc = 0x73fb09; continue;
      case 0x73fb09:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 73fb09: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 73fb0d: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 73fb0e: call 0x4a4850
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x19, 8); // 73fb13: cmp byte ptr [eax + 4], 0x19
        if (!R.cf) { pc = 0x73fb60; continue; } // 73fb17: jae 0x73fb60
        pc = 0x73fb19; continue;
      case 0x73fb19:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73fb19: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73fb1b: mov ecx, dword ptr [0xb67a44]
        R.fpush(R.f32(((R.esp + 0x3c) | 0))); // 73fb21: fld dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73fb25: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73fb27: lea edx, [eax + eax*8]
        R.st[0] = R.st[0] + 400.0; // 73fb2a: fadd dword ptr [0x96d830]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73fb30: lea eax, [eax + edx*8]
        R.push(0x0); // 73fb33: push 0
        R.push((R.ebx >>> 0)); // 73fb35: push ebx
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xdf, 8)); // 73fb36: and byte ptr [eax + ecx + 0xe], 0xdf
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 73fb3b: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73fb3f: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73fb41: mov ecx, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73fb47: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73fb49: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73fb4c: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) | 0x10, 8)); // 73fb4f: or byte ptr [eax + ecx + 0xe], 0x10
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 73fb54: lea eax, [eax + ecx + 0xe]
        R.ftol(); // 73fb58: call 0x945640
        R.push((R.eax >>> 0)); // 73fb5d: push eax
        pc = 0x73fb68; continue; // 73fb5e: jmp 0x73fb68
      case 0x73fb60:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 73fb60: mov edx, dword ptr [esp + 0x38]
        R.push(0x0); // 73fb64: push 0
        R.push((R.ebx >>> 0)); // 73fb66: push ebx
        R.push((R.edx >>> 0)); // 73fb67: push edx
        pc = 0x73fb68; continue;
      case 0x73fb68:
        R.push(0x43); // 73fb68: push 0x43
        R.push((R.ebp >>> 0)); // 73fb6a: push ebp
        R.push((R.esi >>> 0)); // 73fb6b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fb6c: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73fb6e: call 0x7386f0
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 73fb73: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73fb77: mov ecx, dword ptr [esp + 0x34]
        R.push(0x0); // 73fb7b: push 0
        R.push((R.eax >>> 0)); // 73fb7d: push eax
        R.push((R.ebx >>> 0)); // 73fb7e: push ebx
        R.push((R.ecx >>> 0)); // 73fb7f: push ecx
        R.push(0x50); // 73fb80: push 0x50
        R.push(0x43); // 73fb82: push 0x43
        R.push((R.esi >>> 0)); // 73fb84: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fb85: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73fb87: call 0x736c00
        R.edi = (R.pop()) | 0; // 73fb8c: pop edi
        R.esi = (R.pop()) | 0; // 73fb8d: pop esi
        R.ebp = (R.pop()) | 0; // 73fb8e: pop ebp
        R.ebx = (R.pop()) | 0; // 73fb8f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73fb90: add esp, 0x20
        return R.ret(4); // 73fb93: ret 0x10
      case 0x73fb96:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 73fb96: test al, 0x10
        if (R.zf) { pc = 0x73fcb5; continue; } // 73fb98: je 0x73fcb5
        pc = 0x73fb9e; continue;
      case 0x73fb9e:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73fb9e: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 30.0; // 73fba2: fmul dword ptr [0x96d880]
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); // 73fba8: fst dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] + 200.0; // 73fbac: fadd dword ptr [0x96d834]
        R.ftol(); // 73fbb2: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 73fbb7: mov ebp, dword ptr [esp + 0x40]
        R.push((R.ebx >>> 0)); // 73fbbb: push ebx
        R.push((R.eax >>> 0)); // 73fbbc: push eax
        R.push(0x43); // 73fbbd: push 0x43
        R.push((R.ebp >>> 0)); // 73fbbf: push ebp
        R.push((R.esi >>> 0)); // 73fbc0: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fbc1: mov ecx, edi
        R.m.w16(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 73fbc3: mov word ptr [esp + 0x24], ax
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73fbc8: call 0x738340
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73fbcd: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + 5.0; // 73fbd1: fadd dword ptr [0x968990]
        R.push(0x64); // 73fbd7: push 0x64
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 73fbd9: fstp dword ptr [esp + 0x3c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73fbdd: call 0x90cfc0
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 73fbe2: mov dword ptr [esp + 0x44], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73fbe6: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 73fbe9: fild dword ptr [esp + 0x40]
        R.fcom(R.st[0], R.f32(((R.esp + 0x38) | 0))); R.fpop(); // 73fbed: fcomp dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73fbf1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73fbf3: test ah, 1
        if (R.zf) { pc = 0x73fc5d; continue; } // 73fbf6: je 0x73fc5d
        pc = 0x73fbf8; continue;
      case 0x73fbf8:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 73fbf8: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 73fbfc: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 73fbfd: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73fc02: test eax, eax
        if (R.zf) { pc = 0x73fc5d; continue; } // 73fc04: je 0x73fc5d
        pc = 0x73fc06; continue;
      case 0x73fc06:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 73fc06: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 73fc0a: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 73fc0b: call 0x4a4850
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x19, 8); // 73fc10: cmp byte ptr [eax + 4], 0x19
        if (!R.cf) { pc = 0x73fc5d; continue; } // 73fc14: jae 0x73fc5d
        pc = 0x73fc16; continue;
      case 0x73fc16:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73fc16: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73fc18: mov ecx, dword ptr [0xb67a44]
        R.fpush(R.f32(((R.esp + 0x3c) | 0))); // 73fc1e: fld dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73fc22: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73fc24: lea edx, [eax + eax*8]
        R.st[0] = R.st[0] + 400.0; // 73fc27: fadd dword ptr [0x96d830]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73fc2d: lea eax, [eax + edx*8]
        R.push(0x0); // 73fc30: push 0
        R.push((R.ebx >>> 0)); // 73fc32: push ebx
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xef, 8)); // 73fc33: and byte ptr [eax + ecx + 0xe], 0xef
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 73fc38: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73fc3c: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73fc3e: mov ecx, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73fc44: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73fc46: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73fc49: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) | 0x40, 8)); // 73fc4c: or byte ptr [eax + ecx + 0xe], 0x40
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 73fc51: lea eax, [eax + ecx + 0xe]
        R.ftol(); // 73fc55: call 0x945640
        R.push((R.eax >>> 0)); // 73fc5a: push eax
        pc = 0x73fc65; continue; // 73fc5b: jmp 0x73fc65
      case 0x73fc5d:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 73fc5d: mov edx, dword ptr [esp + 0x10]
        R.push(0x0); // 73fc61: push 0
        R.push((R.ebx >>> 0)); // 73fc63: push ebx
        R.push((R.edx >>> 0)); // 73fc64: push edx
        pc = 0x73fc65; continue;
      case 0x73fc65:
        R.push(0x43); // 73fc65: push 0x43
        R.push((R.ebp >>> 0)); // 73fc67: push ebp
        R.push((R.esi >>> 0)); // 73fc68: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fc69: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73fc6b: call 0x7386f0
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73fc70: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * -30.0; // 73fc74: fmul dword ptr [0x96d8a4]
        R.fpush(0.0); // 73fc7a: fld dword ptr [0x968970]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 73fc80: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73fc82: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73fc84: test ah, 1
        if (R.zf) { pc = 0x73fc91; continue; } // 73fc87: je 0x73fc91
        pc = 0x73fc89; continue;
      case 0x73fc89:
        R.fpop(); // 73fc89: fstp st(0)
        R.fpush(0.0); // 73fc8b: fld dword ptr [0x968970]
        pc = 0x73fc91; continue;
      case 0x73fc91:
        R.push(0x0); // 73fc91: push 0
        R.ftol(); // 73fc93: call 0x945640
        R.push((R.eax >>> 0)); // 73fc98: push eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 73fc99: mov eax, dword ptr [esp + 0x3c]
        R.push((R.ebx >>> 0)); // 73fc9d: push ebx
        R.push((R.eax >>> 0)); // 73fc9e: push eax
        R.push(0x50); // 73fc9f: push 0x50
        R.push(0x43); // 73fca1: push 0x43
        R.push((R.esi >>> 0)); // 73fca3: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fca4: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73fca6: call 0x736c00
        R.edi = (R.pop()) | 0; // 73fcab: pop edi
        R.esi = (R.pop()) | 0; // 73fcac: pop esi
        R.ebp = (R.pop()) | 0; // 73fcad: pop ebp
        R.ebx = (R.pop()) | 0; // 73fcae: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73fcaf: add esp, 0x20
        return R.ret(4); // 73fcb2: ret 0x10
      case 0x73fcb5:
        R.logic(((R.eax >>> 0) & 0xff) & 0x9, 8); // 73fcb5: test al, 9
        if (R.zf) { pc = 0x73fd0e; continue; } // 73fcb7: je 0x73fd0e
        pc = 0x73fcb9; continue;
      case 0x73fcb9:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73fcb9: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 20.0; // 73fcbd: fmul dword ptr [0x96afb0]
        R.ftol(); // 73fcc3: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 73fcc8: mov ecx, dword ptr [esp + 0x40]
        R.ebp = ((R.ebp & 0xffff0000) | (((((R.eax >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 73fccc: mov bp, ax
        R.push((R.ebx >>> 0)); // 73fccf: push ebx
        R.push((R.ebp >>> 0)); // 73fcd0: push ebp
        R.push(0x43); // 73fcd1: push 0x43
        R.push((R.ecx >>> 0)); // 73fcd3: push ecx
        R.push((R.esi >>> 0)); // 73fcd4: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fcd5: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73fcd7: call 0x738340
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 73fcdc: mov edx, dword ptr [esp + 0x40]
        R.push(0x0); // 73fce0: push 0
        R.push((R.ebx >>> 0)); // 73fce2: push ebx
        R.push((R.ebp >>> 0)); // 73fce3: push ebp
        R.push(0x43); // 73fce4: push 0x43
        R.push((R.edx >>> 0)); // 73fce6: push edx
        R.push((R.esi >>> 0)); // 73fce7: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fce8: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73fcea: call 0x7386f0
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73fcef: mov eax, dword ptr [esp + 0x34]
        R.push(0x0); // 73fcf3: push 0
        R.push((R.ebp >>> 0)); // 73fcf5: push ebp
        R.push((R.ebx >>> 0)); // 73fcf6: push ebx
        R.push((R.eax >>> 0)); // 73fcf7: push eax
        R.push(0x50); // 73fcf8: push 0x50
        R.push(0x43); // 73fcfa: push 0x43
        R.push((R.esi >>> 0)); // 73fcfc: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fcfd: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73fcff: call 0x736c00
        R.edi = (R.pop()) | 0; // 73fd04: pop edi
        R.esi = (R.pop()) | 0; // 73fd05: pop esi
        R.ebp = (R.pop()) | 0; // 73fd06: pop ebp
        R.ebx = (R.pop()) | 0; // 73fd07: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73fd08: add esp, 0x20
        return R.ret(4); // 73fd0b: ret 0x10
      case 0x73fd0e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x6, 8); // 73fd0e: test al, 6
        if (R.zf) { pc = 0x73fd6d; continue; } // 73fd10: je 0x73fd6d
        pc = 0x73fd12; continue;
      case 0x73fd12:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 73fd12: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 20.0; // 73fd16: fmul dword ptr [0x96afb0]
        R.st[0] = R.st[0] - 150.0; // 73fd1c: fsub dword ptr [0x96d840]
        R.ftol(); // 73fd22: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 73fd27: mov ecx, dword ptr [esp + 0x40]
        R.ebp = ((R.ebp & 0xffff0000) | (((((R.eax >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 73fd2b: mov bp, ax
        R.push((R.ebx >>> 0)); // 73fd2e: push ebx
        R.push((R.ebp >>> 0)); // 73fd2f: push ebp
        R.push(0x43); // 73fd30: push 0x43
        R.push((R.ecx >>> 0)); // 73fd32: push ecx
        R.push((R.esi >>> 0)); // 73fd33: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fd34: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73fd36: call 0x738340
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 73fd3b: mov edx, dword ptr [esp + 0x40]
        R.push(0x0); // 73fd3f: push 0
        R.push((R.ebx >>> 0)); // 73fd41: push ebx
        R.push((R.ebp >>> 0)); // 73fd42: push ebp
        R.push(0x43); // 73fd43: push 0x43
        R.push((R.edx >>> 0)); // 73fd45: push edx
        R.push((R.esi >>> 0)); // 73fd46: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fd47: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73fd49: call 0x7386f0
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73fd4e: mov eax, dword ptr [esp + 0x34]
        R.push(0x0); // 73fd52: push 0
        R.push((R.ebp >>> 0)); // 73fd54: push ebp
        R.push((R.ebx >>> 0)); // 73fd55: push ebx
        R.push((R.eax >>> 0)); // 73fd56: push eax
        R.push(0x50); // 73fd57: push 0x50
        R.push(0x43); // 73fd59: push 0x43
        R.push((R.esi >>> 0)); // 73fd5b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fd5c: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73fd5e: call 0x736c00
        R.edi = (R.pop()) | 0; // 73fd63: pop edi
        R.esi = (R.pop()) | 0; // 73fd64: pop esi
        R.ebp = (R.pop()) | 0; // 73fd65: pop ebp
        R.ebx = (R.pop()) | 0; // 73fd66: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73fd67: add esp, 0x20
        return R.ret(4); // 73fd6a: ret 0x10
      case 0x73fd6d:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73fd6d: mov ecx, dword ptr [esp + 0x34]
        R.push(0x0); // 73fd71: push 0
        R.push(0x0); // 73fd73: push 0
        R.push((R.ebx >>> 0)); // 73fd75: push ebx
        R.push((R.ecx >>> 0)); // 73fd76: push ecx
        R.push(0x50); // 73fd77: push 0x50
        R.push(0x43); // 73fd79: push 0x43
        R.push((R.esi >>> 0)); // 73fd7b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fd7c: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73fd7e: call 0x736c00
        R.edi = (R.pop()) | 0; // 73fd83: pop edi
        R.esi = (R.pop()) | 0; // 73fd84: pop esi
        R.ebp = (R.pop()) | 0; // 73fd85: pop ebp
        R.ebx = (R.pop()) | 0; // 73fd86: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73fd87: add esp, 0x20
        return R.ret(4); // 73fd8a: ret 0x10
      case 0x73fd8d:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x40, 16); // 73fd8d: cmp bp, 0x40
        if (R.zf) { pc = 0x7401e5; continue; } // 73fd91: je 0x7401e5
        pc = 0x73fd97; continue;
      case 0x73fd97:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x41, 16); // 73fd97: cmp bp, 0x41
        if (R.zf) { pc = 0x7401e5; continue; } // 73fd9b: je 0x7401e5
        pc = 0x73fda1; continue;
      case 0x73fda1:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x42, 16); // 73fda1: cmp bp, 0x42
        if (!R.zf) { pc = 0x73fee0; continue; } // 73fda5: jne 0x73fee0
        pc = 0x73fdab; continue;
      case 0x73fdab:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73fdab: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 73fdad: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 73fdb3: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73fdb6: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73fdb9: mov edx, dword ptr [ecx]
        R.logic(R.m.u8(((R.eax + R.edx + 0xe) | 0) >>> 0) & 0x6, 8); // 73fdbb: test byte ptr [eax + edx + 0xe], 6
        if (R.zf) { pc = 0x73fdd2; continue; } // 73fdc0: je 0x73fdd2
        pc = 0x73fdc2; continue;
      case 0x73fdc2:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 73fdc2: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ff80000); // 73fdca: mov dword ptr [esp + 0x24], 0x3ff80000
        pc = 0x73fdd2; continue;
      case 0x73fdd2:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 73fdd2: mov ebx, dword ptr [esp + 0x3c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 73fdd6: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73fdd9: dec eax
        if (R.zf) { pc = 0x73fe7a; continue; } // 73fdda: je 0x73fe7a
        pc = 0x73fde0; continue;
      case 0x73fde0:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73fde0: dec eax
        if (R.zf) { pc = 0x73fe0a; continue; } // 73fde1: je 0x73fe0a
        pc = 0x73fde3; continue;
      case 0x73fde3:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73fde3: dec eax
        if (!R.zf) { pc = 0x741011; continue; } // 73fde4: jne 0x741011
        pc = 0x73fdea; continue;
      case 0x73fdea:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73fdea: mov eax, dword ptr [esp + 0x34]
        R.push(0x0); // 73fdee: push 0
        R.push(0x0); // 73fdf0: push 0
        R.push((R.ebx >>> 0)); // 73fdf2: push ebx
        R.push((R.eax >>> 0)); // 73fdf3: push eax
        R.push(0x4); // 73fdf4: push 4
        R.push(0x42); // 73fdf6: push 0x42
        R.push((R.esi >>> 0)); // 73fdf8: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fdf9: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73fdfb: call 0x736c00
        R.edi = (R.pop()) | 0; // 73fe00: pop edi
        R.esi = (R.pop()) | 0; // 73fe01: pop esi
        R.ebp = (R.pop()) | 0; // 73fe02: pop ebp
        R.ebx = (R.pop()) | 0; // 73fe03: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73fe04: add esp, 0x20
        return R.ret(4); // 73fe07: ret 0x10
      case 0x73fe0a:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73fe0a: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * -500.0; // 73fe0e: fmul qword ptr [0x96d898]
        R.push((R.ebx >>> 0)); // 73fe14: push ebx
        R.ftol(); // 73fe15: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 73fe1a: mov ebp, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 73fe1e: push eax
        R.push(0x42); // 73fe1f: push 0x42
        R.push((R.ebp >>> 0)); // 73fe21: push ebp
        R.push((R.esi >>> 0)); // 73fe22: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fe23: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73fe25: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73fe2a: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73fe2e: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 73fe32: push 0
        R.push((R.ebx >>> 0)); // 73fe34: push ebx
        R.st[0] = R.st[0] * -500.0; // 73fe35: fmul qword ptr [0x96d898]
        R.ftol(); // 73fe3b: call 0x945640
        R.push((R.eax >>> 0)); // 73fe40: push eax
        R.push(0x42); // 73fe41: push 0x42
        R.push((R.ebp >>> 0)); // 73fe43: push ebp
        R.push((R.esi >>> 0)); // 73fe44: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fe45: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73fe47: call 0x7386f0
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73fe4c: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * -250.0; // 73fe50: fmul qword ptr [0x96d890]
        R.push(0x0); // 73fe56: push 0
        R.ftol(); // 73fe58: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 73fe5d: mov ecx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 73fe61: push eax
        R.push((R.ebx >>> 0)); // 73fe62: push ebx
        R.push((R.ecx >>> 0)); // 73fe63: push ecx
        R.push(0x8); // 73fe64: push 8
        R.push(0x42); // 73fe66: push 0x42
        R.push((R.esi >>> 0)); // 73fe68: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fe69: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73fe6b: call 0x736c00
        R.edi = (R.pop()) | 0; // 73fe70: pop edi
        R.esi = (R.pop()) | 0; // 73fe71: pop esi
        R.ebp = (R.pop()) | 0; // 73fe72: pop ebp
        R.ebx = (R.pop()) | 0; // 73fe73: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73fe74: add esp, 0x20
        return R.ret(4); // 73fe77: ret 0x10
      case 0x73fe7a:
        R.fpush(500.0); // 73fe7a: fld qword ptr [0x968878]
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x20) | 0)); // 73fe80: fdiv qword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 73fe84: fst qword ptr [esp + 0x20]
        R.ftol(); // 73fe88: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 73fe8d: mov edx, dword ptr [esp + 0x40]
        R.ebp = ((R.ebp & 0xffff0000) | (((((R.eax >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 73fe91: mov bp, ax
        R.push((R.ebx >>> 0)); // 73fe94: push ebx
        R.push((R.ebp >>> 0)); // 73fe95: push ebp
        R.push(0x42); // 73fe96: push 0x42
        R.push((R.edx >>> 0)); // 73fe98: push edx
        R.push((R.esi >>> 0)); // 73fe99: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fe9a: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73fe9c: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 73fea1: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 73fea5: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 73fea9: push 0
        R.push((R.ebx >>> 0)); // 73feab: push ebx
        R.ftol(); // 73feac: call 0x945640
        R.push((R.eax >>> 0)); // 73feb1: push eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 73feb2: mov eax, dword ptr [esp + 0x4c]
        R.push(0x42); // 73feb6: push 0x42
        R.push((R.eax >>> 0)); // 73feb8: push eax
        R.push((R.esi >>> 0)); // 73feb9: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73feba: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73febc: call 0x7386f0
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73fec1: mov ecx, dword ptr [esp + 0x34]
        R.push(0x0); // 73fec5: push 0
        R.push((R.ebp >>> 0)); // 73fec7: push ebp
        R.push((R.ebx >>> 0)); // 73fec8: push ebx
        R.push((R.ecx >>> 0)); // 73fec9: push ecx
        R.push(0x50); // 73feca: push 0x50
        R.push(0x42); // 73fecc: push 0x42
        R.push((R.esi >>> 0)); // 73fece: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73fecf: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73fed1: call 0x736c00
        R.edi = (R.pop()) | 0; // 73fed6: pop edi
        R.esi = (R.pop()) | 0; // 73fed7: pop esi
        R.ebp = (R.pop()) | 0; // 73fed8: pop ebp
        R.ebx = (R.pop()) | 0; // 73fed9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73feda: add esp, 0x20
        return R.ret(4); // 73fedd: ret 0x10
      case 0x73fee0:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x52, 16); // 73fee0: cmp bp, 0x52
        if (!R.zf) { pc = 0x740113; continue; } // 73fee4: jne 0x740113
        pc = 0x73feea; continue;
      case 0x73feea:
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 73feea: mov ebp, dword ptr [esp + 0x40]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 73feee: test ebp, ebp
        if (R.zf) { pc = 0x741011; continue; } // 73fef0: je 0x741011
        pc = 0x73fef6; continue;
      case 0x73fef6:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 73fef6: mov ebx, dword ptr [esp + 0x3c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 73fefa: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73fefd: dec eax
        if (R.zf) { pc = 0x740067; continue; } // 73fefe: je 0x740067
        pc = 0x73ff04; continue;
      case 0x73ff04:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73ff04: dec eax
        if (R.zf) { pc = 0x73ffbb; continue; } // 73ff05: je 0x73ffbb
        pc = 0x73ff0b; continue;
      case 0x73ff0b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73ff0b: dec eax
        if (!R.zf) { pc = 0x741011; continue; } // 73ff0c: jne 0x741011
        pc = 0x73ff12; continue;
      case 0x73ff12:
        R.push((R.esi >>> 0)); // 73ff12: push esi
        R.push((R.ebp >>> 0)); // 73ff13: push ebp
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 73ff14: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73ff19: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73ff1c: test eax, eax
        if (R.zf) { pc = 0x73ff28; continue; } // 73ff1e: je 0x73ff28
        pc = 0x73ff20; continue;
      case 0x73ff20:
        R.push((R.ebx >>> 0)); // 73ff20: push ebx
        R.push(0xffffff38); // 73ff21: push 0xffffff38
        pc = 0x73ff3c; continue; // 73ff26: jmp 0x73ff3c
      case 0x73ff28:
        R.push((R.esi >>> 0)); // 73ff28: push esi
        R.push((R.ebp >>> 0)); // 73ff29: push ebp
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 73ff2a: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73ff2f: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73ff32: test eax, eax
        if (R.zf) { pc = 0x73ff47; continue; } // 73ff34: je 0x73ff47
        pc = 0x73ff36; continue;
      case 0x73ff36:
        R.push((R.ebx >>> 0)); // 73ff36: push ebx
        R.push(0xc8); // 73ff37: push 0xc8
        pc = 0x73ff3c; continue;
      case 0x73ff3c:
        R.push(0x52); // 73ff3c: push 0x52
        R.push((R.ebp >>> 0)); // 73ff3e: push ebp
        R.push((R.esi >>> 0)); // 73ff3f: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73ff40: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73ff42: call 0x738340
        pc = 0x73ff47; continue;
      case 0x73ff47:
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 73ff47: mov edx, dword ptr [esi + 0xbf]
        R.push((R.edx >>> 0)); // 73ff4d: push edx
        R.push((R.ebp >>> 0)); // 73ff4e: push ebp
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 73ff4f: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73ff54: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73ff57: test eax, eax
        if (R.zf) { pc = 0x73ff6a; continue; } // 73ff59: je 0x73ff6a
        pc = 0x73ff5b; continue;
      case 0x73ff5b:
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 73ff5b: fld qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * -200.0; // 73ff5f: fmul qword ptr [0x96d828]
        R.push(0x0); // 73ff65: push 0
        R.push((R.ebx >>> 0)); // 73ff67: push ebx
        pc = 0x73ff8b; continue; // 73ff68: jmp 0x73ff8b
      case 0x73ff6a:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 73ff6a: mov eax, dword ptr [esi + 0xbf]
        R.push((R.eax >>> 0)); // 73ff70: push eax
        R.push((R.ebp >>> 0)); // 73ff71: push ebp
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 73ff72: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73ff77: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73ff7a: test eax, eax
        if (R.zf) { pc = 0x73ff9c; continue; } // 73ff7c: je 0x73ff9c
        pc = 0x73ff7e; continue;
      case 0x73ff7e:
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 73ff7e: fld qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 200.0; // 73ff82: fmul qword ptr [0x96a648]
        R.push(0x0); // 73ff88: push 0
        R.push((R.ebx >>> 0)); // 73ff8a: push ebx
        pc = 0x73ff8b; continue;
      case 0x73ff8b:
        R.ftol(); // 73ff8b: call 0x945640
        R.push((R.eax >>> 0)); // 73ff90: push eax
        R.push(0x52); // 73ff91: push 0x52
        R.push((R.ebp >>> 0)); // 73ff93: push ebp
        R.push((R.esi >>> 0)); // 73ff94: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73ff95: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 73ff97: call 0x7386f0
        pc = 0x73ff9c; continue;
      case 0x73ff9c:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 73ff9c: mov ecx, dword ptr [esp + 0x34]
        R.push((R.ebp >>> 0)); // 73ffa0: push ebp
        R.push(0x0); // 73ffa1: push 0
        R.push((R.ebx >>> 0)); // 73ffa3: push ebx
        R.push((R.ecx >>> 0)); // 73ffa4: push ecx
        R.push(0x4); // 73ffa5: push 4
        R.push(0x52); // 73ffa7: push 0x52
        R.push((R.esi >>> 0)); // 73ffa9: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73ffaa: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 73ffac: call 0x736c00
        R.edi = (R.pop()) | 0; // 73ffb1: pop edi
        R.esi = (R.pop()) | 0; // 73ffb2: pop esi
        R.ebp = (R.pop()) | 0; // 73ffb3: pop ebp
        R.ebx = (R.pop()) | 0; // 73ffb4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 73ffb5: add esp, 0x20
        return R.ret(4); // 73ffb8: ret 0x10
      case 0x73ffbb:
        R.push((R.esi >>> 0)); // 73ffbb: push esi
        R.push((R.ebp >>> 0)); // 73ffbc: push ebp
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 73ffbd: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73ffc2: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73ffc5: test eax, eax
        if (R.zf) { pc = 0x73ffd1; continue; } // 73ffc7: je 0x73ffd1
        pc = 0x73ffc9; continue;
      case 0x73ffc9:
        R.push((R.ebx >>> 0)); // 73ffc9: push ebx
        R.push(0xfffffc18); // 73ffca: push 0xfffffc18
        pc = 0x73ffe5; continue; // 73ffcf: jmp 0x73ffe5
      case 0x73ffd1:
        R.push((R.esi >>> 0)); // 73ffd1: push esi
        R.push((R.ebp >>> 0)); // 73ffd2: push ebp
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 73ffd3: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73ffd8: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73ffdb: test eax, eax
        if (R.zf) { pc = 0x73fff0; continue; } // 73ffdd: je 0x73fff0
        pc = 0x73ffdf; continue;
      case 0x73ffdf:
        R.push((R.ebx >>> 0)); // 73ffdf: push ebx
        R.push(0x3e8); // 73ffe0: push 0x3e8
        pc = 0x73ffe5; continue;
      case 0x73ffe5:
        R.push(0x52); // 73ffe5: push 0x52
        R.push((R.ebp >>> 0)); // 73ffe7: push ebp
        R.push((R.esi >>> 0)); // 73ffe8: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 73ffe9: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 73ffeb: call 0x738340
        pc = 0x73fff0; continue;
      case 0x73fff0:
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 73fff0: mov edx, dword ptr [esi + 0xbf]
        R.push((R.edx >>> 0)); // 73fff6: push edx
        R.push((R.ebp >>> 0)); // 73fff7: push ebp
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 73fff8: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73fffd: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 740000: test eax, eax
        if (R.zf) { pc = 0x740013; continue; } // 740002: je 0x740013
        pc = 0x740004; continue;
      case 0x740004:
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 740004: fld qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * -1000.0; // 740008: fmul qword ptr [0x96d7f8]
        R.push(0x0); // 74000e: push 0
        R.push((R.ebx >>> 0)); // 740010: push ebx
        pc = 0x740034; continue; // 740011: jmp 0x740034
      case 0x740013:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 740013: mov eax, dword ptr [esi + 0xbf]
        R.push((R.eax >>> 0)); // 740019: push eax
        R.push((R.ebp >>> 0)); // 74001a: push ebp
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 74001b: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 740020: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 740023: test eax, eax
        if (R.zf) { pc = 0x740045; continue; } // 740025: je 0x740045
        pc = 0x740027; continue;
      case 0x740027:
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 740027: fld qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 1000.0; // 74002b: fmul qword ptr [0x968908]
        R.push(0x0); // 740031: push 0
        R.push((R.ebx >>> 0)); // 740033: push ebx
        pc = 0x740034; continue;
      case 0x740034:
        R.ftol(); // 740034: call 0x945640
        R.push((R.eax >>> 0)); // 740039: push eax
        R.push(0x52); // 74003a: push 0x52
        R.push((R.ebp >>> 0)); // 74003c: push ebp
        R.push((R.esi >>> 0)); // 74003d: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 74003e: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 740040: call 0x7386f0
        pc = 0x740045; continue;
      case 0x740045:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 740045: mov ecx, dword ptr [esp + 0x34]
        R.push((R.ebp >>> 0)); // 740049: push ebp
        R.push(0x0); // 74004a: push 0
        R.push((R.ebx >>> 0)); // 74004c: push ebx
        R.push((R.ecx >>> 0)); // 74004d: push ecx
        R.push(0x80); // 74004e: push 0x80
        R.push(0x52); // 740053: push 0x52
        R.push((R.esi >>> 0)); // 740055: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740056: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 740058: call 0x736c00
        R.edi = (R.pop()) | 0; // 74005d: pop edi
        R.esi = (R.pop()) | 0; // 74005e: pop esi
        R.ebp = (R.pop()) | 0; // 74005f: pop ebp
        R.ebx = (R.pop()) | 0; // 740060: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 740061: add esp, 0x20
        return R.ret(4); // 740064: ret 0x10
      case 0x740067:
        R.push((R.esi >>> 0)); // 740067: push esi
        R.push((R.ebp >>> 0)); // 740068: push ebp
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 740069: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 74006e: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 740071: test eax, eax
        if (R.zf) { pc = 0x74007d; continue; } // 740073: je 0x74007d
        pc = 0x740075; continue;
      case 0x740075:
        R.push((R.ebx >>> 0)); // 740075: push ebx
        R.push(0x3e8); // 740076: push 0x3e8
        pc = 0x740091; continue; // 74007b: jmp 0x740091
      case 0x74007d:
        R.push((R.esi >>> 0)); // 74007d: push esi
        R.push((R.ebp >>> 0)); // 74007e: push ebp
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 74007f: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 740084: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 740087: test eax, eax
        if (R.zf) { pc = 0x74009c; continue; } // 740089: je 0x74009c
        pc = 0x74008b; continue;
      case 0x74008b:
        R.push((R.ebx >>> 0)); // 74008b: push ebx
        R.push(0xfffffc18); // 74008c: push 0xfffffc18
        pc = 0x740091; continue;
      case 0x740091:
        R.push(0x52); // 740091: push 0x52
        R.push((R.ebp >>> 0)); // 740093: push ebp
        R.push((R.esi >>> 0)); // 740094: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740095: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 740097: call 0x738340
        pc = 0x74009c; continue;
      case 0x74009c:
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 74009c: mov edx, dword ptr [esi + 0xbf]
        R.push((R.edx >>> 0)); // 7400a2: push edx
        R.push((R.ebp >>> 0)); // 7400a3: push ebp
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 7400a4: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7400a9: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7400ac: test eax, eax
        if (R.zf) { pc = 0x7400bf; continue; } // 7400ae: je 0x7400bf
        pc = 0x7400b0; continue;
      case 0x7400b0:
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 7400b0: fld qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 1000.0; // 7400b4: fmul qword ptr [0x968908]
        R.push(0x0); // 7400ba: push 0
        R.push((R.ebx >>> 0)); // 7400bc: push ebx
        pc = 0x7400e0; continue; // 7400bd: jmp 0x7400e0
      case 0x7400bf:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 7400bf: mov eax, dword ptr [esi + 0xbf]
        R.push((R.eax >>> 0)); // 7400c5: push eax
        R.push((R.ebp >>> 0)); // 7400c6: push ebp
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 7400c7: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7400cc: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7400cf: test eax, eax
        if (R.zf) { pc = 0x7400f1; continue; } // 7400d1: je 0x7400f1
        pc = 0x7400d3; continue;
      case 0x7400d3:
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 7400d3: fld qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * -1000.0; // 7400d7: fmul qword ptr [0x96d7f8]
        R.push(0x0); // 7400dd: push 0
        R.push((R.ebx >>> 0)); // 7400df: push ebx
        pc = 0x7400e0; continue;
      case 0x7400e0:
        R.ftol(); // 7400e0: call 0x945640
        R.push((R.eax >>> 0)); // 7400e5: push eax
        R.push(0x52); // 7400e6: push 0x52
        R.push((R.ebp >>> 0)); // 7400e8: push ebp
        R.push((R.esi >>> 0)); // 7400e9: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 7400ea: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 7400ec: call 0x7386f0
        pc = 0x7400f1; continue;
      case 0x7400f1:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7400f1: mov ecx, dword ptr [esp + 0x34]
        R.push((R.ebp >>> 0)); // 7400f5: push ebp
        R.push(0x0); // 7400f6: push 0
        R.push((R.ebx >>> 0)); // 7400f8: push ebx
        R.push((R.ecx >>> 0)); // 7400f9: push ecx
        R.push(0x300); // 7400fa: push 0x300
        R.push(0x52); // 7400ff: push 0x52
        R.push((R.esi >>> 0)); // 740101: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740102: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 740104: call 0x736c00
        R.edi = (R.pop()) | 0; // 740109: pop edi
        R.esi = (R.pop()) | 0; // 74010a: pop esi
        R.ebp = (R.pop()) | 0; // 74010b: pop ebp
        R.ebx = (R.pop()) | 0; // 74010c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 74010d: add esp, 0x20
        return R.ret(4); // 740110: ret 0x10
      case 0x740113:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x44, 16); // 740113: cmp bp, 0x44
        if (!R.zf) { pc = 0x74017a; continue; } // 740117: jne 0x74017a
        pc = 0x740119; continue;
      case 0x740119:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 740119: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 74011d: movsx ecx, al
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 740120: dec ecx
        if (R.zf) { pc = 0x740152; continue; } // 740121: je 0x740152
        pc = 0x740123; continue;
      case 0x740123:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 740123: dec ecx
        if (!R.zf) { pc = 0x741011; continue; } // 740124: jne 0x741011
        pc = 0x74012a; continue;
      case 0x74012a:
        R.push((R.eax >>> 0)); // 74012a: push eax
        R.push(0xffffff38); // 74012b: push 0xffffff38
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 740130: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 740135: mov edx, dword ptr [esp + 0x48]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 740139: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 74013c: mov ecx, edi
        R.push((R.eax >>> 0)); // 74013e: push eax
        R.push(0x44); // 74013f: push 0x44
        R.push((R.edx >>> 0)); // 740141: push edx
        R.push((R.esi >>> 0)); // 740142: push esi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 740143: call 0x738340
        R.edi = (R.pop()) | 0; // 740148: pop edi
        R.esi = (R.pop()) | 0; // 740149: pop esi
        R.ebp = (R.pop()) | 0; // 74014a: pop ebp
        R.ebx = (R.pop()) | 0; // 74014b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 74014c: add esp, 0x20
        return R.ret(4); // 74014f: ret 0x10
      case 0x740152:
        R.push((R.eax >>> 0)); // 740152: push eax
        R.push(0xc8); // 740153: push 0xc8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 740158: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74015d: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 740160: mov ecx, edi
        R.push((R.eax >>> 0)); // 740162: push eax
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 740163: mov eax, dword ptr [esp + 0x48]
        R.push(0x44); // 740167: push 0x44
        R.push((R.eax >>> 0)); // 740169: push eax
        R.push((R.esi >>> 0)); // 74016a: push esi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 74016b: call 0x738340
        R.edi = (R.pop()) | 0; // 740170: pop edi
        R.esi = (R.pop()) | 0; // 740171: pop esi
        R.ebp = (R.pop()) | 0; // 740172: pop ebp
        R.ebx = (R.pop()) | 0; // 740173: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 740174: add esp, 0x20
        return R.ret(4); // 740177: ret 0x10
      case 0x74017a:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x5a, 16); // 74017a: cmp bp, 0x5a
        if (!R.zf) { pc = 0x741011; continue; } // 74017e: jne 0x741011
        pc = 0x740184; continue;
      case 0x740184:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 740184: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 740188: movsx ecx, al
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 74018b: dec ecx
        if (R.zf) { pc = 0x7401bd; continue; } // 74018c: je 0x7401bd
        pc = 0x74018e; continue;
      case 0x74018e:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 74018e: dec ecx
        if (!R.zf) { pc = 0x741011; continue; } // 74018f: jne 0x741011
        pc = 0x740195; continue;
      case 0x740195:
        R.push((R.eax >>> 0)); // 740195: push eax
        R.push(0xffffff38); // 740196: push 0xffffff38
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74019b: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7401a0: mov ecx, dword ptr [esp + 0x48]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7401a4: add esp, 4
        R.push((R.eax >>> 0)); // 7401a7: push eax
        R.push(0x5a); // 7401a8: push 0x5a
        R.push((R.ecx >>> 0)); // 7401aa: push ecx
        R.push((R.esi >>> 0)); // 7401ab: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 7401ac: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 7401ae: call 0x738340
        R.edi = (R.pop()) | 0; // 7401b3: pop edi
        R.esi = (R.pop()) | 0; // 7401b4: pop esi
        R.ebp = (R.pop()) | 0; // 7401b5: pop ebp
        R.ebx = (R.pop()) | 0; // 7401b6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 7401b7: add esp, 0x20
        return R.ret(4); // 7401ba: ret 0x10
      case 0x7401bd:
        R.push((R.eax >>> 0)); // 7401bd: push eax
        R.push(0xc8); // 7401be: push 0xc8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7401c3: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7401c8: mov edx, dword ptr [esp + 0x48]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7401cc: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 7401cf: mov ecx, edi
        R.push((R.eax >>> 0)); // 7401d1: push eax
        R.push(0x5a); // 7401d2: push 0x5a
        R.push((R.edx >>> 0)); // 7401d4: push edx
        R.push((R.esi >>> 0)); // 7401d5: push esi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 7401d6: call 0x738340
        R.edi = (R.pop()) | 0; // 7401db: pop edi
        R.esi = (R.pop()) | 0; // 7401dc: pop esi
        R.ebp = (R.pop()) | 0; // 7401dd: pop ebp
        R.ebx = (R.pop()) | 0; // 7401de: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 7401df: add esp, 0x20
        return R.ret(4); // 7401e2: ret 0x10
      case 0x7401e5:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7401e5: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7401e7: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 7401ea: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 7401ed: mov eax, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7401f2: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7401f4: mov ax, word ptr [edx + ecx + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 7401f9: test al, 0x20
        if (R.zf) { pc = 0x74020f; continue; } // 7401fb: je 0x74020f
        pc = 0x7401fd; continue;
      case 0x7401fd:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x9999999a); // 7401fd: mov dword ptr [esp + 0x20], 0x9999999a
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3fb99999); // 740205: mov dword ptr [esp + 0x24], 0x3fb99999
        pc = 0x74024f; continue; // 74020d: jmp 0x74024f
      case 0x74020f:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 74020f: test al, 0x10
        if (R.zf) { pc = 0x740225; continue; } // 740211: je 0x740225
        pc = 0x740213; continue;
      case 0x740213:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x9999999a); // 740213: mov dword ptr [esp + 0x20], 0x9999999a
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3fc99999); // 74021b: mov dword ptr [esp + 0x24], 0x3fc99999
        pc = 0x74024f; continue; // 740223: jmp 0x74024f
      case 0x740225:
        R.logic(((R.eax >>> 0) & 0xff) & 0x9, 8); // 740225: test al, 9
        if (R.zf) { pc = 0x74023b; continue; } // 740227: je 0x74023b
        pc = 0x740229; continue;
      case 0x740229:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 740229: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ffc0000); // 740231: mov dword ptr [esp + 0x24], 0x3ffc0000
        pc = 0x74024f; continue; // 740239: jmp 0x74024f
      case 0x74023b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x6, 8); // 74023b: test al, 6
        if (R.zf) { pc = 0x74024f; continue; } // 74023d: je 0x74024f
        pc = 0x74023f; continue;
      case 0x74023f:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 74023f: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x40080000); // 740247: mov dword ptr [esp + 0x24], 0x40080000
        pc = 0x74024f; continue;
      case 0x74024f:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 74024f: mov ebx, dword ptr [esp + 0x3c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 740253: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 740256: dec eax
        if (R.zf) { pc = 0x740407; continue; } // 740257: je 0x740407
        pc = 0x74025d; continue;
      case 0x74025d:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 74025d: dec eax
        if (R.zf) { pc = 0x740363; continue; } // 74025e: je 0x740363
        pc = 0x740264; continue;
      case 0x740264:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 740264: dec eax
        if (!R.zf) { pc = 0x741011; continue; } // 740265: jne 0x741011
        pc = 0x74026b; continue;
      case 0x74026b:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 74026b: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] - 5.0; // 74026f: fsub dword ptr [0x968990]
        R.push(0xffffff9c); // 740275: push -0x64
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 740277: fstp dword ptr [esp + 0x3c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74027b: call 0x90cfc0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 740280: mov dword ptr [esp + 0x40], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 740284: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 740287: fild dword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x38) | 0))); R.fpop(); // 74028b: fcomp dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 74028f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 740291: test ah, 0x41
        if (!R.zf) { pc = 0x740344; continue; } // 740294: jne 0x740344
        pc = 0x74029a; continue;
      case 0x74029a:
        R.edx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 74029a: movsx edx, word ptr [esp + 0x10]
        R.eax = (0xfffffc18) | 0; // 74029f: mov eax, 0xfffffc18
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7402a4: sub eax, edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 7402a6: mov dword ptr [esp + 0x3c], eax
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 7402aa: fild dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 7402ae: fmul qword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 7402b2: fst qword ptr [esp + 0x20]
        R.fpush(0.0); // 7402b6: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7402bc: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7402be: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7402c0: test ah, 1
        if (R.zf) { pc = 0x7402cd; continue; } // 7402c3: je 0x7402cd
        pc = 0x7402c5; continue;
      case 0x7402c5:
        R.fpop(); // 7402c5: fstp st(0)
        R.fpush(0.0); // 7402c7: fld qword ptr [0x9689a0]
        pc = 0x7402cd; continue;
      case 0x7402cd:
        R.push((R.ebx >>> 0)); // 7402cd: push ebx
        R.ftol(); // 7402ce: call 0x945640
        R.push((R.eax >>> 0)); // 7402d3: push eax
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7402d4: mov eax, dword ptr [esp + 0x48]
        R.push((R.ebp >>> 0)); // 7402d8: push ebp
        R.push((R.eax >>> 0)); // 7402d9: push eax
        R.push((R.esi >>> 0)); // 7402da: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 7402db: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 7402dd: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 7402e2: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 7402e6: fmul qword ptr [esp + 0x28]
        R.fpush(0.0); // 7402ea: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7402f0: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7402f2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7402f4: test ah, 1
        if (R.zf) { pc = 0x740301; continue; } // 7402f7: je 0x740301
        pc = 0x7402f9; continue;
      case 0x7402f9:
        R.fpop(); // 7402f9: fstp st(0)
        R.fpush(0.0); // 7402fb: fld qword ptr [0x9689a0]
        pc = 0x740301; continue;
      case 0x740301:
        R.push(0x0); // 740301: push 0
        R.push((R.ebx >>> 0)); // 740303: push ebx
        R.ftol(); // 740304: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 740309: mov ecx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 74030d: push eax
        R.push((R.ebp >>> 0)); // 74030e: push ebp
        R.push((R.ecx >>> 0)); // 74030f: push ecx
        R.push((R.esi >>> 0)); // 740310: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740311: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 740313: call 0x7386f0
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 740318: mov eax, dword ptr [esp + 0x3c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 74031c: xor edx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74031e: test eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 740320: setg dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 740323: dec edx
        R.push(0x0); // 740324: push 0
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 740326: and eax, edx
        R.ecx = ((R.edi >>> 0)) | 0; // 740328: mov ecx, edi
        R.push((R.eax >>> 0)); // 74032a: push eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 74032b: mov eax, dword ptr [esp + 0x3c]
        R.push((R.ebx >>> 0)); // 74032f: push ebx
        R.push((R.eax >>> 0)); // 740330: push eax
        R.push(0x8); // 740331: push 8
        R.push((R.ebp >>> 0)); // 740333: push ebp
        R.push((R.esi >>> 0)); // 740334: push esi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 740335: call 0x736c00
        R.edi = (R.pop()) | 0; // 74033a: pop edi
        R.esi = (R.pop()) | 0; // 74033b: pop esi
        R.ebp = (R.pop()) | 0; // 74033c: pop ebp
        R.ebx = (R.pop()) | 0; // 74033d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 74033e: add esp, 0x20
        return R.ret(4); // 740341: ret 0x10
      case 0x740344:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 740344: mov ecx, dword ptr [esp + 0x34]
        R.push(0x0); // 740348: push 0
        R.push(0x0); // 74034a: push 0
        R.push((R.ebx >>> 0)); // 74034c: push ebx
        R.push((R.ecx >>> 0)); // 74034d: push ecx
        R.push(0x4); // 74034e: push 4
        R.push((R.ebp >>> 0)); // 740350: push ebp
        R.push((R.esi >>> 0)); // 740351: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740352: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 740354: call 0x736c00
        R.edi = (R.pop()) | 0; // 740359: pop edi
        R.esi = (R.pop()) | 0; // 74035a: pop esi
        R.ebp = (R.pop()) | 0; // 74035b: pop ebp
        R.ebx = (R.pop()) | 0; // 74035c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 74035d: add esp, 0x20
        return R.ret(4); // 740360: ret 0x10
      case 0x740363:
        R.edx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 740363: movsx edx, word ptr [esp + 0x10]
        R.eax = (0xfffffc18) | 0; // 740368: mov eax, 0xfffffc18
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 74036d: sub eax, edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 74036f: mov dword ptr [esp + 0x3c], eax
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 740373: fild dword ptr [esp + 0x3c]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); // 740377: fst qword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 74037b: fmul qword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 74037f: fst qword ptr [esp + 0x20]
        R.fpush(0.0); // 740383: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 740389: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 74038b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 74038d: test ah, 1
        if (R.zf) { pc = 0x74039a; continue; } // 740390: je 0x74039a
        pc = 0x740392; continue;
      case 0x740392:
        R.fpop(); // 740392: fstp st(0)
        R.fpush(0.0); // 740394: fld qword ptr [0x9689a0]
        pc = 0x74039a; continue;
      case 0x74039a:
        R.push((R.ebx >>> 0)); // 74039a: push ebx
        R.ftol(); // 74039b: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 7403a0: mov ecx, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 7403a4: push eax
        R.push((R.ebp >>> 0)); // 7403a5: push ebp
        R.push((R.ecx >>> 0)); // 7403a6: push ecx
        R.push((R.esi >>> 0)); // 7403a7: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 7403a8: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 7403aa: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 7403af: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 7403b3: fmul qword ptr [esp + 0x28]
        R.fpush(0.0); // 7403b7: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7403bd: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7403bf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7403c1: test ah, 1
        if (R.zf) { pc = 0x7403ce; continue; } // 7403c4: je 0x7403ce
        pc = 0x7403c6; continue;
      case 0x7403c6:
        R.fpop(); // 7403c6: fstp st(0)
        R.fpush(0.0); // 7403c8: fld qword ptr [0x9689a0]
        pc = 0x7403ce; continue;
      case 0x7403ce:
        R.push(0x0); // 7403ce: push 0
        R.push((R.ebx >>> 0)); // 7403d0: push ebx
        R.ftol(); // 7403d1: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7403d6: mov edx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 7403da: push eax
        R.push((R.ebp >>> 0)); // 7403db: push ebp
        R.push((R.edx >>> 0)); // 7403dc: push edx
        R.push((R.esi >>> 0)); // 7403dd: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 7403de: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 7403e0: call 0x7386f0
        R.fpush(R.f64(((R.esp + 0x18) | 0))); // 7403e5: fld qword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.5; // 7403e9: fmul qword ptr [0x968968]
        pc = 0x7403ef; continue;
      case 0x7403ef:
        R.fpush(0.0); // 7403ef: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7403f5: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7403f7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7403f9: test ah, 1
        if (R.zf) { pc = 0x740c1e; continue; } // 7403fc: je 0x740c1e
        pc = 0x740402; continue;
      case 0x740402:
        pc = 0x740c16; continue; // 740402: jmp 0x740c16
      case 0x740407:
        R.ecx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 740407: movsx ecx, word ptr [esp + 0x10]
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 74040c: neg ecx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 74040e: mov dword ptr [esp + 0x3c], ecx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 740412: fild dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x20) | 0)); // 740416: fdiv qword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 74041a: fst qword ptr [esp + 0x20]
        R.fpush(500.0); // 74041e: fld qword ptr [0x968878]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 740424: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 740426: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 740428: test ah, 1
        if (R.zf) { pc = 0x740435; continue; } // 74042b: je 0x740435
        pc = 0x74042d; continue;
      case 0x74042d:
        R.fpop(); // 74042d: fstp st(0)
        R.fpush(500.0); // 74042f: fld qword ptr [0x968878]
        pc = 0x740435; continue;
      case 0x740435:
        R.push((R.ebx >>> 0)); // 740435: push ebx
        R.ftol(); // 740436: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 74043b: mov edx, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 74043f: push eax
        R.push((R.ebp >>> 0)); // 740440: push ebp
        R.push((R.edx >>> 0)); // 740441: push edx
        R.push((R.esi >>> 0)); // 740442: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740443: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 740445: call 0x738340
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 74044a: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 74044e: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 74044f: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 740454: test eax, eax
        if (R.zf) { pc = 0x740696; continue; } // 740456: je 0x740696
        pc = 0x74045c; continue;
      case 0x74045c:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 74045c: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 740460: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 740461: call 0x4a4850
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x19, 8); // 740466: cmp byte ptr [eax + 4], 0x19
        if (!R.cf) { pc = 0x740696; continue; } // 74046a: jae 0x740696
        pc = 0x740470; continue;
      case 0x740470:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 740470: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + 5.0; // 740474: fadd dword ptr [0x968990]
        R.push(0x64); // 74047a: push 0x64
        R.m.wf32(((R.esp + 0x40) | 0) >>> 0, R.st[0]); R.fpop(); // 74047c: fstp dword ptr [esp + 0x40]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 740480: call 0x90cfc0
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 740485: mov dword ptr [esp + 0x3c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 740489: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 74048c: fild dword ptr [esp + 0x38]
        R.fcom(R.st[0], R.f32(((R.esp + 0x3c) | 0))); R.fpop(); // 740490: fcomp dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 740494: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 740496: test ah, 1
        if (R.zf) { pc = 0x7404db; continue; } // 740499: je 0x7404db
        pc = 0x74049b; continue;
      case 0x74049b:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 74049b: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 74049d: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 7404a0: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 7404a3: mov ecx, dword ptr [0xb67a44]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7404a9: mov edx, dword ptr [ecx]
        R.logic(R.m.u8(((R.eax + R.edx + 0xe) | 0) >>> 0) & 0x8, 8); // 7404ab: test byte ptr [eax + edx + 0xe], 8
        if (R.zf) { pc = 0x7404db; continue; } // 7404b0: je 0x7404db
        pc = 0x7404b2; continue;
      case 0x7404b2:
        R.ecx = ((R.edx >>> 0)) | 0; // 7404b2: mov ecx, edx
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xf7, 8)); // 7404b4: and byte ptr [eax + ecx + 0xe], 0xf7
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 7404b9: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7404bd: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 7404bf: mov ecx, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7404c5: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7404c7: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7404ca: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) | 0x4, 8)); // 7404cd: or byte ptr [eax + ecx + 0xe], 4
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 7404d2: lea eax, [eax + ecx + 0xe]
        pc = 0x74062c; continue; // 7404d6: jmp 0x74062c
      case 0x7404db:
        R.push(0x64); // 7404db: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7404dd: call 0x90cfc0
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 7404e2: mov dword ptr [esp + 0x3c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7404e6: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 7404e9: fild dword ptr [esp + 0x38]
        R.fcom(R.st[0], R.f32(((R.esp + 0x3c) | 0))); R.fpop(); // 7404ed: fcomp dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7404f1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7404f3: test ah, 1
        if (R.zf) { pc = 0x740538; continue; } // 7404f6: je 0x740538
        pc = 0x7404f8; continue;
      case 0x7404f8:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7404f8: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7404fa: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 7404fd: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740500: mov ecx, dword ptr [0xb67a44]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 740506: mov edx, dword ptr [ecx]
        R.logic(R.m.u8(((R.eax + R.edx + 0xe) | 0) >>> 0) & 0x1, 8); // 740508: test byte ptr [eax + edx + 0xe], 1
        if (R.zf) { pc = 0x740538; continue; } // 74050d: je 0x740538
        pc = 0x74050f; continue;
      case 0x74050f:
        R.ecx = ((R.edx >>> 0)) | 0; // 74050f: mov ecx, edx
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xfe, 8)); // 740511: and byte ptr [eax + ecx + 0xe], 0xfe
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 740516: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 74051a: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 74051c: mov ecx, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 740522: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 740524: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 740527: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) | 0x2, 8)); // 74052a: or byte ptr [eax + ecx + 0xe], 2
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 74052f: lea eax, [eax + ecx + 0xe]
        pc = 0x74062c; continue; // 740533: jmp 0x74062c
      case 0x740538:
        R.push(0x64); // 740538: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74053a: call 0x90cfc0
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 74053f: mov dword ptr [esp + 0x3c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 740543: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 740546: fild dword ptr [esp + 0x38]
        R.fcom(R.st[0], R.f32(((R.esp + 0x3c) | 0))); R.fpop(); // 74054a: fcomp dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 74054e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 740550: test ah, 1
        if (R.zf) { pc = 0x7405b6; continue; } // 740553: je 0x7405b6
        pc = 0x740555; continue;
      case 0x740555:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 740555: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740557: mov edx, dword ptr [0xb67a44]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 74055d: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 740560: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 740563: mov ecx, dword ptr [edx]
        R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0x40, 8); // 740565: test byte ptr [eax + ecx + 0xe], 0x40
        if (R.zf) { pc = 0x7405b6; continue; } // 74056a: je 0x7405b6
        pc = 0x74056c; continue;
      case 0x74056c:
        R.edx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 74056c: mov edx, dword ptr [esi + 0x57]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 74056f: mov ecx, dword ptr [edx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 740571: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 740577: mov ecx, dword ptr [edx + ecx*4]
        R.sub(R.m.u32(((R.ecx + 0x1c) | 0) >>> 0), 0xffffffff, 32); // 74057a: cmp dword ptr [ecx + 0x1c], -1
        if (R.zf) { pc = 0x7405b6; continue; } // 74057e: je 0x7405b6
        pc = 0x740580; continue;
      case 0x740580:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xbf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 740580: mov dl, byte ptr [ecx + 0xbf]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 740586: test dl, dl
        if (R.zf) { pc = 0x7405b6; continue; } // 740588: je 0x7405b6
        pc = 0x74058a; continue;
      case 0x74058a:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 74058a: mov ecx, dword ptr [0xb67a44]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 740590: mov edx, dword ptr [ecx]
        R.m.w8(((R.eax + R.edx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.edx + 0xe) | 0) >>> 0) & 0xbf, 8)); // 740592: and byte ptr [eax + edx + 0xe], 0xbf
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740597: mov ecx, dword ptr [0xb67a44]
        R.eax = (((R.eax + R.edx + 0xe) | 0)) | 0; // 74059d: lea eax, [eax + edx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7405a1: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7405a3: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7405a5: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7405a8: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) | 0x8, 8)); // 7405ab: or byte ptr [eax + ecx + 0xe], 8
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 7405b0: lea eax, [eax + ecx + 0xe]
        pc = 0x74062c; continue; // 7405b4: jmp 0x74062c
      case 0x7405b6:
        R.push(0x64); // 7405b6: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7405b8: call 0x90cfc0
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 7405bd: mov dword ptr [esp + 0x3c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7405c1: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 7405c4: fild dword ptr [esp + 0x38]
        R.fcom(R.st[0], R.f32(((R.esp + 0x3c) | 0))); R.fpop(); // 7405c8: fcomp dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7405cc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7405ce: test ah, 1
        if (R.zf) { pc = 0x740664; continue; } // 7405d1: je 0x740664
        pc = 0x7405d7; continue;
      case 0x7405d7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7405d7: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 7405d9: mov edx, dword ptr [0xb67a44]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7405df: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 7405e2: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7405e5: mov ecx, dword ptr [edx]
        R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0x40, 8); // 7405e7: test byte ptr [eax + ecx + 0xe], 0x40
        if (R.zf) { pc = 0x740664; continue; } // 7405ec: je 0x740664
        pc = 0x7405ee; continue;
      case 0x7405ee:
        R.edx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 7405ee: mov edx, dword ptr [esi + 0x57]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7405f1: mov ecx, dword ptr [edx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7405f3: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 7405f9: mov ecx, dword ptr [edx + ecx*4]
        R.sub(R.m.u32(((R.ecx + 0x1c) | 0) >>> 0), 0xffffffff, 32); // 7405fc: cmp dword ptr [ecx + 0x1c], -1
        if (!R.zf) { pc = 0x740664; continue; } // 740600: jne 0x740664
        pc = 0x740602; continue;
      case 0x740602:
        R.edx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740602: mov edx, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 740608: mov ecx, dword ptr [edx]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xbf, 8)); // 74060a: and byte ptr [eax + ecx + 0xe], 0xbf
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 74060f: lea eax, [eax + ecx + 0xe]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740613: mov ecx, dword ptr [0xb67a44]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 740619: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 74061b: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 74061d: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 740620: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) | 0x1, 8)); // 740623: or byte ptr [eax + ecx + 0xe], 1
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 740628: lea eax, [eax + ecx + 0xe]
        pc = 0x74062c; continue;
      case 0x74062c:
        R.fpush(500.0); // 74062c: fld qword ptr [0x968878]
        R.fcom(R.st[0], R.f64(((R.esp + 0x20) | 0))); R.fpop(); // 740632: fcomp qword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 740636: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 740638: test ah, 1
        if (R.zf) { pc = 0x740645; continue; } // 74063b: je 0x740645
        pc = 0x74063d; continue;
      case 0x74063d:
        R.fpush(500.0); // 74063d: fld qword ptr [0x968878]
        pc = 0x740649; continue; // 740643: jmp 0x740649
      case 0x740645:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 740645: fld qword ptr [esp + 0x20]
        pc = 0x740649; continue;
      case 0x740649:
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 740649: fmul qword ptr [esp + 0x28]
        R.push(0x1); // 74064d: push 1
        R.push((R.ebx >>> 0)); // 74064f: push ebx
        R.st[0] = R.st[0] + 250.0; // 740650: fadd qword ptr [0x968898]
        R.ftol(); // 740656: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 74065b: mov edx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 74065f: push eax
        R.push((R.ebp >>> 0)); // 740660: push ebp
        R.push((R.edx >>> 0)); // 740661: push edx
        pc = 0x7406c6; continue; // 740662: jmp 0x7406c6
      case 0x740664:
        R.fpush(500.0); // 740664: fld qword ptr [0x968878]
        R.fcom(R.st[0], R.f64(((R.esp + 0x20) | 0))); R.fpop(); // 74066a: fcomp qword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 74066e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 740670: test ah, 1
        if (R.zf) { pc = 0x74067d; continue; } // 740673: je 0x74067d
        pc = 0x740675; continue;
      case 0x740675:
        R.fpush(500.0); // 740675: fld qword ptr [0x968878]
        pc = 0x740681; continue; // 74067b: jmp 0x740681
      case 0x74067d:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 74067d: fld qword ptr [esp + 0x20]
        pc = 0x740681; continue;
      case 0x740681:
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 740681: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 740685: push 0
        R.push((R.ebx >>> 0)); // 740687: push ebx
        R.ftol(); // 740688: call 0x945640
        R.push((R.eax >>> 0)); // 74068d: push eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 74068e: mov eax, dword ptr [esp + 0x4c]
        R.push((R.ebp >>> 0)); // 740692: push ebp
        R.push((R.eax >>> 0)); // 740693: push eax
        pc = 0x7406c6; continue; // 740694: jmp 0x7406c6
      case 0x740696:
        R.fpush(500.0); // 740696: fld qword ptr [0x968878]
        R.fcom(R.st[0], R.f64(((R.esp + 0x20) | 0))); R.fpop(); // 74069c: fcomp qword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7406a0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7406a2: test ah, 1
        if (R.zf) { pc = 0x7406af; continue; } // 7406a5: je 0x7406af
        pc = 0x7406a7; continue;
      case 0x7406a7:
        R.fpush(500.0); // 7406a7: fld qword ptr [0x968878]
        pc = 0x7406b3; continue; // 7406ad: jmp 0x7406b3
      case 0x7406af:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 7406af: fld qword ptr [esp + 0x20]
        pc = 0x7406b3; continue;
      case 0x7406b3:
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 7406b3: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 7406b7: push 0
        R.push((R.ebx >>> 0)); // 7406b9: push ebx
        R.ftol(); // 7406ba: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7406bf: mov ecx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 7406c3: push eax
        R.push((R.ebp >>> 0)); // 7406c4: push ebp
        R.push((R.ecx >>> 0)); // 7406c5: push ecx
        pc = 0x7406c6; continue;
      case 0x7406c6:
        R.push((R.esi >>> 0)); // 7406c6: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 7406c7: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 7406c9: call 0x7386f0
        R.fpush(500.0); // 7406ce: fld qword ptr [0x968878]
        R.fcom(R.st[0], R.f64(((R.esp + 0x20) | 0))); R.fpop(); // 7406d4: fcomp qword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7406d8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7406da: test ah, 1
        if (R.zf) { pc = 0x7406e7; continue; } // 7406dd: je 0x7406e7
        pc = 0x7406df; continue;
      case 0x7406df:
        R.fpush(500.0); // 7406df: fld qword ptr [0x968878]
        pc = 0x7406eb; continue; // 7406e5: jmp 0x7406eb
      case 0x7406e7:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 7406e7: fld qword ptr [esp + 0x20]
        pc = 0x7406eb; continue;
      case 0x7406eb:
        R.push(0x0); // 7406eb: push 0
        R.ftol(); // 7406ed: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 7406f2: mov edx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 7406f6: push eax
        R.push((R.ebx >>> 0)); // 7406f7: push ebx
        R.push((R.edx >>> 0)); // 7406f8: push edx
        R.push(0x50); // 7406f9: push 0x50
        R.push((R.ebp >>> 0)); // 7406fb: push ebp
        R.push((R.esi >>> 0)); // 7406fc: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 7406fd: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 7406ff: call 0x736c00
        R.edi = (R.pop()) | 0; // 740704: pop edi
        R.esi = (R.pop()) | 0; // 740705: pop esi
        R.ebp = (R.pop()) | 0; // 740706: pop ebp
        R.ebx = (R.pop()) | 0; // 740707: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 740708: add esp, 0x20
        return R.ret(4); // 74070b: ret 0x10
      case 0x74070e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 74070e: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 740710: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 740713: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740716: mov eax, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 74071b: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 74071d: mov ax, word ptr [edx + ecx + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 740722: test al, 2
        if (R.zf) { pc = 0x740738; continue; } // 740724: je 0x740738
        pc = 0x740726; continue;
      case 0x740726:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 740726: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ffc0000); // 74072e: mov dword ptr [esp + 0x24], 0x3ffc0000
        pc = 0x74074c; continue; // 740736: jmp 0x74074c
      case 0x740738:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 740738: test al, 1
        if (R.zf) { pc = 0x74074c; continue; } // 74073a: je 0x74074c
        pc = 0x74073c; continue;
      case 0x74073c:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0xcccccccd); // 74073c: mov dword ptr [esp + 0x20], 0xcccccccd
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ff4cccc); // 740744: mov dword ptr [esp + 0x24], 0x3ff4cccc
        pc = 0x74074c; continue;
      case 0x74074c:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 74074c: mov ebx, dword ptr [esp + 0x3c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 740750: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 740753: dec eax
        if (R.zf) { pc = 0x740891; continue; } // 740754: je 0x740891
        pc = 0x74075a; continue;
      case 0x74075a:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 74075a: dec eax
        if (R.zf) { pc = 0x740803; continue; } // 74075b: je 0x740803
        pc = 0x740761; continue;
      case 0x740761:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 740761: dec eax
        if (!R.zf) { pc = 0x741011; continue; } // 740762: jne 0x741011
        pc = 0x740768; continue;
      case 0x740768:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 740768: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] - 5.0; // 74076c: fsub dword ptr [0x968990]
        R.push(0xffffff9c); // 740772: push -0x64
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 740774: fstp dword ptr [esp + 0x3c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 740778: call 0x90cfc0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 74077d: mov dword ptr [esp + 0x40], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 740781: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 740784: fild dword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x38) | 0))); R.fpop(); // 740788: fcomp dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 74078c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 74078e: test ah, 0x41
        if (!R.zf) { pc = 0x740b5f; continue; } // 740791: jne 0x740b5f
        pc = 0x740797; continue;
      case 0x740797:
        R.edx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 740797: movsx edx, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 74079c: mov dword ptr [esp + 0x3c], edx
        R.push((R.ebx >>> 0)); // 7407a0: push ebx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 7407a1: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 7407a5: fmul qword ptr [esp + 0x24]
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 7407a9: fstp qword ptr [esp + 0x24]
        R.fpush(R.f64(((R.esp + 0x24) | 0))); // 7407ad: fld qword ptr [esp + 0x24]
        R.ftol(); // 7407b1: call 0x945640
        R.push((R.eax >>> 0)); // 7407b6: push eax
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7407b7: mov eax, dword ptr [esp + 0x48]
        R.push((R.ebp >>> 0)); // 7407bb: push ebp
        R.push((R.eax >>> 0)); // 7407bc: push eax
        R.push((R.esi >>> 0)); // 7407bd: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 7407be: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 7407c0: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 7407c5: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 7407c9: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 7407cd: push 0
        R.push((R.ebx >>> 0)); // 7407cf: push ebx
        R.ftol(); // 7407d0: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7407d5: mov ecx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 7407d9: push eax
        R.push((R.ebp >>> 0)); // 7407da: push ebp
        R.push((R.ecx >>> 0)); // 7407db: push ecx
        R.push((R.esi >>> 0)); // 7407dc: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 7407dd: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 7407df: call 0x7386f0
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7407e4: mov edx, dword ptr [esp + 0x34]
        R.push(0x0); // 7407e8: push 0
        R.push(0x0); // 7407ea: push 0
        R.push((R.ebx >>> 0)); // 7407ec: push ebx
        R.push((R.edx >>> 0)); // 7407ed: push edx
        R.push(0x4); // 7407ee: push 4
        R.push((R.ebp >>> 0)); // 7407f0: push ebp
        R.push((R.esi >>> 0)); // 7407f1: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 7407f2: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 7407f4: call 0x736c00
        R.edi = (R.pop()) | 0; // 7407f9: pop edi
        R.esi = (R.pop()) | 0; // 7407fa: pop esi
        R.ebp = (R.pop()) | 0; // 7407fb: pop ebp
        R.ebx = (R.pop()) | 0; // 7407fc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 7407fd: add esp, 0x20
        return R.ret(4); // 740800: ret 0x10
      case 0x740803:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 740803: movsx eax, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 740808: mov dword ptr [esp + 0x3c], eax
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 74080c: fild dword ptr [esp + 0x3c]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 740810: fst qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 740814: fmul qword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 740818: fst qword ptr [esp + 0x20]
        R.st[0] = -R.st[0]; // 74081c: fchs 
        R.fpush(0.0); // 74081e: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 740824: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 740826: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 740828: test ah, 1
        if (R.zf) { pc = 0x740835; continue; } // 74082b: je 0x740835
        pc = 0x74082d; continue;
      case 0x74082d:
        R.fpop(); // 74082d: fstp st(0)
        R.fpush(0.0); // 74082f: fld qword ptr [0x9689a0]
        pc = 0x740835; continue;
      case 0x740835:
        R.push((R.ebx >>> 0)); // 740835: push ebx
        R.ftol(); // 740836: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 74083b: mov ecx, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 74083f: push eax
        R.push((R.ebp >>> 0)); // 740840: push ebp
        R.push((R.ecx >>> 0)); // 740841: push ecx
        R.push((R.esi >>> 0)); // 740842: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740843: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 740845: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 74084a: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 74084e: fmul qword ptr [esp + 0x28]
        R.st[0] = -R.st[0]; // 740852: fchs 
        R.fpush(0.0); // 740854: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 74085a: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 74085c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 74085e: test ah, 1
        if (R.zf) { pc = 0x74086b; continue; } // 740861: je 0x74086b
        pc = 0x740863; continue;
      case 0x740863:
        R.fpop(); // 740863: fstp st(0)
        R.fpush(0.0); // 740865: fld qword ptr [0x9689a0]
        pc = 0x74086b; continue;
      case 0x74086b:
        R.push(0x0); // 74086b: push 0
        R.push((R.ebx >>> 0)); // 74086d: push ebx
        R.ftol(); // 74086e: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 740873: mov edx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 740877: push eax
        R.push((R.ebp >>> 0)); // 740878: push ebp
        R.push((R.edx >>> 0)); // 740879: push edx
        R.push((R.esi >>> 0)); // 74087a: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 74087b: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 74087d: call 0x7386f0
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 740882: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * -0.25; // 740886: fmul qword ptr [0x96d218]
        pc = 0x7403ef; continue; // 74088c: jmp 0x7403ef
      case 0x740891:
        R.ecx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 740891: movsx ecx, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 740896: mov dword ptr [esp + 0x3c], ecx
        R.push((R.ebx >>> 0)); // 74089a: push ebx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 74089b: fild dword ptr [esp + 0x40]
        R.m.wf64(((R.esp + 0x14) | 0) >>> 0, R.st[0]); // 74089f: fst qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 7408a3: fmul qword ptr [esp + 0x24]
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 7408a7: fstp qword ptr [esp + 0x24]
        R.fpush(R.f64(((R.esp + 0x24) | 0))); // 7408ab: fld qword ptr [esp + 0x24]
        R.ftol(); // 7408af: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 7408b4: mov edx, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 7408b8: push eax
        R.push((R.ebp >>> 0)); // 7408b9: push ebp
        R.push((R.edx >>> 0)); // 7408ba: push edx
        R.push((R.esi >>> 0)); // 7408bb: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 7408bc: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 7408be: call 0x738340
        R.push(0x14); // 7408c3: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7408c5: call 0x90cfc0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 7408ca: mov dword ptr [esp + 0x40], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7408ce: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 7408d1: fild dword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x34) | 0))); R.fpop(); // 7408d5: fcomp dword ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7408d9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7408db: test ah, 1
        if (R.zf) { pc = 0x7409a6; continue; } // 7408de: je 0x7409a6
        pc = 0x7408e4; continue;
      case 0x7408e4:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7408e4: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 7408e8: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 7408e9: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7408ee: test eax, eax
        if (R.zf) { pc = 0x7409a6; continue; } // 7408f0: je 0x7409a6
        pc = 0x7408f6; continue;
      case 0x7408f6:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7408f6: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 7408fa: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 7408fb: call 0x4a4850
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x19, 8); // 740900: cmp byte ptr [eax + 4], 0x19
        if (!R.cf) { pc = 0x7409a6; continue; } // 740904: jae 0x7409a6
        pc = 0x74090a; continue;
      case 0x74090a:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 74090a: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 74090c: mov ecx, dword ptr [0xb67a44]
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 740912: fld qword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 740916: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 740918: lea edx, [eax + eax*8]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 74091b: fmul qword ptr [esp + 0x28]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 74091f: lea eax, [eax + edx*8]
        R.push(0x1); // 740922: push 1
        R.push((R.ebx >>> 0)); // 740924: push ebx
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xfe, 8)); // 740925: and byte ptr [eax + ecx + 0xe], 0xfe
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 74092a: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 74092e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740930: mov ecx, dword ptr [0xb67a44]
        R.st[0] = R.st[0] + 200.0; // 740936: fadd qword ptr [0x96a648]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 74093c: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 74093e: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 740941: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xef, 8)); // 740944: and byte ptr [eax + ecx + 0xe], 0xef
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 740949: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 74094d: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 74094f: mov ecx, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 740955: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 740957: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 74095a: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xdf, 8)); // 74095d: and byte ptr [eax + ecx + 0xe], 0xdf
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 740962: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 740966: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740968: mov ecx, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 74096e: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 740970: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 740973: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xbf, 8)); // 740976: and byte ptr [eax + ecx + 0xe], 0xbf
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 74097b: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 74097f: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740981: mov ecx, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 740987: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 740989: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 74098c: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) | 0x2, 8)); // 74098f: or byte ptr [eax + ecx + 0xe], 2
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 740994: lea eax, [eax + ecx + 0xe]
        R.ftol(); // 740998: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 74099d: mov edx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 7409a1: push eax
        R.push((R.ebp >>> 0)); // 7409a2: push ebp
        R.push((R.edx >>> 0)); // 7409a3: push edx
        pc = 0x7409bd; continue; // 7409a4: jmp 0x7409bd
      case 0x7409a6:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 7409a6: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 7409aa: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 7409ae: push 0
        R.push((R.ebx >>> 0)); // 7409b0: push ebx
        R.ftol(); // 7409b1: call 0x945640
        R.push((R.eax >>> 0)); // 7409b6: push eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 7409b7: mov eax, dword ptr [esp + 0x4c]
        R.push((R.ebp >>> 0)); // 7409bb: push ebp
        R.push((R.eax >>> 0)); // 7409bc: push eax
        pc = 0x7409bd; continue;
      case 0x7409bd:
        R.push((R.esi >>> 0)); // 7409bd: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 7409be: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 7409c0: call 0x7386f0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7409c5: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 7409c7: mov ecx, dword ptr [0xb67a44]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7409cd: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.25; // 7409d1: fmul qword ptr [0x9689e0]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7409d7: lea edx, [eax + eax*8]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 7409da: mov dword ptr [esp + 0x3c], ecx
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7409de: mov ecx, dword ptr [ecx]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7409e0: lea eax, [eax + edx*8]
        R.edx = (((R.eax + R.ecx + 0xa) | 0)) | 0; // 7409e3: lea edx, [eax + ecx + 0xa]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 7409e7: mov dword ptr [esp + 0x40], edx
        R.ftol(); // 7409eb: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 7409f0: mov ecx, dword ptr [esp + 0x40]
        R.m.w16(((R.ecx) | 0) >>> 0, R.add(R.m.u16(((R.ecx) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 7409f4: add word ptr [ecx], ax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7409f7: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7409f9: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 7409fc: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 7409ff: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 740a03: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 740a05: mov ax, word ptr [edx + ecx + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 740a0a: cmp ax, 1
        R.ecx = (((R.edx + R.ecx + 0xa) | 0)) | 0; // 740a0e: lea ecx, [edx + ecx + 0xa]
        if (!R.cL) { pc = 0x740a3b; continue; } // 740a12: jge 0x740a3b
        pc = 0x740a14; continue;
      case 0x740a14:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 740a14: mov edx, dword ptr [esp + 0x34]
        R.push(0x0); // 740a18: push 0
        R.push(0x0); // 740a1a: push 0
        R.push((R.ebx >>> 0)); // 740a1c: push ebx
        R.eax = (0x1) | 0; // 740a1d: mov eax, 1
        R.push((R.edx >>> 0)); // 740a22: push edx
        R.push(0x50); // 740a23: push 0x50
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 740a25: mov word ptr [ecx], ax
        R.push((R.ebp >>> 0)); // 740a28: push ebp
        R.push((R.esi >>> 0)); // 740a29: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740a2a: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 740a2c: call 0x736c00
        R.edi = (R.pop()) | 0; // 740a31: pop edi
        R.esi = (R.pop()) | 0; // 740a32: pop esi
        R.ebp = (R.pop()) | 0; // 740a33: pop ebp
        R.ebx = (R.pop()) | 0; // 740a34: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 740a35: add esp, 0x20
        return R.ret(4); // 740a38: ret 0x10
      case 0x740a3b:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 740a3b: cmp ax, 0x2710
        if (R.cLE) { pc = 0x740a68; continue; } // 740a3f: jle 0x740a68
        pc = 0x740a41; continue;
      case 0x740a41:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 740a41: mov edx, dword ptr [esp + 0x34]
        R.push(0x0); // 740a45: push 0
        R.push(0x0); // 740a47: push 0
        R.push((R.ebx >>> 0)); // 740a49: push ebx
        R.eax = (0x2710) | 0; // 740a4a: mov eax, 0x2710
        R.push((R.edx >>> 0)); // 740a4f: push edx
        R.push(0x50); // 740a50: push 0x50
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 740a52: mov word ptr [ecx], ax
        R.push((R.ebp >>> 0)); // 740a55: push ebp
        R.push((R.esi >>> 0)); // 740a56: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740a57: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 740a59: call 0x736c00
        R.edi = (R.pop()) | 0; // 740a5e: pop edi
        R.esi = (R.pop()) | 0; // 740a5f: pop esi
        R.ebp = (R.pop()) | 0; // 740a60: pop ebp
        R.ebx = (R.pop()) | 0; // 740a61: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 740a62: add esp, 0x20
        return R.ret(4); // 740a65: ret 0x10
      case 0x740a68:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 740a68: mov edx, dword ptr [esp + 0x34]
        R.push(0x0); // 740a6c: push 0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 740a6e: movsx eax, ax
        R.push(0x0); // 740a71: push 0
        R.push((R.ebx >>> 0)); // 740a73: push ebx
        R.push((R.edx >>> 0)); // 740a74: push edx
        R.push(0x50); // 740a75: push 0x50
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 740a77: mov word ptr [ecx], ax
        R.push((R.ebp >>> 0)); // 740a7a: push ebp
        R.push((R.esi >>> 0)); // 740a7b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740a7c: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 740a7e: call 0x736c00
        R.edi = (R.pop()) | 0; // 740a83: pop edi
        R.esi = (R.pop()) | 0; // 740a84: pop esi
        R.ebp = (R.pop()) | 0; // 740a85: pop ebp
        R.ebx = (R.pop()) | 0; // 740a86: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 740a87: add esp, 0x20
        return R.ret(4); // 740a8a: ret 0x10
      case 0x740a8d:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 740a8d: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 740a8f: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 740a92: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740a95: mov eax, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 740a9a: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 740a9c: mov ax, word ptr [edx + ecx + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 740aa1: test al, 2
        if (R.zf) { pc = 0x740ab7; continue; } // 740aa3: je 0x740ab7
        pc = 0x740aa5; continue;
      case 0x740aa5:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 740aa5: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ff80000); // 740aad: mov dword ptr [esp + 0x24], 0x3ff80000
        pc = 0x740acb; continue; // 740ab5: jmp 0x740acb
      case 0x740ab7:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 740ab7: test al, 1
        if (R.zf) { pc = 0x740acb; continue; } // 740ab9: je 0x740acb
        pc = 0x740abb; continue;
      case 0x740abb:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x9999999a); // 740abb: mov dword ptr [esp + 0x20], 0x9999999a
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ff19999); // 740ac3: mov dword ptr [esp + 0x24], 0x3ff19999
        pc = 0x740acb; continue;
      case 0x740acb:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 740acb: mov ebx, dword ptr [esp + 0x3c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 740acf: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 740ad2: dec eax
        if (R.zf) { pc = 0x740c41; continue; } // 740ad3: je 0x740c41
        pc = 0x740ad9; continue;
      case 0x740ad9:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 740ad9: dec eax
        if (R.zf) { pc = 0x740b7e; continue; } // 740ada: je 0x740b7e
        pc = 0x740ae0; continue;
      case 0x740ae0:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 740ae0: dec eax
        if (!R.zf) { pc = 0x741011; continue; } // 740ae1: jne 0x741011
        pc = 0x740ae7; continue;
      case 0x740ae7:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 740ae7: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] - 5.0; // 740aeb: fsub dword ptr [0x968990]
        R.push(0xffffff9c); // 740af1: push -0x64
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 740af3: fstp dword ptr [esp + 0x3c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 740af7: call 0x90cfc0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 740afc: mov dword ptr [esp + 0x40], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 740b00: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 740b03: fild dword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x38) | 0))); R.fpop(); // 740b07: fcomp dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 740b0b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 740b0d: test ah, 0x41
        if (!R.zf) { pc = 0x740b5f; continue; } // 740b10: jne 0x740b5f
        pc = 0x740b12; continue;
      case 0x740b12:
        R.edx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 740b12: movsx edx, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 740b17: mov dword ptr [esp + 0x3c], edx
        R.push((R.ebx >>> 0)); // 740b1b: push ebx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 740b1c: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 740b20: fmul qword ptr [esp + 0x24]
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 740b24: fstp qword ptr [esp + 0x24]
        R.fpush(R.f64(((R.esp + 0x24) | 0))); // 740b28: fld qword ptr [esp + 0x24]
        R.ftol(); // 740b2c: call 0x945640
        R.push((R.eax >>> 0)); // 740b31: push eax
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 740b32: mov eax, dword ptr [esp + 0x48]
        R.push((R.ebp >>> 0)); // 740b36: push ebp
        R.push((R.eax >>> 0)); // 740b37: push eax
        R.push((R.esi >>> 0)); // 740b38: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740b39: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 740b3b: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 740b40: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 740b44: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 740b48: push 0
        R.push((R.ebx >>> 0)); // 740b4a: push ebx
        R.ftol(); // 740b4b: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 740b50: mov ecx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 740b54: push eax
        R.push((R.ebp >>> 0)); // 740b55: push ebp
        R.push((R.ecx >>> 0)); // 740b56: push ecx
        R.push((R.esi >>> 0)); // 740b57: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740b58: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 740b5a: call 0x7386f0
        pc = 0x740b5f; continue;
      case 0x740b5f:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 740b5f: mov edx, dword ptr [esp + 0x34]
        R.push(0x0); // 740b63: push 0
        R.push(0x0); // 740b65: push 0
        R.push((R.ebx >>> 0)); // 740b67: push ebx
        R.push((R.edx >>> 0)); // 740b68: push edx
        R.push(0x4); // 740b69: push 4
        R.push((R.ebp >>> 0)); // 740b6b: push ebp
        R.push((R.esi >>> 0)); // 740b6c: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740b6d: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 740b6f: call 0x736c00
        R.edi = (R.pop()) | 0; // 740b74: pop edi
        R.esi = (R.pop()) | 0; // 740b75: pop esi
        R.ebp = (R.pop()) | 0; // 740b76: pop ebp
        R.ebx = (R.pop()) | 0; // 740b77: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 740b78: add esp, 0x20
        return R.ret(4); // 740b7b: ret 0x10
      case 0x740b7e:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 740b7e: movsx eax, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 740b83: mov dword ptr [esp + 0x3c], eax
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 740b87: fild dword ptr [esp + 0x3c]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 740b8b: fst qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 740b8f: fmul qword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 740b93: fst qword ptr [esp + 0x20]
        R.st[0] = -R.st[0]; // 740b97: fchs 
        R.fpush(0.0); // 740b99: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 740b9f: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 740ba1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 740ba3: test ah, 1
        if (R.zf) { pc = 0x740bb0; continue; } // 740ba6: je 0x740bb0
        pc = 0x740ba8; continue;
      case 0x740ba8:
        R.fpop(); // 740ba8: fstp st(0)
        R.fpush(0.0); // 740baa: fld qword ptr [0x9689a0]
        pc = 0x740bb0; continue;
      case 0x740bb0:
        R.push((R.ebx >>> 0)); // 740bb0: push ebx
        R.ftol(); // 740bb1: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 740bb6: mov ecx, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 740bba: push eax
        R.push((R.ebp >>> 0)); // 740bbb: push ebp
        R.push((R.ecx >>> 0)); // 740bbc: push ecx
        R.push((R.esi >>> 0)); // 740bbd: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740bbe: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 740bc0: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 740bc5: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 740bc9: fmul qword ptr [esp + 0x28]
        R.st[0] = -R.st[0]; // 740bcd: fchs 
        R.fpush(0.0); // 740bcf: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 740bd5: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 740bd7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 740bd9: test ah, 1
        if (R.zf) { pc = 0x740be6; continue; } // 740bdc: je 0x740be6
        pc = 0x740bde; continue;
      case 0x740bde:
        R.fpop(); // 740bde: fstp st(0)
        R.fpush(0.0); // 740be0: fld qword ptr [0x9689a0]
        pc = 0x740be6; continue;
      case 0x740be6:
        R.push(0x0); // 740be6: push 0
        R.push((R.ebx >>> 0)); // 740be8: push ebx
        R.ftol(); // 740be9: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 740bee: mov edx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 740bf2: push eax
        R.push((R.ebp >>> 0)); // 740bf3: push ebp
        R.push((R.edx >>> 0)); // 740bf4: push edx
        R.push((R.esi >>> 0)); // 740bf5: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740bf6: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 740bf8: call 0x7386f0
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 740bfd: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * -0.25; // 740c01: fmul qword ptr [0x96d218]
        R.fpush(0.0); // 740c07: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 740c0d: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 740c0f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 740c11: test ah, 1
        if (R.zf) { pc = 0x740c1e; continue; } // 740c14: je 0x740c1e
        pc = 0x740c16; continue;
      case 0x740c16:
        R.fpop(); // 740c16: fstp st(0)
        R.fpush(0.0); // 740c18: fld qword ptr [0x9689a0]
        pc = 0x740c1e; continue;
      case 0x740c1e:
        R.push(0x0); // 740c1e: push 0
        R.ftol(); // 740c20: call 0x945640
        R.push((R.eax >>> 0)); // 740c25: push eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 740c26: mov eax, dword ptr [esp + 0x3c]
        R.push((R.ebx >>> 0)); // 740c2a: push ebx
        R.push((R.eax >>> 0)); // 740c2b: push eax
        R.push(0x8); // 740c2c: push 8
        R.push((R.ebp >>> 0)); // 740c2e: push ebp
        R.push((R.esi >>> 0)); // 740c2f: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740c30: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 740c32: call 0x736c00
        R.edi = (R.pop()) | 0; // 740c37: pop edi
        R.esi = (R.pop()) | 0; // 740c38: pop esi
        R.ebp = (R.pop()) | 0; // 740c39: pop ebp
        R.ebx = (R.pop()) | 0; // 740c3a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 740c3b: add esp, 0x20
        return R.ret(4); // 740c3e: ret 0x10
      case 0x740c41:
        R.ecx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 740c41: movsx ecx, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 740c46: mov dword ptr [esp + 0x3c], ecx
        R.push((R.ebx >>> 0)); // 740c4a: push ebx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 740c4b: fild dword ptr [esp + 0x40]
        R.m.wf64(((R.esp + 0x14) | 0) >>> 0, R.st[0]); // 740c4f: fst qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 740c53: fmul qword ptr [esp + 0x24]
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 740c57: fstp qword ptr [esp + 0x24]
        R.fpush(R.f64(((R.esp + 0x24) | 0))); // 740c5b: fld qword ptr [esp + 0x24]
        R.ftol(); // 740c5f: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 740c64: mov edx, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 740c68: push eax
        R.push((R.ebp >>> 0)); // 740c69: push ebp
        R.push((R.edx >>> 0)); // 740c6a: push edx
        R.push((R.esi >>> 0)); // 740c6b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740c6c: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 740c6e: call 0x738340
        R.push(0x64); // 740c73: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 740c75: call 0x90cfc0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 740c7a: mov dword ptr [esp + 0x40], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 740c7e: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 740c81: fild dword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x34) | 0))); R.fpop(); // 740c85: fcomp dword ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 740c89: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 740c8b: test ah, 1
        if (R.zf) { pc = 0x740d56; continue; } // 740c8e: je 0x740d56
        pc = 0x740c94; continue;
      case 0x740c94:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 740c94: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 740c98: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 740c99: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 740c9e: test eax, eax
        if (R.zf) { pc = 0x740d56; continue; } // 740ca0: je 0x740d56
        pc = 0x740ca6; continue;
      case 0x740ca6:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 740ca6: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 740caa: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 740cab: call 0x4a4850
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x19, 8); // 740cb0: cmp byte ptr [eax + 4], 0x19
        if (!R.cf) { pc = 0x740d56; continue; } // 740cb4: jae 0x740d56
        pc = 0x740cba; continue;
      case 0x740cba:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 740cba: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740cbc: mov ecx, dword ptr [0xb67a44]
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 740cc2: fld qword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 740cc6: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 740cc8: lea edx, [eax + eax*8]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 740ccb: fmul qword ptr [esp + 0x28]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 740ccf: lea eax, [eax + edx*8]
        R.push(0x1); // 740cd2: push 1
        R.push((R.ebx >>> 0)); // 740cd4: push ebx
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xfe, 8)); // 740cd5: and byte ptr [eax + ecx + 0xe], 0xfe
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 740cda: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 740cde: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740ce0: mov ecx, dword ptr [0xb67a44]
        R.st[0] = R.st[0] + 500.0; // 740ce6: fadd qword ptr [0x968878]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 740cec: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 740cee: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 740cf1: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xef, 8)); // 740cf4: and byte ptr [eax + ecx + 0xe], 0xef
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 740cf9: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 740cfd: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740cff: mov ecx, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 740d05: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 740d07: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 740d0a: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xdf, 8)); // 740d0d: and byte ptr [eax + ecx + 0xe], 0xdf
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 740d12: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 740d16: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740d18: mov ecx, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 740d1e: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 740d20: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 740d23: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) & 0xbf, 8)); // 740d26: and byte ptr [eax + ecx + 0xe], 0xbf
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 740d2b: lea eax, [eax + ecx + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 740d2f: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740d31: mov ecx, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 740d37: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 740d39: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 740d3c: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.ecx + 0xe) | 0) >>> 0) | 0x2, 8)); // 740d3f: or byte ptr [eax + ecx + 0xe], 2
        R.eax = (((R.eax + R.ecx + 0xe) | 0)) | 0; // 740d44: lea eax, [eax + ecx + 0xe]
        R.ftol(); // 740d48: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 740d4d: mov edx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 740d51: push eax
        R.push((R.ebp >>> 0)); // 740d52: push ebp
        R.push((R.edx >>> 0)); // 740d53: push edx
        pc = 0x740d6d; continue; // 740d54: jmp 0x740d6d
      case 0x740d56:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 740d56: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 740d5a: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 740d5e: push 0
        R.push((R.ebx >>> 0)); // 740d60: push ebx
        R.ftol(); // 740d61: call 0x945640
        R.push((R.eax >>> 0)); // 740d66: push eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 740d67: mov eax, dword ptr [esp + 0x4c]
        R.push((R.ebp >>> 0)); // 740d6b: push ebp
        R.push((R.eax >>> 0)); // 740d6c: push eax
        pc = 0x740d6d; continue;
      case 0x740d6d:
        R.push((R.esi >>> 0)); // 740d6d: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740d6e: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 740d70: call 0x7386f0
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 740d75: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.25; // 740d79: fmul qword ptr [0x9689e0]
        R.push(0x0); // 740d7f: push 0
        R.ftol(); // 740d81: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 740d86: mov ecx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 740d8a: push eax
        R.push((R.ebx >>> 0)); // 740d8b: push ebx
        R.push((R.ecx >>> 0)); // 740d8c: push ecx
        R.push(0x10); // 740d8d: push 0x10
        R.push((R.ebp >>> 0)); // 740d8f: push ebp
        R.push((R.esi >>> 0)); // 740d90: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740d91: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 740d93: call 0x736c00
        R.edi = (R.pop()) | 0; // 740d98: pop edi
        R.esi = (R.pop()) | 0; // 740d99: pop esi
        R.ebp = (R.pop()) | 0; // 740d9a: pop ebp
        R.ebx = (R.pop()) | 0; // 740d9b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 740d9c: add esp, 0x20
        return R.ret(4); // 740d9f: ret 0x10
      case 0x740da2:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 740da2: mov ebx, dword ptr [esp + 0x3c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 740da6: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 740da9: dec eax
        if (R.zf) { pc = 0x740f63; continue; } // 740daa: je 0x740f63
        pc = 0x740db0; continue;
      case 0x740db0:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 740db0: dec eax
        if (R.zf) { pc = 0x740eb9; continue; } // 740db1: je 0x740eb9
        pc = 0x740db7; continue;
      case 0x740db7:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 740db7: dec eax
        if (!R.zf) { pc = 0x741011; continue; } // 740db8: jne 0x741011
        pc = 0x740dbe; continue;
      case 0x740dbe:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 740dbe: fld dword ptr [esp + 0x34]
        R.fcom(R.st[0], 0.0); R.fpop(); // 740dc2: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 740dc8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 740dca: test ah, 1
        if (R.zf) { pc = 0x740e60; continue; } // 740dcd: je 0x740e60
        pc = 0x740dd3; continue;
      case 0x740dd3:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 740dd3: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740dd5: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 740ddb: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 740dde: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 740de1: mov edx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 740de3: mov ax, word ptr [eax + edx + 0xe]
        R.eax = (R.logic((R.eax >>> 0) & 0x48f, 32)) | 0; // 740de8: and eax, 0x48f
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 740ded: test ax, ax
        if (R.zf) { pc = 0x740e60; continue; } // 740df0: je 0x740e60
        pc = 0x740df2; continue;
      case 0x740df2:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 740df2: movsx eax, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 740df7: mov dword ptr [esp + 0x3c], eax
        R.push((R.ebx >>> 0)); // 740dfb: push ebx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 740dfc: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 0.65; // 740e00: fmul qword ptr [0x96a5d0]
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 740e06: fstp qword ptr [esp + 0x24]
        R.fpush(R.f64(((R.esp + 0x24) | 0))); // 740e0a: fld qword ptr [esp + 0x24]
        R.ftol(); // 740e0e: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 740e13: mov ecx, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 740e17: push eax
        R.push((R.ebp >>> 0)); // 740e18: push ebp
        R.push((R.ecx >>> 0)); // 740e19: push ecx
        R.push((R.esi >>> 0)); // 740e1a: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740e1b: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 740e1d: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 740e22: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 740e26: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 740e2a: push 0
        R.push((R.ebx >>> 0)); // 740e2c: push ebx
        R.ftol(); // 740e2d: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 740e32: mov edx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 740e36: push eax
        R.push((R.ebp >>> 0)); // 740e37: push ebp
        R.push((R.edx >>> 0)); // 740e38: push edx
        R.push((R.esi >>> 0)); // 740e39: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740e3a: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 740e3c: call 0x7386f0
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 740e41: mov ecx, dword ptr [esp + 0x34]
        R.push(0x0); // 740e45: push 0
        R.push(0x0); // 740e47: push 0
        R.push((R.ebx >>> 0)); // 740e49: push ebx
        R.push((R.ecx >>> 0)); // 740e4a: push ecx
        R.push(0x44); // 740e4b: push 0x44
        R.push((R.ebp >>> 0)); // 740e4d: push ebp
        R.push((R.esi >>> 0)); // 740e4e: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740e4f: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 740e51: call 0x736c00
        R.edi = (R.pop()) | 0; // 740e56: pop edi
        R.esi = (R.pop()) | 0; // 740e57: pop esi
        R.ebp = (R.pop()) | 0; // 740e58: pop ebp
        R.ebx = (R.pop()) | 0; // 740e59: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 740e5a: add esp, 0x20
        return R.ret(4); // 740e5d: ret 0x10
      case 0x740e60:
        R.push((R.ebx >>> 0)); // 740e60: push ebx
        R.push(0x14); // 740e61: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 740e63: call 0x90cfc0
        R.push(0x14); // 740e68: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 740e6a: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 740e6c: call 0x90cfc0
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 740e71: sub ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 740e73: add esp, 8
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 740e76: mov dword ptr [esp + 0x3c], ebx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 740e7a: fild dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x38) | 0)); // 740e7e: fmul dword ptr [esp + 0x38]
        R.ftol(); // 740e82: call 0x945640
        R.push((R.eax >>> 0)); // 740e87: push eax
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 740e88: mov eax, dword ptr [esp + 0x48]
        R.push((R.ebp >>> 0)); // 740e8c: push ebp
        R.push((R.eax >>> 0)); // 740e8d: push eax
        R.push((R.esi >>> 0)); // 740e8e: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740e8f: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 740e91: call 0x738340
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 740e96: mov ebx, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 740e9a: mov ecx, dword ptr [esp + 0x34]
        R.push(0x0); // 740e9e: push 0
        R.push(0x0); // 740ea0: push 0
        R.push((R.ebx >>> 0)); // 740ea2: push ebx
        R.push((R.ecx >>> 0)); // 740ea3: push ecx
        R.push(0x44); // 740ea4: push 0x44
        R.push((R.ebp >>> 0)); // 740ea6: push ebp
        R.push((R.esi >>> 0)); // 740ea7: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740ea8: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 740eaa: call 0x736c00
        R.edi = (R.pop()) | 0; // 740eaf: pop edi
        R.esi = (R.pop()) | 0; // 740eb0: pop esi
        R.ebp = (R.pop()) | 0; // 740eb1: pop ebp
        R.ebx = (R.pop()) | 0; // 740eb2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 740eb3: add esp, 0x20
        return R.ret(4); // 740eb6: ret 0x10
      case 0x740eb9:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 740eb9: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740ebb: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 740ec1: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 740ec4: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 740ec7: mov edx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 740ec9: mov ax, word ptr [eax + edx + 0xe]
        R.eax = (R.logic((R.eax >>> 0) & 0x48f, 32)) | 0; // 740ece: and eax, 0x48f
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 740ed3: test ax, ax
        if (R.zf) { pc = 0x740ee0; continue; } // 740ed6: je 0x740ee0
        pc = 0x740ed8; continue;
      case 0x740ed8:
        R.fpush(0.5); // 740ed8: fld qword ptr [0x968968]
        pc = 0x740ee4; continue; // 740ede: jmp 0x740ee4
      case 0x740ee0:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 740ee0: fld qword ptr [esp + 0x20]
        pc = 0x740ee4; continue;
      case 0x740ee4:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 740ee4: movsx eax, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 740ee9: mov dword ptr [esp + 0x3c], eax
        R.push((R.ebx >>> 0)); // 740eed: push ebx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 740eee: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * R.st[1]; // 740ef2: fmul st(1)
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 740ef4: fstp qword ptr [esp + 0x24]
        R.fpop(); // 740ef8: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x24) | 0))); // 740efa: fld qword ptr [esp + 0x24]
        R.st[0] = -R.st[0]; // 740efe: fchs 
        R.ftol(); // 740f00: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 740f05: mov ecx, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 740f09: push eax
        R.push((R.ebp >>> 0)); // 740f0a: push ebp
        R.push((R.ecx >>> 0)); // 740f0b: push ecx
        R.push((R.esi >>> 0)); // 740f0c: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740f0d: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 740f0f: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 740f14: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 740f18: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 740f1c: push 0
        R.push((R.ebx >>> 0)); // 740f1e: push ebx
        R.st[0] = -R.st[0]; // 740f1f: fchs 
        R.ftol(); // 740f21: call 0x945640
        R.push((R.eax >>> 0)); // 740f26: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 740f27: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 740f2c: mov edx, dword ptr [esp + 0x4c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 740f30: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 740f33: mov ecx, edi
        R.push((R.eax >>> 0)); // 740f35: push eax
        R.push((R.ebp >>> 0)); // 740f36: push ebp
        R.push((R.edx >>> 0)); // 740f37: push edx
        R.push((R.esi >>> 0)); // 740f38: push esi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 740f39: call 0x7386f0
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 740f3e: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 740f42: mov ecx, dword ptr [esp + 0x34]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 740f46: add eax, 0x64
        R.push(0x0); // 740f49: push 0
        R.push((R.eax >>> 0)); // 740f4b: push eax
        R.push((R.ebx >>> 0)); // 740f4c: push ebx
        R.push((R.ecx >>> 0)); // 740f4d: push ecx
        R.push(0x2); // 740f4e: push 2
        R.push((R.ebp >>> 0)); // 740f50: push ebp
        R.push((R.esi >>> 0)); // 740f51: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740f52: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 740f54: call 0x736c00
        R.edi = (R.pop()) | 0; // 740f59: pop edi
        R.esi = (R.pop()) | 0; // 740f5a: pop esi
        R.ebp = (R.pop()) | 0; // 740f5b: pop ebp
        R.ebx = (R.pop()) | 0; // 740f5c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 740f5d: add esp, 0x20
        return R.ret(4); // 740f60: ret 0x10
      case 0x740f63:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 740f63: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 740f65: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 740f6b: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 740f6e: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 740f71: mov edx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 740f73: mov ax, word ptr [eax + edx + 0xe]
        R.ecx = ((R.eax >>> 0)) | 0; // 740f78: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x48f, 32)) | 0; // 740f7a: and ecx, 0x48f
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 740f80: test cx, cx
        if (R.zf) { pc = 0x740f8d; continue; } // 740f83: je 0x740f8d
        pc = 0x740f85; continue;
      case 0x740f85:
        R.fpush(1.5); // 740f85: fld qword ptr [0x968940]
        pc = 0x740f9d; continue; // 740f8b: jmp 0x740f9d
      case 0x740f8d:
        R.logic(((R.eax >>> 0) & 0xff) & 0x30, 8); // 740f8d: test al, 0x30
        if (R.zf) { pc = 0x740f99; continue; } // 740f8f: je 0x740f99
        pc = 0x740f91; continue;
      case 0x740f91:
        R.fpush(0.65); // 740f91: fld qword ptr [0x96a5d0]
        pc = 0x740f9d; continue; // 740f97: jmp 0x740f9d
      case 0x740f99:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 740f99: fld qword ptr [esp + 0x20]
        pc = 0x740f9d; continue;
      case 0x740f9d:
        R.edx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 740f9d: movsx edx, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 740fa2: mov dword ptr [esp + 0x3c], edx
        R.push((R.ebx >>> 0)); // 740fa6: push ebx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 740fa7: fild dword ptr [esp + 0x40]
        R.m.wf64(((R.esp + 0x14) | 0) >>> 0, R.st[0]); // 740fab: fst qword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 740faf: fmul st(1)
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 740fb1: fstp qword ptr [esp + 0x24]
        R.fpop(); // 740fb5: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x24) | 0))); // 740fb7: fld qword ptr [esp + 0x24]
        R.ftol(); // 740fbb: call 0x945640
        R.push((R.eax >>> 0)); // 740fc0: push eax
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 740fc1: mov eax, dword ptr [esp + 0x48]
        R.push((R.ebp >>> 0)); // 740fc5: push ebp
        R.push((R.eax >>> 0)); // 740fc6: push eax
        R.push((R.esi >>> 0)); // 740fc7: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740fc8: mov ecx, edi
        R.call(0x738340, { n: 5, thisEcx: false, calleeClean: true }); // 740fca: call 0x738340
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 740fcf: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 740fd3: fmul qword ptr [esp + 0x28]
        R.push(0x0); // 740fd7: push 0
        R.push((R.ebx >>> 0)); // 740fd9: push ebx
        R.ftol(); // 740fda: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 740fdf: mov ecx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 740fe3: push eax
        R.push((R.ebp >>> 0)); // 740fe4: push ebp
        R.push((R.ecx >>> 0)); // 740fe5: push ecx
        R.push((R.esi >>> 0)); // 740fe6: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 740fe7: mov ecx, edi
        R.call(0x7386f0, { n: 6, thisEcx: false, calleeClean: true }); // 740fe9: call 0x7386f0
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 740fee: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * -1.5; // 740ff2: fmul qword ptr [0x96d740]
        R.push(0x0); // 740ff8: push 0
        R.ftol(); // 740ffa: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 740fff: mov edx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 741003: push eax
        R.push((R.ebx >>> 0)); // 741004: push ebx
        R.push((R.edx >>> 0)); // 741005: push edx
        R.push(0x41); // 741006: push 0x41
        R.push((R.ebp >>> 0)); // 741008: push ebp
        R.push((R.esi >>> 0)); // 741009: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 74100a: mov ecx, edi
        R.call(0x736c00, { n: 7, thisEcx: true, calleeClean: true }); // 74100c: call 0x736c00
        pc = 0x741011; continue;
      case 0x741011:
        R.edi = (R.pop()) | 0; // 741011: pop edi
        R.esi = (R.pop()) | 0; // 741012: pop esi
        R.ebp = (R.pop()) | 0; // 741013: pop ebp
        R.ebx = (R.pop()) | 0; // 741014: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 741015: add esp, 0x20
        return R.ret(4); // 741018: ret 0x10
      default: throw new Error(`f_73e870: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
