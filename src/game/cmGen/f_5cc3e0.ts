// 0x5cc3e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5cc3e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5cc3e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5cc3e0:
        R.push((R.ecx >>> 0)); // 5cc3e0: push ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3506) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cc3e1: mov al, byte ptr [ecx + 0x3506]
        R.push((R.ebx >>> 0)); // 5cc3e7: push ebx
        R.push((R.ebp >>> 0)); // 5cc3e8: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5cc3e9: mov ebp, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cc3ed: xor bl, bl
        R.push((R.esi >>> 0)); // 5cc3ef: push esi
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5cc3f0: mov byte ptr [esp + 0xf], al
        R.push((R.edi >>> 0)); // 5cc3f4: push edi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5cc3f5: test al, al
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5cc3f7: mov eax, dword ptr [esp + 0x18]
        if (R.cLE) { pc = 0x5cc434; continue; } // 5cc3fb: jle 0x5cc434
        pc = 0x5cc3fd; continue;
      case 0x5cc3fd:
        R.esi = (R.m.u32(((R.ecx + 0x3502) | 0) >>> 0)) | 0; // 5cc3fd: mov esi, dword ptr [ecx + 0x3502]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 5cc403: or edi, 0xffffffff
        pc = 0x5cc406; continue;
      case 0x5cc406:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cc406: movsx ecx, bl
        R.edx = (R.m.u32(((R.esi + R.ecx * 8) | 0) >>> 0)) | 0; // 5cc409: mov edx, dword ptr [esi + ecx*8]
        R.ecx = (((R.esi + R.ecx * 8) | 0)) | 0; // 5cc40c: lea ecx, [esi + ecx*8]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5cc40f: cmp edx, eax
        if (!R.zf) { pc = 0x5cc421; continue; } // 5cc411: jne 0x5cc421
        pc = 0x5cc413; continue;
      case 0x5cc413:
        R.sub(R.m.u32(((R.ecx + 0x4) | 0) >>> 0), (R.ebp >>> 0), 32); // 5cc413: cmp dword ptr [ecx + 4], ebp
        if (R.zf) { pc = 0x5cc485; continue; } // 5cc416: je 0x5cc485
        pc = 0x5cc418; continue;
      case 0x5cc418:
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5cc418: cmp edx, eax
        if (!R.zf) { pc = 0x5cc421; continue; } // 5cc41a: jne 0x5cc421
        pc = 0x5cc41c; continue;
      case 0x5cc41c:
        R.sub(R.m.u32(((R.ecx + 0x4) | 0) >>> 0), (R.edi >>> 0), 32); // 5cc41c: cmp dword ptr [ecx + 4], edi
        if (R.zf) { pc = 0x5cc485; continue; } // 5cc41f: je 0x5cc485
        pc = 0x5cc421; continue;
      case 0x5cc421:
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 5cc421: cmp edx, edi
        if (!R.zf) { pc = 0x5cc42a; continue; } // 5cc423: jne 0x5cc42a
        pc = 0x5cc425; continue;
      case 0x5cc425:
        R.sub(R.m.u32(((R.ecx + 0x4) | 0) >>> 0), (R.ebp >>> 0), 32); // 5cc425: cmp dword ptr [ecx + 4], ebp
        if (R.zf) { pc = 0x5cc485; continue; } // 5cc428: je 0x5cc485
        pc = 0x5cc42a; continue;
      case 0x5cc42a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cc42a: mov cl, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5cc42e: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 5cc430: cmp bl, cl
        if (R.cL) { pc = 0x5cc406; continue; } // 5cc432: jl 0x5cc406
        pc = 0x5cc434; continue;
      case 0x5cc434:
        R.edi = (R.m.u32(((0x9cf224) | 0) >>> 0)) | 0; // 5cc434: mov edi, dword ptr [0x9cf224]
        R.esi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5cc43a: mov esi, dword ptr [0xae23a8]
        R.ebx = (R.m.u32(((0x9cf3f4) | 0) >>> 0)) | 0; // 5cc440: mov ebx, dword ptr [0x9cf3f4]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5cc446: cmp eax, edi
        if (R.zf) { pc = 0x5cc44e; continue; } // 5cc448: je 0x5cc44e
        pc = 0x5cc44a; continue;
      case 0x5cc44a:
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 5cc44a: cmp ebp, edi
        if (!R.zf) { pc = 0x5cc4af; continue; } // 5cc44c: jne 0x5cc4af
        pc = 0x5cc44e; continue;
      case 0x5cc44e:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cc44e: test edi, edi
        if (R.zf) { pc = 0x5cc454; continue; } // 5cc450: je 0x5cc454
        pc = 0x5cc452; continue;
      case 0x5cc452:
        R.eax = ((R.ebp >>> 0)) | 0; // 5cc452: mov eax, ebp
        pc = 0x5cc454; continue;
      case 0x5cc454:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5cc454: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5cc457: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5cc45a: add edx, eax
        R.ecx = (R.m.u32(((R.esi + R.edx * 2 + 0x71) | 0) >>> 0)) | 0; // 5cc45c: mov ecx, dword ptr [esi + edx*2 + 0x71]
        R.edx = (((R.esi + R.edx * 2) | 0)) | 0; // 5cc460: lea edx, [esi + edx*2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5cc463: test ecx, ecx
        if (R.zf) { pc = 0x5cc492; continue; } // 5cc465: je 0x5cc492
        pc = 0x5cc467; continue;
      case 0x5cc467:
        R.ebx = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5cc467: mov ebx, dword ptr [0x9cfa18]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.ebx >>> 0), 32); // 5cc46d: cmp dword ptr [ecx], ebx
        R.ebx = (R.m.u32(((0x9cf3f4) | 0) >>> 0)) | 0; // 5cc46f: mov ebx, dword ptr [0x9cf3f4]
        if (!R.zf) { pc = 0x5cc492; continue; } // 5cc475: jne 0x5cc492
        pc = 0x5cc477; continue;
      case 0x5cc477:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cc477: cmp eax, ebx
        if (R.zf) { pc = 0x5cc4af; continue; } // 5cc479: je 0x5cc4af
        pc = 0x5cc47b; continue;
      case 0x5cc47b:
        R.edi = (R.pop()) | 0; // 5cc47b: pop edi
        R.esi = (R.pop()) | 0; // 5cc47c: pop esi
        R.ebp = (R.pop()) | 0; // 5cc47d: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5cc47e: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5cc480: pop ebx
        R.ecx = (R.pop()) | 0; // 5cc481: pop ecx
        return R.ret(2); // 5cc482: ret 8
      case 0x5cc485:
        R.edi = (R.pop()) | 0; // 5cc485: pop edi
        R.esi = (R.pop()) | 0; // 5cc486: pop esi
        R.ebp = (R.pop()) | 0; // 5cc487: pop ebp
        R.eax = (0x1) | 0; // 5cc488: mov eax, 1
        R.ebx = (R.pop()) | 0; // 5cc48d: pop ebx
        R.ecx = (R.pop()) | 0; // 5cc48e: pop ecx
        return R.ret(2); // 5cc48f: ret 8
      case 0x5cc492:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cc492: cmp eax, ebx
        if (R.zf) { pc = 0x5cc4af; continue; } // 5cc494: je 0x5cc4af
        pc = 0x5cc496; continue;
      case 0x5cc496:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0x8e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cc496: mov dx, word ptr [edx + 0x8e]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 5cc49d: lea ecx, [edi + edi*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5cc4a0: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5cc4a3: add ecx, edi
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + R.ecx * 2 + 0x8e) | 0) >>> 0), 16); // 5cc4a5: cmp dx, word ptr [esi + ecx*2 + 0x8e]
        if (R.cL) { pc = 0x5cc4f9; continue; } // 5cc4ad: jl 0x5cc4f9
        pc = 0x5cc4af; continue;
      case 0x5cc4af:
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5cc4af: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5cc4b2: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5cc4b5: add ecx, eax
        R.ecx = (R.m.u32(((R.esi + R.ecx * 2 + 0x71) | 0) >>> 0)) | 0; // 5cc4b7: mov ecx, dword ptr [esi + ecx*2 + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5cc4bb: test ecx, ecx
        if (R.zf) { pc = 0x5cc4e0; continue; } // 5cc4bd: je 0x5cc4e0
        pc = 0x5cc4bf; continue;
      case 0x5cc4bf:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5cc4bf: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), R.m.u32(((0x9cfa18) | 0) >>> 0), 32); // 5cc4c1: cmp edx, dword ptr [0x9cfa18]
        if (!R.zf) { pc = 0x5cc4e0; continue; } // 5cc4c7: jne 0x5cc4e0
        pc = 0x5cc4c9; continue;
      case 0x5cc4c9:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5cc4c9: cmp eax, edi
        if (R.zf) { pc = 0x5cc4e0; continue; } // 5cc4cb: je 0x5cc4e0
        pc = 0x5cc4cd; continue;
      case 0x5cc4cd:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cc4cd: cmp eax, ebx
        if (R.zf) { pc = 0x5cc4e0; continue; } // 5cc4cf: je 0x5cc4e0
        pc = 0x5cc4d1; continue;
      case 0x5cc4d1:
        R.eax = (((R.ebp + R.ebp * 8) | 0)) | 0; // 5cc4d1: lea eax, [ebp + ebp*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 5cc4d5: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5cc4d8: add eax, ebp
        R.sub(R.m.u32(((R.esi + R.eax * 2 + 0x71) | 0) >>> 0), (R.ecx >>> 0), 32); // 5cc4da: cmp dword ptr [esi + eax*2 + 0x71], ecx
        if (!R.zf) { pc = 0x5cc4f9; continue; } // 5cc4de: jne 0x5cc4f9
        pc = 0x5cc4e0; continue;
      case 0x5cc4e0:
        R.edx = (((R.ebp + R.ebp * 8) | 0)) | 0; // 5cc4e0: lea edx, [ebp + ebp*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5cc4e4: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 5cc4e7: add edx, ebp
        R.eax = (R.m.u32(((R.esi + R.edx * 2 + 0x71) | 0) >>> 0)) | 0; // 5cc4e9: mov eax, dword ptr [esi + edx*2 + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cc4ed: test eax, eax
        if (R.zf) { pc = 0x5cc4f9; continue; } // 5cc4ef: je 0x5cc4f9
        pc = 0x5cc4f1; continue;
      case 0x5cc4f1:
        R.edx = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5cc4f1: mov edx, dword ptr [0x9cfa18]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5cc4f7: mov esi, dword ptr [eax]
        pc = 0x5cc4f9; continue;
      case 0x5cc4f9:
        R.edi = (R.pop()) | 0; // 5cc4f9: pop edi
        R.esi = (R.pop()) | 0; // 5cc4fa: pop esi
        R.ebp = (R.pop()) | 0; // 5cc4fb: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5cc4fc: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5cc4fe: pop ebx
        R.ecx = (R.pop()) | 0; // 5cc4ff: pop ecx
        return R.ret(2); // 5cc500: ret 8
      default: throw new Error(`f_5cc3e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
