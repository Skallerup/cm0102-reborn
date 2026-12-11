// 0x715f50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6c38c0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_715f50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x715f50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x715f50:
        R.push((R.esi >>> 0)); // 715f50: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 715f51: mov esi, ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715f53: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 715f59: test ecx, ecx
        if (R.zf) { pc = 0x715f65; continue; } // 715f5b: je 0x715f65
        pc = 0x715f5d; continue;
      case 0x715f5d:
        R.push((R.esi >>> 0)); // 715f5d: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 715f5e: call 0x6c38c0
        pc = 0x715f67; continue; // 715f63: jmp 0x715f67
      case 0x715f65:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 715f65: xor eax, eax
        pc = 0x715f67; continue;
      case 0x715f67:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 715f67: test al, 1
        if (R.zf) { pc = 0x715f73; continue; } // 715f69: je 0x715f73
        pc = 0x715f6b; continue;
      case 0x715f6b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715f6b: mov al, byte ptr [esp + 8]
        R.esi = (R.pop()) | 0; // 715f6f: pop esi
        return R.ret(1); // 715f70: ret 4
      case 0x715f73:
        R.push((R.ebx >>> 0)); // 715f73: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715f74: mov bl, byte ptr [esi + 0x10a]
        R.push(0x15); // 715f7a: push 0x15
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 715f7c: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 715f81: movsx ecx, bl
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 715f84: shl ecx, 1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 715f86: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 715f89: cmp ecx, eax
        if (!R.cL) { pc = 0x7160c2; continue; } // 715f8b: jge 0x7160c2
        pc = 0x715f91; continue;
      case 0x715f91:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715f91: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 715f97: test ecx, ecx
        if (R.zf) { pc = 0x715fa3; continue; } // 715f99: je 0x715fa3
        pc = 0x715f9b; continue;
      case 0x715f9b:
        R.push((R.esi >>> 0)); // 715f9b: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 715f9c: call 0x6c38c0
        pc = 0x715fa5; continue; // 715fa1: jmp 0x715fa5
      case 0x715fa3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 715fa3: xor eax, eax
        pc = 0x715fa5; continue;
      case 0x715fa5:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 715fa5: test al, 0x80
        R.push((R.edi >>> 0)); // 715fa7: push edi
        if (!R.zf) { pc = 0x715fd5; continue; } // 715fa8: jne 0x715fd5
        pc = 0x715faa; continue;
      case 0x715faa:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 715faa: mov edx, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u8(((R.edx + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 715fad: movsx eax, byte ptr [edx + 0x18]
        R.push((R.eax >>> 0)); // 715fb1: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 715fb2: call 0x90cfc0
        R.push(0x29); // 715fb7: push 0x29
        R.edi = ((R.eax >>> 0)) | 0; // 715fb9: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 715fbb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 715fc0: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 715fc3: cmp edi, eax
        if (R.cLE) { pc = 0x715fd5; continue; } // 715fc5: jle 0x715fd5
        pc = 0x715fc7; continue;
      case 0x715fc7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715fc7: mov bl, byte ptr [esi + 0x27]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 715fca: neg bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 715fcc: sbb bl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0x6, 8)) & 0xff) << 0)) | 0; // 715fce: and bl, 6
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 715fd1: inc bl
        pc = 0x715fd9; continue; // 715fd3: jmp 0x715fd9
      case 0x715fd5:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715fd5: mov bl, byte ptr [esp + 0x10]
        pc = 0x715fd9; continue;
      case 0x715fd9:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715fd9: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 715fdf: test ecx, ecx
        if (R.zf) { pc = 0x715feb; continue; } // 715fe1: je 0x715feb
        pc = 0x715fe3; continue;
      case 0x715fe3:
        R.push((R.esi >>> 0)); // 715fe3: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 715fe4: call 0x6c38c0
        pc = 0x715fed; continue; // 715fe9: jmp 0x715fed
      case 0x715feb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 715feb: xor eax, eax
        pc = 0x715fed; continue;
      case 0x715fed:
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 715fed: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 715ff2: test ax, ax
        if (!R.zf) { pc = 0x716055; continue; } // 715ff5: jne 0x716055
        pc = 0x715ff7; continue;
      case 0x715ff7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715ff7: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 715ffd: test ecx, ecx
        if (R.zf) { pc = 0x716009; continue; } // 715fff: je 0x716009
        pc = 0x716001; continue;
      case 0x716001:
        R.push((R.esi >>> 0)); // 716001: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 716002: call 0x6c38c0
        pc = 0x71600b; continue; // 716007: jmp 0x71600b
      case 0x716009:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 716009: xor eax, eax
        pc = 0x71600b; continue;
      case 0x71600b:
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 71600b: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 716010: test ax, ax
        if (!R.zf) { pc = 0x716055; continue; } // 716013: jne 0x716055
        pc = 0x716015; continue;
      case 0x716015:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716015: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 71601b: test ecx, ecx
        if (R.zf) { pc = 0x716027; continue; } // 71601d: je 0x716027
        pc = 0x71601f; continue;
      case 0x71601f:
        R.push((R.esi >>> 0)); // 71601f: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 716020: call 0x6c38c0
        pc = 0x716029; continue; // 716025: jmp 0x716029
      case 0x716027:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 716027: xor eax, eax
        pc = 0x716029; continue;
      case 0x716029:
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 716029: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 71602e: test ax, ax
        if (!R.zf) { pc = 0x716055; continue; } // 716031: jne 0x716055
        pc = 0x716033; continue;
      case 0x716033:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 716033: mov ecx, dword ptr [esi + 0x6d]
        R.edx = (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 716036: movsx edx, byte ptr [ecx + 0x19]
        R.push((R.edx >>> 0)); // 71603a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71603b: call 0x90cfc0
        R.push(0x29); // 716040: push 0x29
        R.edi = ((R.eax >>> 0)) | 0; // 716042: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 716044: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 716049: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 71604c: cmp edi, eax
        if (R.cLE) { pc = 0x716055; continue; } // 71604e: jle 0x716055
        pc = 0x716050; continue;
      case 0x716050:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 716050: add bl, 4
        pc = 0x716059; continue; // 716053: jmp 0x716059
      case 0x716055:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x10) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 716055: add bl, byte ptr [esp + 0x10]
        pc = 0x716059; continue;
      case 0x716059:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716059: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 71605f: test ecx, ecx
        if (R.zf) { pc = 0x71606b; continue; } // 716061: je 0x71606b
        pc = 0x716063; continue;
      case 0x716063:
        R.push((R.esi >>> 0)); // 716063: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 716064: call 0x6c38c0
        pc = 0x71606d; continue; // 716069: jmp 0x71606d
      case 0x71606b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 71606b: xor eax, eax
        pc = 0x71606d; continue;
      case 0x71606d:
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 71606d: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 716072: test ax, ax
        if (!R.zf) { pc = 0x7160a5; continue; } // 716075: jne 0x7160a5
        pc = 0x716077; continue;
      case 0x716077:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 716077: mov eax, dword ptr [esi + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 71607a: movsx ecx, byte ptr [eax + 0x17]
        R.push((R.ecx >>> 0)); // 71607e: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71607f: call 0x90cfc0
        R.push(0x29); // 716084: push 0x29
        R.edi = ((R.eax >>> 0)) | 0; // 716086: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 716088: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 71608d: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 716090: cmp edi, eax
        if (R.cLE) { pc = 0x7160a5; continue; } // 716092: jle 0x7160a5
        pc = 0x716094; continue;
      case 0x716094:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716094: mov dl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 716097: neg dl
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 716099: sbb dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfa, 8)) & 0xff) << 0)) | 0; // 71609b: and dl, 0xfa
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 71609e: add dl, 7
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7160a1: add bl, dl
        pc = 0x7160a9; continue; // 7160a3: jmp 0x7160a9
      case 0x7160a5:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x10) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 7160a5: add bl, byte ptr [esp + 0x10]
        pc = 0x7160a9; continue;
      case 0x7160a9:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7160a9: movsx ecx, bl
        R.eax = (0x55555556) | 0; // 7160ac: mov eax, 0x55555556
        R.edi = (R.pop()) | 0; // 7160b1: pop edi
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7160b2: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 7160b4: mov eax, edx
        R.ebx = (R.pop()) | 0; // 7160b6: pop ebx
        R.ecx = ((R.eax >>> 0)) | 0; // 7160b7: mov ecx, eax
        R.esi = (R.pop()) | 0; // 7160b9: pop esi
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 7160ba: shr ecx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7160bd: add eax, ecx
        return R.ret(1); // 7160bf: ret 4
      case 0x7160c2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7160c2: mov al, byte ptr [esp + 0xc]
        R.ebx = (R.pop()) | 0; // 7160c6: pop ebx
        R.esi = (R.pop()) | 0; // 7160c7: pop esi
        return R.ret(1); // 7160c8: ret 4
      default: throw new Error(`f_715f50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
