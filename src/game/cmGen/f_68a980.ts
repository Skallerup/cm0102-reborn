// 0x68a980 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68a980(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68a980;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68a980:
        R.push((R.esi >>> 0)); // 68a980: push esi
        R.push((R.edi >>> 0)); // 68a981: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 68a982: mov edi, ecx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 68a984: xor esi, esi
        R.sub(R.m.u16(((R.edi + 0x3e) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 68a986: cmp word ptr [edi + 0x3e], si
        if (R.cLE) { pc = 0x68aa25; continue; } // 68a98a: jle 0x68aa25
        pc = 0x68a990; continue;
      case 0x68a990:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a990: mov cl, byte ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a994: mov dl, byte ptr [esp + 0xc]
        R.push((R.ebx >>> 0)); // 68a998: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a999: mov bl, byte ptr [esp + 0x14]
        R.push((R.ebp >>> 0)); // 68a99d: push ebp
        pc = 0x68a99e; continue;
      case 0x68a99e:
        R.sub(((R.ebx >>> 0) & 0xff), 0xfd, 8); // 68a99e: cmp bl, 0xfd
        if (R.zf) { pc = 0x68a9db; continue; } // 68a9a1: je 0x68a9db
        pc = 0x68a9a3; continue;
      case 0x68a9a3:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a9a3: movsx eax, si
        R.ebp = (((R.eax * 8) | 0)) | 0; // 68a9a6: lea ebp, [eax*8]
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 68a9ad: sub ebp, eax
        R.ebp = (((R.eax + R.ebp * 4) | 0)) | 0; // 68a9af: lea ebp, [eax + ebp*4]
        R.eax = (((R.eax + R.ebp * 2) | 0)) | 0; // 68a9b2: lea eax, [eax + ebp*2]
        R.ebp = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 68a9b5: mov ebp, dword ptr [edi + 0xb1]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 68a9bb: add eax, ebp
        R.sub(R.m.u8(((R.eax + 0x37) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 68a9bd: cmp byte ptr [eax + 0x37], bl
        if (R.zf) { pc = 0x68a9db; continue; } // 68a9c0: je 0x68a9db
        pc = 0x68a9c2; continue;
      case 0x68a9c2:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 68a9c2: mov ebp, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 68a9c6: mov eax, dword ptr [eax]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 68a9c8: test ebp, ebp
        if (R.zf) { pc = 0x68a9d3; continue; } // 68a9ca: je 0x68a9d3
        pc = 0x68a9cc; continue;
      case 0x68a9cc:
        R.sub(R.m.u8(((R.eax + 0x64) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 68a9cc: cmp byte ptr [eax + 0x64], dl
        if (R.cLE) { pc = 0x68a9db; continue; } // 68a9cf: jle 0x68a9db
        pc = 0x68a9d1; continue;
      case 0x68a9d1:
        pc = 0x68a9d8; continue; // 68a9d1: jmp 0x68a9d8
      case 0x68a9d3:
        R.sub(R.m.u8(((R.eax + 0x64) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 68a9d3: cmp byte ptr [eax + 0x64], dl
        if (!R.cL) { pc = 0x68a9db; continue; } // 68a9d6: jge 0x68a9db
        pc = 0x68a9d8; continue;
      case 0x68a9d8:
        R.m.w8(((R.eax + 0x64) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68a9d8: mov byte ptr [eax + 0x64], dl
        pc = 0x68a9db; continue;
      case 0x68a9db:
        R.sub(((R.ecx >>> 0) & 0xff), 0xfd, 8); // 68a9db: cmp cl, 0xfd
        if (R.zf) { pc = 0x68aa18; continue; } // 68a9de: je 0x68aa18
        pc = 0x68a9e0; continue;
      case 0x68a9e0:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a9e0: movsx eax, si
        R.ebp = (((R.eax * 8) | 0)) | 0; // 68a9e3: lea ebp, [eax*8]
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 68a9ea: sub ebp, eax
        R.ebp = (((R.eax + R.ebp * 4) | 0)) | 0; // 68a9ec: lea ebp, [eax + ebp*4]
        R.eax = (((R.eax + R.ebp * 2) | 0)) | 0; // 68a9ef: lea eax, [eax + ebp*2]
        R.ebp = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 68a9f2: mov ebp, dword ptr [edi + 0xb1]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 68a9f8: add eax, ebp
        R.sub(R.m.u8(((R.eax + 0x37) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 68a9fa: cmp byte ptr [eax + 0x37], cl
        if (!R.zf) { pc = 0x68aa18; continue; } // 68a9fd: jne 0x68aa18
        pc = 0x68a9ff; continue;
      case 0x68a9ff:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 68a9ff: mov ebp, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 68aa03: mov eax, dword ptr [eax]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 68aa05: test ebp, ebp
        if (R.zf) { pc = 0x68aa10; continue; } // 68aa07: je 0x68aa10
        pc = 0x68aa09; continue;
      case 0x68aa09:
        R.sub(R.m.u8(((R.eax + 0x64) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 68aa09: cmp byte ptr [eax + 0x64], dl
        if (R.cLE) { pc = 0x68aa18; continue; } // 68aa0c: jle 0x68aa18
        pc = 0x68aa0e; continue;
      case 0x68aa0e:
        pc = 0x68aa15; continue; // 68aa0e: jmp 0x68aa15
      case 0x68aa10:
        R.sub(R.m.u8(((R.eax + 0x64) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 68aa10: cmp byte ptr [eax + 0x64], dl
        if (!R.cL) { pc = 0x68aa18; continue; } // 68aa13: jge 0x68aa18
        pc = 0x68aa15; continue;
      case 0x68aa15:
        R.m.w8(((R.eax + 0x64) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68aa15: mov byte ptr [eax + 0x64], dl
        pc = 0x68aa18; continue;
      case 0x68aa18:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 68aa18: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.edi + 0x3e) | 0) >>> 0), 16); // 68aa19: cmp si, word ptr [edi + 0x3e]
        if (R.cL) { pc = 0x68a99e; continue; } // 68aa1d: jl 0x68a99e
        pc = 0x68aa23; continue;
      case 0x68aa23:
        R.ebp = (R.pop()) | 0; // 68aa23: pop ebp
        R.ebx = (R.pop()) | 0; // 68aa24: pop ebx
        pc = 0x68aa25; continue;
      case 0x68aa25:
        R.edi = (R.pop()) | 0; // 68aa25: pop edi
        R.esi = (R.pop()) | 0; // 68aa26: pop esi
        return R.ret(4); // 68aa27: ret 0x10
      default: throw new Error(`f_68a980: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
