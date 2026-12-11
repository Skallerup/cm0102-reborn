// 0x539750 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_539750(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x539750;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x539750:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 539750: mov eax, dword ptr [0xae2350]
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 539755: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 53975b: push ebx
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 53975c: lea eax, [eax + eax*8]
        R.push((R.ebp >>> 0)); // 53975f: push ebp
        R.push((R.esi >>> 0)); // 539760: push esi
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 539761: shl eax, 2
        R.push((R.edi >>> 0)); // 539764: push edi
        R.push((R.eax >>> 0)); // 539765: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 539766: call 0x944e46
        R.edx = ((R.eax >>> 0)) | 0; // 53976b: mov edx, eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 53976d: xor esi, esi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53976f: add esp, 4
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 539772: cmp edx, esi
        R.m.w32(((0xae2338) | 0) >>> 0, (R.edx >>> 0)); // 539774: mov dword ptr [0xae2338], edx
        if (!R.zf) { pc = 0x5397e9; continue; } // 53977a: jne 0x5397e9
        pc = 0x53977c; continue;
      case 0x53977c:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 53977c: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 539780: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 539787: push ecx
        R.push((R.edx >>> 0)); // 539788: push edx
        R.push((R.esi >>> 0)); // 539789: push esi
        R.push((R.esi >>> 0)); // 53978a: push esi
        R.push(0x9b5ac8); // 53978b: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 539790: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 539795: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 539798: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 53979c: lea ecx, [esp + 0x118]
        R.push(0x2c4f); // 5397a3: push 0x2c4f
        R.push((R.eax >>> 0)); // 5397a8: push eax
        R.push((R.ecx >>> 0)); // 5397a9: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5397aa: call 0x90d130
        R.push((R.eax >>> 0)); // 5397af: push eax
        R.push(0x9870e8); // 5397b0: push 0x9870e8
        R.push(0xae24d0); // 5397b5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5397ba: call 0x944c9f
        R.push((R.esi >>> 0)); // 5397bf: push esi
        R.push(0xae24d0); // 5397c0: push 0xae24d0
        R.push(0x9870e0); // 5397c5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5397ca: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5397cf: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5397d2: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5397d8: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5397dd: call 0x5a8f60
        R.push(0xffffffff); // 5397e2: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5397e4: call 0x945934
        pc = 0x5397e9; continue;
      case 0x5397e9:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5397e9: mov eax, dword ptr [0xae2350]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5397ee: xor ecx, ecx
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5397f0: cmp eax, esi
        if (R.cLE) { pc = 0x539862; continue; } // 5397f2: jle 0x539862
        pc = 0x5397f4; continue;
      case 0x5397f4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5397f4: xor eax, eax
        pc = 0x5397fe; continue; // 5397f6: jmp 0x5397fe
      case 0x5397f8:
        R.edx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 5397f8: mov edx, dword ptr [0xae2338]
        pc = 0x5397fe; continue;
      case 0x5397fe:
        R.m.w32(((R.eax + R.edx + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 5397fe: mov dword ptr [eax + edx + 0xc], esi
        R.edx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 539802: mov edx, dword ptr [0xae2338]
        R.m.w32(((R.eax + R.edx + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 539808: mov dword ptr [eax + edx + 0x10], esi
        R.edx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 53980c: mov edx, dword ptr [0xae2338]
        R.m.w32(((R.eax + R.edx + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 539812: mov dword ptr [eax + edx + 0x14], esi
        R.edi = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 539816: mov edi, dword ptr [0xae2338]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 53981c: or edx, 0xffffffff
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 53981f: inc ecx
        R.m.w32(((R.eax + R.edi) | 0) >>> 0, (R.edx >>> 0)); // 539820: mov dword ptr [eax + edi], edx
        R.edi = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 539823: mov edi, dword ptr [0xae2338]
        R.m.w32(((R.eax + R.edi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 539829: mov dword ptr [eax + edi + 4], edx
        R.edi = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 53982d: mov edi, dword ptr [0xae2338]
        R.m.w32(((R.eax + R.edi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 539833: mov dword ptr [eax + edi + 8], edx
        R.edx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 539837: mov edx, dword ptr [0xae2338]
        R.m.w32(((R.eax + R.edx + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 53983d: mov dword ptr [eax + edx + 0x18], esi
        R.edx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 539841: mov edx, dword ptr [0xae2338]
        R.m.w32(((R.eax + R.edx + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 539847: mov dword ptr [eax + edx + 0x1c], esi
        R.edx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 53984b: mov edx, dword ptr [0xae2338]
        R.m.w32(((R.eax + R.edx + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 539851: mov dword ptr [eax + edx + 0x20], esi
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 539855: mov edx, dword ptr [0xae2350]
        R.eax = (R.add((R.eax >>> 0), 0x24, 32)) | 0; // 53985b: add eax, 0x24
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 53985e: cmp ecx, edx
        if (R.cL) { pc = 0x5397f8; continue; } // 539860: jl 0x5397f8
        pc = 0x539862; continue;
      case 0x539862:
        R.ecx = (R.m.u32(((0xae239c) | 0) >>> 0)) | 0; // 539862: mov ecx, dword ptr [0xae239c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 539868: xor eax, eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 53986a: xor edi, edi
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 53986c: cmp ecx, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xffffffff); // 53986e: mov dword ptr [esp + 0x14], 0xffffffff
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 539876: mov dword ptr [esp + 0x10], esi
        if (R.cLE) { pc = 0x539932; continue; } // 53987a: jle 0x539932
        pc = 0x539880; continue;
      case 0x539880:
        R.edx = (R.m.u32(((0xae23f4) | 0) >>> 0)) | 0; // 539880: mov edx, dword ptr [0xae23f4]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 539886: xor ecx, ecx
        pc = 0x539888; continue;
      case 0x539888:
        R.ebx = (R.m.u32(((R.ecx + R.edx + 0x37) | 0) >>> 0)) | 0; // 539888: mov ebx, dword ptr [ecx + edx + 0x37]
        R.sub((R.ebx >>> 0), 0xffffffff, 32); // 53988c: cmp ebx, -1
        if (R.cLE) { pc = 0x539916; continue; } // 53988f: jle 0x539916
        pc = 0x539895; continue;
      case 0x539895:
        R.sub((R.ebx >>> 0), R.m.u32(((0xae2350) | 0) >>> 0), 32); // 539895: cmp ebx, dword ptr [0xae2350]
        if (!R.cL) { pc = 0x539916; continue; } // 53989b: jge 0x539916
        pc = 0x53989d; continue;
      case 0x53989d:
        R.ebp = (((R.ebx + R.ebx * 8) | 0)) | 0; // 53989d: lea ebp, [ebx + ebx*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 5398a0: shl ebp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.ebx >>> 0), 32)) | 0; // 5398a3: add ebp, ebx
        R.ebx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5398a5: mov ebx, dword ptr [0xae23a8]
        R.ebx = (((R.ebx + R.ebp * 2) | 0)) | 0; // 5398ab: lea ebx, [ebx + ebp*2]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5398ae: cmp eax, ebx
        if (R.zf) { pc = 0x53990e; continue; } // 5398b0: je 0x53990e
        pc = 0x5398b2; continue;
      case 0x5398b2:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5398b2: test eax, eax
        if (R.zf) { pc = 0x5398e6; continue; } // 5398b4: je 0x5398e6
        pc = 0x5398b6; continue;
      case 0x5398b6:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5398b6: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 5398b8: mov edx, dword ptr [0xae2338]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5398be: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5398c1: shl eax, 2
        R.m.w32(((R.eax + R.edx + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5398c4: mov dword ptr [eax + edx + 0x10], esi
        R.edx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 5398c8: mov edx, dword ptr [0xae2338]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5398ce: mov esi, dword ptr [esp + 0x14]
        R.m.w32(((R.eax + R.edx + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 5398d2: mov dword ptr [eax + edx + 4], esi
        R.edx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 5398d6: mov edx, dword ptr [0xae2338]
        R.m.w32(((R.eax + R.edx + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 5398dc: mov dword ptr [eax + edx + 0x1c], edi
        R.edx = (R.m.u32(((0xae23f4) | 0) >>> 0)) | 0; // 5398e0: mov edx, dword ptr [0xae23f4]
        pc = 0x5398e6; continue;
      case 0x5398e6:
        R.eax = (R.m.u32(((R.ecx + R.edx + 0x37) | 0) >>> 0)) | 0; // 5398e6: mov eax, dword ptr [ecx + edx + 0x37]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5398ea: mov edi, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 5398ee: mov dword ptr [esp + 0x14], edi
        R.edi = (0x1) | 0; // 5398f2: mov edi, 1
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 5398f7: lea esi, [eax + eax*8]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 5398fa: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5398fd: add esi, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5398ff: mov eax, dword ptr [0xae23a8]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 539904: lea eax, [eax + esi*2]
        R.esi = (((R.m.u8(((R.ecx + R.edx + 0x3b) | 0) >>> 0)) << 24 >> 24)) | 0; // 539907: movsx esi, byte ptr [ecx + edx + 0x3b]
        pc = 0x539916; continue; // 53990c: jmp 0x539916
      case 0x53990e:
        R.ebx = (((R.m.u8(((R.ecx + R.edx + 0x3b) | 0) >>> 0)) << 24 >> 24)) | 0; // 53990e: movsx ebx, byte ptr [ecx + edx + 0x3b]
        R.esi = (R.add((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 539913: add esi, ebx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 539915: inc edi
        pc = 0x539916; continue;
      case 0x539916:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 539916: mov ebx, dword ptr [esp + 0x10]
        R.ebp = (R.m.u32(((0xae239c) | 0) >>> 0)) | 0; // 53991a: mov ebp, dword ptr [0xae239c]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 539920: inc ebx
        R.ecx = (R.add((R.ecx >>> 0), 0x3c, 32)) | 0; // 539921: add ecx, 0x3c
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 539924: cmp ebx, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 539926: mov dword ptr [esp + 0x10], ebx
        if (R.cL) { pc = 0x539888; continue; } // 53992a: jl 0x539888
        pc = 0x539930; continue;
      case 0x539930:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 539930: xor esi, esi
        pc = 0x539932; continue;
      case 0x539932:
        R.ecx = (R.m.u32(((0xae2398) | 0) >>> 0)) | 0; // 539932: mov ecx, dword ptr [0xae2398]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 539938: xor eax, eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 53993a: xor ebp, ebp
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 53993c: xor edi, edi
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 53993e: cmp ecx, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xffffffff); // 539940: mov dword ptr [esp + 0x14], 0xffffffff
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 539948: mov dword ptr [esp + 0x10], esi
        if (R.cLE) { pc = 0x539a03; continue; } // 53994c: jle 0x539a03
        pc = 0x539952; continue;
      case 0x539952:
        R.edx = (R.m.u32(((0xae23f0) | 0) >>> 0)) | 0; // 539952: mov edx, dword ptr [0xae23f0]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 539958: xor ecx, ecx
        pc = 0x53995a; continue;
      case 0x53995a:
        R.esi = (R.m.u32(((R.ecx + R.edx + 0x37) | 0) >>> 0)) | 0; // 53995a: mov esi, dword ptr [ecx + edx + 0x37]
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 53995e: cmp esi, -1
        if (R.cLE) { pc = 0x5399e7; continue; } // 539961: jle 0x5399e7
        pc = 0x539967; continue;
      case 0x539967:
        R.sub((R.esi >>> 0), R.m.u32(((0xae2350) | 0) >>> 0), 32); // 539967: cmp esi, dword ptr [0xae2350]
        if (!R.cL) { pc = 0x5399e7; continue; } // 53996d: jge 0x5399e7
        pc = 0x53996f; continue;
      case 0x53996f:
        R.ebx = (((R.esi + R.esi * 8) | 0)) | 0; // 53996f: lea ebx, [esi + esi*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 539972: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.esi >>> 0), 32)) | 0; // 539975: add ebx, esi
        R.esi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 539977: mov esi, dword ptr [0xae23a8]
        R.esi = (((R.esi + R.ebx * 2) | 0)) | 0; // 53997d: lea esi, [esi + ebx*2]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 539980: cmp eax, esi
        if (R.zf) { pc = 0x5399df; continue; } // 539982: je 0x5399df
        pc = 0x539984; continue;
      case 0x539984:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 539984: test eax, eax
        if (R.zf) { pc = 0x5399b7; continue; } // 539986: je 0x5399b7
        pc = 0x539988; continue;
      case 0x539988:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 539988: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 53998a: mov edx, dword ptr [0xae2338]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 539990: mov esi, dword ptr [esp + 0x14]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 539994: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 539997: shl eax, 2
        R.m.w32(((R.eax + R.edx + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 53999a: mov dword ptr [eax + edx + 0xc], ebp
        R.edx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 53999e: mov edx, dword ptr [0xae2338]
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.esi >>> 0)); // 5399a4: mov dword ptr [eax + edx], esi
        R.edx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 5399a7: mov edx, dword ptr [0xae2338]
        R.m.w32(((R.eax + R.edx + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 5399ad: mov dword ptr [eax + edx + 0x18], edi
        R.edx = (R.m.u32(((0xae23f0) | 0) >>> 0)) | 0; // 5399b1: mov edx, dword ptr [0xae23f0]
        pc = 0x5399b7; continue;
      case 0x5399b7:
        R.eax = (R.m.u32(((R.ecx + R.edx + 0x37) | 0) >>> 0)) | 0; // 5399b7: mov eax, dword ptr [ecx + edx + 0x37]
        R.edi = (0x1) | 0; // 5399bb: mov edi, 1
        R.ebp = (((R.m.u8(((R.ecx + R.edx + 0x3b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5399c0: movsx ebp, byte ptr [ecx + edx + 0x3b]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 5399c5: lea esi, [eax + eax*8]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 5399c8: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5399cb: add esi, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5399cd: mov eax, dword ptr [0xae23a8]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 5399d2: lea eax, [eax + esi*2]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5399d5: mov esi, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 5399d9: mov dword ptr [esp + 0x14], esi
        pc = 0x5399e7; continue; // 5399dd: jmp 0x5399e7
      case 0x5399df:
        R.esi = (((R.m.u8(((R.ecx + R.edx + 0x3b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5399df: movsx esi, byte ptr [ecx + edx + 0x3b]
        R.ebp = (R.add((R.ebp >>> 0), (R.esi >>> 0), 32)) | 0; // 5399e4: add ebp, esi
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5399e6: inc edi
        pc = 0x5399e7; continue;
      case 0x5399e7:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5399e7: mov esi, dword ptr [esp + 0x10]
        R.ebx = (R.m.u32(((0xae2398) | 0) >>> 0)) | 0; // 5399eb: mov ebx, dword ptr [0xae2398]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5399f1: inc esi
        R.ecx = (R.add((R.ecx >>> 0), 0x3c, 32)) | 0; // 5399f2: add ecx, 0x3c
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5399f5: cmp esi, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5399f7: mov dword ptr [esp + 0x10], esi
        if (R.cL) { pc = 0x53995a; continue; } // 5399fb: jl 0x53995a
        pc = 0x539a01; continue;
      case 0x539a01:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 539a01: xor esi, esi
        pc = 0x539a03; continue;
      case 0x539a03:
        R.ecx = (R.m.u32(((0xae23a0) | 0) >>> 0)) | 0; // 539a03: mov ecx, dword ptr [0xae23a0]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 539a09: xor eax, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 539a0b: xor ebx, ebx
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 539a0d: cmp ecx, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xffffffff); // 539a0f: mov dword ptr [esp + 0x14], 0xffffffff
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 539a17: mov dword ptr [esp + 0x10], esi
        if (R.cLE) { pc = 0x539ad1; continue; } // 539a1b: jle 0x539ad1
        pc = 0x539a21; continue;
      case 0x539a21:
        R.edx = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 539a21: mov edx, dword ptr [0xae23f8]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 539a27: xor ecx, ecx
        pc = 0x539a29; continue;
      case 0x539a29:
        R.edi = (R.m.u32(((R.ecx + R.edx + 0x37) | 0) >>> 0)) | 0; // 539a29: mov edi, dword ptr [ecx + edx + 0x37]
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 539a2d: cmp edi, -1
        if (R.cLE) { pc = 0x539ab7; continue; } // 539a30: jle 0x539ab7
        pc = 0x539a36; continue;
      case 0x539a36:
        R.sub((R.edi >>> 0), R.m.u32(((0xae2350) | 0) >>> 0), 32); // 539a36: cmp edi, dword ptr [0xae2350]
        if (!R.cL) { pc = 0x539ab7; continue; } // 539a3c: jge 0x539ab7
        pc = 0x539a3e; continue;
      case 0x539a3e:
        R.ebp = (((R.edi + R.edi * 8) | 0)) | 0; // 539a3e: lea ebp, [edi + edi*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 539a41: shl ebp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 539a44: add ebp, edi
        R.edi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 539a46: mov edi, dword ptr [0xae23a8]
        R.edi = (((R.edi + R.ebp * 2) | 0)) | 0; // 539a4c: lea edi, [edi + ebp*2]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 539a4f: cmp eax, edi
        if (R.zf) { pc = 0x539aaf; continue; } // 539a51: je 0x539aaf
        pc = 0x539a53; continue;
      case 0x539a53:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 539a53: test eax, eax
        if (R.zf) { pc = 0x539a87; continue; } // 539a55: je 0x539a87
        pc = 0x539a57; continue;
      case 0x539a57:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 539a57: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 539a59: mov edx, dword ptr [0xae2338]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 539a5f: mov edi, dword ptr [esp + 0x14]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 539a63: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 539a66: shl eax, 2
        R.m.w32(((R.eax + R.edx + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 539a69: mov dword ptr [eax + edx + 0x14], ebx
        R.edx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 539a6d: mov edx, dword ptr [0xae2338]
        R.m.w32(((R.eax + R.edx + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 539a73: mov dword ptr [eax + edx + 8], edi
        R.edx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 539a77: mov edx, dword ptr [0xae2338]
        R.m.w32(((R.eax + R.edx + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 539a7d: mov dword ptr [eax + edx + 0x20], esi
        R.edx = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 539a81: mov edx, dword ptr [0xae23f8]
        pc = 0x539a87; continue;
      case 0x539a87:
        R.eax = (R.m.u32(((R.ecx + R.edx + 0x37) | 0) >>> 0)) | 0; // 539a87: mov eax, dword ptr [ecx + edx + 0x37]
        R.ebx = (((R.m.u8(((R.ecx + R.edx + 0x3b) | 0) >>> 0)) << 24 >> 24)) | 0; // 539a8b: movsx ebx, byte ptr [ecx + edx + 0x3b]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 539a90: lea esi, [eax + eax*8]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 539a93: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 539a96: add esi, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 539a98: mov eax, dword ptr [0xae23a8]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 539a9d: lea eax, [eax + esi*2]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 539aa0: mov esi, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 539aa4: mov dword ptr [esp + 0x14], esi
        R.esi = (0x1) | 0; // 539aa8: mov esi, 1
        pc = 0x539ab7; continue; // 539aad: jmp 0x539ab7
      case 0x539aaf:
        R.edi = (((R.m.u8(((R.ecx + R.edx + 0x3b) | 0) >>> 0)) << 24 >> 24)) | 0; // 539aaf: movsx edi, byte ptr [ecx + edx + 0x3b]
        R.ebx = (R.add((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 539ab4: add ebx, edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 539ab6: inc esi
        pc = 0x539ab7; continue;
      case 0x539ab7:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 539ab7: mov edi, dword ptr [esp + 0x10]
        R.ebp = (R.m.u32(((0xae23a0) | 0) >>> 0)) | 0; // 539abb: mov ebp, dword ptr [0xae23a0]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 539ac1: inc edi
        R.ecx = (R.add((R.ecx >>> 0), 0x3c, 32)) | 0; // 539ac2: add ecx, 0x3c
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 539ac5: cmp edi, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 539ac7: mov dword ptr [esp + 0x10], edi
        if (R.cL) { pc = 0x539a29; continue; } // 539acb: jl 0x539a29
        pc = 0x539ad1; continue;
      case 0x539ad1:
        R.edi = (R.pop()) | 0; // 539ad1: pop edi
        R.esi = (R.pop()) | 0; // 539ad2: pop esi
        R.ebp = (R.pop()) | 0; // 539ad3: pop ebp
        R.ebx = (R.pop()) | 0; // 539ad4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 539ad5: add esp, 0x208
        return R.ret(0); // 539adb: ret 
      default: throw new Error(`f_539750: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
