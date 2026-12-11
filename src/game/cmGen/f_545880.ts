// 0x545880 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 544fc0=0t, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_545880(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x545880;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x545880:
        R.push(0xffffffff); // 545880: push -1
        R.push(0x9579fb); // 545882: push 0x9579fb
        R.eax = (0) | 0; // 545887: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 54588d: push eax
        /* fs */ // 54588e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 545895: push ecx
        R.eax = (R.m.u32(((0x9b5984) | 0) >>> 0)) | 0; // 545896: mov eax, dword ptr [0x9b5984]
        R.push((R.edi >>> 0)); // 54589b: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 54589c: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 54589e: cmp eax, edi
        if (R.zf) { pc = 0x54596c; continue; } // 5458a0: je 0x54596c
        pc = 0x5458a6; continue;
      case 0x5458a6:
        R.sub((R.eax >>> 0), 0x1, 32); // 5458a6: cmp eax, 1
        if (R.zf) { pc = 0x54596c; continue; } // 5458a9: je 0x54596c
        pc = 0x5458af; continue;
      case 0x5458af:
        R.edx = (R.m.u32(((0xae2408) | 0) >>> 0)) | 0; // 5458af: mov edx, dword ptr [0xae2408]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 5458b5: cmp edx, edi
        if (!R.zf) { pc = 0x545902; continue; } // 5458b7: jne 0x545902
        pc = 0x5458b9; continue;
      case 0x5458b9:
        R.push((R.esi >>> 0)); // 5458b9: push esi
        R.push(0x40); // 5458ba: push 0x40
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5458bc: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 5458c1: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5458c3: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 5458c6: mov dword ptr [esp + 8], esi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5458ca: cmp esi, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 5458cc: mov dword ptr [esp + 0x14], edi
        if (R.zf) { pc = 0x5458f5; continue; } // 5458d0: je 0x5458f5
        pc = 0x5458d2; continue;
      case 0x5458d2:
        R.ecx = ((R.esi >>> 0)) | 0; // 5458d2: mov ecx, esi
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 5458d4: mov dword ptr [esi + 0x20], edi
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 5458d7: mov dword ptr [esi + 0x24], edi
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 5458da: mov dword ptr [esi + 0x28], edi
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 5458dd: mov dword ptr [esi + 0x2c], edi
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 5458e0: mov dword ptr [esi + 0x30], edi
        R.m.w32(((R.esi + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 5458e3: mov dword ptr [esi + 0x34], edi
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 5458e6: mov dword ptr [esi + 0x38], edi
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 5458e9: mov dword ptr [esi + 0x3c], edi
        R.call(0x544fc0, { n: 0, thisEcx: true, calleeClean: false }); // 5458ec: call 0x544fc0
        R.edx = ((R.esi >>> 0)) | 0; // 5458f1: mov edx, esi
        pc = 0x5458f7; continue; // 5458f3: jmp 0x5458f7
      case 0x5458f5:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5458f5: xor edx, edx
        pc = 0x5458f7; continue;
      case 0x5458f7:
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 5458f7: cmp edx, edi
        R.m.w32(((0xae2408) | 0) >>> 0, (R.edx >>> 0)); // 5458f9: mov dword ptr [0xae2408], edx
        R.esi = (R.pop()) | 0; // 5458ff: pop esi
        if (R.zf) { pc = 0x54595a; continue; } // 545900: je 0x54595a
        pc = 0x545902; continue;
      case 0x545902:
        R.eax = (R.m.u32(((0xae23fc) | 0) >>> 0)) | 0; // 545902: mov eax, dword ptr [0xae23fc]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 545907: cmp eax, edi
        if (R.zf) { pc = 0x545931; continue; } // 545909: je 0x545931
        pc = 0x54590b; continue;
      case 0x54590b:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 54590b: mov ecx, dword ptr [esp + 0x18]
        R.edi = (R.pop()) | 0; // 54590f: pop edi
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 545910: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 545912: mov ecx, dword ptr [eax + ecx*4]
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 545915: lea eax, [ecx + ecx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 545918: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 54591b: sub eax, ecx
        R.ecx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 54591d: mov ecx, dword ptr [edx + 0x20]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 545920: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 545922: mov ecx, dword ptr [esp + 4]
        /* fs */ // 545926: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 54592d: add esp, 0x10
        return R.ret(0); // 545930: ret 
      case 0x545931:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 545931: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 545935: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 545937: mov eax, dword ptr [edx]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 545939: cmp ecx, eax
        if (!R.cL) { pc = 0x54595a; continue; } // 54593b: jge 0x54595a
        pc = 0x54593d; continue;
      case 0x54593d:
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 54593d: lea eax, [ecx + ecx*4]
        R.edi = (R.pop()) | 0; // 545940: pop edi
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 545941: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 545944: sub eax, ecx
        R.ecx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 545946: mov ecx, dword ptr [edx + 0x20]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 545949: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 54594b: mov ecx, dword ptr [esp + 4]
        /* fs */ // 54594f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 545956: add esp, 0x10
        return R.ret(0); // 545959: ret 
      case 0x54595a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54595a: xor eax, eax
        R.edi = (R.pop()) | 0; // 54595c: pop edi
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 54595d: mov ecx, dword ptr [esp + 4]
        /* fs */ // 545961: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 545968: add esp, 0x10
        return R.ret(0); // 54596b: ret 
      case 0x54596c:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 54596c: mov ecx, dword ptr [esp + 0x18]
        R.edi = (R.pop()) | 0; // 545970: pop edi
        R.eax = (((R.ecx + 0x4) | 0)) | 0; // 545971: lea eax, [ecx + 4]
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 545974: mov ecx, dword ptr [esp + 4]
        /* fs */ // 545978: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 54597f: add esp, 0x10
        return R.ret(0); // 545982: ret 
      default: throw new Error(`f_545880: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
