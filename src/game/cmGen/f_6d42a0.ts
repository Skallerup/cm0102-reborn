// 0x6d42a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 600a50=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d42a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d42a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d42a0:
        R.push((R.ebx >>> 0)); // 6d42a0: push ebx
        R.push((R.esi >>> 0)); // 6d42a1: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6d42a2: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d42a4: mov eax, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d42aa: mov cl, byte ptr [eax + 0x3a]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6d42ad: cmp cl, 1
        if (R.zf) { pc = 0x6d431a; continue; } // 6d42b0: je 0x6d431a
        pc = 0x6d42b2; continue;
      case 0x6d42b2:
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 6d42b2: cmp cl, 9
        if (R.zf) { pc = 0x6d431a; continue; } // 6d42b5: je 0x6d431a
        pc = 0x6d42b7; continue;
      case 0x6d42b7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d42b7: mov bl, byte ptr [esp + 0xc]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d42bb: test bl, bl
        if (R.zf) { pc = 0x6d42c4; continue; } // 6d42bd: je 0x6d42c4
        pc = 0x6d42bf; continue;
      case 0x6d42bf:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d42bf: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d42c7; continue; // 6d42c2: jmp 0x6d42c7
      case 0x6d42c4:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d42c4: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d42c7; continue;
      case 0x6d42c7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d42c7: mov al, byte ptr [eax + 0x40]
        R.push(0x0); // 6d42ca: push 0
        R.push(0x0); // 6d42cc: push 0
        R.push((R.eax >>> 0)); // 6d42ce: push eax
        R.push(0x0); // 6d42cf: push 0
        R.push((R.ecx >>> 0)); // 6d42d1: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6d42d2: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6d42d7: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d42da: test eax, eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d42dc: movsx eax, bl
        if (R.zf) { pc = 0x6d4304; continue; } // 6d42df: je 0x6d4304
        pc = 0x6d42e1; continue;
      case 0x6d42e1:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d42e1: lea ecx, [eax + eax*4]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 6d42e4: add esi, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6d42e6: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d42e9: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6d42eb: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6d42ee: lea edx, [ecx + ecx*4]
        R.eax = (R.m.u32(((R.esi + R.edx * 2 + 0x9766) | 0) >>> 0)) | 0; // 6d42f1: mov eax, dword ptr [esi + edx*2 + 0x9766]
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d42f8: test ah, 0x40
        if (R.zf) { pc = 0x6d431a; continue; } // 6d42fb: je 0x6d431a
        pc = 0x6d42fd; continue;
      case 0x6d42fd:
        R.esi = (R.pop()) | 0; // 6d42fd: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6d42fe: mov al, 1
        R.ebx = (R.pop()) | 0; // 6d4300: pop ebx
        return R.ret(1); // 6d4301: ret 4
      case 0x6d4304:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x1ab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4304: mov al, byte ptr [eax + esi + 0x1ab]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6d430b: cmp al, 3
        if (R.zf) { pc = 0x6d4313; continue; } // 6d430d: je 0x6d4313
        pc = 0x6d430f; continue;
      case 0x6d430f:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6d430f: cmp al, 4
        if (!R.zf) { pc = 0x6d431a; continue; } // 6d4311: jne 0x6d431a
        pc = 0x6d4313; continue;
      case 0x6d4313:
        R.esi = (R.pop()) | 0; // 6d4313: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6d4314: mov al, 1
        R.ebx = (R.pop()) | 0; // 6d4316: pop ebx
        return R.ret(1); // 6d4317: ret 4
      case 0x6d431a:
        R.esi = (R.pop()) | 0; // 6d431a: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d431b: xor al, al
        R.ebx = (R.pop()) | 0; // 6d431d: pop ebx
        return R.ret(1); // 6d431e: ret 4
      default: throw new Error(`f_6d42a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
