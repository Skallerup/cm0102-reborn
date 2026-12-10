// 0x76c060 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=0, 53b4f0=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76c060(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76c060;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x76c060:
        R.push((R.ecx >>> 0)); // 76c060: push ecx
        R.push((R.ebx >>> 0)); // 76c061: push ebx
        R.push((R.ebp >>> 0)); // 76c062: push ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76c063: xor al, al
        R.push((R.esi >>> 0)); // 76c065: push esi
        R.push((R.edi >>> 0)); // 76c066: push edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76c067: mov byte ptr [esp + 0x13], al
        pc = 0x76c06b; continue;
      case 0x76c06b:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76c06b: mov ecx, dword ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76c06f: test al, al
        R.push((R.ecx >>> 0)); // 76c071: push ecx
        if (!R.zf) { pc = 0x76c07b; continue; } // 76c072: jne 0x76c07b
        pc = 0x76c074; continue;
      case 0x76c074:
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 76c074: call 0x53b3d0
        pc = 0x76c080; continue; // 76c079: jmp 0x76c080
      case 0x76c07b:
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 76c07b: call 0x53b4f0
        pc = 0x76c080; continue;
      case 0x76c080:
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76c080: add esp, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76c083: xor dl, dl
        R.ebp = (((R.eax + 0xd7) | 0)) | 0; // 76c085: lea ebp, [eax + 0xd7]
        R.esi = (((R.eax + 0xdb) | 0)) | 0; // 76c08b: lea esi, [eax + 0xdb]
        pc = 0x76c091; continue;
      case 0x76c091:
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 76c091: mov edi, dword ptr [ebp]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 76c094: test edi, edi
        if (R.zf) { pc = 0x76c0c1; continue; } // 76c096: je 0x76c0c1
        pc = 0x76c098; continue;
      case 0x76c098:
        R.sub(((R.edx >>> 0) & 0xff), 0x32, 8); // 76c098: cmp dl, 0x32
        if (R.zf) { pc = 0x76c0c1; continue; } // 76c09b: je 0x76c0c1
        pc = 0x76c09d; continue;
      case 0x76c09d:
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 76c09d: mov al, dl
        R.ecx = ((R.esi >>> 0)) | 0; // 76c09f: mov ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76c0a1: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 76c0a3: cmp al, 0x32
        if (!R.cL) { pc = 0x76c0c1; continue; } // 76c0a5: jge 0x76c0c1
        pc = 0x76c0a7; continue;
      case 0x76c0a7:
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76c0a7: movsx ebx, al
        R.eax = (0x32) | 0; // 76c0aa: mov eax, 0x32
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 76c0af: sub eax, ebx
        pc = 0x76c0b1; continue;
      case 0x76c0b1:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.edi >>> 0), 32); // 76c0b1: cmp dword ptr [ecx], edi
        if (!R.zf) { pc = 0x76c0bb; continue; } // 76c0b3: jne 0x76c0bb
        pc = 0x76c0b5; continue;
      case 0x76c0b5:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x0); // 76c0b5: mov dword ptr [ecx], 0
        pc = 0x76c0bb; continue;
      case 0x76c0bb:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 76c0bb: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 76c0be: dec eax
        if (!R.zf) { pc = 0x76c0b1; continue; } // 76c0bf: jne 0x76c0b1
        pc = 0x76c0c1; continue;
      case 0x76c0c1:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76c0c1: inc dl
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 76c0c3: add esi, 4
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 76c0c6: add ebp, 4
        R.sub(((R.edx >>> 0) & 0xff), 0x32, 8); // 76c0c9: cmp dl, 0x32
        if (R.cL) { pc = 0x76c091; continue; } // 76c0cc: jl 0x76c091
        pc = 0x76c0ce; continue;
      case 0x76c0ce:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76c0ce: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76c0d2: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 76c0d4: cmp al, 2
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76c0d6: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x76c06b; continue; } // 76c0da: jl 0x76c06b
        pc = 0x76c0dc; continue;
      case 0x76c0dc:
        R.edi = (R.pop()) | 0; // 76c0dc: pop edi
        R.esi = (R.pop()) | 0; // 76c0dd: pop esi
        R.ebp = (R.pop()) | 0; // 76c0de: pop ebp
        R.ebx = (R.pop()) | 0; // 76c0df: pop ebx
        R.ecx = (R.pop()) | 0; // 76c0e0: pop ecx
        return R.ret(1); // 76c0e1: ret 4
      default: throw new Error(`f_76c060: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
