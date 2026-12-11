// 0x66a280 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_66a280(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x66a280;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x66a280:
        R.push((R.ecx >>> 0)); // 66a280: push ecx
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 66a281: mov eax, dword ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 66a285: push ebx
        R.push((R.ebp >>> 0)); // 66a286: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 66a287: mov ebp, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 66a28b: push esi
        R.push((R.edi >>> 0)); // 66a28c: push edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 66a28d: mov edi, dword ptr [esp + 0x1c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 66a291: xor bl, bl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 66a293: mov byte ptr [esp + 0x13], 0
        R.m.w32(((R.ecx + 0x5) | 0) >>> 0, (R.ebp >>> 0)); // 66a298: mov dword ptr [ecx + 5], ebp
        R.m.w32(((R.ecx + 0x1) | 0) >>> 0, (R.edi >>> 0)); // 66a29b: mov dword ptr [ecx + 1], edi
        R.m.w8(((R.ecx) | 0) >>> 0, 0x0); // 66a29e: mov byte ptr [ecx], 0
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 66a2a1: mov dword ptr [ecx + 0xa], eax
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 66a2a4: mov byte ptr [esp + 0x1c], bl
        R.edx = (0xb63d60) | 0; // 66a2a8: mov edx, 0xb63d60
        R.esi = (0x23) | 0; // 66a2ad: mov esi, 0x23
        pc = 0x66a2b2; continue;
      case 0x66a2b2:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 66a2b2: mov eax, dword ptr [edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66a2b4: test eax, eax
        if (R.zf) { pc = 0x66a2cc; continue; } // 66a2b6: je 0x66a2cc
        pc = 0x66a2b8; continue;
      case 0x66a2b8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66a2b8: mov al, byte ptr [eax + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 66a2be: test al, al
        if (R.zf) { pc = 0x66a2cc; continue; } // 66a2c0: je 0x66a2cc
        pc = 0x66a2c2; continue;
      case 0x66a2c2:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 66a2c2: test ebp, ebp
        if (R.zf) { pc = 0x66a2ca; continue; } // 66a2c4: je 0x66a2ca
        pc = 0x66a2c6; continue;
      case 0x66a2c6:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 66a2c6: test al, 2
        if (R.zf) { pc = 0x66a2cc; continue; } // 66a2c8: je 0x66a2cc
        pc = 0x66a2ca; continue;
      case 0x66a2ca:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 66a2ca: inc bl
        pc = 0x66a2cc; continue;
      case 0x66a2cc:
        R.edx = (R.add((R.edx >>> 0), 0x48, 32)) | 0; // 66a2cc: add edx, 0x48
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 66a2cf: dec esi
        if (!R.zf) { pc = 0x66a2b2; continue; } // 66a2d0: jne 0x66a2b2
        pc = 0x66a2d2; continue;
      case 0x66a2d2:
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 66a2d2: mov byte ptr [esp + 0x1c], bl
        R.m.w8(((R.ecx + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 66a2d6: mov byte ptr [ecx + 9], bl
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 66a2d9: xor ebp, ebp
        R.ebx = (0x23) | 0; // 66a2db: mov ebx, 0x23
        pc = 0x66a2e0; continue;
      case 0x66a2e0:
        R.eax = (((R.m.u8(((R.edi + R.ebp) | 0) >>> 0)) << 24 >> 24)) | 0; // 66a2e0: movsx eax, byte ptr [edi + ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 66a2e4: lea edx, [eax + eax*8]
        R.eax = (R.m.u32(((R.edx * 8 + 0xb63d60) | 0) >>> 0)) | 0; // 66a2e7: mov eax, dword ptr [edx*8 + 0xb63d60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66a2ee: test eax, eax
        if (R.zf) { pc = 0x66a341; continue; } // 66a2f0: je 0x66a341
        pc = 0x66a2f2; continue;
      case 0x66a2f2:
        R.eax = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 66a2f2: movsx eax, byte ptr [edi]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 66a2f5: lea eax, [eax + eax*8]
        R.esi = (R.m.u32(((R.eax * 8 + 0xb63d60) | 0) >>> 0)) | 0; // 66a2f8: mov esi, dword ptr [eax*8 + 0xb63d60]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66a2ff: mov al, byte ptr [esi + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 66a305: test al, al
        if (R.zf) { pc = 0x66a341; continue; } // 66a307: je 0x66a341
        pc = 0x66a309; continue;
      case 0x66a309:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 66a309: mov edx, dword ptr [esp + 0x18]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 66a30d: test edx, edx
        if (R.zf) { pc = 0x66a315; continue; } // 66a30f: je 0x66a315
        pc = 0x66a311; continue;
      case 0x66a311:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 66a311: test al, 2
        if (R.zf) { pc = 0x66a341; continue; } // 66a313: je 0x66a341
        pc = 0x66a315; continue;
      case 0x66a315:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 66a315: inc byte ptr [esp + 0x13]
        R.eax = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 66a319: movsx eax, byte ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66a31e: inc eax
        R.edx = R.eax < 0 ? -1 : 0; // 66a31f: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 66a320: sub eax, edx
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 66a322: movsx edx, byte ptr [esp + 0x13]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 66a327: sar eax, 1
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 66a329: cmp edx, eax
        if (!R.zf) { pc = 0x66a341; continue; } // 66a32b: jne 0x66a341
        pc = 0x66a32d; continue;
      case 0x66a32d:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 66a32d: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66a331: test eax, eax
        if (R.zf) { pc = 0x66a33c; continue; } // 66a333: je 0x66a33c
        pc = 0x66a335; continue;
      case 0x66a335:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66a335: mov al, byte ptr [esi + 0x38]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 66a338: mov byte ptr [ecx], al
        pc = 0x66a341; continue; // 66a33a: jmp 0x66a341
      case 0x66a33c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66a33c: mov dl, byte ptr [esi + 4]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 66a33f: mov byte ptr [ecx], dl
        pc = 0x66a341; continue;
      case 0x66a341:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 66a341: inc edi
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 66a342: dec ebx
        if (!R.zf) { pc = 0x66a2e0; continue; } // 66a343: jne 0x66a2e0
        pc = 0x66a345; continue;
      case 0x66a345:
        R.edi = (R.pop()) | 0; // 66a345: pop edi
        R.esi = (R.pop()) | 0; // 66a346: pop esi
        R.ebp = (R.pop()) | 0; // 66a347: pop ebp
        R.eax = ((R.ecx >>> 0)) | 0; // 66a348: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 66a34a: pop ebx
        R.ecx = (R.pop()) | 0; // 66a34b: pop ecx
        return R.ret(3); // 66a34c: ret 0xc
      default: throw new Error(`f_66a280: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
