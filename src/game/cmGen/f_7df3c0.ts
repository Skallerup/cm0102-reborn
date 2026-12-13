// 0x7df3c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 556d00=2tc, 55cb20=4tc, 7e9050=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7df3c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7df3c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7df3c0:
        R.push((R.ebp >>> 0)); // 7df3c0: push ebp
        R.push((R.esi >>> 0)); // 7df3c1: push esi
        R.push((R.edi >>> 0)); // 7df3c2: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 7df3c3: mov edi, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7df3c5: xor ebp, ebp
        R.eax = (R.m.u32(((R.edi + 0x13) | 0) >>> 0)) | 0; // 7df3c7: mov eax, dword ptr [edi + 0x13]
        R.esi = (R.m.u32(((R.edi + 0xb) | 0) >>> 0)) | 0; // 7df3ca: mov esi, dword ptr [edi + 0xb]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7df3cd: test eax, eax
        if (R.cLE) { pc = 0x7df46f; continue; } // 7df3cf: jle 0x7df46f
        pc = 0x7df3d5; continue;
      case 0x7df3d5:
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7df3d5: mov ecx, dword ptr [0xae28f0]
        R.push((R.ebx >>> 0)); // 7df3db: push ebx
        pc = 0x7df3dc; continue;
      case 0x7df3dc:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7df3dc: mov edx, dword ptr [esi]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 7df3de: cmp edx, -1
        if (R.zf) { pc = 0x7df45f; continue; } // 7df3e1: je 0x7df45f
        pc = 0x7df3e3; continue;
      case 0x7df3e3:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7df3e3: mov ax, word ptr [esi + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 7df3e7: cmp ax, 0xffff
        if (!R.zf) { pc = 0x7df40e; continue; } // 7df3eb: jne 0x7df40e
        pc = 0x7df3ed; continue;
      case 0x7df3ed:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7df3ed: mov bl, byte ptr [esi + 4]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7df3f0: test bl, bl
        if (!R.zf) { pc = 0x7df408; continue; } // 7df3f2: jne 0x7df408
        pc = 0x7df3f4; continue;
      case 0x7df3f4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7df3f4: mov bl, byte ptr [esi + 5]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7df3f7: test bl, bl
        if (!R.zf) { pc = 0x7df408; continue; } // 7df3f9: jne 0x7df408
        pc = 0x7df3fb; continue;
      case 0x7df3fb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7df3fb: mov al, byte ptr [edi + 5]
        R.push(0xffffffff); // 7df3fe: push -1
        R.push((R.eax >>> 0)); // 7df400: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7df401: mov al, byte ptr [edi + 4]
        R.push((R.eax >>> 0)); // 7df404: push eax
        R.push((R.edx >>> 0)); // 7df405: push edx
        pc = 0x7df44e; continue; // 7df406: jmp 0x7df44e
      case 0x7df408:
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 7df408: cmp ax, 0xffff
        if (R.zf) { pc = 0x7df45f; continue; } // 7df40c: je 0x7df45f
        pc = 0x7df40e; continue;
      case 0x7df40e:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7df40e: movsx eax, ax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7df411: xor ebx, ebx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7df413: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 7df416: mov eax, dword ptr [ecx + 4]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx * 4 + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7df419: mov bx, word ptr [eax + edx*4 + 6]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7df41e: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7df420: mov dx, word ptr [0xae2c92]
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 7df427: sub edx, ebx
        R.sub((R.edx >>> 0), 0x4, 32); // 7df429: cmp edx, 4
        if (R.cL) { pc = 0x7df45f; continue; } // 7df42c: jl 0x7df45f
        pc = 0x7df42e; continue;
      case 0x7df42e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7df42e: mov ax, word ptr [esi + 6]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7df432: mov edx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 7df434: push eax
        R.push((R.edx >>> 0)); // 7df435: push edx
        R.call(0x556d00, { n: 2, thisEcx: true, calleeClean: true }); // 7df436: call 0x556d00
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7df43b: mov al, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7df43e: mov cl, byte ptr [edi + 4]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7df441: mov edx, dword ptr [esi]
        R.push(0xffffffff); // 7df443: push -1
        R.push((R.eax >>> 0)); // 7df445: push eax
        R.push((R.ecx >>> 0)); // 7df446: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7df447: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7df44d: push edx
        pc = 0x7df44e; continue;
      case 0x7df44e:
        R.call(0x55cb20, { n: 4, thisEcx: true, calleeClean: true }); // 7df44e: call 0x55cb20
        R.m.w32(((R.esi) | 0) >>> 0, 0xffffffff); // 7df453: mov dword ptr [esi], 0xffffffff
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7df459: mov ecx, dword ptr [0xae28f0]
        pc = 0x7df45f; continue;
      case 0x7df45f:
        R.eax = (R.m.u32(((R.edi + 0x13) | 0) >>> 0)) | 0; // 7df45f: mov eax, dword ptr [edi + 0x13]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 7df462: inc ebp
        R.esi = (R.add((R.esi >>> 0), 0xe, 32)) | 0; // 7df463: add esi, 0xe
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 7df466: cmp ebp, eax
        if (R.cL) { pc = 0x7df3dc; continue; } // 7df468: jl 0x7df3dc
        pc = 0x7df46e; continue;
      case 0x7df46e:
        R.ebx = (R.pop()) | 0; // 7df46e: pop ebx
        pc = 0x7df46f; continue;
      case 0x7df46f:
        R.ecx = ((R.edi >>> 0)) | 0; // 7df46f: mov ecx, edi
        R.call(0x7e9050, { n: 0, thisEcx: true, calleeClean: false }); // 7df471: call 0x7e9050
        R.edi = (R.pop()) | 0; // 7df476: pop edi
        R.esi = (R.pop()) | 0; // 7df477: pop esi
        R.ebp = (R.pop()) | 0; // 7df478: pop ebp
        return R.ret(0); // 7df479: ret 
      default: throw new Error(`f_7df3c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
