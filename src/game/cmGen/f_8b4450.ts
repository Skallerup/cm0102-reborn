// 0x8b4450 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b7d20=1, 5e8290=9, 8b4770=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b4450(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b4450;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8b4450:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 8b4450: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 8b4456: push ebx
        R.push((R.ebp >>> 0)); // 8b4457: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 8b4458: mov ebp, dword ptr [esp + 0x210]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 8b445f: mov dword ptr [esp + 8], ecx
        R.push((R.esi >>> 0)); // 8b4463: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8b4464: xor esi, esi
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8b4466: mov eax, dword ptr [ebp]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8b4469: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8b446c: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8b446f: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8b4472: mov eax, dword ptr [0xae23bc]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 8b4477: lea ebx, [eax + edx*2]
        R.eax = (R.m.u32(((R.eax + R.edx * 2 + 0x61) | 0) >>> 0)) | 0; // 8b447a: mov eax, dword ptr [eax + edx*2 + 0x61]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8b447e: cmp eax, esi
        if (!R.zf) { pc = 0x8b44ee; continue; } // 8b4480: jne 0x8b44ee
        pc = 0x8b4482; continue;
      case 0x8b4482:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8b4482: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 8b4486: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 8b448d: push ecx
        R.push((R.edx >>> 0)); // 8b448e: push edx
        R.push((R.esi >>> 0)); // 8b448f: push esi
        R.push((R.esi >>> 0)); // 8b4490: push esi
        R.push(0xa8ccd0); // 8b4491: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b4496: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b449b: add esp, 0x14
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 8b449e: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 8b44a2: lea ecx, [esp + 0x110]
        R.push(0x80a); // 8b44a9: push 0x80a
        R.push((R.eax >>> 0)); // 8b44ae: push eax
        R.push((R.ecx >>> 0)); // 8b44af: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b44b0: call 0x90d130
        R.push((R.eax >>> 0)); // 8b44b5: push eax
        R.push(0x9870e8); // 8b44b6: push 0x9870e8
        R.push(0xae24d0); // 8b44bb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b44c0: call 0x944c9f
        R.push((R.esi >>> 0)); // 8b44c5: push esi
        R.push(0xae24d0); // 8b44c6: push 0xae24d0
        R.push(0x9870e0); // 8b44cb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b44d0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b44d5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 8b44d8: mov dword ptr [0xb67a34], esi
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, 0x0); // 8b44de: mov byte ptr [ebp + 7], 0
        R.esi = (R.pop()) | 0; // 8b44e2: pop esi
        R.ebp = (R.pop()) | 0; // 8b44e3: pop ebp
        R.ebx = (R.pop()) | 0; // 8b44e4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 8b44e5: add esp, 0x204
        return R.ret(2); // 8b44eb: ret 8
      case 0x8b44ee:
        R.push((R.edi >>> 0)); // 8b44ee: push edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8b44ef: mov di, word ptr [ebp + 4]
        R.push((R.eax >>> 0)); // 8b44f3: push eax
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 8b44f4: call 0x5b7d20
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b44f9: add esp, 4
        R.sub(((R.edi >>> 0) & 0xffff), 0x1, 16); // 8b44fc: cmp di, 1
        if (R.zf) { pc = 0x8b45f6; continue; } // 8b4500: je 0x8b45f6
        pc = 0x8b4506; continue;
      case 0x8b4506:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 8b4506: cmp ax, 1
        if (R.zf) { pc = 0x8b45f6; continue; } // 8b450a: je 0x8b45f6
        pc = 0x8b4510; continue;
      case 0x8b4510:
        R.sub(((R.edi >>> 0) & 0xffff), 0x40, 16); // 8b4510: cmp di, 0x40
        if (!R.zf) { pc = 0x8b4520; continue; } // 8b4514: jne 0x8b4520
        pc = 0x8b4516; continue;
      case 0x8b4516:
        R.esi = (0x14) | 0; // 8b4516: mov esi, 0x14
        pc = 0x8b45f6; continue; // 8b451b: jmp 0x8b45f6
      case 0x8b4520:
        R.sub(((R.edi >>> 0) & 0xffff), 0x20, 16); // 8b4520: cmp di, 0x20
        if (!R.zf) { pc = 0x8b453e; continue; } // 8b4524: jne 0x8b453e
        pc = 0x8b4526; continue;
      case 0x8b4526:
        R.logic(((R.eax >>> 0) & 0xff) & 0x50, 8); // 8b4526: test al, 0x50
        if (!R.zf) { pc = 0x8b4534; continue; } // 8b4528: jne 0x8b4534
        pc = 0x8b452a; continue;
      case 0x8b452a:
        R.esi = (0x1e) | 0; // 8b452a: mov esi, 0x1e
        pc = 0x8b45f6; continue; // 8b452f: jmp 0x8b45f6
      case 0x8b4534:
        R.esi = (0x64) | 0; // 8b4534: mov esi, 0x64
        pc = 0x8b45f6; continue; // 8b4539: jmp 0x8b45f6
      case 0x8b453e:
        R.sub(((R.edi >>> 0) & 0xffff), 0x10, 16); // 8b453e: cmp di, 0x10
        if (!R.zf) { pc = 0x8b456a; continue; } // 8b4542: jne 0x8b456a
        pc = 0x8b4544; continue;
      case 0x8b4544:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 8b4544: test al, 0x40
        if (R.zf) { pc = 0x8b4552; continue; } // 8b4546: je 0x8b4552
        pc = 0x8b4548; continue;
      case 0x8b4548:
        R.esi = (0x50) | 0; // 8b4548: mov esi, 0x50
        pc = 0x8b45f6; continue; // 8b454d: jmp 0x8b45f6
      case 0x8b4552:
        R.logic(((R.eax >>> 0) & 0xff) & 0x38, 8); // 8b4552: test al, 0x38
        if (!R.zf) { pc = 0x8b4560; continue; } // 8b4554: jne 0x8b4560
        pc = 0x8b4556; continue;
      case 0x8b4556:
        R.esi = (0x28) | 0; // 8b4556: mov esi, 0x28
        pc = 0x8b45f6; continue; // 8b455b: jmp 0x8b45f6
      case 0x8b4560:
        R.esi = (0x82) | 0; // 8b4560: mov esi, 0x82
        pc = 0x8b45f6; continue; // 8b4565: jmp 0x8b45f6
      case 0x8b456a:
        R.sub(((R.edi >>> 0) & 0xffff), 0x8, 16); // 8b456a: cmp di, 8
        if (!R.zf) { pc = 0x8b4591; continue; } // 8b456e: jne 0x8b4591
        pc = 0x8b4570; continue;
      case 0x8b4570:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 8b4570: test al, 0x40
        if (R.zf) { pc = 0x8b457b; continue; } // 8b4572: je 0x8b457b
        pc = 0x8b4574; continue;
      case 0x8b4574:
        R.esi = (0x32) | 0; // 8b4574: mov esi, 0x32
        pc = 0x8b45f6; continue; // 8b4579: jmp 0x8b45f6
      case 0x8b457b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 8b457b: test al, 0x20
        if (R.zf) { pc = 0x8b4586; continue; } // 8b457d: je 0x8b4586
        pc = 0x8b457f; continue;
      case 0x8b457f:
        R.esi = (0x46) | 0; // 8b457f: mov esi, 0x46
        pc = 0x8b45f6; continue; // 8b4584: jmp 0x8b45f6
      case 0x8b4586:
        R.logic(((R.eax >>> 0) & 0xff) & 0x18, 8); // 8b4586: test al, 0x18
        if (!R.zf) { pc = 0x8b4560; continue; } // 8b4588: jne 0x8b4560
        pc = 0x8b458a; continue;
      case 0x8b458a:
        R.esi = (0x32) | 0; // 8b458a: mov esi, 0x32
        pc = 0x8b45f6; continue; // 8b458f: jmp 0x8b45f6
      case 0x8b4591:
        R.sub(((R.edi >>> 0) & 0xffff), 0x4, 16); // 8b4591: cmp di, 4
        if (!R.zf) { pc = 0x8b45c0; continue; } // 8b4595: jne 0x8b45c0
        pc = 0x8b4597; continue;
      case 0x8b4597:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 8b4597: test al, 0x40
        if (R.zf) { pc = 0x8b45a2; continue; } // 8b4599: je 0x8b45a2
        pc = 0x8b459b; continue;
      case 0x8b459b:
        R.esi = (0x28) | 0; // 8b459b: mov esi, 0x28
        pc = 0x8b45f6; continue; // 8b45a0: jmp 0x8b45f6
      case 0x8b45a2:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 8b45a2: test al, 0x20
        if (R.zf) { pc = 0x8b45ad; continue; } // 8b45a4: je 0x8b45ad
        pc = 0x8b45a6; continue;
      case 0x8b45a6:
        R.esi = (0x28) | 0; // 8b45a6: mov esi, 0x28
        pc = 0x8b45f6; continue; // 8b45ab: jmp 0x8b45f6
      case 0x8b45ad:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 8b45ad: test al, 0x10
        if (!R.zf) { pc = 0x8b45f1; continue; } // 8b45af: jne 0x8b45f1
        pc = 0x8b45b1; continue;
      case 0x8b45b1:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8)) & 0xff) << 0)) | 0; // 8b45b1: and al, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b45b3: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 8b45b5: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xec, 8)) & 0xff) << 0)) | 0; // 8b45b7: and al, 0xec
        R.eax = (R.add((R.eax >>> 0), 0x78, 32)) | 0; // 8b45b9: add eax, 0x78
        R.esi = ((R.eax >>> 0)) | 0; // 8b45bc: mov esi, eax
        pc = 0x8b45f6; continue; // 8b45be: jmp 0x8b45f6
      case 0x8b45c0:
        R.sub(((R.edi >>> 0) & 0xffff), 0x2, 16); // 8b45c0: cmp di, 2
        if (!R.zf) { pc = 0x8b45f1; continue; } // 8b45c4: jne 0x8b45f1
        pc = 0x8b45c6; continue;
      case 0x8b45c6:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 8b45c6: test al, 0x40
        if (R.zf) { pc = 0x8b45d1; continue; } // 8b45c8: je 0x8b45d1
        pc = 0x8b45ca; continue;
      case 0x8b45ca:
        R.esi = (0x1e) | 0; // 8b45ca: mov esi, 0x1e
        pc = 0x8b45f6; continue; // 8b45cf: jmp 0x8b45f6
      case 0x8b45d1:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 8b45d1: test al, 0x20
        if (R.zf) { pc = 0x8b45dc; continue; } // 8b45d3: je 0x8b45dc
        pc = 0x8b45d5; continue;
      case 0x8b45d5:
        R.esi = (0x32) | 0; // 8b45d5: mov esi, 0x32
        pc = 0x8b45f6; continue; // 8b45da: jmp 0x8b45f6
      case 0x8b45dc:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 8b45dc: test al, 0x10
        if (!R.zf) { pc = 0x8b45f1; continue; } // 8b45de: jne 0x8b45f1
        pc = 0x8b45e0; continue;
      case 0x8b45e0:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8)) & 0xff) << 0)) | 0; // 8b45e0: and al, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b45e2: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 8b45e4: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf6, 8)) & 0xff) << 0)) | 0; // 8b45e6: and al, 0xf6
        R.eax = (R.add((R.eax >>> 0), 0x82, 32)) | 0; // 8b45e8: add eax, 0x82
        R.esi = ((R.eax >>> 0)) | 0; // 8b45ed: mov esi, eax
        pc = 0x8b45f6; continue; // 8b45ef: jmp 0x8b45f6
      case 0x8b45f1:
        R.esi = (0x3c) | 0; // 8b45f1: mov esi, 0x3c
        pc = 0x8b45f6; continue;
      case 0x8b45f6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b45f6: mov al, byte ptr [ebx + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x11, 8); // 8b45f9: cmp al, 0x11
        if (!R.cL) { pc = 0x8b4602; continue; } // 8b45fb: jge 0x8b4602
        pc = 0x8b45fd; continue;
      case 0x8b45fd:
        R.esi = (R.add((R.esi >>> 0), 0x32, 32)) | 0; // 8b45fd: add esi, 0x32
        pc = 0x8b4620; continue; // 8b4600: jmp 0x8b4620
      case 0x8b4602:
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 8b4602: cmp al, 0x13
        if (!R.cL) { pc = 0x8b460b; continue; } // 8b4604: jge 0x8b460b
        pc = 0x8b4606; continue;
      case 0x8b4606:
        R.esi = (R.add((R.esi >>> 0), 0x28, 32)) | 0; // 8b4606: add esi, 0x28
        pc = 0x8b4620; continue; // 8b4609: jmp 0x8b4620
      case 0x8b460b:
        R.sub(((R.eax >>> 0) & 0xff), 0x16, 8); // 8b460b: cmp al, 0x16
        if (!R.cL) { pc = 0x8b4614; continue; } // 8b460d: jge 0x8b4614
        pc = 0x8b460f; continue;
      case 0x8b460f:
        R.esi = (R.add((R.esi >>> 0), 0x1e, 32)) | 0; // 8b460f: add esi, 0x1e
        pc = 0x8b4620; continue; // 8b4612: jmp 0x8b4620
      case 0x8b4614:
        R.sub(((R.eax >>> 0) & 0xff), 0x17, 8); // 8b4614: cmp al, 0x17
        if (!R.cL) { pc = 0x8b461d; continue; } // 8b4616: jge 0x8b461d
        pc = 0x8b4618; continue;
      case 0x8b4618:
        R.esi = (R.sub((R.esi >>> 0), 0x14, 32)) | 0; // 8b4618: sub esi, 0x14
        pc = 0x8b4620; continue; // 8b461b: jmp 0x8b4620
      case 0x8b461d:
        R.esi = (R.sub((R.esi >>> 0), 0x3c, 32)) | 0; // 8b461d: sub esi, 0x3c
        pc = 0x8b4620; continue;
      case 0x8b4620:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8b4620: mov ecx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 8b4624: push edi
        R.push((R.ebx >>> 0)); // 8b4625: push ebx
        R.call(0x8b4770, { n: 2, thisEcx: false, calleeClean: true }); // 8b4626: call 0x8b4770
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 8b462b: mov ecx, dword ptr [esp + 0x21c]
        R.edi = (R.pop()) | 0; // 8b4632: pop edi
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 8b4633: movsx dx, al
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8b4637: test ecx, ecx
        R.eax = (((R.esi + R.edx * 2 + -0x14) | 0)) | 0; // 8b4639: lea eax, [esi + edx*2 - 0x14]
        if (R.zf) { pc = 0x8b46d7; continue; } // 8b463d: je 0x8b46d7
        pc = 0x8b4643; continue;
      case 0x8b4643:
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 8b4643: cmp ax, 0x96
        if (R.cLE) { pc = 0x8b4659; continue; } // 8b4647: jle 0x8b4659
        pc = 0x8b4649; continue;
      case 0x8b4649:
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, 0x5); // 8b4649: mov byte ptr [ebp + 7], 5
        R.esi = (R.pop()) | 0; // 8b464d: pop esi
        R.ebp = (R.pop()) | 0; // 8b464e: pop ebp
        R.ebx = (R.pop()) | 0; // 8b464f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 8b4650: add esp, 0x204
        return R.ret(2); // 8b4656: ret 8
      case 0x8b4659:
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 8b4659: cmp ax, 0x78
        if (R.cLE) { pc = 0x8b466f; continue; } // 8b465d: jle 0x8b466f
        pc = 0x8b465f; continue;
      case 0x8b465f:
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, 0x7); // 8b465f: mov byte ptr [ebp + 7], 7
        R.esi = (R.pop()) | 0; // 8b4663: pop esi
        R.ebp = (R.pop()) | 0; // 8b4664: pop ebp
        R.ebx = (R.pop()) | 0; // 8b4665: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 8b4666: add esp, 0x204
        return R.ret(2); // 8b466c: ret 8
      case 0x8b466f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x5a, 16); // 8b466f: cmp ax, 0x5a
        if (R.cLE) { pc = 0x8b4685; continue; } // 8b4673: jle 0x8b4685
        pc = 0x8b4675; continue;
      case 0x8b4675:
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, 0xa); // 8b4675: mov byte ptr [ebp + 7], 0xa
        R.esi = (R.pop()) | 0; // 8b4679: pop esi
        R.ebp = (R.pop()) | 0; // 8b467a: pop ebp
        R.ebx = (R.pop()) | 0; // 8b467b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 8b467c: add esp, 0x204
        return R.ret(2); // 8b4682: ret 8
      case 0x8b4685:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3c, 16); // 8b4685: cmp ax, 0x3c
        if (R.cLE) { pc = 0x8b469b; continue; } // 8b4689: jle 0x8b469b
        pc = 0x8b468b; continue;
      case 0x8b468b:
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, 0x14); // 8b468b: mov byte ptr [ebp + 7], 0x14
        R.esi = (R.pop()) | 0; // 8b468f: pop esi
        R.ebp = (R.pop()) | 0; // 8b4690: pop ebp
        R.ebx = (R.pop()) | 0; // 8b4691: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 8b4692: add esp, 0x204
        return R.ret(2); // 8b4698: ret 8
      case 0x8b469b:
        R.sub(((R.eax >>> 0) & 0xffff), 0x28, 16); // 8b469b: cmp ax, 0x28
        if (R.cLE) { pc = 0x8b46b1; continue; } // 8b469f: jle 0x8b46b1
        pc = 0x8b46a1; continue;
      case 0x8b46a1:
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, 0x1e); // 8b46a1: mov byte ptr [ebp + 7], 0x1e
        R.esi = (R.pop()) | 0; // 8b46a5: pop esi
        R.ebp = (R.pop()) | 0; // 8b46a6: pop ebp
        R.ebx = (R.pop()) | 0; // 8b46a7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 8b46a8: add esp, 0x204
        return R.ret(2); // 8b46ae: ret 8
      case 0x8b46b1:
        R.sub(((R.eax >>> 0) & 0xffff), 0x14, 16); // 8b46b1: cmp ax, 0x14
        if (R.cLE) { pc = 0x8b46c7; continue; } // 8b46b5: jle 0x8b46c7
        pc = 0x8b46b7; continue;
      case 0x8b46b7:
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, 0x28); // 8b46b7: mov byte ptr [ebp + 7], 0x28
        R.esi = (R.pop()) | 0; // 8b46bb: pop esi
        R.ebp = (R.pop()) | 0; // 8b46bc: pop ebp
        R.ebx = (R.pop()) | 0; // 8b46bd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 8b46be: add esp, 0x204
        return R.ret(2); // 8b46c4: ret 8
      case 0x8b46c7:
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, 0x50); // 8b46c7: mov byte ptr [ebp + 7], 0x50
        R.esi = (R.pop()) | 0; // 8b46cb: pop esi
        R.ebp = (R.pop()) | 0; // 8b46cc: pop ebp
        R.ebx = (R.pop()) | 0; // 8b46cd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 8b46ce: add esp, 0x204
        return R.ret(2); // 8b46d4: ret 8
      case 0x8b46d7:
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 8b46d7: cmp ax, 0x96
        if (R.cLE) { pc = 0x8b46ed; continue; } // 8b46db: jle 0x8b46ed
        pc = 0x8b46dd; continue;
      case 0x8b46dd:
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, 0xb0); // 8b46dd: mov byte ptr [ebp + 7], 0xb0
        R.esi = (R.pop()) | 0; // 8b46e1: pop esi
        R.ebp = (R.pop()) | 0; // 8b46e2: pop ebp
        R.ebx = (R.pop()) | 0; // 8b46e3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 8b46e4: add esp, 0x204
        return R.ret(2); // 8b46ea: ret 8
      case 0x8b46ed:
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 8b46ed: cmp ax, 0x78
        if (R.cLE) { pc = 0x8b4703; continue; } // 8b46f1: jle 0x8b4703
        pc = 0x8b46f3; continue;
      case 0x8b46f3:
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, 0xd8); // 8b46f3: mov byte ptr [ebp + 7], 0xd8
        R.esi = (R.pop()) | 0; // 8b46f7: pop esi
        R.ebp = (R.pop()) | 0; // 8b46f8: pop ebp
        R.ebx = (R.pop()) | 0; // 8b46f9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 8b46fa: add esp, 0x204
        return R.ret(2); // 8b4700: ret 8
      case 0x8b4703:
        R.sub(((R.eax >>> 0) & 0xffff), 0x5a, 16); // 8b4703: cmp ax, 0x5a
        if (R.cLE) { pc = 0x8b4719; continue; } // 8b4707: jle 0x8b4719
        pc = 0x8b4709; continue;
      case 0x8b4709:
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, 0xe2); // 8b4709: mov byte ptr [ebp + 7], 0xe2
        R.esi = (R.pop()) | 0; // 8b470d: pop esi
        R.ebp = (R.pop()) | 0; // 8b470e: pop ebp
        R.ebx = (R.pop()) | 0; // 8b470f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 8b4710: add esp, 0x204
        return R.ret(2); // 8b4716: ret 8
      case 0x8b4719:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3c, 16); // 8b4719: cmp ax, 0x3c
        if (R.cLE) { pc = 0x8b472f; continue; } // 8b471d: jle 0x8b472f
        pc = 0x8b471f; continue;
      case 0x8b471f:
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, 0xec); // 8b471f: mov byte ptr [ebp + 7], 0xec
        R.esi = (R.pop()) | 0; // 8b4723: pop esi
        R.ebp = (R.pop()) | 0; // 8b4724: pop ebp
        R.ebx = (R.pop()) | 0; // 8b4725: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 8b4726: add esp, 0x204
        return R.ret(2); // 8b472c: ret 8
      case 0x8b472f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x28, 16); // 8b472f: cmp ax, 0x28
        if (R.cLE) { pc = 0x8b4745; continue; } // 8b4733: jle 0x8b4745
        pc = 0x8b4735; continue;
      case 0x8b4735:
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, 0xf6); // 8b4735: mov byte ptr [ebp + 7], 0xf6
        R.esi = (R.pop()) | 0; // 8b4739: pop esi
        R.ebp = (R.pop()) | 0; // 8b473a: pop ebp
        R.ebx = (R.pop()) | 0; // 8b473b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 8b473c: add esp, 0x204
        return R.ret(2); // 8b4742: ret 8
      case 0x8b4745:
        R.sub(((R.eax >>> 0) & 0xffff), 0x14, 16); // 8b4745: cmp ax, 0x14
        if (R.cLE) { pc = 0x8b475b; continue; } // 8b4749: jle 0x8b475b
        pc = 0x8b474b; continue;
      case 0x8b474b:
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, 0xf9); // 8b474b: mov byte ptr [ebp + 7], 0xf9
        R.esi = (R.pop()) | 0; // 8b474f: pop esi
        R.ebp = (R.pop()) | 0; // 8b4750: pop ebp
        R.ebx = (R.pop()) | 0; // 8b4751: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 8b4752: add esp, 0x204
        return R.ret(2); // 8b4758: ret 8
      case 0x8b475b:
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, 0xfb); // 8b475b: mov byte ptr [ebp + 7], 0xfb
        R.esi = (R.pop()) | 0; // 8b475f: pop esi
        R.ebp = (R.pop()) | 0; // 8b4760: pop ebp
        R.ebx = (R.pop()) | 0; // 8b4761: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 8b4762: add esp, 0x204
        return R.ret(2); // 8b4768: ret 8
      default: throw new Error(`f_8b4450: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
