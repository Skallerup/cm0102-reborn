// 0x6820a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6820a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6820a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6820a0:
        R.eax = (R.m.u32(((0x9eb328) | 0) >>> 0)) | 0; // 6820a0: mov eax, dword ptr [0x9eb328]
        R.push((R.ebx >>> 0)); // 6820a5: push ebx
        R.push((R.ebp >>> 0)); // 6820a6: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6820a7: xor ebp, ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6820a9: mov cl, byte ptr [eax]
        R.push((R.esi >>> 0)); // 6820ab: push esi
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6820ac: test cl, cl
        R.push((R.edi >>> 0)); // 6820ae: push edi
        if (R.zf) { pc = 0x682146; continue; } // 6820af: je 0x682146
        pc = 0x6820b5; continue;
      case 0x6820b5:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6820b5: mov edx, dword ptr [esp + 0x14]
        R.edi = (0x9eb328) | 0; // 6820b9: mov edi, 0x9eb328
        pc = 0x6820be; continue;
      case 0x6820be:
        R.esi = ((R.edx >>> 0)) | 0; // 6820be: mov esi, edx
        pc = 0x6820c0; continue;
      case 0x6820c0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6820c0: mov bl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6820c2: mov cl, bl
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi) | 0) >>> 0), 8); // 6820c4: cmp bl, byte ptr [esi]
        if (!R.zf) { pc = 0x6820e4; continue; } // 6820c6: jne 0x6820e4
        pc = 0x6820c8; continue;
      case 0x6820c8:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6820c8: test cl, cl
        if (R.zf) { pc = 0x6820e0; continue; } // 6820ca: je 0x6820e0
        pc = 0x6820cc; continue;
      case 0x6820cc:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6820cc: mov bl, byte ptr [eax + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6820cf: mov cl, bl
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x1) | 0) >>> 0), 8); // 6820d1: cmp bl, byte ptr [esi + 1]
        if (!R.zf) { pc = 0x6820e4; continue; } // 6820d4: jne 0x6820e4
        pc = 0x6820d6; continue;
      case 0x6820d6:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6820d6: add eax, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 6820d9: add esi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6820dc: test cl, cl
        if (!R.zf) { pc = 0x6820c0; continue; } // 6820de: jne 0x6820c0
        pc = 0x6820e0; continue;
      case 0x6820e0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6820e0: xor eax, eax
        pc = 0x6820e9; continue; // 6820e2: jmp 0x6820e9
      case 0x6820e4:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6820e4: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 6820e6: sbb eax, -1
        pc = 0x6820e9; continue;
      case 0x6820e9:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6820e9: test eax, eax
        if (R.zf) { pc = 0x682100; continue; } // 6820eb: je 0x682100
        pc = 0x6820ed; continue;
      case 0x6820ed:
        R.eax = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 6820ed: mov eax, dword ptr [edi + 0x10]
        R.edi = (R.add((R.edi >>> 0), 0x10, 32)) | 0; // 6820f0: add edi, 0x10
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 6820f3: add ebp, 4
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 6820f6: cmp byte ptr [eax], 0
        if (!R.zf) { pc = 0x6820be; continue; } // 6820f9: jne 0x6820be
        pc = 0x6820fb; continue;
      case 0x6820fb:
        R.edi = (R.pop()) | 0; // 6820fb: pop edi
        R.esi = (R.pop()) | 0; // 6820fc: pop esi
        R.ebp = (R.pop()) | 0; // 6820fd: pop ebp
        R.ebx = (R.pop()) | 0; // 6820fe: pop ebx
        return R.ret(0); // 6820ff: ret 
      case 0x682100:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682100: mov al, byte ptr [esp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 682104: cmp al, 1
        if (!R.zf) { pc = 0x682111; continue; } // 682106: jne 0x682111
        pc = 0x682108; continue;
      case 0x682108:
        R.edi = (R.m.u32(((R.ebp * 4 + 0x9eb32c) | 0) >>> 0)) | 0; // 682108: mov edi, dword ptr [ebp*4 + 0x9eb32c]
        pc = 0x682129; continue; // 68210f: jmp 0x682129
      case 0x682111:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 682111: cmp al, 2
        if (!R.zf) { pc = 0x68211e; continue; } // 682113: jne 0x68211e
        pc = 0x682115; continue;
      case 0x682115:
        R.edi = (R.m.u32(((R.ebp * 4 + 0x9eb330) | 0) >>> 0)) | 0; // 682115: mov edi, dword ptr [ebp*4 + 0x9eb330]
        pc = 0x682129; continue; // 68211c: jmp 0x682129
      case 0x68211e:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 68211e: cmp al, 3
        if (!R.zf) { pc = 0x682146; continue; } // 682120: jne 0x682146
        pc = 0x682122; continue;
      case 0x682122:
        R.edi = (R.m.u32(((R.ebp * 4 + 0x9eb334) | 0) >>> 0)) | 0; // 682122: mov edi, dword ptr [ebp*4 + 0x9eb334]
        pc = 0x682129; continue;
      case 0x682129:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 682129: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68212c: xor eax, eax
        R.str('repne scasb'); // 68212e: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 682130: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 682132: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 682134: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 682136: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 682138: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 68213a: shr ecx, 2
        R.str('rep movsd'); // 68213d: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 68213f: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 682141: and ecx, 3
        R.str('rep movsb'); // 682144: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x682146; continue;
      case 0x682146:
        R.edi = (R.pop()) | 0; // 682146: pop edi
        R.esi = (R.pop()) | 0; // 682147: pop esi
        R.ebp = (R.pop()) | 0; // 682148: pop ebp
        R.ebx = (R.pop()) | 0; // 682149: pop ebx
        return R.ret(0); // 68214a: ret 
      default: throw new Error(`f_6820a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
