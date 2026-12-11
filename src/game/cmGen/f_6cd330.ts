// 0x6cd330 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6f5c30=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cd330(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cd330;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cd330:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 6cd330: sub esp, 8
        R.push((R.ebx >>> 0)); // 6cd333: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cd334: mov ebx, dword ptr [esp + 0x14]
        R.push((R.ebp >>> 0)); // 6cd338: push ebp
        R.push((R.esi >>> 0)); // 6cd339: push esi
        R.esi = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cd33a: movsx esi, byte ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 6cd33f: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6cd340: xor edi, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.ebx + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd342: mov al, byte ptr [esi + ebx + 0x58]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6cd346: mov dword ptr [esp + 0x14], ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd34a: test al, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6cd34c: mov byte ptr [esp + 0x13], 0
        if (R.cLE) { pc = 0x6cd3a3; continue; } // 6cd351: jle 0x6cd3a3
        pc = 0x6cd353; continue;
      case 0x6cd353:
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 6cd353: lea eax, [esi + esi*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 6cd356: lea ecx, [esi + eax*2]
        R.ebp = (((R.ebx + R.ecx * 4) | 0)) | 0; // 6cd359: lea ebp, [ebx + ecx*4]
        pc = 0x6cd35c; continue;
      case 0x6cd35c:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6cd35c: mov ecx, dword ptr [ebp]
        R.sub(R.m.u8(((R.ecx + 0x2b) | 0) >>> 0), 0x1, 8); // 6cd35f: cmp byte ptr [ecx + 0x2b], 1
        if (!R.cLE) { pc = 0x6cd396; continue; } // 6cd363: jg 0x6cd396
        pc = 0x6cd365; continue;
      case 0x6cd365:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd365: mov al, byte ptr [ecx + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd368: test al, al
        if (R.cL) { pc = 0x6cd396; continue; } // 6cd36a: jl 0x6cd396
        pc = 0x6cd36c; continue;
      case 0x6cd36c:
        R.sub(R.m.u8(((R.esp + 0x34) | 0) >>> 0), 0x2, 8); // 6cd36c: cmp byte ptr [esp + 0x34], 2
        if (!R.zf) { pc = 0x6cd379; continue; } // 6cd371: jne 0x6cd379
        pc = 0x6cd373; continue;
      case 0x6cd373:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 6cd373: inc byte ptr [esp + 0x13]
        pc = 0x6cd396; continue; // 6cd377: jmp 0x6cd396
      case 0x6cd379:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6cd379: mov edx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6cd37d: mov eax, dword ptr [esp + 0x24]
        R.push((R.edx >>> 0)); // 6cd381: push edx
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6cd382: mov edx, dword ptr [esp + 0x30]
        R.push((R.eax >>> 0)); // 6cd386: push eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6cd387: mov eax, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 6cd38b: push edx
        R.push((R.eax >>> 0)); // 6cd38c: push eax
        R.call(0x6f5c30, { n: 4, thisEcx: true, calleeClean: true }); // 6cd38d: call 0x6f5c30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd392: test al, al
        if (!R.zf) { pc = 0x6cd3b1; continue; } // 6cd394: jne 0x6cd3b1
        pc = 0x6cd396; continue;
      case 0x6cd396:
        R.ecx = (((R.m.u8(((R.esi + R.ebx + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cd396: movsx ecx, byte ptr [esi + ebx + 0x58]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6cd39b: inc edi
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 6cd39c: add ebp, 4
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 6cd39f: cmp edi, ecx
        if (R.cL) { pc = 0x6cd35c; continue; } // 6cd3a1: jl 0x6cd35c
        pc = 0x6cd3a3; continue;
      case 0x6cd3a3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd3a3: mov al, byte ptr [esp + 0x13]
        R.edi = (R.pop()) | 0; // 6cd3a7: pop edi
        R.esi = (R.pop()) | 0; // 6cd3a8: pop esi
        R.ebp = (R.pop()) | 0; // 6cd3a9: pop ebp
        R.ebx = (R.pop()) | 0; // 6cd3aa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6cd3ab: add esp, 8
        return R.ret(7); // 6cd3ae: ret 0x1c
      case 0x6cd3b1:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cd3b1: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 6cd3b5: pop edi
        R.esi = (R.pop()) | 0; // 6cd3b6: pop esi
        R.ebp = (R.pop()) | 0; // 6cd3b7: pop ebp
        R.m.w8(((R.eax + 0x1a6) | 0) >>> 0, 0x0); // 6cd3b8: mov byte ptr [eax + 0x1a6], 0
        R.m.w8(((R.eax + 0x1a5) | 0) >>> 0, 0x0); // 6cd3bf: mov byte ptr [eax + 0x1a5], 0
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cd3c6: mov al, 1
        R.ebx = (R.pop()) | 0; // 6cd3c8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6cd3c9: add esp, 8
        return R.ret(7); // 6cd3cc: ret 0x1c
      default: throw new Error(`f_6cd330: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
