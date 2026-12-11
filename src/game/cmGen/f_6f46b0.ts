// 0x6f46b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f46b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f46b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f46b0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f46b0: mov al, byte ptr [ecx + 0x102]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f46b6: mov dl, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 6f46ba: sub esp, 0x204
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6f46c0: cmp dl, al
        R.push((R.ebx >>> 0)); // 6f46c2: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f46c3: mov bl, byte ptr [esp + 0x210]
        R.push((R.esi >>> 0)); // 6f46ca: push esi
        R.push((R.edi >>> 0)); // 6f46cb: push edi
        if (!R.zf) { pc = 0x6f46da; continue; } // 6f46cc: jne 0x6f46da
        pc = 0x6f46ce; continue;
      case 0x6f46ce:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.ecx + 0x103) | 0) >>> 0), 8); // 6f46ce: cmp bl, byte ptr [ecx + 0x103]
        if (R.zf) { pc = 0x6f4910; continue; } // 6f46d4: je 0x6f4910
        pc = 0x6f46da; continue;
      case 0x6f46da:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f46da: mov al, byte ptr [ecx + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6f46dd: cmp al, 0xff
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f46df: mov byte ptr [esp + 0xf], al
        if (R.cLE) { pc = 0x6f4819; continue; } // 6f46e3: jle 0x6f4819
        pc = 0x6f46e9; continue;
      case 0x6f46e9:
        R.eax = (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f46e9: movsx eax, byte ptr [ecx + 0x102]
        R.edi = (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f46f0: movsx edi, byte ptr [ecx + 0x103]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6f46f7: lea eax, [eax + eax*2]
        R.esi = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 6f46fa: mov esi, dword ptr [ecx + 0x19e]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f4700: movsx edx, dl
        R.eax = (((R.edi + R.eax * 4) | 0)) | 0; // 6f4703: lea eax, [edi + eax*4]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f4706: movsx edi, bl
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 6f4709: lea edx, [edx + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f470c: lea eax, [eax + eax*4]
        R.edx = (((R.edi + R.edx * 4) | 0)) | 0; // 6f470f: lea edx, [edi + edx*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6f4712: lea eax, [eax + eax*8]
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 6f4715: lea edx, [edx + edx*4]
        R.eax = (((R.esi + R.eax * 2 + 0x215e) | 0)) | 0; // 6f4718: lea eax, [esi + eax*2 + 0x215e]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 6f471f: lea edx, [edx + edx*8]
        R.edi = (((R.esi + R.edx * 2 + 0x215e) | 0)) | 0; // 6f4722: lea edi, [esi + edx*2 + 0x215e]
        R.esi = (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4729: movsx esi, byte ptr [ecx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f472d: mov dl, byte ptr [esi + eax + 0x58]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f4731: test dl, dl
        if (!R.zf) { pc = 0x6f47a4; continue; } // 6f4733: jne 0x6f47a4
        pc = 0x6f4735; continue;
      case 0x6f4735:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 6f4735: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 6f4739: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 6f4740: push eax
        R.push((R.ecx >>> 0)); // 6f4741: push ecx
        R.push(0x0); // 6f4742: push 0
        R.push(0x0); // 6f4744: push 0
        R.push(0xa16058); // 6f4746: push 0xa16058
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6f474b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6f4750: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6f4753: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 6f4757: lea eax, [esp + 0x110]
        R.push(0x1315); // 6f475e: push 0x1315
        R.push((R.edx >>> 0)); // 6f4763: push edx
        R.push((R.eax >>> 0)); // 6f4764: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6f4765: call 0x90d130
        R.push((R.eax >>> 0)); // 6f476a: push eax
        R.push(0x9870e8); // 6f476b: push 0x9870e8
        R.push(0xae24d0); // 6f4770: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6f4775: call 0x944c9f
        R.push(0x0); // 6f477a: push 0
        R.push(0xae24d0); // 6f477c: push 0xae24d0
        R.push(0x9870e0); // 6f4781: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6f4786: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6f478b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6f478e: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 6f4798: pop edi
        R.esi = (R.pop()) | 0; // 6f4799: pop esi
        R.ebx = (R.pop()) | 0; // 6f479a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 6f479b: add esp, 0x204
        return R.ret(2); // 6f47a1: ret 8
      case 0x6f47a4:
        R.ebx = (((R.esi + R.esi * 4) | 0)) | 0; // 6f47a4: lea ebx, [esi + esi*4]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f47a7: movsx edx, dl
        R.esi = (((R.esi + R.ebx * 2) | 0)) | 0; // 6f47aa: lea esi, [esi + ebx*2]
        R.ebx = (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f47ad: movsx ebx, byte ptr [esp + 0xf]
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 6f47b2: add edx, esi
        R.ebx = (R.add((R.ebx >>> 0), (R.esi >>> 0), 32)) | 0; // 6f47b4: add ebx, esi
        R.edx = (R.m.u32(((R.eax + R.edx * 4 + -0x4) | 0) >>> 0)) | 0; // 6f47b6: mov edx, dword ptr [eax + edx*4 - 4]
        R.m.w32(((R.eax + R.ebx * 4) | 0) >>> 0, (R.edx >>> 0)); // 6f47ba: mov dword ptr [eax + ebx*4], edx
        R.edx = (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f47bd: movsx edx, byte ptr [ecx + 0x27]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f47c1: mov bl, byte ptr [edx + eax + 0x58]
        R.edx = (((R.edx + R.eax + 0x58) | 0)) | 0; // 6f47c5: lea edx, [edx + eax + 0x58]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6f47c9: dec bl
        R.m.w8(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f47cb: mov byte ptr [edx], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f47cd: mov bl, byte ptr [ecx + 0x28]
        R.edx = (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f47d0: movsx edx, byte ptr [ecx + 0x27]
        R.esi = (((R.edx + R.edx * 4) | 0)) | 0; // 6f47d4: lea esi, [edx + edx*4]
        R.edx = (((R.edx + R.esi * 2) | 0)) | 0; // 6f47d7: lea edx, [edx + esi*2]
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f47da: movsx esi, bl
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 6f47dd: add edx, esi
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 6f47df: mov eax, dword ptr [eax + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f47e2: test eax, eax
        if (R.zf) { pc = 0x6f47e9; continue; } // 6f47e4: je 0x6f47e9
        pc = 0x6f47e6; continue;
      case 0x6f47e6:
        R.m.w8(((R.eax + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f47e6: mov byte ptr [eax + 0x28], bl
        pc = 0x6f47e9; continue;
      case 0x6f47e9:
        R.eax = (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f47e9: movsx eax, byte ptr [ecx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.edi + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f47ed: mov dl, byte ptr [eax + edi + 0x58]
        R.eax = (((R.eax + R.edi + 0x58) | 0)) | 0; // 6f47f1: lea eax, [eax + edi + 0x58]
        R.m.w8(((R.ecx + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f47f5: mov byte ptr [ecx + 0x28], dl
        R.m.w8(((R.eax) | 0) >>> 0, R.incdec(R.m.u8(((R.eax) | 0) >>> 0), 1, 8)); // 6f47f8: inc byte ptr [eax]
        R.eax = (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f47fa: movsx eax, byte ptr [ecx + 0x27]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f47fe: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6f4801: lea eax, [eax + edx*2]
        R.edx = (((R.m.u8(((R.ecx + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4804: movsx edx, byte ptr [ecx + 0x28]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f4808: add eax, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x214) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f480a: mov dl, byte ptr [esp + 0x214]
        R.m.w32(((R.edi + R.eax * 4) | 0) >>> 0, (R.ecx >>> 0)); // 6f4811: mov dword ptr [edi + eax*4], ecx
        pc = 0x6f48d7; continue; // 6f4814: jmp 0x6f48d7
      case 0x6f4819:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f4819: movsx eax, dl
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f481c: movsx esi, bl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6f481f: lea eax, [eax + eax*2]
        R.eax = (((R.esi + R.eax * 4) | 0)) | 0; // 6f4822: lea eax, [esi + eax*4]
        R.esi = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 6f4825: mov esi, dword ptr [ecx + 0x19e]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f482b: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6f482e: lea eax, [eax + eax*8]
        R.esi = (((R.esi + R.eax * 2 + 0x215e) | 0)) | 0; // 6f4831: lea esi, [esi + eax*2 + 0x215e]
        R.eax = (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4838: movsx eax, byte ptr [ecx + 0x27]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f483c: mov bl, byte ptr [eax + esi + 0x58]
        R.eax = (((R.eax + R.esi + 0x58) | 0)) | 0; // 6f4840: lea eax, [eax + esi + 0x58]
        R.m.w8(((R.ecx + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f4844: mov byte ptr [ecx + 0x28], bl
        R.m.w8(((R.eax) | 0) >>> 0, R.incdec(R.m.u8(((R.eax) | 0) >>> 0), 1, 8)); // 6f4847: inc byte ptr [eax]
        R.eax = (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4849: movsx eax, byte ptr [ecx + 0x27]
        R.sub(R.m.u8(((R.eax + R.esi + 0x58) | 0) >>> 0), 0xb, 8); // 6f484d: cmp byte ptr [eax + esi + 0x58], 0xb
        if (R.cLE) { pc = 0x6f48c8; continue; } // 6f4852: jle 0x6f48c8
        pc = 0x6f4854; continue;
      case 0x6f4854:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 6f4854: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6f485b: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 6f485f: push ecx
        R.push((R.edx >>> 0)); // 6f4860: push edx
        R.push(0x0); // 6f4861: push 0
        R.push(0x0); // 6f4863: push 0
        R.push(0xa16058); // 6f4865: push 0xa16058
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6f486a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6f486f: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 6f4872: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6f4879: lea ecx, [esp + 0x10]
        R.push(0x1338); // 6f487d: push 0x1338
        R.push((R.eax >>> 0)); // 6f4882: push eax
        R.push((R.ecx >>> 0)); // 6f4883: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6f4884: call 0x90d130
        R.push((R.eax >>> 0)); // 6f4889: push eax
        R.push(0x9870e8); // 6f488a: push 0x9870e8
        R.push(0xae24d0); // 6f488f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6f4894: call 0x944c9f
        R.push(0x0); // 6f4899: push 0
        R.push(0xae24d0); // 6f489b: push 0xae24d0
        R.push(0x9870e0); // 6f48a0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6f48a5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6f48aa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6f48ad: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6f48b7: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6f48bc: call 0x5a8f60
        R.push(0xffffffff); // 6f48c1: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6f48c3: call 0x945934
        pc = 0x6f48c8; continue;
      case 0x6f48c8:
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 6f48c8: lea edi, [eax + eax*4]
        R.eax = (((R.eax + R.edi * 2) | 0)) | 0; // 6f48cb: lea eax, [eax + edi*2]
        R.edi = (((R.m.u8(((R.ecx + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f48ce: movsx edi, byte ptr [ecx + 0x28]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6f48d2: add eax, edi
        R.m.w32(((R.esi + R.eax * 4) | 0) >>> 0, (R.ecx >>> 0)); // 6f48d4: mov dword ptr [esi + eax*4], ecx
        pc = 0x6f48d7; continue;
      case 0x6f48d7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x218) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f48d7: mov al, byte ptr [esp + 0x218]
        R.m.w8(((R.ecx + 0x102) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f48de: mov byte ptr [ecx + 0x102], dl
        R.m.w8(((R.ecx + 0x103) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f48e4: mov byte ptr [ecx + 0x103], al
        R.eax = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 6f48ea: mov eax, dword ptr [ecx + 0x19e]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xf582) | 0) >>> 0), 32); // 6f48f0: cmp ecx, dword ptr [eax + 0xf582]
        if (!R.zf) { pc = 0x6f4910; continue; } // 6f48f6: jne 0x6f4910
        pc = 0x6f48f8; continue;
      case 0x6f48f8:
        R.m.w8(((R.eax + 0x8ea7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f48f8: mov byte ptr [eax + 0x8ea7], dl
        R.edx = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 6f48fe: mov edx, dword ptr [ecx + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4904: mov al, byte ptr [ecx + 0x103]
        R.m.w8(((R.edx + 0x8ea8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f490a: mov byte ptr [edx + 0x8ea8], al
        pc = 0x6f4910; continue;
      case 0x6f4910:
        R.edi = (R.pop()) | 0; // 6f4910: pop edi
        R.esi = (R.pop()) | 0; // 6f4911: pop esi
        R.ebx = (R.pop()) | 0; // 6f4912: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 6f4913: add esp, 0x204
        return R.ret(2); // 6f4919: ret 8
      default: throw new Error(`f_6f46b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
