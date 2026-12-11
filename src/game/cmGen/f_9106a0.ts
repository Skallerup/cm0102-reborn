// 0x9106a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 53b3d0=1, 5e8290=9, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9106a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9106a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9106a0:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 9106a0: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 9106a6: push ebx
        R.push((R.ebp >>> 0)); // 9106a7: push ebp
        R.push((R.esi >>> 0)); // 9106a8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 9106a9: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9106ab: xor ebx, ebx
        R.push((R.edi >>> 0)); // 9106ad: push edi
        R.m.w8(((R.esi + 0xba) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9106ae: mov byte ptr [esi + 0xba], bl
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 9106b4: mov ecx, dword ptr [0xb5e134]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 9106ba: or edi, 0xffffffff
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 9106bd: cmp ecx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 9106bf: mov dword ptr [esp + 0x10], edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 9106c3: mov dword ptr [esp + 0x14], edi
        if (!R.zf) { pc = 0x910727; continue; } // 9106c7: jne 0x910727
        pc = 0x9106c9; continue;
      case 0x9106c9:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 9106c9: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 9106cd: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 9106d4: push eax
        R.push((R.ecx >>> 0)); // 9106d5: push ecx
        R.push((R.ebx >>> 0)); // 9106d6: push ebx
        R.push((R.ebx >>> 0)); // 9106d7: push ebx
        R.push(0xad443c); // 9106d8: push 0xad443c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9106dd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9106e2: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 9106e5: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 9106e9: lea eax, [esp + 0x11c]
        R.push(0x3b7); // 9106f0: push 0x3b7
        R.push((R.edx >>> 0)); // 9106f5: push edx
        R.push((R.eax >>> 0)); // 9106f6: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9106f7: call 0x90d130
        R.push((R.eax >>> 0)); // 9106fc: push eax
        R.push(0x9870e8); // 9106fd: push 0x9870e8
        R.push(0xae24d0); // 910702: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 910707: call 0x944c9f
        R.push((R.ebx >>> 0)); // 91070c: push ebx
        R.push(0xae24d0); // 91070d: push 0xae24d0
        R.push(0x9870e0); // 910712: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 910717: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91071c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 91071f: mov dword ptr [0xb67a34], ebx
        pc = 0x910786; continue; // 910725: jmp 0x910786
      case 0x910727:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 910727: lea edx, [esp + 0x14]
        R.push(0x1); // 91072b: push 1
        R.push((R.edx >>> 0)); // 91072d: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91072e: mov dx, word ptr [esi + 0x40]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 910732: lea eax, [esp + 0x18]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), 0x2, 16)) & 0xffff) << 0)) | 0; // 910736: add dx, 2
        R.push((R.eax >>> 0)); // 91073a: push eax
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 91073b: mov eax, dword ptr [0x9cf79c]
        R.push((R.edx >>> 0)); // 910740: push edx
        R.push((R.eax >>> 0)); // 910741: push eax
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 910742: call 0x5fa730
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 910747: xor dl, dl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 910749: test al, al
        if (R.cLE) { pc = 0x910786; continue; } // 91074b: jle 0x910786
        pc = 0x91074d; continue;
      case 0x91074d:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 91074d: movsx ecx, dl
        R.ecx = (R.m.u32(((R.esp + R.ecx * 4 + 0x10) | 0) >>> 0)) | 0; // 910750: mov ecx, dword ptr [esp + ecx*4 + 0x10]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 910754: cmp ecx, edi
        if (R.zf) { pc = 0x910786; continue; } // 910756: je 0x910786
        pc = 0x910758; continue;
      case 0x910758:
        R.ebp = (((R.ecx + R.ecx * 8) | 0)) | 0; // 910758: lea ebp, [ecx + ecx*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 91075b: shl ebp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 91075e: add ebp, ecx
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 910760: mov ecx, dword ptr [0xae23a8]
        R.ecx = (R.m.u32(((R.ecx + R.ebp * 2 + 0x71) | 0) >>> 0)) | 0; // 910766: mov ecx, dword ptr [ecx + ebp*2 + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 91076a: test ecx, ecx
        if (R.zf) { pc = 0x910780; continue; } // 91076c: je 0x910780
        pc = 0x91076e; continue;
      case 0x91076e:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 91076e: mov ecx, dword ptr [ecx]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 910770: mov ebp, dword ptr [0x9cfa08]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 910776: cmp ecx, ebp
        if (!R.zf) { pc = 0x910780; continue; } // 910778: jne 0x910780
        pc = 0x91077a; continue;
      case 0x91077a:
        R.m.w8(((R.esi + 0xba) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xba) | 0) >>> 0), 1, 8)); // 91077a: inc byte ptr [esi + 0xba]
        pc = 0x910780; continue;
      case 0x910780:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 910780: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 910782: cmp dl, al
        if (R.cL) { pc = 0x91074d; continue; } // 910784: jl 0x91074d
        pc = 0x910786; continue;
      case 0x910786:
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 910786: mov eax, dword ptr [0x9cf79c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 91078b: xor ebp, ebp
        R.push((R.ebp >>> 0)); // 91078d: push ebp
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 91078e: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 910791: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 910794: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 910797: sub edx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 910799: mov eax, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 91079e: add edx, eax
        R.push((R.edx >>> 0)); // 9107a0: push edx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 9107a1: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 9107a6: add esp, 8
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 9107a9: cmp eax, ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 9107ab: mov dword ptr [esp + 0x18], eax
        if (R.zf) { pc = 0x9107e1; continue; } // 9107af: je 0x9107e1
        pc = 0x9107b1; continue;
      case 0x9107b1:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 9107b1: mov eax, dword ptr [eax + 0x53]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 9107b4: cmp eax, ebp
        if (R.zf) { pc = 0x9107e1; continue; } // 9107b6: je 0x9107e1
        pc = 0x9107b8; continue;
      case 0x9107b8:
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 9107b8: mov ecx, dword ptr [eax + 0x71]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 9107bb: cmp ecx, ebp
        if (R.zf) { pc = 0x9107e1; continue; } // 9107bd: je 0x9107e1
        pc = 0x9107bf; continue;
      case 0x9107bf:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 9107bf: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 9107c1: mov edx, dword ptr [0x9cfa08]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 9107c7: cmp ecx, edx
        if (!R.zf) { pc = 0x9107e1; continue; } // 9107c9: jne 0x9107e1
        pc = 0x9107cb; continue;
      case 0x9107cb:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 9107cb: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9107cd: mov ecx, dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 9107d1: cmp eax, ecx
        if (R.zf) { pc = 0x9107e1; continue; } // 9107d3: je 0x9107e1
        pc = 0x9107d5; continue;
      case 0x9107d5:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 9107d5: cmp eax, dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x9107e1; continue; } // 9107d9: je 0x9107e1
        pc = 0x9107db; continue;
      case 0x9107db:
        R.m.w8(((R.esi + 0xba) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xba) | 0) >>> 0), 1, 8)); // 9107db: inc byte ptr [esi + 0xba]
        pc = 0x9107e1; continue;
      case 0x9107e1:
        R.edx = (((R.m.u8(((R.esi + 0xba) | 0) >>> 0)) << 24 >> 24)) | 0; // 9107e1: movsx edx, byte ptr [esi + 0xba]
        R.eax = (0x32) | 0; // 9107e8: mov eax, 0x32
        R.push(0xd0); // 9107ed: push 0xd0
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 9107f2: sub eax, edx
        R.m.w32(((R.esi + 0xb6) | 0) >>> 0, (R.eax >>> 0)); // 9107f4: mov dword ptr [esi + 0xb6], eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 9107fa: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9107ff: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 910802: cmp eax, ebp
        R.m.w32(((R.esi + 0xb2) | 0) >>> 0, (R.eax >>> 0)); // 910804: mov dword ptr [esi + 0xb2], eax
        if (!R.zf) { pc = 0x910875; continue; } // 91080a: jne 0x910875
        pc = 0x91080c; continue;
      case 0x91080c:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 91080c: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 910813: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 910817: push ecx
        R.push((R.edx >>> 0)); // 910818: push edx
        R.push((R.ebp >>> 0)); // 910819: push ebp
        R.push((R.ebp >>> 0)); // 91081a: push ebp
        R.push(0xad443c); // 91081b: push 0xad443c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 910820: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 910825: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 910828: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 91082f: lea ecx, [esp + 0x1c]
        R.push(0x3e6); // 910833: push 0x3e6
        R.push((R.eax >>> 0)); // 910838: push eax
        R.push((R.ecx >>> 0)); // 910839: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91083a: call 0x90d130
        R.push((R.eax >>> 0)); // 91083f: push eax
        R.push(0x9870e8); // 910840: push 0x9870e8
        R.push(0xae24d0); // 910845: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91084a: call 0x944c9f
        R.push((R.ebp >>> 0)); // 91084f: push ebp
        R.push(0xae24d0); // 910850: push 0xae24d0
        R.push(0x9870e0); // 910855: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91085a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91085f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 910862: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 910868: xor eax, eax
        R.edi = (R.pop()) | 0; // 91086a: pop edi
        R.esi = (R.pop()) | 0; // 91086b: pop esi
        R.ebp = (R.pop()) | 0; // 91086c: pop ebp
        R.ebx = (R.pop()) | 0; // 91086d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 91086e: add esp, 0x20c
        return R.ret(0); // 910874: ret 
      case 0x910875:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 910875: mov eax, dword ptr [0xae2350]
        R.edi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91087a: mov edi, dword ptr [0xae23a8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 910880: test eax, eax
        if (R.cLE) { pc = 0x9108d8; continue; } // 910882: jle 0x9108d8
        pc = 0x910884; continue;
      case 0x910884:
        R.eax = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 910884: mov eax, dword ptr [edi + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 910887: test eax, eax
        if (R.zf) { pc = 0x9108c5; continue; } // 910889: je 0x9108c5
        pc = 0x91088b; continue;
      case 0x91088b:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 91088b: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 91088d: mov eax, dword ptr [0x9cfa08]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 910892: cmp edx, eax
        if (!R.zf) { pc = 0x9108c5; continue; } // 910894: jne 0x9108c5
        pc = 0x910896; continue;
      case 0x910896:
        R.sub((R.ebx >>> 0), 0x34, 32); // 910896: cmp ebx, 0x34
        if (!R.cL) { pc = 0x9108c5; continue; } // 910899: jge 0x9108c5
        pc = 0x91089b; continue;
      case 0x91089b:
        R.push((R.edi >>> 0)); // 91089b: push edi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 91089c: call 0x53b3d0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 9108a1: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9108a3: mov edx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9108a7: add esp, 4
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 9108aa: cmp ecx, edx
        if (R.zf) { pc = 0x9108c5; continue; } // 9108ac: je 0x9108c5
        pc = 0x9108ae; continue;
      case 0x9108ae:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 9108ae: cmp ecx, dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x9108c5; continue; } // 9108b2: je 0x9108c5
        pc = 0x9108b4; continue;
      case 0x9108b4:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 9108b4: cmp eax, dword ptr [esp + 0x18]
        if (R.zf) { pc = 0x9108c5; continue; } // 9108b8: je 0x9108c5
        pc = 0x9108ba; continue;
      case 0x9108ba:
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9108ba: mov ecx, dword ptr [esi + 0xb2]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 9108c0: inc ebx
        R.m.w32(((R.ecx + R.ebx * 4 + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 9108c1: mov dword ptr [ecx + ebx*4 - 4], eax
        pc = 0x9108c5; continue;
      case 0x9108c5:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 9108c5: mov eax, dword ptr [0xae2350]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 9108ca: inc ebp
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9108cb: movsx edx, bp
        R.edi = (R.add((R.edi >>> 0), 0x122, 32)) | 0; // 9108ce: add edi, 0x122
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 9108d4: cmp edx, eax
        if (R.cL) { pc = 0x910884; continue; } // 9108d6: jl 0x910884
        pc = 0x9108d8; continue;
      case 0x9108d8:
        R.sub((R.ebx >>> 0), R.m.u32(((R.esi + 0xb6) | 0) >>> 0), 32); // 9108d8: cmp ebx, dword ptr [esi + 0xb6]
        if (!R.cL) { pc = 0x9108ed; continue; } // 9108de: jge 0x9108ed
        pc = 0x9108e0; continue;
      case 0x9108e0:
        R.edi = (R.pop()) | 0; // 9108e0: pop edi
        R.esi = (R.pop()) | 0; // 9108e1: pop esi
        R.ebp = (R.pop()) | 0; // 9108e2: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9108e3: xor eax, eax
        R.ebx = (R.pop()) | 0; // 9108e5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 9108e6: add esp, 0x20c
        return R.ret(0); // 9108ec: ret 
      case 0x9108ed:
        R.eax = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9108ed: mov eax, dword ptr [esi + 0xb2]
        R.push(0x4b07d0); // 9108f3: push 0x4b07d0
        R.push(0x4); // 9108f8: push 4
        R.push((R.ebx >>> 0)); // 9108fa: push ebx
        R.push((R.eax >>> 0)); // 9108fb: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 9108fc: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 910901: add esp, 0x10
        R.eax = (0x1) | 0; // 910904: mov eax, 1
        R.edi = (R.pop()) | 0; // 910909: pop edi
        R.esi = (R.pop()) | 0; // 91090a: pop esi
        R.ebp = (R.pop()) | 0; // 91090b: pop ebp
        R.ebx = (R.pop()) | 0; // 91090c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 91090d: add esp, 0x20c
        return R.ret(0); // 910913: ret 
      default: throw new Error(`f_9106a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
