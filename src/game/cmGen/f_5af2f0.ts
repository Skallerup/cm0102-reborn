// 0x5af2f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5af2f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5af2f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5af2f0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5af2f0: mov eax, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5af2f4: test eax, eax
        if (R.zf) { pc = 0x5af36e; continue; } // 5af2f6: je 0x5af36e
        pc = 0x5af2f8; continue;
      case 0x5af2f8:
        R.eax = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 5af2f8: mov eax, dword ptr [eax + 0x5d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5af2fb: test eax, eax
        if (R.zf) { pc = 0x5af36e; continue; } // 5af2fd: je 0x5af36e
        pc = 0x5af2ff; continue;
      case 0x5af2ff:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5af2ff: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cf338) | 0) >>> 0)) | 0; // 5af301: mov edx, dword ptr [0x9cf338]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5af307: cmp ecx, edx
        if (!R.zf) { pc = 0x5af318; continue; } // 5af309: jne 0x5af318
        pc = 0x5af30b; continue;
      case 0x5af30b:
        R.sub(R.m.u16(((R.esp + 0x8) | 0) >>> 0), 0x6, 16); // 5af30b: cmp word ptr [esp + 8], 6
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5af311: setne al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5af314: inc eax
        return R.ret(2); // 5af315: ret 8
      case 0x5af318:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5af318: test eax, eax
        if (R.zf) { pc = 0x5af36e; continue; } // 5af31a: je 0x5af36e
        pc = 0x5af31c; continue;
      case 0x5af31c:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5af31c: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf2dc) | 0) >>> 0)) | 0; // 5af31e: mov ecx, dword ptr [0x9cf2dc]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5af324: cmp edx, ecx
        if (!R.zf) { pc = 0x5af335; continue; } // 5af326: jne 0x5af335
        pc = 0x5af328; continue;
      case 0x5af328:
        R.sub(R.m.u16(((R.esp + 0x8) | 0) >>> 0), 0x6, 16); // 5af328: cmp word ptr [esp + 8], 6
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5af32e: setne al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5af331: inc eax
        return R.ret(2); // 5af332: ret 8
      case 0x5af335:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5af335: test eax, eax
        if (R.zf) { pc = 0x5af36e; continue; } // 5af337: je 0x5af36e
        pc = 0x5af339; continue;
      case 0x5af339:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5af339: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cf244) | 0) >>> 0)) | 0; // 5af33b: mov edx, dword ptr [0x9cf244]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5af341: cmp ecx, edx
        if (!R.zf) { pc = 0x5af352; continue; } // 5af343: jne 0x5af352
        pc = 0x5af345; continue;
      case 0x5af345:
        R.sub(R.m.u16(((R.esp + 0x8) | 0) >>> 0), 0x6, 16); // 5af345: cmp word ptr [esp + 8], 6
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5af34b: setne al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5af34e: inc eax
        return R.ret(2); // 5af34f: ret 8
      case 0x5af352:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5af352: test eax, eax
        if (R.zf) { pc = 0x5af36e; continue; } // 5af354: je 0x5af36e
        pc = 0x5af356; continue;
      case 0x5af356:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5af356: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 5af358: mov eax, dword ptr [0x9cf300]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5af35d: cmp edx, eax
        if (!R.zf) { pc = 0x5af36e; continue; } // 5af35f: jne 0x5af36e
        pc = 0x5af361; continue;
      case 0x5af361:
        R.sub(R.m.u16(((R.esp + 0x8) | 0) >>> 0), 0x6, 16); // 5af361: cmp word ptr [esp + 8], 6
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5af367: setne al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5af36a: inc eax
        return R.ret(2); // 5af36b: ret 8
      case 0x5af36e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5af36e: mov ax, word ptr [esp + 8]
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 5af373: cmp ax, 6
        if (R.zf) { pc = 0x5af381; continue; } // 5af377: je 0x5af381
        pc = 0x5af379; continue;
      case 0x5af379:
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 5af379: cmp ax, 5
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5af37d: mov al, 2
        if (!R.zf) { pc = 0x5af383; continue; } // 5af37f: jne 0x5af383
        pc = 0x5af381; continue;
      case 0x5af381:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5af381: mov al, 1
        pc = 0x5af383; continue;
      case 0x5af383:
        return R.ret(2); // 5af383: ret 8
      default: throw new Error(`f_5af2f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
