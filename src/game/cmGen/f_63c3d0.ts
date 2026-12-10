// 0x63c3d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 66f4e0=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_63c3d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x63c3d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x63c3d0:
        R.push((R.ebx >>> 0)); // 63c3d0: push ebx
        R.push((R.esi >>> 0)); // 63c3d1: push esi
        R.push((R.edi >>> 0)); // 63c3d2: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 63c3d3: mov edi, dword ptr [esp + 0x10]
        R.ebx = ((R.ecx >>> 0)) | 0; // 63c3d7: mov ebx, ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 63c3d9: mov ecx, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 63c3df: mov eax, dword ptr [edi]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 63c3e1: shl eax, 4
        R.edx = (R.m.u32(((R.ecx + 0x91c) | 0) >>> 0)) | 0; // 63c3e4: mov edx, dword ptr [ecx + 0x91c]
        R.sub(R.m.u8(((R.eax + R.edx) | 0) >>> 0), 0x5, 8); // 63c3ea: cmp byte ptr [eax + edx], 5
        if (R.cL) { pc = 0x63c425; continue; } // 63c3ee: jl 0x63c425
        pc = 0x63c3f0; continue;
      case 0x63c3f0:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 63c3f0: mov ecx, dword ptr [esp + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 63c3f4: test ecx, ecx
        if (R.zf) { pc = 0x63c410; continue; } // 63c3f6: je 0x63c410
        pc = 0x63c3f8; continue;
      case 0x63c3f8:
        R.eax = (((R.m.u8(((R.edi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 63c3f8: movsx eax, byte ptr [edi + 0x52]
        R.edi = (R.add((R.edi >>> 0), 0x38, 32)) | 0; // 63c3fc: add edi, 0x38
        R.push((R.edi >>> 0)); // 63c3ff: push edi
        R.push((R.eax >>> 0)); // 63c400: push eax
        R.push((R.eax >>> 0)); // 63c401: push eax
        R.push(0x9c4534); // 63c402: push 0x9c4534
        R.push((R.ecx >>> 0)); // 63c407: push ecx
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 63c408: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 63c40d: add esp, 0x14
        pc = 0x63c410; continue;
      case 0x63c410:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 63c410: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63c414: test eax, eax
        if (R.zf) { pc = 0x63c41d; continue; } // 63c416: je 0x63c41d
        pc = 0x63c418; continue;
      case 0x63c418:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1e); // 63c418: mov word ptr [eax], 0x1e
        pc = 0x63c41d; continue;
      case 0x63c41d:
        R.edi = (R.pop()) | 0; // 63c41d: pop edi
        R.esi = (R.pop()) | 0; // 63c41e: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 63c41f: xor eax, eax
        R.ebx = (R.pop()) | 0; // 63c421: pop ebx
        return R.ret(4); // 63c422: ret 0x10
      case 0x63c425:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 63c425: mov esi, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 63c429: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 63c42f: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 63c430: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63c435: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 63c437: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x63c4cd; continue; } // 63c43c: je 0x63c4cd
        pc = 0x63c442; continue;
      case 0x63c442:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 63c442: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 63c445: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 63c44b: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 63c44d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 63c450: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 63c453: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 63c455: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63c458: test eax, eax
        if (R.zf) { pc = 0x63c4cd; continue; } // 63c45a: je 0x63c4cd
        pc = 0x63c45c; continue;
      case 0x63c45c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 63c45c: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 63c462: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 63c463: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63c468: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 63c46a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x63c489; continue; } // 63c46f: je 0x63c489
        pc = 0x63c471; continue;
      case 0x63c471:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 63c471: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 63c474: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 63c47a: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 63c47d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 63c480: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 63c482: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 63c484: lea eax, [edx + ecx*4]
        pc = 0x63c48b; continue; // 63c487: jmp 0x63c48b
      case 0x63c489:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 63c489: xor eax, eax
        pc = 0x63c48b; continue;
      case 0x63c48b:
        R.ecx = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 63c48b: mov ecx, dword ptr [edi + 0x57]
        R.edx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 63c48e: mov edx, dword ptr [eax + 0x57]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 63c491: cmp ecx, edx
        if (!R.zf) { pc = 0x63c4cd; continue; } // 63c493: jne 0x63c4cd
        pc = 0x63c495; continue;
      case 0x63c495:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 63c495: mov edx, dword ptr [esp + 0x18]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 63c499: test edx, edx
        if (R.zf) { pc = 0x63c4b8; continue; } // 63c49b: je 0x63c4b8
        pc = 0x63c49d; continue;
      case 0x63c49d:
        R.eax = (R.m.u32(((R.ebx + 0xa) | 0) >>> 0)) | 0; // 63c49d: mov eax, dword ptr [ebx + 0xa]
        R.ecx = (((R.m.u8(((R.eax + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 63c4a0: movsx ecx, byte ptr [eax + 0x37]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 63c4a4: add eax, 4
        R.push((R.eax >>> 0)); // 63c4a7: push eax
        R.push((R.ecx >>> 0)); // 63c4a8: push ecx
        R.push((R.ecx >>> 0)); // 63c4a9: push ecx
        R.push(0x9ea168); // 63c4aa: push 0x9ea168
        R.push((R.edx >>> 0)); // 63c4af: push edx
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 63c4b0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 63c4b5: add esp, 0x14
        pc = 0x63c4b8; continue;
      case 0x63c4b8:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 63c4b8: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63c4bc: test eax, eax
        if (R.zf) { pc = 0x63c4c5; continue; } // 63c4be: je 0x63c4c5
        pc = 0x63c4c0; continue;
      case 0x63c4c0:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1d); // 63c4c0: mov word ptr [eax], 0x1d
        pc = 0x63c4c5; continue;
      case 0x63c4c5:
        R.edi = (R.pop()) | 0; // 63c4c5: pop edi
        R.esi = (R.pop()) | 0; // 63c4c6: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 63c4c7: xor eax, eax
        R.ebx = (R.pop()) | 0; // 63c4c9: pop ebx
        return R.ret(4); // 63c4ca: ret 0x10
      case 0x63c4cd:
        R.edi = (R.pop()) | 0; // 63c4cd: pop edi
        R.esi = (R.pop()) | 0; // 63c4ce: pop esi
        R.eax = (0x1) | 0; // 63c4cf: mov eax, 1
        R.ebx = (R.pop()) | 0; // 63c4d4: pop ebx
        return R.ret(4); // 63c4d5: ret 0x10
      default: throw new Error(`f_63c3d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
