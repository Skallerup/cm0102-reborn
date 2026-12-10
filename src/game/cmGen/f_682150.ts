// 0x682150 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_682150(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x682150;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x682150:
        R.eax = (R.m.u32(((0x9eb7ac) | 0) >>> 0)) | 0; // 682150: mov eax, dword ptr [0x9eb7ac]
        R.push((R.ebx >>> 0)); // 682155: push ebx
        R.push((R.ebp >>> 0)); // 682156: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 682157: xor ebp, ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682159: mov cl, byte ptr [eax]
        R.push((R.esi >>> 0)); // 68215b: push esi
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 68215c: test cl, cl
        R.push((R.edi >>> 0)); // 68215e: push edi
        if (R.zf) { pc = 0x6821f6; continue; } // 68215f: je 0x6821f6
        pc = 0x682165; continue;
      case 0x682165:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 682165: mov edx, dword ptr [esp + 0x14]
        R.edi = (0x9eb7ac) | 0; // 682169: mov edi, 0x9eb7ac
        pc = 0x68216e; continue;
      case 0x68216e:
        R.esi = ((R.edx >>> 0)) | 0; // 68216e: mov esi, edx
        pc = 0x682170; continue;
      case 0x682170:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682170: mov bl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 682172: mov cl, bl
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi) | 0) >>> 0), 8); // 682174: cmp bl, byte ptr [esi]
        if (!R.zf) { pc = 0x682194; continue; } // 682176: jne 0x682194
        pc = 0x682178; continue;
      case 0x682178:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 682178: test cl, cl
        if (R.zf) { pc = 0x682190; continue; } // 68217a: je 0x682190
        pc = 0x68217c; continue;
      case 0x68217c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68217c: mov bl, byte ptr [eax + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 68217f: mov cl, bl
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x1) | 0) >>> 0), 8); // 682181: cmp bl, byte ptr [esi + 1]
        if (!R.zf) { pc = 0x682194; continue; } // 682184: jne 0x682194
        pc = 0x682186; continue;
      case 0x682186:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 682186: add eax, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 682189: add esi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 68218c: test cl, cl
        if (!R.zf) { pc = 0x682170; continue; } // 68218e: jne 0x682170
        pc = 0x682190; continue;
      case 0x682190:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 682190: xor eax, eax
        pc = 0x682199; continue; // 682192: jmp 0x682199
      case 0x682194:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 682194: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 682196: sbb eax, -1
        pc = 0x682199; continue;
      case 0x682199:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 682199: test eax, eax
        if (R.zf) { pc = 0x6821b0; continue; } // 68219b: je 0x6821b0
        pc = 0x68219d; continue;
      case 0x68219d:
        R.eax = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 68219d: mov eax, dword ptr [edi + 0x10]
        R.edi = (R.add((R.edi >>> 0), 0x10, 32)) | 0; // 6821a0: add edi, 0x10
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 6821a3: add ebp, 4
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 6821a6: cmp byte ptr [eax], 0
        if (!R.zf) { pc = 0x68216e; continue; } // 6821a9: jne 0x68216e
        pc = 0x6821ab; continue;
      case 0x6821ab:
        R.edi = (R.pop()) | 0; // 6821ab: pop edi
        R.esi = (R.pop()) | 0; // 6821ac: pop esi
        R.ebp = (R.pop()) | 0; // 6821ad: pop ebp
        R.ebx = (R.pop()) | 0; // 6821ae: pop ebx
        return R.ret(0); // 6821af: ret 
      case 0x6821b0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6821b0: mov al, byte ptr [esp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6821b4: cmp al, 1
        if (!R.zf) { pc = 0x6821c1; continue; } // 6821b6: jne 0x6821c1
        pc = 0x6821b8; continue;
      case 0x6821b8:
        R.edi = (R.m.u32(((R.ebp * 4 + 0x9eb7b0) | 0) >>> 0)) | 0; // 6821b8: mov edi, dword ptr [ebp*4 + 0x9eb7b0]
        pc = 0x6821d9; continue; // 6821bf: jmp 0x6821d9
      case 0x6821c1:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6821c1: cmp al, 2
        if (!R.zf) { pc = 0x6821ce; continue; } // 6821c3: jne 0x6821ce
        pc = 0x6821c5; continue;
      case 0x6821c5:
        R.edi = (R.m.u32(((R.ebp * 4 + 0x9eb7b4) | 0) >>> 0)) | 0; // 6821c5: mov edi, dword ptr [ebp*4 + 0x9eb7b4]
        pc = 0x6821d9; continue; // 6821cc: jmp 0x6821d9
      case 0x6821ce:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6821ce: cmp al, 3
        if (!R.zf) { pc = 0x6821f6; continue; } // 6821d0: jne 0x6821f6
        pc = 0x6821d2; continue;
      case 0x6821d2:
        R.edi = (R.m.u32(((R.ebp * 4 + 0x9eb7b8) | 0) >>> 0)) | 0; // 6821d2: mov edi, dword ptr [ebp*4 + 0x9eb7b8]
        pc = 0x6821d9; continue;
      case 0x6821d9:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6821d9: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6821dc: xor eax, eax
        R.str('repne scasb'); // 6821de: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 6821e0: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6821e2: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 6821e4: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 6821e6: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 6821e8: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 6821ea: shr ecx, 2
        R.str('rep movsd'); // 6821ed: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 6821ef: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 6821f1: and ecx, 3
        R.str('rep movsb'); // 6821f4: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x6821f6; continue;
      case 0x6821f6:
        R.edi = (R.pop()) | 0; // 6821f6: pop edi
        R.esi = (R.pop()) | 0; // 6821f7: pop esi
        R.ebp = (R.pop()) | 0; // 6821f8: pop ebp
        R.ebx = (R.pop()) | 0; // 6821f9: pop ebx
        return R.ret(0); // 6821fa: ret 
      default: throw new Error(`f_682150: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
