// 0x833750 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc, 56aa30=2tc, 56c2a0=2tc, 56d380=2tc, 56db60=2tc, 56f040=2tc, 570c00=2tc, 571680=2tc, 573380=2tc, 5754a0=2tc, 576dd0=2tc, 5e8290=6, 66f4e0=0, 90d130=0, 944c9f=7, 944cf1=1, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_833750(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x833750;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x833750:
        R.eax = (0) | 0; // 833750: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 833756: push -1
        R.push(0x961d3c); // 833758: push 0x961d3c
        R.push((R.eax >>> 0)); // 83375d: push eax
        /* fs */ // 83375e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x410, 32)) | 0; // 833765: sub esp, 0x410
        R.push((R.ebx >>> 0)); // 83376b: push ebx
        R.push((R.esi >>> 0)); // 83376c: push esi
        R.esi = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 83376d: mov esi, dword ptr [esp + 0x428]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 833774: xor ebx, ebx
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 833776: cmp esi, ebx
        if (!R.zf) { pc = 0x8337ef; continue; } // 833778: jne 0x8337ef
        pc = 0x83377a; continue;
      case 0x83377a:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 83377a: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x218) | 0)) | 0; // 83377e: lea ecx, [esp + 0x218]
        R.push((R.eax >>> 0)); // 833785: push eax
        R.push((R.ecx >>> 0)); // 833786: push ecx
        R.push((R.ebx >>> 0)); // 833787: push ebx
        R.push((R.ebx >>> 0)); // 833788: push ebx
        R.push(0xa801dc); // 833789: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 83378e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 833793: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 833796: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 83379a: lea eax, [esp + 0x218]
        R.push(0x32c1); // 8337a1: push 0x32c1
        R.push((R.edx >>> 0)); // 8337a6: push edx
        R.push((R.eax >>> 0)); // 8337a7: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8337a8: call 0x90d130
        R.push((R.eax >>> 0)); // 8337ad: push eax
        R.push(0x9870e8); // 8337ae: push 0x9870e8
        R.push(0xae24d0); // 8337b3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8337b8: call 0x944c9f
        R.push((R.ebx >>> 0)); // 8337bd: push ebx
        R.push(0xae24d0); // 8337be: push 0xae24d0
        R.push(0x9870e0); // 8337c3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8337c8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8337cd: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 8337d0: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8337d6: xor eax, eax
        R.esi = (R.pop()) | 0; // 8337d8: pop esi
        R.ebx = (R.pop()) | 0; // 8337d9: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x410) | 0) >>> 0)) | 0; // 8337da: mov ecx, dword ptr [esp + 0x410]
        /* fs */ // 8337e1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 8337e8: add esp, 0x41c
        return R.ret(0); // 8337ee: ret 
      case 0x8337ef:
        R.eax = (0x5) | 0; // 8337ef: mov eax, 5
        R.ecx = (0xa) | 0; // 8337f4: mov ecx, 0xa
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8337f9: mov word ptr [esi + 0x37], ax
        R.m.w16(((R.esi + 0x32) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 8337fd: mov word ptr [esi + 0x32], cx
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, 0x7); // 833801: mov byte ptr [esi + 0x34], 7
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 833805: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83380c: mov word ptr [esi + 0x35], dx
        R.m.w16(((R.esi + 0x46) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 833810: mov word ptr [esi + 0x46], ax
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, 0x18); // 833814: mov word ptr [esi + 0x41], 0x18
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x4); // 83381a: mov byte ptr [esi + 0x43], 4
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83381e: mov ax, word ptr [0xae2c92]
        R.eax = ((R.eax & 0xffff0000) | (((R.incdec(((R.eax >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 833824: inc ax
        R.m.w16(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 833826: mov word ptr [esi + 0x44], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83382a: mov dx, word ptr [0xae2c92]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 833831: mov eax, dword ptr [esi]
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 833833: mov word ptr [esp + 0xc], dx
        R.logic(R.m.u8(((R.eax + 0x11c) | 0) >>> 0) & 0x4, 8); // 833838: test byte ptr [eax + 0x11c], 4
        if (R.zf) { pc = 0x833846; continue; } // 83383f: je 0x833846
        pc = 0x833841; continue;
      case 0x833841:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 833841: mov dword ptr [esi + 0xc], ecx
        pc = 0x83384d; continue; // 833844: jmp 0x83384d
      case 0x833846:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x8); // 833846: mov dword ptr [esi + 0xc], 8
        pc = 0x83384d; continue;
      case 0x83384d:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 83384d: mov ecx, dword ptr [esi + 0xc]
        R.push(0x1); // 833850: push 1
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 833852: shl ecx, 2
        R.push((R.ecx >>> 0)); // 833855: push ecx
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 833856: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 83385b: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 83385e: cmp eax, ebx
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 833860: mov dword ptr [esi + 0x10], eax
        if (!R.zf) { pc = 0x83390c; continue; } // 833863: jne 0x83390c
        pc = 0x833869; continue;
      case 0x833869:
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 833869: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x318) | 0)) | 0; // 833870: lea eax, [esp + 0x318]
        R.push((R.edx >>> 0)); // 833877: push edx
        R.push((R.eax >>> 0)); // 833878: push eax
        R.push((R.ebx >>> 0)); // 833879: push ebx
        R.push((R.ebx >>> 0)); // 83387a: push ebx
        R.push(0xa801dc); // 83387b: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 833880: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 833885: add esp, 0x14
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 833888: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x318) | 0)) | 0; // 83388f: lea edx, [esp + 0x318]
        R.push(0xa81fe4); // 833896: push 0xa81fe4
        R.push(0x32e0); // 83389b: push 0x32e0
        R.push((R.ecx >>> 0)); // 8338a0: push ecx
        R.push((R.edx >>> 0)); // 8338a1: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8338a2: call 0x90d130
        R.push((R.eax >>> 0)); // 8338a7: push eax
        R.push(0x9a8120); // 8338a8: push 0x9a8120
        R.push(0xae24d0); // 8338ad: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 8338b2: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8338b7: add esp, 0x1c
        R.push(0x9a8108); // 8338ba: push 0x9a8108
        R.push(0xae28bc); // 8338bf: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8338c4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8338c9: add esp, 8
        R.push(0xae24d0); // 8338cc: push 0xae24d0
        R.push(0x9a7ff8); // 8338d1: push 0x9a7ff8
        R.push(0xae26c4); // 8338d6: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8338db: call 0x66f4e0
        R.push((R.ebx >>> 0)); // 8338e0: push ebx
        R.push(0xae26c4); // 8338e1: push 0xae26c4
        R.push(0xae28bc); // 8338e6: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 8338eb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8338f0: add esp, 0x18
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8338f3: xor eax, eax
        R.esi = (R.pop()) | 0; // 8338f5: pop esi
        R.ebx = (R.pop()) | 0; // 8338f6: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x410) | 0) >>> 0)) | 0; // 8338f7: mov ecx, dword ptr [esp + 0x410]
        /* fs */ // 8338fe: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 833905: add esp, 0x41c
        return R.ret(0); // 83390b: ret 
      case 0x83390c:
        R.push((R.ebp >>> 0)); // 83390c: push ebp
        R.push((R.edi >>> 0)); // 83390d: push edi
        R.push(0xee); // 83390e: push 0xee
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 833913: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 833918: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 83391b: mov dword ptr [esp + 0x10], eax
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 83391f: mov ebp, dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 833923: cmp eax, ebx
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebx >>> 0)); // 833925: mov dword ptr [esp + 0x428], ebx
        if (R.zf) { pc = 0x833952; continue; } // 83392c: je 0x833952
        pc = 0x83392e; continue;
      case 0x83392e:
        R.edx = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 83392e: mov edx, dword ptr [0x9cf5bc]
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 833934: lea edi, [edx + edx*2]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 833937: lea ecx, [edi + edi*8]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 83393a: mov edi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 833940: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 833943: sub ecx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 833945: add ecx, edi
        R.push((R.ecx >>> 0)); // 833947: push ecx
        R.push((R.ebp >>> 0)); // 833948: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 833949: mov ecx, eax
        R.call(0x573380, { n: 2, thisEcx: true, calleeClean: true }); // 83394b: call 0x573380
        pc = 0x833954; continue; // 833950: jmp 0x833954
      case 0x833952:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 833952: xor eax, eax
        pc = 0x833954; continue;
      case 0x833954:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 833954: mov edx, dword ptr [esi + 0x10]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 833957: or edi, 0xffffffff
        R.push(0xee); // 83395a: push 0xee
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, (R.edi >>> 0)); // 83395f: mov dword ptr [esp + 0x42c], edi
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 833966: mov dword ptr [edx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 833968: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83396d: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 833970: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 833974: cmp eax, ebx
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x1); // 833976: mov dword ptr [esp + 0x428], 1
        if (R.zf) { pc = 0x8339a7; continue; } // 833981: je 0x8339a7
        pc = 0x833983; continue;
      case 0x833983:
        R.edx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 833983: mov edx, dword ptr [0x9cf5c0]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 833989: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 83398c: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 83398f: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 833992: sub ecx, edx
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 833994: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 83399a: add ecx, edx
        R.push((R.ecx >>> 0)); // 83399c: push ecx
        R.push((R.ebp >>> 0)); // 83399d: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 83399e: mov ecx, eax
        R.call(0x571680, { n: 2, thisEcx: true, calleeClean: true }); // 8339a0: call 0x571680
        pc = 0x8339a9; continue; // 8339a5: jmp 0x8339a9
      case 0x8339a7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8339a7: xor eax, eax
        pc = 0x8339a9; continue;
      case 0x8339a9:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 8339a9: mov edx, dword ptr [esi + 0x10]
        R.push(0xee); // 8339ac: push 0xee
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, (R.edi >>> 0)); // 8339b1: mov dword ptr [esp + 0x42c], edi
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 8339b8: mov dword ptr [edx + 4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8339bb: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8339c0: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8339c3: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8339c7: cmp eax, ebx
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x2); // 8339c9: mov dword ptr [esp + 0x428], 2
        if (R.zf) { pc = 0x8339fa; continue; } // 8339d4: je 0x8339fa
        pc = 0x8339d6; continue;
      case 0x8339d6:
        R.edx = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 8339d6: mov edx, dword ptr [0x9cf5c4]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 8339dc: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 8339df: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 8339e2: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8339e5: sub ecx, edx
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 8339e7: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8339ed: add ecx, edx
        R.push((R.ecx >>> 0)); // 8339ef: push ecx
        R.push((R.ebp >>> 0)); // 8339f0: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 8339f1: mov ecx, eax
        R.call(0x5754a0, { n: 2, thisEcx: true, calleeClean: true }); // 8339f3: call 0x5754a0
        pc = 0x8339fc; continue; // 8339f8: jmp 0x8339fc
      case 0x8339fa:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8339fa: xor eax, eax
        pc = 0x8339fc; continue;
      case 0x8339fc:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 8339fc: mov edx, dword ptr [esi + 0x10]
        R.push(0xee); // 8339ff: push 0xee
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, (R.edi >>> 0)); // 833a04: mov dword ptr [esp + 0x42c], edi
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 833a0b: mov dword ptr [edx + 8], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 833a0e: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 833a13: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 833a16: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 833a1a: cmp eax, ebx
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x3); // 833a1c: mov dword ptr [esp + 0x428], 3
        if (R.zf) { pc = 0x833a4d; continue; } // 833a27: je 0x833a4d
        pc = 0x833a29; continue;
      case 0x833a29:
        R.edx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 833a29: mov edx, dword ptr [0x9cf5c8]
        R.ebx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 833a2f: mov ebx, dword ptr [0xae23d0]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 833a35: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 833a38: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 833a3b: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 833a3e: sub ecx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 833a40: add ecx, ebx
        R.push((R.ecx >>> 0)); // 833a42: push ecx
        R.push((R.ebp >>> 0)); // 833a43: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 833a44: mov ecx, eax
        R.call(0x576dd0, { n: 2, thisEcx: true, calleeClean: true }); // 833a46: call 0x576dd0
        pc = 0x833a4f; continue; // 833a4b: jmp 0x833a4f
      case 0x833a4d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 833a4d: xor eax, eax
        pc = 0x833a4f; continue;
      case 0x833a4f:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 833a4f: mov edx, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.edi >>> 0)); // 833a52: mov dword ptr [esp + 0x428], edi
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 833a59: mov bl, 4
        R.m.w32(((R.edx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 833a5b: mov dword ptr [edx + 0xc], eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 833a5e: mov eax, dword ptr [esi + 0xc]
        R.sub((R.eax >>> 0), 0xa, 32); // 833a61: cmp eax, 0xa
        if (!R.zf) { pc = 0x833abe; continue; } // 833a64: jne 0x833abe
        pc = 0x833a66; continue;
      case 0x833a66:
        R.push(0xee); // 833a66: push 0xee
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 833a6b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 833a70: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 833a73: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 833a77: test eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x4); // 833a79: mov dword ptr [esp + 0x428], 4
        if (R.zf) { pc = 0x833aad; continue; } // 833a84: je 0x833aad
        pc = 0x833a86; continue;
      case 0x833a86:
        R.edx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 833a86: mov edx, dword ptr [0x9cf69c]
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 833a8c: lea edi, [edx + edx*2]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 833a8f: lea ecx, [edi + edi*8]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 833a92: mov edi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 833a98: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 833a9b: sub ecx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 833a9d: add ecx, edi
        R.push((R.ecx >>> 0)); // 833a9f: push ecx
        R.push((R.ebp >>> 0)); // 833aa0: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 833aa1: mov ecx, eax
        R.call(0x56db60, { n: 2, thisEcx: true, calleeClean: true }); // 833aa3: call 0x56db60
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 833aa8: or edi, 0xffffffff
        pc = 0x833aaf; continue; // 833aab: jmp 0x833aaf
      case 0x833aad:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 833aad: xor eax, eax
        pc = 0x833aaf; continue;
      case 0x833aaf:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 833aaf: mov edx, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.edi >>> 0)); // 833ab2: mov dword ptr [esp + 0x428], edi
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 833ab9: mov bl, 5
        R.m.w32(((R.edx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 833abb: mov dword ptr [edx + 0x10], eax
        pc = 0x833abe; continue;
      case 0x833abe:
        R.push(0xb5); // 833abe: push 0xb5
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 833ac3: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 833ac8: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 833acb: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 833acf: test eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x5); // 833ad1: mov dword ptr [esp + 0x428], 5
        if (R.zf) { pc = 0x833b05; continue; } // 833adc: je 0x833b05
        pc = 0x833ade; continue;
      case 0x833ade:
        R.edx = (R.m.u32(((0x9cf74c) | 0) >>> 0)) | 0; // 833ade: mov edx, dword ptr [0x9cf74c]
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 833ae4: lea edi, [edx + edx*2]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 833ae7: lea ecx, [edi + edi*8]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 833aea: mov edi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 833af0: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 833af3: sub ecx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 833af5: add ecx, edi
        R.push((R.ecx >>> 0)); // 833af7: push ecx
        R.push((R.ebp >>> 0)); // 833af8: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 833af9: mov ecx, eax
        R.call(0x56f040, { n: 2, thisEcx: true, calleeClean: true }); // 833afb: call 0x56f040
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 833b00: or edi, 0xffffffff
        pc = 0x833b07; continue; // 833b03: jmp 0x833b07
      case 0x833b05:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 833b05: xor eax, eax
        pc = 0x833b07; continue;
      case 0x833b07:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 833b07: mov ecx, dword ptr [esi + 0x10]
        R.push(0xb3); // 833b0a: push 0xb3
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 833b0f: movsx edx, bl
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, (R.edi >>> 0)); // 833b12: mov dword ptr [esp + 0x42c], edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 833b19: inc bl
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 833b1b: mov dword ptr [ecx + edx*4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 833b1e: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 833b23: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 833b26: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 833b2a: test eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x6); // 833b2c: mov dword ptr [esp + 0x428], 6
        if (R.zf) { pc = 0x833b5d; continue; } // 833b37: je 0x833b5d
        pc = 0x833b39; continue;
      case 0x833b39:
        R.edx = (R.m.u32(((0x9cf750) | 0) >>> 0)) | 0; // 833b39: mov edx, dword ptr [0x9cf750]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 833b3f: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 833b42: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 833b45: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 833b48: sub ecx, edx
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 833b4a: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 833b50: add ecx, edx
        R.push((R.ecx >>> 0)); // 833b52: push ecx
        R.push((R.ebp >>> 0)); // 833b53: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 833b54: mov ecx, eax
        R.call(0x56c2a0, { n: 2, thisEcx: true, calleeClean: true }); // 833b56: call 0x56c2a0
        pc = 0x833b5f; continue; // 833b5b: jmp 0x833b5f
      case 0x833b5d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 833b5d: xor eax, eax
        pc = 0x833b5f; continue;
      case 0x833b5f:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 833b5f: mov ecx, dword ptr [esi + 0x10]
        R.push(0xba); // 833b62: push 0xba
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 833b67: movsx edx, bl
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, (R.edi >>> 0)); // 833b6a: mov dword ptr [esp + 0x42c], edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 833b71: inc bl
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 833b73: mov dword ptr [ecx + edx*4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 833b76: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 833b7b: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 833b7e: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 833b82: test eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x7); // 833b84: mov dword ptr [esp + 0x428], 7
        if (R.zf) { pc = 0x833bb5; continue; } // 833b8f: je 0x833bb5
        pc = 0x833b91; continue;
      case 0x833b91:
        R.edx = (R.m.u32(((0x9cf758) | 0) >>> 0)) | 0; // 833b91: mov edx, dword ptr [0x9cf758]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 833b97: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 833b9a: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 833b9d: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 833ba0: sub ecx, edx
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 833ba2: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 833ba8: add ecx, edx
        R.push((R.ecx >>> 0)); // 833baa: push ecx
        R.push((R.ebp >>> 0)); // 833bab: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 833bac: mov ecx, eax
        R.call(0x56aa30, { n: 2, thisEcx: true, calleeClean: true }); // 833bae: call 0x56aa30
        pc = 0x833bb7; continue; // 833bb3: jmp 0x833bb7
      case 0x833bb5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 833bb5: xor eax, eax
        pc = 0x833bb7; continue;
      case 0x833bb7:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 833bb7: mov ecx, dword ptr [esi + 0x10]
        R.push(0xb2); // 833bba: push 0xb2
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 833bbf: movsx edx, bl
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, (R.edi >>> 0)); // 833bc2: mov dword ptr [esp + 0x42c], edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 833bc9: inc bl
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 833bcb: mov dword ptr [ecx + edx*4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 833bce: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 833bd3: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 833bd6: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 833bda: test eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x8); // 833bdc: mov dword ptr [esp + 0x428], 8
        if (R.zf) { pc = 0x833c0d; continue; } // 833be7: je 0x833c0d
        pc = 0x833be9; continue;
      case 0x833be9:
        R.ecx = (R.m.u32(((0x9cf754) | 0) >>> 0)) | 0; // 833be9: mov ecx, dword ptr [0x9cf754]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 833bef: lea edx, [ecx + ecx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 833bf2: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 833bf5: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 833bf8: sub edx, ecx
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 833bfa: mov ecx, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 833c00: add edx, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 833c02: mov ecx, eax
        R.push((R.edx >>> 0)); // 833c04: push edx
        R.push((R.ebp >>> 0)); // 833c05: push ebp
        R.call(0x56d380, { n: 2, thisEcx: true, calleeClean: true }); // 833c06: call 0x56d380
        pc = 0x833c0f; continue; // 833c0b: jmp 0x833c0f
      case 0x833c0d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 833c0d: xor eax, eax
        pc = 0x833c0f; continue;
      case 0x833c0f:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 833c0f: mov edx, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.edi >>> 0)); // 833c12: mov dword ptr [esp + 0x428], edi
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 833c19: movsx ecx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 833c1c: inc bl
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 833c1e: mov dword ptr [edx + ecx*4], eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 833c21: mov eax, dword ptr [esi + 0xc]
        R.sub((R.eax >>> 0), 0xa, 32); // 833c24: cmp eax, 0xa
        if (!R.zf) { pc = 0x833c82; continue; } // 833c27: jne 0x833c82
        pc = 0x833c29; continue;
      case 0x833c29:
        R.push(0xb2); // 833c29: push 0xb2
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 833c2e: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 833c33: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 833c36: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 833c3a: test eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x9); // 833c3c: mov dword ptr [esp + 0x428], 9
        if (R.zf) { pc = 0x833c70; continue; } // 833c47: je 0x833c70
        pc = 0x833c49; continue;
      case 0x833c49:
        R.edx = (R.m.u32(((0x9cf6a0) | 0) >>> 0)) | 0; // 833c49: mov edx, dword ptr [0x9cf6a0]
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 833c4f: lea edi, [edx + edx*2]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 833c52: lea ecx, [edi + edi*8]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 833c55: mov edi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 833c5b: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 833c5e: sub ecx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 833c60: add ecx, edi
        R.push((R.ecx >>> 0)); // 833c62: push ecx
        R.push((R.ebp >>> 0)); // 833c63: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 833c64: mov ecx, eax
        R.call(0x570c00, { n: 2, thisEcx: true, calleeClean: true }); // 833c66: call 0x570c00
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 833c6b: or edi, 0xffffffff
        pc = 0x833c72; continue; // 833c6e: jmp 0x833c72
      case 0x833c70:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 833c70: xor eax, eax
        pc = 0x833c72; continue;
      case 0x833c72:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 833c72: mov ecx, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.edi >>> 0)); // 833c75: mov dword ptr [esp + 0x428], edi
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 833c7c: movsx edx, bl
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 833c7f: mov dword ptr [ecx + edx*4], eax
        pc = 0x833c82; continue;
      case 0x833c82:
        R.push((R.edi >>> 0)); // 833c82: push edi
        R.push(0x7d1); // 833c83: push 0x7d1
        R.push(0x5); // 833c88: push 5
        R.push(0x14); // 833c8a: push 0x14
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 833c8c: lea ecx, [esp + 0x28]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 833c90: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 833c95: mov dx, word ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 833c9a: mov ax, word ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 833c9f: mov word ptr [esi + 0x15], dx
        R.m.w16(((R.esi + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 833ca3: mov word ptr [esi + 0x1b], ax
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, 0x1); // 833ca7: mov byte ptr [esi + 0x1d], 1
        R.eax = (R.m.u32(((0x9cf754) | 0) >>> 0)) | 0; // 833cab: mov eax, dword ptr [0x9cf754]
        R.edi = (R.pop()) | 0; // 833cb0: pop edi
        R.ebp = (R.pop()) | 0; // 833cb1: pop ebp
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 833cb2: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 833cb5: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 833cb8: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 833cbb: sub ecx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 833cbd: mov eax, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 833cc2: add ecx, eax
        R.eax = (0x1) | 0; // 833cc4: mov eax, 1
        R.m.w32(((R.esi + 0x26) | 0) >>> 0, (R.ecx >>> 0)); // 833cc9: mov dword ptr [esi + 0x26], ecx
        R.ecx = (R.m.u32(((R.esp + 0x418) | 0) >>> 0)) | 0; // 833ccc: mov ecx, dword ptr [esp + 0x418]
        R.esi = (R.pop()) | 0; // 833cd3: pop esi
        R.ebx = (R.pop()) | 0; // 833cd4: pop ebx
        /* fs */ // 833cd5: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 833cdc: add esp, 0x41c
        return R.ret(0); // 833ce2: ret 
      default: throw new Error(`f_833750: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
