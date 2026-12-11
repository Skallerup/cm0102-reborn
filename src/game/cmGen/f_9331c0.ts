// 0x9331c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t, 945a09=1, 945b00=2, 945bfe=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9331c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9331c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9331c0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 9331c0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 9331c6: push ebx
        R.push((R.esi >>> 0)); // 9331c7: push esi
        R.push((R.edi >>> 0)); // 9331c8: push edi
        R.push(0x416ec); // 9331c9: push 0x416ec
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 9331ce: call 0x944cf1
        R.edi = ((R.eax >>> 0)) | 0; // 9331d3: mov edi, eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 9331d5: xor esi, esi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9331d7: add esp, 4
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 9331da: cmp edi, esi
        if (!R.zf) { pc = 0x933249; continue; } // 9331dc: jne 0x933249
        pc = 0x9331de; continue;
      case 0x9331de:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 9331de: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 9331e2: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 9331e9: push eax
        R.push((R.ecx >>> 0)); // 9331ea: push ecx
        R.push((R.esi >>> 0)); // 9331eb: push esi
        R.push((R.esi >>> 0)); // 9331ec: push esi
        R.push(0xad6ab0); // 9331ed: push 0xad6ab0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9331f2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9331f7: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 9331fa: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 9331fe: lea eax, [esp + 0x10c]
        R.push(0x250); // 933205: push 0x250
        R.push((R.edx >>> 0)); // 93320a: push edx
        R.push((R.eax >>> 0)); // 93320b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 93320c: call 0x90d130
        R.push((R.eax >>> 0)); // 933211: push eax
        R.push(0x9870e8); // 933212: push 0x9870e8
        R.push(0xae24d0); // 933217: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 93321c: call 0x944c9f
        R.push((R.esi >>> 0)); // 933221: push esi
        R.push(0xae24d0); // 933222: push 0xae24d0
        R.push(0x9870e0); // 933227: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 93322c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 933231: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 933234: mov dword ptr [0xb67a34], esi
        R.eax = (0x14) | 0; // 93323a: mov eax, 0x14
        R.edi = (R.pop()) | 0; // 93323f: pop edi
        R.esi = (R.pop()) | 0; // 933240: pop esi
        R.ebx = (R.pop()) | 0; // 933241: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 933242: add esp, 0x200
        return R.ret(0); // 933248: ret 
      case 0x933249:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 933249: mov ecx, dword ptr [esp + 0x210]
        R.push(0x98f928); // 933250: push 0x98f928
        R.push((R.ecx >>> 0)); // 933255: push ecx
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 933256: call 0x945b00
        R.ebx = ((R.eax >>> 0)) | 0; // 93325b: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93325d: add esp, 8
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 933260: cmp ebx, esi
        if (!R.zf) { pc = 0x93327c; continue; } // 933262: jne 0x93327c
        pc = 0x933264; continue;
      case 0x933264:
        R.push((R.edi >>> 0)); // 933264: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 933265: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93326a: add esp, 4
        R.eax = (0x14) | 0; // 93326d: mov eax, 0x14
        R.edi = (R.pop()) | 0; // 933272: pop edi
        R.esi = (R.pop()) | 0; // 933273: pop esi
        R.ebx = (R.pop()) | 0; // 933274: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 933275: add esp, 0x200
        return R.ret(0); // 93327b: ret 
      case 0x93327c:
        R.push((R.ebx >>> 0)); // 93327c: push ebx
        R.push(0x1); // 93327d: push 1
        R.push(0xc); // 93327f: push 0xc
        R.push((R.edi >>> 0)); // 933281: push edi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 933282: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 933287: add esp, 0x10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93328a: test eax, eax
        if (R.zf) { pc = 0x9332d1; continue; } // 93328c: je 0x9332d1
        pc = 0x93328e; continue;
      case 0x93328e:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0x1, 32); // 93328e: cmp dword ptr [edi], 1
        if (!R.zf) { pc = 0x93329e; continue; } // 933291: jne 0x93329e
        pc = 0x933293; continue;
      case 0x933293:
        R.m.w32(((R.edi) | 0) >>> 0, 0x3); // 933293: mov dword ptr [edi], 3
        R.esi = (0x1) | 0; // 933299: mov esi, 1
        pc = 0x93329e; continue;
      case 0x93329e:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0x2, 32); // 93329e: cmp dword ptr [edi], 2
        if (!R.zf) { pc = 0x9332ae; continue; } // 9332a1: jne 0x9332ae
        pc = 0x9332a3; continue;
      case 0x9332a3:
        R.m.w32(((R.edi) | 0) >>> 0, 0x4); // 9332a3: mov dword ptr [edi], 4
        R.esi = (0x1) | 0; // 9332a9: mov esi, 1
        pc = 0x9332ae; continue;
      case 0x9332ae:
        R.esi = (R.neg((R.esi >>> 0), 32)) | 0; // 9332ae: neg esi
        R.esi = (R.sub((R.esi >>> 0), (R.esi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 9332b0: sbb esi, esi
        R.push((R.ebx >>> 0)); // 9332b2: push ebx
        R.esi = (R.logic((R.esi >>> 0) & 0xfffffd12, 32)) | 0; // 9332b3: and esi, 0xfffffd12
        R.edx = (((R.edi + 0xc) | 0)) | 0; // 9332b9: lea edx, [edi + 0xc]
        R.esi = (R.add((R.esi >>> 0), 0x3e8, 32)) | 0; // 9332bc: add esi, 0x3e8
        R.push((R.esi >>> 0)); // 9332c2: push esi
        R.push(0x10c); // 9332c3: push 0x10c
        R.push((R.edx >>> 0)); // 9332c8: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 9332c9: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 9332ce: add esp, 0x10
        pc = 0x9332d1; continue;
      case 0x9332d1:
        R.push((R.ebx >>> 0)); // 9332d1: push ebx
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 9332d2: call 0x945a09
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 9332d7: mov eax, dword ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9332d9: add esp, 4
        R.sub((R.eax >>> 0), 0x3, 32); // 9332dc: cmp eax, 3
        if (R.zf) { pc = 0x9332fe; continue; } // 9332df: je 0x9332fe
        pc = 0x9332e1; continue;
      case 0x9332e1:
        R.sub((R.eax >>> 0), 0x4, 32); // 9332e1: cmp eax, 4
        if (R.zf) { pc = 0x9332fe; continue; } // 9332e4: je 0x9332fe
        pc = 0x9332e6; continue;
      case 0x9332e6:
        R.push((R.edi >>> 0)); // 9332e6: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 9332e7: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9332ec: add esp, 4
        R.eax = (0x14) | 0; // 9332ef: mov eax, 0x14
        R.edi = (R.pop()) | 0; // 9332f4: pop edi
        R.esi = (R.pop()) | 0; // 9332f5: pop esi
        R.ebx = (R.pop()) | 0; // 9332f6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 9332f7: add esp, 0x200
        return R.ret(0); // 9332fd: ret 
      case 0x9332fe:
        R.esi = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 9332fe: mov esi, dword ptr [edi + 4]
        R.push((R.edi >>> 0)); // 933301: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 933302: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 933307: add esp, 4
        R.eax = ((R.esi >>> 0)) | 0; // 93330a: mov eax, esi
        R.edi = (R.pop()) | 0; // 93330c: pop edi
        R.esi = (R.pop()) | 0; // 93330d: pop esi
        R.ebx = (R.pop()) | 0; // 93330e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 93330f: add esp, 0x200
        return R.ret(0); // 933315: ret 
      default: throw new Error(`f_9331c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
