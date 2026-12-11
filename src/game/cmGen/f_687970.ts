// 0x687970 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_687970(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x687970;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x687970:
        R.push((R.ecx >>> 0)); // 687970: push ecx
        R.push((R.ebx >>> 0)); // 687971: push ebx
        R.push((R.ebp >>> 0)); // 687972: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 687973: mov ebp, dword ptr [esp + 0x10]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 687977: xor ebx, ebx
        R.push((R.esi >>> 0)); // 687979: push esi
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 68797a: cmp ebp, ebx
        R.esi = ((R.ecx >>> 0)) | 0; // 68797c: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 68797e: mov dword ptr [esp + 0xc], ebx
        if (!R.zf) { pc = 0x687992; continue; } // 687982: jne 0x687992
        pc = 0x687984; continue;
      case 0x687984:
        R.ebp = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 687984: mov ebp, dword ptr [esi + 0xb1]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x1); // 68798a: mov dword ptr [esp + 0xc], 1
        pc = 0x687992; continue;
      case 0x687992:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 687992: mov ax, word ptr [esi + 0x3e]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 687996: cmp ax, 1
        if (R.cL) { pc = 0x687a16; continue; } // 68799a: jl 0x687a16
        pc = 0x68799c; continue;
      case 0x68799c:
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 68799c: cmp ebp, ebx
        if (R.zf) { pc = 0x687a16; continue; } // 68799e: je 0x687a16
        pc = 0x6879a0; continue;
      case 0x6879a0:
        R.ecx = (R.m.u32(((R.ebp + 0x5) | 0) >>> 0)) | 0; // 6879a0: mov ecx, dword ptr [ebp + 5]
        R.push((R.edi >>> 0)); // 6879a3: push edi
        R.edi = (((R.ebp + 0x5) | 0)) | 0; // 6879a4: lea edi, [ebp + 5]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 6879a7: cmp ecx, ebx
        if (R.zf) { pc = 0x6879cb; continue; } // 6879a9: je 0x6879cb
        pc = 0x6879ab; continue;
      case 0x6879ab:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 6879ab: cmp ax, bx
        if (R.cLE) { pc = 0x6879cb; continue; } // 6879ae: jle 0x6879cb
        pc = 0x6879b0; continue;
      case 0x6879b0:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6879b0: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6879b2: test eax, eax
        if (R.zf) { pc = 0x6879bf; continue; } // 6879b4: je 0x6879bf
        pc = 0x6879b6; continue;
      case 0x6879b6:
        R.push((R.eax >>> 0)); // 6879b6: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 6879b7: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6879bc: add esp, 4
        pc = 0x6879bf; continue;
      case 0x6879bf:
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6879bf: movsx eax, word ptr [esi + 0x3e]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6879c3: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x3b, 32)) | 0; // 6879c4: add edi, 0x3b
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6879c7: cmp ebx, eax
        if (R.cL) { pc = 0x6879b0; continue; } // 6879c9: jl 0x6879b0
        pc = 0x6879cb; continue;
      case 0x6879cb:
        R.eax = (R.m.u32(((R.ebp + 0x9) | 0) >>> 0)) | 0; // 6879cb: mov eax, dword ptr [ebp + 9]
        R.edi = (((R.ebp + 0x9) | 0)) | 0; // 6879ce: lea edi, [ebp + 9]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6879d1: test eax, eax
        if (R.zf) { pc = 0x6879f8; continue; } // 6879d3: je 0x6879f8
        pc = 0x6879d5; continue;
      case 0x6879d5:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6879d5: xor ebx, ebx
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 6879d7: cmp word ptr [esi + 0x3e], bx
        if (R.cLE) { pc = 0x6879f8; continue; } // 6879db: jle 0x6879f8
        pc = 0x6879dd; continue;
      case 0x6879dd:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6879dd: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6879df: test eax, eax
        if (R.zf) { pc = 0x6879ec; continue; } // 6879e1: je 0x6879ec
        pc = 0x6879e3; continue;
      case 0x6879e3:
        R.push((R.eax >>> 0)); // 6879e3: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 6879e4: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6879e9: add esp, 4
        pc = 0x6879ec; continue;
      case 0x6879ec:
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6879ec: movsx ecx, word ptr [esi + 0x3e]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6879f0: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x3b, 32)) | 0; // 6879f1: add edi, 0x3b
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 6879f4: cmp ebx, ecx
        if (R.cL) { pc = 0x6879dd; continue; } // 6879f6: jl 0x6879dd
        pc = 0x6879f8; continue;
      case 0x6879f8:
        R.push((R.ebp >>> 0)); // 6879f8: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 6879f9: call 0x9452ca
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6879fe: mov ecx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 687a02: add esp, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 687a05: xor eax, eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 687a07: cmp ecx, eax
        R.edi = (R.pop()) | 0; // 687a09: pop edi
        if (R.zf) { pc = 0x687a16; continue; } // 687a0a: je 0x687a16
        pc = 0x687a0c; continue;
      case 0x687a0c:
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 687a0c: mov word ptr [esi + 0x3e], ax
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 687a10: mov dword ptr [esi + 0xb1], eax
        pc = 0x687a16; continue;
      case 0x687a16:
        R.esi = (R.pop()) | 0; // 687a16: pop esi
        R.ebp = (R.pop()) | 0; // 687a17: pop ebp
        R.ebx = (R.pop()) | 0; // 687a18: pop ebx
        R.ecx = (R.pop()) | 0; // 687a19: pop ecx
        return R.ret(1); // 687a1a: ret 4
      default: throw new Error(`f_687970: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
