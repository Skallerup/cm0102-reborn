// 0x5455a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 544fc0=0t, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5455a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5455a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5455a0:
        R.push(0xffffffff); // 5455a0: push -1
        R.push(0x95799b); // 5455a2: push 0x95799b
        R.eax = (0) | 0; // 5455a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5455ad: push eax
        /* fs */ // 5455ae: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 5455b5: push ecx
        R.eax = (R.m.u32(((0x9b5984) | 0) >>> 0)) | 0; // 5455b6: mov eax, dword ptr [0x9b5984]
        R.push((R.edi >>> 0)); // 5455bb: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5455bc: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5455be: cmp eax, edi
        if (R.zf) { pc = 0x54567f; continue; } // 5455c0: je 0x54567f
        pc = 0x5455c6; continue;
      case 0x5455c6:
        R.sub((R.eax >>> 0), 0x1, 32); // 5455c6: cmp eax, 1
        if (R.zf) { pc = 0x54567f; continue; } // 5455c9: je 0x54567f
        pc = 0x5455cf; continue;
      case 0x5455cf:
        R.ecx = (R.m.u32(((0xae2408) | 0) >>> 0)) | 0; // 5455cf: mov ecx, dword ptr [0xae2408]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 5455d5: cmp ecx, edi
        if (!R.zf) { pc = 0x545622; continue; } // 5455d7: jne 0x545622
        pc = 0x5455d9; continue;
      case 0x5455d9:
        R.push((R.esi >>> 0)); // 5455d9: push esi
        R.push(0x40); // 5455da: push 0x40
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5455dc: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 5455e1: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5455e3: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 5455e6: mov dword ptr [esp + 8], esi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5455ea: cmp esi, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 5455ec: mov dword ptr [esp + 0x14], edi
        if (R.zf) { pc = 0x545615; continue; } // 5455f0: je 0x545615
        pc = 0x5455f2; continue;
      case 0x5455f2:
        R.ecx = ((R.esi >>> 0)) | 0; // 5455f2: mov ecx, esi
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 5455f4: mov dword ptr [esi + 0x20], edi
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 5455f7: mov dword ptr [esi + 0x24], edi
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 5455fa: mov dword ptr [esi + 0x28], edi
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 5455fd: mov dword ptr [esi + 0x2c], edi
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 545600: mov dword ptr [esi + 0x30], edi
        R.m.w32(((R.esi + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 545603: mov dword ptr [esi + 0x34], edi
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 545606: mov dword ptr [esi + 0x38], edi
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 545609: mov dword ptr [esi + 0x3c], edi
        R.call(0x544fc0, { n: 0, thisEcx: true, calleeClean: false }); // 54560c: call 0x544fc0
        R.ecx = ((R.esi >>> 0)) | 0; // 545611: mov ecx, esi
        pc = 0x545617; continue; // 545613: jmp 0x545617
      case 0x545615:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 545615: xor ecx, ecx
        pc = 0x545617; continue;
      case 0x545617:
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 545617: cmp ecx, edi
        R.m.w32(((0xae2408) | 0) >>> 0, (R.ecx >>> 0)); // 545619: mov dword ptr [0xae2408], ecx
        R.esi = (R.pop()) | 0; // 54561f: pop esi
        if (R.zf) { pc = 0x54566d; continue; } // 545620: je 0x54566d
        pc = 0x545622; continue;
      case 0x545622:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 545622: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 545626: mov edx, dword ptr [ecx + 0x14]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 545629: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 54562b: cmp eax, edx
        if (R.cL) { pc = 0x54564f; continue; } // 54562d: jl 0x54564f
        pc = 0x54562f; continue;
      case 0x54562f:
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 54562f: sub eax, edx
        R.edi = (R.pop()) | 0; // 545631: pop edi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 545632: lea edx, [eax + eax*4]
        R.edx = (((R.eax + R.edx * 8) | 0)) | 0; // 545635: lea edx, [eax + edx*8]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 545638: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.ecx + 0x28) | 0) >>> 0)) | 0; // 54563b: mov edx, dword ptr [ecx + 0x28]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 54563e: add eax, edx
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 545640: mov ecx, dword ptr [esp + 4]
        /* fs */ // 545644: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 54564b: add esp, 0x10
        return R.ret(0); // 54564e: ret 
      case 0x54564f:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 54564f: lea edx, [eax + eax*4]
        R.edi = (R.pop()) | 0; // 545652: pop edi
        R.edx = (((R.eax + R.edx * 8) | 0)) | 0; // 545653: lea edx, [eax + edx*8]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 545656: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 545659: mov edx, dword ptr [ecx + 0x38]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 54565c: add eax, edx
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 54565e: mov ecx, dword ptr [esp + 4]
        /* fs */ // 545662: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 545669: add esp, 0x10
        return R.ret(0); // 54566c: ret 
      case 0x54566d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54566d: xor eax, eax
        R.edi = (R.pop()) | 0; // 54566f: pop edi
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 545670: mov ecx, dword ptr [esp + 4]
        /* fs */ // 545674: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 54567b: add esp, 0x10
        return R.ret(0); // 54567e: ret 
      case 0x54567f:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 54567f: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 545683: mov ecx, dword ptr [esp + 8]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 545687: add eax, 4
        R.edi = (R.pop()) | 0; // 54568a: pop edi
        /* fs */ // 54568b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 545692: add esp, 0x10
        return R.ret(0); // 545695: ret 
      default: throw new Error(`f_5455a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
