// 0x5e81e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e81e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e81e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e81e0:
        R.eax = (R.m.u32(((0x9cd804) | 0) >>> 0)) | 0; // 5e81e0: mov eax, dword ptr [0x9cd804]
        R.push((R.esi >>> 0)); // 5e81e5: push esi
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 5e81e6: sub eax, 0
        if (R.zf) { pc = 0x5e8246; continue; } // 5e81e9: je 0x5e8246
        pc = 0x5e81eb; continue;
      case 0x5e81eb:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5e81eb: dec eax
        if (R.zf) { pc = 0x5e821b; continue; } // 5e81ec: je 0x5e821b
        pc = 0x5e81ee; continue;
      case 0x5e81ee:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5e81ee: dec eax
        if (!R.zf) { pc = 0x5e826f; continue; } // 5e81ef: jne 0x5e826f
        pc = 0x5e81f1; continue;
      case 0x5e81f1:
        R.api('user32.dll!GetCursor'); // 5e81f1: call dword ptr [0x9671c8]
        R.sub((R.eax >>> 0), R.m.u32(((0xaebe20) | 0) >>> 0), 32); // 5e81f7: cmp eax, dword ptr [0xaebe20]
        if (R.zf) { pc = 0x5e826f; continue; } // 5e81fd: je 0x5e826f
        pc = 0x5e81ff; continue;
      case 0x5e81ff:
        R.esi = (0x585ab2) | 0; // 5e81ff: mov esi, dword ptr [0x9671c0]
        R.push(0x0); // 5e8205: push 0
        R.callInd((R.esi >>> 0)); // 5e8207: call esi
        R.eax = (R.m.u32(((0xaebe20) | 0) >>> 0)) | 0; // 5e8209: mov eax, dword ptr [0xaebe20]
        R.push((R.eax >>> 0)); // 5e820e: push eax
        R.api('user32.dll!SetCursor'); // 5e820f: call dword ptr [0x9671bc]
        R.push(0x1); // 5e8215: push 1
        R.callInd((R.esi >>> 0)); // 5e8217: call esi
        R.esi = (R.pop()) | 0; // 5e8219: pop esi
        return R.ret(0); // 5e821a: ret 
      case 0x5e821b:
        R.api('user32.dll!GetCursor'); // 5e821b: call dword ptr [0x9671c8]
        R.sub((R.eax >>> 0), R.m.u32(((0xaebe1c) | 0) >>> 0), 32); // 5e8221: cmp eax, dword ptr [0xaebe1c]
        if (R.zf) { pc = 0x5e826f; continue; } // 5e8227: je 0x5e826f
        pc = 0x5e8229; continue;
      case 0x5e8229:
        R.esi = (0x585ab2) | 0; // 5e8229: mov esi, dword ptr [0x9671c0]
        R.push(0x0); // 5e822f: push 0
        R.callInd((R.esi >>> 0)); // 5e8231: call esi
        R.ecx = (R.m.u32(((0xaebe1c) | 0) >>> 0)) | 0; // 5e8233: mov ecx, dword ptr [0xaebe1c]
        R.push((R.ecx >>> 0)); // 5e8239: push ecx
        R.api('user32.dll!SetCursor'); // 5e823a: call dword ptr [0x9671bc]
        R.push(0x1); // 5e8240: push 1
        R.callInd((R.esi >>> 0)); // 5e8242: call esi
        R.esi = (R.pop()) | 0; // 5e8244: pop esi
        return R.ret(0); // 5e8245: ret 
      case 0x5e8246:
        R.api('user32.dll!GetCursor'); // 5e8246: call dword ptr [0x9671c8]
        R.sub((R.eax >>> 0), R.m.u32(((0xaebe24) | 0) >>> 0), 32); // 5e824c: cmp eax, dword ptr [0xaebe24]
        if (R.zf) { pc = 0x5e826f; continue; } // 5e8252: je 0x5e826f
        pc = 0x5e8254; continue;
      case 0x5e8254:
        R.esi = (0x585ab2) | 0; // 5e8254: mov esi, dword ptr [0x9671c0]
        R.push(0x0); // 5e825a: push 0
        R.callInd((R.esi >>> 0)); // 5e825c: call esi
        R.edx = (R.m.u32(((0xaebe24) | 0) >>> 0)) | 0; // 5e825e: mov edx, dword ptr [0xaebe24]
        R.push((R.edx >>> 0)); // 5e8264: push edx
        R.api('user32.dll!SetCursor'); // 5e8265: call dword ptr [0x9671bc]
        R.push(0x1); // 5e826b: push 1
        R.callInd((R.esi >>> 0)); // 5e826d: call esi
        pc = 0x5e826f; continue;
      case 0x5e826f:
        R.esi = (R.pop()) | 0; // 5e826f: pop esi
        return R.ret(0); // 5e8270: ret 
      default: throw new Error(`f_5e81e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
