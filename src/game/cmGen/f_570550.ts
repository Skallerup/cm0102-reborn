// 0x570550 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 51c800=1tc, 51f890=2tc, 549f70=4tc, 56fab0=0t, 5e8290=9, 600a50=5, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_570550(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x570550;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x570550:
        R.eax = (0) | 0; // 570550: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 570556: push -1
        R.push(0x9582db); // 570558: push 0x9582db
        R.push((R.eax >>> 0)); // 57055d: push eax
        /* fs */ // 57055e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x410, 32)) | 0; // 570565: sub esp, 0x410
        R.push((R.ebx >>> 0)); // 57056b: push ebx
        R.push((R.ebp >>> 0)); // 57056c: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 57056d: mov ebp, dword ptr [esp + 0x428]
        R.push((R.esi >>> 0)); // 570574: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 570575: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 570577: xor ebx, ebx
        R.sub(R.m.u32(((R.esi + 0x45) | 0) >>> 0), (R.ebx >>> 0), 32); // 570579: cmp dword ptr [esi + 0x45], ebx
        if (!R.zf) { pc = 0x570805; continue; } // 57057c: jne 0x570805
        pc = 0x570582; continue;
      case 0x570582:
        R.sub(R.m.u32(((R.esp + 0x430) | 0) >>> 0), (R.ebx >>> 0), 32); // 570582: cmp dword ptr [esp + 0x430], ebx
        if (R.zf) { pc = 0x570805; continue; } // 570589: je 0x570805
        pc = 0x57058f; continue;
      case 0x57058f:
        R.push(0xffffffff); // 57058f: push -1
        R.push(0x7cf); // 570591: push 0x7cf
        R.push(0x9); // 570596: push 9
        R.push(0x1); // 570598: push 1
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 57059a: lea ecx, [esp + 0x24]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 57059e: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5705a3: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5705a5: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5705a8: mov dword ptr [esp + 0x10], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5705ac: mov ax, word ptr [ebp + 2]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 5705b0: mov dword ptr [esp + 0xc], ecx
        R.sub(R.m.u16(((R.esp + 0xe) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5705b4: cmp word ptr [esp + 0xe], ax
        if (!R.zf) { pc = 0x570667; continue; } // 5705b9: jne 0x570667
        pc = 0x5705bf; continue;
      case 0x5705bf:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp) | 0) >>> 0), 16); // 5705bf: cmp cx, word ptr [ebp]
        if (!R.zf) { pc = 0x570667; continue; } // 5705c3: jne 0x570667
        pc = 0x5705c9; continue;
      case 0x5705c9:
        R.sub(R.m.u8(((R.esi + 0xb2) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 5705c9: cmp byte ptr [esi + 0xb2], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5705cf: sete cl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5705d2: cmp cl, bl
        if (R.zf) { pc = 0x570667; continue; } // 5705d4: je 0x570667
        pc = 0x5705da; continue;
      case 0x5705da:
        R.m.w8(((R.esi + 0xb2) | 0) >>> 0, 0x1); // 5705da: mov byte ptr [esi + 0xb2], 1
        R.eax = (R.m.u32(((0x9d0240) | 0) >>> 0)) | 0; // 5705e1: mov eax, dword ptr [0x9d0240]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5705e6: mov edx, dword ptr [0xae23b4]
        R.push((R.ebx >>> 0)); // 5705ec: push ebx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5705ed: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5705f0: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5705f2: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5705f5: add ecx, eax
        R.push((R.ebx >>> 0)); // 5705f7: push ebx
        R.push(0x1); // 5705f8: push 1
        R.push((R.ebx >>> 0)); // 5705fa: push ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5705fb: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 5705fe: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5705ff: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 570604: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 570607: test eax, eax
        if (R.zf) { pc = 0x570805; continue; } // 570609: je 0x570805
        pc = 0x57060f; continue;
      case 0x57060f:
        R.push((R.ebx >>> 0)); // 57060f: push ebx
        R.push(0x28); // 570610: push 0x28
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 570612: lea ecx, [esp + 0x24]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 570616: call 0x77bbe0
        R.push(0x1); // 57061b: push 1
        R.push((R.ebx >>> 0)); // 57061d: push ebx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 57061e: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, (R.ebx >>> 0)); // 570622: mov dword ptr [esp + 0x42c], ebx
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 570629: call 0x785790
        R.eax = (R.m.u32(((0x9d0240) | 0) >>> 0)) | 0; // 57062e: mov eax, dword ptr [0x9d0240]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 570633: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 570639: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57063b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57063e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 570641: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 570643: lea eax, [edx + ecx*4]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 570646: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 57064a: push eax
        R.push((R.ecx >>> 0)); // 57064b: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 57064c: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 570652: call 0x7861e0
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0xffffffff); // 570657: mov dword ptr [esp + 0x424], 0xffffffff
        pc = 0x570805; continue; // 570662: jmp 0x570805
      case 0x570667:
        R.push(0xffffffff); // 570667: push -1
        R.push((R.eax >>> 0)); // 570669: push eax
        R.push(0x9); // 57066a: push 9
        R.push(0x3); // 57066c: push 3
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 57066e: lea ecx, [esp + 0x24]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 570672: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 570677: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 570679: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 57067c: mov dword ptr [esp + 0xc], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 570680: mov ax, word ptr [esp + 0xe]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x2) | 0) >>> 0), 16); // 570685: cmp ax, word ptr [ebp + 2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 570689: mov dword ptr [esp + 0x10], edx
        if (!R.zf) { pc = 0x570805; continue; } // 57068d: jne 0x570805
        pc = 0x570693; continue;
      case 0x570693:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp) | 0) >>> 0), 16); // 570693: cmp cx, word ptr [ebp]
        if (!R.zf) { pc = 0x570805; continue; } // 570697: jne 0x570805
        pc = 0x57069d; continue;
      case 0x57069d:
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57069d: mov eax, dword ptr [esi + 0xa7]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5706a3: cmp eax, ebx
        if (R.zf) { pc = 0x5706b0; continue; } // 5706a5: je 0x5706b0
        pc = 0x5706a7; continue;
      case 0x5706a7:
        R.push((R.eax >>> 0)); // 5706a7: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5706a8: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5706ad: add esp, 4
        pc = 0x5706b0; continue;
      case 0x5706b0:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5706b0: mov eax, dword ptr [esi + 0xa3]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5706b6: cmp eax, ebx
        if (R.zf) { pc = 0x5706c3; continue; } // 5706b8: je 0x5706c3
        pc = 0x5706ba; continue;
      case 0x5706ba:
        R.push((R.eax >>> 0)); // 5706ba: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5706bb: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5706c0: add esp, 4
        pc = 0x5706c3; continue;
      case 0x5706c3:
        R.sub(R.m.u32(((R.esi + 0xad) | 0) >>> 0), (R.ebx >>> 0), 32); // 5706c3: cmp dword ptr [esi + 0xad], ebx
        if (R.zf) { pc = 0x570703; continue; } // 5706c9: je 0x570703
        pc = 0x5706cb; continue;
      case 0x5706cb:
        R.push((R.edi >>> 0)); // 5706cb: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5706cc: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 5706ce: cmp word ptr [esi + 0x3c], bx
        if (R.cLE) { pc = 0x5706f3; continue; } // 5706d2: jle 0x5706f3
        pc = 0x5706d4; continue;
      case 0x5706d4:
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5706d4: mov ecx, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 5706da: mov eax, dword ptr [ecx + edi*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5706dd: cmp eax, ebx
        if (R.zf) { pc = 0x5706ea; continue; } // 5706df: je 0x5706ea
        pc = 0x5706e1; continue;
      case 0x5706e1:
        R.push((R.eax >>> 0)); // 5706e1: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5706e2: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5706e7: add esp, 4
        pc = 0x5706ea; continue;
      case 0x5706ea:
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5706ea: movsx edx, word ptr [esi + 0x3c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5706ee: inc edi
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 5706ef: cmp edi, edx
        if (R.cL) { pc = 0x5706d4; continue; } // 5706f1: jl 0x5706d4
        pc = 0x5706f3; continue;
      case 0x5706f3:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5706f3: mov eax, dword ptr [esi + 0xad]
        R.push((R.eax >>> 0)); // 5706f9: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5706fa: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5706ff: add esp, 4
        R.edi = (R.pop()) | 0; // 570702: pop edi
        pc = 0x570703; continue;
      case 0x570703:
        R.ecx = ((R.esi >>> 0)) | 0; // 570703: mov ecx, esi
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 570705: mov dword ptr [esi + 0x45], 1
        R.call(0x56fab0, { n: 0, thisEcx: true, calleeClean: false }); // 57070c: call 0x56fab0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 570711: test eax, eax
        if (!R.cL) { pc = 0x570745; continue; } // 570713: jge 0x570745
        pc = 0x570715; continue;
      case 0x570715:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 570715: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 570719: lea edx, [esp + 0x11c]
        R.push((R.ecx >>> 0)); // 570720: push ecx
        R.push((R.edx >>> 0)); // 570721: push edx
        R.push((R.ebx >>> 0)); // 570722: push ebx
        R.push((R.ebx >>> 0)); // 570723: push ebx
        R.push(0x9c42cc); // 570724: push 0x9c42cc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 570729: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57072e: add esp, 0x14
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 570731: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 570735: lea ecx, [esp + 0x11c]
        R.push(0x3d6); // 57073c: push 0x3d6
        R.push((R.eax >>> 0)); // 570741: push eax
        R.push((R.ecx >>> 0)); // 570742: push ecx
        pc = 0x5707c4; continue; // 570743: jmp 0x5707c4
      case 0x570745:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 570745: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 570747: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x8c) | 0) >>> 0)); // 570749: call dword ptr [edx + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57074f: test eax, eax
        if (!R.cL) { pc = 0x570782; continue; } // 570751: jge 0x570782
        pc = 0x570753; continue;
      case 0x570753:
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 570753: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 57075a: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 57075e: push eax
        R.push((R.ecx >>> 0)); // 57075f: push ecx
        R.push((R.ebx >>> 0)); // 570760: push ebx
        R.push((R.ebx >>> 0)); // 570761: push ebx
        R.push(0x9c42cc); // 570762: push 0x9c42cc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 570767: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57076c: add esp, 0x14
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 57076f: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 570776: lea eax, [esp + 0x1c]
        R.push(0x3dd); // 57077a: push 0x3dd
        R.push((R.edx >>> 0)); // 57077f: push edx
        pc = 0x5707c3; continue; // 570780: jmp 0x5707c3
      case 0x570782:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 570782: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 570784: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x94) | 0) >>> 0)); // 570786: call dword ptr [edx + 0x94]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57078c: test eax, eax
        if (!R.cL) { pc = 0x5707f6; continue; } // 57078e: jge 0x5707f6
        pc = 0x570790; continue;
      case 0x570790:
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 570790: lea eax, [esp + 0x21c]
        R.ecx = (((R.esp + 0x31c) | 0)) | 0; // 570797: lea ecx, [esp + 0x31c]
        R.push((R.eax >>> 0)); // 57079e: push eax
        R.push((R.ecx >>> 0)); // 57079f: push ecx
        R.push((R.ebx >>> 0)); // 5707a0: push ebx
        R.push((R.ebx >>> 0)); // 5707a1: push ebx
        R.push(0x9c42cc); // 5707a2: push 0x9c42cc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5707a7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5707ac: add esp, 0x14
        R.edx = (((R.esp + 0x21c) | 0)) | 0; // 5707af: lea edx, [esp + 0x21c]
        R.eax = (((R.esp + 0x31c) | 0)) | 0; // 5707b6: lea eax, [esp + 0x31c]
        R.push(0x3e4); // 5707bd: push 0x3e4
        R.push((R.edx >>> 0)); // 5707c2: push edx
        pc = 0x5707c3; continue;
      case 0x5707c3:
        R.push((R.eax >>> 0)); // 5707c3: push eax
        pc = 0x5707c4; continue;
      case 0x5707c4:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5707c4: call 0x90d130
        R.push((R.eax >>> 0)); // 5707c9: push eax
        R.push(0x9870e8); // 5707ca: push 0x9870e8
        R.push(0xae24d0); // 5707cf: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5707d4: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5707d9: push ebx
        R.push(0xae24d0); // 5707da: push 0xae24d0
        R.push(0x9870e0); // 5707df: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5707e4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5707e9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5707ec: mov dword ptr [0xb67a34], ebx
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5707f2: mov al, 1
        pc = 0x570815; continue; // 5707f4: jmp 0x570815
      case 0x5707f6:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5707f6: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 5707f8: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 5707fa: call dword ptr [edx + 0x5c]
        R.push((R.ebx >>> 0)); // 5707fd: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 5707fe: mov ecx, esi
        R.call(0x51c800, { n: 1, thisEcx: true, calleeClean: true }); // 570800: call 0x51c800
        pc = 0x570805; continue;
      case 0x570805:
        R.eax = (R.m.u32(((R.esp + 0x430) | 0) >>> 0)) | 0; // 570805: mov eax, dword ptr [esp + 0x430]
        R.ecx = ((R.esi >>> 0)) | 0; // 57080c: mov ecx, esi
        R.push((R.eax >>> 0)); // 57080e: push eax
        R.push((R.ebp >>> 0)); // 57080f: push ebp
        R.call(0x51f890, { n: 2, thisEcx: true, calleeClean: true }); // 570810: call 0x51f890
        pc = 0x570815; continue;
      case 0x570815:
        R.ecx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 570815: mov ecx, dword ptr [esp + 0x41c]
        R.esi = (R.pop()) | 0; // 57081c: pop esi
        R.ebp = (R.pop()) | 0; // 57081d: pop ebp
        R.ebx = (R.pop()) | 0; // 57081e: pop ebx
        /* fs */ // 57081f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 570826: add esp, 0x41c
        return R.ret(2); // 57082c: ret 8
      default: throw new Error(`f_570550: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
