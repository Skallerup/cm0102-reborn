// 0x6c87e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5407e0=0, 5a8f60=0, 5cc7d0=0, 5e8290=9, 6cb780=1tc, 6f56c0=2tc, 6f5b20=1tc, 70d690=3tc, 70def0=0t, 70df20=0t, 70df40=0t, 714d30=0t, 7163c0=0t, 7165b0=1tc, 717410=0t, 90d130=0, 944c9f=0, 944cff=5t, 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6c9c0c_1u = [0x0, 0x0, 0x0, 0x1, 0x1, 0x2, 0x3, 0x8, 0x8, 0x4, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x4, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x4, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x4, 0x8, 0x8, 0x5, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x1, 0x8, 0x8, 0x8, 0x8, 0x6, 0x7, 0x8b, 0xff, 0x2a, 0x93, 0x6c, 0x0, 0x39, 0x93, 0x6c, 0x0, 0x48, 0x93, 0x6c, 0x0, 0x57, 0x93, 0x6c, 0x0, 0x2a, 0x93, 0x6c, 0x0, 0x39, 0x93, 0x6c, 0x0, 0x48, 0x93, 0x6c, 0x0, 0x57, 0x93, 0x6c, 0x0, 0x2a, 0x93, 0x6c, 0x0, 0x39, 0x93, 0x6c, 0x0, 0x48, 0x93, 0x6c, 0x0, 0x57, 0x93, 0x6c, 0x0, 0x2a, 0x93, 0x6c, 0x0, 0x39, 0x93, 0x6c, 0x0, 0x48, 0x93, 0x6c, 0x0, 0x57, 0x93, 0x6c, 0x0, 0x2a, 0x93, 0x6c, 0x0, 0x39, 0x93, 0x6c, 0x0, 0x48, 0x93, 0x6c, 0x0, 0x57, 0x93, 0x6c, 0x0, 0x2a, 0x93, 0x6c, 0x0, 0x39, 0x93, 0x6c, 0x0, 0x48, 0x93, 0x6c, 0x0, 0x57, 0x93, 0x6c, 0x0, 0x83, 0xec, 0x4c, 0x8a, 0x44, 0x24, 0x50, 0x53, 0x55, 0x56, 0x57, 0x33, 0xff, 0x84, 0xc0, 0x8b, 0xf1, 0x89, 0x7c, 0x24, 0x38, 0x89, 0x7c, 0x24, 0x34, 0xc6, 0x44, 0x24, 0x13, 0xff, 0xc6, 0x44, 0x24, 0x12, 0xff, 0xf, 0x8c, 0x4b, 0x17, 0x0, 0x0, 0x8a, 0x4c, 0x24, 0x64, 0x84, 0xc9, 0xf, 0x8c, 0x3f, 0x17, 0x0, 0x0, 0x3c, 0x9, 0xf, 0x8d, 0x37, 0x17, 0x0];

export function f_6c87e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c87e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c87e0:
        R.esp = (R.sub((R.esp >>> 0), 0x23c, 32)) | 0; // 6c87e0: sub esp, 0x23c
        R.eax = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 6c87e6: mov eax, dword ptr [esp + 0x25c]
        R.push((R.ebx >>> 0)); // 6c87ed: push ebx
        R.push((R.ebp >>> 0)); // 6c87ee: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x248) | 0) >>> 0)) | 0; // 6c87ef: mov ebp, dword ptr [esp + 0x248]
        R.push((R.esi >>> 0)); // 6c87f6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6c87f7: mov esi, ecx
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6c87f9: test ebp, ebp
        R.push((R.edi >>> 0)); // 6c87fb: push edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 6c87fc: mov dword ptr [esp + 0x2c], esi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x0); // 6c8800: mov dword ptr [esp + 0x38], 0
        R.m.w8(((R.esp + 0x33) | 0) >>> 0, 0x0); // 6c8808: mov byte ptr [esp + 0x33], 0
        R.m.w8(((R.esp + 0x32) | 0) >>> 0, 0x1); // 6c880d: mov byte ptr [esp + 0x32], 1
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x0); // 6c8812: mov byte ptr [esp + 0x1b], 0
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 6c8817: mov byte ptr [eax], 0
        if (!R.zf) { pc = 0x6c8825; continue; } // 6c881a: jne 0x6c8825
        pc = 0x6c881c; continue;
      case 0x6c881c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x254) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c881c: mov al, byte ptr [esp + 0x254]
        pc = 0x6c882c; continue; // 6c8823: jmp 0x6c882c
      case 0x6c8825:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c8825: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6c8827: call 0x714d30
        pc = 0x6c882c; continue;
      case 0x6c882c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c882c: mov cl, byte ptr [esi + 0x8ea9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c8832: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c8834: sete al
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6c8837: cmp cl, 0xff
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c883a: mov byte ptr [esp + 0x34], al
        if (!R.zf) { pc = 0x6c885f; continue; } // 6c883e: jne 0x6c885f
        pc = 0x6c8840; continue;
      case 0x6c8840:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esi + 0xf59e) | 0) >>> 0), 32); // 6c8840: cmp ebp, dword ptr [esi + 0xf59e]
        if (R.zf) { pc = 0x6c8850; continue; } // 6c8846: je 0x6c8850
        pc = 0x6c8848; continue;
      case 0x6c8848:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esi + 0xf5a2) | 0) >>> 0), 32); // 6c8848: cmp ebp, dword ptr [esi + 0xf5a2]
        if (!R.zf) { pc = 0x6c885f; continue; } // 6c884e: jne 0x6c885f
        pc = 0x6c8850; continue;
      case 0x6c8850:
        R.edi = (R.pop()) | 0; // 6c8850: pop edi
        R.esi = (R.pop()) | 0; // 6c8851: pop esi
        R.ebp = (R.pop()) | 0; // 6c8852: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c8853: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6c8855: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x23c, 32)) | 0; // 6c8856: add esp, 0x23c
        return R.ret(9); // 6c885c: ret 0x24
      case 0x6c885f:
        R.ecx = (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c885f: movsx ecx, byte ptr [esi + 0x8ea7]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c8866: cmp al, 1
        R.eax = (((R.ecx + -0x4) | 0)) | 0; // 6c8868: lea eax, [ecx - 4]
        R.edx = R.eax < 0 ? -1 : 0; // 6c886b: cdq 
        R.ebx = ((R.eax >>> 0)) | 0; // 6c886c: mov ebx, eax
        if (!R.zf) { pc = 0x6c8880; continue; } // 6c886e: jne 0x6c8880
        pc = 0x6c8870; continue;
      case 0x6c8870:
        R.esi = (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c8870: movsx esi, byte ptr [esi + 0x8ea8]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c8877: xor ebx, edx
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6c8879: sub ebx, edx
        R.eax = (((R.esi + -0xb) | 0)) | 0; // 6c887b: lea eax, [esi - 0xb]
        pc = 0x6c888d; continue; // 6c887e: jmp 0x6c888d
      case 0x6c8880:
        R.esi = (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c8880: movsx esi, byte ptr [esi + 0x8ea8]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c8887: xor ebx, edx
        R.eax = ((R.esi >>> 0)) | 0; // 6c8889: mov eax, esi
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6c888b: sub ebx, edx
        pc = 0x6c888d; continue;
      case 0x6c888d:
        R.edx = R.eax < 0 ? -1 : 0; // 6c888d: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c888e: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c8890: sub eax, edx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c8892: test bl, bl
        if (R.cL) { pc = 0x6c88b7; continue; } // 6c8894: jl 0x6c88b7
        pc = 0x6c8896; continue;
      case 0x6c8896:
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 6c8896: cmp bl, 8
        if (!R.cLE) { pc = 0x6c88b7; continue; } // 6c8899: jg 0x6c88b7
        pc = 0x6c889b; continue;
      case 0x6c889b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c889b: test al, al
        if (R.cL) { pc = 0x6c88b7; continue; } // 6c889d: jl 0x6c88b7
        pc = 0x6c889f; continue;
      case 0x6c889f:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6c889f: cmp al, 0xb
        if (!R.cLE) { pc = 0x6c88b7; continue; } // 6c88a1: jg 0x6c88b7
        pc = 0x6c88a3; continue;
      case 0x6c88a3:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c88a3: movsx eax, al
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6c88a6: lea edx, [eax + eax*8]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c88a9: movsx eax, bl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c88ac: add edx, eax
        R.fpush(R.f32(((R.edx * 4 + 0xa15e44) | 0))); // 6c88ae: fld dword ptr [edx*4 + 0xa15e44]
        pc = 0x6c88bd; continue; // 6c88b5: jmp 0x6c88bd
      case 0x6c88b7:
        R.fpush(1000.0); // 6c88b7: fld dword ptr [0x96d2dc]
        pc = 0x6c88bd; continue;
      case 0x6c88bd:
        R.st[0] = R.st[0] + 0.5; // 6c88bd: fadd qword ptr [0x968968]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6c88c3: fstp dword ptr [esp + 0x28]
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6c88c7: fld dword ptr [esp + 0x28]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6c88cb: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c88d1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c88d3: test ah, 0x41
        if (!R.zf) { pc = 0x6c88f8; continue; } // 6c88d6: jne 0x6c88f8
        pc = 0x6c88d8; continue;
      case 0x6c88d8:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6c88d8: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.5; // 6c88dc: fmul qword ptr [0x968968]
        R.fpush(R.st[0]); // 6c88e2: fld st(0)
        R.fpush(R.st[0]); // 6c88e4: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6c88e6: fmul st(1)
        R.st[0] = R.st[0] + R.st[2]; // 6c88e8: fadd st(2)
        R.st[0] = R.st[0] + 1.0; // 6c88ea: fadd qword ptr [0x967890]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6c88f0: fstp dword ptr [esp + 0x28]
        R.fpop(); // 6c88f4: fstp st(0)
        R.fpop(); // 6c88f6: fstp st(0)
        pc = 0x6c88f8; continue;
      case 0x6c88f8:
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6c88f8: lea ecx, [ecx + ecx*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x0); // 6c88fb: mov dword ptr [esp + 0x44], 0
        R.edi = (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c8903: movsx edi, byte ptr [esp + 0x34]
        R.eax = (((R.esi + R.ecx * 4) | 0)) | 0; // 6c8908: lea eax, [esi + ecx*4]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 6c890b: mov dword ptr [esp + 0x3c], edi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c890f: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6c8912: lea edx, [eax + eax*8]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c8915: mov eax, dword ptr [esp + 0x2c]
        R.ebx = (((R.eax + R.edx * 2 + 0x215e) | 0)) | 0; // 6c8919: lea ebx, [eax + edx*2 + 0x215e]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebx >>> 0)); // 6c8920: mov dword ptr [esp + 0x40], ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.ebx + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8924: mov al, byte ptr [edi + ebx + 0x58]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c8928: test al, al
        if (R.cLE) { pc = 0x6c98ab; continue; } // 6c892a: jle 0x6c98ab
        pc = 0x6c8930; continue;
      case 0x6c8930:
        R.ecx = (((R.edi + R.edi * 4) | 0)) | 0; // 6c8930: lea ecx, [edi + edi*4]
        R.edx = (((R.edi + R.ecx * 2) | 0)) | 0; // 6c8933: lea edx, [edi + ecx*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 6c8936: mov dword ptr [esp + 0x48], edx
        pc = 0x6c893a; continue;
      case 0x6c893a:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6c893a: mov eax, dword ptr [esp + 0x48]
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6c893e: mov ecx, dword ptr [esp + 0x44]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c8942: add eax, ecx
        R.esi = (R.m.u32(((R.ebx + R.eax * 4) | 0) >>> 0)) | 0; // 6c8944: mov esi, dword ptr [ebx + eax*4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6c8947: test esi, esi
        if (R.zf) { pc = 0x6c98bc; continue; } // 6c8949: je 0x6c98bc
        pc = 0x6c894f; continue;
      case 0x6c894f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c894f: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c8952: test al, al
        if (R.cL) { pc = 0x6c9873; continue; } // 6c8954: jl 0x6c9873
        pc = 0x6c895a; continue;
      case 0x6c895a:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x2, 8); // 6c895a: cmp byte ptr [esi + 0x2b], 2
        if (!R.cL) { pc = 0x6c9873; continue; } // 6c895e: jge 0x6c9873
        pc = 0x6c8964; continue;
      case 0x6c8964:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c8964: mov edx, dword ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0), 0x4, 8); // 6c8968: cmp byte ptr [edx + 0x8ea9], 4
        if (!R.zf) { pc = 0x6c8979; continue; } // 6c896f: jne 0x6c8979
        pc = 0x6c8971; continue;
      case 0x6c8971:
        R.fpush(3.5); // 6c8971: fld dword ptr [0x969080]
        pc = 0x6c89f8; continue; // 6c8977: jmp 0x6c89f8
      case 0x6c8979:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c8979: mov ecx, esi
        R.call(0x7163c0, { n: 0, thisEcx: true, calleeClean: false }); // 6c897b: call 0x7163c0
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6c8980: and eax, 0x200
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c8985: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6c8987: or eax, ecx
        if (R.zf) { pc = 0x6c89be; continue; } // 6c8989: je 0x6c89be
        pc = 0x6c898b; continue;
      case 0x6c898b:
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 6c898b: lea eax, [edi + edi*4]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c898e: mov edx, dword ptr [esp + 0x2c]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c8992: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6c8995: sub eax, edi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6c8997: add edx, edi
        R.eax = (((R.edi + R.eax * 4) | 0)) | 0; // 6c8999: lea eax, [edi + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c899c: lea ecx, [eax + eax*4]
        R.eax = (R.m.u32(((R.edx + R.ecx * 2 + 0x9766) | 0) >>> 0)) | 0; // 6c899f: mov eax, dword ptr [edx + ecx*2 + 0x9766]
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6c89a6: test al, 0x20
        if (R.zf) { pc = 0x6c89b2; continue; } // 6c89a8: je 0x6c89b2
        pc = 0x6c89aa; continue;
      case 0x6c89aa:
        R.fpush(0.5); // 6c89aa: fld dword ptr [0x968f18]
        pc = 0x6c89f8; continue; // 6c89b0: jmp 0x6c89f8
      case 0x6c89b2:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6c89b2: test al, 0x40
        if (R.zf) { pc = 0x6c89f2; continue; } // 6c89b4: je 0x6c89f2
        pc = 0x6c89b6; continue;
      case 0x6c89b6:
        R.fpush(4.0); // 6c89b6: fld dword ptr [0x96d228]
        pc = 0x6c89f8; continue; // 6c89bc: jmp 0x6c89f8
      case 0x6c89be:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c89be: mov ecx, esi
        R.call(0x7163c0, { n: 0, thisEcx: true, calleeClean: false }); // 6c89c0: call 0x7163c0
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6c89c5: and eax, 0x800
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c89ca: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6c89cc: or eax, ecx
        if (R.zf) { pc = 0x6c89d8; continue; } // 6c89ce: je 0x6c89d8
        pc = 0x6c89d0; continue;
      case 0x6c89d0:
        R.fpush(0.5); // 6c89d0: fld dword ptr [0x968f18]
        pc = 0x6c89f8; continue; // 6c89d6: jmp 0x6c89f8
      case 0x6c89d8:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c89d8: mov ecx, esi
        R.call(0x7163c0, { n: 0, thisEcx: true, calleeClean: false }); // 6c89da: call 0x7163c0
        R.eax = (R.logic((R.eax >>> 0) & 0x1000, 32)) | 0; // 6c89df: and eax, 0x1000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c89e4: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6c89e6: or eax, ecx
        if (R.zf) { pc = 0x6c89f2; continue; } // 6c89e8: je 0x6c89f2
        pc = 0x6c89ea; continue;
      case 0x6c89ea:
        R.fpush(4.0); // 6c89ea: fld dword ptr [0x96d228]
        pc = 0x6c89f8; continue; // 6c89f0: jmp 0x6c89f8
      case 0x6c89f2:
        R.fpush(2.0); // 6c89f2: fld dword ptr [0x9689a8]
        pc = 0x6c89f8; continue;
      case 0x6c89f8:
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); // 6c89f8: fst dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6c89fc: fld dword ptr [esp + 0x28]
        R.fcom(R.st[0], 5.0); R.fpop(); // 6c8a00: fcomp qword ptr [0x9688a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8a06: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c8a08: test ah, 0x41
        if (!R.zf) { pc = 0x6c8a17; continue; } // 6c8a0b: jne 0x6c8a17
        pc = 0x6c8a0d; continue;
      case 0x6c8a0d:
        R.st[0] = R.st[0] * 0.05000000074505806; // 6c8a0d: fmul dword ptr [0x96d424]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); // 6c8a13: fst dword ptr [esp + 0x1c]
        pc = 0x6c8a17; continue;
      case 0x6c8a17:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6c8a17: test ebp, ebp
        if (R.zf) { pc = 0x6c8ab3; continue; } // 6c8a19: je 0x6c8ab3
        pc = 0x6c8a1f; continue;
      case 0x6c8a1f:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esi + 0x1a6) | 0) >>> 0), 32); // 6c8a1f: cmp ebp, dword ptr [esi + 0x1a6]
        if (!R.zf) { pc = 0x6c8a31; continue; } // 6c8a25: jne 0x6c8a31
        pc = 0x6c8a27; continue;
      case 0x6c8a27:
        R.st[0] = R.st[0] * 2.25; // 6c8a27: fmul dword ptr [0x96d420]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); // 6c8a2d: fst dword ptr [esp + 0x1c]
        pc = 0x6c8a31; continue;
      case 0x6c8a31:
        R.sub(R.m.u32(((R.esi + 0x1aa) | 0) >>> 0), (R.ebp >>> 0), 32); // 6c8a31: cmp dword ptr [esi + 0x1aa], ebp
        if (!R.zf) { pc = 0x6c8a3f; continue; } // 6c8a37: jne 0x6c8a3f
        pc = 0x6c8a39; continue;
      case 0x6c8a39:
        R.st[0] = R.st[0] + R.st[0]; // 6c8a39: fadd st(0), st(0)
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); // 6c8a3b: fst dword ptr [esp + 0x1c]
        pc = 0x6c8a3f; continue;
      case 0x6c8a3f:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c8a3f: mov eax, dword ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0), 0x4, 8); // 6c8a43: cmp byte ptr [eax + 0x8ea9], 4
        if (!R.cL) { pc = 0x6c8ab3; continue; } // 6c8a4a: jge 0x6c8ab3
        pc = 0x6c8a4c; continue;
      case 0x6c8a4c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8a4c: mov bl, byte ptr [esi + 0x106]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebp + 0x19c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c8a52: mov di, word ptr [ebp + 0x19c]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c8a59: movsx ecx, bl
        R.fpop(); // 6c8a5c: fstp st(0)
        R.edx = (0x1e) | 0; // 6c8a5e: mov edx, 0x1e
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c8a63: sub edx, ecx
        R.push((R.edx >>> 0)); // 6c8a65: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c8a66: call 0x90cfc0
        R.edx = ((R.eax >>> 0)) | 0; // 6c8a6b: mov edx, eax
        R.ecx = (0x1e) | 0; // 6c8a6d: mov ecx, 0x1e
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c8a72: movsx eax, bl
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c8a75: sub ecx, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6c8a77: mov dword ptr [esp + 0x24], edx
        R.push((R.ecx >>> 0)); // 6c8a7b: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c8a7c: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c8a81: mov edx, dword ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c8a85: add esp, 8
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c8a88: sub eax, edx
        R.ebx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6c8a8a: mov ebx, dword ptr [esp + 0x40]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c8a8e: lea eax, [eax + eax*2]
        R.ecx = (((R.edi + R.eax * 2) | 0)) | 0; // 6c8a91: lea ecx, [edi + eax*2]
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6c8a94: mov edi, dword ptr [esp + 0x3c]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c8a98: movsx edx, cx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 6c8a9b: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6c8a9f: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.0025; // 6c8aa3: fmul qword ptr [0x969028]
        R.st[0] = R.st[0] + 1.0; // 6c8aa9: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x1c) | 0)); // 6c8aaf: fmul dword ptr [esp + 0x1c]
        pc = 0x6c8ab3; continue;
      case 0x6c8ab3:
        R.eax = (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c8ab3: movsx eax, byte ptr [esi + 0x24]
        R.ecx = (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c8ab7: movsx ecx, byte ptr [esi + 0x106]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6c8abe: imul eax, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6c8ac1: mov dword ptr [esp + 0x20], eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6c8ac5: mov ecx, esi
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6c8ac7: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.0025; // 6c8acb: fmul qword ptr [0x969028]
        R.st[0] = 0.075 - R.st[0]; // 6c8ad1: fsubr qword ptr [0x96a730]
        R.st[0] = R.st[0] * R.f32(((R.esi + 0x75) | 0)); // 6c8ad7: fmul dword ptr [esi + 0x75]
        R.st[0] = R.st[0] + 0.5; // 6c8ada: fadd qword ptr [0x968968]
        R.st[0] = R.st[0] * R.st[1]; // 6c8ae0: fmul st(1)
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6c8ae2: fstp dword ptr [esp + 0x1c]
        R.fpop(); // 6c8ae6: fstp st(0)
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c8ae8: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c8aed: cmp ax, 1
        if (R.zf) { pc = 0x6c8b07; continue; } // 6c8af1: je 0x6c8b07
        pc = 0x6c8af3; continue;
      case 0x6c8af3:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6c8af3: fld dword ptr [esi + 0x4d]
        R.st[0] = R.st[0] * 1e-08; // 6c8af6: fmul qword ptr [0x968eb8]
        R.st[0] = R.st[0] * R.f32(((R.esi + 0x4d) | 0)); // 6c8afc: fmul dword ptr [esi + 0x4d]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x1c) | 0)); // 6c8aff: fmul dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6c8b03: fstp dword ptr [esp + 0x1c]
        pc = 0x6c8b07; continue;
      case 0x6c8b07:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c8b07: mov edx, dword ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.edi + R.edx + 0x1ab) | 0) >>> 0), 0x5, 8); // 6c8b0b: cmp byte ptr [edi + edx + 0x1ab], 5
        if (!R.zf) { pc = 0x6c8b23; continue; } // 6c8b13: jne 0x6c8b23
        pc = 0x6c8b15; continue;
      case 0x6c8b15:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c8b15: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.25; // 6c8b19: fmul qword ptr [0x9689e0]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6c8b1f: fstp dword ptr [esp + 0x1c]
        pc = 0x6c8b23; continue;
      case 0x6c8b23:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c8b23: fld dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 0.05); R.fpop(); // 6c8b27: fcomp qword ptr [0x967888]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8b2d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c8b2f: test ah, 1
        if (R.zf) { pc = 0x6c8b3c; continue; } // 6c8b32: je 0x6c8b3c
        pc = 0x6c8b34; continue;
      case 0x6c8b34:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3d4ccccd); // 6c8b34: mov dword ptr [esp + 0x1c], 0x3d4ccccd
        pc = 0x6c8b3c; continue;
      case 0x6c8b3c:
        R.eax = (((R.m.u8(((R.esp + 0x258) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c8b3c: movsx eax, byte ptr [esp + 0x258]
        R.ecx = (((R.eax + -0xc) | 0)) | 0; // 6c8b44: lea ecx, [eax - 0xc]
        R.sub((R.ecx >>> 0), 0x61, 32); // 6c8b47: cmp ecx, 0x61
        if (!R.cBE) { pc = 0x6c93fd; continue; } // 6c8b4a: ja 0x6c93fd
        pc = 0x6c8b50; continue;
      case 0x6c8b50:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c8b50: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6c9c0c_1u, 0x6c9c0c, 1, ((R.ecx + 0x6c9c0c) | 0))) & 0xff) << 0)) | 0; // 6c8b52: mov dl, byte ptr [ecx + 0x6c9c0c]
        pc = [0x6c9288, 0x6c8d62, 0x6c8e04, 0x6c8f3c, 0x6c8b5f, 0x6c9366, 0x6c9071, 0x6c9179, 0x6c93fd][R.edx >>> 0]; continue; // 6c8b58: jmp dword ptr [edx*4 + 0x6c9be8]
      case 0x6c8b5f:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c8b5f: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c8b61: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c8b66: cmp ax, 1
        if (!R.zf) { pc = 0x6c8c0a; continue; } // 6c8b6a: jne 0x6c8c0a
        pc = 0x6c8b70; continue;
      case 0x6c8b70:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x4, 8); // 6c8b70: cmp byte ptr [esi + 0x102], 4
        if (!R.zf) { pc = 0x6c8bca; continue; } // 6c8b77: jne 0x6c8bca
        pc = 0x6c8b79; continue;
      case 0x6c8b79:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8b79: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c8b7f: test al, al
        if (R.zf) { pc = 0x6c8b87; continue; } // 6c8b81: je 0x6c8b87
        pc = 0x6c8b83; continue;
      case 0x6c8b83:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6c8b83: cmp al, 0xb
        if (!R.zf) { pc = 0x6c8bca; continue; } // 6c8b85: jne 0x6c8bca
        pc = 0x6c8b87; continue;
      case 0x6c8b87:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6c8b87: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6c8b8b: mov ecx, dword ptr [esp + 0x40]
        R.edx = (((R.m.u8(((R.eax + R.ecx + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c8b8f: movsx edx, byte ptr [eax + ecx + 0x58]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 6c8b94: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6c8b98: fild dword ptr [esp + 0x20]
        R.fpush(5.0); // 6c8b9c: fld qword ptr [0x9688a0]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 6c8ba2: call 0x945ff0
        R.eax = (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c8ba7: movsx eax, byte ptr [esi + 0x106]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6c8bae: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6c8bb2: fild dword ptr [esp + 0x20]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6c8bb6: fmulp st(1)
        R.st[0] = R.st[0] + 10.0; // 6c8bb8: fadd qword ptr [0x9688b0]
        R.ftol(); // 6c8bbe: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 6c8bc3: mov edi, eax
        pc = 0x6c8c70; continue; // 6c8bc5: jmp 0x6c8c70
      case 0x6c8bca:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6c8bca: mov ecx, dword ptr [esp + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6c8bce: mov edx, dword ptr [esp + 0x40]
        R.eax = (((R.m.u8(((R.ecx + R.edx + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c8bd2: movsx eax, byte ptr [ecx + edx + 0x58]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6c8bd7: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6c8bdb: fild dword ptr [esp + 0x20]
        R.fpush(5.0); // 6c8bdf: fld qword ptr [0x9688a0]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 6c8be5: call 0x945ff0
        R.ecx = (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c8bea: movsx ecx, byte ptr [esi + 0x106]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6c8bf1: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6c8bf5: fild dword ptr [esp + 0x20]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6c8bf9: fmulp st(1)
        R.st[0] = R.st[0] + 3.0; // 6c8bfb: fadd qword ptr [0x968930]
        R.ftol(); // 6c8c01: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 6c8c06: mov edi, eax
        pc = 0x6c8c70; continue; // 6c8c08: jmp 0x6c8c70
      case 0x6c8c0a:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6c8c0a: fld dword ptr [esp + 0x28]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6c8c0e: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8c14: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c8c16: test ah, 1
        R.eax = (0x64) | 0; // 6c8c19: mov eax, 0x64
        if (!R.zf) { pc = 0x6c8c25; continue; } // 6c8c1e: jne 0x6c8c25
        pc = 0x6c8c20; continue;
      case 0x6c8c20:
        R.eax = (0xa) | 0; // 6c8c20: mov eax, 0xa
        pc = 0x6c8c25; continue;
      case 0x6c8c25:
        R.push((R.eax >>> 0)); // 6c8c25: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c8c26: call 0x90cfc0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6c8c2b: mov dword ptr [esp + 0x24], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c8c2f: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6c8c32: fild dword ptr [esp + 0x20]
        R.fcom(R.st[0], R.f32(((R.esp + 0x28) | 0))); R.fpop(); // 6c8c36: fcomp dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8c3a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c8c3c: test ah, 0x41
        if (R.zf) { pc = 0x6c8cac; continue; } // 6c8c3f: je 0x6c8cac
        pc = 0x6c8c41; continue;
      case 0x6c8c41:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c8c41: mov dx, word ptr [esi + 0x198]
        R.edx = (R.logic((R.edx >>> 0) & 0x100, 32)) | 0; // 6c8c48: and edx, 0x100
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6c8c4e: test dx, dx
        if (!R.zf) { pc = 0x6c8c6b; continue; } // 6c8c51: jne 0x6c8c6b
        pc = 0x6c8c53; continue;
      case 0x6c8c53:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6c8c53: test ebp, ebp
        if (R.zf) { pc = 0x6c8c64; continue; } // 6c8c55: je 0x6c8c64
        pc = 0x6c8c57; continue;
      case 0x6c8c57:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c8c57: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c8c59: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c8c5e: cmp ax, 1
        if (R.zf) { pc = 0x6c8c6b; continue; } // 6c8c62: je 0x6c8c6b
        pc = 0x6c8c64; continue;
      case 0x6c8c64:
        R.edi = (0x3) | 0; // 6c8c64: mov edi, 3
        pc = 0x6c8c70; continue; // 6c8c69: jmp 0x6c8c70
      case 0x6c8c6b:
        R.edi = (0x1) | 0; // 6c8c6b: mov edi, 1
        pc = 0x6c8c70; continue;
      case 0x6c8c70:
        R.fpush(R.f32(((R.esi + 0xad) | 0))); // 6c8c70: fld dword ptr [esi + 0xad]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8c76: mov bl, byte ptr [esi + 0x10a]
        R.st[0] = R.st[0] + R.st[0]; // 6c8c7c: fadd st(0), st(0)
        R.ftol(); // 6c8c7e: call 0x945640
        R.push((R.eax >>> 0)); // 6c8c83: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c8c84: call 0x90cfc0
        R.edx = ((R.eax >>> 0)) | 0; // 6c8c89: mov edx, eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c8c8b: movsx eax, bl
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c8c8e: movsx ecx, di
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c8c91: add edx, eax
        R.push((R.ecx >>> 0)); // 6c8c93: push ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6c8c94: mov dword ptr [esp + 0x28], edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c8c98: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c8c9d: mov edx, dword ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c8ca1: add esp, 8
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6c8ca4: cmp edx, eax
        if (R.cLE) { pc = 0x6c986b; continue; } // 6c8ca6: jle 0x6c986b
        pc = 0x6c8cac; continue;
      case 0x6c8cac:
        R.push(0x5); // 6c8cac: push 5
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x15); // 6c8cae: mov byte ptr [esp + 0x17], 0x15
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x2e); // 6c8cb3: mov byte ptr [esp + 0x15], 0x2e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c8cb8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c8cbd: add esp, 4
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 6c8cc0: neg eax
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 6c8cc2: sbb al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xd0, 8)) & 0xff) << 0)) | 0; // 6c8cc4: and al, 0xd0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2f, 8)) & 0xff) << 0)) | 0; // 6c8cc6: add al, 0x2f
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c8cc8: mov byte ptr [esp + 0x12], al
        pc = 0x6c8ccc; continue;
      case 0x6c8ccc:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6c8ccc: test ebp, ebp
        if (R.zf) { pc = 0x6c949b; continue; } // 6c8cce: je 0x6c949b
        pc = 0x6c8cd4; continue;
      case 0x6c8cd4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8cd4: mov al, byte ptr [esp + 0x1b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c8cd8: test al, al
        if (!R.zf) { pc = 0x6c949b; continue; } // 6c8cda: jne 0x6c949b
        pc = 0x6c8ce0; continue;
      case 0x6c8ce0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x258) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8ce0: mov al, byte ptr [esp + 0x258]
        R.sub(((R.eax >>> 0) & 0xff), 0x3b, 8); // 6c8ce7: cmp al, 0x3b
        if (R.zf) { pc = 0x6c949b; continue; } // 6c8ce9: je 0x6c949b
        pc = 0x6c8cef; continue;
      case 0x6c8cef:
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 6c8cef: cmp al, 0x15
        if (R.zf) { pc = 0x6c949b; continue; } // 6c8cf1: je 0x6c949b
        pc = 0x6c8cf7; continue;
      case 0x6c8cf7:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c8cf7: mov edi, dword ptr [esp + 0x2c]
        R.push((R.ebp >>> 0)); // 6c8cfb: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 6c8cfc: mov ecx, edi
        R.call(0x6cb780, { n: 1, thisEcx: true, calleeClean: true }); // 6c8cfe: call 0x6cb780
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8d03: mov bl, byte ptr [ebp + 0x103]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c8d09: mov ecx, ebp
        R.m.w8(((R.esp + 0x33) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c8d0b: mov byte ptr [esp + 0x33], al
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6c8d0f: call 0x714d30
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c8d14: movsx edx, al
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x0); // 6c8d17: mov byte ptr [esp + 0x1b], 0
        R.ecx = (((R.edx * 8) | 0)) | 0; // 6c8d1c: lea ecx, [edx*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6c8d23: sub ecx, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6c8d25: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6c8d28: sub ecx, edx
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6c8d2a: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.edi + R.ecx * 8 + 0x4796) | 0)) | 0; // 6c8d2d: lea ecx, [edi + ecx*8 + 0x4796]
        R.edi = (0x14) | 0; // 6c8d34: mov edi, 0x14
        R.ecx = (R.add((R.ecx >>> 0), 0x103, 32)) | 0; // 6c8d39: add ecx, 0x103
        pc = 0x6c8d3f; continue;
      case 0x6c8d3f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + -0xea) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8d3f: mov dl, byte ptr [ecx - 0xea]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c8d45: test dl, dl
        if (R.cL) { pc = 0x6c9481; continue; } // 6c8d47: jl 0x6c9481
        pc = 0x6c8d4d; continue;
      case 0x6c8d4d:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c8d4d: cmp al, 1
        if (!R.zf) { pc = 0x6c9475; continue; } // 6c8d4f: jne 0x6c9475
        pc = 0x6c8d55; continue;
      case 0x6c8d55:
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6c8d55: cmp byte ptr [ecx], bl
        if (R.cL) { pc = 0x6c947d; continue; } // 6c8d57: jl 0x6c947d
        pc = 0x6c8d5d; continue;
      case 0x6c8d5d:
        pc = 0x6c9481; continue; // 6c8d5d: jmp 0x6c9481
      case 0x6c8d62:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6c8d62: test ebp, ebp
        if (R.zf) { pc = 0x6c8d7a; continue; } // 6c8d64: je 0x6c8d7a
        pc = 0x6c8d66; continue;
      case 0x6c8d66:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c8d66: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c8d68: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c8d6d: cmp ax, 1
        if (!R.zf) { pc = 0x6c8d7a; continue; } // 6c8d71: jne 0x6c8d7a
        pc = 0x6c8d73; continue;
      case 0x6c8d73:
        R.eax = (0x3) | 0; // 6c8d73: mov eax, 3
        pc = 0x6c8d8f; continue; // 6c8d78: jmp 0x6c8d8f
      case 0x6c8d7a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c8d7a: mov ax, word ptr [esi + 0x198]
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) & 0x100, 16)) & 0xffff) << 0)) | 0; // 6c8d81: and ax, 0x100
        R.eax = ((R.eax & 0xffff0000) | (((R.neg(((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6c8d85: neg ax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6c8d88: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfb, 8)) & 0xff) << 0)) | 0; // 6c8d8a: and al, 0xfb
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 6c8d8c: add eax, 0xa
        pc = 0x6c8d8f; continue;
      case 0x6c8d8f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8d8f: mov cl, byte ptr [esi + 0x10a]
        R.edx = (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c8d95: movsx edx, byte ptr [esi + 0x10d]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c8d9c: movsx ecx, cl
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c8d9f: add edx, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 6c8da1: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6c8da5: fild dword ptr [esp + 0x20]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c8da9: movsx edx, ax
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x28) | 0)); // 6c8dac: fsub dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 6c8db0: mov dword ptr [esp + 0x20], edx
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6c8db4: fstp dword ptr [esp + 0x14]
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6c8db8: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x1c) | 0)); // 6c8dbc: fdiv dword ptr [esp + 0x1c]
        R.ftol(); // 6c8dc0: call 0x945640
        R.push((R.eax >>> 0)); // 6c8dc5: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c8dc6: call 0x90cfc0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6c8dcb: mov dword ptr [esp + 0x24], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c8dcf: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6c8dd2: fild dword ptr [esp + 0x20]
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); R.fpop(); // 6c8dd6: fcomp dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8dda: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c8ddc: test ah, 1
        if (R.zf) { pc = 0x6c986b; continue; } // 6c8ddf: je 0x6c986b
        pc = 0x6c8de5; continue;
      case 0x6c8de5:
        R.push(0x4); // 6c8de5: push 4
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x21); // 6c8de7: mov byte ptr [esp + 0x17], 0x21
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c8dec: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c8df1: add esp, 4
        R.sub((R.eax >>> 0), 0x3, 32); // 6c8df4: cmp eax, 3
        if (!R.cBE) { pc = 0x6c9930; continue; } // 6c8df7: ja 0x6c9930
        pc = 0x6c8dfd; continue;
      case 0x6c8dfd:
        pc = [0x6c932a, 0x6c9339, 0x6c9348, 0x6c9357][R.eax >>> 0]; continue; // 6c8dfd: jmp dword ptr [eax*4 + 0x6c9c70]
      case 0x6c8e04:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c8e04: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c8e06: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c8e0b: cmp ax, 1
        if (!R.zf) { pc = 0x6c8e70; continue; } // 6c8e0f: jne 0x6c8e70
        pc = 0x6c8e11; continue;
      case 0x6c8e11:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6c8e11: mov eax, dword ptr [esp + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c8e15: test eax, eax
        if (!R.zf) { pc = 0x6c8e69; continue; } // 6c8e17: jne 0x6c8e69
        pc = 0x6c8e19; continue;
      case 0x6c8e19:
        R.sub(R.m.u8(((R.edi + R.ebx + 0x58) | 0) >>> 0), 0x1, 8); // 6c8e19: cmp byte ptr [edi + ebx + 0x58], 1
        if (!R.cLE) { pc = 0x6c8e69; continue; } // 6c8e1e: jg 0x6c8e69
        pc = 0x6c8e20; continue;
      case 0x6c8e20:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8e20: mov al, byte ptr [esp + 0x34]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c8e24: test al, al
        if (!R.zf) { pc = 0x6c8e44; continue; } // 6c8e26: jne 0x6c8e44
        pc = 0x6c8e28; continue;
      case 0x6c8e28:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8e28: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c8e2e: test al, al
        if (!R.cLE) { pc = 0x6c8f1d; continue; } // 6c8e30: jg 0x6c8f1d
        pc = 0x6c8e36; continue;
      case 0x6c8e36:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x4, 8); // 6c8e36: cmp byte ptr [esi + 0x102], 4
        if (R.zf) { pc = 0x6c8e62; continue; } // 6c8e3d: je 0x6c8e62
        pc = 0x6c8e3f; continue;
      case 0x6c8e3f:
        pc = 0x6c8f1d; continue; // 6c8e3f: jmp 0x6c8f1d
      case 0x6c8e44:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c8e44: cmp al, 1
        if (!R.zf) { pc = 0x6c8e62; continue; } // 6c8e46: jne 0x6c8e62
        pc = 0x6c8e48; continue;
      case 0x6c8e48:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0xb, 8); // 6c8e48: cmp byte ptr [esi + 0x103], 0xb
        if (R.cL) { pc = 0x6c8f1d; continue; } // 6c8e4f: jl 0x6c8f1d
        pc = 0x6c8e55; continue;
      case 0x6c8e55:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x4, 8); // 6c8e55: cmp byte ptr [esi + 0x102], 4
        if (!R.zf) { pc = 0x6c8f1d; continue; } // 6c8e5c: jne 0x6c8f1d
        pc = 0x6c8e62; continue;
      case 0x6c8e62:
        R.eax = (0x2) | 0; // 6c8e62: mov eax, 2
        pc = 0x6c8eb2; continue; // 6c8e67: jmp 0x6c8eb2
      case 0x6c8e69:
        R.eax = (0xc) | 0; // 6c8e69: mov eax, 0xc
        pc = 0x6c8eb2; continue; // 6c8e6e: jmp 0x6c8eb2
      case 0x6c8e70:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x270) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8e70: mov al, byte ptr [esp + 0x270]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c8e77: test al, al
        if (R.zf) { pc = 0x6c8e82; continue; } // 6c8e79: je 0x6c8e82
        pc = 0x6c8e7b; continue;
      case 0x6c8e7b:
        R.eax = (0x2) | 0; // 6c8e7b: mov eax, 2
        pc = 0x6c8eb2; continue; // 6c8e80: jmp 0x6c8eb2
      case 0x6c8e82:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6c8e82: test ebp, ebp
        if (R.zf) { pc = 0x6c8e9a; continue; } // 6c8e84: je 0x6c8e9a
        pc = 0x6c8e86; continue;
      case 0x6c8e86:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c8e86: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c8e88: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c8e8d: cmp ax, 1
        if (!R.zf) { pc = 0x6c8e9a; continue; } // 6c8e91: jne 0x6c8e9a
        pc = 0x6c8e93; continue;
      case 0x6c8e93:
        R.eax = (0x3) | 0; // 6c8e93: mov eax, 3
        pc = 0x6c8eb2; continue; // 6c8e98: jmp 0x6c8eb2
      case 0x6c8e9a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c8e9a: mov ax, word ptr [esi + 0x198]
        R.eax = ((R.eax & 0xffff0000) | (((~((R.eax >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6c8ea1: not ax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c8ea4: movsx eax, ax
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6c8ea7: and eax, 0x100
        R.eax = ((R.eax & 0xffff00ff) | (((R.logic(((R.eax >>> 8) & 0xff) | 0x2, 8)) & 0xff) << 8)) | 0; // 6c8eac: or ah, 2
        R.eax = (R.shr((R.eax >>> 0), 0x6, 32)) | 0; // 6c8eaf: shr eax, 6
        pc = 0x6c8eb2; continue;
      case 0x6c8eb2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8eb2: mov cl, byte ptr [esi + 0x10a]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8eb8: mov dl, byte ptr [esi + 0x10d]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c8ebe: movsx edx, dl
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c8ec1: movsx ecx, cl
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c8ec4: add edx, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8ec6: mov bl, byte ptr [ebp + 0x104]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6c8ecc: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c8ed0: fild dword ptr [esp + 0x14]
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6c8ed4: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.5; // 6c8ed8: fmul qword ptr [0x968968]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c8ede: movsx edx, ax
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6c8ee1: fsubp st(1)
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6c8ee3: mov dword ptr [esp + 0x14], edx
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c8ee7: fstp qword ptr [esp + 0x20]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c8eeb: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x1c) | 0)); // 6c8eef: fdiv dword ptr [esp + 0x1c]
        R.ftol(); // 6c8ef3: call 0x945640
        R.push((R.eax >>> 0)); // 6c8ef8: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c8ef9: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c8efe: movsx ecx, bl
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c8f01: add eax, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c8f03: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6c8f06: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c8f0a: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f64(((R.esp + 0x20) | 0))); R.fpop(); // 6c8f0e: fcomp qword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c8f12: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c8f14: test ah, 1
        if (R.zf) { pc = 0x6c986b; continue; } // 6c8f17: je 0x6c986b
        pc = 0x6c8f1d; continue;
      case 0x6c8f1d:
        R.push(0x4); // 6c8f1d: push 4
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x13); // 6c8f1f: mov byte ptr [esp + 0x17], 0x13
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c8f24: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c8f29: add esp, 4
        R.sub((R.eax >>> 0), 0x3, 32); // 6c8f2c: cmp eax, 3
        if (!R.cBE) { pc = 0x6c99a4; continue; } // 6c8f2f: ja 0x6c99a4
        pc = 0x6c8f35; continue;
      case 0x6c8f35:
        pc = [0x6c932a, 0x6c9339, 0x6c9348, 0x6c9357][R.eax >>> 0]; continue; // 6c8f35: jmp dword ptr [eax*4 + 0x6c9c80]
      case 0x6c8f3c:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c8f3c: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c8f3e: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c8f43: cmp ax, 1
        if (!R.zf) { pc = 0x6c8fa8; continue; } // 6c8f47: jne 0x6c8fa8
        pc = 0x6c8f49; continue;
      case 0x6c8f49:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6c8f49: mov eax, dword ptr [esp + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c8f4d: test eax, eax
        if (!R.zf) { pc = 0x6c8fa1; continue; } // 6c8f4f: jne 0x6c8fa1
        pc = 0x6c8f51; continue;
      case 0x6c8f51:
        R.sub(R.m.u8(((R.edi + R.ebx + 0x58) | 0) >>> 0), 0x1, 8); // 6c8f51: cmp byte ptr [edi + ebx + 0x58], 1
        if (!R.cLE) { pc = 0x6c8fa1; continue; } // 6c8f56: jg 0x6c8fa1
        pc = 0x6c8f58; continue;
      case 0x6c8f58:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8f58: mov al, byte ptr [esp + 0x34]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c8f5c: test al, al
        if (!R.zf) { pc = 0x6c8f7c; continue; } // 6c8f5e: jne 0x6c8f7c
        pc = 0x6c8f60; continue;
      case 0x6c8f60:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8f60: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c8f66: test al, al
        if (!R.cLE) { pc = 0x6c9052; continue; } // 6c8f68: jg 0x6c9052
        pc = 0x6c8f6e; continue;
      case 0x6c8f6e:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x4, 8); // 6c8f6e: cmp byte ptr [esi + 0x102], 4
        if (R.zf) { pc = 0x6c8f9a; continue; } // 6c8f75: je 0x6c8f9a
        pc = 0x6c8f77; continue;
      case 0x6c8f77:
        pc = 0x6c9052; continue; // 6c8f77: jmp 0x6c9052
      case 0x6c8f7c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c8f7c: cmp al, 1
        if (!R.zf) { pc = 0x6c8f9a; continue; } // 6c8f7e: jne 0x6c8f9a
        pc = 0x6c8f80; continue;
      case 0x6c8f80:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0xb, 8); // 6c8f80: cmp byte ptr [esi + 0x103], 0xb
        if (R.cL) { pc = 0x6c9052; continue; } // 6c8f87: jl 0x6c9052
        pc = 0x6c8f8d; continue;
      case 0x6c8f8d:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x4, 8); // 6c8f8d: cmp byte ptr [esi + 0x102], 4
        if (!R.zf) { pc = 0x6c9052; continue; } // 6c8f94: jne 0x6c9052
        pc = 0x6c8f9a; continue;
      case 0x6c8f9a:
        R.eax = (0x2) | 0; // 6c8f9a: mov eax, 2
        pc = 0x6c8fe7; continue; // 6c8f9f: jmp 0x6c8fe7
      case 0x6c8fa1:
        R.eax = (0xc) | 0; // 6c8fa1: mov eax, 0xc
        pc = 0x6c8fe7; continue; // 6c8fa6: jmp 0x6c8fe7
      case 0x6c8fa8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x270) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8fa8: mov al, byte ptr [esp + 0x270]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c8faf: test al, al
        if (R.zf) { pc = 0x6c8fba; continue; } // 6c8fb1: je 0x6c8fba
        pc = 0x6c8fb3; continue;
      case 0x6c8fb3:
        R.eax = (0x2) | 0; // 6c8fb3: mov eax, 2
        pc = 0x6c8fe7; continue; // 6c8fb8: jmp 0x6c8fe7
      case 0x6c8fba:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6c8fba: test ebp, ebp
        if (R.zf) { pc = 0x6c8fd2; continue; } // 6c8fbc: je 0x6c8fd2
        pc = 0x6c8fbe; continue;
      case 0x6c8fbe:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c8fbe: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c8fc0: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c8fc5: cmp ax, 1
        if (!R.zf) { pc = 0x6c8fd2; continue; } // 6c8fc9: jne 0x6c8fd2
        pc = 0x6c8fcb; continue;
      case 0x6c8fcb:
        R.eax = (0x3) | 0; // 6c8fcb: mov eax, 3
        pc = 0x6c8fe7; continue; // 6c8fd0: jmp 0x6c8fe7
      case 0x6c8fd2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c8fd2: mov ax, word ptr [esi + 0x198]
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) & 0x100, 16)) & 0xffff) << 0)) | 0; // 6c8fd9: and ax, 0x100
        R.eax = ((R.eax & 0xffff0000) | (((R.neg(((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6c8fdd: neg ax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6c8fe0: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfc, 8)) & 0xff) << 0)) | 0; // 6c8fe2: and al, 0xfc
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 6c8fe4: add eax, 8
        pc = 0x6c8fe7; continue;
      case 0x6c8fe7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8fe7: mov cl, byte ptr [esi + 0x10a]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8fed: mov dl, byte ptr [esi + 0x10d]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c8ff3: movsx edx, dl
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c8ff6: movsx ecx, cl
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c8ff9: add edx, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c8ffb: mov bl, byte ptr [ebp + 0x104]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6c9001: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c9005: fild dword ptr [esp + 0x14]
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6c9009: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.5; // 6c900d: fmul qword ptr [0x968968]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c9013: movsx edx, ax
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6c9016: fsubp st(1)
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6c9018: mov dword ptr [esp + 0x14], edx
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c901c: fstp qword ptr [esp + 0x20]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c9020: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x1c) | 0)); // 6c9024: fdiv dword ptr [esp + 0x1c]
        R.ftol(); // 6c9028: call 0x945640
        R.push((R.eax >>> 0)); // 6c902d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c902e: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c9033: movsx ecx, bl
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c9036: add eax, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c9038: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6c903b: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c903f: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f64(((R.esp + 0x20) | 0))); R.fpop(); // 6c9043: fcomp qword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c9047: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c9049: test ah, 1
        if (R.zf) { pc = 0x6c986b; continue; } // 6c904c: je 0x6c986b
        pc = 0x6c9052; continue;
      case 0x6c9052:
        R.push(0x4); // 6c9052: push 4
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x13); // 6c9054: mov byte ptr [esp + 0x17], 0x13
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c9059: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c905e: add esp, 4
        R.sub((R.eax >>> 0), 0x3, 32); // 6c9061: cmp eax, 3
        if (!R.cBE) { pc = 0x6c9a18; continue; } // 6c9064: ja 0x6c9a18
        pc = 0x6c906a; continue;
      case 0x6c906a:
        pc = [0x6c932a, 0x6c9339, 0x6c9348, 0x6c9357][R.eax >>> 0]; continue; // 6c906a: jmp dword ptr [eax*4 + 0x6c9c90]
      case 0x6c9071:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6c9071: test ebp, ebp
        if (R.zf) { pc = 0x6c9089; continue; } // 6c9073: je 0x6c9089
        pc = 0x6c9075; continue;
      case 0x6c9075:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c9075: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c9077: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c907c: cmp ax, 1
        if (!R.zf) { pc = 0x6c9089; continue; } // 6c9080: jne 0x6c9089
        pc = 0x6c9082; continue;
      case 0x6c9082:
        R.eax = (0xa) | 0; // 6c9082: mov eax, 0xa
        pc = 0x6c90a3; continue; // 6c9087: jmp 0x6c90a3
      case 0x6c9089:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c9089: mov ax, word ptr [esi + 0x198]
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) & 0x100, 16)) & 0xffff) << 0)) | 0; // 6c9090: and ax, 0x100
        R.eax = ((R.eax & 0xffff0000) | (((R.neg(((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6c9094: neg ax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6c9097: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0xfffffe0c, 32)) | 0; // 6c9099: and eax, 0xfffffe0c
        R.eax = (R.add((R.eax >>> 0), 0x3e8, 32)) | 0; // 6c909e: add eax, 0x3e8
        pc = 0x6c90a3; continue;
      case 0x6c90a3:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c90a3: mov edi, dword ptr [esp + 0x2c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c90a7: mov bl, byte ptr [esp + 0x34]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6c90ab: cmp bl, 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c90ae: mov dl, byte ptr [edi + 0x8ea8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c90b4: mov cl, byte ptr [edi + 0x8ea7]
        if (!R.zf) { pc = 0x6c90d2; continue; } // 6c90ba: jne 0x6c90d2
        pc = 0x6c90bc; continue;
      case 0x6c90bc:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6c90bc: cmp cl, 2
        if (R.cL) { pc = 0x6c90ea; continue; } // 6c90bf: jl 0x6c90ea
        pc = 0x6c90c1; continue;
      case 0x6c90c1:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6c90c1: cmp cl, 6
        if (!R.cLE) { pc = 0x6c90ea; continue; } // 6c90c4: jg 0x6c90ea
        pc = 0x6c90c6; continue;
      case 0x6c90c6:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6c90c6: cmp dl, 0xa
        if (R.cL) { pc = 0x6c90ea; continue; } // 6c90c9: jl 0x6c90ea
        pc = 0x6c90cb; continue;
      case 0x6c90cb:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 6c90cb: cmp dl, 0xb
        if (R.cLE) { pc = 0x6c90e5; continue; } // 6c90ce: jle 0x6c90e5
        pc = 0x6c90d0; continue;
      case 0x6c90d0:
        pc = 0x6c90ea; continue; // 6c90d0: jmp 0x6c90ea
      case 0x6c90d2:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6c90d2: cmp cl, 2
        if (R.cL) { pc = 0x6c90ea; continue; } // 6c90d5: jl 0x6c90ea
        pc = 0x6c90d7; continue;
      case 0x6c90d7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6c90d7: cmp cl, 6
        if (!R.cLE) { pc = 0x6c90ea; continue; } // 6c90da: jg 0x6c90ea
        pc = 0x6c90dc; continue;
      case 0x6c90dc:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c90dc: test dl, dl
        if (R.cL) { pc = 0x6c90ea; continue; } // 6c90de: jl 0x6c90ea
        pc = 0x6c90e0; continue;
      case 0x6c90e0:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6c90e0: cmp dl, 1
        if (!R.cLE) { pc = 0x6c90ea; continue; } // 6c90e3: jg 0x6c90ea
        pc = 0x6c90e5; continue;
      case 0x6c90e5:
        R.eax = (R.add((R.eax >>> 0), 0x514, 32)) | 0; // 6c90e5: add eax, 0x514
        pc = 0x6c90ea; continue;
      case 0x6c90ea:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c90ea: mov cl, byte ptr [esi + 0x10a]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c90f0: mov dl, byte ptr [esi + 0x10d]
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6c90f6: fld dword ptr [esp + 0x28]
        R.st[0] = 10.5 - R.st[0]; // 6c90fa: fsubr qword ptr [0x96d418]
        R.st[0] = R.st[0] * R.f32(((R.esi + 0x75) | 0)); // 6c9100: fmul dword ptr [esi + 0x75]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c9103: movsx edx, dl
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c9106: movsx ecx, cl
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c9109: add edx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6c910b: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c910f: fild dword ptr [esp + 0x14]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c9113: movsx edx, ax
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c9116: faddp st(1)
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6c9118: mov dword ptr [esp + 0x14], edx
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c911c: fstp qword ptr [esp + 0x20]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c9120: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x1c) | 0)); // 6c9124: fdiv dword ptr [esp + 0x1c]
        R.ftol(); // 6c9128: call 0x945640
        R.push((R.eax >>> 0)); // 6c912d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c912e: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c9133: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c9137: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c913a: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f64(((R.esp + 0x20) | 0))); R.fpop(); // 6c913e: fcomp qword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c9142: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c9144: test ah, 1
        if (R.zf) { pc = 0x6c986b; continue; } // 6c9147: je 0x6c986b
        pc = 0x6c914d; continue;
      case 0x6c914d:
        R.sub(R.m.u8(((R.edi + 0x8ea9) | 0) >>> 0), 0x4, 8); // 6c914d: cmp byte ptr [edi + 0x8ea9], 4
        if (!R.cL) { pc = 0x6c986b; continue; } // 6c9154: jge 0x6c986b
        pc = 0x6c915a; continue;
      case 0x6c915a:
        R.push(0x4); // 6c915a: push 4
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x22); // 6c915c: mov byte ptr [esp + 0x17], 0x22
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c9161: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c9166: add esp, 4
        R.sub((R.eax >>> 0), 0x3, 32); // 6c9169: cmp eax, 3
        if (!R.cBE) { pc = 0x6c9a8c; continue; } // 6c916c: ja 0x6c9a8c
        pc = 0x6c9172; continue;
      case 0x6c9172:
        pc = [0x6c932a, 0x6c9339, 0x6c9348, 0x6c9357][R.eax >>> 0]; continue; // 6c9172: jmp dword ptr [eax*4 + 0x6c9ca0]
      case 0x6c9179:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c9179: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c917b: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c9180: cmp ax, 1
        if (!R.zf) { pc = 0x6c91c1; continue; } // 6c9184: jne 0x6c91c1
        pc = 0x6c9186; continue;
      case 0x6c9186:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c9186: mov eax, dword ptr [esp + 0x34]
        R.ecx = ((R.esi >>> 0)) | 0; // 6c918a: mov ecx, esi
        R.push((R.eax >>> 0)); // 6c918c: push eax
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6c918d: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c9192: test al, al
        if (R.zf) { pc = 0x6c9248; continue; } // 6c9194: je 0x6c9248
        pc = 0x6c919a; continue;
      case 0x6c919a:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c919a: mov ecx, dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c919e: mov al, byte ptr [ecx + 0x8eb3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c91a4: test al, al
        if (R.zf) { pc = 0x6c91af; continue; } // 6c91a6: je 0x6c91af
        pc = 0x6c91a8; continue;
      case 0x6c91a8:
        R.eax = (0x5) | 0; // 6c91a8: mov eax, 5
        pc = 0x6c91f2; continue; // 6c91ad: jmp 0x6c91f2
      case 0x6c91af:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x270) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c91af: mov al, byte ptr [esp + 0x270]
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c91b6: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6c91b8: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xe8, 8)) & 0xff) << 0)) | 0; // 6c91ba: and al, 0xe8
        R.eax = (R.add((R.eax >>> 0), 0x1e, 32)) | 0; // 6c91bc: add eax, 0x1e
        pc = 0x6c91f2; continue; // 6c91bf: jmp 0x6c91f2
      case 0x6c91c1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x270) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c91c1: mov al, byte ptr [esp + 0x270]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c91c8: test al, al
        if (R.zf) { pc = 0x6c91dd; continue; } // 6c91ca: je 0x6c91dd
        pc = 0x6c91cc; continue;
      case 0x6c91cc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x105) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c91cc: mov al, byte ptr [esi + 0x105]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c91d2: test al, al
        if (!R.zf) { pc = 0x6c9248; continue; } // 6c91d4: jne 0x6c9248
        pc = 0x6c91d6; continue;
      case 0x6c91d6:
        R.eax = (0x2) | 0; // 6c91d6: mov eax, 2
        pc = 0x6c91f2; continue; // 6c91db: jmp 0x6c91f2
      case 0x6c91dd:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c91dd: mov ax, word ptr [esi + 0x198]
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) & 0x100, 16)) & 0xffff) << 0)) | 0; // 6c91e4: and ax, 0x100
        R.eax = ((R.eax & 0xffff0000) | (((R.neg(((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6c91e8: neg ax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6c91eb: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 6c91ed: and al, 0xfe
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6c91ef: add eax, 4
        pc = 0x6c91f2; continue;
      case 0x6c91f2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c91f2: mov cl, byte ptr [esi + 0x10a]
        R.edx = (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c91f8: movsx edx, byte ptr [esi + 0x10d]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c91ff: movsx ecx, cl
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c9202: add edx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6c9204: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c9208: fild dword ptr [esp + 0x14]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c920c: movsx edx, ax
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x28) | 0)); // 6c920f: fsub dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6c9213: mov dword ptr [esp + 0x14], edx
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c9217: fstp dword ptr [esp + 0x20]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c921b: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x1c) | 0)); // 6c921f: fdiv dword ptr [esp + 0x1c]
        R.ftol(); // 6c9223: call 0x945640
        R.push((R.eax >>> 0)); // 6c9228: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c9229: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c922e: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c9232: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c9235: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x20) | 0))); R.fpop(); // 6c9239: fcomp dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c923d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c923f: test ah, 1
        if (R.zf) { pc = 0x6c986b; continue; } // 6c9242: je 0x6c986b
        pc = 0x6c9248; continue;
      case 0x6c9248:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c9248: mov eax, dword ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0), 0x2, 8); // 6c924c: cmp byte ptr [eax + 0x8ea9], 2
        if (!R.cL) { pc = 0x6c9274; continue; } // 6c9253: jge 0x6c9274
        pc = 0x6c9255; continue;
      case 0x6c9255:
        R.push(0x4); // 6c9255: push 4
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x22); // 6c9257: mov byte ptr [esp + 0x17], 0x22
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c925c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c9261: add esp, 4
        R.sub((R.eax >>> 0), 0x3, 32); // 6c9264: cmp eax, 3
        if (!R.cBE) { pc = 0x6c9b00; continue; } // 6c9267: ja 0x6c9b00
        pc = 0x6c926d; continue;
      case 0x6c926d:
        pc = [0x6c932a, 0x6c9339, 0x6c9348, 0x6c9357][R.eax >>> 0]; continue; // 6c926d: jmp dword ptr [eax*4 + 0x6c9cb0]
      case 0x6c9274:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xc); // 6c9274: mov byte ptr [esp + 0x13], 0xc
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x2e); // 6c9279: mov byte ptr [esp + 0x11], 0x2e
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x2e); // 6c927e: mov byte ptr [esp + 0x12], 0x2e
        pc = 0x6c8ccc; continue; // 6c9283: jmp 0x6c8ccc
      case 0x6c9288:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6c9288: test ebp, ebp
        if (R.zf) { pc = 0x6c92a0; continue; } // 6c928a: je 0x6c92a0
        pc = 0x6c928c; continue;
      case 0x6c928c:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c928c: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c928e: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c9293: cmp ax, 1
        if (!R.zf) { pc = 0x6c92a0; continue; } // 6c9297: jne 0x6c92a0
        pc = 0x6c9299; continue;
      case 0x6c9299:
        R.eax = (0x3) | 0; // 6c9299: mov eax, 3
        pc = 0x6c92b5; continue; // 6c929e: jmp 0x6c92b5
      case 0x6c92a0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c92a0: mov ax, word ptr [esi + 0x198]
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) & 0x100, 16)) & 0xffff) << 0)) | 0; // 6c92a7: and ax, 0x100
        R.eax = ((R.eax & 0xffff0000) | (((R.neg(((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6c92ab: neg ax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6c92ae: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf6, 8)) & 0xff) << 0)) | 0; // 6c92b0: and al, 0xf6
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 6c92b2: add eax, 0x14
        pc = 0x6c92b5; continue;
      case 0x6c92b5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c92b5: mov cl, byte ptr [esi + 0x10a]
        R.edx = (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c92bb: movsx edx, byte ptr [esi + 0x10d]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c92c2: movsx ecx, cl
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c92c5: add edx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6c92c7: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c92cb: fild dword ptr [esp + 0x14]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c92cf: movsx edx, ax
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x28) | 0)); // 6c92d2: fsub dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6c92d6: mov dword ptr [esp + 0x14], edx
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c92da: fstp dword ptr [esp + 0x20]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c92de: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x1c) | 0)); // 6c92e2: fdiv dword ptr [esp + 0x1c]
        R.ftol(); // 6c92e6: call 0x945640
        R.push((R.eax >>> 0)); // 6c92eb: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c92ec: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c92f1: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c92f5: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c92f8: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x20) | 0))); R.fpop(); // 6c92fc: fcomp dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c9300: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c9302: test ah, 1
        if (R.zf) { pc = 0x6c986b; continue; } // 6c9305: je 0x6c986b
        pc = 0x6c930b; continue;
      case 0x6c930b:
        R.push(0x4); // 6c930b: push 4
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x22); // 6c930d: mov byte ptr [esp + 0x17], 0x22
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c9312: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c9317: add esp, 4
        R.sub((R.eax >>> 0), 0x3, 32); // 6c931a: cmp eax, 3
        if (!R.cBE) { pc = 0x6c9b74; continue; } // 6c931d: ja 0x6c9b74
        pc = 0x6c9323; continue;
      case 0x6c9323:
        pc = [0x6c932a, 0x6c9339, 0x6c9348, 0x6c9357][R.eax >>> 0]; continue; // 6c9323: jmp dword ptr [eax*4 + 0x6c9cc0]
      case 0x6c932a:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x2a); // 6c932a: mov byte ptr [esp + 0x11], 0x2a
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x2c); // 6c932f: mov byte ptr [esp + 0x12], 0x2c
        pc = 0x6c8ccc; continue; // 6c9334: jmp 0x6c8ccc
      case 0x6c9339:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x2d); // 6c9339: mov byte ptr [esp + 0x11], 0x2d
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x2c); // 6c933e: mov byte ptr [esp + 0x12], 0x2c
        pc = 0x6c8ccc; continue; // 6c9343: jmp 0x6c8ccc
      case 0x6c9348:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x2b); // 6c9348: mov byte ptr [esp + 0x11], 0x2b
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x2c); // 6c934d: mov byte ptr [esp + 0x12], 0x2c
        pc = 0x6c8ccc; continue; // 6c9352: jmp 0x6c8ccc
      case 0x6c9357:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x2e); // 6c9357: mov byte ptr [esp + 0x11], 0x2e
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x2c); // 6c935c: mov byte ptr [esp + 0x12], 0x2c
        pc = 0x6c8ccc; continue; // 6c9361: jmp 0x6c8ccc
      case 0x6c9366:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6c9366: test ebp, ebp
        if (R.zf) { pc = 0x6c937e; continue; } // 6c9368: je 0x6c937e
        pc = 0x6c936a; continue;
      case 0x6c936a:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c936a: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c936c: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c9371: cmp ax, 1
        if (!R.zf) { pc = 0x6c937e; continue; } // 6c9375: jne 0x6c937e
        pc = 0x6c9377; continue;
      case 0x6c9377:
        R.eax = (0x3) | 0; // 6c9377: mov eax, 3
        pc = 0x6c9393; continue; // 6c937c: jmp 0x6c9393
      case 0x6c937e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c937e: mov ax, word ptr [esi + 0x198]
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) & 0x100, 16)) & 0xffff) << 0)) | 0; // 6c9385: and ax, 0x100
        R.eax = ((R.eax & 0xffff0000) | (((R.neg(((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6c9389: neg ax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6c938c: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xd8, 8)) & 0xff) << 0)) | 0; // 6c938e: and al, 0xd8
        R.eax = (R.add((R.eax >>> 0), 0x3c, 32)) | 0; // 6c9390: add eax, 0x3c
        pc = 0x6c9393; continue;
      case 0x6c9393:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9393: mov cl, byte ptr [esi + 0x10a]
        R.edx = (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c9399: movsx edx, byte ptr [esi + 0x10d]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c93a0: movsx ecx, cl
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c93a3: add edx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6c93a5: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c93a9: fild dword ptr [esp + 0x14]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c93ad: movsx edx, ax
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x28) | 0)); // 6c93b0: fsub dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6c93b4: mov dword ptr [esp + 0x14], edx
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c93b8: fstp dword ptr [esp + 0x20]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c93bc: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x1c) | 0)); // 6c93c0: fdiv dword ptr [esp + 0x1c]
        R.ftol(); // 6c93c4: call 0x945640
        R.push((R.eax >>> 0)); // 6c93c9: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c93ca: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c93cf: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c93d3: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c93d6: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x20) | 0))); R.fpop(); // 6c93da: fcomp dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c93de: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c93e0: test ah, 1
        if (R.zf) { pc = 0x6c986b; continue; } // 6c93e3: je 0x6c986b
        pc = 0x6c93e9; continue;
      case 0x6c93e9:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xc); // 6c93e9: mov byte ptr [esp + 0x13], 0xc
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x32); // 6c93ee: mov byte ptr [esp + 0x11], 0x32
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x32); // 6c93f3: mov byte ptr [esp + 0x12], 0x32
        pc = 0x6c8ccc; continue; // 6c93f8: jmp 0x6c8ccc
      case 0x6c93fd:
        R.push((R.eax >>> 0)); // 6c93fd: push eax
        R.push(0xa15954); // 6c93fe: push 0xa15954
        R.push(0xde1f64); // 6c9403: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6c9408: call 0x944c9f
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 6c940d: lea eax, [esp + 0x58]
        R.ecx = (((R.esp + 0x158) | 0)) | 0; // 6c9411: lea ecx, [esp + 0x158]
        R.push((R.eax >>> 0)); // 6c9418: push eax
        R.push((R.ecx >>> 0)); // 6c9419: push ecx
        R.push(0x0); // 6c941a: push 0
        R.push(0x0); // 6c941c: push 0
        R.push(0xa15884); // 6c941e: push 0xa15884
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 6c9423: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6c9428: add esp, 0x20
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 6c942b: lea edx, [esp + 0x4c]
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 6c942f: lea eax, [esp + 0x14c]
        R.push(0x2eff); // 6c9436: push 0x2eff
        R.push((R.edx >>> 0)); // 6c943b: push edx
        R.push((R.eax >>> 0)); // 6c943c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6c943d: call 0x90d130
        R.push((R.eax >>> 0)); // 6c9442: push eax
        R.push(0x9870e8); // 6c9443: push 0x9870e8
        R.push(0xae24d0); // 6c9448: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6c944d: call 0x944c9f
        R.push(0x0); // 6c9452: push 0
        R.push(0xae24d0); // 6c9454: push 0xae24d0
        R.push(0x9870e0); // 6c9459: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6c945e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c9463: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6c9466: mov dword ptr [0xb67a34], 0
        pc = 0x6c9873; continue; // 6c9470: jmp 0x6c9873
      case 0x6c9475:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c9475: test al, al
        if (!R.zf) { pc = 0x6c9481; continue; } // 6c9477: jne 0x6c9481
        pc = 0x6c9479; continue;
      case 0x6c9479:
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6c9479: cmp byte ptr [ecx], bl
        if (R.cLE) { pc = 0x6c9481; continue; } // 6c947b: jle 0x6c9481
        pc = 0x6c947d; continue;
      case 0x6c947d:
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x1b) | 0) >>> 0), 1, 8)); // 6c947d: inc byte ptr [esp + 0x1b]
        pc = 0x6c9481; continue;
      case 0x6c9481:
        R.ecx = (R.add((R.ecx >>> 0), 0x1be, 32)) | 0; // 6c9481: add ecx, 0x1be
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6c9487: dec edi
        if (!R.zf) { pc = 0x6c8d3f; continue; } // 6c9488: jne 0x6c8d3f
        pc = 0x6c948e; continue;
      case 0x6c948e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c948e: mov dl, byte ptr [esp + 0x1b]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x1); // 6c9492: mov byte ptr [esp + 0x1b], 1
        R.m.w8(((R.esp + 0x32) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c9497: mov byte ptr [esp + 0x32], dl
        pc = 0x6c949b; continue;
      case 0x6c949b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x33) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c949b: mov al, byte ptr [esp + 0x33]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c949f: test al, al
        if (R.zf) { pc = 0x6c94b2; continue; } // 6c94a1: je 0x6c94b2
        pc = 0x6c94a3; continue;
      case 0x6c94a3:
        R.eax = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 6c94a3: mov eax, dword ptr [esp + 0x26c]
        R.m.w8(((R.eax) | 0) >>> 0, 0x1); // 6c94aa: mov byte ptr [eax], 1
        pc = 0x6c955d; continue; // 6c94ad: jmp 0x6c955d
      case 0x6c94b2:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c94b2: mov ecx, esi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6c94b4: call 0x714d30
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c94b9: mov cl, byte ptr [esi + 0x103]
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c94bf: mov edi, dword ptr [esp + 0x2c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c94c3: test al, al
        if (!R.zf) { pc = 0x6c94e1; continue; } // 6c94c5: jne 0x6c94e1
        pc = 0x6c94c7; continue;
      case 0x6c94c7:
        R.eax = (R.m.u32(((R.edi + 0xf58e) | 0) >>> 0)) | 0; // 6c94c7: mov eax, dword ptr [edi + 0xf58e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c94cd: test eax, eax
        if (R.zf) { pc = 0x6c94d9; continue; } // 6c94cf: je 0x6c94d9
        pc = 0x6c94d1; continue;
      case 0x6c94d1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c94d1: mov al, byte ptr [eax + 0x103]
        pc = 0x6c94db; continue; // 6c94d7: jmp 0x6c94db
      case 0x6c94d9:
        R.eax = ((R.eax & 0xffffff00) | (((0xc) & 0xff) << 0)) | 0; // 6c94d9: mov al, 0xc
        pc = 0x6c94db; continue;
      case 0x6c94db:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6c94db: cmp cl, al
        if (R.cLE) { pc = 0x6c94f9; continue; } // 6c94dd: jle 0x6c94f9
        pc = 0x6c94df; continue;
      case 0x6c94df:
        pc = 0x6c9507; continue; // 6c94df: jmp 0x6c9507
      case 0x6c94e1:
        R.eax = (R.m.u32(((R.edi + 0xf592) | 0) >>> 0)) | 0; // 6c94e1: mov eax, dword ptr [edi + 0xf592]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c94e7: test eax, eax
        if (R.zf) { pc = 0x6c94f3; continue; } // 6c94e9: je 0x6c94f3
        pc = 0x6c94eb; continue;
      case 0x6c94eb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c94eb: mov al, byte ptr [eax + 0x103]
        pc = 0x6c94f5; continue; // 6c94f1: jmp 0x6c94f5
      case 0x6c94f3:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 6c94f3: or al, 0xff
        pc = 0x6c94f5; continue;
      case 0x6c94f5:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6c94f5: cmp cl, al
        if (R.cL) { pc = 0x6c9507; continue; } // 6c94f7: jl 0x6c9507
        pc = 0x6c94f9; continue;
      case 0x6c94f9:
        R.push(0xa); // 6c94f9: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c94fb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c9500: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c9503: test eax, eax
        if (R.zf) { pc = 0x6c9535; continue; } // 6c9505: je 0x6c9535
        pc = 0x6c9507; continue;
      case 0x6c9507:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9507: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c950a: test al, al
        if (R.cL) { pc = 0x6c955d; continue; } // 6c950c: jl 0x6c955d
        pc = 0x6c950e; continue;
      case 0x6c950e:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c950e: cmp al, 0xa
        if (!R.cLE) { pc = 0x6c955d; continue; } // 6c9510: jg 0x6c955d
        pc = 0x6c9512; continue;
      case 0x6c9512:
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c9512: movsx ecx, byte ptr [esi + 0x27]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c9516: movsx edx, al
        R.eax = (R.m.u32(((R.edi + R.ecx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6c9519: mov eax, dword ptr [edi + ecx*4 + 0x8ebc]
        R.sub(R.m.u16(((R.eax + R.edx * 2) | 0) >>> 0), 0x1, 16); // 6c9520: cmp word ptr [eax + edx*2], 1
        if (!R.zf) { pc = 0x6c955d; continue; } // 6c9525: jne 0x6c955d
        pc = 0x6c9527; continue;
      case 0x6c9527:
        R.push(0x2); // 6c9527: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c9529: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c952e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c9531: test eax, eax
        if (!R.zf) { pc = 0x6c955d; continue; } // 6c9533: jne 0x6c955d
        pc = 0x6c9535; continue;
      case 0x6c9535:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9535: mov al, byte ptr [esp + 0x32]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c9539: test al, al
        if (!R.zf) { pc = 0x6c955d; continue; } // 6c953b: jne 0x6c955d
        pc = 0x6c953d; continue;
      case 0x6c953d:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c953d: mov ecx, esi
        R.call(0x70df20, { n: 0, thisEcx: true, calleeClean: false }); // 6c953f: call 0x70df20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c9544: test al, al
        if (R.zf) { pc = 0x6c9553; continue; } // 6c9546: je 0x6c9553
        pc = 0x6c9548; continue;
      case 0x6c9548:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c9548: mov ecx, esi
        R.call(0x70def0, { n: 0, thisEcx: true, calleeClean: false }); // 6c954a: call 0x70def0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c954f: test al, al
        if (!R.zf) { pc = 0x6c955d; continue; } // 6c9551: jne 0x6c955d
        pc = 0x6c9553; continue;
      case 0x6c9553:
        R.ecx = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 6c9553: mov ecx, dword ptr [esp + 0x26c]
        R.m.w8(((R.ecx) | 0) >>> 0, 0x1); // 6c955a: mov byte ptr [ecx], 1
        pc = 0x6c955d; continue;
      case 0x6c955d:
        R.push((R.ebp >>> 0)); // 6c955d: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 6c955e: mov ecx, esi
        R.call(0x7165b0, { n: 1, thisEcx: true, calleeClean: true }); // 6c9560: call 0x7165b0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c9565: movsx edx, al
        R.push((R.edx >>> 0)); // 6c9568: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c9569: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c956e: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 6c9571: mov edi, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6c9573: test ebp, ebp
        if (R.zf) { pc = 0x6c9613; continue; } // 6c9575: je 0x6c9613
        pc = 0x6c957b; continue;
      case 0x6c957b:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c957b: mov ecx, ebp
        R.call(0x70df40, { n: 0, thisEcx: true, calleeClean: false }); // 6c957d: call 0x70df40
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c9582: test al, al
        if (!R.zf) { pc = 0x6c9613; continue; } // 6c9584: jne 0x6c9613
        pc = 0x6c958a; continue;
      case 0x6c958a:
        R.eax = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 6c958a: mov eax, dword ptr [esp + 0x26c]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 6c9591: cmp byte ptr [eax], 0
        if (!R.zf) { pc = 0x6c9613; continue; } // 6c9594: jne 0x6c9613
        pc = 0x6c9596; continue;
      case 0x6c9596:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9596: mov al, byte ptr [esi + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c9599: test al, al
        if (!R.zf) { pc = 0x6c9613; continue; } // 6c959b: jne 0x6c9613
        pc = 0x6c959d; continue;
      case 0x6c959d:
        R.fpush(R.f32(((R.esi + 0x75) | 0))); // 6c959d: fld dword ptr [esi + 0x75]
        R.ftol(); // 6c95a0: call 0x945640
        R.push((R.eax >>> 0)); // 6c95a5: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c95a6: call 0x90cfc0
        R.push(0xc); // 6c95ab: push 0xc
        R.ebx = ((R.eax >>> 0)) | 0; // 6c95ad: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c95af: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c95b4: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6c95b7: cmp ebx, eax
        if (R.cLE) { pc = 0x6c9613; continue; } // 6c95b9: jle 0x6c9613
        pc = 0x6c95bb; continue;
      case 0x6c95bb:
        R.push(0x3e8); // 6c95bb: push 0x3e8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c95c0: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.ebp + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c95c5: movsx ecx, word ptr [ebp + 0x35]
        R.eax = (R.add((R.eax >>> 0), 0x1d4c, 32)) | 0; // 6c95c9: add eax, 0x1d4c
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c95ce: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c95d1: cmp ecx, eax
        if (!R.cLE) { pc = 0x6c95f8; continue; } // 6c95d3: jg 0x6c95f8
        pc = 0x6c95d5; continue;
      case 0x6c95d5:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6c95d5: mov edx, dword ptr [esi + 0x69]
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6c95d8: mov eax, dword ptr [ebp + 0x69]
        R.push(0x0); // 6c95db: push 0
        R.push((R.edx >>> 0)); // 6c95dd: push edx
        R.push((R.eax >>> 0)); // 6c95de: push eax
        R.call(0x5407e0, { n: 0, thisEcx: false, calleeClean: false }); // 6c95df: call 0x5407e0
        R.push(0x2710); // 6c95e4: push 0x2710
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c95e9: movsx ebx, ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c95ec: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6c95f1: add esp, 0x10
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6c95f4: cmp ebx, eax
        if (R.cLE) { pc = 0x6c9613; continue; } // 6c95f6: jle 0x6c9613
        pc = 0x6c95f8; continue;
      case 0x6c95f8:
        R.push(0xa); // 6c95f8: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c95fa: call 0x90cfc0
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6c95ff: add edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9601: mov al, byte ptr [esi + 0x106]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c9607: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c960a: test al, al
        if (R.zf) { pc = 0x6c9613; continue; } // 6c960c: je 0x6c9613
        pc = 0x6c960e; continue;
      case 0x6c960e:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0xff); // 6c960e: mov byte ptr [esp + 0x12], 0xff
        pc = 0x6c9613; continue;
      case 0x6c9613:
        R.sub(R.m.u8(((R.esp + 0x258) | 0) >>> 0), 0x15, 8); // 6c9613: cmp byte ptr [esp + 0x258], 0x15
        if (!R.zf) { pc = 0x6c9667; continue; } // 6c961b: jne 0x6c9667
        pc = 0x6c961d; continue;
      case 0x6c961d:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c961d: mov ecx, dword ptr [esp + 0x34]
        R.push((R.ecx >>> 0)); // 6c9621: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6c9622: mov ecx, esi
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6c9624: call 0x6f5b20
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c9629: movsx ecx, al
        R.eax = ((R.ecx >>> 0)) | 0; // 6c962c: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 6c962e: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c9631: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c9633: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c9636: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6c9639: mov eax, dword ptr [esi + 0x69]
        R.eax = (((R.m.u8(((R.eax + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c963c: movsx eax, byte ptr [eax + 0x5c]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6c9640: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 6c9643: lea eax, [eax + ecx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 6c9646: shl eax, 3
        R.ecx = (((R.eax + R.edx * 4 + 0xfa) | 0)) | 0; // 6c9649: lea ecx, [eax + edx*4 + 0xfa]
        R.push((R.ecx >>> 0)); // 6c9650: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c9651: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c9656: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c9659: test eax, eax
        if (!R.zf) { pc = 0x6c9667; continue; } // 6c965b: jne 0x6c9667
        pc = 0x6c965d; continue;
      case 0x6c965d:
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, 0x25); // 6c965d: mov byte ptr [esp + 0x1a], 0x25
        pc = 0x6c978d; continue; // 6c9662: jmp 0x6c978d
      case 0x6c9667:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c9667: mov edx, dword ptr [esp + 0x34]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c966b: mov bl, byte ptr [esi + 0x106]
        R.push((R.edx >>> 0)); // 6c9671: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6c9672: mov ecx, esi
        R.edi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c9674: movsx edi, di
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6c9677: call 0x6f5b20
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c967c: movsx eax, al
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c967f: movsx ecx, bl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6c9682: imul eax, ecx
        R.ecx = (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c9685: movsx ecx, byte ptr [esi + 0x24]
        R.edx = (((R.eax * 8) | 0)) | 0; // 6c9689: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c9690: sub edx, eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c9692: movsx eax, bl
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 6c9695: add eax, 5
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6c9698: imul eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 6c969b: mov ecx, dword ptr [esp + 0x26c]
        R.edx = (((R.eax + R.edx * 2) | 0)) | 0; // 6c96a2: lea edx, [eax + edx*2]
        R.ecx = (((R.m.u8(((R.ecx) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c96a5: movsx ecx, byte ptr [ecx]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c96a8: movsx eax, bl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6c96ab: imul eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c96ae: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 6c96b1: lea eax, [edx + eax*4]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6c96b4: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 8 + 0x14) | 0)) | 0; // 6c96b7: lea edx, [eax + ecx*8 + 0x14]
        R.push((R.edx >>> 0)); // 6c96bb: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c96bc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c96c1: add esp, 4
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6c96c4: cmp edi, eax
        if (R.cLE) { pc = 0x6c96d5; continue; } // 6c96c6: jle 0x6c96d5
        pc = 0x6c96c8; continue;
      case 0x6c96c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c96c8: mov al, byte ptr [esp + 0x11]
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c96cc: mov byte ptr [esp + 0x1a], al
        pc = 0x6c978d; continue; // 6c96d0: jmp 0x6c978d
      case 0x6c96d5:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0xff, 8); // 6c96d5: cmp byte ptr [esp + 0x12], 0xff
        if (R.cLE) { pc = 0x6c9740; continue; } // 6c96da: jle 0x6c9740
        pc = 0x6c96dc; continue;
      case 0x6c96dc:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c96dc: mov ecx, dword ptr [esp + 0x34]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c96e0: mov bl, byte ptr [esi + 0x106]
        R.push((R.ecx >>> 0)); // 6c96e6: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6c96e7: mov ecx, esi
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6c96e9: call 0x6f5b20
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6c96ee: mov ecx, dword ptr [esi + 0x69]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c96f1: movsx edx, al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c96f4: movsx eax, bl
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 6c96f7: add eax, 0xa
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6c96fa: imul edx, eax
        R.eax = (((R.m.u8(((R.ecx + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c96fd: movsx eax, byte ptr [ecx + 0x5c]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c9701: movsx ecx, bl
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 6c9704: add eax, 0x64
        R.edx = (R.add((R.edx >>> 0), 0xa, 32)) | 0; // 6c9707: add edx, 0xa
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6c970a: imul eax, ecx
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(500); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6c970d: imul edx, edx, 0x1f4
        R.ecx = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 6c9713: mov ecx, dword ptr [esp + 0x26c]
        R.ecx = (((R.m.u8(((R.ecx) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c971a: movsx ecx, byte ptr [ecx]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6c971d: imul eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c9720: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 6c9723: shl eax, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c9726: add edx, eax
        R.push((R.edx >>> 0)); // 6c9728: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c9729: call 0x90cfc0
        R.ecx = ((R.edi >>> 0)) | 0; // 6c972e: mov ecx, edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c9730: add esp, 4
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6c9733: imul ecx, edi
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c9736: cmp ecx, eax
        if (R.cLE) { pc = 0x6c9740; continue; } // 6c9738: jle 0x6c9740
        pc = 0x6c973a; continue;
      case 0x6c973a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c973a: mov dl, byte ptr [esp + 0x12]
        pc = 0x6c9789; continue; // 6c973e: jmp 0x6c9789
      case 0x6c9740:
        R.eax = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 6c9740: mov eax, dword ptr [esp + 0x26c]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 6c9747: cmp byte ptr [eax], 0
        if (R.zf) { pc = 0x6c9785; continue; } // 6c974a: je 0x6c9785
        pc = 0x6c974c; continue;
      case 0x6c974c:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c974c: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c974e: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c9753: cmp ax, 1
        if (R.zf) { pc = 0x6c9785; continue; } // 6c9757: je 0x6c9785
        pc = 0x6c9759; continue;
      case 0x6c9759:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6c9759: fld dword ptr [esp + 0x28]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6c975d: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c9763: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c9765: test ah, 1
        if (!R.zf) { pc = 0x6c9785; continue; } // 6c9768: jne 0x6c9785
        pc = 0x6c976a; continue;
      case 0x6c976a:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c976a: mov ecx, dword ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0x4, 8); // 6c976e: cmp byte ptr [ecx + 0x8ea9], 4
        if (R.zf) { pc = 0x6c9785; continue; } // 6c9775: je 0x6c9785
        pc = 0x6c9777; continue;
      case 0x6c9777:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9777: mov al, byte ptr [esi + 0x106]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c977d: test al, al
        if (!R.zf) { pc = 0x6c986b; continue; } // 6c977f: jne 0x6c986b
        pc = 0x6c9785; continue;
      case 0x6c9785:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9785: mov dl, byte ptr [esp + 0x13]
        pc = 0x6c9789; continue;
      case 0x6c9789:
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c9789: mov byte ptr [esp + 0x1a], dl
        pc = 0x6c978d; continue;
      case 0x6c978d:
        R.eax = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 6c978d: mov eax, dword ptr [esp + 0x260]
        R.ecx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 6c9794: mov ecx, dword ptr [esp + 0x25c]
        R.push((R.eax >>> 0)); // 6c979b: push eax
        R.edx = (((R.esp + 0x1e) | 0)) | 0; // 6c979c: lea edx, [esp + 0x1e]
        R.push((R.ecx >>> 0)); // 6c97a0: push ecx
        R.push((R.edx >>> 0)); // 6c97a1: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6c97a2: mov ecx, esi
        R.call(0x70d690, { n: 3, thisEcx: true, calleeClean: true }); // 6c97a4: call 0x70d690
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c97a9: movsx eax, ax
        R.push((R.eax >>> 0)); // 6c97ac: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c97ad: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 6c97b2: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x25c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c97b4: mov al, byte ptr [esp + 0x25c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c97bb: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x11, 8); // 6c97be: cmp al, 0x11
        if (!R.zf) { pc = 0x6c97ed; continue; } // 6c97c0: jne 0x6c97ed
        pc = 0x6c97c2; continue;
      case 0x6c97c2:
        R.sub(R.m.u8(((R.esp + 0x1a) | 0) >>> 0), 0x29, 8); // 6c97c2: cmp byte ptr [esp + 0x1a], 0x29
        if (R.zf) { pc = 0x6c9807; continue; } // 6c97c7: je 0x6c9807
        pc = 0x6c97c9; continue;
      case 0x6c97c9:
        R.ecx = (((R.m.u8(((R.esi + 0x104) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c97c9: movsx ecx, byte ptr [esi + 0x104]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6c97d0: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c97d4: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.f32(((R.esi + 0x71) | 0)); // 6c97d8: fmul dword ptr [esi + 0x71]
        R.ftol(); // 6c97db: call 0x945640
        R.push((R.eax >>> 0)); // 6c97e0: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c97e1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c97e6: add esp, 4
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6c97e9: add edi, eax
        pc = 0x6c9807; continue; // 6c97eb: jmp 0x6c9807
      case 0x6c97ed:
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 6c97ed: cmp al, 0x12
        if (!R.zf) { pc = 0x6c9807; continue; } // 6c97ef: jne 0x6c9807
        pc = 0x6c97f1; continue;
      case 0x6c97f1:
        R.sub(R.m.u8(((R.esp + 0x1a) | 0) >>> 0), 0x29, 8); // 6c97f1: cmp byte ptr [esp + 0x1a], 0x29
        if (R.zf) { pc = 0x6c9807; continue; } // 6c97f6: je 0x6c9807
        pc = 0x6c97f8; continue;
      case 0x6c97f8:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esi + 0x104) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6c97f8: movsx ax, byte ptr [esi + 0x104]
        R.edx = ((R.eax >>> 0)) | 0; // 6c9800: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6c9802: imul edx, eax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6c9805: add edi, edx
        pc = 0x6c9807; continue;
      case 0x6c9807:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 6c9807: test di, di
        if (!R.cLE) { pc = 0x6c983c; continue; } // 6c980a: jg 0x6c983c
        pc = 0x6c980c; continue;
      case 0x6c980c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c980c: mov al, byte ptr [esi + 0x27]
        R.ecx = ((R.esi >>> 0)) | 0; // 6c980f: mov ecx, esi
        R.push((R.eax >>> 0)); // 6c9811: push eax
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6c9812: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c9817: test al, al
        if (!R.zf) { pc = 0x6c983c; continue; } // 6c9819: jne 0x6c983c
        pc = 0x6c981b; continue;
      case 0x6c981b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c981b: mov al, byte ptr [esi + 0x106]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c9821: test al, al
        if (!R.zf) { pc = 0x6c986b; continue; } // 6c9823: jne 0x6c986b
        pc = 0x6c9825; continue;
      case 0x6c9825:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9825: mov bl, byte ptr [esi + 0x10d]
        R.push(0x64); // 6c982b: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c982d: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c9832: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c9835: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c9838: cmp ecx, eax
        if (R.cLE) { pc = 0x6c986b; continue; } // 6c983a: jle 0x6c986b
        pc = 0x6c983c; continue;
      case 0x6c983c:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6c983c: mov eax, dword ptr [esp + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c9840: test eax, eax
        if (R.zf) { pc = 0x6c9850; continue; } // 6c9842: je 0x6c9850
        pc = 0x6c9844; continue;
      case 0x6c9844:
        R.edx = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 6c9844: mov edx, dword ptr [esp + 0x264]
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.edx) | 0) >>> 0), 16); // 6c984b: cmp di, word ptr [edx]
        if (R.cLE) { pc = 0x6c986b; continue; } // 6c984e: jle 0x6c986b
        pc = 0x6c9850; continue;
      case 0x6c9850:
        R.eax = (R.m.u32(((R.esp + 0x268) | 0) >>> 0)) | 0; // 6c9850: mov eax, dword ptr [esp + 0x268]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9857: mov cl, byte ptr [esp + 0x1a]
        R.edx = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 6c985b: mov edx, dword ptr [esp + 0x264]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 6c9862: mov dword ptr [esp + 0x38], esi
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c9866: mov byte ptr [eax], cl
        R.m.w16(((R.edx) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6c9868: mov word ptr [edx], di
        pc = 0x6c986b; continue;
      case 0x6c986b:
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6c986b: mov edi, dword ptr [esp + 0x3c]
        R.ebx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6c986f: mov ebx, dword ptr [esp + 0x40]
        pc = 0x6c9873; continue;
      case 0x6c9873:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6c9873: mov eax, dword ptr [esp + 0x44]
        R.ecx = (((R.m.u8(((R.edi + R.ebx + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c9877: movsx ecx, byte ptr [edi + ebx + 0x58]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6c987c: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6c987d: cmp eax, ecx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 6c987f: mov dword ptr [esp + 0x44], eax
        if (R.cL) { pc = 0x6c893a; continue; } // 6c9883: jl 0x6c893a
        pc = 0x6c9889; continue;
      case 0x6c9889:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6c9889: mov eax, dword ptr [esp + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c988d: test eax, eax
        if (R.zf) { pc = 0x6c98ab; continue; } // 6c988f: je 0x6c98ab
        pc = 0x6c9891; continue;
      case 0x6c9891:
        R.eax = (R.m.u32(((R.esp + 0x268) | 0) >>> 0)) | 0; // 6c9891: mov eax, dword ptr [esp + 0x268]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.eax) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6c9898: movsx cx, byte ptr [eax]
        R.push((R.ecx >>> 0)); // 6c989c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6c989d: mov ecx, dword ptr [esp + 0x3c]
        R.push(0xbf800000); // 6c98a1: push 0xbf800000
        R.call(0x6f56c0, { n: 2, thisEcx: true, calleeClean: true }); // 6c98a6: call 0x6f56c0
        pc = 0x6c98ab; continue;
      case 0x6c98ab:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6c98ab: mov eax, dword ptr [esp + 0x38]
        R.edi = (R.pop()) | 0; // 6c98af: pop edi
        R.esi = (R.pop()) | 0; // 6c98b0: pop esi
        R.ebp = (R.pop()) | 0; // 6c98b1: pop ebp
        R.ebx = (R.pop()) | 0; // 6c98b2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x23c, 32)) | 0; // 6c98b3: add esp, 0x23c
        return R.ret(9); // 6c98b9: ret 0x24
      case 0x6c98bc:
        R.edx = (((R.esp + 0x14c) | 0)) | 0; // 6c98bc: lea edx, [esp + 0x14c]
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 6c98c3: lea eax, [esp + 0x4c]
        R.push((R.edx >>> 0)); // 6c98c7: push edx
        R.push((R.eax >>> 0)); // 6c98c8: push eax
        R.push(0x0); // 6c98c9: push 0
        R.push(0x0); // 6c98cb: push 0
        R.push(0xa15884); // 6c98cd: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6c98d2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6c98d7: add esp, 0x14
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 6c98da: lea ecx, [esp + 0x14c]
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 6c98e1: lea edx, [esp + 0x4c]
        R.push(0x2d9a); // 6c98e5: push 0x2d9a
        R.push((R.ecx >>> 0)); // 6c98ea: push ecx
        R.push((R.edx >>> 0)); // 6c98eb: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6c98ec: call 0x90d130
        R.push((R.eax >>> 0)); // 6c98f1: push eax
        R.push(0x9870e8); // 6c98f2: push 0x9870e8
        R.push(0xae24d0); // 6c98f7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6c98fc: call 0x944c9f
        R.push(0x0); // 6c9901: push 0
        R.push(0xae24d0); // 6c9903: push 0xae24d0
        R.push(0x9870e0); // 6c9908: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6c990d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c9912: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6c9915: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6c991f: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6c9924: call 0x5a8f60
        R.push(0xffffffff); // 6c9929: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6c992b: call 0x945934
        pc = 0x6c9930; continue;
      case 0x6c9930:
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 6c9930: lea eax, [esp + 0x14c]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 6c9937: lea ecx, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 6c993b: push eax
        R.push((R.ecx >>> 0)); // 6c993c: push ecx
        R.push(0x0); // 6c993d: push 0
        R.push(0x0); // 6c993f: push 0
        R.push(0xa15884); // 6c9941: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6c9946: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6c994b: add esp, 0x14
        R.edx = (((R.esp + 0x14c) | 0)) | 0; // 6c994e: lea edx, [esp + 0x14c]
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 6c9955: lea eax, [esp + 0x4c]
        R.push(0x2f8a); // 6c9959: push 0x2f8a
        R.push((R.edx >>> 0)); // 6c995e: push edx
        R.push((R.eax >>> 0)); // 6c995f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6c9960: call 0x90d130
        R.push((R.eax >>> 0)); // 6c9965: push eax
        R.push(0x9870e8); // 6c9966: push 0x9870e8
        R.push(0xae24d0); // 6c996b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6c9970: call 0x944c9f
        R.push(0x0); // 6c9975: push 0
        R.push(0xae24d0); // 6c9977: push 0xae24d0
        R.push(0x9870e0); // 6c997c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6c9981: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c9986: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6c9989: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6c9993: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6c9998: call 0x5a8f60
        R.push(0xffffffff); // 6c999d: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6c999f: call 0x945934
        pc = 0x6c99a4; continue;
      case 0x6c99a4:
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 6c99a4: lea ecx, [esp + 0x14c]
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 6c99ab: lea edx, [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 6c99af: push ecx
        R.push((R.edx >>> 0)); // 6c99b0: push edx
        R.push(0x0); // 6c99b1: push 0
        R.push(0x0); // 6c99b3: push 0
        R.push(0xa15884); // 6c99b5: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6c99ba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6c99bf: add esp, 0x14
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 6c99c2: lea eax, [esp + 0x14c]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 6c99c9: lea ecx, [esp + 0x4c]
        R.push(0x2f8a); // 6c99cd: push 0x2f8a
        R.push((R.eax >>> 0)); // 6c99d2: push eax
        R.push((R.ecx >>> 0)); // 6c99d3: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6c99d4: call 0x90d130
        R.push((R.eax >>> 0)); // 6c99d9: push eax
        R.push(0x9870e8); // 6c99da: push 0x9870e8
        R.push(0xae24d0); // 6c99df: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6c99e4: call 0x944c9f
        R.push(0x0); // 6c99e9: push 0
        R.push(0xae24d0); // 6c99eb: push 0xae24d0
        R.push(0x9870e0); // 6c99f0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6c99f5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c99fa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6c99fd: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6c9a07: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6c9a0c: call 0x5a8f60
        R.push(0xffffffff); // 6c9a11: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6c9a13: call 0x945934
        pc = 0x6c9a18; continue;
      case 0x6c9a18:
        R.edx = (((R.esp + 0x14c) | 0)) | 0; // 6c9a18: lea edx, [esp + 0x14c]
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 6c9a1f: lea eax, [esp + 0x4c]
        R.push((R.edx >>> 0)); // 6c9a23: push edx
        R.push((R.eax >>> 0)); // 6c9a24: push eax
        R.push(0x0); // 6c9a25: push 0
        R.push(0x0); // 6c9a27: push 0
        R.push(0xa15884); // 6c9a29: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6c9a2e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6c9a33: add esp, 0x14
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 6c9a36: lea ecx, [esp + 0x14c]
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 6c9a3d: lea edx, [esp + 0x4c]
        R.push(0x2f8a); // 6c9a41: push 0x2f8a
        R.push((R.ecx >>> 0)); // 6c9a46: push ecx
        R.push((R.edx >>> 0)); // 6c9a47: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6c9a48: call 0x90d130
        R.push((R.eax >>> 0)); // 6c9a4d: push eax
        R.push(0x9870e8); // 6c9a4e: push 0x9870e8
        R.push(0xae24d0); // 6c9a53: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6c9a58: call 0x944c9f
        R.push(0x0); // 6c9a5d: push 0
        R.push(0xae24d0); // 6c9a5f: push 0xae24d0
        R.push(0x9870e0); // 6c9a64: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6c9a69: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c9a6e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6c9a71: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6c9a7b: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6c9a80: call 0x5a8f60
        R.push(0xffffffff); // 6c9a85: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6c9a87: call 0x945934
        pc = 0x6c9a8c; continue;
      case 0x6c9a8c:
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 6c9a8c: lea eax, [esp + 0x14c]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 6c9a93: lea ecx, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 6c9a97: push eax
        R.push((R.ecx >>> 0)); // 6c9a98: push ecx
        R.push(0x0); // 6c9a99: push 0
        R.push(0x0); // 6c9a9b: push 0
        R.push(0xa15884); // 6c9a9d: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6c9aa2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6c9aa7: add esp, 0x14
        R.edx = (((R.esp + 0x14c) | 0)) | 0; // 6c9aaa: lea edx, [esp + 0x14c]
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 6c9ab1: lea eax, [esp + 0x4c]
        R.push(0x2f8a); // 6c9ab5: push 0x2f8a
        R.push((R.edx >>> 0)); // 6c9aba: push edx
        R.push((R.eax >>> 0)); // 6c9abb: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6c9abc: call 0x90d130
        R.push((R.eax >>> 0)); // 6c9ac1: push eax
        R.push(0x9870e8); // 6c9ac2: push 0x9870e8
        R.push(0xae24d0); // 6c9ac7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6c9acc: call 0x944c9f
        R.push(0x0); // 6c9ad1: push 0
        R.push(0xae24d0); // 6c9ad3: push 0xae24d0
        R.push(0x9870e0); // 6c9ad8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6c9add: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c9ae2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6c9ae5: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6c9aef: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6c9af4: call 0x5a8f60
        R.push(0xffffffff); // 6c9af9: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6c9afb: call 0x945934
        pc = 0x6c9b00; continue;
      case 0x6c9b00:
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 6c9b00: lea ecx, [esp + 0x14c]
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 6c9b07: lea edx, [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 6c9b0b: push ecx
        R.push((R.edx >>> 0)); // 6c9b0c: push edx
        R.push(0x0); // 6c9b0d: push 0
        R.push(0x0); // 6c9b0f: push 0
        R.push(0xa15884); // 6c9b11: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6c9b16: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6c9b1b: add esp, 0x14
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 6c9b1e: lea eax, [esp + 0x14c]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 6c9b25: lea ecx, [esp + 0x4c]
        R.push(0x2f8a); // 6c9b29: push 0x2f8a
        R.push((R.eax >>> 0)); // 6c9b2e: push eax
        R.push((R.ecx >>> 0)); // 6c9b2f: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6c9b30: call 0x90d130
        R.push((R.eax >>> 0)); // 6c9b35: push eax
        R.push(0x9870e8); // 6c9b36: push 0x9870e8
        R.push(0xae24d0); // 6c9b3b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6c9b40: call 0x944c9f
        R.push(0x0); // 6c9b45: push 0
        R.push(0xae24d0); // 6c9b47: push 0xae24d0
        R.push(0x9870e0); // 6c9b4c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6c9b51: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c9b56: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6c9b59: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6c9b63: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6c9b68: call 0x5a8f60
        R.push(0xffffffff); // 6c9b6d: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6c9b6f: call 0x945934
        pc = 0x6c9b74; continue;
      case 0x6c9b74:
        R.edx = (((R.esp + 0x14c) | 0)) | 0; // 6c9b74: lea edx, [esp + 0x14c]
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 6c9b7b: lea eax, [esp + 0x4c]
        R.push((R.edx >>> 0)); // 6c9b7f: push edx
        R.push((R.eax >>> 0)); // 6c9b80: push eax
        R.push(0x0); // 6c9b81: push 0
        R.push(0x0); // 6c9b83: push 0
        R.push(0xa15884); // 6c9b85: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6c9b8a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6c9b8f: add esp, 0x14
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 6c9b92: lea ecx, [esp + 0x14c]
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 6c9b99: lea edx, [esp + 0x4c]
        R.push(0x2f8a); // 6c9b9d: push 0x2f8a
        R.push((R.ecx >>> 0)); // 6c9ba2: push ecx
        R.push((R.edx >>> 0)); // 6c9ba3: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6c9ba4: call 0x90d130
        R.push((R.eax >>> 0)); // 6c9ba9: push eax
        R.push(0x9870e8); // 6c9baa: push 0x9870e8
        R.push(0xae24d0); // 6c9baf: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6c9bb4: call 0x944c9f
        R.push(0x0); // 6c9bb9: push 0
        R.push(0xae24d0); // 6c9bbb: push 0xae24d0
        R.push(0x9870e0); // 6c9bc0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6c9bc5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c9bca: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6c9bcd: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6c9bd7: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6c9bdc: call 0x5a8f60
        R.push(0xffffffff); // 6c9be1: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6c9be3: call 0x945934
      default: throw new Error(`f_6c87e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
