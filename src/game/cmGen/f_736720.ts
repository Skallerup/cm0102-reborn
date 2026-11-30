// 0x736720 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 54cdb0=2tc, 7c1950=1c, 7c1e30=4tcf
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_736b8c_1u = [0x0, 0x1, 0x1, 0x2, 0x3, 0xc, 0x4, 0x5, 0xc, 0x1, 0xc, 0xc, 0x6, 0x7, 0xc, 0xc, 0xc, 0x8, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0x9, 0xc, 0xc, 0xc, 0xc, 0xa, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xc, 0xb, 0x90, 0x42, 0x6a, 0x73, 0x0, 0x32, 0x6a, 0x73, 0x0, 0xa5, 0x6a, 0x73, 0x0, 0x95, 0x6a, 0x73, 0x0, 0x4b, 0x6b, 0x73, 0x0, 0x4b, 0x6b, 0x73, 0x0, 0x4b, 0x6b, 0x73, 0x0, 0x52, 0x6a, 0x73, 0x0, 0x83, 0xec, 0x20, 0x53, 0x55, 0x8b, 0x6c, 0x24, 0x2c, 0x33, 0xdb, 0x89, 0x4c, 0x24, 0xc, 0x56, 0x8b, 0xd, 0x44, 0x7a, 0xb6, 0x0, 0x3b, 0xeb, 0x57, 0xc6, 0x44, 0x24, 0x13, 0x1, 0x89, 0x5c, 0x24, 0x20, 0x89, 0x5c, 0x24, 0x28, 0xc7, 0x44, 0x24, 0x2c, 0x0, 0x0, 0xd0, 0x3f, 0x89, 0x5c, 0x24, 0x18, 0x74, 0x49, 0x8b, 0x45, 0x0, 0x8d, 0x14, 0xc0, 0x8d, 0x4, 0xd0, 0x8b, 0x11, 0x8d, 0x44, 0x10, 0xa, 0x66, 0x8b, 0x54, 0x24, 0x48, 0x66, 0x1, 0x10, 0x8b, 0x45, 0x0, 0x8b, 0x9, 0x8d, 0x14, 0xc0, 0x8d, 0x4, 0xd0, 0x8d, 0x4c, 0x8, 0xa, 0x66, 0x8b, 0x1, 0x66, 0x3d, 0x1, 0x0, 0x7d, 0x7, 0xb8, 0x1, 0x0, 0x0, 0x0, 0xeb, 0x10, 0x66, 0x3d, 0x10, 0x27, 0x7e, 0x7, 0xb8, 0x10, 0x27, 0x0, 0x0, 0xeb, 0x3, 0xf, 0xbf, 0xc0, 0x66, 0x89, 0x1, 0x8b, 0x85, 0xbf, 0x0, 0x0, 0x0, 0x3b, 0xc3, 0x74, 0x1f, 0xf, 0xbe, 0x50, 0x57, 0x83];

export function f_736720(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x736720;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x736720:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 736720: sub esp, 0x10
        R.push((R.ebp >>> 0)); // 736723: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 736724: mov ebp, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 736728: push esi
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 736729: mov esi, dword ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 73672d: push edi
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 73672e: mov edi, dword ptr [esp + 0x28]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 736732: test edi, edi
        if (!R.zf) { pc = 0x736758; continue; } // 736734: jne 0x736758
        pc = 0x736736; continue;
      case 0x736736:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 736736: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 73673c: push ebp
        R.push((R.esi >>> 0)); // 73673d: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 73673e: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 736743: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 736745: test edi, edi
        if (!R.zf) { pc = 0x736758; continue; } // 736747: jne 0x736758
        pc = 0x736749; continue;
      case 0x736749:
        R.fpush(0.0); // 736749: fld dword ptr [0x968970]
        R.edi = (R.pop()) | 0; // 73674f: pop edi
        R.esi = (R.pop()) | 0; // 736750: pop esi
        R.ebp = (R.pop()) | 0; // 736751: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736752: add esp, 0x10
        return R.ret(6, true); // 736755: ret 0x18
      case 0x736758:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 736758: mov ecx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 73675e: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 736761: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 736767: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 736769: test ah, 0x40
        if (!R.zf) { pc = 0x736776; continue; } // 73676c: jne 0x736776
        pc = 0x73676e; continue;
      case 0x73676e:
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 73676e: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 736771: fdiv qword ptr [ecx + 0x18]
        pc = 0x73677c; continue; // 736774: jmp 0x73677c
      case 0x736776:
        R.fpush(6.8); // 736776: fld qword ptr [0x968998]
        pc = 0x73677c; continue;
      case 0x73677c:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 73677c: mov eax, dword ptr [esi + 0x61]
        R.push(0x40d00000); // 73677f: push 0x40d00000
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 736784: fstp dword ptr [esp + 0x28]
        R.push(0x1); // 736788: push 1
        R.push(0x6); // 73678a: push 6
        R.push((R.eax >>> 0)); // 73678c: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 73678d: call 0x7c1e30
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 736792: mov ecx, dword ptr [esi + 0x61]
        R.push(0x40d00000); // 736795: push 0x40d00000
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 73679a: fstp dword ptr [esp + 0x2c]
        R.push(0x11); // 73679e: push 0x11
        R.push(0x6); // 7367a0: push 6
        R.push((R.ecx >>> 0)); // 7367a2: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 7367a3: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 7367a9: call 0x7c1e30
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7367ae: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 7367b1: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 7367b7: fstp dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 7367bb: push edx
        R.call(0x7c1950, { n: 1, thisEcx: false, calleeClean: true }); // 7367bc: call 0x7c1950
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7367c1: movsx eax, al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7367c4: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 7367c8: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.2; // 7367cc: fmul qword ptr [0x968918]
        R.m.wf32(((R.esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 7367d2: fstp dword ptr [esp + 0xc]
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 7367d6: fld dword ptr [esp + 0x28]
        R.fcom(R.st[0], 1.0); R.fpop(); // 7367da: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7367e0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7367e2: test ah, 0x41
        if (!R.zf) { pc = 0x7367f1; continue; } // 7367e5: jne 0x7367f1
        pc = 0x7367e7; continue;
      case 0x7367e7:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 7367e7: fld dword ptr [esp + 0x28]
        R.m.wf64(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 7367eb: fstp qword ptr [esp + 0x14]
        pc = 0x736801; continue; // 7367ef: jmp 0x736801
      case 0x7367f1:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 7367f1: mov dword ptr [esp + 0x14], 0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3ff00000); // 7367f9: mov dword ptr [esp + 0x18], 0x3ff00000
        pc = 0x736801; continue;
      case 0x736801:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 736801: mov ecx, dword ptr [esi + 0x61]
        R.push(0x40d00000); // 736804: push 0x40d00000
        R.push(0x2); // 736809: push 2
        R.push(0x6); // 73680b: push 6
        R.push((R.ecx >>> 0)); // 73680d: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 73680e: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 736814: call 0x7c1e30
        R.fpush(R.f64(((R.esp + 0x14) | 0))); // 736819: fld qword ptr [esp + 0x14]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 73681d: fst dword ptr [esp + 0x20]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 736821: fdivp st(1)
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 736823: fstp dword ptr [esp + 0x14]
        R.fpush(R.f32(((R.esp + 0xc) | 0))); // 736827: fld dword ptr [esp + 0xc]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x24) | 0)); // 73682b: fsub dword ptr [esp + 0x24]
        R.m.wf32(((R.esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 73682f: fstp dword ptr [esp + 0xc]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 736833: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x24) | 0)); // 736837: fsub dword ptr [esp + 0x24]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 73683b: fst dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0xc) | 0)); // 73683f: fadd dword ptr [esp + 0xc]
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 736843: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.01666666753590107; // 736847: fmul dword ptr [0x96d87c]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 73684d: fsubp st(1)
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); // 73684f: fst dword ptr [esp + 0x24]
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 736853: fld dword ptr [esp + 0x28]
        R.fcom(R.st[0], 12.0); R.fpop(); // 736857: fcomp dword ptr [0x96d690]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 73685d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 73685f: test ah, 1
        if (R.zf) { pc = 0x736872; continue; } // 736862: je 0x736872
        pc = 0x736864; continue;
      case 0x736864:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x28) | 0)); // 736864: fmul dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.0833333358168602; // 736868: fmul dword ptr [0x96d878]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); // 73686e: fst dword ptr [esp + 0x24]
        pc = 0x736872; continue;
      case 0x736872:
        R.fcom(R.st[0], 0.0); // 736872: fcom qword ptr [0x9689a0]
        R.ecx = (0x7d0) | 0; // 736878: mov ecx, 0x7d0
        R.edx = (0x1d4c) | 0; // 73687d: mov edx, 0x1d4c
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 736882: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 736884: test ah, 1
        if (R.zf) { pc = 0x7368d9; continue; } // 736887: je 0x7368d9
        pc = 0x736889; continue;
      case 0x736889:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 736889: mov eax, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 73688c: mov ax, word ptr [eax + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 736890: cmp ax, cx
        if (!R.cL) { pc = 0x73689b; continue; } // 736893: jge 0x73689b
        pc = 0x736895; continue;
      case 0x736895:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 736895: mov dword ptr [esp + 0x24], ecx
        pc = 0x7368a2; continue; // 736899: jmp 0x7368a2
      case 0x73689b:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 73689b: movsx eax, ax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 73689e: mov dword ptr [esp + 0x24], eax
        pc = 0x7368a2; continue;
      case 0x7368a2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7368a2: mov ax, word ptr [ebp + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 7368a9: cmp ax, cx
        if (R.cL) { pc = 0x7368be; continue; } // 7368ac: jl 0x7368be
        pc = 0x7368ae; continue;
      case 0x7368ae:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 7368ae: cmp ax, dx
        if (R.cLE) { pc = 0x7368b9; continue; } // 7368b1: jle 0x7368b9
        pc = 0x7368b3; continue;
      case 0x7368b3:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 7368b3: mov dword ptr [esp + 0x28], edx
        pc = 0x7368cb; continue; // 7368b7: jmp 0x7368cb
      case 0x7368b9:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 7368b9: cmp ax, cx
        if (!R.cL) { pc = 0x7368c4; continue; } // 7368bc: jge 0x7368c4
        pc = 0x7368be; continue;
      case 0x7368be:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 7368be: mov dword ptr [esp + 0x28], ecx
        pc = 0x7368cb; continue; // 7368c2: jmp 0x7368cb
      case 0x7368c4:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7368c4: movsx eax, ax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 7368c7: mov dword ptr [esp + 0x28], eax
        pc = 0x7368cb; continue;
      case 0x7368cb:
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 7368cb: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x28) | 0) >>> 0); // 7368cf: fidiv dword ptr [esp + 0x28]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 7368d3: fmulp st(1)
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); // 7368d5: fst dword ptr [esp + 0x24]
        pc = 0x7368d9; continue;
      case 0x7368d9:
        R.eax = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 7368d9: movsx eax, word ptr [esp + 0x2c]
        R.sub((R.eax >>> 0), 0x52, 32); // 7368de: cmp eax, 0x52
        R.push((R.ebx >>> 0)); // 7368e1: push ebx
        if (!R.cBE) { pc = 0x736b4b; continue; } // 7368e2: ja 0x736b4b
        pc = 0x7368e8; continue;
      case 0x7368e8:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7368e8: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((ROT(RO_736b8c_1u, 0x736b8c, 1, ((R.eax + 0x736b8c) | 0))) & 0xff) << 0)) | 0; // 7368ea: mov bl, byte ptr [eax + 0x736b8c]
        pc = [0x7369e7, 0x736911, 0x736a7b, 0x736ab5, 0x736ada, 0x736b02, 0x736b23, 0x736b47, 0x73695e, 0x736948, 0x736a19, 0x7368f7, 0x736b4b][R.ebx >>> 0]; continue; // 7368f0: jmp dword ptr [ebx*4 + 0x736b58]
      case 0x7368f7:
        R.st[0] = R.st[0] * 0.75; // 7368f7: fmul dword ptr [0x96d248]
        R.ebx = (R.pop()) | 0; // 7368fd: pop ebx
        R.edi = (R.pop()) | 0; // 7368fe: pop edi
        R.esi = (R.pop()) | 0; // 7368ff: pop esi
        R.ebp = (R.pop()) | 0; // 736900: pop ebp
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x8) | 0)); // 736901: fadd dword ptr [esp + 8]
        R.st[0] = R.st[0] - 0.4000000059604645; // 736905: fsub dword ptr [0x96d874]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 73690b: add esp, 0x10
        return R.ret(6, true); // 73690e: ret 0x18
      case 0x736911:
        R.ecx = (R.m.u32(((R.esi + 0x42) | 0) >>> 0)) | 0; // 736911: mov ecx, dword ptr [esi + 0x42]
        R.edx = (R.m.u32(((R.esi + 0x3e) | 0) >>> 0)) | 0; // 736914: mov edx, dword ptr [esi + 0x3e]
        R.push((R.ecx >>> 0)); // 736917: push ecx
        R.push((R.edx >>> 0)); // 736918: push edx
        R.ecx = (0xae2c90) | 0; // 736919: mov ecx, 0xae2c90
        R.fpop(); // 73691e: fstp st(0)
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 736920: call 0x54cdb0
        R.ecx = (0xc8) | 0; // 736925: mov ecx, 0xc8
        R.ebx = (R.pop()) | 0; // 73692a: pop ebx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 73692b: sub ecx, eax
        R.edi = (R.pop()) | 0; // 73692d: pop edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 73692e: mov dword ptr [esp + 0x2c], ecx
        R.esi = (R.pop()) | 0; // 736932: pop esi
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 736933: fild dword ptr [esp + 0x28]
        R.ebp = (R.pop()) | 0; // 736937: pop ebp
        R.st[0] = R.st[0] * 0.10000000149011612; // 736938: fmul dword ptr [0x96afc4]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x18) | 0)); // 73693e: fadd dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736942: add esp, 0x10
        return R.ret(6, true); // 736945: ret 0x18
      case 0x736948:
        R.fpush(R.f32(((R.esp + 0x38) | 0))); // 736948: fld dword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 0.10000000149011612; // 73694c: fmul dword ptr [0x96afc4]
        R.ebx = (R.pop()) | 0; // 736952: pop ebx
        R.edi = (R.pop()) | 0; // 736953: pop edi
        R.esi = (R.pop()) | 0; // 736954: pop esi
        R.ebp = (R.pop()) | 0; // 736955: pop ebp
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 736956: fsubp st(1)
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736958: add esp, 0x10
        return R.ret(6, true); // 73695b: ret 0x18
      case 0x73695e:
        R.fcom(R.st[0], 0.0); // 73695e: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 736964: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 736966: test ah, 0x41
        if (!R.zf) { pc = 0x7369b1; continue; } // 736969: jne 0x7369b1
        pc = 0x73696b; continue;
      case 0x73696b:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 73696b: mov eax, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 73696e: mov ax, word ptr [eax + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 736972: cmp ax, cx
        if (!R.cL) { pc = 0x73697d; continue; } // 736975: jge 0x73697d
        pc = 0x736977; continue;
      case 0x736977:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 736977: mov dword ptr [esp + 0x30], ecx
        pc = 0x736984; continue; // 73697b: jmp 0x736984
      case 0x73697d:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 73697d: movsx eax, ax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 736980: mov dword ptr [esp + 0x30], eax
        pc = 0x736984; continue;
      case 0x736984:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 736984: mov ax, word ptr [ebp + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 73698b: cmp ax, cx
        if (R.cL) { pc = 0x7369a3; continue; } // 73698e: jl 0x7369a3
        pc = 0x736990; continue;
      case 0x736990:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 736990: cmp ax, dx
        if (R.cLE) { pc = 0x73699b; continue; } // 736993: jle 0x73699b
        pc = 0x736995; continue;
      case 0x736995:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 736995: mov dword ptr [esp + 0x34], edx
        pc = 0x7369a7; continue; // 736999: jmp 0x7369a7
      case 0x73699b:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 73699b: cmp ax, cx
        if (R.cL) { pc = 0x7369a3; continue; } // 73699e: jl 0x7369a3
        pc = 0x7369a0; continue;
      case 0x7369a0:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7369a0: movsx ecx, ax
        pc = 0x7369a3; continue;
      case 0x7369a3:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 7369a3: mov dword ptr [esp + 0x34], ecx
        pc = 0x7369a7; continue;
      case 0x7369a7:
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 7369a7: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x34) | 0) >>> 0); // 7369ab: fidiv dword ptr [esp + 0x34]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 7369af: fdivp st(1)
        pc = 0x7369b1; continue;
      case 0x7369b1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7369b1: mov dl, byte ptr [edi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 7369b4: shr dl, 4
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7369b7: movsx eax, dl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7369ba: dec eax
        if (R.zf) { pc = 0x736a09; continue; } // 7369bb: je 0x736a09
        pc = 0x7369bd; continue;
      case 0x7369bd:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7369bd: dec eax
        if (R.zf) { pc = 0x7369d7; continue; } // 7369be: je 0x7369d7
        pc = 0x7369c0; continue;
      case 0x7369c0:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7369c0: dec eax
        if (!R.zf) { pc = 0x736b4b; continue; } // 7369c1: jne 0x736b4b
        pc = 0x7369c7; continue;
      case 0x7369c7:
        R.st[0] = R.st[0] - 0.20000000298023224; // 7369c7: fsub dword ptr [0x96b028]
        R.ebx = (R.pop()) | 0; // 7369cd: pop ebx
        R.edi = (R.pop()) | 0; // 7369ce: pop edi
        R.esi = (R.pop()) | 0; // 7369cf: pop esi
        R.ebp = (R.pop()) | 0; // 7369d0: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7369d1: add esp, 0x10
        return R.ret(6, true); // 7369d4: ret 0x18
      case 0x7369d7:
        R.st[0] = R.st[0] - 0.3499999940395355; // 7369d7: fsub dword ptr [0x96d870]
        R.ebx = (R.pop()) | 0; // 7369dd: pop ebx
        R.edi = (R.pop()) | 0; // 7369de: pop edi
        R.esi = (R.pop()) | 0; // 7369df: pop esi
        R.ebp = (R.pop()) | 0; // 7369e0: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7369e1: add esp, 0x10
        return R.ret(6, true); // 7369e4: ret 0x18
      case 0x7369e7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7369e7: mov al, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 7369ea: shr al, 4
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7369ed: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7369f0: dec eax
        if (R.zf) { pc = 0x736a09; continue; } // 7369f1: je 0x736a09
        pc = 0x7369f3; continue;
      case 0x7369f3:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7369f3: dec eax
        if (R.zf) { pc = 0x7369d7; continue; } // 7369f4: je 0x7369d7
        pc = 0x7369f6; continue;
      case 0x7369f6:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7369f6: dec eax
        if (R.zf) { pc = 0x7369c7; continue; } // 7369f7: je 0x7369c7
        pc = 0x7369f9; continue;
      case 0x7369f9:
        R.st[0] = R.st[0] + 0.25; // 7369f9: fadd dword ptr [0x96d22c]
        R.ebx = (R.pop()) | 0; // 7369ff: pop ebx
        R.edi = (R.pop()) | 0; // 736a00: pop edi
        R.esi = (R.pop()) | 0; // 736a01: pop esi
        R.ebp = (R.pop()) | 0; // 736a02: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736a03: add esp, 0x10
        return R.ret(6, true); // 736a06: ret 0x18
      case 0x736a09:
        R.st[0] = R.st[0] - 0.5; // 736a09: fsub dword ptr [0x968f18]
        R.ebx = (R.pop()) | 0; // 736a0f: pop ebx
        R.edi = (R.pop()) | 0; // 736a10: pop edi
        R.esi = (R.pop()) | 0; // 736a11: pop esi
        R.ebp = (R.pop()) | 0; // 736a12: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736a13: add esp, 0x10
        return R.ret(6, true); // 736a16: ret 0x18
      case 0x736a19:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 736a19: mov cl, byte ptr [edi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 736a1c: shr cl, 4
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 736a1f: movsx eax, cl
        R.sub((R.eax >>> 0), 0x7, 32); // 736a22: cmp eax, 7
        if (!R.cBE) { pc = 0x736b4b; continue; } // 736a25: ja 0x736b4b
        pc = 0x736a2b; continue;
      case 0x736a2b:
        pc = [0x736a42, 0x736a32, 0x736aa5, 0x736a95, 0x736b4b, 0x736b4b, 0x736b4b, 0x736a52][R.eax >>> 0]; continue; // 736a2b: jmp dword ptr [eax*4 + 0x736be0]
      case 0x736a32:
        R.st[0] = R.st[0] + 2.0; // 736a32: fadd dword ptr [0x9689a8]
        R.ebx = (R.pop()) | 0; // 736a38: pop ebx
        R.edi = (R.pop()) | 0; // 736a39: pop edi
        R.esi = (R.pop()) | 0; // 736a3a: pop esi
        R.ebp = (R.pop()) | 0; // 736a3b: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736a3c: add esp, 0x10
        return R.ret(6, true); // 736a3f: ret 0x18
      case 0x736a42:
        R.st[0] = R.st[0] - 1.0; // 736a42: fsub dword ptr [0x968e70]
        R.ebx = (R.pop()) | 0; // 736a48: pop ebx
        R.edi = (R.pop()) | 0; // 736a49: pop edi
        R.esi = (R.pop()) | 0; // 736a4a: pop esi
        R.ebp = (R.pop()) | 0; // 736a4b: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736a4c: add esp, 0x10
        return R.ret(6, true); // 736a4f: ret 0x18
      case 0x736a52:
        R.sub(R.m.u8(((R.esp + 0x34) | 0) >>> 0), 0x3, 8); // 736a52: cmp byte ptr [esp + 0x34], 3
        if (!R.zf) { pc = 0x736a6b; continue; } // 736a57: jne 0x736a6b
        pc = 0x736a59; continue;
      case 0x736a59:
        R.ebx = (R.pop()) | 0; // 736a59: pop ebx
        R.edi = (R.pop()) | 0; // 736a5a: pop edi
        R.fpop(); // 736a5b: fstp st(0)
        R.fpush(0.0); // 736a5d: fld dword ptr [0x968970]
        R.esi = (R.pop()) | 0; // 736a63: pop esi
        R.ebp = (R.pop()) | 0; // 736a64: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736a65: add esp, 0x10
        return R.ret(6, true); // 736a68: ret 0x18
      case 0x736a6b:
        R.st[0] = R.st[0] - 3.0; // 736a6b: fsub dword ptr [0x969584]
        R.ebx = (R.pop()) | 0; // 736a71: pop ebx
        R.edi = (R.pop()) | 0; // 736a72: pop edi
        R.esi = (R.pop()) | 0; // 736a73: pop esi
        R.ebp = (R.pop()) | 0; // 736a74: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736a75: add esp, 0x10
        return R.ret(6, true); // 736a78: ret 0x18
      case 0x736a7b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 736a7b: mov dl, byte ptr [edi + 0x4f]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x24) | 0)); // 736a7e: fadd dword ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 736a82: shr dl, 4
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 736a85: movsx eax, dl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 736a88: dec eax
        if (R.zf) { pc = 0x736a32; continue; } // 736a89: je 0x736a32
        pc = 0x736a8b; continue;
      case 0x736a8b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 736a8b: dec eax
        if (R.zf) { pc = 0x736aa5; continue; } // 736a8c: je 0x736aa5
        pc = 0x736a8e; continue;
      case 0x736a8e:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 736a8e: dec eax
        if (!R.zf) { pc = 0x736b4b; continue; } // 736a8f: jne 0x736b4b
        pc = 0x736a95; continue;
      case 0x736a95:
        R.st[0] = R.st[0] + 1.0; // 736a95: fadd dword ptr [0x968e70]
        R.ebx = (R.pop()) | 0; // 736a9b: pop ebx
        R.edi = (R.pop()) | 0; // 736a9c: pop edi
        R.esi = (R.pop()) | 0; // 736a9d: pop esi
        R.ebp = (R.pop()) | 0; // 736a9e: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736a9f: add esp, 0x10
        return R.ret(6, true); // 736aa2: ret 0x18
      case 0x736aa5:
        R.st[0] = R.st[0] + 1.5; // 736aa5: fadd dword ptr [0x96b004]
        R.ebx = (R.pop()) | 0; // 736aab: pop ebx
        R.edi = (R.pop()) | 0; // 736aac: pop edi
        R.esi = (R.pop()) | 0; // 736aad: pop esi
        R.ebp = (R.pop()) | 0; // 736aae: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736aaf: add esp, 0x10
        return R.ret(6, true); // 736ab2: ret 0x18
      case 0x736ab5:
        R.eax = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 736ab5: movsx eax, byte ptr [esi + 0x18]
        R.ecx = (0x23) | 0; // 736ab9: mov ecx, 0x23
        R.ebx = (R.pop()) | 0; // 736abe: pop ebx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 736abf: sub ecx, eax
        R.edi = (R.pop()) | 0; // 736ac1: pop edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 736ac2: mov dword ptr [esp + 0x2c], ecx
        R.esi = (R.pop()) | 0; // 736ac6: pop esi
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 736ac7: fild dword ptr [esp + 0x28]
        R.ebp = (R.pop()) | 0; // 736acb: pop ebp
        R.st[0] = R.st[0] * 0.3333333432674408; // 736acc: fmul dword ptr [0x968f08]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 736ad2: faddp st(1)
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736ad4: add esp, 0x10
        return R.ret(6, true); // 736ad7: ret 0x18
      case 0x736ada:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 736ada: mov edx, dword ptr [esi + 0x61]
        R.ecx = (0xa) | 0; // 736add: mov ecx, 0xa
        R.ebx = (R.pop()) | 0; // 736ae2: pop ebx
        R.edi = (R.pop()) | 0; // 736ae3: pop edi
        R.eax = (((R.m.u8(((R.edx + 0x25) | 0) >>> 0)) << 24 >> 24)) | 0; // 736ae4: movsx eax, byte ptr [edx + 0x25]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 736ae8: sub ecx, eax
        R.esi = (R.pop()) | 0; // 736aea: pop esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 736aeb: mov dword ptr [esp + 0x28], ecx
        R.ebp = (R.pop()) | 0; // 736aef: pop ebp
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 736af0: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.20000000298023224; // 736af4: fmul dword ptr [0x96d668]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 736afa: faddp st(1)
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736afc: add esp, 0x10
        return R.ret(6, true); // 736aff: ret 0x18
      case 0x736b02:
        R.edx = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 736b02: movsx edx, byte ptr [esi + 0x18]
        R.edx = (R.sub((R.edx >>> 0), 0x13, 32)) | 0; // 736b06: sub edx, 0x13
        R.ebx = (R.pop()) | 0; // 736b09: pop ebx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 736b0a: mov dword ptr [esp + 0x30], edx
        R.edi = (R.pop()) | 0; // 736b0e: pop edi
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 736b0f: fild dword ptr [esp + 0x2c]
        R.esi = (R.pop()) | 0; // 736b13: pop esi
        R.ebp = (R.pop()) | 0; // 736b14: pop ebp
        R.st[0] = R.st[0] * 0.3333333432674408; // 736b15: fmul dword ptr [0x968f08]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 736b1b: faddp st(1)
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736b1d: add esp, 0x10
        return R.ret(6, true); // 736b20: ret 0x18
      case 0x736b23:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 736b23: mov eax, dword ptr [esi + 0x61]
        R.ebx = (R.pop()) | 0; // 736b26: pop ebx
        R.edi = (R.pop()) | 0; // 736b27: pop edi
        R.esi = (R.pop()) | 0; // 736b28: pop esi
        R.ecx = (((R.m.u8(((R.eax + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 736b29: movsx ecx, byte ptr [eax + 0x2f]
        R.ecx = (R.sub((R.ecx >>> 0), 0xa, 32)) | 0; // 736b2d: sub ecx, 0xa
        R.ebp = (R.pop()) | 0; // 736b30: pop ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 736b31: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 736b35: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.3333333432674408; // 736b39: fmul dword ptr [0x968f08]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 736b3f: faddp st(1)
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736b41: add esp, 0x10
        return R.ret(6, true); // 736b44: ret 0x18
      case 0x736b47:
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x10) | 0)); // 736b47: fadd dword ptr [esp + 0x10]
        pc = 0x736b4b; continue;
      case 0x736b4b:
        R.ebx = (R.pop()) | 0; // 736b4b: pop ebx
        R.edi = (R.pop()) | 0; // 736b4c: pop edi
        R.esi = (R.pop()) | 0; // 736b4d: pop esi
        R.ebp = (R.pop()) | 0; // 736b4e: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 736b4f: add esp, 0x10
        return R.ret(6, true); // 736b52: ret 0x18
      default: throw new Error(`f_736720: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
