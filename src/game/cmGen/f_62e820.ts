// 0x62e820 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53b900=1, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62e820(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62e820;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x62e820:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 62e820: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 62e826: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x214) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62e827: mov bl, byte ptr [esp + 0x214]
        R.push((R.esi >>> 0)); // 62e82e: push esi
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 62e82f: cmp bl, 4
        R.push((R.edi >>> 0)); // 62e832: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 62e833: mov esi, ecx
        if (R.zf) { pc = 0x62e9c8; continue; } // 62e835: je 0x62e9c8
        pc = 0x62e83b; continue;
      case 0x62e83b:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 62e83b: cmp bl, 3
        if (!R.zf) { pc = 0x62e854; continue; } // 62e83e: jne 0x62e854
        pc = 0x62e840; continue;
      case 0x62e840:
        R.push(0xf); // 62e840: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62e842: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62e847: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e84a: test eax, eax
        if (!R.zf) { pc = 0x62e9c8; continue; } // 62e84c: jne 0x62e9c8
        pc = 0x62e852; continue;
      case 0x62e852:
        pc = 0x62e866; continue; // 62e852: jmp 0x62e866
      case 0x62e854:
        R.push(0x4); // 62e854: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62e856: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62e85b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e85e: test eax, eax
        if (R.zf) { pc = 0x62e9c8; continue; } // 62e860: je 0x62e9c8
        pc = 0x62e866; continue;
      case 0x62e866:
        R.edi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 62e866: mov edi, dword ptr [esp + 0x220]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 62e86d: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 62e873: add ecx, edi
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 62e875: lea eax, [edi + edi*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 62e878: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 62e87b: add eax, edi
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 62e87d: lea edx, [ecx + eax*4]
        R.push((R.edx >>> 0)); // 62e880: push edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 62e881: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62e886: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e889: test eax, eax
        if (!R.zf) { pc = 0x62e9c8; continue; } // 62e88b: jne 0x62e9c8
        pc = 0x62e891; continue;
      case 0x62e891:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 62e891: mov eax, dword ptr [esi + 0x20]
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 62e894: mov ecx, dword ptr [esi + 0x24]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 62e897: cmp ecx, eax
        if (R.cL) { pc = 0x62e945; continue; } // 62e899: jl 0x62e945
        pc = 0x62e89f; continue;
      case 0x62e89f:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 62e89f: mov ecx, dword ptr [esi + 0x1c]
        R.eax = (R.add((R.eax >>> 0), 0x1e, 32)) | 0; // 62e8a2: add eax, 0x1e
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62e8a5: test ecx, ecx
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 62e8a7: mov dword ptr [esi + 0x20], eax
        if (R.zf) { pc = 0x62e8bf; continue; } // 62e8aa: je 0x62e8bf
        pc = 0x62e8ac; continue;
      case 0x62e8ac:
        R.edx = ((R.eax >>> 0)) | 0; // 62e8ac: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 62e8ae: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62e8b1: add edx, eax
        R.push((R.edx >>> 0)); // 62e8b3: push edx
        R.push((R.ecx >>> 0)); // 62e8b4: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 62e8b5: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 62e8ba: add esp, 8
        pc = 0x62e8cf; continue; // 62e8bd: jmp 0x62e8cf
      case 0x62e8bf:
        R.ecx = ((R.eax >>> 0)) | 0; // 62e8bf: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 62e8c1: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62e8c4: add ecx, eax
        R.push((R.ecx >>> 0)); // 62e8c6: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 62e8c7: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62e8cc: add esp, 4
        pc = 0x62e8cf; continue;
      case 0x62e8cf:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e8cf: test eax, eax
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 62e8d1: mov dword ptr [esi + 0x1c], eax
        if (!R.zf) { pc = 0x62e945; continue; } // 62e8d4: jne 0x62e945
        pc = 0x62e8d6; continue;
      case 0x62e8d6:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 62e8d6: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 62e8da: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 62e8e1: push edx
        R.push((R.eax >>> 0)); // 62e8e2: push eax
        R.push(0x0); // 62e8e3: push 0
        R.push(0x0); // 62e8e5: push 0
        R.push(0x9e7f28); // 62e8e7: push 0x9e7f28
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 62e8ec: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 62e8f1: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 62e8f4: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 62e8f8: lea edx, [esp + 0x114]
        R.push(0xd01); // 62e8ff: push 0xd01
        R.push((R.ecx >>> 0)); // 62e904: push ecx
        R.push((R.edx >>> 0)); // 62e905: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 62e906: call 0x90d130
        R.push((R.eax >>> 0)); // 62e90b: push eax
        R.push(0x9870e8); // 62e90c: push 0x9870e8
        R.push(0xae24d0); // 62e911: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 62e916: call 0x944c9f
        R.push(0x0); // 62e91b: push 0
        R.push(0xae24d0); // 62e91d: push 0xae24d0
        R.push(0x9870e0); // 62e922: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 62e927: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 62e92c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 62e92f: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 62e939: pop edi
        R.esi = (R.pop()) | 0; // 62e93a: pop esi
        R.ebx = (R.pop()) | 0; // 62e93b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 62e93c: add esp, 0x208
        return R.ret(4); // 62e942: ret 0x10
      case 0x62e945:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 62e945: mov eax, dword ptr [esp + 0x218]
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 62e94c: mov edx, dword ptr [esi + 0x1c]
        R.push((R.eax >>> 0)); // 62e94f: push eax
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 62e950: mov eax, dword ptr [esi + 0x24]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 62e953: lea ecx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 62e957: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 62e958: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 62e95a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62e95d: add ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 62e95f: add ecx, edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 62e961: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 62e966: mov eax, dword ptr [esi + 0x24]
        R.edx = ((R.eax >>> 0)) | 0; // 62e969: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 62e96b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62e96e: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 62e970: mov eax, dword ptr [esi + 0x1c]
        R.m.w8(((R.edx + R.eax + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 62e973: mov byte ptr [edx + eax + 8], bl
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 62e977: mov eax, dword ptr [esi + 0x24]
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 62e97a: mov edx, dword ptr [esi + 0x1c]
        R.ecx = ((R.eax >>> 0)) | 0; // 62e97d: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 62e97f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62e982: add ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 62e984: mov eax, dword ptr [esp + 0x224]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e98b: test eax, eax
        R.m.w32(((R.ecx + R.edx + 0x9) | 0) >>> 0, (R.edi >>> 0)); // 62e98d: mov dword ptr [ecx + edx + 9], edi
        if (R.zf) { pc = 0x62e997; continue; } // 62e991: je 0x62e997
        pc = 0x62e993; continue;
      case 0x62e993:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 62e993: mov ecx, dword ptr [eax]
        pc = 0x62e99a; continue; // 62e995: jmp 0x62e99a
      case 0x62e997:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 62e997: or ecx, 0xffffffff
        pc = 0x62e99a; continue;
      case 0x62e99a:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 62e99a: mov eax, dword ptr [esi + 0x24]
        R.push(0x778e90); // 62e99d: push 0x778e90
        R.edx = ((R.eax >>> 0)) | 0; // 62e9a2: mov edx, eax
        R.push(0x11); // 62e9a4: push 0x11
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 62e9a6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62e9a9: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 62e9ab: mov eax, dword ptr [esi + 0x1c]
        R.m.w32(((R.edx + R.eax + 0xd) | 0) >>> 0, (R.ecx >>> 0)); // 62e9ae: mov dword ptr [edx + eax + 0xd], ecx
        R.edx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 62e9b2: mov edx, dword ptr [esi + 0x24]
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 62e9b5: mov ecx, dword ptr [esi + 0x1c]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 62e9b8: inc edx
        R.eax = ((R.edx >>> 0)) | 0; // 62e9b9: mov eax, edx
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 62e9bb: mov dword ptr [esi + 0x24], edx
        R.push((R.eax >>> 0)); // 62e9be: push eax
        R.push((R.ecx >>> 0)); // 62e9bf: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 62e9c0: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 62e9c5: add esp, 0x10
        pc = 0x62e9c8; continue;
      case 0x62e9c8:
        R.edi = (R.pop()) | 0; // 62e9c8: pop edi
        R.esi = (R.pop()) | 0; // 62e9c9: pop esi
        R.ebx = (R.pop()) | 0; // 62e9ca: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 62e9cb: add esp, 0x208
        return R.ret(4); // 62e9d1: ret 0x10
      default: throw new Error(`f_62e820: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
