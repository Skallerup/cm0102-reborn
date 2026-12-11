// 0x7f9720 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 55d270=4tc, 62c400=1tc, 68d1b0=0t, 7757d0=5tc, 8c7560=3tc, 8cf5e0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7f9720(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7f9720;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7f9720:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 7f9720: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 7f9723: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7f9724: mov ebx, dword ptr [esp + 0x14]
        R.push((R.ebp >>> 0)); // 7f9728: push ebp
        R.push((R.esi >>> 0)); // 7f9729: push esi
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 7f972a: mov eax, dword ptr [ebx + 0x20]
        R.push((R.edi >>> 0)); // 7f972d: push edi
        R.edi = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 7f972e: mov edi, dword ptr [ebx + 0x1c]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7f9731: mov dword ptr [esp + 0x20], eax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7f9735: mov eax, dword ptr [ebx]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7f9737: xor ebp, ebp
        R.esi = ((R.ecx >>> 0)) | 0; // 7f9739: mov esi, ecx
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7f973b: cmp eax, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 7f973d: mov dword ptr [esp + 0x10], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 7f9741: mov dword ptr [esp + 0x18], edi
        if (R.cL) { pc = 0x7f9872; continue; } // 7f9745: jl 0x7f9872
        pc = 0x7f974b; continue;
      case 0x7f974b:
        R.ecx = (R.m.u32(((0xb7443a) | 0) >>> 0)) | 0; // 7f974b: mov ecx, dword ptr [0xb7443a]
        R.m.w32(((0xb74442) | 0) >>> 0, (R.ecx >>> 0)); // 7f9751: mov dword ptr [0xb74442], ecx
        R.ecx = (0xb74438) | 0; // 7f9757: mov ecx, 0xb74438
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7f975c: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7f9761: cmp eax, ebp
        if (R.zf) { pc = 0x7f9789; continue; } // 7f9763: je 0x7f9789
        pc = 0x7f9765; continue;
      case 0x7f9765:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7f9765: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 7f9767: mov ecx, dword ptr [ebx + 0xc]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7f976a: cmp ecx, eax
        if (R.zf) { pc = 0x7f987e; continue; } // 7f976c: je 0x7f987e
        pc = 0x7f9772; continue;
      case 0x7f9772:
        R.sub(R.m.u32(((R.ebx + 0x10) | 0) >>> 0), (R.eax >>> 0), 32); // 7f9772: cmp dword ptr [ebx + 0x10], eax
        if (R.zf) { pc = 0x7f987e; continue; } // 7f9775: je 0x7f987e
        pc = 0x7f977b; continue;
      case 0x7f977b:
        R.ecx = (0xb74438) | 0; // 7f977b: mov ecx, 0xb74438
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7f9780: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7f9785: cmp eax, ebp
        if (!R.zf) { pc = 0x7f9765; continue; } // 7f9787: jne 0x7f9765
        pc = 0x7f9789; continue;
      case 0x7f9789:
        R.sub(R.m.u32(((R.esi + 0x5c) | 0) >>> 0), (R.ebp >>> 0), 32); // 7f9789: cmp dword ptr [esi + 0x5c], ebp
        if (R.zf) { pc = 0x7f9872; continue; } // 7f978c: je 0x7f9872
        pc = 0x7f9792; continue;
      case 0x7f9792:
        R.eax = (R.m.u32(((R.esi + 0x64) | 0) >>> 0)) | 0; // 7f9792: mov eax, dword ptr [esi + 0x64]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 7f9795: mov dword ptr [esp + 0x14], ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7f9799: cmp eax, ebp
        if (R.cLE) { pc = 0x7f9872; continue; } // 7f979b: jle 0x7f9872
        pc = 0x7f97a1; continue;
      case 0x7f97a1:
        R.edx = (R.m.u32(((R.esi + 0x5c) | 0) >>> 0)) | 0; // 7f97a1: mov edx, dword ptr [esi + 0x5c]
        R.eax = (R.m.u32(((R.edx + R.ebp + 0x4) | 0) >>> 0)) | 0; // 7f97a4: mov eax, dword ptr [edx + ebp + 4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7f97a8: cmp eax, -1
        if (R.cLE) { pc = 0x7f985b; continue; } // 7f97ab: jle 0x7f985b
        pc = 0x7f97b1; continue;
      case 0x7f97b1:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7f97b1: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7f97b4: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7f97b7: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7f97ba: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 7f97bf: lea esi, [eax + edx*2]
        R.eax = (R.m.u32(((R.eax + R.edx * 2 + 0x39) | 0) >>> 0)) | 0; // 7f97c2: mov eax, dword ptr [eax + edx*2 + 0x39]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7f97c6: cmp edi, eax
        if (R.zf) { pc = 0x7f97e3; continue; } // 7f97c8: je 0x7f97e3
        pc = 0x7f97ca; continue;
      case 0x7f97ca:
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 7f97ca: mov ecx, dword ptr [esi + 0x24]
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 7f97cd: cmp edi, ecx
        if (R.zf) { pc = 0x7f97e3; continue; } // 7f97cf: je 0x7f97e3
        pc = 0x7f97d1; continue;
      case 0x7f97d1:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7f97d1: mov edx, dword ptr [esp + 0x20]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7f97d5: cmp edx, eax
        if (R.zf) { pc = 0x7f97df; continue; } // 7f97d7: je 0x7f97df
        pc = 0x7f97d9; continue;
      case 0x7f97d9:
        R.eax = ((R.edx >>> 0)) | 0; // 7f97d9: mov eax, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7f97db: cmp eax, ecx
        if (!R.zf) { pc = 0x7f9857; continue; } // 7f97dd: jne 0x7f9857
        pc = 0x7f97df; continue;
      case 0x7f97df:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7f97df: mov edi, dword ptr [esp + 0x20]
        pc = 0x7f97e3; continue;
      case 0x7f97e3:
        R.push((R.edi >>> 0)); // 7f97e3: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 7f97e4: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7f97e9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f97ec: test eax, eax
        if (!R.zf) { pc = 0x7f9802; continue; } // 7f97ee: jne 0x7f9802
        pc = 0x7f97f0; continue;
      case 0x7f97f0:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7f97f0: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 7f97f6: push eax
        R.push((R.edi >>> 0)); // 7f97f7: push edi
        R.push((R.esi >>> 0)); // 7f97f8: push esi
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 7f97f9: call 0x8c7560
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f97fe: test eax, eax
        if (!R.zf) { pc = 0x7f9853; continue; } // 7f9800: jne 0x7f9853
        pc = 0x7f9802; continue;
      case 0x7f9802:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 7f9802: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 7f9808: push esi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 7f9809: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7f980e: cmp al, 2
        if (R.zf) { pc = 0x7f9853; continue; } // 7f9810: je 0x7f9853
        pc = 0x7f9812; continue;
      case 0x7f9812:
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 7f9812: mov ecx, dword ptr [ebx + 0x14]
        R.push(0x0); // 7f9815: push 0
        R.push(0x1); // 7f9817: push 1
        R.push((R.ecx >>> 0)); // 7f9819: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7f981a: mov ecx, dword ptr [0xae28f0]
        R.push((R.esi >>> 0)); // 7f9820: push esi
        R.call(0x55d270, { n: 4, thisEcx: true, calleeClean: true }); // 7f9821: call 0x55d270
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f9826: test eax, eax
        if (!R.zf) { pc = 0x7f9853; continue; } // 7f9828: jne 0x7f9853
        pc = 0x7f982a; continue;
      case 0x7f982a:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 7f982a: mov ecx, dword ptr [0xb74318]
        R.push((R.eax >>> 0)); // 7f9830: push eax
        R.push((R.eax >>> 0)); // 7f9831: push eax
        R.push((R.edi >>> 0)); // 7f9832: push edi
        R.push(0xae2c90); // 7f9833: push 0xae2c90
        R.push((R.esi >>> 0)); // 7f9838: push esi
        R.call(0x7757d0, { n: 5, thisEcx: true, calleeClean: true }); // 7f9839: call 0x7757d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f983e: test eax, eax
        if (!R.zf) { pc = 0x7f9853; continue; } // 7f9840: jne 0x7f9853
        pc = 0x7f9842; continue;
      case 0x7f9842:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7f9842: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 7f9848: push ebx
        R.push((R.esi >>> 0)); // 7f9849: push esi
        R.call(0x8cf5e0, { n: 2, thisEcx: true, calleeClean: true }); // 7f984a: call 0x8cf5e0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7f984f: test al, al
        if (R.zf) { pc = 0x7f987e; continue; } // 7f9851: je 0x7f987e
        pc = 0x7f9853; continue;
      case 0x7f9853:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7f9853: mov edi, dword ptr [esp + 0x18]
        pc = 0x7f9857; continue;
      case 0x7f9857:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7f9857: mov esi, dword ptr [esp + 0x10]
        pc = 0x7f985b; continue;
      case 0x7f985b:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7f985b: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0x64) | 0) >>> 0)) | 0; // 7f985f: mov ecx, dword ptr [esi + 0x64]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7f9862: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x11, 32)) | 0; // 7f9863: add ebp, 0x11
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7f9866: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7f9868: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x7f97a1; continue; } // 7f986c: jl 0x7f97a1
        pc = 0x7f9872; continue;
      case 0x7f9872:
        R.edi = (R.pop()) | 0; // 7f9872: pop edi
        R.esi = (R.pop()) | 0; // 7f9873: pop esi
        R.ebp = (R.pop()) | 0; // 7f9874: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7f9875: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7f9877: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7f9878: add esp, 0xc
        return R.ret(1); // 7f987b: ret 4
      case 0x7f987e:
        R.edi = (R.pop()) | 0; // 7f987e: pop edi
        R.esi = (R.pop()) | 0; // 7f987f: pop esi
        R.ebp = (R.pop()) | 0; // 7f9880: pop ebp
        R.eax = (0x1) | 0; // 7f9881: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7f9886: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7f9887: add esp, 0xc
        return R.ret(1); // 7f988a: ret 4
      default: throw new Error(`f_7f9720: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
