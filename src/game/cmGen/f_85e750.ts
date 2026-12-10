// 0x85e750 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 43f460=1tc, 441c10=5, 66f4e0=3, 944c9f=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85e750(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85e750;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x85e750:
        R.push(0xffffffff); // 85e750: push -1
        R.push(0x962a0b); // 85e752: push 0x962a0b
        R.eax = (0) | 0; // 85e757: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 85e75d: push eax
        /* fs */ // 85e75e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xd0, 32)) | 0; // 85e765: sub esp, 0xd0
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 85e76b: mov eax, dword ptr [ecx + 0xc]
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 85e76e: mov dword ptr [esp], eax
        R.ecx = (R.m.u32(((0xae3138) | 0) >>> 0)) | 0; // 85e772: mov ecx, dword ptr [0xae3138]
        R.m.w32(((R.esp + 0xd8) | 0) >>> 0, 0x0); // 85e778: mov dword ptr [esp + 0xd8], 0
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 85e783: mov ecx, dword ptr [ecx + 4]
        R.logic((R.ecx >>> 0) & 0x200000, 32); // 85e786: test ecx, 0x200000
        if (R.zf) { pc = 0x85e796; continue; } // 85e78c: je 0x85e796
        pc = 0x85e78e; continue;
      case 0x85e78e:
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 85e78e: mov dword ptr [esp], eax
        R.eax = ((R.eax & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 85e792: mov al, 8
        pc = 0x85e7bc; continue; // 85e794: jmp 0x85e7bc
      case 0x85e796:
        R.logic((R.ecx >>> 0) & 0x400000, 32); // 85e796: test ecx, 0x400000
        if (R.zf) { pc = 0x85e7ad; continue; } // 85e79c: je 0x85e7ad
        pc = 0x85e79e; continue;
      case 0x85e79e:
        R.edx = (((R.eax * 4) | 0)) | 0; // 85e79e: lea edx, [eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 85e7a5: mov al, 8
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 85e7a7: mov dword ptr [esp], edx
        pc = 0x85e7bc; continue; // 85e7ab: jmp 0x85e7bc
      case 0x85e7ad:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 85e7ad: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 85e7b0: lea edx, [eax + ecx*4]
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 85e7b3: mov al, 4
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 85e7b5: shl edx, 2
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 85e7b8: mov dword ptr [esp], edx
        pc = 0x85e7bc; continue;
      case 0x85e7bc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xe8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85e7bc: mov dl, byte ptr [esp + 0xe8]
        R.ecx = (((R.esp) | 0)) | 0; // 85e7c3: lea ecx, [esp]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85e7c7: or al, dl
        R.m.w8(((R.esp + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85e7c9: mov byte ptr [esp + 4], al
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 85e7cd: mov eax, dword ptr [esp + 4]
        R.push((R.eax >>> 0)); // 85e7d1: push eax
        R.push((R.eax >>> 0)); // 85e7d2: push eax
        R.call(0x43f460, { n: 1, thisEcx: true, calleeClean: true }); // 85e7d3: call 0x43f460
        R.push((R.edx >>> 0)); // 85e7d8: push edx
        R.push((R.eax >>> 0)); // 85e7d9: push eax
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 85e7da: lea eax, [esp + 0x14]
        R.push(0xc8); // 85e7de: push 0xc8
        R.push((R.eax >>> 0)); // 85e7e3: push eax
        R.call(0x441c10, { n: 5, thisEcx: false, calleeClean: false }); // 85e7e4: call 0x441c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85e7e9: mov al, byte ptr [esp + 0xf8]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85e7f0: add esp, 0x14
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85e7f3: test al, al
        if (!R.zf) { pc = 0x85e813; continue; } // 85e7f5: jne 0x85e813
        pc = 0x85e7f7; continue;
      case 0x85e7f7:
        R.edx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 85e7f7: mov edx, dword ptr [esp + 0xe0]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 85e7fe: lea ecx, [esp + 8]
        R.push((R.ecx >>> 0)); // 85e802: push ecx
        R.push(0x991944); // 85e803: push 0x991944
        R.push((R.edx >>> 0)); // 85e808: push edx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 85e809: call 0x944c9f
        pc = 0x85e8c8; continue; // 85e80e: jmp 0x85e8c8
      case 0x85e813:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 85e813: cmp al, 2
        if (!R.zf) { pc = 0x85e86b; continue; } // 85e815: jne 0x85e86b
        pc = 0x85e817; continue;
      case 0x85e817:
        R.eax = (R.m.u32(((0xae3138) | 0) >>> 0)) | 0; // 85e817: mov eax, dword ptr [0xae3138]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 85e81c: mov eax, dword ptr [eax + 4]
        R.logic((R.eax >>> 0) & 0x200000, 32); // 85e81f: test eax, 0x200000
        if (R.zf) { pc = 0x85e83d; continue; } // 85e824: je 0x85e83d
        pc = 0x85e826; continue;
      case 0x85e826:
        R.edx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 85e826: mov edx, dword ptr [esp + 0xe0]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 85e82d: lea ecx, [esp + 8]
        R.push((R.ecx >>> 0)); // 85e831: push ecx
        R.push(0xa836c4); // 85e832: push 0xa836c4
        R.push((R.edx >>> 0)); // 85e837: push edx
        pc = 0x85e8c3; continue; // 85e838: jmp 0x85e8c3
      case 0x85e83d:
        R.logic((R.eax >>> 0) & 0x400000, 32); // 85e83d: test eax, 0x400000
        if (R.zf) { pc = 0x85e850; continue; } // 85e842: je 0x85e850
        pc = 0x85e844; continue;
      case 0x85e844:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 85e844: lea eax, [esp + 8]
        R.push((R.eax >>> 0)); // 85e848: push eax
        R.push(0xa836ac); // 85e849: push 0xa836ac
        pc = 0x85e8bb; continue; // 85e84e: jmp 0x85e8bb
      case 0x85e850:
        R.logic((R.eax >>> 0) & 0x800000, 32); // 85e850: test eax, 0x800000
        if (R.zf) { pc = 0x85e8cb; continue; } // 85e855: je 0x85e8cb
        pc = 0x85e857; continue;
      case 0x85e857:
        R.eax = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 85e857: mov eax, dword ptr [esp + 0xe0]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 85e85e: lea edx, [esp + 8]
        R.push((R.edx >>> 0)); // 85e862: push edx
        R.push(0xa83694); // 85e863: push 0xa83694
        R.push((R.eax >>> 0)); // 85e868: push eax
        pc = 0x85e8c3; continue; // 85e869: jmp 0x85e8c3
      case 0x85e86b:
        R.ecx = (R.m.u32(((0xae3138) | 0) >>> 0)) | 0; // 85e86b: mov ecx, dword ptr [0xae3138]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 85e871: mov eax, dword ptr [ecx + 4]
        R.logic((R.eax >>> 0) & 0x200000, 32); // 85e874: test eax, 0x200000
        if (R.zf) { pc = 0x85e88f; continue; } // 85e879: je 0x85e88f
        pc = 0x85e87b; continue;
      case 0x85e87b:
        R.eax = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 85e87b: mov eax, dword ptr [esp + 0xe0]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 85e882: lea edx, [esp + 8]
        R.push((R.edx >>> 0)); // 85e886: push edx
        R.push(0xa83678); // 85e887: push 0xa83678
        R.push((R.eax >>> 0)); // 85e88c: push eax
        pc = 0x85e8c3; continue; // 85e88d: jmp 0x85e8c3
      case 0x85e88f:
        R.logic((R.eax >>> 0) & 0x400000, 32); // 85e88f: test eax, 0x400000
        if (R.zf) { pc = 0x85e8aa; continue; } // 85e894: je 0x85e8aa
        pc = 0x85e896; continue;
      case 0x85e896:
        R.edx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 85e896: mov edx, dword ptr [esp + 0xe0]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 85e89d: lea ecx, [esp + 8]
        R.push((R.ecx >>> 0)); // 85e8a1: push ecx
        R.push(0xa8365c); // 85e8a2: push 0xa8365c
        R.push((R.edx >>> 0)); // 85e8a7: push edx
        pc = 0x85e8c3; continue; // 85e8a8: jmp 0x85e8c3
      case 0x85e8aa:
        R.logic((R.eax >>> 0) & 0x800000, 32); // 85e8aa: test eax, 0x800000
        if (R.zf) { pc = 0x85e8cb; continue; } // 85e8af: je 0x85e8cb
        pc = 0x85e8b1; continue;
      case 0x85e8b1:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 85e8b1: lea eax, [esp + 8]
        R.push((R.eax >>> 0)); // 85e8b5: push eax
        R.push(0xa83640); // 85e8b6: push 0xa83640
        pc = 0x85e8bb; continue;
      case 0x85e8bb:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 85e8bb: mov ecx, dword ptr [esp + 0xe8]
        R.push((R.ecx >>> 0)); // 85e8c2: push ecx
        pc = 0x85e8c3; continue;
      case 0x85e8c3:
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 85e8c3: call 0x66f4e0
        pc = 0x85e8c8; continue;
      case 0x85e8c8:
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 85e8c8: add esp, 0xc
        pc = 0x85e8cb; continue;
      case 0x85e8cb:
        R.ecx = (R.m.u32(((R.esp + 0xd0) | 0) >>> 0)) | 0; // 85e8cb: mov ecx, dword ptr [esp + 0xd0]
        /* fs */ // 85e8d2: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xdc, 32)) | 0; // 85e8d9: add esp, 0xdc
        return R.ret(3); // 85e8df: ret 0xc
      default: throw new Error(`f_85e750: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
