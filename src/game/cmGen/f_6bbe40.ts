// 0x6bbe40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6cd490=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bbe40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bbe40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bbe40:
        R.push((R.esi >>> 0)); // 6bbe40: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6bbe41: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6bbe43: mov eax, dword ptr [esi + 0xf582]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bbe49: test eax, eax
        if (!R.zf) { pc = 0x6bbf5d; continue; } // 6bbe4b: jne 0x6bbf5d
        pc = 0x6bbe51; continue;
      case 0x6bbe51:
        R.eax = (R.m.u32(((R.esi + 0xf57a) | 0) >>> 0)) | 0; // 6bbe51: mov eax, dword ptr [esi + 0xf57a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bbe57: test eax, eax
        if (!R.zf) { pc = 0x6bbf5d; continue; } // 6bbe59: jne 0x6bbf5d
        pc = 0x6bbe5f; continue;
      case 0x6bbe5f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eaa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbe5f: mov al, byte ptr [esi + 0x8eaa]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bbe65: test al, al
        if (R.zf) { pc = 0x6bbf5d; continue; } // 6bbe67: je 0x6bbf5d
        pc = 0x6bbe6d; continue;
      case 0x6bbe6d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbe6d: mov cl, byte ptr [esi + 0x8eb2]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bbe73: test cl, cl
        if (R.zf) { pc = 0x6bbe87; continue; } // 6bbe75: je 0x6bbe87
        pc = 0x6bbe77; continue;
      case 0x6bbe77:
        R.m.w8(((R.esi + 0x8eaa) | 0) >>> 0, 0x0); // 6bbe77: mov byte ptr [esi + 0x8eaa], 0
        R.m.w8(((R.esi + 0x8ea9) | 0) >>> 0, 0x0); // 6bbe7e: mov byte ptr [esi + 0x8ea9], 0
        R.esi = (R.pop()) | 0; // 6bbe85: pop esi
        return R.ret(0); // 6bbe86: ret 
      case 0x6bbe87:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6bbe87: cmp al, 2
        if (!R.cL) { pc = 0x6bbeb3; continue; } // 6bbe89: jge 0x6bbeb3
        pc = 0x6bbe8b; continue;
      case 0x6bbe8b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bbe8b: test al, al
        if (R.cLE) { pc = 0x6bbf32; continue; } // 6bbe8d: jle 0x6bbf32
        pc = 0x6bbe93; continue;
      case 0x6bbe93:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bbe93: movsx eax, al
        R.ecx = ((R.eax >>> 0)) | 0; // 6bbe96: mov ecx, eax
        R.push((R.edi >>> 0)); // 6bbe98: push edi
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6bbe99: imul ecx, eax
        R.push((R.ecx >>> 0)); // 6bbe9c: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bbe9d: call 0x90cfc0
        R.push(0x2); // 6bbea2: push 2
        R.edi = ((R.eax >>> 0)) | 0; // 6bbea4: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bbea6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bbeab: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6bbeae: cmp edi, eax
        R.edi = (R.pop()) | 0; // 6bbeb0: pop edi
        if (R.cL) { pc = 0x6bbf32; continue; } // 6bbeb1: jl 0x6bbf32
        pc = 0x6bbeb3; continue;
      case 0x6bbeb3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eaa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbeb3: mov dl, byte ptr [esi + 0x8eaa]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbeb9: mov al, byte ptr [esi + 0x8ea9]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6bbebf: dec dl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bbec1: test al, al
        R.m.w8(((R.esi + 0x8eaa) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bbec3: mov byte ptr [esi + 0x8eaa], dl
        if (R.zf) { pc = 0x6bbed3; continue; } // 6bbec9: je 0x6bbed3
        pc = 0x6bbecb; continue;
      case 0x6bbecb:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6bbecb: dec al
        R.m.w8(((R.esi + 0x8ea9) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bbecd: mov byte ptr [esi + 0x8ea9], al
        pc = 0x6bbed3; continue;
      case 0x6bbed3:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x8ed8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bbed3: mov ax, word ptr [esi + 0x8ed8]
        R.sub(((R.eax >>> 0) & 0xffff), 0xdc, 16); // 6bbeda: cmp ax, 0xdc
        if (R.cLE) { pc = 0x6bbeee; continue; } // 6bbede: jle 0x6bbeee
        pc = 0x6bbee0; continue;
      case 0x6bbee0:
        R.sub(((R.eax >>> 0) & 0xffff), 0x140, 16); // 6bbee0: cmp ax, 0x140
        if (!R.cL) { pc = 0x6bbeee; continue; } // 6bbee4: jge 0x6bbeee
        pc = 0x6bbee6; continue;
      case 0x6bbee6:
        R.m.w8(((R.esi + 0x8ea7) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0), -1, 8)); // 6bbee6: dec byte ptr [esi + 0x8ea7]
        pc = 0x6bbf32; continue; // 6bbeec: jmp 0x6bbf32
      case 0x6bbeee:
        R.sub(((R.eax >>> 0) & 0xffff), 0x28, 16); // 6bbeee: cmp ax, 0x28
        if (R.cLE) { pc = 0x6bbf02; continue; } // 6bbef2: jle 0x6bbf02
        pc = 0x6bbef4; continue;
      case 0x6bbef4:
        R.sub(((R.eax >>> 0) & 0xffff), 0x8c, 16); // 6bbef4: cmp ax, 0x8c
        if (!R.cL) { pc = 0x6bbf02; continue; } // 6bbef8: jge 0x6bbf02
        pc = 0x6bbefa; continue;
      case 0x6bbefa:
        R.m.w8(((R.esi + 0x8ea7) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0), 1, 8)); // 6bbefa: inc byte ptr [esi + 0x8ea7]
        pc = 0x6bbf32; continue; // 6bbf00: jmp 0x6bbf32
      case 0x6bbf02:
        R.sub(((R.eax >>> 0) & 0xffff), 0x82, 16); // 6bbf02: cmp ax, 0x82
        if (R.cLE) { pc = 0x6bbf18; continue; } // 6bbf06: jle 0x6bbf18
        pc = 0x6bbf08; continue;
      case 0x6bbf08:
        R.sub(((R.eax >>> 0) & 0xffff), 0xe6, 16); // 6bbf08: cmp ax, 0xe6
        if (!R.cL) { pc = 0x6bbf18; continue; } // 6bbf0c: jge 0x6bbf18
        pc = 0x6bbf0e; continue;
      case 0x6bbf0e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbf0e: mov al, byte ptr [esi + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6bbf14: dec al
        pc = 0x6bbf2c; continue; // 6bbf16: jmp 0x6bbf2c
      case 0x6bbf18:
        R.sub(((R.eax >>> 0) & 0xffff), 0x32, 16); // 6bbf18: cmp ax, 0x32
        if (R.cL) { pc = 0x6bbf24; continue; } // 6bbf1c: jl 0x6bbf24
        pc = 0x6bbf1e; continue;
      case 0x6bbf1e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x136, 16); // 6bbf1e: cmp ax, 0x136
        if (R.cLE) { pc = 0x6bbf32; continue; } // 6bbf22: jle 0x6bbf32
        pc = 0x6bbf24; continue;
      case 0x6bbf24:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbf24: mov al, byte ptr [esi + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bbf2a: inc al
        pc = 0x6bbf2c; continue;
      case 0x6bbf2c:
        R.m.w8(((R.esi + 0x8ea8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bbf2c: mov byte ptr [esi + 0x8ea8], al
        pc = 0x6bbf32; continue;
      case 0x6bbf32:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbf32: mov cl, byte ptr [esi + 0x8ea7]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bbf38: test cl, cl
        if (R.cL) { pc = 0x6bbf4f; continue; } // 6bbf3a: jl 0x6bbf4f
        pc = 0x6bbf3c; continue;
      case 0x6bbf3c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbf3c: mov al, byte ptr [esi + 0x8ea8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bbf42: test al, al
        if (R.cL) { pc = 0x6bbf4f; continue; } // 6bbf44: jl 0x6bbf4f
        pc = 0x6bbf46; continue;
      case 0x6bbf46:
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 6bbf46: cmp cl, 9
        if (!R.cL) { pc = 0x6bbf4f; continue; } // 6bbf49: jge 0x6bbf4f
        pc = 0x6bbf4b; continue;
      case 0x6bbf4b:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6bbf4b: cmp al, 0xc
        if (R.cL) { pc = 0x6bbf5d; continue; } // 6bbf4d: jl 0x6bbf5d
        pc = 0x6bbf4f; continue;
      case 0x6bbf4f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbf4f: mov dl, byte ptr [esi + 0x8eab]
        R.ecx = ((R.esi >>> 0)) | 0; // 6bbf55: mov ecx, esi
        R.push((R.edx >>> 0)); // 6bbf57: push edx
        R.call(0x6cd490, { n: 1, thisEcx: true, calleeClean: true }); // 6bbf58: call 0x6cd490
        pc = 0x6bbf5d; continue;
      case 0x6bbf5d:
        R.esi = (R.pop()) | 0; // 6bbf5d: pop esi
        return R.ret(0); // 6bbf5e: ret 
      default: throw new Error(`f_6bbe40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
