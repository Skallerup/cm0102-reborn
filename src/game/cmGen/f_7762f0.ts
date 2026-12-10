// 0x7762f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 53b4f0=0, 896c60=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7762f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7762f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7762f0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7762f0: mov al, byte ptr [esp + 8]
        R.push((R.esi >>> 0)); // 7762f4: push esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7762f5: test al, al
        R.push((R.edi >>> 0)); // 7762f7: push edi
        if (R.zf) { pc = 0x77630a; continue; } // 7762f8: je 0x77630a
        pc = 0x7762fa; continue;
      case 0x7762fa:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7762fa: cmp al, 1
        if (R.zf) { pc = 0x77630a; continue; } // 7762fc: je 0x77630a
        pc = 0x7762fe; continue;
      case 0x7762fe:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7762fe: mov eax, dword ptr [esp + 0xc]
        R.push((R.eax >>> 0)); // 776302: push eax
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 776303: call 0x53b4f0
        pc = 0x776314; continue; // 776308: jmp 0x776314
      case 0x77630a:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 77630a: mov ecx, dword ptr [esp + 0xc]
        R.push((R.ecx >>> 0)); // 77630e: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 77630f: call 0x53b3d0
        pc = 0x776314; continue;
      case 0x776314:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 776314: mov esi, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 776318: mov ecx, dword ptr [0xde1d08]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 77631e: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 776321: mov edi, eax
        R.push(0x1); // 776323: push 1
        R.push(0x1); // 776325: push 1
        R.push((R.esi >>> 0)); // 776327: push esi
        R.push((R.edi >>> 0)); // 776328: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 776329: call 0x896c60
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 77632e: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 776334: push 1
        R.push(0x0); // 776336: push 0
        R.push((R.esi >>> 0)); // 776338: push esi
        R.push((R.edi >>> 0)); // 776339: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 77633a: call 0x896c60
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 77633f: xor al, al
        pc = 0x776341; continue;
      case 0x776341:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 776341: movsx edx, al
        R.sub((R.esi >>> 0), R.m.u32(((R.edi + R.edx * 4 + 0xd7) | 0) >>> 0), 32); // 776344: cmp esi, dword ptr [edi + edx*4 + 0xd7]
        if (R.zf) { pc = 0x776358; continue; } // 77634b: je 0x776358
        pc = 0x77634d; continue;
      case 0x77634d:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 77634d: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 77634f: cmp al, 0x32
        if (R.cL) { pc = 0x776341; continue; } // 776351: jl 0x776341
        pc = 0x776353; continue;
      case 0x776353:
        R.edi = (R.pop()) | 0; // 776353: pop edi
        R.esi = (R.pop()) | 0; // 776354: pop esi
        return R.ret(3); // 776355: ret 0xc
      case 0x776358:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 776358: movsx eax, al
        R.m.w32(((R.edi + R.eax * 4 + 0xd7) | 0) >>> 0, 0x0); // 77635b: mov dword ptr [edi + eax*4 + 0xd7], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 776366: mov al, byte ptr [esi + 0x5e]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3, 8)) & 0xff) << 0)) | 0; // 776369: and al, 3
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, 0x0); // 77636b: mov dword ptr [esi + 0x24], 0
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0x0); // 776372: mov byte ptr [esi + 0x28], 0
        R.m.w8(((R.esi + 0x5e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 776376: mov byte ptr [esi + 0x5e], al
        R.edi = (R.pop()) | 0; // 776379: pop edi
        R.esi = (R.pop()) | 0; // 77637a: pop esi
        return R.ret(3); // 77637b: ret 0xc
      default: throw new Error(`f_7762f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
