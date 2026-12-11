// 0x7ae2a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ae2a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ae2a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7ae2a0:
        R.push((R.ebx >>> 0)); // 7ae2a0: push ebx
        R.push((R.esi >>> 0)); // 7ae2a1: push esi
        R.push((R.edi >>> 0)); // 7ae2a2: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7ae2a3: mov edi, dword ptr [esp + 0x10]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7ae2a7: test edi, edi
        if (!R.zf) { pc = 0x7ae2b2; continue; } // 7ae2a9: jne 0x7ae2b2
        pc = 0x7ae2ab; continue;
      case 0x7ae2ab:
        R.edi = (R.pop()) | 0; // 7ae2ab: pop edi
        R.esi = (R.pop()) | 0; // 7ae2ac: pop esi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7ae2ad: or eax, 0xffffffff
        R.ebx = (R.pop()) | 0; // 7ae2b0: pop ebx
        return R.ret(0); // 7ae2b1: ret 
      case 0x7ae2b2:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7ae2b2: mov ebx, dword ptr [esp + 0x14]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7ae2b6: test ebx, ebx
        if (!R.zf) { pc = 0x7ae2c3; continue; } // 7ae2b8: jne 0x7ae2c3
        pc = 0x7ae2ba; continue;
      case 0x7ae2ba:
        R.edi = (R.pop()) | 0; // 7ae2ba: pop edi
        R.esi = (R.pop()) | 0; // 7ae2bb: pop esi
        R.eax = (0x1) | 0; // 7ae2bc: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7ae2c1: pop ebx
        return R.ret(0); // 7ae2c2: ret 
      case 0x7ae2c3:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ae2c3: mov ax, word ptr [edi + 0xa]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ae2c7: mov cx, word ptr [0xae2c92]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c90) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ae2ce: mov dx, word ptr [0xae2c90]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 7ae2d5: cmp ax, cx
        if (R.cf) { pc = 0x7ae2ea; continue; } // 7ae2d8: jb 0x7ae2ea
        pc = 0x7ae2da; continue;
      case 0x7ae2da:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 7ae2da: cmp ax, cx
        if (!R.zf) { pc = 0x7ae2e5; continue; } // 7ae2dd: jne 0x7ae2e5
        pc = 0x7ae2df; continue;
      case 0x7ae2df:
        R.sub(R.m.u16(((R.edi + 0x8) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 7ae2df: cmp word ptr [edi + 8], dx
        if (R.cL) { pc = 0x7ae2ea; continue; } // 7ae2e3: jl 0x7ae2ea
        pc = 0x7ae2e5; continue;
      case 0x7ae2e5:
        R.esi = (((R.edi + 0x8) | 0)) | 0; // 7ae2e5: lea esi, [edi + 8]
        pc = 0x7ae2ed; continue; // 7ae2e8: jmp 0x7ae2ed
      case 0x7ae2ea:
        R.esi = (((R.edi + 0x10) | 0)) | 0; // 7ae2ea: lea esi, [edi + 0x10]
        pc = 0x7ae2ed; continue;
      case 0x7ae2ed:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ae2ed: mov ax, word ptr [ebx + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 7ae2f1: cmp ax, cx
        if (R.cf) { pc = 0x7ae303; continue; } // 7ae2f4: jb 0x7ae303
        pc = 0x7ae2f6; continue;
      case 0x7ae2f6:
        if (!R.zf) { pc = 0x7ae2fe; continue; } // 7ae2f6: jne 0x7ae2fe
        pc = 0x7ae2f8; continue;
      case 0x7ae2f8:
        R.sub(R.m.u16(((R.ebx + 0x8) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 7ae2f8: cmp word ptr [ebx + 8], dx
        if (R.cL) { pc = 0x7ae303; continue; } // 7ae2fc: jl 0x7ae303
        pc = 0x7ae2fe; continue;
      case 0x7ae2fe:
        R.edx = (((R.ebx + 0x8) | 0)) | 0; // 7ae2fe: lea edx, [ebx + 8]
        pc = 0x7ae306; continue; // 7ae301: jmp 0x7ae306
      case 0x7ae303:
        R.edx = (((R.ebx + 0x10) | 0)) | 0; // 7ae303: lea edx, [ebx + 0x10]
        pc = 0x7ae306; continue;
      case 0x7ae306:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ae306: mov ax, word ptr [esi + 2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ae30a: mov cx, word ptr [edx + 2]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 7ae30e: cmp ax, cx
        if (R.zf) { pc = 0x7ae324; continue; } // 7ae311: je 0x7ae324
        pc = 0x7ae313; continue;
      case 0x7ae313:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 7ae313: and ecx, 0xffff
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 7ae319: and eax, 0xffff
        R.edi = (R.pop()) | 0; // 7ae31e: pop edi
        R.esi = (R.pop()) | 0; // 7ae31f: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7ae320: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 7ae322: pop ebx
        return R.ret(0); // 7ae323: ret 
      case 0x7ae324:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ae324: mov ax, word ptr [esi]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ae327: mov dx, word ptr [edx]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 7ae32a: cmp ax, dx
        if (!R.zf) { pc = 0x7ae339; continue; } // 7ae32d: jne 0x7ae339
        pc = 0x7ae32f; continue;
      case 0x7ae32f:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7ae32f: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7ae331: mov ecx, dword ptr [ebx]
        R.edi = (R.pop()) | 0; // 7ae333: pop edi
        R.esi = (R.pop()) | 0; // 7ae334: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7ae335: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 7ae337: pop ebx
        return R.ret(0); // 7ae338: ret 
      case 0x7ae339:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ae339: movsx ecx, dx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ae33c: movsx eax, ax
        R.edi = (R.pop()) | 0; // 7ae33f: pop edi
        R.esi = (R.pop()) | 0; // 7ae340: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7ae341: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 7ae343: pop ebx
        return R.ret(0); // 7ae344: ret 
      default: throw new Error(`f_7ae2a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
