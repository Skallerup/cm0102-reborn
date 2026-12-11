// 0x7706c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7e4750=3, 7e4de0=3, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7706c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7706c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7706c0:
        R.push(0xffffffff); // 7706c0: push -1
        R.push(0x95dea6); // 7706c2: push 0x95dea6
        R.eax = (0) | 0; // 7706c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7706cd: push eax
        /* fs */ // 7706ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x138, 32)) | 0; // 7706d5: sub esp, 0x138
        R.push((R.ebx >>> 0)); // 7706db: push ebx
        R.push((R.esi >>> 0)); // 7706dc: push esi
        R.push((R.edi >>> 0)); // 7706dd: push edi
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 7706de: lea ecx, [esp + 0x44]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7706e2: call 0x54a110
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x168) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7706e7: mov bl, byte ptr [esp + 0x168]
        R.esi = (R.m.u32(((R.esp + 0x164) | 0) >>> 0)) | 0; // 7706ee: mov esi, dword ptr [esp + 0x164]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7706f5: movsx eax, bl
        R.push(0x778ef0); // 7706f8: push 0x778ef0
        R.push(0x4); // 7706fd: push 4
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7706ff: xor edi, edi
        R.push((R.eax >>> 0)); // 770701: push eax
        R.push((R.esi >>> 0)); // 770702: push esi
        R.m.w32(((R.esp + 0x15c) | 0) >>> 0, (R.edi >>> 0)); // 770703: mov dword ptr [esp + 0x15c], edi
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edi >>> 0)); // 77070a: mov dword ptr [esp + 0x40], edi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 77070e: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 770713: add esp, 0x10
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 770716: test bl, bl
        if (R.cLE) { pc = 0x770cc6; continue; } // 770718: jle 0x770cc6
        pc = 0x77071e; continue;
      case 0x77071e:
        R.push((R.ebp >>> 0)); // 77071e: push ebp
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x1); // 77071f: mov byte ptr [esp + 0x16], 1
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 770724: mov dword ptr [esp + 0x30], esi
        pc = 0x770728; continue;
      case 0x770728:
        R.ebp = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 770728: mov ebp, dword ptr [esi]
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 77072a: cmp ebp, edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 77072c: mov dword ptr [esp + 0x28], ebp
        if (R.zf) { pc = 0x770ca6; continue; } // 770730: je 0x770ca6
        pc = 0x770736; continue;
      case 0x770736:
        R.sub(R.m.u32(((R.ebp + 0x39) | 0) >>> 0), (R.edi >>> 0), 32); // 770736: cmp dword ptr [ebp + 0x39], edi
        if (R.zf) { pc = 0x770ca6; continue; } // 770739: je 0x770ca6
        pc = 0x77073f; continue;
      case 0x77073f:
        R.esi = (R.m.u32(((R.esp + 0x15c) | 0) >>> 0)) | 0; // 77073f: mov esi, dword ptr [esp + 0x15c]
        R.edx = (R.m.u32(((R.esp + 0x158) | 0) >>> 0)) | 0; // 770746: mov edx, dword ptr [esp + 0x158]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 77074d: xor cl, cl
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 77074f: xor eax, eax
        R.ebx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 770751: mov ebx, dword ptr [esi + 0x1c]
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 770754: mov esi, dword ptr [ebp]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 770757: cmp edx, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 770759: mov dword ptr [esp + 0x18], edi
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 77075d: setne al
        R.edx = ((R.eax >>> 0)) | 0; // 770760: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 770762: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 770765: add edx, eax
        R.edx = (((R.eax + R.edx * 2) | 0)) | 0; // 770767: lea edx, [eax + edx*2]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 77076a: lea edx, [edx + edx*2]
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 77076d: lea edx, [eax + edx*4]
        pc = 0x770770; continue;
      case 0x770770:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 770770: movsx eax, cl
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 770773: lea edi, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 770776: add eax, edx
        R.eax = (((R.eax + R.edi * 8) | 0)) | 0; // 770778: lea eax, [eax + edi*8]
        R.edi = (R.m.u32(((R.esp + 0x160) | 0) >>> 0)) | 0; // 77077b: mov edi, dword ptr [esp + 0x160]
        R.ebx = (R.m.u32(((R.eax + R.edi + 0x190) | 0) >>> 0)) | 0; // 770782: mov ebx, dword ptr [eax + edi + 0x190]
        R.eax = (((R.eax + R.edi + 0x190) | 0)) | 0; // 770789: lea eax, [eax + edi + 0x190]
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 770790: cmp ebx, esi
        if (R.zf) { pc = 0x77079d; continue; } // 770792: je 0x77079d
        pc = 0x770794; continue;
      case 0x770794:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770794: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 770796: cmp cl, 0x14
        if (R.cL) { pc = 0x770770; continue; } // 770799: jl 0x770770
        pc = 0x77079b; continue;
      case 0x77079b:
        pc = 0x77080a; continue; // 77079b: jmp 0x77080a
      case 0x77079d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 77079d: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77079f: mov cl, byte ptr [eax + 0x21]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7707a2: dec ecx
        R.sub((R.ecx >>> 0), 0x7, 32); // 7707a3: cmp ecx, 7
        if (!R.cBE) { pc = 0x7707d5; continue; } // 7707a6: ja 0x7707d5
        pc = 0x7707a8; continue;
      case 0x7707a8:
        pc = [0x7707cd, 0x7707c3, 0x7707b9, 0x7707af, 0x7707af, 0x7707af, 0x7707af, 0x7707af][R.ecx >>> 0]; continue; // 7707a8: jmp dword ptr [ecx*4 + 0x770ce0]
      case 0x7707af:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x40); // 7707af: mov dword ptr [esp + 0x18], 0x40
        pc = 0x7707d5; continue; // 7707b7: jmp 0x7707d5
      case 0x7707b9:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x20); // 7707b9: mov dword ptr [esp + 0x18], 0x20
        pc = 0x7707d5; continue; // 7707c1: jmp 0x7707d5
      case 0x7707c3:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x8); // 7707c3: mov dword ptr [esp + 0x18], 8
        pc = 0x7707d5; continue; // 7707cb: jmp 0x7707d5
      case 0x7707cd:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x2); // 7707cd: mov dword ptr [esp + 0x18], 2
        pc = 0x7707d5; continue;
      case 0x7707d5:
        R.sub(R.m.u8(((R.eax + 0x34) | 0) >>> 0), 0xff, 8); // 7707d5: cmp byte ptr [eax + 0x34], 0xff
        if (R.zf) { pc = 0x7707e0; continue; } // 7707d9: je 0x7707e0
        pc = 0x7707db; continue;
      case 0x7707db:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, R.logic(R.m.u32(((R.esp + 0x18) | 0) >>> 0) | 0x4, 32)); // 7707db: or dword ptr [esp + 0x18], 4
        pc = 0x7707e0; continue;
      case 0x7707e0:
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 7707e0: mov ecx, dword ptr [ebp + 0x61]
        R.edx = (R.m.u32(((R.edi + 0x3c) | 0) >>> 0)) | 0; // 7707e3: mov edx, dword ptr [edi + 0x3c]
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 7707e6: cmp edx, dword ptr [ecx]
        if (!R.zf) { pc = 0x7707ef; continue; } // 7707e8: jne 0x7707ef
        pc = 0x7707ea; continue;
      case 0x7707ea:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, R.logic(R.m.u32(((R.esp + 0x18) | 0) >>> 0) | 0x10, 32)); // 7707ea: or dword ptr [esp + 0x18], 0x10
        pc = 0x7707ef; continue;
      case 0x7707ef:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7707ef: xor ecx, ecx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7707f1: xor edx, edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7707f3: mov cl, byte ptr [eax + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7707f6: mov dl, byte ptr [eax + 0x23]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7707f9: sub edx, ecx
        R.sub((R.edx >>> 0), 0x1, 32); // 7707fb: cmp edx, 1
        if (!R.zf) { pc = 0x77080a; continue; } // 7707fe: jne 0x77080a
        pc = 0x770800; continue;
      case 0x770800:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 770800: mov eax, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 770804: or al, dl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 770806: mov dword ptr [esp + 0x18], eax
        pc = 0x77080a; continue;
      case 0x77080a:
        R.esi = (R.m.u32(((R.esp + 0x164) | 0) >>> 0)) | 0; // 77080a: mov esi, dword ptr [esp + 0x164]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebp >>> 0)); // 770811: mov dword ptr [esp + 0x38], ebp
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 770815: cmp ebp, esi
        if (!R.zf) { pc = 0x77081d; continue; } // 770817: jne 0x77081d
        pc = 0x770819; continue;
      case 0x770819:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebp >>> 0)); // 770819: mov dword ptr [esp + 0x38], ebp
        pc = 0x77081d; continue;
      case 0x77081d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77081d: mov al, byte ptr [esp + 0x16]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770821: mov cl, byte ptr [esp + 0x16c]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 770828: mov bl, 1
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 77082a: cmp al, cl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 77082c: mov byte ptr [esp + 0x14], bl
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770830: mov byte ptr [esp + 0x15], al
        if (!R.cL) { pc = 0x7709a9; continue; } // 770834: jge 0x7709a9
        pc = 0x77083a; continue;
      case 0x77083a:
        R.edx = (R.m.u32(((R.esp + 0x168) | 0) >>> 0)) | 0; // 77083a: mov edx, dword ptr [esp + 0x168]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 770841: movsx ecx, al
        R.edi = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 770844: mov edi, dword ptr [edx + ecx*4]
        R.ebp = (((R.edx + R.ecx * 4) | 0)) | 0; // 770847: lea ebp, [edx + ecx*4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 77084a: test edi, edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebp >>> 0)); // 77084c: mov dword ptr [esp + 0x2c], ebp
        if (R.zf) { pc = 0x770990; continue; } // 770850: je 0x770990
        pc = 0x770856; continue;
      case 0x770856:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 770856: mov edx, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 77085a: mov ecx, dword ptr [edi + 0x39]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx + 0x39) | 0) >>> 0), 32); // 77085d: cmp ecx, dword ptr [edx + 0x39]
        if (!R.zf) { pc = 0x7709a5; continue; } // 770860: jne 0x7709a5
        pc = 0x770866; continue;
      case 0x770866:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 770866: cmp bl, 4
        if (!R.cL) { pc = 0x770983; continue; } // 770869: jge 0x770983
        pc = 0x77086f; continue;
      case 0x77086f:
        R.ebp = (R.m.u32(((R.esp + 0x15c) | 0) >>> 0)) | 0; // 77086f: mov ebp, dword ptr [esp + 0x15c]
        R.edx = (R.m.u32(((R.esp + 0x158) | 0) >>> 0)) | 0; // 770876: mov edx, dword ptr [esp + 0x158]
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 77087d: movsx esi, bl
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 770880: shl esi, 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 770883: xor bl, bl
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 770885: xor eax, eax
        R.sub((R.edx >>> 0), R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), 32); // 770887: cmp edx, dword ptr [ebp + 0x1c]
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 77088a: mov edi, dword ptr [edi]
        R.ecx = (((R.esp + R.esi + 0x18) | 0)) | 0; // 77088c: lea ecx, [esp + esi + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 770890: setne al
        R.edx = ((R.eax >>> 0)) | 0; // 770893: mov edx, eax
        R.m.w32(((R.ecx) | 0) >>> 0, 0x0); // 770895: mov dword ptr [ecx], 0
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 77089b: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 77089e: add edx, eax
        R.edx = (((R.eax + R.edx * 2) | 0)) | 0; // 7708a0: lea edx, [eax + edx*2]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 7708a3: lea edx, [edx + edx*2]
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 7708a6: lea edx, [eax + edx*4]
        pc = 0x7708a9; continue;
      case 0x7708a9:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7708a9: movsx eax, bl
        R.ebp = (((R.eax + R.eax * 8) | 0)) | 0; // 7708ac: lea ebp, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7708af: add eax, edx
        R.eax = (((R.eax + R.ebp * 8) | 0)) | 0; // 7708b1: lea eax, [eax + ebp*8]
        R.ebp = (R.m.u32(((R.esp + 0x160) | 0) >>> 0)) | 0; // 7708b4: mov ebp, dword ptr [esp + 0x160]
        R.eax = (((R.eax + R.ebp + 0x190) | 0)) | 0; // 7708bb: lea eax, [eax + ebp + 0x190]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 7708c2: cmp dword ptr [eax], edi
        if (R.zf) { pc = 0x7708d3; continue; } // 7708c4: je 0x7708d3
        pc = 0x7708c6; continue;
      case 0x7708c6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7708c6: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 7708c8: cmp bl, 0x14
        if (R.cL) { pc = 0x7708a9; continue; } // 7708cb: jl 0x7708a9
        pc = 0x7708cd; continue;
      case 0x7708cd:
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7708cd: mov ebp, dword ptr [esp + 0x2c]
        pc = 0x77093e; continue; // 7708d1: jmp 0x77093e
      case 0x7708d3:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7708d3: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7708d5: mov dl, byte ptr [eax + 0x21]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7708d8: dec edx
        R.sub((R.edx >>> 0), 0x7, 32); // 7708d9: cmp edx, 7
        if (!R.cBE) { pc = 0x770903; continue; } // 7708dc: ja 0x770903
        pc = 0x7708de; continue;
      case 0x7708de:
        pc = [0x7708fd, 0x7708f5, 0x7708ed, 0x7708e5, 0x7708e5, 0x7708e5, 0x7708e5, 0x7708e5][R.edx >>> 0]; continue; // 7708de: jmp dword ptr [edx*4 + 0x770d00]
      case 0x7708e5:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x40); // 7708e5: mov dword ptr [ecx], 0x40
        pc = 0x770903; continue; // 7708eb: jmp 0x770903
      case 0x7708ed:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x20); // 7708ed: mov dword ptr [ecx], 0x20
        pc = 0x770903; continue; // 7708f3: jmp 0x770903
      case 0x7708f5:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x8); // 7708f5: mov dword ptr [ecx], 8
        pc = 0x770903; continue; // 7708fb: jmp 0x770903
      case 0x7708fd:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x2); // 7708fd: mov dword ptr [ecx], 2
        pc = 0x770903; continue;
      case 0x770903:
        R.sub(R.m.u8(((R.eax + 0x34) | 0) >>> 0), 0xff, 8); // 770903: cmp byte ptr [eax + 0x34], 0xff
        if (R.zf) { pc = 0x77090c; continue; } // 770907: je 0x77090c
        pc = 0x770909; continue;
      case 0x770909:
        R.m.w32(((R.ecx) | 0) >>> 0, R.logic(R.m.u32(((R.ecx) | 0) >>> 0) | 0x4, 32)); // 770909: or dword ptr [ecx], 4
        pc = 0x77090c; continue;
      case 0x77090c:
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 77090c: mov ebp, dword ptr [esp + 0x2c]
        R.edi = (R.m.u32(((R.esp + 0x160) | 0) >>> 0)) | 0; // 770910: mov edi, dword ptr [esp + 0x160]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 770917: mov edx, dword ptr [ebp]
        R.edi = (R.m.u32(((R.edi + 0x3c) | 0) >>> 0)) | 0; // 77091a: mov edi, dword ptr [edi + 0x3c]
        R.edx = (R.m.u32(((R.edx + 0x61) | 0) >>> 0)) | 0; // 77091d: mov edx, dword ptr [edx + 0x61]
        R.sub((R.edi >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 770920: cmp edi, dword ptr [edx]
        if (!R.zf) { pc = 0x770927; continue; } // 770922: jne 0x770927
        pc = 0x770924; continue;
      case 0x770924:
        R.m.w32(((R.ecx) | 0) >>> 0, R.logic(R.m.u32(((R.ecx) | 0) >>> 0) | 0x10, 32)); // 770924: or dword ptr [ecx], 0x10
        pc = 0x770927; continue;
      case 0x770927:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 770927: xor edx, edx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 770929: xor ebx, ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77092b: mov dl, byte ptr [eax + 0x24]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77092e: mov bl, byte ptr [eax + 0x23]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 770931: sub ebx, edx
        R.sub((R.ebx >>> 0), 0x1, 32); // 770933: cmp ebx, 1
        if (!R.zf) { pc = 0x77093e; continue; } // 770936: jne 0x77093e
        pc = 0x770938; continue;
      case 0x770938:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 770938: mov eax, dword ptr [ecx]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 77093a: or al, bl
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 77093c: mov dword ptr [ecx], eax
        pc = 0x77093e; continue;
      case 0x77093e:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 77093e: mov eax, dword ptr [ebp]
        R.edx = (R.m.u32(((R.esp + 0x164) | 0) >>> 0)) | 0; // 770941: mov edx, dword ptr [esp + 0x164]
        R.esi = (((R.esp + R.esi + 0x38) | 0)) | 0; // 770948: lea esi, [esp + esi + 0x38]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 77094c: cmp eax, edx
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 77094e: mov dword ptr [esi], eax
        if (!R.zf) { pc = 0x770968; continue; } // 770950: jne 0x770968
        pc = 0x770952; continue;
      case 0x770952:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 770952: mov edx, dword ptr [esp + 0x38]
        R.m.w32(((R.esi) | 0) >>> 0, (R.edx >>> 0)); // 770956: mov dword ptr [esi], edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 770958: mov edx, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 77095c: mov dword ptr [esp + 0x38], eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 770960: mov eax, dword ptr [ecx]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 770962: mov dword ptr [ecx], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 770964: mov dword ptr [esp + 0x18], eax
        pc = 0x770968; continue;
      case 0x770968:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770968: mov al, byte ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.esp + 0x164) | 0) >>> 0)) | 0; // 77096c: mov esi, dword ptr [esp + 0x164]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770973: inc al
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770975: mov byte ptr [esp + 0x14], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770979: mov al, byte ptr [esp + 0x15]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77097d: mov bl, byte ptr [esp + 0x14]
        pc = 0x770989; continue; // 770981: jmp 0x770989
      case 0x770983:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770983: inc bl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 770985: mov byte ptr [esp + 0x14], bl
        pc = 0x770989; continue;
      case 0x770989:
        R.m.w32(((R.ebp) | 0) >>> 0, 0x0); // 770989: mov dword ptr [ebp], 0
        pc = 0x770990; continue;
      case 0x770990:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770990: mov cl, byte ptr [esp + 0x16c]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770997: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 770999: cmp al, cl
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 77099b: mov byte ptr [esp + 0x15], al
        if (R.cL) { pc = 0x77083a; continue; } // 77099f: jl 0x77083a
        pc = 0x7709a5; continue;
      case 0x7709a5:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7709a5: mov ebp, dword ptr [esp + 0x28]
        pc = 0x7709a9; continue;
      case 0x7709a9:
        R.push(0x0); // 7709a9: push 0
        R.push(0x24); // 7709ab: push 0x24
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 7709ad: lea ecx, [esp + 0x70]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 7709b1: call 0x77bbe0
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7709b6: mov eax, dword ptr [esp + 0x34]
        R.m.w8(((R.esp + 0x150) | 0) >>> 0, 0x1); // 7709ba: mov byte ptr [esp + 0x150], 1
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7709c2: test eax, eax
        if (!R.zf) { pc = 0x7709eb; continue; } // 7709c4: jne 0x7709eb
        pc = 0x7709c6; continue;
      case 0x7709c6:
        R.ecx = (R.m.u32(((R.esp + 0x158) | 0) >>> 0)) | 0; // 7709c6: mov ecx, dword ptr [esp + 0x158]
        R.edx = (R.m.u32(((R.esp + 0x15c) | 0) >>> 0)) | 0; // 7709cd: mov edx, dword ptr [esp + 0x15c]
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 7709d4: lea eax, [esp + 0x48]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x1); // 7709d8: mov dword ptr [esp + 0x34], 1
        R.push((R.eax >>> 0)); // 7709e0: push eax
        R.push((R.ecx >>> 0)); // 7709e1: push ecx
        R.push((R.edx >>> 0)); // 7709e2: push edx
        R.call(0x7e4750, { n: 3, thisEcx: false, calleeClean: false }); // 7709e3: call 0x7e4750
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7709e8: add esp, 0xc
        pc = 0x7709eb; continue;
      case 0x7709eb:
        R.eax = (((R.esp + 0x13) | 0)) | 0; // 7709eb: lea eax, [esp + 0x13]
        R.ecx = (((R.esp + 0x68) | 0)) | 0; // 7709ef: lea ecx, [esp + 0x68]
        R.push((R.eax >>> 0)); // 7709f3: push eax
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 7709f4: lea edx, [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 7709f8: push ecx
        R.push((R.edx >>> 0)); // 7709f9: push edx
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, 0x0); // 7709fa: mov byte ptr [esp + 0x1f], 0
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 7709ff: call 0x7e4de0
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 770a04: mov eax, dword ptr [esi + 0x39]
        R.ecx = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 770a07: mov ecx, dword ptr [ebp + 0x39]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 770a0a: add esp, 0xc
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 770a0d: cmp eax, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770a0f: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770a13: mov cl, al
        if (!R.zf) { pc = 0x770a79; continue; } // 770a15: jne 0x770a79
        pc = 0x770a17; continue;
      case 0x770a17:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 770a17: mov edx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770a19: inc al
        R.push((R.edx >>> 0)); // 770a1b: push edx
        R.push((R.ecx >>> 0)); // 770a1c: push ecx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 770a1d: lea ecx, [esp + 0x70]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770a21: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770a25: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770a2a: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770a2e: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770a30: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770a32: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 770a36: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 770a39: mov edx, dword ptr [eax + 0x33]
        R.push((R.edx >>> 0)); // 770a3c: push edx
        R.push((R.ecx >>> 0)); // 770a3d: push ecx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 770a3e: lea ecx, [esp + 0x70]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770a42: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770a47: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770a4b: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770a4d: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770a4f: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 770a53: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 770a56: mov edx, dword ptr [eax + 0x33]
        R.push((R.edx >>> 0)); // 770a59: push edx
        R.push((R.ecx >>> 0)); // 770a5a: push ecx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 770a5b: lea ecx, [esp + 0x70]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770a5f: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770a64: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770a68: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770a6a: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770a6c: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 770a70: mov eax, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 770a73: mov edx, dword ptr [eax + 0x33]
        R.push((R.edx >>> 0)); // 770a76: push edx
        pc = 0x770ac9; continue; // 770a77: jmp 0x770ac9
      case 0x770a79:
        R.push(0xffffffff); // 770a79: push -1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770a7b: inc al
        R.push((R.ecx >>> 0)); // 770a7d: push ecx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 770a7e: lea ecx, [esp + 0x70]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770a82: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770a86: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770a8b: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 770a8f: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770a91: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770a93: inc al
        R.push((R.ecx >>> 0)); // 770a95: push ecx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 770a96: lea ecx, [esp + 0x70]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770a9a: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770a9e: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770aa3: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 770aa7: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770aa9: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770aab: inc al
        R.push((R.ecx >>> 0)); // 770aad: push ecx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 770aae: lea ecx, [esp + 0x70]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770ab2: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770ab6: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770abb: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 770abf: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770ac1: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770ac3: inc al
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770ac5: mov byte ptr [esp + 0x17], al
        pc = 0x770ac9; continue;
      case 0x770ac9:
        R.push((R.ecx >>> 0)); // 770ac9: push ecx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 770aca: lea ecx, [esp + 0x70]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770ace: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770ad3: mov al, byte ptr [esp + 0x13]
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 770ad7: movsx esi, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770ada: mov cl, al
        R.push((R.esi >>> 0)); // 770adc: push esi
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770add: inc al
        R.push((R.ecx >>> 0)); // 770adf: push ecx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 770ae0: lea ecx, [esp + 0x70]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770ae4: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770ae8: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770aed: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770af1: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770af3: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770af5: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 770af9: mov eax, dword ptr [ebp + 0x39]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 770afc: mov edx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 770afe: push edx
        R.push((R.ecx >>> 0)); // 770aff: push ecx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 770b00: lea ecx, [esp + 0x70]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770b04: call 0x785790
        R.edi = (((R.esi + -0x1) | 0)) | 0; // 770b09: lea edi, [esi - 1]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 770b0c: mov al, 1
        R.sub((R.edi >>> 0), 0x1, 32); // 770b0e: cmp edi, 1
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770b11: mov byte ptr [esp + 0x15], al
        if (R.cLE) { pc = 0x770b8b; continue; } // 770b15: jle 0x770b8b
        pc = 0x770b17; continue;
      case 0x770b17:
        pc = 0x770b1d; continue; // 770b17: jmp 0x770b1d
      case 0x770b19:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770b19: mov al, byte ptr [esp + 0x15]
        pc = 0x770b1d; continue;
      case 0x770b1d:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 770b1d: cmp al, 3
        if (!R.cL) { pc = 0x770b8b; continue; } // 770b1f: jge 0x770b8b
        pc = 0x770b21; continue;
      case 0x770b21:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770b21: mov dl, byte ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770b25: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770b27: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 770b29: cmp cl, dl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 770b2b: mov byte ptr [esp + 0x17], cl
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770b2f: mov bl, cl
        if (!R.cL) { pc = 0x770b80; continue; } // 770b31: jge 0x770b80
        pc = 0x770b33; continue;
      case 0x770b33:
        pc = 0x770b39; continue; // 770b33: jmp 0x770b39
      case 0x770b35:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770b35: mov al, byte ptr [esp + 0x15]
        pc = 0x770b39; continue;
      case 0x770b39:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 770b39: cmp bl, 4
        if (!R.cL) { pc = 0x770b80; continue; } // 770b3c: jge 0x770b80
        pc = 0x770b3e; continue;
      case 0x770b3e:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 770b3e: movsx eax, al
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 770b41: movsx ecx, bl
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 770b44: shl eax, 2
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 770b47: shl ecx, 2
        R.edx = (R.m.u32(((R.esp + R.eax + 0x18) | 0) >>> 0)) | 0; // 770b4a: mov edx, dword ptr [esp + eax + 0x18]
        R.esi = (R.m.u32(((R.esp + R.ecx + 0x18) | 0) >>> 0)) | 0; // 770b4e: mov esi, dword ptr [esp + ecx + 0x18]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 770b52: cmp edx, esi
        if (!R.cL) { pc = 0x770b72; continue; } // 770b54: jge 0x770b72
        pc = 0x770b56; continue;
      case 0x770b56:
        R.m.w32(((R.esp + R.eax + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 770b56: mov dword ptr [esp + eax + 0x18], esi
        R.esi = (R.m.u32(((R.esp + R.ecx + 0x38) | 0) >>> 0)) | 0; // 770b5a: mov esi, dword ptr [esp + ecx + 0x38]
        R.m.w32(((R.esp + R.ecx + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 770b5e: mov dword ptr [esp + ecx + 0x18], edx
        R.edx = (R.m.u32(((R.esp + R.eax + 0x38) | 0) >>> 0)) | 0; // 770b62: mov edx, dword ptr [esp + eax + 0x38]
        R.ecx = (((R.esp + R.ecx + 0x38) | 0)) | 0; // 770b66: lea ecx, [esp + ecx + 0x38]
        R.eax = (((R.esp + R.eax + 0x38) | 0)) | 0; // 770b6a: lea eax, [esp + eax + 0x38]
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 770b6e: mov dword ptr [eax], esi
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 770b70: mov dword ptr [ecx], edx
        pc = 0x770b72; continue;
      case 0x770b72:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770b72: mov al, byte ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770b76: mov cl, byte ptr [esp + 0x17]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770b7a: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 770b7c: cmp bl, al
        if (R.cL) { pc = 0x770b35; continue; } // 770b7e: jl 0x770b35
        pc = 0x770b80; continue;
      case 0x770b80:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 770b80: movsx eax, cl
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 770b83: cmp eax, edi
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 770b85: mov byte ptr [esp + 0x15], cl
        if (R.cL) { pc = 0x770b19; continue; } // 770b89: jl 0x770b19
        pc = 0x770b8b; continue;
      case 0x770b8b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 770b8b: xor bl, bl
        pc = 0x770b8d; continue;
      case 0x770b8d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770b8d: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 770b91: cmp al, 4
        if (R.cLE) { pc = 0x770b97; continue; } // 770b93: jle 0x770b97
        pc = 0x770b95; continue;
      case 0x770b95:
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 770b95: mov al, 4
        pc = 0x770b97; continue;
      case 0x770b97:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 770b97: cmp bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770b99: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770b9d: mov cl, al
        if (!R.cL) { pc = 0x770c19; continue; } // 770b9f: jge 0x770c19
        pc = 0x770ba1; continue;
      case 0x770ba1:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 770ba1: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770ba4: inc al
        R.esi = (R.m.u32(((R.esp + R.edx * 4 + 0x38) | 0) >>> 0)) | 0; // 770ba6: mov esi, dword ptr [esp + edx*4 + 0x38]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770baa: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 770bae: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 770bb0: push eax
        R.push((R.ecx >>> 0)); // 770bb1: push ecx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 770bb2: lea ecx, [esp + 0x70]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770bb6: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770bbb: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770bbf: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770bc1: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770bc3: mov byte ptr [esp + 0x13], al
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 770bc7: mov edx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 770bca: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 770bcd: push eax
        R.push((R.ecx >>> 0)); // 770bce: push ecx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 770bcf: lea ecx, [esp + 0x70]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770bd3: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770bd8: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770bdc: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770bde: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770be0: mov byte ptr [esp + 0x13], al
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 770be4: mov edx, dword ptr [esi + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 770be7: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 770bea: push eax
        R.push((R.ecx >>> 0)); // 770beb: push ecx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 770bec: lea ecx, [esp + 0x70]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770bf0: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770bf5: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770bf9: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770bfb: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770bfd: mov byte ptr [esp + 0x13], al
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 770c01: mov edx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 770c04: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 770c07: push eax
        R.push((R.ecx >>> 0)); // 770c08: push ecx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 770c09: lea ecx, [esp + 0x70]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770c0d: call 0x785790
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770c12: inc bl
        pc = 0x770b8d; continue; // 770c14: jmp 0x770b8d
      case 0x770c19:
        R.push(0x420e9); // 770c19: push 0x420e9
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770c1e: inc al
        R.push((R.ecx >>> 0)); // 770c20: push ecx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 770c21: lea ecx, [esp + 0x70]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770c25: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770c29: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770c2e: mov al, byte ptr [esp + 0x13]
        R.push(0x2); // 770c32: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770c34: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770c36: inc al
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770c38: mov byte ptr [esp + 0x17], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 770c3c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 770c41: add esp, 4
        R.ecx = (((R.esp + 0x68) | 0)) | 0; // 770c44: lea ecx, [esp + 0x68]
        R.push((R.eax >>> 0)); // 770c48: push eax
        R.push((R.ebx >>> 0)); // 770c49: push ebx
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770c4a: call 0x785790
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 770c4f: xor bl, bl
        pc = 0x770c51; continue;
      case 0x770c51:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770c51: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 770c55: cmp al, 4
        if (R.cLE) { pc = 0x770c5b; continue; } // 770c57: jle 0x770c5b
        pc = 0x770c59; continue;
      case 0x770c59:
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 770c59: mov al, 4
        pc = 0x770c5b; continue;
      case 0x770c5b:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 770c5b: cmp bl, al
        if (!R.cL) { pc = 0x770c81; continue; } // 770c5d: jge 0x770c81
        pc = 0x770c5f; continue;
      case 0x770c5f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770c5f: mov al, byte ptr [esp + 0x13]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 770c63: movsx edx, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 770c66: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770c68: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770c6a: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esp + R.edx * 4 + 0x18) | 0) >>> 0)) | 0; // 770c6e: mov eax, dword ptr [esp + edx*4 + 0x18]
        R.push((R.eax >>> 0)); // 770c72: push eax
        R.push((R.ecx >>> 0)); // 770c73: push ecx
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 770c74: lea ecx, [esp + 0x70]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770c78: call 0x785790
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770c7d: inc bl
        pc = 0x770c51; continue; // 770c7f: jmp 0x770c51
      case 0x770c81:
        R.ecx = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 770c81: mov ecx, dword ptr [ebp + 0x39]
        R.edx = (((R.esp + 0x68) | 0)) | 0; // 770c84: lea edx, [esp + 0x68]
        R.push((R.ecx >>> 0)); // 770c88: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 770c89: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 770c8f: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 770c90: call 0x7861e0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770c95: mov bl, byte ptr [esp + 0x16c]
        R.m.w8(((R.esp + 0x150) | 0) >>> 0, 0x0); // 770c9c: mov byte ptr [esp + 0x150], 0
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 770ca4: xor edi, edi
        pc = 0x770ca6; continue;
      case 0x770ca6:
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 770ca6: mov esi, dword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 770caa: mov al, byte ptr [esp + 0x16]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 770cae: add esi, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 770cb1: inc al
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 770cb3: mov byte ptr [esp + 0x16], al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 770cb7: dec al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 770cb9: cmp al, bl
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 770cbb: mov dword ptr [esp + 0x30], esi
        if (R.cL) { pc = 0x770728; continue; } // 770cbf: jl 0x770728
        pc = 0x770cc5; continue;
      case 0x770cc5:
        R.ebp = (R.pop()) | 0; // 770cc5: pop ebp
        pc = 0x770cc6; continue;
      case 0x770cc6:
        R.ecx = (R.m.u32(((R.esp + 0x144) | 0) >>> 0)) | 0; // 770cc6: mov ecx, dword ptr [esp + 0x144]
        R.edi = (R.pop()) | 0; // 770ccd: pop edi
        R.esi = (R.pop()) | 0; // 770cce: pop esi
        R.ebx = (R.pop()) | 0; // 770ccf: pop ebx
        /* fs */ // 770cd0: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x144, 32)) | 0; // 770cd7: add esp, 0x144
        return R.ret(6); // 770cdd: ret 0x18
      default: throw new Error(`f_7706c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
