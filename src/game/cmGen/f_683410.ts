// 0x683410 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_683410(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x683410;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x683410:
        R.eax = (R.m.u32(((0xb679fc) | 0) >>> 0)) | 0; // 683410: mov eax, dword ptr [0xb679fc]
        R.push((R.ebx >>> 0)); // 683415: push ebx
        R.push((R.esi >>> 0)); // 683416: push esi
        R.push((R.edi >>> 0)); // 683417: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 683418: mov edi, dword ptr [esp + 0x10]
        R.ebx = (R.m.u32(((R.eax + 0xad) | 0) >>> 0)) | 0; // 68341c: mov ebx, dword ptr [eax + 0xad]
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0x0, 32); // 683422: cmp dword ptr [edi], 0
        if (R.zf) { pc = 0x6834e1; continue; } // 683425: je 0x6834e1
        pc = 0x68342b; continue;
      case 0x68342b:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 68342b: mov esi, dword ptr [esp + 0x14]
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x0, 32); // 68342f: cmp dword ptr [esi], 0
        if (R.zf) { pc = 0x6834e1; continue; } // 683432: je 0x6834e1
        pc = 0x683438; continue;
      case 0x683438:
        R.eax = (R.m.u32(((0xb67a00) | 0) >>> 0)) | 0; // 683438: mov eax, dword ptr [0xb67a00]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68343d: test eax, eax
        if (R.zf) { pc = 0x68345b; continue; } // 68343f: je 0x68345b
        pc = 0x683441; continue;
      case 0x683441:
        R.push((R.esi >>> 0)); // 683441: push esi
        R.push((R.edi >>> 0)); // 683442: push edi
        R.callInd((R.eax >>> 0)); // 683443: call eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 683445: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 683448: test eax, eax
        if (R.zf) { pc = 0x68345b; continue; } // 68344a: je 0x68345b
        pc = 0x68344c; continue;
      case 0x68344c:
        R.push((R.esi >>> 0)); // 68344c: push esi
        R.push((R.edi >>> 0)); // 68344d: push edi
        R.callInd(R.m.u32(((0xb67a00) | 0) >>> 0)); // 68344e: call dword ptr [0xb67a00]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 683454: add esp, 8
        R.edi = (R.pop()) | 0; // 683457: pop edi
        R.esi = (R.pop()) | 0; // 683458: pop esi
        R.ebx = (R.pop()) | 0; // 683459: pop ebx
        return R.ret(0); // 68345a: ret 
      case 0x68345b:
        R.eax = (((R.ebx * 8) | 0)) | 0; // 68345b: lea eax, [ebx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 683462: sub eax, ebx
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 683464: shl eax, 1
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683466: mov cx, word ptr [eax + edi + 0x19]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.esi + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68346b: mov dx, word ptr [eax + esi + 0x19]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 683470: cmp cx, dx
        if (R.zf) { pc = 0x683481; continue; } // 683473: je 0x683481
        pc = 0x683475; continue;
      case 0x683475:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 683475: movsx eax, dx
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 683478: movsx ecx, cx
        R.edi = (R.pop()) | 0; // 68347b: pop edi
        R.esi = (R.pop()) | 0; // 68347c: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 68347d: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 68347f: pop ebx
        return R.ret(0); // 683480: ret 
      case 0x683481:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 683481: mov cl, byte ptr [eax + edi + 0x11]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 683485: test cl, cl
        if (!R.zf) { pc = 0x6834a7; continue; } // 683487: jne 0x6834a7
        pc = 0x683489; continue;
      case 0x683489:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 683489: mov cl, byte ptr [eax + esi + 0x11]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 68348d: test cl, cl
        if (!R.zf) { pc = 0x6834a7; continue; } // 68348f: jne 0x6834a7
        pc = 0x683491; continue;
      case 0x683491:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 683491: mov edi, dword ptr [edi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 683493: test edi, edi
        if (R.zf) { pc = 0x6834e1; continue; } // 683495: je 0x6834e1
        pc = 0x683497; continue;
      case 0x683497:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 683497: mov esi, dword ptr [esi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 683499: test esi, esi
        if (R.zf) { pc = 0x6834e1; continue; } // 68349b: je 0x6834e1
        pc = 0x68349d; continue;
      case 0x68349d:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 68349d: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68349f: mov ecx, dword ptr [esi]
        R.edi = (R.pop()) | 0; // 6834a1: pop edi
        R.esi = (R.pop()) | 0; // 6834a2: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6834a3: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 6834a5: pop ebx
        return R.ret(0); // 6834a6: ret 
      case 0x6834a7:
        R.edx = (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6834a7: movsx edx, byte ptr [edi + 4]
        R.eax = (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6834ab: movsx eax, byte ptr [esi + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6834af: sub eax, edx
        if (!R.zf) { pc = 0x6834e3; continue; } // 6834b1: jne 0x6834e3
        pc = 0x6834b3; continue;
      case 0x6834b3:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6834b3: mov esi, dword ptr [esi]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6834b5: mov eax, dword ptr [edi]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 6834b7: add esi, 4
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6834ba: add eax, 4
        pc = 0x6834bd; continue;
      case 0x6834bd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6834bd: mov dl, byte ptr [eax]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6834bf: mov bl, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6834c1: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6834c3: cmp dl, bl
        if (!R.zf) { pc = 0x6834e7; continue; } // 6834c5: jne 0x6834e7
        pc = 0x6834c7; continue;
      case 0x6834c7:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6834c7: test cl, cl
        if (R.zf) { pc = 0x6834e1; continue; } // 6834c9: je 0x6834e1
        pc = 0x6834cb; continue;
      case 0x6834cb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6834cb: mov dl, byte ptr [eax + 1]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6834ce: mov bl, byte ptr [esi + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6834d1: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6834d3: cmp dl, bl
        if (!R.zf) { pc = 0x6834e7; continue; } // 6834d5: jne 0x6834e7
        pc = 0x6834d7; continue;
      case 0x6834d7:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6834d7: add eax, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 6834da: add esi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6834dd: test cl, cl
        if (!R.zf) { pc = 0x6834bd; continue; } // 6834df: jne 0x6834bd
        pc = 0x6834e1; continue;
      case 0x6834e1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6834e1: xor eax, eax
        pc = 0x6834e3; continue;
      case 0x6834e3:
        R.edi = (R.pop()) | 0; // 6834e3: pop edi
        R.esi = (R.pop()) | 0; // 6834e4: pop esi
        R.ebx = (R.pop()) | 0; // 6834e5: pop ebx
        return R.ret(0); // 6834e6: ret 
      case 0x6834e7:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6834e7: sbb eax, eax
        R.edi = (R.pop()) | 0; // 6834e9: pop edi
        R.esi = (R.pop()) | 0; // 6834ea: pop esi
        R.ebx = (R.pop()) | 0; // 6834eb: pop ebx
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 6834ec: sbb eax, -1
        return R.ret(0); // 6834ef: ret 
      default: throw new Error(`f_683410: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
