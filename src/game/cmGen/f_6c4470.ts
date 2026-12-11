// 0x6c4470 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 6ceb90=3tc, 6f0630=0t, 6f46b0=2tc, 7160e0=1tc, 716270=0t, 716310=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c4470(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c4470;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c4470:
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 6c4470: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 6c4476: push ebx
        R.push((R.ebp >>> 0)); // 6c4477: push ebp
        R.push((R.esi >>> 0)); // 6c4478: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6c4479: mov esi, ecx
        R.push((R.edi >>> 0)); // 6c447b: push edi
        R.eax = (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c447c: movsx eax, byte ptr [esi + 0x8eae]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c4483: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c4486: lea eax, [eax + eax*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax * 2 + 0xf5c7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4489: mov cl, byte ptr [esi + eax*2 + 0xf5c7]
        R.eax = (((R.esi + R.eax * 2 + 0xf5c7) | 0)) | 0; // 6c4490: lea eax, [esi + eax*2 + 0xf5c7]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c4497: inc cl
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6c4499: xor ebp, ebp
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c449b: mov byte ptr [eax], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c449d: mov al, byte ptr [esi + 0x8eae]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c44a3: movsx ecx, al
        R.m.w8(((R.esi + 0x8eb1) | 0) >>> 0, 0x3); // 6c44a6: mov byte ptr [esi + 0x8eb1], 3
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c44ad: mov byte ptr [esp + 0x20], al
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, 0xff); // 6c44b1: mov byte ptr [esi + 0x8eae], 0xff
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6c44b8: mov dword ptr [esp + 0x24], ecx
        pc = 0x6c44bc; continue;
      case 0x6c44bc:
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6c44bc: cmp ecx, ebp
        R.eax = (((R.ebp * 8) | 0)) | 0; // 6c44be: lea eax, [ebp*8]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.zf ? 1 : 0); // 6c44c5: sete byte ptr [esp + 0x13]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6c44ca: sub eax, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 6c44cc: mov dword ptr [esp + 0x1c], 0
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c44d4: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6c44d7: sub eax, ebp
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c44d9: lea edx, [eax + eax*4]
        R.edi = (((R.esi + R.edx * 8 + 0x4796) | 0)) | 0; // 6c44dc: lea edi, [esi + edx*8 + 0x4796]
        pc = 0x6c44e3; continue;
      case 0x6c44e3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c44e3: mov bl, byte ptr [edi + 0x19]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c44e6: test bl, bl
        if (R.cL) { pc = 0x6c46b5; continue; } // 6c44e8: jl 0x6c46b5
        pc = 0x6c44ee; continue;
      case 0x6c44ee:
        R.sub((R.ebp >>> 0), 0x1, 32); // 6c44ee: cmp ebp, 1
        if (!R.zf) { pc = 0x6c4589; continue; } // 6c44f1: jne 0x6c4589
        pc = 0x6c44f7; continue;
      case 0x6c44f7:
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6c44f7: cmp ecx, ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 6c44f9: mov ecx, edi
        if (!R.zf) { pc = 0x6c454d; continue; } // 6c44fb: jne 0x6c454d
        pc = 0x6c44fd; continue;
      case 0x6c44fd:
        R.call(0x716270, { n: 0, thisEcx: true, calleeClean: false }); // 6c44fd: call 0x716270
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4502: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c4505: dec eax
        if (R.zf) { pc = 0x6c462e; continue; } // 6c4506: je 0x6c462e
        pc = 0x6c450c; continue;
      case 0x6c450c:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c450c: dec eax
        if (R.zf) { pc = 0x6c452b; continue; } // 6c450d: je 0x6c452b
        pc = 0x6c450f; continue;
      case 0x6c450f:
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c450f: movsx ecx, byte ptr [esp + 0x13]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4514: movsx eax, bl
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6c4517: lea eax, [ecx + eax*2]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c451a: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6c451d: lea edx, [eax + eax*8]
        R.eax = (R.m.u32(((R.esi + 0xf572) | 0) >>> 0)) | 0; // 6c4520: mov eax, dword ptr [esi + 0xf572]
        pc = 0x6c461c; continue; // 6c4526: jmp 0x6c461c
      case 0x6c452b:
        R.push(0x2); // 6c452b: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c452d: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6c4532: mov bl, 4
        R.push(0x2); // 6c4534: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4536: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4538: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c453d: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4540: add bl, al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4542: mov byte ptr [esp + 0x18], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 6c4546: mov cl, 6
        pc = 0x6c4671; continue; // 6c4548: jmp 0x6c4671
      case 0x6c454d:
        R.call(0x716310, { n: 0, thisEcx: true, calleeClean: false }); // 6c454d: call 0x716310
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4552: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 6c4555: sub eax, 3
        if (R.zf) { pc = 0x6c452b; continue; } // 6c4558: je 0x6c452b
        pc = 0x6c455a; continue;
      case 0x6c455a:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c455a: dec eax
        if (R.zf) { pc = 0x6c45cd; continue; } // 6c455b: je 0x6c45cd
        pc = 0x6c455d; continue;
      case 0x6c455d:
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c455d: movsx edx, byte ptr [esp + 0x13]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4562: movsx ecx, bl
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 6c4565: lea eax, [edx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0xf572) | 0) >>> 0)) | 0; // 6c4568: mov ecx, dword ptr [esi + 0xf572]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c456e: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c4571: lea eax, [eax + eax*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 4 + 0x3b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4574: mov cl, byte ptr [ecx + eax*4 + 0x3b]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4578: mov bl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c457a: and bl, 0xf
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c457d: mov byte ptr [esp + 0x18], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c4581: shr cl, 4
        pc = 0x6c4671; continue; // 6c4584: jmp 0x6c4671
      case 0x6c4589:
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 6c4589: cmp ebp, ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6c458b: mov ecx, edi
        if (!R.zf) { pc = 0x6c45f5; continue; } // 6c458d: jne 0x6c45f5
        pc = 0x6c458f; continue;
      case 0x6c458f:
        R.call(0x716270, { n: 0, thisEcx: true, calleeClean: false }); // 6c458f: call 0x716270
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4594: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c4597: dec eax
        if (R.zf) { pc = 0x6c45cd; continue; } // 6c4598: je 0x6c45cd
        pc = 0x6c459a; continue;
      case 0x6c459a:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c459a: dec eax
        if (R.zf) { pc = 0x6c4654; continue; } // 6c459b: je 0x6c4654
        pc = 0x6c45a1; continue;
      case 0x6c45a1:
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c45a1: movsx eax, byte ptr [esp + 0x13]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c45a6: movsx edx, bl
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6c45a9: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.esi + 0xf56e) | 0) >>> 0)) | 0; // 6c45ac: mov edx, dword ptr [esi + 0xf56e]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c45b2: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6c45b5: lea ecx, [eax + eax*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 4 + 0x3b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c45b8: mov cl, byte ptr [edx + ecx*4 + 0x3b]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c45bc: mov bl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c45be: and bl, 0xf
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c45c1: mov byte ptr [esp + 0x18], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c45c5: shr cl, 4
        pc = 0x6c4671; continue; // 6c45c8: jmp 0x6c4671
      case 0x6c45cd:
        R.push(0x2); // 6c45cd: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c45cf: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6c45d4: mov bl, 4
        R.push(0x2); // 6c45d6: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c45d8: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c45da: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c45df: add bl, al
        R.push(0x2); // 6c45e1: push 2
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c45e3: mov byte ptr [esp + 0x24], bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c45e7: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 6c45ec: mov cl, 0xb
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6c45ee: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c45f1: sub cl, al
        pc = 0x6c4671; continue; // 6c45f3: jmp 0x6c4671
      case 0x6c45f5:
        R.call(0x716310, { n: 0, thisEcx: true, calleeClean: false }); // 6c45f5: call 0x716310
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c45fa: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 6c45fd: sub eax, 3
        if (R.zf) { pc = 0x6c4654; continue; } // 6c4600: je 0x6c4654
        pc = 0x6c4602; continue;
      case 0x6c4602:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c4602: dec eax
        if (R.zf) { pc = 0x6c462e; continue; } // 6c4603: je 0x6c462e
        pc = 0x6c4605; continue;
      case 0x6c4605:
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4605: movsx ecx, byte ptr [esp + 0x13]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c460a: movsx eax, bl
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6c460d: lea eax, [ecx + eax*2]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c4610: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6c4613: lea edx, [eax + eax*8]
        R.eax = (R.m.u32(((R.esi + 0xf56e) | 0) >>> 0)) | 0; // 6c4616: mov eax, dword ptr [esi + 0xf56e]
        pc = 0x6c461c; continue;
      case 0x6c461c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 4 + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c461c: mov cl, byte ptr [eax + edx*4 + 0x30]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4620: mov bl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c4622: and bl, 0xf
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4625: mov byte ptr [esp + 0x18], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c4629: shr cl, 4
        pc = 0x6c4671; continue; // 6c462c: jmp 0x6c4671
      case 0x6c462e:
        R.push(0x2); // 6c462e: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4630: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6c4635: mov bl, 4
        R.push(0x2); // 6c4637: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4639: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c463b: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4640: add bl, al
        R.push(0x2); // 6c4642: push 2
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4644: mov byte ptr [esp + 0x24], bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4648: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6c464d: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4650: mov cl, al
        pc = 0x6c4671; continue; // 6c4652: jmp 0x6c4671
      case 0x6c4654:
        R.push(0x2); // 6c4654: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4656: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6c465b: mov bl, 4
        R.push(0x2); // 6c465d: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c465f: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4661: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c4666: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4669: add bl, al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c466b: mov byte ptr [esp + 0x18], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 6c466f: mov cl, 5
        pc = 0x6c4671; continue;
      case 0x6c4671:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c4671: test bl, bl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c4673: mov byte ptr [esp + 0x14], cl
        if (R.cL) { pc = 0x6c473b; continue; } // 6c4677: jl 0x6c473b
        pc = 0x6c467d; continue;
      case 0x6c467d:
        R.sub(((R.ebx >>> 0) & 0xff), 0x9, 8); // 6c467d: cmp bl, 9
        if (!R.cL) { pc = 0x6c473b; continue; } // 6c4680: jge 0x6c473b
        pc = 0x6c4686; continue;
      case 0x6c4686:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c4686: test cl, cl
        if (R.cL) { pc = 0x6c473b; continue; } // 6c4688: jl 0x6c473b
        pc = 0x6c468e; continue;
      case 0x6c468e:
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 6c468e: cmp cl, 0xc
        if (!R.cL) { pc = 0x6c473b; continue; } // 6c4691: jge 0x6c473b
        pc = 0x6c4697; continue;
      case 0x6c4697:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6c4697: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c469b: mov edx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6c469f: push ecx
        R.push((R.edx >>> 0)); // 6c46a0: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 6c46a1: mov ecx, edi
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c46a3: call 0x6f46b0
        R.push(0x0); // 6c46a8: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6c46aa: mov ecx, edi
        R.call(0x7160e0, { n: 1, thisEcx: true, calleeClean: true }); // 6c46ac: call 0x7160e0
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6c46b1: mov ecx, dword ptr [esp + 0x24]
        pc = 0x6c46b5; continue;
      case 0x6c46b5:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c46b5: mov eax, dword ptr [esp + 0x1c]
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6c46b9: add edi, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6c46bf: inc eax
        R.sub((R.eax >>> 0), 0x14, 32); // 6c46c0: cmp eax, 0x14
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6c46c3: mov dword ptr [esp + 0x1c], eax
        if (R.cL) { pc = 0x6c44e3; continue; } // 6c46c7: jl 0x6c44e3
        pc = 0x6c46cd; continue;
      case 0x6c46cd:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6c46cd: inc ebp
        R.sub((R.ebp >>> 0), 0x2, 32); // 6c46ce: cmp ebp, 2
        if (R.cL) { pc = 0x6c44bc; continue; } // 6c46d1: jl 0x6c44bc
        pc = 0x6c46d7; continue;
      case 0x6c46d7:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c46d7: mov ecx, dword ptr [esp + 0x20]
        R.push(0x0); // 6c46db: push 0
        R.push(0x3); // 6c46dd: push 3
        R.push((R.ecx >>> 0)); // 6c46df: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6c46e0: mov ecx, esi
        R.call(0x6ceb90, { n: 3, thisEcx: true, calleeClean: true }); // 6c46e2: call 0x6ceb90
        R.edi = ((R.eax >>> 0)) | 0; // 6c46e7: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c46e9: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c46ed: test al, al
        R.push(0x2); // 6c46ef: push 2
        if (R.zf) { pc = 0x6c47b6; continue; } // 6c46f1: je 0x6c47b6
        pc = 0x6c46f7; continue;
      case 0x6c46f7:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c46f7: call 0x90cfc0
        R.edx = (0x4) | 0; // 6c46fc: mov edx, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c4701: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c4704: sub edx, eax
        R.eax = (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4706: movsx eax, byte ptr [esi + 0x8ea7]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6c470d: cmp eax, edx
        R.push(0x0); // 6c470f: push 0
        if (R.cLE) { pc = 0x6c47af; continue; } // 6c4711: jle 0x6c47af
        pc = 0x6c4717; continue;
      case 0x6c4717:
        R.push(0x0); // 6c4717: push 0
        pc = 0x6c4719; continue;
      case 0x6c4719:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c4719: mov ecx, edi
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c471b: call 0x6f46b0
        R.ecx = ((R.edi >>> 0)) | 0; // 6c4720: mov ecx, edi
        R.call(0x6f0630, { n: 134, thisEcx: true, calleeClean: false }); // 6c4722: call 0x6f0630
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, 0xc8); // 6c4727: mov word ptr [edi + 0x19c], 0xc8
        R.edi = (R.pop()) | 0; // 6c4730: pop edi
        R.esi = (R.pop()) | 0; // 6c4731: pop esi
        R.ebp = (R.pop()) | 0; // 6c4732: pop ebp
        R.ebx = (R.pop()) | 0; // 6c4733: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6c4734: add esp, 0x218
        return R.ret(0); // 6c473a: ret 
      case 0x6c473b:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 6c473b: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 6c473f: lea ecx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 6c4746: push eax
        R.push((R.ecx >>> 0)); // 6c4747: push ecx
        R.push(0x0); // 6c4748: push 0
        R.push(0x0); // 6c474a: push 0
        R.push(0xa15884); // 6c474c: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6c4751: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6c4756: add esp, 0x14
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 6c4759: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 6c475d: lea eax, [esp + 0x128]
        R.push(0x2449); // 6c4764: push 0x2449
        R.push((R.edx >>> 0)); // 6c4769: push edx
        R.push((R.eax >>> 0)); // 6c476a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6c476b: call 0x90d130
        R.push((R.eax >>> 0)); // 6c4770: push eax
        R.push(0x9870e8); // 6c4771: push 0x9870e8
        R.push(0xae24d0); // 6c4776: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6c477b: call 0x944c9f
        R.push(0x0); // 6c4780: push 0
        R.push(0xae24d0); // 6c4782: push 0xae24d0
        R.push(0x9870e0); // 6c4787: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6c478c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c4791: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6c4794: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6c479e: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6c47a3: call 0x5a8f60
        R.push(0xffffffff); // 6c47a8: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6c47aa: call 0x945934
        pc = 0x6c47af; continue;
      case 0x6c47af:
        R.push(0x8); // 6c47af: push 8
        pc = 0x6c4719; continue; // 6c47b1: jmp 0x6c4719
      case 0x6c47b6:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c47b6: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c47bb: movsx edx, byte ptr [esi + 0x8ea7]
        R.ecx = (0x4) | 0; // 6c47c2: mov ecx, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c47c7: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c47ca: sub ecx, eax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6c47cc: cmp edx, ecx
        R.push(0xb); // 6c47ce: push 0xb
        if (R.cLE) { pc = 0x6c47d6; continue; } // 6c47d0: jle 0x6c47d6
        pc = 0x6c47d2; continue;
      case 0x6c47d2:
        R.push(0x0); // 6c47d2: push 0
        pc = 0x6c47d8; continue; // 6c47d4: jmp 0x6c47d8
      case 0x6c47d6:
        R.push(0x8); // 6c47d6: push 8
        pc = 0x6c47d8; continue;
      case 0x6c47d8:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c47d8: mov ecx, edi
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c47da: call 0x6f46b0
        R.ecx = ((R.edi >>> 0)) | 0; // 6c47df: mov ecx, edi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6c47e1: call 0x6f0630
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, 0xc8); // 6c47e6: mov word ptr [edi + 0x19c], 0xc8
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c47ef: mov al, byte ptr [esi + 0x8ea7]
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c47f5: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6c47f7: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x4c, 8)) & 0xff) << 0)) | 0; // 6c47f9: and al, 0x4c
        R.eax = (R.add((R.eax >>> 0), 0x10e, 32)) | 0; // 6c47fb: add eax, 0x10e
        R.m.w16(((R.edi + 0x19a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c4800: mov word ptr [edi + 0x19a], ax
        R.edi = (R.pop()) | 0; // 6c4807: pop edi
        R.esi = (R.pop()) | 0; // 6c4808: pop esi
        R.ebp = (R.pop()) | 0; // 6c4809: pop ebp
        R.ebx = (R.pop()) | 0; // 6c480a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6c480b: add esp, 0x218
        return R.ret(0); // 6c4811: ret 
      default: throw new Error(`f_6c4470: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
