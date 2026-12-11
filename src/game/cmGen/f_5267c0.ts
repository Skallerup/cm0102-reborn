// 0x5267c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 60ba80=2, 90d130=0, 944c94=1, 944c9f=3, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=1t, 945501=2, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5267c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5267c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5267c0:
        R.esp = (R.sub((R.esp >>> 0), 0x628, 32)) | 0; // 5267c0: sub esp, 0x628
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5267c6: mov eax, dword ptr [0xae235c]
        R.push((R.ebx >>> 0)); // 5267cb: push ebx
        R.push((R.ebp >>> 0)); // 5267cc: push ebp
        R.push((R.esi >>> 0)); // 5267cd: push esi
        R.push((R.edi >>> 0)); // 5267ce: push edi
        R.ecx = (((R.eax * 4) | 0)) | 0; // 5267cf: lea ecx, [eax*4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5267d6: xor edi, edi
        R.push((R.ecx >>> 0)); // 5267d8: push ecx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 5267d9: mov dword ptr [esp + 0x2c], edi
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5267dd: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 5267e2: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5267e4: add esp, 4
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5267e7: cmp esi, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5267e9: mov dword ptr [esp + 0x10], esi
        if (R.zf) { pc = 0x527229; continue; } // 5267ed: je 0x527229
        pc = 0x5267f3; continue;
      case 0x5267f3:
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5267f3: mov eax, dword ptr [0xae23a8]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x14); // 5267f8: mov dword ptr [esp + 0x2c], 0x14
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 526800: cmp eax, edi
        if (!R.zf) { pc = 0x52687a; continue; } // 526802: jne 0x52687a
        pc = 0x526804; continue;
      case 0x526804:
        R.edx = (((R.esp + 0x338) | 0)) | 0; // 526804: lea edx, [esp + 0x338]
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 52680b: lea eax, [esp + 0x238]
        R.push((R.edx >>> 0)); // 526812: push edx
        R.push((R.eax >>> 0)); // 526813: push eax
        R.push((R.edi >>> 0)); // 526814: push edi
        R.push((R.edi >>> 0)); // 526815: push edi
        R.push(0x9b5ac8); // 526816: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 52681b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 526820: add esp, 0x14
        R.ecx = (((R.esp + 0x338) | 0)) | 0; // 526823: lea ecx, [esp + 0x338]
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 52682a: lea edx, [esp + 0x238]
        R.push(0x4f6); // 526831: push 0x4f6
        R.push((R.ecx >>> 0)); // 526836: push ecx
        R.push((R.edx >>> 0)); // 526837: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 526838: call 0x90d130
        R.push((R.eax >>> 0)); // 52683d: push eax
        R.push(0x9870e8); // 52683e: push 0x9870e8
        R.push(0xae24d0); // 526843: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 526848: call 0x944c9f
        R.push((R.edi >>> 0)); // 52684d: push edi
        R.push(0xae24d0); // 52684e: push 0xae24d0
        R.push(0x9870e0); // 526853: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 526858: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 52685d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 526860: mov dword ptr [0xb67a34], edi
        R.push((R.esi >>> 0)); // 526866: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 526867: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52686c: add esp, 4
        R.edi = (R.pop()) | 0; // 52686f: pop edi
        R.esi = (R.pop()) | 0; // 526870: pop esi
        R.ebp = (R.pop()) | 0; // 526871: pop ebp
        R.ebx = (R.pop()) | 0; // 526872: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x628, 32)) | 0; // 526873: add esp, 0x628
        return R.ret(0); // 526879: ret 
      case 0x52687a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x63c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 52687a: mov al, byte ptr [esp + 0x63c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 526881: cmp al, 2
        if (R.zf) { pc = 0x52688d; continue; } // 526883: je 0x52688d
        pc = 0x526885; continue;
      case 0x526885:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 526885: cmp al, 1
        if (R.zf) { pc = 0x52688d; continue; } // 526887: je 0x52688d
        pc = 0x526889; continue;
      case 0x526889:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 526889: xor ebx, ebx
        pc = 0x526892; continue; // 52688b: jmp 0x526892
      case 0x52688d:
        R.ebx = (0x1) | 0; // 52688d: mov ebx, 1
        pc = 0x526892; continue;
      case 0x526892:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 526892: mov eax, dword ptr [0xae235c]
        R.push(0x4); // 526897: push 4
        R.push((R.eax >>> 0)); // 526899: push eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 52689a: mov dword ptr [esp + 0x20], ebx
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 52689e: call 0x945501
        R.ebp = ((R.eax >>> 0)) | 0; // 5268a3: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5268a5: add esp, 8
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 5268a8: cmp ebp, edi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebp >>> 0)); // 5268aa: mov dword ptr [esp + 0x30], ebp
        if (!R.zf) { pc = 0x526923; continue; } // 5268ae: jne 0x526923
        pc = 0x5268b0; continue;
      case 0x5268b0:
        R.ecx = (((R.esp + 0x538) | 0)) | 0; // 5268b0: lea ecx, [esp + 0x538]
        R.edx = (((R.esp + 0x438) | 0)) | 0; // 5268b7: lea edx, [esp + 0x438]
        R.push((R.ecx >>> 0)); // 5268be: push ecx
        R.push((R.edx >>> 0)); // 5268bf: push edx
        R.push((R.edi >>> 0)); // 5268c0: push edi
        R.push((R.edi >>> 0)); // 5268c1: push edi
        R.push(0x9b5ac8); // 5268c2: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5268c7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5268cc: add esp, 0x14
        R.eax = (((R.esp + 0x538) | 0)) | 0; // 5268cf: lea eax, [esp + 0x538]
        R.ecx = (((R.esp + 0x438) | 0)) | 0; // 5268d6: lea ecx, [esp + 0x438]
        R.push(0x513); // 5268dd: push 0x513
        R.push((R.eax >>> 0)); // 5268e2: push eax
        R.push((R.ecx >>> 0)); // 5268e3: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5268e4: call 0x90d130
        R.push((R.eax >>> 0)); // 5268e9: push eax
        R.push(0x9870e8); // 5268ea: push 0x9870e8
        R.push(0xae24d0); // 5268ef: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5268f4: call 0x944c9f
        R.push((R.edi >>> 0)); // 5268f9: push edi
        R.push(0xae24d0); // 5268fa: push 0xae24d0
        R.push(0x9870e0); // 5268ff: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 526904: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 526909: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 52690c: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 526912: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 526917: call 0x5a8f60
        R.push(0xffffffff); // 52691c: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 52691e: call 0x945934
        pc = 0x526923; continue;
      case 0x526923:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 526923: mov eax, dword ptr [0xae235c]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 526928: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 52692e: add ecx, eax
        R.push(0xd0); // 526930: push 0xd0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 526935: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 526938: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 52693b: add edx, eax
        R.esi = (((R.ecx + R.edx * 4 + -0x245) | 0)) | 0; // 52693d: lea esi, [ecx + edx*4 - 0x245]
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 526944: mov edx, dword ptr [0xae2350]
        R.push((R.edx >>> 0)); // 52694a: push edx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 52694b: mov dword ptr [esp + 0x28], esi
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 52694f: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 526954: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 526957: cmp eax, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 526959: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x5269cc; continue; } // 52695d: jne 0x5269cc
        pc = 0x52695f; continue;
      case 0x52695f:
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 52695f: lea eax, [esp + 0x138]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 526966: lea ecx, [esp + 0x38]
        R.push((R.eax >>> 0)); // 52696a: push eax
        R.push((R.ecx >>> 0)); // 52696b: push ecx
        R.push((R.edi >>> 0)); // 52696c: push edi
        R.push((R.edi >>> 0)); // 52696d: push edi
        R.push(0x9b5ac8); // 52696e: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 526973: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 526978: add esp, 0x14
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 52697b: lea edx, [esp + 0x138]
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 526982: lea eax, [esp + 0x38]
        R.push(0x51b); // 526986: push 0x51b
        R.push((R.edx >>> 0)); // 52698b: push edx
        R.push((R.eax >>> 0)); // 52698c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 52698d: call 0x90d130
        R.push((R.eax >>> 0)); // 526992: push eax
        R.push(0x9870e8); // 526993: push 0x9870e8
        R.push(0xae24d0); // 526998: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 52699d: call 0x944c9f
        R.push((R.edi >>> 0)); // 5269a2: push edi
        R.push(0xae24d0); // 5269a3: push 0xae24d0
        R.push(0x9870e0); // 5269a8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5269ad: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5269b2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5269b5: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5269bb: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5269c0: call 0x5a8f60
        R.push(0xffffffff); // 5269c5: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5269c7: call 0x945934
        pc = 0x5269cc; continue;
      case 0x5269cc:
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 5269cc: cmp ebx, edi
        if (R.zf) { pc = 0x5269d8; continue; } // 5269ce: je 0x5269d8
        pc = 0x5269d0; continue;
      case 0x5269d0:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xf); // 5269d0: mov dword ptr [esp + 0x2c], 0xf
        pc = 0x5269d8; continue;
      case 0x5269d8:
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5269d8: mov edi, dword ptr [0xae23b4]
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 5269de: cmp edi, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 5269e0: mov dword ptr [esp + 0x1c], edi
        if (!R.cBE) { pc = 0x526be5; continue; } // 5269e4: ja 0x526be5
        pc = 0x5269ea; continue;
      case 0x5269ea:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5269ea: mov eax, dword ptr [edi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5269ed: test eax, eax
        if (R.zf) { pc = 0x526bcb; continue; } // 5269ef: je 0x526bcb
        pc = 0x5269f5; continue;
      case 0x5269f5:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5269f5: mov edx, dword ptr [eax]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5269f7: mov esi, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5269fb: mov bl, byte ptr [eax + 0x11c]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 526a01: lea ecx, [edx + edx*2]
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 526a04: lea ecx, [edx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 526a07: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 526a0a: add ecx, esi
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 526a0c: test bl, bl
        if (!R.zf) { pc = 0x526ac7; continue; } // 526a0e: jne 0x526ac7
        pc = 0x526a14; continue;
      case 0x526a14:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 526a14: cmp edx, dword ptr [0x9cf2e4]
        if (R.zf) { pc = 0x526ac7; continue; } // 526a1a: je 0x526ac7
        pc = 0x526a20; continue;
      case 0x526a20:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 526a20: cmp edx, dword ptr [0x9cf360]
        if (R.zf) { pc = 0x526ac7; continue; } // 526a26: je 0x526ac7
        pc = 0x526a2c; continue;
      case 0x526a2c:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 526a2c: cmp edx, dword ptr [0x9cf314]
        if (R.zf) { pc = 0x526ac7; continue; } // 526a32: je 0x526ac7
        pc = 0x526a38; continue;
      case 0x526a38:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 526a38: cmp edx, dword ptr [0x9cf488]
        if (R.zf) { pc = 0x526ac7; continue; } // 526a3e: je 0x526ac7
        pc = 0x526a44; continue;
      case 0x526a44:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 526a44: cmp edx, dword ptr [0x9cf300]
        if (R.zf) { pc = 0x526ac7; continue; } // 526a4a: je 0x526ac7
        pc = 0x526a4c; continue;
      case 0x526a4c:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf408) | 0) >>> 0), 32); // 526a4c: cmp edx, dword ptr [0x9cf408]
        if (R.zf) { pc = 0x526ac7; continue; } // 526a52: je 0x526ac7
        pc = 0x526a54; continue;
      case 0x526a54:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf260) | 0) >>> 0), 32); // 526a54: cmp edx, dword ptr [0x9cf260]
        if (R.zf) { pc = 0x526ac7; continue; } // 526a5a: je 0x526ac7
        pc = 0x526a5c; continue;
      case 0x526a5c:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf218) | 0) >>> 0), 32); // 526a5c: cmp edx, dword ptr [0x9cf218]
        if (R.zf) { pc = 0x526ac7; continue; } // 526a62: je 0x526ac7
        pc = 0x526a64; continue;
      case 0x526a64:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf2c0) | 0) >>> 0), 32); // 526a64: cmp edx, dword ptr [0x9cf2c0]
        if (R.zf) { pc = 0x526ac7; continue; } // 526a6a: je 0x526ac7
        pc = 0x526a6c; continue;
      case 0x526a6c:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf244) | 0) >>> 0), 32); // 526a6c: cmp edx, dword ptr [0x9cf244]
        if (R.zf) { pc = 0x526ac7; continue; } // 526a72: je 0x526ac7
        pc = 0x526a74; continue;
      case 0x526a74:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf338) | 0) >>> 0), 32); // 526a74: cmp edx, dword ptr [0x9cf338]
        if (R.zf) { pc = 0x526ac7; continue; } // 526a7a: je 0x526ac7
        pc = 0x526a7c; continue;
      case 0x526a7c:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf36c) | 0) >>> 0), 32); // 526a7c: cmp edx, dword ptr [0x9cf36c]
        if (R.zf) { pc = 0x526ac7; continue; } // 526a82: je 0x526ac7
        pc = 0x526a84; continue;
      case 0x526a84:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf434) | 0) >>> 0), 32); // 526a84: cmp edx, dword ptr [0x9cf434]
        if (R.zf) { pc = 0x526ac7; continue; } // 526a8a: je 0x526ac7
        pc = 0x526a8c; continue;
      case 0x526a8c:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 526a8c: cmp edx, dword ptr [0x9cf45c]
        if (R.zf) { pc = 0x526ac7; continue; } // 526a92: je 0x526ac7
        pc = 0x526a94; continue;
      case 0x526a94:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf4a8) | 0) >>> 0), 32); // 526a94: cmp edx, dword ptr [0x9cf4a8]
        if (R.zf) { pc = 0x526ac7; continue; } // 526a9a: je 0x526ac7
        pc = 0x526a9c; continue;
      case 0x526a9c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x63c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 526a9c: mov al, byte ptr [esp + 0x63c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 526aa3: cmp al, 2
        if (!R.zf) { pc = 0x526ab6; continue; } // 526aa5: jne 0x526ab6
        pc = 0x526aa7; continue;
      case 0x526aa7:
        R.sub(R.m.u32(((R.ecx + 0xc8) | 0) >>> 0), 0x4, 32); // 526aa7: cmp dword ptr [ecx + 0xc8], 4
        if (!R.cLE) { pc = 0x526bcb; continue; } // 526aae: jg 0x526bcb
        pc = 0x526ab4; continue;
      case 0x526ab4:
        pc = 0x526ac7; continue; // 526ab4: jmp 0x526ac7
      case 0x526ab6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 526ab6: cmp al, 1
        if (!R.zf) { pc = 0x526ac7; continue; } // 526ab8: jne 0x526ac7
        pc = 0x526aba; continue;
      case 0x526aba:
        R.sub(R.m.u32(((R.ecx + 0xc8) | 0) >>> 0), 0xa, 32); // 526aba: cmp dword ptr [ecx + 0xc8], 0xa
        if (!R.cLE) { pc = 0x526bcb; continue; } // 526ac1: jg 0x526bcb
        pc = 0x526ac7; continue;
      case 0x526ac7:
        R.eax = (R.m.u32(((R.ecx + 0xc8) | 0) >>> 0)) | 0; // 526ac7: mov eax, dword ptr [ecx + 0xc8]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 526acd: mov edx, dword ptr [esp + 0x2c]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 526ad1: cmp eax, edx
        if (!R.cL) { pc = 0x526b20; continue; } // 526ad3: jge 0x526b20
        pc = 0x526ad5; continue;
      case 0x526ad5:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 526ad5: mov edx, dword ptr [edi]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, (R.edx >>> 0)); // 526ad7: mov dword ptr [ecx + eax*4], edx
        R.edx = (R.m.u32(((R.ecx + 0xc8) | 0) >>> 0)) | 0; // 526ada: mov edx, dword ptr [ecx + 0xc8]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 526ae0: test edx, edx
        if (R.zf) { pc = 0x526b0e; continue; } // 526ae2: je 0x526b0e
        pc = 0x526ae4; continue;
      case 0x526ae4:
        R.eax = (R.m.u32(((R.ecx + 0xcc) | 0) >>> 0)) | 0; // 526ae4: mov eax, dword ptr [ecx + 0xcc]
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 526aea: mov ebx, dword ptr [0xae23b4]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 526af0: mov eax, dword ptr [ecx + eax*4]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 526af3: add ebx, eax
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 526af5: lea esi, [eax + eax*8]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 526af8: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 526afb: add esi, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 526afd: mov ax, word ptr [edi + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebx + R.esi * 4 + 0x80) | 0) >>> 0), 16); // 526b04: cmp ax, word ptr [ebx + esi*4 + 0x80]
        if (!R.cL) { pc = 0x526b14; continue; } // 526b0c: jge 0x526b14
        pc = 0x526b0e; continue;
      case 0x526b0e:
        R.m.w32(((R.ecx + 0xcc) | 0) >>> 0, (R.edx >>> 0)); // 526b0e: mov dword ptr [ecx + 0xcc], edx
        pc = 0x526b14; continue;
      case 0x526b14:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 526b14: inc edx
        R.m.w32(((R.ecx + 0xc8) | 0) >>> 0, (R.edx >>> 0)); // 526b15: mov dword ptr [ecx + 0xc8], edx
        pc = 0x526bcb; continue; // 526b1b: jmp 0x526bcb
      case 0x526b20:
        R.edx = (R.m.u32(((R.ecx + 0xcc) | 0) >>> 0)) | 0; // 526b20: mov edx, dword ptr [ecx + 0xcc]
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 526b26: mov ebx, dword ptr [0xae23b4]
        R.eax = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 526b2c: mov eax, dword ptr [ecx + edx*4]
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 526b2f: lea edx, [ecx + edx*4]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 526b32: add ebx, eax
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 526b34: lea esi, [eax + eax*8]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 526b37: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 526b3a: add esi, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 526b3c: mov ax, word ptr [edi + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebx + R.esi * 4 + 0x80) | 0) >>> 0), 16); // 526b43: cmp ax, word ptr [ebx + esi*4 + 0x80]
        if (R.cLE) { pc = 0x526bcb; continue; } // 526b4b: jle 0x526bcb
        pc = 0x526b4d; continue;
      case 0x526b4d:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 526b4d: mov eax, dword ptr [edi]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 526b4f: xor esi, esi
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 526b51: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((R.ecx + 0xc8) | 0) >>> 0)) | 0; // 526b53: mov eax, dword ptr [ecx + 0xc8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 526b59: test eax, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 526b5b: mov dword ptr [esp + 0x34], eax
        if (R.cLE) { pc = 0x526bcb; continue; } // 526b5f: jle 0x526bcb
        pc = 0x526b61; continue;
      case 0x526b61:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 526b61: mov eax, dword ptr [0xae23b4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 526b66: mov dword ptr [esp + 0x24], ecx
        pc = 0x526b6a; continue;
      case 0x526b6a:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 526b6a: test esi, esi
        if (R.zf) { pc = 0x526bac; continue; } // 526b6c: je 0x526bac
        pc = 0x526b6e; continue;
      case 0x526b6e:
        R.edx = (R.m.u32(((R.ecx + 0xcc) | 0) >>> 0)) | 0; // 526b6e: mov edx, dword ptr [ecx + 0xcc]
        R.edx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 526b74: mov edx, dword ptr [ecx + edx*4]
        R.edi = (((R.edx + R.edx * 8) | 0)) | 0; // 526b77: lea edi, [edx + edx*8]
        R.ebx = (((R.eax + R.edx) | 0)) | 0; // 526b7a: lea ebx, [eax + edx]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 526b7d: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 526b80: add edi, edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 526b82: mov edx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 526b86: mov edx, dword ptr [edx]
        R.ebp = (((R.edx + R.edx * 8) | 0)) | 0; // 526b88: lea ebp, [edx + edx*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 526b8b: shl ebp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 526b8e: add ebp, edx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 526b90: add edx, eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.ebp * 4 + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 526b92: mov dx, word ptr [edx + ebp*4 + 0x80]
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 526b9a: mov ebp, dword ptr [esp + 0x30]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebx + R.edi * 4 + 0x80) | 0) >>> 0), 16); // 526b9e: cmp dx, word ptr [ebx + edi*4 + 0x80]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 526ba6: mov edi, dword ptr [esp + 0x1c]
        if (!R.cL) { pc = 0x526bb7; continue; } // 526baa: jge 0x526bb7
        pc = 0x526bac; continue;
      case 0x526bac:
        R.m.w32(((R.ecx + 0xcc) | 0) >>> 0, (R.esi >>> 0)); // 526bac: mov dword ptr [ecx + 0xcc], esi
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 526bb2: mov eax, dword ptr [0xae23b4]
        pc = 0x526bb7; continue;
      case 0x526bb7:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 526bb7: mov ebx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 526bbb: mov edx, dword ptr [esp + 0x34]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 526bbf: inc esi
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 526bc0: add ebx, 4
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 526bc3: cmp esi, edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 526bc5: mov dword ptr [esp + 0x24], ebx
        if (R.cL) { pc = 0x526b6a; continue; } // 526bc9: jl 0x526b6a
        pc = 0x526bcb; continue;
      case 0x526bcb:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 526bcb: mov eax, dword ptr [esp + 0x20]
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 526bcf: add edi, 0x245
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 526bd5: cmp edi, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 526bd7: mov dword ptr [esp + 0x1c], edi
        if (R.cBE) { pc = 0x5269ea; continue; } // 526bdb: jbe 0x5269ea
        pc = 0x526be1; continue;
      case 0x526be1:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 526be1: mov ebx, dword ptr [esp + 0x18]
        pc = 0x526be5; continue;
      case 0x526be5:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 526be5: mov eax, dword ptr [0xae2350]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 526bea: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 526bec: test eax, eax
        if (R.cLE) { pc = 0x526c2b; continue; } // 526bee: jle 0x526c2b
        pc = 0x526bf0; continue;
      case 0x526bf0:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 526bf0: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 526bf4: add eax, 0xc8
        pc = 0x526bf9; continue;
      case 0x526bf9:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 526bf9: mov edx, dword ptr [eax]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 526bfb: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 526bfd: test edx, edx
        if (R.cLE) { pc = 0x526c1b; continue; } // 526bff: jle 0x526c1b
        pc = 0x526c01; continue;
      case 0x526c01:
        R.edx = (((R.eax + -0xc8) | 0)) | 0; // 526c01: lea edx, [eax - 0xc8]
        pc = 0x526c07; continue;
      case 0x526c07:
        R.edi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 526c07: mov edi, dword ptr [edx]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 526c09: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 526c0a: add edx, 4
        R.m.w32(((R.ebp + R.edi * 4) | 0) >>> 0, 0x1); // 526c0d: mov dword ptr [ebp + edi*4], 1
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 526c15: mov edi, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 526c17: cmp ecx, edi
        if (R.cL) { pc = 0x526c07; continue; } // 526c19: jl 0x526c07
        pc = 0x526c1b; continue;
      case 0x526c1b:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 526c1b: mov ecx, dword ptr [0xae2350]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 526c21: inc esi
        R.eax = (R.add((R.eax >>> 0), 0xd0, 32)) | 0; // 526c22: add eax, 0xd0
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 526c27: cmp esi, ecx
        if (R.cL) { pc = 0x526bf9; continue; } // 526c29: jl 0x526bf9
        pc = 0x526c2b; continue;
      case 0x526c2b:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 526c2b: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 526c2f: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 526c30: call 0x9452ca
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 526c35: mov eax, dword ptr [0xae2364]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 526c3a: add esp, 4
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 526c3d: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 526c40: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 526c43: lea ecx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 526c46: mov eax, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.ecx * 2 + -0x6e) | 0)) | 0; // 526c4b: lea edx, [eax + ecx*2 - 0x6e]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 526c4f: cmp eax, edx
        if (!R.cBE) { pc = 0x526c7c; continue; } // 526c51: ja 0x526c7c
        pc = 0x526c53; continue;
      case 0x526c53:
        R.ecx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 526c53: mov ecx, dword ptr [eax + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526c56: test ecx, ecx
        if (R.zf) { pc = 0x526c64; continue; } // 526c58: je 0x526c64
        pc = 0x526c5a; continue;
      case 0x526c5a:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 526c5a: mov ecx, dword ptr [ecx]
        R.m.w32(((R.ebp + R.ecx * 4) | 0) >>> 0, 0x1); // 526c5c: mov dword ptr [ebp + ecx*4], 1
        pc = 0x526c64; continue;
      case 0x526c64:
        R.ecx = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 526c64: mov ecx, dword ptr [eax + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526c67: test ecx, ecx
        if (R.zf) { pc = 0x526c75; continue; } // 526c69: je 0x526c75
        pc = 0x526c6b; continue;
      case 0x526c6b:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 526c6b: mov ecx, dword ptr [ecx]
        R.m.w32(((R.ebp + R.ecx * 4) | 0) >>> 0, 0x1); // 526c6d: mov dword ptr [ebp + ecx*4], 1
        pc = 0x526c75; continue;
      case 0x526c75:
        R.eax = (R.add((R.eax >>> 0), 0x6e, 32)) | 0; // 526c75: add eax, 0x6e
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 526c78: cmp eax, edx
        if (R.cBE) { pc = 0x526c53; continue; } // 526c7a: jbe 0x526c53
        pc = 0x526c7c; continue;
      case 0x526c7c:
        R.eax = (R.m.u32(((0xae237c) | 0) >>> 0)) | 0; // 526c7c: mov eax, dword ptr [0xae237c]
        R.ecx = (R.m.u32(((0xae23d4) | 0) >>> 0)) | 0; // 526c81: mov ecx, dword ptr [0xae23d4]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 526c87: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 526c8a: lea eax, [eax + edx*4]
        R.edx = (((R.ecx + R.eax * 2 + -0x1a) | 0)) | 0; // 526c8d: lea edx, [ecx + eax*2 - 0x1a]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 526c91: cmp ecx, edx
        if (!R.cBE) { pc = 0x526cf9; continue; } // 526c93: ja 0x526cf9
        pc = 0x526c95; continue;
      case 0x526c95:
        R.eax = (R.m.u32(((R.ecx + 0xa) | 0) >>> 0)) | 0; // 526c95: mov eax, dword ptr [ecx + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 526c98: test eax, eax
        if (R.zf) { pc = 0x526cb4; continue; } // 526c9a: je 0x526cb4
        pc = 0x526c9c; continue;
      case 0x526c9c:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 526c9c: mov eax, dword ptr [eax]
        R.esi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 526c9e: mov esi, dword ptr [0xae235c]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 526ca4: cmp eax, esi
        if (!R.cL) { pc = 0x526cb4; continue; } // 526ca6: jge 0x526cb4
        pc = 0x526ca8; continue;
      case 0x526ca8:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 526ca8: test eax, eax
        if (R.cL) { pc = 0x526cb4; continue; } // 526caa: jl 0x526cb4
        pc = 0x526cac; continue;
      case 0x526cac:
        R.m.w32(((R.ebp + R.eax * 4) | 0) >>> 0, 0x1); // 526cac: mov dword ptr [ebp + eax*4], 1
        pc = 0x526cb4; continue;
      case 0x526cb4:
        R.eax = (R.m.u32(((R.ecx + 0xe) | 0) >>> 0)) | 0; // 526cb4: mov eax, dword ptr [ecx + 0xe]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 526cb7: test eax, eax
        if (R.zf) { pc = 0x526cd3; continue; } // 526cb9: je 0x526cd3
        pc = 0x526cbb; continue;
      case 0x526cbb:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 526cbb: mov eax, dword ptr [eax]
        R.esi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 526cbd: mov esi, dword ptr [0xae235c]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 526cc3: cmp eax, esi
        if (!R.cL) { pc = 0x526cd3; continue; } // 526cc5: jge 0x526cd3
        pc = 0x526cc7; continue;
      case 0x526cc7:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 526cc7: test eax, eax
        if (R.cL) { pc = 0x526cd3; continue; } // 526cc9: jl 0x526cd3
        pc = 0x526ccb; continue;
      case 0x526ccb:
        R.m.w32(((R.ebp + R.eax * 4) | 0) >>> 0, 0x1); // 526ccb: mov dword ptr [ebp + eax*4], 1
        pc = 0x526cd3; continue;
      case 0x526cd3:
        R.eax = (R.m.u32(((R.ecx + 0x12) | 0) >>> 0)) | 0; // 526cd3: mov eax, dword ptr [ecx + 0x12]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 526cd6: test eax, eax
        if (R.zf) { pc = 0x526cf2; continue; } // 526cd8: je 0x526cf2
        pc = 0x526cda; continue;
      case 0x526cda:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 526cda: mov eax, dword ptr [eax]
        R.esi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 526cdc: mov esi, dword ptr [0xae235c]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 526ce2: cmp eax, esi
        if (!R.cL) { pc = 0x526cf2; continue; } // 526ce4: jge 0x526cf2
        pc = 0x526ce6; continue;
      case 0x526ce6:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 526ce6: test eax, eax
        if (R.cL) { pc = 0x526cf2; continue; } // 526ce8: jl 0x526cf2
        pc = 0x526cea; continue;
      case 0x526cea:
        R.m.w32(((R.ebp + R.eax * 4) | 0) >>> 0, 0x1); // 526cea: mov dword ptr [ebp + eax*4], 1
        pc = 0x526cf2; continue;
      case 0x526cf2:
        R.ecx = (R.add((R.ecx >>> 0), 0x1a, 32)) | 0; // 526cf2: add ecx, 0x1a
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 526cf5: cmp ecx, edx
        if (R.cBE) { pc = 0x526c95; continue; } // 526cf7: jbe 0x526c95
        pc = 0x526cf9; continue;
      case 0x526cf9:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 526cf9: test ebx, ebx
        if (!R.zf) { pc = 0x526d5a; continue; } // 526cfb: jne 0x526d5a
        pc = 0x526cfd; continue;
      case 0x526cfd:
        R.ecx = (R.m.u32(((0xae2374) | 0) >>> 0)) | 0; // 526cfd: mov ecx, dword ptr [0xae2374]
        R.eax = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 526d03: mov eax, dword ptr [0xae23cc]
        R.edx = ((R.ecx >>> 0)) | 0; // 526d08: mov edx, ecx
        R.esi = ((R.eax >>> 0)) | 0; // 526d0a: mov esi, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 526d0c: shl edx, 4
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 526d0f: add esi, edx
        R.esi = (((R.ecx + R.esi + -0x11) | 0)) | 0; // 526d11: lea esi, [ecx + esi - 0x11]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 526d15: cmp eax, esi
        if (!R.cBE) { pc = 0x526d5a; continue; } // 526d17: ja 0x526d5a
        pc = 0x526d19; continue;
      case 0x526d19:
        R.edx = (R.m.u32(((R.eax + 0xa) | 0) >>> 0)) | 0; // 526d19: mov edx, dword ptr [eax + 0xa]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 526d1c: test edx, edx
        if (R.zf) { pc = 0x526d53; continue; } // 526d1e: je 0x526d53
        pc = 0x526d20; continue;
      case 0x526d20:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 526d20: mov ecx, dword ptr [eax + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526d23: test ecx, ecx
        if (R.zf) { pc = 0x526d53; continue; } // 526d25: je 0x526d53
        pc = 0x526d27; continue;
      case 0x526d27:
        R.ecx = (R.m.u32(((R.ecx + 0x1a) | 0) >>> 0)) | 0; // 526d27: mov ecx, dword ptr [ecx + 0x1a]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526d2a: test ecx, ecx
        if (R.zf) { pc = 0x526d38; continue; } // 526d2c: je 0x526d38
        pc = 0x526d2e; continue;
      case 0x526d2e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 526d2e: mov bl, byte ptr [ecx + 0x11c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 526d34: test bl, bl
        if (!R.zf) { pc = 0x526d49; continue; } // 526d36: jne 0x526d49
        pc = 0x526d38; continue;
      case 0x526d38:
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 526d38: mov ecx, dword ptr [edx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526d3b: test ecx, ecx
        if (R.zf) { pc = 0x526d53; continue; } // 526d3d: je 0x526d53
        pc = 0x526d3f; continue;
      case 0x526d3f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 526d3f: mov bl, byte ptr [ecx + 0x11c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 526d45: test bl, bl
        if (R.zf) { pc = 0x526d53; continue; } // 526d47: je 0x526d53
        pc = 0x526d49; continue;
      case 0x526d49:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 526d49: mov ecx, dword ptr [edx]
        R.m.w32(((R.ebp + R.ecx * 4) | 0) >>> 0, 0x1); // 526d4b: mov dword ptr [ebp + ecx*4], 1
        pc = 0x526d53; continue;
      case 0x526d53:
        R.eax = (R.add((R.eax >>> 0), 0x11, 32)) | 0; // 526d53: add eax, 0x11
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 526d56: cmp eax, esi
        if (R.cBE) { pc = 0x526d19; continue; } // 526d58: jbe 0x526d19
        pc = 0x526d5a; continue;
      case 0x526d5a:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 526d5a: mov eax, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 526d5f: mov ecx, dword ptr [esp + 0x20]
        R.edi = ((R.eax >>> 0)) | 0; // 526d63: mov edi, eax
        R.esi = ((R.eax >>> 0)) | 0; // 526d65: mov esi, eax
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 526d67: cmp edi, ecx
        if (!R.cBE) { pc = 0x526e4a; continue; } // 526d69: ja 0x526e4a
        pc = 0x526d6f; continue;
      case 0x526d6f:
        R.ebx = (0x1f4) | 0; // 526d6f: mov ebx, 0x1f4
        pc = 0x526d7b; continue; // 526d74: jmp 0x526d7b
      case 0x526d76:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 526d76: mov eax, dword ptr [0xae23b4]
        pc = 0x526d7b; continue;
      case 0x526d7b:
        R.ecx = ((R.esi >>> 0)) | 0; // 526d7b: mov ecx, esi
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 526d7d: sub ecx, eax
        R.eax = (0x70cc729) | 0; // 526d7f: mov eax, 0x70cc729
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 526d84: imul ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 526d86: mov ecx, dword ptr [edi]
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 526d88: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 526d8b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 526d8d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 526d90: add edx, eax
        R.push((R.edx >>> 0)); // 526d92: push edx
        R.push((R.ecx >>> 0)); // 526d93: push ecx
        R.call(0x60ba80, { n: 2, thisEcx: false, calleeClean: false }); // 526d94: call 0x60ba80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 526d99: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 526d9c: test eax, eax
        if (R.zf) { pc = 0x526db4; continue; } // 526d9e: je 0x526db4
        pc = 0x526da0; continue;
      case 0x526da0:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 526da0: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 526da2: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.esi >>> 0)); // 526da6: mov dword ptr [eax + edx*4], esi
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 526da9: add esi, 0x245
        pc = 0x526e38; continue; // 526daf: jmp 0x526e38
      case 0x526db4:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 526db4: mov eax, dword ptr [edi]
        R.sub(R.m.u32(((R.ebp + R.eax * 4) | 0) >>> 0), 0x0, 32); // 526db6: cmp dword ptr [ebp + eax*4], 0
        if (R.zf) { pc = 0x526dcc; continue; } // 526dbb: je 0x526dcc
        pc = 0x526dbd; continue;
      case 0x526dbd:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 526dbd: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, (R.esi >>> 0)); // 526dc1: mov dword ptr [ecx + eax*4], esi
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 526dc4: add esi, 0x245
        pc = 0x526e38; continue; // 526dca: jmp 0x526e38
      case 0x526dcc:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 526dcc: mov edx, dword ptr [0xae2350]
        R.ecx = (((R.edx + R.edx) | 0)) | 0; // 526dd2: lea ecx, [edx + edx]
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 526dd5: mov edx, dword ptr [0xae235c]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 526ddb: sub edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 526ddd: cmp eax, edx
        if (R.cL) { pc = 0x526df0; continue; } // 526ddf: jl 0x526df0
        pc = 0x526de1; continue;
      case 0x526de1:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 526de1: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, (R.esi >>> 0)); // 526de5: mov dword ptr [ecx + eax*4], esi
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 526de8: add esi, 0x245
        pc = 0x526e38; continue; // 526dee: jmp 0x526e38
      case 0x526df0:
        R.ecx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 526df0: mov ecx, dword ptr [edi + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526df3: test ecx, ecx
        if (R.zf) { pc = 0x526e2d; continue; } // 526df5: je 0x526e2d
        pc = 0x526df7; continue;
      case 0x526df7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 526df7: mov dl, byte ptr [ecx + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 526dfd: test dl, dl
        if (R.zf) { pc = 0x526e2d; continue; } // 526dff: je 0x526e2d
        pc = 0x526e01; continue;
      case 0x526e01:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 526e01: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 526e03: mov ecx, dword ptr [0x9cf2e4]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 526e09: cmp edx, ecx
        if (!R.zf) { pc = 0x526e1e; continue; } // 526e0b: jne 0x526e1e
        pc = 0x526e0d; continue;
      case 0x526e0d:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 526e0d: cmp word ptr [edi + 0x80], bx
        if (!R.cLE) { pc = 0x526e1e; continue; } // 526e14: jg 0x526e1e
        pc = 0x526e16; continue;
      case 0x526e16:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 526e16: mov ecx, dword ptr [esp + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526e1a: test ecx, ecx
        if (!R.zf) { pc = 0x526e2d; continue; } // 526e1c: jne 0x526e2d
        pc = 0x526e1e; continue;
      case 0x526e1e:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 526e1e: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.edx + R.eax * 4) | 0) >>> 0, (R.esi >>> 0)); // 526e22: mov dword ptr [edx + eax*4], esi
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 526e25: add esi, 0x245
        pc = 0x526e38; continue; // 526e2b: jmp 0x526e38
      case 0x526e2d:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 526e2d: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, 0x0); // 526e31: mov dword ptr [ecx + eax*4], 0
        pc = 0x526e38; continue;
      case 0x526e38:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 526e38: mov eax, dword ptr [esp + 0x20]
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 526e3c: add edi, 0x245
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 526e42: cmp edi, eax
        if (R.cBE) { pc = 0x526d76; continue; } // 526e44: jbe 0x526d76
        pc = 0x526e4a; continue;
      case 0x526e4a:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 526e4a: mov edi, dword ptr [esp + 0x10]
        R.push((R.ebp >>> 0)); // 526e4e: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 526e4f: call 0x9452ca
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 526e54: mov eax, dword ptr [0xae235c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 526e59: add esp, 4
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 526e5c: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 526e5e: test eax, eax
        if (R.cLE) { pc = 0x526ed7; continue; } // 526e60: jle 0x526ed7
        pc = 0x526e62; continue;
      case 0x526e62:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 526e62: xor eax, eax
        pc = 0x526e64; continue;
      case 0x526e64:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 526e64: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xb3) | 0) >>> 0)) | 0; // 526e6a: mov ecx, dword ptr [eax + edx + 0xb3]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526e71: test ecx, ecx
        if (R.zf) { pc = 0x526e7c; continue; } // 526e73: je 0x526e7c
        pc = 0x526e75; continue;
      case 0x526e75:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 526e75: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 526e77: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x526e7e; continue; // 526e7a: jmp 0x526e7e
      case 0x526e7c:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 526e7c: xor ecx, ecx
        pc = 0x526e7e; continue;
      case 0x526e7e:
        R.m.w32(((R.eax + R.edx + 0xb3) | 0) >>> 0, (R.ecx >>> 0)); // 526e7e: mov dword ptr [eax + edx + 0xb3], ecx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 526e85: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xb7) | 0) >>> 0)) | 0; // 526e8b: mov ecx, dword ptr [eax + edx + 0xb7]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526e92: test ecx, ecx
        if (R.zf) { pc = 0x526e9d; continue; } // 526e94: je 0x526e9d
        pc = 0x526e96; continue;
      case 0x526e96:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 526e96: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 526e98: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x526e9f; continue; // 526e9b: jmp 0x526e9f
      case 0x526e9d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 526e9d: xor ecx, ecx
        pc = 0x526e9f; continue;
      case 0x526e9f:
        R.m.w32(((R.eax + R.edx + 0xb7) | 0) >>> 0, (R.ecx >>> 0)); // 526e9f: mov dword ptr [eax + edx + 0xb7], ecx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 526ea6: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xbb) | 0) >>> 0)) | 0; // 526eac: mov ecx, dword ptr [eax + edx + 0xbb]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526eb3: test ecx, ecx
        if (R.zf) { pc = 0x526ebe; continue; } // 526eb5: je 0x526ebe
        pc = 0x526eb7; continue;
      case 0x526eb7:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 526eb7: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 526eb9: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x526ec0; continue; // 526ebc: jmp 0x526ec0
      case 0x526ebe:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 526ebe: xor ecx, ecx
        pc = 0x526ec0; continue;
      case 0x526ec0:
        R.m.w32(((R.eax + R.edx + 0xbb) | 0) >>> 0, (R.ecx >>> 0)); // 526ec0: mov dword ptr [eax + edx + 0xbb], ecx
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 526ec7: mov ecx, dword ptr [0xae235c]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 526ecd: inc esi
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 526ece: add eax, 0x245
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 526ed3: cmp esi, ecx
        if (R.cL) { pc = 0x526e64; continue; } // 526ed5: jl 0x526e64
        pc = 0x526ed7; continue;
      case 0x526ed7:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 526ed7: mov eax, dword ptr [0xae2364]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 526edc: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 526ede: test eax, eax
        if (R.cLE) { pc = 0x526f28; continue; } // 526ee0: jle 0x526f28
        pc = 0x526ee2; continue;
      case 0x526ee2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 526ee2: xor eax, eax
        pc = 0x526ee4; continue;
      case 0x526ee4:
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 526ee4: mov edx, dword ptr [0xae23bc]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x39) | 0) >>> 0)) | 0; // 526eea: mov ecx, dword ptr [eax + edx + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526eee: test ecx, ecx
        if (R.zf) { pc = 0x526ef9; continue; } // 526ef0: je 0x526ef9
        pc = 0x526ef2; continue;
      case 0x526ef2:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 526ef2: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 526ef4: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x526efb; continue; // 526ef7: jmp 0x526efb
      case 0x526ef9:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 526ef9: xor ecx, ecx
        pc = 0x526efb; continue;
      case 0x526efb:
        R.m.w32(((R.eax + R.edx + 0x39) | 0) >>> 0, (R.ecx >>> 0)); // 526efb: mov dword ptr [eax + edx + 0x39], ecx
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 526eff: mov edx, dword ptr [0xae23bc]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x24) | 0) >>> 0)) | 0; // 526f05: mov ecx, dword ptr [eax + edx + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526f09: test ecx, ecx
        if (R.zf) { pc = 0x526f14; continue; } // 526f0b: je 0x526f14
        pc = 0x526f0d; continue;
      case 0x526f0d:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 526f0d: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 526f0f: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x526f16; continue; // 526f12: jmp 0x526f16
      case 0x526f14:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 526f14: xor ecx, ecx
        pc = 0x526f16; continue;
      case 0x526f16:
        R.m.w32(((R.eax + R.edx + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 526f16: mov dword ptr [eax + edx + 0x24], ecx
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 526f1a: mov ecx, dword ptr [0xae2364]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 526f20: inc esi
        R.eax = (R.add((R.eax >>> 0), 0x6e, 32)) | 0; // 526f21: add eax, 0x6e
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 526f24: cmp esi, ecx
        if (R.cL) { pc = 0x526ee4; continue; } // 526f26: jl 0x526ee4
        pc = 0x526f28; continue;
      case 0x526f28:
        R.eax = (R.m.u32(((0xae2370) | 0) >>> 0)) | 0; // 526f28: mov eax, dword ptr [0xae2370]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 526f2d: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 526f2f: test eax, eax
        if (R.cLE) { pc = 0x526fed; continue; } // 526f31: jle 0x526fed
        pc = 0x526f37; continue;
      case 0x526f37:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 526f37: xor eax, eax
        pc = 0x526f39; continue;
      case 0x526f39:
        R.edx = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 526f39: mov edx, dword ptr [0xae23c8]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x4) | 0) >>> 0)) | 0; // 526f3f: mov ecx, dword ptr [eax + edx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526f43: test ecx, ecx
        if (R.zf) { pc = 0x526f4e; continue; } // 526f45: je 0x526f4e
        pc = 0x526f47; continue;
      case 0x526f47:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 526f47: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 526f49: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x526f50; continue; // 526f4c: jmp 0x526f50
      case 0x526f4e:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 526f4e: xor ecx, ecx
        pc = 0x526f50; continue;
      case 0x526f50:
        R.m.w32(((R.eax + R.edx + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 526f50: mov dword ptr [eax + edx + 4], ecx
        R.edx = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 526f54: mov edx, dword ptr [0xae23c8]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x8) | 0) >>> 0)) | 0; // 526f5a: mov ecx, dword ptr [eax + edx + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526f5e: test ecx, ecx
        if (R.zf) { pc = 0x526f69; continue; } // 526f60: je 0x526f69
        pc = 0x526f62; continue;
      case 0x526f62:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 526f62: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 526f64: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x526f6b; continue; // 526f67: jmp 0x526f6b
      case 0x526f69:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 526f69: xor ecx, ecx
        pc = 0x526f6b; continue;
      case 0x526f6b:
        R.m.w32(((R.eax + R.edx + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 526f6b: mov dword ptr [eax + edx + 8], ecx
        R.edx = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 526f6f: mov edx, dword ptr [0xae23c8]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xc) | 0) >>> 0)) | 0; // 526f75: mov ecx, dword ptr [eax + edx + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526f79: test ecx, ecx
        if (R.zf) { pc = 0x526f84; continue; } // 526f7b: je 0x526f84
        pc = 0x526f7d; continue;
      case 0x526f7d:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 526f7d: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 526f7f: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x526f86; continue; // 526f82: jmp 0x526f86
      case 0x526f84:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 526f84: xor ecx, ecx
        pc = 0x526f86; continue;
      case 0x526f86:
        R.m.w32(((R.eax + R.edx + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 526f86: mov dword ptr [eax + edx + 0xc], ecx
        R.edx = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 526f8a: mov edx, dword ptr [0xae23c8]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x10) | 0) >>> 0)) | 0; // 526f90: mov ecx, dword ptr [eax + edx + 0x10]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526f94: test ecx, ecx
        if (R.zf) { pc = 0x526f9f; continue; } // 526f96: je 0x526f9f
        pc = 0x526f98; continue;
      case 0x526f98:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 526f98: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 526f9a: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x526fa1; continue; // 526f9d: jmp 0x526fa1
      case 0x526f9f:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 526f9f: xor ecx, ecx
        pc = 0x526fa1; continue;
      case 0x526fa1:
        R.m.w32(((R.eax + R.edx + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 526fa1: mov dword ptr [eax + edx + 0x10], ecx
        R.edx = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 526fa5: mov edx, dword ptr [0xae23c8]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x14) | 0) >>> 0)) | 0; // 526fab: mov ecx, dword ptr [eax + edx + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526faf: test ecx, ecx
        if (R.zf) { pc = 0x526fba; continue; } // 526fb1: je 0x526fba
        pc = 0x526fb3; continue;
      case 0x526fb3:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 526fb3: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 526fb5: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x526fbc; continue; // 526fb8: jmp 0x526fbc
      case 0x526fba:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 526fba: xor ecx, ecx
        pc = 0x526fbc; continue;
      case 0x526fbc:
        R.m.w32(((R.eax + R.edx + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 526fbc: mov dword ptr [eax + edx + 0x14], ecx
        R.edx = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 526fc0: mov edx, dword ptr [0xae23c8]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x18) | 0) >>> 0)) | 0; // 526fc6: mov ecx, dword ptr [eax + edx + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526fca: test ecx, ecx
        if (R.zf) { pc = 0x526fd5; continue; } // 526fcc: je 0x526fd5
        pc = 0x526fce; continue;
      case 0x526fce:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 526fce: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 526fd0: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x526fd7; continue; // 526fd3: jmp 0x526fd7
      case 0x526fd5:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 526fd5: xor ecx, ecx
        pc = 0x526fd7; continue;
      case 0x526fd7:
        R.m.w32(((R.eax + R.edx + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 526fd7: mov dword ptr [eax + edx + 0x18], ecx
        R.ecx = (R.m.u32(((0xae2370) | 0) >>> 0)) | 0; // 526fdb: mov ecx, dword ptr [0xae2370]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 526fe1: inc esi
        R.eax = (R.add((R.eax >>> 0), 0x34, 32)) | 0; // 526fe2: add eax, 0x34
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 526fe5: cmp esi, ecx
        if (R.cL) { pc = 0x526f39; continue; } // 526fe7: jl 0x526f39
        pc = 0x526fed; continue;
      case 0x526fed:
        R.eax = (R.m.u32(((0xae2374) | 0) >>> 0)) | 0; // 526fed: mov eax, dword ptr [0xae2374]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 526ff2: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 526ff4: test eax, eax
        if (R.cLE) { pc = 0x527023; continue; } // 526ff6: jle 0x527023
        pc = 0x526ff8; continue;
      case 0x526ff8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 526ff8: xor eax, eax
        pc = 0x526ffa; continue;
      case 0x526ffa:
        R.edx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 526ffa: mov edx, dword ptr [0xae23cc]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xa) | 0) >>> 0)) | 0; // 527000: mov ecx, dword ptr [eax + edx + 0xa]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 527004: test ecx, ecx
        if (R.zf) { pc = 0x52700f; continue; } // 527006: je 0x52700f
        pc = 0x527008; continue;
      case 0x527008:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 527008: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 52700a: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x527011; continue; // 52700d: jmp 0x527011
      case 0x52700f:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 52700f: xor ecx, ecx
        pc = 0x527011; continue;
      case 0x527011:
        R.m.w32(((R.eax + R.edx + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 527011: mov dword ptr [eax + edx + 0xa], ecx
        R.ecx = (R.m.u32(((0xae2374) | 0) >>> 0)) | 0; // 527015: mov ecx, dword ptr [0xae2374]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 52701b: inc esi
        R.eax = (R.add((R.eax >>> 0), 0x11, 32)) | 0; // 52701c: add eax, 0x11
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 52701f: cmp esi, ecx
        if (R.cL) { pc = 0x526ffa; continue; } // 527021: jl 0x526ffa
        pc = 0x527023; continue;
      case 0x527023:
        R.eax = (R.m.u32(((0xae237c) | 0) >>> 0)) | 0; // 527023: mov eax, dword ptr [0xae237c]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 527028: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52702a: test eax, eax
        if (R.cLE) { pc = 0x5270aa; continue; } // 52702c: jle 0x5270aa
        pc = 0x52702e; continue;
      case 0x52702e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 52702e: xor eax, eax
        pc = 0x527030; continue;
      case 0x527030:
        R.edx = (R.m.u32(((0xae23d4) | 0) >>> 0)) | 0; // 527030: mov edx, dword ptr [0xae23d4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xa) | 0) >>> 0)) | 0; // 527036: mov ecx, dword ptr [eax + edx + 0xa]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 52703a: test ecx, ecx
        if (R.zf) { pc = 0x527045; continue; } // 52703c: je 0x527045
        pc = 0x52703e; continue;
      case 0x52703e:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 52703e: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 527040: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x527047; continue; // 527043: jmp 0x527047
      case 0x527045:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 527045: xor ecx, ecx
        pc = 0x527047; continue;
      case 0x527047:
        R.m.w32(((R.eax + R.edx + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 527047: mov dword ptr [eax + edx + 0xa], ecx
        R.edx = (R.m.u32(((0xae23d4) | 0) >>> 0)) | 0; // 52704b: mov edx, dword ptr [0xae23d4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xe) | 0) >>> 0)) | 0; // 527051: mov ecx, dword ptr [eax + edx + 0xe]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 527055: test ecx, ecx
        if (R.zf) { pc = 0x527060; continue; } // 527057: je 0x527060
        pc = 0x527059; continue;
      case 0x527059:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 527059: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 52705b: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x527062; continue; // 52705e: jmp 0x527062
      case 0x527060:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 527060: xor ecx, ecx
        pc = 0x527062; continue;
      case 0x527062:
        R.m.w32(((R.eax + R.edx + 0xe) | 0) >>> 0, (R.ecx >>> 0)); // 527062: mov dword ptr [eax + edx + 0xe], ecx
        R.edx = (R.m.u32(((0xae23d4) | 0) >>> 0)) | 0; // 527066: mov edx, dword ptr [0xae23d4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x12) | 0) >>> 0)) | 0; // 52706c: mov ecx, dword ptr [eax + edx + 0x12]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 527070: test ecx, ecx
        if (R.zf) { pc = 0x52707b; continue; } // 527072: je 0x52707b
        pc = 0x527074; continue;
      case 0x527074:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 527074: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 527076: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x52707d; continue; // 527079: jmp 0x52707d
      case 0x52707b:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 52707b: xor ecx, ecx
        pc = 0x52707d; continue;
      case 0x52707d:
        R.m.w32(((R.eax + R.edx + 0x12) | 0) >>> 0, (R.ecx >>> 0)); // 52707d: mov dword ptr [eax + edx + 0x12], ecx
        R.edx = (R.m.u32(((0xae23d4) | 0) >>> 0)) | 0; // 527081: mov edx, dword ptr [0xae23d4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x16) | 0) >>> 0)) | 0; // 527087: mov ecx, dword ptr [eax + edx + 0x16]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 52708b: test ecx, ecx
        if (R.zf) { pc = 0x527096; continue; } // 52708d: je 0x527096
        pc = 0x52708f; continue;
      case 0x52708f:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 52708f: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 527091: mov ecx, dword ptr [edi + ecx*4]
        pc = 0x527098; continue; // 527094: jmp 0x527098
      case 0x527096:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 527096: xor ecx, ecx
        pc = 0x527098; continue;
      case 0x527098:
        R.m.w32(((R.eax + R.edx + 0x16) | 0) >>> 0, (R.ecx >>> 0)); // 527098: mov dword ptr [eax + edx + 0x16], ecx
        R.ecx = (R.m.u32(((0xae237c) | 0) >>> 0)) | 0; // 52709c: mov ecx, dword ptr [0xae237c]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5270a2: inc esi
        R.eax = (R.add((R.eax >>> 0), 0x1a, 32)) | 0; // 5270a3: add eax, 0x1a
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 5270a6: cmp esi, ecx
        if (R.cL) { pc = 0x527030; continue; } // 5270a8: jl 0x527030
        pc = 0x5270aa; continue;
      case 0x5270aa:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5270aa: mov ecx, dword ptr [0xae235c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5270b0: xor edx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5270b2: test ecx, ecx
        if (R.cLE) { pc = 0x5270c4; continue; } // 5270b4: jle 0x5270c4
        pc = 0x5270b6; continue;
      case 0x5270b6:
        R.eax = ((R.edi >>> 0)) | 0; // 5270b6: mov eax, edi
        pc = 0x5270b8; continue;
      case 0x5270b8:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 5270b8: cmp dword ptr [eax], 0
        if (R.zf) { pc = 0x5270be; continue; } // 5270bb: je 0x5270be
        pc = 0x5270bd; continue;
      case 0x5270bd:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5270bd: inc edx
        pc = 0x5270be; continue;
      case 0x5270be:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 5270be: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5270c1: dec ecx
        if (!R.zf) { pc = 0x5270b8; continue; } // 5270c2: jne 0x5270b8
        pc = 0x5270c4; continue;
      case 0x5270c4:
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 5270c4: shl edx, 2
        R.push((R.edx >>> 0)); // 5270c7: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5270c8: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5270cd: add esp, 4
        R.m.w32(((0xae23fc) | 0) >>> 0, (R.eax >>> 0)); // 5270d0: mov dword ptr [0xae23fc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5270d5: test eax, eax
        if (!R.zf) { pc = 0x5270ed; continue; } // 5270d7: jne 0x5270ed
        pc = 0x5270d9; continue;
      case 0x5270d9:
        R.push((R.edi >>> 0)); // 5270d9: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5270da: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5270df: add esp, 4
        R.edi = (R.pop()) | 0; // 5270e2: pop edi
        R.esi = (R.pop()) | 0; // 5270e3: pop esi
        R.ebp = (R.pop()) | 0; // 5270e4: pop ebp
        R.ebx = (R.pop()) | 0; // 5270e5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x628, 32)) | 0; // 5270e6: add esp, 0x628
        return R.ret(0); // 5270ec: ret 
      case 0x5270ed:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5270ed: mov ecx, dword ptr [0xae235c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5270f3: xor eax, eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5270f5: test ecx, ecx
        if (R.cLE) { pc = 0x527140; continue; } // 5270f7: jle 0x527140
        pc = 0x5270f9; continue;
      case 0x5270f9:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5270f9: mov edx, dword ptr [esp + 0x10]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5270fd: xor ebx, ebx
        pc = 0x5270ff; continue;
      case 0x5270ff:
        R.edi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5270ff: mov edi, dword ptr [edx]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 527101: test edi, edi
        if (R.zf) { pc = 0x52712c; continue; } // 527103: je 0x52712c
        pc = 0x527105; continue;
      case 0x527105:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 527105: mov ecx, dword ptr [0xae23b4]
        R.esi = (((R.ebx + R.ecx) | 0)) | 0; // 52710b: lea esi, [ebx + ecx]
        R.ecx = (0x91) | 0; // 52710e: mov ecx, 0x91
        R.str('rep movsd'); // 527113: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 527115: mov ecx, dword ptr [esp + 0x28]
        R.str('movsb'); // 527119: movsb byte ptr es:[edi], byte ptr [esi]
        R.esi = (R.m.u32(((0xae23fc) | 0) >>> 0)) | 0; // 52711a: mov esi, dword ptr [0xae23fc]
        R.m.w32(((R.esi + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 527120: mov dword ptr [esi + ecx*4], eax
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 527123: mov esi, dword ptr [edx]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 527125: mov dword ptr [esi], ecx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 527127: inc ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 527128: mov dword ptr [esp + 0x28], ecx
        pc = 0x52712c; continue;
      case 0x52712c:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 52712c: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 527132: inc eax
        R.ebx = (R.add((R.ebx >>> 0), 0x245, 32)) | 0; // 527133: add ebx, 0x245
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 527139: add edx, 4
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 52713c: cmp eax, ecx
        if (R.cL) { pc = 0x5270ff; continue; } // 52713e: jl 0x5270ff
        pc = 0x527140; continue;
      case 0x527140:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 527140: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 527144: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae235c) | 0) >>> 0, (R.eax >>> 0)); // 52714a: mov dword ptr [0xae235c], eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 52714f: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 527152: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 527155: add edx, eax
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 527157: lea eax, [eax + edx*4]
        R.push((R.eax >>> 0)); // 52715a: push eax
        R.push((R.ecx >>> 0)); // 52715b: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 52715c: call 0x945667
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 527161: mov ecx, dword ptr [0xae235c]
        R.ebx = (R.m.u32(((0xae2360) | 0) >>> 0)) | 0; // 527167: mov ebx, dword ptr [0xae2360]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 52716d: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 527173: sub ecx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 527175: add esp, 8
        R.esi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 527178: lea esi, [ecx + ecx*8]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 52717b: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 52717e: add esi, ecx
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 527180: add ecx, edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 527182: cmp eax, edx
        R.ecx = (((R.ecx + R.esi * 4) | 0)) | 0; // 527184: lea ecx, [ecx + esi*4]
        R.m.w32(((0xae23b8) | 0) >>> 0, (R.ecx >>> 0)); // 527187: mov dword ptr [0xae23b8], ecx
        if (R.zf) { pc = 0x527203; continue; } // 52718d: je 0x527203
        pc = 0x52718f; continue;
      case 0x52718f:
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 52718f: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 527193: lea eax, [esp + 0x138]
        R.push((R.edx >>> 0)); // 52719a: push edx
        R.push((R.eax >>> 0)); // 52719b: push eax
        R.push(0x0); // 52719c: push 0
        R.push(0x0); // 52719e: push 0
        R.push(0x9b5ac8); // 5271a0: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5271a5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5271aa: add esp, 0x14
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 5271ad: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 5271b1: lea edx, [esp + 0x138]
        R.push(0x4ca); // 5271b8: push 0x4ca
        R.push((R.ecx >>> 0)); // 5271bd: push ecx
        R.push((R.edx >>> 0)); // 5271be: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5271bf: call 0x90d130
        R.push((R.eax >>> 0)); // 5271c4: push eax
        R.push(0x9870e8); // 5271c5: push 0x9870e8
        R.push(0xae24d0); // 5271ca: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5271cf: call 0x944c9f
        R.push(0x0); // 5271d4: push 0
        R.push(0xae24d0); // 5271d6: push 0xae24d0
        R.push(0x9870e0); // 5271db: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5271e0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5271e5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5271e8: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5271f2: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5271f7: call 0x5a8f60
        R.push(0xffffffff); // 5271fc: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5271fe: call 0x945934
        pc = 0x527203; continue;
      case 0x527203:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 527203: mov eax, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 527207: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 527208: call 0x944c94
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 52720d: mov ecx, dword ptr [0xae235c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 527213: add esp, 4
        R.push((R.ecx >>> 0)); // 527216: push ecx
        R.push(0x9b5af4); // 527217: push 0x9b5af4
        R.push(0xde1f64); // 52721c: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 527221: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 527226: add esp, 0xc
        pc = 0x527229; continue;
      case 0x527229:
        R.edi = (R.pop()) | 0; // 527229: pop edi
        R.esi = (R.pop()) | 0; // 52722a: pop esi
        R.ebp = (R.pop()) | 0; // 52722b: pop ebp
        R.ebx = (R.pop()) | 0; // 52722c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x628, 32)) | 0; // 52722d: add esp, 0x628
        return R.ret(0); // 527233: ret 
      default: throw new Error(`f_5267c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
