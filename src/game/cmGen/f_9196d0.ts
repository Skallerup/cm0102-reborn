// 0x9196d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=0t, 68b100=22tc, 90d130=0, 918dd0=1tc, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9196d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9196d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9196d0:
        R.push(0xffffffff); // 9196d0: push -1
        R.push(0x9659de); // 9196d2: push 0x9659de
        R.eax = (0) | 0; // 9196d7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 9196dd: push eax
        /* fs */ // 9196de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 9196e5: sub esp, 0x40c
        R.push((R.ebx >>> 0)); // 9196eb: push ebx
        R.push((R.ebp >>> 0)); // 9196ec: push ebp
        R.push((R.esi >>> 0)); // 9196ed: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 9196ee: mov esi, ecx
        R.push((R.edi >>> 0)); // 9196f0: push edi
        R.edi = (R.m.u32(((R.esp + 0x42c) | 0) >>> 0)) | 0; // 9196f1: mov edi, dword ptr [esp + 0x42c]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9196f8: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 9196fa: lea ecx, [esp + 0x14]
        R.push(0x0); // 9196fe: push 0
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 919700: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 919704: push ecx
        R.push((R.edx >>> 0)); // 919705: push edx
        R.push((R.edi >>> 0)); // 919706: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 919707: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 919709: call dword ptr [eax + 0x3c]
        R.ebx = (R.m.u32(((R.esp + 0x430) | 0) >>> 0)) | 0; // 91970c: mov ebx, dword ptr [esp + 0x430]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 919713: mov dword ptr [esp + 0x10], eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 919717: test ebx, ebx
        if (!R.zf) { pc = 0x919824; continue; } // 919719: jne 0x919824
        pc = 0x91971f; continue;
      case 0x91971f:
        R.push((R.edi >>> 0)); // 91971f: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 919720: mov ecx, esi
        R.call(0x918dd0, { n: 1, thisEcx: true, calleeClean: true }); // 919722: call 0x918dd0
        R.ebp = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 919727: movsx ebp, ax
        R.m.w32(((R.esp + 0x434) | 0) >>> 0, (R.eax >>> 0)); // 91972a: mov dword ptr [esp + 0x434], eax
        R.eax = (((R.ebp * 4) | 0)) | 0; // 919731: lea eax, [ebp*4]
        R.push((R.eax >>> 0)); // 919738: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 919739: call 0x944e46
        R.ebx = ((R.eax >>> 0)) | 0; // 91973e: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 919740: add esp, 4
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 919743: test ebx, ebx
        if (!R.zf) { pc = 0x91977a; continue; } // 919745: jne 0x91977a
        pc = 0x919747; continue;
      case 0x919747:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 919747: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x21c) | 0)) | 0; // 91974b: lea edx, [esp + 0x21c]
        R.push((R.ecx >>> 0)); // 919752: push ecx
        R.push((R.edx >>> 0)); // 919753: push edx
        R.push((R.eax >>> 0)); // 919754: push eax
        R.push((R.eax >>> 0)); // 919755: push eax
        R.push(0xad4a6c); // 919756: push 0xad4a6c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91975b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 919760: add esp, 0x14
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 919763: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x21c) | 0)) | 0; // 919767: lea ecx, [esp + 0x21c]
        R.push(0x3a7); // 91976e: push 0x3a7
        R.push((R.eax >>> 0)); // 919773: push eax
        R.push((R.ecx >>> 0)); // 919774: push ecx
        pc = 0x91988a; continue; // 919775: jmp 0x91988a
      case 0x91977a:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 91977a: test ebp, ebp
        if (R.cLE) { pc = 0x91979d; continue; } // 91977c: jle 0x91979d
        pc = 0x91977e; continue;
      case 0x91977e:
        R.eax = (((R.edi + R.edi * 2 + 0x3) | 0)) | 0; // 91977e: lea eax, [edi + edi*2 + 3]
        R.ecx = ((R.ebx >>> 0)) | 0; // 919782: mov ecx, ebx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 919784: shl eax, 3
        pc = 0x919787; continue;
      case 0x919787:
        R.edx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 919787: mov edx, dword ptr [esi + 0xf7]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 91978d: add eax, 4
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 919790: add ecx, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 919793: dec ebp
        R.edx = (R.m.u32(((R.edx + R.eax + -0x4) | 0) >>> 0)) | 0; // 919794: mov edx, dword ptr [edx + eax - 4]
        R.m.w32(((R.ecx + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 919798: mov dword ptr [ecx - 4], edx
        if (!R.zf) { pc = 0x919787; continue; } // 91979b: jne 0x919787
        pc = 0x91979d; continue;
      case 0x91979d:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 91979d: mov ebp, dword ptr [esp + 0x10]
        pc = 0x9197a1; continue;
      case 0x9197a1:
        R.push(0xee); // 9197a1: push 0xee
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 9197a6: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9197ab: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 9197ae: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9197b2: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x0); // 9197b4: mov dword ptr [esp + 0x424], 0
        if (R.zf) { pc = 0x919838; continue; } // 9197bf: je 0x919838
        pc = 0x9197c1; continue;
      case 0x9197c1:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9197c1: mov cx, word ptr [esi + 0xd9]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9197c8: mov dl, byte ptr [esi + 0x51]
        R.push(0x2); // 9197cb: push 2
        R.push(0x0); // 9197cd: push 0
        R.push(0xffffffff); // 9197cf: push -1
        R.push((R.ecx >>> 0)); // 9197d1: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 9197d2: mov ecx, dword ptr [esp + 0x24]
        R.push(0x0); // 9197d6: push 0
        R.push(0x4); // 9197d8: push 4
        R.push((R.edx >>> 0)); // 9197da: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9197db: mov dx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 9197df: push ecx
        R.push((R.edi >>> 0)); // 9197e0: push edi
        R.push((R.edx >>> 0)); // 9197e1: push edx
        R.ecx = (((R.esi + 0xbe) | 0)) | 0; // 9197e2: lea ecx, [esi + 0xbe]
        R.edx = (((R.esi + 0xc5) | 0)) | 0; // 9197e8: lea edx, [esi + 0xc5]
        R.push((R.ecx >>> 0)); // 9197ee: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9197ef: mov cl, byte ptr [esi + 0xc4]
        R.push((R.edx >>> 0)); // 9197f5: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9197f6: mov dl, byte ptr [esi + 0xc3]
        R.push((R.ecx >>> 0)); // 9197fc: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9197fd: mov cl, byte ptr [esi + 0xc2]
        R.push((R.edx >>> 0)); // 919803: push edx
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 919804: mov edx, dword ptr [esp + 0x50]
        R.push((R.ecx >>> 0)); // 919808: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 919809: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 91980c: push edx
        R.edx = (R.m.u32(((R.esp + 0x474) | 0) >>> 0)) | 0; // 91980d: mov edx, dword ptr [esp + 0x474]
        R.push((R.ebp >>> 0)); // 919814: push ebp
        R.push((R.ecx >>> 0)); // 919815: push ecx
        R.push(0x2); // 919816: push 2
        R.push((R.ebx >>> 0)); // 919818: push ebx
        R.push((R.edx >>> 0)); // 919819: push edx
        R.push((R.esi >>> 0)); // 91981a: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 91981b: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 91981d: call 0x68b100
        pc = 0x91983a; continue; // 919822: jmp 0x91983a
      case 0x919824:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 919824: test eax, eax
        if (R.zf) { pc = 0x919831; continue; } // 919826: je 0x919831
        pc = 0x919828; continue;
      case 0x919828:
        R.push((R.eax >>> 0)); // 919828: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 919829: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91982e: add esp, 4
        pc = 0x919831; continue;
      case 0x919831:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 919831: xor ebp, ebp
        pc = 0x9197a1; continue; // 919833: jmp 0x9197a1
      case 0x919838:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 919838: xor eax, eax
        pc = 0x91983a; continue;
      case 0x91983a:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91983a: mov ecx, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0xffffffff); // 91983d: mov dword ptr [esp + 0x424], 0xffffffff
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 919848: mov dword ptr [ecx + edi*4], eax
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91984b: mov edx, dword ptr [esi + 0xc]
        R.sub(R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0), 0x0, 32); // 91984e: cmp dword ptr [edx + edi*4], 0
        if (!R.zf) { pc = 0x9198c1; continue; } // 919852: jne 0x9198c1
        pc = 0x919854; continue;
      case 0x919854:
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 919854: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x31c) | 0)) | 0; // 91985b: lea ecx, [esp + 0x31c]
        R.push((R.eax >>> 0)); // 919862: push eax
        R.push((R.ecx >>> 0)); // 919863: push ecx
        R.push(0x0); // 919864: push 0
        R.push(0x0); // 919866: push 0
        R.push(0xad4a6c); // 919868: push 0xad4a6c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91986d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 919872: add esp, 0x14
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 919875: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x31c) | 0)) | 0; // 91987c: lea eax, [esp + 0x31c]
        R.push(0x3c3); // 919883: push 0x3c3
        R.push((R.edx >>> 0)); // 919888: push edx
        R.push((R.eax >>> 0)); // 919889: push eax
        pc = 0x91988a; continue;
      case 0x91988a:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91988a: call 0x90d130
        R.push((R.eax >>> 0)); // 91988f: push eax
        R.push(0x9870e8); // 919890: push 0x9870e8
        R.push(0xae24d0); // 919895: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91989a: call 0x944c9f
        R.push(0x0); // 91989f: push 0
        R.push(0xae24d0); // 9198a1: push 0xae24d0
        R.push(0x9870e0); // 9198a6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9198ab: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9198b0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 9198b3: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9198bd: xor eax, eax
        pc = 0x9198f5; continue; // 9198bf: jmp 0x9198f5
      case 0x9198c1:
        R.eax = (R.m.u32(((R.esp + 0x430) | 0) >>> 0)) | 0; // 9198c1: mov eax, dword ptr [esp + 0x430]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9198c8: test eax, eax
        if (!R.zf) { pc = 0x9198d5; continue; } // 9198ca: jne 0x9198d5
        pc = 0x9198cc; continue;
      case 0x9198cc:
        R.push((R.ebx >>> 0)); // 9198cc: push ebx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 9198cd: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9198d2: add esp, 4
        pc = 0x9198d5; continue;
      case 0x9198d5:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 9198d5: test ebp, ebp
        if (R.zf) { pc = 0x9198e2; continue; } // 9198d7: je 0x9198e2
        pc = 0x9198d9; continue;
      case 0x9198d9:
        R.push((R.ebp >>> 0)); // 9198d9: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 9198da: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9198df: add esp, 4
        pc = 0x9198e2; continue;
      case 0x9198e2:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 9198e2: mov ecx, dword ptr [esi + 0xc]
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 9198e5: mov dword ptr [esi + 0x30], edi
        R.ecx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 9198e8: mov ecx, dword ptr [ecx + edi*4]
        R.call(0x684230, { n: 0, thisEcx: true, calleeClean: false }); // 9198eb: call 0x684230
        R.eax = (0x1) | 0; // 9198f0: mov eax, 1
        pc = 0x9198f5; continue;
      case 0x9198f5:
        R.ecx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 9198f5: mov ecx, dword ptr [esp + 0x41c]
        R.edi = (R.pop()) | 0; // 9198fc: pop edi
        R.esi = (R.pop()) | 0; // 9198fd: pop esi
        R.ebp = (R.pop()) | 0; // 9198fe: pop ebp
        R.ebx = (R.pop()) | 0; // 9198ff: pop ebx
        /* fs */ // 919900: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 919907: add esp, 0x418
        return R.ret(3); // 91990d: ret 0xc
      default: throw new Error(`f_9196d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
