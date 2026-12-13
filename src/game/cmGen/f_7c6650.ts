// 0x7c6650 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58f110=2c, 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c6650(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c6650;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7c6650:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7c6650: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7c6654: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 7c665a: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7c665b: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7c665d: cmp eax, ebx
        if (!R.zf) { pc = 0x7c66ce; continue; } // 7c665f: jne 0x7c66ce
        pc = 0x7c6661; continue;
      case 0x7c6661:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 7c6661: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 7c6665: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 7c666c: push eax
        R.push((R.ecx >>> 0)); // 7c666d: push ecx
        R.push((R.ebx >>> 0)); // 7c666e: push ebx
        R.push((R.ebx >>> 0)); // 7c666f: push ebx
        R.push(0xa78310); // 7c6670: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c6675: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c667a: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 7c667d: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 7c6681: lea eax, [esp + 0x104]
        R.push(0x1071); // 7c6688: push 0x1071
        R.push((R.edx >>> 0)); // 7c668d: push edx
        R.push((R.eax >>> 0)); // 7c668e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c668f: call 0x90d130
        R.push((R.eax >>> 0)); // 7c6694: push eax
        R.push(0x9870e8); // 7c6695: push 0x9870e8
        R.push(0xae24d0); // 7c669a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c669f: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7c66a4: push ebx
        R.push(0xae24d0); // 7c66a5: push 0xae24d0
        R.push(0x9870e0); // 7c66aa: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c66af: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c66b4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7c66b7: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7c66bd: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7c66c2: call 0x5a8f60
        R.push(0xffffffff); // 7c66c7: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7c66c9: call 0x945934
        pc = 0x7c66ce; continue;
      case 0x7c66ce:
        R.eax = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 7c66ce: mov eax, dword ptr [eax + 0x61]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7c66d1: cmp eax, ebx
        if (!R.zf) { pc = 0x7c6742; continue; } // 7c66d3: jne 0x7c6742
        pc = 0x7c66d5; continue;
      case 0x7c66d5:
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 7c66d5: lea ecx, [esp + 0x104]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 7c66dc: lea edx, [esp + 4]
        R.push((R.ecx >>> 0)); // 7c66e0: push ecx
        R.push((R.edx >>> 0)); // 7c66e1: push edx
        R.push((R.ebx >>> 0)); // 7c66e2: push ebx
        R.push((R.ebx >>> 0)); // 7c66e3: push ebx
        R.push(0xa78310); // 7c66e4: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c66e9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c66ee: add esp, 0x14
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 7c66f1: lea eax, [esp + 0x104]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 7c66f8: lea ecx, [esp + 4]
        R.push(0x1075); // 7c66fc: push 0x1075
        R.push((R.eax >>> 0)); // 7c6701: push eax
        R.push((R.ecx >>> 0)); // 7c6702: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c6703: call 0x90d130
        R.push((R.eax >>> 0)); // 7c6708: push eax
        R.push(0x9870e8); // 7c6709: push 0x9870e8
        R.push(0xae24d0); // 7c670e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c6713: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7c6718: push ebx
        R.push(0xae24d0); // 7c6719: push 0xae24d0
        R.push(0x9870e0); // 7c671e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c6723: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c6728: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7c672b: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7c6731: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7c6736: call 0x5a8f60
        R.push(0xffffffff); // 7c673b: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7c673d: call 0x945934
        pc = 0x7c6742; continue;
      case 0x7c6742:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c6742: mov edx, dword ptr [eax]
        R.push((R.esi >>> 0)); // 7c6744: push esi
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 7c6745: or esi, 0xffffffff
        R.push((R.edi >>> 0)); // 7c6748: push edi
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 7c6749: lea eax, [edx + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 7c674c: shl eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7c674f: sub eax, edx
        R.edx = (R.m.u32(((R.ecx + 0x30) | 0) >>> 0)) | 0; // 7c6751: mov edx, dword ptr [ecx + 0x30]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7c6754: add eax, edx
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c6756: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 7c6758: cmp edx, esi
        if (R.zf) { pc = 0x7c6770; continue; } // 7c675a: je 0x7c6770
        pc = 0x7c675c; continue;
      case 0x7c675c:
        R.edi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 7c675c: mov edi, dword ptr [ecx + 4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 7c675f: shl edx, 5
        R.m.w16(((R.edx + R.edi + 0xe) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 7c6762: mov word ptr [edx + edi + 0xe], si
        R.edx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 7c6767: mov edx, dword ptr [ecx + 0x38]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7c676a: inc edx
        R.m.w32(((R.ecx + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 7c676b: mov dword ptr [ecx + 0x38], edx
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 7c676e: mov dword ptr [eax], esi
        pc = 0x7c6770; continue;
      case 0x7c6770:
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7c6770: mov edx, dword ptr [eax + 4]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 7c6773: cmp edx, esi
        if (R.zf) { pc = 0x7c678c; continue; } // 7c6775: je 0x7c678c
        pc = 0x7c6777; continue;
      case 0x7c6777:
        R.edi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 7c6777: mov edi, dword ptr [ecx + 4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 7c677a: shl edx, 5
        R.m.w16(((R.edx + R.edi + 0xe) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 7c677d: mov word ptr [edx + edi + 0xe], si
        R.edx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 7c6782: mov edx, dword ptr [ecx + 0x38]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7c6785: inc edx
        R.m.w32(((R.ecx + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 7c6786: mov dword ptr [ecx + 0x38], edx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 7c6789: mov dword ptr [eax + 4], esi
        pc = 0x7c678c; continue;
      case 0x7c678c:
        R.edx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 7c678c: mov edx, dword ptr [eax + 8]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 7c678f: cmp edx, esi
        if (R.zf) { pc = 0x7c67a8; continue; } // 7c6791: je 0x7c67a8
        pc = 0x7c6793; continue;
      case 0x7c6793:
        R.edi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 7c6793: mov edi, dword ptr [ecx + 4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 7c6796: shl edx, 5
        R.m.w16(((R.edx + R.edi + 0xe) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 7c6799: mov word ptr [edx + edi + 0xe], si
        R.edx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 7c679e: mov edx, dword ptr [ecx + 0x38]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7c67a1: inc edx
        R.m.w32(((R.ecx + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 7c67a2: mov dword ptr [ecx + 0x38], edx
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 7c67a5: mov dword ptr [eax + 8], esi
        pc = 0x7c67a8; continue;
      case 0x7c67a8:
        R.edx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 7c67a8: mov edx, dword ptr [eax + 0xc]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 7c67ab: cmp edx, esi
        if (R.zf) { pc = 0x7c67c4; continue; } // 7c67ad: je 0x7c67c4
        pc = 0x7c67af; continue;
      case 0x7c67af:
        R.edi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 7c67af: mov edi, dword ptr [ecx + 4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 7c67b2: shl edx, 5
        R.m.w16(((R.edx + R.edi + 0xe) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 7c67b5: mov word ptr [edx + edi + 0xe], si
        R.edx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 7c67ba: mov edx, dword ptr [ecx + 0x38]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7c67bd: inc edx
        R.m.w32(((R.ecx + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 7c67be: mov dword ptr [ecx + 0x38], edx
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 7c67c1: mov dword ptr [eax + 0xc], esi
        pc = 0x7c67c4; continue;
      case 0x7c67c4:
        R.edx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 7c67c4: mov edx, dword ptr [eax + 0x10]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 7c67c7: cmp edx, esi
        if (R.zf) { pc = 0x7c67e0; continue; } // 7c67c9: je 0x7c67e0
        pc = 0x7c67cb; continue;
      case 0x7c67cb:
        R.edi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 7c67cb: mov edi, dword ptr [ecx + 4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 7c67ce: shl edx, 5
        R.m.w16(((R.edx + R.edi + 0xe) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 7c67d1: mov word ptr [edx + edi + 0xe], si
        R.edx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 7c67d6: mov edx, dword ptr [ecx + 0x38]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7c67d9: inc edx
        R.m.w32(((R.ecx + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 7c67da: mov dword ptr [ecx + 0x38], edx
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 7c67dd: mov dword ptr [eax + 0x10], esi
        pc = 0x7c67e0; continue;
      case 0x7c67e0:
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 7c67e0: mov edx, dword ptr [eax + 0x14]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 7c67e3: cmp edx, esi
        if (R.zf) { pc = 0x7c67fc; continue; } // 7c67e5: je 0x7c67fc
        pc = 0x7c67e7; continue;
      case 0x7c67e7:
        R.edi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 7c67e7: mov edi, dword ptr [ecx + 4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 7c67ea: shl edx, 5
        R.m.w16(((R.edx + R.edi + 0xe) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 7c67ed: mov word ptr [edx + edi + 0xe], si
        R.edx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 7c67f2: mov edx, dword ptr [ecx + 0x38]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7c67f5: inc edx
        R.m.w32(((R.ecx + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 7c67f6: mov dword ptr [ecx + 0x38], edx
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 7c67f9: mov dword ptr [eax + 0x14], esi
        pc = 0x7c67fc; continue;
      case 0x7c67fc:
        R.m.w16(((R.eax + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7c67fc: mov word ptr [eax + 0x20], bx
        R.m.w16(((R.eax + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7c6800: mov word ptr [eax + 0x22], bx
        R.m.w8(((R.eax + 0x26) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c6804: mov byte ptr [eax + 0x26], bl
        R.m.w8(((R.eax + 0x25) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c6807: mov byte ptr [eax + 0x25], bl
        R.m.w8(((R.eax + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c680a: mov byte ptr [eax + 0x24], bl
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7c680d: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + 0x1c) | 0)) | 0; // 7c680f: lea edx, [eax + 0x1c]
        R.eax = (R.add((R.eax >>> 0), 0x18, 32)) | 0; // 7c6812: add eax, 0x18
        R.push((R.edx >>> 0)); // 7c6815: push edx
        R.push((R.eax >>> 0)); // 7c6816: push eax
        R.call(0x58f110, { n: 2, thisEcx: false, calleeClean: true }); // 7c6817: call 0x58f110
        R.edi = (R.pop()) | 0; // 7c681c: pop edi
        R.esi = (R.pop()) | 0; // 7c681d: pop esi
        R.ebx = (R.pop()) | 0; // 7c681e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c681f: add esp, 0x200
        return R.ret(1); // 7c6825: ret 4
      default: throw new Error(`f_7c6650: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
