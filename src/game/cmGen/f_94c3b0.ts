// 0x94c3b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94c3b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94c3b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94c3b0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 94c3b0: mov ecx, dword ptr [esp + 4]
        R.push((R.edi >>> 0)); // 94c3b4: push edi
        R.logic((R.ecx >>> 0) & 0x3, 32); // 94c3b5: test ecx, 3
        if (R.zf) { pc = 0x94c3cc; continue; } // 94c3bb: je 0x94c3cc
        pc = 0x94c3bd; continue;
      case 0x94c3bd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94c3bd: mov al, byte ptr [ecx]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 94c3bf: inc ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 94c3c0: test al, al
        if (R.zf) { pc = 0x94c3ff; continue; } // 94c3c2: je 0x94c3ff
        pc = 0x94c3c4; continue;
      case 0x94c3c4:
        R.logic((R.ecx >>> 0) & 0x3, 32); // 94c3c4: test ecx, 3
        if (!R.zf) { pc = 0x94c3bd; continue; } // 94c3ca: jne 0x94c3bd
        pc = 0x94c3cc; continue;
      case 0x94c3cc:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 94c3cc: mov eax, dword ptr [ecx]
        R.edx = (0x7efefeff) | 0; // 94c3ce: mov edx, 0x7efefeff
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 94c3d3: add edx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ 0xffffffff, 32)) | 0; // 94c3d5: xor eax, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 94c3d8: xor eax, edx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 94c3da: add ecx, 4
        R.logic((R.eax >>> 0) & 0x81010100, 32); // 94c3dd: test eax, 0x81010100
        if (R.zf) { pc = 0x94c3cc; continue; } // 94c3e2: je 0x94c3cc
        pc = 0x94c3e4; continue;
      case 0x94c3e4:
        R.eax = (R.m.u32(((R.ecx + -0x4) | 0) >>> 0)) | 0; // 94c3e4: mov eax, dword ptr [ecx - 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 94c3e7: test al, al
        if (R.zf) { pc = 0x94c40e; continue; } // 94c3e9: je 0x94c40e
        pc = 0x94c3eb; continue;
      case 0x94c3eb:
        R.logic(((R.eax >>> 8) & 0xff) & ((R.eax >>> 8) & 0xff), 8); // 94c3eb: test ah, ah
        if (R.zf) { pc = 0x94c409; continue; } // 94c3ed: je 0x94c409
        pc = 0x94c3ef; continue;
      case 0x94c3ef:
        R.logic((R.eax >>> 0) & 0xff0000, 32); // 94c3ef: test eax, 0xff0000
        if (R.zf) { pc = 0x94c404; continue; } // 94c3f4: je 0x94c404
        pc = 0x94c3f6; continue;
      case 0x94c3f6:
        R.logic((R.eax >>> 0) & 0xff000000, 32); // 94c3f6: test eax, 0xff000000
        if (R.zf) { pc = 0x94c3ff; continue; } // 94c3fb: je 0x94c3ff
        pc = 0x94c3fd; continue;
      case 0x94c3fd:
        pc = 0x94c3cc; continue; // 94c3fd: jmp 0x94c3cc
      case 0x94c3ff:
        R.edi = (((R.ecx + -0x1) | 0)) | 0; // 94c3ff: lea edi, [ecx - 1]
        pc = 0x94c411; continue; // 94c402: jmp 0x94c411
      case 0x94c404:
        R.edi = (((R.ecx + -0x2) | 0)) | 0; // 94c404: lea edi, [ecx - 2]
        pc = 0x94c411; continue; // 94c407: jmp 0x94c411
      case 0x94c409:
        R.edi = (((R.ecx + -0x3) | 0)) | 0; // 94c409: lea edi, [ecx - 3]
        pc = 0x94c411; continue; // 94c40c: jmp 0x94c411
      case 0x94c40e:
        R.edi = (((R.ecx + -0x4) | 0)) | 0; // 94c40e: lea edi, [ecx - 4]
        pc = 0x94c411; continue;
      case 0x94c411:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 94c411: mov ecx, dword ptr [esp + 0xc]
        R.logic((R.ecx >>> 0) & 0x3, 32); // 94c415: test ecx, 3
        if (R.zf) { pc = 0x94c436; continue; } // 94c41b: je 0x94c436
        pc = 0x94c41d; continue;
      case 0x94c41d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94c41d: mov dl, byte ptr [ecx]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 94c41f: inc ecx
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 94c420: test dl, dl
        if (R.zf) { pc = 0x94c488; continue; } // 94c422: je 0x94c488
        pc = 0x94c424; continue;
      case 0x94c424:
        R.m.w8(((R.edi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 94c424: mov byte ptr [edi], dl
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 94c426: inc edi
        R.logic((R.ecx >>> 0) & 0x3, 32); // 94c427: test ecx, 3
        if (!R.zf) { pc = 0x94c41d; continue; } // 94c42d: jne 0x94c41d
        pc = 0x94c42f; continue;
      case 0x94c42f:
        pc = 0x94c436; continue; // 94c42f: jmp 0x94c436
      case 0x94c431:
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 94c431: mov dword ptr [edi], edx
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 94c433: add edi, 4
        pc = 0x94c436; continue;
      case 0x94c436:
        R.edx = (0x7efefeff) | 0; // 94c436: mov edx, 0x7efefeff
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 94c43b: mov eax, dword ptr [ecx]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 94c43d: add edx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ 0xffffffff, 32)) | 0; // 94c43f: xor eax, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 94c442: xor eax, edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 94c444: mov edx, dword ptr [ecx]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 94c446: add ecx, 4
        R.logic((R.eax >>> 0) & 0x81010100, 32); // 94c449: test eax, 0x81010100
        if (R.zf) { pc = 0x94c431; continue; } // 94c44e: je 0x94c431
        pc = 0x94c450; continue;
      case 0x94c450:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 94c450: test dl, dl
        if (R.zf) { pc = 0x94c488; continue; } // 94c452: je 0x94c488
        pc = 0x94c454; continue;
      case 0x94c454:
        R.logic(((R.edx >>> 8) & 0xff) & ((R.edx >>> 8) & 0xff), 8); // 94c454: test dh, dh
        if (R.zf) { pc = 0x94c47f; continue; } // 94c456: je 0x94c47f
        pc = 0x94c458; continue;
      case 0x94c458:
        R.logic((R.edx >>> 0) & 0xff0000, 32); // 94c458: test edx, 0xff0000
        if (R.zf) { pc = 0x94c472; continue; } // 94c45e: je 0x94c472
        pc = 0x94c460; continue;
      case 0x94c460:
        R.logic((R.edx >>> 0) & 0xff000000, 32); // 94c460: test edx, 0xff000000
        if (R.zf) { pc = 0x94c46a; continue; } // 94c466: je 0x94c46a
        pc = 0x94c468; continue;
      case 0x94c468:
        pc = 0x94c431; continue; // 94c468: jmp 0x94c431
      case 0x94c46a:
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 94c46a: mov dword ptr [edi], edx
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 94c46c: mov eax, dword ptr [esp + 8]
        R.edi = (R.pop()) | 0; // 94c470: pop edi
        return R.ret(0); // 94c471: ret 
      case 0x94c472:
        R.m.w16(((R.edi) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 94c472: mov word ptr [edi], dx
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 94c475: mov eax, dword ptr [esp + 8]
        R.m.w8(((R.edi + 0x2) | 0) >>> 0, 0x0); // 94c479: mov byte ptr [edi + 2], 0
        R.edi = (R.pop()) | 0; // 94c47d: pop edi
        return R.ret(0); // 94c47e: ret 
      case 0x94c47f:
        R.m.w16(((R.edi) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 94c47f: mov word ptr [edi], dx
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 94c482: mov eax, dword ptr [esp + 8]
        R.edi = (R.pop()) | 0; // 94c486: pop edi
        return R.ret(0); // 94c487: ret 
      case 0x94c488:
        R.m.w8(((R.edi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 94c488: mov byte ptr [edi], dl
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 94c48a: mov eax, dword ptr [esp + 8]
        R.edi = (R.pop()) | 0; // 94c48e: pop edi
        return R.ret(0); // 94c48f: ret 
      default: throw new Error(`f_94c3b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
