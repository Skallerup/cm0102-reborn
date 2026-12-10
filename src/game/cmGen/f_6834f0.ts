// 0x6834f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6834f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6834f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6834f0:
        R.push((R.ebx >>> 0)); // 6834f0: push ebx
        R.push((R.ebp >>> 0)); // 6834f1: push ebp
        R.push((R.esi >>> 0)); // 6834f2: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6834f3: mov esi, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 6834f7: push edi
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x0, 32); // 6834f8: cmp dword ptr [esi], 0
        if (R.zf) { pc = 0x68359b; continue; } // 6834fb: je 0x68359b
        pc = 0x683501; continue;
      case 0x683501:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 683501: mov edx, dword ptr [esp + 0x18]
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), 0x0, 32); // 683505: cmp dword ptr [edx], 0
        if (R.zf) { pc = 0x68359b; continue; } // 683508: je 0x68359b
        pc = 0x68350e; continue;
      case 0x68350e:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68350e: mov cx, word ptr [esi + 0x19]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683512: mov ax, word ptr [edx + 0x19]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 683516: cmp cx, ax
        if (R.zf) { pc = 0x683528; continue; } // 683519: je 0x683528
        pc = 0x68351b; continue;
      case 0x68351b:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68351b: movsx eax, ax
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68351e: movsx ecx, cx
        pc = 0x683521; continue;
      case 0x683521:
        R.edi = (R.pop()) | 0; // 683521: pop edi
        R.esi = (R.pop()) | 0; // 683522: pop esi
        R.ebp = (R.pop()) | 0; // 683523: pop ebp
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 683524: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 683526: pop ebx
        return R.ret(0); // 683527: ret 
      case 0x683528:
        R.eax = (R.m.u32(((0xb679fc) | 0) >>> 0)) | 0; // 683528: mov eax, dword ptr [0xb679fc]
        R.ebx = (0xffffff3b) | 0; // 68352d: mov ebx, 0xffffff3b
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 683532: sub ebx, eax
        R.edi = (((R.eax + 0xc5) | 0)) | 0; // 683534: lea edi, [eax + 0xc5]
        pc = 0x68353a; continue;
      case 0x68353a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68353a: mov al, byte ptr [edi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 68353c: test al, al
        if (R.zf) { pc = 0x68359b; continue; } // 68353e: je 0x68359b
        pc = 0x683540; continue;
      case 0x683540:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 683540: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 683543: dec eax
        R.sub((R.eax >>> 0), 0x4, 32); // 683544: cmp eax, 4
        if (!R.cBE) { pc = 0x683592; continue; } // 683547: ja 0x683592
        pc = 0x683549; continue;
      case 0x683549:
        pc = [0x683550, 0x68356a, 0x683586, 0x683592, 0x683578][R.eax >>> 0]; continue; // 683549: jmp dword ptr [eax*4 + 0x6835a4]
      case 0x683550:
        R.eax = (((R.m.u16(((R.esi + 0x17) | 0) >>> 0)) << 16 >> 16)) | 0; // 683550: movsx eax, word ptr [esi + 0x17]
        R.ecx = (((R.m.u16(((R.esi + 0x15) | 0) >>> 0)) << 16 >> 16)) | 0; // 683554: movsx ecx, word ptr [esi + 0x15]
        R.ebp = (((R.m.u16(((R.edx + 0x17) | 0) >>> 0)) << 16 >> 16)) | 0; // 683558: movsx ebp, word ptr [edx + 0x17]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68355c: sub ecx, eax
        R.eax = (((R.m.u16(((R.edx + 0x15) | 0) >>> 0)) << 16 >> 16)) | 0; // 68355e: movsx eax, word ptr [edx + 0x15]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 683562: sub eax, ebp
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 683564: cmp ecx, eax
        if (!R.zf) { pc = 0x683521; continue; } // 683566: jne 0x683521
        pc = 0x683568; continue;
      case 0x683568:
        pc = 0x683592; continue; // 683568: jmp 0x683592
      case 0x68356a:
        R.ecx = (((R.m.u16(((R.esi + 0x15) | 0) >>> 0)) << 16 >> 16)) | 0; // 68356a: movsx ecx, word ptr [esi + 0x15]
        R.eax = (((R.m.u16(((R.edx + 0x15) | 0) >>> 0)) << 16 >> 16)) | 0; // 68356e: movsx eax, word ptr [edx + 0x15]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 683572: cmp ecx, eax
        if (!R.zf) { pc = 0x683521; continue; } // 683574: jne 0x683521
        pc = 0x683576; continue;
      case 0x683576:
        pc = 0x683592; continue; // 683576: jmp 0x683592
      case 0x683578:
        R.ecx = (((R.m.u16(((R.esi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 683578: movsx ecx, word ptr [esi + 0x31]
        R.eax = (((R.m.u16(((R.edx + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 68357c: movsx eax, word ptr [edx + 0x31]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 683580: cmp ecx, eax
        if (!R.zf) { pc = 0x683521; continue; } // 683582: jne 0x683521
        pc = 0x683584; continue;
      case 0x683584:
        pc = 0x683592; continue; // 683584: jmp 0x683592
      case 0x683586:
        R.ecx = (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 683586: movsx ecx, byte ptr [esi + 0x12]
        R.eax = (((R.m.u8(((R.edx + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 68358a: movsx eax, byte ptr [edx + 0x12]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 68358e: cmp ecx, eax
        if (!R.zf) { pc = 0x683521; continue; } // 683590: jne 0x683521
        pc = 0x683592; continue;
      case 0x683592:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 683592: inc edi
        R.ecx = (((R.ebx + R.edi) | 0)) | 0; // 683593: lea ecx, [ebx + edi]
        R.sub((R.ecx >>> 0), 0x4, 32); // 683596: cmp ecx, 4
        if (R.cL) { pc = 0x68353a; continue; } // 683599: jl 0x68353a
        pc = 0x68359b; continue;
      case 0x68359b:
        R.edi = (R.pop()) | 0; // 68359b: pop edi
        R.esi = (R.pop()) | 0; // 68359c: pop esi
        R.ebp = (R.pop()) | 0; // 68359d: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68359e: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6835a0: pop ebx
        return R.ret(0); // 6835a1: ret 
      default: throw new Error(`f_6834f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
