// 0x6d47e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48ce70=2, 48ce90=2, 540490=2, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d47e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d47e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d47e0:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 6d47e0: sub esp, 0x20c
        R.push((R.esi >>> 0)); // 6d47e6: push esi
        R.esi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 6d47e7: mov esi, dword ptr [esp + 0x214]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6d47ee: test esi, esi
        R.push((R.edi >>> 0)); // 6d47f0: push edi
        if (!R.zf) { pc = 0x6d4823; continue; } // 6d47f1: jne 0x6d4823
        pc = 0x6d47f3; continue;
      case 0x6d47f3:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 6d47f3: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 6d47f7: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 6d47fe: push eax
        R.push((R.ecx >>> 0)); // 6d47ff: push ecx
        R.push((R.esi >>> 0)); // 6d4800: push esi
        R.push((R.esi >>> 0)); // 6d4801: push esi
        R.push(0xa15884); // 6d4802: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6d4807: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6d480c: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6d480f: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 6d4813: lea eax, [esp + 0x114]
        R.push(0x4a2c); // 6d481a: push 0x4a2c
        R.push((R.edx >>> 0)); // 6d481f: push edx
        R.push((R.eax >>> 0)); // 6d4820: push eax
        pc = 0x6d485c; continue; // 6d4821: jmp 0x6d485c
      case 0x6d4823:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 6d4823: mov eax, dword ptr [esp + 0x21c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d482a: test eax, eax
        if (!R.zf) { pc = 0x6d489a; continue; } // 6d482c: jne 0x6d489a
        pc = 0x6d482e; continue;
      case 0x6d482e:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 6d482e: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6d4835: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 6d4839: push ecx
        R.push((R.edx >>> 0)); // 6d483a: push edx
        R.push((R.eax >>> 0)); // 6d483b: push eax
        R.push((R.eax >>> 0)); // 6d483c: push eax
        R.push(0xa15884); // 6d483d: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6d4842: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6d4847: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 6d484a: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6d4851: lea ecx, [esp + 0x14]
        R.push(0x4a32); // 6d4855: push 0x4a32
        R.push((R.eax >>> 0)); // 6d485a: push eax
        R.push((R.ecx >>> 0)); // 6d485b: push ecx
        pc = 0x6d485c; continue;
      case 0x6d485c:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6d485c: call 0x90d130
        R.push((R.eax >>> 0)); // 6d4861: push eax
        R.push(0x9870e8); // 6d4862: push 0x9870e8
        R.push(0xae24d0); // 6d4867: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6d486c: call 0x944c9f
        R.push(0x0); // 6d4871: push 0
        R.push(0xae24d0); // 6d4873: push 0xae24d0
        R.push(0x9870e0); // 6d4878: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6d487d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6d4882: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6d4885: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d488f: xor al, al
        R.edi = (R.pop()) | 0; // 6d4891: pop edi
        R.esi = (R.pop()) | 0; // 6d4892: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 6d4893: add esp, 0x20c
        return R.ret(0); // 6d4899: ret 
      case 0x6d489a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x220) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d489a: mov cl, byte ptr [esp + 0x220]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d48a1: test cl, cl
        if (!R.zf) { pc = 0x6d48cb; continue; } // 6d48a3: jne 0x6d48cb
        pc = 0x6d48a5; continue;
      case 0x6d48a5:
        R.edi = (R.m.u32(((R.eax + 0x87) | 0) >>> 0)) | 0; // 6d48a5: mov edi, dword ptr [eax + 0x87]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6d48ab: test edi, edi
        if (!R.zf) { pc = 0x6d48cf; continue; } // 6d48ad: jne 0x6d48cf
        pc = 0x6d48af; continue;
      case 0x6d48af:
        R.eax = (R.m.u32(((0x9cf17c) | 0) >>> 0)) | 0; // 6d48af: mov eax, dword ptr [0x9cf17c]
        R.ecx = (R.m.u32(((0xae23ec) | 0) >>> 0)) | 0; // 6d48b4: mov ecx, dword ptr [0xae23ec]
        R.edx = (((R.eax * 8) | 0)) | 0; // 6d48ba: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d48c1: sub edx, eax
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6d48c3: lea eax, [eax + edx*4]
        R.edi = (((R.ecx + R.eax * 2) | 0)) | 0; // 6d48c6: lea edi, [ecx + eax*2]
        pc = 0x6d48cf; continue; // 6d48c9: jmp 0x6d48cf
      case 0x6d48cb:
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6d48cb: mov edi, dword ptr [esp + 0xc]
        pc = 0x6d48cf; continue;
      case 0x6d48cf:
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, 0x0); // 6d48cf: mov byte ptr [esp + 0xb], 0
        pc = 0x6d48d4; continue;
      case 0x6d48d4:
        R.eax = (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d48d4: movsx eax, byte ptr [esp + 0xb]
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 6d48d9: sub eax, 0
        if (R.zf) { pc = 0x6d4968; continue; } // 6d48dc: je 0x6d4968
        pc = 0x6d48e2; continue;
      case 0x6d48e2:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d48e2: dec eax
        if (R.zf) { pc = 0x6d492a; continue; } // 6d48e3: je 0x6d492a
        pc = 0x6d48e5; continue;
      case 0x6d48e5:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d48e5: dec eax
        if (!R.zf) { pc = 0x6d49f4; continue; } // 6d48e6: jne 0x6d49f4
        pc = 0x6d48ec; continue;
      case 0x6d48ec:
        R.eax = (R.m.u32(((R.esi + 0x93) | 0) >>> 0)) | 0; // 6d48ec: mov eax, dword ptr [esi + 0x93]
        R.ecx = (R.m.u32(((R.esi + 0x97) | 0) >>> 0)) | 0; // 6d48f2: mov ecx, dword ptr [esi + 0x97]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d48f8: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6d48fa: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 6d48fe: mov dword ptr [esp + 0xc], ecx
        if (R.zf) { pc = 0x6d49e1; continue; } // 6d4902: je 0x6d49e1
        pc = 0x6d4908; continue;
      case 0x6d4908:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6d4908: test ecx, ecx
        if (R.zf) { pc = 0x6d49e1; continue; } // 6d490a: je 0x6d49e1
        pc = 0x6d4910; continue;
      case 0x6d4910:
        R.push((R.ecx >>> 0)); // 6d4910: push ecx
        R.push((R.eax >>> 0)); // 6d4911: push eax
        R.call(0x48ce70, { n: 2, thisEcx: false, calleeClean: false }); // 6d4912: call 0x48ce70
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d4917: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d491a: test eax, eax
        if (R.zf) { pc = 0x6d499c; continue; } // 6d491c: je 0x6d499c
        pc = 0x6d491e; continue;
      case 0x6d491e:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 6d491e: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 6d4922: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 6d4926: push edx
        R.push((R.eax >>> 0)); // 6d4927: push eax
        pc = 0x6d4994; continue; // 6d4928: jmp 0x6d4994
      case 0x6d492a:
        R.eax = (R.m.u32(((R.esi + 0x8b) | 0) >>> 0)) | 0; // 6d492a: mov eax, dword ptr [esi + 0x8b]
        R.ecx = (R.m.u32(((R.esi + 0x8f) | 0) >>> 0)) | 0; // 6d4930: mov ecx, dword ptr [esi + 0x8f]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4936: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6d4938: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 6d493c: mov dword ptr [esp + 0xc], ecx
        if (R.zf) { pc = 0x6d49e1; continue; } // 6d4940: je 0x6d49e1
        pc = 0x6d4946; continue;
      case 0x6d4946:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6d4946: test ecx, ecx
        if (R.zf) { pc = 0x6d49e1; continue; } // 6d4948: je 0x6d49e1
        pc = 0x6d494e; continue;
      case 0x6d494e:
        R.push((R.ecx >>> 0)); // 6d494e: push ecx
        R.push((R.eax >>> 0)); // 6d494f: push eax
        R.call(0x48ce70, { n: 2, thisEcx: false, calleeClean: false }); // 6d4950: call 0x48ce70
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d4955: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4958: test eax, eax
        if (R.zf) { pc = 0x6d499c; continue; } // 6d495a: je 0x6d499c
        pc = 0x6d495c; continue;
      case 0x6d495c:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6d495c: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6d4960: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 6d4964: push ecx
        R.push((R.edx >>> 0)); // 6d4965: push edx
        pc = 0x6d4994; continue; // 6d4966: jmp 0x6d4994
      case 0x6d4968:
        R.ecx = (R.m.u32(((R.esi + 0x87) | 0) >>> 0)) | 0; // 6d4968: mov ecx, dword ptr [esi + 0x87]
        R.eax = (R.m.u32(((R.esi + 0x83) | 0) >>> 0)) | 0; // 6d496e: mov eax, dword ptr [esi + 0x83]
        R.push((R.ecx >>> 0)); // 6d4974: push ecx
        R.push((R.eax >>> 0)); // 6d4975: push eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6d4976: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6d497a: mov dword ptr [esp + 0x14], ecx
        R.call(0x48ce70, { n: 2, thisEcx: false, calleeClean: false }); // 6d497e: call 0x48ce70
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d4983: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4986: test eax, eax
        if (R.zf) { pc = 0x6d499c; continue; } // 6d4988: je 0x6d499c
        pc = 0x6d498a; continue;
      case 0x6d498a:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 6d498a: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6d498e: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 6d4992: push eax
        R.push((R.ecx >>> 0)); // 6d4993: push ecx
        pc = 0x6d4994; continue;
      case 0x6d4994:
        R.call(0x48ce90, { n: 2, thisEcx: false, calleeClean: false }); // 6d4994: call 0x48ce90
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d4999: add esp, 8
        pc = 0x6d499c; continue;
      case 0x6d499c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d499c: mov cl, byte ptr [esp + 0xb]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x220) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d49a0: mov al, byte ptr [esp + 0x220]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d49a7: inc cl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d49a9: test al, al
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d49ab: mov byte ptr [esp + 0xb], cl
        if (!R.zf) { pc = 0x6d49ec; continue; } // 6d49af: jne 0x6d49ec
        pc = 0x6d49b1; continue;
      case 0x6d49b1:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6d49b1: mov eax, dword ptr [esp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d49b5: test eax, eax
        if (R.zf) { pc = 0x6d48d4; continue; } // 6d49b7: je 0x6d48d4
        pc = 0x6d49bd; continue;
      case 0x6d49bd:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d49bd: mov ecx, dword ptr [esp + 0x10]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6d49c1: test ecx, ecx
        if (R.zf) { pc = 0x6d48d4; continue; } // 6d49c3: je 0x6d48d4
        pc = 0x6d49c9; continue;
      case 0x6d49c9:
        R.push((R.edi >>> 0)); // 6d49c9: push edi
        R.push((R.eax >>> 0)); // 6d49ca: push eax
        R.call(0x540490, { n: 2, thisEcx: false, calleeClean: false }); // 6d49cb: call 0x540490
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d49d0: add esp, 8
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d49d3: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d49d5: sete al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d49d8: test al, al
        if (!R.zf) { pc = 0x6d49ec; continue; } // 6d49da: jne 0x6d49ec
        pc = 0x6d49dc; continue;
      case 0x6d49dc:
        pc = 0x6d48d4; continue; // 6d49dc: jmp 0x6d48d4
      case 0x6d49e1:
        R.edi = (R.pop()) | 0; // 6d49e1: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6d49e2: mov al, 2
        R.esi = (R.pop()) | 0; // 6d49e4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 6d49e5: add esp, 0x20c
        return R.ret(0); // 6d49eb: ret 
      case 0x6d49ec:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d49ec: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d49f0: test eax, eax
        if (!R.zf) { pc = 0x6d49ff; continue; } // 6d49f2: jne 0x6d49ff
        pc = 0x6d49f4; continue;
      case 0x6d49f4:
        R.edi = (R.pop()) | 0; // 6d49f4: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6d49f5: mov al, 1
        R.esi = (R.pop()) | 0; // 6d49f7: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 6d49f8: add esp, 0x20c
        return R.ret(0); // 6d49fe: ret 
      case 0x6d49ff:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6d49ff: mov eax, dword ptr [esp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4a03: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6d4a05: mov al, 1
        if (R.zf) { pc = 0x6d4a0d; continue; } // 6d4a07: je 0x6d4a0d
        pc = 0x6d4a09; continue;
      case 0x6d4a09:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4a09: mov al, byte ptr [esp + 0xb]
        pc = 0x6d4a0d; continue;
      case 0x6d4a0d:
        R.edi = (R.pop()) | 0; // 6d4a0d: pop edi
        R.esi = (R.pop()) | 0; // 6d4a0e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 6d4a0f: add esp, 0x20c
        return R.ret(0); // 6d4a15: ret 
      default: throw new Error(`f_6d47e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
