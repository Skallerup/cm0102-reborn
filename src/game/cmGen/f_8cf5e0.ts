// 0x8cf5e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 418f60=2tc, 53b900=1, 8d2fa0=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cf5e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cf5e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8cf5e0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 8cf5e0: sub esp, 8
        R.push((R.ebx >>> 0)); // 8cf5e3: push ebx
        R.push((R.ebp >>> 0)); // 8cf5e4: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8cf5e5: mov ebp, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 8cf5e9: push esi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8cf5ea: test ebp, ebp
        R.push((R.edi >>> 0)); // 8cf5ec: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 8cf5ed: mov esi, ecx
        if (R.zf) { pc = 0x8cf622; continue; } // 8cf5ef: je 0x8cf622
        pc = 0x8cf5f1; continue;
      case 0x8cf5f1:
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 8cf5f1: mov eax, dword ptr [ebp + 0x1c]
        R.push((R.eax >>> 0)); // 8cf5f4: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 8cf5f5: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cf5fa: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cf5fd: test eax, eax
        if (!R.zf) { pc = 0x8cf622; continue; } // 8cf5ff: jne 0x8cf622
        pc = 0x8cf601; continue;
      case 0x8cf601:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8cf601: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 8cf605: push eax
        R.push((R.ecx >>> 0)); // 8cf606: push ecx
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 8cf607: mov ecx, dword ptr [0xad9c6c]
        R.call(0x418f60, { n: 2, thisEcx: true, calleeClean: true }); // 8cf60d: call 0x418f60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8cf612: test al, al
        if (R.zf) { pc = 0x8cf622; continue; } // 8cf614: je 0x8cf622
        pc = 0x8cf616; continue;
      case 0x8cf616:
        R.edi = (R.pop()) | 0; // 8cf616: pop edi
        R.esi = (R.pop()) | 0; // 8cf617: pop esi
        R.ebp = (R.pop()) | 0; // 8cf618: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 8cf619: mov al, 9
        R.ebx = (R.pop()) | 0; // 8cf61b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cf61c: add esp, 8
        return R.ret(2); // 8cf61f: ret 8
      case 0x8cf622:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 8cf622: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8cf626: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 8cf62a: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8cf62b: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 8cf62f: push eax
        R.push((R.ecx >>> 0)); // 8cf630: push ecx
        R.push((R.ebp >>> 0)); // 8cf631: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 8cf632: mov ecx, esi
        R.call(0x8d2fa0, { n: 4, thisEcx: false, calleeClean: true }); // 8cf634: call 0x8d2fa0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf639: mov dl, byte ptr [esp + 0x20]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 8cf63d: cmp dl, 0xff
        if (R.zf) { pc = 0x8cf67e; continue; } // 8cf640: je 0x8cf67e
        pc = 0x8cf642; continue;
      case 0x8cf642:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8cf642: mov ebx, dword ptr [esp + 0x14]
        R.eax = (((R.esi + 0x8ac) | 0)) | 0; // 8cf646: lea eax, [esi + 0x8ac]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cf64c: mov esi, dword ptr [esp + 0x10]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8cf650: xor edi, edi
        pc = 0x8cf652; continue;
      case 0x8cf652:
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 8cf652: cmp dl, 4
        if (R.zf) { pc = 0x8cf67e; continue; } // 8cf655: je 0x8cf67e
        pc = 0x8cf657; continue;
      case 0x8cf657:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8cf657: mov ecx, dword ptr [eax]
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 8cf659: cmp dl, 2
        if (!R.zf) { pc = 0x8cf66b; continue; } // 8cf65c: jne 0x8cf66b
        pc = 0x8cf65e; continue;
      case 0x8cf65e:
        R.sub(R.m.u32(((R.ecx + 0xe) | 0) >>> 0), (R.esi >>> 0), 32); // 8cf65e: cmp dword ptr [ecx + 0xe], esi
        if (!R.zf) { pc = 0x8cf675; continue; } // 8cf661: jne 0x8cf675
        pc = 0x8cf663; continue;
      case 0x8cf663:
        R.sub(R.m.u8(((R.ecx + 0x12) | 0) >>> 0), 0x2, 8); // 8cf663: cmp byte ptr [ecx + 0x12], 2
        if (R.zf) { pc = 0x8cf68a; continue; } // 8cf667: je 0x8cf68a
        pc = 0x8cf669; continue;
      case 0x8cf669:
        pc = 0x8cf675; continue; // 8cf669: jmp 0x8cf675
      case 0x8cf66b:
        R.sub(R.m.u32(((R.ecx + 0xa) | 0) >>> 0), (R.ebx >>> 0), 32); // 8cf66b: cmp dword ptr [ecx + 0xa], ebx
        if (!R.zf) { pc = 0x8cf675; continue; } // 8cf66e: jne 0x8cf675
        pc = 0x8cf670; continue;
      case 0x8cf670:
        R.sub(R.m.u8(((R.ecx + 0x12) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 8cf670: cmp byte ptr [ecx + 0x12], dl
        if (R.zf) { pc = 0x8cf68a; continue; } // 8cf673: je 0x8cf68a
        pc = 0x8cf675; continue;
      case 0x8cf675:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 8cf675: inc edi
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 8cf676: add eax, 4
        R.sub((R.edi >>> 0), 0x1c, 32); // 8cf679: cmp edi, 0x1c
        if (R.cL) { pc = 0x8cf652; continue; } // 8cf67c: jl 0x8cf652
        pc = 0x8cf67e; continue;
      case 0x8cf67e:
        R.edi = (R.pop()) | 0; // 8cf67e: pop edi
        R.esi = (R.pop()) | 0; // 8cf67f: pop esi
        R.ebp = (R.pop()) | 0; // 8cf680: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8cf681: xor al, al
        R.ebx = (R.pop()) | 0; // 8cf683: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cf684: add esp, 8
        return R.ret(2); // 8cf687: ret 8
      case 0x8cf68a:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8cf68a: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8cf68c: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ebp >>> 0)); // 8cf690: push ebp
        R.push((R.ecx >>> 0)); // 8cf691: push ecx
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8cf692: mov edx, dword ptr [eax]
        R.ecx = ((R.eax >>> 0)) | 0; // 8cf694: mov ecx, eax
        R.callInd(R.m.u32(((R.edx + 0x18) | 0) >>> 0)); // 8cf696: call dword ptr [edx + 0x18]
        R.edi = (R.pop()) | 0; // 8cf699: pop edi
        R.esi = (R.pop()) | 0; // 8cf69a: pop esi
        R.ebp = (R.pop()) | 0; // 8cf69b: pop ebp
        R.ebx = (R.pop()) | 0; // 8cf69c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cf69d: add esp, 8
        return R.ret(2); // 8cf6a0: ret 8
      default: throw new Error(`f_8cf5e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
