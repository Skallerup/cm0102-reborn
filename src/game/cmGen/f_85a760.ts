// 0x85a760 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf6d0=1tc, 53b620=1, 540a50=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85a760(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85a760;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x85a760:
        R.push((R.ebx >>> 0)); // 85a760: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 85a761: mov ebx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 85a765: push esi
        R.push((R.edi >>> 0)); // 85a766: push edi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 85a767: test ebx, ebx
        if (R.zf) { pc = 0x85a83c; continue; } // 85a769: je 0x85a83c
        pc = 0x85a76f; continue;
      case 0x85a76f:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 85a76f: mov edi, dword ptr [esp + 0x14]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 85a773: test edi, edi
        if (R.zf) { pc = 0x85a83c; continue; } // 85a775: je 0x85a83c
        pc = 0x85a77b; continue;
      case 0x85a77b:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 85a77b: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 85a77d: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 85a783: cmp eax, ecx
        if (R.cL) { pc = 0x85a793; continue; } // 85a785: jl 0x85a793
        pc = 0x85a787; continue;
      case 0x85a787:
        R.ecx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 85a787: mov ecx, dword ptr [ebx + 0x61]
        R.edi = (R.pop()) | 0; // 85a78a: pop edi
        R.esi = (R.pop()) | 0; // 85a78b: pop esi
        R.ebx = (R.pop()) | 0; // 85a78c: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a78d: mov al, byte ptr [ecx + 4]
        return R.ret(2); // 85a790: ret 8
      case 0x85a793:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 85a793: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 85a799: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 85a79a: call 0x4cf5a0
        R.esi = ((R.eax >>> 0)) | 0; // 85a79f: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 85a7a1: test esi, esi
        if (R.zf) { pc = 0x85a7f1; continue; } // 85a7a3: je 0x85a7f1
        pc = 0x85a7a5; continue;
      case 0x85a7a5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a7a5: mov dl, byte ptr [ebx + 0x3d]
        R.push((R.edx >>> 0)); // 85a7a8: push edx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 85a7a9: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85a7ae: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a7b1: test eax, eax
        if (R.zf) { pc = 0x85a7f1; continue; } // 85a7b3: je 0x85a7f1
        pc = 0x85a7b5; continue;
      case 0x85a7b5:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85a7b5: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 85a7b8: mov ecx, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 85a7ba: cmp eax, ecx
        if (R.zf) { pc = 0x85a7e8; continue; } // 85a7bc: je 0x85a7e8
        pc = 0x85a7be; continue;
      case 0x85a7be:
        R.push((R.ebp >>> 0)); // 85a7be: push ebp
        R.push(0x1); // 85a7bf: push 1
        R.push(0x0); // 85a7c1: push 0
        R.push((R.edi >>> 0)); // 85a7c3: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 85a7c4: call 0x540a50
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85a7c9: mov ecx, dword ptr [esi + 4]
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 85a7cc: mov ebp, dword ptr [0xae23b4]
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 85a7d2: add ebp, ecx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 85a7d4: add esp, 0xc
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 85a7d7: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 85a7da: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85a7dd: add edx, ecx
        R.ecx = (((R.ebp + R.edx * 4) | 0)) | 0; // 85a7df: lea ecx, [ebp + edx*4]
        R.ebp = (R.pop()) | 0; // 85a7e3: pop ebp
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 85a7e4: cmp ecx, eax
        if (!R.zf) { pc = 0x85a7f1; continue; } // 85a7e6: jne 0x85a7f1
        pc = 0x85a7e8; continue;
      case 0x85a7e8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a7e8: mov al, byte ptr [esi + 0x3a]
        R.edi = (R.pop()) | 0; // 85a7eb: pop edi
        R.esi = (R.pop()) | 0; // 85a7ec: pop esi
        R.ebx = (R.pop()) | 0; // 85a7ed: pop ebx
        return R.ret(2); // 85a7ee: ret 8
      case 0x85a7f1:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 85a7f1: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 85a7f7: push ebx
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 85a7f8: call 0x4cf6d0
        R.esi = ((R.eax >>> 0)) | 0; // 85a7fd: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 85a7ff: test esi, esi
        if (R.zf) { pc = 0x85a83c; continue; } // 85a801: je 0x85a83c
        pc = 0x85a803; continue;
      case 0x85a803:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85a803: mov edx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 85a806: mov eax, dword ptr [edi]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 85a808: cmp edx, eax
        if (R.zf) { pc = 0x85a833; continue; } // 85a80a: je 0x85a833
        pc = 0x85a80c; continue;
      case 0x85a80c:
        R.push(0x1); // 85a80c: push 1
        R.push(0x0); // 85a80e: push 0
        R.push((R.edi >>> 0)); // 85a810: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 85a811: call 0x540a50
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85a816: mov ecx, dword ptr [esi + 4]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 85a819: mov edi, dword ptr [0xae23b4]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 85a81f: add edi, ecx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 85a821: add esp, 0xc
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 85a824: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 85a827: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85a82a: add edx, ecx
        R.ecx = (((R.edi + R.edx * 4) | 0)) | 0; // 85a82c: lea ecx, [edi + edx*4]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 85a82f: cmp ecx, eax
        if (!R.zf) { pc = 0x85a83c; continue; } // 85a831: jne 0x85a83c
        pc = 0x85a833; continue;
      case 0x85a833:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a833: mov al, byte ptr [esi + 0x3a]
        R.edi = (R.pop()) | 0; // 85a836: pop edi
        R.esi = (R.pop()) | 0; // 85a837: pop esi
        R.ebx = (R.pop()) | 0; // 85a838: pop ebx
        return R.ret(2); // 85a839: ret 8
      case 0x85a83c:
        R.edi = (R.pop()) | 0; // 85a83c: pop edi
        R.esi = (R.pop()) | 0; // 85a83d: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85a83e: xor al, al
        R.ebx = (R.pop()) | 0; // 85a840: pop ebx
        return R.ret(2); // 85a841: ret 8
      default: throw new Error(`f_85a760: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
