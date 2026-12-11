// 0x6ac470 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc, 54cdb0=2tc, 68d0d0=2tc, 68d1b0=0t, 68d1f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6ac470(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ac470;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ac470:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 6ac470: sub esp, 8
        R.push((R.ebx >>> 0)); // 6ac473: push ebx
        R.push((R.esi >>> 0)); // 6ac474: push esi
        R.push((R.edi >>> 0)); // 6ac475: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6ac476: mov edi, ecx
        R.eax = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 6ac478: mov eax, dword ptr [edi + 0x10]
        R.sub(R.m.u16(((R.eax) | 0) >>> 0), 0x0, 16); // 6ac47b: cmp word ptr [eax], 0
        if (R.zf) { pc = 0x6ac4db; continue; } // 6ac47f: je 0x6ac4db
        pc = 0x6ac481; continue;
      case 0x6ac481:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 6ac481: mov ecx, dword ptr [eax + 2]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6ac484: xor ebx, ebx
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 6ac486: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 6ac489: mov ecx, dword ptr [edi + 0x10]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 6ac48c: cmp word ptr [ecx], bx
        if (R.cLE) { pc = 0x6ac4db; continue; } // 6ac48f: jle 0x6ac4db
        pc = 0x6ac491; continue;
      case 0x6ac491:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6ac491: mov esi, dword ptr [esp + 0x18]
        pc = 0x6ac495; continue;
      case 0x6ac495:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 6ac495: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ac49a: test eax, eax
        if (R.zf) { pc = 0x6ac4d0; continue; } // 6ac49c: je 0x6ac4d0
        pc = 0x6ac49e; continue;
      case 0x6ac49e:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6ac49e: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6ac4a0: mov ecx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6ac4a2: cmp edx, ecx
        if (!R.zf) { pc = 0x6ac4d0; continue; } // 6ac4a4: jne 0x6ac4d0
        pc = 0x6ac4a6; continue;
      case 0x6ac4a6:
        R.ecx = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 6ac4a6: mov ecx, dword ptr [edi + 0x10]
        R.push((R.eax >>> 0)); // 6ac4a9: push eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ac4aa: call 0x68d1f0
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 6ac4af: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ac4b5: test eax, eax
        if (R.zf) { pc = 0x6ac4d0; continue; } // 6ac4b7: je 0x6ac4d0
        pc = 0x6ac4b9; continue;
      case 0x6ac4b9:
        R.ecx = (R.m.u32(((R.eax + 0x42) | 0) >>> 0)) | 0; // 6ac4b9: mov ecx, dword ptr [eax + 0x42]
        R.edx = (R.m.u32(((R.eax + 0x3e) | 0) >>> 0)) | 0; // 6ac4bc: mov edx, dword ptr [eax + 0x3e]
        R.push((R.ecx >>> 0)); // 6ac4bf: push ecx
        R.push((R.edx >>> 0)); // 6ac4c0: push edx
        R.ecx = (0xae2c90) | 0; // 6ac4c1: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 6ac4c6: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x64, 32); // 6ac4cb: cmp eax, 0x64
        if (!R.cLE) { pc = 0x6ac4e6; continue; } // 6ac4ce: jg 0x6ac4e6
        pc = 0x6ac4d0; continue;
      case 0x6ac4d0:
        R.ecx = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 6ac4d0: mov ecx, dword ptr [edi + 0x10]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6ac4d3: inc ebx
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ac4d4: movsx eax, word ptr [ecx]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6ac4d7: cmp ebx, eax
        if (R.cL) { pc = 0x6ac495; continue; } // 6ac4d9: jl 0x6ac495
        pc = 0x6ac4db; continue;
      case 0x6ac4db:
        R.edi = (R.pop()) | 0; // 6ac4db: pop edi
        R.esi = (R.pop()) | 0; // 6ac4dc: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ac4dd: xor al, al
        R.ebx = (R.pop()) | 0; // 6ac4df: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ac4e0: add esp, 8
        return R.ret(1); // 6ac4e3: ret 4
      case 0x6ac4e6:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6ac4e6: mov ecx, dword ptr [esi]
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, 0x1); // 6ac4e8: mov byte ptr [esp + 0xc], 1
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6ac4ed: test esi, esi
        R.m.w32(((R.esp + 0xe) | 0) >>> 0, (R.ecx >>> 0)); // 6ac4ef: mov dword ptr [esp + 0xe], ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6ac4f3: mov bl, 2
        if (R.zf) { pc = 0x6ac52b; continue; } // 6ac4f5: je 0x6ac52b
        pc = 0x6ac4f7; continue;
      case 0x6ac4f7:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6ac4f7: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ac4fa: test eax, eax
        if (R.zf) { pc = 0x6ac52b; continue; } // 6ac4fc: je 0x6ac52b
        pc = 0x6ac4fe; continue;
      case 0x6ac4fe:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6ac4fe: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6ac500: mov eax, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 6ac505: mov eax, dword ptr [eax + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ac508: test eax, eax
        if (R.zf) { pc = 0x6ac52b; continue; } // 6ac50a: je 0x6ac52b
        pc = 0x6ac50c; continue;
      case 0x6ac50c:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 6ac50c: mov ecx, dword ptr [eax + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ac50f: test ecx, ecx
        if (R.zf) { pc = 0x6ac52b; continue; } // 6ac511: je 0x6ac52b
        pc = 0x6ac513; continue;
      case 0x6ac513:
        R.push((R.esi >>> 0)); // 6ac513: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 6ac514: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ac519: test eax, eax
        if (R.zf) { pc = 0x6ac524; continue; } // 6ac51b: je 0x6ac524
        pc = 0x6ac51d; continue;
      case 0x6ac51d:
        R.ecx = (R.m.u32(((R.eax + 0x55) | 0) >>> 0)) | 0; // 6ac51d: mov ecx, dword ptr [eax + 0x55]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ac520: test ecx, ecx
        if (!R.cLE) { pc = 0x6ac52b; continue; } // 6ac522: jg 0x6ac52b
        pc = 0x6ac524; continue;
      case 0x6ac524:
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, 0x7); // 6ac524: mov byte ptr [esp + 0xd], 7
        pc = 0x6ac52f; continue; // 6ac529: jmp 0x6ac52f
      case 0x6ac52b:
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ac52b: mov byte ptr [esp + 0xd], bl
        pc = 0x6ac52f; continue;
      case 0x6ac52f:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6ac52f: lea ecx, [esp + 0xc]
        R.push(0x6); // 6ac533: push 6
        R.push((R.ecx >>> 0)); // 6ac535: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 6ac536: mov ecx, dword ptr [edi + 4]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 6ac539: call 0x68d0d0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6ac53e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6ac540: mov ecx, dword ptr [edi]
        R.edi = (R.pop()) | 0; // 6ac542: pop edi
        R.esi = (R.pop()) | 0; // 6ac543: pop esi
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6ac544: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6ac547: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 6ac54a: lea eax, [eax + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ac54e: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ac550: or cl, bl
        R.ebx = (R.pop()) | 0; // 6ac552: pop ebx
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ac553: mov byte ptr [eax], cl
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ac555: mov al, 1
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ac557: add esp, 8
        return R.ret(1); // 6ac55a: ret 4
      default: throw new Error(`f_6ac470: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
