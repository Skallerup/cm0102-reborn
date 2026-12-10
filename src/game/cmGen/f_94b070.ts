// 0x94b070 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94fe81=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94b070(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94b070;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94b070:
        R.push((R.ebp >>> 0)); // 94b070: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 94b071: mov ebp, esp
        R.push((R.ecx >>> 0)); // 94b073: push ecx
        R.push((R.ecx >>> 0)); // 94b074: push ecx
        R.push((R.ebx >>> 0)); // 94b075: push ebx
        R.push((R.esi >>> 0)); // 94b076: push esi
        R.esi = (R.m.u32(((0xde3290) | 0) >>> 0)) | 0; // 94b077: mov esi, dword ptr [0xde3290]
        R.push((R.edi >>> 0)); // 94b07d: push edi
        R.edi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94b07e: mov edi, dword ptr [ebp + 0xc]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 94b081: xor ebx, ebx
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.ebx >>> 0)); // 94b083: mov dword ptr [ebp - 8], ebx
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.ebx >>> 0)); // 94b086: mov dword ptr [ebp - 4], ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94b089: mov al, byte ptr [edi]
        R.sub(((R.eax >>> 0) & 0xff), 0x61, 8); // 94b08b: cmp al, 0x61
        if (R.zf) { pc = 0x94b0a9; continue; } // 94b08d: je 0x94b0a9
        pc = 0x94b08f; continue;
      case 0x94b08f:
        R.sub(((R.eax >>> 0) & 0xff), 0x72, 8); // 94b08f: cmp al, 0x72
        if (R.zf) { pc = 0x94b0a2; continue; } // 94b091: je 0x94b0a2
        pc = 0x94b093; continue;
      case 0x94b093:
        R.sub(((R.eax >>> 0) & 0xff), 0x77, 8); // 94b093: cmp al, 0x77
        if (!R.zf) { pc = 0x94b1bd; continue; } // 94b095: jne 0x94b1bd
        pc = 0x94b09b; continue;
      case 0x94b09b:
        R.ecx = (0x301) | 0; // 94b09b: mov ecx, 0x301
        pc = 0x94b0ae; continue; // 94b0a0: jmp 0x94b0ae
      case 0x94b0a2:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 94b0a2: xor ecx, ecx
        R.esi = (R.logic((R.esi >>> 0) | 0x1, 32)) | 0; // 94b0a4: or esi, 1
        pc = 0x94b0b1; continue; // 94b0a7: jmp 0x94b0b1
      case 0x94b0a9:
        R.ecx = (0x109) | 0; // 94b0a9: mov ecx, 0x109
        pc = 0x94b0ae; continue;
      case 0x94b0ae:
        R.esi = (R.logic((R.esi >>> 0) | 0x2, 32)) | 0; // 94b0ae: or esi, 2
        pc = 0x94b0b1; continue;
      case 0x94b0b1:
        R.push(0x1); // 94b0b1: push 1
        R.edx = (R.pop()) | 0; // 94b0b3: pop edx
        pc = 0x94b0b4; continue;
      case 0x94b0b4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94b0b4: mov al, byte ptr [edi + 1]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 94b0b7: inc edi
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 94b0b8: cmp al, bl
        if (R.zf) { pc = 0x94b1a3; continue; } // 94b0ba: je 0x94b1a3
        pc = 0x94b0c0; continue;
      case 0x94b0c0:
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 94b0c0: cmp edx, ebx
        if (R.zf) { pc = 0x94b1a3; continue; } // 94b0c2: je 0x94b1a3
        pc = 0x94b0c8; continue;
      case 0x94b0c8:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 94b0c8: movsx eax, al
        R.sub((R.eax >>> 0), 0x54, 32); // 94b0cb: cmp eax, 0x54
        if (!R.cLE) { pc = 0x94b142; continue; } // 94b0ce: jg 0x94b142
        pc = 0x94b0d0; continue;
      case 0x94b0d0:
        if (R.zf) { pc = 0x94b132; continue; } // 94b0d0: je 0x94b132
        pc = 0x94b0d2; continue;
      case 0x94b0d2:
        R.eax = (R.sub((R.eax >>> 0), 0x2b, 32)) | 0; // 94b0d2: sub eax, 0x2b
        if (R.zf) { pc = 0x94b11c; continue; } // 94b0d5: je 0x94b11c
        pc = 0x94b0d7; continue;
      case 0x94b0d7:
        R.eax = (R.sub((R.eax >>> 0), 0x19, 32)) | 0; // 94b0d7: sub eax, 0x19
        if (R.zf) { pc = 0x94b112; continue; } // 94b0da: je 0x94b112
        pc = 0x94b0dc; continue;
      case 0x94b0dc:
        R.eax = (R.sub((R.eax >>> 0), 0xe, 32)) | 0; // 94b0dc: sub eax, 0xe
        if (R.zf) { pc = 0x94b0fd; continue; } // 94b0df: je 0x94b0fd
        pc = 0x94b0e1; continue;
      case 0x94b0e1:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 94b0e1: dec eax
        if (!R.zf) { pc = 0x94b194; continue; } // 94b0e2: jne 0x94b194
        pc = 0x94b0e8; continue;
      case 0x94b0e8:
        R.sub(R.m.u32(((R.ebp + -0x4) | 0) >>> 0), (R.ebx >>> 0), 32); // 94b0e8: cmp dword ptr [ebp - 4], ebx
        if (!R.zf) { pc = 0x94b194; continue; } // 94b0eb: jne 0x94b194
        pc = 0x94b0f1; continue;
      case 0x94b0f1:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, 0x1); // 94b0f1: mov dword ptr [ebp - 4], 1
        R.ecx = (R.logic((R.ecx >>> 0) | 0x20, 32)) | 0; // 94b0f8: or ecx, 0x20
        pc = 0x94b0b4; continue; // 94b0fb: jmp 0x94b0b4
      case 0x94b0fd:
        R.sub(R.m.u32(((R.ebp + -0x4) | 0) >>> 0), (R.ebx >>> 0), 32); // 94b0fd: cmp dword ptr [ebp - 4], ebx
        if (!R.zf) { pc = 0x94b194; continue; } // 94b100: jne 0x94b194
        pc = 0x94b106; continue;
      case 0x94b106:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, 0x1); // 94b106: mov dword ptr [ebp - 4], 1
        R.ecx = (R.logic((R.ecx >>> 0) | 0x10, 32)) | 0; // 94b10d: or ecx, 0x10
        pc = 0x94b0b4; continue; // 94b110: jmp 0x94b0b4
      case 0x94b112:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x40, 8); // 94b112: test cl, 0x40
        if (!R.zf) { pc = 0x94b194; continue; } // 94b115: jne 0x94b194
        pc = 0x94b117; continue;
      case 0x94b117:
        R.ecx = (R.logic((R.ecx >>> 0) | 0x40, 32)) | 0; // 94b117: or ecx, 0x40
        pc = 0x94b0b4; continue; // 94b11a: jmp 0x94b0b4
      case 0x94b11c:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x2, 8); // 94b11c: test cl, 2
        if (!R.zf) { pc = 0x94b194; continue; } // 94b11f: jne 0x94b194
        pc = 0x94b121; continue;
      case 0x94b121:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffffffe, 32)) | 0; // 94b121: and ecx, 0xfffffffe
        R.esi = (R.logic((R.esi >>> 0) & 0xfffffffc, 32)) | 0; // 94b124: and esi, 0xfffffffc
        R.ecx = (R.logic((R.ecx >>> 0) | 0x2, 32)) | 0; // 94b127: or ecx, 2
        R.esi = (R.logic((R.esi >>> 0) | 0x80, 32)) | 0; // 94b12a: or esi, 0x80
        pc = 0x94b0b4; continue; // 94b130: jmp 0x94b0b4
      case 0x94b132:
        R.eax = (0x1000) | 0; // 94b132: mov eax, 0x1000
        R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32); // 94b137: test eax, ecx
        if (!R.zf) { pc = 0x94b194; continue; } // 94b139: jne 0x94b194
        pc = 0x94b13b; continue;
      case 0x94b13b:
        R.ecx = (R.logic((R.ecx >>> 0) | (R.eax >>> 0), 32)) | 0; // 94b13b: or ecx, eax
        pc = 0x94b0b4; continue; // 94b13d: jmp 0x94b0b4
      case 0x94b142:
        R.eax = (R.sub((R.eax >>> 0), 0x62, 32)) | 0; // 94b142: sub eax, 0x62
        if (R.zf) { pc = 0x94b18f; continue; } // 94b145: je 0x94b18f
        pc = 0x94b147; continue;
      case 0x94b147:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 94b147: dec eax
        if (R.zf) { pc = 0x94b178; continue; } // 94b148: je 0x94b178
        pc = 0x94b14a; continue;
      case 0x94b14a:
        R.eax = (R.sub((R.eax >>> 0), 0xb, 32)) | 0; // 94b14a: sub eax, 0xb
        if (R.zf) { pc = 0x94b161; continue; } // 94b14d: je 0x94b161
        pc = 0x94b14f; continue;
      case 0x94b14f:
        R.eax = (R.sub((R.eax >>> 0), 0x6, 32)) | 0; // 94b14f: sub eax, 6
        if (!R.zf) { pc = 0x94b194; continue; } // 94b152: jne 0x94b194
        pc = 0x94b154; continue;
      case 0x94b154:
        R.logic(((R.ecx >>> 8) & 0xff) & 0xc0, 8); // 94b154: test ch, 0xc0
        if (!R.zf) { pc = 0x94b194; continue; } // 94b157: jne 0x94b194
        pc = 0x94b159; continue;
      case 0x94b159:
        R.ecx = ((R.ecx & 0xffff00ff) | (((R.logic(((R.ecx >>> 8) & 0xff) | 0x40, 8)) & 0xff) << 8)) | 0; // 94b159: or ch, 0x40
        pc = 0x94b0b4; continue; // 94b15c: jmp 0x94b0b4
      case 0x94b161:
        R.sub(R.m.u32(((R.ebp + -0x8) | 0) >>> 0), (R.ebx >>> 0), 32); // 94b161: cmp dword ptr [ebp - 8], ebx
        if (!R.zf) { pc = 0x94b194; continue; } // 94b164: jne 0x94b194
        pc = 0x94b166; continue;
      case 0x94b166:
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, 0x1); // 94b166: mov dword ptr [ebp - 8], 1
        R.esi = (R.logic((R.esi >>> 0) & 0xffffbfff, 32)) | 0; // 94b16d: and esi, 0xffffbfff
        pc = 0x94b0b4; continue; // 94b173: jmp 0x94b0b4
      case 0x94b178:
        R.sub(R.m.u32(((R.ebp + -0x8) | 0) >>> 0), (R.ebx >>> 0), 32); // 94b178: cmp dword ptr [ebp - 8], ebx
        if (!R.zf) { pc = 0x94b194; continue; } // 94b17b: jne 0x94b194
        pc = 0x94b17d; continue;
      case 0x94b17d:
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, 0x1); // 94b17d: mov dword ptr [ebp - 8], 1
        R.esi = (R.logic((R.esi >>> 0) | 0x4000, 32)) | 0; // 94b184: or esi, 0x4000
        pc = 0x94b0b4; continue; // 94b18a: jmp 0x94b0b4
      case 0x94b18f:
        R.logic(((R.ecx >>> 8) & 0xff) & 0xc0, 8); // 94b18f: test ch, 0xc0
        if (R.zf) { pc = 0x94b19b; continue; } // 94b192: je 0x94b19b
        pc = 0x94b194; continue;
      case 0x94b194:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 94b194: xor edx, edx
        pc = 0x94b0b4; continue; // 94b196: jmp 0x94b0b4
      case 0x94b19b:
        R.ecx = ((R.ecx & 0xffff00ff) | (((R.logic(((R.ecx >>> 8) & 0xff) | 0x80, 8)) & 0xff) << 8)) | 0; // 94b19b: or ch, 0x80
        pc = 0x94b0b4; continue; // 94b19e: jmp 0x94b0b4
      case 0x94b1a3:
        R.push(0x1a4); // 94b1a3: push 0x1a4
        R.push(R.m.u32(((R.ebp + 0x10) | 0) >>> 0)); // 94b1a8: push dword ptr [ebp + 0x10]
        R.push((R.ecx >>> 0)); // 94b1ab: push ecx
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 94b1ac: push dword ptr [ebp + 8]
        R.call(0x94fe81, { n: 4, thisEcx: false, calleeClean: false }); // 94b1af: call 0x94fe81
        R.ecx = ((R.eax >>> 0)) | 0; // 94b1b4: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 94b1b6: add esp, 0x10
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 94b1b9: cmp ecx, ebx
        if (!R.cL) { pc = 0x94b1c1; continue; } // 94b1bb: jge 0x94b1c1
        pc = 0x94b1bd; continue;
      case 0x94b1bd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94b1bd: xor eax, eax
        pc = 0x94b1db; continue; // 94b1bf: jmp 0x94b1db
      case 0x94b1c1:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 94b1c1: mov eax, dword ptr [ebp + 0x14]
        R.m.w32(((0xde3144) | 0) >>> 0, R.incdec(R.m.u32(((0xde3144) | 0) >>> 0), 1, 32)); // 94b1c4: inc dword ptr [0xde3144]
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 94b1ca: mov dword ptr [eax + 0xc], esi
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 94b1cd: mov dword ptr [eax + 4], ebx
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 94b1d0: mov dword ptr [eax], ebx
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 94b1d2: mov dword ptr [eax + 8], ebx
        R.m.w32(((R.eax + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 94b1d5: mov dword ptr [eax + 0x1c], ebx
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 94b1d8: mov dword ptr [eax + 0x10], ecx
        pc = 0x94b1db; continue;
      case 0x94b1db:
        R.edi = (R.pop()) | 0; // 94b1db: pop edi
        R.esi = (R.pop()) | 0; // 94b1dc: pop esi
        R.ebx = (R.pop()) | 0; // 94b1dd: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 94b1de: leave 
        return R.ret(0); // 94b1df: ret 
      default: throw new Error(`f_94b070: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
