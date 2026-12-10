// 0x94b307 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94b3e0=3, 94ec37=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94b307(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94b307;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94b307:
        R.push((R.esi >>> 0)); // 94b307: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 94b308: mov esi, dword ptr [esp + 8]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 94b30c: mov eax, dword ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & 0x83, 8); // 94b30f: test al, 0x83
        if (R.zf) { pc = 0x94b3db; continue; } // 94b311: je 0x94b3db
        pc = 0x94b317; continue;
      case 0x94b317:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 94b317: test al, 0x40
        if (!R.zf) { pc = 0x94b3db; continue; } // 94b319: jne 0x94b3db
        pc = 0x94b31f; continue;
      case 0x94b31f:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 94b31f: test al, 2
        if (R.zf) { pc = 0x94b32d; continue; } // 94b321: je 0x94b32d
        pc = 0x94b323; continue;
      case 0x94b323:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x20, 8)) & 0xff) << 0)) | 0; // 94b323: or al, 0x20
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 94b325: mov dword ptr [esi + 0xc], eax
        pc = 0x94b3db; continue; // 94b328: jmp 0x94b3db
      case 0x94b32d:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 94b32d: or al, 1
        R.logic(((R.eax >>> 0) & 0xffff) & 0x10c, 16); // 94b32f: test ax, 0x10c
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 94b333: mov dword ptr [esi + 0xc], eax
        if (!R.zf) { pc = 0x94b341; continue; } // 94b336: jne 0x94b341
        pc = 0x94b338; continue;
      case 0x94b338:
        R.push((R.esi >>> 0)); // 94b338: push esi
        R.call(0x94ec37, { n: 0, thisEcx: false, calleeClean: false }); // 94b339: call 0x94ec37
        R.ecx = (R.pop()) | 0; // 94b33e: pop ecx
        pc = 0x94b346; continue; // 94b33f: jmp 0x94b346
      case 0x94b341:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 94b341: mov eax, dword ptr [esi + 8]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 94b344: mov dword ptr [esi], eax
        pc = 0x94b346; continue;
      case 0x94b346:
        R.push(R.m.u32(((R.esi + 0x18) | 0) >>> 0)); // 94b346: push dword ptr [esi + 0x18]
        R.push(R.m.u32(((R.esi + 0x8) | 0) >>> 0)); // 94b349: push dword ptr [esi + 8]
        R.push(R.m.u32(((R.esi + 0x10) | 0) >>> 0)); // 94b34c: push dword ptr [esi + 0x10]
        R.call(0x94b3e0, { n: 3, thisEcx: false, calleeClean: false }); // 94b34f: call 0x94b3e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 94b354: add esp, 0xc
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 94b357: mov dword ptr [esi + 4], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94b35a: test eax, eax
        if (R.zf) { pc = 0x94b3ca; continue; } // 94b35c: je 0x94b3ca
        pc = 0x94b35e; continue;
      case 0x94b35e:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 94b35e: cmp eax, -1
        if (R.zf) { pc = 0x94b3ca; continue; } // 94b361: je 0x94b3ca
        pc = 0x94b363; continue;
      case 0x94b363:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 94b363: mov edx, dword ptr [esi + 0xc]
        R.logic(((R.edx >>> 0) & 0xff) & 0x82, 8); // 94b366: test dl, 0x82
        if (!R.zf) { pc = 0x94b39f; continue; } // 94b369: jne 0x94b39f
        pc = 0x94b36b; continue;
      case 0x94b36b:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 94b36b: mov ecx, dword ptr [esi + 0x10]
        R.push((R.edi >>> 0)); // 94b36e: push edi
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 94b36f: cmp ecx, -1
        if (R.zf) { pc = 0x94b388; continue; } // 94b372: je 0x94b388
        pc = 0x94b374; continue;
      case 0x94b374:
        R.edi = ((R.ecx >>> 0)) | 0; // 94b374: mov edi, ecx
        R.edi = (R.sar((R.edi >>> 0), 0x5, 32)) | 0; // 94b376: sar edi, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0x1f, 32)) | 0; // 94b379: and ecx, 0x1f
        R.edi = (R.m.u32(((R.edi * 4 + 0xde42e0) | 0) >>> 0)) | 0; // 94b37c: mov edi, dword ptr [edi*4 + 0xde42e0]
        R.edi = (((R.edi + R.ecx * 8) | 0)) | 0; // 94b383: lea edi, [edi + ecx*8]
        pc = 0x94b38d; continue; // 94b386: jmp 0x94b38d
      case 0x94b388:
        R.edi = (0xad91f0) | 0; // 94b388: mov edi, 0xad91f0
        pc = 0x94b38d; continue;
      case 0x94b38d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94b38d: mov cl, byte ptr [edi + 4]
        R.edi = (R.pop()) | 0; // 94b390: pop edi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x82, 8)) & 0xff) << 0)) | 0; // 94b391: and cl, 0x82
        R.sub(((R.ecx >>> 0) & 0xff), 0x82, 8); // 94b394: cmp cl, 0x82
        if (!R.zf) { pc = 0x94b39f; continue; } // 94b397: jne 0x94b39f
        pc = 0x94b399; continue;
      case 0x94b399:
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) | 0x20, 8)) & 0xff) << 8)) | 0; // 94b399: or dh, 0x20
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 94b39c: mov dword ptr [esi + 0xc], edx
        pc = 0x94b39f; continue;
      case 0x94b39f:
        R.sub(R.m.u32(((R.esi + 0x18) | 0) >>> 0), 0x200, 32); // 94b39f: cmp dword ptr [esi + 0x18], 0x200
        if (!R.zf) { pc = 0x94b3bc; continue; } // 94b3a6: jne 0x94b3bc
        pc = 0x94b3a8; continue;
      case 0x94b3a8:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 94b3a8: mov ecx, dword ptr [esi + 0xc]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x8, 8); // 94b3ab: test cl, 8
        if (R.zf) { pc = 0x94b3bc; continue; } // 94b3ae: je 0x94b3bc
        pc = 0x94b3b0; continue;
      case 0x94b3b0:
        R.logic(((R.ecx >>> 8) & 0xff) & 0x4, 8); // 94b3b0: test ch, 4
        if (!R.zf) { pc = 0x94b3bc; continue; } // 94b3b3: jne 0x94b3bc
        pc = 0x94b3b5; continue;
      case 0x94b3b5:
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, 0x1000); // 94b3b5: mov dword ptr [esi + 0x18], 0x1000
        pc = 0x94b3bc; continue;
      case 0x94b3bc:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 94b3bc: mov ecx, dword ptr [esi]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 94b3be: dec eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 94b3bf: mov dword ptr [esi + 4], eax
        R.eax = (R.m.u8(((R.ecx) | 0) >>> 0)) | 0; // 94b3c2: movzx eax, byte ptr [ecx]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 94b3c5: inc ecx
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 94b3c6: mov dword ptr [esi], ecx
        R.esi = (R.pop()) | 0; // 94b3c8: pop esi
        return R.ret(0); // 94b3c9: ret 
      case 0x94b3ca:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 94b3ca: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 94b3cc: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0x10, 32)) | 0; // 94b3ce: and eax, 0x10
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 94b3d1: add eax, 0x10
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, R.logic(R.m.u32(((R.esi + 0xc) | 0) >>> 0) | (R.eax >>> 0), 32)); // 94b3d4: or dword ptr [esi + 0xc], eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.esi + 0x4) | 0) >>> 0) & 0x0, 32)); // 94b3d7: and dword ptr [esi + 4], 0
        pc = 0x94b3db; continue;
      case 0x94b3db:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 94b3db: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 94b3de: pop esi
        return R.ret(0); // 94b3df: ret 
      default: throw new Error(`f_94b307: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
