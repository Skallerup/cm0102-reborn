// 0x941480 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9445d0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_941480(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x941480;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x941480:
        R.push((R.esi >>> 0)); // 941480: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 941481: mov esi, dword ptr [esp + 8]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 941485: test esi, esi
        if (R.zf) { pc = 0x941572; continue; } // 941487: je 0x941572
        pc = 0x94148d; continue;
      case 0x94148d:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 94148d: mov eax, dword ptr [esi + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 941490: test eax, eax
        if (R.zf) { pc = 0x9414b5; continue; } // 941492: je 0x9414b5
        pc = 0x941494; continue;
      case 0x941494:
        R.ecx = (R.m.u32(((R.esi + 0x2222) | 0) >>> 0)) | 0; // 941494: mov ecx, dword ptr [esi + 0x2222]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x64) | 0) >>> 0), 32); // 94149a: cmp eax, dword ptr [ecx + 0x64]
        if (!R.zf) { pc = 0x9414ab; continue; } // 94149d: jne 0x9414ab
        pc = 0x94149f; continue;
      case 0x94149f:
        R.m.w32(((R.ecx + 0x94) | 0) >>> 0, 0x1); // 94149f: mov dword ptr [ecx + 0x94], 1
        pc = 0x9414b5; continue; // 9414a9: jmp 0x9414b5
      case 0x9414ab:
        R.push((R.eax >>> 0)); // 9414ab: push eax
        R.push((R.ecx >>> 0)); // 9414ac: push ecx
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 9414ad: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 9414b2: add esp, 8
        pc = 0x9414b5; continue;
      case 0x9414b5:
        R.eax = (R.m.u32(((R.esi + 0x21f8) | 0) >>> 0)) | 0; // 9414b5: mov eax, dword ptr [esi + 0x21f8]
        R.push((R.edi >>> 0)); // 9414bb: push edi
        R.edi = (0x1) | 0; // 9414bc: mov edi, 1
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 9414c1: cmp eax, edi
        if (R.cL) { pc = 0x9414e9; continue; } // 9414c3: jl 0x9414e9
        pc = 0x9414c5; continue;
      case 0x9414c5:
        R.eax = (R.m.u32(((R.esi + 0x21f0) | 0) >>> 0)) | 0; // 9414c5: mov eax, dword ptr [esi + 0x21f0]
        R.edx = (R.m.u32(((R.esi + 0x2222) | 0) >>> 0)) | 0; // 9414cb: mov edx, dword ptr [esi + 0x2222]
        R.ecx = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 9414d1: mov ecx, dword ptr [eax + edi*4]
        R.push((R.ecx >>> 0)); // 9414d4: push ecx
        R.push((R.edx >>> 0)); // 9414d5: push edx
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 9414d6: call 0x9445d0
        R.eax = (R.m.u32(((R.esi + 0x21f8) | 0) >>> 0)) | 0; // 9414db: mov eax, dword ptr [esi + 0x21f8]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 9414e1: add esp, 8
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 9414e4: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 9414e5: cmp edi, eax
        if (R.cLE) { pc = 0x9414c5; continue; } // 9414e7: jle 0x9414c5
        pc = 0x9414e9; continue;
      case 0x9414e9:
        R.eax = (R.m.u32(((R.esi + 0x21f0) | 0) >>> 0)) | 0; // 9414e9: mov eax, dword ptr [esi + 0x21f0]
        R.ecx = (((R.esi + 0x2170) | 0)) | 0; // 9414ef: lea ecx, [esi + 0x2170]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 9414f5: cmp eax, ecx
        R.edi = (R.pop()) | 0; // 9414f7: pop edi
        if (R.zf) { pc = 0x94150a; continue; } // 9414f8: je 0x94150a
        pc = 0x9414fa; continue;
      case 0x9414fa:
        R.edx = (R.m.u32(((R.esi + 0x2222) | 0) >>> 0)) | 0; // 9414fa: mov edx, dword ptr [esi + 0x2222]
        R.push((R.eax >>> 0)); // 941500: push eax
        R.push((R.edx >>> 0)); // 941501: push edx
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 941502: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 941507: add esp, 8
        pc = 0x94150a; continue;
      case 0x94150a:
        R.eax = (R.m.u32(((R.esi + 0x15c) | 0) >>> 0)) | 0; // 94150a: mov eax, dword ptr [esi + 0x15c]
        R.ecx = (((R.esi + 0xd8) | 0)) | 0; // 941510: lea ecx, [esi + 0xd8]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 941516: cmp eax, ecx
        R.m.w32(((R.esi + 0x21f4) | 0) >>> 0, 0x0); // 941518: mov dword ptr [esi + 0x21f4], 0
        if (R.zf) { pc = 0x941534; continue; } // 941522: je 0x941534
        pc = 0x941524; continue;
      case 0x941524:
        R.edx = (R.m.u32(((R.esi + 0x2222) | 0) >>> 0)) | 0; // 941524: mov edx, dword ptr [esi + 0x2222]
        R.push((R.eax >>> 0)); // 94152a: push eax
        R.push((R.edx >>> 0)); // 94152b: push edx
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 94152c: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 941531: add esp, 8
        pc = 0x941534; continue;
      case 0x941534:
        R.eax = (R.m.u32(((R.esi + 0xcc) | 0) >>> 0)) | 0; // 941534: mov eax, dword ptr [esi + 0xcc]
        R.ecx = (((R.esi + 0x48) | 0)) | 0; // 94153a: lea ecx, [esi + 0x48]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 94153d: cmp eax, ecx
        if (R.zf) { pc = 0x941551; continue; } // 94153f: je 0x941551
        pc = 0x941541; continue;
      case 0x941541:
        R.edx = (R.m.u32(((R.esi + 0x2222) | 0) >>> 0)) | 0; // 941541: mov edx, dword ptr [esi + 0x2222]
        R.push((R.eax >>> 0)); // 941547: push eax
        R.push((R.edx >>> 0)); // 941548: push edx
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 941549: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 94154e: add esp, 8
        pc = 0x941551; continue;
      case 0x941551:
        R.eax = (R.m.u32(((R.esi + 0x2222) | 0) >>> 0)) | 0; // 941551: mov eax, dword ptr [esi + 0x2222]
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0x60) | 0) >>> 0), 32); // 941557: cmp esi, dword ptr [eax + 0x60]
        if (!R.zf) { pc = 0x941568; continue; } // 94155a: jne 0x941568
        pc = 0x94155c; continue;
      case 0x94155c:
        R.m.w32(((R.eax + 0x90) | 0) >>> 0, 0x1); // 94155c: mov dword ptr [eax + 0x90], 1
        R.esi = (R.pop()) | 0; // 941566: pop esi
        return R.ret(0); // 941567: ret 
      case 0x941568:
        R.push((R.esi >>> 0)); // 941568: push esi
        R.push((R.eax >>> 0)); // 941569: push eax
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 94156a: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 94156f: add esp, 8
        pc = 0x941572; continue;
      case 0x941572:
        R.esi = (R.pop()) | 0; // 941572: pop esi
        return R.ret(0); // 941573: ret 
      default: throw new Error(`f_941480: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
