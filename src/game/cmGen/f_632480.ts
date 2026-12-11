// 0x632480 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afbd0=3, 4afd80=2, 53b900=1, 5e8290=9, 6699d0=1, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_632480(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x632480;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x632480:
        R.eax = (0x11a4) | 0; // 632480: mov eax, 0x11a4
        R.esp = (R.esp - R.eax) | 0; // 632485: call 0x945610
        R.push((R.ebx >>> 0)); // 63248a: push ebx
        R.push((R.ebp >>> 0)); // 63248b: push ebp
        R.push((R.esi >>> 0)); // 63248c: push esi
        R.push((R.edi >>> 0)); // 63248d: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 63248e: mov edi, ecx
        R.push(0xc); // 632490: push 0xc
        R.m.w16(((R.edi + 0x3e) | 0) >>> 0, 0x2); // 632492: mov word ptr [edi + 0x3e], 2
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 632498: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 63249d: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 63249f: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6324a2: cmp eax, ebx
        R.m.w32(((R.edi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 6324a4: mov dword ptr [edi + 0xa7], eax
        if (!R.zf) { pc = 0x632516; continue; } // 6324aa: jne 0x632516
        pc = 0x6324ac; continue;
      case 0x6324ac:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 6324ac: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 6324b0: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 6324b7: push eax
        R.push((R.ecx >>> 0)); // 6324b8: push ecx
        R.push((R.ebx >>> 0)); // 6324b9: push ebx
        R.push((R.ebx >>> 0)); // 6324ba: push ebx
        R.push(0x9e9d94); // 6324bb: push 0x9e9d94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6324c0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6324c5: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6324c8: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 6324cc: lea eax, [esp + 0x114]
        R.push(0xc6); // 6324d3: push 0xc6
        R.push((R.edx >>> 0)); // 6324d8: push edx
        R.push((R.eax >>> 0)); // 6324d9: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6324da: call 0x90d130
        R.push((R.eax >>> 0)); // 6324df: push eax
        R.push(0x9870e8); // 6324e0: push 0x9870e8
        R.push(0xae24d0); // 6324e5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6324ea: call 0x944c9f
        R.push((R.ebx >>> 0)); // 6324ef: push ebx
        R.push(0xae24d0); // 6324f0: push 0xae24d0
        R.push(0x9870e0); // 6324f5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6324fa: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6324ff: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 632502: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 632508: or eax, 0xffffffff
        R.edi = (R.pop()) | 0; // 63250b: pop edi
        R.esi = (R.pop()) | 0; // 63250c: pop esi
        R.ebp = (R.pop()) | 0; // 63250d: pop ebp
        R.ebx = (R.pop()) | 0; // 63250e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x11a4, 32)) | 0; // 63250f: add esp, 0x11a4
        return R.ret(0); // 632515: ret 
      case 0x632516:
        R.ecx = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 632516: mov ecx, dword ptr [0x9cfa14]
        R.edx = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 63251c: mov edx, dword ptr [0xae23a4]
        R.eax = ((R.ecx >>> 0)) | 0; // 632522: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 632524: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 632527: add eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 632529: lea ecx, [eax + eax*2]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 63252c: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 63252f: push eax
        R.call(0x6699d0, { n: 1, thisEcx: false, calleeClean: false }); // 632530: call 0x6699d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 632535: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632538: test eax, eax
        if (!R.zf) { pc = 0x6327a5; continue; } // 63253a: jne 0x6327a5
        pc = 0x632540; continue;
      case 0x632540:
        R.sub(R.m.u16(((R.edi + 0x40) | 0) >>> 0), 0x7d1, 16); // 632540: cmp word ptr [edi + 0x40], 0x7d1
        if (R.zf) { pc = 0x6327a5; continue; } // 632546: je 0x6327a5
        pc = 0x63254c; continue;
      case 0x63254c:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 63254c: mov eax, dword ptr [0xae235c]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 632551: mov esi, dword ptr [0xae23b4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 632557: cmp eax, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 632559: mov dword ptr [esp + 0x10], ebx
        if (R.cLE) { pc = 0x6325bf; continue; } // 63255d: jle 0x6325bf
        pc = 0x63255f; continue;
      case 0x63255f:
        R.ebp = (((R.esp + 0x214) | 0)) | 0; // 63255f: lea ebp, [esp + 0x214]
        pc = 0x632566; continue;
      case 0x632566:
        R.push((R.esi >>> 0)); // 632566: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 632567: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 63256c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63256f: test eax, eax
        if (!R.zf) { pc = 0x6325b7; continue; } // 632571: jne 0x6325b7
        pc = 0x632573; continue;
      case 0x632573:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x3e8, 16); // 632573: cmp word ptr [esi + 0x80], 0x3e8
        if (R.cLE) { pc = 0x63259e; continue; } // 63257c: jle 0x63259e
        pc = 0x63257e; continue;
      case 0x63257e:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 63257e: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632581: test eax, eax
        if (R.zf) { pc = 0x63259e; continue; } // 632583: je 0x63259e
        pc = 0x632585; continue;
      case 0x632585:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 632585: mov eax, dword ptr [eax + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632588: test eax, eax
        if (R.zf) { pc = 0x63259e; continue; } // 63258a: je 0x63259e
        pc = 0x63258c; continue;
      case 0x63258c:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 63258c: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 63258e: mov eax, dword ptr [0x9cfa14]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 632593: cmp ecx, eax
        if (!R.zf) { pc = 0x63259e; continue; } // 632595: jne 0x63259e
        pc = 0x632597; continue;
      case 0x632597:
        R.m.w32(((R.ebp) | 0) >>> 0, (R.esi >>> 0)); // 632597: mov dword ptr [ebp], esi
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 63259a: inc ebx
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 63259b: add ebp, 4
        pc = 0x63259e; continue;
      case 0x63259e:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 63259e: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 6325a2: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6325a8: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 6325a9: add esi, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6325af: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6325b1: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x632566; continue; } // 6325b5: jl 0x632566
        pc = 0x6325b7; continue;
      case 0x6325b7:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6325b7: test ebx, ebx
        if (!R.zf) { pc = 0x63277c; continue; } // 6325b9: jne 0x63277c
        pc = 0x6325bf; continue;
      case 0x6325bf:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 6325bf: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 6325c6: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 6325ca: push edx
        R.push((R.eax >>> 0)); // 6325cb: push eax
        R.push((R.ebx >>> 0)); // 6325cc: push ebx
        R.push((R.ebx >>> 0)); // 6325cd: push ebx
        R.push(0x9e9d94); // 6325ce: push 0x9e9d94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6325d3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6325d8: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 6325db: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6325e2: lea edx, [esp + 0x14]
        R.push(0xea); // 6325e6: push 0xea
        R.push((R.ecx >>> 0)); // 6325eb: push ecx
        R.push((R.edx >>> 0)); // 6325ec: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6325ed: call 0x90d130
        R.push((R.eax >>> 0)); // 6325f2: push eax
        R.push(0x9870e8); // 6325f3: push 0x9870e8
        R.push(0xae24d0); // 6325f8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6325fd: call 0x944c9f
        R.push((R.ebx >>> 0)); // 632602: push ebx
        R.push(0xae24d0); // 632603: push 0xae24d0
        R.push(0x9870e0); // 632608: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 63260d: call 0x5e8290
        R.eax = (R.m.u32(((0x9cf72c) | 0) >>> 0)) | 0; // 632612: mov eax, dword ptr [0x9cf72c]
        R.esi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 632617: mov esi, dword ptr [0xae23d0]
        R.push((R.ebx >>> 0)); // 63261d: push ebx
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 63261e: mov dword ptr [0xb67a34], ebx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 632624: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 632627: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 63262a: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 63262d: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 63262f: add ecx, esi
        R.push((R.ecx >>> 0)); // 632631: push ecx
        R.call(0x4afd80, { n: 11, thisEcx: false, calleeClean: false }); // 632632: call 0x4afd80
        R.edx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 632637: mov edx, dword ptr [edi + 0xa7]
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 63263d: add esp, 0x2c
        R.m.w32(((R.edx + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 632640: mov dword ptr [edx + 6], eax
        pc = 0x632643; continue;
      case 0x632643:
        R.ecx = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 632643: mov ecx, dword ptr [0x9cfa1c]
        R.eax = ((R.ecx >>> 0)) | 0; // 632649: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 63264b: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 63264e: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 632650: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 632653: mov eax, dword ptr [0xae23a4]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 632658: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 63265b: push ecx
        R.call(0x6699d0, { n: 1, thisEcx: false, calleeClean: false }); // 63265c: call 0x6699d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 632661: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632664: test eax, eax
        if (!R.zf) { pc = 0x63286a; continue; } // 632666: jne 0x63286a
        pc = 0x63266c; continue;
      case 0x63266c:
        R.sub(R.m.u16(((R.edi + 0x40) | 0) >>> 0), 0x7d1, 16); // 63266c: cmp word ptr [edi + 0x40], 0x7d1
        if (R.zf) { pc = 0x63286a; continue; } // 632672: je 0x63286a
        pc = 0x632678; continue;
      case 0x632678:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 632678: mov eax, dword ptr [0xae235c]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 63267d: mov esi, dword ptr [0xae23b4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632683: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 632685: mov dword ptr [esp + 0x10], ebx
        if (R.cLE) { pc = 0x6326eb; continue; } // 632689: jle 0x6326eb
        pc = 0x63268b; continue;
      case 0x63268b:
        R.ebp = (((R.esp + 0x214) | 0)) | 0; // 63268b: lea ebp, [esp + 0x214]
        pc = 0x632692; continue;
      case 0x632692:
        R.push((R.esi >>> 0)); // 632692: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 632693: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 632698: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63269b: test eax, eax
        if (!R.zf) { pc = 0x6326e3; continue; } // 63269d: jne 0x6326e3
        pc = 0x63269f; continue;
      case 0x63269f:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x1388, 16); // 63269f: cmp word ptr [esi + 0x80], 0x1388
        if (R.cLE) { pc = 0x6326ca; continue; } // 6326a8: jle 0x6326ca
        pc = 0x6326aa; continue;
      case 0x6326aa:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 6326aa: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6326ad: test eax, eax
        if (R.zf) { pc = 0x6326ca; continue; } // 6326af: je 0x6326ca
        pc = 0x6326b1; continue;
      case 0x6326b1:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 6326b1: mov eax, dword ptr [eax + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6326b4: test eax, eax
        if (R.zf) { pc = 0x6326ca; continue; } // 6326b6: je 0x6326ca
        pc = 0x6326b8; continue;
      case 0x6326b8:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6326b8: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 6326ba: mov eax, dword ptr [0x9cfa1c]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6326bf: cmp edx, eax
        if (!R.zf) { pc = 0x6326ca; continue; } // 6326c1: jne 0x6326ca
        pc = 0x6326c3; continue;
      case 0x6326c3:
        R.m.w32(((R.ebp) | 0) >>> 0, (R.esi >>> 0)); // 6326c3: mov dword ptr [ebp], esi
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6326c6: inc ebx
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 6326c7: add ebp, 4
        pc = 0x6326ca; continue;
      case 0x6326ca:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6326ca: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 6326ce: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6326d4: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 6326d5: add esi, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6326db: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6326dd: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x632692; continue; } // 6326e1: jl 0x632692
        pc = 0x6326e3; continue;
      case 0x6326e3:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6326e3: test ebx, ebx
        if (!R.zf) { pc = 0x63280f; continue; } // 6326e5: jne 0x63280f
        pc = 0x6326eb; continue;
      case 0x6326eb:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 6326eb: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6326f2: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 6326f6: push eax
        R.push((R.ecx >>> 0)); // 6326f7: push ecx
        R.push(0x0); // 6326f8: push 0
        R.push(0x0); // 6326fa: push 0
        R.push(0x9e9d94); // 6326fc: push 0x9e9d94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 632701: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 632706: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 632709: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 632710: lea eax, [esp + 0x14]
        R.push(0x118); // 632714: push 0x118
        R.push((R.edx >>> 0)); // 632719: push edx
        R.push((R.eax >>> 0)); // 63271a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 63271b: call 0x90d130
        R.push((R.eax >>> 0)); // 632720: push eax
        R.push(0x9870e8); // 632721: push 0x9870e8
        R.push(0xae24d0); // 632726: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 63272b: call 0x944c9f
        R.push(0x0); // 632730: push 0
        R.push(0xae24d0); // 632732: push 0xae24d0
        R.push(0x9870e0); // 632737: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 63273c: call 0x5e8290
        R.eax = (R.m.u32(((0x9cf63c) | 0) >>> 0)) | 0; // 632741: mov eax, dword ptr [0x9cf63c]
        R.esi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 632746: mov esi, dword ptr [0xae23d0]
        R.push(0x0); // 63274c: push 0
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 63274e: mov dword ptr [0xb67a34], 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 632758: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 63275b: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 63275e: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 632761: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 632763: add ecx, esi
        R.push((R.ecx >>> 0)); // 632765: push ecx
        R.call(0x4afd80, { n: 11, thisEcx: false, calleeClean: false }); // 632766: call 0x4afd80
        R.edx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 63276b: mov edx, dword ptr [edi + 0xa7]
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 632771: add esp, 0x2c
        R.m.w32(((R.edx + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 632774: mov dword ptr [edx + 6], eax
        pc = 0x632832; continue; // 632777: jmp 0x632832
      case 0x63277c:
        R.push(0x1); // 63277c: push 1
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 63277e: lea eax, [esp + 0x218]
        R.push((R.ebx >>> 0)); // 632785: push ebx
        R.push((R.eax >>> 0)); // 632786: push eax
        R.call(0x4afbd0, { n: 3, thisEcx: false, calleeClean: false }); // 632787: call 0x4afbd0
        R.ecx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 63278c: mov ecx, dword ptr [edi + 0xa7]
        R.edx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 632792: mov edx, dword ptr [esp + 0x220]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 632799: add esp, 0xc
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 63279c: xor ebx, ebx
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 63279e: mov dword ptr [ecx], edx
        pc = 0x632643; continue; // 6327a0: jmp 0x632643
      case 0x6327a5:
        R.eax = (R.m.u32(((0x9cf72c) | 0) >>> 0)) | 0; // 6327a5: mov eax, dword ptr [0x9cf72c]
        R.ebp = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 6327aa: mov ebp, dword ptr [0xae23d0]
        R.push((R.ebx >>> 0)); // 6327b0: push ebx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6327b1: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6327b4: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 6327b7: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6327ba: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6327bc: add ecx, ebp
        R.push((R.ecx >>> 0)); // 6327be: push ecx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 6327bf: call 0x4afd80
        R.edx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 6327c4: mov edx, dword ptr [edi + 0xa7]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6327ca: add esp, 8
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 6327cd: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 6327cf: mov eax, dword ptr [edi + 0xa7]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebx >>> 0), 32); // 6327d5: cmp dword ptr [eax], ebx
        if (!R.zf) { pc = 0x632643; continue; } // 6327d7: jne 0x632643
        pc = 0x6327dd; continue;
      case 0x6327dd:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 6327dd: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6327e4: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 6327e8: push ecx
        R.push((R.edx >>> 0)); // 6327e9: push edx
        R.push((R.ebx >>> 0)); // 6327ea: push ebx
        R.push((R.ebx >>> 0)); // 6327eb: push ebx
        R.push(0x9e9d94); // 6327ec: push 0x9e9d94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6327f1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6327f6: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 6327f9: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 632800: lea ecx, [esp + 0x14]
        R.push(0xd1); // 632804: push 0xd1
        R.push((R.eax >>> 0)); // 632809: push eax
        pc = 0x6328cd; continue; // 63280a: jmp 0x6328cd
      case 0x63280f:
        R.push(0x1); // 63280f: push 1
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 632811: lea eax, [esp + 0x218]
        R.push((R.ebx >>> 0)); // 632818: push ebx
        R.push((R.eax >>> 0)); // 632819: push eax
        R.call(0x4afbd0, { n: 3, thisEcx: false, calleeClean: false }); // 63281a: call 0x4afbd0
        R.ecx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 63281f: mov ecx, dword ptr [edi + 0xa7]
        R.edx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 632825: mov edx, dword ptr [esp + 0x220]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 63282c: add esp, 0xc
        R.m.w32(((R.ecx + 0x6) | 0) >>> 0, (R.edx >>> 0)); // 63282f: mov dword ptr [ecx + 6], edx
        pc = 0x632832; continue;
      case 0x632832:
        R.edx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 632832: mov edx, dword ptr [edi + 0xa7]
        R.m.w8(((R.edx + 0x4) | 0) >>> 0, 0x0); // 632838: mov byte ptr [edx + 4], 0
        R.eax = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 63283c: mov eax, dword ptr [edi + 0xa7]
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x0); // 632842: mov byte ptr [eax + 5], 0
        R.ecx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 632846: mov ecx, dword ptr [edi + 0xa7]
        R.eax = (0x1) | 0; // 63284c: mov eax, 1
        R.m.w8(((R.ecx + 0xa) | 0) >>> 0, 0x0); // 632851: mov byte ptr [ecx + 0xa], 0
        R.edx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 632855: mov edx, dword ptr [edi + 0xa7]
        R.edi = (R.pop()) | 0; // 63285b: pop edi
        R.esi = (R.pop()) | 0; // 63285c: pop esi
        R.ebp = (R.pop()) | 0; // 63285d: pop ebp
        R.m.w8(((R.edx + 0xb) | 0) >>> 0, 0x0); // 63285e: mov byte ptr [edx + 0xb], 0
        R.ebx = (R.pop()) | 0; // 632862: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x11a4, 32)) | 0; // 632863: add esp, 0x11a4
        return R.ret(0); // 632869: ret 
      case 0x63286a:
        R.eax = (R.m.u32(((0x9cf63c) | 0) >>> 0)) | 0; // 63286a: mov eax, dword ptr [0x9cf63c]
        R.ebp = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 63286f: mov ebp, dword ptr [0xae23d0]
        R.push((R.ebx >>> 0)); // 632875: push ebx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 632876: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 632879: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 63287c: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 63287f: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 632881: add ecx, ebp
        R.push((R.ecx >>> 0)); // 632883: push ecx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 632884: call 0x4afd80
        R.edx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 632889: mov edx, dword ptr [edi + 0xa7]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 63288f: add esp, 8
        R.m.w32(((R.edx + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 632892: mov dword ptr [edx + 6], eax
        R.eax = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 632895: mov eax, dword ptr [edi + 0xa7]
        R.sub(R.m.u32(((R.eax + 0x6) | 0) >>> 0), (R.ebx >>> 0), 32); // 63289b: cmp dword ptr [eax + 6], ebx
        if (!R.zf) { pc = 0x632832; continue; } // 63289e: jne 0x632832
        pc = 0x6328a0; continue;
      case 0x6328a0:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 6328a0: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6328a7: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 6328ab: push ecx
        R.push((R.edx >>> 0)); // 6328ac: push edx
        R.push((R.ebx >>> 0)); // 6328ad: push ebx
        R.push((R.ebx >>> 0)); // 6328ae: push ebx
        R.push(0x9e9d94); // 6328af: push 0x9e9d94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6328b4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6328b9: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 6328bc: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6328c3: lea ecx, [esp + 0x14]
        R.push(0xff); // 6328c7: push 0xff
        R.push((R.eax >>> 0)); // 6328cc: push eax
        pc = 0x6328cd; continue;
      case 0x6328cd:
        R.push((R.ecx >>> 0)); // 6328cd: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6328ce: call 0x90d130
        R.push((R.eax >>> 0)); // 6328d3: push eax
        R.push(0x9870e8); // 6328d4: push 0x9870e8
        R.push(0xae24d0); // 6328d9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6328de: call 0x944c9f
        R.push((R.ebx >>> 0)); // 6328e3: push ebx
        R.push(0xae24d0); // 6328e4: push 0xae24d0
        R.push(0x9870e0); // 6328e9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6328ee: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6328f3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 6328f6: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6328fc: xor eax, eax
        R.edi = (R.pop()) | 0; // 6328fe: pop edi
        R.esi = (R.pop()) | 0; // 6328ff: pop esi
        R.ebp = (R.pop()) | 0; // 632900: pop ebp
        R.ebx = (R.pop()) | 0; // 632901: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x11a4, 32)) | 0; // 632902: add esp, 0x11a4
        return R.ret(0); // 632908: ret 
      default: throw new Error(`f_632480: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
