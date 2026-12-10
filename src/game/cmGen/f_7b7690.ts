// 0x7b7690 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 68d0d0=2tc, 68d1f0=1tc, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7b7690(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7b7690;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7b7690:
        R.eax = (0) | 0; // 7b7690: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 7b7696: push -1
        R.push(0x95f5de); // 7b7698: push 0x95f5de
        R.push((R.eax >>> 0)); // 7b769d: push eax
        /* fs */ // 7b769e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7b76a5: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 7b76ab: push ebx
        R.push((R.ebp >>> 0)); // 7b76ac: push ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 7b76ad: mov ebx, ecx
        R.push((R.esi >>> 0)); // 7b76af: push esi
        R.push((R.edi >>> 0)); // 7b76b0: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7b76b1: xor edi, edi
        R.eax = (R.m.u32(((R.ebx + 0x1ee) | 0) >>> 0)) | 0; // 7b76b3: mov eax, dword ptr [ebx + 0x1ee]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7b76b9: cmp eax, edi
        if (R.zf) { pc = 0x7b76cc; continue; } // 7b76bb: je 0x7b76cc
        pc = 0x7b76bd; continue;
      case 0x7b76bd:
        R.push((R.eax >>> 0)); // 7b76bd: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7b76be: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7b76c3: add esp, 4
        R.m.w32(((R.ebx + 0x1ee) | 0) >>> 0, (R.edi >>> 0)); // 7b76c6: mov dword ptr [ebx + 0x1ee], edi
        pc = 0x7b76cc; continue;
      case 0x7b76cc:
        R.esi = (R.m.u32(((R.ebx + 0x170) | 0) >>> 0)) | 0; // 7b76cc: mov esi, dword ptr [ebx + 0x170]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 7b76d2: cmp esi, edi
        if (R.zf) { pc = 0x7b76f0; continue; } // 7b76d4: je 0x7b76f0
        pc = 0x7b76d6; continue;
      case 0x7b76d6:
        R.push((R.esi >>> 0)); // 7b76d6: push esi
        R.ecx = (0xb74438) | 0; // 7b76d7: mov ecx, 0xb74438
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 7b76dc: call 0x68d1f0
        R.push((R.esi >>> 0)); // 7b76e1: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7b76e2: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7b76e7: add esp, 4
        R.m.w32(((R.ebx + 0x170) | 0) >>> 0, (R.edi >>> 0)); // 7b76ea: mov dword ptr [ebx + 0x170], edi
        pc = 0x7b76f0; continue;
      case 0x7b76f0:
        R.ebp = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7b76f0: mov ebp, dword ptr [esp + 0x224]
        R.ecx = (0xac) | 0; // 7b76f7: mov ecx, 0xac
        R.esi = ((R.ebp >>> 0)) | 0; // 7b76fc: mov esi, ebp
        R.edi = ((R.ebx >>> 0)) | 0; // 7b76fe: mov edi, ebx
        R.str('rep movsd'); // 7b7700: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.eax = (R.m.u32(((R.ebx + 0x1f2) | 0) >>> 0)) | 0; // 7b7702: mov eax, dword ptr [ebx + 0x1f2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b7708: test eax, eax
        if (R.cLE) { pc = 0x7b77c1; continue; } // 7b770a: jle 0x7b77c1
        pc = 0x7b7710; continue;
      case 0x7b7710:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7b7710: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 7b7713: lea eax, [eax + eax*8]
        R.push((R.eax >>> 0)); // 7b7716: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7b7717: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7b771c: add esp, 4
        R.m.w32(((R.ebx + 0x1ee) | 0) >>> 0, (R.eax >>> 0)); // 7b771f: mov dword ptr [ebx + 0x1ee], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b7725: test eax, eax
        if (!R.zf) { pc = 0x7b779b; continue; } // 7b7727: jne 0x7b779b
        pc = 0x7b7729; continue;
      case 0x7b7729:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7b7729: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 7b772d: lea edx, [esp + 0x114]
        R.push((R.ecx >>> 0)); // 7b7734: push ecx
        R.push((R.edx >>> 0)); // 7b7735: push edx
        R.push((R.eax >>> 0)); // 7b7736: push eax
        R.push((R.eax >>> 0)); // 7b7737: push eax
        R.push(0xa701b0); // 7b7738: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7b773d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7b7742: add esp, 0x14
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7b7745: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 7b7749: lea ecx, [esp + 0x114]
        R.push(0x127f); // 7b7750: push 0x127f
        R.push((R.eax >>> 0)); // 7b7755: push eax
        R.push((R.ecx >>> 0)); // 7b7756: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7b7757: call 0x90d130
        R.push((R.eax >>> 0)); // 7b775c: push eax
        R.push(0x9870e8); // 7b775d: push 0x9870e8
        R.push(0xae24d0); // 7b7762: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7b7767: call 0x944c9f
        R.push(0x0); // 7b776c: push 0
        R.push(0xae24d0); // 7b776e: push 0xae24d0
        R.push(0x9870e0); // 7b7773: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7b7778: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7b777d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7b7780: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7b778a: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7b778f: call 0x5a8f60
        R.push(0xffffffff); // 7b7794: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7b7796: call 0x945934
        pc = 0x7b779b; continue;
      case 0x7b779b:
        R.ecx = (R.m.u32(((R.ebx + 0x1f6) | 0) >>> 0)) | 0; // 7b779b: mov ecx, dword ptr [ebx + 0x1f6]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7b77a1: test ecx, ecx
        if (R.cLE) { pc = 0x7b77c1; continue; } // 7b77a3: jle 0x7b77c1
        pc = 0x7b77a5; continue;
      case 0x7b77a5:
        R.esi = (R.m.u32(((R.ebp + 0x1ee) | 0) >>> 0)) | 0; // 7b77a5: mov esi, dword ptr [ebp + 0x1ee]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7b77ab: lea ecx, [ecx + ecx*4]
        R.edi = ((R.eax >>> 0)) | 0; // 7b77ae: mov edi, eax
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 7b77b0: lea ecx, [ecx + ecx*8]
        R.edx = ((R.ecx >>> 0)) | 0; // 7b77b3: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7b77b5: shr ecx, 2
        R.str('rep movsd'); // 7b77b8: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7b77ba: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7b77bc: and ecx, 3
        R.str('rep movsb'); // 7b77bf: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x7b77c1; continue;
      case 0x7b77c1:
        R.eax = (R.m.u32(((R.ebx + 0x170) | 0) >>> 0)) | 0; // 7b77c1: mov eax, dword ptr [ebx + 0x170]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b77c7: test eax, eax
        if (R.zf) { pc = 0x7b781a; continue; } // 7b77c9: je 0x7b781a
        pc = 0x7b77cb; continue;
      case 0x7b77cb:
        R.push(0x51a8); // 7b77cb: push 0x51a8
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 7b77d0: call 0x944cf1
        R.ebp = ((R.eax >>> 0)) | 0; // 7b77d5: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7b77d7: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 7b77da: mov dword ptr [esp + 0x10], ebp
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7b77de: test ebp, ebp
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x0); // 7b77e0: mov dword ptr [esp + 0x21c], 0
        if (R.zf) { pc = 0x7b7812; continue; } // 7b77eb: je 0x7b7812
        pc = 0x7b77ed; continue;
      case 0x7b77ed:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7b77ed: mov eax, dword ptr [esp + 0x224]
        R.ecx = (0x146a) | 0; // 7b77f4: mov ecx, 0x146a
        R.edi = ((R.ebp >>> 0)) | 0; // 7b77f9: mov edi, ebp
        R.push(0x4); // 7b77fb: push 4
        R.esi = (R.m.u32(((R.eax + 0x170) | 0) >>> 0)) | 0; // 7b77fd: mov esi, dword ptr [eax + 0x170]
        R.push((R.ebp >>> 0)); // 7b7803: push ebp
        R.str('rep movsd'); // 7b7804: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (0xb74438) | 0; // 7b7806: mov ecx, 0xb74438
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 7b780b: call 0x68d0d0
        pc = 0x7b7814; continue; // 7b7810: jmp 0x7b7814
      case 0x7b7812:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7b7812: xor ebp, ebp
        pc = 0x7b7814; continue;
      case 0x7b7814:
        R.m.w32(((R.ebx + 0x170) | 0) >>> 0, (R.ebp >>> 0)); // 7b7814: mov dword ptr [ebx + 0x170], ebp
        pc = 0x7b781a; continue;
      case 0x7b781a:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 7b781a: mov ecx, dword ptr [esp + 0x214]
        R.edi = (R.pop()) | 0; // 7b7821: pop edi
        R.esi = (R.pop()) | 0; // 7b7822: pop esi
        R.ebp = (R.pop()) | 0; // 7b7823: pop ebp
        R.ebx = (R.pop()) | 0; // 7b7824: pop ebx
        /* fs */ // 7b7825: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7b782c: add esp, 0x210
        return R.ret(1); // 7b7832: ret 4
      default: throw new Error(`f_7b7690: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
