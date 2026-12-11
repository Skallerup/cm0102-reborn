// 0x700420 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6c38c0=1tc, 713d90=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_700bb4_1u = [0x0, 0x4, 0x1, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x2, 0x3, 0x90, 0x90, 0x90, 0x81, 0xec, 0x14, 0x2, 0x0, 0x0, 0x53, 0x55, 0x56, 0x8b, 0xf1, 0x57, 0x8a, 0x56, 0x27, 0x8b, 0x8e, 0x9e, 0x1, 0x0, 0x0, 0x84, 0xd2, 0xf, 0x94, 0xc0, 0x50, 0xe8, 0x20, 0xd5, 0xfc, 0xff, 0x8b, 0xf8, 0x8a, 0x86, 0xb, 0x1, 0x0, 0x0, 0xb3, 0xfb, 0x89, 0x7c, 0x24, 0x1c, 0x2a, 0xd8, 0x8a, 0x87, 0x3, 0x1, 0x0, 0x0, 0xd0, 0xe3, 0x3c, 0xb, 0xc6, 0x44, 0x24, 0x12, 0x0, 0xc6, 0x44, 0x24, 0x23, 0x0, 0x88, 0x5c, 0x24, 0x13, 0x74, 0x29, 0x84, 0xc0, 0x74, 0x25, 0x8b, 0x8f, 0x9e, 0x1, 0x0, 0x0, 0x85, 0xc9, 0x74, 0x1b, 0x57, 0xe8, 0x92, 0x2c, 0xfc, 0xff, 0x66, 0x3d, 0x1, 0x0, 0x75, 0xf, 0x8a, 0x9e, 0xb, 0x1, 0x0, 0x0, 0x80, 0xc3, 0x5, 0xd0, 0xe3, 0x88, 0x5c, 0x24, 0x13, 0xf, 0xbe, 0x86, 0x3, 0x1, 0x0, 0x0, 0xf, 0xbe, 0x8f, 0x3, 0x1, 0x0, 0x0, 0x2b, 0xc1, 0x99, 0x33, 0xc2, 0x2b, 0xc2, 0xf, 0xbe, 0x97, 0x2, 0x1, 0x0, 0x0, 0xf, 0xbe, 0xc0, 0x8d, 0xc, 0xc0, 0xf, 0xbe, 0x86, 0x2, 0x1, 0x0, 0x0, 0x2b, 0xc2, 0x99, 0x33, 0xc2, 0x2b, 0xc2, 0xf, 0xbe, 0xc0, 0x3, 0xc8, 0xd9, 0x4, 0x8d, 0x44, 0x5e, 0xa1, 0x0, 0xd8, 0x1d, 0x70, 0x8e, 0x96, 0x0, 0xdf, 0xe0, 0xf6, 0xc4, 0x1, 0x74, 0x20, 0x8b, 0x8f, 0x9e, 0x1, 0x0, 0x0, 0x85, 0xc9, 0x74, 0x16, 0x57, 0xe8, 0x24, 0x2c, 0xfc, 0xff, 0x66, 0x3d, 0x1, 0x0, 0x75, 0xa, 0x2a, 0x9e, 0xb, 0x1, 0x0, 0x0, 0x88, 0x5c, 0x24, 0x13, 0x8a, 0x46, 0x27, 0x8a, 0x9e, 0x3, 0x1, 0x0];

export function f_700420(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x700420;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x700420:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 700420: mov eax, dword ptr [esp + 0x18]
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 700424: sub esp, 8
        R.push((R.ebx >>> 0)); // 700427: push ebx
        R.push((R.ebp >>> 0)); // 700428: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 700429: mov ebp, dword ptr [esp + 0x24]
        R.push((R.esi >>> 0)); // 70042d: push esi
        R.push((R.edi >>> 0)); // 70042e: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 70042f: mov esi, ecx
        R.m.w8(((R.ebp) | 0) >>> 0, 0x0); // 700431: mov byte ptr [ebp], 0
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 700435: mov byte ptr [eax], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700438: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70043c: test al, al
        if (R.zf) { pc = 0x70044e; continue; } // 70043e: je 0x70044e
        pc = 0x700440; continue;
      case 0x700440:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x16a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 700440: mov cx, word ptr [esi + 0x16a]
        R.m.w16(((R.esp + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 700447: mov word ptr [esp + 0x2c], cx
        pc = 0x70045a; continue; // 70044c: jmp 0x70045a
      case 0x70044e:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x168) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70044e: mov dx, word ptr [esi + 0x168]
        R.m.w16(((R.esp + 0x2c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 700455: mov word ptr [esp + 0x2c], dx
        pc = 0x70045a; continue;
      case 0x70045a:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 70045a: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70045e: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 700464: movsx edx, byte ptr [ecx + 0x8ea8]
        R.edi = (((R.eax + 0xdc) | 0)) | 0; // 70046b: lea edi, [eax + 0xdc]
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 700471: movsx eax, byte ptr [esi + 0x103]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700478: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 70047a: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 70047b: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 70047d: sub eax, edx
        R.edx = (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) << 24 >> 24)) | 0; // 70047f: movsx edx, byte ptr [ecx + 0x8ea7]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700486: movsx eax, al
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 700489: lea ebx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 70048c: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700493: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 700495: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 700496: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700498: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70049a: movsx eax, al
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 70049d: add ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70049f: mov al, byte ptr [esi + 0x2b]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7004a2: cmp al, 1
        R.fpush(R.f32(((R.ebx * 4 + 0xa15e44) | 0))); // 7004a4: fld dword ptr [ebx*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 7004ab: fstp dword ptr [esp + 0x24]
        if (!R.cLE) { pc = 0x700b92; continue; } // 7004af: jg 0x700b92
        pc = 0x7004b5; continue;
      case 0x7004b5:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7004b5: test ecx, ecx
        if (R.zf) { pc = 0x700b92; continue; } // 7004b7: je 0x700b92
        pc = 0x7004bd; continue;
      case 0x7004bd:
        R.push((R.esi >>> 0)); // 7004bd: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7004be: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 7004c3: cmp ax, 1
        if (!R.zf) { pc = 0x700b92; continue; } // 7004c7: jne 0x700b92
        pc = 0x7004cd; continue;
      case 0x7004cd:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7004cd: mov bl, byte ptr [esp + 0x28]
        R.sub(((R.ebx >>> 0) & 0xff), 0x33, 8); // 7004d1: cmp bl, 0x33
        if (!R.zf) { pc = 0x7004f1; continue; } // 7004d4: jne 0x7004f1
        pc = 0x7004d6; continue;
      case 0x7004d6:
        R.edi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7004d6: movsx edi, di
        R.push((R.edi >>> 0)); // 7004d9: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7004da: call 0x90cfc0
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 7004df: sub edi, eax
        R.push((R.edi >>> 0)); // 7004e1: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7004e2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7004e7: add esp, 8
        R.edi = ((R.eax >>> 0)) | 0; // 7004ea: mov edi, eax
        pc = 0x700a4f; continue; // 7004ec: jmp 0x700a4f
      case 0x7004f1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7004f1: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7004f4: mov ecx, dword ptr [esp + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7004f8: cmp al, 1
        if (!R.zf) { pc = 0x70050f; continue; } // 7004fa: jne 0x70050f
        pc = 0x7004fc; continue;
      case 0x7004fc:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 7004fc: cmp byte ptr [esi + 0x103], cl
        if (!R.cL) { pc = 0x70050f; continue; } // 700502: jge 0x70050f
        pc = 0x700504; continue;
      case 0x700504:
        R.m.w8(((R.ebp) | 0) >>> 0, 0x1); // 700504: mov byte ptr [ebp], 1
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 700508: xor edi, edi
        pc = 0x700a4f; continue; // 70050a: jmp 0x700a4f
      case 0x70050f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70050f: test al, al
        if (!R.zf) { pc = 0x700526; continue; } // 700511: jne 0x700526
        pc = 0x700513; continue;
      case 0x700513:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 700513: cmp byte ptr [esi + 0x103], cl
        if (R.cLE) { pc = 0x700526; continue; } // 700519: jle 0x700526
        pc = 0x70051b; continue;
      case 0x70051b:
        R.m.w8(((R.ebp) | 0) >>> 0, 0x1); // 70051b: mov byte ptr [ebp], 1
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 70051f: xor edi, edi
        pc = 0x700a4f; continue; // 700521: jmp 0x700a4f
      case 0x700526:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 700526: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700528: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x700551; continue; } // 70052e: jne 0x700551
        pc = 0x700530; continue;
      case 0x700530:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 700530: cmp al, 2
        if (R.cL) { pc = 0x700567; continue; } // 700532: jl 0x700567
        pc = 0x700534; continue;
      case 0x700534:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 700534: cmp al, 6
        if (!R.cLE) { pc = 0x700567; continue; } // 700536: jg 0x700567
        pc = 0x700538; continue;
      case 0x700538:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700538: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 70053e: cmp al, 0xa
        if (R.cL) { pc = 0x700567; continue; } // 700540: jl 0x700567
        pc = 0x700542; continue;
      case 0x700542:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 700542: cmp al, 0xb
        if (R.cLE) { pc = 0x700572; continue; } // 700544: jle 0x700572
        pc = 0x700546; continue;
      case 0x700546:
        R.m.w8(((R.ebp) | 0) >>> 0, 0x3); // 700546: mov byte ptr [ebp], 3
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 70054a: xor edi, edi
        pc = 0x700a4f; continue; // 70054c: jmp 0x700a4f
      case 0x700551:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 700551: cmp al, 2
        if (R.cL) { pc = 0x700567; continue; } // 700553: jl 0x700567
        pc = 0x700555; continue;
      case 0x700555:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 700555: cmp al, 6
        if (!R.cLE) { pc = 0x700567; continue; } // 700557: jg 0x700567
        pc = 0x700559; continue;
      case 0x700559:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700559: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70055f: test al, al
        if (R.cL) { pc = 0x700567; continue; } // 700561: jl 0x700567
        pc = 0x700563; continue;
      case 0x700563:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 700563: cmp al, 1
        if (R.cLE) { pc = 0x700572; continue; } // 700565: jle 0x700572
        pc = 0x700567; continue;
      case 0x700567:
        R.m.w8(((R.ebp) | 0) >>> 0, 0x3); // 700567: mov byte ptr [ebp], 3
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 70056b: xor edi, edi
        pc = 0x700a4f; continue; // 70056d: jmp 0x700a4f
      case 0x700572:
        R.push((R.ecx >>> 0)); // 700572: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 700573: mov ecx, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 700577: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 700578: mov ecx, esi
        R.call(0x713d90, { n: 2, thisEcx: true, calleeClean: true }); // 70057a: call 0x713d90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70057f: test al, al
        if (!R.zf) { pc = 0x700602; continue; } // 700581: jne 0x700602
        pc = 0x700583; continue;
      case 0x700583:
        R.m.w8(((R.ebp) | 0) >>> 0, 0x2); // 700583: mov byte ptr [ebp], 2
        R.edx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 700587: movsx edx, word ptr [esi + 0x3b]
        R.push((R.edx >>> 0)); // 70058b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70058c: call 0x90cfc0
        R.push(0x11d); // 700591: push 0x11d
        R.ebx = ((R.eax >>> 0)) | 0; // 700596: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700598: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 70059d: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7005a0: cmp ebx, eax
        if (R.cLE) { pc = 0x7005eb; continue; } // 7005a2: jle 0x7005eb
        pc = 0x7005a4; continue;
      case 0x7005a4:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7005a4: movsx eax, di
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 7005a7: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 7005ab: fild dword ptr [esp + 0x28]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 7005af: fst qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.7; // 7005b3: fmul qword ptr [0x968e40]
        R.ftol(); // 7005b9: call 0x945640
        R.push((R.eax >>> 0)); // 7005be: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7005bf: call 0x90cfc0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 7005c4: mov dword ptr [esp + 0x2c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7005c8: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 7005cb: fild dword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7005cf: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.3; // 7005d3: fmul qword ptr [0x968e80]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 7005d9: faddp st(1)
        R.ftol(); // 7005db: call 0x945640
        R.edi = (((R.eax + -0xc8) | 0)) | 0; // 7005e0: lea edi, [eax - 0xc8]
        pc = 0x700a4f; continue; // 7005e6: jmp 0x700a4f
      case 0x7005eb:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7005eb: movsx ecx, di
        R.push((R.ecx >>> 0)); // 7005ee: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7005ef: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7005f4: add esp, 4
        R.edi = (((R.eax + -0xc8) | 0)) | 0; // 7005f7: lea edi, [eax - 0xc8]
        pc = 0x700a4f; continue; // 7005fd: jmp 0x700a4f
      case 0x700602:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700602: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 700608: cmp al, 0xb
        if (R.zf) { pc = 0x70089f; continue; } // 70060a: je 0x70089f
        pc = 0x700610; continue;
      case 0x700610:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 700610: test al, al
        if (R.zf) { pc = 0x70089f; continue; } // 700612: je 0x70089f
        pc = 0x700618; continue;
      case 0x700618:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700618: movsx eax, bl
        R.eax = (R.add((R.eax >>> 0), 0xfffffffd, 32)) | 0; // 70061b: add eax, -3
        R.sub((R.eax >>> 0), 0x18, 32); // 70061e: cmp eax, 0x18
        if (!R.cBE) { pc = 0x7007fc; continue; } // 700621: ja 0x7007fc
        pc = 0x700627; continue;
      case 0x700627:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 700627: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_700bb4_1u, 0x700bb4, 1, ((R.eax + 0x700bb4) | 0))) & 0xff) << 0)) | 0; // 700629: mov dl, byte ptr [eax + 0x700bb4]
        pc = [0x700636, 0x7006af, 0x700715, 0x700792, 0x7007fc][R.edx >>> 0]; continue; // 70062f: jmp dword ptr [edx*4 + 0x700ba0]
      case 0x700636:
        R.eax = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 700636: movsx eax, word ptr [esi + 0x3b]
        R.push((R.eax >>> 0)); // 70063a: push eax
        R.edi = (R.add((R.edi >>> 0), 0xffffff6a, 32)) | 0; // 70063b: add edi, 0xffffff6a
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700641: call 0x90cfc0
        R.push(0x11d); // 700646: push 0x11d
        R.ebx = ((R.eax >>> 0)) | 0; // 70064b: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70064d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 700652: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 700655: cmp ebx, eax
        if (R.cLE) { pc = 0x70069c; continue; } // 700657: jle 0x70069c
        pc = 0x700659; continue;
      case 0x700659:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 700659: movsx ecx, di
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 70065c: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 700660: fild dword ptr [esp + 0x28]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 700664: fst qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.7; // 700668: fmul qword ptr [0x968e40]
        R.ftol(); // 70066e: call 0x945640
        R.push((R.eax >>> 0)); // 700673: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700674: call 0x90cfc0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 700679: mov dword ptr [esp + 0x2c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70067d: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 700680: fild dword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 700684: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.3; // 700688: fmul qword ptr [0x968e80]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 70068e: faddp st(1)
        R.ftol(); // 700690: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 700695: mov edi, eax
        pc = 0x700a4f; continue; // 700697: jmp 0x700a4f
      case 0x70069c:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70069c: movsx edx, di
        R.push((R.edx >>> 0)); // 70069f: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7006a0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7006a5: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 7006a8: mov edi, eax
        pc = 0x700a4f; continue; // 7006aa: jmp 0x700a4f
      case 0x7006af:
        R.eax = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 7006af: movsx eax, word ptr [esi + 0x3b]
        R.push((R.eax >>> 0)); // 7006b3: push eax
        R.edi = (R.add((R.edi >>> 0), 0xffffff6a, 32)) | 0; // 7006b4: add edi, 0xffffff6a
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7006ba: call 0x90cfc0
        R.push(0x11d); // 7006bf: push 0x11d
        R.ebx = ((R.eax >>> 0)) | 0; // 7006c4: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7006c6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7006cb: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7006ce: cmp ebx, eax
        if (R.cLE) { pc = 0x70069c; continue; } // 7006d0: jle 0x70069c
        pc = 0x7006d2; continue;
      case 0x7006d2:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7006d2: movsx ecx, di
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 7006d5: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 7006d9: fild dword ptr [esp + 0x28]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 7006dd: fst qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.7; // 7006e1: fmul qword ptr [0x968e40]
        R.ftol(); // 7006e7: call 0x945640
        R.push((R.eax >>> 0)); // 7006ec: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7006ed: call 0x90cfc0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 7006f2: mov dword ptr [esp + 0x2c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7006f6: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 7006f9: fild dword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7006fd: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.3; // 700701: fmul qword ptr [0x968e80]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 700707: faddp st(1)
        R.ftol(); // 700709: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 70070e: mov edi, eax
        pc = 0x700a4f; continue; // 700710: jmp 0x700a4f
      case 0x700715:
        R.m.w8(((R.ebp) | 0) >>> 0, 0x4); // 700715: mov byte ptr [ebp], 4
        R.edi = (R.add((R.edi >>> 0), 0xffffff6a, 32)) | 0; // 700719: add edi, 0xffffff6a
        R.eax = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 70071f: movsx eax, word ptr [esi + 0x3b]
        R.push((R.eax >>> 0)); // 700723: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700724: call 0x90cfc0
        R.push(0x11d); // 700729: push 0x11d
        R.ebx = ((R.eax >>> 0)) | 0; // 70072e: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700730: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 700735: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 700738: cmp ebx, eax
        if (R.cLE) { pc = 0x70077f; continue; } // 70073a: jle 0x70077f
        pc = 0x70073c; continue;
      case 0x70073c:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70073c: movsx ecx, di
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 70073f: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 700743: fild dword ptr [esp + 0x28]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 700747: fst qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.7; // 70074b: fmul qword ptr [0x968e40]
        R.ftol(); // 700751: call 0x945640
        R.push((R.eax >>> 0)); // 700756: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700757: call 0x90cfc0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 70075c: mov dword ptr [esp + 0x2c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 700760: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 700763: fild dword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 700767: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.3; // 70076b: fmul qword ptr [0x968e80]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 700771: faddp st(1)
        R.ftol(); // 700773: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 700778: mov edi, eax
        pc = 0x7009ba; continue; // 70077a: jmp 0x7009ba
      case 0x70077f:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70077f: movsx edx, di
        R.push((R.edx >>> 0)); // 700782: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700783: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 700788: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 70078b: mov edi, eax
        pc = 0x7009ba; continue; // 70078d: jmp 0x7009ba
      case 0x700792:
        R.m.w8(((R.ebp) | 0) >>> 0, 0x4); // 700792: mov byte ptr [ebp], 4
        R.edi = (R.add((R.edi >>> 0), 0xffffff38, 32)) | 0; // 700796: add edi, 0xffffff38
        R.eax = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 70079c: movsx eax, word ptr [esi + 0x3b]
        R.push((R.eax >>> 0)); // 7007a0: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7007a1: call 0x90cfc0
        R.push(0x11d); // 7007a6: push 0x11d
        R.ebx = ((R.eax >>> 0)) | 0; // 7007ab: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7007ad: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7007b2: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7007b5: cmp ebx, eax
        if (R.cLE) { pc = 0x70077f; continue; } // 7007b7: jle 0x70077f
        pc = 0x7007b9; continue;
      case 0x7007b9:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7007b9: movsx ecx, di
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 7007bc: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 7007c0: fild dword ptr [esp + 0x28]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 7007c4: fst qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.7; // 7007c8: fmul qword ptr [0x968e40]
        R.ftol(); // 7007ce: call 0x945640
        R.push((R.eax >>> 0)); // 7007d3: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7007d4: call 0x90cfc0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 7007d9: mov dword ptr [esp + 0x2c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7007dd: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 7007e0: fild dword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7007e4: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.3; // 7007e8: fmul qword ptr [0x968e80]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 7007ee: faddp st(1)
        R.ftol(); // 7007f0: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 7007f5: mov edi, eax
        pc = 0x7009ba; continue; // 7007f7: jmp 0x7009ba
      case 0x7007fc:
        R.eax = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 7007fc: movsx eax, word ptr [esi + 0x3b]
        R.push((R.eax >>> 0)); // 700800: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700801: call 0x90cfc0
        R.push(0x11d); // 700806: push 0x11d
        R.ebx = ((R.eax >>> 0)) | 0; // 70080b: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70080d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 700812: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 700815: cmp ebx, eax
        if (R.cLE) { pc = 0x700857; continue; } // 700817: jle 0x700857
        pc = 0x700819; continue;
      case 0x700819:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 700819: movsx ecx, di
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 70081c: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 700820: fild dword ptr [esp + 0x28]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 700824: fst qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.7; // 700828: fmul qword ptr [0x968e40]
        R.ftol(); // 70082e: call 0x945640
        R.push((R.eax >>> 0)); // 700833: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700834: call 0x90cfc0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 700839: mov dword ptr [esp + 0x2c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70083d: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 700840: fild dword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 700844: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.3; // 700848: fmul qword ptr [0x968e80]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 70084e: faddp st(1)
        R.ftol(); // 700850: call 0x945640
        pc = 0x700863; continue; // 700855: jmp 0x700863
      case 0x700857:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 700857: movsx edx, di
        R.push((R.edx >>> 0)); // 70085a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70085b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 700860: add esp, 4
        pc = 0x700863; continue;
      case 0x700863:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 700863: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 2.1); R.fpop(); // 700867: fcomp qword ptr [0x96d700]
        R.edi = ((R.eax >>> 0)) | 0; // 70086d: mov edi, eax
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 70086f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 700871: test ah, 0x41
        if (!R.zf) { pc = 0x700a4f; continue; } // 700874: jne 0x700a4f
        pc = 0x70087a; continue;
      case 0x70087a:
        R.eax = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 70087a: movsx eax, word ptr [esi + 0x3b]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 70087e: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 700882: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * -0.35; // 700886: fmul qword ptr [0x96d7c8]
        R.ftol(); // 70088c: call 0x945640
        R.ecx = (0xa) | 0; // 700891: mov ecx, 0xa
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 700896: sub ecx, eax
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 700898: add edi, ecx
        pc = 0x700a4f; continue; // 70089a: jmp 0x700a4f
      case 0x70089f:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70089f: movsx eax, bl
        R.eax = (R.sub((R.eax >>> 0), 0x1a, 32)) | 0; // 7008a2: sub eax, 0x1a
        if (R.zf) { pc = 0x7009d1; continue; } // 7008a5: je 0x7009d1
        pc = 0x7008ab; continue;
      case 0x7008ab:
        R.edx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 7008ab: movsx edx, word ptr [esi + 0x3b]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7008af: dec eax
        R.push((R.edx >>> 0)); // 7008b0: push edx
        if (R.zf) { pc = 0x700955; continue; } // 7008b1: je 0x700955
        pc = 0x7008b7; continue;
      case 0x7008b7:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7008b7: call 0x90cfc0
        R.push(0x11d); // 7008bc: push 0x11d
        R.ebx = ((R.eax >>> 0)) | 0; // 7008c1: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7008c3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7008c8: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7008cb: cmp ebx, eax
        if (R.cLE) { pc = 0x70090d; continue; } // 7008cd: jle 0x70090d
        pc = 0x7008cf; continue;
      case 0x7008cf:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7008cf: movsx eax, di
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 7008d2: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 7008d6: fild dword ptr [esp + 0x28]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 7008da: fst qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.7; // 7008de: fmul qword ptr [0x968e40]
        R.ftol(); // 7008e4: call 0x945640
        R.push((R.eax >>> 0)); // 7008e9: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7008ea: call 0x90cfc0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 7008ef: mov dword ptr [esp + 0x2c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7008f3: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 7008f6: fild dword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7008fa: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.3; // 7008fe: fmul qword ptr [0x968e80]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 700904: faddp st(1)
        R.ftol(); // 700906: call 0x945640
        pc = 0x700919; continue; // 70090b: jmp 0x700919
      case 0x70090d:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70090d: movsx ecx, di
        R.push((R.ecx >>> 0)); // 700910: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700911: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 700916: add esp, 4
        pc = 0x700919; continue;
      case 0x700919:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 700919: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 2.1); R.fpop(); // 70091d: fcomp qword ptr [0x96d700]
        R.edi = ((R.eax >>> 0)) | 0; // 700923: mov edi, eax
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 700925: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 700927: test ah, 0x41
        if (!R.zf) { pc = 0x700a4f; continue; } // 70092a: jne 0x700a4f
        pc = 0x700930; continue;
      case 0x700930:
        R.edx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 700930: movsx edx, word ptr [esi + 0x3b]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 700934: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 700938: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * -0.35; // 70093c: fmul qword ptr [0x96d7c8]
        R.ftol(); // 700942: call 0x945640
        R.ecx = (0xa) | 0; // 700947: mov ecx, 0xa
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 70094c: sub ecx, eax
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 70094e: add edi, ecx
        pc = 0x700a4f; continue; // 700950: jmp 0x700a4f
      case 0x700955:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700955: call 0x90cfc0
        R.push(0x11d); // 70095a: push 0x11d
        R.ebx = ((R.eax >>> 0)) | 0; // 70095f: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700961: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 700966: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 700969: cmp ebx, eax
        if (R.cLE) { pc = 0x7009ab; continue; } // 70096b: jle 0x7009ab
        pc = 0x70096d; continue;
      case 0x70096d:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70096d: movsx eax, di
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 700970: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 700974: fild dword ptr [esp + 0x28]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 700978: fst qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.7; // 70097c: fmul qword ptr [0x968e40]
        R.ftol(); // 700982: call 0x945640
        R.push((R.eax >>> 0)); // 700987: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700988: call 0x90cfc0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 70098d: mov dword ptr [esp + 0x2c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 700991: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 700994: fild dword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 700998: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.3; // 70099c: fmul qword ptr [0x968e80]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 7009a2: faddp st(1)
        R.ftol(); // 7009a4: call 0x945640
        pc = 0x7009b7; continue; // 7009a9: jmp 0x7009b7
      case 0x7009ab:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7009ab: movsx ecx, di
        R.push((R.ecx >>> 0)); // 7009ae: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7009af: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7009b4: add esp, 4
        pc = 0x7009b7; continue;
      case 0x7009b7:
        R.edi = (((R.eax + 0x7d) | 0)) | 0; // 7009b7: lea edi, [eax + 0x7d]
        pc = 0x7009ba; continue;
      case 0x7009ba:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 7009ba: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 1.0); R.fpop(); // 7009be: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7009c4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7009c6: test ah, 1
        if (R.zf) { pc = 0x700a4f; continue; } // 7009c9: je 0x700a4f
        pc = 0x7009cf; continue;
      case 0x7009cf:
        pc = 0x700a4c; continue; // 7009cf: jmp 0x700a4c
      case 0x7009d1:
        R.edx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 7009d1: movsx edx, word ptr [esi + 0x3b]
        R.push((R.edx >>> 0)); // 7009d5: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7009d6: call 0x90cfc0
        R.push(0x11d); // 7009db: push 0x11d
        R.ebx = ((R.eax >>> 0)) | 0; // 7009e0: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7009e2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7009e7: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7009ea: cmp ebx, eax
        if (R.cLE) { pc = 0x700a2c; continue; } // 7009ec: jle 0x700a2c
        pc = 0x7009ee; continue;
      case 0x7009ee:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7009ee: movsx eax, di
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 7009f1: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 7009f5: fild dword ptr [esp + 0x28]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 7009f9: fst qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.7; // 7009fd: fmul qword ptr [0x968e40]
        R.ftol(); // 700a03: call 0x945640
        R.push((R.eax >>> 0)); // 700a08: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700a09: call 0x90cfc0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 700a0e: mov dword ptr [esp + 0x2c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 700a12: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 700a15: fild dword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 700a19: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.3; // 700a1d: fmul qword ptr [0x968e80]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 700a23: faddp st(1)
        R.ftol(); // 700a25: call 0x945640
        pc = 0x700a38; continue; // 700a2a: jmp 0x700a38
      case 0x700a2c:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 700a2c: movsx ecx, di
        R.push((R.ecx >>> 0)); // 700a2f: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700a30: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 700a35: add esp, 4
        pc = 0x700a38; continue;
      case 0x700a38:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 700a38: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 1.0); R.fpop(); // 700a3c: fcomp qword ptr [0x967890]
        R.edi = (((R.eax + 0x4b) | 0)) | 0; // 700a42: lea edi, [eax + 0x4b]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 700a45: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 700a47: test ah, 1
        if (R.zf) { pc = 0x700a4f; continue; } // 700a4a: je 0x700a4f
        pc = 0x700a4c; continue;
      case 0x700a4c:
        R.edi = (R.add((R.edi >>> 0), 0x64, 32)) | 0; // 700a4c: add edi, 0x64
        pc = 0x700a4f; continue;
      case 0x700a4f:
        R.fpush(R.f32(((R.esi + 0xd1) | 0))); // 700a4f: fld dword ptr [esi + 0xd1]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 700a55: xor eax, eax
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 700a57: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700a5d: mov al, byte ptr [esi + 0xf]
        R.st[0] = R.st[0] + R.st[0]; // 700a60: fadd st(0), st(0)
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 700a62: mov dword ptr [esp + 0x28], eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8eaa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700a66: mov bl, byte ptr [edx + 0x8eaa]
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 700a6c: fild dword ptr [esp + 0x28]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 700a70: faddp st(1)
        R.st[0] = R.st[0] + 10.0; // 700a72: fadd qword ptr [0x9688b0]
        R.ftol(); // 700a78: call 0x945640
        R.push((R.eax >>> 0)); // 700a7d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700a7e: call 0x90cfc0
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 700a83: fld dword ptr [esp + 0x28]
        R.st[0] = 2.0 - R.st[0]; // 700a87: fsubr qword ptr [0x968950]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700a8d: movsx ecx, bl
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 700a90: mov dword ptr [esp + 0x28], ecx
        R.ebp = ((R.eax >>> 0)) | 0; // 700a94: mov ebp, eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 700a96: fild dword ptr [esp + 0x28]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 700a9a: fmulp st(1)
        R.st[0] = R.st[0] * 10.0; // 700a9c: fmul qword ptr [0x9688b0]
        R.ftol(); // 700aa2: call 0x945640
        R.push((R.eax >>> 0)); // 700aa7: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700aa8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 700aad: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 700ab0: cmp ebp, eax
        if (R.cLE) { pc = 0x700adf; continue; } // 700ab2: jle 0x700adf
        pc = 0x700ab4; continue;
      case 0x700ab4:
        R.ecx = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 700ab4: movsx ecx, word ptr [esp + 0x2c]
        R.eax = (0x2aaaaaab) | 0; // 700ab9: mov eax, 0x2aaaaaab
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 700abe: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 700ac0: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 700ac2: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 700ac5: add edx, eax
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 700ac7: movsx ecx, di
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 700aca: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 700ace: fild dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 700ad2: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 700ad6: fild dword ptr [esp + 0x24]
        pc = 0x700b75; continue; // 700ada: jmp 0x700b75
      case 0x700adf:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 700adf: mov edx, dword ptr [esp + 0x30]
        R.m.w8(((R.edx) | 0) >>> 0, 0x1); // 700ae3: mov byte ptr [edx], 1
        R.eax = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 700ae6: movsx eax, word ptr [esi + 0x3b]
        R.push((R.eax >>> 0)); // 700aea: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700aeb: call 0x90cfc0
        R.push(0x11d); // 700af0: push 0x11d
        R.esi = ((R.eax >>> 0)) | 0; // 700af5: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700af7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 700afc: add esp, 8
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 700aff: cmp esi, eax
        if (R.cLE) { pc = 0x700b41; continue; } // 700b01: jle 0x700b41
        pc = 0x700b03; continue;
      case 0x700b03:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 700b03: movsx ecx, di
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 700b06: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 700b0a: fild dword ptr [esp + 0x24]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 700b0e: fst qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.7; // 700b12: fmul qword ptr [0x968e40]
        R.ftol(); // 700b18: call 0x945640
        R.push((R.eax >>> 0)); // 700b1d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700b1e: call 0x90cfc0
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 700b23: mov dword ptr [esp + 0x28], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 700b27: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 700b2a: fild dword ptr [esp + 0x24]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 700b2e: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.3; // 700b32: fmul qword ptr [0x968e80]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 700b38: faddp st(1)
        R.ftol(); // 700b3a: call 0x945640
        pc = 0x700b4d; continue; // 700b3f: jmp 0x700b4d
      case 0x700b41:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 700b41: movsx edx, di
        R.push((R.edx >>> 0)); // 700b44: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700b45: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 700b4a: add esp, 4
        pc = 0x700b4d; continue;
      case 0x700b4d:
        R.ecx = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 700b4d: movsx ecx, word ptr [esp + 0x2c]
        R.esi = ((R.eax >>> 0)) | 0; // 700b52: mov esi, eax
        R.eax = (0x2aaaaaab) | 0; // 700b54: mov eax, 0x2aaaaaab
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 700b59: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 700b5b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 700b5d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 700b60: add edx, eax
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 700b62: movsx ecx, si
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 700b65: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 700b69: fild dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 700b6d: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 700b71: fild dword ptr [esp + 0x24]
        pc = 0x700b75; continue;
      case 0x700b75:
        R.st[0] = R.st[0] * 0.5714285714285714; // 700b75: fmul qword ptr [0x96d698]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 700b7b: faddp st(1)
        R.st[0] = R.st[0] + 20.0; // 700b7d: fadd qword ptr [0x968ea8]
        R.ftol(); // 700b83: call 0x945640
        R.edi = (R.pop()) | 0; // 700b88: pop edi
        R.esi = (R.pop()) | 0; // 700b89: pop esi
        R.ebp = (R.pop()) | 0; // 700b8a: pop ebp
        R.ebx = (R.pop()) | 0; // 700b8b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 700b8c: add esp, 8
        return R.ret(6); // 700b8f: ret 0x18
      case 0x700b92:
        R.edi = (R.pop()) | 0; // 700b92: pop edi
        R.esi = (R.pop()) | 0; // 700b93: pop esi
        R.ebp = (R.pop()) | 0; // 700b94: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 700b95: xor ax, ax
        R.ebx = (R.pop()) | 0; // 700b98: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 700b99: add esp, 8
        return R.ret(6); // 700b9c: ret 0x18
      default: throw new Error(`f_700420: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
