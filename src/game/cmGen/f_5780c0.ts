// 0x5780c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5780c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5780c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5780c0:
        R.push((R.ebx >>> 0)); // 5780c0: push ebx
        R.push((R.esi >>> 0)); // 5780c1: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5780c2: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5780c4: mov al, 3
        R.ecx = (0x2) | 0; // 5780c6: mov ecx, 2
        R.ebx = (0x1) | 0; // 5780cb: mov ebx, 1
        R.edx = ((R.edx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 5780d0: mov dl, 4
        R.push((R.edi >>> 0)); // 5780d2: push edi
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5780d3: mov word ptr [esi + 0x3c], cx
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5780d7: mov byte ptr [esi + 0xc2], al
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5780dd: mov byte ptr [esi + 0xc3], bl
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5780e3: mov byte ptr [esi + 0xc4], cl
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5780e9: mov byte ptr [esi + 0x42], bl
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5780ec: mov byte ptr [esi + 0xc5], bl
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5780f2: mov byte ptr [esi + 0xc6], cl
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5780f8: mov byte ptr [esi + 0xc7], al
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5780fe: mov byte ptr [esi + 0xbe], al
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 578104: mov byte ptr [esi + 0xbf], dl
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, 0x0); // 57810a: mov byte ptr [esi + 0xc0], 0
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 578111: mov byte ptr [esi + 0xc1], bl
        R.edi = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 578117: mov edi, dword ptr [0x9cf5c4]
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 57811d: mov dword ptr [esi + 0x1c], edi
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 578120: mov edi, dword ptr [esi + 4]
        R.edi = (R.m.u32(((R.edi + 0x5d) | 0) >>> 0)) | 0; // 578123: mov edi, dword ptr [edi + 0x5d]
        R.logic(R.m.u8(((R.edi + 0x11c) | 0) >>> 0) & ((R.edx >>> 0) & 0xff), 8); // 578126: test byte ptr [edi + 0x11c], dl
        if (R.zf) { pc = 0x578139; continue; } // 57812c: je 0x578139
        pc = 0x57812e; continue;
      case 0x57812e:
        R.edx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 57812e: mov edx, dword ptr [0x9cf69c]
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 578134: mov dword ptr [esi + 0x20], edx
        pc = 0x578140; continue; // 578137: jmp 0x578140
      case 0x578139:
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, 0xffffffff); // 578139: mov dword ptr [esi + 0x20], 0xffffffff
        pc = 0x578140; continue;
      case 0x578140:
        R.m.w8(((R.esi + 0x52) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 578140: mov byte ptr [esi + 0x52], cl
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 578143: lea ecx, [esi + 0x3a]
        R.push(0x0); // 578146: push 0
        R.edx = (((R.esi + 0xa9) | 0)) | 0; // 578148: lea edx, [esi + 0xa9]
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 57814e: mov byte ptr [esi + 0x4a], al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 578151: mov eax, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 578153: push ecx
        R.push((R.edx >>> 0)); // 578154: push edx
        R.push(0xffffffff); // 578155: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 578157: mov ecx, esi
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x5); // 578159: mov byte ptr [esi + 0x49], 5
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 57815d: call dword ptr [eax + 0x3c]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 578160: mov dword ptr [esi + 0xba], eax
        R.edi = (R.pop()) | 0; // 578166: pop edi
        R.eax = ((R.ebx >>> 0)) | 0; // 578167: mov eax, ebx
        R.esi = (R.pop()) | 0; // 578169: pop esi
        R.ebx = (R.pop()) | 0; // 57816a: pop ebx
        return R.ret(0); // 57816b: ret 
      default: throw new Error(`f_5780c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
