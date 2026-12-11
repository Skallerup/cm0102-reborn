// 0x6cb9b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 714d30=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cb9b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cb9b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cb9b0:
        R.push((R.ebx >>> 0)); // 6cb9b0: push ebx
        R.push((R.esi >>> 0)); // 6cb9b1: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6cb9b2: mov esi, dword ptr [esp + 0xc]
        R.ecx = ((R.esi >>> 0)) | 0; // 6cb9b6: mov ecx, esi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cb9b8: call 0x714d30
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb9bd: mov dl, byte ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb9c1: test al, al
        if (!R.zf) { pc = 0x6cb9e4; continue; } // 6cb9c3: jne 0x6cb9e4
        pc = 0x6cb9c5; continue;
      case 0x6cb9c5:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 6cb9c5: cmp dl, 2
        if (R.cL) { pc = 0x6cb9dd; continue; } // 6cb9c8: jl 0x6cb9dd
        pc = 0x6cb9ca; continue;
      case 0x6cb9ca:
        R.sub(((R.edx >>> 0) & 0xff), 0x6, 8); // 6cb9ca: cmp dl, 6
        if (!R.cLE) { pc = 0x6cb9dd; continue; } // 6cb9cd: jg 0x6cb9dd
        pc = 0x6cb9cf; continue;
      case 0x6cb9cf:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb9cf: mov bl, byte ptr [esp + 0x14]
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 6cb9d3: cmp bl, 0xa
        if (R.cL) { pc = 0x6cb9dd; continue; } // 6cb9d6: jl 0x6cb9dd
        pc = 0x6cb9d8; continue;
      case 0x6cb9d8:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6cb9d8: cmp bl, 0xb
        if (R.cLE) { pc = 0x6cb9fd; continue; } // 6cb9db: jle 0x6cb9fd
        pc = 0x6cb9dd; continue;
      case 0x6cb9dd:
        R.esi = (R.pop()) | 0; // 6cb9dd: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cb9de: xor al, al
        R.ebx = (R.pop()) | 0; // 6cb9e0: pop ebx
        return R.ret(3); // 6cb9e1: ret 0xc
      case 0x6cb9e4:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 6cb9e4: cmp dl, 2
        if (R.cL) { pc = 0x6cb9dd; continue; } // 6cb9e7: jl 0x6cb9dd
        pc = 0x6cb9e9; continue;
      case 0x6cb9e9:
        R.sub(((R.edx >>> 0) & 0xff), 0x6, 8); // 6cb9e9: cmp dl, 6
        if (!R.cLE) { pc = 0x6cb9dd; continue; } // 6cb9ec: jg 0x6cb9dd
        pc = 0x6cb9ee; continue;
      case 0x6cb9ee:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb9ee: mov cl, byte ptr [esp + 0x14]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cb9f2: test cl, cl
        if (R.cL) { pc = 0x6cb9dd; continue; } // 6cb9f4: jl 0x6cb9dd
        pc = 0x6cb9f6; continue;
      case 0x6cb9f6:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6cb9f6: cmp cl, 1
        if (!R.cLE) { pc = 0x6cb9dd; continue; } // 6cb9f9: jg 0x6cb9dd
        pc = 0x6cb9fb; continue;
      case 0x6cb9fb:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cb9fb: mov bl, cl
        pc = 0x6cb9fd; continue;
      case 0x6cb9fd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb9fd: mov cl, byte ptr [esi + 0x102]
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 6cba03: cmp cl, 4
        if (R.zf) { pc = 0x6cb9dd; continue; } // 6cba06: je 0x6cb9dd
        pc = 0x6cba08; continue;
      case 0x6cba08:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cba08: test al, al
        if (!R.zf) { pc = 0x6cba30; continue; } // 6cba0a: jne 0x6cba30
        pc = 0x6cba0c; continue;
      case 0x6cba0c:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6cba0c: cmp cl, 6
        if (!R.cL) { pc = 0x6cba1e; continue; } // 6cba0f: jge 0x6cba1e
        pc = 0x6cba11; continue;
      case 0x6cba11:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6cba11: cmp cl, 2
        if (R.cLE) { pc = 0x6cba1e; continue; } // 6cba14: jle 0x6cba1e
        pc = 0x6cba16; continue;
      case 0x6cba16:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x103) | 0) >>> 0), 8); // 6cba16: cmp bl, byte ptr [esi + 0x103]
        if (R.cL) { pc = 0x6cb9dd; continue; } // 6cba1c: jl 0x6cb9dd
        pc = 0x6cba1e; continue;
      case 0x6cba1e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cba1e: mov bl, byte ptr [esi + 0x103]
        R.sub(((R.ebx >>> 0) & 0xff), 0x9, 8); // 6cba24: cmp bl, 9
        if (!R.cL) { pc = 0x6cba4d; continue; } // 6cba27: jge 0x6cba4d
        pc = 0x6cba29; continue;
      case 0x6cba29:
        R.esi = (R.pop()) | 0; // 6cba29: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cba2a: xor al, al
        R.ebx = (R.pop()) | 0; // 6cba2c: pop ebx
        return R.ret(3); // 6cba2d: ret 0xc
      case 0x6cba30:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6cba30: cmp cl, 6
        if (!R.cL) { pc = 0x6cba42; continue; } // 6cba33: jge 0x6cba42
        pc = 0x6cba35; continue;
      case 0x6cba35:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6cba35: cmp cl, 2
        if (R.cLE) { pc = 0x6cba42; continue; } // 6cba38: jle 0x6cba42
        pc = 0x6cba3a; continue;
      case 0x6cba3a:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x103) | 0) >>> 0), 8); // 6cba3a: cmp bl, byte ptr [esi + 0x103]
        if (!R.cLE) { pc = 0x6cb9dd; continue; } // 6cba40: jg 0x6cb9dd
        pc = 0x6cba42; continue;
      case 0x6cba42:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cba42: mov bl, byte ptr [esi + 0x103]
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6cba48: cmp bl, 2
        if (!R.cLE) { pc = 0x6cb9dd; continue; } // 6cba4b: jg 0x6cb9dd
        pc = 0x6cba4d; continue;
      case 0x6cba4d:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 6cba4d: cmp dl, 2
        if (R.cLE) { pc = 0x6cb9dd; continue; } // 6cba50: jle 0x6cb9dd
        pc = 0x6cba52; continue;
      case 0x6cba52:
        R.sub(((R.edx >>> 0) & 0xff), 0x6, 8); // 6cba52: cmp dl, 6
        if (!R.cL) { pc = 0x6cb9dd; continue; } // 6cba55: jge 0x6cb9dd
        pc = 0x6cba57; continue;
      case 0x6cba57:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cba57: movsx ecx, cl
        R.esi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cba5a: movsx esi, dl
        R.eax = ((R.ecx >>> 0)) | 0; // 6cba5d: mov eax, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6cba5f: sub eax, esi
        R.edx = R.eax < 0 ? -1 : 0; // 6cba61: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cba62: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cba64: sub eax, edx
        R.sub((R.eax >>> 0), 0x1, 32); // 6cba66: cmp eax, 1
        if (R.cLE) { pc = 0x6cb9dd; continue; } // 6cba69: jle 0x6cb9dd
        pc = 0x6cba6f; continue;
      case 0x6cba6f:
        R.eax = ((R.esi >>> 0)) | 0; // 6cba6f: mov eax, esi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cba71: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6cba73: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cba74: mov ecx, eax
        R.eax = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cba76: movsx eax, byte ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cba7b: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cba7d: sub ecx, edx
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cba7f: movsx edx, bl
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cba82: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cba84: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cba85: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cba87: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cba89: test cl, cl
        if (R.cL) { pc = 0x6cbaae; continue; } // 6cba8b: jl 0x6cbaae
        pc = 0x6cba8d; continue;
      case 0x6cba8d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cba8d: cmp cl, 8
        if (!R.cLE) { pc = 0x6cbaae; continue; } // 6cba90: jg 0x6cbaae
        pc = 0x6cba92; continue;
      case 0x6cba92:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cba92: test al, al
        if (R.cL) { pc = 0x6cbaae; continue; } // 6cba94: jl 0x6cbaae
        pc = 0x6cba96; continue;
      case 0x6cba96:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cba96: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cbaae; continue; } // 6cba98: jg 0x6cbaae
        pc = 0x6cba9a; continue;
      case 0x6cba9a:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cba9a: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cba9d: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6cbaa0: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cbaa3: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6cbaa5: fld dword ptr [eax*4 + 0xa15e44]
        pc = 0x6cbab4; continue; // 6cbaac: jmp 0x6cbab4
      case 0x6cbaae:
        R.fpush(1000.0); // 6cbaae: fld dword ptr [0x96d2dc]
        pc = 0x6cbab4; continue;
      case 0x6cbab4:
        R.fcom(R.st[0], 1.5); R.fpop(); // 6cbab4: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6cbaba: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6cbabc: test ah, 0x41
        if (!R.zf) { pc = 0x6cb9dd; continue; } // 6cbabf: jne 0x6cb9dd
        pc = 0x6cbac5; continue;
      case 0x6cbac5:
        R.esi = (R.pop()) | 0; // 6cbac5: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cbac6: mov al, 1
        R.ebx = (R.pop()) | 0; // 6cbac8: pop ebx
        return R.ret(3); // 6cbac9: ret 0xc
      default: throw new Error(`f_6cb9b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
